/* =========================================================================
   LAB-UI.JS — Phòng Lab Tin Học (giao diện chính của index.html)
   Chuyển thể từ ref/lab.html, nối vào dữ liệu thật của repo:
     - Bài học: ALL_LESSONS từ lessons_data.js (63 bài, 6 chương)
     - Tiến độ: userState / saveStorage() của index.html
     - Xu vàng: suy ra = số bài đã hoàn thành - số xu đã tiêu (không lệch)
     - Huy hiệu: ảnh PNG badges/badges-XXX.png
   Mở khóa bài giữ nguyên luật cũ: tích đủ 3 thực hành + quiz ≥ 8/10.
   ========================================================================= */
window.LabUI = (function () {
    "use strict";

    /* ------------------------- HẰNG SỐ GIAO DIỆN ------------------------- */
    const CH_ICONS = ["🖥️", "🪟", "🛠️", "🌐", "💻", "🎮"];
    const CH_COLORS = ["bg-cyan-400", "bg-sky-400", "bg-emerald-400", "bg-purple-400", "bg-orange-400", "bg-amber-400"];

    const SLOT_NAMES = {
        head: "Đỉnh đầu",
        eyes: "Mắt hiển thị",
        chest: "Lõi ngực",
        back: "Sau lưng",
        companion: "Trợ thủ bay"
    };

    /* ---------------- KHO SPRITESHEET VẬT PHẨM (ảnh do người dùng cung cấp) ----------------
       Mỗi cấp 1 ảnh lưới 3×3 chứa đủ 9 vật phẩm (thứ tự hàng trên-trái → dưới-phải), nền trong suốt.
       Khai báo trong assets/items/items-manifest.js → window.ITEM_SHEETS.
       Chưa có ảnh của cấp đó → tự dùng hình SVG dự phòng bên dưới. Xem docs/item-sprites.md. */
    const ITEM_SPRITE = { fps: 8, dir: "assets/items/" };
    const MAX_ITEM_LEVEL = 10;

    /* Vật phẩm nâng cấp Chip-Bot:
       - at: khung đặt khung hình 96×96 vào toạ độ robot (viewBox 260×270): x, y, size.
       - svg: hình dự phòng khi chưa có sheet ảnh. */
    const SHOP_ITEMS = [
        {
            id: "cyber_glasses", name: "Kính Râm Hacker Ngầu Lòi", slot: "eyes", price: 2, icon: "🕶️",
            desc: "Phong cách cực chất khi viết JavaScript (Bài 47 & 53).",
            at: { x: 64, y: -32, size: 130 },
            svg: `<polygon points="78,58 124,58 118,84 84,84" fill="#14192d" stroke="#00f0ff" stroke-width="3.5"/>
                  <polygon points="136,58 182,58 176,84 142,84" fill="#14192d" stroke="#00f0ff" stroke-width="3.5"/>
                  <line x1="124" y1="64" x2="136" y2="64" stroke="#00f0ff" stroke-width="4"/>`
        },
        {
            id: "wifi_antenna", name: "Ăng-ten Wi-Fi Siêu Tốc", slot: "head", price: 2, icon: "📡",
            desc: "Tăng tốc độ bắt sóng tri thức từ Internet (Bài 9 & 31).",
            at: { x: 37, y: -98, size: 185 },
            svg: `<line x1="130" y1="28" x2="130" y2="2" stroke="#14192d" stroke-width="6" stroke-linecap="round"/>
                  <circle cx="130" cy="0" r="8" fill="#ff6d00" stroke="#14192d" stroke-width="4"/>
                  <path d="M 112 -8 A 22 22 0 0 1 148 -8" fill="none" stroke="#00f0ff" stroke-width="4" stroke-linecap="round"/>
                  <path d="M 102 -16 A 34 34 0 0 1 158 -16" fill="none" stroke="#ffd60a" stroke-width="4" stroke-linecap="round"/>`
        },
        {
            id: "vr_visor", name: "Kính Thực Tế Ảo Cyber-VR", slot: "eyes", price: 3, icon: "🥽",
            desc: "Kính quét mã nguồn HTML/CSS siêu nét (Bài 22 & 43).",
            at: { x: 71, y: -13, size: 118 },
            svg: `<rect x="72" y="54" width="116" height="34" rx="14" fill="#ff007f" fill-opacity="0.88" stroke="#14192d" stroke-width="5"/>
                  <line x1="84" y1="64" x2="118" y2="64" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
                  <line x1="142" y1="64" x2="174" y2="64" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`
        },
        {
            id: "quantum_core", name: "Lõi Năng Lượng CPU Lượng Tử", slot: "chest", price: 3, icon: "⚛️",
            desc: "Nâng cấp bộ xử lý trung tâm cực mạnh (Bài 3 & 28).",
            at: { x: 99, y: 89, size: 63 },
            svg: `<rect x="92" y="146" width="76" height="50" rx="14" fill="#3b0764" stroke="#14192d" stroke-width="4"/>
                  <polygon points="130,152 146,171 130,190 114,171" fill="#ffd60a" stroke="#14192d" stroke-width="3.5"/>
                  <circle cx="130" cy="171" r="6" fill="#00f0ff"/>`
        },
        {
            id: "jetpack_wings", name: "Cánh Phản Lực Cloud-Jet", slot: "back", price: 4, icon: "🚀",
            desc: "Động cơ phản lực giúp Chip-Bot bay lượn siêu tốc trong Lab!",
            at: { x: 16, y: 38, size: 229 },
            svg: `<polygon points="74,135 20,105 32,175 74,185" fill="#ff6d00" stroke="#14192d" stroke-width="5" stroke-linejoin="round"/>
                  <polygon points="186,135 240,105 228,175 186,185" fill="#ff6d00" stroke="#14192d" stroke-width="5" stroke-linejoin="round"/>
                  <polygon points="68,145 34,126 42,165 68,172" fill="#ffd60a"/>
                  <polygon points="192,145 226,126 218,165 192,172" fill="#ffd60a"/>`
        },
        {
            id: "defender_drone", name: "Khiên Drone Windows Defender", slot: "companion", price: 5, icon: "🛡️",
            desc: "Trợ thủ bay bảo vệ hệ thống khỏi virus & mã độc (Bài 27 & 39).",
            at: { x: 203, y: 33, size: 157 },
            svg: `<g transform="translate(212, 36)">
                    <path d="M 18 0 L 36 8 L 36 24 C 36 36 18 44 18 44 C 18 44 0 36 0 24 L 0 8 Z" fill="#06d6a0" stroke="#14192d" stroke-width="4.5" stroke-linejoin="round"/>
                    <path d="M 11 22 L 16 28 L 27 15" fill="none" stroke="#14192d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>`
        },
        {
            id: "mini_pet_bot", name: "Thú Cưng Bay Bit-Pet", slot: "companion", price: 6, icon: "🛸",
            desc: "Đĩa bay AI mini đồng hành cùng Chip-Bot khám phá dữ liệu.",
            at: { x: -109, y: -36, size: 160 },
            svg: `<g transform="translate(12, 38)">
                    <ellipse cx="22" cy="24" rx="20" ry="9" fill="#a855f7" stroke="#14192d" stroke-width="4"/>
                    <path d="M 10 22 A 12 12 0 0 1 34 22" fill="#00f0ff" stroke="#14192d" stroke-width="3.5"/>
                    <circle cx="14" cy="25" r="2.5" fill="#ffd60a"/>
                    <circle cx="22" cy="26" r="2.5" fill="#ffd60a"/>
                    <circle cx="30" cy="25" r="2.5" fill="#ffd60a"/>
                  </g>`
        },
        {
            id: "code_crown", name: "Vương Miện Code Master", slot: "head", price: 8, icon: "👑",
            desc: "Biểu tượng tối cao của Nhà Sáng Tạo Phần Mềm Nhí (Bài 63).",
            at: { x: 75, y: -75, size: 112 },
            svg: `<polygon points="88,30 96,4 114,20 130,0 146,20 164,4 172,30" fill="#ffd60a" stroke="#14192d" stroke-width="5" stroke-linejoin="round"/>
                  <circle cx="130" cy="18" r="5" fill="#f43f5e" stroke="#14192d" stroke-width="2.5"/>`
        },
        {
            id: "infinity_reactor", name: "Lò Phản Ứng Vô Cực", slot: "chest", price: 10, icon: "💠",
            desc: "Trái tim năng lượng vô hạn — vật phẩm huyền thoại của Chip-Bot!",
            at: { x: 94, y: 82, size: 71 },
            svg: `<rect x="90" y="144" width="80" height="54" rx="16" fill="#450a0a" stroke="#14192d" stroke-width="4"/>
                  <line x1="78" y1="152" x2="70" y2="144" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
                  <line x1="182" y1="152" x2="190" y2="144" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
                  <line x1="78" y1="190" x2="70" y2="198" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
                  <line x1="182" y1="190" x2="190" y2="198" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
                  <circle cx="130" cy="171" r="17" fill="#f97316" stroke="#14192d" stroke-width="4"/>
                  <circle cx="130" cy="171" r="9" fill="#ffd60a"/>
                  <path d="M 122 171 A 8 8 0 1 1 130 179" fill="none" stroke="#14192d" stroke-width="3"/>`
        }
    ];

    function itemById(id) {
        return SHOP_ITEMS.find(function (x) { return x.id === id; });
    }

    /* ------------------ CẤP ĐỘ & GIÁ NÂNG CẤP VẬT PHẨM ------------------ */
    // Giá nâng từ cấp lv → lv+1 (lv = 1..9). Một công thức duy nhất, xu luôn suy ra từ đây.
    function upgradeCost(item, lv) {
        if (!item || lv < 1 || lv >= MAX_ITEM_LEVEL) return 0;
        return Math.ceil(item.price * (0.5 + 0.35 * lv));
    }

    function levelOf(itemId) {
        const s = st();
        if (s.ownedItems.indexOf(itemId) === -1) return 0;
        const lv = s.itemLevels ? s.itemLevels[itemId] : 0;
        return (typeof lv === "number" && lv >= 1 && lv <= MAX_ITEM_LEVEL) ? lv : 1;
    }

    // Cấp hiển thị (hình dáng) — user chọn trong khoảng 1..levelOf(id); chỉ số vẫn theo levelOf(id)
    function visualLevelOf(itemId) {
        const lv = levelOf(itemId);
        if (lv <= 0) return 0;
        const skin = st().itemSkins ? st().itemSkins[itemId] : 0;
        return (typeof skin === "number" && skin >= 1 && skin <= lv) ? skin : lv;
    }

    function setItemSkin(itemId, lv) {
        const item = itemById(itemId);
        if (!item) return;
        const maxLv = levelOf(itemId);
        lv = Math.round(Number(lv));
        if (maxLv <= 0 || lv < 1 || lv > maxLv) return;
        if (visualLevelOf(itemId) === lv) return;
        const s = st();
        s.itemSkins[itemId] = lv;
        save();
        sfxClick();
        refresh();
        labToast('🎨 Đổi hình dáng "' + item.name + '" sang Cấp ' + lv + ' (chỉ số giữ Cấp ' + maxLv + ')', "bg-cyan-400 text-[#14192d]");
    }

    /* ------------------ KHO ẢNH SPRITESHEET (khai báo trong manifest) ------------------
       window.ITEM_SHEETS = {
         layout: { cols: 3, rows: 3 },
         order: [<id>, …],                              // thứ tự ô trong sheet, trái→phải hàng trên→dưới
         levels: { 1: "clean/item-sheet-lv1.png", … }   // đường dẫn tương đối assets/items/
       };
       Món / cấp chưa có trong manifest → dùng hình SVG dự phòng, không gây lỗi tải ảnh. */
    function sheetConfig() {
        const m = (typeof window.ITEM_SHEETS === "object" && window.ITEM_SHEETS) ? window.ITEM_SHEETS : null;
        if (!m || !m.layout || !Array.isArray(m.order) || !m.levels) return null;
        return m;
    }

    function animFramesAt(cfg, lv) {
        const a = cfg.anim;
        if (!a || !a.levels || !a.levels[lv]) return 0;
        const e = a.levels[lv];
        const frames = (typeof e === "number") ? e : (e.frames || 0);
        return frames > 0 ? frames : 0;
    }

    // Trả về { url, anim, frames, cols, rows, col, row }
    // Ưu tiên: sheet động đúng cấp → sheet tĩnh đúng cấp → tĩnh cấp thấp hơn → động cấp thấp hơn.
    function resolveSheet(itemId, lv, cb) {
        const cfg = sheetConfig();
        if (!cfg) { cb(null); return; }
        const idx = cfg.order.indexOf(itemId);
        if (idx === -1) { cb(null); return; }
        const cols = cfg.layout.cols, rows = cfg.layout.rows;
        const col = idx % cols, row = Math.floor(idx / cols);
        const lvNow = Math.min(lv, MAX_ITEM_LEVEL);

        const ver = "?v=" + (cfg.version || 1); // chống cache khi đóng gói lại ảnh
        const animUrl = function (l, frames) {
            return { url: ITEM_SPRITE.dir + "anim/lv" + l + "/" + itemId + ".webp" + ver, anim: true, frames: frames, cols: frames, rows: 1, col: 0, row: 0, level: l };
        };

        const fNow = animFramesAt(cfg, lvNow);
        if (fNow) { cb(animUrl(lvNow, fNow)); return; }

        let file = null, lvUse = 0;
        for (let l = lvNow; l >= 1; l--) {
            if (cfg.levels[l]) { file = cfg.levels[l]; lvUse = l; break; }
        }
        if (file) {
            const url = (/^(https?:|assets\/|\/)/.test(file) ? file : ITEM_SPRITE.dir + file) + ver;
            cb({ url: url, anim: false, cols: cols, rows: rows, col: col, row: row, level: lvUse });
            return;
        }
        for (let l = lvNow; l >= 1; l--) {
            const f = animFramesAt(cfg, l);
            if (f) { cb(animUrl(l, f)); return; }
        }
        cb(null);
    }

    // Bộ đếm khung hình cho sprite động (dải K khung xếp ngang, 8 fps)
    function spriteTick() {
        document.querySelectorAll("image.gear-sheet-img").forEach(function (img) {
            const frames = Number(img.dataset.frames) || 1;
            const f = frames > 1 ? Math.floor(Date.now() * ITEM_SPRITE.fps / 1000) % frames : 0;
            const s = Number(img.dataset.s), ax = Number(img.dataset.ax), y0 = Number(img.dataset.y0);
            img.setAttribute("x", ax - f * s);
            img.setAttribute("y", y0);
        });
        document.querySelectorAll("image.robot-home-sprite").forEach(function (img) {
            const frames = Number(img.dataset.frames) || 1;
            const fps = Number(img.dataset.fps) || 5;
            const f = frames > 1 ? Math.floor(Date.now() * fps / 1000) % frames : 0;
            img.setAttribute("x", Number(img.dataset.x) - f * Number(img.dataset.w));
        });
        document.querySelectorAll(".item-sheet-anim").forEach(function (div) {
            const frames = Number(div.dataset.frames) || 1;
            const f = frames > 1 ? Math.floor(Date.now() * ITEM_SPRITE.fps / 1000) % frames : 0;
            div.style.backgroundPosition = (frames > 1 ? (f * 100 / (frames - 1)) : 0) + "% 0%";
        });
    }

    /* --------------------------- BIẾN NỘI BỘ --------------------------- */
    let LESSONS = [];
    let CHAPTERS = [];
    let selectedChapter = 1;
    let selectedLessonId = null;
    let searchQuery = "";
    let mobileDetailOpen = false;
    let lastSpokenLessonId = null;
    let audioCtx = null;

    /* --------------------- TRUY XUẤT DỮ LIỆU / TIẾN ĐỘ --------------------- */
    function st() {
        const fallback = { completedLessons: [], quizScores: {}, tasksDone: {}, badges: [], ownedItems: [], itemLevels: {}, itemSkins: {}, equippedItems: [], bonusCoins: 0, soundEnabled: true };
        const s = (typeof userState !== "undefined" && userState) ? userState : fallback;
        // Luôn bảo đảm đủ trường (dữ liệu cũ trong Local Storage có thể thiếu)
        if (!Array.isArray(s.completedLessons)) s.completedLessons = [];
        if (!Array.isArray(s.badges)) s.badges = [];
        if (!s.tasksDone || typeof s.tasksDone !== "object") s.tasksDone = {};
        if (!s.quizScores || typeof s.quizScores !== "object") s.quizScores = {};
        if (!Array.isArray(s.ownedItems)) s.ownedItems = [];
        if (!Array.isArray(s.equippedItems)) s.equippedItems = [];
        if (!s.itemLevels || typeof s.itemLevels !== "object") s.itemLevels = {};
        if (!s.itemSkins || typeof s.itemSkins !== "object") s.itemSkins = {};
        if (typeof s.bonusCoins !== "number" || !Number.isFinite(s.bonusCoins) || s.bonusCoins < 0) s.bonusCoins = 0;
        // Dữ liệu cũ: đã mua từ trước nhưng chưa có cấp → coi là Cấp 1
        s.ownedItems.forEach(function (id) {
            if (typeof s.itemLevels[id] !== "number" || s.itemLevels[id] < 1) s.itemLevels[id] = 1;
        });
        if (s.soundEnabled === undefined) s.soundEnabled = true;
        return s;
    }

    function normalizeState() {
        st();
    }

    function coinsEarned() {
        // Xu kiếm được: 1/lesson đã xong + bonusCoins (thưởng từ mini-game/games_port — field đồng bộ qua Firestore)
        return st().completedLessons.length + Math.floor(Number(st().bonusCoins) || 0);
    }

    function coinsSpent() {
        return st().ownedItems.reduce(function (sum, id) {
            const it = itemById(id);
            if (!it) return sum;
            let total = it.price;
            const lv = levelOf(id);
            for (let l = 1; l < lv; l++) total += upgradeCost(it, l);
            return sum + total;
        }, 0);
    }

    function coins() {
        // Chế độ Admin: luôn có 999 Xu để test mua / nâng cấp vật phẩm
        if (typeof isAdminMode !== "undefined" && isAdminMode) return 999;
        return Math.max(0, coinsEarned() - coinsSpent());
    }

    function lessonById(id) {
        return LESSONS.find(function (l) { return l.id === Number(id); });
    }

    function lessonIndex(id) {
        return LESSONS.findIndex(function (l) { return l.id === Number(id); });
    }

    function isUnlocked(lessonId) {
        const idx = lessonIndex(lessonId);
        if (idx < 0) return false;
        // Dùng lại đúng luật mở khóa của index.html (quiz bài trước ≥ 8/10)
        if (typeof isLessonUnlocked === "function") return isLessonUnlocked(idx);
        return idx === 0;
    }

    function isDone(lessonId) {
        return st().completedLessons.indexOf(Number(lessonId)) !== -1;
    }

    function save() {
        try {
            if (typeof saveStorage === "function") saveStorage();
        } catch (e) { }
    }

    /* ------------------------------ ÂM THANH ------------------------------ */
    function soundOn() {
        return st().soundEnabled !== false;
    }

    function playTone(freq, type, duration, delay) {
        if (!soundOn()) return;
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === "suspended") audioCtx.resume();
            type = type || "sine";
            duration = duration || 0.12;
            delay = delay || 0;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
            gain.gain.setValueAtTime(0.14, audioCtx.currentTime + delay);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(audioCtx.currentTime + delay);
            osc.stop(audioCtx.currentTime + delay + duration);
        } catch (e) { }
    }

    function sfxClick() { playTone(520, "triangle", 0.08); }
    function sfxRobot() { playTone(440, "sine", 0.08, 0); playTone(660, "sine", 0.1, 0.07); playTone(880, "triangle", 0.12, 0.14); }
    function sfxCoin() { playTone(987.77, "sine", 0.1, 0); playTone(1318.51, "sine", 0.22, 0.09); }
    function sfxEquip() { playTone(330, "square", 0.08, 0); playTone(554.37, "square", 0.12, 0.07); }
    function sfxError() { playTone(220, "sawtooth", 0.15, 0); playTone(180, "sawtooth", 0.18, 0.12); }

    function toggleSound() {
        const s = st();
        s.soundEnabled = !soundOn();
        save();
        updateHUD();
        if (s.soundEnabled) sfxClick();
        else stopRobotVoice();
    }

    /* -------------------------------- TOAST -------------------------------- */
    function labToast(message, colorClasses) {
        const container = document.getElementById("toastContainer");
        if (!container) return;
        const toast = document.createElement("div");
        toast.className = "toast-anim px-4 py-2.5 rounded-2xl cel-box-sm font-black text-xs sm:text-sm text-center shadow-xl " + (colorClasses || "bg-cyan-400 text-[#14192d]");
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(function () {
            toast.style.opacity = "0";
            toast.style.transition = "opacity 0.25s ease";
            setTimeout(function () { toast.remove(); }, 260);
        }, 2800);
    }

    /* ----------------------- HUD + DIỆN MẠO ROBOT ----------------------- */
    function updateHUD() {
        const done = st().completedLessons.length;
        const set = function (id, text) {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        set("hudLessons", done + "/" + LESSONS.length + " Bài");
        set("hudBadges", done + " Huy hiệu");
        set("hudCoins", coins() + " Xu");
        set("lesson-coins-count", coins());
        const sBtn = document.getElementById("soundToggleBtn");
        if (sBtn) sBtn.textContent = soundOn() ? "🔊" : "🔇";
    }

    function renderRobotAppearance() {
        const layers = {
            head: document.getElementById("gear-layer-head"),
            eyes: document.getElementById("gear-layer-eyes"),
            chest: document.getElementById("gear-layer-chest"),
            back: document.getElementById("gear-layer-back"),
            companion: document.getElementById("gear-layer-companion")
        };
        Object.keys(layers).forEach(function (k) {
            if (layers[k]) layers[k].innerHTML = "";
        });
        st().equippedItems.forEach(function (itemId) {
            const item = itemById(itemId);
            const layer = item ? layers[item.slot] : null;
            if (!layer) return;
            const lv = Math.max(1, visualLevelOf(itemId));
            // Hiện ngay hình SVG dự phòng; nếu có sheet ảnh thì thay bằng sprite động
            layer.innerHTML = item.svg;
            resolveSheet(itemId, lv, function (sheet) {
                // Lớp có thể đã bị vẽ lại bởi lần refresh sau — chỉ thay khi món này còn gắn
                if (!sheet || st().equippedItems.indexOf(itemId) === -1) return;
                const curLayer = layers[item.slot];
                if (!curLayer || !curLayer.isConnected) return;
                const a = item.at;
                let imgHtml;
                if (sheet.anim) {
                    imgHtml = '<image class="gear-sheet-img" href="' + sheet.url + '" preserveAspectRatio="none"' +
                        ' data-frames="' + sheet.frames + '" data-s="' + a.size + '" data-ax="' + a.x + '" data-y0="' + a.y + '"' +
                        ' x="' + a.x + '" y="' + a.y + '" width="' + (a.size * sheet.frames) + '" height="' + a.size + '"/>';
                } else {
                    imgHtml = '<image href="' + sheet.url + '" preserveAspectRatio="none"' +
                        ' x="' + (a.x - sheet.col * a.size) + '" y="' + (a.y - sheet.row * a.size) + '"' +
                        ' width="' + (a.size * sheet.cols) + '" height="' + (a.size * sheet.rows) + '"/>';
                }
                curLayer.innerHTML =
                    '<clipPath id="gear-clip-' + item.id + '"><rect x="' + a.x + '" y="' + a.y + '" width="' + a.size + '" height="' + a.size + '"/></clipPath>' +
                    '<g clip-path="url(#gear-clip-' + item.id + ')">' + imgHtml + '</g>';
            });
        });
        const badge = document.getElementById("robotEquipBadge");
        if (badge) badge.textContent = st().equippedItems.length + "/5 món";
    }

    /* Giọng đọc AI cho Chip-Bot (tts/robot-tts.js) — chỉ nạp khi bấm lần đầu */
    let robotVoiceModule = null;
    function robotSay(html) {
        if (!soundOn()) return;
        const load = robotVoiceModule
            ? Promise.resolve(robotVoiceModule)
            : import("./tts/robot-tts.js").then(function (m) { robotVoiceModule = m; return m; });
        load.then(function (tts) {
            return tts.speak(html, { onStatus: function (msg) { labToast(msg, "bg-cyan-400 text-[#14192d]"); } });
        }).catch(function (err) {
            console.warn("[Chip-Bot TTS]", err);
            labToast("🔇 Giọng đọc AI chưa sẵn sàng: " + (err && err.message ? err.message : err), "bg-rose-500 text-white");
        });
    }
    function stopRobotVoice() {
        if (robotVoiceModule) robotVoiceModule.stop();
    }

    function robotSpeakRandomKnowledge() {
        sfxRobot();
        const dialogueEl = document.getElementById("robotDialogue");
        const bubbleEl = document.getElementById("robotSpeechBubble");
        if (!dialogueEl) return;
        if (bubbleEl) {
            // Bong bóng giờ do CSS stage đặt vị trí; chỉ nhấp nhô nhẹ, giữ translateX(-50%) canh giữa
            bubbleEl.style.transform = "translateX(-50%) scale(0.97)";
            setTimeout(function () { bubbleEl.style.transform = "translateX(-50%) scale(1)"; }, 120);
        }

        if (st().completedLessons.length === 0) {
            dialogueEl.innerHTML = 'Em chưa hoàn thành bài học nào! Hãy mở <b>📘 Phòng Học</b> ở bên trái để học bài đầu tiên và nhận <b>Xu Vàng</b> nhé!';
            robotSay(dialogueEl.innerHTML);
            return;
        }

        let pool = st().completedLessons.slice();
        if (pool.length > 1 && lastSpokenLessonId !== null) {
            pool = pool.filter(function (id) { return id !== lastSpokenLessonId; });
        }
        const randomId = pool[Math.floor(Math.random() * pool.length)];
        lastSpokenLessonId = randomId;
        const lesson = lessonById(randomId);
        if (!lesson) return;

        const quiz = Array.isArray(lesson.quiz) && lesson.quiz.length ? lesson.quiz[0] : null;
        const useQuiz = quiz && Math.random() > 0.45;
        if (useQuiz) {
            dialogueEl.innerHTML =
                '<span class="text-indigo-700 font-black">[Ôn Bài ' + String(lesson.id).padStart(2, "0") + ": " + lesson.title + ']</span><br>' +
                '💡 <b>Nhớ nhé:</b> ' + (quiz.exp || quiz.options[quiz.ans]);
        } else {
            dialogueEl.innerHTML =
                '<span class="text-emerald-700 font-black">[Ôn Bài ' + String(lesson.id).padStart(2, "0") + ": " + lesson.title + ']</span><br>' +
                '🎯 <b>Kiến thức cốt lõi:</b> ' + lesson.desc;
        }
        robotSay(dialogueEl.innerHTML);
    }


    // Scale stage 1280×768 (khớp ảnh nền home-bg.png) vừa khung màn hình, giữ đúng tỉ lệ
    function fitLabStage() {
        const wrap = document.getElementById("labStageWrap");
        const stage = document.getElementById("labStage");
        if (!wrap || !stage) return;
        const w = wrap.clientWidth, h = wrap.clientHeight;
        if (!w || !h) return;
        const sc = Math.min(w / 1280, h / 768);
        const x = (w - 1280 * sc) / 2;
        const y = (h - 768 * sc) / 2;
        stage.style.transform = "translate(" + x + "px, " + y + "px) scale(" + sc + ")";
    }

    /* ------------------------------ MODAL ------------------------------ */
    function openModal(modalId) {
        sfxClick();
        const el = document.getElementById(modalId);
        if (!el) return;
        el.classList.remove("hidden");
        if (modalId === "classroomModal") { mobileDetailOpen = false; renderClassroom(); }
        if (modalId === "achievementsModal") renderAchievements();
        if (modalId === "shopModal") renderShop();
    }

    function closeModal(modalId) {
        sfxClick();
        const el = document.getElementById(modalId);
        if (el) el.classList.add("hidden");
        if (modalId === "shopModal") closeItemPreview();
    }

    /* ============================ PHÒNG HỌC ============================ */
    function chapterMeta(chId) {
        const ch = CHAPTERS.find(function (c) { return c.id === chId; }) || CHAPTERS[0] || { id: 1, title: "Chương 1" };
        const i = Math.max(0, CHAPTERS.indexOf(ch));
        return {
            id: ch.id,
            title: ch.title,
            icon: CH_ICONS[i % CH_ICONS.length],
            color: CH_COLORS[i % CH_COLORS.length]
        };
    }

    function lessonMatches(lesson, q) {
        if (!q) return true;
        const hay = (lesson.title + " " + (lesson.desc || "") + " " + (lesson.chapterTitle || "") + " " + (lesson.badge || "")).toLowerCase();
        return hay.indexOf(q) !== -1;
    }

    function renderChapterTabs() {
        const el = document.getElementById("chapterTabs");
        if (!el) return;
        el.innerHTML = CHAPTERS.map(function (ch) {
            const meta = chapterMeta(ch.id);
            const chLessons = LESSONS.filter(function (l) { return l.chapterId === ch.id; });
            const doneCount = chLessons.filter(function (l) { return isDone(l.id); }).length;
            const active = !searchQuery && selectedChapter === ch.id;
            return '<button onclick="LabUI.selectChapter(' + ch.id + ')" class="cel-btn shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] md:text-xs font-black flex items-center gap-1.5 ' +
                (active ? meta.color + ' text-[#14192d]' : 'bg-[#1e274d] text-slate-200 hover:bg-[#283566]') + '">' +
                '<span>' + meta.icon + '</span><span>Chương ' + ch.id + '</span>' +
                '<span class="px-1.5 py-0.5 rounded-md text-[10px] ' + (active ? 'bg-[#14192d] text-white' : 'bg-black/40 text-cyan-300') + '">' +
                doneCount + '/' + chLessons.length + '</span></button>';
        }).join("");
    }

    function renderLessonList() {
        const el = document.getElementById("lessonListContainer");
        if (!el) return;
        const q = searchQuery.toLowerCase().trim();
        let list = LESSONS.filter(function (l) { return lessonMatches(l, q); });
        if (!q) list = list.filter(function (l) { return l.chapterId === selectedChapter; });

        if (!list.length) {
            el.innerHTML = '<p class="text-xs font-bold text-slate-400 p-3">Không tìm thấy bài nào khớp từ khóa.</p>';
            return;
        }

        el.innerHTML = list.map(function (lesson) {
            const done = isDone(lesson.id);
            const unlocked = isUnlocked(lesson.id);
            const cur = Number(selectedLessonId) === lesson.id;
            const icon = done ? "✅" : (unlocked ? "▶️" : "🔒");
            const cls = cur
                ? "bg-cyan-400 text-[#14192d] border-cyan-200"
                : done
                    ? "bg-[#16324a] text-emerald-200 border-emerald-500/50 hover:bg-[#1b3e5c]"
                    : unlocked
                        ? "bg-[#1e274d] text-white border-[#0b0e1a] hover:bg-[#283566]"
                        : "bg-[#14192d] text-slate-400 border-[#0b0e1a] opacity-80 hover:opacity-100";
            return '<button onclick="LabUI.selectLesson(' + lesson.id + ')" class="w-full text-left px-3 py-2.5 rounded-xl border-2 font-bold text-xs sm:text-sm flex items-start gap-2 ' + cls + '">' +
                '<span class="shrink-0">' + icon + '</span>' +
                '<span class="flex-1 leading-snug"><b>Bài ' + String(lesson.id).padStart(2, "0") + '.</b> ' + lesson.title + '</span>' +
                '</button>';
        }).join("");
    }

    function renderLessonDetail() {
        const el = document.getElementById("lessonDetailContainer");
        if (!el) return;
        const listCol = document.getElementById("labListCol");
        // Trên điện thoại: lúc đầu chỉ hiện danh sách, bấm 1 bài mới mở phần chi tiết
        const isMobile = window.innerWidth < 768;
        if (isMobile && !mobileDetailOpen) {
            el.classList.add("hidden");
            if (listCol) listCol.classList.remove("hidden");
            renderLessonList();
            return;
        }
        el.classList.remove("hidden");
        if (listCol) listCol.classList.toggle("hidden", isMobile);
        const lesson = lessonById(selectedLessonId) || LESSONS.filter(function (l) { return l.chapterId === selectedChapter; })[0] || LESSONS[0];
        if (!lesson) { el.innerHTML = ""; return; }

        const done = isDone(lesson.id);
        const unlocked = isUnlocked(lesson.id);
        const score = st().quizScores[lesson.id] || 0;
        const tasks = Array.isArray(lesson.tasks) ? lesson.tasks : [];
        const tasksDone = tasks.filter(function (t) { return !!st().tasksDone[t.id]; }).length;
        const meta = chapterMeta(lesson.chapterId);
        const prev = LESSONS[lessonIndex(lesson.id) - 1];

        let lockNote = "";
        if (!unlocked && prev) {
            lockNote = '<div class="bg-rose-500/15 border-2 border-rose-400 p-3 rounded-2xl text-xs font-bold text-rose-200">' +
                '🔒 Bài này đang khóa. Bé cần đạt <b>≥ 8/10 điểm</b> trắc nghiệm bài trước: ' +
                '<b>Bài ' + String(prev.id).padStart(2, "0") + '. ' + prev.title + '</b>.</div>';
        }

        const actionBtn = unlocked
            ? '<button onclick="LabUI.enterLesson(' + lesson.id + ')" class="cel-btn w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#14192d] font-black text-sm md:text-base">' +
              (done ? '📖 Học lại bài này' : '🚀 Vào học bài này') + '</button>'
            : '<button onclick="LabUI.enterLesson(' + lesson.id + ')" class="cel-btn w-full py-3 rounded-xl bg-slate-700 text-slate-300 font-black text-sm md:text-base">🔒 Chưa mở khóa</button>';

        el.innerHTML =
            '<div class="space-y-4">' +
                (isMobile ? '<button onclick="LabUI.backToList()" class="cel-btn w-full py-2 rounded-xl bg-slate-700 text-white font-black text-xs">← Danh sách bài</button>' : '') +
                '<div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-slate-600">' +
                    '<div class="min-w-0">' +
                        '<span class="inline-block px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white text-[11px] font-black mb-1">BÀI ' + String(lesson.id).padStart(2, "0") + ' / ' + LESSONS.length + '</span>' +
                        '<h3 class="font-cyber text-lg md:text-2xl font-black text-amber-300 leading-tight">' + lesson.title + '</h3>' +
                        '<p class="text-[11px] font-bold text-cyan-300 mt-1">' + meta.icon + ' ' + (lesson.chapterTitle || meta.title) + '</p>' +
                    '</div>' +
                    '<img src="' + badgeImg(lesson.id) + '" alt="' + (lesson.badge || "") + '" class="w-16 h-16 object-contain shrink-0 ' + (done ? '' : 'grayscale opacity-50') + '" onerror="this.style.display=\'none\'">' +
                '</div>' +

                lockNote +

                '<div class="bg-[#14192d] p-3.5 rounded-2xl border-2 border-cyan-400/50">' +
                    '<h4 class="text-[11px] font-black uppercase tracking-wider text-cyan-300 mb-1">🎯 Nội dung bài học</h4>' +
                    '<p class="text-xs md:text-sm font-bold text-slate-100 leading-relaxed">' + (lesson.desc || "") + '</p>' +
                '</div>' +

                '<div class="grid grid-cols-2 gap-2 text-center">' +
                    '<div class="bg-[#14192d] p-3 rounded-2xl border-2 border-slate-600">' +
                        '<div class="text-[10px] font-black uppercase text-slate-400">Trắc nghiệm</div>' +
                        '<div class="font-cyber text-lg font-black ' + (score >= 8 ? 'text-emerald-400' : 'text-slate-200') + '">' + score + '/10</div>' +
                    '</div>' +
                    '<div class="bg-[#14192d] p-3 rounded-2xl border-2 border-slate-600">' +
                        '<div class="text-[10px] font-black uppercase text-slate-400">Thực hành</div>' +
                        '<div class="font-cyber text-lg font-black ' + (tasks.length && tasksDone === tasks.length ? 'text-emerald-400' : 'text-slate-200') + '">' + tasksDone + '/' + tasks.length + '</div>' +
                    '</div>' +
                '</div>' +

                '<div class="bg-purple-900/30 p-3.5 rounded-2xl border-2 border-purple-400">' +
                    '<h4 class="text-[11px] font-black uppercase tracking-wider text-purple-200 mb-1">🏅 Huy hiệu bài này</h4>' +
                    '<p class="text-xs md:text-sm font-extrabold text-amber-200">' + (lesson.badge || "Chuyên Gia Bài " + lesson.id) +
                    (done ? ' <span class="text-emerald-400">(đã mở khóa)</span>' : ' <span class="text-slate-400">(chưa mở khóa)</span>') + '</p>' +
                '</div>' +

                actionBtn +
                '<p class="text-[11px] font-bold text-slate-400 text-center">Vào học sẽ mở màn hình bài học đầy đủ: 3 buổi lý thuyết, thực hành, trắc nghiệm, giả lập và sân chơi code.</p>' +
            '</div>';
        renderLessonList();
    }

    function renderClassroom() {
        renderChapterTabs();
        renderLessonList();
        renderLessonDetail();
    }

    function selectChapter(chId) {
        sfxClick();
        mobileDetailOpen = false;
        selectedChapter = Number(chId);
        searchQuery = "";
        const input = document.getElementById("labSearchInput");
        if (input) input.value = "";
        const first = LESSONS.find(function (l) { return l.chapterId === selectedChapter; });
        if (first) selectedLessonId = first.id;
        renderClassroom();
    }

    function selectLesson(lessonId) {
        sfxClick();
        mobileDetailOpen = true;
        selectedLessonId = Number(lessonId);
        const lesson = lessonById(selectedLessonId);
        if (lesson && searchQuery) selectedChapter = lesson.chapterId;
        renderClassroom();
    }

    function backToList() {
        mobileDetailOpen = false;
        renderClassroom();
    }

    function badgeImg(id) {
        return "badges/badges-" + String(id).padStart(3, "0") + ".png";
    }

    function renderAchievements() {
        const count = st().completedLessons.length;
        const sumEl = document.getElementById("badgeSummaryCount");
        const coinEl = document.getElementById("totalEarnedCoinsText");
        if (sumEl) sumEl.textContent = count + " / " + LESSONS.length;
        if (coinEl) coinEl.textContent = coinsEarned() + " Xu Vàng";

        const grid = document.getElementById("badgesGrid");
        if (!grid) return;
        grid.innerHTML = LESSONS.map(function (lesson) {
            const unlocked = isDone(lesson.id);
            return '<div onclick="LabUI.enterLesson(' + lesson.id + ')" title="' + (unlocked ? "Bấm để học lại bài này" : "Chưa mở khóa") + '" ' +
                'class="p-3 rounded-2xl border-2 transition-all flex flex-col items-center text-center justify-between cursor-pointer ' +
                (unlocked
                    ? 'bg-gradient-to-b from-purple-700 to-indigo-900 border-amber-400 shadow-[4px_4px_0px_#14192d] hover:brightness-110'
                    : 'bg-[#14192d]/80 border-slate-700 opacity-60 hover:opacity-90') + '">' +
                '<div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-2 border-2 border-[#14192d] bg-[#0f172a] overflow-hidden">' +
                    '<img src="' + badgeImg(lesson.id) + '" alt="' + (lesson.badge || "") + '" class="w-full h-full object-contain ' + (unlocked ? '' : 'grayscale opacity-50') + '" onerror="this.style.display=\'none\'">' +
                '</div>' +
                '<div class="w-full">' +
                    '<div class="text-[10px] font-black uppercase ' + (unlocked ? 'text-amber-300' : 'text-slate-400') + '">Bài ' + String(lesson.id).padStart(2, "0") + '</div>' +
                    '<div class="text-[11px] font-extrabold text-white leading-tight mt-0.5">' + (lesson.badge || "") + '</div>' +
                '</div>' +
                '<div class="mt-2 text-[10px] font-black px-2 py-0.5 rounded-full ' + (unlocked ? 'bg-emerald-400 text-[#14192d]' : 'bg-slate-700 text-slate-300') + '">' +
                    (unlocked ? '+1 🪙 Đã nhận' : '🔒 Chưa mở') +
                '</div></div>';
        }).join("");
    }

    /* ============================== CỬA HÀNG ============================== */
    function closeItemPreview() {
        const overlay = document.getElementById("itemPreviewOverlay");
        if (overlay) overlay.classList.add("hidden");
    }

    // Bấm vào ô xem trước → lớp phóng to to rõ, chạy animation đúng cấp
    function previewItem(itemId) {
        const item = itemById(itemId);
        const overlay = document.getElementById("itemPreviewOverlay");
        if (!item || !overlay) return;
        sfxClick();
        const owned = st().ownedItems.indexOf(itemId) !== -1;
        const statLv = owned ? levelOf(itemId) : 0;
        const lvShow = owned ? visualLevelOf(itemId) : 1;

        const nameEl = document.getElementById("itemPreviewName");
        const metaEl = document.getElementById("itemPreviewMeta");
        const descEl = document.getElementById("itemPreviewDesc");
        const emojiEl = document.getElementById("itemPreviewEmoji");
        const spriteEl = document.getElementById("itemPreviewSprite");
        if (nameEl) nameEl.textContent = item.name;
        if (descEl) descEl.textContent = item.desc;
        let meta = "Vị trí: " + SLOT_NAMES[item.slot] + " • ";
        if (!owned) meta += "Chưa sở hữu • Giá " + item.price + " Xu";
        else {
            meta += "Cấp " + statLv + "/" + MAX_ITEM_LEVEL;
            if (lvShow !== statLv) meta += " • Hình dáng Cấp " + lvShow;
            meta += (statLv >= MAX_ITEM_LEVEL) ? " • Tối đa" : " • Nâng cấp " + upgradeCost(item, statLv) + " Xu";
        }
        if (metaEl) metaEl.textContent = meta;

        if (emojiEl) { emojiEl.textContent = item.icon; emojiEl.classList.remove("hidden"); }
        if (spriteEl) {
            spriteEl.className = "hidden absolute inset-0";
            spriteEl.style.backgroundImage = "";
            spriteEl.removeAttribute("data-frames");
        }

        resolveSheet(itemId, lvShow, function (sheet) {
            if (!sheet || !spriteEl) return;
            spriteEl.style.backgroundImage = 'url("' + sheet.url + '")';
            spriteEl.style.backgroundSize = (sheet.cols * 100) + '% ' + (sheet.rows * 100) + '%';
            if (sheet.anim) {
                spriteEl.dataset.frames = String(sheet.frames);
                spriteEl.className = "item-sheet-anim absolute inset-0";
                spriteEl.style.backgroundPosition = "0% 0%";
            } else {
                const px = sheet.cols > 1 ? (sheet.col * 100 / (sheet.cols - 1)) : 0;
                const py = sheet.rows > 1 ? (sheet.row * 100 / (sheet.rows - 1)) : 0;
                spriteEl.style.backgroundPosition = px + '% ' + py + '%';
                spriteEl.className = "absolute inset-0";
            }
            spriteEl.classList.remove("hidden");
            if (emojiEl) emojiEl.classList.add("hidden");
        });
        overlay.classList.remove("hidden");
    }
    // 10 node số 1..10: node ≤ cấp đã nâng thì bấm được để chọn hình dáng hiển thị
    function levelPips(itemId, lv) {
        const cur = visualLevelOf(itemId);
        let html = '<div class="flex gap-1 mt-2" title="Chọn cấp hình dáng hiển thị (chỉ số vẫn theo Cấp ' + lv + ')">';
        for (let i = 1; i <= MAX_ITEM_LEVEL; i++) {
            const unlocked = i <= lv;
            const sel = unlocked && i === cur;
            html += '<button type="button" ' +
                (unlocked ? 'onclick="event.stopPropagation(); LabUI.setItemSkin(\'' + itemId + '\', ' + i + ')"' : 'disabled') + ' ' +
                'title="' + (sel ? 'Đang hiển thị Cấp ' + i : unlocked ? 'Chọn hình dáng Cấp ' + i : 'Chưa nâng tới Cấp ' + i) + '" ' +
                'class="h-5 flex-1 rounded-md border text-[10px] font-black leading-none transition-colors ' +
                (sel ? "bg-cyan-400 text-[#14192d] border-cyan-200"
                    : unlocked ? "bg-cyan-950 text-cyan-300 border-cyan-500/60 hover:bg-cyan-800 hover:text-white"
                    : "bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed") + '">' + i + '</button>';
        }
        html += '</div>';
        if (cur !== lv) {
            html += '<div class="text-[10px] font-bold text-slate-400 mt-1 text-center">Đang xem hình dáng Cấp ' + cur + ' • chỉ số Cấp ' + lv + '</div>';
        }
        return html;
    }

    function renderShop() {
        closeItemPreview();
        const balanceEl = document.getElementById("shopCoinBalance");
        const eqCountEl = document.getElementById("shopEquippedCount");
        if (balanceEl) balanceEl.textContent = coins() + " Xu";
        if (eqCountEl) eqCountEl.textContent = st().equippedItems.length + " / 5";

        const grid = document.getElementById("shopItemsGrid");
        if (!grid) return;
        grid.innerHTML = SHOP_ITEMS.map(function (item) {
            const owned = st().ownedItems.indexOf(item.id) !== -1;
            const equipped = st().equippedItems.indexOf(item.id) !== -1;
            const lv = owned ? levelOf(item.id) : 0;
            const showLv = Math.max(1, lv);
            const canAfford = coins() >= item.price;

            let levelTag, actions;
            if (!owned) {
                levelTag = '<span class="px-2 py-0.5 rounded-lg text-[10px] font-black bg-slate-800 text-slate-300 border border-slate-600">Chưa sở hữu</span>';
                actions =
                    '<button onclick="LabUI.buyItem(\'' + item.id + '\')" ' + (canAfford ? "" : "disabled") + ' ' +
                    'class="cel-btn w-full py-2.5 rounded-xl font-black text-xs md:text-sm flex items-center justify-center gap-1.5 ' +
                    (canAfford ? "bg-amber-400 hover:bg-amber-300 text-[#14192d]" : "bg-slate-700 text-slate-400 cursor-not-allowed") + '">' +
                    '🪙 Mua với ' + item.price + ' Xu</button>';
            } else {
                levelTag = '<span class="px-2 py-0.5 rounded-lg text-[10px] font-black bg-cyan-950 text-cyan-300 border border-cyan-500/60">Cấp ' + lv + '/' + MAX_ITEM_LEVEL + '</span>';
                let upgradeBtn;
                if (lv >= MAX_ITEM_LEVEL) {
                    upgradeBtn = '<div class="w-full py-2.5 rounded-xl font-black text-xs md:text-sm text-center bg-amber-400/15 text-amber-300 border-2 border-amber-400/50">🏆 Cấp tối đa</div>';
                } else {
                    const cost = upgradeCost(item, lv);
                    const canUp = coins() >= cost;
                    upgradeBtn =
                        '<button onclick="LabUI.upgradeItem(\'' + item.id + '\')" ' + (canUp ? "" : "disabled") + ' ' +
                        'class="cel-btn w-full py-2.5 rounded-xl font-black text-xs md:text-sm flex items-center justify-center gap-1.5 ' +
                        (canUp ? "bg-emerald-400 hover:bg-emerald-300 text-[#14192d]" : "bg-slate-700 text-slate-400 cursor-not-allowed") + '">' +
                        '⬆️ Nâng cấp — ' + cost + ' Xu</button>';
                }
                const equipBtn = equipped
                    ? '<button onclick="LabUI.toggleEquipItem(\'' + item.id + '\')" class="cel-btn w-full py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs md:text-sm">⬇️ Tháo khỏi Robot</button>'
                    : '<button onclick="LabUI.toggleEquipItem(\'' + item.id + '\')" class="cel-btn w-full py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#14192d] font-black text-xs md:text-sm">⚡ Gắn lên Robot</button>';
                actions = upgradeBtn + equipBtn;
            }

            return '<div class="bg-[#14192d] p-4 rounded-2xl border-2 ' + (equipped ? "border-cyan-400" : "border-[#0b0e1a]") + ' flex flex-col justify-between gap-3">' +
                '<div><div class="flex items-start justify-between gap-2 mb-2">' +
                    '<span class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase bg-indigo-900 text-cyan-300 border border-cyan-500/40">Vị trí: ' + SLOT_NAMES[item.slot] + '</span>' +
                    levelTag +
                '</div>' +
                '<button type="button" onclick="event.stopPropagation(); LabUI.previewItem(\'' + item.id + '\')" title="Bấm để xem to" ' +
                'class="w-36 h-36 mx-auto mb-2 rounded-3xl bg-[#1e274d] border-4 border-[#14192d] hover:border-cyan-400 transition-colors flex items-center justify-center overflow-hidden relative cursor-zoom-in">' +
                    '<span class="text-6xl">' + item.icon + '</span>' +
                    '<div class="item-sheet-preview hidden absolute inset-0" data-item="' + item.id + '" ' +
                    'style="background-repeat:no-repeat;background-position:0% 0%;"></div>' +
                '</button>' +
                '<h4 class="font-cyber text-base font-black text-white text-center">' + item.name + '</h4>' +
                '<p class="text-xs text-slate-300 font-semibold mt-1 leading-relaxed">' + item.desc + '</p>' +
                (owned ? levelPips(item.id, lv) : "") +
                '</div>' +
                '<div class="flex flex-col gap-2">' + actions + '</div></div>';
        }).join("");

        // Gắn ảnh ô xem trước nếu kho ảnh đã có sheet của món đó (theo cấp đang có / cấp 1)
        SHOP_ITEMS.forEach(function (item) {
            const lvShow = Math.max(1, visualLevelOf(item.id));
            resolveSheet(item.id, lvShow, function (sheet) {
                if (!sheet) return;
                const box = grid.querySelector('.item-sheet-preview[data-item="' + item.id + '"]');
                if (!box) return;
                box.style.backgroundImage = 'url("' + sheet.url + '")';
                box.style.backgroundSize = (sheet.cols * 100) + '% ' + (sheet.rows * 100) + '%';
                if (sheet.anim) {
                    box.dataset.frames = String(sheet.frames);
                    box.classList.add("item-sheet-anim");
                    box.style.backgroundPosition = "0% 0%";
                } else {
                    // Với background-size = cols×rows lần ô, % background-position dương sẽ dịch ảnh sang trái/trên
                    const px = sheet.cols > 1 ? (sheet.col * 100 / (sheet.cols - 1)) : 0;
                    const py = sheet.rows > 1 ? (sheet.row * 100 / (sheet.rows - 1)) : 0;
                    box.style.backgroundPosition = px + '% ' + py + '%';
                }
                box.classList.remove("hidden");
                const iconEl = box.previousElementSibling;
                if (iconEl) iconEl.classList.add("hidden");
            });
        });
    }

    function buyItem(itemId) {
        const item = itemById(itemId);
        if (!item || st().ownedItems.indexOf(itemId) !== -1) return;

        if (coins() < item.price) {
            sfxError();
            labToast("❌ Không đủ Xu Vàng! Hãy học thêm bài mới để nhận xu nhé.", "bg-rose-500 text-white");
            return;
        }

        const s = st();
        s.ownedItems.push(itemId);
        s.itemLevels[itemId] = 1;

        if (s.equippedItems.length < 5) {
            const sameSlot = s.equippedItems.some(function (eqId) {
                const found = itemById(eqId);
                return found && found.slot === item.slot;
            });
            if (!sameSlot) s.equippedItems.push(itemId);
        }

        save();
        sfxCoin();
        refresh();
        labToast('🎉 Đã sở hữu "' + item.name + '" (Cấp 1)!', "bg-emerald-400 text-[#14192d]");
    }

    function upgradeItem(itemId) {
        const item = itemById(itemId);
        const s = st();
        if (!item || s.ownedItems.indexOf(itemId) === -1) return;
        const lv = levelOf(itemId);
        if (lv >= MAX_ITEM_LEVEL) return;
        const cost = upgradeCost(item, lv);
        if (coins() < cost) {
            sfxError();
            labToast("❌ Không đủ Xu Vàng! Cần " + cost + " Xu để nâng cấp.", "bg-rose-500 text-white");
            return;
        }
        s.itemLevels[itemId] = lv + 1;
        s.itemSkins[itemId] = lv + 1; // hiển thị ngay hình dáng cấp mới
        save();
        sfxCoin();
        refresh();
        labToast('⬆️ "' + item.name + '" đã lên Cấp ' + (lv + 1) + '/' + MAX_ITEM_LEVEL + '!', "bg-emerald-400 text-[#14192d]");
    }

    function toggleEquipItem(itemId) {
        const item = itemById(itemId);
        const s = st();
        if (!item || s.ownedItems.indexOf(itemId) === -1) return;

        const idx = s.equippedItems.indexOf(itemId);
        if (idx !== -1) {
            s.equippedItems.splice(idx, 1);
            sfxClick();
            save();
            refresh();
            labToast('⬇️ Đã tháo "' + item.name + '" khỏi Chip-Bot.', "bg-slate-700 text-white");
            renderShop();
            return;
        }

        if (s.equippedItems.length >= 5) {
            sfxError();
            labToast("⚠️ Robot chỉ gắn được tối đa 5 vật phẩm! Hãy tháo bớt 1 món cũ trước.", "bg-amber-400 text-[#14192d]");
            return;
        }

        const sameSlotIdx = s.equippedItems.findIndex(function (eqId) {
            const found = itemById(eqId);
            return found && found.slot === item.slot;
        });
        if (sameSlotIdx !== -1) s.equippedItems.splice(sameSlotIdx, 1);

        s.equippedItems.push(itemId);
        sfxEquip();
        save();
        refresh();
        labToast('⚡ Đã trang bị "' + item.name + '" cho Chip-Bot!', "bg-cyan-400 text-[#14192d]");
        renderShop();
    }

    /* ======================= ĐIỀU HƯỚNG MÀN HÌNH ======================= */
    function showLab() {
        const lab = document.getElementById("lab-screen");
        const lesson = document.getElementById("lesson-screen");
        if (lab) lab.classList.remove("is-hidden");
        if (lesson) lesson.classList.remove("is-active");
        document.body.classList.add("lab-mode");
        refresh();
        fitLabStage();
        if (window.location.search) {
            try { history.replaceState(null, "", window.location.pathname); } catch (e) { }
        }
        window.scrollTo(0, 0);
    }

    function showLessonScreen() {
        const lab = document.getElementById("lab-screen");
        const lesson = document.getElementById("lesson-screen");
        if (lab) lab.classList.add("is-hidden");
        if (lesson) lesson.classList.add("is-active");
        document.body.classList.remove("lab-mode");
    }

    function enterLesson(lessonId) {
        const idx = lessonIndex(lessonId);
        if (idx < 0) return;

        if (!isUnlocked(lessonId)) {
            sfxError();
            const prev = LESSONS[idx - 1];
            labToast("🔒 Bài đang khóa! Bé cần ≥ 8/10 điểm trắc nghiệm bài " + (prev ? String(prev.id).padStart(2, "0") : "trước") + " để mở.", "bg-amber-400 text-[#14192d]");
            return;
        }

        const modal = document.getElementById("classroomModal");
        if (modal) modal.classList.add("hidden");
        const ach = document.getElementById("achievementsModal");
        if (ach) ach.classList.add("hidden");

        showLessonScreen();
        if (typeof loadLesson === "function") loadLesson(idx);
        window.scrollTo(0, 0);
    }

    /* ============================ ĐỒNG BỘ UI ============================ */
    function refresh() {
        normalizeState();
        updateHUD();
        renderRobotAppearance();
        const classroom = document.getElementById("classroomModal");
        if (classroom && !classroom.classList.contains("hidden")) renderClassroom();
        const achievements = document.getElementById("achievementsModal");
        if (achievements && !achievements.classList.contains("hidden")) renderAchievements();
        const shop = document.getElementById("shopModal");
        if (shop && !shop.classList.contains("hidden")) renderShop();
    }

    function resetProgress() {
        const s = st();
        s.completedLessons = [];
        s.badges = [];
        s.tasksDone = {};
        s.quizScores = {};
        s.ownedItems = [];
        s.itemLevels = {};
        s.itemSkins = {};
        s.equippedItems = [];
        s.soundEnabled = true;
        lastSpokenLessonId = null;
        save();
        closeModal("resetModal");
        const classroom = document.getElementById("classroomModal");
        if (classroom) classroom.classList.add("hidden");
        selectedChapter = CHAPTERS.length ? CHAPTERS[0].id : 1;
        selectedLessonId = LESSONS.length ? LESSONS[0].id : null;
        refresh();
        const dialogue = document.getElementById("robotDialogue");
        if (dialogue) {
            dialogue.innerHTML = "Hệ thống đã khởi động lại! Chạm vào mình để ôn bài nhé!";
            robotSay(dialogue.innerHTML);
        }
        labToast("🔄 Đã xóa toàn bộ tiến độ và bắt đầu lại từ Bài 01!", "bg-cyan-400 text-[#14192d]");
        if (typeof renderSidebar === "function") renderSidebar();
        if (typeof loadLesson === "function" && LESSONS.length) loadLesson(0);
    }

    /* ============================== KHỞI TẠO ============================== */
    function init(lessons) {
        LESSONS = Array.isArray(lessons) ? lessons : [];
        CHAPTERS = [];
        LESSONS.forEach(function (l) {
            if (!CHAPTERS.some(function (c) { return c.id === l.chapterId; })) {
                CHAPTERS.push({ id: l.chapterId, title: l.chapterTitle });
            }
        });
        CHAPTERS.sort(function (a, b) { return a.id - b.id; });

        normalizeState();

        // Mở sẵn chương + bài đang học dở (bài đầu tiên chưa hoàn thành)
        const nextLesson = LESSONS.find(function (l) { return !isDone(l.id); }) || LESSONS[0];
        selectedChapter = nextLesson ? nextLesson.chapterId : 1;
        selectedLessonId = nextLesson ? nextLesson.id : null;

        const search = document.getElementById("labSearchInput");
        if (search) {
            search.addEventListener("input", function (e) {
                searchQuery = e.target.value || "";
                renderLessonList();
                if (searchQuery.trim()) {
                    const first = LESSONS.find(function (l) { return lessonMatches(l, searchQuery.toLowerCase().trim()); });
                    if (first) { selectedLessonId = first.id; renderLessonDetail(); }
                }
            });
        }

        // Bấm ra nền tối để đóng modal
        ["classroomModal", "achievementsModal", "shopModal", "gamePortalModal", "resetModal"].forEach(function (id) {
            const modal = document.getElementById(id);
            if (modal) {
                modal.addEventListener("click", function (e) {
                    if (e.target === modal) modal.classList.add("hidden");
                });
            }
        });
        document.addEventListener("keydown", function (e) {
            if (e.key !== "Escape") return;
            ["classroomModal", "achievementsModal", "shopModal", "gamePortalModal", "resetModal"].forEach(function (id) {
                const modal = document.getElementById(id);
                if (modal) modal.classList.add("hidden");
            });
        });

        refresh();
        fitLabStage();
        window.addEventListener("resize", fitLabStage);
        window.addEventListener("orientationchange", fitLabStage);

        // Bộ đếm khung hình sprite (nhẹ: chỉ đổi toạ độ vài phần tử, chạy ~8 lần/giây)
        if (!spriteTick._timer) {
            spriteTick._timer = setInterval(spriteTick, Math.round(1000 / ITEM_SPRITE.fps));
        }
    }

    // Cho phép markup gọi trực tiếp như bản lab.html gốc
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.toggleSound = toggleSound;
    window.robotSpeakRandomKnowledge = robotSpeakRandomKnowledge;
    window.resetProgress = resetProgress;

    return {
        init: init,
        refresh: refresh,
        showLab: showLab,
        showLessonScreen: showLessonScreen,
        enterLesson: enterLesson,
        selectChapter: selectChapter,
        selectLesson: selectLesson,
        backToList: backToList,
        openModal: openModal,
        closeModal: closeModal,
        previewItem: previewItem,
        closeItemPreview: closeItemPreview,
        buyItem: buyItem,
        upgradeItem: upgradeItem,
        toggleEquipItem: toggleEquipItem,
        upgradeCost: upgradeCost,
        levelOf: levelOf,
        visualLevelOf: visualLevelOf,
        setItemSkin: setItemSkin,
        coins: coins,
        coinsEarned: coinsEarned,
        coinsSpent: coinsSpent,
        toast: labToast,
        sfxClick: sfxClick,
        sfxCoin: sfxCoin,
        sfxError: sfxError,
        sfxEquip: sfxEquip,
        SHOP_ITEMS: SHOP_ITEMS,
        ITEM_SPRITE: ITEM_SPRITE,
        MAX_ITEM_LEVEL: MAX_ITEM_LEVEL
    };
})();
