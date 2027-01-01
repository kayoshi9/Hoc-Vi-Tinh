// firebase-sync.js — Đăng nhập Google + đồng bộ lộ trình học với Firestore.
// Nạp dạng ES module từ CDN (project không có build step). File này chạy SAU
// firebase-config.js (classic script) và sau script chính trong index.html.
//
// Đồng bộ: doc users/{uid}/progress/main trên Firestore <=>
//          localStorage "coder_nhi_win10_state" qua window.__applyCloudState.
// Chiến lược hợp nhất (đã duyệt): union cho completedLessons/badges/tasksDone,
// max cho quizScores — không bao giờ làm mất tiến trình ở một phía.
// shortcut: chưa có realtime listener (onSnapshot) và chưa có redirect-fallback
//   khi popup bị chặn; nâng cấp khi cần đồng bộ tức thì giữa các thiết bị đang mở.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// === PURE-STATE-START ===
// Phần thuần dữ liệu (không chạm DOM/Firebase) — tests/cloud-state.test.mjs trích đoạn này để test.
function normalizeState(s) {
    const src = (s && typeof s === "object" && !Array.isArray(s)) ? s : {};
    const strList = (v, max) =>
        Array.isArray(v) ? [...new Set(v.filter(x => typeof x === "string" && x.length <= 64))].slice(0, max) : [];
    // completedLessons trộn id số (1, 2) và id chuỗi ("t1_1") theo ALL_LESSONS — giữ nguyên kiểu, không ép chuỗi.
    const idList = (v, max) =>
        Array.isArray(v) ? [...new Set(v.filter(x => (typeof x === "string" && x.length <= 64) || (typeof x === "number" && Number.isFinite(x))))].slice(0, max) : [];
    const capObj = (o, max) => Object.fromEntries(Object.entries(o).slice(0, max));

    let tasksDone = {};
    if (src.tasksDone && typeof src.tasksDone === "object" && !Array.isArray(src.tasksDone)) {
        for (const [k, v] of Object.entries(src.tasksDone)) {
            if (k.length <= 64) tasksDone[k] = !!v;
        }
        tasksDone = capObj(tasksDone, 5000);
    }

    let quizScores = {};
    if (src.quizScores && typeof src.quizScores === "object" && !Array.isArray(src.quizScores)) {
        for (const [k, v] of Object.entries(src.quizScores)) {
            const n = Number(v);
            if (k.length <= 64 && Number.isFinite(n) && n >= 0) quizScores[k] = n;
        }
        quizScores = capObj(quizScores, 1000);
    }

    // v2 (vật phẩm + Xu): ownedItems là nguồn sự thật — level/skin/equipped của món chưa sở hữu bị loại.
    const ownedItems = strList(src.ownedItems, 500);
    const ownedSet = new Set(ownedItems);
    const levelMap = (v) => {
        if (!v || typeof v !== "object" || Array.isArray(v)) return {};
        const out = {};
        for (const [k, val] of Object.entries(v)) {
            const n = Math.floor(Number(val));
            if (ownedSet.has(k) && Number.isFinite(n)) out[k] = Math.min(10, Math.max(1, n));
        }
        return capObj(out, 500);
    };
    const rawBonus = Math.floor(Number(src.bonusCoins));

    return {
        completedLessons: idList(src.completedLessons, 1000),
        badges: strList(src.badges, 1000),
        tasksDone,
        quizScores,
        ownedItems,
        itemLevels: levelMap(src.itemLevels),
        itemSkins: levelMap(src.itemSkins),
        equippedItems: strList(src.equippedItems, 500).filter(id => ownedSet.has(id)).slice(0, 5),
        bonusCoins: Number.isFinite(rawBonus) ? Math.min(100000000, Math.max(0, rawBonus)) : 0,
        updatedAt: Number.isFinite(src.updatedAt) ? src.updatedAt : 0
    };
}

