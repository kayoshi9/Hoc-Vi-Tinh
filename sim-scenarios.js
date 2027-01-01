/* ============================================================
   SIM SCENARIOS — Kịch bản nhiệm vụ cho từng bài học
   Mỗi bước: text (yêu cầu), hint (gợi ý), match/when (điều kiện),
   focus (hành động hỗ trợ khi bấm Gợi ý — chỉ mở đúng chỗ, không tự hoàn thành)
   ============================================================ */
(function () {
    "use strict";
    const S = window.Sim;

    window.SIM_SCENARIOS = {
        1: {
            title: "Bài 01 — Máy tính và vòng lặp IPO",
            subtitle: "Nhập dữ liệu, xử lý, xuất kết quả bằng chính máy tính",
            finish: "Bé đã thấy máy tính nhận Input, Xử lý và cho Output. Chuyên Gia IPO!",
            steps: [
                { id: "s1", text: "Mở Start Menu để tìm ứng dụng", hint: "Bấm nút 🪟 Windows ở góc trái Taskbar.", match: { action: "start-open" }, focus: () => S.toast("Bấm nút Windows ở góc trái Taskbar.") },
                { id: "s2", text: "Mở Calculator (máy tính bỏ túi)", hint: "Trong Start Menu, bấm 🧮 Calculator.", match: { action: "app-open", app: "calculator" }, focus: () => { S.openApp("start"); S.toast("Tìm và bấm 🧮 Calculator."); } },
                { id: "s3", text: "Nhập phép tính 7 + 5 (Input)", hint: "Bấm các nút số và dấu + trên bàn phím máy tính.", when: (a, d) => a === "calculator-result" && String(d.value) === "12" || (a === "calculator-result" && String(d.expr || "").replace(/\s/g, "") === "7+5"), focus: () => { S.openApp("calculator"); S.toast("Bấm 7, +, 5 rồi dấu =."); } },
                { id: "s4", text: "Mở Notepad để ghi lại kết quả (Output)", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s5", text: "Gõ ít nhất 15 ký tự ghi chú kết quả", hint: "Ví dụ: Input 7 + 5 → Output 12", when: (a, d) => a === "notepad-type" && d.length >= 15, focus: () => { S.openApp("notepad"); S.toast("Gõ ghi chú: Input, Xử lý, Output."); } }
            ]
        },

        2: {
            title: "Bài 02 — Phần cứng và Phần mềm",
            subtitle: "Tìm thông tin phần cứng và mở phần mềm tương ứng",
            finish: "Bé đã phân biệt phần cứng (thân xác) và phần mềm (trí tuệ) ngay trên máy. Nhà Phân Loại!",
            steps: [
                { id: "s1", text: "Mở Settings xem thông tin máy (phần cứng)", hint: "Bấm ⚙️ trong Start Menu.", match: { action: "app-open", app: "settings" }, focus: () => S.toast("Mở Settings.") },
                { id: "s2", text: "Vào System → About để xem cấu hình", hint: "Bấm System rồi chọn tab About.", match: { action: "settings-open", page: "about" }, focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "about"); S.toast("Bấm System → About."); } },
                { id: "s3", text: "Mở File Explorer (phần mềm quản lý tệp)", hint: "Bấm 📁 trên Taskbar.", match: { action: "app-open", app: "explorer" }, focus: () => S.toast("Bấm 📁 trên Taskbar.") },
                { id: "s4", text: "Mở Microsoft Store (phần mềm cài ứng dụng)", hint: "Start Menu → 🛍️ Microsoft Store.", match: { action: "app-open", app: "store" }, focus: () => S.toast("Mở Microsoft Store.") },
                { id: "s5", text: "Mở Notepad ghi 3 phần cứng và 3 phần mềm", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s6", text: "Gõ ít nhất 30 ký tự", hint: "Ví dụ: Phan cung: CPU, RAM, o cung. Phan mem: Windows, Edge, Notepad.", when: (a, d) => a === "notepad-type" && d.length >= 30, focus: () => S.toast("Gõ danh sách phần cứng / phần mềm.") }
            ]
        },

        4: {
            title: "Bài 04 — Chuột, bàn phím & màn hình",
            subtitle: "Luyện 6 thao tác chuột và mở ứng dụng trên Windows 10",
            finish: "Bé đã làm chủ chuột, bàn phím và biết mở ứng dụng từ Start Menu. Hãy thử mini game Chuột & Phím để nâng cao tốc độ!",
            steps: [
                {
                    id: "s1", text: "Bấm nút Start (⊞) ở góc trái dưới",
                    hint: "Nút Start nằm ở góc trái thanh Taskbar, có biểu tượng 4 ô vuông.",
                    match: { action: "start-open" }
                },
                {
                    id: "s2", text: "Mở ứng dụng Notepad từ Start Menu",
                    hint: "Trong Start Menu, bấm vào ô 📝 Notepad.",
                    match: { action: "app-open", app: "notepad" },
                    focus: () => S.toast("Notepad nằm trong Start Menu, ô màu xanh có biểu tượng 📝.")
                },
                {
                    id: "s3", text: "Gõ ít nhất 10 ký tự vào Notepad",
                    hint: "Bấm vào vùng trắng của Notepad rồi gõ vài chữ bằng bàn phím.",
                    when: (action, data) => action === "notepad-type" && data.length >= 10,
                    focus: () => { S.openApp("notepad"); S.toast("Bấm vào vùng trắng rồi gõ: Toi dang hoc Windows 10"); }
                },
                {
                    id: "s4", text: "Thu nhỏ cửa sổ Notepad bằng nút —",
                    hint: "Nút gạch ngang (—) ở góc phải trên cửa sổ Notepad.",
                    match: { action: "win-minimize", app: "notepad" },
                    focus: () => { S.openApp("notepad"); S.toast("Nút — nằm ở góc phải trên cửa sổ, cạnh nút □ và ✕."); }
                },
                {
                    id: "s5", text: "Mở File Explorer bằng biểu tượng trên Desktop",
                    hint: "Nháy ĐÚP vào biểu tượng 🖥️ This PC hoặc 📁 HocTap_Win10 trên Desktop.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Nháy ĐÚP vào biểu tượng This PC hoặc HocTap_Win10 trên Desktop.")
                },
                {
                    id: "s6", text: "Nháy phải vùng trống trên Desktop → Personalize",
                    hint: "Thu nhỏ các cửa sổ để nhìn thấy Desktop, nháy phải vùng trống rồi chọn Personalize.",
                    match: { action: "desktop-personalize" },
                    focus: () => S.toast("Thu nhỏ cửa sổ, nháy PHẢI vùng trống Desktop rồi chọn Personalize.")
                },
                {
                    id: "s7", text: "Đổi hình nền trong Settings → Background",
                    hint: "Bấm vào một trong 4 ô hình nền (Windows 10, Rừng xanh, Tím mộng, Hoàng hôn).",
                    match: { action: "theme-change" },
                    focus: () => {
                        S.openApp("settings");
                        S.state.settingsSection = "personalization";
                        S.state.settingsPage = "background";
                        S.refreshApp("settings");
                        S.toast("Bấm vào một trong 4 ô hình nền để đổi ngay.");
                    }
                }
            ]
        },

        5: {
            title: "Bài 05 — Hệ điều hành Windows 10",
            subtitle: "Tìm phiên bản Windows và phân biệt HĐH – ứng dụng – website",
            finish: "Bé đã biết Windows 10 là hệ điều hành, phân biệt được ứng dụng và website. Hãy thử mini game Phân Loại để kiểm tra trí nhớ!",
            steps: [
                {
                    id: "s1", text: "Mở Start Menu",
                    hint: "Bấm nút ⊞ ở góc trái thanh Taskbar.",
                    match: { action: "start-open" }
                },
                {
                    id: "s2", text: "Mở ứng dụng Settings (⚙️)",
                    hint: "Bấm ô Settings trong Start Menu hoặc biểu tượng ⚙️ trên Desktop.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Settings là ô có biểu tượng bánh răng ⚙️ trong Start Menu.")
                },
                {
                    id: "s3", text: "Chọn mục System trong Settings",
                    hint: "Trong danh sách bên trái của Settings, bấm System.",
                    match: { action: "settings-open", section: "system" },
                    focus: () => {
                        S.openApp("settings");
                        S.state.settingsSection = "system";
                        S.refreshApp("settings");
                        S.toast("System là mục đầu tiên trong danh sách bên trái của Settings.");
                    }
                },
                {
                    id: "s4", text: "Mở trang About để xem phiên bản Windows",
                    hint: "Bấm nút About ở hàng nút phía trên nội dung System.",
                    match: { action: "settings-about" },
                    focus: () => {
                        S.openApp("settings");
                        S.state.settingsSection = "system";
                        S.state.settingsPage = "about";
                        S.refreshApp("settings");
                        S.toast("Trang About nằm ở hàng nút phía trên nội dung System.");
                    }
                },
                {
                    id: "s5", text: "Mở một ỨNG DỤNG: Calculator (🧮)",
                    hint: "Mở Start Menu → Calculator. Đây là ứng dụng, không phải hệ điều hành.",
                    match: { action: "app-open", app: "calculator" },
                    focus: () => S.toast("Calculator nằm trong Start Menu — đây là ỨNG DỤNG, không phải hệ điều hành.")
                },
                {
                    id: "s6", text: "Mở WEBSITE bằng Microsoft Edge",
                    hint: "Mở Edge rồi bấm vào một ô trang web như Wikipedia hoặc Trang học tập.",
                    match: { action: "app-open", app: "edge" },
                    focus: () => S.toast("Edge là trình duyệt — công cụ để mở WEBSITE.")
                },
                {
                    id: "s7", text: "Truy cập một trang web bất kỳ trong Edge",
                    hint: "Bấm ô Wikipedia, Trang học tập hoặc GitHub trên trang mới của Edge.",
                    when: (action) => action === "browser-visit",
                    focus: () => { S.openApp("edge"); S.toast("Bấm ô Wikipedia hoặc Trang học tập trên trang mới."); }
                }
            ]
        },

        6: {
            title: "Bài 06 — Khởi động, đăng nhập, tắt máy",
            subtitle: "Luyện Lock, Sleep, Restart và Shut down đúng chuẩn",
            finish: "Bé đã thực hiện đúng quy trình nguồn của Windows 10: Sleep, Lock, đăng nhập, Restart và Shut down. Tuyệt vời!",
            steps: [
                {
                    id: "s1", text: "Mở Start Menu",
                    hint: "Bấm nút ⊞ ở góc trái thanh Taskbar.",
                    match: { action: "start-open" }
                },
                {
                    id: "s2", text: "Mở menu nguồn (nút ⏻)",
                    hint: "Trong Start Menu, bấm biểu tượng ⏻ ở góc phải dưới.",
                    match: { action: "power-menu-open" },
                    focus: () => S.toast("Nút nguồn ⏻ nằm ở góc phải dưới của Start Menu.")
                },
                {
                    id: "s3", text: "Chọn Sleep (🌙) khi rời máy vài phút",
                    hint: "Trong menu nguồn, bấm 🌙 Sleep.",
                    match: { action: "power-sleep" },
                    focus: () => S.toast("Sleep có biểu tượng mặt trăng 🌙 trong menu nguồn.")
                },
                {
                    id: "s4", text: "Đánh thức máy bằng cách bấm vào màn hình",
                    hint: "Bấm vào màn hình đen đang hiện 'Máy đang ngủ'.",
                    match: { action: "wake" },
                    focus: () => S.toast("Bấm chuột vào màn hình đen 'Máy đang ngủ' để đánh thức.")
                },
                {
                    id: "s5", text: "Khóa máy bằng nút 🔒 trong Start Menu",
                    hint: "Mở Start Menu, bấm biểu tượng ổ khóa 🔒 cạnh nút nguồn.",
                    match: { action: "lock" },
                    focus: () => S.toast("Biểu tượng ổ khóa 🔒 nằm cạnh nút nguồn trong Start Menu.")
                },
                {
                    id: "s6", text: "Đăng nhập lại bằng PIN 1234",
                    hint: "Gõ 1234 vào ô PIN rồi bấm nút →.",
                    match: { action: "login" },
                    focus: () => S.toast("Gõ PIN 1234 — bàn phím số bên phải màn hình khóa cũng bấm được.")
                },
                {
                    id: "s7", text: "Restart máy từ menu nguồn",
                    hint: "Start → ⏻ → 🔄 Restart. Chờ Windows khởi động lại.",
                    match: { action: "power-restart" },
                    focus: () => S.toast("Start → ⏻ → 🔄 Restart.")
                },
                {
                    id: "s8", text: "Tắt máy đúng cách bằng Shut down",
                    hint: "Start → ⏻ → ⏻ Shut down. Chờ màn hình báo 'Máy đã tắt'.",
                    match: { action: "power-shutdown" },
                    focus: () => S.toast("Start → ⏻ → ⏻ Shut down.")
                },
                {
                    id: "s9", text: "Bật lại máy bằng nút ▶ Bật máy",
                    hint: "Khi màn hình đen hiện 'Máy đã tắt', bấm nút ▶ Bật máy.",
                    match: { action: "boot-done" }
                }
            ]
        },

        7: {
            title: "Bài 07 — Cửa sổ ứng dụng và Menu",
            subtitle: "Snap, thu nhỏ, phóng to, chuyển đổi và đóng cửa sổ",
            finish: "Bé đã điều khiển cửa sổ như một ảo thuật gia: snap trái/phải, phóng to, thu nhỏ, chuyển đổi và đóng gọn gàng!",
            steps: [
                {
                    id: "s1", text: "Mở Notepad",
                    hint: "Start Menu → 📝 Notepad.",
                    match: { action: "app-open", app: "notepad" },
                    focus: () => S.toast("Mở Notepad từ Start Menu.")
                },
                {
                    id: "s2", text: "Mở Calculator",
                    hint: "Start Menu → 🧮 Calculator.",
                    match: { action: "app-open", app: "calculator" },
                    focus: () => S.toast("Mở Calculator từ Start Menu.")
                },
                {
                    id: "s3", text: "Snap Notepad sang nửa TRÁI màn hình",
                    hint: "Kéo thanh tiêu đề Notepad vào sát mép trái màn hình.",
                    match: { action: "win-snap", app: "notepad", side: "left" },
                    focus: () => S.toast("Giữ thanh tiêu đề Notepad và kéo sang sát mép TRÁI màn hình.")
                },
                {
                    id: "s4", text: "Snap Calculator sang nửa PHẢI màn hình",
                    hint: "Kéo thanh tiêu đề Calculator vào sát mép phải màn hình.",
                    match: { action: "win-snap", app: "calculator", side: "right" },
                    focus: () => S.toast("Giữ thanh tiêu đề Calculator và kéo sang sát mép PHẢI màn hình.")
                },
                {
                    id: "s5", text: "Phóng to Calculator bằng nút □",
                    hint: "Bấm nút □ ở góc phải trên cửa sổ Calculator.",
                    match: { action: "win-maximize", app: "calculator" },
                    focus: () => { S.openApp("calculator"); S.toast("Nút □ nằm giữa — và ✕ ở góc phải trên cửa sổ."); }
                },
                {
                    id: "s6", text: "Thu nhỏ Calculator bằng nút —",
                    hint: "Bấm nút — ở góc phải trên cửa sổ Calculator.",
                    match: { action: "win-minimize", app: "calculator" },
                    focus: () => { S.openApp("calculator"); S.toast("Nút — nằm bên trái nút □."); }
                },
                {
                    id: "s7", text: "Chuyển về Notepad bằng cách bấm trên Taskbar",
                    hint: "Bấm vào nút Notepad trên thanh Taskbar dưới cùng.",
                    match: { action: "win-focus", app: "notepad" },
                    focus: () => S.toast("Bấm vào nút Notepad trên thanh Taskbar dưới cùng.")
                },
                {
                    id: "s8", text: "Đóng Notepad bằng nút ✕ (hoặc Alt+F4)",
                    hint: "Bấm nút ✕ đỏ ở góc phải trên cửa sổ Notepad.",
                    match: { action: "app-close", app: "notepad" }
                },
                {
                    id: "s9", text: "Đóng nốt cửa sổ Calculator",
                    hint: "Mở lại Calculator từ Taskbar nếu đang thu nhỏ, rồi bấm ✕.",
                    match: { action: "app-close", app: "calculator" }
                }
            ]
        },

        8: {
            title: "Bài 08 — Tệp tin và định dạng dữ liệu",
            subtitle: "File Explorer: xem đuôi tệp, tạo thư mục, xem thuộc tính, xóa và khôi phục",
            finish: "Bé đã biết quản lý tệp: bật đuôi tệp, tạo thư mục, xem Properties, xóa vào Recycle Bin và khôi phục. Nhà sưu tầm tệp tin thực thụ!",
            setup: {
                folders: ["Documents/HocTap_Win10"],
                files: [
                    { name: "BaiHoc.txt", folder: "Documents/HocTap_Win10", size: 1536, content: "Bài học đầu tiên về tệp tin." },
                    { name: "GhiChu.txt", folder: "Documents/HocTap_Win10", size: 900, content: "Ghi chú quan trọng." }
                ]
            },
            steps: [
                {
                    id: "s1", text: "Mở File Explorer",
                    hint: "Bấm biểu tượng 📁 trên Taskbar hoặc nháy đúp This PC trên Desktop.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Nháy đúp This PC trên Desktop, hoặc bấm biểu tượng 📁 trên Taskbar.")
                },
                {
                    id: "s2", text: "Mở thư mục Documents",
                    hint: "Trong File Explorer, bấm Documents ở cột bên trái.",
                    match: { action: "explorer-navigate", path: "Documents" },
                    focus: () => S.toast("Documents nằm ở cột bên trái của File Explorer.")
                },
                {
                    id: "s3", text: "Mở thư mục con HocTap_Win10",
                    hint: "Nháy đúp vào thư mục 📁 HocTap_Win10 trong khung bên phải.",
                    match: { action: "explorer-open-folder", name: "HocTap_Win10" },
                    focus: () => {
                        S.openApp("explorer");
                        S.state.explorerPath = "Documents";
                        S.refreshApp("explorer");
                        S.toast("Nháy đúp thư mục HocTap_Win10 trong khung bên phải.");
                    }
                },
                {
                    id: "s4", text: "BẬT hiển thị phần mở rộng tệp (.txt, .png…)",
                    hint: "Bấm nút 👁 Extensions: OFF trên thanh công cụ File Explorer.",
                    match: { action: "explorer-extension-toggle", value: true },
                    focus: () => S.toast("Nút 👁 Extensions: OFF nằm trên thanh công cụ File Explorer.")
                },
                {
                    id: "s5", text: "Tạo thư mục mới tên 'SaoLuu'",
                    hint: "Bấm 📁 New folder, nhập tên SaoLuu rồi bấm Create.",
                    match: { action: "explorer-new-folder", name: "SaoLuu" },
                    focus: () => S.toast("Bấm 📁 New folder trên thanh công cụ, nhập SaoLuu rồi Create.")
                },
                {
                    id: "s6", text: "Xem Properties của tệp BaiHoc.txt",
                    hint: "Chọn BaiHoc.txt rồi bấm ℹ Properties (hoặc nháy phải → Properties).",
                    match: { action: "explorer-properties", name: "BaiHoc.txt" },
                    focus: () => S.toast("Chọn BaiHoc.txt rồi bấm nút ℹ Properties trên thanh công cụ.")
                },
                {
                    id: "s7", text: "Xóa tệp GhiChu.txt vào Recycle Bin",
                    hint: "Chọn GhiChu.txt rồi bấm 🗑 Delete.",
                    match: { action: "explorer-delete", name: "GhiChu.txt" },
                    focus: () => S.toast("Chọn GhiChu.txt rồi bấm nút 🗑 Delete trên thanh công cụ.")
                },
                {
                    id: "s8", text: "Mở Recycle Bin",
                    hint: "Nháy đúp biểu tượng 🗑️ Recycle Bin trên Desktop hoặc mở từ Start Menu.",
                    match: { action: "app-open", app: "recycle" },
                    focus: () => S.toast("Biểu tượng 🗑️ Recycle Bin nằm trên Desktop.")
                },
                {
                    id: "s9", text: "Khôi phục GhiChu.txt từ Recycle Bin",
                    hint: "Trong Recycle Bin, bấm nút Restore cạnh tệp GhiChu.txt.",
                    match: { action: "explorer-restore", name: "GhiChu.txt" },
                    focus: () => { S.openApp("recycle"); S.toast("Bấm nút Restore bên cạnh tệp GhiChu.txt."); }
                }
            ]
        },

        9: {
            title: "Bài 09 — Internet và an toàn số",
            subtitle: "Luyện nhận diện website an toàn và trang lừa đảo trong Microsoft Edge",
            finish: "Bé đã nhận diện đúng trang an toàn, phát hiện trang lừa đảo và ghi lại quy tắc an toàn của mình. Hãy chơi mini game Tình Huống An Toàn để thử thách thêm!",
            steps: [
                {
                    id: "s1", text: "Mở Microsoft Edge",
                    hint: "Bấm biểu tượng 🌐 trên Taskbar hoặc trong Start Menu.",
                    match: { action: "app-open", app: "edge" },
                    focus: () => S.toast("Edge là trình duyệt web — biểu tượng chữ e màu xanh trên Taskbar.")
                },
                {
                    id: "s2", text: "Truy cập trang học tập an toàn edu.vn",
                    hint: "Bấm ô 🎓 Trang học tập trên trang mới của Edge.",
                    match: { action: "browser-visit", url: "edu.vn" },
                    focus: () => { S.openApp("edge"); S.toast("Bấm ô 🎓 Trang học tập trên trang mới."); }
                },
                {
                    id: "s3", text: "Mở trang lừa đảo free-iphone.win để quan sát",
                    hint: "Về trang mới rồi bấm ô 🎁 Quà tặng? để xem trang giả mạo.",
                    match: { action: "browser-visit", url: "free-iphone.win" },
                    focus: () => { S.openApp("edge"); S.toast("Bấm 🏠 để về trang mới, rồi chọn ô 🎁 Quà tặng?"); }
                },
                {
                    id: "s4", text: "Bấm 'Nhận thưởng ngay' để xem Windows cảnh báo",
                    hint: "Đây là mô phỏng an toàn: bấm nút đỏ để thấy hộp thoại cảnh báo lừa đảo.",
                    match: { action: "browser-scam-detect" }
                },
                {
                    id: "s5", text: "Đóng trang lừa đảo, quay về trang mới",
                    hint: "Bấm nút 🏠 trên thanh địa chỉ của Edge.",
                    match: { action: "browser-visit", url: "home" },
                    focus: () => S.toast("Bấm nút 🏠 ở góc trái thanh địa chỉ.")
                },
                {
                    id: "s6", text: "Mở Notepad để ghi quy tắc an toàn",
                    hint: "Start Menu → 📝 Notepad.",
                    match: { action: "app-open", app: "notepad" },
                    focus: () => S.toast("Mở Notepad từ Start Menu.")
                },
                {
                    id: "s7", text: "Gõ ít nhất 20 ký tự về quy tắc an toàn của em",
                    hint: "Ví dụ: Khong chia se mat khau va ma OTP cho bat ky ai.",
                    when: (action, data) => action === "notepad-type" && data.length >= 20,
                    focus: () => { S.openApp("notepad"); S.toast("Gõ quy tắc an toàn đầu tiên của em vào Notepad."); }
                }
            ]
        },

        10: {
            title: "Bài 10 — Bản đồ hệ thống máy tính",
            subtitle: "Khám phá thông số thật của máy: CPU, RAM, phiên bản Windows và ổ đĩa",
            finish: "Bé đã thu thập đủ dữ liệu để vẽ bản đồ hệ thống: tên máy, CPU, RAM, hiệu năng và ổ đĩa. Hãy chơi mini game Bản Đồ Máy Tính để ghép 4 lớp thật chuẩn!",
            steps: [
                {
                    id: "s1", text: "Mở Start Menu",
                    hint: "Bấm nút ⊞ ở góc trái thanh Taskbar.",
                    match: { action: "start-open" }
                },
                {
                    id: "s2", text: "Mở Settings để xem thông tin máy",
                    hint: "Bấm ô ⚙️ Settings trong Start Menu.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Settings nằm trong Start Menu, biểu tượng bánh răng ⚙️.")
                },
                {
                    id: "s3", text: "Mở System → About để đọc tên máy, CPU, RAM",
                    hint: "Trong Settings chọn System, rồi bấm nút About ở hàng trên.",
                    match: { action: "settings-about" },
                    focus: () => {
                        S.openApp("settings");
                        S.state.settingsSection = "system";
                        S.state.settingsPage = "about";
                        S.refreshApp("settings");
                        S.toast("Bấm System ở cột trái, sau đó chọn About.");
                    }
                },
                {
                    id: "s4", text: "Mở Task Manager",
                    hint: "Bấm Ctrl + Shift + Esc, hoặc tìm Task Manager trong Start Menu.",
                    match: { action: "app-open", app: "taskmgr" },
                    focus: () => S.toast("Nhấn Ctrl + Shift + Esc để mở Task Manager.")
                },
                {
                    id: "s5", text: "Chuyển sang tab Performance",
                    hint: "Trong Task Manager, bấm tab Performance ở hàng trên.",
                    match: { action: "taskmanager-tab", tab: "performance" },
                    focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Performance trong Task Manager."); }
                },
                {
                    id: "s6", text: "Mở File Explorer xem ổ đĩa This PC",
                    hint: "Nháy đúp This PC trên Desktop hoặc bấm 📁 trên Taskbar.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Mở This PC để xem các ổ đĩa và dung lượng.")
                },
                {
                    id: "s7", text: "Xem dung lượng trong Settings → System → Storage",
                    hint: "Quay lại Settings, chọn System rồi bấm Storage.",
                    match: { action: "settings-open", page: "storage" },
                    focus: () => {
                        S.openApp("settings");
                        S.state.settingsSection = "system";
                        S.state.settingsPage = "storage";
                        S.refreshApp("settings");
                        S.toast("Trong Settings, chọn System → Storage.");
                    }
                },
                {
                    id: "s8", text: "Gõ 20+ ký tự tên 4 lớp hệ thống vào Notepad",
                    hint: "Ví dụ: Phan cung - He dieu hanh - Ung dung - Du lieu.",
                    when: (action, data) => action === "notepad-type" && data.length >= 20,
                    focus: () => { S.openApp("notepad"); S.toast("Gõ tên 4 lớp: Phần cứng, Hệ điều hành, Ứng dụng, Dữ liệu."); }
                }
            ]
        },

        11: {
            title: "Bài 11 — Desktop, Start Menu và Taskbar",
            subtitle: "Làm chủ ba khu vực chính: Desktop, Start Menu và thanh Taskbar",
            finish: "Bé đã biết dùng Desktop, Start Menu và Taskbar như một người dùng thành thạo. Hãy chơi mini game Desktop để kiểm tra phản xạ!",
            steps: [
                {
                    id: "s1",
                    text: "Nháy phải vùng trống trên Desktop để mở menu",
                    hint: "Thu nhỏ các cửa sổ (nút Show desktop ở góc phải Taskbar), rồi nháy PHẢI vào chỗ trống trên Desktop.",
                    match: { action: "desktop-right-click" },
                    focus: () => S.toast("Nháy PHẢI vào vùng trống trên Desktop (chỗ không có biểu tượng).")
                },
                {
                    id: "s2",
                    text: "Tạo thư mục mới trên Desktop",
                    hint: "Trong menu vừa mở: New → Folder, nhập tên rồi bấm Create.",
                    match: { action: "desktop-new-folder" },
                    focus: () => S.toast("Nháy phải Desktop → New → Folder → đặt tên BaiTap_Win10.")
                },
                {
                    id: "s3",
                    text: "Mở Start Menu bằng nút ⊞",
                    hint: "Nút ⊞ nằm ở góc trái dưới thanh Taskbar (hoặc nhấn phím Win).",
                    match: { action: "start-open" },
                    focus: () => S.toast("Bấm nút ⊞ ở góc trái thanh Taskbar.")
                },
                {
                    id: "s4",
                    text: "Mở Calculator từ Start Menu",
                    hint: "Gõ 'cal' vào ô tìm kiếm của Start Menu để tìm nhanh nhất.",
                    match: { action: "app-open", app: "calculator" },
                    focus: () => S.toast("Trong Start Menu, gõ 'cal' rồi bấm 🧮 Calculator.")
                },
                {
                    id: "s5",
                    text: "Thu nhỏ Calculator bằng nút —",
                    hint: "Nút — ở góc phải trên cửa sổ Calculator. Cửa sổ sẽ về Taskbar nhưng vẫn chạy.",
                    match: { action: "win-minimize", app: "calculator" },
                    focus: () => { S.openApp("calculator"); S.toast("Nút — nằm bên trái nút □ và ✕."); }
                },
                {
                    id: "s6",
                    text: "Mở lại Calculator bằng nút trên Taskbar",
                    hint: "Bấm nút 🧮 Calculator trên thanh Taskbar dưới cùng.",
                    match: { action: "win-restore", app: "calculator" },
                    focus: () => S.toast("Bấm nút Calculator trên Taskbar để mở lại.")
                },
                {
                    id: "s7",
                    text: "Mở File Explorer từ Taskbar",
                    hint: "Bấm biểu tượng 📁 trên Taskbar, hoặc nháy đúp This PC trên Desktop.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Biểu tượng 📁 File Explorer nằm trên Taskbar.")
                },
                {
                    id: "s8",
                    text: "Nháy phải Desktop → Personalize (đổi giao diện)",
                    hint: "Thu nhỏ cửa sổ, nháy phải vùng trống Desktop rồi chọn Personalize.",
                    match: { action: "desktop-personalize" },
                    focus: () => S.toast("Nháy phải Desktop → Personalize.")
                },
                {
                    id: "s9",
                    text: "Chọn một hình nền mới",
                    hint: "Bấm vào một trong 4 ô hình nền trong Settings → Background.",
                    match: { action: "theme-change" },
                    focus: () => { S.openApp("settings"); S.state.settingsSection = "personalization"; S.state.settingsPage = "background"; S.refreshApp("settings"); S.toast("Bấm vào một ô hình nền bất kỳ."); }
                }
            ]
        },

        12: {
            title: "Bài 12 — Đa nhiệm và quản lý cửa sổ",
            subtitle: "Mở nhiều cửa sổ, snap trái/phải, thu nhỏ, mở lại và đóng gọn gàng",
            finish: "Bé đã quản lý 3 cửa sổ cùng lúc: snap gọn, thu nhỏ, mở lại và đóng sạch. Hãy thử lại với mini game Điều Khiển Cửa Sổ!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Notepad (cửa sổ làm việc chính)",
                    hint: "Start Menu → 📝 Notepad.",
                    match: { action: "app-open", app: "notepad" },
                    focus: () => S.toast("Mở Notepad từ Start Menu.")
                },
                {
                    id: "s2",
                    text: "Mở Calculator (cửa sổ tính toán)",
                    hint: "Start Menu → 🧮 Calculator.",
                    match: { action: "app-open", app: "calculator" },
                    focus: () => S.toast("Mở Calculator từ Start Menu.")
                },
                {
                    id: "s3",
                    text: "Mở File Explorer (cửa sổ thứ ba)",
                    hint: "Bấm biểu tượng 📁 trên Taskbar hoặc nháy đúp This PC.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Mở File Explorer để có đủ 3 cửa sổ.")
                },
                {
                    id: "s4",
                    text: "Snap Notepad sang nửa TRÁI",
                    hint: "Giữ thanh tiêu đề Notepad, kéo sát mép TRÁI màn hình rồi thả.",
                    match: { action: "win-snap", app: "notepad", side: "left" },
                    focus: () => { S.openApp("notepad"); S.toast("Kéo thanh tiêu đề Notepad vào sát mép TRÁI."); }
                },
                {
                    id: "s5",
                    text: "Snap Calculator sang nửa PHẢI",
                    hint: "Giữ thanh tiêu đề Calculator, kéo sát mép PHẢI màn hình rồi thả.",
                    match: { action: "win-snap", app: "calculator", side: "right" },
                    focus: () => { S.openApp("calculator"); S.toast("Kéo thanh tiêu đề Calculator vào sát mép PHẢI."); }
                },
                {
                    id: "s6",
                    text: "Thu nhỏ File Explorer xuống Taskbar",
                    hint: "Bấm nút — trên cửa sổ File Explorer.",
                    match: { action: "win-minimize", app: "explorer" },
                    focus: () => { S.openApp("explorer"); S.toast("Bấm nút — để thu nhỏ File Explorer."); }
                },
                {
                    id: "s7",
                    text: "Mở lại File Explorer từ Taskbar",
                    hint: "Bấm nút 📁 File Explorer trên thanh Taskbar.",
                    match: { action: "win-restore", app: "explorer" },
                    focus: () => S.toast("Bấm nút File Explorer trên Taskbar để mở lại.")
                },
                {
                    id: "s8",
                    text: "Đóng cửa sổ Calculator",
                    hint: "Bấm nút ✕ ở góc phải trên cửa sổ Calculator.",
                    match: { action: "app-close", app: "calculator" },
                    focus: () => { S.openApp("calculator"); S.toast("Bấm ✕ trên cửa sổ Calculator."); }
                },
                {
                    id: "s9",
                    text: "Đóng cửa sổ Notepad",
                    hint: "Bấm nút ✕ trên cửa sổ Notepad.",
                    match: { action: "app-close", app: "notepad" },
                    focus: () => { S.openApp("notepad"); S.toast("Bấm ✕ trên cửa sổ Notepad."); }
                },
                {
                    id: "s10",
                    text: "Đóng nốt File Explorer — dọn sạch sân",
                    hint: "Bấm ✕ trên cửa sổ File Explorer. Xong việc thì đóng hết để máy nhẹ.",
                    match: { action: "app-close", app: "explorer" },
                    focus: () => { S.openApp("explorer"); S.toast("Bấm ✕ trên cửa sổ File Explorer."); }
                }
            ]
        },

        13: {
            title: "Bài 13 — Phím tắt Windows 10",
            subtitle: "Luyện Ctrl + S, Ctrl + Shift + Esc và các thao tác phím tắt thay cho chuột",
            finish: "Bé đã dùng phím tắt thay chuột: lưu bằng Ctrl + S, mở Task Manager bằng Ctrl + Shift + Esc. Hãy chơi mini game Phím Tắt để thuộc thêm 12 tổ hợp!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Notepad để chuẩn bị luyện phím tắt",
                    hint: "Start Menu → 📝 Notepad (hoặc nhấn Win rồi gõ 'not').",
                    match: { action: "app-open", app: "notepad" },
                    focus: () => S.toast("Mở Notepad từ Start Menu.")
                },
                {
                    id: "s2",
                    text: "Gõ ít nhất 20 ký tự vào Notepad",
                    hint: "Bấm vào vùng trắng rồi gõ: Phim tat giup lam viec nhanh hon.",
                    when: (action, data) => action === "notepad-type" && data.length >= 20,
                    focus: () => { S.openApp("notepad"); S.toast("Bấm vào vùng trắng và gõ ít nhất 20 ký tự."); }
                },
                {
                    id: "s3",
                    text: "Lưu bằng phím tắt Ctrl + S",
                    hint: "Giữ phím Ctrl rồi bấm S. Hộp thoại Save as hiện ra thì bấm Save.",
                    match: { action: "notepad-save" },
                    focus: () => { S.openApp("notepad"); S.toast("Giữ Ctrl, bấm S → nhập tên BaiViet.txt → Save."); }
                },
                {
                    id: "s4",
                    text: "Mở Task Manager bằng Ctrl + Shift + Esc",
                    hint: "Giữ Ctrl và Shift, bấm Esc. (Nếu không được, mở từ Start Menu cũng tính.)",
                    when: (action, data) => (action === "shortcut-press" && data.combo === "ctrl-shift-esc") || (action === "app-open" && data.app === "taskmgr"),
                    focus: () => S.toast("Giữ Ctrl + Shift rồi bấm Esc để mở Task Manager.")
                },
                {
                    id: "s5",
                    text: "Mở File Explorer (phím tắt Win + E không bấm được trong web — hãy bấm 📁)",
                    hint: "Bấm biểu tượng 📁 trên Taskbar hoặc nháy đúp This PC.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Trên máy thật dùng Win + E; trong mô phỏng hãy bấm 📁 trên Taskbar.")
                },
                {
                    id: "s6",
                    text: "Snap Notepad sang nửa TRÁI (thay cho Win + ←)",
                    hint: "Trên máy thật là Win + ←. Trong mô phỏng: kéo thanh tiêu đề Notepad vào mép TRÁI.",
                    match: { action: "win-snap", app: "notepad", side: "left" },
                    focus: () => { S.openApp("notepad"); S.toast("Kéo thanh tiêu đề Notepad vào sát mép TRÁI."); }
                },
                {
                    id: "s7",
                    text: "Đóng Notepad (máy thật dùng Alt + F4)",
                    hint: "Bấm nút ✕ trên cửa sổ Notepad. Nhớ Ctrl + S trước khi đóng!",
                    match: { action: "app-close", app: "notepad" },
                    focus: () => { S.openApp("notepad"); S.toast("Bấm ✕ để đóng — nhưng hãy Ctrl + S trước."); }
                }
            ]
        },

        14: {
            title: "Bài 14 — File Explorer và phần mở rộng tệp",
            subtitle: "Bật hiển thị đuôi tệp, xem Properties và mở tệp đúng ứng dụng",
            finish: "Bé đã đọc được đuôi tệp như một thám tử: bật Extensions, xem Properties, sắp xếp và mở tệp đúng ứng dụng. Hãy chơi mini game Định Dạng Tệp!",
            setup: {
                folders: ["Documents/HocTap"],
                files: [
                    { name: "BaiHoc.txt", folder: "Documents/HocTap", size: 1536, content: "Bài học về phần mở rộng tệp." },
                    { name: "AnhDep.png", folder: "Documents/HocTap", size: 2400000, content: "" },
                    { name: "BaiHat.mp3", folder: "Documents/HocTap", size: 4200000, content: "" }
                ]
            },
            steps: [
                {
                    id: "s1",
                    text: "Mở File Explorer",
                    hint: "Bấm biểu tượng 📁 trên Taskbar hoặc nháy đúp This PC.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Mở File Explorer từ Taskbar hoặc Desktop.")
                },
                {
                    id: "s2",
                    text: "Mở thư mục Documents",
                    hint: "Bấm Documents ở cột Quick access bên trái.",
                    match: { action: "explorer-navigate", path: "Documents" },
                    focus: () => S.toast("Documents nằm ở cột bên trái của File Explorer.")
                },
                {
                    id: "s3",
                    text: "Đi vào thư mục HocTap",
                    hint: "Nháy đúp thư mục 📁 HocTap trong khung bên phải.",
                    match: { action: "explorer-open-folder", name: "HocTap" },
                    focus: () => {
                        S.openApp("explorer");
                        S.state.explorerPath = "Documents";
                        S.refreshApp("explorer");
                        S.toast("Nháy đúp thư mục HocTap.");
                    }
                },
                {
                    id: "s4",
                    text: "BẬT hiển thị phần mở rộng tệp (👁 Extensions: ON)",
                    hint: "Bấm nút 👁 Extensions: OFF trên thanh công cụ để bật ON.",
                    match: { action: "explorer-extension-toggle", value: true },
                    focus: () => S.toast("Nút 👁 Extensions: OFF nằm trên thanh công cụ của File Explorer.")
                },
                {
                    id: "s5",
                    text: "Xem Properties của tệp BaiHoc.txt",
                    hint: "Chọn BaiHoc.txt rồi bấm ℹ Properties trên thanh công cụ.",
                    match: { action: "explorer-properties", name: "BaiHoc.txt" },
                    focus: () => S.toast("Chọn tệp BaiHoc.txt rồi bấm nút ℹ Properties.")
                },
                {
                    id: "s6",
                    text: "Sắp xếp thư mục theo Type",
                    hint: "Bấm ↕ Sort trên thanh công cụ rồi chọn Type.",
                    match: { action: "explorer-sort", by: "type" },
                    focus: () => S.toast("Bấm ↕ Sort → chọn Type để gom cùng loại tệp lại gần nhau.")
                },
                {
                    id: "s7",
                    text: "Mở tệp BaiHoc.txt bằng ứng dụng đúng (Notepad)",
                    hint: "Nháy đúp tệp .txt — Windows tự mở bằng Notepad.",
                    match: { action: "explorer-open-file", name: "BaiHoc.txt" },
                    focus: () => S.toast("Nháy đúp BaiHoc.txt để mở bằng Notepad.")
                }
            ]
        },

        15: {
            title: "Bài 15 — Tạo và tổ chức cây thư mục",
            subtitle: "Tạo HocTap → TinHoc/Toan và đặt tên thư mục đúng quy tắc",
            finish: "Bé đã dựng xong một cây thư mục 3 cấp và biết đổi tên bằng F2. Hãy chơi mini game Cây Thư Mục để xếp tệp vào đúng nhánh!",
            steps: [
                {
                    id: "s1",
                    text: "Mở File Explorer",
                    hint: "Bấm 📁 trên Taskbar hoặc nhấn Win + E trên máy thật.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Mở File Explorer trước khi tạo thư mục.")
                },
                {
                    id: "s2",
                    text: "Mở thư mục Documents (nơi đặt cây thư mục)",
                    hint: "Bấm Documents ở cột bên trái.",
                    match: { action: "explorer-navigate", path: "Documents" },
                    focus: () => S.toast("Bấm Documents ở cột trái.")
                },
                {
                    id: "s3",
                    text: "Tạo thư mục cấp 1 tên HocTap",
                    hint: "Bấm 📁 New folder, gõ HocTap rồi bấm Create.",
                    match: { action: "explorer-new-folder", name: "HocTap" },
                    focus: () => S.toast("Bấm 📁 New folder, nhập HocTap, bấm Create.")
                },
                {
                    id: "s4",
                    text: "Đi vào thư mục HocTap",
                    hint: "Nháy đúp thư mục HocTap vừa tạo.",
                    match: { action: "explorer-open-folder", name: "HocTap" },
                    focus: () => {
                        S.openApp("explorer");
                        S.state.explorerPath = "Documents";
                        S.refreshApp("explorer");
                        S.toast("Nháy đúp thư mục HocTap.");
                    }
                },
                {
                    id: "s5",
                    text: "Tạo thư mục con TinHoc",
                    hint: "Bấm 📁 New folder, nhập TinHoc, bấm Create.",
                    match: { action: "explorer-new-folder", name: "TinHoc" },
                    focus: () => S.toast("Tạo thư mục TinHoc bên trong HocTap.")
                },
                {
                    id: "s6",
                    text: "Tạo thư mục con Toan",
                    hint: "Bấm 📁 New folder, nhập Toan, bấm Create.",
                    match: { action: "explorer-new-folder", name: "Toan" },
                    focus: () => S.toast("Tạo thư mục Toan bên trong HocTap.")
                },
                {
                    id: "s7",
                    text: "Đổi tên TinHoc thành TinHoc_2026 (như bấm F2)",
                    hint: "Nháy phải TinHoc → Rename, nhập TinHoc_2026.",
                    match: { action: "explorer-rename", from: "TinHoc", to: "TinHoc_2026" },
                    focus: () => S.toast("Nháy phải thư mục TinHoc → Rename → nhập TinHoc_2026.")
                },
                {
                    id: "s8",
                    text: "Sắp xếp theo Name để thấy cây thư mục gọn gàng",
                    hint: "Bấm ↕ Sort → Name.",
                    match: { action: "explorer-sort", by: "name" },
                    focus: () => S.toast("Bấm ↕ Sort → Name.")
                }
            ]
        },

        16: {
            title: "Bài 16 — Copy, Cut và Recycle Bin",
            subtitle: "Sao chép, di chuyển, xóa vào thùng rác và khôi phục tệp",
            finish: "Bé đã phân biệt Copy – Cut – Paste, xóa vào Recycle Bin và khôi phục thành công. Chúa tể Copy-Paste đã xuất hiện!",
            setup: {
                folders: ["Documents/HocTap"],
                files: [
                    { name: "BaiHoc.txt", folder: "Documents", size: 1536, content: "Tệp sẽ được SAO CHÉP sang HocTap." },
                    { name: "GhiChu.txt", folder: "Documents", size: 900, content: "Tệp sẽ được DI CHUYỂN sang HocTap." }
                ]
            },
            steps: [
                {
                    id: "s1",
                    text: "Mở File Explorer",
                    hint: "Bấm 📁 trên Taskbar hoặc nháy đúp This PC.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Mở File Explorer để bắt đầu.")
                },
                {
                    id: "s2",
                    text: "Mở thư mục Documents",
                    hint: "Bấm Documents ở cột trái.",
                    match: { action: "explorer-navigate", path: "Documents" },
                    focus: () => S.toast("Bấm Documents ở cột Quick access.")
                },
                {
                    id: "s3",
                    text: "Chọn BaiHoc.txt và bấm 📋 Copy (Ctrl + C)",
                    hint: "Chọn tệp rồi bấm nút 📋 Copy trên thanh công cụ.",
                    match: { action: "explorer-copy", name: "BaiHoc.txt" },
                    focus: () => S.toast("Chọn BaiHoc.txt rồi bấm 📋 Copy.")
                },
                {
                    id: "s4",
                    text: "Đi vào thư mục đích HocTap",
                    hint: "Nháy đúp thư mục HocTap.",
                    match: { action: "explorer-open-folder", name: "HocTap" },
                    focus: () => {
                        S.openApp("explorer");
                        S.state.explorerPath = "Documents";
                        S.refreshApp("explorer");
                        S.toast("Nháy đúp thư mục HocTap.");
                    }
                },
                {
                    id: "s5",
                    text: "Dán bản sao (📌 Paste / Ctrl + V)",
                    hint: "Bấm 📌 Paste — BaiHoc.txt xuất hiện trong HocTap, bản gốc vẫn còn ở Documents.",
                    match: { action: "explorer-paste", mode: "copy" },
                    focus: () => S.toast("Bấm 📌 Paste để dán bản sao vào HocTap.")
                },
                {
                    id: "s6",
                    text: "Quay lại Documents và CẮT GhiChu.txt (✂ Cut)",
                    hint: "Bấm Documents ở cột trái, chọn GhiChu.txt rồi bấm ✂ Cut.",
                    when: (action, data) => action === "explorer-cut" && data.name === "GhiChu.txt",
                    focus: () => {
                        S.openApp("explorer");
                        S.state.explorerPath = "Documents";
                        S.refreshApp("explorer");
                        S.toast("Quay lại Documents, chọn GhiChu.txt rồi bấm ✂ Cut.");
                    }
                },
                {
                    id: "s7",
                    text: "Vào HocTap và dán để DI CHUYỂN",
                    hint: "Nháy đúp HocTap rồi bấm 📌 Paste. GhiChu.txt chỉ còn trong HocTap.",
                    when: (action, data) => action === "explorer-paste" && data.mode === "cut",
                    focus: () => S.toast("Vào HocTap rồi bấm 📌 Paste.")
                },
                {
                    id: "s8",
                    text: "Xóa GhiChu.txt vào Recycle Bin (🗑 Delete)",
                    hint: "Chọn GhiChu.txt rồi bấm 🗑 Delete.",
                    match: { action: "explorer-delete", name: "GhiChu.txt" },
                    focus: () => S.toast("Chọn GhiChu.txt trong HocTap rồi bấm 🗑 Delete.")
                },
                {
                    id: "s9",
                    text: "Mở Recycle Bin",
                    hint: "Nháy đúp 🗑️ Recycle Bin trên Desktop.",
                    match: { action: "app-open", app: "recycle" },
                    focus: () => S.toast("Recycle Bin nằm trên Desktop.")
                },
                {
                    id: "s10",
                    text: "Restore GhiChu.txt về chỗ cũ",
                    hint: "Bấm nút Restore cạnh tệp GhiChu.txt trong Recycle Bin.",
                    match: { action: "explorer-restore", name: "GhiChu.txt" },
                    focus: () => { S.openApp("recycle"); S.toast("Bấm Restore cạnh tệp GhiChu.txt."); }
                }
            ]
        },

        17: {
            title: "Bài 17 — Windows Search",
            subtitle: "Tìm tệp bằng từ khóa, bằng mẫu *.png, hủy tìm kiếm và mở kết quả",
            finish: "Bé đã tìm được tệp bằng từ khóa và bằng ký tự đại diện *.png, biết hủy tìm kiếm và mở đúng kết quả. Hãy chơi mini game Mẫu Tìm Kiếm!",
            setup: {
                folders: ["Documents/HocTap"],
                files: [
                    { name: "BaiHoc.txt", folder: "Documents", size: 1400, content: "Bài học tìm kiếm." },
                    { name: "BaiHat.mp3", folder: "Documents", size: 3900000, content: "" },
                    { name: "BaiTap_Toan.txt", folder: "Documents/HocTap", size: 2200, content: "Bài tập Toán." },
                    { name: "AnhTet2026.png", folder: "Pictures", size: 2100000, content: "" },
                    { name: "AnhDiBien.png", folder: "Pictures", size: 1800000, content: "" }
                ]
            },
            steps: [
                {
                    id: "s1",
                    text: "Mở File Explorer",
                    hint: "Bấm 📁 trên Taskbar hoặc nháy đúp This PC.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Mở File Explorer để bắt đầu tìm kiếm.")
                },
                {
                    id: "s2",
                    text: "Tìm từ khóa “bai” trong This PC",
                    hint: "Bấm ô 🔍 Tìm trong This PC, gõ bai rồi nhấn Enter.",
                    match: { action: "explorer-search", query: "bai" },
                    focus: () => S.toast("Bấm ô tìm kiếm ở thanh công cụ, gõ bai rồi Enter.")
                },
                {
                    id: "s3",
                    text: "Mở một kết quả tìm được (BaiTap_Toan.txt)",
                    hint: "Nháy đúp tệp BaiTap_Toan.txt trong danh sách kết quả.",
                    match: { action: "explorer-open-file", name: "BaiTap_Toan.txt" },
                    focus: () => S.toast("Nháy đúp BaiTap_Toan.txt trong kết quả tìm kiếm.")
                },
                {
                    id: "s4",
                    text: "Hủy tìm kiếm (nhấn Esc trong ô tìm kiếm)",
                    hint: "Bấm vào ô tìm kiếm rồi nhấn Esc để xóa từ khóa.",
                    when: (action, data) => action === "explorer-search" && !data.query,
                    focus: () => { S.openApp("explorer"); S.toast("Bấm vào ô tìm kiếm rồi nhấn Esc."); }
                },
                {
                    id: "s5",
                    text: "Tìm theo mẫu *.png để gom mọi ảnh PNG",
                    hint: "Gõ *.png vào ô tìm kiếm rồi Enter.",
                    match: { action: "explorer-search", query: "*.png" },
                    focus: () => S.toast("Gõ *.png vào ô tìm kiếm — dấu * thay cho phần tên bất kỳ.")
                },
                {
                    id: "s6",
                    text: "Mở một ảnh trong kết quả (AnhDiBien.png)",
                    hint: "Nháy đúp AnhDiBien.png — Windows mở bằng ứng dụng ảnh mặc định.",
                    match: { action: "explorer-open-file", name: "AnhDiBien.png" },
                    focus: () => S.toast("Nháy đúp AnhDiBien.png trong danh sách kết quả.")
                }
            ]
        },

        18: {
            title: "Bài 18 — Ứng dụng mặc định",
            subtitle: "Đổi ứng dụng mặc định, dùng Open with và thử mở tệp",
            finish: "Bé đã đổi ứng dụng mặc định, dùng Open with và biết cách khôi phục mặc định của Microsoft. Bậc thầy ứng dụng!",
            setup: {
                folders: ["Documents"],
                files: [
                    { name: "BaiHoc.txt", folder: "Documents", size: 1500, content: "Tệp để kiểm tra ứng dụng mặc định." },
                    { name: "AnhDiBien.png", folder: "Documents", size: 1800000, content: "" }
                ]
            },
            steps: [
                {
                    id: "s1",
                    text: "Mở Settings",
                    hint: "Bấm ⚙️ trong Start Menu, hoặc nhấn Win + I.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Mở Settings từ Start Menu.")
                },
                {
                    id: "s2",
                    text: "Vào Apps → Default apps",
                    hint: "Bấm Apps ở cột trái, rồi chọn tab Default apps.",
                    match: { action: "settings-open", page: "defaults" },
                    focus: () => S.toast("Bấm Apps ở cột trái của Settings.")
                },
                {
                    id: "s3",
                    text: "Đổi ứng dụng mặc định cho tệp .txt",
                    hint: "Trong hàng .txt, chọn một ứng dụng khác trong danh sách.",
                    when: (action, data) => action === "settings-default-app" && data.ext === "txt",
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("apps", "defaults"); S.toast("Chọn ứng dụng mới cho hàng .txt."); }
                },
                {
                    id: "s4",
                    text: "Mở tệp BaiHoc.txt để xem ứng dụng nào mở nó",
                    hint: "Mở File Explorer → Documents → nháy đúp BaiHoc.txt.",
                    match: { action: "explorer-open-file", name: "BaiHoc.txt" },
                    focus: () => {
                        Sim.openApp("explorer");
                        Sim.state.explorerPath = "Documents";
                        Sim.refreshApp("explorer");
                        Sim.toast("Trong File Explorer, mở Documents rồi nháy đúp BaiHoc.txt.");
                    }
                },
                {
                    id: "s5",
                    text: "Nháy phải AnhDiBien.png → chọn Open with",
                    hint: "Nháy phải tệp ảnh và chọn Open with (mở bằng ứng dụng khác).",
                    when: (action, data) => action === "explorer-open-with" || (action === "app-open" && (data.app === "paint" || data.app === "notepad")),
                    focus: () => { Sim.openApp("explorer"); Sim.toast("Nháy phải AnhDiBien.png → Open with."); }
                },
                {
                    id: "s6",
                    text: "Đưa ứng dụng mặc định về như Microsoft đề xuất (Reset)",
                    hint: "Trong Default apps, bấm nút Reset ở hàng cuối.",
                    when: (action, data) => action === "settings-default-app" && data.reset === true,
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("apps", "defaults"); S.toast("Bấm nút Reset ở hàng cuối trang Default apps."); }
                }
            ]
        },

        19: {
            title: "Bài 19 — Settings và Control Panel",
            subtitle: "Đi qua các nhóm cài đặt chính và mở Control Panel cổ điển",
            finish: "Bé đã đi qua Settings (System, Devices, Personalization, About, Update) và mở được Control Panel. Tổng chỉ huy cài đặt đã xuất hiện!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Settings bằng Win + I",
                    hint: "Bấm ⚙️ Settings trong Start Menu.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Mở Settings từ Start Menu.")
                },
                {
                    id: "s2",
                    text: "Xem System → Display (độ sáng, độ phân giải)",
                    hint: "Bấm System ở cột trái, rồi chọn tab Display.",
                    match: { action: "settings-open", page: "display" },
                    focus: () => S.toast("Bấm System → Display.")
                },
                {
                    id: "s3",
                    text: "Xem Devices → Mouse (tốc độ chuột)",
                    hint: "Bấm Devices ở cột trái, rồi chọn tab Mouse.",
                    match: { action: "settings-open", page: "mouse" },
                    focus: () => S.toast("Bấm Devices → Mouse.")
                },
                {
                    id: "s4",
                    text: "Xem Personalization → Background (hình nền)",
                    hint: "Bấm Personalization rồi chọn Background.",
                    match: { action: "settings-open", page: "background" },
                    focus: () => S.toast("Bấm Personalization → Background.")
                },
                {
                    id: "s5",
                    text: "Xem System → About (tên máy, CPU, RAM)",
                    hint: "Bấm System rồi chọn About.",
                    match: { action: "settings-about" },
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "about"); S.toast("Bấm System → About."); }
                },
                {
                    id: "s6",
                    text: "Mở Control Panel từ Start Menu",
                    hint: "Start Menu → gõ control → mở 🗄️ Control Panel.",
                    match: { action: "app-open", app: "control" },
                    focus: () => S.toast("Mở Control Panel từ Start Menu.")
                },
                {
                    id: "s7",
                    text: "Bấm nhóm System and Security trong Control Panel",
                    hint: "Bấm ô 🖥️ System and Security — Settings sẽ mở đúng trang About.",
                    match: { action: "controlpanel-open", item: "system" },
                    focus: () => { S.openApp("control"); S.toast("Bấm ô System and Security."); }
                },
                {
                    id: "s8",
                    text: "Kiểm tra Update & Security → Windows Update",
                    hint: "Trong Settings, bấm Update & Security rồi chọn Windows Update.",
                    match: { action: "settings-open", page: "update" },
                    focus: () => S.toast("Bấm Update & Security → Windows Update.")
                }
            ]
        },

        20: {
            title: "Bài 20 — Dự án không gian Windows 10 ngăn nắp",
            subtitle: "Tổng hợp 12 bước: Desktop, Start Menu, Explorer, Copy/Cut, Recycle Bin, Personalize",
            finish: "Bé đã hoàn thành trọn dự án cuối Chương 2: dựng thư mục, bật đuôi tệp, tìm, sao chép, xóa và khôi phục. Nhà Thiết Kế Không Gian Số! Hãy chơi lại mini game Desktop & Taskbar để ôn tập.",
            setup: {
                folders: ["Documents/BaiTap_Win10"],
                files: [
                    { name: "BaiHoc.txt", folder: "Documents", size: 1500, content: "Tệp sẽ được sao chép vào BaiTap_Win10." },
                    { name: "GhiChu.txt", folder: "Documents", size: 900, content: "Tệp nháp sẽ bị xóa rồi khôi phục." },
                    { name: "BaiHat.mp3", folder: "Documents", size: 3800000, content: "" }
                ]
            },
            steps: [
                {
                    id: "s1",
                    text: "Tạo thư mục BaiTap_Win10 trên Desktop",
                    hint: "Nháy phải vùng trống Desktop → New → Folder → đặt tên BaiTap_Win10.",
                    match: { action: "desktop-new-folder", name: "BaiTap_Win10" },
                    focus: () => S.toast("Nháy phải Desktop → New → Folder → BaiTap_Win10.")
                },
                {
                    id: "s2",
                    text: "Mở Start Menu để làm quen lại ngăn kéo ứng dụng",
                    hint: "Bấm nút ⊞ ở góc trái Taskbar.",
                    match: { action: "start-open" }
                },
                {
                    id: "s3",
                    text: "Mở File Explorer",
                    hint: "Bấm 📁 trên Taskbar hoặc nháy đúp This PC.",
                    match: { action: "app-open", app: "explorer" },
                    focus: () => S.toast("Mở File Explorer bằng biểu tượng 📁 trên Taskbar.")
                },
                {
                    id: "s4",
                    text: "Bật hiển thị phần mở rộng tệp (Extensions: ON)",
                    hint: "Bấm nút 👁 Extensions: OFF trên thanh công cụ.",
                    match: { action: "explorer-extension-toggle", value: true },
                    focus: () => S.toast("Bấm 👁 Extensions: OFF để bật ON.")
                },
                {
                    id: "s5",
                    text: "Tìm tệp bằng từ khóa “bai”",
                    hint: "Bấm ô 🔍 tìm kiếm, gõ bai rồi Enter.",
                    match: { action: "explorer-search", query: "bai" },
                    focus: () => S.toast("Gõ bai vào ô tìm kiếm rồi nhấn Enter.")
                },
                {
                    id: "s6",
                    text: "Chọn BaiHoc.txt và bấm 📋 Copy",
                    hint: "Bấm vào tệp BaiHoc.txt rồi bấm nút 📋 Copy trên thanh công cụ.",
                    match: { action: "explorer-copy", name: "BaiHoc.txt" },
                    focus: () => S.toast("Chọn BaiHoc.txt rồi bấm 📋 Copy.")
                },
                {
                    id: "s7",
                    text: "Đi vào thư mục BaiTap_Win10",
                    hint: "Bấm Documents ở cột trái rồi nháy đúp thư mục BaiTap_Win10.",
                    match: { action: "explorer-open-folder", name: "BaiTap_Win10" },
                    focus: () => {
                        S.openApp("explorer");
                        S.state.explorerSearch = "";
                        S.state.explorerPath = "Documents";
                        S.refreshApp("explorer");
                        S.toast("Bấm Documents ở cột trái rồi nháy đúp BaiTap_Win10.");
                    }
                },
                {
                    id: "s8",
                    text: "Dán bản sao vào thư mục mới (📌 Paste)",
                    hint: "Bấm 📌 Paste — BaiHoc.txt xuất hiện trong BaiTap_Win10.",
                    match: { action: "explorer-paste", mode: "copy" },
                    focus: () => S.toast("Bấm 📌 Paste để dán bản sao.")
                },
                {
                    id: "s9",
                    text: "Xóa tệp nháp GhiChu.txt vào Recycle Bin",
                    hint: "Về Documents, chọn GhiChu.txt rồi bấm 🗑 Delete.",
                    match: { action: "explorer-delete", name: "GhiChu.txt" },
                    focus: () => {
                        S.openApp("explorer");
                        S.state.explorerSearch = "";
                        S.state.explorerPath = "Documents";
                        S.refreshApp("explorer");
                        S.toast("Về Documents, chọn GhiChu.txt rồi bấm 🗑 Delete.");
                    }
                },
                {
                    id: "s10",
                    text: "Mở Recycle Bin",
                    hint: "Nháy đúp 🗑️ Recycle Bin trên Desktop.",
                    match: { action: "app-open", app: "recycle" },
                    focus: () => S.toast("Recycle Bin ở trên Desktop.")
                },
                {
                    id: "s11",
                    text: "Restore GhiChu.txt về chỗ cũ",
                    hint: "Bấm nút Restore cạnh tệp GhiChu.txt.",
                    match: { action: "explorer-restore", name: "GhiChu.txt" },
                    focus: () => { S.openApp("recycle"); S.toast("Bấm Restore cạnh GhiChu.txt."); }
                },
                {
                    id: "s12",
                    text: "Đổi hình nền Desktop để hoàn thiện không gian",
                    hint: "Nháy phải Desktop → Personalize → chọn một hình nền.",
                    match: { action: "theme-change" },
                    focus: () => {
                        S.openApp("settings");
                        S.state.settingsSection = "personalization";
                        S.state.settingsPage = "background";
                        S.refreshApp("settings");
                        S.toast("Chọn một ô hình nền trong Settings → Background.");
                    }
                }
            ]
        },

        21: {
            title: "Bài 21 — Cá nhân hóa giao diện",
            subtitle: "Đổi hình nền, màu nhấn và bật Dark mode",
            finish: "Bé đã tạo được bộ nhận diện riêng: hình nền, màu nhấn và chế độ tối. Nhà Tạo Mốt Windows đã xuất hiện!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Settings",
                    hint: "Bấm ⚙️ trong Start Menu hoặc nhấn Win + I.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Mở Settings từ Start Menu.")
                },
                {
                    id: "s2",
                    text: "Vào Personalization → Background",
                    hint: "Bấm Personalization ở cột trái, rồi chọn tab Background.",
                    match: { action: "settings-open", page: "background" },
                    focus: () => S.toast("Bấm Personalization → Background.")
                },
                {
                    id: "s3",
                    text: "Chọn một hình nền mới",
                    hint: "Bấm vào một trong các ô hình nền mẫu.",
                    when: (action, data) => action === "theme-change" && !!data.background,
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("personalization", "background"); S.toast("Bấm vào một ô hình nền."); }
                },
                {
                    id: "s4",
                    text: "Mở Personalization → Colors để đổi màu nhấn",
                    hint: "Bấm tab Colors trong nhóm Personalization.",
                    match: { action: "settings-open", page: "colors" },
                    focus: () => S.toast("Bấm Personalization → Colors.")
                },
                {
                    id: "s5",
                    text: "Bật chế độ tối (Dark mode)",
                    hint: "Trong trang Colors, bấm nút Dark mode.",
                    when: (action, data) => action === "theme-change" && data.dark === true,
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("personalization", "colors"); S.toast("Bấm nút Dark mode trong trang Colors."); }
                },
                {
                    id: "s6",
                    text: "Chọn một màu nhấn (Accent color)",
                    hint: "Bấm vào một trong các vòng tròn màu trên trang Colors.",
                    when: (action, data) => action === "theme-change" && !!data.accent,
                    focus: () => S.toast("Bấm vào một vòng tròn màu để đổi màu nhấn.")
                }
            ]
        },

        22: {
            title: "Bài 22 — Độ phân giải và tần số quét",
            subtitle: "Đổi độ phân giải, tỉ lệ scale, bật Night light và xem Hz",
            finish: "Bé đã biết đọc và chỉnh độ phân giải, scale, Night light và tần số quét. Bậc Thầy Màn Hình! Hãy chơi mini game Màn Hình để ôn lại!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Settings",
                    hint: "Bấm ⚙️ Settings trong Start Menu.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Mở Settings từ Start Menu.")
                },
                {
                    id: "s2",
                    text: "Vào System → Display",
                    hint: "Bấm System ở cột trái, rồi chọn tab Display.",
                    match: { action: "settings-open", page: "display" },
                    focus: () => S.toast("Bấm System → Display.")
                },
                {
                    id: "s3",
                    text: "Đổi độ phân giải (chọn mục có nhãn Recommended)",
                    hint: "Trong ô Display resolution, chọn một độ phân giải khác.",
                    when: (action, data) => action === "settings-display" && !!data.value,
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "display"); S.toast("Chọn độ phân giải trong ô Display resolution."); }
                },
                {
                    id: "s4",
                    text: "Đổi tỉ lệ hiển thị (Scale and layout)",
                    hint: "Trong ô Scale and layout, chọn 125% rồi quay lại 100% nếu thấy khó đọc.",
                    when: (action, data) => action === "settings-display" && !!data.scale,
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "display"); S.toast("Chọn tỉ lệ trong ô Scale and layout."); }
                },
                {
                    id: "s5",
                    text: "Bật Night light (giảm ánh sáng xanh)",
                    hint: "Bấm nút gạt Night light trên trang Display.",
                    when: (action, data) => action === "settings-display" && data.nightLight === true,
                    focus: () => S.toast("Bấm nút Night light trên trang Display.")
                },
                {
                    id: "s6",
                    text: "Mở Advanced display settings để xem tần số quét (Hz)",
                    hint: "Bấm nút Open ở hàng Advanced display settings.",
                    match: { action: "settings-display-advanced" },
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "display"); S.toast("Bấm Open ở hàng Advanced display settings."); }
                }
            ]
        },

        23: {
            title: "Bài 23 — Âm thanh, Micro và Chuột",
            subtitle: "Chỉnh âm lượng an toàn, chọn micro, thử micro và tinh chỉnh chuột",
            finish: "Bé đã chỉnh âm thanh, chọn đúng micro, thử micro và tinh chỉnh chuột. DJ Âm Thanh Nhí đã xuất hiện!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Settings bằng Win + I",
                    hint: "Bấm ⚙️ Settings trong Start Menu.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Mở Settings từ Start Menu.")
                },
                {
                    id: "s2",
                    text: "Vào System → Sound",
                    hint: "Bấm System ở cột trái, rồi chọn tab Sound.",
                    match: { action: "settings-open", page: "sound" },
                    focus: () => S.toast("Bấm System → Sound.")
                },
                {
                    id: "s3",
                    text: "Kéo âm lượng xuống dưới 60% cho an toàn tai",
                    hint: "Kéo thanh Master volume xuống khoảng 50–60%.",
                    when: (action, data) => action === "settings-sound" && data.volume !== undefined,
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "sound"); S.toast("Kéo thanh Master volume xuống dưới 60%."); }
                },
                {
                    id: "s4",
                    text: "Chọn micro đúng ở mục Input",
                    hint: "Mở danh sách Input và chọn Microphone Array hoặc Headset Microphone.",
                    when: (action, data) => action === "settings-sound" && !!data.mic,
                    focus: () => S.toast("Chọn thiết bị trong danh sách Input — Microphone.")
                },
                {
                    id: "s5",
                    text: "Bấm Test để kiểm tra micro",
                    hint: "Bấm nút Test ở hàng Test your microphone.",
                    match: { action: "settings-mic-test" },
                    focus: () => S.toast("Bấm nút Test ở hàng Test your microphone.")
                },
                {
                    id: "s6",
                    text: "Chuyển sang Devices → Mouse",
                    hint: "Bấm Devices ở cột trái, rồi chọn tab Mouse.",
                    match: { action: "settings-open", page: "mouse" },
                    focus: () => S.toast("Bấm Devices → Mouse.")
                },
                {
                    id: "s7",
                    text: "Chỉnh tốc độ con trỏ (Cursor speed)",
                    hint: "Kéo thanh Cursor speed sang phải hoặc trái một chút.",
                    when: (action, data) => action === "settings-mouse" && data.speed !== undefined,
                    focus: () => S.toast("Kéo thanh Cursor speed để đổi tốc độ con trỏ.")
                }
            ]
        },

        24: {
            title: "Bài 24 — Cài phần mềm an toàn từ Store",
            subtitle: "Cài 2 ứng dụng từ Microsoft Store và kiểm tra máy sau khi cài",
            finish: "Bé đã cài ứng dụng từ Microsoft Store và kiểm tra tải máy sau khi cài. Thợ Săn Ứng Dụng An Toàn!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Start Menu để tìm Microsoft Store",
                    hint: "Bấm nút ⊞ ở góc trái Taskbar.",
                    match: { action: "start-open" }
                },
                {
                    id: "s2",
                    text: "Mở Microsoft Store",
                    hint: "Bấm ô 🛍️ Microsoft Store trong Start Menu.",
                    match: { action: "app-open", app: "store" },
                    focus: () => S.toast("Microsoft Store nằm trong Start Menu.")
                },
                {
                    id: "s3",
                    text: "Cài ứng dụng đầu tiên (Scratch)",
                    hint: "Bấm nút Install trên thẻ Scratch rồi chờ vài giây.",
                    match: { action: "store-install", app: "scratch" },
                    focus: () => S.toast("Bấm Install trên thẻ Scratch.")
                },
                {
                    id: "s4",
                    text: "Cài thêm một ứng dụng học tập khác",
                    hint: "Chọn một thẻ khác, ví dụ Typing Tutor, rồi bấm Install.",
                    when: (action, data) => action === "store-install" && data.app && data.app !== "scratch",
                    focus: () => S.toast("Bấm Install trên một thẻ ứng dụng khác.")
                },
                {
                    id: "s5",
                    text: "Mở Task Manager để kiểm tra máy sau khi cài",
                    hint: "Nhấn Ctrl + Shift + Esc, hoặc mở từ Start Menu.",
                    match: { action: "app-open", app: "taskmgr" },
                    focus: () => S.toast("Mở Task Manager bằng Ctrl + Shift + Esc.")
                },
                {
                    id: "s6",
                    text: "Xem Performance để biết máy còn khỏe không",
                    hint: "Bấm tab Performance trong Task Manager.",
                    match: { action: "taskmanager-tab", tab: "performance" },
                    focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Performance."); }
                }
            ]
        },

        25: {
            title: "Bài 25 — Quản lý Startup Apps",
            subtitle: "Tắt ứng dụng không cần khởi động cùng Windows ở cả Task Manager và Settings",
            finish: "Bé đã biết xem và tắt Startup Apps ở hai nơi, giữ lại những gì cần thiết. Tay Đua Khởi Động!",
            steps: [
                {
                    id: "s1",
                    text: "Mở Task Manager bằng Ctrl + Shift + Esc",
                    hint: "Giữ Ctrl và Shift rồi bấm Esc.",
                    match: { action: "app-open", app: "taskmgr" },
                    when: (action, data) => action === "app-open" && data.app === "taskmgr",
                    focus: () => S.toast("Mở Task Manager từ Start Menu hoặc bằng Ctrl + Shift + Esc.")
                },
                {
                    id: "s2",
                    text: "Chuyển sang tab Start-up",
                    hint: "Bấm tab Start-up trong Task Manager.",
                    match: { action: "taskmanager-tab", tab: "startup" },
                    focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Start-up."); }
                },
                {
                    id: "s3",
                    text: "Tắt Spotify khỏi danh sách khởi động",
                    hint: "Bấm nút Enable/Disable ở hàng Spotify.",
                    when: (action, data) => action === "startup-toggle" && data.name === "Spotify" && data.enabled === false,
                    focus: () => { S.openApp("taskmgr"); S.toast("Bấm Disable ở hàng Spotify."); }
                },
                {
                    id: "s4",
                    text: "Tắt Discord (ứng dụng chat không cần chạy ngay)",
                    hint: "Bấm Disable ở hàng Discord.",
                    when: (action, data) => action === "startup-toggle" && data.name === "Discord" && data.enabled === false,
                    focus: () => S.toast("Bấm Disable ở hàng Discord.")
                },
                {
                    id: "s5",
                    text: "Mở Settings",
                    hint: "Bấm ⚙️ Settings trong Start Menu.",
                    match: { action: "app-open", app: "settings" },
                    focus: () => S.toast("Mở Settings từ Start Menu.")
                },
                {
                    id: "s6",
                    text: "Vào Apps → Startup (nơi thứ hai quản lý ứng dụng khởi động)",
                    hint: "Bấm Apps ở cột trái, rồi chọn tab Startup.",
                    match: { action: "settings-open", page: "startup" },
                    focus: () => S.toast("Bấm Apps → Startup.")
                },
                {
                    id: "s7",
                    text: "Tắt OneDrive bằng công tắc trong Settings",
                    hint: "Bấm công tắc ở hàng OneDrive để tắt.",
                    when: (action, data) => action === "settings-startup" && data.name === "OneDrive" && data.enabled === false,
                    focus: () => { Sim.openApp("settings"); Sim.settingsGo("apps", "startup"); S.toast("Bấm công tắc ở hàng OneDrive."); }
                }
            ]
        },

        26: {
            title: "Bài 26 — Dọn dẹp ổ đĩa với Storage Sense",
            subtitle: "Xem dung lượng, bật Storage Sense, dọn tệp tạm và thùng rác",
            finish: "Bé đã biết đo dung lượng, bật Storage Sense và dọn tệp tạm an toàn. Chiến Binh Dọn Dẹp!",
            steps: [
                { id: "s1", text: "Mở Settings", hint: "Bấm ⚙️ trong Start Menu.", match: { action: "app-open", app: "settings" }, focus: () => S.toast("Mở Settings từ Start Menu.") },
                { id: "s2", text: "Vào System → Storage", hint: "Bấm System rồi chọn tab Storage.", match: { action: "settings-open", page: "storage" }, focus: () => S.toast("Bấm System → Storage.") },
                { id: "s3", text: "Bật Storage Sense", hint: "Bấm công tắc Storage sense trên trang Storage.", when: (a, d) => a === "settings-storage", focus: () => S.toast("Bấm công tắc Storage sense.") },
                { id: "s4", text: "Bấm Clean now để dọn tệp tạm", hint: "Bấm nút Clean now ở hàng Temporary files.", when: (a, d) => a === "storage-clean", focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "storage"); S.toast("Bấm Clean now ở hàng Temporary files."); } },
                { id: "s5", text: "Mở Recycle Bin", hint: "Nháy đúp 🗑️ Recycle Bin trên Desktop.", match: { action: "app-open", app: "recycle" }, focus: () => S.toast("Recycle Bin nằm trên Desktop.") },
                { id: "s6", text: "Dọn thùng rác (Empty Recycle Bin)", hint: "Bấm nút Empty Recycle Bin đỏ ở dưới.", when: (a, d) => a === "recycle-empty", focus: () => { Sim.openApp("recycle"); S.toast("Bấm Empty Recycle Bin."); } }
            ]
        },

        27: {
            title: "Bài 27 — Windows Update & Windows Defender",
            subtitle: "Kiểm tra cập nhật và quét virus",
            finish: "Bé đã kiểm tra bản cập nhật và quét virus. Hiệp Sĩ Bảo Vệ Windows!",
            steps: [
                { id: "s1", text: "Mở Settings", hint: "Bấm ⚙️ trong Start Menu.", match: { action: "app-open", app: "settings" }, focus: () => S.toast("Mở Settings.") },
                { id: "s2", text: "Vào Update & Security → Windows Update", hint: "Bấm Update & Security, chọn tab Windows Update.", match: { action: "settings-open", page: "update" }, focus: () => S.toast("Bấm Update & Security.") },
                { id: "s3", text: "Bấm Check for updates", hint: "Bấm nút Check for updates và chờ.", match: { action: "update-check" }, focus: () => { Sim.openApp("settings"); Sim.settingsGo("update", "update"); S.toast("Bấm Check for updates."); } },
                { id: "s4", text: "Mở Windows Security → Virus & threat protection", hint: "Chọn tab Windows Security trong nhóm Update & Security.", match: { action: "settings-open", page: "security" }, focus: () => S.toast("Bấm tab Windows Security.") },
                { id: "s5", text: "Bấm Scan để quét virus", hint: "Bấm nút Scan ở hàng Scan for viruses.", when: (a, d) => a === "defender-scan", focus: () => { Sim.openApp("settings"); Sim.settingsGo("update", "security"); S.toast("Bấm nút Scan."); } }
            ]
        },

        28: {
            title: "Bài 28 — Task Manager và hiệu năng",
            subtitle: "Đọc Performance, sắp xếp Processes và End task đúng cách",
            finish: "Bé đã đọc được CPU/RAM/Disk, tìm thủ phạm và End task đúng cách. Bác Sĩ Hiệu Năng!",
            steps: [
                { id: "s1", text: "Mở Task Manager", hint: "Bấm 📊 trong Start Menu hoặc Ctrl + Shift + Esc.", match: { action: "app-open", app: "taskmgr" }, focus: () => S.toast("Mở Task Manager.") },
                { id: "s2", text: "Xem tab Performance", hint: "Bấm tab Performance.", match: { action: "taskmanager-tab", tab: "performance" }, focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Performance."); } },
                { id: "s3", text: "Quay lại tab Processes", hint: "Bấm tab Processes.", match: { action: "taskmanager-tab", tab: "processes" }, focus: () => S.toast("Bấm tab Processes.") },
                { id: "s4", text: "Chọn một ứng dụng và bấm End task", hint: "Chọn dòng Notepad (hoặc ứng dụng đang mở) rồi bấm End task.", when: (a, d) => a === "taskmanager-endtask", focus: () => { S.openApp("taskmgr"); S.state.tmTab = "processes"; S.refreshApp("taskmgr"); S.toast("Chọn một dòng trong Processes rồi bấm End task."); } }
            ]
        },

        29: {
            title: "Bài 29 — Chẩn đoán sự cố máy tính",
            subtitle: "Xác định thủ phạm, xử lý từ nhẹ đến mạnh",
            finish: "Bé đã chẩn đoán theo đúng thứ tự: đo, xác định phạm vi, xử lý và kiểm tra bảo vệ. Thợ Săn Lỗi!",
            setup: {
                folders: ["Documents"],
                files: [{ name: "BaiHoc.txt", folder: "Documents", size: 1200, content: "Tệp để kiểm tra." }]
            },
            steps: [
                { id: "s1", text: "Mở Task Manager để đo tải máy", hint: "Bấm 📊 trong Start Menu.", match: { action: "app-open", app: "taskmgr" }, focus: () => S.toast("Mở Task Manager trước tiên.") },
                { id: "s2", text: "Xem Performance (CPU / RAM / Disk)", hint: "Bấm tab Performance.", match: { action: "taskmanager-tab", tab: "performance" }, focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Performance."); } },
                { id: "s3", text: "End task một ứng dụng treo", hint: "Sang Processes, chọn dòng rồi bấm End task.", when: (a) => a === "taskmanager-endtask", focus: () => S.toast("Sang Processes, chọn một dòng và bấm End task.") },
                { id: "s4", text: "Kiểm tra bản cập nhật xem lỗi đã được vá", hint: "Settings → Update & Security → Check for updates.", match: { action: "update-check" }, focus: () => S.toast("Mở Settings → Update & Security → bấm Check for updates.") },
                { id: "s5", text: "Quét virus để loại trừ nguyên nhân", hint: "Settings → Update & Security → Windows Security → Scan.", when: (a) => a === "defender-scan", focus: () => S.toast("Mở Windows Security và bấm Scan.") }
            ]
        },

        30: {
            title: "Bài 30 — Dự án tối ưu và chăm sóc máy",
            subtitle: "Đo 6 chỉ số, dọn ổ, cập nhật, quét virus, tắt Startup Apps",
            finish: "Bé đã hoàn thành trọn dự án chăm sóc máy: dọn ổ, cập nhật, quét virus, giảm Startup Apps. Kỹ Sư Chăm Sóc Máy!",
            steps: [
                { id: "s1", text: "Mở Settings → System → Storage để đo dung lượng", hint: "Bấm ⚙️ Settings rồi chọn System → Storage.", match: { action: "settings-open", page: "storage" }, focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "storage"); S.toast("Bấm System → Storage."); } },
                { id: "s2", text: "Bật Storage Sense", hint: "Bấm công tắc Storage sense.", when: (a) => a === "settings-storage", focus: () => S.toast("Bấm công tắc Storage sense.") },
                { id: "s3", text: "Dọn tệp tạm bằng Clean now", hint: "Bấm Clean now ở hàng Temporary files.", when: (a) => a === "storage-clean", focus: () => S.toast("Bấm Clean now.") },
                { id: "s4", text: "Dọn Recycle Bin", hint: "Mở Recycle Bin rồi bấm Empty Recycle Bin.", when: (a) => a === "recycle-empty", focus: () => { Sim.openApp("recycle"); S.toast("Bấm Empty Recycle Bin."); } },
                { id: "s5", text: "Kiểm tra Windows Update", hint: "Settings → Update & Security → Check for updates.", match: { action: "update-check" }, focus: () => S.toast("Kiểm tra Windows Update.") },
                { id: "s6", text: "Chạy quét virus", hint: "Windows Security → Scan.", when: (a) => a === "defender-scan", focus: () => S.toast("Mở Windows Security và bấm Scan.") },
                { id: "s7", text: "Tắt một ứng dụng Startup không cần", hint: "Task Manager → tab Start-up → Disable.", when: (a) => a === "startup-toggle", focus: () => { S.openApp("taskmgr"); S.toast("Task Manager → Start-up → Disable một ứng dụng."); } },
                { id: "s8", text: "Xem Performance để đo lại sau khi chăm sóc", hint: "Bấm tab Performance trong Task Manager.", match: { action: "taskmanager-tab", tab: "performance" }, focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Performance."); } }
            ]
        },
        31: {
            title: "Bài 31 — Edge, URL và HTTPS",
            subtitle: "Mở Edge, đọc địa chỉ web và nhận diện dấu hiệu an toàn",
            finish: "Bé đã đọc được URL, nhận ra HTTPS và biết quay về trang mới. Nhà Thám Hiểm Web!",
            steps: [
                { id: "s1", text: "Mở Microsoft Edge", hint: "Bấm 🌐 trên Taskbar hoặc trong Start Menu.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge từ Taskbar.") },
                { id: "s2", text: "Truy cập trang học tập edu.vn", hint: "Bấm ô 🎓 Trang học tập trên trang mới.", match: { action: "browser-visit", url: "edu.vn" }, focus: () => { S.openApp("edge"); S.toast("Bấm ô Trang học tập."); } },
                { id: "s3", text: "Truy cập wikipedia.org để so sánh", hint: "Bấm nút 🏠 về trang mới rồi mở Wikipedia.", match: { action: "browser-visit", url: "wikipedia.org" }, focus: () => S.toast("Về trang mới rồi mở Wikipedia.") },
                { id: "s4", text: "Quay về trang mới bằng nút 🏠", hint: "Bấm nút 🏠 ở góc trái thanh địa chỉ.", match: { action: "browser-visit", url: "home" }, focus: () => S.toast("Bấm nút 🏠 trên thanh địa chỉ.") }
            ]
        },

        32: {
            title: "Bài 32 — Tìm kiếm thông tin thông minh",
            subtitle: "Dùng từ khóa, kiểm tra chéo và ghi lại nguồn",
            finish: "Bé đã luyện tìm kiếm, kiểm tra chéo nguồn và ghi lại điều học được. Bậc Thầy Tìm Kiếm!",
            steps: [
                { id: "s1", text: "Mở Edge", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Mở nguồn thứ nhất (wikipedia.org)", hint: "Bấm nút 🏠 rồi mở Wikipedia.", match: { action: "browser-visit", url: "wikipedia.org" }, focus: () => S.toast("Mở Wikipedia làm nguồn thứ nhất.") },
                { id: "s3", text: "Mở nguồn thứ hai (edu.vn) để kiểm tra chéo", hint: "Về trang mới rồi bấm ô 🎓 Trang học tập.", match: { action: "browser-visit", url: "edu.vn" }, focus: () => S.toast("Mở edu.vn để so sánh.") },
                { id: "s4", text: "Mở Notepad để ghi lại kết quả tìm được", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s5", text: "Gõ ít nhất 20 ký tự ghi chú", hint: "Ví dụ: Nguon 1 wikipedia, nguon 2 edu.vn, noi dung giong nhau.", when: (a, d) => a === "notepad-type" && d.length >= 20, focus: () => { S.openApp("notepad"); S.toast("Gõ ít nhất 20 ký tự."); } }
            ]
        },

        33: {
            title: "Bài 33 — Tải tệp tin an toàn",
            subtitle: "Kiểm tra thư mục Downloads và bật hiển thị đuôi tệp",
            finish: "Bé đã biết tệp tải về nằm ở đâu và phải kiểm tra đuôi trước khi mở. Thợ Săn Nguồn Tải!",
            steps: [
                { id: "s1", text: "Mở Edge để xem nơi tải tệp", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Vào một trang chính thức (wikipedia.org)", hint: "Bấm 🏠 rồi mở Wikipedia.", match: { action: "browser-visit", url: "wikipedia.org" }, focus: () => S.toast("Mở Wikipedia.") },
                { id: "s3", text: "Quay về trang mới", hint: "Bấm nút 🏠.", match: { action: "browser-visit", url: "home" }, focus: () => S.toast("Bấm nút 🏠.") },
                { id: "s4", text: "Mở File Explorer → thư mục Downloads", hint: "Mở 📁 rồi bấm Downloads ở cột trái.", match: { action: "explorer-navigate", path: "Downloads" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Downloads ở cột trái."); } },
                { id: "s5", text: "Bật hiển thị đuôi tệp để kiểm tra loại tệp", hint: "Bấm 👁 Extensions: OFF.", match: { action: "explorer-extension-toggle", value: true }, focus: () => S.toast("Bấm 👁 Extensions: OFF để bật ON.") }
            ]
        },

        34: {
            title: "Bài 34 — Phân loại phần mềm",
            subtitle: "Cài ứng dụng miễn phí, xem Default apps và Control Panel → Programs",
            finish: "Bé đã phân biệt Freeware / Shareware / Open Source và biết chỗ xem ứng dụng đã cài. Chuyên Gia Phần Mềm!",
            steps: [
                { id: "s1", text: "Mở Microsoft Store", hint: "Start Menu → 🛍️ Microsoft Store.", match: { action: "app-open", app: "store" }, focus: () => S.toast("Mở Microsoft Store.") },
                { id: "s2", text: "Cài một ứng dụng miễn phí (Scratch)", hint: "Bấm Install trên thẻ Scratch.", match: { action: "store-install", app: "scratch" }, focus: () => S.toast("Bấm Install trên thẻ Scratch.") },
                { id: "s3", text: "Mở Settings → Apps → Default apps", hint: "Settings → Apps → tab Default apps.", match: { action: "settings-open", page: "defaults" }, focus: () => { Sim.openApp("settings"); Sim.settingsGo("apps", "defaults"); S.toast("Mở Settings → Apps → Default apps."); } },
                { id: "s4", text: "Mở Control Panel để xem nhóm Programs", hint: "Start Menu → gõ control → mở 🗄️ Control Panel.", match: { action: "app-open", app: "control" }, focus: () => S.toast("Mở Control Panel.") },
                { id: "s5", text: "Bấm nhóm Programs trong Control Panel", hint: "Bấm ô 📦 Programs.", match: { action: "controlpanel-open", item: "programs" }, focus: () => { S.openApp("control"); S.toast("Bấm ô Programs."); } }
            ]
        },

        35: {
            title: "Bài 35 — Game PC an toàn",
            subtitle: "Nhận diện trang game lừa đảo và ghi cam kết chơi lành mạnh",
            finish: "Bé đã nhận diện trang lừa đảo và ghi cam kết chơi game lành mạnh. Game Thủ Thông Thái!",
            steps: [
                { id: "s1", text: "Mở Edge", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Mở trang lừa đảo free-iphone.win để quan sát", hint: "Về trang mới rồi bấm ô 🎁 Quà tặng?", match: { action: "browser-visit", url: "free-iphone.win" }, focus: () => { S.openApp("edge"); S.toast("Bấm ô 🎁 Quà tặng? để xem trang giả mạo."); } },
                { id: "s3", text: "Bấm nút nhận thưởng để thấy cảnh báo lừa đảo", hint: "Bấm nút đỏ trên trang — mô phỏng an toàn.", match: { action: "browser-scam-detect" }, focus: () => S.toast("Bấm nút nhận thưởng để Windows cảnh báo.") },
                { id: "s4", text: "Quay về trang mới", hint: "Bấm nút 🏠.", match: { action: "browser-visit", url: "home" }, focus: () => S.toast("Bấm nút 🏠.") },
                { id: "s5", text: "Mở Notepad ghi cam kết chơi game lành mạnh", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s6", text: "Gõ ít nhất 20 ký tự cam kết", hint: "Ví dụ: Chi choi game tu nguon chinh thuc, 60 phut moi ngay.", when: (a, d) => a === "notepad-type" && d.length >= 20, focus: () => { S.openApp("notepad"); S.toast("Gõ cam kết của em."); } }
            ]
        },
        36: {
            title: "Bài 36 — GitHub và kho mã nguồn",
            subtitle: "Mở GitHub trên Edge, đọc repo và ghi lại điều học được",
            finish: "Bé đã biết GitHub là gì, đọc được một repo và ghi chú lại. Nhà Khám Phá GitHub!",
            steps: [
                { id: "s1", text: "Mở Microsoft Edge", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Truy cập github.com", hint: "Bấm ô 💻 Kho mã nguồn trên trang mới.", match: { action: "browser-visit", url: "github.com" }, focus: () => { S.openApp("edge"); S.toast("Bấm ô 💻 Kho mã nguồn."); } },
                { id: "s3", text: "Quay về trang mới", hint: "Bấm nút 🏠.", match: { action: "browser-visit", url: "home" }, focus: () => S.toast("Bấm nút 🏠.") },
                { id: "s4", text: "Mở Notepad ghi 3 khái niệm: repo, commit, branch", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s5", text: "Gõ ít nhất 25 ký tự ghi chú", hint: "Ví dụ: repo la kho ma, commit la mot lan luu, branch la nhanh thu.", when: (a, d) => a === "notepad-type" && d.length >= 25, focus: () => S.toast("Gõ ghi chú của em.") }
            ]
        },

        37: {
            title: "Bài 37 — Mã nguồn mở",
            subtitle: "Đọc mã trên GitHub và ghi lại 3 dự án open source",
            finish: "Bé đã hiểu mã nguồn mở và biết cách đọc mã của người khác. Công Dân Mã Nguồn Mở!",
            steps: [
                { id: "s1", text: "Mở Edge", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Mở github.com để xem mã nguồn mở", hint: "Bấm ô 💻 Kho mã nguồn.", match: { action: "browser-visit", url: "github.com" }, focus: () => S.toast("Mở github.com.") },
                { id: "s3", text: "Mở Notepad ghi lại 3 dự án open source", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s4", text: "Gõ ít nhất 30 ký tự", hint: "Ví dụ: VLC, Firefox, Scratch deu la ma nguon mo.", when: (a, d) => a === "notepad-type" && d.length >= 30, focus: () => S.toast("Gõ ít nhất 30 ký tự.") },
                { id: "s5", text: "Lưu tệp bằng Ctrl + S (đặt tên MaNguonMo.txt)", hint: "Bấm nút Save hoặc Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Bấm Save và đặt tên MaNguonMo.txt.") }
            ]
        },

        38: {
            title: "Bài 38 — Bản quyền số và giấy phép",
            subtitle: "Ghi công đúng cách cho một tài nguyên có giấy phép",
            finish: "Bé đã biết bản quyền số, các mức Creative Commons và cách ghi công. Hiệp Sĩ Bản Quyền!",
            steps: [
                { id: "s1", text: "Mở Edge xem một trang có tài nguyên miễn phí", hint: "Bấm 🌐 rồi mở ô 🎓 Trang học tập.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Truy cập edu.vn", hint: "Bấm ô 🎓 Trang học tập.", match: { action: "browser-visit", url: "edu.vn" }, focus: () => S.toast("Bấm ô Trang học tập.") },
                { id: "s3", text: "Mở Notepad viết dòng ghi công", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s4", text: "Gõ dòng ghi công (ít nhất 25 ký tự)", hint: "Ví dụ: Anh: Ten tac gia - CC BY 4.0 - commons.wikimedia.org", when: (a, d) => a === "notepad-type" && d.length >= 25, focus: () => S.toast("Gõ dòng ghi công.") },
                { id: "s5", text: "Lưu tệp vào Desktop", hint: "Ctrl + S, đặt tên GhiCong.txt.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp GhiCong.txt.") },
                { id: "s6", text: "Mở File Explorer xem tệp trên Desktop", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Mở Desktop trong File Explorer."); } }
            ]
        },

        39: {
            title: "Bài 39 — Mật khẩu và chống lừa đảo",
            subtitle: "Nhận diện trang lừa đảo và ghi cam kết 4 KHÔNG",
            finish: "Bé đã nhận diện lừa đảo và ghi cam kết bảo vệ mật khẩu. Vệ Sĩ Mật Khẩu!",
            steps: [
                { id: "s1", text: "Mở Edge", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Mở trang lừa đảo free-iphone.win", hint: "Bấm ô 🎁 Quà tặng?", match: { action: "browser-visit", url: "free-iphone.win" }, focus: () => S.toast("Bấm ô 🎁 Quà tặng?.") },
                { id: "s3", text: "Bấm nút nhận thưởng để thấy cảnh báo", hint: "Bấm nút đỏ trên trang.", match: { action: "browser-scam-detect" }, focus: () => S.toast("Bấm nút nhận thưởng.") },
                { id: "s4", text: "Quay về trang mới", hint: "Bấm nút 🏠.", match: { action: "browser-visit", url: "home" }, focus: () => S.toast("Bấm nút 🏠.") },
                { id: "s5", text: "Mở Notepad ghi 4 KHÔNG", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s6", text: "Gõ ít nhất 30 ký tự cam kết", hint: "Ví dụ: Khong bam link la, khong dua OTP, khong chuyen tien, khong cai app la.", when: (a, d) => a === "notepad-type" && d.length >= 30, focus: () => S.toast("Gõ cam kết 4 KHÔNG.") }
            ]
        },

        40: {
            title: "Bài 40 — Dự án bộ sưu tập phần mềm",
            subtitle: "Tạo thư mục, ghi danh sách 8 phần mềm và kiểm tra máy",
            finish: "Bé đã hoàn thành dự án: bộ sưu tập phần mềm an toàn, hợp pháp và nhẹ máy. Kiến Trúc Sư Phần Mềm!",
            steps: [
                { id: "s1", text: "Mở File Explorer và tạo thư mục PhanMem", hint: "Mở 📁 rồi bấm New folder, đặt tên PhanMem.", match: { action: "explorer-new-folder", name: "PhanMem" }, focus: () => { S.openApp("explorer"); S.toast("Bấm New folder và đặt tên PhanMem."); } },
                { id: "s2", text: "Mở Notepad ghi danh sách phần mềm", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s3", text: "Gõ ít nhất 40 ký tự danh sách", hint: "Ví dụ: VLC - xem video - open source - videolan.org", when: (a, d) => a === "notepad-type" && d.length >= 40, focus: () => S.toast("Gõ danh sách phần mềm.") },
                { id: "s4", text: "Lưu tệp BoSuuTapPhanMem.txt", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp với tên BoSuuTapPhanMem.txt.") },
                { id: "s5", text: "Kiểm tra Start-up trong Task Manager", hint: "Mở 📊 rồi bấm tab Start-up.", match: { action: "taskmanager-tab", tab: "startup" }, focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Start-up."); } },
                { id: "s6", text: "Kiểm tra dung lượng ổ đĩa trong Settings", hint: "Settings → System → Storage.", match: { action: "settings-open", page: "storage" }, focus: () => { Sim.openApp("settings"); Sim.settingsGo("system", "storage"); S.toast("Mở System → Storage."); } }
            ]
        },
        41: {
            title: "Bài 41 — Website hoạt động thế nào",
            subtitle: "Xem một trang web rồi tự viết trang HTML đầu tiên",
            finish: "Bé đã hiểu HTML/CSS/JS và tự lưu được trang đầu tiên. Kiến Trúc Sư Web!",
            steps: [
                { id: "s1", text: "Mở Microsoft Edge xem một trang web thật", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Mở Notepad để viết HTML", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s3", text: "Gõ mã HTML đầu tiên (ít nhất 40 ký tự)", hint: "Ví dụ: <h1>Xin chao</h1>", when: (a, d) => a === "notepad-type" && d.length >= 40, focus: () => S.toast("Gõ mã HTML vào Notepad.") },
                { id: "s4", text: "Lưu thành index.html", hint: "Ctrl + S, đặt tên index.html.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp index.html.") }
            ]
        },

        42: {
            title: "Bài 42 — Chuẩn bị môi trường code",
            subtitle: "Tạo thư mục dự án, bật đuôi tệp, lưu index.html",
            finish: "Bé đã có môi trường code chuẩn: thư mục riêng, đuôi tệp hiện rõ, tệp index.html đúng chỗ. Kỹ Sư Môi Trường!",
            steps: [
                { id: "s1", text: "Tạo thư mục WebsiteCuaEm", hint: "Mở 📁 → New folder → đặt tên WebsiteCuaEm.", match: { action: "explorer-new-folder", name: "WebsiteCuaEm" }, focus: () => { S.openApp("explorer"); S.toast("Bấm New folder và đặt tên WebsiteCuaEm."); } },
                { id: "s2", text: "Bật hiển thị đuôi tệp", hint: "Bấm 👁 Extensions: OFF.", match: { action: "explorer-extension-toggle", value: true }, focus: () => S.toast("Bấm 👁 Extensions: OFF để bật ON.") },
                { id: "s3", text: "Mở Notepad viết trang đầu tiên", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s4", text: "Gõ mã có thẻ meta charset (ít nhất 50 ký tự)", hint: "Ví dụ: <meta charset=\"utf-8\">", when: (a, d) => a === "notepad-type" && d.length >= 50, focus: () => S.toast("Gõ mã HTML có meta charset.") },
                { id: "s5", text: "Lưu tệp index.html", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp index.html.") }
            ]
        },

        43: {
            title: "Bài 43 — Trang web tương tác đầu tiên",
            subtitle: "Viết trang giới thiệu bản thân có nút bấm",
            finish: "Bé đã tự viết trang giới thiệu có nút bấm phản hồi. Người Viết Web Đầu Tiên!",
            steps: [
                { id: "s1", text: "Mở Notepad", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ trang giới thiệu có h1, p, button (ít nhất 60 ký tự)", hint: "Ví dụ: <h1>Chao</h1><p>Minh 10 tuoi</p><button>Bam</button>", when: (a, d) => a === "notepad-type" && d.length >= 60, focus: () => S.toast("Gõ trang giới thiệu bản thân.") },
                { id: "s3", text: "Lưu thành index.html", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp index.html.") },
                { id: "s4", text: "Mở File Explorer xem tệp trên Desktop", hint: "Mở 📁 → bấm Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop ở cột trái."); } },
                { id: "s5", text: "Mở Edge để xem trang", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge để xem kết quả.") }
            ]
        },

        44: {
            title: "Bài 44 — Biểu mẫu và ô nhập liệu",
            subtitle: "Viết form có label, input, select và kiểm tra dữ liệu",
            finish: "Bé đã tạo biểu mẫu có kiểm tra dữ liệu trước khi xử lý. Thợ Xây Biểu Mẫu!",
            steps: [
                { id: "s1", text: "Mở Notepad", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ form có label và input (ít nhất 60 ký tự)", hint: "Ví dụ: <label for=\"ten\">Ten</label><input id=\"ten\">", when: (a, d) => a === "notepad-type" && d.length >= 60, focus: () => S.toast("Gõ form đầu tiên.") },
                { id: "s3", text: "Lưu thành form.html", hint: "Ctrl + S, đặt tên form.html.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp form.html.") },
                { id: "s4", text: "Mở Edge xem form", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge xem form.") }
            ]
        },

        45: {
            title: "Bài 45 — Làm đẹp trang với CSS",
            subtitle: "Viết CSS màu sắc, font chữ, bo góc cho trang của em",
            finish: "Bé đã biết dùng CSS để đổi màu, font và bo góc. Nghệ Sĩ CSS!",
            steps: [
                { id: "s1", text: "Mở Notepad viết CSS", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ CSS có color và border-radius (ít nhất 60 ký tự)", hint: "Ví dụ: body { color: #0f172a; } .card { border-radius: 12px; }", when: (a, d) => a === "notepad-type" && d.length >= 60, focus: () => S.toast("Gõ các quy tắc CSS.") },
                { id: "s3", text: "Lưu thành style.css", hint: "Ctrl + S, đặt tên style.css.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp style.css.") },
                { id: "s4", text: "Mở File Explorer xem tệp đã lưu", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop."); } }
            ]
        },
        46: {
            title: "Bài 46 — Box Model và Flexbox",
            subtitle: "Viết CSS bố cục và lưu thành style.css",
            finish: "Bé đã hiểu mô hình hộp và xếp được các khối bằng Flexbox. Kiến Trúc Sư Bố Cục!",
            steps: [
                { id: "s1", text: "Mở Notepad viết CSS bố cục", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ CSS có display: flex và gap (ít nhất 60 ký tự)", hint: "Ví dụ: .hang { display: flex; gap: 14px; }", when: (a, d) => a === "notepad-type" && d.length >= 60, focus: () => S.toast("Gõ CSS bố cục.") },
                { id: "s3", text: "Lưu thành style.css", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp style.css.") },
                { id: "s4", text: "Mở File Explorer xem tệp trên Desktop", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop."); } }
            ]
        },

        47: {
            title: "Bài 47 — Biến số và phép tính",
            subtitle: "Viết JavaScript tính điểm trung bình và lưu tệp",
            finish: "Bé đã dùng biến, phép tính và xuất kết quả bằng JavaScript. Pháp Sư Biến Số!",
            steps: [
                { id: "s1", text: "Mở Notepad viết JavaScript", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có const/let và phép tính (ít nhất 70 ký tự)", hint: "Ví dụ: const a = 9; let b = 8; const tb = (a*2+b)/3;", when: (a, d) => a === "notepad-type" && d.length >= 70, focus: () => S.toast("Gõ mã JavaScript tính điểm.") },
                { id: "s3", text: "Lưu thành script.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp script.js.") },
                { id: "s4", text: "Mở Edge để kiểm tra trang", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") }
            ]
        },

        48: {
            title: "Bài 48 — Điều kiện if / else",
            subtitle: "Viết luật chơi đoán số và lưu tệp",
            finish: "Bé đã viết được luật chơi bằng if / else if / else. Trọng Tài Điều Kiện!",
            steps: [
                { id: "s1", text: "Mở Notepad viết luật chơi", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ if / else if / else (ít nhất 70 ký tự)", hint: "Ví dụ: if (so === 7) { ... } else if (so < 7) { ... }", when: (a, d) => a === "notepad-type" && d.length >= 70, focus: () => S.toast("Gõ luật chơi bằng if/else.") },
                { id: "s3", text: "Lưu thành game.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp game.js.") },
                { id: "s4", text: "Mở Edge kiểm tra trang", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") }
            ]
        },

        49: {
            title: "Bài 49 — Vòng lặp và mảng",
            subtitle: "Viết danh sách việc cần làm bằng vòng lặp",
            finish: "Bé đã dùng mảng và vòng lặp để sinh danh sách tự động. Bậc Thầy Vòng Lặp!",
            steps: [
                { id: "s1", text: "Mở Notepad viết mã mảng + vòng lặp", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có mảng và for (ít nhất 70 ký tự)", hint: "Ví dụ: const viec = [\"Học bài\"]; for (let i = 0; i < viec.length; i++) {}", when: (a, d) => a === "notepad-type" && d.length >= 70, focus: () => S.toast("Gõ mã mảng và vòng lặp.") },
                { id: "s3", text: "Lưu thành danhsach.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp danhsach.js.") },
                { id: "s4", text: "Mở File Explorer kiểm tra tệp", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop."); } }
            ]
        },

        50: {
            title: "Bài 50 — DOM và sự kiện click",
            subtitle: "Viết bộ đếm điểm có addEventListener",
            finish: "Bé đã làm bộ đếm điểm: tìm phần tử, nghe sự kiện, cập nhật DOM. Nhà Điều Khiển DOM!",
            steps: [
                { id: "s1", text: "Mở Notepad viết mã tương tác", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có addEventListener (ít nhất 80 ký tự)", hint: "Ví dụ: document.getElementById('nut').addEventListener('click', tang);", when: (a, d) => a === "notepad-type" && d.length >= 80, focus: () => S.toast("Gõ mã có addEventListener.") },
                { id: "s3", text: "Lưu thành app.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp app.js.") },
                { id: "s4", text: "Mở Edge để chạy thử trang", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge chạy thử.") }
            ]
        },

        51: {
            title: "Bài 51 — Dự án website cá nhân",
            subtitle: "Tạo thư mục, viết trang hoàn chỉnh và kiểm tra",
            finish: "Bé đã hoàn thành website tương tác cá nhân trọn vẹn. Nhà Sáng Tạo Web!",
            steps: [
                { id: "s1", text: "Tạo thư mục WebsiteCuaEm", hint: "Mở 📁 → New folder.", match: { action: "explorer-new-folder", name: "WebsiteCuaEm" }, focus: () => { S.openApp("explorer"); S.toast("Bấm New folder và đặt tên WebsiteCuaEm."); } },
                { id: "s2", text: "Mở Notepad viết trang cá nhân", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s3", text: "Gõ trang hoàn chỉnh (ít nhất 120 ký tự)", hint: "Có header, nội dung, ít nhất 1 nút bấm.", when: (a, d) => a === "notepad-type" && d.length >= 120, focus: () => S.toast("Gõ trang cá nhân của em.") },
                { id: "s4", text: "Lưu thành index.html", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp index.html.") },
                { id: "s5", text: "Mở Edge để xem thành quả", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge xem trang.") }
            ]
        },
        52: {
            title: "Bài 52 — Tư duy thuật toán",
            subtitle: "Viết giả mã, chia nhỏ bài toán và lưu kế hoạch",
            finish: "Bé đã biết chia nhỏ vấn đề và viết giả mã trước khi code. Nhà Tư Duy Thuật Toán!",
            steps: [
                { id: "s1", text: "Mở Notepad viết giả mã", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ 5 bước thuật toán (ít nhất 60 ký tự)", hint: "Ví dụ: 1. Nhập điểm 2. Tính tổng 3. Chia 2 4. In kết quả", when: (a, d) => a === "notepad-type" && d.length >= 60, focus: () => S.toast("Gõ các bước thuật toán.") },
                { id: "s3", text: "Lưu thành thuat-toan.txt", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp thuat-toan.txt.") },
                { id: "s4", text: "Mở File Explorer xem tệp", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop."); } }
            ]
        },

        53: {
            title: "Bài 53 — Vibe Coding với AI",
            subtitle: "Viết yêu cầu rõ ràng cho AI rồi lưu ghi chú",
            finish: "Bé đã biết quy trình 5 bước làm việc với AI và nguyên tắc an toàn. Kỹ Sư Cùng AI!",
            steps: [
                { id: "s1", text: "Mở Notepad viết yêu cầu cho AI", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ yêu cầu 5 dòng (ít nhất 80 ký tự)", hint: "Nêu môi trường, yêu cầu, ràng buộc.", when: (a, d) => a === "notepad-type" && d.length >= 80, focus: () => S.toast("Gõ yêu cầu rõ ràng cho AI.") },
                { id: "s3", text: "Lưu thành yeu-cau-ai.txt", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp yeu-cau-ai.txt.") },
                { id: "s4", text: "Mở Edge để thử trang", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") }
            ]
        },

        54: {
            title: "Bài 54 — Viết prompt chuẩn kỹ sư",
            subtitle: "Soạn prompt đủ 4 phần và lưu lại",
            finish: "Bé đã viết được prompt đủ vai trò, bối cảnh, yêu cầu và ràng buộc. Kiến Trúc Sư Prompt!",
            steps: [
                { id: "s1", text: "Mở Notepad soạn prompt", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ prompt đủ 4 phần (ít nhất 90 ký tự)", hint: "Vai trò / bối cảnh / yêu cầu / ràng buộc.", when: (a, d) => a === "notepad-type" && d.length >= 90, focus: () => S.toast("Gõ prompt đủ 4 phần.") },
                { id: "s3", text: "Lưu thành prompt-mau.txt", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp prompt-mau.txt.") },
                { id: "s4", text: "Mở File Explorer kiểm tra", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop."); } }
            ]
        },

        55: {
            title: "Bài 55 — Kiểm tra mã do AI sinh ra",
            subtitle: "Chấm mã theo 5 lớp kiểm tra và lưu biên bản",
            finish: "Bé đã biết chấm mã AI theo 5 lớp và sửa chỗ nguy hiểm. Thanh Tra Mã Nguồn!",
            steps: [
                { id: "s1", text: "Mở Notepad ghi biên bản kiểm tra", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ 5 mục kiểm tra (ít nhất 70 ký tự)", hint: "Cấu trúc / đặt tên / dữ liệu / bảo mật / hiệu năng.", when: (a, d) => a === "notepad-type" && d.length >= 70, focus: () => S.toast("Gõ 5 mục kiểm tra.") },
                { id: "s3", text: "Lưu thành kiem-tra.txt", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp kiem-tra.txt.") },
                { id: "s4", text: "Mở Edge để chạy thử mã", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge chạy thử mã.") }
            ]
        },

        56: {
            title: "Bài 56 — Debugging: truy tìm lỗi",
            subtitle: "Đọc thông báo lỗi và lưu nhật ký gỡ lỗi",
            finish: "Bé đã biết đọc lỗi, dùng console.log và sửa theo quy trình 5 bước. Thám Tử Lỗi!",
            steps: [
                { id: "s1", text: "Mở Edge chạy trang có lỗi", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge.") },
                { id: "s2", text: "Mở Notepad ghi nhật ký lỗi", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s3", text: "Gõ lỗi gì, đã thử gì, kết quả (ít nhất 70 ký tự)", hint: "Ví dụ: Loi: null.value. Da thu: kiem tra id. Ket qua: da sua script.", when: (a, d) => a === "notepad-type" && d.length >= 70, focus: () => S.toast("Gõ nhật ký gỡ lỗi.") },
                { id: "s4", text: "Lưu thành nhat-ky-loi.txt", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp nhat-ky-loi.txt.") }
            ]
        },

        57: {
            title: "Bài 57 — Lưu điểm với LocalStorage",
            subtitle: "Viết mã lưu kỷ lục và kiểm tra trong DevTools",
            finish: "Bé đã lưu được điểm cao bằng LocalStorage — trang nhớ được người chơi! Người Giữ Kỷ Lục!",
            steps: [
                { id: "s1", text: "Mở Notepad viết mã LocalStorage", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có setItem và getItem (ít nhất 80 ký tự)", hint: "Ví dụ: localStorage.setItem('kyluc', 10);", when: (a, d) => a === "notepad-type" && d.length >= 80, focus: () => S.toast("Gõ mã lưu điểm.") },
                { id: "s3", text: "Lưu thành luu-diem.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp luu-diem.js.") },
                { id: "s4", text: "Mở Edge chạy thử trang", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge chạy thử.") }
            ]
        },
        58: {
            title: "Bài 58 — Thiết kế game 2D",
            subtitle: "Viết mã canvas có tọa độ và va chạm",
            finish: "Bé đã viết được mã canvas có tọa độ, di chuyển và kiểm tra va chạm. Nhà Thiết Kế Game!",
            steps: [
                { id: "s1", text: "Mở Notepad viết mã game canvas", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có fillRect và va chạm (ít nhất 90 ký tự)", hint: "Ví dụ: ctx.fillRect(x, y, w, h); if (a.x < b.x + b.size)", when: (a, d) => a === "notepad-type" && d.length >= 90, focus: () => S.toast("Gõ mã canvas game 2D.") },
                { id: "s3", text: "Lưu thành game2d.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp game2d.js.") },
                { id: "s4", text: "Mở Edge để chạy thử", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge chạy thử game.") }
            ]
        },

        59: {
            title: "Bài 59 — Game hoàn chỉnh đầu tiên",
            subtitle: "Viết game có điểm, mạng và chơi lại",
            finish: "Bé đã ghép đủ 6 phần của một game hoàn chỉnh. Nhà Phát Triển Game!",
            steps: [
                { id: "s1", text: "Mở Notepad viết mã game hoàn chỉnh", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có reset() và dangChoi (ít nhất 110 ký tự)", hint: "Cần điểm, mạng, trạng thái và chơi lại.", when: (a, d) => a === "notepad-type" && d.length >= 110, focus: () => S.toast("Gõ mã game hoàn chỉnh.") },
                { id: "s3", text: "Lưu thành game.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp game.js.") },
                { id: "s4", text: "Mở Edge chạy thử game", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge chạy thử.") },
                { id: "s5", text: "Mở File Explorer kiểm tra tệp", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop."); } }
            ]
        },

        60: {
            title: "Bài 60 — Âm thanh và hiệu ứng",
            subtitle: "Viết hiệu ứng hạt và kiểm tra hiệu năng",
            finish: "Bé đã biết tạo hiệu ứng hạt, xử lý âm thanh và giữ chuyển động mượt. Nghệ Sĩ Game Feel!",
            steps: [
                { id: "s1", text: "Mở Notepad viết mã hiệu ứng hạt", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có mảng hạt và life (ít nhất 100 ký tự)", hint: "Ví dụ: hat.push({ x: x, y: y, vx: 2, vy: -1, life: 1 });", when: (a, d) => a === "notepad-type" && d.length >= 100, focus: () => S.toast("Gõ mã hiệu ứng hạt.") },
                { id: "s3", text: "Lưu thành hieu-ung.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp hieu-ung.js.") },
                { id: "s4", text: "Mở Task Manager xem tải máy khi chạy hiệu ứng", hint: "Mở 📊 → tab Performance.", match: { action: "taskmanager-tab", tab: "performance" }, focus: () => { S.openApp("taskmgr"); S.toast("Bấm tab Performance."); } }
            ]
        },

        61: {
            title: "Bài 61 — Ứng dụng tiện ích",
            subtitle: "Viết ứng dụng tính toán có kiểm tra dữ liệu",
            finish: "Bé đã làm ứng dụng tiện ích đúng việc, đúng số, dễ dùng. Kỹ Sư Tiện Ích!",
            steps: [
                { id: "s1", text: "Mở Notepad viết mã ứng dụng", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ mã có isNaN và toLocaleString (ít nhất 110 ký tự)", hint: "Kiểm tra dữ liệu và định dạng số.", when: (a, d) => a === "notepad-type" && d.length >= 110, focus: () => S.toast("Gõ mã ứng dụng tiện ích.") },
                { id: "s3", text: "Lưu thành tien-ich.js", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp tien-ich.js.") },
                { id: "s4", text: "Mở Edge chạy thử ứng dụng", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge chạy thử.") }
            ]
        },

        62: {
            title: "Bài 62 — Kiểm thử sản phẩm",
            subtitle: "Lập bảng kiểm thử và ghi lại lỗi cần sửa",
            finish: "Bé đã biết kiểm thử có hệ thống và sửa lỗi theo mức ưu tiên. Chuyên Gia Kiểm Thử!",
            steps: [
                { id: "s1", text: "Mở Notepad lập bảng kiểm thử", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s2", text: "Gõ 5 trường hợp kiểm thử (ít nhất 90 ký tự)", hint: "Gồm cả biên: 0, số rất lớn, chữ, bỏ trống.", when: (a, d) => a === "notepad-type" && d.length >= 90, focus: () => S.toast("Gõ bảng kiểm thử.") },
                { id: "s3", text: "Lưu thành kiem-thu.txt", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp kiem-thu.txt.") },
                { id: "s4", text: "Mở File Explorer kiểm tra tệp", hint: "Mở 📁 → Desktop.", match: { action: "explorer-navigate", path: "Desktop" }, focus: () => { S.openApp("explorer"); S.toast("Bấm Desktop."); } }
            ]
        },

        63: {
            title: "Bài 63 — Dự án tốt nghiệp",
            subtitle: "Đóng gói sản phẩm, viết README và bàn giao",
            finish: "Chúc mừng! Bé đã hoàn thành 63 bài và trở thành Nhà Sáng Tạo Phần Mềm Nhí!",
            steps: [
                { id: "s1", text: "Tạo thư mục SanPhamTotNghiep", hint: "Mở 📁 → New folder.", match: { action: "explorer-new-folder", name: "SanPhamTotNghiep" }, focus: () => { S.openApp("explorer"); S.toast("Bấm New folder và đặt tên SanPhamTotNghiep."); } },
                { id: "s2", text: "Bật hiển thị đuôi tệp để kiểm tra", hint: "Bấm 👁 Extensions: OFF.", match: { action: "explorer-extension-toggle", value: true }, focus: () => S.toast("Bật hiển thị đuôi tệp.") },
                { id: "s3", text: "Mở Notepad viết sản phẩm chính", hint: "Start Menu → 📝 Notepad.", match: { action: "app-open", app: "notepad" }, focus: () => S.toast("Mở Notepad.") },
                { id: "s4", text: "Gõ sản phẩm hoàn chỉnh (ít nhất 150 ký tự)", hint: "HTML + CSS + JS, có ít nhất 1 tương tác.", when: (a, d) => a === "notepad-type" && d.length >= 150, focus: () => S.toast("Gõ sản phẩm tốt nghiệp.") },
                { id: "s5", text: "Lưu thành index.html", hint: "Ctrl + S.", match: { action: "notepad-save" }, focus: () => S.toast("Lưu tệp index.html.") },
                { id: "s6", text: "Mở Edge để demo sản phẩm", hint: "Bấm 🌐 trên Taskbar.", match: { action: "app-open", app: "edge" }, focus: () => S.toast("Mở Edge demo sản phẩm.") }
            ]
        }
    };
})();
