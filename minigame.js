/* ============================================================
   MINI GAME — 5 trò chơi tương tác cho Bài 04–08
   Chọn game bằng ?game=mouse|classify|power|window|files
   ============================================================ */
(function () {
    "use strict";
    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const params = new URLSearchParams(location.search);
    const gameId = params.get("game") || "mouse";
    const stage = $("#stage");
    const feedbackEl = $("#feedback");

    const state = { score: 0, mistakes: 0, maxPoints: 100, busy: false };

    function setHeader(icon, title, sub) {
        $("#game-icon").textContent = icon;
        $("#game-title").textContent = title;
        $("#game-sub").textContent = sub;
    }
    function updateScore() {
        $("#game-score").textContent = state.score + " điểm";
    }
    function progress(done, total) {
        $("#mg-bar").style.width = total ? (done / total * 100) + "%" : "0%";
    }
    function feedback(text, kind) {
        feedbackEl.className = "mg-feedback" + (kind ? " " + kind : "");
        feedbackEl.innerHTML = text;
        if (window.MGfx) {
            if (kind === "ok") MGfx.sfx("ok");
            else if (kind === "bad") MGfx.sfx("bad");
        }
    }
    function addScore(points) {
        state.score += points;
        updateScore();
        if (window.MGfx) {
            const badge = $("#game-score");
            MGfx.sfx("pop");
            MGfx.floatAt(badge, "+" + points, "#ffd60a");
            MGfx.burstAt(badge, { n: 12, power: 3.6, size: 3 });
            badge.classList.remove("mgfx-bump");
            void badge.offsetWidth;
            badge.classList.add("mgfx-bump");
        }
    }
    function finish(title, text) {
        if (window.MGfx) { MGfx.sfx("win"); MGfx.confetti(); }
        const pct = state.maxPoints ? state.score / state.maxPoints : 0;
        $("#finish-stars").textContent = pct >= 0.9 ? "⭐⭐⭐" : pct >= 0.6 ? "⭐⭐" : "⭐";
        $("#finish-title").textContent = title || "Hoàn thành!";
        $("#finish-text").textContent = text || "";
        $("#finish-score").textContent = state.score + " điểm";
        $("#finish").classList.remove("hidden");
    }
    function resetGame() {
        state.score = 0;
        state.mistakes = 0;
        state.busy = false;
        updateScore();
        $("#finish").classList.add("hidden");
        progress(0, 1);
        GAME.start();
    }
    $("#reset-btn").onclick = resetGame;
    $("#finish-again").onclick = resetGame;

    /* =====================================================
       GAME 1 — CHUỘT & BÀN PHÍM (Bài 04)
       ===================================================== */
    const mouseGame = {
        maxPoints: 60,
        start: function () {
            setHeader("🖱️", "Chuột & Bàn phím", "Vượt 6 vòng: nháy, nháy đúp, nháy phải, kéo thả, cuộn, gõ phím");
            state.maxPoints = 60;
            this.round = 0;
            this.roundMistake = false;
            this.render();
        },
        next: function () {
            this.round++;
            this.roundMistake = false;
            if (this.round >= 6) {
                progress(6, 6);
                finish("Ninja Chuột Phím!", "Bé đã hoàn thành cả 6 thao tác chuột và bàn phím. Luyện thêm để nhanh hơn nữa nhé!");
                return;
            }
            this.render();
        },
        good: function (msg) {
            addScore(10);
            feedback("✅ " + msg, "ok");
            progress(this.round + 1, 6);
            const self = this;
            setTimeout(function () { self.next(); }, 650);
        },
        miss: function (msg) {
            if (!this.roundMistake) {
                this.roundMistake = true;
                state.mistakes++;
            }
            feedback("❌ " + msg, "bad");
        },
        render: function () {
            const r = this.round;
            progress(r, 6);
            stage.innerHTML = "";
            const title = document.createElement("h2");
            title.className = "round-title";
            const sub = document.createElement("p");
            sub.className = "round-sub";
            const arena = document.createElement("div");
            arena.className = "arena";
            stage.appendChild(title);
            stage.appendChild(sub);
            stage.appendChild(arena);
            const self = this;
            if (r === 0) {
                title.textContent = "Vòng 1 / 6 — Nháy chuột (Click)";
                sub.textContent = "Nháy MỘT lần vào quả bóng đỏ để chọn nó.";
                arena.innerHTML = `<div class="target" id="t1" title="Nháy vào tôi!"></div>`;
                $("#t1", arena).onclick = function () { self.good("Đúng rồi! Nháy một lần dùng để CHỌN một vật."); };
            } else if (r === 1) {
                title.textContent = "Vòng 2 / 6 — Nháy đúp (Double-click)";
                sub.textContent = "Nháy ĐÚP vào thư mục màu vàng để MỞ nó.";
                arena.innerHTML = `<div class="dc-folder" id="t2">HocTap</div>`;
                const folder = $("#t2", arena);
                folder.onclick = function () { self.miss("Đó mới là nháy một lần. Hãy nháy đúp thật nhanh (2 lần liên tiếp)."); };
                folder.ondblclick = function () { self.good("Chính xác! Nháy đúp dùng để MỞ tệp hoặc thư mục."); };
            } else if (r === 2) {
                title.textContent = "Vòng 3 / 6 — Nháy phải (Right-click)";
                sub.textContent = "Nháy PHẢI vào hộp quà, sau đó chọn 'Mở hộp quà' trong menu vừa hiện.";
                arena.innerHTML = `<div class="rc-card" id="t3"><span class="ico">🎁</span><span>Hộp quà bí mật</span></div>`;
                const card = $("#t3", arena);
                let menu = null;
                card.oncontextmenu = function (e) {
                    e.preventDefault();
                    if (menu) menu.remove();
                    const rect = arena.getBoundingClientRect();
                    menu = document.createElement("div");
                    menu.className = "rc-menu";
                    menu.style.left = Math.min(e.clientX - rect.left, rect.width - 160) + "px";
                    menu.style.top = (e.clientY - rect.top) + "px";
                    menu.innerHTML = `<button id="open-gift">📂 Mở hộp quà</button><button>✏️ Đổi tên</button><button>ℹ️ Properties</button>`;
                    arena.appendChild(menu);
                    $("#open-gift", menu).onclick = function () {
                        menu.remove();
                        self.good("Đúng! Nháy phải mở MENU NGỮ CẢNH với các lệnh phù hợp.");
                    };
                };
                card.onclick = function () { self.miss("Nháy trái chỉ chọn hộp quà. Hãy nháy PHẢI để mở menu ngữ cảnh."); };
            } else if (r === 3) {
                title.textContent = "Vòng 4 / 6 — Kéo thả (Drag & Drop)";
                sub.textContent = "Kéo ngôi sao ⭐ vào chiếc hộp xanh. (Hoặc bấm chọn sao rồi bấm vào hộp.)";
                arena.innerHTML = `<div class="drag-star" id="star" draggable="true">⭐</div><div class="drop-zone" id="drop">📦<span>Thả sao vào đây</span></div>`;
                const star = $("#star", arena);
                const drop = $("#drop", arena);
                let selected = false;
                star.addEventListener("dragstart", function (e) {
                    e.dataTransfer.setData("text/plain", "star");
                    star.classList.add("dragging");
                });
                star.addEventListener("dragend", function () { star.classList.remove("dragging"); });
                drop.addEventListener("dragover", function (e) { e.preventDefault(); drop.classList.add("over"); });
                drop.addEventListener("dragleave", function () { drop.classList.remove("over"); });
                drop.addEventListener("drop", function (e) {
                    e.preventDefault();
                    drop.classList.remove("over");
                    self.good("Tuyệt! Kéo thả giúp DI CHUYỂN đồ vật trong Windows.");
                });
                star.onclick = function () { selected = true; star.style.transform = "scale(1.15)"; feedback("Đã chọn ngôi sao. Bây giờ bấm vào chiếc hộp xanh.", "hint"); };
                drop.onclick = function () {
                    if (selected) self.good("Tuyệt! Bé vừa di chuyển ngôi sao bằng kéo thả.");
                    else self.miss("Hãy bấm vào ngôi sao trước, hoặc kéo nó bằng chuột.");
                };
            } else if (r === 4) {
                title.textContent = "Vòng 5 / 6 — Cuộn (Scroll)";
                sub.textContent = "Cuộn danh sách xuống dưới cùng và bấm nút 'NHIỆM VỤ BÍ MẬT'.";
                arena.innerHTML = `<div class="scroll-box" id="scroll">` +
                    Array.from({ length: 8 }).map((_, i) => `<div class="scroll-line">Dòng ${i + 1} — nội dung dài...</div>`).join("") +
                    `<button class="mg-btn primary" id="secret">🔓 NHIỆM VỤ BÍ MẬT</button></div>`;
                const box = $("#scroll", arena);
                box.onscroll = function () {
                    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 4) {
                        feedback("Bé đã cuộn tới cuối! Bấm nút bí mật để qua vòng.", "hint");
                    }
                };
                $("#secret", arena).onclick = function () { self.good("Đúng! Con lăn giúp CUỘN nội dung dài."); };
            } else {
                title.textContent = "Vòng 6 / 6 — Gõ phím";
                sub.textContent = "Gõ lại chính xác câu bên dưới rồi bấm KIỂM TRA (hoặc Enter).";
                arena.innerHTML = `<div style="width:100%;max-width:520px"><div class="typing-sentence">Toi la coder nhi</div><input class="typing-input" id="typein" placeholder="Gõ câu ở trên..." autocomplete="off"><div style="margin-top:10px;text-align:center"><button class="mg-btn primary" id="typego">✓ Kiểm tra</button></div></div>`;
                const input = $("#typein", arena);
                setTimeout(function () { input.focus(); }, 80);
                function check() {
                    const norm = s => s.trim().toLowerCase().replace(/\s+/g, " ");
                    if (norm(input.value) === "toi la coder nhi") {
                        self.good("Chính xác! Bé đã hoàn thành cả 6 vòng.");
                    } else {
                        self.miss("Chưa đúng. Hãy gõ đúng câu: Toi la coder nhi");
                        input.focus();
                    }
                }
                $("#typego", arena).onclick = check;
                input.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
            }
        }
    };

    /* =====================================================
       GAME 2 — PHÂN LOẠI HỆ ĐIỀU HÀNH / ỨNG DỤNG / WEBSITE
       ===================================================== */
    const classifyGame = {
        maxPoints: 150,
        items: [
            { label: "Windows 10", icon: "🪟", type: "os", why: "Windows 10 là hệ điều hành của Microsoft." },
            { label: "Android", icon: "🤖", type: "os", why: "Android là hệ điều hành cho điện thoại." },
            { label: "iOS", icon: "📱", type: "os", why: "iOS là hệ điều hành của iPhone." },
            { label: "Ubuntu", icon: "🐧", type: "os", why: "Ubuntu là một bản phân phối Linux — hệ điều hành." },
            { label: "macOS", icon: "🍎", type: "os", why: "macOS là hệ điều hành của Apple." },
            { label: "Paint", icon: "🎨", type: "app", why: "Paint là ứng dụng vẽ tranh trên Windows." },
            { label: "Microsoft Word", icon: "📘", type: "app", why: "Word là ứng dụng soạn thảo văn bản." },
            { label: "Calculator", icon: "🧮", type: "app", why: "Calculator là ứng dụng tính toán." },
            { label: "Notepad", icon: "📝", type: "app", why: "Notepad là ứng dụng ghi chú." },
            { label: "Minecraft", icon: "⛏️", type: "app", why: "Minecraft là một trò chơi — ứng dụng." },
            { label: "YouTube", icon: "▶️", type: "web", why: "YouTube là website xem video, cần trình duyệt." },
            { label: "Google", icon: "🔎", type: "web", why: "Google là website tìm kiếm." },
            { label: "Wikipedia", icon: "📚", type: "web", why: "Wikipedia là website bách khoa." },
            { label: "Facebook", icon: "👥", type: "web", why: "Facebook là website mạng xã hội." },
            { label: "GitHub", icon: "🐙", type: "web", why: "GitHub là website lưu trữ mã nguồn." }
        ],
        bins: [
            { type: "os", icon: "🏛️", label: "Hệ điều hành" },
            { type: "app", icon: "🧩", label: "Ứng dụng" },
            { type: "web", icon: "🌐", label: "Website" }
        ],
        start: function () {
            setHeader("🗂️", "Phân Loại", "Đưa 15 thẻ vào đúng 3 nhóm: Hệ điều hành, Ứng dụng, Website");
            state.maxPoints = 150;
            this.selected = null;
            this.placed = {};
            this.render();
        },
        render: function () {
            const self = this;
            const placedCount = Object.keys(this.placed).length;
            progress(placedCount, this.items.length);
            stage.innerHTML = `
                <h2 class="round-title">🧠 Bé hãy phân loại 15 thẻ</h2>
                <p class="round-sub">Bấm một thẻ rồi bấm vào nhóm phù hợp — hoặc kéo thả thẻ vào nhóm. Nhìn kỹ: hệ điều hành quản lý máy, ứng dụng làm một việc, website cần Internet.</p>
                <div class="bins">
                    ${this.bins.map(b => `<div class="bin" data-bin="${b.type}"><span class="b-ico">${b.icon}</span><h3>${b.label}</h3><div class="b-count">0 thẻ</div><div class="b-chips"></div></div>`).join("")}
                </div>
                <div class="item-tray" id="tray"></div>`;
            const tray = $("#tray", stage);
            this.items.forEach((item, i) => {
                const chip = document.createElement("div");
                chip.className = "item-chip" + (this.placed[item.label] ? " placed" : "");
                chip.draggable = true;
                chip.dataset.i = i;
                chip.innerHTML = `<span class="ico">${item.icon}</span><span>${item.label}</span>`;
                chip.onclick = function () {
                    $$(".item-chip", tray).forEach(x => x.classList.remove("selected"));
                    chip.classList.add("selected");
                    self.selected = item;
                    feedback("Đã chọn <b>" + item.label + "</b>. Bây giờ bấm vào nhóm phù hợp.", "hint");
                };
                chip.addEventListener("dragstart", function (e) {
                    self.selected = item;
                    e.dataTransfer.setData("text/plain", item.label);
                });
                tray.appendChild(chip);
            });
            $$(".bin", stage).forEach(bin => {
                const type = bin.dataset.bin;
                bin.addEventListener("dragover", function (e) { e.preventDefault(); bin.classList.add("over"); });
                bin.addEventListener("dragleave", function () { bin.classList.remove("over"); });
                bin.addEventListener("drop", function (e) {
                    e.preventDefault();
                    bin.classList.remove("over");
                    if (self.selected) self.check(self.selected, type, bin);
                });
                bin.addEventListener("click", function () {
                    if (self.selected) self.check(self.selected, type, bin);
                    else feedback("Hãy chọn một thẻ ở bên dưới trước.", "hint");
                });
            });
        },
        check: function (item, binType, binEl) {
            if (this.placed[item.label]) return;
            if (item.type === binType) {
                this.placed[item.label] = binType;
                addScore(10);
                const binLabel = this.bins.find(b => b.type === binType).label;
                const chips = $(".b-chips", binEl);
                chips.insertAdjacentHTML("beforeend", `<span class="chip">${item.icon} ${item.label}</span>`);
                $(".b-count", binEl).textContent = $$(".b-chips .chip", binEl).length + " thẻ";
                const chip = $$(".item-chip", stage).find(c => c.dataset.i === String(this.items.indexOf(item)));
                if (chip) chip.classList.add("placed");
                feedback("✅ Chính xác! <b>" + item.label + "</b> thuộc nhóm <b>" + binLabel + "</b>. " + item.why, "ok");
                this.selected = null;
                const count = Object.keys(this.placed).length;
                progress(count, this.items.length);
                if (count === this.items.length) {
                    setTimeout(function () {
                        finish("Nhà Phân Loại Xuất Sắc!", "Bé đã phân biệt chính xác hệ điều hành, ứng dụng và website. Hãy thử lại để đạt 150 điểm nhé!");
                    }, 700);
                }
            } else {
                state.mistakes++;
                binEl.classList.add("wrong");
                setTimeout(function () { binEl.classList.remove("wrong"); }, 400);
                const correctLabel = this.bins.find(b => b.type === item.type).label;
                feedback("❌ Chưa đúng. <b>" + item.label + "</b> thuộc nhóm <b>" + correctLabel + "</b>. " + item.why, "bad");
            }
        }
    };

    /* =====================================================
       GAME 3 — CHẾ ĐỘ NGUỒN (Bài 06)
       ===================================================== */
    const powerGame = {
        maxPoints: 80,
        scenarios: [
            { text: "Bé rời bàn 5 phút để uống nước, muốn quay lại làm tiếp đúng chỗ đang dở.", answer: "sleep", why: "Sleep giữ nguyên mọi ứng dụng và tiêu hao rất ít điện." },
            { text: "Hết giờ học, bé cất máy vào cặp và không dùng nữa trong hôm nay.", answer: "shutdown", why: "Shut down đóng mọi thứ và tắt nguồn hoàn toàn, an toàn để cất máy." },
            { text: "Bé vừa cài xong driver mới và Windows yêu cầu khởi động lại.", answer: "restart", why: "Restart áp dụng đầy đủ các thay đổi hệ thống và driver mới." },
            { text: "Bé phải ra khỏi phòng nhưng không muốn người khác đọc tài liệu đang mở.", answer: "lock", why: "Lock khóa màn hình ngay, mọi ứng dụng vẫn giữ nguyên nhưng cần PIN để vào." },
            { text: "Máy chạy rất chậm sau nhiều ngày không tắt, mở ứng dụng nào cũng chậm.", answer: "restart", why: "Restart dọn sạch RAM và làm mới các tiến trình — cách đơn giản hiệu quả nhất." },
            { text: "Laptop sắp hết pin, bé phải đi học cả buổi chiều và không mang theo sạc.", answer: "shutdown", why: "Shut down tiết kiệm pin tối đa khi không dùng máy trong thời gian dài." },
            { text: "Bé đang mở 5 tài liệu, cần ra ngoài 10 phút và muốn tiếp tục ngay khi về.", answer: "sleep", why: "Sleep giữ nguyên toàn bộ cửa sổ, đánh thức chỉ mất vài giây." },
            { text: "Một ứng dụng bị treo, bé đã End task nhưng hệ thống vẫn lỗi và không ổn định.", answer: "restart", why: "Khi hệ thống bất ổn, Restart là cách làm sạch an toàn trước khi thử lại." }
        ],
        options: [
            { id: "sleep", icon: "🌙", label: "Sleep" },
            { id: "restart", icon: "🔄", label: "Restart" },
            { id: "shutdown", icon: "⏻", label: "Shut down" },
            { id: "lock", icon: "🔒", label: "Lock" }
        ],
        start: function () {
            setHeader("⚡", "Chế Độ Nguồn", "Chọn Sleep / Restart / Shut down / Lock cho 8 tình huống");
            state.maxPoints = 80;
            this.index = 0;
            this.render();
        },
        render: function () {
            const self = this;
            const sc = this.scenarios[this.index];
            progress(this.index, this.scenarios.length);
            stage.innerHTML = `
                <h2 class="round-title">Tình huống ${this.index + 1} / ${this.scenarios.length}</h2>
                <p class="round-sub">Bé sẽ chọn chế độ nguồn nào của Windows 10?</p>
                <div class="scenario-card"><div class="q">💬 ${sc.text}</div></div>
                <div class="power-options">
                    ${this.options.map(o => `<button class="power-opt" data-opt="${o.id}"><span class="p-ico">${o.icon}</span>${o.label}</button>`).join("")}
                </div>
                <div id="power-explain"></div>`;
            $$(".power-opt", stage).forEach(btn => {
                btn.onclick = function () { self.answer(btn.dataset.opt, btn); };
            });
        },
        answer: function (choice, btn) {
            if (state.busy) return;
            state.busy = true;
            const sc = this.scenarios[this.index];
            const correct = sc.answer;
            $$(".power-opt", stage).forEach(b => {
                b.disabled = true;
                if (b.dataset.opt === correct) b.classList.add("correct");
            });
            if (choice === correct) {
                addScore(10);
                feedback("✅ Chính xác! " + sc.why, "ok");
            } else {
                state.mistakes++;
                btn.classList.add("wrong");
                feedback("❌ Chưa đúng. Đáp án đúng là <b>" + this.options.find(o => o.id === correct).label + "</b>. " + sc.why, "bad");
            }
            $("#power-explain", stage).innerHTML = `<div class="explain">💡 <b>Vì sao?</b> ${sc.why}</div>`;
            const self = this;
            setTimeout(function () {
                self.index++;
                state.busy = false;
                if (self.index >= self.scenarios.length) {
                    progress(8, 8);
                    finish("Bậc Thầy Nguồn Máy!", "Bé đã chọn đúng chế độ nguồn cho cả 8 tình huống. Hãy nhớ: Sleep – Restart – Shut down – Lock mỗi thứ có một mục đích riêng!");
                } else {
                    self.render();
                }
            }, 1500);
        }
    };

    /* =====================================================
       GAME 4 — ĐIỀU KHIỂN CỬA SỔ (Bài 07)
       ===================================================== */
    const windowGame = {
        maxPoints: 70,
        tasks: [
            { text: "Phóng to cửa sổ bằng nút □", expect: "max", hint: "Nút □ nằm giữa — và ✕ ở góc phải trên." },
            { text: "Khôi phục kích thước cũ (bấm □ lần nữa)", expect: "restore", hint: "Khi đang phóng to, nút □ đổi thành nút khôi phục." },
            { text: "Thu nhỏ cửa sổ bằng nút —", expect: "min", hint: "Nút — nằm bên trái nút □." },
            { text: "Mở lại cửa sổ từ thanh Taskbar", expect: "taskbar", hint: "Bấm nút Notepad trên thanh đen dưới cùng." },
            { text: "Kéo cửa sổ vào nửa TRÁI màn hình", expect: "snap-left", hint: "Giữ thanh tiêu đề và kéo sang sát mép trái." },
            { text: "Kéo cửa sổ vào nửa PHẢI màn hình", expect: "snap-right", hint: "Giữ thanh tiêu đề và kéo sang sát mép phải." },
            { text: "Đóng cửa sổ bằng nút ✕", expect: "close", hint: "Nút ✕ đỏ ở góc phải trên." }
        ],
        start: function () {
            setHeader("🪟", "Điều Khiển Cửa Sổ", "Làm đúng 7 nhiệm vụ: phóng to, khôi phục, thu nhỏ, mở lại, snap trái/phải, đóng");
            state.maxPoints = 70;
            this.index = 0;
            this.winState = "normal";
            this.render();
        },
        render: function () {
            const self = this;
            this.locked = false;
            progress(this.index, this.tasks.length);
            stage.innerHTML = `
                <h2 class="round-title">Nhiệm vụ ${this.index + 1} / ${this.tasks.length}</h2>
                <p class="round-sub" id="win-task">${this.tasks[this.index].text}</p>
                <div class="window-stage" id="win-stage">
                    <div class="fake-win" id="fake-win">
                        <div class="fake-title" id="fake-title"><span>📝 BaiHoc.txt — Notepad</span>
                            <div class="fake-controls">
                                <button data-fc="min" title="Thu nhỏ">—</button>
                                <button data-fc="max" title="Phóng to / Khôi phục">□</button>
                                <button data-fc="close" class="fc-close" title="Đóng">✕</button>
                            </div>
                        </div>
                        <div class="fake-body">Đây là cửa sổ giả lập. Hãy dùng chuột thực hiện nhiệm vụ được yêu cầu ở trên.</div>
                    </div>
                    <div class="fake-taskbar"><button id="taskbar-win">📝 BaiHoc.txt</button></div>
                </div>`;
            const win = $("#fake-win", stage);
            const stageEl = $("#win-stage", stage);
            const title = $("#fake-title", stage);
            // Khôi phục trạng thái cửa sổ sau mỗi lần render nhiệm vụ
            if (this.winState === "max") win.classList.add("maxed");
            if (this.winState === "snap-left") win.classList.add("snap-left");
            if (this.winState === "snap-right") win.classList.add("snap-right");
            if (this.winState === "min") win.style.display = "none";
            $$("[data-fc]", stage).forEach(btn => {
                btn.onclick = function (e) {
                    e.stopPropagation();
                    const act = btn.dataset.fc;
                    if (act === "min") {
                        win.style.display = "none";
                        self.winState = "min";
                        self.check("min");
                    } else if (act === "close") {
                        self.check("close");
                        if (self.tasks[self.index] && self.tasks[self.index].expect === "close") {
                            win.style.display = "none";
                        } else {
                            setTimeout(function () { win.style.display = "flex"; }, 400);
                            self.winState = "normal";
                        }
                    } else if (act === "max") {
                        if (win.classList.contains("maxed")) {
                            win.classList.remove("maxed");
                            self.winState = "normal";
                            self.check("restore");
                        } else {
                            win.classList.remove("snap-left", "snap-right");
                            win.classList.add("maxed");
                            self.winState = "max";
                            self.check("max");
                        }
                    }
                };
            });
            $("#taskbar-win", stage).onclick = function () {
                win.style.display = "flex";
                if (self.winState === "min") self.winState = "normal";
                self.check("taskbar");
            };
            let drag = null;
            title.addEventListener("pointerdown", function (e) {
                if (e.target.closest("button")) return;
                drag = { ox: e.clientX, oy: e.clientY, rect: win.getBoundingClientRect(), stageRect: stageEl.getBoundingClientRect() };
                try { title.setPointerCapture(e.pointerId); } catch (err) { /* bỏ qua nếu pointer ảo */ }
                document.addEventListener("pointermove", onDragMove);
                document.addEventListener("pointerup", onDragUp);
            });
            function onDragMove(e) {
                if (!drag) return;
                if (win.classList.contains("maxed")) return;
                const dx = e.clientX - drag.ox;
                const dy = e.clientY - drag.oy;
                if (win.classList.contains("snap-left") || win.classList.contains("snap-right")) return;
                win.style.transform = "none";
                win.style.left = Math.max(0, Math.min(drag.rect.left - drag.stageRect.left + dx, drag.stageRect.width - 120)) + "px";
                win.style.top = Math.max(0, Math.min(drag.rect.top - drag.stageRect.top + dy, drag.stageRect.height - 80)) + "px";
            }
            function onDragUp(e) {
                document.removeEventListener("pointermove", onDragMove);
                document.removeEventListener("pointerup", onDragUp);
                if (!drag) return;
                const stageRect = drag.stageRect;
                const x = e.clientX - stageRect.left;
                drag = null;
                if (win.classList.contains("maxed")) return;
                if (x < stageRect.width * 0.22) {
                    win.classList.remove("snap-right");
                    win.classList.add("snap-left");
                    win.style.left = "0px"; win.style.top = "0px"; win.style.transform = "none";
                    self.winState = "snap-left";
                    self.check("snap-left");
                } else if (x > stageRect.width * 0.78) {
                    win.classList.remove("snap-left");
                    win.classList.add("snap-right");
                    win.style.left = "50%"; win.style.top = "0px"; win.style.transform = "none";
                    self.winState = "snap-right";
                    self.check("snap-right");
                }
            }
        },
        check: function (action) {
            if (this.locked) return;   /* đang chuyển sang nhiệm vụ mới thì bỏ qua thao tác */
            const task = this.tasks[this.index];
            if (!task) return;
            if (action === task.expect) {
                this.locked = true;
                addScore(10);
                feedback("✅ Chính xác! " + task.text.replace(/ bằng nút .*/, "") + " thành công.", "ok");
                this.index++;
                progress(this.index, this.tasks.length);
                const self = this;
                if (this.index >= this.tasks.length) {
                    setTimeout(function () { finish("Ảo Thuật Gia Cửa Sổ!", "Bé đã làm chủ phóng to, khôi phục, thu nhỏ, mở lại, snap trái/phải và đóng cửa sổ!"); }, 450);
                } else {
                    setTimeout(function () { self.render(); }, 550);
                }
            } else if (action === "min" && task.expect !== "min") {
                feedback("Cửa sổ đã thu nhỏ. Nhiệm vụ hiện tại: " + task.text, "hint");
            } else {
                feedback("❌ Chưa đúng nhiệm vụ. Yêu cầu: <b>" + task.text + "</b>. Gợi ý: " + task.hint, "bad");
            }
        }
    };

    /* =====================================================
       GAME 5 — ĐỊNH DẠNG TỆP (Bài 08)
       ===================================================== */
    const filesGame = {
        maxPoints: 100,
        items: [
            { name: "BaiHoc.txt", icon: "📄", cat: "text", why: ".txt là văn bản thuần, mở bằng Notepad." },
            { name: "BaoCao.pdf", icon: "📕", cat: "text", why: ".pdf là tài liệu, mở bằng Edge hoặc Adobe Reader." },
            { name: "TrangWeb.html", icon: "🌐", cat: "text", why: ".html là trang web, mở bằng trình duyệt." },
            { name: "AnhKyNiem.jpg", icon: "🖼️", cat: "image", why: ".jpg là hình ảnh, mở bằng Photos hoặc Paint." },
            { name: "Logo.png", icon: "🖼️", cat: "image", why: ".png là hình ảnh có thể có nền trong suốt." },
            { name: "BieuTuong.png", icon: "🖼️", cat: "image", why: ".png là hình ảnh, phù hợp làm biểu tượng." },
            { name: "BaiHat.mp3", icon: "🎵", cat: "media", why: ".mp3 là âm thanh, mở bằng Media Player." },
            { name: "PhimHoathinh.mp4", icon: "🎬", cat: "media", why: ".mp4 là video, mở bằng Movies & TV." },
            { name: "Game.exe", icon: "⚙️", cat: "program", why: ".exe là chương trình chạy trên Windows — cần cẩn thận nguồn gốc." },
            { name: "UngDung.msi", icon: "📦", cat: "program", why: ".msi là bộ cài đặt phần mềm trên Windows." }
        ],
        bins: [
            { cat: "text", icon: "📄", label: "Văn bản" },
            { cat: "image", icon: "🖼️", label: "Hình ảnh" },
            { cat: "media", icon: "🎬", label: "Âm thanh & Video" },
            { cat: "program", icon: "⚙️", label: "Chương trình" }
        ],
        start: function () {
            setHeader("📁", "Định Dạng Tệp", "Đưa 10 tệp vào đúng nhóm dựa trên phần mở rộng");
            state.maxPoints = 100;
            this.selected = null;
            this.placed = {};
            this.render();
        },
        render: function () {
            const self = this;
            progress(Object.keys(this.placed).length, this.items.length);
            stage.innerHTML = `
                <h2 class="round-title">🗂️ Nhìn đuôi tệp — đoán loại dữ liệu</h2>
                <p class="round-sub">Bấm một tệp rồi bấm vào nhóm phù hợp, hoặc kéo thả. Mẹo: phần sau dấu chấm (.txt, .jpg, .mp3, .exe) chính là manh mối!</p>
                <div class="bins">
                    ${this.bins.map(b => `<div class="bin" data-bin="${b.cat}"><span class="b-ico">${b.icon}</span><h3>${b.label}</h3><div class="b-count">0 tệp</div><div class="b-chips"></div></div>`).join("")}
                </div>
                <div class="item-tray" id="tray"></div>`;
            const tray = $("#tray", stage);
            this.items.forEach(item => {
                const chip = document.createElement("div");
                chip.className = "item-chip" + (this.placed[item.name] ? " placed" : "");
                chip.draggable = true;
                chip.dataset.name = item.name;
                chip.innerHTML = `<span class="ico">${item.icon}</span><span>${item.name}</span>`;
                chip.onclick = function () {
                    $$(".item-chip", tray).forEach(x => x.classList.remove("selected"));
                    chip.classList.add("selected");
                    self.selected = item;
                    feedback("Đã chọn <b>" + item.name + "</b>. Bấm vào nhóm phù hợp.", "hint");
                };
                chip.addEventListener("dragstart", function (e) {
                    self.selected = item;
                    e.dataTransfer.setData("text/plain", item.name);
                });
                tray.appendChild(chip);
            });
            $$(".bin", stage).forEach(bin => {
                const cat = bin.dataset.bin;
                bin.addEventListener("dragover", function (e) { e.preventDefault(); bin.classList.add("over"); });
                bin.addEventListener("dragleave", function () { bin.classList.remove("over"); });
                bin.addEventListener("drop", function (e) {
                    e.preventDefault();
                    bin.classList.remove("over");
                    if (self.selected) self.check(self.selected, cat, bin);
                });
                bin.addEventListener("click", function () {
                    if (self.selected) self.check(self.selected, cat, bin);
                    else feedback("Hãy chọn một tệp ở bên dưới trước.", "hint");
                });
            });
        },
        check: function (item, cat, binEl) {
            if (this.placed[item.name]) return;
            const binLabel = this.bins.find(b => b.cat === cat).label;
            if (item.cat === cat) {
                this.placed[item.name] = cat;
                addScore(10);
                $(".b-chips", binEl).insertAdjacentHTML("beforeend", `<span class="chip">${item.icon} ${item.name}</span>`);
                $(".b-count", binEl).textContent = $$(".b-chips .chip", binEl).length + " tệp";
                const chip = $$(".item-chip", stage).find(c => c.dataset.name === item.name);
                if (chip) chip.classList.add("placed");
                feedback("✅ Chính xác! <b>" + item.name + "</b> thuộc nhóm <b>" + binLabel + "</b>. " + item.why, "ok");
                this.selected = null;
                const count = Object.keys(this.placed).length;
                progress(count, this.items.length);
                if (count === this.items.length) {
                    setTimeout(function () {
                        finish("Nhà Sưu Tầm Tệp Tin!", "Bé đã nhận diện đúng cả 10 định dạng tệp. Hãy nhớ: đuôi tệp cho biết loại dữ liệu và ứng dụng mở nó!");
                    }, 650);
                }
            } else {
                state.mistakes++;
                binEl.classList.add("wrong");
                setTimeout(function () { binEl.classList.remove("wrong"); }, 400);
                const correctLabel = this.bins.find(b => b.cat === item.cat).label;
                feedback("❌ Chưa đúng. <b>" + item.name + "</b> thuộc nhóm <b>" + correctLabel + "</b>. " + item.why, "bad");
            }
        }
    };

    /* =====================================================
       GAME 6 — TÌNH HUỐNG AN TOÀN SỐ (Bài 09)
       ===================================================== */
    const safetyGame = {
        maxPoints: 100,
        scenarios: [
            { text: "Dùng một mật khẩu giống nhau cho tất cả các trang web.", ans: "khong", why: "Mỗi trang cần một mật khẩu riêng: nếu một trang bị lộ, các trang khác vẫn an toàn." },
            { text: "Kiểm tra địa chỉ có https:// và đúng tên miền trước khi đăng nhập.", ans: "nen", why: "HTTPS mã hóa dữ liệu; kiểm tra tên miền giúp tránh trang giả mạo." },
            { text: "Nhập mã OTP vào trang web vừa nhận được qua tin nhắn.", ans: "khong", why: "OTP là bí mật tuyệt đối. Không trang thật nào yêu cầu bé đọc OTP qua tin nhắn." },
            { text: "Người lạ nhắn tin hỏi địa chỉ nhà và trường học của em.", ans: "hoi", why: "Không trả lời, chặn người đó và báo ngay cho bố mẹ — thông tin vị trí rất nguy hiểm." },
            { text: "Bấm vào quảng cáo “Trúng iPhone 15, chỉ còn 2 phút!”.", ans: "khong", why: "Quà quá lớn + ép thời gian là dấu hiệu lừa đảo điển hình." },
            { text: "Đóng tab cảnh báo “Máy bạn bị virus” và báo bố mẹ kiểm tra.", ans: "nen", why: "Đóng tab ngăn link độc; người lớn sẽ kiểm tra bằng công cụ bảo mật thật." },
            { text: "Chia sẻ ảnh thẻ học sinh lên một nhóm công khai.", ans: "khong", why: "Ảnh thẻ chứa họ tên, trường, lớp — không nên công khai." },
            { text: "Mở tệp .exe đính kèm từ email của người lạ.", ans: "khong", why: "Tệp .exe có thể là mã độc. Không mở tệp từ nguồn không tin cậy." },
            { text: "Khi bị bắt nạt trên mạng: lưu bằng chứng và kể với bố mẹ.", ans: "nen", why: "Lưu bằng chứng giúp người lớn xử lý; im lặng làm tình hình tệ hơn." },
            { text: "Một người quen qua mạng rủ em đi gặp riêng.", ans: "hoi", why: "Từ chối, không đi một mình và báo bố mẹ trước khi làm bất cứ điều gì." }
        ],
        options: [
            { id: "nen", icon: "✅", label: "Nên làm", cls: "s-nen" },
            { id: "khong", icon: "🚫", label: "Không nên", cls: "s-khong" },
            { id: "hoi", icon: "🙋", label: "Hỏi người lớn", cls: "s-hoi" }
        ],
        start: function () {
            setHeader("🛡️", "Tình Huống An Toàn", "Chọn cách xử lý đúng cho 10 tình huống trên mạng");
            state.maxPoints = 100;
            this.index = 0;
            this.render();
        },
        render: function () {
            const self = this;
            const sc = this.scenarios[this.index];
            progress(this.index, this.scenarios.length);
            stage.innerHTML = `
                <h2 class="round-title">Tình huống ${this.index + 1} / ${this.scenarios.length}</h2>
                <p class="round-sub">Nếu gặp tình huống này, em sẽ chọn cách nào?</p>
                <div class="scenario-card"><div class="q">💬 ${sc.text}</div></div>
                <div class="safety-options">
                    ${this.options.map(o => `<button class="safety-opt ${o.cls}" data-safety="${o.id}"><span class="s-ico">${o.icon}</span>${o.label}</button>`).join("")}
                </div>
                <div id="safety-explain"></div>
                <div class="safety-reminder">💡 Khi phân vân, hãy nhớ: <b>DỪNG</b> → <b>SUY NGHĨ</b> → <b>HỎI</b> người lớn → <b>BÁO</b> nếu đã lỡ bấm.</div>`;
            $$(".safety-opt", stage).forEach(btn => {
                btn.onclick = function () { self.answer(btn.dataset.safety, btn); };
            });
        },
        answer: function (choice, btn) {
            if (state.busy) return;
            state.busy = true;
            const sc = this.scenarios[this.index];
            $$(".safety-opt", stage).forEach(b => {
                b.disabled = true;
                if (b.dataset.safety === sc.ans) b.classList.add("correct");
            });
            if (choice === sc.ans) {
                addScore(10);
                feedback("✅ Chính xác! " + sc.why, "ok");
            } else {
                state.mistakes++;
                btn.classList.add("wrong");
                feedback("❌ Chưa đúng. " + sc.why, "bad");
            }
            $("#safety-explain", stage).innerHTML = `<div class="explain">💡 <b>Vì sao?</b> ${sc.why}</div>`;
            const self = this;
            setTimeout(function () {
                self.index++;
                state.busy = false;
                if (self.index >= self.scenarios.length) {
                    progress(10, 10);
                    finish("Hiệp Sĩ An Toàn Mạng!", "Bé đã xử lý đúng cả 10 tình huống. Hãy nhớ: DỪNG – SUY NGHĨ – HỎI – BÁO khi gặp điều bất thường!");
                } else {
                    self.render();
                }
            }, 1600);
        }
    };

    /* =====================================================
       GAME 7 — BẢN ĐỒ MÁY TÍNH: 4 LỚP HỆ THỐNG (Bài 10)
       ===================================================== */
    const mapGame = {
        maxPoints: 120,
        items: [
            { name: "CPU Intel Core i5", icon: "🧠", cat: "hw", why: "CPU là bộ xử lý — phần cứng." },
            { name: "RAM 8 GB", icon: "⚡", cat: "hw", why: "RAM là bộ nhớ tạm — phần cứng." },
            { name: "Ổ cứng SSD 512 GB", icon: "💾", cat: "hw", why: "SSD là thiết bị lưu trữ — phần cứng." },
            { name: "Windows 10 Home", icon: "🪟", cat: "os", why: "Windows 10 là hệ điều hành." },
            { name: "Ubuntu Linux", icon: "🐧", cat: "os", why: "Ubuntu là hệ điều hành mã nguồn mở." },
            { name: "Android 14", icon: "🤖", cat: "os", why: "Android là hệ điều hành cho điện thoại." },
            { name: "Notepad", icon: "📝", cat: "app", why: "Notepad là ứng dụng ghi chú." },
            { name: "Microsoft Edge", icon: "🌐", cat: "app", why: "Edge là ứng dụng trình duyệt." },
            { name: "Paint", icon: "🎨", cat: "app", why: "Paint là ứng dụng vẽ." },
            { name: "BaiHoc.txt", icon: "📄", cat: "data", why: ".txt là tệp dữ liệu văn bản." },
            { name: "AnhKyNiem.png", icon: "🖼️", cat: "data", why: ".png là tệp dữ liệu hình ảnh." },
            { name: "BaiHat.mp3", icon: "🎵", cat: "data", why: ".mp3 là tệp dữ liệu âm thanh." }
        ],
        bins: [
            { cat: "hw", icon: "🔩", label: "Phần cứng" },
            { cat: "os", icon: "🏛️", label: "Hệ điều hành" },
            { cat: "app", icon: "🧩", label: "Ứng dụng" },
            { cat: "data", icon: "📂", label: "Dữ liệu" }
        ],
        start: function () {
            setHeader("🗺️", "Bản Đồ Máy Tính", "Xếp 12 thành phần vào đúng 4 lớp của hệ thống");
            state.maxPoints = 120;
            this.selected = null;
            this.placed = {};
            this.render();
        },
        render: function () {
            const self = this;
            progress(Object.keys(this.placed).length, this.items.length);
            stage.innerHTML = `
                <h2 class="round-title">🧭 Bốn lớp của hệ thống máy tính</h2>
                <p class="round-sub">Bấm một thẻ rồi bấm vào lớp phù hợp, hoặc kéo thả. Nhớ thứ tự: Phần cứng → Hệ điều hành → Ứng dụng → Dữ liệu.</p>
                <div class="bins">
                    ${this.bins.map(b => `<div class="bin" data-bin="${b.cat}"><span class="b-ico">${b.icon}</span><h3>${b.label}</h3><div class="b-count">0 mục</div><div class="b-chips"></div></div>`).join("")}
                </div>
                <div class="item-tray" id="tray"></div>`;
            const tray = $("#tray", stage);
            this.items.forEach(item => {
                const chip = document.createElement("div");
                chip.className = "item-chip" + (this.placed[item.name] ? " placed" : "");
                chip.draggable = true;
                chip.dataset.name = item.name;
                chip.innerHTML = `<span class="ico">${item.icon}</span><span>${item.name}</span>`;
                chip.onclick = function () {
                    $$(".item-chip", tray).forEach(x => x.classList.remove("selected"));
                    chip.classList.add("selected");
                    self.selected = item;
                    feedback("Đã chọn <b>" + item.name + "</b>. Bấm vào lớp phù hợp.", "hint");
                };
                chip.addEventListener("dragstart", function (e) {
                    self.selected = item;
                    e.dataTransfer.setData("text/plain", item.name);
                });
                tray.appendChild(chip);
            });
            $$(".bin", stage).forEach(bin => {
                const cat = bin.dataset.bin;
                bin.addEventListener("dragover", function (e) { e.preventDefault(); bin.classList.add("over"); });
                bin.addEventListener("dragleave", function () { bin.classList.remove("over"); });
                bin.addEventListener("drop", function (e) {
                    e.preventDefault();
                    bin.classList.remove("over");
                    if (self.selected) self.check(self.selected, cat, bin);
                });
                bin.addEventListener("click", function () {
                    if (self.selected) self.check(self.selected, cat, bin);
                    else feedback("Hãy chọn một thẻ ở bên dưới trước.", "hint");
                });
            });
        },
        check: function (item, cat, binEl) {
            if (this.placed[item.name]) return;
            const binLabel = this.bins.find(b => b.cat === cat).label;
            if (item.cat === cat) {
                this.placed[item.name] = cat;
                addScore(10);
                $(".b-chips", binEl).insertAdjacentHTML("beforeend", `<span class="chip">${item.icon} ${item.name}</span>`);
                $(".b-count", binEl).textContent = $$(".b-chips .chip", binEl).length + " mục";
                const chip = $$(".item-chip", stage).find(c => c.dataset.name === item.name);
                if (chip) chip.classList.add("placed");
                feedback("✅ Chính xác! <b>" + item.name + "</b> thuộc lớp <b>" + binLabel + "</b>. " + item.why, "ok");
                this.selected = null;
                const count = Object.keys(this.placed).length;
                progress(count, this.items.length);
                if (count === this.items.length) {
                    setTimeout(function () {
                        finish("Bậc Thầy Bản Đồ Máy Tính!", "Bé đã xếp đúng cả 12 thành phần vào 4 lớp. Bây giờ hãy vẽ bản đồ của chính máy em và thuyết trình 3 phút!");
                    }, 650);
                }
            } else {
                state.mistakes++;
                binEl.classList.add("wrong");
                setTimeout(function () { binEl.classList.remove("wrong"); }, 400);
                const correctLabel = this.bins.find(b => b.cat === item.cat).label;
                feedback("❌ Chưa đúng. <b>" + item.name + "</b> thuộc lớp <b>" + correctLabel + "</b>. " + item.why, "bad");
            }
        }
    };

    /* =====================================================
       KHỞI ĐỘNG
       ===================================================== */
    /* =====================================================
       GAME 8 — DESKTOP, START MENU HAY TASKBAR? (Bài 11)
       ===================================================== */
    const desktopGame = {
        maxPoints: 120,
        items: [
            { name: "Hình nền (Background)", icon: "🖼️", cat: "desktop", why: "Hình nền phủ lên mặt bàn Desktop; đổi bằng nháy phải → Personalize." },
            { name: "Thư mục BaiTap_Win10", icon: "📁", cat: "desktop", why: "Thư mục do bé tự tạo nằm trên Desktop — nháy đúp để mở." },
            { name: "Recycle Bin", icon: "🗑️", cat: "desktop", why: "Recycle Bin là biểu tượng hệ thống trên Desktop, chứa tệp đã xóa." },
            { name: "Lối tắt có mũi tên ↗", icon: "🔗", cat: "desktop", why: "Lối tắt (shortcut) đặt trên Desktop để mở nhanh thứ ở nơi khác." },
            { name: "Danh sách ứng dụng A → Z", icon: "🔤", cat: "start", why: "Start Menu liệt kê toàn bộ ứng dụng trong máy theo thứ tự chữ cái." },
            { name: "Ô tìm kiếm ứng dụng", icon: "🔍", cat: "start", why: "Ô tìm kiếm nằm trong Start Menu: gõ vài chữ là ra ứng dụng." },
            { name: "Nút nguồn Sleep / Shut down", icon: "⏻", cat: "start", why: "Nút nguồn nằm trong Start Menu (cột trái), không phải trên Taskbar." },
            { name: "Ô ghim (Tiles) màu sắc", icon: "🟦", cat: "start", why: "Ô ghim để mở nhanh ứng dụng yêu thích — ghim bằng Pin to Start." },
            { name: "Nút Start ⊞", icon: "⊞", cat: "taskbar", why: "Nút Start nằm ở đầu thanh Taskbar, mở ra Start Menu." },
            { name: "Các ứng dụng đang mở", icon: "🪟", cat: "taskbar", why: "Mỗi cửa sổ đang mở có một nút riêng trên Taskbar để chuyển qua lại." },
            { name: "Đồng hồ và âm lượng", icon: "🕒", cat: "taskbar", why: "Đồng hồ, âm lượng, mạng nằm ở khay hệ thống — góc phải Taskbar." },
            { name: "Nút Show desktop", icon: "🖥️", cat: "taskbar", why: "Nút Show desktop ở cuối Taskbar thu nhỏ mọi cửa sổ trong một cú nháy." }
        ],
        bins: [
            { cat: "desktop", icon: "🖥️", label: "Desktop" },
            { cat: "start", icon: "⊞", label: "Start Menu" },
            { cat: "taskbar", icon: "📊", label: "Taskbar" }
        ],
        start: function () {
            setHeader("🖥️", "Desktop & Taskbar", "Đưa 12 mục về đúng nơi: Desktop, Start Menu hay Taskbar");
            state.maxPoints = 120;
            this.selected = null;
            this.placed = {};
            this.render();
        },
        render: function () {
            const self = this;
            progress(Object.keys(this.placed).length, this.items.length);
            stage.innerHTML = `
                <h2 class="round-title">🗂️ Mỗi thứ có một chỗ của nó</h2>
                <p class="round-sub">Bấm một mục rồi bấm vào nơi phù hợp, hoặc kéo thả. Nhớ: Desktop = mặt bàn, Start Menu = ngăn kéo, Taskbar = bảng điều khiển.</p>
                <div class="bins">
                    ${this.bins.map(b => `<div class="bin" data-bin="${b.cat}"><span class="b-ico">${b.icon}</span><h3>${b.label}</h3><div class="b-count">0 mục</div><div class="b-chips"></div></div>`).join("")}
                </div>
                <div class="item-tray" id="tray"></div>`;
            const tray = $("#tray", stage);
            this.items.forEach(item => {
                const chip = document.createElement("div");
                chip.className = "item-chip" + (this.placed[item.name] ? " placed" : "");
                chip.draggable = true;
                chip.dataset.name = item.name;
                chip.innerHTML = `<span class="ico">${item.icon}</span><span>${item.name}</span>`;
                chip.onclick = function () {
                    $$(".item-chip", tray).forEach(x => x.classList.remove("selected"));
                    chip.classList.add("selected");
                    self.selected = item;
                    feedback("Đã chọn <b>" + item.name + "</b>. Bấm vào nơi phù hợp.", "hint");
                };
                chip.addEventListener("dragstart", function (e) {
                    self.selected = item;
                    e.dataTransfer.setData("text/plain", item.name);
                });
                tray.appendChild(chip);
            });
            $$(".bin", stage).forEach(bin => {
                const cat = bin.dataset.bin;
                bin.addEventListener("dragover", function (e) { e.preventDefault(); bin.classList.add("over"); });
                bin.addEventListener("dragleave", function () { bin.classList.remove("over"); });
                bin.addEventListener("drop", function (e) {
                    e.preventDefault();
                    bin.classList.remove("over");
                    if (self.selected) self.check(self.selected, cat, bin);
                });
                bin.addEventListener("click", function () {
                    if (self.selected) self.check(self.selected, cat, bin);
                    else feedback("Hãy chọn một mục ở bên dưới trước.", "hint");
                });
            });
        },
        check: function (item, cat, binEl) {
            if (this.placed[item.name]) return;
            const binLabel = this.bins.find(b => b.cat === cat).label;
            if (item.cat === cat) {
                this.placed[item.name] = cat;
                addScore(10);
                $(".b-chips", binEl).insertAdjacentHTML("beforeend", `<span class="chip">${item.icon} ${item.name}</span>`);
                $(".b-count", binEl).textContent = $$(".b-chips .chip", binEl).length + " mục";
                const chip = $$(".item-chip", stage).find(c => c.dataset.name === item.name);
                if (chip) chip.classList.add("placed");
                feedback("✅ Chính xác! <b>" + item.name + "</b> thuộc <b>" + binLabel + "</b>. " + item.why, "ok");
                this.selected = null;
                const count = Object.keys(this.placed).length;
                progress(count, this.items.length);
                if (count === this.items.length) {
                    setTimeout(function () {
                        finish("Chủ Nhân Desktop!", "Bé đã xếp đúng cả 12 mục vào Desktop, Start Menu và Taskbar. Ba khu vực này là toàn bộ “bộ điều khiển” của Windows 10!");
                    }, 650);
                }
            } else {
                state.mistakes++;
                binEl.classList.add("wrong");
                setTimeout(function () { binEl.classList.remove("wrong"); }, 400);
                const correctLabel = this.bins.find(b => b.cat === item.cat).label;
                feedback("❌ Chưa đúng. <b>" + item.name + "</b> thuộc <b>" + correctLabel + "</b>. " + item.why, "bad");
            }
        }
    };

    /* =====================================================
       GAME 9 — PHÍM TẮT THẦN TỐC (Bài 13)
       ===================================================== */
    const shortcutGame = {
        maxPoints: 120,
        rounds: [
            { action: "Lưu tài liệu đang mở", ans: "Ctrl + S", options: ["Ctrl + S", "Ctrl + P", "Ctrl + F", "Ctrl + L"], why: "S = Save. Đây là phím tắt quan trọng nhất, hãy luyện thành phản xạ." },
            { action: "Mở File Explorer", ans: "Win + E", options: ["Win + I", "Win + E", "Ctrl + E", "Win + F"], why: "E = Explorer. Win + I thì mở Settings." },
            { action: "Mở Task Manager ngay lập tức", ans: "Ctrl + Shift + Esc", options: ["Ctrl + Alt + Del", "Ctrl + Shift + Esc", "Alt + F4", "Win + T"], why: "Ctrl + Shift + Esc mở thẳng Task Manager; Ctrl + Alt + Del mở màn hình bảo mật." },
            { action: "Snap cửa sổ sang nửa TRÁI màn hình", ans: "Win + ←", options: ["Win + ←", "Ctrl + ←", "Alt + ←", "Shift + ←"], why: "Win + ← snap trái, Win + → snap phải, Win + ↑ phóng to." },
            { action: "Chuyển nhanh giữa các cửa sổ đang mở", ans: "Alt + Tab", options: ["Alt + Tab", "Ctrl + Tab", "Win + Tab", "Shift + Tab"], why: "Alt + Tab đi qua danh sách cửa sổ; Win + Tab mở Task View." },
            { action: "Xem tất cả cửa sổ dưới dạng hình thu nhỏ (Task View)", ans: "Win + Tab", options: ["Alt + Tab", "Win + Tab", "Ctrl + Tab", "Win + D"], why: "Task View (Win + Tab) cho thấy toàn bộ cửa sổ đang mở và Desktop ảo." },
            { action: "Hoàn tác bước vừa làm (undo)", ans: "Ctrl + Z", options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + A", "Ctrl + X"], why: "Z = quay lui (undo); Ctrl + Y là làm lại (redo); Ctrl + X là cắt." },
            { action: "Dán nội dung vừa sao chép", ans: "Ctrl + V", options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + D"], why: "C = Copy, X = Cut, V = dán (paste)." },
            { action: "Đổi tên tệp đang chọn", ans: "F2", options: ["F1", "F2", "F3", "F5"], why: "F2 mở chế độ đổi tên ngay trên tên tệp; F5 là tải lại trang." },
            { action: "Mở lại thẻ trình duyệt vừa lỡ đóng", ans: "Ctrl + Shift + T", options: ["Ctrl + T", "Ctrl + W", "Ctrl + Shift + T", "Ctrl + Shift + W"], why: "Ctrl + T mở thẻ mới, Ctrl + W đóng thẻ, Ctrl + Shift + T mở lại thẻ vừa đóng." },
            { action: "Khóa máy (Lock) khi rời chỗ", ans: "Win + L", options: ["Win + L", "Win + D", "Ctrl + L", "Alt + L"], why: "L = Lock. Win + D chỉ thu nhỏ cửa sổ chứ không khóa máy." },
            { action: "Chụp một vùng màn hình", ans: "Win + Shift + S", options: ["PrtSc", "Win + PrtSc", "Win + Shift + S", "Ctrl + P"], why: "Win + Shift + S mở công cụ cắt vùng; Win + PrtSc lưu cả màn hình thành tệp." }
        ],
        start: function () {
            setHeader("⌨️", "Phím Tắt Thần Tốc", "Chọn đúng phím tắt cho 12 hành động quen thuộc trên Windows 10");
            state.maxPoints = 120;
            this.index = 0;
            this.render();
        },
        render: function () {
            const self = this;
            const r = this.rounds[this.index];
            progress(this.index, this.rounds.length);
            stage.innerHTML = `
                <h2 class="round-title">Câu ${this.index + 1} / ${this.rounds.length}</h2>
                <p class="round-sub">Phím tắt nào dùng để: <b>${r.action}</b>?</p>
                <div class="power-options">
                    ${r.options.map(o => `<button class="power-opt" data-opt="${o}"><span class="p-ico">⌨️</span>${o}</button>`).join("")}
                </div>
                <div id="sc-explain"></div>`;
            $$(".power-opt", stage).forEach(btn => {
                btn.onclick = function () { self.answer(btn.dataset.opt, btn); };
            });
        },
        answer: function (choice, btn) {
            if (state.busy) return;
            state.busy = true;
            const r = this.rounds[this.index];
            $$(".power-opt", stage).forEach(b => {
                b.disabled = true;
                if (b.dataset.opt === r.ans) b.classList.add("correct");
            });
            if (choice === r.ans) {
                addScore(10);
                feedback("✅ Chính xác! " + r.why, "ok");
            } else {
                state.mistakes++;
                btn.classList.add("wrong");
                feedback("❌ Chưa đúng. Đáp án đúng là <b>" + r.ans + "</b>. " + r.why, "bad");
            }
            $("#sc-explain", stage).innerHTML = `<div class="explain">💡 <b>Vì sao?</b> ${r.why}</div>`;
            const self = this;
            setTimeout(function () {
                self.index++;
                state.busy = false;
                if (self.index >= self.rounds.length) {
                    progress(12, 12);
                    finish("Phù Thủy Phím Tắt!", "Bé đã thuộc 12 tổ hợp phím quan trọng nhất. Mỗi ngày luyện 5 phút, sau một tuần tay bé sẽ nhanh hơn chuột!");
                } else {
                    self.render();
                }
            }, 1500);
        }
    };

    /* =====================================================
       GAME 10 — CÂY THƯ MỤC (Bài 15)
       ===================================================== */
    const folderGame = {
        maxPoints: 100,
        items: [
            { name: "Bai1_TinHoc.txt", icon: "📄", cat: "tinhoc", why: "Bài tập môn Tin học thuộc nhánh HocTap/TinHoc." },
            { name: "BaiTapScratch.txt", icon: "🐱", cat: "tinhoc", why: "Bài tập lập trình thuộc nhánh HocTap/TinHoc." },
            { name: "DeThi_TinHoc.docx", icon: "📝", cat: "tinhoc", why: "Đề thi môn Tin học thuộc nhánh HocTap/TinHoc." },
            { name: "BaiGiai_Toan5.txt", icon: "➗", cat: "toan", why: "Bài giải môn Toán thuộc nhánh HocTap/Toan." },
            { name: "DeKiemTra_Toan.pdf", icon: "📕", cat: "toan", why: "Đề kiểm tra Toán thuộc nhánh HocTap/Toan." },
            { name: "BangCuuChuong.png", icon: "🔢", cat: "toan", why: "Đây là ảnh nhưng nội dung là Toán — xếp theo MÔN, không xếp theo đuôi tệp." },
            { name: "AnhTet2026.jpg", icon: "🖼️", cat: "anh", why: "Ảnh kỷ niệm gia đình thuộc Pictures/AnhGiaDinh." },
            { name: "AnhDiBien.png", icon: "🏖️", cat: "anh", why: "Ảnh chuyến đi thuộc Pictures/AnhGiaDinh." },
            { name: "NhacThieuNhi.mp3", icon: "🎵", cat: "nhac", why: "Bài hát thiếu nhi thuộc GiaiTri/Nhac." },
            { name: "BaiHat_QueHuong.mp3", icon: "🎶", cat: "nhac", why: "Bài hát về quê hương thuộc GiaiTri/Nhac." }
        ],
        bins: [
            { cat: "tinhoc", icon: "💻", label: "HocTap/TinHoc" },
            { cat: "toan", icon: "➗", label: "HocTap/Toan" },
            { cat: "anh", icon: "🖼️", label: "Pictures/AnhGiaDinh" },
            { cat: "nhac", icon: "🎵", label: "GiaiTri/Nhac" }
        ],
        start: function () {
            setHeader("🗂️", "Cây Thư Mục", "Xếp 10 tệp vào đúng nhánh thư mục — nhớ: xếp theo chủ đề, không theo đuôi tệp");
            state.maxPoints = 100;
            this.selected = null;
            this.placed = {};
            this.render();
        },
        render: function () {
            const self = this;
            progress(Object.keys(this.placed).length, this.items.length);
            stage.innerHTML = `
                <h2 class="round-title">🌳 Mỗi tệp thuộc một nhánh</h2>
                <p class="round-sub">Bấm một tệp rồi bấm vào thư mục phù hợp, hoặc kéo thả. Cẩn thận: có tệp ảnh nhưng nội dung là môn học!</p>
                <div class="bins">
                    ${this.bins.map(b => `<div class="bin" data-bin="${b.cat}"><span class="b-ico">${b.icon}</span><h3>${b.label}</h3><div class="b-count">0 tệp</div><div class="b-chips"></div></div>`).join("")}
                </div>
                <div class="item-tray" id="tray"></div>`;
            const tray = $("#tray", stage);
            this.items.forEach(item => {
                const chip = document.createElement("div");
                chip.className = "item-chip" + (this.placed[item.name] ? " placed" : "");
                chip.draggable = true;
                chip.dataset.name = item.name;
                chip.innerHTML = `<span class="ico">${item.icon}</span><span>${item.name}</span>`;
                chip.onclick = function () {
                    $$(".item-chip", tray).forEach(x => x.classList.remove("selected"));
                    chip.classList.add("selected");
                    self.selected = item;
                    feedback("Đã chọn <b>" + item.name + "</b>. Bấm vào nhánh thư mục phù hợp.", "hint");
                };
                chip.addEventListener("dragstart", function (e) {
                    self.selected = item;
                    e.dataTransfer.setData("text/plain", item.name);
                });
                tray.appendChild(chip);
            });
            $$(".bin", stage).forEach(bin => {
                const cat = bin.dataset.bin;
                bin.addEventListener("dragover", function (e) { e.preventDefault(); bin.classList.add("over"); });
                bin.addEventListener("dragleave", function () { bin.classList.remove("over"); });
                bin.addEventListener("drop", function (e) {
                    e.preventDefault();
                    bin.classList.remove("over");
                    if (self.selected) self.check(self.selected, cat, bin);
                });
                bin.addEventListener("click", function () {
                    if (self.selected) self.check(self.selected, cat, bin);
                    else feedback("Hãy chọn một tệp ở bên dưới trước.", "hint");
                });
            });
        },
        check: function (item, cat, binEl) {
            if (this.placed[item.name]) return;
            const binLabel = this.bins.find(b => b.cat === cat).label;
            if (item.cat === cat) {
                this.placed[item.name] = cat;
                addScore(10);
                $(".b-chips", binEl).insertAdjacentHTML("beforeend", `<span class="chip">${item.icon} ${item.name}</span>`);
                $(".b-count", binEl).textContent = $$(".b-chips .chip", binEl).length + " tệp";
                const chip = $$(".item-chip", stage).find(c => c.dataset.name === item.name);
                if (chip) chip.classList.add("placed");
                feedback("✅ Chính xác! <b>" + item.name + "</b> thuộc <b>" + binLabel + "</b>. " + item.why, "ok");
                this.selected = null;
                const count = Object.keys(this.placed).length;
                progress(count, this.items.length);
                if (count === this.items.length) {
                    setTimeout(function () {
                        finish("Kiến Trúc Sư Thư Mục!", "Bé đã xếp đúng cả 10 tệp vào cây thư mục. Nhớ quy tắc: một tệp chỉ nên nằm ở một nhánh, tối đa 3 cấp!");
                    }, 650);
                }
            } else {
                state.mistakes++;
                binEl.classList.add("wrong");
                setTimeout(function () { binEl.classList.remove("wrong"); }, 400);
                const correctLabel = this.bins.find(b => b.cat === item.cat).label;
                feedback("❌ Chưa đúng. <b>" + item.name + "</b> thuộc <b>" + correctLabel + "</b>. " + item.why, "bad");
            }
        }
    };

    /* =====================================================
       GAME 11 — COPY HAY CUT? (Bài 16)
       ===================================================== */
    const copybinGame = {
        maxPoints: 100,
        scenarios: [
            { text: "Muốn giữ tệp gốc ở Documents và có thêm một bản trong HocTap.", answer: "copy", why: "Copy tạo bản mới, bản gốc vẫn còn nguyên." },
            { text: "Muốn dời tệp sang thư mục khác, không giữ bản cũ.", answer: "cut", why: "Cut + Paste di chuyển tệp: chỉ còn một bản ở nơi mới." },
            { text: "Lỡ xóa mất bài tập, cần lấy lại từ thùng rác.", answer: "restore", why: "Restore trong Recycle Bin đưa tệp về đúng thư mục cũ." },
            { text: "Tệp nháp không dùng nữa, muốn bỏ vào thùng rác (vẫn cứu được).", answer: "delete", why: "Delete chuyển tệp vào Recycle Bin, vẫn khôi phục được." },
            { text: "Sao lưu ảnh gia đình quan trọng sang ổ D: cho an toàn.", answer: "copy", why: "Sao lưu là tạo bản thứ hai, phải giữ bản gốc → Copy." },
            { text: "Sắp xếp lại: chuyển bài làm từ Desktop vào HocTap/TinHoc.", answer: "cut", why: "Đây là dọn chỗ, không phải sao lưu → Cut để không sinh bản trùng." },
            { text: "Thùng rác đầy, muốn xóa vĩnh viễn các tệp không cần nữa.", answer: "delete", why: "Xóa trong Recycle Bin (Empty Recycle Bin) là xóa vĩnh viễn." },
            { text: "Tìm thấy tệp quan trọng trong Recycle Bin, muốn đưa về chỗ cũ.", answer: "restore", why: "Restore trả tệp về đúng thư mục ban đầu." },
            { text: "Gửi bản bài tập cho bạn qua USB nhưng vẫn giữ bản của mình.", answer: "copy", why: "Chia sẻ mà không mất bản gốc → Copy sang USB." },
            { text: "Chuyển cả thư mục HocTap sang ổ D: để dọn ổ C:.", answer: "cut", why: "Di chuyển dữ liệu sang ổ khác để giải phóng chỗ → Cut." }
        ],
        options: [
            { id: "copy", icon: "📋", label: "Copy" },
            { id: "cut", icon: "✂", label: "Cut" },
            { id: "delete", icon: "🗑", label: "Delete" },
            { id: "restore", icon: "♻", label: "Restore" }
        ],
        start: function () {
            setHeader("♻", "Copy Hay Cut?", "Chọn đúng lệnh cho 10 tình huống: Copy, Cut, Delete hay Restore");
            state.maxPoints = 100;
            this.index = 0;
            this.render();
        },
        render: function () {
            const self = this;
            const sc = this.scenarios[this.index];
            progress(this.index, this.scenarios.length);
            stage.innerHTML = `
                <h2 class="round-title">Tình huống ${this.index + 1} / ${this.scenarios.length}</h2>
                <p class="round-sub">Bé sẽ chọn lệnh nào?</p>
                <div class="scenario-card"><div class="q">💬 ${sc.text}</div></div>
                <div class="power-options">
                    ${this.options.map(o => `<button class="power-opt" data-opt="${o.id}"><span class="p-ico">${o.icon}</span>${o.label}</button>`).join("")}
                </div>
                <div id="cb-explain"></div>`;
            $$(".power-opt", stage).forEach(btn => {
                btn.onclick = function () { self.answer(btn.dataset.opt, btn); };
            });
        },
        answer: function (choice, btn) {
            if (state.busy) return;
            state.busy = true;
            const sc = this.scenarios[this.index];
            $$(".power-opt", stage).forEach(b => {
                b.disabled = true;
                if (b.dataset.opt === sc.answer) b.classList.add("correct");
            });
            if (choice === sc.answer) {
                addScore(10);
                feedback("✅ Chính xác! " + sc.why, "ok");
            } else {
                state.mistakes++;
                btn.classList.add("wrong");
                feedback("❌ Chưa đúng. Đáp án đúng là <b>" + this.options.find(o => o.id === sc.answer).label + "</b>. " + sc.why, "bad");
            }
            $("#cb-explain", stage).innerHTML = `<div class="explain">💡 <b>Vì sao?</b> ${sc.why}</div>`;
            const self = this;
            setTimeout(function () {
                self.index++;
                state.busy = false;
                if (self.index >= self.scenarios.length) {
                    progress(10, 10);
                    finish("Chúa Tể Copy-Paste!", "Bé đã chọn đúng cả 10 tình huống. Copy để giữ, Cut để chuyển, Delete để cất vào thùng rác, Restore để cứu lại!");
                } else {
                    self.render();
                }
            }, 1500);
        }
    };

    /* =====================================================
       GAME 12–14 — TRẮC NGHIỆM DÙNG CHUNG (Bài 17, 18, 19)
       Mỗi câu: một câu hỏi + 3–4 lựa chọn dạng chuỗi, đáp án là chính chuỗi đó.
       ===================================================== */
    function makeChoiceGame(cfg) {
        return {
            maxPoints: cfg.rounds.length * 10,
            rounds: cfg.rounds,
            start: function () {
                setHeader(cfg.icon, cfg.title, cfg.sub);
                state.maxPoints = this.maxPoints;
                this.index = 0;
                this.render();
            },
            render: function () {
                const self = this;
                const r = this.rounds[this.index];
                progress(this.index, this.rounds.length);
                stage.innerHTML = `
                    <h2 class="round-title">Câu ${this.index + 1} / ${this.rounds.length}</h2>
                    <p class="round-sub">${r.q}</p>
                    <div class="power-options">
                        ${r.options.map(o => `<button class="power-opt" data-opt="${String(o).replace(/"/g, "&quot;")}"><span class="p-ico">${cfg.optIcon || "❓"}</span>${o}</button>`).join("")}
                    </div>
                    <div id="cg-explain"></div>`;
                $$(".power-opt", stage).forEach(btn => {
                    btn.onclick = function () { self.answer(btn.dataset.opt, btn); };
                });
            },
            answer: function (choice, btn) {
                if (state.busy) return;
                state.busy = true;
                const r = this.rounds[this.index];
                $$(".power-opt", stage).forEach(b => {
                    b.disabled = true;
                    if (b.dataset.opt === r.ans) b.classList.add("correct");
                });
                if (choice === r.ans) {
                    addScore(10);
                    feedback("✅ Chính xác! " + r.why, "ok");
                } else {
                    state.mistakes++;
                    btn.classList.add("wrong");
                    feedback("❌ Chưa đúng. Đáp án đúng là <b>" + r.ans + "</b>. " + r.why, "bad");
                }
                $("#cg-explain", stage).innerHTML = `<div class="explain">💡 <b>Vì sao?</b> ${r.why}</div>`;
                const self = this;
                setTimeout(function () {
                    self.index++;
                    state.busy = false;
                    if (self.index >= self.rounds.length) {
                        progress(self.rounds.length, self.rounds.length);
                        finish(cfg.finishTitle, cfg.finishText);
                    } else {
                        self.render();
                    }
                }, 1500);
            }
        };
    }

    const searchGame = makeChoiceGame({
        icon: "🔍",
        title: "Mẫu Tìm Kiếm",
        sub: "Chọn mẫu tìm kiếm đúng cho 10 nhóm tệp",
        optIcon: "🔎",
        finishTitle: "Thám Tử Tìm Kiếm!",
        finishText: "Bé đã dùng thành thạo dấu * và ? trong tìm kiếm. Nhớ: * thay nhiều ký tự, ? thay đúng một ký tự!",
        rounds: [
            { q: "Mẫu nào tìm được mọi tệp ảnh PNG?", options: ["*.png", "png*", "*png.txt", "?png"], ans: "*.png", why: "* đứng trước .png nghĩa là phần tên bất kỳ, đuôi luôn là .png." },
            { q: "Mẫu nào tìm được BaiHoc.txt, BaiTap.docx nhưng KHÔNG tìm BaiGiang.pdf?", options: ["bai*.txt", "bai*", "*bai", "bai?.txt"], ans: "bai*.txt", why: "bai*.txt chỉ lấy tệp .txt bắt đầu bằng 'bai'." },
            { q: "Mẫu nào tìm được Bai1.txt và Bai2.txt nhưng KHÔNG tìm Bai12.txt?", options: ["bai?.txt", "bai*.txt", "*bai.txt", "bai.txt"], ans: "bai?.txt", why: "? thay đúng một ký tự, nên bai?.txt khớp bai1.txt nhưng không khớp bai12.txt." },
            { q: "Muốn tìm mọi tệp có chữ 'toan' ở bất kỳ đâu trong tên, chọn mẫu nào?", options: ["*toan*", "toan*", "*toan", "toan.txt"], ans: "*toan*", why: "Có * ở cả hai đầu thì 'toan' xuất hiện ở đâu trong tên cũng khớp." },
            { q: "Mẫu nào tìm được Anh1.jpg, Anh2.jpg, Anh3.jpg?", options: ["anh?.jpg", "anh.jpg", "*.pdf", "anh!.jpg"], ans: "anh?.jpg", why: "? khớp đúng một ký tự số ở giữa." },
            { q: "Tìm mọi tệp âm thanh MP3 trong máy, gõ gì?", options: ["*.mp3", ".mp3", "mp3", "*mp3.txt"], ans: "*.mp3", why: "*.mp3 lấy mọi tên tệp có đuôi .mp3." },
            { q: "Mẫu nào tìm được BaiHoc.txt nhưng KHÔNG tìm BaiHoc.docx?", options: ["*.txt", "bai*", "*hoc*", "bai*.*"], ans: "*.txt", why: "Chỉ *.txt giới hạn đúng đuôi .txt." },
            { q: "Tìm tệp bắt đầu bằng 'de' và là tài liệu PDF, chọn mẫu nào?", options: ["de*.pdf", "*de.pdf", "de.pdf", "de?.pdf"], ans: "de*.pdf", why: "de* cho phần tên bắt đầu bằng 'de', .pdf giới hạn loại tệp." },
            { q: "Mẫu nào KHÔNG tìm được tệp nào cả?", options: ["*.abc", "*.txt", "*.png", "bai*"], ans: "*.abc", why: "Nếu máy không có tệp .abc nào thì mẫu *.abc không trả kết quả — hãy kiểm tra lại đuôi." },
            { q: "Muốn tìm mọi thư mục hoặc tệp có chứa chữ 'hoc', chọn gì?", options: ["*hoc*", "hoc", "hoc*", "*hoc.txt"], ans: "*hoc*", why: "Có * hai bên để khớp 'hoc' ở bất kỳ vị trí, không phụ thuộc đuôi tệp." }
        ]
    });

    const openwithGame = makeChoiceGame({
        icon: "📂",
        title: "Mở Bằng Gì?",
        sub: "Đoán ứng dụng mặc định đúng cho 10 loại tệp",
        optIcon: "🪟",
        finishTitle: "Bậc Thầy Ứng Dụng!",
        finishText: "Bé đã biết mỗi loại tệp cần ứng dụng nào. Nhớ: đuôi tệp quyết định ứng dụng mặc định!",
        rounds: [
            { q: "Tệp GhiChu.txt mở mặc định bằng ứng dụng nào?", options: ["Notepad", "Paint", "Groove Music", "Calculator"], ans: "Notepad", why: ".txt là văn bản thuần — Notepad là ứng dụng nhẹ và đúng nhất." },
            { q: "Tệp BieuTuong.png mở mặc định bằng gì?", options: ["Paint", "Notepad", "Movies & TV", "WordPad"], ans: "Paint", why: ".png là ảnh; Paint mở và sửa được ảnh." },
            { q: "Tệp BaiHat.mp3 cần ứng dụng nào?", options: ["Groove Music", "Paint", "Notepad", "Calculator"], ans: "Groove Music", why: ".mp3 là âm thanh — cần trình phát nhạc." },
            { q: "Tệp PhimHoathinh.mp4 cần ứng dụng nào?", options: ["Movies & TV", "Notepad", "Paint", "Store"], ans: "Movies & TV", why: ".mp4 là video — Movies & TV là trình phát mặc định của Windows 10." },
            { q: "Tệp TrangWeb.html nên mở bằng gì?", options: ["Microsoft Edge", "Paint", "Calculator", "Task Manager"], ans: "Microsoft Edge", why: ".html là trang web — phải mở bằng trình duyệt." },
            { q: "Tệp TaiLieu.pdf mở được bằng ứng dụng nào có sẵn?", options: ["Microsoft Edge", "Notepad", "Paint", "Groove Music"], ans: "Microsoft Edge", why: "Edge đọc PDF sẵn, không cần cài thêm." },
            { q: "Mở tệp ảnh .jpg bằng Notepad thì sao?", options: ["Hiện ký tự lộn xộn vì sai ứng dụng", "Ảnh đẹp hơn", "Tệp tự xóa", "Máy khởi động lại"], ans: "Hiện ký tự lộn xộn vì sai ứng dụng", why: "Notepad chỉ đọc văn bản; dữ liệu ảnh sẽ hiện thành ký tự rác." },
            { q: "Muốn đổi ứng dụng mặc định cho .png, vào đâu?", options: ["Settings → Apps → Default apps", "Settings → Devices → Printers", "Task Manager → Performance", "File Explorer → Delete"], ans: "Settings → Apps → Default apps", why: "Default apps quản lý bảng đuôi tệp → ứng dụng." },
            { q: "Nháy phải tệp → 'Open with' dùng để làm gì?", options: ["Mở tệp bằng ứng dụng khác", "Xóa tệp", "Nén tệp", "Đổi tên tệp"], ans: "Mở tệp bằng ứng dụng khác", why: "Open with cho chọn ứng dụng ngay lần này, có thể đặt luôn làm mặc định." },
            { q: "Đuôi tệp nào cần cảnh giác nhất khi đặt làm mặc định?", options: [".exe", ".txt", ".png", ".pdf"], ans: ".exe", why: ".exe là chương trình chạy được — gán mặc định cho .exe lạ rất nguy hiểm." }
        ]
    });

    const settingsmapGame = makeChoiceGame({
        icon: "⚙️",
        title: "Cài Đặt Ở Đâu?",
        sub: "Tìm đúng nhóm Settings cho 10 cài đặt quen thuộc",
        optIcon: "⚙️",
        finishTitle: "Tổng Chỉ Huy Cài Đặt!",
        finishText: "Bé đã biết mỗi cài đặt nằm ở nhóm nào. Nhớ: dùng ô tìm kiếm của Settings khi không chắc!",
        rounds: [
            { q: "Đổi độ sáng màn hình nằm ở nhóm nào?", options: ["System", "Devices", "Accounts", "Privacy"], ans: "System", why: "System → Display chứa độ sáng, độ phân giải và night light." },
            { q: "Xem máy có bao nhiêu RAM nằm ở đâu?", options: ["System → About", "Personalization → Colors", "Devices → Mouse", "Apps → Default apps"], ans: "System → About", why: "About hiển thị Device name, Processor, Installed RAM, Windows edition." },
            { q: "Đổi hình nền nằm ở nhóm nào?", options: ["Personalization", "System", "Devices", "Time & Language"], ans: "Personalization", why: "Personalization → Background là nơi đổi hình nền." },
            { q: "Chỉnh tốc độ chuột nằm ở đâu?", options: ["Devices → Mouse", "System → Storage", "Accounts → Sign-in", "Apps → Optional features"], ans: "Devices → Mouse", why: "Thiết bị ngoại vi nằm trong nhóm Devices." },
            { q: "Đổi ứng dụng mặc định cho .txt nằm ở đâu?", options: ["Apps → Default apps", "System → About", "Privacy → Microphone", "Network & Internet"], ans: "Apps → Default apps", why: "Default apps quản lý ứng dụng mở mặc định theo đuôi tệp." },
            { q: "Kiểm tra bản cập nhật Windows nằm ở đâu?", options: ["Update & Security", "Devices", "Personalization", "Accounts"], ans: "Update & Security", why: "Windows Update nằm trong Update & Security." },
            { q: "Kiểm tra ổ C: còn bao nhiêu chỗ trống ở đâu?", options: ["System → Storage", "System → Sound", "Devices → Printers", "Apps → Default apps"], ans: "System → Storage", why: "Storage hiển thị dung lượng đã dùng và còn trống từng ổ." },
            { q: "Đổi PIN đăng nhập nằm ở đâu?", options: ["Accounts → Sign-in options", "System → Power", "Privacy → Location", "Time & Language"], ans: "Accounts → Sign-in options", why: "PIN, mật khẩu, Windows Hello đều nằm trong Accounts → Sign-in options." },
            { q: "Công cụ cài đặt kiểu cổ điển tên là gì?", options: ["Control Panel", "Task Manager", "File Explorer", "Device Manager"], ans: "Control Panel", why: "Control Panel là bảng cài đặt cổ điển, vẫn mở được trên Windows 10." },
            { q: "Bật/tắt quyền dùng micro của ứng dụng nằm ở đâu?", options: ["Privacy → Microphone", "System → Display", "Devices → Typing", "Apps → Default apps"], ans: "Privacy → Microphone", why: "Nhóm Privacy kiểm soát quyền camera, micro, vị trí của ứng dụng." }
        ]
    });

    const themeGame = makeChoiceGame({
        icon: "🎨",
        title: "Chọn Giao Diện",
        sub: "Chọn đúng thiết lập giao diện cho 10 tình huống",
        optIcon: "🎨",
        finishTitle: "Nhà Tạo Mốt Windows!",
        finishText: "Bé đã biết khi nào dùng màu sáng, khi nào dùng màu tối, và đổi gì cho dễ đọc. Giao diện đẹp là giao diện dễ dùng!",
        rounds: [
            { q: "Buổi tối, phòng tối, muốn đỡ chói mắt. Bật gì?", options: ["Dark mode", "Light mode", "High contrast", "Slideshow hình nền"], ans: "Dark mode", why: "Nền tối giảm độ chói khi phòng thiếu sáng." },
            { q: "Ban ngày, phòng nhiều nắng, chữ khó đọc khi nền tối. Chọn gì?", options: ["Light mode", "Dark mode", "Magnifier", "Slideshow"], ans: "Light mode", why: "Chữ đen trên nền sáng dễ đọc hơn khi có ánh nắng." },
            { q: "Muốn đổi hình phủ kín Desktop, vào đâu?", options: ["Personalization → Background", "System → Storage", "Devices → Mouse", "Apps → Default apps"], ans: "Personalization → Background", why: "Background chứa Picture, Solid color và Slideshow." },
            { q: "Muốn đổi màu của nút Start và viền cửa sổ, đổi gì?", options: ["Accent color", "Độ phân giải", "Tần số quét", "Màu con trỏ chuột"], ans: "Accent color", why: "Accent color tô màu nhấn cho Start, Taskbar và các nút." },
            { q: "Máy yếu, giao diện hay khựng. Nên đổi gì trước?", options: ["Tắt Transparency effects", "Bật slideshow 10 giây", "Dùng ảnh nền 8K", "Bật thêm hiệu ứng"], ans: "Tắt Transparency effects", why: "Hiệu ứng trong suốt tốn tài nguyên đồ họa; tắt giúp máy nhẹ hơn." },
            { q: "Theme (chủ đề) của Windows gồm những gì?", options: ["Hình nền, màu, âm thanh, con trỏ", "Chỉ hình nền", "Các tệp trong Documents", "Danh sách ứng dụng"], ans: "Hình nền, màu, âm thanh, con trỏ", why: "Theme là gói nhiều thiết lập giao diện đi cùng nhau." },
            { q: "Màn hình khóa kiểu Windows Spotlight là gì?", options: ["Ảnh tự đổi mỗi ngày do Microsoft cung cấp", "Ảnh do em tự chọn cố định", "Một slideshow ảnh gia đình", "Một màu đơn sắc"], ans: "Ảnh tự đổi mỗi ngày do Microsoft cung cấp", why: "Spotlight tự tải ảnh đẹp mới mỗi ngày." },
            { q: "Người lớn trong nhà khó nhìn chữ nhỏ. Nên bật gì?", options: ["Tăng Text size và/hoặc Magnifier", "Giảm độ phân giải xuống 1280×720", "Bật Dark mode là đủ", "Đổi màu con trỏ"], ans: "Tăng Text size và/hoặc Magnifier", why: "Tăng cỡ chữ hệ thống và kính lúp giúp đọc dễ hơn mà vẫn giữ độ nét." },
            { q: "Tải theme từ nguồn nào an toàn?", options: ["Microsoft Store", "Link trong tin nhắn lạ", "Trang tải miễn phí không rõ nguồn", "Email quảng cáo"], ans: "Microsoft Store", why: "Theme lạ có thể chứa tệp độc; chỉ dùng nguồn chính thức." },
            { q: "Tiêu chí đúng của việc cá nhân hóa giao diện?", options: ["Dễ nhìn, dễ đọc, máy vẫn nhẹ", "Càng nhiều hiệu ứng càng tốt", "Càng nhiều màu càng đẹp", "Phải giống máy bạn bè"], ans: "Dễ nhìn, dễ đọc, máy vẫn nhẹ", why: "Cá nhân hóa phục vụ việc học và sức khỏe mắt." }
        ]
    });

    const screenGame = makeChoiceGame({
        icon: "🖥️",
        title: "Màn Hình",
        sub: "10 câu về pixel, độ phân giải, tỉ lệ khung hình và tần số quét",
        optIcon: "📐",
        finishTitle: "Bậc Thầy Màn Hình!",
        finishText: "Bé đã nắm pixel, độ phân giải, tỉ lệ khung hình, scale và Hz. Nhớ: độ phân giải = nét, Hz = mượt, scale = dễ đọc!",
        rounds: [
            { q: "1920 × 1080 nghĩa là gì?", options: ["1920 pixel ngang, 1080 pixel dọc", "1920 Hz và 1080 FPS", "1920 MB dung lượng", "1920 giây pin"], ans: "1920 pixel ngang, 1080 pixel dọc", why: "Số đầu là chiều ngang, số sau là chiều dọc tính bằng pixel." },
            { q: "Độ phân giải nào là Full HD?", options: ["1920 × 1080", "1280 × 720", "2560 × 1440", "3840 × 2160"], ans: "1920 × 1080", why: "Full HD = 1080p = 1920 × 1080." },
            { q: "4K (UHD) có độ phân giải nào?", options: ["3840 × 2160", "1920 × 1080", "2560 × 1440", "1366 × 768"], ans: "3840 × 2160", why: "4K gấp 4 lần số pixel của Full HD." },
            { q: "Tần số quét 60 Hz nghĩa là gì?", options: ["Màn hình vẽ lại hình 60 lần mỗi giây", "Màn hình sáng 60%", "Máy chạy 60 phút mỗi lần sạc", "Màn hình rộng 60 cm"], ans: "Màn hình vẽ lại hình 60 lần mỗi giây", why: "Hz là số lần vẽ lại hình mỗi giây; càng cao càng mượt." },
            { q: "Tần số quét cao (144 Hz) giúp gì rõ nhất?", options: ["Hình chuyển động mượt hơn", "Màu sắc đẹp hơn", "Âm thanh to hơn", "Ổ cứng nhanh hơn"], ans: "Hình chuyển động mượt hơn", why: "Nhiều lần vẽ mỗi giây làm chuyển động mượt, rõ khi cuộn trang hoặc chơi game." },
            { q: "Tỉ lệ 16:9 là tỉ lệ phổ biến của gì?", options: ["Màn hình, TV và video YouTube", "Máy chiếu cũ", "Màn hình điện thoại dọc", "Màn hình cong ultrawide"], ans: "Màn hình, TV và video YouTube", why: "16:9 là chuẩn phổ biến nhất hiện nay." },
            { q: "Scale 150% dùng để làm gì?", options: ["Phóng to giao diện cho dễ đọc", "Tăng độ phân giải thật", "Tăng tần số quét", "Giảm dung lượng ổ"], ans: "Phóng to giao diện cho dễ đọc", why: "Scale tăng kích thước chữ/biểu tượng mà không giảm độ nét." },
            { q: "Độ phân giải khác tần số quét ở điểm nào?", options: ["Độ phân giải = độ nét, tần số quét = độ mượt", "Chúng giống hệt nhau", "Tần số quét quyết định độ nét", "Độ phân giải chỉ dành cho game"], ans: "Độ phân giải = độ nét, tần số quét = độ mượt", why: "Pixel quyết định nét; Hz quyết định mượt." },
            { q: "Sau khi đổi độ phân giải, màn hình tối 15 giây. Nên làm gì?", options: ["Chờ; Windows tự hoàn tác nếu không xác nhận", "Rút dây nguồn", "Cài lại Windows", "Bấm nhiều phím"], ans: "Chờ; Windows tự hoàn tác nếu không xác nhận", why: "Windows thử thiết lập mới và tự quay lại nếu bé không bấm Keep changes." },
            { q: "Quy tắc 20-20-20 dùng để làm gì?", options: ["Giảm mỏi mắt khi dùng màn hình lâu", "Tăng tốc máy", "Giảm dung lượng ảnh", "Tăng tần số quét"], ans: "Giảm mỏi mắt khi dùng màn hình lâu", why: "Mỗi 20 phút nhìn xa 20 feet trong 20 giây để mắt nghỉ." }
        ]
    });

    const soundGame = makeChoiceGame({
        icon: "🔊",
        title: "Âm Thanh & Chuột",
        sub: "Chọn đúng thiết lập âm thanh, micro và chuột cho 10 tình huống",
        optIcon: "🔊",
        finishTitle: "DJ Âm Thanh Nhí!",
        finishText: "Bé đã biết chỉnh âm lượng an toàn, chọn micro rõ tiếng và tinh chỉnh chuột cho vừa tay!",
        rounds: [
            { q: "Muốn chỉnh âm lượng toàn máy, mở ở đâu?", options: ["Biểu tượng loa ở khay hệ thống", "Recycle Bin", "Task Manager", "Notepad"], ans: "Biểu tượng loa ở khay hệ thống", why: "Biểu tượng 🔊 ở góc phải Taskbar mở thanh âm lượng chính." },
            { q: "Muốn hạ tiếng game nhưng vẫn nghe rõ bài giảng, dùng gì?", options: ["Volume Mixer", "Device Manager", "Disk Cleanup", "Startup Apps"], ans: "Volume Mixer", why: "Mixer cho chỉnh âm lượng riêng từng ứng dụng." },
            { q: "Quy tắc 60/60 khi đeo tai nghe là gì?", options: ["Dưới 60% âm lượng và nghỉ sau 60 phút", "Nghe 60 bài mỗi ngày", "Nghe 60 giây rồi tắt", "Chỉ nghe sau 6 giờ chiều"], ans: "Dưới 60% âm lượng và nghỉ sau 60 phút", why: "Giữ âm lượng vừa và cho tai nghỉ để bảo vệ thính giác." },
            { q: "Người bên kia không nghe thấy bé khi học online. Kiểm tra gì trước?", options: ["Thiết bị Input (micro) đã chọn đúng chưa", "Độ phân giải màn hình", "Tần số quét", "Hình nền"], ans: "Thiết bị Input (micro) đã chọn đúng chưa", why: "Chọn sai micro là nguyên nhân phổ biến nhất." },
            { q: "Giọng bé bị rè, vỡ khi nói. Nên làm gì?", options: ["Giảm Microphone level", "Tăng Microphone level lên 100%", "Đổi hình nền", "Tắt Task Manager"], ans: "Giảm Microphone level", why: "Mức thu quá cao làm tín hiệu bị vỡ tiếng." },
            { q: "Ứng dụng không dùng được micro dù đã cắm. Kiểm tra gì?", options: ["Settings → Privacy → Microphone", "Settings → Personalization", "Recycle Bin", "Notepad"], ans: "Settings → Privacy → Microphone", why: "Quyền truy cập micro nằm trong Privacy." },
            { q: "Con trỏ chuột di chuyển quá nhanh. Chỉnh ở đâu?", options: ["Settings → Devices → Mouse → Cursor speed", "Settings → Apps", "Settings → Update", "Control Panel → Programs"], ans: "Settings → Devices → Mouse → Cursor speed", why: "Cursor speed quyết định tốc độ con trỏ." },
            { q: "Bé thuận tay trái. Thiết lập chuột nào nên đổi?", options: ["Primary button sang Right", "Cursor speed lên 20", "Tắt con lăn", "Tắt Night light"], ans: "Primary button sang Right", why: "Đổi nút chính giúp người thuận tay trái dùng tự nhiên hơn." },
            { q: "Nháy đúp hay bị trượt. Nên chỉnh gì?", options: ["Double-click speed", "Độ phân giải", "Tần số quét", "Âm lượng"], ans: "Double-click speed", why: "Tăng tốc độ nháy đúp giúp Windows nhận hai lần nháy gần nhau." },
            { q: "Thói quen nào tốt khi học online?", options: ["Tắt micro khi không phát biểu", "Mở loa mức tối đa", "Đeo tai nghe cả ngày không nghỉ", "Ngồi xa micro 3 mét"], ans: "Tắt micro khi không phát biểu", why: "Giảm tiếng ồn cho lớp và bảo vệ quyền riêng tư." }
        ]
    });

    const storeGame = makeChoiceGame({
        icon: "🛍️",
        title: "Cài An Toàn",
        sub: "Nhận diện nguồn phần mềm an toàn và xử lý 10 tình huống",
        optIcon: "📦",
        finishTitle: "Thợ Săn Ứng Dụng An Toàn!",
        finishText: "Bé đã biết chọn nguồn cài đặt an toàn và nhận diện bẫy phần mềm độc hại!",
        rounds: [
            { q: "Nguồn cài phần mềm an toàn nhất là gì?", options: ["Microsoft Store", "Link trong tin nhắn lạ", "Trang tải miễn phí không rõ nguồn", "Email quảng cáo"], ans: "Microsoft Store", why: "Store kiểm duyệt và cập nhật tự động." },
            { q: "Trang web yêu cầu tắt diệt virus trước khi cài. Bé nên làm gì?", options: ["Đóng trang, không cài", "Tắt diệt virus rồi cài", "Bấm Next thật nhanh", "Gửi link cho bạn"], ans: "Đóng trang, không cài", why: "Phần mềm hợp pháp không bao giờ đòi tắt bảo vệ hệ thống." },
            { q: "Tệp nào nguy hiểm nhất khi nhận từ người lạ?", options: [".exe", ".txt", ".png", ".pdf"], ans: ".exe", why: ".exe là chương trình chạy được, có thể chứa mã độc." },
            { q: "Cài xong ứng dụng, việc kiểm tra nào hợp lý?", options: ["Mở Task Manager xem máy có bị nặng bất thường", "Xóa ổ C:", "Tắt Windows Update", "Đổi mật khẩu Wi-Fi"], ans: "Mở Task Manager xem máy có bị nặng bất thường", why: "Performance cho biết ứng dụng mới có gây tải cao không." },
            { q: "Muốn gỡ ứng dụng đã cài, làm thế nào?", options: ["Settings → Apps → chọn ứng dụng → Uninstall", "Xóa thư mục trong File Explorer", "Kéo biểu tượng vào Recycle Bin", "Đổi tên thư mục ứng dụng"], ans: "Settings → Apps → chọn ứng dụng → Uninstall", why: "Xóa thư mục không gỡ được ứng dụng khỏi hệ thống." },
            { q: "Bản 'crack' phần mềm trả phí có nên dùng?", options: ["Không — thường kèm mã độc và vi phạm bản quyền", "Có — tiết kiệm tiền", "Có nếu tải từ bạn bè", "Có nếu đã quét virus"], ans: "Không — thường kèm mã độc và vi phạm bản quyền", why: "Bản crack gần như luôn bị chèn mã đánh cắp dữ liệu." },
            { q: "Ứng dụng từ Microsoft Store được cập nhật thế nào?", options: ["Tự động khi có bản mới", "Phải tải lại từ đầu", "Không bao giờ cập nhật", "Qua email"], ans: "Tự động khi có bản mới", why: "Store tự cập nhật để vá lỗi và bảo mật." },
            { q: "Quảng cáo 'Cần cập nhật Chrome ngay' từ trang lạ. Nên làm gì?", options: ["Đóng trang, cập nhật qua Store hoặc trong ứng dụng", "Bấm tải ngay", "Nhập mật khẩu", "Tắt diệt virus"], ans: "Đóng trang, cập nhật qua Store hoặc trong ứng dụng", why: "Đây là chiêu giả mạo để dụ tải mã độc." },
            { q: "Ứng dụng miễn phí có luôn an toàn không?", options: ["Không — vẫn cần xem nguồn và các phần mềm kèm theo", "Có — miễn phí là an toàn", "Chỉ an toàn khi tải từ nguồn lạ", "Chỉ an toàn khi tắt diệt virus"], ans: "Không — vẫn cần xem nguồn và các phần mềm kèm theo", why: "Miễn phí không đồng nghĩa an toàn; nguồn tải là yếu tố quyết định." },
            { q: "Ứng dụng đòi quyền micro và camera dù không cần. Nên làm gì?", options: ["Từ chối quyền, kiểm tra Privacy", "Đồng ý hết cho nhanh", "Cài thêm ứng dụng khác", "Tắt máy"], ans: "Từ chối quyền, kiểm tra Privacy", why: "Chỉ cấp quyền cho ứng dụng thật sự cần." }
        ]
    });

    const startupGame = makeChoiceGame({
        icon: "🚀",
        title: "Khởi Động Nhanh",
        sub: "Quyết định nên Giữ hay Tắt 10 ứng dụng khởi động cùng Windows",
        optIcon: "⚙️",
        finishTitle: "Tay Đua Khởi Động!",
        finishText: "Bé đã biết giữ bảo mật và driver, tắt những ứng dụng không cần chạy ngay. Máy sẽ khởi động nhanh hơn!",
        rounds: [
            { q: "Windows Defender (diệt virus) tự chạy khi khởi động", options: ["Giữ bật", "Tắt"], ans: "Giữ bật", why: "Bảo mật phải hoạt động ngay từ khi máy bật." },
            { q: "Driver bàn phím và cảm ứng", options: ["Giữ bật", "Tắt"], ans: "Giữ bật", why: "Tắt driver có thể làm bàn phím/cảm ứng không hoạt động." },
            { q: "Spotify tự mở khi bật máy, bé chỉ nghe nhạc buổi tối", options: ["Tắt", "Giữ bật"], ans: "Tắt", why: "Không cần chạy ngay; mở khi muốn nghe." },
            { q: "Discord (chat) tự chạy, bé chỉ dùng khi rảnh", options: ["Tắt", "Giữ bật"], ans: "Tắt", why: "Ứng dụng chat không cần chiếm RAM ngay khi khởi động." },
            { q: "OneDrive đồng bộ tệp, bé cần tệp ngay khi mở máy", options: ["Giữ bật", "Tắt"], ans: "Giữ bật", why: "Nếu cần tệp đồng bộ ngay thì giữ; nếu không, có thể tắt." },
            { q: "Bấm Disable một ứng dụng trong tab Start-up nghĩa là gì?", options: ["Không tự chạy khi bật máy, vẫn còn trên máy", "Gỡ ứng dụng khỏi máy", "Xóa dữ liệu ứng dụng", "Chuyển ứng dụng sang ổ D:"], ans: "Không tự chạy khi bật máy, vẫn còn trên máy", why: "Disable chỉ bỏ khỏi danh sách tự khởi động." },
            { q: "Startup impact High nghĩa là gì?", options: ["Làm chậm khởi động nhiều", "Rất quan trọng, không được tắt", "Chiếm nhiều dung lượng ổ", "Mới được cập nhật"], ans: "Làm chậm khởi động nhiều", why: "Impact cao = kéo dài thời gian khởi động đáng kể." },
            { q: "Máy vẫn chậm sau khi tắt vài Startup Apps. Kiểm tra gì?", options: ["Dung lượng trống ổ C: và số tab trình duyệt", "Màu hình nền", "Tần số quét", "Tên máy"], ans: "Dung lượng trống ổ C: và số tab trình duyệt", why: "Ổ C: gần đầy và quá nhiều tab cũng làm máy chậm." },
            { q: "Phần mềm 'tăng tốc máy' miễn phí nên dùng không?", options: ["Không — thường tự cài thêm và làm máy chậm hơn", "Có — luôn hiệu quả", "Có nếu tải từ nguồn lạ", "Có nếu tắt diệt virus"], ans: "Không — thường tự cài thêm và làm máy chậm hơn", why: "Task Manager là đủ; 'optimizer' lạ thường là nguyên nhân gây chậm." },
            { q: "Muốn đo máy nhẹ hơn sau khi tắt Startup Apps, xem ở đâu?", options: ["Task Manager → Performance", "Paint", "Notepad", "Microsoft Store"], ans: "Task Manager → Performance", why: "Performance cho thấy CPU/RAM/Disk ngay sau khởi động." }
        ]
    });

    const securityGame = makeChoiceGame({
        icon: "🛡️",
        title: "Bảo Mật Máy",
        sub: "8 câu về cập nhật, virus và bảo vệ máy",
        optIcon: "🛡️",
        finishTitle: "Hiệp Sĩ Bảo Vệ Windows!",
        finishText: "Bé đã nắm cập nhật, quét virus và thói quen giữ máy an toàn!",
        rounds: [
            { q: "Vì sao cần cập nhật Windows thường xuyên?", options: ["Vá lỗi bảo mật và sửa lỗi hệ thống", "Đổi màu màn hình", "Xóa tệp cũ", "Tăng dung lượng ổ"], ans: "Vá lỗi bảo mật và sửa lỗi hệ thống", why: "Phần lớn bản cập nhật là vá lỗ hổng bảo mật." },
            { q: "Windows Update nằm ở đâu?", options: ["Settings → Update & Security", "Settings → Personalization", "File Explorer", "Task Manager"], ans: "Settings → Update & Security", why: "Cả Windows Update và Windows Security ở đây." },
            { q: "Active hours dùng để làm gì?", options: ["Ngăn Windows tự khởi động lại trong giờ dùng máy", "Đếm giờ chơi game", "Tăng pin", "Đổi giờ hệ thống"], ans: "Ngăn Windows tự khởi động lại trong giờ dùng máy", why: "Đặt Active hours thay vì tắt Windows Update." },
            { q: "Phần mềm diệt virus có sẵn trong Windows 10 tên là gì?", options: ["Windows Defender", "Windows Media Player", "Notepad", "Paint"], ans: "Windows Defender", why: "Defender bảo vệ máy mà không cần mua thêm." },
            { q: "Quick scan khác Full scan thế nào?", options: ["Quick nhanh ở vị trí trọng yếu, Full quét toàn bộ", "Full nhanh hơn", "Hai loại giống nhau", "Quick chỉ quét ảnh"], ans: "Quick nhanh ở vị trí trọng yếu, Full quét toàn bộ", why: "Quick vài phút, Full kỹ hơn nhưng lâu hơn." },
            { q: "Defender báo 'Threat found', bé nên làm gì?", options: ["Quarantine hoặc Remove", "Bấm Allow", "Tắt Defender", "Bỏ qua"], ans: "Quarantine hoặc Remove", why: "Cách ly/xóa là hành động an toàn." },
            { q: "Ransomware là gì?", options: ["Mã độc khóa tệp và đòi tiền chuộc", "Phần mềm chỉnh ảnh", "Bản cập nhật", "Loại ổ cứng"], ans: "Mã độc khóa tệp và đòi tiền chuộc", why: "Ransomware mã hóa dữ liệu để tống tiền." },
            { q: "Cài hai phần mềm diệt virus cùng lúc?", options: ["Không nên — chúng tranh nhau và làm máy chậm", "Nên — an toàn gấp đôi", "Nên — máy nhanh hơn", "Chỉ nên trên Windows 7"], ans: "Không nên — chúng tranh nhau và làm máy chậm", why: "Một phần mềm diệt virus là đủ." }
        ]
    });

    const fixitGame = makeChoiceGame({
        icon: "🔧",
        title: "Xử Lý Sự Cố",
        sub: "Chọn cách xử lý đúng cho 8 sự cố thường gặp",
        optIcon: "🔧",
        finishTitle: "Thợ Săn Lỗi!",
        finishText: "Bé đã biết xử lý sự cố theo đúng thứ tự từ nhẹ đến mạnh!",
        rounds: [
            { q: "Máy chậm, quạt kêu to. Việc nên làm đầu tiên?", options: ["Mở Task Manager xem CPU/RAM/Disk", "Cài lại Windows", "Tháo máy", "Xóa ổ C:"], ans: "Mở Task Manager xem CPU/RAM/Disk", why: "Đo trước khi chữa — luôn luôn." },
            { q: "Chỉ một ứng dụng treo, các app khác bình thường. Làm gì?", options: ["End task ứng dụng đó", "Cài lại Windows", "Xóa ổ D:", "Đổi mật khẩu"], ans: "End task ứng dụng đó", why: "Phạm vi lỗi chỉ ở ứng dụng đó." },
            { q: "Wi-Fi có dấu ⚠️. Thử gì trước?", options: ["Bật/tắt Wi-Fi, kiểm tra chế độ máy bay", "Xóa Documents", "Cài driver mới", "Mở Task Manager"], ans: "Bật/tắt Wi-Fi, kiểm tra chế độ máy bay", why: "Cách nhẹ nhất trước." },
            { q: "Không có âm thanh khi xem video. Kiểm tra gì?", options: ["Biểu tượng loa và thiết bị Output", "Độ phân giải", "Tần số quét", "Hình nền"], ans: "Biểu tượng loa và thiết bị Output", why: "Tắt tiếng hoặc chọn sai thiết bị là nguyên nhân phổ biến." },
            { q: "Màn hình đen nhưng máy vẫn chạy. Thử gì?", options: ["Di chuột, bấm phím, kiểm tra cáp", "Xóa thư mục Windows", "Tắt Defender", "Cài ứng dụng mới"], ans: "Di chuột, bấm phím, kiểm tra cáp", why: "Có thể màn hình đang tắt hoặc cáp lỏng." },
            { q: "Không in được. Kiểm tra gì?", options: ["Máy in đã bật và cùng Wi-Fi chưa", "Đổi hình nền", "Tắt máy", "Xóa ổ C:"], ans: "Máy in đã bật và cùng Wi-Fi chưa", why: "Máy in cần bật và cùng mạng với máy tính." },
            { q: "Bàn phím gõ ra ký tự lạ. Nguyên nhân thường gặp?", options: ["Sai layout ngôn ngữ (VI/EN)", "Hết pin chuột", "Sai tần số quét", "Ổ C: đầy"], ans: "Sai layout ngôn ngữ (VI/EN)", why: "Kiểm tra layout trong Time & Language." },
            { q: "Đã thử hết cách mà máy vẫn lỗi. Nên làm gì?", options: ["Nhờ người lớn hoặc thợ kỹ thuật", "Tự tháo máy", "Xóa toàn bộ ổ C:", "Bỏ mặc"], ans: "Nhờ người lớn hoặc thợ kỹ thuật", why: "Biết giới hạn của mình cũng là kỹ năng." }
        ]
    });

    const browserGame = makeChoiceGame({
        icon: "🌐",
        title: "Đọc Địa Chỉ Web",
        sub: "8 câu về URL, HTTPS và trang giả mạo",
        optIcon: "🌐",
        finishTitle: "Nhà Thám Hiểm Web!",
        finishText: "Bé đã đọc được URL và biết khi nào được nhập mật khẩu!",
        rounds: [
            { q: "https:// khác http:// ở điểm nào?", options: ["Có mã hóa, hiện ổ khóa 🔒", "Nhanh hơn", "Không cần mạng", "Miễn phí"], ans: "Có mã hóa, hiện ổ khóa 🔒", why: "Chữ s = secure, dữ liệu được mã hóa." },
            { q: "Trong https://edu.vn/bai-hoc, tên miền là gì?", options: ["edu.vn", "https://", "/bai-hoc", "www"], ans: "edu.vn", why: "Tên miền là phần ngay sau giao thức." },
            { q: "Địa chỉ nào đáng ngờ nhất?", options: ["micros0ft.com", "wikipedia.org", "edu.vn", "github.com"], ans: "micros0ft.com", why: "Số 0 thay chữ o là chiêu giả mạo." },
            { q: "Phím tắt mở thẻ mới trong Edge?", options: ["Ctrl + T", "Ctrl + W", "Alt + F4", "Win + E"], ans: "Ctrl + T", why: "Ctrl+T mở tab, Ctrl+W đóng tab." },
            { q: "Khi nào được nhập mật khẩu?", options: ["Khi tự gõ địa chỉ chính thức và có ổ khóa", "Khi bấm link trong tin nhắn", "Khi trang hứa tặng quà", "Khi trang đòi OTP"], ans: "Khi tự gõ địa chỉ chính thức và có ổ khóa", why: "Tự gõ địa chỉ là cách an toàn nhất." },
            { q: "Nút ← trên Edge làm gì?", options: ["Quay lại trang vừa xem", "Tải lại trang", "Mở tab mới", "Lưu bookmark"], ans: "Quay lại trang vừa xem", why: "← là Back, → là Forward." },
            { q: "Đuôi tên miền nào thường bị lạm dụng để lừa đảo?", options: [".win, .xyz, .top", ".edu, .gov", ".vn", ".org"], ans: ".win, .xyz, .top", why: "Đuôi rẻ, ít kiểm soát hay bị lạm dụng." },
            { q: "Ctrl + Shift + N trong Edge mở gì?", options: ["Cửa sổ InPrivate", "Trang cài đặt", "Trang tải xuống", "Lịch sử"], ans: "Cửa sổ InPrivate", why: "InPrivate không lưu lịch sử trên máy." }
        ]
    });

    const licenseGame = makeChoiceGame({
        icon: "📦",
        title: "Giấy Phép Phần Mềm",
        sub: "8 câu về Freeware, Shareware và Open Source",
        optIcon: "📦",
        finishTitle: "Chuyên Gia Phần Mềm!",
        finishText: "Bé đã phân biệt được các loại phần mềm và quyền sử dụng!",
        rounds: [
            { q: "Freeware nghĩa là gì?", options: ["Miễn phí nhưng không công khai mã nguồn", "Phải mua", "Công khai mã nguồn", "Chỉ dùng thử 30 ngày"], ans: "Miễn phí nhưng không công khai mã nguồn", why: "Miễn phí về tiền, mã nguồn vẫn đóng." },
            { q: "Open Source khác Freeware ở điểm nào?", options: ["Công khai mã nguồn để xem và sửa", "Đắt hơn", "Không dùng được lâu", "Không có giao diện"], ans: "Công khai mã nguồn để xem và sửa", why: "Open source cho phép xem/sửa mã." },
            { q: "Shareware là gì?", options: ["Dùng thử một thời gian rồi phải mua", "Miễn phí vĩnh viễn", "Luôn có mã nguồn mở", "Phần mềm của Microsoft"], ans: "Dùng thử một thời gian rồi phải mua", why: "Shareware là bản dùng thử có giới hạn." },
            { q: "Phần mềm nào là open source?", options: ["VLC", "Microsoft Office", "Photoshop", "Windows 10"], ans: "VLC", why: "VLC, Firefox, Scratch, Python là open source." },
            { q: "Hết hạn dùng thử, bé nên làm gì?", options: ["Nhờ người lớn mua hoặc tìm phần mềm miễn phí thay thế", "Tìm key crack", "Tắt diệt virus", "Đổi ngày hệ thống"], ans: "Nhờ người lớn mua hoặc tìm phần mềm miễn phí thay thế", why: "Crack vi phạm bản quyền và dễ dính mã độc." },
            { q: "Giấy phép phần mềm quy định điều gì?", options: ["Bé được phép làm gì với phần mềm", "Giá máy tính", "Tốc độ mạng", "Kích thước màn hình"], ans: "Bé được phép làm gì với phần mềm", why: "License quy định quyền dùng, xem, sửa, chia sẻ." },
            { q: "Câu nào ĐÚNG?", options: ["Miễn phí không có nghĩa là mã nguồn mở", "Mã nguồn mở luôn đắt tiền", "Mọi phần mềm miễn phí đều open source", "Shareware là miễn phí mãi mãi"], ans: "Miễn phí không có nghĩa là mã nguồn mở", why: "Hai khái niệm khác nhau: tiền và quyền với mã nguồn." },
            { q: "Trước khi cài phần mềm, nên hỏi gì?", options: ["Có bản miễn phí không, đòi quyền gì, ai phát hành", "Phần mềm màu gì", "Có nhiều người dùng không", "Tên có dài không"], ans: "Có bản miễn phí không, đòi quyền gì, ai phát hành", why: "Ba câu hỏi về nguồn, quyền và nhà phát hành." }
        ]
    });

    const githubGame = makeChoiceGame({
        icon: "🐙",
        title: "Kho Mã Nguồn",
        sub: "8 câu về GitHub: repo, commit, branch, pull request",
        optIcon: "🐙",
        finishTitle: "Nhà Khám Phá GitHub!",
        finishText: "Bé đã hiểu cách cả thế giới cùng làm phần mềm trên GitHub!",
        rounds: [
            { q: "Repository là gì?", options: ["Kho chứa mã nguồn của dự án", "Một loại virus", "Tên ngôn ngữ lập trình", "Trang chủ GitHub"], ans: "Kho chứa mã nguồn của dự án", why: "Repo chứa mã và lịch sử thay đổi." },
            { q: "Commit là gì?", options: ["Một lần lưu thay đổi kèm lời nhắn", "Một loại tệp ảnh", "Tên nhánh chính", "Nút tải về"], ans: "Một lần lưu thay đổi kèm lời nhắn", why: "Commit ghi lại em đã đổi gì." },
            { q: "Branch dùng để làm gì?", options: ["Thử nghiệm mà không ảnh hưởng bản chính", "Xóa dự án", "Đổi mật khẩu", "Tăng tốc mạng"], ans: "Thử nghiệm mà không ảnh hưởng bản chính", why: "Nhánh là tờ giấy nháp an toàn." },
            { q: "Tệp nào đọc đầu tiên trong repo?", options: ["README.md", ".gitignore", "package-lock.json", "LICENSE"], ans: "README.md", why: "README hướng dẫn dự án." },
            { q: "Pull request là gì?", options: ["Đề nghị gộp nhánh của em vào bản chính", "Tải mã về máy", "Xóa commit", "Tạo tài khoản"], ans: "Đề nghị gộp nhánh của em vào bản chính", why: "PR là cách góp thay đổi cho dự án." },
            { q: "Issue dùng để làm gì?", options: ["Báo lỗi hoặc đề xuất cải tiến", "Lưu mật khẩu", "Đăng ảnh", "Chơi game"], ans: "Báo lỗi hoặc đề xuất cải tiến", why: "Issue là nơi thảo luận lỗi." },
            { q: "Dấu hiệu dự án đáng tin trên GitHub?", options: ["Nhiều ⭐, nhiều người đóng góp, cập nhật gần đây", "Tên nghe hay", "Có nhiều ảnh", "Giao diện màu đẹp"], ans: "Nhiều ⭐, nhiều người đóng góp, cập nhật gần đây", why: "Chỉ số hoạt động phản ánh độ tin cậy." },
            { q: "Có nên chạy ngay mã tải từ GitHub?", options: ["Không, chỉ khi đã hiểu và tin nguồn", "Có, luôn luôn", "Có nếu tên hay", "Có nếu nhiều ⭐"], ans: "Không, chỉ khi đã hiểu và tin nguồn", why: "Ai cũng đăng được mã, cần kiểm tra trước." }
        ]
    });

    const copyrightGame = makeChoiceGame({
        icon: "©️",
        title: "Bản Quyền Số",
        sub: "8 câu về MIT, GPL và Creative Commons",
        optIcon: "©️",
        finishTitle: "Hiệp Sĩ Bản Quyền!",
        finishText: "Bé đã biết dùng tài nguyên số đúng cách và ghi công đầy đủ!",
        rounds: [
            { q: "Tải được một ảnh nghĩa là gì?", options: ["Chỉ được xem; đăng lại cần giấy phép hoặc xin phép", "Được dùng tự do mọi mục đích", "Được bán lại", "Được xóa tên tác giả"], ans: "Chỉ được xem; đăng lại cần giấy phép hoặc xin phép", why: "Tải được không đồng nghĩa với được dùng tự do." },
            { q: "MIT yêu cầu gì?", options: ["Giữ dòng ghi công tác giả", "Phải mở mã bản sửa", "Cấm dùng thương mại", "Phải trả tiền"], ans: "Giữ dòng ghi công tác giả", why: "MIT rất thoáng, chỉ cần ghi công." },
            { q: "GPL có điểm đặc biệt gì?", options: ["Phát hành bản sửa thì phải mở mã", "Cấm sửa mã", "Cấm dùng cá nhân", "Không cần ghi công"], ans: "Phát hành bản sửa thì phải mở mã", why: "GPL buộc chia sẻ lại mã nguồn." },
            { q: "CC BY nghĩa là gì?", options: ["Được dùng nếu ghi công tác giả", "Cấm dùng", "Chỉ dùng trong trường học", "Phải trả tiền"], ans: "Được dùng nếu ghi công tác giả", why: "BY = attribution = ghi công." },
            { q: "CC BY-NC cấm điều gì?", options: ["Dùng cho mục đích thương mại", "Ghi công", "Chia sẻ", "Tải về"], ans: "Dùng cho mục đích thương mại", why: "NC = non-commercial." },
            { q: "CC BY-ND cấm điều gì?", options: ["Chỉnh sửa tác phẩm", "Ghi công", "Tải về", "Chia sẻ nguyên bản"], ans: "Chỉnh sửa tác phẩm", why: "ND = no derivatives." },
            { q: "Ghi công đúng cách gồm gì?", options: ["Tên tác giả, tên giấy phép, đường dẫn nguồn", "Chỉ tên tác giả", "Chỉ đường dẫn", "Không cần gì"], ans: "Tên tác giả, tên giấy phép, đường dẫn nguồn", why: "Đủ ba thông tin để kiểm tra lại." },
            { q: "Nguồn ảnh an toàn về giấy phép?", options: ["Wikimedia Commons", "Ảnh không rõ nguồn trên mạng", "Ảnh chụp từ sách", "Ảnh trong nhóm chat"], ans: "Wikimedia Commons", why: "Wikimedia ghi rõ giấy phép từng ảnh." }
        ]
    });

    const htmltagsGame = makeChoiceGame({
        icon: "🏷️",
        title: "Thẻ HTML",
        sub: "8 câu về các thẻ HTML cơ bản",
        optIcon: "🏷️",
        finishTitle: "Kiến Trúc Sư Web!",
        finishText: "Bé đã thuộc các thẻ HTML cơ bản để xây trang web!",
        rounds: [
            { q: "Thẻ nào tạo tiêu đề lớn nhất?", options: ["h1", "p", "li", "div"], ans: "h1", why: "h1 là tiêu đề cấp 1, lớn nhất." },
            { q: "Thẻ nào tạo đoạn văn?", options: ["p", "h1", "ul", "img"], ans: "p", why: "p = paragraph, đoạn văn." },
            { q: "Thẻ nào tạo danh sách gạch đầu dòng?", options: ["ul + li", "p + br", "h1 + h2", "div + span"], ans: "ul + li", why: "ul là danh sách, li là từng mục." },
            { q: "Thẻ nào hiển thị hình ảnh?", options: ["img", "picture-box", "img src", "show"], ans: "img", why: "img với thuộc tính src để chỉ đường dẫn ảnh." },
            { q: "Thẻ nào chứa nội dung người xem thấy?", options: ["body", "head", "title", "meta"], ans: "body", why: "Mọi thứ trong body mới hiện ra." },
            { q: "Thẻ nào tạo nút bấm?", options: ["button", "click", "input-text", "div"], ans: "button", why: "button tạo nút bấm." },
            { q: "Thuộc tính nào chỉ đường dẫn ảnh?", options: ["href", "src", "id", "class"], ans: "src", why: "src = source, nguồn ảnh." },
            { q: "Đóng thẻ h1 đúng là?", options: ["</h1>", "<h1/>", "<\/h1>", "/h1"], ans: "</h1>", why: "Thẻ đóng có dấu / trước tên." }
        ]
    });

    const formquizGame = makeChoiceGame({
        icon: "📝",
        title: "Biểu Mẫu Web",
        sub: "8 câu về form, input và kiểm tra dữ liệu",
        optIcon: "📝",
        finishTitle: "Thợ Xây Biểu Mẫu!",
        finishText: "Bé đã biết tạo form và kiểm tra dữ liệu trước khi dùng!",
        rounds: [
            { q: "Thẻ nào tạo ô nhập chữ?", options: ["input type=\"text\"", "select", "label", "div"], ans: "input type=\"text\"", why: "input type text là ô nhập chữ." },
            { q: "Thẻ nào tạo danh sách chọn một?", options: ["select + option", "input text", "textarea", "checkbox"], ans: "select + option", why: "select chứa nhiều option." },
            { q: "Làm sao lấy dữ liệu người dùng nhập?", options: [".value", ".innerText", ".text", ".getText"], ans: ".value", why: "value chứa dữ liệu của ô nhập." },
            { q: "label dùng để làm gì?", options: ["Đặt nhãn cho ô nhập", "Tạo nút", "Tạo bảng", "Chạy JavaScript"], ans: "Đặt nhãn cho ô nhập", why: "Label mô tả ô nhập." },
            { q: "Thuộc tính nào bắt buộc nhập?", options: ["required", "placeholder", "max", "id"], ans: "required", why: "required buộc nhập." },
            { q: "Ô nhập số dùng type nào?", options: ["number", "text", "checkbox", "radio"], ans: "number", why: "type number chỉ cho nhập số." },
            { q: "Vì sao phải kiểm tra dữ liệu?", options: ["Người dùng có thể bỏ trống hoặc nhập sai", "Để trang đẹp hơn", "Để tăng tốc mạng", "Để tiết kiệm pin"], ans: "Người dùng có thể bỏ trống hoặc nhập sai", why: "Không bao giờ tin dữ liệu người dùng." },
            { q: "textarea dùng cho gì?", options: ["Nhập đoạn văn dài", "Chọn nhiều", "Tạo nút", "Tạo tiêu đề"], ans: "Nhập đoạn văn dài", why: "textarea cho nhiều dòng chữ." }
        ]
    });

    const cssquizGame = makeChoiceGame({
        icon: "🎨",
        title: "CSS Căn Bản",
        sub: "8 câu về màu sắc, selector và thuộc tính",
        optIcon: "🎨",
        finishTitle: "Nghệ Sĩ CSS!",
        finishText: "Bé đã biết dùng CSS để làm trang web dễ đọc và đẹp!",
        rounds: [
            { q: "Mã #ff0000 là màu gì?", options: ["Đỏ", "Xanh lá", "Xanh dương", "Trắng"], ans: "Đỏ", why: "RRGGBB với RR lớn nhất là đỏ." },
            { q: ".highlight chọn phần tử nào?", options: ["Có class=\"highlight\"", "Có id=\"highlight\"", "Thẻ highlight", "Tất cả"], ans: "Có class=\"highlight\"", why: "Dấu chấm là class." },
            { q: "#out chọn phần tử nào?", options: ["Có id=\"out\"", "Có class=\"out\"", "Thẻ out", "Thẻ p"], ans: "Có id=\"out\"", why: "Dấu # là id." },
            { q: "Thuộc tính bo góc là?", options: ["border-radius", "box-shadow", "margin", "padding"], ans: "border-radius", why: "border-radius bo góc." },
            { q: "line-height dễ đọc nhất?", options: ["1.5 – 1.7", "0.5", "5", "0.8"], ans: "1.5 – 1.7", why: "1.5–1.7 là khoảng thoải mái cho mắt." },
            { q: "padding khác margin thế nào?", options: ["padding trong, margin ngoài", "Giống hệt", "padding là màu nền", "margin là viền"], ans: "padding trong, margin ngoài", why: "Padding ở trong, margin ở ngoài." },
            { q: "Cỡ chữ nội dung chính nên là?", options: ["16–18px", "8px", "10px", "40px"], ans: "16–18px", why: "16–18px dễ đọc trên màn hình." },
            { q: "Lỗi thiết kế phổ biến của người mới?", options: ["Quá nhiều màu và chữ quá nhỏ", "Quá ít màu", "Bo góc quá ít", "Không dùng ảnh"], ans: "Quá nhiều màu và chữ quá nhỏ", why: "Ít màu và chữ đủ lớn là nguyên tắc vàng." }
        ]
    });

    const jsbasicsGame = makeChoiceGame({
        icon: "⚙️",
        title: "JavaScript Căn Bản",
        sub: "8 câu về biến, kiểu dữ liệu và DOM",
        optIcon: "⚙️",
        finishTitle: "Pháp Sư Biến Số!",
        finishText: "Bé đã nắm biến, phép tính và cách cập nhật trang bằng JavaScript!",
        rounds: [
            { q: "let dùng khi nào?", options: ["Khi giá trị sẽ thay đổi", "Khi giá trị cố định", "Không bao giờ", "Chỉ cho chuỗi"], ans: "Khi giá trị sẽ thay đổi", why: "let cho phép gán lại giá trị." },
            { q: "const dùng khi nào?", options: ["Khi giá trị không đổi", "Khi cần tính toán", "Khi in ra màn hình", "Khi tạo mảng"], ans: "Khi giá trị không đổi", why: "const là hằng, không gán lại được." },
            { q: "7 % 2 bằng bao nhiêu?", options: ["1", "3", "3.5", "0"], ans: "1", why: "% là chia lấy dư." },
            { q: "\"5\" + 3 bằng gì?", options: ["\"53\"", "8", "15", "Lỗi"], ans: "\"53\"", why: "Chuỗi + số sẽ nối chuỗi." },
            { q: "innerText dùng để làm gì?", options: ["Hiện chữ lên trang", "In ra Console", "Tạo biến", "Đổi màu"], ans: "Hiện chữ lên trang", why: "innerText đặt chữ vào phần tử." },
            { q: "console.log hiện ở đâu?", options: ["Tab Console trong DevTools", "Trên trang web", "Trong Notepad", "File Explorer"], ans: "Tab Console trong DevTools", why: "console.log chỉ hiện trong DevTools." },
            { q: "Cách đặt tên biến đúng?", options: ["diemToan", "điểm toán", "2diem", "diem-toan"], ans: "diemToan", why: "camelCase, không dấu, không bắt đầu bằng số." },
            { q: "getElementById dùng để làm gì?", options: ["Tìm phần tử theo id", "Tạo tệp mới", "Đổi màu nền", "Xóa trang"], ans: "Tìm phần tử theo id", why: "Nó tìm phần tử có id tương ứng." }
        ]
    });

    const jsifGame = makeChoiceGame({
        icon: "🔀",
        title: "Điều Kiện If/Else",
        sub: "8 câu về so sánh, logic và luật chơi",
        optIcon: "🔀",
        finishTitle: "Trọng Tài Điều Kiện!",
        finishText: "Bé đã viết được luật chơi bằng điều kiện rõ ràng!",
        rounds: [
            { q: "Toán tử so sánh bằng cả kiểu?", options: ["===", "==", "=", "=>"], ans: "===", why: "=== so sánh nghiêm, không đổi kiểu." },
            { q: "\"5\" === 5 cho kết quả gì?", options: ["false", "true", "Lỗi", "undefined"], ans: "false", why: "Khác kiểu nên false." },
            { q: "&& nghĩa là gì?", options: ["VÀ — cả hai phải đúng", "HOẶC", "PHỦ ĐỊNH", "BẰNG"], ans: "VÀ — cả hai phải đúng", why: "&& yêu cầu tất cả điều kiện đúng." },
            { q: "|| nghĩa là gì?", options: ["HOẶC — một điều kiện đúng là đủ", "VÀ", "PHỦ ĐỊNH", "SO SÁNH"], ans: "HOẶC — một điều kiện đúng là đủ", why: "|| chỉ cần một điều kiện đúng." },
            { q: "Nhánh else chạy khi nào?", options: ["Khi mọi điều kiện trên đều sai", "Khi điều kiện đầu đúng", "Luôn luôn", "Không bao giờ"], ans: "Khi mọi điều kiện trên đều sai", why: "else là trường hợp còn lại." },
            { q: "isNaN(so) dùng để kiểm tra gì?", options: ["Giá trị không phải số", "Giá trị rỗng", "Giá trị âm", "Giá trị chẵn"], ans: "Giá trị không phải số", why: "isNaN = is Not a Number." },
            { q: "Vì sao đặt điều kiện chặt nhất lên trước?", options: ["JS dừng ở điều kiện đúng đầu tiên", "Để code ngắn hơn", "Để máy chạy nhanh hơn", "Không có lý do"], ans: "JS dừng ở điều kiện đúng đầu tiên", why: "Thứ tự ảnh hưởng kết quả." },
            { q: "Trong kéo–búa–bao, khi nào là hòa?", options: ["Khi hai bên chọn giống nhau", "Khi em chọn búa", "Khi máy chọn bao", "Luôn luôn"], ans: "Khi hai bên chọn giống nhau", why: "Giống nhau thì hòa." }
        ]
    });

    const jsloopGame = makeChoiceGame({
        icon: "🔁",
        title: "Mảng Và Vòng Lặp",
        sub: "8 câu về mảng, for và forEach",
        optIcon: "🔁",
        finishTitle: "Bậc Thầy Vòng Lặp!",
        finishText: "Bé đã xử lý được mọi danh sách bằng mảng và vòng lặp!",
        rounds: [
            { q: "Phần tử đầu tiên của mảng có chỉ số mấy?", options: ["0", "1", "2", "-1"], ans: "0", why: "Mảng bắt đầu từ 0." },
            { q: "Làm sao biết mảng có bao nhiêu phần tử?", options: [".length", ".size", ".count", ".total"], ans: ".length", why: "length là số phần tử." },
            { q: "push dùng để làm gì?", options: ["Thêm phần tử vào cuối mảng", "Xóa phần tử đầu", "Đảo mảng", "Sắp xếp"], ans: "Thêm phần tử vào cuối mảng", why: "push thêm vào cuối." },
            { q: "pop dùng để làm gì?", options: ["Xóa phần tử cuối", "Thêm phần tử", "Tìm vị trí", "Nối chuỗi"], ans: "Xóa phần tử cuối", why: "pop lấy/xóa phần tử cuối." },
            { q: "for...of dùng khi nào?", options: ["Chỉ cần từng phần tử của mảng", "Cần chỉ số i", "Lặp vô hạn", "Đổi màu"], ans: "Chỉ cần từng phần tử của mảng", why: "for...of duyệt giá trị trực tiếp." },
            { q: "Vòng lặp vô hạn xảy ra khi nào?", options: ["Điều kiện không bao giờ sai (quên i++)", "Mảng quá dài", "Thiếu dấu nháy", "Dùng forEach"], ans: "Điều kiện không bao giờ sai (quên i++)", why: "Thiếu bước tăng biến đếm gây treo." },
            { q: "indexOf trả về gì khi không tìm thấy?", options: ["-1", "0", "null", "Lỗi"], ans: "-1", why: "indexOf trả -1 khi không có." },
            { q: "Cách nào nhanh hơn khi thêm nhiều phần tử HTML?", options: ["Gom vào biến rồi gán một lần", "innerHTML += trong vòng lặp", "alert()", "console.log()"], ans: "Gom vào biến rồi gán một lần", why: "Gán một lần giảm số lần vẽ lại." }
        ]
    });

    const algorithmGame = makeChoiceGame({
        icon: "🧠",
        title: "Thuật Toán",
        sub: "8 câu về thuật toán, giả mã và chia nhỏ vấn đề",
        optIcon: "🧠",
        finishTitle: "Nhà Tư Duy Thuật Toán!",
        finishText: "Bé đã biết chia nhỏ vấn đề và kiểm tra thuật toán trước khi code!",
        rounds: [
            { q: "Thuật toán là gì?", options: ["Dãy bước rõ ràng để giải một bài toán", "Một ngôn ngữ lập trình", "Một loại máy tính", "Một tệp HTML"], ans: "Dãy bước rõ ràng để giải một bài toán", why: "Thuật toán là các bước có thứ tự." },
            { q: "Thuật toán tốt phải có?", options: ["Đầu vào, các bước rõ ràng, đầu ra", "Càng nhiều bước càng tốt", "Chỉ cần đầu ra", "Không cần kết thúc"], ans: "Đầu vào, các bước rõ ràng, đầu ra", why: "Ba phần cơ bản của thuật toán." },
            { q: "Kỹ năng quan trọng nhất khi giải bài toán lớn?", options: ["Chia nhỏ thành bài toán con", "Viết code thật nhanh", "Dùng nhiều thư viện", "Đổi màu giao diện"], ans: "Chia nhỏ thành bài toán con", why: "Chia nhỏ giúp giải từng phần." },
            { q: "Giả mã (pseudo-code) là gì?", options: ["Các bước viết bằng ngôn ngữ thường", "Mã máy", "Một loại virus", "Tệp CSS"], ans: "Các bước viết bằng ngôn ngữ thường", why: "Giả mã là bản nháp bằng tiếng Việt." },
            { q: "Dry run là gì?", options: ["Chạy thuật toán bằng tay với số cụ thể", "Chạy code trên máy nhanh", "Xóa code", "Cài lại hệ điều hành"], ans: "Chạy thuật toán bằng tay với số cụ thể", why: "Dry run giúp phát hiện lỗi trước khi code." },
            { q: "Đặc điểm nào KHÔNG phải của thuật toán tốt?", options: ["Lặp vô hạn", "Rõ ràng", "Hữu hạn", "Hiệu quả"], ans: "Lặp vô hạn", why: "Thuật toán phải kết thúc." },
            { q: "Kiểm tra thuật toán với dữ liệu nào?", options: ["Bình thường, biên và bất thường", "Chỉ dữ liệu đẹp", "Chỉ số 0", "Chỉ số âm"], ans: "Bình thường, biên và bất thường", why: "Ba loại dữ liệu giúp phát hiện lỗi." },
            { q: "Bước đầu tiên khi giải bài toán?", options: ["Hiểu đầu vào và đầu ra", "Viết CSS", "Cài phần mềm", "Đổi tên tệp"], ans: "Hiểu đầu vào và đầu ra", why: "Hiểu đề trước khi làm." }
        ]
    });

    const promptingGame = makeChoiceGame({
        icon: "✍️",
        title: "Prompt Chuẩn Kỹ Sư",
        sub: "8 câu về cách viết prompt hiệu quả",
        optIcon: "✍️",
        finishTitle: "Kiến Trúc Sư Prompt!",
        finishText: "Bé đã viết được prompt rõ ràng để AI làm đúng ý!",
        rounds: [
            { q: "Prompt tốt gồm mấy phần chính?", options: ["4: vai trò, bối cảnh, yêu cầu, ràng buộc", "1", "2", "7"], ans: "4: vai trò, bối cảnh, yêu cầu, ràng buộc", why: "Bốn phần tạo nên prompt chuẩn kỹ sư." },
            { q: "Phần 'bối cảnh' để làm gì?", options: ["Cho AI biết em đang dùng gì và đã biết gì", "Khen AI", "Yêu cầu màu sắc", "Xin lỗi AI"], ans: "Cho AI biết em đang dùng gì và đã biết gì", why: "Bối cảnh giúp AI chọn cách làm phù hợp." },
            { q: "Ràng buộc là gì?", options: ["Giới hạn phải giữ (1 tệp, không thư viện…)", "Lời cảm ơn", "Tên dự án", "Màu nền"], ans: "Giới hạn phải giữ (1 tệp, không thư viện…)", why: "Ràng buộc định hình kết quả." },
            { q: "Prompt nào tốt hơn?", options: ["Tạo game hứng trái cây, giỏ theo chuột, trượt 3 lần thì kết thúc", "Làm game giúp mình", "Game", "Làm gì đó vui vui"], ans: "Tạo game hứng trái cây, giỏ theo chuột, trượt 3 lần thì kết thúc", why: "Rõ ràng thì kết quả đúng ý." },
            { q: "Khi AI trả lời sai, nên làm gì?", options: ["Nói rõ cái sai, dán lỗi, giới hạn phạm vi sửa", "Bỏ cuộc", "Yêu cầu làm lại toàn bộ", "Đổi máy"], ans: "Nói rõ cái sai, dán lỗi, giới hạn phạm vi sửa", why: "Phản hồi cụ thể giúp AI sửa đúng." },
            { q: "Muốn tự làm bài, nên viết prompt thế nào?", options: ["Chỉ gợi ý hướng làm, đừng viết code", "Viết hết code cho mình", "Làm nhanh lên", "Sửa hết đi"], ans: "Chỉ gợi ý hướng làm, đừng viết code", why: "Yêu cầu chỉ gợi ý giúp em tự học." },
            { q: "Vì sao không nên gộp nhiều việc trong một prompt?", options: ["AI dễ làm dở tất cả", "Prompt dài quá", "Máy chậm", "Không có lý do"], ans: "AI dễ làm dở tất cả", why: "Chia nhỏ giúp kết quả tốt hơn." },
            { q: "Thông tin nào nên có khi báo lỗi cho AI?", options: ["Thông báo lỗi nguyên văn và code liên quan", "Chỉ nói 'lỗi rồi'", "Chỉ gửi ảnh mờ", "Không cần gì"], ans: "Thông báo lỗi nguyên văn và code liên quan", why: "Lỗi cụ thể giúp AI chẩn đoán nhanh." }
        ]
    });

    const debuggingGame = makeChoiceGame({
        icon: "🔎",
        title: "Truy Tìm Lỗi",
        sub: "8 câu về đọc lỗi và sửa lỗi",
        optIcon: "🔎",
        finishTitle: "Thám Tử Lỗi!",
        finishText: "Bé đã biết đọc thông báo lỗi và sửa theo quy trình!",
        rounds: [
            { q: "Lỗi cú pháp xảy ra khi nào?", options: ["Code viết sai quy tắc nên không chạy được", "Kết quả tính sai", "Máy hết pin", "Mạng chậm"], ans: "Code viết sai quy tắc nên không chạy được", why: "Lỗi cú pháp làm code không chạy." },
            { q: "Lỗi logic là gì?", options: ["Code chạy nhưng kết quả sai", "Code không chạy", "Máy bị treo", "Thiếu ảnh"], ans: "Code chạy nhưng kết quả sai", why: "Máy làm đúng điều em viết, không đúng điều em muốn." },
            { q: "console.log dùng để làm gì?", options: ["In giá trị để kiểm tra", "Tạo biến", "Đổi màu", "Lưu tệp"], ans: "In giá trị để kiểm tra", why: "Đây là công cụ gỡ lỗi cơ bản nhất." },
            { q: "typeof dùng để làm gì?", options: ["Kiểm tra kiểu dữ liệu", "Đổi kiểu", "Xóa biến", "In ra trang"], ans: "Kiểm tra kiểu dữ liệu", why: "typeof cho biết string, number…" },
            { q: "Cannot read properties of null nghĩa là?", options: ["Phần tử cần dùng không tồn tại", "Mạng bị lỗi", "Sai mật khẩu", "Hết dung lượng"], ans: "Phần tử cần dùng không tồn tại", why: "getElementById không tìm thấy phần tử." },
            { q: "Khi gỡ lỗi, nên sửa bao nhiêu chỗ mỗi lần?", options: ["Một chỗ", "Càng nhiều càng tốt", "Tất cả cùng lúc", "Không sửa"], ans: "Một chỗ", why: "Sửa một chỗ để biết nguyên nhân." },
            { q: "Vì sao phải kiểm tra lại toàn bộ sau khi sửa?", options: ["Sửa chỗ này có thể làm hỏng chỗ khác", "Để code dài hơn", "Để mất thời gian", "Không cần"], ans: "Sửa chỗ này có thể làm hỏng chỗ khác", why: "Luôn kiểm tra lại toàn bộ." },
            { q: "Dấu hiệu của lỗi nối chuỗi khi tính tổng?", options: ["Kết quả ra '53' thay vì 8", "Trang trắng", "Console báo đỏ", "Không bấm được"], ans: "Kết quả ra '53' thay vì 8", why: "Cộng chuỗi với số sẽ nối chuỗi." }
        ]
    });

    const game2dGame = makeChoiceGame({
        icon: "🕹️",
        title: "Game 2D",
        sub: "8 câu về tọa độ, vòng lặp và va chạm",
        optIcon: "🕹️",
        finishTitle: "Nhà Thiết Kế Game!",
        finishText: "Bé đã hiểu tọa độ, vòng lặp game và cách kiểm tra va chạm!",
        rounds: [
            { q: "Gốc tọa độ canvas ở đâu?", options: ["Góc trên bên trái", "Góc dưới bên trái", "Chính giữa", "Góc dưới bên phải"], ans: "Góc trên bên trái", why: "Canvas có gốc ở trên trái." },
            { q: "Muốn nhân vật đi lên, phải làm gì với y?", options: ["Giảm y", "Tăng y", "Giữ nguyên", "Đổi x"], ans: "Giảm y", why: "Trục y hướng xuống nên đi lên là giảm y." },
            { q: "Lệnh nào vẽ hình chữ nhật đặc?", options: ["fillRect", "strokeRect", "clearRect", "drawRect"], ans: "fillRect", why: "fillRect vẽ hình đặc." },
            { q: "Vì sao phải clearRect mỗi khung hình?", options: ["Để xóa hình cũ, tránh vệt mờ", "Để tăng tốc", "Để đổi màu", "Không cần thiết"], ans: "Để xóa hình cũ, tránh vệt mờ", why: "Không xóa sẽ để lại vệt." },
            { q: "Điều khiển mượt cần làm gì?", options: ["Lưu trạng thái phím rồi cập nhật trong vòng lặp", "Đổi vị trí ngay trong keydown", "Dùng onclick", "Dùng alert"], ans: "Lưu trạng thái phím rồi cập nhật trong vòng lặp", why: "Lưu trạng thái phím cho chuyển động mượt." },
            { q: "Va chạm AABB cần mấy điều kiện cùng đúng?", options: ["4", "1", "2", "6"], ans: "4", why: "Bốn điều kiện cho bốn cạnh." },
            { q: "requestAnimationFrame dùng để làm gì?", options: ["Lặp lại hàm vẽ theo từng khung hình", "Tải ảnh", "Đổi màu", "Lưu điểm"], ans: "Lặp lại hàm vẽ theo từng khung hình", why: "Đây là vòng lặp game chuẩn." },
            { q: "Game hoàn chỉnh cần thêm gì ngoài luật chơi?", options: ["Điểm, độ khó, trạng thái và chơi lại", "Chỉ cần màu đẹp", "Chỉ cần âm thanh", "Không cần gì"], ans: "Điểm, độ khó, trạng thái và chơi lại", why: "Đó là sáu phần của một game hoàn chỉnh." }
        ]
    });

    const GAMES = {
        mouse: mouseGame,
        classify: classifyGame,
        power: powerGame,
        window: windowGame,
        files: filesGame,
        safety: safetyGame,
        map: mapGame,
        desktop: desktopGame,
        shortcut: shortcutGame,
        folder: folderGame,
        copybin: copybinGame,
        search: searchGame,
        openwith: openwithGame,
        settingsmap: settingsmapGame,
        theme: themeGame,
        screen: screenGame,
        sound: soundGame,
        store: storeGame,
        startup: startupGame,
        security: securityGame,
        fixit: fixitGame,
        browser: browserGame,
        license: licenseGame,
        github: githubGame,
        copyright: copyrightGame,
        htmltags: htmltagsGame,
        formquiz: formquizGame,
        cssquiz: cssquizGame,
        jsbasics: jsbasicsGame,
        jsif: jsifGame,
        jsloop: jsloopGame,
        algorithm: algorithmGame,
        prompting: promptingGame,
        debugging: debuggingGame,
        game2d: game2dGame
    };
    /* Bộ game mới (Bài 06–20): mỗi bài một hành động thật, không trắc nghiệm */
    if (typeof window.buildPlusGames === "function") {
        Object.assign(GAMES, window.buildPlusGames({
            setHeader: setHeader,
            feedback: feedback,
            progress: progress,
            addScore: addScore,
            finish: finish,
            state: state,
            stage: stage
        }));
    }
    if (typeof window.buildDeepGames === "function") {
        Object.assign(GAMES, window.buildDeepGames({
            setHeader: setHeader,
            feedback: feedback,
            progress: progress,
            addScore: addScore,
            finish: finish,
            state: state,
            stage: stage
        }));
    }
    const GAME = GAMES[gameId] || mouseGame;
    window.GAME = GAME;
    updateScore();
    GAME.start();
})();
