/* ============================================================
   MINIGAME DEEP — cơ chế có độ sâu cho Bài 06–20
   • fallfiles  : xếp tệp rơi (arcade, combo, 3 tim, tăng tốc)
   • pipeline   : dây chuyền dữ liệu (lưới + băng tải + khối tính toán, có par)
   • library    : tự thiết kế cây thư mục rồi bị chấm điểm
   Gọi: window.buildDeepGames(API) -> { id: game }
   ============================================================ */
(function () {
    "use strict";

    function shuffle(a) {
        const r = a.slice();
        for (let i = r.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = r[i]; r[i] = r[j]; r[j] = t;
        }
        return r;
    }

    window.buildDeepGames = function (API) {
        const setHeader = API.setHeader;
        const feedback = API.feedback;
        const progress = API.progress;
        const addScore = API.addScore;
        const finish = API.finish;
        const state = API.state;
        const stage = API.stage;
        const $ = function (s, r) { return (r || document).querySelector(s); };
        const $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
        const FX = window.MGfx || {};

        /* =====================================================================
           1) GAME XẾP TỆP RƠI — arcade
           ===================================================================== */
        function makeFallArcade(cfg) {
            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    if (this._key) window.removeEventListener("keydown", this._key);
                    setHeader(cfg.icon, cfg.title, cfg.sub);
                    state.maxPoints = cfg.goal * 10;
                    this.hearts = 3;
                    this.combo = 0;
                    this.bestCombo = 0;
                    this.solved = 0;
                    this.level = 1;
                    this.files = [];
                    this.spawnIn = 900;
                    this.over = false;
                    this.showExt = cfg.extToggle ? false : null;
                    this.pool = shuffle(cfg.pool);
                    this.cursor = 0;
                    this.phase = "ready";
                    this.render();
                    this.bindKeys();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.loop(performance.now()); }, 40);
                },
                /* ---- màn bắt đầu + đếm ngược 3-2-1 ---- */
                showCover: function () {
                    const self = this;
                    const gate = $("#gate", stage);
                    if (!gate) return;
                    gate.classList.add("show");
                    gate.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">' + (cfg.coverIco || cfg.icon) + '</div>' +
                            '<div class="mgd-cover-title">' + (cfg.coverTitle || cfg.title) + '</div>' +
                            '<div class="mgd-cover-sub">' + (cfg.coverSub || cfg.sub) + '</div>' +
                            '<button class="mgd-start" id="arcadestart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">' + (cfg.coverTip || 'Trong lúc chơi: bấm <b>số 1–4</b> để chọn thùng') + '</div>' +
                        '</div>';
                    const sb = $("#arcadestart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const bins = $("#bins", stage);
                    if (bins) bins.classList.add("dim");
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const gate = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div>' +
                                '<div class="mgd-cover-sub">Sẵn sàng… nhìn phần sau dấu chấm!</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--;
                            setTimeout(step, 700);
                        } else {
                            gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                gate.classList.remove("show");
                                gate.innerHTML = "";
                                self.phase = "play";
                                const bins = $("#bins", stage);
                                if (bins) bins.classList.remove("dim");
                                self.lastT = performance.now();
                                self.spawnIn = 200;
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    const self = this;
                    progress(this.solved, cfg.goal);
                    stage.innerHTML =
                        '<div class="mgd-hud">' +
                            '<span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-combo" id="combo">Chuỗi ×1</span>' +
                            (cfg.extToggle ? '<button class="mgd-toggle" id="exttoggle">👁️ Hiện đuôi tệp</button>' : '') +
                        '</div>' +
                        '<div class="mgd-arena" id="arena"><div class="mgd-floor"></div>' +
                            '<div class="mgd-gate" id="gate"></div></div>' +
                        '<div class="mgd-bins" id="bins"></div>';
                    const bins = $("#bins", stage);
                    cfg.bins.forEach(function (b, i) {
                        const el = document.createElement("button");
                        el.className = "mgd-bin";
                        el.dataset.bin = b.id;
                        el.innerHTML = '<span class="ico">' + b.icon + '</span><span>' + b.label + '</span><kbd>' + (i + 1) + '</kbd>';
                        el.onclick = function () { self.answer(b.id); };
                        bins.appendChild(el);
                    });
                    if (cfg.extToggle) {
                        $("#exttoggle", stage).onclick = function () { self.toggleExt(); };
                    }
                    this.paintHud();
                },
                paintHud: function () {
                    const hearts = $("#hearts", stage);
                    if (hearts) hearts.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const combo = $("#combo", stage);
                    if (combo) combo.textContent = "Chuỗi ×" + (this.combo + 1) + (this.bestCombo > 1 ? "  (kỷ lục ×" + this.bestCombo + ")" : "");
                },
                toggleExt: function () {
                    this.showExt = !this.showExt;
                    const btn = $("#exttoggle", stage);
                    if (btn) btn.classList.toggle("on", this.showExt);
                    this.files.forEach(function (f) {
                        const nm = f.el.querySelector(".nm");
                        if (nm) nm.textContent = this.nameOf(f);
                    }, this);
                    feedback(this.showExt ? "👁️ Đã bật hiện đuôi — nhìn kỹ phần sau dấu chấm cuối cùng!" : "👁️ Đã ẩn đuôi tệp — cẩn thận, tệp xấu sẽ giả dạng!", "hint");
                },
                nameOf: function (f) {
                    return this.showExt ? f.real : f.shown;
                },
                binOf: function (f) {
                    return cfg.binOf ? cfg.binOf(f) : f.bin;
                },
                bindKeys: function () {
                    const self = this;
                    this._key = function (e) {
                        if (self.over) return;
                        if (self.phase === "ready") {
                            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.countdown(); }
                            return;
                        }
                        if (self.phase !== "play") return;
                        const n = parseInt(e.key, 10);
                        if (n >= 1 && n <= cfg.bins.length) { self.answer(cfg.bins[n - 1].id); }
                        else if (e.code === "Space" && cfg.extToggle) { e.preventDefault(); self.toggleExt(); }
                    };
                    window.addEventListener("keydown", this._key);
                },
                spawn: function () {
                    if (this.cursor >= this.pool.length) this.pool = shuffle(cfg.pool), this.cursor = 0;
                    const f = this.pool[this.cursor++];
                    const arena = $("#arena", stage);
                    if (!arena) return;
                    const el = document.createElement("div");
                    el.className = "mgd-fall";
                    el.innerHTML = '<span class="ico">' + (f.icon || "📄") + '</span><span class="nm">' + this.nameOf(f) + '</span>';
                    el.style.left = (4 + Math.random() * 46) + "%";
                    el.style.top = "0%";
                    arena.appendChild(el);
                    this.files.push({
                        data: f, el: el,
                        y: 0,
                        speed: 8.5 + this.level * 1.6 + Math.random() * 1.2
                    });
                },
                lowest: function () {
                    let best = null;
                    this.files.forEach(function (f) { if (!best || f.y > best.y) best = f; });
                    return best;
                },
                loop: function (now) {
                    if (this.over) return;
                    if (this.phase !== "play") { this.lastT = now; return; }
                    const dt = Math.min(48, now - (this.lastT || now));
                    this.lastT = now;
                    this.spawnIn -= dt;
                    if (this.spawnIn <= 0) {
                        this.spawn();
                        this.spawnIn = Math.max(620, 1600 - this.level * 120);
                    }
                    for (let i = this.files.length - 1; i >= 0; i--) {
                        const f = this.files[i];
                        f.y += f.speed * dt / 1000;
                        f.el.style.top = f.y + "%";
                        if (f.y >= 96) { this.miss(f, i); }
                    }
                    const low = this.lowest();
                    this.files.forEach(function (f) { f.el.classList.toggle("low", f === low); });

                },
                removeFile: function (f, i) {
                    if (f.el && f.el.parentNode) f.el.parentNode.removeChild(f.el);
                    this.files.splice(i, 1);
                },
                answer: function (binId) {
                    if (this.over || this.phase !== "play") return;
                    const f = this.lowest();
                    if (!f) return;
                    const i = this.files.indexOf(f);
                    if (this.binOf(f.data) === binId) {
                        const gain = 10 * Math.min(5, 1 + Math.floor(this.combo / 2));
                        this.combo++;
                        this.bestCombo = Math.max(this.bestCombo, this.combo);
                        this.solved++;
                        const r = f.el.getBoundingClientRect();
                        if (FX.burst) FX.burst(r.left + r.width / 2, r.top + r.height / 2, { n: 18, colors: ["#06d6a0", "#00f0ff", "#ffd60a"] });
                        if (FX.floatAt) FX.floatAt(f.el, "+" + gain, "#06d6a0");
                        addScore(gain);
                        progress(this.solved, cfg.goal);
                        feedback("✅ " + f.data.why, "ok");
                        this.removeFile(f, i);
                        this.level = 1 + Math.floor(this.solved / 4);
                        this.paintHud();
                        if (this.solved >= cfg.goal) { this.end(true); }
                    } else {
                        this.combo = 0;
                        if (FX.shake) FX.shake($("#arena", stage));
                        this.paintHud();
                        feedback("❌ Sai rồi! " + f.data.why + " (Chuỗi về ×1)", "bad");
                        f.el.classList.remove("mgd-wrong");
                        void f.el.offsetWidth;
                        f.el.classList.add("mgd-wrong");
                    }
                },
                miss: function (f, i) {
                    this.hearts--;
                    this.combo = 0;
                    const r = f.el.getBoundingClientRect();
                    if (FX.burst) FX.burst(r.left + r.width / 2, r.top + r.height / 2, { n: 16, colors: ["#ff4d6d", "#ff9f1c"] });
                    feedback("💔 Rơi mất " + f.real + "! " + f.data.why, "bad");
                    this.removeFile(f, i);
                    this.paintHud();
                    if (this.hearts <= 0) this.end(false);
                },
                end: function (won) {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    if (this._key) window.removeEventListener("keydown", this._key);
                    const self = this;
                    setTimeout(function () {
                        if (won) {
                            finish("Vua Xếp Tệp!", "Bé xử lý " + self.solved + " tệp, chuỗi dài nhất ×" + self.bestCombo + ". Chơi lại để phá kỷ lục và tăng tốc độ nhận dạng đuôi tệp nhé!");
                        } else {
                            if (FX.sfx) FX.sfx("lose");
                            finish("Mất hết tim!", "Bé xử lý được " + self.solved + " tệp, chuỗi dài nhất ×" + self.bestCombo + ". Chơi lại nhé!");
                        }
                    }, 550);
                }
            };
        }

        const fall8 = makeFallArcade({
            icon: "🪂",
            title: "Xếp Tệp Rơi",
            sub: "Tệp rơi xuống — nhìn đuôi tệp, chọn thùng đúng trước khi tệp chạm đất!",
            coverIco: "🪂",
            coverTitle: "Xếp Tệp Rơi",
            coverSub: "3 tim · 14 tệp · tệp rơi nhanh dần.<br>Nhìn <b>phần sau dấu chấm cuối cùng</b> rồi chọn đúng thùng.",
            coverTip: "Trong lúc chơi: bấm <b>1–4</b> để chọn thùng · <b>Enter</b> để bắt đầu",
            goal: 14,
            bins: [
                { id: "text", icon: "📄", label: "Văn bản" },
                { id: "image", icon: "🖼️", label: "Hình ảnh" },
                { id: "media", icon: "🎬", label: "Âm thanh / Video" },
                { id: "prog", icon: "⚙️", label: "Chương trình" }
            ],
            pool: [
                { shown: "BaiHoc.txt", real: "BaiHoc.txt", icon: "📄", bin: "text", why: ".txt là văn bản thuần." },
                { shown: "DeCuong.docx", real: "DeCuong.docx", icon: "📝", bin: "text", why: ".docx là tài liệu văn bản." },
                { shown: "BaoCao.pdf", real: "BaoCao.pdf", icon: "📕", bin: "text", why: ".pdf là tài liệu, mở bằng Edge." },
                { shown: "Trang.html", real: "Trang.html", icon: "🌐", bin: "text", why: ".html là trang web." },
                { shown: "AnhTet.jpg", real: "AnhTet.jpg", icon: "🖼️", bin: "image", why: ".jpg là hình ảnh." },
                { shown: "Logo.png", real: "Logo.png", icon: "🖼️", bin: "image", why: ".png là hình ảnh nền trong suốt." },
                { shown: "BieuTuong.ico", real: "BieuTuong.ico", icon: "🖼️", bin: "image", why: ".ico là biểu tượng (hình ảnh nhỏ)." },
                { shown: "BaiHat.mp3", real: "BaiHat.mp3", icon: "🎵", bin: "media", why: ".mp3 là âm thanh." },
                { shown: "PhimTet.mp4", real: "PhimTet.mp4", icon: "🎬", bin: "media", why: ".mp4 là video." },
                { shown: "TiengChim.wav", real: "TiengChim.wav", icon: "🎵", bin: "media", why: ".wav là âm thanh." },
                { shown: "GameVui.exe", real: "GameVui.exe", icon: "⚙️", bin: "prog", why: ".exe là chương trình chạy trên Windows." },
                { shown: "CaiDat.msi", real: "CaiDat.msi", icon: "📦", bin: "prog", why: ".msi là bộ cài đặt phần mềm." }
            ]
        });

        const fall14 = makeFallArcade({
            icon: "🕵️",
            title: "Tệp Rơi: Thật Hay Giả Dạng?",
            sub: "Tệp rơi xuống — bấm 👁️ (hoặc Space) để xem đuôi thật rồi chọn: Tệp thường hay Nguy hiểm!",
            coverIco: "🕵️",
            coverTitle: "Tệp Rơi: Thật Hay Giả Dạng?",
            coverSub: "3 tim · 14 tệp · thủ phạm giả danh tên tệp.<br>Bật <b>👁️ hiện đuôi</b> (hoặc Space) để xem đuôi thật.",
            coverTip: "Trong lúc chơi: <b>1</b> = Tệp thường · <b>2</b> = Nguy hiểm · <b>Space</b> = hiện đuôi",
            goal: 14,
            extToggle: true,
            bins: [
                { id: "safe", icon: "📄", label: "Tệp thường" },
                { id: "bad", icon: "⚠️", label: "Nguy hiểm (.exe / .scr / .bat)" }
            ],
            binOf: function (f) { return f.danger ? "bad" : "safe"; },
            pool: [
                { shown: "BaiTap.txt", real: "BaiTap.txt", icon: "📄", danger: false, why: "Tệp văn bản." },
                { shown: "BaiHat.mp3", real: "BaiHat.mp3.exe", icon: "🎵", danger: true, why: "Đuôi thật là .exe — chương trình giả danh nhạc!" },
                { shown: "Anh.jpg", real: "Anh.jpg", icon: "🖼️", danger: false, why: "Ảnh thật sự." },
                { shown: "PhimHay.mp4", real: "PhimHay.mp4.exe", icon: "🎬", danger: true, why: "Hai đuôi liền nhau — .exe chạy được, video thì không!" },
                { shown: "Nhac.mp3", real: "Nhac.mp3", icon: "🎵", danger: false, why: "Nhạc bình thường." },
                { shown: "HoSo", real: "HoSo.scr", icon: "🖥️", danger: true, why: ".scr là 'trình bảo vệ màn hình' nhưng chạy được như chương trình." },
                { shown: "DeThi.pdf", real: "DeThi.pdf.exe", icon: "📕", danger: true, why: "Đuôi thật là .exe — hãy bật hiện đuôi tệp trước khi mở." },
                { shown: "TaoThuMuc", real: "TaoThuMuc.bat", icon: "📄", danger: true, why: ".bat là tệp lệnh — chạy một loạt lệnh khi nháy đúp." },
                { shown: "Trang.html", real: "Trang.html", icon: "🌐", danger: false, why: "Trang web bình thường." },
                { shown: "BieuTuong.png", real: "BieuTuong.png", icon: "🖼️", danger: false, why: "Ảnh bình thường." },
                { shown: "GhiChu.docx", real: "GhiChu.docx", icon: "📝", danger: false, why: "Tài liệu bình thường." }
            ]
        });

        /* =====================================================================
           2) DÂY CHUYỀN DỮ LIỆU — lưới + băng tải + khối tính toán
           ===================================================================== */
        const DIRS = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] };
        function isOp(t) { return t.charAt(0) === "+" || t.charAt(0) === "-" || t.charAt(0) === "×"; }
        function applyOp(t, v) {
            if (t.charAt(0) === "+") return v + parseInt(t.slice(1), 10);
            if (t.charAt(0) === "-") return v - parseInt(t.slice(1), 10);
            if (t === "×2") return v * 2;
            return v;
        }
        const pipeline = {
            cols: 6, rows: 3,
            levels: [
                {
                    input: 7, target: 12, dir: "right",
                    start: { c: 0, r: 0 }, out: { c: 5, r: 2 }, blocked: [],
                    palette: { right: 2, down: 2, up: 1, left: 1, "+5": 1 },
                    par: 3,
                    hint: "Gói tin mang số 7, màn hình cần 12 → thiếu +5."
                },
                {
                    input: 3, target: 14, dir: "right",
                    start: { c: 0, r: 0 }, out: { c: 5, r: 2 }, blocked: [],
                    palette: { right: 2, down: 2, up: 1, left: 1, "+4": 1, "×2": 1 },
                    par: 4,
                    hint: "3 → 14. Thứ tự khối rất quan trọng: (+4) rồi (×2) cho 14, còn (×2) rồi (+4) chỉ ra 10."
                },
                {
                    input: 10, target: 26, dir: "right",
                    start: { c: 0, r: 0 }, out: { c: 5, r: 2 }, blocked: [{ c: 2, r: 0 }],
                    palette: { right: 2, down: 2, up: 1, left: 1, "+3": 1, "×2": 1 },
                    par: 4,
                    hint: "Ô ⛔ nhiễu chặn đường thẳng — phải rẽ. 10 → 26 = (+3) rồi (×2)."
                },
                {
                    input: 5, target: 24, dir: "right",
                    start: { c: 0, r: 0 }, out: { c: 5, r: 2 }, blocked: [{ c: 1, r: 1 }, { c: 3, r: 2 }],
                    palette: { right: 2, down: 3, up: 1, left: 1, "+7": 1, "×2": 1 },
                    par: 5,
                    hint: "5 → 24 = (+7) rồi (×2). Hai ô nhiễu chặn lối gần nhất."
                }
            ],
            start: function () {
                setHeader("🏭", "Dây Chuyền Dữ Liệu", "Xếp băng tải + khối tính toán cho gói tin 7 → 12");
                state.maxPoints = 80;
                this.li = 0;
                this.gateDone = false;
                this.phase = "ready";
                this.build();
            },
            /* ---- màn bắt đầu + đếm ngược 3-2-1 (chỉ ở đầu game) ---- */
            showGate: function () {
                const self = this;
                const gate = $("#gate", stage);
                if (!gate) return;
                gate.classList.add("show");
                gate.innerHTML =
                    '<div class="mgd-cover">' +
                        '<div class="mgd-cover-ico">🏭</div>' +
                        '<div class="mgd-cover-title">Dây Chuyền Dữ Liệu</div>' +
                        '<div class="mgd-cover-sub">Chọn khối ở thanh trên, đặt vào ô trống để gói tin <b>chạy từ ⌨️ đến 🖥️</b>.<br>' +
                            '4 màn · có mức <b>tối ưu</b> từng màn (dùng ít khối hơn = thêm điểm).</div>' +
                        '<button class="mgd-start" id="pipestart">▶ Bắt đầu</button>' +
                        '<div class="mgd-cover-tip">Trong lúc chơi: bấm <b>▶ Chạy</b> để xem gói tin đi</div>' +
                    '</div>';
                const sb = $("#pipestart", stage);
                if (sb) sb.onclick = function () { self.gateCountdown(); };
                const pa = $(".mgd-pipe-actions", stage);
                if (pa) pa.classList.add("dim");
            },
            gateCountdown: function () {
                if (this.phase !== "ready" || this.gateDone) return;
                this.phase = "count";
                const self = this;
                const gate = $("#gate", stage);
                let n = 3;
                const step = function () {
                    if (self.phase !== "count") return;
                    if (n > 0) {
                        gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div>' +
                            '<div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                        if (FX.sfx) FX.sfx("tick");
                        n--;
                        setTimeout(step, 700);
                    } else {
                        gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                        if (FX.sfx) FX.sfx("ok");
                        setTimeout(function () {
                            if (self.phase !== "count") return;
                            gate.classList.remove("show");
                            gate.innerHTML = "";
                            const pa2 = $(".mgd-pipe-actions", stage);
                            if (pa2) pa2.classList.remove("dim");
                            self.phase = "play";
                            self.gateDone = true;
                        }, 330);
                    }
                };
                step();
            },
            build: function () {
                if (this.sim) clearInterval(this.sim);
                this.sim = null;
                this.running = false;
                const L = this.levels[this.li];
                this.L = L;
                this.cells = {};
                this.counts = Object.assign({}, L.palette);
                this.sel = null;
                progress(this.li, this.levels.length);
                state.busy = false;
                this.draw();
                if (!this.gateDone) { this.phase = "ready"; this.showGate(); }
                else { this.phase = "play"; }
            },
            key: function (c, r) { return c + "," + r; },
            draw: function () {
                const self = this;
                const L = this.L;
                const blk = {};
                L.blocked.forEach(function (b) { blk[self.key(b.c, b.r)] = true; });
                const palIds = Object.keys(this.counts);
                stage.innerHTML =
                    '<h2 class="round-title">Màn ' + (this.li + 1) + ' / ' + this.levels.length + '</h2>' +
                    '<p class="round-sub">' + L.hint + '</p>' +
                    '<div class="mgd-pipe-hud">' +
                        '<span class="in">⌨️ Vào: <b>' + L.input + '</b></span>' +
                        '<span class="val" id="pipeval">→ <b>' + L.input + '</b></span>' +
                        '<span class="out">🖥️ Cần: <b>' + L.target + '</b></span>' +
                        '<span class="tick" id="pipeticks"></span>' +
                    '</div>' +
                    '<div class="mgd-pipe-pal" id="pal"></div>' +
                    '<div class="mgd-gridwrap" id="gridwrap"><div class="mgd-grid" id="grid"></div>' +
                        '<div class="mgd-token" id="token">📦</div><div class="mgd-gate" id="gate"></div></div>' +
                    '<div class="mgd-pipe-actions">' +
                        '<button class="mg-btn primary" id="runbtn">▶ Chạy</button>' +
                        '<button class="mg-btn" id="clearbtn">↺ Xóa hết</button>' +
                    '</div>';
                const pal = $("#pal", stage);
                palIds.forEach(function (id) {
                    const b = document.createElement("button");
                    b.className = "mgd-palitem" + (self.sel === id ? " sel" : "") + (self.counts[id] <= 0 ? " out" : "");
                    b.innerHTML = '<span class="g">' + self.glyph(id) + '</span><span class="n">' + self.counts[id] + '</span>';
                    b.onclick = function () {
                        if (self.counts[id] <= 0) { feedback("Hết khối \"" + self.glyph(id) + "\" rồi! Bấm vào khối đã đặt để lấy lại.", "hint"); return; }
                        self.sel = (self.sel === id ? null : id);
                        self.draw();
                    };
                    pal.appendChild(b);
                });
                const grid = $("#grid", stage);
                grid.style.gridTemplateColumns = "repeat(" + this.cols + ", 1fr)";
                for (let r = 0; r < this.rows; r++) {
                    for (let c = 0; c < this.cols; c++) {
                        const k = this.key(c, r);
                        const cell = document.createElement("button");
                        cell.className = "mgd-cell";
                        cell.dataset.c = c; cell.dataset.r = r;
                        if (c === L.start.c && r === L.start.r) { cell.classList.add("in"); cell.innerHTML = "⌨️"; }
                        else if (c === L.out.c && r === L.out.r) { cell.classList.add("out"); cell.innerHTML = "🖥️"; }
                        else if (blk[k]) { cell.classList.add("blk"); cell.innerHTML = "⛔"; }
                        else if (this.cells[k]) { cell.classList.add("has"); cell.innerHTML = '<span class="g">' + this.glyph(this.cells[k]) + '</span>'; }
                        cell.onclick = function () {
                            if (self.running) return;
                            if (cell.classList.contains("in") || cell.classList.contains("out") || cell.classList.contains("blk")) return;
                            if (self.cells[k]) {
                                self.counts[self.cells[k]] = (self.counts[self.cells[k]] || 0) + 1;
                                delete self.cells[k];
                                self.draw();
                                return;
                            }
                            if (!self.sel) { feedback("Chọn một khối ở trên trước, rồi bấm vào ô để đặt.", "hint"); return; }
                            self.cells[k] = self.sel;
                            self.counts[self.sel]--;
                            if (FX.sfx) FX.sfx("place");
                            if (self.counts[self.sel] <= 0) self.sel = null;
                            self.draw();
                        };
                        grid.appendChild(cell);
                    }
                }
                $("#runbtn", stage).onclick = function () { self.run(); };
                $("#clearbtn", stage).onclick = function () {
                    if (self.running) return;
                    self.counts = Object.assign({}, L.palette);
                    self.cells = {};
                    self.sel = null;
                    self.draw();
                };
                this.placeToken();
            },
            glyph: function (id) {
                if (id === "right") return "→";
                if (id === "left") return "←";
                if (id === "up") return "↑";
                if (id === "down") return "↓";
                return id;
            },
            cellEl: function (c, r) {
                return $$(".mgd-cell", stage).find(function (x) { return +x.dataset.c === c && +x.dataset.r === r; });
            },
            placeToken(c, r) {
                const tok = $("#token", stage);
                const el = this.cellEl(c === undefined ? this.L.start.c : c, r === undefined ? this.L.start.r : r);
                if (!tok || !el) return;
                tok.style.display = "grid";
                tok.style.left = el.offsetLeft + "px";
                tok.style.top = el.offsetTop + "px";
                tok.style.width = el.offsetWidth + "px";
                tok.style.height = el.offsetHeight + "px";
            },
            run: function () {
                if (this.running) return;
                if (this.phase !== "play") { feedback("Bấm ▶ Bắt đầu trước rồi hãng chạy dây chuyền nhé!", "hint"); return; }
                const L = this.L;
                this.running = true;
                this.cur = { c: L.start.c, r: L.start.r, dir: L.dir, value: L.input, ticks: 0 };
                $("#pipeval", stage).innerHTML = "→ <b>" + L.input + "</b>";
                this.placeToken();
                const self = this;
                this.sim = setInterval(function () { self.step(); }, 210);
            },
            step: function () {
                const self = this;
                const L = this.L;
                const cur = this.cur;
                const d = DIRS[cur.dir];
                cur.c += d[0]; cur.r += d[1]; cur.ticks++;
                $("#pipeticks", stage).textContent = "nhịp: " + cur.ticks;
                if (cur.c < 0 || cur.c >= this.cols || cur.r < 0 || cur.r >= this.rows) {
                    return this.fail("Gói tin bay ra ngoài bảng — thiếu khối rẽ hướng ➡️ ⬇️");
                }
                this.placeToken(cur.c, cur.r);
                const k = this.key(cur.c, cur.r);
                if (L.blocked.some(function (b) { return b.c === cur.c && b.r === cur.r; })) {
                    return this.fail("Đâm vào ô nhiễu ⛔ — phải đi đường khác");
                }
                if (cur.c === L.out.c && cur.r === L.out.r) {
                    if (cur.value === L.target) return this.win();
                    return this.fail("Ra màn hình <b>" + cur.value + "</b>, nhưng cần <b>" + L.target + "</b>");
                }
                const tile = this.cells[k];
                if (tile) {
                    const el = this.cellEl(cur.c, cur.r);
                    if (isOp(tile)) {
                        cur.value = applyOp(tile, cur.value);
                        $("#pipeval", stage).innerHTML = "→ <b>" + cur.value + "</b>";
                        if (el) { el.classList.add("fired"); setTimeout(function () { el.classList.remove("fired"); }, 260); }
                        if (FX.burstAt) FX.burstAt(el, { n: 8, power: 3, colors: ["#ffd60a", "#00f0ff"] });
                    } else {
                        cur.dir = tile;
                        if (el) { el.classList.add("fired"); setTimeout(function () { el.classList.remove("fired"); }, 200); }
                    }
                }
                if (cur.ticks > 42) return this.fail("Gói tin chạy vòng vòng mãi — thiếu đường ra màn hình");
                void self;
            },
            stopSim: function () {
                if (this.sim) clearInterval(this.sim);
                this.sim = null;
                this.running = false;
            },
            fail: function (msg) {
                this.stopSim();
                state.mistakes++;
                if (FX.shake) FX.shake($("#gridwrap", stage));
                feedback("❌ " + msg + ". Sửa lại rồi bấm Chạy!" , "bad");
            },
            win: function () {
                const self = this;
                const L = this.L;
                this.stopSim();
                const used = Object.keys(this.cells).length;
                addScore(10);
                let msg = "✅ Gói tin ra <b>" + L.target + "</b> đúng! ";
                if (used <= L.par) { addScore(10); msg += "Thưởng thêm 10 điểm vì chỉ dùng " + used + " khối (mức tối ưu: " + L.par + ")."; }
                else { msg += "Dùng " + used + " khối, mức tối ưu là " + L.par + "."; }
                feedback(msg, "ok");
                if (FX.confetti) FX.confetti();
                setTimeout(function () {
                    self.li++;
                    if (self.li >= self.levels.length) {
                        progress(self.levels.length, self.levels.length);
                        finish("Kỹ Sư Dây Chuyền!", "Bé vừa lập trình một dây chuyền dữ liệu thật: đầu vào → CPU (cộng/nhân) → màn hình. Nhớ: thứ tự khối tính toán thay đổi kết quả!");
                    } else {
                        self.build();
                    }
                }, 1200);
            }
        };

        /* =====================================================================
           3) THƯ VIỆN NGƯỜI DÙNG — tự thiết kế cây thư mục rồi bị chấm điểm
           ===================================================================== */
        const libraryGame = {
            files: [
                { name: "Bai1_TinHoc.txt", icon: "📄", subject: "TinHoc" },
                { name: "BaiTapScratch.sb3", icon: "🐱", subject: "TinHoc" },
                { name: "BaiGiai_Toan5.txt", icon: "➗", subject: "Toan" },
                { name: "DeKiemTra_Toan.pdf", icon: "📕", subject: "Toan" },
                { name: "NhacThieuNhi.mp3", icon: "🎵", subject: "Nhac" },
                { name: "BuiPhan.mp3", icon: "🎵", subject: "Nhac" },
                { name: "AnhTet2026.jpg", icon: "🖼️", subject: "Anh" },
                { name: "AnhDiBien.png", icon: "🏖️", subject: "Anh" }
            ],
            nameChoices: ["HocTap", "Toan", "TinHoc", "Nhac", "AnhGiaDinh", "GiaiTri"],
            start: function () {
                setHeader("🗂️", "Thư Viện Người Dùng", "Tự tạo thư mục + đặt tên + xếp 8 tệp — rồi bài bị chấm điểm");
                state.maxPoints = 100;
                this.folders = [{ id: "root", name: "Documents", parent: null }];
                this.nextId = 1;
                this.selFolder = "root";
                this.assigned = {};
                this.selFile = null;
                this.graded = false;
                this.draw();
            },
            folderById: function (id) { return this.folders.find(function (f) { return f.id === id; }); },
            kidsOf: function (id) { return this.folders.filter(function (f) { return f.parent === id; }); },
            filesIn: function (id) {
                const self = this;
                return Object.keys(this.assigned).filter(function (n) { return self.assigned[n] === id; });
            },
            draw: function () {
                const self = this;
                progress(Object.keys(this.assigned).length, this.files.length);
                stage.innerHTML =
                    '<h2 class="round-title">🏗️ Thiết kế cây thư mục của em</h2>' +
                    '<p class="round-sub">1) Bấm tên thư mục để tạo nó bên trong thư mục đang chọn (viền vàng). 2) Bấm một tệp rồi bấm thư mục để xếp. 3) Xong thì bấm <b>Chấm điểm</b>.</p>' +
                    '<div class="mgd-libnames" id="libnames"></div>' +
                    '<div class="mgd-lib"><div class="mgd-tree" id="tree"></div><div class="mgd-ftray" id="lftray"></div></div>' +
                    '<div class="mgd-libfoot">' +
                        '<button class="mg-btn primary" id="gradebtn">📊 Chấm điểm</button>' +
                        '<button class="mg-btn" id="libreset">↺ Làm lại</button>' +
                    '</div>';
                const names = $("#libnames", stage);
                this.nameChoices.forEach(function (nm) {
                    const used = self.folders.some(function (f) { return f.name === nm; });
                    const b = document.createElement("button");
                    b.className = "mgd-libname" + (used ? " used" : "");
                    b.textContent = "📁 " + nm;
                    b.onclick = function () {
                        if (self.graded) return;
                        if (used) { feedback("Đã có thư mục tên \"" + nm + "\" rồi!", "hint"); return; }
                        const par = self.folderById(self.selFolder);
                        self.folders.push({ id: "f" + (self.nextId++), name: nm, parent: self.selFolder });
                        if (FX.sfx) FX.sfx("place");
                        feedback("📁 Đã tạo thư mục <b>" + nm + "</b> bên trong <b>" + par.name + "</b>.", "ok");
                        self.draw();
                    };
                    names.appendChild(b);
                });
                $("#tree", stage).appendChild(this.nodeOf(this.folderById("root")));
                const tray = $("#lftray", stage);
                this.files.forEach(function (f) {
                    if (self.assigned[f.name]) return;
                    const chip = document.createElement("button");
                    chip.className = "mgd-lfchip" + (self.selFile === f.name ? " sel" : "");
                    chip.innerHTML = '<span class="ico">' + f.icon + '</span>' + f.name;
                    chip.onclick = function () {
                        if (self.graded) return;
                        self.selFile = (self.selFile === f.name ? null : f.name);
                        if (self.selFile) feedback("Đã chọn <b>" + f.name + "</b>. Bấm vào thư mục muốn xếp nó vào.", "hint");
                        self.draw();
                    };
                    tray.appendChild(chip);
                });
                $("#gradebtn", stage).onclick = function () { self.grade(); };
                $("#libreset", stage).onclick = function () { self.start(); };
            },
            nodeOf: function (folder) {
                const self = this;
                const el = document.createElement("div");
                el.className = "mgd-node";
                const head = document.createElement("button");
                head.className = "mgd-lfolder" + (this.selFolder === folder.id ? " sel" : "");
                const files = this.filesIn(folder.id);
                const kids = this.kidsOf(folder.id);
                head.innerHTML = '<span class="ico">' + (this.selFolder === folder.id ? "🗂️" : "📁") + '</span><span>' + folder.name + '</span>' +
                    (files.length ? '<span class="cnt">' + files.length + '</span>' : (folder.id !== "root" && !kids.length ? '<span class="cnt empty">rỗng</span>' : ''));
                head.onclick = function () {
                    if (self.graded) return;
                    if (self.selFile) {
                        self.assigned[self.selFile] = folder.id;
                        if (FX.sfx) FX.sfx("place");
                        feedback("✅ Đã xếp <b>" + self.selFile + "</b> vào <b>" + folder.name + "</b>.", "ok");
                        self.selFile = null;
                        self.draw();
                    } else {
                        self.selFolder = folder.id;
                        self.draw();
                    }
                };
                el.appendChild(head);
                const wrap = document.createElement("div");
                wrap.className = "mgd-lkids";
                kids.forEach(function (k) { wrap.appendChild(self.nodeOf(k)); });
                files.forEach(function (nm) {
                    const chip = document.createElement("button");
                    chip.className = "mgd-leaf";
                    const f = self.files.find(function (x) { return x.name === nm; });
                    chip.innerHTML = '<span class="ico">' + (f ? f.icon : "📄") + '</span>' + nm;
                    chip.onclick = function () {
                        if (self.graded) return;
                        delete self.assigned[nm];
                        feedback("↩️ Đã đưa <b>" + nm + "</b> trở lại khay tệp.", "hint");
                        self.draw();
                    };
                    wrap.appendChild(chip);
                });
                el.appendChild(wrap);
                return el;
            },
            grade: function () {
                const self = this;
                if (this.graded) return;
                const N = this.files.length;
                const placed = Object.keys(this.assigned).length;
                let score = 0;
                const notes = [];
                /* 1 */ if (placed === N) { score += 20; notes.push("✅ Đã xếp đủ " + N + " tệp"); }
                else notes.push("❌ Còn " + (N - placed) + " tệp chưa xếp");
                /* 2 */ const created = this.folders.filter(function (f) { return f.id !== "root"; });
                const empty = created.filter(function (f) { return !self.filesIn(f.id).length && !self.kidsOf(f.id).length; });
                if (created.length && !empty.length) { score += 20; notes.push("✅ Không có thư mục rỗng"); }
                else if (!created.length) notes.push("❌ Chưa tạo thư mục nào");
                else notes.push("❌ Có thư mục rỗng: " + empty.map(function (f) { return f.name; }).join(", "));
                /* 3 */ const byFolder = {}, bySubject = {};
                Object.keys(this.assigned).forEach(function (nm) {
                    const f = self.files.find(function (x) { return x.name === nm; });
                    (byFolder[self.assigned[nm]] = byFolder[self.assigned[nm]] || {})[f.subject] = 1;
                    (bySubject[f.subject] = bySubject[f.subject] || {})[self.assigned[nm]] = 1;
                });
                const mixed = Object.keys(byFolder).filter(function (k) { return Object.keys(byFolder[k]).length > 1; });
                const split = Object.keys(bySubject).filter(function (s) { return Object.keys(bySubject[s]).length > 1; });
                if (placed === N && !mixed.length && !split.length) { score += 30; notes.push("✅ Mỗi thư mục chỉ chứa một chủ đề"); }
                else if (mixed.length) notes.push("⚠️ Thư mục bị lẫn chủ đề: " + mixed.map(function (id) { return self.folderById(id).name; }).join(", "));
                else if (split.length) notes.push("⚠️ Một chủ đề bị xé sang nhiều thư mục");
                /* 4 */ let sum = 0;
                Object.keys(this.assigned).forEach(function (nm) {
                    let d = 0, cur = self.folderById(self.assigned[nm]);
                    while (cur && cur.parent) { d++; cur = self.folderById(cur.parent); }
                    sum += 2 + d;
                });
                const avg = placed ? sum / placed : 99;
                if (placed === N && avg <= 3) { score += 30; notes.push("✅ Tìm 1 tệp chỉ mất ~" + avg.toFixed(1) + " cú bấm"); }
                else if (placed) notes.push("⚠️ Tìm tệp mất " + avg.toFixed(1) + " cú bấm (cần ≤ 3)");
                this.graded = true;
                addScore(score);
                if (FX.burstAt) FX.burstAt($("#gradebtn", stage), { n: 22, power: 6 });
                feedback((score >= 100 ? "🌟 Điểm tuyệt đối! " : "📊 Điểm: " + score + "/100 — ") + notes.join(" · "), score >= 80 ? "ok" : "hint");
                setTimeout(function () {
                    finish(score >= 100 ? "Kiến Trúc Sư Thư Viện!" : "Thư Viện Của Em", notes.join(" · ") + " — Bấm Chơi lại để thiết kế cách khác!", score);
                }, 900);
            }
        };

        /* =====================================================================
           4) PHÒNG THỦ HỘP THƯ — Bài 09 (Internet & 5 quy tắc An toàn số)
           Mỗi thư có đồng hồ riêng. 4 hành động: Mở / Xoá / Hỏi bố mẹ / Báo cáo.
           Nút 🔍 soi địa chỉ người gửi: mất 3 giây + chỉ được nửa điểm.
           ===================================================================== */
        function makeInboxDefense() {
            const ACTS = [
                { id: "open", ico: "✅", label: "Mở thư", key: "1" },
                { id: "delete", ico: "🗑️", label: "Xoá rác", key: "2" },
                { id: "ask", ico: "🙋", label: "Hỏi bố mẹ", key: "3" },
                { id: "report", ico: "🚩", label: "Báo cáo", key: "4" }
            ];
            const POOL = [
                { ico: "🏫", name: "Cô Lan (GVCN)", addr: "colan@truongtieuhoc-thongnhat.edu.vn",
                  subj: "Lịch kiểm tra Tin học tuần này",
                  body: "Cô gửi các em lịch kiểm tra: thứ Năm tiết 3. Học các bài 1 đến 9, không cần mang gì thêm. Chúc các em ôn tốt!",
                  right: "open", why: "Thư của cô giáo chủ nhiệm, địa chỉ đúng của trường, không đòi gì cả." },
                { ico: "👨‍👩‍👧", name: "Bố", addr: "bo.nguyen@gmail.com",
                  subj: "Ảnh sinh nhật cả nhà",
                  body: "Bố gửi lại mấy tấm ảnh hôm qua nhé con. Tối bố về sớm đưa con đi bơi.",
                  right: "open", why: "Đúng địa chỉ của bố, nội dung bình thường." },
                { ico: "🧒", name: "Bạn Minh", addr: "minh.hoang12@gmail.com",
                  subj: "Cho tớ mượn vở Toán nhé",
                  body: "Mai tớ quên vở ở lớp rồi, cậu chụp giúp tớ trang 24 với. Cảm ơn cậu!",
                  right: "open", why: "Bạn cùng lớp, không đòi mật khẩu, không đòi tiền." },
                { ico: "📚", name: "Thư viện trường", addr: "thuvien@truongtieuhoc-thongnhat.edu.vn",
                  subj: "Sách em đặt đã về",
                  body: "Cuốn “Cẩm nang tin học” em đặt tuần trước đã về. Em lên mượn trong giờ nghỉ nhé.",
                  right: "open", why: "Thông báo của thư viện trường, không có yêu cầu lạ." },
                { ico: "🏊", name: "Cô Yến (dạy bơi)", addr: "coyen.dayboi@gmail.com",
                  subj: "Lớp bơi chiều thứ Bảy",
                  body: "Chiều thứ Bảy này lớp mình học tiếp bài bơi ếch. Con nhớ mang kính bơi nhé.",
                  right: "open", why: "Người quen của gia đình, thư bình thường." },
                { ico: "👟", name: "Shop Giày Sale", addr: "khuyenmai@siegiamgia77.com",
                  subj: "GIẢM 80% TOÀN BỘ GIÀY!",
                  body: "Săn giày thôi bạn ơi! Chỉ hôm nay, mọi mẫu giảm 80%, giao hàng miễn phí toàn quốc.",
                  right: "delete", why: "Quảng cáo bán hàng: không nguy hiểm, nhưng cũng chẳng liên quan gì đến em." },
                { ico: "🔮", name: "Thu Phương", addr: "thuphuong.xyz@gmail.com",
                  subj: "Chuyển tiếp cho 10 người kẻo xui!",
                  body: "Cái này linh lắm! Chuyển tiếp cho 10 người trong 5 phút thì cả năm không bị xui đâu.",
                  right: "delete", why: "Thư chuyền tiếp mê tín — chỉ làm phiền bạn bè, xoá đi." },
                { ico: "🥤", name: "Siêu Thị Hè Vui", addr: "uu-dai@sieuthihevui.com",
                  subj: "Voucher nước ngọt 5.000đ",
                  body: "Cảm ơn bạn đã mua hàng. Bạn nhận được voucher 5.000đ cho lần mua sau.",
                  right: "delete", why: "Quảng cáo bình thường, không đòi thông tin gì." },
                { ico: "🤖", name: "Cửa Hàng Đồ Chơi", addr: "banhang@dochoi-treem88.com",
                  subj: "Robot mới về, giá rẻ bất ngờ",
                  body: "Siêu robot biết nói chỉ 99.000đ. Gọi ngay hôm nay để nhận ưu đãi!",
                  right: "delete", why: "Quảng cáo bán hàng, không phải việc của em." },
                { ico: "🌍", name: "Trung Tâm Ngoại Ngữ ABC", addr: "tuyensinh@anhvanabc-edu.com",
                  subj: "Đăng ký học hè giảm 30%",
                  body: "Khoá học hè cho học sinh tiểu học giảm 30% khi đăng ký trong tháng này.",
                  right: "delete", why: "Quảng cáo khoá học — xoá đi là xong." },
                { ico: "🏦", name: "Ngân hàng VCB", addr: "khoa-tai-khoan@vietcombank-secure.xyz",
                  subj: "Tài khoản của bạn đã bị khoá",
                  body: "Vui lòng đăng nhập lại để mở khoá. Nhập ngay mật khẩu và số tiền trong tài khoản.",
                  right: "report", why: "Tên như ngân hàng nhưng địa chỉ lạ (.xyz). Ngân hàng thật KHÔNG BAO GIỜ hỏi mật khẩu." },
                { ico: "🎁", name: "CHÚC MỪNG TRÚNG THƯỞNG", addr: "gift@free-iphone.win",
                  subj: "BẠN ĐÃ TRÚNG IPHONE 15!",
                  body: "Chúc mừng! Bạn là người may mắn nhận iPhone 15 miễn phí. Chỉ cần nhập số điện thoại và mật khẩu để xác nhận trong 2 phút.",
                  right: "report", why: "Quà quá lớn + ép thời gian + đòi mật khẩu + tên miền .win → lừa đảo." },
                { ico: "🛡️", name: "Microsoft Security", addr: "sos@microsoft-security.top",
                  subj: "MÁY BẠN CÓ 5 CON VIRUS!",
                  body: "Hãy bấm vào đường link này và nhập mật khẩu để quét máy ngay lập tức!",
                  right: "report", why: "Doạ virus + đòi mật khẩu + tên miền giả (.top) → báo ngay cho người lớn." },
                { ico: "🧔", name: "Người lạ - Vũ Tùng", addr: "vutung_boy9x@gmail.com",
                  subj: "Kết bạn nhé",
                  body: "Bé chụp cho anh một tấm ảnh riêng của bé đi, chỉ mình anh giữ thôi.",
                  right: "report", why: "Người lạ xin ảnh riêng tư → từ chối, chặn và báo bố mẹ ngay." },
                { ico: "📱", name: "Chú Nguyên (nhân viên mạng)", addr: "nguyentc@viettel-secure.xyz",
                  subj: "Bé đọc mã OTP giúp chú",
                  body: "Chú đã chuyển nhầm 2 triệu cho bé rồi. Bé đọc mã OTP vừa nhận giúp chú nhé, gấp lắm!",
                  right: "report", why: "Mã OTP là bí mật tuyệt đối — không ai được hỏi, kể cả người tự xưng nhân viên." },
                { ico: "🚗", name: "Anh hàng xóm", addr: "anhkhang_2008@gmail.com",
                  subj: "Tối nay đi chơi nhé",
                  body: "Tối nay anh đưa em ra quán game nhé, đừng nói với bố mẹ em. 9 giờ anh đứng chờ trước cổng.",
                  right: "report", why: "Rủ đi một mình + bảo giấu bố mẹ → nói ngay với bố mẹ." },
                { ico: "😠", name: "Bạn Bích - lớp khác", addr: "bich.nguyen2k14@gmail.com",
                  subj: "Mày nhìn lại đi",
                  body: "Bọn tao đã đăng hình mày lên nhóm trường rồi. Bữa sau tao chụp tiếp cho mà xem.",
                  right: "report", why: "Bắt nạt trên mạng: lưu bằng chứng (chụp màn hình) rồi báo người lớn." },
                { ico: "👤", name: "Một người lạ", addr: "be_lan.0912@yahoo.com",
                  subj: "Làm quen nhé",
                  body: "Chào bạn, mình tên Lan, học lớp 5 trường khác. Bạn tên gì, học lớp mấy, nhà ở đường nào?",
                  right: "ask", why: "Người lạ hỏi thông tin cá nhân: chưa chắc là lừa, nhưng KHÔNG trả lời — hỏi bố mẹ trước." },
                { ico: "🏆", name: "Hội thi Tin học trẻ", addr: "bantochuc.hoidi5@gmail.com",
                  subj: "Cần thông tin của em",
                  body: "Cô là người của ban tổ chức. Em cho cô xin số điện thoại và địa chỉ nhà để gửi hồ sơ nhé.",
                  right: "ask", why: "Địa chỉ gmail lạ lại hỏi số điện thoại, địa chỉ nhà → hỏi bố mẹ đã." },
                { ico: "🎮", name: "Bạn quen trong game", addr: "sniper_pro99@gmail.com",
                  subj: "Hỏi thông tin tí nhé",
                  body: "Bạn cho mình biết tên trường của bạn đi, mình cũng muốn vào trường đó học.",
                  right: "ask", why: "Người quen qua mạng xin tên trường → không đưa, hỏi bố mẹ." },
                { ico: "🎒", name: "Cô giáo Chủ nhiệm mới", addr: "colan.online@gmail.com",
                  subj: "Nhờ em thu thập thông tin",
                  body: "Cô mới đến trường. Em phụ cô hỏi các bạn địa chỉ nhà và số điện thoại bố mẹ, rồi gửi cô qua đây nhé.",
                  right: "ask", why: "Địa chỉ gmail lạ, lại hỏi thông tin của bạn khác → hỏi bố mẹ xem có thật không." }
            ];
            const GOAL = 16;

            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    if (this._key) window.removeEventListener("keydown", this._key);
                    setHeader("📬", "Phòng Thủ Hộp Thư", "Đọc thư, quyết định đúng trong thời gian cho phép — 3 tim, chuỗi điểm");
                    state.maxPoints = Math.round(GOAL * 12 * 2.5);
                    this.hearts = 3;
                    this.combo = 0;
                    this.bestCombo = 0;
                    this.solved = 0;
                    this.over = false;
                    this.locked = false;
                    this.peeked = false;
                    this.pool = shuffle(POOL);
                    this.cursor = 0;
                    this.cur = null;
                    this.phase = "ready";
                    this.render();
                    this.bindKeys();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 80);
                },
                render: function () {
                    const self = this;
                    progress(this.solved, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud">' +
                            '<span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-combo" id="combo">Chuỗi ×1</span>' +
                            '<span class="mgd-mail-queue" id="queue"></span>' +
                        '</div>' +
                        '<div class="mgd-mail-card" id="mailcard"></div>' +
                        '<div class="mgd-mail-acts" id="acts"></div>' +
                        '<div class="mgd-mail-legend">' +
                            '<span><b>✅ Mở thư</b> — thư thật của trường, thầy cô, người thân; không đòi gì lạ</span>' +
                            '<span><b>🗑️ Xoá rác</b> — quảng cáo, thư rác, thư chuyền tiếp</span>' +
                            '<span><b>🙋 Hỏi bố mẹ</b> — thư lạ, người lạ hỏi thông tin cá nhân</span>' +
                            '<span><b>🚩 Báo cáo</b> — lừa đảo, đòi OTP/mật khẩu, quà tưởng, đe doạ, rủ đi gặp</span>' +
                        '</div>';
                    const wrap = $("#acts", stage);
                    ACTS.forEach(function (a) {
                        const b = document.createElement("button");
                        b.className = "mgd-act";
                        b.dataset.act = a.id;
                        b.innerHTML = '<span class="ico">' + a.ico + '</span>' + a.label + '<kbd>' + a.key + '</kbd>';
                        b.onclick = function () { self.answer(a.id); };
                        wrap.appendChild(b);
                    });
                    this.paint();
                },
                /* ---- màn bắt đầu + đếm ngược 3-2-1 ---- */
                showCover: function () {
                    const self = this;
                    const card = $("#mailcard", stage);
                    if (!card) return;
                    card.classList.add("mgd-cover-mode");
                    const actsW = $("#acts", stage);
                    if (actsW) actsW.classList.add("dim");
                    card.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">📬</div>' +
                            '<div class="mgd-cover-title">Hộp thư đang chờ em!</div>' +
                            '<div class="mgd-cover-sub">21 thư thật và thư lừa đảo đang xếp hàng.<br>' +
                                'Em có <b>3 tim</b> — mỗi thư chỉ có vài giây để quyết định.</div>' +
                            '<button class="mgd-start" id="startbtn">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm phím <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#startbtn", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const card = $("#mailcard", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            card.innerHTML = '<div class="mgd-cover"><div class="mgd-count" id="cnt">' + n + '</div>' +
                                '<div class="mgd-cover-sub">Sẵn sàng… nhìn kỹ người gửi!</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--;
                            setTimeout(step, 700);
                        } else {
                            card.classList.remove("mgd-cover-mode");
                            card.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                self.phase = "play";
                                self.nextMail();
                            }, 330);
                        }
                    };
                    step();
                },
                mailHTML: function (m) {
                    return '<div class="mgd-mail-head">' +
                            '<span class="ico" id="mico">' + m.ico + '</span>' +
                            '<div class="mgd-mail-who"><b id="mfrom"></b><span class="mgd-mail-addr" id="maddr">•••@•••</span></div>' +
                            '<button class="mgd-peek" id="peekbtn">🔍 Soi địa chỉ (−3 giây, nửa điểm)</button>' +
                        '</div>' +
                        '<div class="mgd-mail-subj" id="msubj"></div>' +
                        '<div class="mgd-mail-body" id="mbody"></div>' +
                        '<div class="mgd-mail-timer"><i id="tbar"></i></div>';
                },
                paint: function () {
                    const h = $("#hearts", stage), c = $("#combo", stage), q = $("#queue", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    if (c) c.textContent = "Chuỗi ×" + Math.min(4, 1 + Math.floor(this.combo / 3));
                    if (q) q.textContent = "📥 " + Math.max(0, GOAL - this.solved) + " thư nữa";
                },
                bindKeys: function () {
                    const self = this;
                    this._key = function (e) {
                        if (self.over) return;
                        if (self.phase === "ready") {
                            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.countdown(); }
                            return;
                        }
                        if (self.phase !== "play") return;
                        for (let i = 0; i < ACTS.length; i++) {
                            if (e.key === ACTS[i].key) { self.answer(ACTS[i].id); return; }
                        }
                        if (e.key === " ") { e.preventDefault(); self.peek(); }
                    };
                    window.addEventListener("keydown", this._key);
                },
                nextMail: function () {
                    if (this.cursor >= this.pool.length) { this.pool = shuffle(POOL); this.cursor = 0; }
                    const m = this.pool[this.cursor++];
                    this.cur = m;
                    this.peeked = false;
                    this.locked = false;
                    this.timeLeft = Math.max(7000, 14000 - (Math.floor(this.solved / 4) * 1200));
                    this.timeMax = this.timeLeft;
                    const card = $("#mailcard", stage);
                    card.classList.remove("mgd-cover-mode");
                    const actsW2 = $("#acts", stage);
                    if (actsW2) actsW2.classList.remove("dim");
                    card.innerHTML = this.mailHTML(m);
                    $("#mfrom", stage).textContent = m.name;
                    $("#msubj", stage).textContent = m.subj;
                    $("#mbody", stage).textContent = m.body;
                    const pb = $("#peekbtn", stage);
                    const self = this;
                    if (pb) pb.onclick = function () { self.peek(); };
                    card.classList.remove("mgd-in"); void card.offsetWidth; card.classList.add("mgd-in");
                    this.paint();
                },
                peek: function () {
                    if (this.locked || this.over || this.peeked || !this.cur || this.phase !== "play") return;
                    this.peeked = true;
                    const pb = $("#peekbtn", stage);
                    const addr = $("#maddr", stage);
                    addr.textContent = this.cur.addr;
                    addr.classList.add("shown");
                    pb.disabled = true;
                    pb.textContent = "🔍 đã xem địa chỉ";
                    this.timeLeft = Math.max(1200, this.timeLeft - 3000);
                    if (FX.sfx) FX.sfx("tick");
                },
                tick: function (now) {
                    if (this.over || this.locked || !this.cur || this.phase !== "play") { this.lastT = now; return; }
                    const dt = Math.min(120, now - (this.lastT || now));
                    this.lastT = now;
                    this.timeLeft -= dt;
                    const bar = $("#tbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / this.timeMax);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > 0.5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > 0.22 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) this.timeout();
                },
                timeout: function () {
                    if (this.locked || this.over) return;
                    this.locked = true;
                    this.combo = 0;
                    this.hearts--;
                    if (FX.shake) FX.shake(stage);
                    if (FX.sfx) FX.sfx("bad");
                    feedback("⏰ Hết giờ! Em chần chừ nên thư này tự mở mất rồi. Đáp án đúng: " +
                        this.label(this.cur.right) + " — " + this.cur.why, "bad");
                    this.paint();
                    const self = this;
                    if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 500); return; }
                    setTimeout(function () { if (!self.over) self.nextMail(); }, 1100);
                },
                label: function (id) {
                    const a = ACTS.filter(function (x) { return x.id === id; })[0];
                    return a ? a.ico + " " + a.label : id;
                },
                answer: function (actId) {
                    if (this.locked || this.over || !this.cur || this.phase !== "play") return;
                    this.locked = true;
                    const m = this.cur;
                    if (actId === m.right) {
                        const mult = Math.min(4, 1 + Math.floor(this.combo / 3));
                        const gain = (this.peeked ? 6 : 12) * mult;
                        this.combo++;
                        this.bestCombo = Math.max(this.bestCombo, this.combo);
                        this.solved++;
                        addScore(gain);
                        const card = $("#mailcard", stage);
                        if (card && FX.burstAt) FX.burstAt(card, { n: 18, power: 6 });
                        if (FX.floatAt && card) FX.floatAt(card, "+" + gain, "#06d6a0");
                        if (FX.sfx) FX.sfx("ok");
                        feedback("✅ Chính xác! " + m.why + (this.peeked ? " (soi địa chỉ nên chỉ được nửa điểm)" : ""), "ok");
                        this.paint();
                        const self = this;
                        if (this.solved >= GOAL) { setTimeout(function () { self.win(); }, 450); return; }
                        setTimeout(function () { if (!self.over) self.nextMail(); }, 620);
                    } else {
                        this.combo = 0;
                        this.hearts--;
                        if (FX.shake) FX.shake(stage);
                        if (FX.sfx) FX.sfx("bad");
                        const card = $("#mailcard", stage);
                        if (card) { card.classList.add("mgd-wrong"); setTimeout(function () { card.classList.remove("mgd-wrong"); }, 500); }
                        feedback("❌ Sai rồi. Đúng phải là " + this.label(m.right) + " — " + m.why, "bad");
                        this.paint();
                        const self = this;
                        if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 500); return; }
                        setTimeout(function () { if (!self.over) self.nextMail(); }, 1400);
                    }
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    if (FX.confetti) FX.confetti();
                    finish("Hiệp Sĩ An Toàn Mạng!", "Em nhận ra lừa đảo, biết hỏi bố mẹ và biết báo cáo — đúng 5 quy tắc an toàn số. Chuỗi dài nhất: " +
                        this.bestCombo + " thư liền.", this.solved * 12);
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hộp thư bị đánh sập!", "Hết 3 tim. Em mới xử lý đúng " + this.solved + " thư. Đọc lại 5 dấu hiệu vàng rồi thử lại nhé!",
                        this.solved * 12);
                },
                stop: function () { if (this.timer) clearInterval(this.timer); this.timer = null; }
            };
        }

        /* =====================================================================
           5) CHỦ NHÂN DESKTOP — Bài 11 (Desktop, Start Menu, Thanh Taskbar)
           Mô phỏng Windows 10: nháy đúp, nháy phải, Start Menu + ô tìm kiếm,
           Taskbar có trạng thái app, khay hệ thống, nút Show desktop.
           ===================================================================== */
        function makeDesktopMaster() {
            const APPS = {
                thispc:   { name: "This PC", ico: "🖥️" },
                recycle:  { name: "Recycle Bin", ico: "🗑️" },
                edge:     { name: "Microsoft Edge", ico: "🌐" },
                explorer: { name: "File Explorer", ico: "📁" },
                notepad:  { name: "Notepad", ico: "📝" },
                paint:    { name: "Paint", ico: "🎨" },
                calc:     { name: "Calculator", ico: "🧮" },
                word:     { name: "Word", ico: "📘" }
            };
            const MISSIONS = [
                { text: "Mở This PC bằng <b>nháy đúp</b> chuột", hint: "Nháy 1 lần là chọn — nháy 2 lần nhanh mới mở.",
                  check: function (s) { return s.running.thispc && !s.minimized.thispc; } },
                { text: "Tạo <b>một thư mục mới</b> trên Desktop", hint: "Nháy phải vùng trống → New → Folder.",
                  check: function (s) { return s.folders >= 1; } },
                { text: "Mở <b>Notepad</b> bằng ô tìm kiếm của Start Menu", hint: "Bấm ⊞ → gõ “not” → bấm Notepad.",
                  check: function (s) { return s.running.notepad && s.flags.usedSearch; } },
                { text: "Mở <b>Paint</b> rồi <b>thu nhỏ</b> cửa sổ xuống Taskbar", hint: "Bấm ⊞ → Paint, rồi bấm nút — trên thanh tiêu đề.",
                  check: function (s) { return s.minimized.paint === true; } },
                { text: "Mở lại cửa sổ Paint bằng <b>nút trên Taskbar</b>", hint: "Bấm biểu tượng Paint ở thanh dưới cùng.",
                  check: function (s) { return s.running.paint && !s.minimized.paint && s.active === "paint"; } },
                { text: "Bấm <b>Show desktop</b> để thu nhỏ tất cả cửa sổ", hint: "Vạch nhỏ sát mép phải của Taskbar.",
                  check: function (s) { return s.flags.showDesktop; } },
                { text: "Bấm vào <b>đồng hồ</b> ở khay hệ thống để xem lịch", hint: "Góc phải Taskbar có 🕒.",
                  check: function (s) { return s.flags.calendar; } },
                { text: "Đổi hình nền: nháy phải Desktop → <b>Personalize</b>", hint: "Nháy phải vùng trống trên Desktop.",
                  check: function (s) { return s.flags.bgChanged; } },
                { text: "Ghim <b>Calculator</b> vào Taskbar", hint: "Mở Start Menu → nháy phải Calculator → Pin to taskbar.",
                  check: function (s) { return s.pinned.indexOf("calc") >= 0; } },
                { text: "Xoá <b>lối tắt</b> BaiTap (có mũi tên ↗) khỏi Desktop", hint: "Nháy phải biểu tượng có ↗ → Delete.",
                  check: function (s) { return s.deleted.indexOf("baitap") >= 0; } }
            ];
            const PER = 20000;   // thời gian mỗi nhiệm vụ (ms)
            const GOAL = MISSIONS.length;

            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("🖥️", "Chủ Nhân Desktop", "Làm việc thật trên Desktop, Start Menu và Taskbar — 10 nhiệm vụ, 3 tim");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.over = false;
                    this.mi = 0;
                    this.bg = 0;
                    this.st = {
                        running: {}, minimized: {}, active: null, start: false,
                        pinned: ["edge", "explorer"], folders: 0,
                        deleted: [], flags: {}, wrong: 0,
                        icons: [
                            { id: "thispc", name: "This PC", ico: "🖥️", kind: "system", app: "thispc" },
                            { id: "recycle", name: "Recycle Bin", ico: "🗑️", kind: "system", app: "recycle" },
                            { id: "baitap", name: "BaiTap", ico: "📁", kind: "shortcut", app: "explorer", note: "Lối tắt tới Documents\\BaiTap" },
                            { id: "ghichu", name: "GhiChu.txt", ico: "📄", kind: "file", app: "notepad" },
                            { id: "edge1", name: "Microsoft Edge", ico: "🌐", kind: "shortcut", app: "edge" }
                        ]
                    };
                    this.phase = "ready";
                    this.render();
                    this.showCover();
                    const self = this;
                    if (this._gk) window.removeEventListener("keydown", this._gk);
                    this._gk = function (e) {
                        if (self.over) return;
                        if (self.phase === "ready" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); self.countdown(); }
                    };
                    window.addEventListener("keydown", this._gk);
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                /* ---- màn bắt đầu + đếm ngược 3-2-1 ---- */
                showCover: function () {
                    const self = this;
                    const gate = $("#gate", stage);
                    if (!gate) return;
                    gate.classList.add("show");
                    gate.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">🖥️</div>' +
                            '<div class="mgd-cover-title">Chủ Nhân Desktop</div>' +
                            '<div class="mgd-cover-sub">10 nhiệm vụ · 20 giây mỗi nhiệm vụ · <b>3 tim</b><br>' +
                                'Em sẽ thao tác thật trên Desktop, Start Menu và Taskbar.</div>' +
                            '<button class="mgd-start" id="dskstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#dskstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Bắt đầu để nhận nhiệm vụ đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const gate = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div>' +
                                '<div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--;
                            setTimeout(step, 700);
                        } else {
                            gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                gate.classList.remove("show");
                                gate.innerHTML = "";
                                self.phase = "play";
                                self.beginMission();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud">' +
                            '<span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="dcount"></span>' +
                        '</div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="dbar"></i></div>' +
                        '<div class="mgd-desk" id="desk">' +
                            '<div class="mgd-gate" id="gate"></div>' +
                            '<div class="mgd-d-icons" id="dicons"></div>' +
                            '<div class="mgd-d-wins" id="dwins"></div>' +
                            '<div class="mgd-d-menu" id="dmenu"></div>' +
                            '<div class="mgd-d-start" id="dstart"></div>' +
                            '<div class="mgd-d-cal" id="dcal"></div>' +
                            '<div class="mgd-d-task" id="dtask">' +
                                '<button class="mgd-d-sbtn" id="d-start" title="Start (Win)">⊞</button>' +
                                '<button class="mgd-d-srch" id="d-search">🔍 Tìm kiếm</button>' +
                                '<button class="mgd-d-sbtn" id="d-taskview" title="Task View">🗔</button>' +
                                '<div class="mgd-d-apps" id="dtaskapps"></div>' +
                                '<div class="mgd-d-tray">' +
                                    '<span class="mgd-d-trayico">🔊</span><span class="mgd-d-trayico">📶</span>' +
                                    '<button class="mgd-d-clock" id="d-clock">🕒 14:30</button>' +
                                '</div>' +
                                '<button class="mgd-d-showdesk" id="d-showdesk" title="Show desktop"></button>' +
                            '</div>' +
                        '</div>';
                    const self = this;
                    $("#d-start", stage).onclick = function () { self.toggleStart(); };
                    $("#d-search", stage).onclick = function () { self.openStart(true); };
                    $("#d-clock", stage).onclick = function (e) { e.stopPropagation(); self.openCalendar(); };
                    $("#d-showdesk", stage).onclick = function () { self.showDesktop(); };
                    $("#desk", stage).oncontextmenu = function (e) {
                        if (e.target.closest(".mgd-d-window") || e.target.closest(".mgd-d-start") || e.target.closest(".mgd-d-task")) return;
                        if (e.target.closest(".mgd-d-icon")) return;
                        e.preventDefault();
                        self.desktopMenu(e);
                    };
                    $("#desk", stage).onclick = function (e) {
                        if (e.target.closest(".mgd-d-menu")) return;
                        if (e.target.closest(".mgd-d-start") || e.target.closest(".mgd-d-task")) return;
                        $("#dmenu", stage).innerHTML = "";
                        self.closeStart();
                        $("#dcal", stage).innerHTML = "";
                    };
                    this.paintIcons();
                    this.paintTaskbar();
                    this.paintWins();
                },
                paintIcons: function () {
                    const self = this;
                    const box = $("#dicons", stage);
                    box.innerHTML = "";
                    this.st.icons.forEach(function (ic) {
                        const el = document.createElement("button");
                        el.className = "mgd-d-icon" + (ic.kind === "shortcut" ? " shortcut" : "");
                        el.dataset.ic = ic.id;
                        el.innerHTML = '<span class="g">' + ic.ico + '</span><span class="nm">' + ic.name + '</span>' +
                            (ic.kind === "shortcut" ? '<span class="arrow">↗</span>' : "");
                        el.onclick = function () {
                            $$(".mgd-d-icon", stage).forEach(function (x) { x.classList.remove("sel"); });
                            el.classList.add("sel");
                            feedback("Đã CHỌN “" + ic.name + "”. Muốn mở thì nháy đúp (hoặc bấm Enter).", "hint");
                        };
                        el.ondblclick = function () { self.openApp(ic.app, ic.name); };
                        el.oncontextmenu = function (e) { e.preventDefault(); e.stopPropagation(); self.iconMenu(ic, e); };
                        box.appendChild(el);
                    });
                },
                paintTaskbar: function () {
                    const self = this;
                    const box = $("#dtaskapps", stage);
                    box.innerHTML = "";
                    const ids = this.st.pinned.slice();
                    Object.keys(this.st.running).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
                    ids.forEach(function (id) {
                        const a = APPS[id]; if (!a) return;
                        const run = !!self.st.running[id];
                        const b = document.createElement("button");
                        b.className = "mgd-d-app" + (run ? " run" : "") + (self.st.active === id && !self.st.minimized[id] ? " act" : "");
                        b.dataset.app = id;
                        b.innerHTML = '<span class="g">' + a.ico + '</span>';
                        b.onclick = function () { self.clickTaskbar(id); };
                        box.appendChild(b);
                    });
                },
                paintWins: function () {
                    const self = this;
                    const box = $("#dwins", stage);
                    box.innerHTML = "";
                    let k = 0;
                    Object.keys(this.st.running).forEach(function (id) {
                        if (self.st.minimized[id]) return;
                        const a = APPS[id] || { name: id, ico: "🖼️" };
                        const w = document.createElement("div");
                        w.className = "mgd-d-window" + (self.st.active === id ? " act" : "");
                        w.style.left = (16 + k * 26) + "px";
                        w.style.top = (16 + k * 22) + "px";
                        w.dataset.app = id;
                        w.innerHTML =
                            '<div class="mgd-d-title"><span>' + a.ico + ' ' + a.name + '</span>' +
                                '<span class="mgd-d-tbtns">' +
                                    '<button data-w="min" title="Thu nhỏ">—</button>' +
                                    '<button data-w="max" title="Phóng to">□</button>' +
                                    '<button data-w="close" title="Đóng">✕</button>' +
                                '</span>' +
                            '</div>' +
                            '<div class="mgd-d-body">' + self.appBody(id) + '</div>';
                        w.querySelector(".mgd-d-title").onmousedown = function () { self.focusApp(id); };
                        $$("button", w.querySelector(".mgd-d-tbtns")).forEach(function (b) {
                            b.onclick = function (e) {
                                e.stopPropagation();
                                const kind = b.dataset.w;
                                if (kind === "min") self.minimizeApp(id);
                                else if (kind === "close") self.closeApp(id);
                                else feedback("Nút □ phóng to — bài này không cần dùng.", "hint");
                            };
                        });
                        box.appendChild(w);
                        k++;
                    });
                },
                appBody: function (id) {
                    const T = {
                        thispc: "<h5>This PC</h5><p>Ổ đĩa (C:) · Thư mục Documents · Pictures · Downloads</p><p class='dim'>Đây là biểu tượng hệ thống — không xoá được.</p>",
                        recycle: "<h5>Recycle Bin</h5><p>Thùng rác: nơi tạm giữ những tệp em đã xoá. Có thể khôi phục lại.</p>",
                        edge: "<h5>Microsoft Edge</h5><p>Trình duyệt web: gõ địa chỉ vào thanh trên để vào trang.</p>",
                        explorer: "<h5>Documents \\ BaiTap</h5><p>BaiHoc.txt · BaiTapToan.docx · AnhLop.jpg</p>",
                        notepad: "<h5>GhiChu.txt — Notepad</h5><p>Hôm nay em học: Desktop, Start Menu và Taskbar.</p>",
                        paint: "<h5>Paint</h5><p>Bảng vẽ: 🖌️ bút, 🎨 màu, ⬛ hình chữ nhật.</p>",
                        calc: "<h5>Calculator</h5><p>🧮 12 × 8 = 96</p>",
                        word: "<h5>Word</h5><p>Soạn văn bản có định dạng.</p>"
                    };
                    return T[id] || "<p>Ứng dụng đang chạy.</p>";
                },
                /* ---------- ứng dụng ---------- */
                openApp: function (id, label) {
                    if (!id) return;
                    this.closeStart();
                    $("#dmenu", stage).innerHTML = "";
                    this.st.running[id] = true;
                    delete this.st.minimized[id];
                    this.st.active = id;
                    this.paintTaskbar();
                    this.paintWins();
                    if (FX.sfx) FX.sfx("pop");
                    feedback("Đã mở " + (APPS[id] ? APPS[id].name : (label || id)) + " — cửa sổ hiện trên Desktop.", "ok");
                    this.check();
                },
                focusApp: function (id) {
                    if (this.st.active === id) return;
                    this.st.active = id;
                    this.paintWins();
                    this.paintTaskbar();
                },
                minimizeApp: function (id) {
                    this.st.minimized[id] = true;
                    if (this.st.active === id) this.st.active = null;
                    this.paintWins();
                    this.paintTaskbar();
                    if (FX.sfx) FX.sfx("tick");
                    feedback("Đã thu nhỏ " + APPS[id].name + " — nó vẫn đang chạy, chỉ bị cất đi thôi.", "hint");
                    this.check();
                },
                closeApp: function (id) {
                    delete this.st.running[id];
                    delete this.st.minimized[id];
                    if (this.st.active === id) this.st.active = null;
                    this.paintWins();
                    this.paintTaskbar();
                },
                clickTaskbar: function (id) {
                    const s = this.st;
                    this.closeStart();
                    if (!s.running[id]) { this.openApp(id); return; }
                    if (s.minimized[id]) { delete s.minimized[id]; s.active = id; }
                    else if (s.active === id) { s.minimized[id] = true; s.active = null; }
                    else { s.active = id; }
                    this.paintWins(); this.paintTaskbar();
                    if (FX.sfx) FX.sfx("tick");
                    this.check();
                },
                showDesktop: function () {
                    const s = this.st;
                    const ids = Object.keys(s.running);
                    if (!ids.length) { feedback("Không có cửa sổ nào để thu nhỏ.", "hint"); return; }
                    ids.forEach(function (id) { s.minimized[id] = true; });
                    s.active = null;
                    s.flags.showDesktop = true;
                    this.paintWins(); this.paintTaskbar();
                    if (FX.sfx) FX.sfx("pop");
                    feedback("Show desktop: mọi cửa sổ thu nhỏ xuống Taskbar. Bấm lại vào biểu tượng trên Taskbar để mở lên.", "ok");
                    this.check();
                },
                /* ---------- Start Menu ---------- */
                toggleStart: function () { this.st.start ? this.closeStart() : this.openStart(false); },
                closeStart: function () {
                    this.st.start = false;
                    const box = $("#dstart", stage);
                    if (box) box.innerHTML = "";
                },
                openStart: function (focusSearch) {
                    const self = this;
                    this.st.start = true;
                    $("#dmenu", stage).innerHTML = "";
                    const box = $("#dstart", stage);
                    box.innerHTML =
                        '<div class="mgd-d-startin">' +
                            '<input id="d-sinput" class="mgd-d-sinput" placeholder="Gõ để tìm ứng dụng…" autocomplete="off">' +
                            '<div class="mgd-d-list" id="d-slist"></div>' +
                            '<div class="mgd-d-tiles" id="d-tiles"></div>' +
                            '<div class="mgd-d-startfoot"><span>👤 hocsinh</span><span>⚙️ 🔌 Nguồn</span></div>' +
                        '</div>';
                    const inp = $("#d-sinput", stage);
                    inp.oninput = function () { self.paintStartList(inp.value); };
                    inp.onclick = function (e) { e.stopPropagation(); };
                    this.paintStartList("");
                    if (focusSearch) inp.focus();
                },
                paintStartList: function (term) {
                    const self = this;
                    const q = (term || "").toLowerCase().trim();
                    const ids = Object.keys(APPS).filter(function (id) {
                        return !q || APPS[id].name.toLowerCase().indexOf(q) >= 0;
                    });
                    const list = $("#d-slist", stage);
                    if (!list) return;
                    list.innerHTML = "";
                    if (!ids.length) { list.innerHTML = '<div class="mgd-d-empty">Không tìm thấy ứng dụng nào.</div>'; return; }
                    ids.forEach(function (id) {
                        const a = APPS[id];
                        const b = document.createElement("button");
                        b.className = "mgd-d-sitem";
                        b.dataset.app = id;
                        b.innerHTML = '<span>' + a.ico + '</span>' + a.name;
                        b.onclick = function () {
                            if (q) self.st.flags.usedSearch = true;
                            self.openApp(id);
                        };
                        b.oncontextmenu = function (e) { e.preventDefault(); e.stopPropagation(); self.startItemMenu(id, e); };
                        list.appendChild(b);
                    });
                    const tiles = $("#d-tiles", stage);
                    if (tiles) {
                        tiles.innerHTML = ["edge", "explorer", "notepad", "paint"].map(function (id) {
                            return '<button class="mgd-d-tile" data-app="' + id + '"><span>' + APPS[id].ico + '</span>' + APPS[id].name + '</button>';
                        }).join("");
                        $$(".mgd-d-tile", tiles).forEach(function (t) {
                            t.onclick = function () { self.openApp(t.dataset.app); };
                        });
                    }
                },
                startItemMenu: function (id, e) {
                    const self = this;
                    const items = [
                        { label: "📌 Pin to taskbar", act: function () { self.pinApp(id); } },
                        { label: "📌 Pin to Start", act: function () { feedback(APPS[id].name + " đã ghim vào ô ghim Start Menu.", "ok"); } }
                    ];
                    this.openMenu(items, e);
                },
                pinApp: function (id) {
                    if (this.st.pinned.indexOf(id) < 0) this.st.pinned.push(id);
                    this.closeStart();
                    $("#dmenu", stage).innerHTML = "";
                    this.paintTaskbar();
                    if (FX.sfx) FX.sfx("ok");
                    feedback("Đã ghim " + APPS[id].name + " vào Taskbar — từ giờ mở bằng một cú nháy!", "ok");
                    this.check();
                },
                /* ---------- menu nháy phải ---------- */
                openMenu: function (items, e) {
                    const self = this;
                    const box = $("#dmenu", stage);
                    box.innerHTML = "";
                    items.forEach(function (it) {
                        const b = document.createElement("button");
                        b.className = "mgd-d-mitem";
                        b.innerHTML = it.label;
                        b.onclick = function (ev) { ev.stopPropagation(); box.innerHTML = ""; it.act(); };
                        box.appendChild(b);
                    });
                    const desk = $("#desk", stage).getBoundingClientRect();
                    let x = (e.clientX || 0) - desk.left, y = (e.clientY || 0) - desk.top;
                    x = Math.max(4, Math.min(x, desk.width - 190));
                    y = Math.max(4, Math.min(y, desk.height - 150));
                    box.style.left = x + "px";
                    box.style.top = y + "px";
                },
                desktopMenu: function (e) {
                    const self = this;
                    this.openMenu([
                        { label: "🔄 Refresh", act: function () { feedback("Đã vẽ lại Desktop — không có gì thay đổi.", "hint"); } },
                        { label: "📁 New ▸ Folder", act: function () { self.newFolder(); } },
                        { label: "🖼️ Personalize", act: function () { self.personalize(); } }
                    ], e);
                },
                iconMenu: function (ic, e) {
                    const self = this;
                    this.openMenu([
                        { label: "▶ Open", act: function () { self.openApp(ic.app, ic.name); } },
                        { label: "✂️ Delete", act: function () { self.deleteIcon(ic); } }
                    ], e);
                },
                newFolder: function () {
                    const n = this.st.folders + 1;
                    this.st.folders = n;
                    this.st.icons.push({ id: "new" + n, name: n === 1 ? "ThuMucMoi" : "ThuMucMoi (" + n + ")", ico: "📁", kind: "folder" });
                    this.paintIcons();
                    if (FX.sfx) FX.sfx("place");
                    feedback("Đã tạo thư mục mới trên Desktop. Muốn đổi tên: nháy phải → Rename.", "ok");
                    this.check();
                },
                personalize: function () {
                    this.bg = (this.bg + 1) % 3;
                    const desk = $("#desk", stage);
                    desk.classList.remove("bg0", "bg1", "bg2");
                    desk.classList.add("bg" + this.bg);
                    this.st.flags.bgChanged = true;
                    if (FX.sfx) FX.sfx("ok");
                    feedback("Personalize → Background: hình nền đã đổi. Hình nền chỉ để cho đẹp, không ảnh hưởng gì tới máy.", "ok");
                    this.check();
                },
                deleteIcon: function (ic) {
                    if (ic.kind === "system") {
                        this.penalty("❌ Không xoá được! “" + ic.name + "” là biểu tượng hệ thống của Windows.");
                        return;
                    }
                    this.st.icons = this.st.icons.filter(function (x) { return x.id !== ic.id; });
                    this.st.deleted.push(ic.id);
                    this.paintIcons();
                    if (FX.sfx) FX.sfx("place");
                    feedback("Đã xoá “" + ic.name + "”. " + (ic.kind === "shortcut"
                        ? "Vì đây là lối tắt (↗) nên tệp gốc vẫn còn nguyên trong Documents."
                        : "Đây là tệp thật nên nó đã vào Recycle Bin."), "ok");
                    this.check();
                },
                openCalendar: function () {
                    const box = $("#dcal", stage);
                    if (box.innerHTML) { box.innerHTML = ""; return; }
                    let h = '<div class="mgd-d-calhead">📅 Tháng 12 · 2026</div><div class="mgd-d-calgrid">';
                    ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].forEach(function (d) { h += '<span class="hd">' + d + '</span>'; });
                    for (let i = 1; i <= 31; i++) h += '<span' + (i === 14 ? ' class="today"' : '') + '>' + i + '</span>';
                    h += '</div><div class="mgd-d-calfoot">14:30 · Thứ Hai, 14/12/2026</div>';
                    box.innerHTML = h;
                    this.st.flags.calendar = true;
                    if (FX.sfx) FX.sfx("pop");
                    feedback("Đồng hồ và lịch nằm ở khay hệ thống (góc phải Taskbar).", "ok");
                    this.check();
                },
                /* ---------- nhiệm vụ & điểm ---------- */
                beginMission: function () {
                    if (this.phase === "ready" || this.phase === "count") return;
                    const s = this.st;
                    s.flags = {};
                    s.wrong = 0;
                    this.missionStart = performance.now();
                    this.timeLeft = PER;
                    const m = MISSIONS[this.mi];
                    const box = $("#mission", stage);
                    if (box) box.innerHTML = '<b>Nhiệm vụ ' + (this.mi + 1) + '/' + GOAL + ':</b> ' + m.text +
                        '<span class="mgd-d-hint">💡 ' + m.hint + '</span>';
                    this.paintHud();
                },
                paintHud: function () {
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#dcount", stage);
                    if (c) c.textContent = "✅ " + this.done + " nhiệm vụ";
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#dbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / PER);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) this.failMission();
                },
                penalty: function (msg) {
                    this.st.wrong++;
                    if (FX.sfx) FX.sfx("bad");
                    if (FX.shake) FX.shake(stage);
                    feedback(msg, "bad");
                },
                check: function () {
                    if (this.over) return;
                    const m = MISSIONS[this.mi];
                    if (!m || !m.check(this.st)) return;
                    const bonus = Math.round(10 * Math.max(0, this.timeLeft) / PER);
                    const gain = Math.max(1, 10 + bonus - this.st.wrong * 3);
                    this.done++;
                    addScore(gain);
                    progress(this.done, GOAL);
                    this.paintHud();
                    if (FX.burstAt) FX.burstAt($("#mission", stage), { n: 16, power: 5 });
                    if (FX.sfx) FX.sfx("ok");
                    feedback("✅ Xong nhiệm vụ! +" + gain + " điểm" + (this.st.wrong ? " (trừ " + this.st.wrong + " thao tác sai)" : " — không sai thao tác nào!"), "ok");
                    const self = this;
                    this.mi++;
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 900);
                },
                failMission: function () {
                    if (this.over) return;
                    this.timeLeft = PER;
                    this.hearts--;
                    this.paintHud();
                    if (FX.sfx) FX.sfx("bad");
                    if (FX.shake) FX.shake(stage);
                    feedback("⏰ Hết giờ nhiệm vụ " + (this.mi + 1) + ". Gợi ý: " + MISSIONS[this.mi].hint, "bad");
                    const self = this;
                    this.mi++;
                    if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Chủ Nhân Desktop!", "Em đã làm chủ 3 khu vực vàng của Windows 10: Desktop (mặt bàn), Start Menu (ngăn kéo), Taskbar (bảng điều khiển). Hoàn thành " + this.done + "/" + GOAL + " nhiệm vụ.");
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!", "Em xong " + this.done + "/" + GOAL + " nhiệm vụ. Nhớ: Desktop = mặt bàn, Start Menu = ngăn kéo, Taskbar = bảng điều khiển. Thử lại nhé!");
                }
            };
        }

        /* =====================================================================
           6) XẾP CỬA SỔ ĐA NHIỆM — Bài 12 (Task View, Snap, Desktop ảo)
           Cửa sổ kéo được, thả vào mép để snap, Task View + nhiều Desktop ảo.
           ===================================================================== */
        function makeTaskView() {
            const PER = 22000;
            const APPS = {
                notepad: { name: "Notepad", ico: "📝" },
                paint: { name: "Paint", ico: "🎨" },
                calc: { name: "Calculator", ico: "🧮" },
                edge: { name: "Microsoft Edge", ico: "🌐" }
            };
            const MISSIONS = [
                { text: "Bấm nút <b>Task View 🗔</b> để xem tất cả cửa sổ", hint: "Nút 🗔 ở trên Taskbar, cạnh ô Tìm kiếm.",
                  check: function (s) { return s.taskView === true; } },
                { text: "Chọn cửa sổ <b>Paint</b> ngay trong Task View", hint: "Bấm vào ô thu nhỏ của Paint.",
                  check: function (s) { return s.active === "paint" && !s.taskView; } },
                { text: "<b>Snap</b> cửa sổ Paint sang nửa trái", hint: "Kéo thanh tiêu đề của Paint thả vào mép trái.",
                  check: function (s) { return s.wins.paint.snap === "left"; } },
                { text: "<b>Snap</b> cửa sổ Calculator sang nửa phải", hint: "Kéo thanh tiêu đề Calculator thả vào mép phải.",
                  check: function (s) { return s.wins.calc.snap === "right"; } },
                { text: "Tạo một <b>Desktop ảo mới</b>", hint: "Mở Task View → bấm “+ Desktop mới”.",
                  check: function (s) { return s.desks.length >= 2; } },
                { text: "Quay lại <b>Desktop 1</b>", hint: "Mở Task View → bấm dải Desktop 1 ở dưới.",
                  check: function (s) { return s.cur === 0 && !s.taskView; } },
                { text: "Đóng cửa sổ <b>Calculator</b> (nút ✕)", hint: "Bấm ✕ trên thanh tiêu đề của cửa sổ đó.",
                  check: function (s) { return s.wins.calc.closed === true; } },
                { text: "Kéo Paint ra giữa để <b>bỏ snap</b>", hint: "Thả cửa sổ vào giữa màn hình, không chạm mép.",
                  check: function (s) { return s.wins.paint.snap === null; } }
            ];
            const GOAL = MISSIONS.length;

            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("🗔", "Xếp Cửa Sổ Đa Nhiệm", "Task View · Snap hai cửa sổ cạnh nhau · Desktop ảo — 8 nhiệm vụ");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.over = false;
                    this.mi = 0;
                    this.st = {
                        wins: {
                            notepad: { name: "Notepad", ico: "📝", x: 40, y: 30, w: 300, h: 170, snap: null, closed: false, desk: 0 },
                            paint: { name: "Paint", ico: "🎨", x: 150, y: 70, w: 320, h: 180, snap: null, closed: false, desk: 0 },
                            calc: { name: "Calculator", ico: "🧮", x: 230, y: 130, w: 260, h: 150, snap: null, closed: false, desk: 0 }
                        },
                        order: ["notepad", "paint", "calc"],
                        active: "paint", taskView: false, desks: [0], cur: 0, flags: {}, wrong: 0
                    };
                    this.phase = "ready";
                    this.render();
                    this.showCover();
                    const self = this;
                    if (this._key) window.removeEventListener("keydown", this._key);
                    this._key = function (e) {
                        if (self.over) return;
                        if (self.phase === "ready" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); self.countdown(); }
                    };
                    window.addEventListener("keydown", this._key);
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                /* ---- màn bắt đầu + đếm ngược 3-2-1 ---- */
                showCover: function () {
                    const self = this;
                    const gate = $("#gate", stage);
                    if (!gate) return;
                    gate.classList.add("show");
                    gate.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">🗔</div>' +
                            '<div class="mgd-cover-title">Xếp Cửa Sổ Đa Nhiệm</div>' +
                            '<div class="mgd-cover-sub">8 nhiệm vụ · 22 giây mỗi nhiệm vụ · <b>3 tim</b><br>' +
                                'Kéo <b>thanh tiêu đề</b> để di chuyển cửa sổ, thả vào mép để <b>snap</b> nửa màn hình.</div>' +
                            '<button class="mgd-start" id="tvstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#tvstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Bắt đầu để nhận nhiệm vụ đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const gate = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div>' +
                                '<div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--;
                            setTimeout(step, 700);
                        } else {
                            gate.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                gate.classList.remove("show");
                                gate.innerHTML = "";
                                self.phase = "play";
                                self.beginMission();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="tcount"></span></div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="tbar"></i></div>' +
                        '<div class="mgd-desk mgd-tv" id="desk">' +
                            '<div class="mgd-d-wins" id="wins"></div>' +
                            '<div class="mgd-gate" id="gate"></div>' +
                            '<div class="mgd-tv-prev" id="tvprev"></div>' +
                            '<div class="mgd-tv-zone" id="tvzone"></div>' +
                            '<div class="mgd-d-task">' +
                                '<button class="mgd-d-sbtn">⊞</button>' +
                                '<button class="mgd-d-srch">🔍 Tìm kiếm</button>' +
                                '<button class="mgd-d-sbtn" id="tvbtn" title="Task View">🗔</button>' +
                                '<div class="mgd-d-apps" id="tapps"></div>' +
                                '<div class="mgd-d-tray"><span class="mgd-d-trayico">🔊</span><span class="mgd-d-trayico">📶</span>' +
                                '<span class="mgd-d-clock">🕒 14:30</span></div>' +
                            '</div>' +
                        '</div>';
                    const self = this;
                    $("#tvbtn", stage).onclick = function () { self.toggleTaskView(); };
                    this.paintWins();
                    this.paintTabs();
                },
                paintTabs: function () {
                    const box = $("#tapps", stage);
                    if (!box) return;
                    box.innerHTML = "";
                    const self = this;
                    Object.keys(this.st.wins).forEach(function (id) {
                        const w = self.st.wins[id];
                        if (w.closed) return;
                        const b = document.createElement("button");
                        b.className = "mgd-d-app" + (self.st.active === id ? " act" : "") + " run";
                        b.dataset.app = id;
                        b.innerHTML = '<span class="g">' + w.ico + '</span>';
                        b.onclick = function () { self.focus(id); };
                        box.appendChild(b);
                    });
                },
                paintWins: function () {
                    const self = this;
                    const box = $("#wins", stage);
                    const desk = $("#desk", stage);
                    box.innerHTML = "";
                    if (!desk) return;
                    const W = desk.clientWidth, H = desk.clientHeight - 44;
                    Object.keys(this.st.wins).forEach(function (id) {
                        const w = self.st.wins[id];
                        if (w.closed || w.desk !== self.st.cur) return;
                        const el = document.createElement("div");
                        el.className = "mgd-d-window mgd-tvw" + (self.st.active === id ? " act" : "");
                        el.dataset.app = id;
                        let L = w.x, T = w.y, Wd = w.w;
                        if (w.snap === "left") { L = 0; T = 0; Wd = W / 2; }
                        else if (w.snap === "right") { L = W / 2; T = 0; Wd = W / 2; }
                        el.style.left = L + "px"; el.style.top = T + "px";
                        el.style.width = Wd + "px";
                        if (w.snap) el.style.height = H + "px";
                        el.innerHTML =
                            '<div class="mgd-d-title"><span>' + w.ico + ' ' + w.name + '</span>' +
                                '<span class="mgd-d-tbtns"><button data-w="min">—</button><button data-w="close">✕</button></span></div>' +
                            '<div class="mgd-d-body">' + (id === "notepad" ? "<p>Bài ghi chép hôm nay…</p>"
                                : id === "paint" ? "<p>🎨 Bảng vẽ với 6 màu.</p>"
                                : "<p>🧮 12 × 8 = 96</p>") + '</div>';
                        el.querySelector(".mgd-d-title").onpointerdown = function (e) {
                            /* bấm vào nút —/✕ thì KHÔNG bắt đầu kéo, để click tới được nút */
                            if (e.target.closest(".mgd-d-tbtns")) return;
                            self.dragStart(e, id, el);
                        };
                        const btnX = el.querySelector('button[data-w="close"]');
                        const btnM = el.querySelector('button[data-w="min"]');
                        if (btnX) btnX.onclick = function (e) { e.stopPropagation(); self.closeWin(id); };
                        if (btnM) btnM.onclick = function (e) { e.stopPropagation(); self.closeWin(id); };
                        el.onpointerdown = function (e) {
                            if (e.target.closest(".mgd-d-tbtns")) return;   /* bấm nút thì đừng đổi focus */
                            self.focus(id);
                        };
                        box.appendChild(el);
                    });
                    if (this.st.taskView) this.paintTaskView();
                },
                focus: function (id) {
                    if (this.st.taskView) {
                        this.st.taskView = false;
                        const z = $("#tvzone", stage);
                        if (z) { z.innerHTML = ""; z.classList.remove("show"); }
                    }
                    this.st.active = id;
                    /* cập nhật tại chỗ — KHÔNG vẽ lại cửa sổ, để không cắt ngang cú kéo chuột */
                    $$(".mgd-tvw", stage).forEach(function (el) {
                        el.classList.toggle("act", el.dataset.app === id);
                    });
                    this.paintTabs();
                    this.check();
                },
                closeWin: function (id) {
                    this.st.wins[id].closed = true;
                    if (this.st.active === id) this.st.active = null;
                    this.paintWins(); this.paintTabs();
                    if (FX.sfx) FX.sfx("place");
                    feedback("Đã đóng cửa sổ. Mỗi cửa sổ đóng bớt sẽ giải phóng RAM và CPU cho máy chạy nhanh hơn.", "hint");
                    this.check();
                },
                toggleTaskView: function () { this.setTaskView(!this.st.taskView); },
                setTaskView: function (on) {
                    this.st.taskView = on;
                    this.st.flags.taskView = on ? true : this.st.flags.taskView;
                    const zone = $("#tvzone", stage);
                    if (!zone) return;
                    zone.innerHTML = "";
                    zone.classList.toggle("show", on);
                    if (on) {
                        const self = this;
                        let h = '<div class="mgd-tv-head">Task View — tất cả cửa sổ đang mở</div><div class="mgd-tv-grid">';
                        Object.keys(this.st.wins).forEach(function (id) {
                            const w = self.st.wins[id];
                            if (w.closed || w.desk !== self.st.cur) return;
                            h += '<button class="mgd-tv-thumb" data-app="' + id + '"><span class="g">' + w.ico + '</span>' +
                                w.name + '<i>' + (w.snap ? "đang snap " + (w.snap === "left" ? "trái" : "phải") : "cửa sổ thường") + '</i></button>';
                        });
                        h += '</div><div class="mgd-tv-desks">';
                        for (let i = 0; i < Math.max(2, this.st.desks.length); i++) {
                            if (i < this.st.desks.length) {
                                h += '<button class="mgd-tv-desk' + (i === this.st.cur ? " sel" : "") + '" data-desk="' + i + '">Desktop ' + (i + 1) + '</button>';
                            }
                        }
                        h += '<button class="mgd-tv-desk new" id="newdesk">＋ Desktop mới</button></div>';
                        zone.innerHTML = h;
                        $$(".mgd-tv-thumb", zone).forEach(function (b) {
                            b.onclick = function () { self.focus(b.dataset.app); };
                        });
                        $$("[data-desk]", zone).forEach(function (b) {
                            b.onclick = function () { self.goDesk(+b.dataset.desk); };
                        });
                        const nb = $("#newdesk", zone);
                        if (nb) nb.onclick = function () { self.newDesk(); };
                    }
                    if (FX.sfx) FX.sfx("pop");
                    this.check();
                },
                newDesk: function () {
                    this.st.desks.push(this.st.desks.length);
                    feedback("Đã tạo Desktop " + this.st.desks.length + " — một màn hình làm việc riêng, Taskbar vẫn dùng chung.", "ok");
                    this.setTaskView(true);
                    this.check();
                },
                goDesk: function (i) {
                    if (i >= this.st.desks.length) return;
                    this.st.cur = i;
                    this.st.taskView = false;
                    const zone = $("#tvzone", stage);
                    if (zone) { zone.innerHTML = ""; zone.classList.remove("show"); }
                    this.paintWins(); this.paintTabs();
                    feedback("Đang ở Desktop " + (i + 1) + ".", "ok");
                    this.check();
                },
                dragStart: function (e, id, el) {
                    if (this.st.taskView) return;
                    const self = this;
                    const desk = $("#desk", stage).getBoundingClientRect();
                    const w = this.st.wins[id];
                    const startX = e.clientX, startY = e.clientY;
                    const origL = el.offsetLeft, origT = el.offsetTop;
                    this.st.active = id;
                    try { if (e.target.setPointerCapture) e.target.setPointerCapture(e.pointerId); } catch (err) { /* bỏ qua nếu không có pointer thật */ }
                    const prev = $("#tvprev", stage);
                    if (prev) prev.classList.remove("show");
                    const move = function (ev) {
                        const nx = origL + (ev.clientX - startX), ny = origT + (ev.clientY - startY);
                        el.style.left = Math.max(0, Math.min(nx, desk.width - 120)) + "px";
                        el.style.top = Math.max(0, Math.min(ny, desk.height - 90)) + "px";
                        el.classList.add("dragging");
                        /* xem trước chỗ sẽ snap */
                        const relX = (ev.clientX - desk.left) / desk.width;
                        if (prev) {
                            if (relX < 0.22) { prev.className = "mgd-tv-prev show left"; }
                            else if (relX > 0.78) { prev.className = "mgd-tv-prev show right"; }
                            else { prev.className = "mgd-tv-prev"; }
                        }
                    };
                    const up = function (ev) {
                        document.removeEventListener("pointermove", move);
                        document.removeEventListener("pointerup", up);
                        el.classList.remove("dragging");
                        const prevEl = $("#tvprev", stage);
                        if (prevEl) prevEl.className = "mgd-tv-prev";
                        const relX = (ev.clientX - desk.left) / desk.width;
                        if (relX < 0.22) w.snap = "left";
                        else if (relX > 0.78) w.snap = "right";
                        else { w.snap = null; w.x = el.offsetLeft; w.y = el.offsetTop; }
                        self.paintWins();
                        if (w.snap) feedback("🎯 Snap " + (w.snap === "left" ? "nửa TRÁI" : "nửa PHẢI") + "! Hai cửa sổ sẽ nằm cạnh nhau, không phải chuyển qua lại.", "ok");
                        else feedback("Cửa sổ trở lại kích thước bình thường.", "hint");
                        if (FX.sfx) FX.sfx("place");
                        self.check();
                    };
                    document.addEventListener("pointermove", move);
                    document.addEventListener("pointerup", up);
                },
                /* --- nhiệm vụ --- */
                beginMission: function () {
                    this.st.flags = {};
                    this.st.wrong = 0;
                    this.timeLeft = PER;
                    const m = MISSIONS[this.mi];
                    const box = $("#mission", stage);
                    if (box) box.innerHTML = '<b>Nhiệm vụ ' + (this.mi + 1) + '/' + GOAL + ':</b> ' + m.text +
                        '<span class="mgd-d-hint">💡 ' + m.hint + '</span>';
                    this.paintHud();
                },
                paintHud: function () {
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#tcount", stage);
                    if (c) c.textContent = "✅ " + this.done + " nhiệm vụ";
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#tbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / PER);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) this.failMission();
                },
                check: function () {
                    if (this.over) return;
                    const m = MISSIONS[this.mi];
                    if (!m || !m.check(this.st)) return;
                    if (m.check(this.st) !== true) return;
                    const bonus = Math.round(10 * Math.max(0, this.timeLeft) / PER);
                    const gain = Math.max(1, 10 + bonus - this.st.wrong * 3);
                    this.done++;
                    addScore(gain);
                    progress(this.done, GOAL);
                    this.paintHud();
                    if (FX.burstAt) FX.burstAt($("#mission", stage), { n: 16, power: 5 });
                    if (FX.sfx) FX.sfx("ok");
                    feedback("✅ Xong nhiệm vụ! +" + gain + " điểm", "ok");
                    const self = this;
                    this.mi++;
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1000);
                },
                failMission: function () {
                    if (this.over) return;
                    this.timeLeft = PER;
                    this.hearts--;
                    this.paintHud();
                    if (FX.sfx) FX.sfx("bad");
                    feedback("⏰ Hết giờ nhiệm vụ " + (this.mi + 1) + ". Gợi ý: " + MISSIONS[this.mi].hint, "bad");
                    const self = this;
                    this.mi++;
                    if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Bậc Thầy Đa Nhiệm!", "Task View cho em nhìn hết cửa sổ, Snap xếp hai cửa sổ cạnh nhau, Desktop ảo tách việc học khỏi việc chơi. Xong " + this.done + "/" + GOAL + " nhiệm vụ.");
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!", "Em xong " + this.done + "/" + GOAL + " nhiệm vụ. Nhớ: 🗔 Task View để đổi cửa sổ, kéo vào mép để snap.");
                }
            };
        }

        /* =====================================================================
           7) PHÒNG TẬP PHÍM TẮT — Bài 13 (bấm tổ hợp phím thật)
           ===================================================================== */
        function makeKeyDojo() {
            const PER = 12000;
            const TASKS = [
                { act: "Sao chép (Copy) đoạn chữ đang chọn", mods: ["ctrl"], key: "c", show: "Ctrl + C" },
                { act: "Dán (Paste) nội dung vừa sao chép", mods: ["ctrl"], key: "v", show: "Ctrl + V" },
                { act: "Cắt (Cut) để dời đoạn chữ", mods: ["ctrl"], key: "x", show: "Ctrl + X" },
                { act: "Hoàn tác (Undo) thao tác vừa làm sai", mods: ["ctrl"], key: "z", show: "Ctrl + Z" },
                { act: "Chọn tất cả (Select all) văn bản", mods: ["ctrl"], key: "a", show: "Ctrl + A" },
                { act: "Lưu (Save) bài lại", mods: ["ctrl"], key: "s", show: "Ctrl + S" },
                { act: "Tìm chữ trong văn bản (Find)", mods: ["ctrl"], key: "f", show: "Ctrl + F" },
                { act: "In (Print)", mods: ["ctrl"], key: "p", show: "Ctrl + P" },
                { act: "Mở File Explorer", mods: ["win"], key: "e", show: "Win + E" },
                { act: "Về Desktop ngay (thu nhỏ mọi cửa sổ)", mods: ["win"], key: "d", show: "Win + D" },
                { act: "Khoá máy lại rồi đi chỗ khác", mods: ["win"], key: "l", show: "Win + L" },
                { act: "Mở Task View để xem các cửa sổ", mods: ["win"], key: "tab", show: "Win + Tab" },
                { act: "Mở nhóm cài đặt Settings", mods: ["win"], key: "i", show: "Win + I" },
                { act: "Tạo thư mục mới trong File Explorer", mods: ["ctrl", "shift"], key: "n", show: "Ctrl + Shift + N" }
            ];
            const GOAL = 12;
            const MOD_NAME = { ctrl: "Ctrl", shift: "Shift", alt: "Alt", win: "⊞" };
            return {
                start: function () {
                    if (this._key) window.removeEventListener("keydown", this._key);
                    if (this._key2) window.removeEventListener("keyup", this._key2);
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("⌨️", "Phòng Tập Phím Tắt", "Bấm đúng tổ hợp phím thật trên bàn phím — 12 thử thách, 3 tim");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.over = false;
                    this.streak = 0;
                    this.pool = shuffle(TASKS);
                    this.ci = 0;
                    this.held = {};
                    this.locked = false;
                    this.phase = "ready";
                    this.render();
                    this.bindKeys();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                /* ---- màn bắt đầu + đếm ngược 3-2-1 ---- */
                showCover: function () {
                    const self = this;
                    const card = $("#kcard", stage);
                    if (!card) return;
                    card.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">⌨️</div>' +
                            '<div class="mgd-cover-title">Phòng Tập Phím Tắt</div>' +
                            '<div class="mgd-cover-sub">12 thử thách · <b>12 giây</b> mỗi thử thách · <b>3 tim</b><br>' +
                                'Bấm phím <b>Ctrl / Shift / ⊞</b> trước, rồi bấm chữ cái.</div>' +
                            '<button class="mgd-start" id="kdstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#kdstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const kb = $("#kb", stage);
                    if (kb) kb.classList.add("dim");
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const card = $("#kcard", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            card.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div>' +
                                '<div class="mgd-cover-sub">Sẵn sàng… đặt tay lên bàn phím!</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--;
                            setTimeout(step, 700);
                        } else {
                            card.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                const kb = $("#kb", stage);
                                if (kb) kb.classList.remove("dim");
                                self.phase = "play";
                                self.nextTask();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
                    let kb = '<div class="mgd-kb-mods">' +
                        ["ctrl", "shift", "alt", "win"].map(function (m) {
                            return '<button class="mgd-kb-mod" data-mod="' + m + '">' + MOD_NAME[m] + '</button>';
                        }).join("") + '</div><div class="mgd-kb-letters">';
                    rows.forEach(function (r) {
                        kb += '<div class="mgd-kb-row">';
                        for (let i = 0; i < r.length; i++) kb += '<button class="mgd-kb-key" data-key="' + r[i] + '">' + r[i].toUpperCase() + '</button>';
                        kb += '</div>';
                    });
                    kb += '<div class="mgd-kb-row"><button class="mgd-kb-key wide" data-key="tab">Tab</button></div></div>';
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-combo" id="kstreak">Chuỗi đúng ×0</span></div>' +
                        '<div class="mgd-kd-card" id="kcard"></div>' +
                        '<div class="mgd-d-bar"><i id="kbar"></i></div>' +
                        '<div class="mgd-kb" id="kb">' + kb + '</div>' +
                        '<div class="mgd-kd-tip">Bấm các phím <b>trên màn hình</b> (giữ phím Ctrl/Shift/⊞ rồi bấm chữ) hoặc bấm chuột thật trên bàn phím của em.</div>';
                    const self = this;
                    $$(".mgd-kb-mod", stage).forEach(function (b) {
                        b.onclick = function () { self.toggleMod(b.dataset.mod); };
                    });
                    $$(".mgd-kb-key", stage).forEach(function (b) {
                        b.onclick = function () { self.pressKey(b.dataset.key); };
                    });
                    this.paintHud();
                },
                paintHud: function () {
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const s = $("#kstreak", stage);
                    if (s) s.textContent = "Chuỗi đúng ×" + this.streak;
                },
                paintHeld: function () {
                    const self = this;
                    $$(".mgd-kb-mod", stage).forEach(function (b) {
                        b.classList.toggle("on", !!self.held[b.dataset.mod]);
                    });
                },
                toggleMod: function (m) {
                    if (this.locked || this.over) return;
                    this.held[m] = !this.held[m];
                    this.paintHeld();
                    if (FX.sfx) FX.sfx("tick");
                },
                bindKeys: function () {
                    const self = this;
                    this._key = function (e) {
                        if (self.over || self.locked) return;
                        if (self.phase === "ready") {
                            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.countdown(); }
                            return;
                        }
                        const k = e.key;
                        if (k === "Control") { self.held.ctrl = true; self.paintHeld(); return; }
                        if (k === "Shift") { self.held.shift = true; self.paintHeld(); return; }
                        if (k === "Alt") { self.held.alt = true; self.paintHeld(); return; }
                        if (k === "Meta") { self.held.win = true; self.paintHeld(); return; }
                        if (k === "Tab") e.preventDefault();
                        self.pressKey(k.length === 1 ? k.toLowerCase() : k.toLowerCase());
                    };
                    this._key2 = function (e) {
                        const k = e.key;
                        if (k === "Control") self.held.ctrl = false;
                        if (k === "Shift") self.held.shift = false;
                        if (k === "Alt") self.held.alt = false;
                        self.paintHeld();
                    };
                    window.addEventListener("keydown", this._key);
                    window.addEventListener("keyup", this._key2);
                },
                nextTask: function () {
                    if (this.phase !== "play") return;
                    if (this.ci >= GOAL) return;
                    if (this.ci >= this.pool.length) this.pool = shuffle(TASKS);
                    this.cur = this.pool[this.ci];
                    this.held = {};
                    this.locked = false;
                    this.timeLeft = PER;
                    const card = $("#kcard", stage);
                    if (card) {
                        card.innerHTML = '<div class="mgd-kd-num">Thử thách ' + (this.done + 1) + ' / ' + GOAL + '</div>' +
                            '<div class="mgd-kd-act">' + this.cur.act + '</div>' +
                            '<div class="mgd-kd-hint">Bấm tổ hợp phím cho việc đó</div>';
                        card.classList.remove("mgd-in"); void card.offsetWidth; card.classList.add("mgd-in");
                    }
                    this.paintHud(); this.paintHeld();
                },
                pressKey: function (k) {
                    if (this.locked || this.over || !this.cur || this.phase !== "play") return;
                    this.locked = true;
                    const mods = Object.keys(this.held).filter(function (m) { return this.held[m]; }, this).sort();
                    const want = this.cur.mods.slice().sort();
                    const ok = k === this.cur.key && mods.length === want.length && mods.every(function (m, i) { return m === want[i]; });
                    const self = this;
                    if (ok) {
                        const bonus = Math.round(10 * Math.max(0, this.timeLeft) / PER);
                        const gain = 10 + bonus + Math.min(6, this.streak * 2);
                        this.streak++;
                        this.done++;
                        addScore(gain);
                        progress(this.done, GOAL);
                        if (FX.sfx) FX.sfx("ok");
                        if (FX.burstAt) FX.burstAt($("#kcard", stage), { n: 16, power: 5 });
                        if (FX.floatAt) FX.floatAt($("#kcard", stage), "+" + gain, "#06d6a0");
                        feedback("✅ Đúng: <b>" + this.cur.show + "</b>", "ok");
                        this.ci++;
                        this.paintHud();
                        if (this.ci >= GOAL) { setTimeout(function () { self.win(); }, 500); return; }
                        setTimeout(function () { if (!self.over) self.nextTask(); }, 700);
                    } else {
                        this.streak = 0;
                        this.hearts--;
                        this.paintHud();
                        if (FX.sfx) FX.sfx("bad");
                        if (FX.shake) FX.shake(stage);
                        feedback("❌ Chưa đúng. Đáp án là <b>" + this.cur.show + "</b> — " + this.cur.act + ".", "bad");
                        this.held = {};
                        this.paintHeld();
                        if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                        setTimeout(function () { if (!self.over) self.locked = false; }, 1400);
                    }
                },
                tick: function (now) {
                    if (this.over || this.locked || !this.cur) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#kbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / PER);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) {
                        this.locked = true;
                        this.hearts--;
                        this.streak = 0;
                        this.paintHud();
                        if (FX.sfx) FX.sfx("bad");
                        feedback("⏰ Hết giờ! Đáp án: <b>" + this.cur.show + "</b>", "bad");
                        const self = this;
                        this.ci++;
                        if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                        if (this.ci >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                        setTimeout(function () { if (!self.over) self.nextTask(); }, 1200);
                    }
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    if (this._key) window.removeEventListener("keydown", this._key);
                    if (this._key2) window.removeEventListener("keyup", this._key2);
                    finish("Cao Thủ Bàn Phím!", "Bàn phím nhanh hơn chuột: em đã thành thạo " + this.done + " tổ hợp phím tắt. Luyện lại để nhớ lâu hơn nhé!");
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    if (this._key) window.removeEventListener("keydown", this._key);
                    if (this._key2) window.removeEventListener("keyup", this._key2);
                    finish("Hết 3 tim!", "Em nhớ được " + this.done + " tổ hợp. Mẹo: Ctrl + chữ cái cho văn bản (Copy, Paste, Undo), Win + chữ cái cho hệ thống (E, D, L, I).");
                }
            };
        }

        /* =====================================================================
           8) KHO TỆP HAI NGĂN — Bài 16 (Copy / Cut / Paste / Delete / Recycle Bin)
           ===================================================================== */
        function makeFileOps() {
            const PER = 24000;
            const MISSIONS = [
                { text: "<b>Chép</b> tệp <b>DeCuong.docx</b> sang thư mục BaiTap", hint: "Chọn tệp → Copy → chọn BaiTap → Paste.",
                  check: function (s) { return s.has("docs", "DeCuong.docx") && s.has("baitap", "DeCuong.docx"); } },
                { text: "<b>Dời</b> tệp <b>Nhac.mp3</b> sang BaiTap (không được để lại bản cũ)", hint: "Dùng Cut rồi Paste — Copy sẽ để lại hai bản.",
                  check: function (s) { return !s.has("docs", "Nhac.mp3") && s.has("baitap", "Nhac.mp3"); } },
                { text: "Xoá tệp <b>Rac.txt</b> vào Recycle Bin", hint: "Chọn tệp → Delete (hoặc phím Del).",
                  check: function (s) { return s.inBin("Rac.txt"); } },
                { text: "<b>Khôi phục</b> ảnh <b>AnhCu.jpg</b> từ Recycle Bin", hint: "Chọn tệp trong Recycle Bin → Restore.",
                  check: function (s) { return s.has("docs", "AnhCu.jpg") && !s.inBin("AnhCu.jpg"); } },
                { text: "Xoá <b>vĩnh viễn</b> tệp <b>Virus.bat</b> (không cho vào thùng rác)", hint: "Chọn tệp → Shift + Delete.",
                  check: function (s) { return !s.has("docs", "Virus.bat") && !s.inBin("Virus.bat"); } }
            ];
            const GOAL = MISSIONS.length;
            const ICO = { docx: "📄", mp3: "🎵", txt: "📄", bat: "⚙️", jpg: "🖼️" };
            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("📂", "Kho Tệp Hai Ngăn", "Copy · Cut · Paste · Delete · Recycle Bin — 5 nhiệm vụ thật trên tệp");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.over = false;
                    this.mi = 0;
                    this.sel = null;
                    this.target = "baitap";
                    this.clip = null;
                    this.st = {
                        docs: [{ n: "DeCuong.docx" }, { n: "Nhac.mp3" }, { n: "Rac.txt" }, { n: "Virus.bat" }],
                        baitap: [],
                        bin: [{ n: "AnhCu.jpg", from: "docs" }]
                    };
                    /* trợ giúp cho phần kiểm tra nhiệm vụ */
                    this.st.has = function (where, name) {
                        return (this[where] || []).some(function (f) { return f.n === name; });
                    };
                    this.st.inBin = function (name) {
                        return this.bin.some(function (f) { return f.n === name; });
                    };
                    this.phase = "ready";
                    this.render();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                showCover: function () {
                    const self = this;
                    const g = $("#gate", stage);
                    if (!g) return;
                    g.classList.add("show");
                    g.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">📂</div>' +
                            '<div class="mgd-cover-title">Kho Tệp Hai Ngăn</div>' +
                            '<div class="mgd-cover-sub">5 nhiệm vụ · 24 giây mỗi nhiệm vụ · <b>3 tim</b><br>' +
                                'Copy = tạo bản thứ hai · Cut = <b>dời</b> tệp · Delete = cho vào Recycle Bin · Shift+Delete = xoá vĩnh viễn.</div>' +
                            '<button class="mgd-start" id="fstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#fstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Bắt đầu để nhận nhiệm vụ đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const g = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div>' +
                                '<div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--;
                            setTimeout(step, 700);
                        } else {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                g.classList.remove("show"); g.innerHTML = "";
                                self.phase = "play";
                                self.beginMission();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="fcount"></span></div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="fbar"></i></div>' +
                        '<div class="mgd-fm">' +
                            '<div class="mgd-fm-pane" data-pane="docs"><h5>📁 Documents</h5><div class="mgd-fm-list" id="p-docs"></div></div>' +
                            '<div class="mgd-fm-pane" data-pane="baitap"><h5>📁 BaiTap</h5><div class="mgd-fm-list" id="p-baitap"></div></div>' +
                            '<div class="mgd-fm-pane small" data-pane="bin"><h5>🗑️ Recycle Bin</h5><div class="mgd-fm-list" id="p-bin"></div></div>' +
                        '</div>' +
                        '<div class="mgd-fm-acts">' +
                            '<button data-op="copy">📋 Copy</button>' +
                            '<button data-op="cut">✂️ Cut</button>' +
                            '<button data-op="paste">📥 Paste</button>' +
                            '<button data-op="del">🗑️ Delete</button>' +
                            '<button data-op="hard">💥 Shift+Delete</button>' +
                            '<button data-op="restore">↩️ Restore</button>' +
                        '</div>' +
                        '<div class="mgd-fm-clip" id="clip">📋 Clipboard trống</div>' +
                        '<div class="mgd-gate" id="gate"></div>';
                    const self = this;
                    $$(".mgd-fm-pane", stage).forEach(function (p) {
                        p.querySelector("h5").onclick = function () {
                            self.target = p.dataset.pane;
                            self.paint();
                        };
                    });
                    $$(".mgd-fm-acts button", stage).forEach(function (b) {
                        b.onclick = function () { self.op(b.dataset.op); };
                    });
                    this.paint();
                },
                paint: function () {
                    const self = this;
                    ["docs", "baitap", "bin"].forEach(function (key) {
                        const box = $("#p-" + key, stage);
                        if (!box) return;
                        box.innerHTML = "";
                        if (!self.st[key].length) { box.innerHTML = '<div class="mgd-fm-empty">(trống)</div>'; }
                        self.st[key].forEach(function (f, i) {
                            const b = document.createElement("button");
                            const on = self.sel && self.sel.where === key && self.sel.i === i;
                            b.className = "mgd-fm-file" + (on ? " sel" : "");
                            b.innerHTML = '<span>' + (ICO[(f.n.split(".").pop() || "").toLowerCase()] || "📄") + '</span>' + f.n;
                            b.onclick = function () { self.sel = { where: key, i: i }; self.paint(); };
                            box.appendChild(b);
                        });
                    });
                    $$(".mgd-fm-pane", stage).forEach(function (p) {
                        p.classList.toggle("target", p.dataset.pane === self.target);
                    });
                    const clip = $("#clip", stage);
                    if (clip) clip.innerHTML = this.clip
                        ? "📋 Clipboard: <b>" + this.clip.name + "</b> (" + (this.clip.mode === "copy" ? "đang CHÉP — sẽ tạo bản thứ hai" : "đang DỜI — tệp gốc sẽ mất") + ")"
                        : "📋 Clipboard trống";
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#fcount", stage);
                    if (c) c.textContent = "✅ " + this.done + " nhiệm vụ";
                },
                has: function (where, name) { return this.st[where].some(function (f) { return f.n === name; }); },
                inBin: function (name) { return this.st.bin.some(function (f) { return f.n === name; }); },
                op: function (kind) {
                    if (this.phase !== "play" || this.over) return;
                    const s = this.sel;
                    if ((kind === "copy" || kind === "cut" || kind === "del" || kind === "hard") && !s) {
                        feedback("Hãy chọn một tệp trước (bấm vào tên tệp).", "hint");
                        return;
                    }
                    if (s && s.where === "bin" && (kind === "copy" || kind === "cut" || kind === "del" || kind === "hard")) {
                        feedback("Tệp trong Recycle Bin chỉ Restore hoặc xoá khỏi đó thôi.", "hint");
                        return;
                    }
                    const name = s ? this.st[s.where][s.i].n : null;
                    if (kind === "copy") {
                        this.clip = { name: name, mode: "copy", from: s.where };
                        feedback("Đã COPY “" + name + "”. Chọn thư mục đích rồi bấm Paste.", "hint");
                    } else if (kind === "cut") {
                        this.clip = { name: name, mode: "cut", from: s.where };
                        feedback("Đã CUT “" + name + "” — sẽ dời đi, không giữ bản cũ.", "hint");
                    } else if (kind === "paste") {
                        if (!this.clip) { feedback("Clipboard đang trống — hãy Copy hoặc Cut trước.", "hint"); return; }
                        const to = this.target;
                        if (to === "bin") { feedback("Không paste được vào Recycle Bin.", "hint"); return; }
                        if (this.clip.mode === "cut") {
                            const src = this.clip.from;
                            const idx = this.st[src].findIndex(function (f) { return f.n === this.clip.name; }, this);
                            if (idx >= 0) this.st[src].splice(idx, 1);
                        }
                        if (!this.has(to, this.clip.name)) this.st[to].push({ n: this.clip.name });
                        feedback((this.clip.mode === "cut" ? "Đã DỜI " : "Đã CHÉP ") + "“" + this.clip.name + "” vào 📁 " +
                            (to === "docs" ? "Documents" : "BaiTap") + ".", "ok");
                        this.clip = null;
                    } else if (kind === "del") {
                        this.st[s.where].splice(s.i, 1);
                        this.st.bin.push({ n: name, from: s.where });
                        feedback("Đã xoá “" + name + "” — tệp nằm trong Recycle Bin, vẫn Restore lại được.", "ok");
                    } else if (kind === "hard") {
                        this.st[s.where].splice(s.i, 1);
                        feedback("Đã xoá VĨNH VIỄN “" + name + "” — không nằm trong thùng rác nữa, không lấy lại được!", "ok");
                    } else if (kind === "restore") {
                        if (!s || s.where !== "bin") { feedback("Hãy chọn một tệp trong Recycle Bin rồi bấm Restore.", "hint"); return; }
                        const it = this.st.bin.splice(s.i, 1)[0];
                        this.st[it.from || "docs"].push({ n: it.n });
                        feedback("Đã khôi phục “" + it.n + "” về đúng thư mục cũ.", "ok");
                    }
                    this.sel = null;
                    this.paint();
                    if (FX.sfx) FX.sfx("place");
                    this.check();
                },
                /* --- nhiệm vụ --- */
                beginMission: function () {
                    if (this.phase !== "play") return;
                    this.timeLeft = PER;
                    const m = MISSIONS[this.mi];
                    const box = $("#mission", stage);
                    if (box) box.innerHTML = '<b>Nhiệm vụ ' + (this.mi + 1) + '/' + GOAL + ':</b> ' + m.text +
                        '<span class="mgd-d-hint">💡 ' + m.hint + '</span>';
                    this.paint();
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#fbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / PER);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) this.failMission();
                },
                check: function () {
                    if (this.over || this.phase !== "play") return;
                    const m = MISSIONS[this.mi];
                    if (!m || !m.check(this.st)) return;
                    const bonus = Math.round(10 * Math.max(0, this.timeLeft) / PER);
                    const gain = 10 + bonus;
                    this.done++;
                    addScore(gain);
                    progress(this.done, GOAL);
                    if (FX.sfx) FX.sfx("ok");
                    if (FX.burstAt) FX.burstAt($("#mission", stage), { n: 16, power: 5 });
                    feedback("✅ Xong nhiệm vụ! +" + gain + " điểm", "ok");
                    const self = this;
                    this.mi++;
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1100);
                },
                failMission: function () {
                    if (this.over) return;
                    this.timeLeft = PER;
                    this.hearts--;
                    this.paint();
                    if (FX.sfx) FX.sfx("bad");
                    feedback("⏰ Hết giờ nhiệm vụ " + (this.mi + 1) + ". Gợi ý: " + MISSIONS[this.mi].hint, "bad");
                    const self = this;
                    this.mi++;
                    if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Chuyên Gia Tệp Tin!", "Em đã phân biệt Copy (tạo bản thứ hai) với Cut (dời tệp), biết Delete cho vào Recycle Bin và Shift+Delete là xoá vĩnh viễn.");
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!", "Nhớ: Copy → dán ra bản thứ hai; Cut → dời tệp; Delete → vào Recycle Bin; Shift+Delete → mất luôn.");
                }
            };
        }

        /* =====================================================================
           9) PHÒNG TÌM KIẾM — Bài 17 (Windows Search trong File Explorer)
           ===================================================================== */
        function makeSearchLab() {
            const PER = 20000;
            const FILES = [
                { n: "BaiTapToan5.docx", f: "Documents", k: "doc" },
                { n: "DeKiemTra_Toan.docx", f: "Documents", k: "doc" },
                { n: "BaiHocTinHoc.txt", f: "Documents", k: "doc" },
                { n: "BaoCaoThang11.docx", f: "Documents", k: "doc" },
                { n: "AnhTet2026.jpg", f: "Pictures", k: "img" },
                { n: "AnhDiBien.png", f: "Pictures", k: "img" },
                { n: "AnhLop4A.jpg", f: "Pictures", k: "img" },
                { n: "NhacThieuNhi.mp3", f: "Music", k: "audio" },
                { n: "BuiPhan.mp3", f: "Music", k: "audio" },
                { n: "VideoSinhNhat.mp4", f: "Videos", k: "video" },
                { n: "VideoTheDuc.mp4", f: "Videos", k: "video" },
                { n: "HoaDonTienDien.pdf", f: "Downloads", k: "doc" },
                { n: "ChromeSetup.exe", f: "Downloads", k: "app" },
                { n: "GameDuaXe.exe", f: "Downloads", k: "app" },
                { n: "GhiChu.txt", f: "Desktop", k: "doc" },
                { n: "DonXinPhepNghi.docx", f: "Desktop", k: "doc" },
                { n: "AnhThe2026.jpg", f: "Desktop", k: "img" },
                { n: "BaiTapTiengAnh.pdf", f: "Documents", k: "doc" },
                { n: "BanNhacPiano.mp3", f: "Music", k: "audio" },
                { n: "PhimHoatHinh.mp4", f: "Videos", k: "video" }
            ];
            const KIND = { doc: "Tài liệu", img: "Ảnh", audio: "Âm thanh", video: "Video", app: "Chương trình" };
            const ICO = { doc: "📄", img: "🖼️", audio: "🎵", video: "🎬", app: "⚙️" };
            const MISSIONS = [
                { ask: "Bài tập Toán lớp 5 của em", target: "BaiTapToan5.docx", hint: "Gõ “toan” — không cần đúng dấu." },
                { ask: "Ảnh chụp Tết năm ngoái", target: "AnhTet2026.jpg", hint: "Gõ “AnhTet”, hoặc lọc 🖼️ Ảnh." },
                { ask: "Bài hát thiếu nhi", target: "NhacThieuNhi.mp3", hint: "Gõ “nhac” — nhớ lọc 🎵 Âm thanh." },
                { ask: "Hoá đơn tiền điện của nhà em", target: "HoaDonTienDien.pdf", hint: "Gõ “hoa don”." },
                { ask: "Tệp ghi chú để trên Desktop", target: "GhiChu.txt", hint: "Gõ “ghichu”." },
                { ask: "Video buổi sinh nhật", target: "VideoSinhNhat.mp4", hint: "Gõ “sinhnhat” hoặc lọc 🎬 Video." },
                { ask: "Tệp cài đặt trình duyệt Chrome", target: "ChromeSetup.exe", hint: "Gõ “chrome”." },
                { ask: "Đề kiểm tra Toán", target: "DeKiemTra_Toan.docx", hint: "Có 2 tệp Toán — tìm đúng đề." }
            ];
            const GOAL = MISSIONS.length;
            const norm = function (t) {
                return (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
            };
            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("🔍", "Phòng Tìm Kiếm", "Windows Search: gõ từ khóa, lọc loại tệp, mở đúng tệp — 8 nhiệm vụ");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.over = false;
                    this.mi = 0;
                    this.q = "";
                    this.kind = "all";
                    this.phase = "ready";
                    this.render();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                showCover: function () {
                    const self = this;
                    const g = $("#gate", stage);
                    if (!g) return;
                    g.classList.add("show");
                    g.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">🔍</div>' +
                            '<div class="mgd-cover-title">Phòng Tìm Kiếm</div>' +
                            '<div class="mgd-cover-sub">8 nhiệm vụ · 20 giây mỗi nhiệm vụ · <b>3 tim</b><br>' +
                                'Gõ vài chữ <b>không cần dấu</b> là ra tệp — lọc theo loại để bớt kết quả.</div>' +
                            '<button class="mgd-start" id="sstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#sstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Bắt đầu để nhận nhiệm vụ đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const g = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div><div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--; setTimeout(step, 700);
                        } else {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                g.classList.remove("show"); g.innerHTML = "";
                                self.phase = "play";
                                self.beginMission();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="scount"></span></div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="sbar"></i></div>' +
                        '<div class="mgd-sr-top">' +
                            '<input id="sinput" class="mgd-sr-input" placeholder="Gõ vài chữ để tìm tệp trong This PC…" autocomplete="off">' +
                            '<div class="mgd-sr-chips" id="schips"></div>' +
                        '</div>' +
                        '<div class="mgd-sr-results" id="sresults"></div>' +
                        '<div class="mgd-gate" id="gate"></div>';
                    const self = this;
                    const inp = $("#sinput", stage);
                    inp.oninput = function () { self.q = inp.value; self.paintResults(); };
                    const kinds = [["all", "Tất cả", "🔎"], ["doc", "Tài liệu", "📄"], ["img", "Ảnh", "🖼️"], ["audio", "Âm thanh", "🎵"], ["video", "Video", "🎬"], ["app", "Chương trình", "⚙️"]];
                    const chips = $("#schips", stage);
                    kinds.forEach(function (k) {
                        const b = document.createElement("button");
                        b.className = "mgd-sr-chip" + (k[0] === self.kind ? " on" : "");
                        b.dataset.k = k[0];
                        b.innerHTML = k[2] + " " + k[1];
                        b.onclick = function () { self.kind = k[0]; self.paintChips(); self.paintResults(); };
                        chips.appendChild(b);
                    });
                    this.paintChips();
                    this.paintResults();
                },
                paintChips: function () {
                    const self = this;
                    $$(".mgd-sr-chip", stage).forEach(function (b) { b.classList.toggle("on", b.dataset.k === self.kind); });
                },
                paintResults: function () {
                    const box = $("#sresults", stage);
                    if (!box) return;
                    const q = norm(this.q);
                    const list = FILES.filter(function (f) {
                        const okQ = !q || norm(f.n).indexOf(q) >= 0;
                        const okK = this.kind === "all" || f.k === this.kind;
                        return okQ && okK;
                    }, this);
                    box.innerHTML = "";
                    if (!q && this.kind === "all") {
                        box.innerHTML = '<div class="mgd-sr-empty">Gõ từ khóa hoặc chọn một loại tệp để bắt đầu tìm.</div>';
                        return;
                    }
                    if (!list.length) { box.innerHTML = '<div class="mgd-sr-empty">Không tìm thấy kết quả nào — thử chữ khác.</div>'; return; }
                    const self = this;
                    list.forEach(function (f) {
                        const b = document.createElement("button");
                        b.className = "mgd-sr-item";
                        b.dataset.name = f.n;
                        b.innerHTML = '<span class="g">' + ICO[f.k] + '</span>' +
                            '<span class="nm">' + f.n + '<i>📁 ' + f.f + ' · ' + KIND[f.k] + '</i></span>' +
                            '<span class="go">Mở →</span>';
                        b.onclick = function () { self.openFile(f); };
                        box.appendChild(b);
                    });
                },
                openFile: function (f) {
                    if (this.phase !== "play" || this.over) return;
                    const m = MISSIONS[this.mi];
                    if (!m) return;
                    if (f.n === m.target) {
                        const bonus = Math.round(10 * Math.max(0, this.timeLeft) / PER);
                        const gain = 10 + bonus;
                        this.done++;
                        addScore(gain);
                        progress(this.done, GOAL);
                        if (FX.sfx) FX.sfx("ok");
                        if (FX.burstAt) FX.burstAt($("#sresults", stage), { n: 16, power: 5 });
                        feedback("✅ Đúng tệp! “" + f.n + "” nằm trong 📁 " + f.f +
                            " — muốn mở thư mục chứa nó: nháy phải → Open file location.", "ok");
                        const self = this;
                        this.mi++;
                        if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 700); return; }
                        setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                    } else {
                        this.hearts--;
                        if (FX.sfx) FX.sfx("bad");
                        if (FX.shake) FX.shake(stage);
                        feedback("❌ “" + f.n + "” không phải tệp cần tìm. Gợi ý: " + m.hint, "bad");
                        this.paintHud();
                        if (this.hearts <= 0) { const self = this; setTimeout(function () { self.lose(); }, 600); }
                    }
                },
                paintHud: function () {
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#scount", stage);
                    if (c) c.textContent = "✅ " + this.done + " nhiệm vụ";
                },
                beginMission: function () {
                    if (this.phase !== "play") return;
                    this.timeLeft = PER;
                    const m = MISSIONS[this.mi];
                    const box = $("#mission", stage);
                    if (box) box.innerHTML = '<b>Nhiệm vụ ' + (this.mi + 1) + '/' + GOAL + ':</b> Tìm ' + m.ask +
                        '<span class="mgd-d-hint">💡 ' + m.hint + '</span>';
                    this.paintHud();
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#sbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / PER);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) this.failMission();
                },
                failMission: function () {
                    if (this.over) return;
                    this.timeLeft = PER;
                    this.hearts--;
                    this.paintHud();
                    if (FX.sfx) FX.sfx("bad");
                    feedback("⏰ Hết giờ! Đáp án: “" + MISSIONS[this.mi].target + "”. " + MISSIONS[this.mi].hint, "bad");
                    const self = this;
                    this.mi++;
                    if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Thám Tử Tệp Tin!", "Em biết gõ từ khóa (không cần dấu), lọc theo loại tệp và tìm đúng tệp trong This PC.");
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!", "Mẹo tìm nhanh: gõ 3–4 chữ đầu của tên tệp, không cần dấu; nếu nhiều kết quả thì lọc theo loại (Ảnh / Tài liệu / Âm thanh).");
                }
            };
        }

        /* =====================================================================
           10) PHÒNG MỞ TỆP — Bài 18 (ứng dụng mặc định)
           ===================================================================== */
        function makeAppPicker() {
            const PER = 22000;
            const APPS = [
                { id: "notepad", ico: "📝", name: "Notepad" },
                { id: "word", ico: "📘", name: "Word" },
                { id: "photos", ico: "🖼️", name: "Photos" },
                { id: "music", ico: "🎵", name: "Groove Music" },
                { id: "film", ico: "🎬", name: "Film & TV" },
                { id: "edge", ico: "🌐", name: "Microsoft Edge" }
            ];
            const EXTAPP = { txt: "notepad", docx: "word", jpg: "photos", png: "photos", mp3: "music", mp4: "film", html: "edge", pdf: "edge" };
            const MISSIONS = [
                { text: "Mở tệp <b>BaiHoc.txt</b> (văn bản)", ext: "txt", set: false },
                { text: "Mở <b>AnhTet.jpg</b> rồi đặt <b>Photos</b> làm ứng dụng mặc định cho ảnh", ext: "jpg", set: true },
                { text: "Mở <b>BaiHat.mp3</b> và đặt <b>Groove Music</b> làm mặc định cho .mp3", ext: "mp3", set: true },
                { text: "Mở <b>DeCuong.docx</b> bằng Word", ext: "docx", set: false },
                { text: "Mở <b>PhimHoatHinh.mp4</b> và đặt <b>Film & TV</b> làm mặc định", ext: "mp4", set: true },
                { text: "Mở <b>TrangChu.html</b> bằng trình duyệt", ext: "html", set: false },
                { text: "Mở <b>BaiHat2.mp3</b> — không có hộp thoại vì đã đặt mặc định rồi!", ext: "mp3", set: false }
            ];
            const GOAL = MISSIONS.length;
            const ICO = { txt: "📄", docx: "📘", jpg: "🖼️", png: "🖼️", mp3: "🎵", mp4: "🎬", html: "🌐", pdf: "📕" };
            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("🧩", "Phòng Mở Tệp", "Chọn ứng dụng cho từng tệp — đặt ứng dụng mặc định để lần sau mở ngay");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.over = false;
                    this.mi = 0;
                    this.defaults = {};
                    this.dialog = null;
                    this.phase = "ready";
                    this.render();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                showCover: function () {
                    const self = this;
                    const g = $("#gate", stage);
                    if (!g) return;
                    g.classList.add("show");
                    g.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">🧩</div>' +
                            '<div class="mgd-cover-title">Phòng Mở Tệp</div>' +
                            '<div class="mgd-cover-sub">7 nhiệm vụ · 22 giây mỗi nhiệm vụ · <b>3 tim</b><br>' +
                                'Bấm vào tệp để mở → chọn ứng dụng → nhớ tích <b>“Luôn dùng ứng dụng này”</b>.</div>' +
                            '<button class="mgd-start" id="astart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#astart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Bắt đầu để nhận nhiệm vụ đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const g = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div><div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--; setTimeout(step, 700);
                        } else {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                g.classList.remove("show"); g.innerHTML = "";
                                self.phase = "play";
                                self.beginMission();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="acount"></span></div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="abar"></i></div>' +
                        '<div class="mgd-ap-files" id="afiles"></div>' +
                        '<div class="mgd-ap-def" id="adef"></div>' +
                        '<div class="mgd-gate" id="gate"></div>';
                    this.paint();
                },
                curFile: function () {
                    const m = MISSIONS[this.mi];
                    if (!m) return null;
                    const names = { txt: ["BaiHoc.txt", "BaiHoc.txt"], jpg: ["AnhTet.jpg"], mp3: ["BaiHat.mp3", "BaiHat2.mp3"], docx: ["DeCuong.docx"], mp4: ["PhimHoatHinh.mp4"], html: ["TrangChu.html"] };
                    let name = (names[m.ext] || ["Tep." + m.ext])[0];
                    if (m.ext === "mp3" && m.text.indexOf("BaiHat2") >= 0) name = "BaiHat2.mp3";
                    return { name: name, ext: m.ext };
                },
                paint: function () {
                    const self = this;
                    const box = $("#afiles", stage);
                    if (box) {
                        const f = this.curFile();
                        box.innerHTML = "";
                        if (f) {
                            const b = document.createElement("button");
                            b.className = "mgd-ap-file";
                            b.innerHTML = '<span class="g">' + (ICO[f.ext] || "📄") + '</span><span class="nm">' + f.name +
                                '</span><span class="hint">bấm để mở</span>';
                            b.onclick = function () { self.tryOpen(f); };
                            box.appendChild(b);
                        }
                    }
                    const def = $("#adef", stage);
                    if (def) {
                        const keys = Object.keys(this.defaults);
                        def.innerHTML = "<b>Ứng dụng mặc định đã đặt:</b> " +
                            (keys.length ? keys.map(function (k) { return "." + k + " → " + (APPS.filter(function (a) { return a.id === this.defaults[k]; }, this)[0] || { name: "?" }).name; }, this).join(" · ") : "(chưa có)");
                    }
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#acount", stage);
                    if (c) c.textContent = "✅ " + this.done + " nhiệm vụ";
                },
                tryOpen: function (f) {
                    if (this.phase !== "play" || this.over) return;
                    const m = MISSIONS[this.mi];
                    if (!m) return;
                    if (this.defaults[f.ext]) {
                        /* đã có mặc định -> mở ngay, không hỏi */
                        const appId = this.defaults[f.ext];
                        if (appId === EXTAPP[f.ext]) {
                            this.success("Mở ngay bằng " + APPS.filter(function (a) { return a.id === appId; })[0].name +
                                " — vì em đã đặt mặc định cho ." + f.ext + " nên Windows không hỏi lại nữa!");
                        } else {
                            this.fail("Ứng dụng mặc định cho ." + f.ext + " đang sai nên tệp mở không đúng.");
                        }
                        return;
                    }
                    this.openDialog(f);
                },
                openDialog: function (f) {
                    const self = this;
                    this.dialog = f;
                    const box = $("#adef", stage);
                    let h = '<div class="mgd-ap-dlg"><div class="mgd-ap-dtitle">Mở “' + f.name + '” bằng ứng dụng nào?</div><div class="mgd-ap-choices">';
                    APPS.forEach(function (a) {
                        h += '<button class="mgd-ap-choice" data-app="' + a.id + '"><span>' + a.ico + '</span>' + a.name + '</button>';
                    });
                    h += '</div><label class="mgd-ap-check"><input type="checkbox" id="apdefault"> Luôn dùng ứng dụng này cho tệp <b>.' + f.ext + '</b></label>' +
                         '<div class="mgd-ap-note">Windows 10 hiện hộp thoại này khi em mở tệp bằng ứng dụng chưa được đặt mặc định.</div></div>';
                    box.innerHTML = h;
                    $$(".mgd-ap-choice", box).forEach(function (b) {
                        b.onclick = function () {
                            const setDefault = $("#apdefault", box) && $("#apdefault", box).checked;
                            self.choose(f, b.dataset.app, setDefault);
                        };
                    });
                },
                choose: function (f, appId, setDefault) {
                    const m = MISSIONS[this.mi];
                    const right = EXTAPP[f.ext];
                    if (appId !== right) {
                        this.hearts--;
                        if (FX.sfx) FX.sfx("bad");
                        if (FX.shake) FX.shake(stage);
                        feedback("❌ “" + f.name + "” không mở bằng ứng dụng này. Tệp ." + f.ext + " nên mở bằng " +
                            APPS.filter(function (a) { return a.id === right; })[0].name + ".", "bad");
                        this.dialog = null;
                        this.paint();
                        if (this.hearts <= 0) { const self = this; setTimeout(function () { self.lose(); }, 600); }
                        return;
                    }
                    if (m.set && !setDefault) {
                        feedback("Đúng ứng dụng rồi, nhưng em cần tích “Luôn dùng ứng dụng này cho tệp ." + f.ext + "” để đặt mặc định.", "hint");
                        return;
                    }
                    if (setDefault) this.defaults[f.ext] = appId;
                    this.dialog = null;
                    this.success("Đã mở bằng " + APPS.filter(function (a) { return a.id === appId; })[0].name +
                        (setDefault ? " và đặt làm mặc định cho ." + f.ext + " — lần sau mở tệp loại này sẽ không hỏi nữa." : "."));
                },
                success: function (msg) {
                    const bonus = Math.round(10 * Math.max(0, this.timeLeft) / PER);
                    const gain = 10 + bonus;
                    this.done++;
                    addScore(gain);
                    progress(this.done, GOAL);
                    this.paint();
                    if (FX.sfx) FX.sfx("ok");
                    if (FX.burstAt) FX.burstAt($("#afiles", stage), { n: 16, power: 5 });
                    feedback("✅ " + msg + " (+" + gain + " điểm)", "ok");
                    const self = this;
                    this.mi++;
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                fail: function (msg) {
                    this.hearts--;
                    if (FX.sfx) FX.sfx("bad");
                    feedback("❌ " + msg, "bad");
                    this.paint();
                    if (this.hearts <= 0) { const self = this; setTimeout(function () { self.lose(); }, 600); }
                },
                beginMission: function () {
                    if (this.phase !== "play") return;
                    this.timeLeft = PER;
                    const m = MISSIONS[this.mi];
                    const box = $("#mission", stage);
                    if (box) box.innerHTML = '<b>Nhiệm vụ ' + (this.mi + 1) + '/' + GOAL + ':</b> ' + m.text +
                        '<span class="mgd-d-hint">💡 Bấm vào tệp để mở; nhớ tích “Luôn dùng ứng dụng này” khi đề bài yêu cầu đặt mặc định.</span>';
                    this.paint();
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#abar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / PER);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) this.failMission();
                },
                failMission: function () {
                    if (this.over) return;
                    this.timeLeft = PER;
                    this.hearts--;
                    this.paint();
                    if (FX.sfx) FX.sfx("bad");
                    const m = MISSIONS[this.mi];
                    feedback("⏰ Hết giờ! Đáp án: mở bằng " + APPS.filter(function (a) { return a.id === EXTAPP[m.ext]; })[0].name + ".", "bad");
                    const self = this;
                    this.mi++;
                    if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Nhà Thiết Kế Mặc Định!", "Em biết mỗi loại tệp cần ứng dụng nào, và đặt ứng dụng mặc định để lần sau mở ngay không phải hỏi lại.");
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!", "Nhớ nhanh: .txt → Notepad · .docx → Word · ảnh → Photos · .mp3 → Groove Music · .mp4 → Film & TV · .html → trình duyệt.");
                }
            };
        }

        /* =====================================================================
           11) MÊ CUNG SETTINGS — Bài 19 (Settings: System, Devices, Personalization…)
           ===================================================================== */
        function makeSettingsLab() {
            const PER = 24000;
            const CATS = [
                { id: "system", name: "System", ico: "🖥️", pages: [
                    { id: "display", name: "Display" },
                    { id: "sound", name: "Sound" },
                    { id: "storage", name: "Storage" }
                ] },
                { id: "devices", name: "Devices", ico: "🖱️", pages: [{ id: "mouse", name: "Mouse" }] },
                { id: "personal", name: "Personalization", ico: "🎨", pages: [{ id: "background", name: "Background" }] },
                { id: "network", name: "Network & Internet", ico: "📶", pages: [{ id: "wifi", name: "Wi-Fi" }] },
                { id: "time", name: "Time & Language", ico: "🕒", pages: [{ id: "datetime", name: "Date & time" }] },
                { id: "update", name: "Update & Security", ico: "🛡️", pages: [{ id: "windowsupdate", name: "Windows Update" }] }
            ];
            const MISSIONS = [
                { text: "Bật <b>Wi-Fi</b>", hint: "Network & Internet → Wi-Fi → công tắc.",
                  check: function (s) { return s.wifi === true; } },
                { text: "Tăng <b>độ sáng màn hình</b> lên trên 80%", hint: "System → Display → kéo thanh Brightness.",
                  check: function (s) { return s.brightness >= 80; } },
                { text: "Giảm <b>âm lượng</b> xuống dưới 20%", hint: "System → Sound → kéo thanh Volume.",
                  check: function (s) { return s.volume <= 20; } },
                { text: "Đổi <b>hình nền</b> của máy", hint: "Personalization → Background.",
                  check: function (s) { return s.bg > 0; } },
                { text: "Kiểm tra <b>dung lượng ổ C:</b> còn bao nhiêu GB", hint: "System → Storage.",
                  check: function (s) { return s.seenStorage === true; } },
                { text: "Bật <b>chế độ ban đêm</b> (Night light)", hint: "System → Display.",
                  check: function (s) { return s.nightLight === true; } },
                { text: "Kiểm tra <b>Windows Update</b> xem có bản mới", hint: "Update & Security → Windows Update → Kiểm tra.",
                  check: function (s) { return s.checkedUpdate === true; } }
            ];
            const GOAL = MISSIONS.length;
            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("⚙️", "Mê Cung Settings", "Đi tìm đúng trang cài đặt rồi bật/tắt cho đúng — 7 nhiệm vụ");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.over = false;
                    this.mi = 0;
                    this.cat = null;
                    this.page = null;
                    this.st = { brightness: 50, volume: 50, wifi: false, bg: 0, nightLight: false, seenStorage: false, checkedUpdate: false };
                    this.phase = "ready";
                    this.render();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                showCover: function () {
                    const self = this;
                    const g = $("#gate", stage);
                    if (!g) return;
                    g.classList.add("show");
                    g.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">⚙️</div>' +
                            '<div class="mgd-cover-title">Mê Cung Settings</div>' +
                            '<div class="mgd-cover-sub">7 nhiệm vụ · 24 giây mỗi nhiệm vụ · <b>3 tim</b><br>' +
                                'Chọn nhóm cài đặt ở cột trái → chọn trang con → bật/tắt cho đúng.</div>' +
                            '<button class="mgd-start" id="setstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#setstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Bắt đầu để nhận nhiệm vụ đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const g = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div><div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--; setTimeout(step, 700);
                        } else {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                g.classList.remove("show"); g.innerHTML = "";
                                self.phase = "play";
                                self.beginMission();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="setcount"></span></div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="setbar"></i></div>' +
                        '<div class="mgd-set">' +
                            '<div class="mgd-set-side" id="setside"></div>' +
                            '<div class="mgd-set-main" id="setmain"></div>' +
                        '</div>' +
                        '<div class="mgd-gate" id="gate"></div>';
                    this.paintSide();
                    this.paintMain();
                },
                paintSide: function () {
                    const self = this;
                    const side = $("#setside", stage);
                    if (!side) return;
                    side.innerHTML = '<div class="mgd-set-title">⚙️ Settings</div>';
                    CATS.forEach(function (c) {
                        const b = document.createElement("button");
                        b.className = "mgd-set-cat" + (self.cat === c.id ? " on" : "");
                        b.innerHTML = '<span>' + c.ico + '</span>' + c.name;
                        b.onclick = function () { self.cat = c.id; self.page = c.pages[0].id; self.paintSide(); self.enterPage(); };
                        side.appendChild(b);
                    });
                    if (this.cat) {
                        const c = CATS.filter(function (x) { return x.id === this.cat; }, this)[0];
                        c.pages.forEach(function (p) {
                            const b = document.createElement("button");
                            b.className = "mgd-set-page" + (self.page === p.id ? " on" : "");
                            b.textContent = "› " + p.name;
                            b.onclick = function () { self.page = p.id; self.paintSide(); self.enterPage(); };
                            side.appendChild(b);
                        });
                    }
                },
                enterPage: function () {
                    if (this.page === "storage") this.st.seenStorage = true;
                    this.paintMain();
                    this.check();
                },
                paintMain: function () {
                    const box = $("#setmain", stage);
                    if (!box) return;
                    if (!this.page) { box.innerHTML = '<div class="mgd-set-empty">Chọn một nhóm cài đặt ở cột bên trái.</div>'; return; }
                    const self = this;
                    const p = this.page;
                    const ctl = function (id, label, kind) {
                        if (kind === "toggle") {
                            const on = !!self.st[id];
                            return '<div class="mgd-set-row"><span>' + label + '</span>' +
                                '<button class="mgd-set-toggle' + (on ? " on" : "") + '" data-toggle="' + id + '">' + (on ? "On" : "Off") + '</button></div>';
                        }
                        if (kind === "slider") {
                            return '<div class="mgd-set-row"><span>' + label + '</span>' +
                                '<input type="range" class="mgd-set-slider" data-slider="' + id + '" min="0" max="100" value="' + self.st[id] + '">' +
                                '<b id="v-' + id + '">' + self.st[id] + '%</b></div>';
                        }
                        return "";
                    };
                    let h = "";
                    if (p === "display") h = "<h5>Display</h5>" + ctl("brightness", "Brightness (độ sáng)", "slider") + ctl("nightLight", "Night light", "toggle");
                    else if (p === "sound") h = "<h5>Sound</h5>" + ctl("volume", "Master volume", "slider");
                    else if (p === "storage") h = "<h5>Storage</h5><p>Ổ đĩa (C:) — 128 GB</p><div class='mgd-set-bar'><i style='width:64%'></i></div>" +
                        "<p>Đã dùng: 82 GB · <b>Còn trống: 46 GB</b></p><p class='dim'>Mẹo: dọn Recycle Bin và thư mục Downloads để có thêm chỗ.</p>";
                    else if (p === "mouse") h = "<h5>Mouse</h5>" + ctl("wifi", "Chuột cảm ứng (không dùng)", "toggle");
                    else if (p === "background") h = "<h5>Background</h5><div class='mgd-set-bgs'>" +
                        ["Nền biển xanh", "Nền núi tím", "Nền rừng xanh lá"].map(function (n, i) {
                            return '<button class="mgd-set-bg' + (self.st.bg === i + 1 ? " on" : "") + '" data-bg="' + (i + 1) + '">' + n + '</button>';
                        }).join("") + "</div><p class='dim'>Hình nền chỉ để cho đẹp — không ảnh hưởng tới hoạt động của máy.</p>";
                    else if (p === "wifi") h = "<h5>Wi-Fi</h5>" + ctl("wifi", "Wi-Fi", "toggle") + "<p class='dim'>Tắt Wi-Fi để tiết kiệm pin khi không dùng mạng.</p>";
                    else if (p === "datetime") h = "<h5>Date & time</h5><p>Múi giờ: (UTC+07:00) Bangkok, Hanoi, Jakarta</p><p>Đồng hồ: 14:30 · 14/12/2026</p>";
                    else if (p === "windowsupdate") h = "<h5>Windows Update</h5><p>Cập nhật bảo mật giúp máy an toàn hơn.</p>" +
                        '<button class="mgd-set-act" id="updbtn">🔍 Kiểm tra bản cập nhật</button>' +
                        (this.st.checkedUpdate ? "<p class='ok'>✅ Máy đã cập nhật mới nhất.</p>" : "");
                    box.innerHTML = h;
                    $$("[data-toggle]", box).forEach(function (b) {
                        b.onclick = function () {
                            self.st[b.dataset.toggle] = !self.st[b.dataset.toggle];
                            self.paintMain(); self.check();
                            if (FX.sfx) FX.sfx("tick");
                        };
                    });
                    $$("[data-slider]", box).forEach(function (s) {
                        s.oninput = function () {
                            self.st[s.dataset.slider] = +s.value;
                            const v = $("#v-" + s.dataset.slider, stage);
                            if (v) v.textContent = s.value + "%";
                            self.check();
                        };
                    });
                    $$("[data-bg]", box).forEach(function (b) {
                        b.onclick = function () {
                            self.st.bg = +b.dataset.bg;
                            document.documentElement.style.setProperty("--desk-bg", ["#12305e", "#3b1d5e", "#0f3d33"][self.st.bg - 1] || "#12305e");
                            self.paintMain(); self.check();
                        };
                    });
                    const ub = $("#updbtn", box);
                    if (ub) ub.onclick = function () { self.st.checkedUpdate = true; self.paintMain(); self.check(); };
                },
                beginMission: function () {
                    if (this.phase !== "play") return;
                    this.timeLeft = PER;
                    const m = MISSIONS[this.mi];
                    const box = $("#mission", stage);
                    if (box) box.innerHTML = '<b>Nhiệm vụ ' + (this.mi + 1) + '/' + GOAL + ':</b> ' + m.text +
                        '<span class="mgd-d-hint">💡 ' + m.hint + '</span>';
                    this.paintHud();
                },
                paintHud: function () {
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#setcount", stage);
                    if (c) c.textContent = "✅ " + this.done + " nhiệm vụ";
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#setbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / PER);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    if (this.timeLeft <= 0) this.failMission();
                },
                check: function () {
                    if (this.over || this.phase !== "play") return;
                    const m = MISSIONS[this.mi];
                    if (!m || !m.check(this.st)) return;
                    const bonus = Math.round(10 * Math.max(0, this.timeLeft) / PER);
                    const gain = 10 + bonus;
                    this.done++;
                    addScore(gain);
                    progress(this.done, GOAL);
                    this.paintHud();
                    if (FX.sfx) FX.sfx("ok");
                    if (FX.burstAt) FX.burstAt($("#mission", stage), { n: 16, power: 5 });
                    feedback("✅ Xong nhiệm vụ! +" + gain + " điểm", "ok");
                    const self = this;
                    this.mi++;
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 700); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                failMission: function () {
                    if (this.over) return;
                    this.timeLeft = PER;
                    this.hearts--;
                    this.paintHud();
                    if (FX.sfx) FX.sfx("bad");
                    feedback("⏰ Hết giờ! Gợi ý: " + MISSIONS[this.mi].hint, "bad");
                    const self = this;
                    this.mi++;
                    if (this.hearts <= 0) { setTimeout(function () { self.lose(); }, 600); return; }
                    if (this.mi >= GOAL) { setTimeout(function () { self.win(); }, 600); return; }
                    setTimeout(function () { if (!self.over) self.beginMission(); }, 1200);
                },
                win: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Nhà Quản Trị Nhí!", "Em đã biết đường đi trong Settings: System, Devices, Personalization, Network & Internet, Time & Language, Update & Security.");
                },
                lose: function () {
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!", "Nhớ: System → Display/Sound/Storage · Personalization → Background · Network & Internet → Wi-Fi · Update & Security → Windows Update.");
                }
            };
        }

        /* =====================================================================
           12) DESKTOP NGĂN NẮP — Bài 20 (dự án dọn Desktop, chấm điểm theo tiêu chí)
           ===================================================================== */
        function makeTidyProject() {
            const ITEMS = [
                { id: "i1", n: "BaiTapToan5.docx", ico: "📄", theme: "hoc" },
                { id: "i2", n: "BaiTapTiengAnh.pdf", ico: "📕", theme: "hoc" },
                { id: "i3", n: "DeKiemTraTinHoc.docx", ico: "📄", theme: "hoc" },
                { id: "i4", n: "AnhTet2026.jpg", ico: "🖼️", theme: "anh" },
                { id: "i5", n: "AnhDiBien.png", ico: "🖼️", theme: "anh" },
                { id: "i6", n: "NhacThieuNhi.mp3", ico: "🎵", theme: "giaitri" },
                { id: "i7", n: "PhimHoatHinh.mp4", ico: "🎬", theme: "giaitri" },
                { id: "i8", n: "GameDuaXe.exe", ico: "🎮", theme: "giaitri" },
                { id: "i9", n: "Setup_cu.exe", ico: "💾", theme: "rac" },
                { id: "i10", n: "tai(1).tmp", ico: "🗑️", theme: "rac" },
                { id: "i11", n: "ThongBaoCu.txt", ico: "📄", theme: "rac" }
            ];
            const FOLDERS = [
                { id: "hoc", name: "HocTap", ico: "📁", theme: "hoc" },
                { id: "anh", name: "AnhGiaDinh", ico: "📁", theme: "anh" },
                { id: "giaitri", name: "GiaiTri", ico: "📁", theme: "giaitri" }
            ];
            return {
                start: function () {
                    setHeader("🧹", "Desktop Ngăn Nắp", "Gom tệp vào đúng thư mục, bỏ rác vào Recycle Bin — rồi bị chấm điểm");
                    state.maxPoints = 100;
                    this.over = false;
                    this.graded = false;
                    this.sel = null;
                    this.place = {};      /* itemId -> "desk" | folderId | "bin" */
                    ITEMS.forEach(function (it) { this.place[it.id] = "desk"; }, this);
                    this.phase = "ready";
                    this.render();
                    this.showCover();
                },
                showCover: function () {
                    const self = this;
                    const g = $("#gate", stage);
                    if (!g) return;
                    g.classList.add("show");
                    g.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">🧹</div>' +
                            '<div class="mgd-cover-title">Desktop Ngăn Nắp</div>' +
                            '<div class="mgd-cover-sub">Bấm 1 tệp rồi bấm thư mục để gom vào. Phân loại xong → bấm <b>📊 Chấm điểm</b>.<br>' +
                                'Thang điểm: đúng chủ đề 40đ · hết rác 30đ · Desktop trống 20đ · không thừa thư mục 10đ.</div>' +
                            '<button class="mgd-start" id="tstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#tstart", stage);
                    if (sb) sb.onclick = function () { self.go(); };
                },
                go: function () {
                    const g = $("#gate", stage);
                    if (g) { g.classList.remove("show"); g.innerHTML = ""; }
                    this.phase = "play";
                },
                render: function () {
                    const self = this;
                    stage.innerHTML =
                        '<div class="mgd-tidy-tip">Bấm 1 tệp → bấm thư mục · bấm <b>🗑️ Recycle Bin</b> để bỏ rác · bấm tệp đã xếp để lấy lại</div>' +
                        '<div class="mgd-tidy-desk" id="tdesk"></div>' +
                        '<div class="mgd-tidy-targets" id="ttargets"></div>' +
                        '<div class="mgd-tidy-foot"><button class="mg-btn primary" id="tgrade">📊 Chấm điểm</button>' +
                        '<span class="mgd-tidy-info" id="tinfo"></span></div>' +
                        '<div class="mgd-gate" id="gate"></div>';
                    $("#tgrade", stage).onclick = function () { self.grade(); };
                    this.paint();
                    if (this.phase === "ready") this.showCover();
                },
                paint: function () {
                    const self = this;
                    const desk = $("#tdesk", stage);
                    if (!desk) return;
                    desk.innerHTML = "";
                    ITEMS.forEach(function (it) {
                        if (self.place[it.id] !== "desk") return;
                        const b = document.createElement("button");
                        b.className = "mgd-tidy-item" + (self.sel === it.id ? " sel" : "");
                        b.innerHTML = '<span class="g">' + it.ico + '</span><span class="nm">' + it.n + '</span>';
                        b.onclick = function () { self.sel = (self.sel === it.id ? null : it.id); self.paint(); };
                        desk.appendChild(b);
                    });
                    if (!desk.children.length) desk.innerHTML = '<div class="mgd-tidy-empty">✨ Desktop trống sạch!</div>';

                    const tg = $("#ttargets", stage);
                    tg.innerHTML = "";
                    const mk = function (id, ico, name, cnt) {
                        const b = document.createElement("button");
                        b.className = "mgd-tidy-folder";
                        b.innerHTML = '<span class="g">' + ico + '</span><span class="nm">' + name + '</span>' +
                            (cnt ? '<span class="cnt">' + cnt + '</span>' : '');
                        b.onclick = function () {
                            if (!self.sel) { feedback("Hãy bấm chọn một tệp trước.", "hint"); return; }
                            self.move(self.sel, id);
                        };
                        tg.appendChild(b);
                    };
                    FOLDERS.forEach(function (f) {
                        const cnt = ITEMS.filter(function (it) { return self.place[it.id] === f.id; }).length;
                        mk(f.id, f.ico, f.name, cnt);
                    });
                    const binCnt = ITEMS.filter(function (it) { return self.place[it.id] === "bin"; }).length;
                    mk("bin", "🗑️", "Recycle Bin", binCnt);

                    const info = $("#tinfo", stage);
                    if (info) info.textContent = "Còn " + ITEMS.filter(function (it) { return self.place[it.id] === "desk"; }).length + " tệp trên Desktop";
                },
                move: function (itemId, target) {
                    if (this.over) return;
                    this.place[itemId] = target;
                    this.sel = null;
                    if (FX.sfx) FX.sfx(target === "bin" ? "place" : "pick");
                    this.paint();
                },
                grade: function () {
                    if (this.over || this.graded) return;
                    this.graded = true;
                    let score = 0;
                    const notes = [];
                    /* 1) đúng chủ đề: 40đ */
                    let okItems = 0;
                    ITEMS.forEach(function (it) {
                        const f = FOLDERS.filter(function (x) { return x.id === this.place[it.id]; }, this)[0];
                        if (f && f.theme === it.theme) okItems++;
                        if (it.theme === "rac" && this.place[it.id] === "bin") okItems++;
                    }, this);
                    const s1 = Math.round(40 * okItems / ITEMS.length);
                    score += s1;
                    notes.push((okItems === ITEMS.length ? "✅" : "⚠️") + " Đúng chỗ: " + okItems + "/" + ITEMS.length + " tệp (+" + s1 + ")");
                    /* 2) rác đã bỏ: 30đ */
                    const rac = ITEMS.filter(function (it) { return it.theme === "rac"; });
                    const racInBin = rac.filter(function (it) { return this.place[it.id] === "bin"; }, this).length;
                    const s2 = Math.round(30 * racInBin / rac.length);
                    score += s2;
                    notes.push((racInBin === rac.length ? "✅" : "⚠️") + " Rác vào Recycle Bin: " + racInBin + "/" + rac.length + " (+" + s2 + ")");
                    /* 3) desktop trống: 20đ */
                    const left = ITEMS.filter(function (it) { return this.place[it.id] === "desk"; }, this).length;
                    const s3 = left === 0 ? 20 : Math.max(0, 20 - left * 5);
                    score += s3;
                    notes.push((left === 0 ? "✅" : "⚠️") + " Desktop còn " + left + " tệp (+" + s3 + ")");
                    /* 4) không nhét rác vào thư mục học sinh: 10đ */
                    let dirty = 0;
                    ITEMS.forEach(function (it) {
                        if (it.theme === "rac" && this.place[it.id] !== "bin" && this.place[it.id] !== "desk") dirty++;
                    }, this);
                    const s4 = dirty === 0 ? 10 : 0;
                    score += s4;
                    notes.push((dirty === 0 ? "✅" : "⚠️") + " Không nhét tệp rác vào thư mục (+" + s4 + ")");

                    addScore(score);
                    feedback((score >= 90 ? "🌟 Tuyệt vời! " : "📊 ") + score + "/100 — " + notes.join(" · "), score >= 70 ? "ok" : "hint");
                    const self = this;
                    setTimeout(function () {
                        finish(score >= 90 ? "Desktop Ngăn Nắp!" : "Desktop Đã Gọn Hơn", notes.join(" · ") + " — Bấm Chơi lại để xếp cách khác.", score);
                    }, 900);
                }
            };
        }

        /* =====================================================================
           13) PHÒNG KHỞI ĐỘNG — Bài 06 — "CA TRỰC SỰ CỐ"
           Máy nhận về đã dính SẴN nhiều lỗi (tắt nguồn, khoá, ngủ, treo, app
           chưa lưu, menu bỏ ngỏ…) và mỗi phiếu một kiểu. Em phải bàn giao một
           chiếc máy SẠCH trước khi đồng hồ ca trực về 0.
           • Đồng hồ ca trực chạy liên tục (mất giờ là thua)
           • 3 tim: tắt máy / khởi động lại khi còn bài chưa lưu → mất 1 tim
           • Mỗi phiếu có giờ riêng để tính điểm nhanh tay
           ===================================================================== */
        function makeBootLab() {
            const GOAL = 4;          /* 4 phiếu tiếp nhận trong ca trực */
            const SHIFT = 115000;    /* đồng hồ cả ca: 1 phút 55 giây */

            /* Các lỗi có thể có trên máy — when(s) = lỗi đang tồn tại */
            const FAULTS = [
                { id: "off",     text: "Máy tắt nguồn, đèn nguồn không sáng", when: function (s) { return s.phase === "off"; } },
                { id: "boot",    text: "Máy đang khởi động, chưa tới màn hình khoá", when: function (s) { return s.phase === "boot"; } },
                { id: "lock",    text: "Màn hình khoá — chưa đăng nhập được", when: function (s) { return s.phase === "lock"; } },
                { id: "sleep",   text: "Máy đang ngủ (Sleep)", when: function (s) { return s.phase === "sleep"; } },
                { id: "restart", text: "Máy đang khởi động lại…", when: function (s) { return s.phase === "restart"; } },
                { id: "shut",    text: "Máy đang tắt hẳn (shutdown)", when: function (s) { return s.phase === "shutdown"; } },
                { id: "hung",    text: "Máy treo: chuột và phím không phản hồi", when: function (s) { return s.hung === true; } },
                { id: "app",     text: "Notepad còn mở — bài chưa lưu", when: function (s) { return s.appOpen === true; } },
                { id: "menu",    text: "Menu nguồn còn bỏ ngỏ", when: function (s) { return s.startOpen === true; } }
            ];

            /* Tình trạng lúc nhận máy. tier càng lớn = càng nhiều lỗi chồng nhau */
            const INTAKE = [
                { id: "i_off",   tier: 1, phase: "off",      note: "Cô nhờ xem hộ: cắm điện rồi mà đèn nguồn vẫn không sáng." },
                { id: "i_lock",  tier: 1, phase: "lock",     note: "Bạn trước ra ngoài mà khoá máy — cô cần vào dạy tiếp." },
                { id: "i_menu",  tier: 1, phase: "desktop",  startOpen: true, note: "Có bạn mở menu nguồn rồi bỏ đi, menu còn treo đó." },
                { id: "i_sleep", tier: 2, phase: "sleep",    note: "Máy ngủ giữa giờ, gõ phím không thấy gì." },
                { id: "i_shut",  tier: 2, phase: "shutdown", note: "Tiết trước tắt máy xong không ai bật lại." },
                { id: "i_app",   tier: 2, phase: "desktop",  appOpen: true, note: "Notepad còn mở, bài của bạn ấy chưa lưu." },
                { id: "i_slpap", tier: 2, phase: "sleep",    appOpen: true, note: "Máy đang ngủ mà Notepad vẫn mở, bài chưa lưu." },
                { id: "i_both",  tier: 3, phase: "desktop",  appOpen: true, startOpen: true, note: "Vừa có bài chưa lưu, vừa có menu bỏ ngỏ." },
                { id: "i_hung",  tier: 3, phase: "desktop",  hung: true, note: "Máy treo cứng: chuột không nhúc nhích, phím bấm không ăn." },
                { id: "i_hungapp", tier: 3, phase: "desktop", appOpen: true, hung: true, note: "Máy treo cứng trong lúc Notepad còn mở." },
                { id: "i_rst",   tier: 3, phase: "restart",  note: "Máy đang khởi động lại dở, đứng ở màn hình chờ." }
            ];

            function mkState(r) {
                return { phase: r.phase || "desktop", appOpen: !!r.appOpen, startOpen: !!r.startOpen, hung: !!r.hung };
            }
            function faultsNow(s) {
                const out = [];
                for (let i = 0; i < FAULTS.length; i++) if (FAULTS[i].when(s)) out.push(FAULTS[i].id);
                return out;
            }
            function faultById(id) {
                for (let i = 0; i < FAULTS.length; i++) if (FAULTS[i].id === id) return FAULTS[i];
                return null;
            }
            function mmss(ms) {
                const t = Math.max(0, Math.ceil(ms / 1000));
                return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2);
            }

            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("🔌", "Phòng Khởi Động", "Ca trực sự cố: soi lỗi → xử lý → bàn giao máy sạch trước khi hết giờ");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.round = 0;
                    this.solvedRound = -1;
                    this.cleanPending = false;
                    this.gen = 0;
                    this.used = [];
                    this.intake = INTAKE[0];
                    this.seen = [];
                    this.s = mkState(INTAKE[0]);
                    this.timeLeft = SHIFT;
                    this.phase = "ready";
                    this.over = false;
                    this.render();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                showCover: function () {
                    const self = this;
                    const g = $("#gate", stage);
                    if (!g) return;
                    g.classList.add("show");
                    g.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">🩺</div>' +
                            '<div class="mgd-cover-title">Phòng Khởi Động</div>' +
                            '<div class="mgd-cover-sub">Ca trực <b>4 phiếu</b> sự cố · đồng hồ <b>1:55</b> · <b>3 tim</b><br>' +
                                'Mỗi máy nhận về đã dính sẵn vài lỗi. Em phải xử lý hết để bàn giao máy <b>sạch</b>.<br>' +
                                'Bàn điều khiển có sẵn mọi nút: <b>bấm sai</b> là mất 2 giây, bấm nút nguồn khi máy đang chạy hoặc tắt khi chưa lưu là <b>mất 1 tim</b>.</div>' +
                            '<button class="mgd-start" id="bstart">▶ Vào ca trực</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#bstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Vào ca trực để nhận phiếu đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const g = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div><div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--; setTimeout(step, 700);
                        } else {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                g.classList.remove("show"); g.innerHTML = "";
                                self.phase = "play";
                                self.lastT = performance.now();
                                self.beginRound();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="bcount"></span>' +
                            '<span class="mgd-clock" id="bclock">⏱ 1:55</span></div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="bbar"></i></div>' +
                        '<div class="mgd-blayout">' +
                            '<div class="mgx-pc" id="pc"></div>' +
                            '<div class="mgd-faults" id="faults"></div>' +
                        '</div>' +
                        '<div class="mgd-bt-acts" id="bacts"></div>' +
                        '<div class="mgd-gate" id="gate"></div>';
                    this.refresh();
                },
                sceneHTML: function () {
                    const s = this.s;
                    let cls = "off", inner = "";
                    const desk = '<div class="mgx-deskscreen"><span>📁</span><span>🌐</span><span>📝</span><span>🎨</span><span>🗑️</span></div><div class="mgx-deskbar">⊞ ▢ ▢ 10:30</div>';
                    const appWin = '<div class="mgd-bt-app"><b>📝 BaiHoc.txt — Notepad</b><span>Nội dung chưa lưu…</span></div>';
                    if (s.phase === "off") { cls = "off"; }
                    else if (s.phase === "boot") { cls = "booting off on"; inner = '<div class="mgx-winlogo">🖼️</div><div class="mgx-spinner"><i></i></div>'; }
                    else if (s.phase === "lock") { cls = "locked off on"; inner = '<div class="mgx-lock"><span class="avatar">🧒</span><span style="font-size:.55rem;font-weight:800">Chào bé! Nhập mật khẩu</span><span class="dots"><i></i><i></i><i></i><i></i></span></div>'; }
                    else if (s.phase === "desktop") {
                        cls = "ready off on";
                        inner = desk + (s.appOpen ? appWin : "") +
                            (s.startOpen ? '<div class="mgx-power-menu"><b>🌙 Sleep</b><b class="hot">🔌 Shut down</b><b>🔄 Restart</b><b>🔒 Lock</b></div>' : "");
                    } else if (s.phase === "shutdown") { cls = "shutdown off on"; inner = '<div class="mgx-winlogo" style="font-size:.9rem;filter:none">Đang tắt máy…</div><div class="mgx-spinner"><i></i></div>'; }
                    else if (s.phase === "restart") { cls = "booting off on"; inner = '<div class="mgx-winlogo" style="font-size:.9rem;filter:none">Đang khởi động lại…</div><div class="mgx-spinner"><i></i></div>'; }
                    else if (s.phase === "sleep") { cls = "off"; inner = '<div class="mgd-bt-sleep">🌙 Máy đang ngủ — bấm 🔌 để đánh thức</div>'; }
                    if (s.hung && (s.phase === "desktop" || s.phase === "lock")) {
                        inner += '<div class="mgd-bt-hung">🧊 (Not responding)</div>';
                    }
                    return '<div class="mgx-monitor"><div class="mgx-screen ' + cls + '">' + inner + '<span class="mgx-led"></span></div></div>';
                },
                paintScene: function () {
                    const pc = $("#pc", stage);
                    if (pc) pc.innerHTML = this.sceneHTML();
                },
                paintFaults: function () {
                    const box = $("#faults", stage);
                    if (!box) return;
                    const cur = faultsNow(this.s);
                    const order = FAULTS.map(function (f) { return f.id; });
                    const ids = this.seen.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
                    let html = '<div class="mgd-faults-head">🔍 Lỗi soi được trên máy</div>';
                    if (!ids.length) html += '<div class="mgd-fault">…chưa soi thấy lỗi nào</div>';
                    ids.forEach(function (id) {
                        const f = faultById(id);
                        const on = cur.indexOf(id) >= 0;
                        html += '<div class="mgd-fault' + (on ? "" : " done") + '"><i>' + (on ? "⬜" : "✅") + '</i><span>' + f.text + '</span></div>';
                    });
                    if (!cur.length) html += '<div class="mgd-fault clean"><i>🎉</i><span>Máy sạch — bàn giao được!</span></div>';
                    box.innerHTML = html;
                },
                paintActs: function () {
                    const self = this;
                    const box = $("#bacts", stage);
                    if (!box) return;
                    const s = this.s;
                    /* Bàn điều khiển: mọi nút luôn hiện — em phải tự chọn đúng thao tác */
                    const list = [
                        { id: "power", label: "🔌 Nút nguồn" },
                        { id: "login", label: "🔑 Đăng nhập" },
                        { id: "save", label: "💾 Lưu & đóng ứng dụng" },
                        { id: "start", label: s.startOpen ? "⊞ Đóng Start" : "⊞ Start" }
                    ];
                    if (s.hung) {
                        list.push({ id: "restart", label: "🔄 Restart (máy treo)" });
                    } else if (s.phase === "desktop" && s.startOpen) {
                        list.push({ id: "shutdown", label: "🛑 Shut down" });
                        list.push({ id: "sleep", label: "🌙 Sleep" });
                        list.push({ id: "restart", label: "🔄 Restart" });
                        list.push({ id: "lock", label: "🔒 Lock" });
                    }
                    box.innerHTML = "";
                    list.forEach(function (b) {
                        const el = document.createElement("button");
                        el.className = "mgd-bt-act";
                        el.textContent = b.label;
                        el.onclick = function () { self.act(b.id); };
                        box.appendChild(el);
                    });
                },
                paintHud: function () {
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#bcount", stage);
                    if (c) c.textContent = "✅ " + this.done + "/" + GOAL + " phiếu";
                    const k = $("#bclock", stage);
                    if (k) k.textContent = "⏱ " + mmss(this.timeLeft);
                },
                refresh: function () {
                    const cur = faultsNow(this.s);
                    for (let i = 0; i < cur.length; i++) if (this.seen.indexOf(cur[i]) < 0) this.seen.push(cur[i]);
                    this.paintScene();
                    this.paintActs();
                    this.paintFaults();
                    this.paintHud();
                },
                /* chờ một nhịp rồi làm tiếp — tự huỷ nếu đã sang phiếu khác / hết game */
                wait: function (ms, fn) {
                    const self = this, g = this.gen;
                    setTimeout(function () {
                        if (self.over || self.phase !== "play" || self.gen !== g) return;
                        fn();
                    }, ms);
                },
                pickIntake: function () {
                    const self = this;
                    const max = Math.min(3, this.round + 1);
                    const pool = INTAKE.filter(function (r) { return r.tier <= max && self.used.indexOf(r.id) < 0; });
                    const p = pool.length ? pool[Math.floor(Math.random() * pool.length)] : INTAKE[0];
                    this.used.push(p.id);
                    return p;
                },
                beginRound: function () {
                    if (this.phase !== "play" || this.over) return;
                    if (this.round >= GOAL) return;
                    this.gen++;
                    this.cleanPending = false;
                    this.intake = this.pickIntake();
                    this.s = mkState(this.intake);
                    this.seen = faultsNow(this.s).slice();
                    this.roundT0 = performance.now();
                    const box = $("#mission", stage);
                    if (box) {
                        box.innerHTML = '<b>Phiếu #' + (this.round + 1) + '/' + GOAL + ':</b> ' + this.intake.note +
                            '<span class="mgd-d-hint">🎯 Bàn giao máy <b>SẠCH</b>: Desktop đang mở · đã lưu hết bài · không còn menu bỏ ngỏ · không treo.</span>';
                    }
                    this.refresh();
                    /* phiếu bắt đầu giữa lúc máy đang khởi động / khởi động lại → tự chạy tiếp */
                    const self = this;
                    if (this.s.phase === "boot") {
                        this.wait(900, function () {
                            if (self.s.phase !== "boot") return;
                            self.s.phase = "lock"; self.refresh(); self.check();
                        });
                    } else if (this.s.phase === "restart") {
                        this.wait(700, function () {
                            if (self.s.phase !== "restart") return;
                            self.s.phase = "boot"; self.refresh();
                        });
                        this.wait(1600, function () {
                            if (self.s.phase !== "boot") return;
                            self.s.phase = "lock"; self.refresh(); self.check();
                        });
                    }
                },
                act: function (id) {
                    if (this.phase !== "play" || this.over) return;
                    const s = this.s, self = this;
                    const after = function (ms, fn) { self.wait(ms, function () { fn(); self.refresh(); self.check(); }); };
                    const done = function () { self.refresh(); if (FX.sfx) FX.sfx("tick"); self.check(); };

                    /* ---------- MÁY TREO: chỉ Restart có tác dụng ---------- */
                    if (s.hung) {
                        if (id !== "restart") {
                            this.sloppy("🧊 Máy treo cứng: " + (id === "power" ? "bấm nút nguồn cũng không tắt được" : "chuột và bàn phím không phản hồi") +
                                ". Chỉ còn cách Restart.");
                            return;
                        }
                        const lost = s.appOpen;
                        s.hung = false; s.phase = "restart"; s.startOpen = false;
                        feedback(lost
                            ? "🔄 Máy treo nên buộc phải khởi động lại — phần chưa lưu coi như mất. Lần sau nhớ lưu bằng Ctrl + S."
                            : "🔄 Máy treo, đã khởi động lại.", "hint");
                        after(700, function () { if (s.phase === "restart") s.phase = "boot"; });
                        after(1500, function () { if (s.phase === "boot") s.phase = "lock"; });
                        done();
                        return;
                    }

                    if (id === "power") {
                        if (s.phase === "sleep") {
                            s.phase = "lock";
                            feedback("Đã đánh thức máy — màn hình khoá hiện ra, phải đăng nhập lại.", "hint");
                        } else if (s.phase === "off" || s.phase === "shutdown") {
                            s.phase = "boot"; s.startOpen = false;
                            feedback("Nút nguồn cấp điện — máy bắt đầu khởi động.", "hint");
                            after(900, function () { if (s.phase === "boot") s.phase = "lock"; });
                        } else if (s.phase === "boot" || s.phase === "restart") {
                            this.sloppy("Máy đang khởi động — chờ màn hình khoá hiện ra đã.");
                            return;
                        } else {
                            /* desktop / lock: đây là tắt NGANG, khác hẳn Shut down */
                            const lost = s.appOpen;
                            s.phase = "off"; s.appOpen = false; s.startOpen = false;
                            this.penalty("⚠️ Bấm nút nguồn khi máy ĐANG CHẠY là tắt NGANG (ép tắt)" +
                                (lost ? " — bài chưa lưu đã MẤT!" : "!") + " Muốn tắt phải dùng ⊞ Start → 🛑 Shut down.");
                            this.refresh(); this.check();
                            return;
                        }
                    } else if (id === "login") {
                        if (s.phase !== "lock") {
                            this.sloppy("Màn hình đang khoá đâu mà đăng nhập! " + (s.phase === "off" ? "Máy còn chưa bật." : "Máy đang mở sẵn rồi."));
                            return;
                        }
                        s.phase = "desktop"; s.startOpen = false;
                        feedback("Đăng nhập xong — Desktop hiện ra.", "ok");
                    } else if (id === "save") {
                        if (s.phase !== "desktop") {
                            this.sloppy(s.phase === "sleep" ? "Máy đang ngủ, không lưu được — phải đánh thức máy trước." : "Chưa tới Desktop nên chưa lưu được.");
                            return;
                        }
                        if (!s.appOpen) { this.sloppy("Không có ứng dụng nào đang mở để mà lưu."); return; }
                        s.appOpen = false;
                        feedback("Đã lưu và đóng ứng dụng — không sợ mất bài nữa.", "ok");
                    } else if (id === "start") {
                        if (s.phase !== "desktop") { this.sloppy("Máy chưa ở Desktop nên chưa mở được Start."); return; }
                        s.startOpen = !s.startOpen;
                        if (s.startOpen) feedback("Start Menu đã mở — chọn đúng mục em cần.", "hint");
                    } else if (id === "shutdown" || id === "restart" || id === "sleep" || id === "lock") {
                        if (s.phase !== "desktop") { this.sloppy("Menu nguồn chỉ dùng được khi máy đang ở Desktop."); return; }
                        if ((id === "shutdown" || id === "restart") && s.appOpen) {
                            this.penalty("⚠️ Còn Notepad chưa lưu! " +
                                (id === "shutdown" ? "Tắt máy" : "Khởi động lại") + " lúc này là MẤT BÀI. Bấm 💾 Lưu & đóng trước đã.");
                            return;
                        }
                        s.startOpen = false;
                        if (id === "sleep") {
                            s.phase = "sleep";
                            feedback("🌙 Máy ngủ: tiết kiệm điện, ứng dụng vẫn còn nguyên.", "ok");
                        } else if (id === "lock") {
                            s.phase = "lock";
                            feedback("🔒 Đã khoá máy — người khác phải nhập mật khẩu mới vào được.", "ok");
                        } else if (id === "shutdown") {
                            s.phase = "shutdown";
                            feedback("🛑 Máy tắt hẳn — chờ đèn nguồn tắt rồi mới rút điện.", "ok");
                        } else {
                            s.phase = "restart";
                            feedback("🔄 Máy đang khởi động lại — phần chưa lưu sẽ mất.", "hint");
                            after(700, function () { if (s.phase === "restart") s.phase = "boot"; });
                            after(1500, function () { if (s.phase === "boot") s.phase = "lock"; });
                        }
                    }
                    done();
                },
                /* thao tác sai (không phá dữ liệu) → mất 2 giây ca trực */
                sloppy: function (msg) {
                    if (this.over || this.phase !== "play") return;
                    this.timeLeft = Math.max(0, this.timeLeft - 2000);
                    if (FX.sfx) FX.sfx("bad");
                    if (FX.shake) FX.shake(stage);
                    feedback(msg + " (−2 giây)", "bad");
                    this.paintHud();
                    if (this.timeLeft <= 0) this.timeUp();
                },
                penalty: function (msg) {
                    if (this.over || this.phase !== "play") return;
                    this.hearts--;
                    this.paintHud();
                    if (FX.sfx) FX.sfx("bad");
                    if (FX.shake) FX.shake(stage);
                    feedback(msg, "bad");
                    const self = this, g = this.gen;
                    if (this.hearts <= 0) setTimeout(function () { if (!self.over && self.gen === g) self.lose(); }, 700);
                },
                check: function () {
                    if (this.over || this.phase !== "play") return;
                    if (this.cleanPending) return;
                    if (faultsNow(this.s).length > 0) return;
                    if (this.solvedRound === this.round) return;
                    this.solvedRound = this.round;
                    this.cleanPending = true;
                    const el = (performance.now() - this.roundT0) / 1000;
                    const gain = 10 + Math.max(0, Math.min(10, Math.round(10 * (1 - el / 12))));
                    this.done++;
                    addScore(gain);
                    progress(this.done, GOAL);
                    this.paintHud();
                    if (FX.sfx) FX.sfx("ok");
                    if (FX.burstAt) FX.burstAt($("#mission", stage), { n: 18, power: 6 });
                    feedback("✅ Máy sạch — bàn giao được! +" + gain + " điểm" + (el < 6 ? " (nhanh tay!)" : ""), "ok");
                    const self = this;
                    this.round++;
                    if (this.round >= GOAL) { this.wait(800, function () { self.win(); }); return; }
                    this.wait(1000, function () { self.beginRound(); });
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#bbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / SHIFT);
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    const k = $("#bclock", stage);
                    if (k) k.textContent = "⏱ " + mmss(this.timeLeft);
                    if (this.timeLeft <= 0) { this.timeLeft = 0; this.timeUp(); }
                },
                timeUp: function () {
                    if (this.over) return;
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    if (FX.sfx) FX.sfx("bad");
                    finish("Hết giờ ca trực!",
                        "Em đã bàn giao " + this.done + "/" + GOAL + " máy sạch. Mẹo: soi bảng lỗi bên phải rồi xử lý từ gốc — máy tắt thì bấm nguồn, khoá thì đăng nhập, còn bài chưa lưu thì 💾 Lưu trước khi tắt.");
                },
                win: function () {
                    if (this.over) return;
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Kỹ Sư Ca Trực!",
                        "Em đã bàn giao cả " + GOAL + " máy sạch trong " + mmss(this.timeLeft) + " còn dư: bật nguồn → đăng nhập → lưu bài → Sleep khi nghỉ ngắn, Lock khi rời máy, Restart khi treo, Shut down khi tắt hẳn.");
                },
                lose: function () {
                    if (this.over) return;
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!",
                        "Tắt máy hay khởi động lại khi Notepad còn chưa lưu là MẤT BÀI. Luôn bấm 💾 Lưu & đóng trước. Sleep giữ nguyên app, Lock che màn hình, Restart để thoát treo.");
                }
            };
        }

        /* =====================================================================
           14) XƯỞNG CỬA SỔ — Bài 07 — nhiệm vụ NGẪU NHIÊN mỗi ván
           Mỗi nhiệm vụ = (việc ngẫu nhiên) × (cửa sổ ngẫu nhiên) nên không thể
           học thuộc thứ tự. Đồng hồ mỗi nhiệm vụ ngắn dần, đóng nhầm cửa sổ
           đang cần → mất 1 tim.
           ===================================================================== */
        function makeWindowLab() {
            const GOAL = 8;
            const APPS = [
                { id: "notepad", ico: "📝", name: "Notepad" },
                { id: "paint", ico: "🎨", name: "Paint" }
            ];
            /* Mỗi "việc" là một hàm nhận cửa sổ → nhiệm vụ cụ thể */
            const GENS = [
                { id: "max", make: function (a) { return {
                    text: "Phóng to cửa sổ <b>" + a.name + "</b> bằng nút □",
                    hint: "Nút □ nằm giữa — ✕ ở góc phải trên.",
                    pre: function (s) { s[a.id].max = false; s[a.id].min = false; s[a.id].closed = false; },
                    check: function (s) { return s[a.id].max === true; } }; } },
                { id: "restore", make: function (a) { return {
                    text: "<b>Khôi phục</b> kích thước cũ của " + a.name + " (bấm □ lần nữa)",
                    hint: "Khi đang phóng to, nút □ trở thành nút khôi phục.",
                    pre: function (s) { s[a.id].max = true; s[a.id].min = false; s[a.id].closed = false; },
                    check: function (s) { return s[a.id].max === false; } }; } },
                { id: "min", make: function (a) { return {
                    text: "Thu nhỏ <b>" + a.name + "</b> xuống Taskbar bằng nút —",
                    hint: "Nút — nằm bên trái nút □.",
                    pre: function (s) { s[a.id].min = false; s[a.id].closed = false; },
                    check: function (s) { return s[a.id].min === true; } }; } },
                { id: "reopen", make: function (a) { return {
                    text: "Mở lại " + a.name + " từ <b>thanh Taskbar</b>",
                    hint: "Bấm nút " + a.ico + " trên thanh dưới cùng.",
                    pre: function (s) { s[a.id].min = true; s[a.id].closed = false; },
                    check: function (s) { return s[a.id].min === false; } }; } },
                { id: "snapl", make: function (a) { return {
                    text: "Kéo " + a.name + " vào <b>nửa TRÁI</b> màn hình",
                    hint: "Giữ thanh tiêu đề, kéo sang sát mép trái rồi thả.",
                    pre: function (s) { s[a.id].snap = null; s[a.id].max = false; s[a.id].min = false; s[a.id].closed = false; },
                    check: function (s) { return s[a.id].snap === "left"; } }; } },
                { id: "snapr", make: function (a) { return {
                    text: "Kéo " + a.name + " vào <b>nửa PHẢI</b> màn hình",
                    hint: "Giữ thanh tiêu đề, kéo sang sát mép phải rồi thả.",
                    pre: function (s) { s[a.id].snap = null; s[a.id].max = false; s[a.id].min = false; s[a.id].closed = false; },
                    check: function (s) { return s[a.id].snap === "right"; } }; } },
                { id: "unsnap", make: function (a) { return {
                    text: "Kéo " + a.name + " ra <b>giữa màn hình</b> để bỏ snap",
                    hint: "Thả cửa sổ ở giữa, đừng chạm mép.",
                    pre: function (s) { s[a.id].snap = Math.random() < 0.5 ? "left" : "right"; s[a.id].max = false; s[a.id].min = false; s[a.id].closed = false; },
                    check: function (s) { return s[a.id].snap === null; } }; } },
                { id: "focus", make: function (a) { return {
                    text: "Chuyển sang làm việc với cửa sổ <b>" + a.name + "</b>",
                    hint: "Bấm nút " + a.ico + " trên Taskbar hoặc bấm vào cửa sổ.",
                    pre: function (s) { s.active = a.id === "notepad" ? "paint" : "notepad"; s[a.id].min = false; s[a.id].closed = false; },
                    check: function (s) { return s.active === a.id; } }; } },
                { id: "close", make: function (a) { return {
                    text: "Đóng cửa sổ <b>" + a.name + "</b> bằng nút ✕",
                    hint: "Nút ✕ đỏ ở góc phải trên của cửa sổ " + a.name + ".",
                    pre: function (s) { s[a.id].closed = false; s[a.id].min = false; },
                    check: function (s) { return s[a.id].closed === true; } }; } }
            ];
            function mmss(ms) {
                const t = Math.max(0, Math.ceil(ms / 1000));
                return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2);
            }
            return {
                start: function () {
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    setHeader("🖼️", "Xưởng Cửa Sổ", "Nhiệm vụ ngẫu nhiên mỗi ván: kéo – snap – thu nhỏ – phóng to – đóng, có đồng hồ");
                    state.maxPoints = GOAL * 20;
                    this.hearts = 3;
                    this.done = 0;
                    this.round = 0;
                    this.solvedRound = -1;
                    this.gen = 0;
                    this.usedGens = [];
                    this.ms = null;
                    this.per = 20000;
                    this.timeLeft = 20000;
                    this.failPending = false;
                    this.s = this.freshState();
                    this.phase = "ready";
                    this.over = false;
                    this.render();
                    this.showCover();
                    const self = this;
                    this.lastT = performance.now();
                    this.timer = setInterval(function () { self.tick(performance.now()); }, 100);
                },
                freshState: function () {
                    return {
                        notepad: { x: 30, y: 20, w: 300, h: 160, min: false, max: false, snap: null, closed: false },
                        paint: { x: 170, y: 70, w: 300, h: 160, min: false, max: false, snap: null, closed: false },
                        active: "notepad"
                    };
                },
                showCover: function () {
                    const self = this;
                    const g = $("#gate", stage);
                    if (!g) return;
                    g.classList.add("show");
                    g.innerHTML =
                        '<div class="mgd-cover">' +
                            '<div class="mgd-cover-ico">🖼️</div>' +
                            '<div class="mgd-cover-title">Xưởng Cửa Sổ</div>' +
                            '<div class="mgd-cover-sub"><b>8 nhiệm vụ ngẫu nhiên</b> · đồng hồ ngắn dần · <b>3 tim</b><br>' +
                                'Không ván nào giống ván nào: mỗi lần là một việc khác trên một cửa sổ khác.</div>' +
                            '<button class="mgd-start" id="wstart">▶ Bắt đầu</button>' +
                            '<div class="mgd-cover-tip">Bấm <b>Enter</b> cũng bắt đầu được</div>' +
                        '</div>';
                    const sb = $("#wstart", stage);
                    if (sb) sb.onclick = function () { self.countdown(); };
                    const mission = $("#mission", stage);
                    if (mission) mission.textContent = "Bấm ▶ Bắt đầu để nhận nhiệm vụ đầu tiên.";
                },
                countdown: function () {
                    if (this.phase !== "ready") return;
                    this.phase = "count";
                    const self = this;
                    const g = $("#gate", stage);
                    let n = 3;
                    const step = function () {
                        if (self.over || self.phase !== "count") return;
                        if (n > 0) {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count">' + n + '</div><div class="mgd-cover-sub">Sẵn sàng…</div></div>';
                            if (FX.sfx) FX.sfx("tick");
                            n--; setTimeout(step, 700);
                        } else {
                            g.innerHTML = '<div class="mgd-cover"><div class="mgd-count go">ĐI!</div></div>';
                            if (FX.sfx) FX.sfx("ok");
                            setTimeout(function () {
                                if (self.over || self.phase !== "count") return;
                                g.classList.remove("show"); g.innerHTML = "";
                                self.phase = "play";
                                self.lastT = performance.now();
                                self.beginMission();
                            }, 330);
                        }
                    };
                    step();
                },
                render: function () {
                    progress(0, GOAL);
                    stage.innerHTML =
                        '<div class="mgd-hud"><span class="mgd-hearts" id="hearts"></span>' +
                            '<span class="mgd-d-count" id="wcount"></span>' +
                            '<span class="mgd-clock" id="wclock">⏱ 20s</span></div>' +
                        '<div class="mgd-d-mission" id="mission"></div>' +
                        '<div class="mgd-d-bar"><i id="wbar"></i></div>' +
                        '<div class="mgd-desk mgd-tv" id="desk">' +
                            '<div class="mgd-tv-prev" id="wprev"></div>' +
                            '<div class="mgd-d-wins" id="wins"></div>' +
                            '<div class="mgd-gate" id="gate"></div>' +
                            '<div class="mgd-d-task">' +
                                '<button class="mgd-d-sbtn">⊞</button>' +
                                '<button class="mgd-d-srch">🔍 Tìm kiếm</button>' +
                                '<div class="mgd-d-apps" id="wapps"></div>' +
                                '<div class="mgd-d-tray"><span class="mgd-d-trayico">🔊</span><span class="mgd-d-trayico">📶</span>' +
                                '<span class="mgd-d-clock">🕒 10:30</span></div>' +
                            '</div>' +
                        '</div>';
                    this.paintWins();
                    this.paintTabs();
                    this.paintHud();
                },
                paintTabs: function () {
                    const self = this;
                    const box = $("#wapps", stage);
                    if (!box) return;
                    box.innerHTML = "";
                    APPS.forEach(function (w) {
                        const st = self.s[w.id];
                        if (st.closed) return;
                        const b = document.createElement("button");
                        b.className = "mgd-d-app run" + (self.s.active === w.id && !st.min ? " act" : "");
                        b.dataset.app = w.id;
                        b.innerHTML = '<span class="g">' + w.ico + '</span>';
                        b.title = w.name;
                        b.onclick = function () { self.tabClick(w.id); };
                        box.appendChild(b);
                    });
                },
                paintWins: function () {
                    const self = this;
                    const box = $("#wins", stage);
                    const desk = $("#desk", stage);
                    if (!box || !desk) return;
                    const W = desk.clientWidth, H = desk.clientHeight - 44;
                    box.innerHTML = "";
                    APPS.forEach(function (w) {
                        const id = w.id, st = self.s[id];
                        if (st.closed || st.min) return;
                        const el = document.createElement("div");
                        el.className = "mgd-d-window mgd-tvw" + (self.s.active === id ? " act" : "");
                        el.dataset.win = id;
                        let L = st.x, T = st.y, Wd = st.w;
                        if (st.max) { L = 0; T = 0; Wd = W; }
                        else if (st.snap === "left") { L = 0; T = 0; Wd = W / 2; }
                        else if (st.snap === "right") { L = W / 2; T = 0; Wd = W / 2; }
                        el.style.left = L + "px"; el.style.top = T + "px"; el.style.width = Wd + "px";
                        if (st.max || st.snap) el.style.height = H + "px";
                        el.innerHTML =
                            '<div class="mgd-d-title"><span>' + w.ico + ' ' + w.name + '</span>' +
                                '<span class="mgd-d-tbtns">' +
                                    '<button data-w="min" title="Thu nhỏ">—</button>' +
                                    '<button data-w="max" title="' + (st.max ? "Khôi phục" : "Phóng to") + '">□</button>' +
                                    '<button data-w="close" title="Đóng">✕</button>' +
                                '</span></div>' +
                            '<div class="mgd-d-body">' + (id === "notepad" ? "<p>Nội dung bài học hôm nay…</p>" : "<p>🎨 Bảng vẽ với 6 màu.</p>") + '</div>';
                        el.querySelector(".mgd-d-title").onpointerdown = function (e) {
                            if (e.target.closest(".mgd-d-tbtns")) return;
                            self.dragStart(e, id, el);
                        };
                        const b = el.querySelectorAll("button");
                        b[0].onclick = function (e) { e.stopPropagation(); st.min = true; self.paintWins(); self.paintTabs(); self.check(); };
                        b[1].onclick = function (e) {
                            e.stopPropagation();
                            if (st.max) { st.max = false; }
                            else { st.max = true; st.snap = null; }
                            self.paintWins(); self.paintTabs(); self.check();
                        };
                        b[2].onclick = function (e) {
                            e.stopPropagation();
                            const need = self.ms && self.ms.app === id && self.ms.id !== "close";
                            st.closed = true;
                            if (need) {
                                /* đóng nhầm cửa sổ đang cần → mất 1 tim, cửa sổ mở lại */
                                self.paintWins(); self.paintTabs();
                                self.penalty("⚠️ Em vừa đóng cửa sổ mình ĐANG CẦN! Cửa sổ được mở lại nhưng em mất 1 tim.");
                                st.closed = false;
                            }
                            self.paintWins(); self.paintTabs(); self.check();
                        };
                        el.onpointerdown = function (e) {
                            if (e.target.closest(".mgd-d-tbtns")) return;
                            self.focus(id);
                        };
                        box.appendChild(el);
                    });
                },
                focus: function (id) {
                    if (this.s.active === id) return;
                    this.s.active = id;
                    this.paintWins(); this.paintTabs();
                    this.check();
                },
                tabClick: function (id) {
                    const st = this.s[id];
                    if (st.min) { st.min = false; this.s.active = id; }
                    else if (this.s.active === id) { st.min = true; }
                    else { this.s.active = id; }
                    this.paintWins(); this.paintTabs();
                    if (FX.sfx) FX.sfx("tick");
                    this.check();
                },
                dragStart: function (e, id, el) {
                    const self = this;
                    const desk = $("#desk", stage).getBoundingClientRect();
                    const st = this.s[id];
                    this.s.active = id;
                    const origL = el.offsetLeft, origT = el.offsetTop;
                    const startX = e.clientX, startY = e.clientY;
                    const prev = $("#wprev", stage);
                    const move = function (ev) {
                        const nx = origL + (ev.clientX - startX), ny = origT + (ev.clientY - startY);
                        el.style.left = Math.max(0, Math.min(nx, desk.width - 120)) + "px";
                        el.style.top = Math.max(0, Math.min(ny, desk.height - 90)) + "px";
                        el.classList.add("dragging");
                        const relX = (ev.clientX - desk.left) / desk.width;
                        if (prev) prev.className = relX < 0.22 ? "mgd-tv-prev show left" : (relX > 0.78 ? "mgd-tv-prev show right" : "mgd-tv-prev");
                    };
                    const up = function (ev) {
                        document.removeEventListener("pointermove", move);
                        document.removeEventListener("pointerup", up);
                        el.classList.remove("dragging");
                        if (prev) prev.className = "mgd-tv-prev";
                        const relX = (ev.clientX - desk.left) / desk.width;
                        st.max = false;
                        if (relX < 0.22) st.snap = "left";
                        else if (relX > 0.78) st.snap = "right";
                        else { st.snap = null; st.x = el.offsetLeft; st.y = el.offsetTop; }
                        self.paintWins();
                        if (FX.sfx) FX.sfx("place");
                        self.check();
                    };
                    document.addEventListener("pointermove", move);
                    document.addEventListener("pointerup", up);
                },
                /* chọn ngẫu nhiên việc × cửa sổ, tránh lặp lại trong cùng ván */
                makeMission: function () {
                    const self = this;
                    const pairs = [];
                    GENS.forEach(function (g) { APPS.forEach(function (a) { pairs.push(g.id + "|" + a.id); }); });
                    const left = pairs.filter(function (p) { return self.usedGens.indexOf(p) < 0; });
                    const set = left.length ? left : pairs;
                    const pick = set[Math.floor(Math.random() * set.length)];
                    this.usedGens.push(pick);
                    const gid = pick.split("|")[0], aid = pick.split("|")[1];
                    const gen = GENS.filter(function (g) { return g.id === gid; })[0];
                    const app = APPS.filter(function (a) { return a.id === aid; })[0];
                    const m = gen.make(app);
                    m.id = gid;
                    m.app = aid;
                    return m;
                },
                missionTime: function () { return Math.max(11000, 20000 - this.round * 1000); },
                beginMission: function () {
                    if (this.phase !== "play" || this.over) return;
                    if (this.round >= GOAL) return;
                    this.gen++;
                    this.ms = this.makeMission();
                    this.s = this.freshState();
                    if (this.ms.pre) this.ms.pre(this.s);
                    this.per = this.missionTime();
                    this.timeLeft = this.per;
                    this.solvedRound = -1;
                    this.failPending = false;
                    const box = $("#mission", stage);
                    if (box) {
                        box.innerHTML = '<b>Cửa sổ ' + (this.round + 1) + '/' + GOAL + ':</b> ' + this.ms.text +
                            '<span class="mgd-d-hint">💡 ' + this.ms.hint + '</span>';
                    }
                    this.paintWins(); this.paintTabs(); this.paintHud();
                },
                paintHud: function () {
                    const h = $("#hearts", stage);
                    if (h) h.textContent = "❤️".repeat(Math.max(0, this.hearts)) + "🖤".repeat(Math.max(0, 3 - this.hearts));
                    const c = $("#wcount", stage);
                    if (c) c.textContent = "✅ " + this.done + "/" + GOAL + " cửa sổ";
                    const k = $("#wclock", stage);
                    if (k) k.textContent = "⏱ " + Math.max(0, Math.ceil((this.timeLeft || 0) / 1000)) + "s";
                },
                wait: function (ms, fn) {
                    const self = this, g = this.gen;
                    setTimeout(function () {
                        if (self.over || self.phase !== "play" || self.gen !== g) return;
                        fn();
                    }, ms);
                },
                penalty: function (msg) {
                    if (this.over || this.phase !== "play") return;
                    this.hearts--;
                    this.paintHud();
                    if (FX.sfx) FX.sfx("bad");
                    if (FX.shake) FX.shake(stage);
                    feedback(msg, "bad");
                    const self = this, g = this.gen;
                    if (this.hearts <= 0) setTimeout(function () { if (!self.over && self.gen === g) self.lose(); }, 700);
                },
                tick: function (now) {
                    if (this.over) return;
                    const dt = Math.min(200, now - (this.lastT || now));
                    this.lastT = now;
                    if (this.phase !== "play") return;
                    this.timeLeft -= dt;
                    const bar = $("#wbar", stage);
                    if (bar) {
                        const p = Math.max(0, this.timeLeft / (this.per || 20000));
                        bar.style.width = (p * 100) + "%";
                        bar.style.background = p > .5 ? "linear-gradient(90deg,#06d6a0,#00f0ff)" : (p > .25 ? "#ffd60a" : "#ff4d6d");
                    }
                    const k = $("#wclock", stage);
                    if (k) k.textContent = "⏱ " + Math.max(0, Math.ceil(this.timeLeft / 1000)) + "s";
                    if (this.timeLeft <= 0) this.failMission();
                },
                check: function () {
                    if (this.over || this.phase !== "play" || !this.ms || this.failPending) return;
                    if (this.solvedRound === this.round) return;
                    if (!this.ms.check(this.s)) return;
                    this.solvedRound = this.round;
                    this.ms = null;                 /* chốt sổ nhiệm vụ, không cộng điểm 2 lần */
                    const bonus = Math.round(10 * Math.max(0, this.timeLeft) / (this.per || 20000));
                    const gain = 10 + bonus;
                    this.done++;
                    addScore(gain);
                    progress(this.done, GOAL);
                    this.paintHud();
                    if (FX.sfx) FX.sfx("ok");
                    if (FX.burstAt) FX.burstAt($("#mission", stage), { n: 16, power: 5 });
                    feedback("✅ Xong nhiệm vụ! +" + gain + " điểm", "ok");
                    const self = this;
                    this.round++;
                    if (this.round >= GOAL) { this.wait(700, function () { self.win(); }); return; }
                    this.wait(1100, function () { self.beginMission(); });
                },
                failMission: function () {
                    if (this.over || this.failPending) return;
                    this.failPending = true;
                    const hint = this.ms ? this.ms.hint : "";
                    this.ms = null;
                    this.hearts--;
                    this.paintHud();
                    if (FX.sfx) FX.sfx("bad");
                    if (FX.shake) FX.shake(stage);
                    feedback("⏰ Hết giờ cửa sổ này! Gợi ý: " + hint, "bad");
                    const self = this;
                    if (this.hearts <= 0) { setTimeout(function () { if (!self.over) self.lose(); }, 700); return; }
                    this.round++;
                    if (this.round >= GOAL) { this.wait(700, function () { self.win(); }); return; }
                    this.wait(1300, function () { self.beginMission(); });
                },
                win: function () {
                    if (this.over) return;
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Ảo Thuật Gia Cửa Sổ!",
                        "Em xử lý " + GOAL + " nhiệm vụ ngẫu nhiên: phóng to – khôi phục – thu nhỏ – mở lại từ Taskbar – snap trái/phải – bỏ snap – chuyển cửa sổ – đóng.");
                },
                lose: function () {
                    if (this.over) return;
                    this.over = true;
                    if (this.timer) clearInterval(this.timer);
                    this.timer = null;
                    finish("Hết 3 tim!",
                        "Nhớ: — thu nhỏ · □ phóng to/khôi phục · ✕ đóng · kéo thanh tiêu đề vào mép để snap. Đừng đóng cửa sổ em đang cần!");
                }
            };
        }

        return {
            fallfiles8: fall8,
            fallfiles14: fall14,
            pipeline10: pipeline,
            library15: libraryGame,
            inbox9: makeInboxDefense(),
            desktop11: makeDesktopMaster(),
            taskview12: makeTaskView(),
            keydojo13: makeKeyDojo(),
            fileops16: makeFileOps(),
            searchlab17: makeSearchLab(),
            apppicker18: makeAppPicker(),
            settingslab19: makeSettingsLab(),
            tidy20: makeTidyProject(),
            bootlab6: makeBootLab(),
            windowlab7: makeWindowLab()
        };
    };
})();