function mergeStates(localRaw, cloudRaw) {
    const a = normalizeState(localRaw);
    const b = normalizeState(cloudRaw);

    const tasksDone = {};
    for (const k of new Set([...Object.keys(a.tasksDone), ...Object.keys(b.tasksDone)])) {
        tasksDone[k] = !!(a.tasksDone[k] || b.tasksDone[k]); // true thắng false: đã làm thì không "bỏ làm"
    }

    const quizScores = {};
    for (const k of new Set([...Object.keys(a.quizScores), ...Object.keys(b.quizScores)])) {
        quizScores[k] = Math.max(a.quizScores[k] ?? 0, b.quizScores[k] ?? 0);
    }

    // v2: vật phẩm union; cấp/skin lấy max; equipped union chỉ giữ món đã sở hữu (tối đa 5);
    // bonusCoins (Xu thưởng từ mini-game) lấy max. Số Xu tiêu không lưu riêng — suy ra từ ownedItems + itemLevels.
    const ownedItems = [...new Set([...a.ownedItems, ...b.ownedItems])];
    const ownedSet = new Set(ownedItems);
    const mergeLevelMap = (am, bm) => {
        const out = {};
        for (const k of new Set([...Object.keys(am), ...Object.keys(bm)])) {
            if (ownedSet.has(k)) out[k] = Math.max(am[k] ?? 1, bm[k] ?? 1);
        }
        return out;
    };

    return {
        completedLessons: [...new Set([...a.completedLessons, ...b.completedLessons])],
        badges: [...new Set([...a.badges, ...b.badges])],
        tasksDone,
        quizScores,
        ownedItems,
        itemLevels: mergeLevelMap(a.itemLevels, b.itemLevels),
        itemSkins: mergeLevelMap(a.itemSkins, b.itemSkins),
        equippedItems: [...new Set([...a.equippedItems, ...b.equippedItems])].filter(id => ownedSet.has(id)).slice(0, 5),
        bonusCoins: Math.max(a.bonusCoins, b.bonusCoins),
        updatedAt: Math.max(a.updatedAt, b.updatedAt)
    };
}

function coreOf(s) {
    const n = normalizeState(s);
    return {
        completedLessons: n.completedLessons,
        badges: n.badges,
        tasksDone: n.tasksDone,
        quizScores: n.quizScores,
        ownedItems: n.ownedItems,
        itemLevels: n.itemLevels,
        itemSkins: n.itemSkins,
        equippedItems: n.equippedItems,
        bonusCoins: n.bonusCoins
    };
}

function stableStringify(v) {
    if (Array.isArray(v)) return "[" + v.map(stableStringify).join(",") + "]";
    if (v && typeof v === "object") {
        return "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + stableStringify(v[k])).join(",") + "}";
    }
    return JSON.stringify(v);
}

function sameCore(a, b) {
    return stableStringify(coreOf(a)) === stableStringify(coreOf(b));
}

function diffSummary(localRaw, cloudRaw) {
    const a = normalizeState(localRaw);
    const b = normalizeState(cloudRaw);
    const only = (xs, ys) => xs.filter(x => !ys.includes(x)).length;
    let quizUp = 0;
    for (const k of Object.keys(a.quizScores)) {
        if (b.quizScores[k] === undefined || a.quizScores[k] > b.quizScores[k]) quizUp++;
    }
    return {
        localOnlyLessons: only(a.completedLessons, b.completedLessons),
        cloudOnlyLessons: only(b.completedLessons, a.completedLessons),
        quizUp
    };
}
// === PURE-STATE-END ===

const LS_KEY = "coder_nhi_win10_state";
const loginBtns = [...document.querySelectorAll(".google-login-btn")]; // 2 nút: HUD Phòng Lab + thanh màn bài học

function showToast(msg) {
    let el = document.getElementById("cloud-sync-toast");
    if (!el) {
        el = document.createElement("div");
        el.id = "cloud-sync-toast";
        el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#1e274d;color:#e8edff;border:1px solid #00f0ff;border-radius:10px;padding:12px 18px;font-size:0.9rem;box-shadow:0 8px 30px rgba(0,0,0,.45);max-width:90vw;text-align:center;";
        document.body.appendChild(el);
    }
    el.textContent = msg; // textContent: không bao giờ innerHTML với dữ liệu người dùng
    el.style.display = "block";
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => { el.style.display = "none"; }, 4500);
}

function readLocalState() {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || "null"); }
    catch (e) { return null; }
}

function applyToPage(state) {
    // index.html đăng ký __applyCloudState để gán lại biến userState (let, không nằm trên window)
    // rồi renderSidebar() + updateOverallStats(). Không có hàm này thì chỉ ghi localStorage.
    if (typeof window.__applyCloudState === "function") {
        window.__applyCloudState(coreOf(state));
    } else {
        try { localStorage.setItem(LS_KEY, JSON.stringify(coreOf(state))); } catch (e) {}
    }
}

