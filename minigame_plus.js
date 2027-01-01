/* ============================================================
   MINIGAME PLUS — bộ engine mới cho Bài 06–20
   Không còn trắc nghiệm 4 đáp án: mỗi bài là một HÀNH ĐỘNG thật.
   Gọi: window.buildPlusGames(API) -> { id: gameObj }
   ============================================================ */
(function () {
    "use strict";

    /* ---------------------- TIỆN ÍCH DÙNG CHUNG ---------------------- */
    function shuffle(a) {
        const r = a.slice();
        for (let i = r.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = r[i]; r[i] = r[j]; r[j] = t;
        }
        return r;
    }

    /* Kéo thả bằng Pointer Events: chạy được cả chuột và cảm ứng.
       opts: { onDrop(dropEl), onTap(el), disabled() } và phần tử đích có data-drop */
    function dragify(el, opts) {
        el.style.touchAction = "none";
        el.addEventListener("pointerdown", function (e) {
            if (opts.disabled && opts.disabled()) return;
            if (e.button !== undefined && e.button !== 0) return;
            const sx = e.clientX, sy = e.clientY;
            let ghost = null;
            const move = function (ev) {
                if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
                    ghost = el.cloneNode(true);
                    ghost.className = (el.className + " mgx-ghost").replace("mgx-dragging", "");
                    document.body.appendChild(ghost);
                    el.classList.add("mgx-dragging");
                }
                if (ghost) {
                    ghost.style.left = ev.clientX + "px";
                    ghost.style.top = ev.clientY + "px";
                    const t = document.elementFromPoint(ev.clientX, ev.clientY);
                    const d = t && t.closest ? t.closest("[data-drop]") : null;
                    document.querySelectorAll(".mgx-over").forEach(function (x) { x.classList.remove("mgx-over"); });
                    if (d) d.classList.add("mgx-over");
                }
            };
            const up = function (ev) {
                document.removeEventListener("pointermove", move);
                document.removeEventListener("pointerup", up);
                document.querySelectorAll(".mgx-over").forEach(function (x) { x.classList.remove("mgx-over"); });
                if (ghost) {
                    ghost.remove();
                    el.classList.remove("mgx-dragging");
                    const t = document.elementFromPoint(ev.clientX, ev.clientY);
                    const d = t && t.closest ? t.closest("[data-drop]") : null;
                    if (d && opts.onDrop) opts.onDrop(d, el);
                } else if (opts.onTap) {
                    opts.onTap(el);
                }
            };
            document.addEventListener("pointermove", move);
            document.addEventListener("pointerup", up);
        });
    }

    /* Đồng hồ đếm ngược dùng cho các game áp lực thời gian */
    function makeTimer(barEl, seconds, onEnd) {
        let left = seconds * 1000, last = performance.now(), id = null, dead = false;
        function tick(now) {
            if (dead) return;
            left -= (now - last); last = now;
            if (barEl) barEl.style.width = Math.max(0, left / (seconds * 1000) * 100) + "%";
            if (left <= 0) { dead = true; onEnd(); return; }
            id = requestAnimationFrame(tick);
        }
        id = requestAnimationFrame(tick);
        return { stop: function () { dead = true; cancelAnimationFrame(id); } };
    }

    window.buildPlusGames = function (API) {
        const setHeader = API.setHeader;
        const feedback = API.feedback;
        const progress = API.progress;
        const addScore = API.addScore;
        const finish = API.finish;
        const state = API.state;
        const stage = API.stage;
        const $ = function (s, r) { return (r || document).querySelector(s); };
        const $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };

        /* =====================================================================
           BÀI 06 — TRÌNH TỰ KHỞI ĐỘNG  (engine: XẾP CHUỖI)
           ===================================================================== */
        const chainBoot = {
            rounds: [
                {
                    title: "Vòng 1 / 2 — BẬT MÁY",
                    sub: "Bấm các thẻ theo đúng thứ tự từng bước một. Bước nào đúng thì thẻ bay vào hàng đợi.",
                    end: "Máy đã khởi động xong! 🖥️",
                    steps: [
                        { icon: "🔌", text: "Bấm nút nguồn trên thùng máy", why: "Nút nguồn cấp điện — máy bắt đầu khởi động." },
                        { icon: "🪟", text: "Màn hình hiện logo Windows", why: "Windows được nạp từ ổ cứng vào RAM." },
                        { icon: "🔒", text: "Màn hình khóa — nhập mật khẩu", why: "Đăng nhập để vào đúng tài khoản của em." },
                        { icon: "🖥️", text: "Desktop và biểu tượng hiện ra", why: "Bây giờ máy đã sẵn sàng làm việc." }
                    ]
                },
                {
                    title: "Vòng 2 / 2 — TẮT MÁY AN TOÀN",
                    sub: "Tắt sai cách sẽ mất bài chưa lưu. Xếp lại cho đúng thứ tự!",
                    end: "Tắt máy an toàn — không mất dữ liệu! 💾",
                    steps: [
                        { icon: "💾", text: "Lưu và đóng các ứng dụng đang mở", why: "Đóng ứng dụng trước khi tắt để không mất bài." },
                        { icon: "🪟", text: "Bấm Start → nút Nguồn", why: "Menu Start có nút Nguồn chứa 4 lệnh: Sleep, Shut down, Restart, Lock." },
                        { icon: "⏻", text: "Chọn Shut down", why: "Shut down tắt hẳn máy. Lock chỉ khóa màn hình, Sleep thì máy ngủ." },
                        { icon: "⚫", text: "Màn hình tắt, đèn nguồn tắt", why: "Chờ máy tắt hẳn rồi mới rút điện." }
                    ]
                }
            ],
            start: function () {
                setHeader("⏻", "Trình Tự Khởi Động", "Xếp đúng thứ tự khởi động và tắt máy Windows 10");
                state.maxPoints = 80;
                this.round = 0;
                this.done = 0;
                this.render();
            },
            scene: function () {
                /* Cảnh máy tính thay đổi theo từng bước bé làm đúng */
                const d = this.done;
                let cls = "off", inner = "", power = false;
                if (this.round === 0) {
                    if (d === 0) { cls = "off"; power = false; }
                    else if (d === 1) { cls = "booting off on"; inner = '<div class="mgx-winlogo">🪟</div>'; power = true; }
                    else if (d === 2) { cls = "booting off on"; inner = '<div class="mgx-winlogo">🪟</div><div class="mgx-spinner"><i></i></div>'; power = true; }
                    else if (d === 3) { cls = "locked off on"; inner = '<div class="mgx-lock"><span class="avatar">🧒</span><span style="font-size:.55rem;font-weight:800">Chào bé! Nhập mật khẩu</span><span class="dots"><i></i><i></i><i></i><i></i></span></div>'; power = true; }
                    else { cls = "ready off on"; inner = '<div class="mgx-deskscreen"><span>📁</span><span>🌐</span><span>📝</span><span>🎨</span><span>🎵</span><span>🖼️</span><span>⚙️</span><span>🗑️</span></div><div class="mgx-deskbar">⊞ ▢ ▢ ▢ 10:30</div>'; power = true; }
                } else {
                    if (d === 0) { cls = "ready off on"; inner = '<div class="mgx-deskscreen"><span>📁</span><span>🌐</span><span>📝</span><span>🎨</span><span>🎵</span><span>🖼️</span><span>⚙️</span><span>🗑️</span></div><div class="mgx-deskbar">⊞ ▢ ▢ ▢ 10:30</div>'; power = true; }
                    else if (d === 1) { cls = "ready off on"; inner = '<div class="mgx-deskscreen"><span>📁</span><span>🌐</span><span>🗑️</span></div><div class="mgx-deskbar">⊞ ▢ 10:31</div>'; power = true; }
                    else if (d === 2) { cls = "ready off on"; inner = '<div class="mgx-deskscreen"><span>📁</span></div><div class="mgx-power-menu"><b>🌙 Sleep</b><b class="hot">⏻ Shut down</b><b>🔄 Restart</b><b>🔒 Lock</b></div><div class="mgx-deskbar">⊞ 10:32</div>'; power = true; }
                    else if (d === 3) { cls = "shutdown off on"; inner = '<div class="mgx-winlogo" style="font-size:1rem;filter:none">Đang tắt máy…</div><div class="mgx-spinner"><i></i></div>'; power = true; }
                    else { cls = "off"; power = false; }
                }
                return '<div class="mgx-pc">' +
                    '<div class="mgx-monitor"><div class="mgx-screen ' + cls + '">' + inner + '<span class="mgx-led"></span></div></div>' +
                    '<div class="mgx-tower-mini" style="margin-top:16px"><i></i></div>' +
                    '</div>';
            },
            render: function () {
                const self = this;
                const R = this.rounds[this.round];
                progress(this.done, 8);
                stage.innerHTML =
                    '<h2 class="round-title">' + R.title + '</h2>' +
                    '<p class="round-sub">' + R.sub + '</p>' +
                    this.scene() +
                    '<div class="mgx-runway" id="runway"></div>' +
                    '<div class="mgx-tray" id="ctray"></div>';
                const runway = $("#runway", stage);
                R.steps.forEach(function (s, i) {
                    const slot = document.createElement("div");
                    slot.className = "mgx-slot";
                    slot.dataset.i = i;
                    slot.innerHTML = '<span class="num">' + (i + 1) + '</span>';
                    runway.appendChild(slot);
                });
                const tray = $("#ctray", stage);
                shuffle(R.steps).forEach(function (s) {
                    const card = document.createElement("button");
                    card.className = "mgx-chain-card";
                    card.dataset.id = s.text;
                    card.innerHTML = '<span class="ico">' + s.icon + '</span><span>' + s.text + '</span>';
                    card.onclick = function () { self.pick(s, card); };
                    tray.appendChild(card);
                });
            },
            redrawScene: function () {
                const pc = $(".mgx-pc", stage);
                if (!pc) return;
                const tmp = document.createElement("div");
                tmp.innerHTML = this.scene();
                pc.parentNode.replaceChild(tmp.firstChild, pc);
            },
            pick: function (s, card) {
                const self = this;
                const R = this.rounds[this.round];
                if (this.done >= R.steps.length) return;   /* đang chuyển vòng, bỏ qua cú bấm */
                const expect = R.steps[this.done];
                if (s.text === expect.text) {
                    if (window.MGfx) { MGfx.burstAt(card, { n: 14, power: 4.5 }); MGfx.sfx("place"); }
                    card.classList.add("mgfx-press");
                    addScore(10);
                    this.done++;
                    setTimeout(function () { self.redrawScene(); }, 30);
                    progress(this.done, 8);
                    card.classList.add("mgx-gone");
                    const slot = $$("#runway .mgx-slot", stage)[this.done - 1];
                    slot.classList.add("filled");
                    slot.innerHTML = '<span class="ico">' + s.icon + '</span><span>' + s.text + '</span>';
                    feedback("✅ Đúng bước " + this.done + "! " + s.why, "ok");
                    if (this.done === R.steps.length) {
                        const self = this;
                        setTimeout(function () {
                            if (self.round === 0) {
                                self.round = 1; self.done = 0;
                                feedback("🖥️ " + R.end, "ok");
                                self.render();
                            } else {
                                finish("Kỹ Sư Khởi Động!", "Bé đã nắm đúng trình tự: bật máy → đăng nhập → dùng → lưu → Start → Shut down. Tắt máy đúng cách là thói quen của người dùng máy giỏi!");
                            }
                        }, 700);
                    }
                } else {
                    state.mistakes++;
                    card.classList.add("mgx-shake");
                    const self = this;
                    setTimeout(function () { card.classList.remove("mgx-shake"); }, 400);
                    feedback("❌ Chưa phải bước kế tiếp. Việc cần làm ngay lúc này là: <b>" + expect.text + "</b>", "bad");
                    void self;
                }
            }
        };

        /* =====================================================================
           BÀI 08 + BÀI 18 — KÉO TỆP VÀO ỨNG DỤNG  (engine: KÉO VÀO APP)
           ===================================================================== */
        function makeDropApp(cfg) {
            return {
                start: function () {
                    setHeader(cfg.icon, cfg.title, cfg.sub);
                    state.maxPoints = cfg.files.length * 10;
                    this.done = {};
                    this.sel = null;
                    this.render();
                },
                render: function () {
                    const self = this;
                    progress(Object.keys(this.done).length, cfg.files.length);
                    stage.innerHTML =
                        '<h2 class="round-title">' + cfg.heading + '</h2>' +
                        '<p class="round-sub">' + cfg.hint + '</p>' +
                        '<div class="mgx-apps" id="apps"></div>' +
                        '<div class="mgx-tray" id="ftray"></div>';
                    const apps = $("#apps", stage);
                    cfg.apps.forEach(function (a) {
                        const el = document.createElement("div");
                        el.className = "mgx-app";
                        el.dataset.drop = a.id;
                        el.innerHTML = '<span class="ico">' + a.icon + '</span><span class="nm">' + a.name + '</span>';
                        el.onclick = function () {
                            if (self.sel) self.drop(self.sel, a.id, el);
                            else feedback("Hãy bấm một tệp ở dưới trước, hoặc kéo tệp thả vào ứng dụng.", "hint");
                        };
                        apps.appendChild(el);
                    });
                    const tray = $("#ftray", stage);
                    cfg.files.forEach(function (f) {
                        const chip = document.createElement("div");
                        chip.className = "mgx-chip" + (self.done[f.name] ? " placed" : "");
                        chip.dataset.id = f.name;
                        chip.innerHTML = '<span class="ico">' + f.icon + '</span><span class="nm">' + f.name + '</span>';
                        chip.onclick = function () {
                            $$(".mgx-chip", tray).forEach(function (x) { x.classList.remove("sel"); });
                            chip.classList.add("sel");
                            self.sel = f;
                            feedback("Đã chọn <b>" + f.name + "</b>. Bấm vào ứng dụng phù hợp để mở nó.", "hint");
                        };
                        dragify(chip, {
                            disabled: function () { return !!self.done[f.name]; },
                            onTap: function () { chip.onclick(); },
                            onDrop: function (dropEl) { self.drop(f, dropEl.dataset.drop, dropEl); }
                        });
                        tray.appendChild(chip);
                    });
                },
                drop: function (f, appId, appEl) {
                    const app = cfg.apps.find(function (a) { return a.id === appId; });
                    if (f.app === appId) {
                        this.done[f.name] = true;
                        addScore(10);
                        appEl.classList.add("mgx-hit");
                        setTimeout(function () { appEl.classList.remove("mgx-hit"); }, 420);
                        const chip = $$(".mgx-chip", stage).find(function (c) { return c.dataset.id === f.name; });
                        if (chip) chip.classList.add("placed");
                        this.sel = null;
                        progress(Object.keys(this.done).length, cfg.files.length);
                        feedback("✅ Chuẩn! <b>" + f.name + "</b> mở bằng <b>" + app.name + "</b>. " + f.why, "ok");
                        if (Object.keys(this.done).length === cfg.files.length) {
                            setTimeout(function () { finish(cfg.finishTitle, cfg.finishText); }, 550);
                        }
                    } else {
                        state.mistakes++;
                        appEl.classList.add("mgx-nope");
                        setTimeout(function () { appEl.classList.remove("mgx-nope"); }, 420);
                        feedback("❌ <b>" + app.name + "</b> không mở được <b>" + f.name + "</b>. " + f.why, "bad");
                    }
                }
            };
        }

        const openApp8 = makeDropApp({
            icon: "📂",
            title: "Mở Tệp Bằng Ứng Dụng",
            sub: "Kéo mỗi tệp vào ứng dụng mở được nó",
            heading: "Tệp nào — ứng dụng nào?",
            hint: "Kéo tệp ở dưới thả vào biểu tượng ứng dụng, hoặc bấm tệp rồi bấm ứng dụng.",
            finishTitle: "Chuyên Gia Định Dạng!",
            finishText: "Đuôi tệp (.txt, .jpg, .mp3, .mp4, .html) chính là vé vào cửa của ứng dụng. Bé đã ghép đúng hết!",
            apps: [
                { id: "notepad", icon: "📝", name: "Notepad" },
                { id: "paint", icon: "🎨", name: "Paint" },
                { id: "music", icon: "🎵", name: "Groove Music" },
                { id: "video", icon: "🎬", name: "Movies & TV" },
                { id: "edge", icon: "🌐", name: "Microsoft Edge" }
            ],
            files: [
                { name: "BaiHoc.txt", icon: "📄", app: "notepad", why: ".txt là văn bản thuần." },
                { name: "NhatKy.docx", icon: "📝", app: "notepad", why: ".docx cũng là tài liệu chữ, Notepad đọc được nội dung." },
                { name: "AnhTet.jpg", icon: "🖼️", app: "paint", why: ".jpg là ảnh — Paint mở và sửa được." },
                { name: "BieuTuong.png", icon: "🖼️", app: "paint", why: ".png là ảnh có nền trong suốt." },
                { name: "BaiHat.mp3", icon: "🎵", app: "music", why: ".mp3 là âm thanh — cần trình phát nhạc." },
                { name: "PhimHoathinh.mp4", icon: "🎬", app: "video", why: ".mp4 là video." },
                { name: "TrangChu.html", icon: "🌐", app: "edge", why: ".html là trang web — mở bằng trình duyệt." },
                { name: "TaiLieu.pdf", icon: "📕", app: "edge", why: "Edge đọc PDF sẵn, không cần cài thêm." }
            ]
        });

        const openApp18 = makeDropApp({
            icon: "🪟",
            title: "Mở Bằng Gì?",
            sub: "Ứng dụng MẶC ĐỊNH của Windows cho từng loại tệp",
            heading: "Nháy đúp tệp này thì Windows mở gì?",
            hint: "Ứng dụng mặc định là ứng dụng Windows tự mở khi bé nháy đúp một tệp. Kéo tệp vào đúng ứng dụng.",
            finishTitle: "Thợ Cài Ứng Dụng!",
            finishText: "Bé đã biết Windows chọn ứng dụng mặc định theo đuôi tệp. Muốn đổi: nháy phải tệp → Open with → Choose another app.",
            apps: [
                { id: "photos", icon: "🖼️", name: "Photos" },
                { id: "notepad", icon: "📝", name: "Notepad" },
                { id: "groove", icon: "🎵", name: "Groove Music" },
                { id: "movies", icon: "🎬", name: "Movies & TV" },
                { id: "edge", icon: "🌐", name: "Microsoft Edge" }
            ],
            files: [
                { name: "GiaDinh.jpg", icon: "🖼️", app: "photos", why: ".jpg được Photos mở mặc định." },
                { name: "ChuThich.ini", icon: "📄", app: "notepad", why: ".ini là tệp chữ — Notepad." },
                { name: "NhacThieuNhi.mp3", icon: "🎵", app: "groove", why: ".mp3 mở bằng Groove Music." },
                { name: "ClipTet.mp4", icon: "🎬", app: "movies", why: ".mp4 mở bằng Movies & TV." },
                { name: "DeKiemTra.pdf", icon: "📕", app: "edge", why: ".pdf Windows 10 mở mặc định bằng Edge." },
                { name: "TrangLienHe.html", icon: "🌐", app: "edge", why: ".html mở bằng trình duyệt." }
            ]
        });

        const OUT = {
            chainboot: chainBoot,
            openapp: openApp8,
            openapp18: openApp18
        };

        /* =====================================================================
           BÀI 09 — HỘP THƯ NGUY HIỂM  (engine: SOI XÉT)
           ===================================================================== */
        const inboxTrap = {
            items: [
                {
                    from: "qua-tang-vn.top", subject: "🎁 CHÚC MỪNG TRÚNG iPhone 15",
                    parts: [
                        { t: "Xin chào bạn nhỏ!", bad: false, why: "Lời chào thì vô hại." },
                        { t: "Nhấn vào đây để nhận quà — chỉ còn 2 phút!", bad: true, why: "Quà quá lớn + ép thời gian + tên miền lạ (.top). Dấu hiệu lừa đảo rõ nhất!" }
                    ]
                },
                {
                    from: "minh-ban-moi", subject: "Mình là Minh, học lớp 5 cùng thành phố",
                    parts: [
                        { t: "Bạn gửi mình địa chỉ nhà và tên trường nhé?", bad: true, why: "Người quen online vẫn có thể là người lạ. Địa chỉ nhà + trường học là thông tin riêng tư." },
                        { t: "Mình thích chơi cầu lông.", bad: false, why: "Sở thích thì không sao." }
                    ]
                },
                {
                    from: "me-nho-gui", subject: "Con ơi giúp mẹ một chút",
                    parts: [
                        { t: "Con đọc to mã OTP mẹ vừa gửi cho mẹ nhé!", bad: true, why: "Không ai được hỏi OTP qua tin nhắn. Kẻ trộm đang cố chiếm tài khoản — hãy gọi điện cho mẹ thật." },
                        { t: "Mẹ về nhà lúc 6 giờ.", bad: false, why: "Thông tin bình thường." }
                    ]
                },
                {
                    from: "tai-game-mien-phi.net", subject: "Tải ảnh của bạn từ năm 2019",
                    parts: [
                        { t: "TaiGameMienPhi.exe (2,1 MB) — nhấn để tải", bad: true, why: "Tệp .exe từ trang web lạ có thể là mã độc. Không mở tệp này!" },
                        { t: "Chúng tôi có 21 trò chơi.", bad: false, why: "Quảng cáo bình thường." }
                    ]
                },
                {
                    from: "ban-be-chat", subject: "Nhóm chat: Trưa mai gặp nhau nhé",
                    parts: [
                        { t: "Đi một mình cho nhanh, không cần nói bố mẹ đâu!", bad: true, why: "Người lạ rủ đi chơi mà bảo giấu bố mẹ là điều tuyệt đối không được làm." },
                        { t: "Mang theo bóng chuyền nhé.", bad: false, why: "Đồ chơi thì vô hại." }
                    ]
                },
                {
                    from: "may-tinh-an-toan-app", subject: "⚠️ Máy bạn nhiễm virus — quét ngay!",
                    parts: [
                        { t: "Nhập mật khẩu Windows của bạn để bắt đầu quét", bad: true, why: "Không trang web nào được hỏi mật khẩu máy tính. Cảnh báo kiểu này là trò lừa." },
                        { t: "Chúng tôi quét miễn phí.", bad: false, why: "Lời mời thì vô hại, phần nguy hiểm nằm ở việc hỏi mật khẩu." }
                    ]
                }
            ],
            start: function () {
                setHeader("📧", "Hộp Thư Nguy Hiểm", "6 tin nhắn — tìm câu đáng ngờ trong mỗi tin và chạm vào nó");
                state.maxPoints = 60;
                this.solved = {};
                this.render();
            },
            render: function () {
                const self = this;
                progress(Object.keys(this.solved).length, this.items.length);
                stage.innerHTML =
                    '<h2 class="round-title">📥 Hộp thư của bé</h2>' +
                    '<p class="round-sub">Mỗi tin nhắn có 2 câu: một câu vô hại, một câu là <b>dấu hiệu nguy hiểm</b>. Chạm vào câu đáng ngờ để dán nhãn ⚠️.</p>' +
                    '<div class="mgx-inbox" id="inbox"></div>';
                const box = $("#inbox", stage);
                this.items.forEach(function (it, idx) {
                    const card = document.createElement("div");
                    card.className = "mgx-mail" + (self.solved[idx] ? " solved" : "");
                    card.innerHTML = '<div class="mgx-mail-head"><span class="from">✉️ ' + it.from + '</span><span class="subj">' + it.subject + '</span></div>';
                    it.parts.forEach(function (p) {
                        const line = document.createElement("button");
                        line.className = "mgx-mail-line";
                        line.textContent = p.t;
                        line.onclick = function () {
                            if (self.solved[idx]) return;
                            if (p.bad) {
                                self.solved[idx] = true;
                                addScore(10);
                                card.classList.add("solved");
                                card.insertAdjacentHTML("beforeend", '<div class="mgx-stamp">⚠️ Đã đánh dấu</div>');
                                progress(Object.keys(self.solved).length, self.items.length);
                                feedback("✅ Chính xác! " + p.why, "ok");
                                if (Object.keys(self.solved).length === self.items.length) {
                                    setTimeout(function () {
                                        finish("Hiệp Sĩ An Toàn Số!", "Bé đã nhận ra 6 chiêu lừa phổ biến nhất trên mạng. Quy tắc vàng: không cho thông tin riêng tư, không đọc OTP, không mở tệp lạ — và luôn kể cho bố mẹ.");
                                    }, 600);
                                }
                            } else {
                                state.mistakes++;
                                line.classList.remove("mgx-shake");
                                void line.offsetWidth;
                                line.classList.add("mgx-shake");
                                feedback("❌ Câu này bình thường: " + p.why + " Hãy tìm câu còn lại.", "bad");
                            }
                        };
                        card.appendChild(line);
                    });
                    box.appendChild(card);
                });
            }
        };

        /* =====================================================================
           BÀI 14 — SOI ĐUÔI TỆP  (engine: SOI XÉT / bật đèn soi)
           ===================================================================== */
        const extDetect = {
            files: [
                { shown: "BaiTap", real: "BaiTap.txt", icon: "📄", danger: false, why: "Chỉ là tệp văn bản." },
                { shown: "BaiHat.mp3", real: "BaiHat.mp3.exe", icon: "🎵", danger: true, why: "Đuôi THẬT là .exe — đây là chương trình, không phải bài hát! Có thể là mã độc." },
                { shown: "Anh", real: "Anh.jpg", icon: "🖼️", danger: false, why: "Ảnh bình thường." },
                { shown: "PhimHay.mp4", real: "PhimHay.mp4.exe", icon: "🎬", danger: true, why: "Hai đuôi liền nhau: chương trình giả dạng video!" },
                { shown: "Nhac", real: "Nhac.mp3", icon: "🎵", danger: false, why: "Nhạc bình thường." },
                { shown: "GameVui", real: "GameVui.msi", icon: "📦", danger: false, why: ".msi là bộ cài — chỉ nên cài từ nguồn tin cậy, nhưng không phải loại 'giả dạng'." },
                { shown: "HoSo", real: "HoSo.scr", icon: "🖥️", danger: true, why: ".scr là 'trình bảo vệ màn hình' nhưng chạy được như chương trình — thường bị dùng để phát tán mã độc." },
                { shown: "Trang", real: "Trang.html", icon: "🌐", danger: false, why: "Trang web bình thường." },
                { shown: "DeThi.pdf", real: "DeThi.pdf.exe", icon: "📕", danger: true, why: "Đuôi thật là .exe. Nháy đúp là chạy chương trình lạ!" },
                { shown: "BieuTuong", real: "BieuTuong.png", icon: "🖼️", danger: false, why: "Ảnh bình thường." },
                { shown: "SieuCuoi", real: "SieuCuoi.mp4", icon: "🎬", danger: false, why: "Video bình thường." },
                { shown: "LienHe", real: "LienHe.docx", icon: "📝", danger: false, why: "Tài liệu bình thường." }
            ],
            start: function () {
                setHeader("🔍", "Soi Đuôi Tệp", "Bật 'hiện đuôi tệp' rồi tìm những tệp thực ra là chương trình nguy hiểm");
                state.maxPoints = 40;
                this.showExt = false;
                this.found = {};
                this.render();
            },
            render: function () {
                const self = this;
                progress(Object.keys(this.found).length, 4);
                stage.innerHTML =
                    '<h2 class="round-title">📁 Thư mục Downloads lạ</h2>' +
                    '<p class="round-sub">4 trong 12 tệp này thực ra là <b>chương trình nguy hiểm giả dạng</b>. Bật công tắc cho thấy đuôi thật, rồi chạm vào 4 tệp đáng ngờ.</p>' +
                    '<label class="mgx-switch"><input type="checkbox" id="extchk"' + (this.showExt ? ' checked' : '') + '><span>👁️ Hiện đuôi tệp</span></label>' +
                    '<div class="mgx-filegrid" id="fgrid"></div>';
                const grid = $("#fgrid", stage);
                this.files.forEach(function (f, i) {
                    const el = document.createElement("button");
                    el.className = "mgx-file" + (self.found[i] ? " marked" : "");
                    el.innerHTML = '<span class="ico">' + f.icon + '</span><span class="nm">' + (self.showExt ? f.real : f.shown) + '</span>';
                    el.onclick = function () {
                        if (self.found[i]) return;
                        if (!self.showExt) {
                            feedback("👁️ Chưa thấy đuôi thật thì không thể biết! Bật công tắc 'Hiện đuôi tệp' lên đã.", "hint");
                            return;
                        }
                        if (f.danger) {
                            self.found[i] = true;
                            addScore(10);
                            el.classList.add("marked");
                            el.insertAdjacentHTML("beforeend", '<span class="tag">⚠️ .exe</span>');
                            progress(Object.keys(self.found).length, 4);
                            feedback("✅ Bắt được rồi! " + f.why, "ok");
                            if (Object.keys(self.found).length === 4) {
                                setTimeout(function () {
                                    finish("Cảnh Sát Tệp Tin!", "Bé đã hiểu: tên tệp chỉ là cái nhãn — đuôi tệp CUỐI CÙNG mới là sự thật. Hãy bật 'File name extensions' trong File Explorer để không bị lừa.");
                                }, 600);
                            }
                        } else {
                            state.mistakes++;
                            el.classList.add("mgx-shake");
                            setTimeout(function () { el.classList.remove("mgx-shake"); }, 400);
                            feedback("❌ " + f.real + " vô hại: " + f.why, "bad");
                        }
                    };
                    grid.appendChild(el);
                });
                $("#extchk", stage).onchange = function (e) {
                    self.showExt = e.target.checked;
                    self.render();
                    feedback(self.showExt ? "👁️ Đã bật! Giờ bé thấy đuôi thật của từng tệp." : "👁️ Đã tắt — đuôi tệp bị giấu đi.", "hint");
                };
            }
        };

        /* =====================================================================
           BÀI 10 — LẮP MÁY TÍNH  (engine: RÁP MẢNH)
           ===================================================================== */
        const buildPC = {
            slots: [
                { id: "cpu", icon: "🧠", label: "Ổ cắm CPU" },
                { id: "ram", icon: "⚡", label: "Khe RAM" },
                { id: "ssd", icon: "💾", label: "Khoang ổ cứng" },
                { id: "gpu", icon: "🎮", label: "Khe card đồ họa" }
            ],
            parts: [
                { id: "cpu", icon: "🧠", label: "CPU", why: "CPU là bộ não — nó phải nằm ở ổ cắm CPU." },
                { id: "ram", icon: "⚡", label: "RAM", why: "RAM là bộ nhớ tạm, cắm vào khe RAM." },
                { id: "ssd", icon: "💾", label: "SSD", why: "SSD là ổ cứng — nơi lưu dữ liệu lâu dài." },
                { id: "gpu", icon: "🎮", label: "Card đồ họa", why: "Card đồ họa vẽ hình ảnh, cắm vào khe PCIe." },
                { id: "x1", icon: "🍞", label: "Ổ bánh mì", why: "Không phải phần cứng máy tính!" },
                { id: "x2", icon: "🧦", label: "Bít tất", why: "Không phải phần cứng máy tính!" },
                { id: "x3", icon: "🥤", label: "Cốc nước", why: "Nước còn nguy hiểm cho máy nữa!" }
            ],
            start: function () {
                setHeader("🔧", "Lắp Máy Tính", "Kéo đúng 4 linh kiện vào chỗ của nó, rồi bật nguồn");
                state.maxPoints = 50;
                this.placed = {};
                this.sel = null;
                this.booted = false;
                this.render();
            },
            render: function () {
                const self = this;
                progress(Object.keys(this.placed).length, 4);
                stage.innerHTML =
                    '<h2 class="round-title">🖥️ Thùng máy đang mở</h2>' +
                    '<p class="round-sub">Nhìn vào bên trong: 4 chỗ trống đang chờ 4 linh kiện. Kéo linh kiện vào đúng chỗ. (Có vài thứ không phải của máy tính đấy!)</p>' +
                    '<div class="mgx-case' + (this.booted ? ' on' : '') + '" id="case">' +
                    '<span class="mgx-powerled"></span>' +
                    '<div class="mgx-casegrid" id="tower"></div>' +
                    '<div class="mgx-fan' + (this.booted ? ' spin' : '') + '" id="fan"></div>' +
                    '</div>' +
                    '<div class="mgx-tray" id="ptray"></div>' +
                    '<div class="mgx-bootzone" id="bootzone"></div>';
                const tower = $("#tower", stage);
                this.slots.forEach(function (s) {
                    const el = document.createElement("div");
                    el.className = "mgx-pcslot" + (self.placed[s.id] ? " filled" : "");
                    el.dataset.drop = s.id;
                    const part = self.parts.find(function (p) { return p.id === s.id; });
                    el.innerHTML = self.placed[s.id]
                        ? '<span class="ico">' + part.icon + '</span><span>' + part.label + '</span>'
                        : '<span class="ico">' + s.icon + '</span><span class="lbl">' + s.label + '</span>';
                    el.onclick = function () {
                        if (self.sel) self.place(self.sel, s.id, el);
                    };
                    tower.appendChild(el);
                });
                const tray = $("#ptray", stage);
                this.parts.forEach(function (p) {
                    if (self.placed[p.id]) return;
                    const chip = document.createElement("div");
                    chip.className = "mgx-chip";
                    chip.dataset.id = p.id;
                    chip.innerHTML = '<span class="ico">' + p.icon + '</span><span class="nm">' + p.label + '</span>';
                    chip.onclick = function () {
                        $$(".mgx-chip", tray).forEach(function (x) { x.classList.remove("sel"); });
                        chip.classList.add("sel");
                        self.sel = p;
                        feedback("Đã chọn <b>" + p.label + "</b>. Bấm vào chỗ phù hợp trong thùng máy.", "hint");
                    };
                    dragify(chip, {
                        onTap: function () { chip.onclick(); },
                        onDrop: function (d) { self.place(p, d.dataset.drop, d); }
                    });
                    tray.appendChild(chip);
                });
                const bz = $("#bootzone", stage);
                if (Object.keys(this.placed).length === 4) {
                    bz.innerHTML = '<button class="mg-btn primary" id="bootbtn">⏻ Bật nguồn</button>';
                    $("#bootbtn", stage).onclick = function () { self.boot(); };
                } else {
                    bz.innerHTML = '<span class="mgx-note">Còn thiếu ' + (4 - Object.keys(this.placed).length) + ' linh kiện chưa lắp…</span>';
                }
            },
            place: function (p, slotId, slotEl) {
                if (this.placed[slotId]) return;
                if (p.id === slotId) {
                    this.placed[p.id] = true;
                    this.sel = null;
                    if (window.MGfx) { MGfx.burstAt(slotEl, { n: 16, power: 5 }); MGfx.sfx("place"); }
                    addScore(10);
                    feedback("✅ " + p.why, "ok");
                    this.render();
                    const fresh = $$("[data-drop]", stage).find(function (x) { return x.dataset.drop === slotId; });
                    if (fresh) fresh.classList.add("mgx-part-pop");
                } else {
                    state.mistakes++;
                    slotEl.classList.add("mgx-nope");
                    setTimeout(function () { slotEl.classList.remove("mgx-nope"); }, 420);
                    const slot = this.slots.find(function (s) { return s.id === slotId; });
                    feedback("❌ <b>" + p.label + "</b> không lắp vào " + slot.label + " được. " + p.why, "bad");
                }
            },
            boot: function () {
                if (this.booted) return;
                this.booted = true;
                addScore(10);
                const bz = $("#bootzone", stage);
                bz.innerHTML = '<div class="mgx-boot"><div class="mgx-boot-bar"></div><span>Windows đang khởi động…</span></div>';
                const cs = $("#case", stage); if (cs) cs.classList.add("on");
                const fan = $("#fan", stage); if (fan) fan.classList.add("spin");
                if (window.MGfx) { MGfx.sfx("spin"); MGfx.confetti(); }
                feedback("🔊 Quạt quay — máy khởi động!", "ok");
                setTimeout(function () { finish("Thợ Lắp Máy!", "Bốn linh kiện đúng chỗ: CPU (bộ não), RAM (bộ nhớ tạm), Ổ cứng (nhớ lâu dài), Card đồ họa (vẽ hình). Đó chính là bản đồ phần cứng của em!"); }, 1600);
            }
        };

        /* =====================================================================
           BÀI 11 — BẢO TÀNG BIỂU TƯỢNG  (engine: SĂN TRONG UI GIẢ)
           ===================================================================== */
        const deskHunt = {
            prompts: [
                { q: "Bấm vào nút START (⊞) — cửa vào mọi thứ", target: "start", why: "Menu Start chứa mọi ứng dụng, cài đặt và nút nguồn." },
                { q: "Nơi hiện các ứng dụng ĐANG MỞ là đâu?", target: "taskbar-apps", why: "Ứng dụng đang mở nằm trên thanh Taskbar để chuyển qua lại nhanh." },
                { q: "Bấm vào đồng hồ / ngày tháng", target: "clock", why: "Đồng hồ nằm ở góc phải Taskbar: nhấn vào để xem lịch." },
                { q: "Bấm vào thùng rác Recycle Bin", target: "trash", why: "Recycle Bin nằm trên Desktop — nơi tệp bị xóa được giữ tạm." },
                { q: "Bấm vào biểu tượng File Explorer (thư mục vàng)", target: "explorer", why: "File Explorer giúp xem và tổ chức tất cả thư mục." },
                { q: "Bấm vào ô TÌM KIẾM của Windows", target: "search", why: "Ô tìm kiếm cạnh nút Start: gõ tên ứng dụng là mở được ngay." }
            ],
            start: function () {
                setHeader("🖥️", "Bảo Tàng Biểu Tượng", "Bấm vào đúng thứ trên màn hình Windows 10 giả lập");
                state.maxPoints = 60;
                this.i = 0;
                this.render();
            },
            render: function () {
                const self = this;
                progress(this.i, this.prompts.length);
                const p = this.prompts[this.i];
                state.busy = false;
                stage.innerHTML =
                    '<h2 class="round-title">Nhiệm vụ ' + (this.i + 1) + ' / ' + this.prompts.length + '</h2>' +
                    '<p class="round-sub">' + p.q + '</p>' +
                    `<div class="mgx-desktop" data-hit="desktop">
                        <div class="mgx-dicon" data-hit="trash"><span>🗑️</span>Recycle Bin</div>
                        <div class="mgx-dicon" data-hit="explorer"><span>📁</span>File Explorer</div>
                        <div class="mgx-dicon" data-hit="word"><span>📘</span>Word</div>
                        <div class="mgx-dicon" data-hit="edge"><span>🌐</span>Edge</div>
                        <div class="mgx-taskbar">
                            <button class="mgx-tb" data-hit="start">⊞</button>
                            <div class="mgx-tb mgx-search" data-hit="search">🔍 Tìm kiếm</div>
                            <div class="mgx-tb mgx-tbapps" data-hit="taskbar-apps"><span>📝</span><span>📁</span><span>🌐</span></div>
                            <div class="mgx-tb mgx-clock" data-hit="clock">10:30<br>01/01</div>
                        </div>
                    </div>`;
                $$("[data-hit]", stage).forEach(function (el) {
                    el.onclick = function (e) {
                        e.stopPropagation();
                        if (state.busy) return;
                        if (el.dataset.hit === p.target) {
                            state.busy = true;
                            addScore(10);
                            el.classList.add("mgx-hit");
                            feedback("✅ " + p.why, "ok");
                            const self2 = self;
                            setTimeout(function () {
                                self2.i++;
                                if (self2.i >= self2.prompts.length) {
                                    progress(self2.prompts.length, self2.prompts.length);
                                    finish("Thám Tử Desktop!", "Bé đã nhận ra ba vùng của Windows 10: Desktop (biểu tượng), Taskbar (thanh dưới cùng) và Start Menu (cửa vào tất cả).");
                                } else self2.render();
                            }, 700);
                        } else {
                            state.mistakes++;
                            el.classList.add("mgx-nope");
                            setTimeout(function () { el.classList.remove("mgx-nope"); }, 400);
                            feedback("❌ Chỗ đó không phải. " + p.q, "bad");
                        }
                    };
                });
            }
        };

        OUT.inboxtrap = inboxTrap;
        OUT.extdetect = extDetect;
        OUT.buildpc = buildPC;
        OUT.deskhunt = deskHunt;

        /* =====================================================================
           BÀI 12 — CỬA SỔ BAY  (engine: KÉO THẢ THẬT + SNAP)
           ===================================================================== */
        const snapWin = {
            tasks: [
                { q: "Kéo thanh tiêu đề cửa sổ sang <b>nửa TRÁI</b> màn hình", why: "Thả cửa sổ vào mép trái → Windows tự snap cho nó chiếm nửa trái." },
                { q: "Kéo cửa sổ sang <b>nửa PHẢI</b> màn hình", why: "Snap phải để hai cửa sổ ngồi cạnh nhau — vừa học vừa tra cứu." },
                { q: "<b>Nháy đúp</b> thanh tiêu đề để PHÓNG TO", why: "Nháy đúp title bar cũng là phóng to (giống bấm nút □)." },
                { q: "<b>Nháy đúp</b> lần nữa để KHÔI PHỤC kích thước", why: "Khôi phục trả cửa sổ về kích thước trước đó." },
                { q: "Bấm nút <b>−</b> để THU NHỎ xuống Taskbar", why: "Thu nhỏ (minimize) vẫn giữ ứng dụng đang chạy trên Taskbar." },
                { q: "Bấm vào biểu tượng trên <b>Taskbar</b> để mở lại", why: "Bấm lại biểu tượng Taskbar là cách đưa cửa sổ trở lại." },
                { q: "Bấm nút <b>✕</b> để ĐÓNG cửa sổ", why: "Nút ✕ đóng hẳn ứng dụng — nhớ lưu bài trước khi đóng!" }
            ],
            start: function () {
                setHeader("🪟", "Cửa Sổ Bay", "Kéo, snap, phóng to, thu nhỏ, mở lại, đóng — 7 nhiệm vụ");
                state.maxPoints = 70;
                this.i = 0;
                this.mode = "normal";
                this.render();
            },
            render: function () {
                const self = this;
                progress(this.i, this.tasks.length);
                stage.innerHTML =
                    '<h2 class="round-title">Nhiệm vụ ' + (this.i + 1) + ' / ' + this.tasks.length + '</h2>' +
                    '<p class="round-sub">' + this.tasks[this.i].q + '</p>' +
                    `<div class="mgx-snapdesk" id="desk">
                        <div class="mgx-win" id="win">
                            <div class="mgx-titlebar" id="tb">
                                <span class="t">📝 GhiChu.txt — Notepad</span>
                                <span class="mgx-wbtns">
                                    <button data-act="min">−</button>
                                    <button data-act="max">□</button>
                                    <button data-act="close">✕</button>
                                </span>
                            </div>
                            <div class="mgx-winbody">Hôm nay em học cách sắp xếp cửa sổ trên Windows 10.</div>
                        </div>
                        <div class="mgx-minbtn" id="minbtn">📝 GhiChu.txt</div>
                        <div class="mgx-faketaskbar"><button>⊞</button><span class="slot-task" id="taskico"></span><span class="clock">10:30</span></div>
                    </div>`;
                const desk = $("#desk", stage);
                const win = $("#win", stage);
                const tb = $("#tb", stage);
                const taskico = $("#taskico", stage);
                const minbtn = $("#minbtn", stage);

                $(".mgx-wbtns", stage).onclick = function (e) {
                    const b = e.target.closest("button");
                    if (!b) return;
                    const act = b.dataset.act;
                    if (act === "min") { self.mode = "min"; }
                    else if (act === "max") { self.mode = (self.mode === "max" ? "normal" : "max"); }
                    else if (act === "close") { self.mode = "closed"; }
                    self.paint();
                };
                tb.addEventListener("dblclick", function () {
                    if (self.mode === "min" || self.mode === "closed") return;
                    self.mode = (self.mode === "max" ? "normal" : "max");
                    self.paint();
                });
                /* kéo tiêu đề để di chuyển + snap */
                tb.addEventListener("pointerdown", function (e) {
                    if (e.target.closest("button")) return;
                    if (self.mode === "min" || self.mode === "closed") return;
                    const rect = desk.getBoundingClientRect();
                    const winRect = win.getBoundingClientRect();
                    const dx = e.clientX - winRect.left;
                    const dy = e.clientY - winRect.top;
                    let moved = false;
                    const mv = function (ev) {
                        if (!moved) {
                            if (Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 6) return;
                            moved = true;
                            win.style.left = (winRect.left - rect.left) + "px";
                            win.style.top = (winRect.top - rect.top) + "px";
                            win.style.width = winRect.width + "px";
                            win.style.height = winRect.height + "px";
                            win.classList.remove("snap-left", "snap-right", "maxed");
                        }
                        win.style.left = (ev.clientX - rect.left - dx) + "px";
                        win.style.top = (ev.clientY - rect.top - dy) + "px";
                    };
                    const up = function (ev) {
                        document.removeEventListener("pointermove", mv);
                        document.removeEventListener("pointerup", up);
                        if (!moved) return;
                        const x = (ev.clientX - rect.left) / rect.width;
                        const y = (ev.clientY - rect.top) / rect.height;
                        self.mode = y < 0.12 ? "max" : (x < 0.5 ? "left" : "right");
                        self.paint();
                    };
                    document.addEventListener("pointermove", mv);
                    document.addEventListener("pointerup", up);
                });
                taskico.onclick = function () { if (self.mode === "min") { self.mode = "normal"; self.paint(); } };
                minbtn.onclick = function () { if (self.mode === "min") { self.mode = "normal"; self.paint(); } };
                self.paint();
            },
            paint: function () {
                const win = $("#win", stage);
                if (!win) return;
                win.style.left = ""; win.style.top = ""; win.style.width = ""; win.style.height = "";
                win.className = "mgx-win" + (this.mode === "left" ? " snap-left" : this.mode === "right" ? " snap-right" : this.mode === "max" ? " maxed" : this.mode === "min" ? " hiddened" : this.mode === "closed" ? " hiddened" : "");
                const minbtn = $("#minbtn", stage);
                if (minbtn) minbtn.classList.toggle("shown", this.mode === "min");
                const taskico = $("#taskico", stage);
                if (taskico) taskico.innerHTML = (this.mode === "min") ? "📝" : (this.mode === "closed" ? "" : "📝");
                this.check();
            },
            check: function () {
                const want = ["left", "right", "max", "normal", "min", "normal", "closed"][this.i];
                if (this.mode !== want) return;
                addScore(10);
                feedback("✅ " + this.tasks[this.i].why, "ok");
                this.i++;
                progress(this.i, this.tasks.length);
                if (this.i >= this.tasks.length) {
                    setTimeout(function () {
                        finish("Bậc Thầy Cửa Sổ!", "Bé đã điều khiển cửa sổ như người lớn: snap trái/phải, phóng to, khôi phục, thu nhỏ, mở lại và đóng. Thứ tự này chính là bài học về đa nhiệm!");
                    }, 600);
                    return;
                }
                const self = this;
                setTimeout(function () {
                    state.busy = false;
                    self.mode = self.i === 6 ? "normal" : (self.mode === "closed" ? "normal" : self.mode);
                    self.render();
                }, 750);
            }
        };

        /* =====================================================================
           BÀI 13 — BẮT PHÍM  (engine: BẮT TỔ HỢP PHÍM THẬT)
           ===================================================================== */
        const keySmash = {
            rounds: [
                { action: "Lưu tài liệu đang mở", ans: "ctrl+s", hint: "Ctrl + S", why: "S = Save. Phím tắt quan trọng nhất — hãy luyện thành phản xạ!", safe: true },
                { action: "Sao chép phần đang chọn", ans: "ctrl+c", hint: "Ctrl + C", why: "C = Copy. Bản sao được giữ trong bộ nhớ tạm.", safe: true },
                { action: "Dán nội dung vừa sao chép", ans: "ctrl+v", hint: "Ctrl + V", why: "V = dán (paste). Cặp C–V luôn đi cùng nhau.", safe: true },
                { action: "Cắt (di chuyển) phần đang chọn", ans: "ctrl+x", hint: "Ctrl + X", why: "X = Cut: lấy đi rồi dán chỗ khác.", safe: true },
                { action: "Hoàn tác bước vừa làm", ans: "ctrl+z", hint: "Ctrl + Z", why: "Z = quay lui (Undo). Cứu bé khi lỡ tay!", safe: true },
                { action: "Chọn toàn bộ nội dung", ans: "ctrl+a", hint: "Ctrl + A", why: "A = All: chọn hết một lượt.", safe: true },
                { action: "Tìm chữ trong trang", ans: "ctrl+f", hint: "Ctrl + F", why: "F = Find: tìm nhanh chữ trong văn bản hay trang web.", safe: true },
                { action: "Đổi tên tệp đang chọn", ans: "f2", hint: "F2", why: "F2 mở chế độ đổi tên ngay trên tên tệp.", safe: true }
            ],
            start: function () {
                setHeader("⌨️", "Bắt Phím", "Bấm ĐÚNG tổ hợp phím thật trên bàn phím của em");
                state.maxPoints = 80;
                this.i = 0;
                this.tries = 0;
                this.pending = [];
                this.render();
                this.bind();
            },
            bind: function () {
                const self = this;
                if (this.handler) window.removeEventListener("keydown", this.handler);
                this.handler = function (e) {
                    const k = (e.key || "").toLowerCase();
                    if (["control", "shift", "alt", "meta"].indexOf(k) >= 0) return;
                    if (e.ctrlKey || e.metaKey || k === "f2" || k === "f5") e.preventDefault();
                    const parts = [];
                    if (e.ctrlKey) parts.push("ctrl");
                    if (e.shiftKey) parts.push("shift");
                    if (e.altKey) parts.push("alt");
                    parts.push(k);
                    self.submit(parts.join("+"));
                };
                window.addEventListener("keydown", this.handler);
            },
            render: function () {
                const self = this;
                const r = this.rounds[this.i];
                progress(this.i, this.rounds.length);
                this.pending = [];
                stage.innerHTML =
                    '<h2 class="round-title">Thao tác ' + (this.i + 1) + ' / ' + this.rounds.length + '</h2>' +
                    '<p class="round-sub">Hãy bấm tổ hợp phím để: <b>' + r.action + '</b></p>' +
                    '<div class="mgx-keydisplay" id="kd">⌨️ Bấm phím thật, hoặc bấm bàn phím ảo bên dưới</div>' +
                    '<div class="mgx-vkbd" id="vk"></div>';
                const vk = $("#vk", stage);
                const rows = [
                    [{ k: "ctrl", label: "Ctrl" }, { k: "shift", label: "Shift" }, { k: "alt", label: "Alt" }, { k: "f2", label: "F2" }],
                    "qwertyuiop".split(""),
                    "asdfghjkl".split(""),
                    "zxcvbnm".split("")
                ];
                rows.forEach(function (row) {
                    const line = document.createElement("div");
                    line.className = "mgx-vkrow";
                    row.forEach(function (key) {
                        const k = typeof key === "string" ? key : key.k;
                        const label = typeof key === "string" ? key.toUpperCase() : key.label;
                        const b = document.createElement("button");
                        b.className = "mgx-vkey" + (["ctrl", "shift", "alt"].indexOf(k) >= 0 ? " mod" : "");
                        b.textContent = label;
                        b.onclick = function () { self.virtualKey(k); };
                        line.appendChild(b);
                    });
                    vk.appendChild(line);
                });
            },
            virtualKey: function (k) {
                const mods = ["ctrl", "shift", "alt"];
                if (mods.indexOf(k) >= 0) {
                    const i = this.pending.indexOf(k);
                    if (i >= 0) this.pending.splice(i, 1); else this.pending.push(k);
                    $("#kd", stage).innerHTML = "⌨️ " + (this.pending.map(function (x) { return x.toUpperCase(); }).join(" + ") || "…") + " + ?";
                    return;
                }
                const combo = this.pending.concat([k]).join("+");
                this.submit(combo);
            },
            submit: function (combo) {
                if (state.busy) return;
                const r = this.rounds[this.i];
                if (combo === r.ans) {
                    state.busy = true;
                    addScore(10);
                    $("#kd", stage).innerHTML = "✅ " + r.hint;
                    feedback("✅ Chính xác! " + r.why, "ok");
                    const self = this;
                    setTimeout(function () {
                        state.busy = false;
                        self.i++;
                        if (self.i >= self.rounds.length) {
                            progress(self.rounds.length, self.rounds.length);
                            window.removeEventListener("keydown", self.handler);
                            finish("Phù Thủy Phím Tắt!", "Bé vừa bấm đúng cả 8 tổ hợp phím bằng chính bàn tay mình. Luyện mỗi ngày 5 phút, tay bé sẽ nhanh hơn chuột!");
                        } else {
                            self.tries = 0;
                            self.render();
                        }
                    }, 700);
                } else {
                    this.tries++;
                    state.mistakes++;
                    $("#kd", stage).innerHTML = "❌ " + (combo.toUpperCase().replace(/\+/g, " + ")) + " không phải rồi";
                    if (this.tries >= 2) {
                        feedback("Gợi ý: dùng <b>" + r.hint + "</b>. " + r.why, "bad");
                        this.pending = [];
                    } else {
                        feedback("❌ Chưa đúng. Thử lại — nhớ giữ phím Ctrl rồi bấm chữ cái.", "bad");
                        this.pending = [];
                    }
                }
            }
        };

        /* =====================================================================
           BÀI 15 — THỢ XÂY CÂY  (engine: KÉO THẢ TẠO CÂY)
           ===================================================================== */
        const treeBuild = {
            TREE: {
                name: "Documents", path: "Documents", children: [
                    { name: "HocTap", path: "Documents/HocTap", children: [
                        { name: "TinHoc", path: "Documents/HocTap/TinHoc" },
                        { name: "Toan", path: "Documents/HocTap/Toan" }
                    ] },
                    { name: "GiaiTri", path: "Documents/GiaiTri", children: [
                        { name: "Nhac", path: "Documents/GiaiTri/Nhac" }
                    ] }
                ]
            },
            FOLDERS: [
                { name: "HocTap", parent: "Documents", why: "Môn học thuộc thư mục Documents." },
                { name: "GiaiTri", parent: "Documents", why: "Giải trí cũng nằm trong Documents." },
                { name: "TinHoc", parent: "Documents/HocTap", why: "Tin học là thư mục con của HocTap." },
                { name: "Toan", parent: "Documents/HocTap", why: "Toán là thư mục con của HocTap." },
                { name: "Nhac", parent: "Documents/GiaiTri", why: "Nhạc nằm bên trong GiaiTri." }
            ],
            FILES: [
                { name: "Bai1_TinHoc.txt", icon: "📄", path: "Documents/HocTap/TinHoc", why: "Bài tập Tin học → HocTap/TinHoc." },
                { name: "BaiTapScratch.sb3", icon: "🐱", path: "Documents/HocTap/TinHoc", why: "Bài tập lập trình → HocTap/TinHoc." },
                { name: "BaiGiai_Toan5.txt", icon: "➗", path: "Documents/HocTap/Toan", why: "Bài giải Toán → HocTap/Toan." },
                { name: "DeKiemTra_Toan.pdf", icon: "📕", path: "Documents/HocTap/Toan", why: "Đề kiểm tra Toán → HocTap/Toan." },
                { name: "NhacThieuNhi.mp3", icon: "🎵", path: "Documents/GiaiTri/Nhac", why: "Bài hát → GiaiTri/Nhac." },
                { name: "BuiPhan.mp3", icon: "🎵", path: "Documents/GiaiTri/Nhac", why: "Bài hát → GiaiTri/Nhac." }
            ],
            start: function () {
                setHeader("🌳", "Thợ Xây Cây Thư Mục", "Kéo thư mục lồng vào nhau, rồi xếp tệp vào đúng nhánh");
                state.maxPoints = 110;
                this.folders = {};
                this.files = {};
                this.sel = null;
                this.render();
            },
            total: function () { return this.FOLDERS.length + this.FILES.length; },
            doneCount: function () { return Object.keys(this.folders).length + Object.keys(this.files).length; },
            nodeEl: function (node) {
                const self = this;
                const el = document.createElement("div");
                el.className = "mgx-node";
                const folder = document.createElement("div");
                folder.className = "mgx-folder";
                folder.dataset.drop = node.path;
                folder.innerHTML = '<span class="ico">📁</span><span>' + node.name + '</span>';
                folder.onclick = function () {
                    if (!self.sel) return;
                    self.tryDrop(self.sel, node.path);
                };
                el.appendChild(folder);
                const kids = document.createElement("div");
                kids.className = "mgx-kids";
                (node.children || []).forEach(function (ch) {
                    if (self.folders[ch.path]) kids.appendChild(self.nodeEl(ch));
                });
                this.FILES.forEach(function (f) {
                    if (self.files[f.name] === node.path) {
                        kids.insertAdjacentHTML("beforeend", '<div class="mgx-leaf">' + f.icon + ' ' + f.name + '</div>');
                    }
                });
                el.appendChild(kids);
                return el;
            },
            render: function () {
                const self = this;
                progress(this.doneCount(), this.total());
                const phase = Object.keys(this.folders).length < this.FOLDERS.length ? 1 : 2;
                stage.innerHTML =
                    '<h2 class="round-title">' + (phase === 1 ? "Giai đoạn 1 — Xây khung thư mục" : "Giai đoạn 2 — Xếp tệp vào lá") + '</h2>' +
                    '<p class="round-sub">' + (phase === 1
                        ? "Kéo thẻ thư mục thả vào <b>thư mục cha</b> của nó. Thả đúng thì thư mục mọc ra ngay bên trong."
                        : "Kéo từng tệp thả vào đúng thư mục lá. Nghĩ xem tệp này thuộc môn gì / chủ đề gì.") + '</p>' +
                    '<div class="mgx-tree" id="tree"></div>' +
                    '<div class="mgx-tray" id="ttray"></div>';
                $("#tree", stage).appendChild(this.nodeEl(this.TREE));
                const tray = $("#ttray", stage);
                if (phase === 1) {
                    shuffle(this.FOLDERS).forEach(function (f) {
                        if (self.folders[f.parent + "/" + f.name]) return;
                        const chip = document.createElement("div");
                        chip.className = "mgx-chip";
                        chip.innerHTML = '<span class="ico">📁</span><span class="nm">' + f.name + '</span>';
                        chip.onclick = function () {
                            $$(".mgx-chip", tray).forEach(function (x) { x.classList.remove("sel"); });
                            chip.classList.add("sel");
                            self.sel = { kind: "folder", data: f };
                            feedback("Đã chọn thư mục <b>" + f.name + "</b>. Bấm vào thư mục cha của nó.", "hint");
                        };
                        dragify(chip, {
                            onTap: function () { chip.onclick(); },
                            onDrop: function (d) { self.tryDrop({ kind: "folder", data: f }, d.dataset.drop); }
                        });
                        tray.appendChild(chip);
                    });
                } else {
                    shuffle(this.FILES).forEach(function (f) {
                        if (self.files[f.name]) return;
                        const chip = document.createElement("div");
                        chip.className = "mgx-chip";
                        chip.innerHTML = '<span class="ico">' + f.icon + '</span><span class="nm">' + f.name + '</span>';
                        chip.onclick = function () {
                            $$(".mgx-chip", tray).forEach(function (x) { x.classList.remove("sel"); });
                            chip.classList.add("sel");
                            self.sel = { kind: "file", data: f };
                            feedback("Đã chọn tệp <b>" + f.name + "</b>. Bấm vào thư mục nó thuộc về.", "hint");
                        };
                        dragify(chip, {
                            onTap: function () { chip.onclick(); },
                            onDrop: function (d) { self.tryDrop({ kind: "file", data: f }, d.dataset.drop); }
                        });
                        tray.appendChild(chip);
                    });
                }
            },
            tryDrop: function (sel, path) {
                if (!sel) return;
                if (sel.kind === "folder") {
                    const f = sel.data;
                    if (f.parent === path) {
                        this.folders[path + "/" + f.name] = true;
                        addScore(10);
                        this.sel = null;
                        feedback("✅ " + f.why, "ok");
                        this.render();
                    } else {
                        state.mistakes++;
                        feedback("❌ <b>" + f.name + "</b> phải nằm bên trong <b>" + f.parent + "</b>.", "bad");
                    }
                } else {
                    const fl = sel.data;
                    if (fl.path === path) {
                        this.files[fl.name] = path;
                        addScore(10);
                        this.sel = null;
                        feedback("✅ " + fl.why, "ok");
                        this.render();
                    } else {
                        state.mistakes++;
                        feedback("❌ Chưa đúng chỗ! <b>" + fl.name + "</b> không thuộc thư mục này.", "bad");
                    }
                }
                if (this.doneCount() === this.total()) {
                    setTimeout(function () {
                        finish("Kiến Trúc Sư Thư Mục!", "Một cây thư mục tốt giống một tủ sách có nhãn: Documents › HocTap › TinHoc, Documents › GiaiTri › Nhac. Lần sau tìm tệp, bé chỉ cần đi đúng nhánh!");
                    }, 600);
                }
            }
        };

        /* =====================================================================
           BÀI 16 — HAI KHUNG CỬA SỔ  (engine: THAO TÁC TỆP THẬT)
           ===================================================================== */
        const twoPane = {
            tasks: [
                { q: "Sao <b>CHÉP</b> BaiHoc.txt sang USB (giữ nguyên tệp gốc)", check: function (s) { return s.usb.indexOf("BaiHoc.txt") >= 0 && s.hoc.indexOf("BaiHoc.txt") >= 0; }, why: "Copy giữ tệp gốc, chỉ tạo thêm một bản ở chỗ mới." },
                { q: "<b>DI CHUYỂN</b> GhiChu.txt sang USB (mất tệp ở chỗ cũ)", check: function (s) { return s.usb.indexOf("GhiChu.txt") >= 0 && s.hoc.indexOf("GhiChu.txt") < 0; }, why: "Cut = lấy đi rồi dán chỗ khác — tệp chỉ còn ở nơi mới." },
                { q: "<b>XÓA</b> tệp NhapNhap.txt (tệp này sẽ vào Thùng rác)", check: function (s) { return s.trash.indexOf("NhapNhap.txt") >= 0; }, why: "Xóa không mất hẳn: tệp được giữ trong Recycle Bin." },
                { q: "<b>KHÔI PHỤC</b> NhapNhap.txt từ Thùng rác về lại HocTap", check: function (s) { return s.hoc.indexOf("NhapNhap.txt") >= 0 && s.trash.indexOf("NhapNhap.txt") < 0; }, why: "Restore đưa tệp từ Thùng rác về đúng chỗ cũ." }
            ],
            start: function () {
                setHeader("📋", "Hai Khung Cửa Sổ", "Copy, Cut, Paste, Delete, Restore — thao tác tệp thật");
                state.maxPoints = 40;
                this.s = { hoc: ["BaiHoc.txt", "GhiChu.txt", "NhapNhap.txt"], usb: ["OnTap.txt"], trash: [] };
                this.sel = null;
                this.clip = null;
                this.i = 0;
                this.render();
                this.bind();
            },
            bind: function () {
                if (this._key) return;
                const self = this;
                this._key = function (e) {
                    const k = (e.key || "").toLowerCase();
                    if (e.ctrlKey && k === "c") { e.preventDefault(); self.act("copy"); }
                    else if (e.ctrlKey && k === "x") { e.preventDefault(); self.act("cut"); }
                    else if (e.ctrlKey && k === "v") { e.preventDefault(); self.act("paste"); }
                    else if (e.key === "Delete") { self.act("del"); }
                };
                window.addEventListener("keydown", this._key);
            },
            render: function () {
                const self = this;
                progress(this.i, this.tasks.length);
                state.busy = false;
                stage.innerHTML =
                    '<h2 class="round-title">Nhiệm vụ ' + (this.i + 1) + ' / ' + this.tasks.length + '</h2>' +
                    '<p class="round-sub">' + this.tasks[this.i].q + '</p>' +
                    '<div class="mgx-panes">' +
                    this.paneHtml("hoc", "📁 HocTap", this.s.hoc) +
                    this.paneHtml("usb", "🔌 USB", this.s.usb) +
                    this.paneHtml("trash", "🗑️ Recycle Bin", this.s.trash) +
                    '</div>' +
                    '<div class="mgx-actbar">' +
                    '<button class="mgx-ab" data-act="copy">📋 Copy <i>Ctrl+C</i></button>' +
                    '<button class="mgx-ab" data-act="cut">✂ Cut <i>Ctrl+X</i></button>' +
                    '<button class="mgx-ab" data-act="paste">📌 Paste <i>Ctrl+V</i></button>' +
                    '<button class="mgx-ab" data-act="del">🗑 Delete <i>Delete</i></button>' +
                    '<button class="mgx-ab" data-act="restore">♻ Restore</button>' +
                    '</div>' +
                    '<div class="mgx-clipnote">' + (this.clip ? (this.clip.mode === "copy" ? "📋 Đang giữ bản SAO: " : "✂ Đang giữ tệp để DI CHUYỂN: ") + '<b>' + this.clip.name + '</b> — bấm Paste vào khung muốn dán.' : 'Chưa có gì trong bộ nhớ tạm. Chọn một tệp rồi bấm Copy hoặc Cut.') + '</div>';
                $$(".mgx-file", stage).forEach(function (el) {
                    el.onclick = function () {
                        self.sel = { where: el.dataset.where, name: el.dataset.name };
                        feedback("Đã chọn <b>" + el.dataset.name + "</b>. Bây giờ bấm Copy/Cut/Delete hoặc nhấn phím tắt.", "hint");
                        $$(".mgx-file", stage).forEach(function (x) { x.classList.remove("sel"); });
                        el.classList.add("sel");
                    };
                });
                $$(".mgx-ab", stage).forEach(function (b) {
                    b.onclick = function () { self.act(b.dataset.act); };
                });
            },
            paneHtml: function (key, title, list) {
                return '<div class="mgx-pane"><h3>' + title + '</h3>' +
                    list.map(function (n) { return '<button class="mgx-file" data-where="' + key + '" data-name="' + n + '">📄 ' + n + '</button>'; }).join("") +
                    (list.length ? '' : '<span class="empty">(trống)</span>') + '</div>';
            },
            act: function (act) {
                if (state.busy) return;
                const s = this.s;
                const self = this;
                const list = function (k) { return s[k]; };
                if (act === "paste") {
                    if (!this.clip) { feedback("Chưa có gì để dán. Bấm Copy hoặc Cut trước đã!", "hint"); return; }
                    this.askPaste();
                    return;
                }
                if (!this.sel) {
                    feedback("Hãy bấm chọn một tệp trước.", "hint");
                    return;
                }
                const selList = list(this.sel.where);
                const idx = selList.indexOf(this.sel.name);
                if (idx < 0) { this.sel = null; return; }
                if (act === "copy" || act === "cut") {
                    this.clip = { mode: act, name: this.sel.name, from: this.sel.where };
                    if (act === "cut") {
                        selList.splice(idx, 1);
                        this.clip.removed = true;
                    }
                    feedback((act === "copy" ? "📋 Đã tạo bản sao trong bộ nhớ tạm: " : "✂ Đã cắt tệp: ") + "<b>" + this.clip.name + "</b>. Bây giờ chọn khung muốn dán rồi bấm Paste (Ctrl+V).", "hint");
                    this.sel = null;
                    this.render();
                } else if (act === "del") {
                    if (this.sel.where === "trash") { feedback("Tệp đang ở Thùng rác rồi!", "hint"); return; }
                    selList.splice(idx, 1);
                    s.trash.push(this.sel.name);
                    addScore(4);
                    feedback("🗑 Đã xóa <b>" + this.sel.name + "</b> — tệp vào Recycle Bin, chưa mất hẳn.", "ok");
                    this.sel = null;
                    this.afterAction();
                } else if (act === "restore") {
                    if (this.sel.where !== "trash") { feedback("Chỉ tệp trong Thùng rác mới Restore được.", "hint"); return; }
                    s.trash.splice(idx, 1);
                    s.hoc.push(this.sel.name);
                    addScore(4);
                    feedback("♻ Đã khôi phục <b>" + this.sel.name + "</b> về lại HocTap.", "ok");
                    this.sel = null;
                    this.afterAction();
                }
                void self;
            },
            askPaste: function () {
                const self = this;
                const clip = this.clip;
                const html = '<div class="mgx-pastebox"><p>Dán <b>' + clip.name + '</b> vào:</p>' +
                    '<button data-to="usb">🔌 USB</button><button data-to="hoc">📁 HocTap</button></div>';
                const box = $(".mgx-clipnote", stage);
                box.innerHTML = html;
                $$(".mgx-pastebox button", box).forEach(function (b) {
                    b.onclick = function () {
                        const to = b.dataset.to;
                        if (self.s[to].indexOf(clip.name) >= 0) {
                            feedback("Tệp này đã có trong khung đó rồi!", "hint");
                            return;
                        }
                        self.s[to].push(clip.name);
                        addScore(4);
                        feedback((clip.mode === "copy" ? "📋 Đã dán bản sao " : "✂ Đã dán tệp đã cắt ") + "<b>" + clip.name + "</b>.", "ok");
                        self.clip = null;
                        self.afterAction();
                    };
                });
            },
            afterAction: function () {
                const self = this;
                this.check();
                if (this.i >= this.tasks.length) return;
                this.render();
                void self;
            },
            check: function () {
                const t = this.tasks[this.i];
                if (!t || !t.check(this.s)) return;
                addScore(6);
                feedback("✅ " + t.why, "ok");
                this.i++;
                progress(this.i, this.tasks.length);
                if (this.i >= this.tasks.length) {
                    setTimeout(function () {
                        finish("Quản Gia Tệp Tin!", "Bé đã dùng đúng 4 lệnh: Copy (giữ bản gốc), Cut (di chuyển), Delete (vào Thùng rác), Restore (lấy lại). Nhớ: xóa vẫn cứu được, nhưng Cut thì không!");
                    }, 600);
                }
            }
        };

        /* =====================================================================
           BÀI 17 — LỌC SỐNG  (engine: GÕ ĐỂ LỌC DỮ LIỆU THẬT)
           ===================================================================== */
        const liveFilter = {
            files: ["Bai1.txt", "Bai2.txt", "Bai3.txt", "Bai10.txt", "BaiHoc.txt", "BaiTap.docx", "BaiGiang.pdf", "baihat.mp3", "anh1.jpg", "anh2.png", "anh3.jpg", "logo.png", "banner.png", "nhac.mp3", "video.mp4", "baocao.docx", "ghichu.txt", "dekiemtra.pdf", "TroChoi.exe", "BieuTuong.ico"],
            tasks: [
                { q: "Chỉ hiện các tệp <b>ảnh PNG</b>", why: "*.png = mọi tên tệp có đuôi .png.", test: function (n) { return /\.png$/i.test(n); } },
                { q: "Chỉ hiện các tệp <b>bắt đầu bằng chữ 'bai'</b> (mọi loại)", why: "bai* = mọi tệp có tên bắt đầu bằng 'bai'.", test: function (n) { return /^bai/i.test(n); } },
                { q: "Chỉ hiện <b>Bai1, Bai2, Bai3</b> — KHÔNG lấy Bai10.txt", why: "bai?.txt: dấu ? thay ĐÚNG MỘT ký tự, nên không khớp Bai10.", test: function (n) { return /^bai\d\.txt$/i.test(n); } },
                { q: "Chỉ hiện các tệp <b>âm thanh .mp3</b>", why: "*.mp3 lấy mọi tệp nhạc.", test: function (n) { return /\.mp3$/i.test(n); } },
                { q: "Chỉ hiện các tệp <b>tài liệu .pdf</b>", why: "*.pdf lấy mọi tệp PDF.", test: function (n) { return /\.pdf$/i.test(n); } }
            ],
            start: function () {
                setHeader("🔎", "Lọc Sống", "Gõ mẫu tìm kiếm — danh sách lọc ngay từng ký tự");
                state.maxPoints = 50;
                this.i = 0;
                this.render();
            },
            pat: function (name, pattern) {
                if (!pattern.trim()) return true;
                const re = new RegExp("^" + pattern.trim().toLowerCase()
                    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
                    .replace(/\*/g, ".*")
                    .replace(/\?/g, ".") + "$", "i");
                return re.test(name);
            },
            render: function () {
                const self = this;
                const t = this.tasks[this.i];
                progress(this.i, this.tasks.length);
                stage.innerHTML =
                    '<h2 class="round-title">Nhiệm vụ ' + (this.i + 1) + ' / ' + this.tasks.length + '</h2>' +
                    '<p class="round-sub">' + t.q + ' — dùng dấu <b>*</b> (nhiều ký tự) và <b>?</b> (một ký tự).</p>' +
                    '<div class="mgx-searchbar"><input id="sinput" placeholder="Gõ mẫu tìm kiếm, ví dụ: *.txt" autocomplete="off"><span id="scount"></span></div>' +
                    '<div class="mgx-filelist" id="flist"></div>';
                const input = $("#sinput", stage);
                setTimeout(function () { input.focus(); }, 60);
                input.oninput = function () {
                    const q = input.value;
                    const shown = self.files.filter(function (n) { return self.pat(n, q); });
                    $("#scount", stage).textContent = shown.length + " tệp";
                    $("#flist", stage).innerHTML = shown.map(function (n) {
                        return '<span class="mgx-fitem">📄 ' + n + '</span>';
                    }).join("") || '<span class="mgx-empty">Không có tệp nào khớp!</span>';
                    /* kiểm tra khi bé gõ xong (không rỗng) */
                    const want = self.files.filter(t.test);
                    if (q.trim() && shown.length === want.length && shown.every(function (n) { return want.indexOf(n) >= 0; })) {
                        self.pass();
                    }
                };
                input.focus();
                self.renderAll;
            },
            pass: function () {
                if (state.busy) return;
                state.busy = true;
                const t = this.tasks[this.i];
                addScore(10);
                feedback("✅ Chính xác! " + t.why, "ok");
                const self = this;
                setTimeout(function () {
                    self.i++;
                    state.busy = false;
                    if (self.i >= self.tasks.length) {
                        progress(self.tasks.length, self.tasks.length);
                        finish("Thám Tử Tệp Tin!", "Bé vừa điều khiển bộ lọc bằng dấu sao: * thay nhiều ký tự, ? thay đúng một ký tự. Thử mở File Explorer và gõ *.png xem sao!");
                    } else {
                        self.render();
                    }
                }, 800);
            }
        };

        /* =====================================================================
           BÀI 19 — MÊ CUNG SETTINGS  (engine: BẤM ĐƯỜNG ĐI TRONG UI GIẢ)
           ===================================================================== */
        const settingsHunt = {
            tiles: [
                { id: "system", icon: "🖥️", name: "System", items: ["Display", "Sound", "Notifications", "Power & sleep", "Storage", "About"] },
                { id: "devices", icon: "🖱️", name: "Devices", items: ["Bluetooth & other devices", "Printers & scanners", "Mouse", "Typing", "AutoPlay"] },
                { id: "network", icon: "🌐", name: "Network & Internet", items: ["Status", "Wi-Fi", "Ethernet", "VPN"] },
                { id: "personalization", icon: "🎨", name: "Personalization", items: ["Background", "Colors", "Themes", "Lock screen", "Taskbar"] },
                { id: "apps", icon: "📱", name: "Apps", items: ["Apps & features", "Default apps", "Startup"] },
                { id: "accounts", icon: "👤", name: "Accounts", items: ["Your info", "Email & accounts", "Sign-in options"] },
                { id: "time", icon: "🕒", name: "Time & Language", items: ["Date & time", "Region", "Language"] },
                { id: "gaming", icon: "🎮", name: "Gaming", items: ["Xbox Game Bar", "Captures"] },
                { id: "ease", icon: "♿", name: "Ease of Access", items: ["Narrator", "Magnifier", "High contrast"] },
                { id: "update", icon: "🛡️", name: "Update & Security", items: ["Windows Update", "Windows Security", "Backup", "Recovery"] },
                { id: "privacy", icon: "🔒", name: "Privacy", items: ["General", "Camera", "Microphone"] },
                { id: "search", icon: "🔎", name: "Search", items: ["Permissions", "Find My Device"] }
            ],
            prompts: [
                { q: "Xem tên máy và cấu hình (Device name, CPU, RAM)", tile: "system", item: "About", why: "System → About cho biết tên máy, CPU, RAM." },
                { q: "Đổi hình nền Desktop", tile: "personalization", item: "Background", why: "Personalization → Background là nơi đổi hình nền." },
                { q: "Bật chế độ nền tối (Dark Mode)", tile: "personalization", item: "Colors", why: "Dark/Light nằm trong Personalization → Colors." },
                { q: "Gỡ một phần mềm đã cài", tile: "apps", item: "Apps & features", why: "Apps → Apps & features: danh sách mọi ứng dụng và nút Uninstall." },
                { q: "Bật Bluetooth và kết nối tai nghe", tile: "devices", item: "Bluetooth & other devices", why: "Bluetooth nằm trong Devices." },
                { q: "Kiểm tra xem Windows đã cập nhật mới chưa", tile: "update", item: "Windows Update", why: "Update & Security → Windows Update." },
                { q: "Đổi múi giờ và bật tự động chỉnh giờ", tile: "time", item: "Date & time", why: "Time & Language → Date & time." },
                { q: "Tắt bớt ứng dụng tự khởi động cùng Windows", tile: "apps", item: "Startup", why: "Apps → Startup: xem và tắt ứng dụng khởi động cùng máy." }
            ],
            start: function () {
                setHeader("⚙️", "Mê Cung Settings", "Bấm đúng ô lớn, rồi bấm đúng mục con — đi đường đi thật");
                state.maxPoints = 80;
                this.i = 0;
                this.openTile = null;
                this.render();
            },
            render: function () {
                const self = this;
                const p = this.prompts[this.i];
                progress(this.i, this.prompts.length);
                state.busy = false;
                stage.innerHTML =
                    '<h2 class="round-title">Nhiệm vụ ' + (this.i + 1) + ' / ' + this.prompts.length + '</h2>' +
                    '<p class="round-sub">' + p.q + '</p>' +
                    '<div class="mgx-settings" id="settings"></div>' +
                    '<div class="mgx-subpanel" id="subpanel"></div>';
                const box = $("#settings", stage);
                this.tiles.forEach(function (t) {
                    const el = document.createElement("button");
                    el.className = "mgx-tile";
                    el.innerHTML = '<span class="ico">' + t.icon + '</span><span>' + t.name + '</span>';
                    el.onclick = function () {
                        if (state.busy) return;
                        if (t.id === p.tile) {
                            self.openTile = t.id;
                            feedback("➡️ Đã vào <b>" + t.name + "</b>. Bây giờ bấm đúng mục con ở dưới.", "hint");
                            self.showSub(t);
                        } else {
                            state.mistakes++;
                            el.classList.add("mgx-nope");
                            setTimeout(function () { el.classList.remove("mgx-nope"); }, 400);
                            feedback("❌ " + t.name + " không chứa cài đặt đó. Nghĩ xem nó thuộc nhóm nào.", "bad");
                        }
                    };
                    box.appendChild(el);
                });
            },
            showSub: function (t) {
                const self = this;
                const p = this.prompts[this.i];
                const sub = $("#subpanel", stage);
                sub.innerHTML = '<div class="mgx-subtitle">' + t.icon + ' ' + t.name + '</div>';
                t.items.forEach(function (it) {
                    const b = document.createElement("button");
                    b.className = "mgx-subitem";
                    b.textContent = it;
                    b.onclick = function () {
                        if (state.busy) return;
                        if (it === p.item) {
                            state.busy = true;
                            addScore(10);
                            b.classList.add("mgx-hit");
                            feedback("✅ Đúng đường! " + p.why, "ok");
                            setTimeout(function () {
                                self.i++;
                                if (self.i >= self.prompts.length) {
                                    progress(self.prompts.length, self.prompts.length);
                                    finish("Thám Tử Settings!", "Bé đã tìm đúng 8 trang cài đặt. Nhớ bản đồ này: System = máy tính, Personalization = giao diện, Apps = phần mềm, Update & Security = cập nhật và bảo vệ.");
                                } else self.render();
                            }, 800);
                        } else {
                            state.mistakes++;
                            b.classList.add("mgx-nope");
                            setTimeout(function () { b.classList.remove("mgx-nope"); }, 400);
                            feedback("❌ Mục <b>" + it + "</b> không phải. Đọc lại yêu cầu và chọn mục còn lại.", "bad");
                        }
                    };
                    sub.appendChild(b);
                });
            }
        };

        /* =====================================================================
           BÀI 20 — DỌN DESKTOP 60 GIÂY  (engine: KÉO THẢ + ĐỒNG HỒ)
           ===================================================================== */
        const tidyDesktop = {
            bins: [
                { id: "study", icon: "📚", label: "HocTap" },
                { id: "photo", icon: "🖼️", label: "AnhGiaDinh" },
                { id: "trash", icon: "🗑️", label: "Recycle Bin" }
            ],
            items: [
                { name: "BaiTap.txt", icon: "📄", cat: "study", why: "Bài tập → thư mục học tập." },
                { name: "DeCuong.docx", icon: "📝", cat: "study", why: "Đề cương → thư mục học tập." },
                { name: "Bai1_TinHoc.txt", icon: "📄", cat: "study", why: "Bài Tin học → thư mục học tập." },
                { name: "AnhTet.jpg", icon: "🖼️", cat: "photo", why: "Ảnh gia đình → thư mục ảnh." },
                { name: "AnhDiBien.png", icon: "🏖️", cat: "photo", why: "Ảnh kỷ niệm → thư mục ảnh." },
                { name: "GiaDinh.jpg", icon: "👨‍👩‍👧", cat: "photo", why: "Ảnh gia đình → thư mục ảnh." },
                { name: "NhapNhap.txt", icon: "🗑️", cat: "trash", why: "Tệp nháp, không cần nữa → Thùng rác." },
                { name: "Tam.txt", icon: "🗑️", cat: "trash", why: "Tệp tạm → Thùng rác." }
            ],
            start: function () {
                setHeader("🧹", "Dọn Desktop 60 Giây", "Kéo 8 biểu tượng rời rạc vào đúng thư mục trước khi hết giờ");
                state.maxPoints = 80;
                this.done = {};
                this.sel = null;
                this.render();
                const self = this;
                if (this.tm) this.tm.stop();
                this.tm = makeTimer($("#tidybar", stage), 60, function () {
                    finish("Hết giờ!", "Bé dọn được " + Object.keys(self.done).length + " / 8 biểu tượng. Thử lại để dọn nhanh hơn nhé!");
                });
            },
            render: function () {
                const self = this;
                progress(Object.keys(this.done).length, 8);
                stage.innerHTML =
                    '<h2 class="round-title">🧹 Desktop đang bừa bộn!</h2>' +
                    '<p class="round-sub">Kéo từng biểu tượng vào thư mục đúng, hoặc bấm biểu tượng rồi bấm thư mục.</p>' +
                    '<div class="mgx-timer"><div id="tidybar"></div></div>' +
                    '<div class="mgx-deskarea" id="deskarea"></div>' +
                    '<div class="mgx-bins" id="tbins"></div>';
                const area = $("#deskarea", stage);
                const pos = [[4, 8], [34, 4], [66, 10], [10, 46], [44, 40], [74, 52], [22, 72], [58, 74]];
                this.items.forEach(function (it, i) {
                    if (self.done[it.name]) return;
                    const el = document.createElement("div");
                    el.className = "mgx-deskicon";
                    el.style.left = pos[i][0] + "%";
                    el.style.top = pos[i][1] + "%";
                    el.innerHTML = '<span class="ico">' + it.icon + '</span><span>' + it.name + '</span>';
                    el.onclick = function () {
                        self.sel = it;
                        $$(".mgx-deskicon", area).forEach(function (x) { x.classList.remove("sel"); });
                        el.classList.add("sel");
                        feedback("Đã chọn <b>" + it.name + "</b>. Bấm vào thư mục phù hợp.", "hint");
                    };
                    dragify(el, {
                        onTap: function () { el.onclick(); },
                        onDrop: function (d) { self.drop(it, d.dataset.drop, d); }
                    });
                    area.appendChild(el);
                });
                const bins = $("#tbins", stage);
                this.bins.forEach(function (b) {
                    const el = document.createElement("div");
                    el.className = "mgx-bin";
                    el.dataset.drop = b.id;
                    el.innerHTML = '<span class="ico">' + b.icon + '</span><span>' + b.label + '</span><span class="cnt">0</span>';
                    el.onclick = function () {
                        if (self.sel) self.drop(self.sel, b.id, el);
                    };
                    bins.appendChild(el);
                });
                if (this.tm) {
                    /* vẽ lại thanh thời gian theo thời gian còn lại */
                }
            },
            drop: function (it, binId, binEl) {
                if (this.done[it.name]) return;
                if (it.cat === binId) {
                    this.done[it.name] = true;
                    addScore(10);
                    this.sel = null;
                    const cnt = $(".cnt", binEl);
                    cnt.textContent = String(parseInt(cnt.textContent, 10) + 1);
                    const iconEl = $$(".mgx-deskicon", stage).find(function (x) { return x.textContent.indexOf(it.name) >= 0; });
                    if (iconEl) iconEl.remove();
                    progress(Object.keys(this.done).length, 8);
                    feedback("✅ " + it.why, "ok");
                    if (Object.keys(this.done).length === 8) {
                        if (this.tm) this.tm.stop();
                        finish("Ngôi Nhà Ngăn Nắp!", "Desktop gọn gàng = tìm nhanh, học nhanh. Bé đã dùng đúng 3 thư mục: HocTap, AnhGiaDinh và Thùng rác cho tệp nháp!");
                    }
                } else {
                    state.mistakes++;
                    binEl.classList.add("mgx-nope");
                    setTimeout(function () { binEl.classList.remove("mgx-nope"); }, 420);
                    const b = this.bins.find(function (x) { return x.id === binId; });
                    feedback("❌ <b>" + it.name + "</b> không thuộc " + b.label + ".", "bad");
                }
            }
        };

        OUT.snapwin = snapWin;
        OUT.keysmash = keySmash;
        OUT.treebuild = treeBuild;
        OUT.twopane = twoPane;
        OUT.livefilter = liveFilter;
        OUT.settingshunt = settingsHunt;
        OUT.tidy20 = tidyDesktop;

        return OUT;
    };
})();
