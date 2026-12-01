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

    /* Vật phẩm nâng cấp Chip-Bot: SVG vẽ đè lên robot theo từng slot */
    const SHOP_ITEMS = [
        {
            id: "wifi_antenna", name: "Ăng-ten Wi-Fi Siêu Tốc", slot: "head", price: 2, icon: "📡",
            desc: "Tăng tốc độ bắt sóng tri thức từ Internet (Bài 9 & 31).",
            svg: `<line x1="130" y1="28" x2="130" y2="2" stroke="#14192d" stroke-width="6" stroke-linecap="round"/>
                  <circle cx="130" cy="0" r="8" fill="#ff6d00" stroke="#14192d" stroke-width="4"/>
                  <path d="M 112 -8 A 22 22 0 0 1 148 -8" fill="none" stroke="#00f0ff" stroke-width="4" stroke-linecap="round"/>
                  <path d="M 102 -16 A 34 34 0 0 1 158 -16" fill="none" stroke="#ffd60a" stroke-width="4" stroke-linecap="round"/>`
        },
        {
            id: "vr_visor", name: "Kính Thực Tế Ảo Cyber-VR", slot: "eyes", price: 3, icon: "🥽",
            desc: "Kính quét mã nguồn HTML/CSS siêu nét (Bài 22 & 43).",
            svg: `<rect x="72" y="54" width="116" height="34" rx="14" fill="#ff007f" fill-opacity="0.88" stroke="#14192d" stroke-width="5"/>
                  <line x1="84" y1="64" x2="118" y2="64" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
                  <line x1="142" y1="64" x2="174" y2="64" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`
        },
        {
            id: "quantum_core", name: "Lõi Năng Lượng CPU Lượng Tử", slot: "chest", price: 3, icon: "⚛️",
            desc: "Nâng cấp bộ xử lý trung tâm cực mạnh (Bài 3 & 28).",
            svg: `<rect x="92" y="146" width="76" height="50" rx="14" fill="#3b0764" stroke="#14192d" stroke-width="4"/>
                  <polygon points="130,152 146,171 130,190 114,171" fill="#ffd60a" stroke="#14192d" stroke-width="3.5"/>
                  <circle cx="130" cy="171" r="6" fill="#00f0ff"/>`
        },
        {
            id: "jetpack_wings", name: "Cánh Phản Lực Cloud-Jet", slot: "back", price: 4, icon: "🚀",
            desc: "Động cơ phản lực giúp Chip-Bot bay lượn siêu tốc trong Lab!",
            svg: `<polygon points="74,135 20,105 32,175 74,185" fill="#ff6d00" stroke="#14192d" stroke-width="5" stroke-linejoin="round"/>
                  <polygon points="186,135 240,105 228,175 186,185" fill="#ff6d00" stroke="#14192d" stroke-width="5" stroke-linejoin="round"/>
                  <polygon points="68,145 34,126 42,165 68,172" fill="#ffd60a"/>
                  <polygon points="192,145 226,126 218,165 192,172" fill="#ffd60a"/>`
        },
        {
            id: "defender_drone", name: "Khiên Drone Windows Defender", slot: "companion", price: 4, icon: "🛡️",
            desc: "Trợ thủ bay bảo vệ hệ thống khỏi virus & mã độc (Bài 27 & 39).",
            svg: `<g transform="translate(212, 36)">
                    <path d="M 18 0 L 36 8 L 36 24 C 36 36 18 44 18 44 C 18 44 0 36 0 24 L 0 8 Z" fill="#06d6a0" stroke="#14192d" stroke-width="4.5" stroke-linejoin="round"/>
                    <path d="M 11 22 L 16 28 L 27 15" fill="none" stroke="#14192d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>`
        },
        {
            id: "code_crown", name: "Vương Miện Code Master", slot: "head", price: 6, icon: "👑",
            desc: "Biểu tượng tối cao của Nhà Sáng Tạo Phần Mềm Nhí (Bài 63).",
            svg: `<polygon points="88,30 96,4 114,20 130,0 146,20 164,4 172,30" fill="#ffd60a" stroke="#14192d" stroke-width="5" stroke-linejoin="round"/>
                  <circle cx="130" cy="18" r="5" fill="#f43f5e" stroke="#14192d" stroke-width="2.5"/>`
        },
        {
            id: "cyber_glasses", name: "Kính Râm Hacker Ngầu Lòi", slot: "eyes", price: 2, icon: "🕶️",
            desc: "Phong cách cực chất khi viết JavaScript (Bài 47 & 53).",
            svg: `<polygon points="78,58 124,58 118,84 84,84" fill="#14192d" stroke="#00f0ff" stroke-width="3.5"/>
                  <polygon points="136,58 182,58 176,84 142,84" fill="#14192d" stroke="#00f0ff" stroke-width="3.5"/>
                  <line x1="124" y1="64" x2="136" y2="64" stroke="#00f0ff" stroke-width="4"/>`
        },
        {
            id: "mini_pet_bot", name: "Thú Cưng Bay Bit-Pet", slot: "companion", price: 5, icon: "🛸",
            desc: "Đĩa bay AI mini đồng hành cùng Chip-Bot khám phá dữ liệu.",
            svg: `<g transform="translate(12, 38)">
                    <ellipse cx="22" cy="24" rx="20" ry="9" fill="#a855f7" stroke="#14192d" stroke-width="4"/>
                    <path d="M 10 22 A 12 12 0 0 1 34 22" fill="#00f0ff" stroke="#14192d" stroke-width="3.5"/>
                    <circle cx="14" cy="25" r="2.5" fill="#ffd60a"/>
                    <circle cx="22" cy="26" r="2.5" fill="#ffd60a"/>
                    <circle cx="30" cy="25" r="2.5" fill="#ffd60a"/>
                  </g>`
        }
    ];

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
        const fallback = { completedLessons: [], quizScores: {}, tasksDone: {}, badges: [], ownedItems: [], equippedItems: [], soundEnabled: true };
        const s = (typeof userState !== "undefined" && userState) ? userState : fallback;
        // Luôn bảo đảm đủ trường (dữ liệu cũ trong Local Storage có thể thiếu)
        if (!Array.isArray(s.completedLessons)) s.completedLessons = [];
        if (!Array.isArray(s.badges)) s.badges = [];
        if (!s.tasksDone || typeof s.tasksDone !== "object") s.tasksDone = {};
        if (!s.quizScores || typeof s.quizScores !== "object") s.quizScores = {};
        if (!Array.isArray(s.ownedItems)) s.ownedItems = [];
        if (!Array.isArray(s.equippedItems)) s.equippedItems = [];
        if (s.soundEnabled === undefined) s.soundEnabled = true;
        return s;
    }

    function normalizeState() {
        const s = st();
        if (!Array.isArray(s.completedLessons)) s.completedLessons = [];
        if (!Array.isArray(s.badges)) s.badges = [];
        if (!s.tasksDone || typeof s.tasksDone !== "object") s.tasksDone = {};
        if (!s.quizScores || typeof s.quizScores !== "object") s.quizScores = {};
        if (!Array.isArray(s.ownedItems)) s.ownedItems = [];
        if (!Array.isArray(s.equippedItems)) s.equippedItems = [];
        if (s.soundEnabled === undefined) s.soundEnabled = true;
    }

    function coinsEarned() {
        return st().completedLessons.length;
    }

    function coinsSpent() {
        return st().ownedItems.reduce(function (sum, id) {
            const it = SHOP_ITEMS.find(function (x) { return x.id === id; });
            return sum + (it ? it.price : 0);
        }, 0);
    }

    function coins() {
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
            const item = SHOP_ITEMS.find(function (i) { return i.id === itemId; });
            if (item && layers[item.slot]) layers[item.slot].innerHTML += item.svg;
        });
        const badge = document.getElementById("robotEquipBadge");
        if (badge) badge.textContent = st().equippedItems.length + "/5 món";
    }

    function robotSpeakRandomKnowledge() {
        sfxRobot();
        const dialogueEl = document.getElementById("robotDialogue");
        const bubbleEl = document.getElementById("robotSpeechBubble");
        if (!dialogueEl) return;
        if (bubbleEl) {
            bubbleEl.style.transform = "scale(0.97)";
            setTimeout(function () { bubbleEl.style.transform = "scale(1)"; }, 120);
        }

        if (st().completedLessons.length === 0) {
            dialogueEl.innerHTML = 'Em chưa hoàn thành bài học nào! Hãy mở <b>📘 Phòng Học</b> ở bên trái để học bài đầu tiên và nhận <b>Xu Vàng</b> nhé!';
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
    function renderShop() {
        const balanceEl = document.getElementById("shopCoinBalance");
        const eqCountEl = document.getElementById("shopEquippedCount");
        if (balanceEl) balanceEl.textContent = coins() + " Xu";
        if (eqCountEl) eqCountEl.textContent = st().equippedItems.length + " / 5";

        const slotsPreview = document.getElementById("equippedSlotsPreview");
        if (slotsPreview) {
            let html = "";
            for (let i = 0; i < 5; i++) {
                const eqId = st().equippedItems[i];
                const eqItem = SHOP_ITEMS.find(function (x) { return x.id === eqId; });
                html += '<div title="' + (eqItem ? "Đang gắn: " + eqItem.name : "Ô trống") + '" ' +
                    'class="w-9 h-9 rounded-xl border-2 border-[#14192d] flex items-center justify-center text-base font-black ' +
                    (eqItem ? "bg-cyan-400 text-[#14192d]" : "bg-slate-800 text-slate-400") + '">' +
                    (eqItem ? eqItem.icon : (i + 1)) + '</div>';
            }
            slotsPreview.innerHTML = html;
        }

        const grid = document.getElementById("shopItemsGrid");
        if (!grid) return;
        grid.innerHTML = SHOP_ITEMS.map(function (item) {
            const owned = st().ownedItems.indexOf(item.id) !== -1;
            const equipped = st().equippedItems.indexOf(item.id) !== -1;
            const canAfford = coins() >= item.price;

            let btn = "";
            if (!owned) {
                btn = '<button onclick="LabUI.buyItem(\'' + item.id + '\')" ' + (canAfford ? "" : "disabled") + ' ' +
                    'class="cel-btn w-full py-2.5 rounded-xl font-black text-xs md:text-sm flex items-center justify-center gap-1.5 ' +
                    (canAfford ? "bg-amber-400 hover:bg-amber-300 text-[#14192d]" : "bg-slate-700 text-slate-400 cursor-not-allowed") + '">' +
                    '🪙 Mua với ' + item.price + ' Xu</button>';
            } else if (equipped) {
                btn = '<button onclick="LabUI.toggleEquipItem(\'' + item.id + '\')" class="cel-btn w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs md:text-sm">⬇️ Tháo khỏi Robot</button>';
            } else {
                btn = '<button onclick="LabUI.toggleEquipItem(\'' + item.id + '\')" class="cel-btn w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#14192d] font-black text-xs md:text-sm">⚡ Gắn lên Robot</button>';
            }

            return '<div class="bg-[#14192d] p-4 rounded-2xl border-2 ' + (equipped ? "border-cyan-400" : "border-[#0b0e1a]") + ' flex flex-col justify-between gap-3">' +
                '<div><div class="flex items-start justify-between gap-2 mb-2">' +
                    '<div class="w-12 h-12 rounded-2xl bg-[#1e274d] border-2 border-[#14192d] flex items-center justify-center text-2xl">' + item.icon + '</div>' +
                    '<span class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase bg-indigo-900 text-cyan-300 border border-cyan-500/40">Vị trí: ' + SLOT_NAMES[item.slot] + '</span>' +
                '</div>' +
                '<h4 class="font-cyber text-base font-black text-white">' + item.name + '</h4>' +
                '<p class="text-xs text-slate-300 font-semibold mt-1 leading-relaxed">' + item.desc + '</p></div>' +
                '<div>' + btn + '</div></div>';
        }).join("");
    }

    function buyItem(itemId) {
        const item = SHOP_ITEMS.find(function (i) { return i.id === itemId; });
        if (!item || st().ownedItems.indexOf(itemId) !== -1) return;

        if (coins() < item.price) {
            sfxError();
            labToast("❌ Không đủ Xu Vàng! Hãy học thêm bài mới để nhận xu nhé.", "bg-rose-500 text-white");
            return;
        }

        const s = st();
        s.ownedItems.push(itemId);

        if (s.equippedItems.length < 5) {
            const sameSlot = s.equippedItems.some(function (eqId) {
                const found = SHOP_ITEMS.find(function (x) { return x.id === eqId; });
                return found && found.slot === item.slot;
            });
            if (!sameSlot) s.equippedItems.push(itemId);
        }

        save();
        sfxCoin();
        refresh();
        labToast('🎉 Đã sở hữu "' + item.name + '"!', "bg-emerald-400 text-[#14192d]");
        renderShop();
    }

    function toggleEquipItem(itemId) {
        const item = SHOP_ITEMS.find(function (i) { return i.id === itemId; });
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
            const found = SHOP_ITEMS.find(function (x) { return x.id === eqId; });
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
        if (dialogue) dialogue.innerHTML = "Hệ thống đã khởi động lại! Chạm vào mình để ôn bài nhé!";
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
        buyItem: buyItem,
        toggleEquipItem: toggleEquipItem,
        coins: coins,
        toast: labToast,
        sfxClick: sfxClick,
        sfxCoin: sfxCoin,
        sfxError: sfxError,
        sfxEquip: sfxEquip,
        SHOP_ITEMS: SHOP_ITEMS
    };
})();