if (!loginBtns.length || !window.FIREBASE_CONFIG) {
    console.warn("[cloud-sync] Thiếu nút .google-login-btn hoặc FIREBASE_CONFIG — tắt đồng bộ.");
    loginBtns.forEach(b => { b.disabled = true; b.textContent = "⚠️ Chưa cấu hình Firebase"; });
} else {
    const app = initializeApp(window.FIREBASE_CONFIG);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    let currentUser = null;
    let pushTimer = null;
    let pendingSnapshot = null;

    const progressRef = (uid) => doc(db, "users", uid, "progress", "main");

    async function fetchCloud(uid) {
        const snap = await getDoc(progressRef(uid));
        return snap.exists() ? snap.data() : null;
    }

    async function writeCloud(uid, merged) {
        await setDoc(progressRef(uid), { ...coreOf(merged), updatedAt: Date.now() });
    }

    // Đẩy lên cloud: đọc lại bản cloud rồi mới merge-ghi, tránh 2 thiết bị ghi đè mất tiến trình của nhau.
    async function push(localState) {
        if (!currentUser) return;
        try {
            const cloud = await fetchCloud(currentUser.uid);
            const merged = mergeStates(localState, cloud);
            if (cloud && sameCore(merged, cloud)) return; // không khác gì thì không ghi thừa
            await writeCloud(currentUser.uid, merged);
        } catch (e) {
            console.warn("[cloud-sync] Đẩy tiến độ lỗi:", (e && e.code) || e);
        }
    }

    // index.html gọi hàm này trong saveStorage() — debounce 800ms, gom các lần lưu liên tiếp.
    window.__cloudPush = (state) => {
        if (!currentUser) return;
        pendingSnapshot = coreOf(state);
        clearTimeout(pushTimer);
        pushTimer = setTimeout(() => {
            const snapshot = pendingSnapshot;
            pendingSnapshot = null;
            push(snapshot);
        }, 800);
    };

    function renderLoggedOutBtn() {
        loginBtns.forEach(b => {
            b.textContent = "🔵 Đăng nhập Google";
            b.title = "Đăng nhập Google để đồng bộ tiến độ học giữa các máy";
        });
    }

    function renderLoggedInBtn(user) {
        loginBtns.forEach(b => {
            b.textContent = "";
            if (user.photoURL) {
                const img = document.createElement("img");
                img.src = user.photoURL;
                img.alt = "";
                img.referrerPolicy = "no-referrer"; // avatar Google hay chặn hotlink
                img.style.cssText = "width:20px;height:20px;border-radius:50%;vertical-align:-5px;margin-right:6px;";
                b.appendChild(img);
            }
            const label = document.createElement("span");
            label.textContent = user.displayName || user.email || "Đã đăng nhập"; // textContent: tên Google không thành HTML
            b.appendChild(label);
            b.title = "Bấm để đăng xuất (tiến độ trên máy này vẫn được giữ nguyên)";
        });
    }

    loginBtns.forEach(b => b.addEventListener("click", async () => {
        try {
            if (currentUser) await signOut(auth);
            else await signInWithPopup(auth, provider);
        } catch (e) {
            console.warn("[cloud-sync] Đăng nhập/đăng xuất lỗi:", (e && e.code) || e);
            showToast("❌ Thao tác thất bại. Hãy mở game qua http://localhost hoặc HTTPS, cho phép popup và thử lại.");
        }
    }));

    // Chạy cả khi vừa đăng nhập lẫn khi tải lại trang với session cũ: luôn merge 2 chiều 1 lần.
    onAuthStateChanged(auth, async (user) => {
        currentUser = user;
        if (!user) {
            renderLoggedOutBtn();
            return;
        }
        renderLoggedInBtn(user);
        try {
            const local = readLocalState();
            const cloud = await fetchCloud(user.uid);
            const merged = mergeStates(local, cloud);
            applyToPage(merged);

            if (!cloud) {
                await writeCloud(user.uid, merged);
                showToast("☁️ Đã lưu tiến độ học của máy này lên đám mây.");
            } else if (!sameCore(merged, cloud)) {
                await writeCloud(user.uid, merged);
                const d = diffSummary(local, cloud);
                const parts = [];
                if (d.cloudOnlyLessons) parts.push(`+${d.cloudOnlyLessons} bài đã xong từ máy khác`);
                if (d.localOnlyLessons) parts.push(`+${d.localOnlyLessons} bài của máy này`);
                if (d.quizUp) parts.push(`${d.quizUp} điểm quiz cao hơn`);
                showToast("☁️ Đã hợp nhất tiến độ" + (parts.length ? `: ${parts.join(", ")}.` : "."));
            }
            // Hai bản identical: im lặng, không toast, không ghi thừa.
        } catch (e) {
            console.warn("[cloud-sync] Đồng bộ lúc đăng nhập lỗi:", (e && e.code) || e);
            showToast("⚠️ Chưa đồng bộ được với đám mây — tiến độ trên máy này vẫn được giữ nguyên.");
        }
    });
}
