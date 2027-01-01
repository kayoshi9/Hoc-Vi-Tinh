/**
 * NỘI DUNG CHI TIẾT CÁC BÀI 4 TRỞ ĐI
 * Mỗi bài: 3 buổi lý thuyết, 3 thử thách thực hành, 10 câu trắc nghiệm.
 * Được gộp vào giáo trình bởi getFullLessons() trong lessons_data.js
 */

const EXTRA_LESSONS = {
    // ==========================================
    // BÀI 04 — MÀN HÌNH, BÀN PHÍM VÀ CHUỘT QUANG
    // ==========================================
    4: {
        id: 4,
        chapterId: 1,
        chapterTitle: "Chương 1 — Khám phá thế giới máy tính",
        title: "Màn hình, Bàn phím và Chuột quang",
        badge: "Ninja Chuột Phím",
        desc: "Hiểu cách màn hình tạo ra hình ảnh, làm chủ 6 thao tác chuột và toàn bộ bàn phím; luyện tập để tay – mắt phối hợp nhuần nhuyễn như một ninja trên Windows 10.",
        session1: `
            <h4>1. Ba người bạn thân của bé</h4>
            <p>Mỗi lần bé ngồi vào bàn học, có ba người bạn âm thầm phối hợp để đưa thế giới số đến trước mắt bé. Hãy tưởng tượng bé là <strong>thuyền trưởng</strong> của một con tàu vũ trụ:</p>
            <div class="rich-grid">
                <div class="rich-card"><span class="rc-icon">🖥️</span><strong>Màn hình — Đôi mắt</strong><br>Hiển thị mọi thứ máy tính muốn nói với bé: chữ, hình, phim, trò chơi.</div>
                <div class="rich-card"><span class="rc-icon">⌨️</span><strong>Bàn phím — Giọng nói</strong><br>Giúp bé gõ chữ, nhập số, ra lệnh bằng những tổ hợp phím thần tốc.</div>
                <div class="rich-card"><span class="rc-icon">🖱️</span><strong>Chuột — Bàn tay</strong><br>Giúp bé chỉ trỏ, chọn, mở và di chuyển đồ vật trên màn hình.</div>
            </div>

            <h4>1.1 Màn hình: hàng triệu điểm ảnh xếp thành bức tranh</h4>
            <p>Nếu soi thật gần màn hình, bé sẽ thấy nó được tạo từ rất nhiều <strong>điểm ảnh (pixel)</strong> — những ô vuông li ti đỏ, xanh lá, xanh dương. Máy tính bật tắt từng ô với màu sắc khác nhau, mắt người nhìn từ xa sẽ thấy đó là một bức ảnh liền mạch.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Khái niệm</th><th>Nghĩa đơn giản</th><th>Ví dụ thực tế</th></tr>
                    <tr><td><strong>Pixel</strong></td><td>Một điểm ảnh nhỏ nhất trên màn hình</td><td>Một chấm màu trong bức tranh ghép hạt</td></tr>
                    <tr><td><strong>Độ phân giải</strong></td><td>Số pixel theo chiều ngang × chiều dọc</td><td>1920 × 1080 = Full HD (hơn 2 triệu pixel)</td></tr>
                    <tr><td><strong>Tần số quét (Hz)</strong></td><td>Số lần màn hình làm mới hình ảnh mỗi giây</td><td>60 Hz = 60 lần/giây, hình chuyển động mượt</td></tr>
                    <tr><td><strong>Kích thước</strong></td><td>Độ dài đường chéo màn hình</td><td>Màn hình 21,5 inch, 24 inch, 27 inch</td></tr>
                </table>
            </div>
            <div class="note-box">💡 <strong>Mẹo nhỏ:</strong> Độ phân giải càng cao thì hình càng sắc nét nhưng chữ và biểu tượng có thể nhỏ hơn. Trong Windows 10, bé có thể tăng <em>Scale</em> lên 125% để chữ dễ đọc hơn mà không mất độ nét.</div>

            <h4>1.2 Bàn phím: 5 khu vực làm việc</h4>
            <p>Bàn phím trông như một thành phố có 5 khu phố, mỗi khu phố đảm nhận một nhiệm vụ riêng:</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>① Khu phím chức năng</strong><br><span class="keycap">F1</span> đến <span class="keycap">F12</span> nằm trên cùng. Mỗi phím làm một việc khác nhau tùy ứng dụng (F5 tải lại trang, F12 mở Developer Tools).</div>
                <div class="rich-card"><strong>② Khu phím gõ</strong><br>Các chữ cái <span class="keycap">A</span>–<span class="keycap">Z</span>, số, dấu câu. Đây là nơi bé gõ văn bản và viết code.</div>
                <div class="rich-card"><strong>③ Khu phím điều hướng</strong><br><span class="keycap">↑ ↓ ← →</span>, <span class="keycap">Home</span>, <span class="keycap">End</span>, <span class="keycap">Page Up</span>, <span class="keycap">Page Down</span> giúp di chuyển mà không cần chuột.</div>
                <div class="rich-card"><strong>④ Khu phím số (Numpad)</strong><br>Cụm số bên phải, gõ số nhanh như máy tính bỏ túi. Bật/tắt bằng <span class="keycap">Num Lock</span>.</div>
                <div class="rich-card"><strong>⑤ Khu phím đặc biệt</strong><br><span class="keycap">Ctrl</span> <span class="keycap">Alt</span> <span class="keycap">Shift</span> <span class="keycap">Win</span> <span class="keycap">Enter</span> <span class="keycap">Space</span> <span class="keycap">Esc</span> <span class="keycap">Backspace</span> <span class="keycap">Delete</span> <span class="keycap">Tab</span>.</div>
            </div>
            <div class="ok-box">🎯 <strong>Bí kíp ghi nhớ:</strong> <span class="keycap">Ctrl</span> và <span class="keycap">Alt</span> là hai phím "bắt tay" với phím khác để tạo tổ hợp. Ví dụ <span class="keycap">Ctrl</span> + <span class="keycap">C</span> là sao chép, <span class="keycap">Ctrl</span> + <span class="keycap">V</span> là dán.</div>

            <h4>1.3 Chuột quang: cảm biến ánh sáng bên dưới</h4>
            <p>Chuột quang không có viên bi lăn như chuột cổ. Bên dưới nó là một <strong>đèn LED</strong> và một <strong>cảm biến quang học</strong> chụp hàng nghìn bức ảnh nhỏ mỗi giây để biết bé đang di chuyển chuột nhanh hay chậm.</p>
            <ul>
                <li><strong>Nút trái:</strong> chọn, mở, kéo thả — dùng nhiều nhất.</li>
                <li><strong>Nút phải:</strong> mở <em>menu ngữ cảnh</em> (context menu) chứa các lệnh phù hợp với thứ bé vừa bấm.</li>
                <li><strong>Con lăn:</strong> cuộn trang lên xuống; bấm con lăn thường là "mở liên kết trong tab mới" khi lướt web.</li>
                <li><strong>DPI:</strong> độ nhạy di chuyển. DPI cao = di chuột một đoạn ngắn, con trỏ chạy xa hơn.</li>
            </ul>
            <div class="note-box">💡 <strong>Vì sao gọi là "chuột quang"?</strong> Vì nó dùng <em>ánh sáng</em> để "nhìn" mặt bàn. Vì thế chuột quang chạy tốt trên nhiều bề mặt hơn chuột bi, nhưng trên mặt kính trong suốt thì có thể bị "mù".</div>
        `,
        session2: `
            <h4>2. Sáu thao tác chuột và cách luyện tập</h4>
            <p>Ninja chuột phím không dùng chuột loạn xạ. Bé cần thuộc lòng 6 thao tác và biết mỗi thao tác dùng khi nào:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Thao tác</th><th>Cách làm</th><th>Kết quả</th><th>Ví dụ trên Windows 10</th></tr>
                    <tr><td><strong>1. Trỏ (Hover)</strong></td><td>Đưa con trỏ lên vật, chưa bấm</td><td>Hiện gợi ý (tooltip), đổi hình con trỏ</td><td>Trỏ vào nút X để đọc "Close"</td></tr>
                    <tr><td><strong>2. Nháy (Click)</strong></td><td>Bấm nút trái 1 lần</td><td>Chọn vật hoặc bấm nút</td><td>Chọn một biểu tượng trên Desktop</td></tr>
                    <tr><td><strong>3. Nháy đúp (Double-click)</strong></td><td>Bấm nút trái 2 lần thật nhanh</td><td>Mở tệp, thư mục, ứng dụng</td><td>Nháy đúp thư mục Documents để mở</td></tr>
                    <tr><td><strong>4. Nháy phải (Right-click)</strong></td><td>Bấm nút phải 1 lần</td><td>Mở menu ngữ cảnh</td><td>Nháy phải Desktop → Personalize</td></tr>
                    <tr><td><strong>5. Kéo thả (Drag &amp; Drop)</strong></td><td>Giữ nút trái, di chuyển, thả ra</td><td>Di chuyển vật hoặc chọn vùng</td><td>Kéo một tệp vào thư mục khác</td></tr>
                    <tr><td><strong>6. Cuộn (Scroll)</strong></td><td>Lăn con lăn lên/xuống</td><td>Cuộn trang, danh sách</td><td>Cuộn trang web dài</td></tr>
                </table>
            </div>

            <h4>2.1 Thực hành trên Windows 10: tinh chỉnh chuột</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Bấm <span class="keycap">Win</span> + <span class="keycap">I</span> mở <strong>Settings</strong>, chọn <strong>Devices</strong> → <strong>Mouse</strong>.</li>
                    <li>Ở mục <em>Select your primary button</em>, bé thấy "Left". Nếu thuận tay trái, bé có thể đổi sang "Right" — lúc đó nút phải sẽ thành nút chính.</li>
                    <li>Kéo thanh <em>Cursor speed</em> sang phải để con trỏ chạy nhanh hơn. Bé hãy thử cảm giác mới rồi kéo về vị trí vừa tay.</li>
                    <li>Bật <em>Scroll inactive windows when I hover over them</em> để có thể cuộn trang của cửa sổ không cần bấm chọn trước.</li>
                    <li>Nhấn <strong>Additional mouse options</strong> để mở hộp thoại cổ điển, thử đổi con trỏ trong tab <strong>Pointers</strong>.</li>
                </ol>
            </div>

            <h4>2.2 Thực hành bàn phím: gõ văn bản có dấu</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Mở <strong>Notepad</strong> bằng <span class="keycap">Win</span> + <span class="keycap">R</span>, gõ <code>notepad</code>, nhấn <span class="keycap">Enter</span>.</li>
                    <li>Gõ câu: <em>"Toi la coder nhi, toi dang hoc go phim muoi ngon."</em></li>
                    <li>Dùng <span class="keycap">Shift</span> + chữ cái để viết hoa chữ đầu câu. Dùng <span class="keycap">Backspace</span> để xóa ký tự bên trái, <span class="keycap">Delete</span> để xóa ký tự bên phải con trỏ.</li>
                    <li>Nhấn <span class="keycap">Ctrl</span> + <span class="keycap">Z</span> để hoàn tác (Undo) khi gõ nhầm. Nhấn <span class="keycap">Ctrl</span> + <span class="keycap">Y</span> để làm lại (Redo).</li>
                    <li>Nhấn <span class="keycap">Ctrl</span> + <span class="keycap">S</span> để lưu với tên <code>ChuotPhim.txt</code>.</li>
                </ol>
            </div>
            <div class="ok-box">🎯 <strong>Thử thách nhỏ:</strong> Mở <strong>On-Screen Keyboard</strong> (bàn phím ảo) bằng <span class="keycap">Win</span> + <span class="keycap">Ctrl</span> + <span class="keycap">O</span>. Bé hãy dùng chuột bấm các phím ảo để gõ tên mình — vừa luyện chuột vừa luyện phím!</div>

            <h4>2.3 Ba tổ hợp phím giúp bé bớt phụ thuộc vào chuột</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong><span class="keycap">Alt</span> + <span class="keycap">Tab</span></strong><br>Chuyển nhanh giữa các cửa sổ đang mở mà không cần bấm vào thanh Taskbar.</div>
                <div class="rich-card"><strong><span class="keycap">Win</span> + <span class="keycap">D</span></strong><br>Thu nhỏ tất cả cửa sổ để nhìn thấy Desktop; bấm lần nữa để khôi phục.</div>
                <div class="rich-card"><strong><span class="keycap">Win</span> + <span class="keycap">E</span></strong><br>Mở File Explorer để quản lý tệp và thư mục.</div>
            </div>
        `,
        session3: `
            <h4>3. Tư thế ngồi chuẩn và bảo vệ đôi mắt</h4>
            <p>Một ninja giỏi không chỉ thao tác nhanh mà còn phải bảo vệ "vũ khí" của mình: đôi mắt, cổ tay và cột sống.</p>
            <ul>
                <li><strong>Khoảng cách:</strong> mắt cách màn hình khoảng <strong>50–70 cm</strong> (một cánh tay).</li>
                <li><strong>Độ cao:</strong> mép trên màn hình ngang hoặc thấp hơn tầm mắt một chút.</li>
                <li><strong>Cổ tay:</strong> giữ thẳng, không gập lên quá cao khi gõ phím.</li>
                <li><strong>Chân:</strong> đặt phẳng trên sàn, lưng tựa vào ghế.</li>
                <li><strong>Ánh sáng:</strong> phòng đủ sáng, tránh để màn hình đối diện cửa sổ gây chói.</li>
            </ul>
            <div class="note-box">👀 <strong>Quy tắc 20–20–20:</strong> Cứ mỗi <strong>20 phút</strong> nhìn màn hình, bé hãy nhìn ra xa <strong>20 feet</strong> (khoảng 6 mét) trong <strong>20 giây</strong>. Đây là bài tập giúp mắt giảm mỏi khi học lâu.</div>

            <h4>3.1 Bảng phím tắt "cứu nguy" khi chuột hỏng</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Phím tắt</th><th>Công dụng</th></tr>
                    <tr><td><span class="keycap">Tab</span> / <span class="keycap">Shift</span>+<span class="keycap">Tab</span></td><td>Di chuyển điểm chọn giữa các nút, ô nhập liệu</td></tr>
                    <tr><td><span class="keycap">Enter</span></td><td>Bấm nút đang được chọn / xuống dòng</td></tr>
                    <tr><td><span class="keycap">Esc</span></td><td>Hủy hộp thoại, đóng menu đang mở</td></tr>
                    <tr><td><span class="keycap">Alt</span> + <span class="keycap">F4</span></td><td>Đóng cửa sổ đang hoạt động</td></tr>
                    <tr><td><span class="keycap">Win</span> + <span class="keycap">↑</span> / <span class="keycap">↓</span></td><td>Phóng to / thu nhỏ cửa sổ</td></tr>
                    <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span></td><td>Mở Task Manager khi máy "đơ"</td></tr>
                </table>
            </div>

            <h4>3.2 Chẩn đoán sự cố thường gặp</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🖱️ Chuột không di chuyển</strong><br>1) Kiểm tra dây/cổng USB, thử cổng khác. 2) Chuột không dây: thay pin, bật công tắc. 3) Khởi động lại máy để Windows nạp lại driver.</div>
                <div class="rich-card"><strong>⌨️ Gõ ra chữ in hoa liên tục</strong><br>Đèn <span class="keycap">Caps Lock</span> đang bật. Nhấn lại một lần để tắt. Nếu gõ tiếng Việt bị sai dấu, kiểm tra bộ gõ (ENG/VNM).</div>
                <div class="rich-card"><strong>🖥️ Màn hình nhấp nháy</strong><br>Kiểm tra dây tín hiệu (HDMI/VGA) đã cắm chắc chưa, thử giảm tần số quét trong Settings → System → Display → Advanced display settings.</div>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng làm thế này:</strong> Không ấn mạnh vào màn hình, không để nước gần bàn phím, không kéo mạnh dây chuột khi đang cắm. Linh kiện rất dễ tổn thương!</div>

            <h4>3.3 Dự án nhỏ: "Bảng chỉ huy của Ninja"</h4>
            <p>Bé hãy làm một tấm bảng giấy nhỏ dán cạnh màn hình gồm: 6 thao tác chuột, 5 phím tắt quan trọng nhất với bé, và 3 quy tắc tư thế ngồi. Mỗi ngày dùng máy, bé tích một ô khi đã thực hiện đúng — sau 7 ngày bé sẽ thành Ninja Chuột Phím thật thụ!</p>
            <div class="vocab-row">
                <span class="vocab-chip"><b>Pixel</b> điểm ảnh</span>
                <span class="vocab-chip"><b>Resolution</b> độ phân giải</span>
                <span class="vocab-chip"><b>Refresh rate</b> tần số quét</span>
                <span class="vocab-chip"><b>DPI</b> độ nhạy chuột</span>
                <span class="vocab-chip"><b>Hover</b> trỏ</span>
                <span class="vocab-chip"><b>Drag &amp; drop</b> kéo thả</span>
                <span class="vocab-chip"><b>Context menu</b> menu ngữ cảnh</span>
            </div>
        `,
        tasks: [
            { id: "t4_1", text: "Thử thách chuột 60 giây: mở File Explorer, nháy đúp mở một thư mục, nháy phải vùng trống chọn New → Folder, kéo thả một tệp sang thư mục khác và cuộn danh sách. Ghi lại thời gian hoàn thành." },
            { id: "t4_2", text: "Mở Notepad và gõ một đoạn văn 3 câu có dấu tiếng Việt. Dùng Ctrl+S lưu thành tệp 'ChuotPhim.txt' trên Desktop, sau đó kiểm tra tệp đã xuất hiện." },
            { id: "t4_3", text: "Chỉ dùng bàn phím: Win+E mở File Explorer, Tab chuyển vùng, Enter mở thư mục, Alt+F4 đóng cửa sổ. Sau đó dùng Win+Shift+S chụp một vùng màn hình và lưu ảnh." }
        ],
        quiz: [
            { q: "Một điểm ảnh (pixel) trên màn hình là gì?", options: ["A. Một ô vuông nhỏ nhất tạo nên hình ảnh", "B. Một ứng dụng của Windows", "C. Một loại dây cáp", "D. Một phím trên bàn phím"], ans: 0, exp: "Pixel là đơn vị điểm ảnh nhỏ nhất; nhiều pixel ghép lại thành hình ảnh mà mắt nhìn thấy." },
            { q: "Độ phân giải 1920 × 1080 có nghĩa là gì?", options: ["A. Màn hình nặng 1920 gram", "B. Chiều ngang 1920 pixel và chiều dọc 1080 pixel", "C. Màn hình chạy 1920 giây", "D. Có 1920 ứng dụng"], ans: 1, exp: "Độ phân giải được tính bằng số pixel theo chiều ngang × chiều dọc." },
            { q: "Tần số quét 60 Hz cho biết điều gì?", options: ["A. Màn hình làm mới hình ảnh 60 lần mỗi giây", "B. Màn hình rộng 60 inch", "C. Màn hình tiêu thụ 60 W", "D. Có 60 màu"], ans: 0, exp: "Hz là số lần màn hình cập nhật hình ảnh trong một giây; 60 Hz giúp chuyển động mượt." },
            { q: "Muốn mở một thư mục trên Desktop, bé dùng thao tác nào?", options: ["A. Nháy phải một lần", "B. Nháy đúp nút trái", "C. Lăn con lăn", "D. Giữ phím Shift"], ans: 1, exp: "Nháy đúp (double-click) là thao tác chuẩn để mở tệp hoặc thư mục." },
            { q: "Nháy phải chuột thường dùng để làm gì?", options: ["A. Tắt máy ngay", "B. Mở menu ngữ cảnh với các lệnh phù hợp", "C. Xóa toàn bộ ổ đĩa", "D. Đổi mật khẩu"], ans: 1, exp: "Menu ngữ cảnh hiện ra các lệnh liên quan đến đối tượng bé vừa nháy phải." },
            { q: "Thao tác kéo thả (drag & drop) được thực hiện như thế nào?", options: ["A. Giữ nút trái, di chuyển rồi thả ra", "B. Bấm nút phải hai lần", "C. Lăn con lăn thật nhanh", "D. Nhấn giữ phím Esc"], ans: 0, exp: "Kéo thả = giữ nút trái trong lúc di chuyển đối tượng, sau đó nhả nút để thả." },
            { q: "DPI của chuột càng cao thì điều gì xảy ra?", options: ["A. Con trỏ di chuyển càng xa khi bé di chuột cùng một đoạn", "B. Chuột càng nặng", "C. Màn hình càng sáng", "D. Âm thanh càng to"], ans: 0, exp: "DPI là độ nhạy; DPI cao giúp con trỏ di chuyển nhanh và xa hơn." },
            { q: "Phím F5 thường có tác dụng gì trong trình duyệt web?", options: ["A. Tải lại trang (Refresh)", "B. Tắt máy", "C. Mở Notepad", "D. Xóa lịch sử"], ans: 0, exp: "F5 là phím chức năng dùng để tải lại trang web." },
            { q: "Đèn Caps Lock sáng có nghĩa là gì?", options: ["A. Bàn phím đã hỏng", "B. Chế độ gõ chữ in hoa đang bật", "C. Máy đang tắt", "D. Chuột đang sạc"], ans: 1, exp: "Caps Lock bật khiến các chữ cái gõ ra thành chữ in hoa." },
            { q: "Tổ hợp phím nào chuyển nhanh giữa các cửa sổ đang mở?", options: ["A. Alt + Tab", "B. Ctrl + P", "C. Win + L", "D. Shift + Delete"], ans: 0, exp: "Alt + Tab mở danh sách cửa sổ và cho phép chuyển đổi mà không cần chuột." }
        ]
    },

    // ==========================================
    // BÀI 05 — HỆ ĐIỀU HÀNH WINDOWS 10 LÀ GÌ?
    // ==========================================
    5: {
        id: 5,
        chapterId: 1,
        chapterTitle: "Chương 1 — Khám phá thế giới máy tính",
        title: "Hệ điều hành Windows 10 là gì?",
        badge: "Thị Trưởng Windows",
        desc: "Hiểu hệ điều hành như vị thị trưởng quản lý thành phố máy tính; phân biệt rõ hệ điều hành, ứng dụng và website, biết Windows 10 quản lý tài nguyên và tài khoản như thế nào.",
        session1: `
            <h4>1. Hệ điều hành — Vị thị trưởng của thành phố máy tính</h4>
            <p>Hãy tưởng tượng máy tính là một <strong>thành phố</strong>. Trong thành phố có nhà cửa, đường xá, kho bãi, công dân và rất nhiều hoạt động diễn ra cùng lúc. Nếu không có người điều hành, thành phố sẽ hỗn loạn: xe cộ đâm nhau, kho bãi tranh chấp, công dân không biết phải làm gì.</p>
            <p><strong>Hệ điều hành (Operating System — OS)</strong> chính là vị <em>thị trưởng</em> của thành phố đó. Windows 10 là hệ điều hành do Microsoft tạo ra, cài sẵn trên hàng trăm triệu máy tính trên thế giới.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🏛️ Quản lý công dân</strong><br>Mỗi ứng dụng là một công dân. Thị trưởng cấp phép cho ứng dụng chạy, chia thời gian CPU và thu hồi khi ứng dụng bị treo.</div>
                <div class="rich-card"><strong>📦 Quản lý kho bãi</strong><br>Ổ cứng là kho chứa tệp. Hệ điều hành tổ chức thư mục, cấp phát dung lượng và bảo vệ dữ liệu.</div>
                <div class="rich-card"><strong>🛣️ Quản lý đường xá</strong><br>Bus, cổng USB, mạng Internet là các tuyến đường. Hệ điều hành điều phối dữ liệu đi đúng hướng.</div>
                <div class="rich-card"><strong>🛡️ Quản lý an ninh</strong><br>Tài khoản, mật khẩu, quyền truy cập tệp đều do hệ điều hành kiểm soát.</div>
            </div>

            <h4>1.1 Kiến trúc 4 tầng của một chiếc máy tính</h4>
            <div class="flow-row">
                <div class="flow-item"><b>👤 Người dùng</b><br>Bé bấm chuột, gõ phím</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>🪟 Ứng dụng</b><br>Notepad, Paint, trò chơi</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>🏛️ Hệ điều hành</b><br>Windows 10 (kernel + giao diện)</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>⚙️ Phần cứng</b><br>CPU, RAM, ổ cứng, màn hình</div>
            </div>
            <p>Khi bé bấm nút "Lưu" trong Notepad, lệnh đi từ ứng dụng xuống hệ điều hành, rồi hệ điều hành mới ra lệnh cho ổ cứng ghi dữ liệu. Ứng dụng <strong>không được phép</strong> điều khiển phần cứng trực tiếp — nếu ai cũng làm vậy, máy sẽ loạn ngay!</p>

            <h4>1.2 Họ hàng nhà hệ điều hành</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Thiết bị</th><th>Hệ điều hành</th><th>Nhà sản xuất</th></tr>
                    <tr><td>Máy tính để bàn / laptop</td><td>Windows 10, Windows 11</td><td>Microsoft</td></tr>
                    <tr><td>MacBook, iMac</td><td>macOS</td><td>Apple</td></tr>
                    <tr><td>Máy chủ, máy lập trình</td><td>Linux (Ubuntu, Fedora...)</td><td>Cộng đồng mã nguồn mở</td></tr>
                    <tr><td>Điện thoại Android</td><td>Android</td><td>Google</td></tr>
                    <tr><td>iPhone, iPad</td><td>iOS / iPadOS</td><td>Apple</td></tr>
                </table>
            </div>
            <div class="note-box">💡 <strong>Windows 10 có nhiều phiên bản:</strong> <em>Home</em> dành cho gia đình, <em>Pro</em> có thêm công cụ cho doanh nghiệp, <em>Education</em> cho trường học. Bé có thể kiểm tra phiên bản máy mình ở Buổi 2.</div>
        `,
        session2: `
            <h4>2. Windows 10 quản lý những gì?</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>⚙️ Tiến trình (Process)</strong><br>Mỗi ứng dụng đang chạy là một tiến trình. Task Manager cho bé xem tiến trình nào "ăn" CPU, RAM nhiều nhất.</div>
                <div class="rich-card"><strong>🧠 Bộ nhớ (Memory)</strong><br>Windows chia RAM cho các ứng dụng. Khi RAM đầy, máy chậm và có thể báo "Low memory".</div>
                <div class="rich-card"><strong>📁 Tệp và thư mục</strong><br>File Explorer là "bản đồ kho bãi" do Windows cung cấp để bé tìm, sao chép, di chuyển tệp.</div>
                <div class="rich-card"><strong>🔌 Thiết bị (Device)</strong><br>Chuột, bàn phím, máy in, tai nghe được Windows nhận diện qua <em>driver</em>.</div>
                <div class="rich-card"><strong>👥 Tài khoản (Account)</strong><br>Mỗi người dùng có tài khoản riêng, mật khẩu riêng và thư mục riêng.</div>
                <div class="rich-card"><strong>🛡️ Bảo mật</strong><br>Windows Defender quét virus, tường lửa chặn kết nối lạ, quyền truy cập được kiểm soát.</div>
            </div>

            <h4>2.1 Thực hành: kiểm tra phiên bản Windows</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Nhấn <span class="keycap">Win</span> + <span class="keycap">R</span> để mở hộp thoại <strong>Run</strong>.</li>
                    <li>Gõ <code>winver</code> rồi nhấn <span class="keycap">Enter</span>. Một cửa sổ hiện ra ghi rõ phiên bản Windows và số build.</li>
                    <li>Ghi lại thông tin đó vào Notepad: ví dụ <em>Windows 10, Version 22H2, OS Build 19045</em>.</li>
                    <li>Mở <strong>Settings</strong> bằng <span class="keycap">Win</span> + <span class="keycap">I</span> → <strong>System</strong> → <strong>About</strong>. Bé sẽ thấy tên máy, bộ xử lý, RAM và phiên bản Windows.</li>
                    <li>Mở <strong>Task Manager</strong> bằng <span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span>, xem danh sách các tiến trình đang chạy. Đó chính là các "công dân" mà Windows đang quản lý.</li>
                </ol>
            </div>

            <h4>2.2 Thực hành: tìm hiểu tài khoản và ổ đĩa</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Mở <strong>Settings</strong> → <strong>Accounts</strong> → <strong>Your info</strong>. Xem tên tài khoản và loại tài khoản (Administrator hay Standard).</li>
                    <li>Mở <strong>File Explorer</strong> (<span class="keycap">Win</span> + <span class="keycap">E</span>), chọn <strong>This PC</strong>. Bé sẽ thấy các ổ đĩa: ổ C: (hệ thống), ổ D: (dữ liệu), và các thư mục Desktop, Documents, Downloads.</li>
                    <li>Nháy phải ổ C: → <strong>Properties</strong> để xem dung lượng còn trống. Đó là "kho bãi" mà Windows đang quản lý.</li>
                </ol>
            </div>
            <div class="warn-box">⚠️ <strong>Lưu ý an toàn:</strong> Không tự ý xóa tệp trong thư mục <code>C:\Windows</code> hay <code>Program Files</code>. Đó là nơi hệ điều hành và ứng dụng đặt "bộ máy" của mình.</div>
        `,
        session3: `
            <h4>3. Phân biệt Hệ điều hành — Ứng dụng — Website</h4>
            <p>Ba khái niệm này rất dễ nhầm. Hãy nhớ theo cách của một thành phố:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Tiêu chí</th><th>Hệ điều hành</th><th>Ứng dụng</th><th>Website</th></tr>
                    <tr><td><strong>Là gì?</strong></td><td>Nền tảng quản lý toàn bộ máy</td><td>Phần mềm làm một việc cụ thể</td><td>Trang thông tin chạy trên Internet</td></tr>
                    <tr><td><strong>Ví dụ</strong></td><td>Windows 10, Android, iOS</td><td>Notepad, Paint, Calculator, game</td><td>google.com, youtube.com, wikipedia.org</td></tr>
                    <tr><td><strong>Cài ở đâu?</strong></td><td>Cài trên ổ cứng, chạy ngay khi bật máy</td><td>Cài trên máy hoặc tải từ Store</td><td>Không cài, chỉ cần trình duyệt</td></tr>
                    <tr><td><strong>Có cần Internet?</strong></td><td>Không bắt buộc</td><td>Thường không, trừ app online</td><td>Bắt buộc có mạng</td></tr>
                    <tr><td><strong>Ví von</strong></td><td>Thị trưởng thành phố</td><td>Một cửa hàng trong thành phố</td><td>Một chương trình truyền hình phát qua Internet</td></tr>
                </table>
            </div>

            <h4>3.1 Driver — Người phiên dịch của hệ điều hành</h4>
            <p>Mỗi thiết bị phần cứng nói một "ngôn ngữ" riêng. <strong>Driver</strong> là phần mềm nhỏ đóng vai trò phiên dịch viên, giúp Windows hiểu và điều khiển thiết bị đó. Khi cắm chuột mới vào mà chuột không chạy, rất có thể Windows chưa có driver phù hợp.</p>
            <div class="flow-row">
                <div class="flow-item"><b>🖱️ Thiết bị</b><br>Nói ngôn ngữ phần cứng</div>
                <div class="flow-arrow">↔️</div>
                <div class="flow-item"><b>🗣️ Driver</b><br>Phiên dịch hai chiều</div>
                <div class="flow-arrow">↔️</div>
                <div class="flow-item"><b>🪟 Windows</b><br>Hiểu và ra lệnh</div>
            </div>

            <h4>3.2 Vì sao hệ điều hành cần được cập nhật?</h4>
            <ul>
                <li><strong>Vá lỗi bảo mật:</strong> hacker luôn tìm ra lỗ hổng mới, bản cập nhật sẽ bịt lại.</li>
                <li><strong>Sửa lỗi phần mềm:</strong> những lỗi gây treo máy được khắc phục.</li>
                <li><strong>Hỗ trợ thiết bị mới:</strong> thêm driver cho chuột, máy in, tai nghe mới.</li>
                <li><strong>Tăng hiệu năng:</strong> Windows được tối ưu để chạy nhanh và tiết kiệm pin hơn.</li>
            </ul>
            <div class="ok-box">🎯 <strong>Suy nghĩ như kỹ sư:</strong> Nếu không có hệ điều hành, mỗi ứng dụng sẽ phải tự viết code để điều khiển màn hình, bàn phím, ổ cứng… Việc viết một trò chơi đơn giản sẽ mất hàng năm! Hệ điều hành giúp mọi lập trình viên tập trung vào sản phẩm của mình.</div>
            <div class="vocab-row">
                <span class="vocab-chip"><b>Operating System</b> hệ điều hành</span>
                <span class="vocab-chip"><b>Kernel</b> nhân hệ điều hành</span>
                <span class="vocab-chip"><b>Driver</b> trình điều khiển</span>
                <span class="vocab-chip"><b>Account</b> tài khoản</span>
                <span class="vocab-chip"><b>Process</b> tiến trình</span>
                <span class="vocab-chip"><b>Update</b> cập nhật</span>
            </div>
        `,
        tasks: [
            { id: "t5_1", text: "Mở hộp thoại Run (Win+R), gõ winver và ghi lại chính xác phiên bản Windows cùng số OS Build của máy bé." },
            { id: "t5_2", text: "Mở Settings → System → About, ghi lại tên máy, tên CPU, dung lượng RAM và phiên bản Windows vào Notepad, lưu thành 'ThongTinMay.txt'." },
            { id: "t5_3", text: "Phân loại 12 thứ sau vào 3 nhóm Hệ điều hành / Ứng dụng / Website: Windows 10, Paint, YouTube, Android, Word, Google, iOS, Calculator, Facebook, Ubuntu, Notepad, Wikipedia." }
        ],
        quiz: [
            { q: "Hệ điều hành được ví như gì trong một thành phố?", options: ["A. Vị thị trưởng điều hành mọi hoạt động", "B. Một ngôi nhà bỏ trống", "C. Một chiếc xe buýt", "D. Một cửa hàng bánh mì"], ans: 0, exp: "Hệ điều hành quản lý tài nguyên, tiến trình, tệp và người dùng như thị trưởng quản lý thành phố." },
            { q: "Đâu là hệ điều hành?", options: ["A. Microsoft Word", "B. Windows 10", "C. Google Chrome", "D. YouTube"], ans: 1, exp: "Windows 10 là hệ điều hành; Word và Chrome là ứng dụng, YouTube là website." },
            { q: "Đâu là ứng dụng (application)?", options: ["A. macOS", "B. Android", "C. Paint", "D. Ubuntu"], ans: 2, exp: "Paint là ứng dụng vẽ tranh; các lựa chọn còn lại là hệ điều hành." },
            { q: "Đâu là website?", options: ["A. Wikipedia", "B. Windows 10", "C. Notepad", "D. iOS"], ans: 0, exp: "Wikipedia là website cần trình duyệt và Internet để truy cập." },
            { q: "Thành phần nào của hệ điều hành là 'nhân' điều khiển phần cứng?", options: ["A. Desktop", "B. Kernel", "C. Taskbar", "D. Recycle Bin"], ans: 1, exp: "Kernel là nhân hệ điều hành, quản lý tài nguyên và giao tiếp với phần cứng." },
            { q: "Driver có vai trò gì?", options: ["A. Trang trí màn hình", "B. Giúp hệ điều hành hiểu và điều khiển thiết bị phần cứng", "C. Tăng dung lượng ổ cứng", "D. Tạo mật khẩu"], ans: 1, exp: "Driver là phần mềm phiên dịch giữa hệ điều hành và thiết bị." },
            { q: "Lệnh winver dùng để làm gì?", options: ["A. Mở Task Manager", "B. Xem phiên bản Windows đang dùng", "C. Tắt máy", "D. Đổi hình nền"], ans: 1, exp: "winver hiển thị phiên bản Windows và số build hiện tại." },
            { q: "Mỗi ứng dụng đang chạy trong Windows được gọi là gì?", options: ["A. Một tiến trình (process)", "B. Một ổ đĩa", "C. Một driver", "D. Một tài khoản"], ans: 0, exp: "Tiến trình là một chương trình đang được hệ điều hành thực thi." },
            { q: "Vì sao hệ điều hành cần được cập nhật thường xuyên?", options: ["A. Để máy chạy chậm hơn", "B. Để vá lỗ hổng bảo mật và sửa lỗi", "C. Để xóa hết tệp", "D. Để tăng giá máy"], ans: 1, exp: "Cập nhật giúp vá bảo mật, sửa lỗi và hỗ trợ thiết bị mới." },
            { q: "Nếu không có hệ điều hành, điều gì sẽ xảy ra?", options: ["A. Mọi ứng dụng phải tự điều khiển phần cứng, rất khó để lập trình", "B. Máy tính chạy nhanh hơn", "C. Ứng dụng tự động xuất hiện", "D. Không ảnh hưởng gì"], ans: 0, exp: "Hệ điều hành cung cấp nền tảng chung để ứng dụng không phải tự quản lý phần cứng." }
        ]
    },

    // ==========================================
    // BÀI 06 — KHỞI ĐỘNG, ĐĂNG NHẬP VÀ TẮT MÁY
    // ==========================================
    6: {
        id: 6,
        chapterId: 1,
        chapterTitle: "Chương 1 — Khám phá thế giới máy tính",
        title: "Khởi động, Đăng nhập và Tắt máy chuẩn Win 10",
        badge: "Bậc Thầy Khởi Động",
        desc: "Nắm vững quy trình bật máy an toàn, hiểu Sleep – Restart – Shut down khác nhau thế nào và biết xử lý khi ứng dụng treo mà không làm hỏng máy.",
        session1: `
            <h4>1. Hành trình từ lúc bấm nút nguồn đến Desktop</h4>
            <p>Khi bé bấm nút nguồn, máy tính không "thức dậy" ngay lập tức. Nó phải trải qua một hành trình 5 bước rất kỳ diệu:</p>
            <div class="flow-row">
                <div class="flow-item"><b>① Nguồn điện</b><br>Bộ nguồn cấp điện cho bo mạch chủ</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>② POST / UEFI</b><br>Kiểm tra CPU, RAM, bàn phím, ổ cứng</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>③ Tìm ổ khởi động</b><br>Xác định Windows nằm ở đâu</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>④ Nạp Windows</b><br>Kernel và driver được khởi động</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>⑤ Đăng nhập</b><br>Màn hình khóa → Desktop sẵn sàng</div>
            </div>
            <p><strong>POST</strong> (Power-On Self-Test) là bài kiểm tra sức khỏe đầu tiên. Nếu RAM bị lỏng hoặc bàn phím không cắm, máy sẽ phát tiếng bíp và báo lỗi trước khi Windows kịp xuất hiện.</p>

            <h4>1.1 Đăng nhập, khóa máy và đăng xuất</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔐 Đăng nhập (Sign in)</strong><br>Nhập mật khẩu hoặc PIN để vào tài khoản của mình. Mỗi người có Desktop và tệp riêng.</div>
                <div class="rich-card"><strong>🔒 Khóa máy (Lock)</strong><br>Màn hình khóa ngay nhưng mọi ứng dụng vẫn chạy. Dùng khi rời bàn vài phút.</div>
                <div class="rich-card"><strong>🚪 Đăng xuất (Sign out)</strong><br>Đóng toàn bộ ứng dụng của tài khoản hiện tại, trở về màn hình đăng nhập.</div>
                <div class="rich-card"><strong>🔄 Chuyển tài khoản</strong><br>Để người khác đăng nhập mà không đóng ứng dụng của bé.</div>
            </div>
            <div class="note-box">💡 <strong>Mẹo bảo mật:</strong> Khi rời khỏi máy tính, bé hãy nhấn <span class="keycap">Win</span> + <span class="keycap">L</span> để khóa máy ngay. Đây là thói quen của mọi lập trình viên chuyên nghiệp.</div>

            <h4>1.2 Năm chế độ nguồn của Windows 10</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Chế độ</th><th>Máy làm gì?</th><th>Khi nào dùng?</th><th>Ứng dụng còn mở?</th></tr>
                    <tr><td><strong>Sleep</strong> (Ngủ)</td><td>Tạm nghỉ, vẫn tiêu hao ít điện</td><td>Rời máy vài phút, quay lại làm tiếp</td><td>Còn nguyên</td></tr>
                    <tr><td><strong>Restart</strong> (Khởi động lại)</td><td>Tắt rồi bật lại ngay</td><td>Cài đặt xong, máy chậm, ứng dụng treo</td><td>Bị đóng</td></tr>
                    <tr><td><strong>Shut down</strong> (Tắt máy)</td><td>Đóng mọi thứ và tắt nguồn</td><td>Kết thúc buổi học, cất máy</td><td>Bị đóng</td></tr>
                    <tr><td><strong>Hibernate</strong> (Ngủ đông)</td><td>Lưu trạng thái vào ổ cứng, tắt điện hoàn toàn</td><td>Laptop sắp hết pin, rời máy lâu</td><td>Được lưu lại</td></tr>
                    <tr><td><strong>Sign out</strong> (Đăng xuất)</td><td>Đóng phiên làm việc của tài khoản</td><td>Chuyển sang người dùng khác</td><td>Bị đóng</td></tr>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Tuyệt đối tránh:</strong> Rút phích cắm hoặc giữ nút nguồn khi máy đang chạy. Dữ liệu đang ghi dở có thể bị hỏng, Windows có thể không khởi động được lần sau. Chỉ giữ nút nguồn 10 giây khi máy đã treo hoàn toàn và không còn cách nào khác.</div>
        `,
        session2: `
            <h4>2. Quy trình bật – tắt máy chuẩn</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li><strong>Bật máy:</strong> nhấn nút nguồn một lần, chờ đèn nguồn sáng. Không bấm liên tục.</li>
                    <li><strong>Chờ POST:</strong> vài giây đầu máy kiểm tra phần cứng. Bé không cần làm gì.</li>
                    <li><strong>Đăng nhập:</strong> nhập mật khẩu hoặc PIN. Nếu có nhiều tài khoản, chọn đúng tên của mình.</li>
                    <li><strong>Làm việc:</strong> mở ứng dụng, lưu tệp thường xuyên bằng <span class="keycap">Ctrl</span> + <span class="keycap">S</span>.</li>
                    <li><strong>Khóa máy khi rời bàn:</strong> nhấn <span class="keycap">Win</span> + <span class="keycap">L</span>.</li>
                    <li><strong>Tắt máy:</strong> bấm <strong>Start</strong> → biểu tượng <strong>Power</strong> → <strong>Shut down</strong>. Chờ màn hình tắt hẳn rồi mới rút điện.</li>
                </ol>
            </div>

            <h4>2.1 Thực hành: menu nguồn và màn hình khóa</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Bấm <strong>Start</strong>, quan sát biểu tượng nguồn ở góc trái dưới menu. Bấm vào đó, bé sẽ thấy <em>Sleep</em>, <em>Shut down</em> và <em>Restart</em>.</li>
                    <li>Nhấn <span class="keycap">Ctrl</span> + <span class="keycap">Alt</span> + <span class="keycap">Delete</span> để mở màn hình bảo mật, nơi có các lựa chọn <em>Lock</em>, <em>Switch user</em>, <em>Sign out</em>, <em>Task Manager</em>.</li>
                    <li>Nhấn <span class="keycap">Win</span> + <span class="keycap">L</span> để khóa máy, sau đó đăng nhập lại bằng mật khẩu/PIN của bé.</li>
                    <li>Mở <strong>Settings</strong> → <strong>Accounts</strong> → <strong>Sign-in options</strong> để xem các cách đăng nhập: Password, PIN, Picture password.</li>
                    <li>Mở <strong>Settings</strong> → <strong>System</strong> → <strong>Power &amp; sleep</strong> để xem thời gian máy tự tắt màn hình và tự ngủ.</li>
                </ol>
            </div>
            <div class="ok-box">🎯 <strong>Thử nghiệm nhỏ:</strong> Đặt thời gian "Screen" thành 1 phút, ngồi yên và quan sát màn hình tắt. Sau đó đặt lại 10 phút để tiết kiệm điện mà không bị gián đoạn học tập.</div>

            <h4>2.2 Phân biệt Restart và Shut down</h4>
            <p>Nhiều bạn nghĩ hai lệnh này giống nhau. Thực ra chúng khác nhau ở một điểm rất quan trọng:</p>
            <ul>
                <li><strong>Restart:</strong> đóng mọi thứ, tắt các tiến trình, rồi khởi động lại từ đầu. Các bản cập nhật và thay đổi hệ thống được áp dụng đầy đủ.</li>
                <li><strong>Shut down:</strong> tắt máy hoàn toàn. Nếu Windows bật <em>Fast Startup</em>, một phần trạng thái được lưu lại để lần sau bật nhanh hơn — vì thế đôi khi "tắt rồi bật" không sạch bằng Restart.</li>
            </ul>
            <div class="note-box">💡 <strong>Khi nào chọn gì?</strong> Cài driver hoặc cập nhật Windows → <strong>Restart</strong>. Hết giờ học, cất máy → <strong>Shut down</strong>. Rời bàn 5 phút → <strong>Sleep</strong>. Rời bàn cả tiếng, laptop sắp hết pin → <strong>Hibernate</strong>.</div>
        `,
        session3: `
            <h4>3. Khi ứng dụng "đơ" — Xử lý như kỹ sư</h4>
            <p>Ứng dụng treo (Not Responding) là chuyện bình thường. Điều quan trọng là bé phản ứng đúng thứ tự, tránh mất dữ liệu:</p>
            <ol class="step-list">
                <li><strong>Chờ 10–15 giây:</strong> đôi khi ứng dụng chỉ đang xử lý một tác vụ nặng.</li>
                <li><strong>Lưu phần việc đang làm</strong> nếu vẫn bấm được (Ctrl+S).</li>
                <li><strong>Mở Task Manager</strong> bằng <span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span>, chọn ứng dụng bị treo → <strong>End task</strong>.</li>
                <li><strong>Mở lại ứng dụng</strong> và kiểm tra tệp đã lưu. Nếu ứng dụng liên tục treo, hãy Restart máy.</li>
                <li><strong>Nếu cả màn hình đơ:</strong> thử <span class="keycap">Ctrl</span> + <span class="keycap">Alt</span> + <span class="keycap">Delete</span>; nếu không được, nhấn giữ nút nguồn 10 giây (biện pháp cuối cùng).</li>
            </ol>
            <div class="warn-box">⚠️ <strong>Đừng tắt máy bằng nút nguồn khi Windows đang cập nhật.</strong> Bé có thể thấy dòng "Do not turn off your computer". Hãy kiên nhẫn chờ, việc tắt ngang có thể khiến Windows hỏng và phải cài lại.</div>

            <h4>3.1 Màn hình xanh (Blue Screen) là gì?</h4>
            <p>Khi Windows gặp lỗi nghiêm trọng không thể tự phục hồi, nó hiện màn hình xanh (BSOD) kèm mã lỗi và tự khởi động lại. Bé nên chụp lại mã lỗi bằng điện thoại rồi nhờ người lớn kiểm tra. Đừng hoảng sợ — đó là cách hệ điều hành bảo vệ dữ liệu khỏi bị hỏng thêm.</p>

            <h4>3.2 Góc tư duy: Vì sao thứ tự khởi động lại quan trọng?</h4>
            <p>Hãy tưởng tượng bé đang viết dở một bức thư và ai đó giật tờ giấy đi. Restart đúng cách giống như việc bé cất thư vào ngăn kéo trước khi rời bàn. Hệ điều hành cần thời gian đóng tệp, ghi nhớ cài đặt và tắt các tiến trình an toàn. <strong>Kiên nhẫn 30 giây</strong> có thể cứu bé khỏi mất hàng giờ làm việc.</p>
            <div class="vocab-row">
                <span class="vocab-chip"><b>Boot</b> khởi động</span>
                <span class="vocab-chip"><b>POST</b> kiểm tra phần cứng</span>
                <span class="vocab-chip"><b>UEFI/BIOS</b> chương trình khởi động</span>
                <span class="vocab-chip"><b>Sign in</b> đăng nhập</span>
                <span class="vocab-chip"><b>Lock</b> khóa máy</span>
                <span class="vocab-chip"><b>Restart</b> khởi động lại</span>
                <span class="vocab-chip"><b>End task</b> kết thúc tác vụ</span>
            </div>
        `,
        tasks: [
            { id: "t6_1", text: "Thực hiện đúng quy trình: khóa máy bằng Win+L, đăng nhập lại, sau đó Restart máy và bấm giờ xem mất bao nhiêu giây để trở lại Desktop." },
            { id: "t6_2", text: "Mở Task Manager (Ctrl+Shift+Esc), quan sát các ứng dụng đang chạy, chọn một ứng dụng không cần thiết và bấm End task. Ghi lại điều gì xảy ra." },
            { id: "t6_3", text: "Vẽ sơ đồ 5 bước khởi động máy ra giấy và viết 3 lý do vì sao không được rút điện/giữ nút nguồn khi máy đang chạy." }
        ],
        quiz: [
            { q: "Bước nào kiểm tra phần cứng ngay sau khi bật máy?", options: ["A. POST (Power-On Self-Test)", "B. Đăng nhập", "C. Mở Notepad", "D. Kết nối Internet"], ans: 0, exp: "POST kiểm tra CPU, RAM, bàn phím và các thiết bị cần thiết trước khi nạp hệ điều hành." },
            { q: "Khi rời bàn vài phút, nên chọn chế độ nào?", options: ["A. Shut down", "B. Sleep", "C. Xóa tài khoản", "D. Rút điện"], ans: 1, exp: "Sleep giữ nguyên ứng dụng và tiêu hao ít điện, phù hợp khi rời bàn thời gian ngắn." },
            { q: "Restart khác Shut down ở điểm nào?", options: ["A. Restart tắt rồi bật lại ngay, Shut down tắt hẳn", "B. Restart không tắt ứng dụng", "C. Shut down nhanh hơn", "D. Không có gì khác"], ans: 0, exp: "Restart khởi động lại hệ thống ngay; Shut down tắt máy hoàn toàn." },
            { q: "Tổ hợp phím nào khóa máy nhanh?", options: ["A. Win + L", "B. Ctrl + C", "C. Alt + F4", "D. Win + E"], ans: 0, exp: "Win + L khóa màn hình ngay lập tức." },
            { q: "Khi một ứng dụng hiện 'Not Responding', việc đầu tiên nên làm là gì?", options: ["A. Rút điện ngay", "B. Chờ 10–15 giây và thử lưu dữ liệu", "C. Xóa ổ C", "D. Cài lại Windows"], ans: 1, exp: "Kiên nhẫn chờ và lưu dữ liệu an toàn trước khi can thiệp mạnh." },
            { q: "Công cụ nào dùng để kết thúc một ứng dụng bị treo?", options: ["A. Task Manager", "B. Paint", "C. Calculator", "D. File Explorer"], ans: 0, exp: "Task Manager cho phép chọn ứng dụng và bấm End task." },
            { q: "Hibernate khác Sleep ở điểm nào?", options: ["A. Hibernate lưu trạng thái vào ổ cứng và tắt điện hoàn toàn", "B. Hibernate nhanh hơn", "C. Hibernate chỉ dành cho máy bàn", "D. Không khác gì"], ans: 0, exp: "Hibernate ghi trạng thái RAM xuống ổ cứng nên không tiêu hao điện khi chờ." },
            { q: "Vì sao không nên giữ nút nguồn khi máy đang chạy bình thường?", options: ["A. Có thể làm hỏng dữ liệu và hệ điều hành", "B. Máy sẽ sáng hơn", "C. Làm tăng dung lượng RAM", "D. Không có hại gì"], ans: 0, exp: "Tắt ngang có thể khiến tệp đang ghi bị hỏng và Windows không khởi động được." },
            { q: "Màn hình xanh (BSOD) thường xuất hiện khi nào?", options: ["A. Khi Windows gặp lỗi nghiêm trọng không tự phục hồi", "B. Khi mở Notepad", "C. Khi tắt máy đúng cách", "D. Khi cắm chuột"], ans: 0, exp: "BSOD là cơ chế bảo vệ khi hệ điều hành gặp lỗi nghiêm trọng." },
            { q: "Sau khi cài xong một bản cập nhật Windows, bé nên làm gì?", options: ["A. Restart máy để áp dụng thay đổi", "B. Rút điện", "C. Xóa tệp cài đặt", "D. Tắt màn hình"], ans: 0, exp: "Restart giúp các thay đổi hệ thống được áp dụng đầy đủ." }
        ]
    },

    // ==========================================
    // BÀI 07 — LÀM QUEN VỚI CỬA SỔ ỨNG DỤNG VÀ MENU
    // ==========================================
    7: {
        id: 7,
        chapterId: 1,
        chapterTitle: "Chương 1 — Khám phá thế giới máy tính",
        title: "Làm quen với Cửa sổ ứng dụng và Menu",
        badge: "Ảo Thuật Gia Cửa Sổ",
        desc: "Đọc hiểu 'cơ thể' của một cửa sổ Windows 10, điều khiển thu nhỏ – phóng to – snap – đóng, và dùng menu, hộp thoại để ra lệnh cho ứng dụng.",
        session1: `
            <h4>1. Giải phẫu một cửa sổ ứng dụng</h4>
            <p>Mỗi ứng dụng khi mở ra đều nằm trong một <strong>cửa sổ (window)</strong>. Cửa sổ giống như một căn phòng riêng: có biển tên, cửa ra vào, công tắc đèn và bàn làm việc. Bé hãy nhìn vào một cửa sổ Notepad và nhận diện 6 bộ phận:</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>① Thanh tiêu đề (Title bar)</strong><br>Hiển thị tên ứng dụng và tên tệp đang mở. Kéo thanh này để di chuyển cửa sổ.</div>
                <div class="rich-card"><strong>② Nút điều khiển</strong><br>Góc phải trên: <em>—</em> thu nhỏ, <em>□</em> phóng to/khôi phục, <em>✕</em> đóng.</div>
                <div class="rich-card"><strong>③ Thanh menu</strong><br>Chứa các nhóm lệnh: File, Edit, Format, View, Help… Bấm để mở menu xuống.</div>
                <div class="rich-card"><strong>④ Thanh công cụ / Ribbon</strong><br>Nơi các lệnh hay dùng được xếp thành nút bấm có biểu tượng.</div>
                <div class="rich-card"><strong>⑤ Vùng làm việc</strong><br>Phần lớn nhất — nơi bé gõ chữ, vẽ, xem ảnh hoặc chơi game.</div>
                <div class="rich-card"><strong>⑥ Thanh trạng thái &amp; thanh cuộn</strong><br>Hiển thị thông tin ở đáy và giúp cuộn nội dung khi dài hơn cửa sổ.</div>
            </div>
            <div class="note-box">💡 <strong>Mẹo nhận biết:</strong> Cửa sổ đang hoạt động có thanh tiêu đề sáng hơn và nút điều khiển rõ hơn. Chỉ một cửa sổ nhận bàn phím tại một thời điểm — đó là cửa sổ <em>active</em>.</div>

            <h4>1.2 Bốn trạng thái của cửa sổ</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Trạng thái</th><th>Hình dạng</th><th>Cách vào</th></tr>
                    <tr><td><strong>Bình thường (Normal)</strong></td><td>Cửa sổ vừa phải, có thể kéo di chuyển</td><td>Trạng thái mặc định khi mở</td></tr>
                    <tr><td><strong>Thu nhỏ (Minimized)</strong></td><td>Biến mất khỏi màn hình, nằm trên Taskbar</td><td>Bấm nút <em>—</em></td></tr>
                    <tr><td><strong>Phóng to (Maximized)</strong></td><td>Chiếm toàn bộ màn hình</td><td>Bấm nút <em>□</em> hoặc nháy đúp thanh tiêu đề</td></tr>
                    <tr><td><strong>Snap (chia đôi)</strong></td><td>Chiếm nửa trái hoặc nửa phải màn hình</td><td>Kéo cửa sổ vào sát mép hoặc <span class="keycap">Win</span> + <span class="keycap">←</span>/<span class="keycap">→</span></td></tr>
                </table>
            </div>

            <h4>1.3 Menu và hộp thoại (Dialog)</h4>
            <p><strong>Menu</strong> là danh sách lệnh. Có 4 loại menu bé sẽ gặp:</p>
            <ul>
                <li><strong>Menu thanh (Menu bar):</strong> File / Edit / View… ở đầu cửa sổ.</li>
                <li><strong>Menu ngữ cảnh:</strong> hiện khi nháy phải, chứa lệnh liên quan đến thứ vừa bấm.</li>
                <li><strong>Menu hamburger (☰):</strong> ba gạch ngang, thường ở ứng dụng hiện đại.</li>
                <li><strong>Menu Start:</strong> menu lớn nhất Windows, chứa ứng dụng và nút nguồn.</li>
            </ul>
            <p><strong>Hộp thoại (Dialog box)</strong> là cửa sổ nhỏ hỏi bé một lựa chọn, ví dụ "Bạn có muốn lưu thay đổi không?". Hộp thoại thường có nút <strong>OK</strong>, <strong>Cancel</strong> và đôi khi <strong>Apply</strong>.</p>
        `,
        session2: `
            <h4>2. Thực hành: mở, sắp xếp và đóng cửa sổ</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Mở đồng thời 3 ứng dụng: <strong>Notepad</strong> (Win+R → notepad), <strong>Calculator</strong> và <strong>Paint</strong>.</li>
                    <li>Bấm vào từng cửa sổ để quan sát thanh tiêu đề sáng lên. Đó là cửa sổ đang active.</li>
                    <li>Với Notepad: bấm nút <em>—</em> để thu nhỏ, rồi bấm biểu tượng Notepad trên Taskbar để mở lại.</li>
                    <li>Với Calculator: bấm nút <em>□</em> để phóng to, bấm lần nữa để khôi phục kích thước cũ.</li>
                    <li>Với Paint: kéo thanh tiêu đề vào sát mép trái màn hình để <strong>snap</strong> nửa trái. Kéo Calculator vào mép phải để snap nửa phải.</li>
                    <li>Nhấn <span class="keycap">Alt</span> + <span class="keycap">Tab</span> để chuyển qua lại giữa 3 cửa sổ. Nhấn <span class="keycap">Win</span> + <span class="keycap">Tab</span> để xem Task View.</li>
                    <li>Đóng từng cửa sổ bằng nút <em>✕</em> hoặc <span class="keycap">Alt</span> + <span class="keycap">F4</span>.</li>
                </ol>
            </div>

            <h4>2.1 Thực hành: menu của Notepad</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Mở Notepad, gõ vài dòng chữ. Quan sát thanh tiêu đề ghi <em>Untitled - Notepad</em>.</li>
                    <li>Bấm menu <strong>File</strong> → <strong>Save as…</strong>, lưu tệp tên <code>Menu.txt</code>. Thanh tiêu đề đổi thành <em>Menu.txt - Notepad</em>.</li>
                    <li>Mở menu <strong>Edit</strong>, thử <strong>Undo</strong> (Ctrl+Z), <strong>Cut</strong> (Ctrl+X), <strong>Copy</strong> (Ctrl+C), <strong>Paste</strong> (Ctrl+V).</li>
                    <li>Mở menu <strong>Format</strong>, bật/tắt <strong>Word Wrap</strong> và <strong>Font…</strong> để đổi font chữ.</li>
                    <li>Mở menu <strong>View</strong> → <strong>Status Bar</strong> để bật thanh trạng thái. Quan sát số dòng, số cột hiển thị ở đáy.</li>
                </ol>
            </div>
            <div class="ok-box">🎯 <strong>Thử thách phối hợp:</strong> Mở Notepad bên trái và Calculator bên phải. Gõ phép tính <code>125 × 48</code> vào Calculator, ghi kết quả vào Notepad, lưu tệp. Bé vừa dùng 2 cửa sổ cùng lúc — đó chính là <strong>đa nhiệm</strong>!</div>

            <h4>2.2 Các phím tắt quản lý cửa sổ</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Phím tắt</th><th>Công dụng</th></tr>
                    <tr><td><span class="keycap">Alt</span> + <span class="keycap">Tab</span></td><td>Chuyển nhanh giữa các cửa sổ</td></tr>
                    <tr><td><span class="keycap">Win</span> + <span class="keycap">Tab</span></td><td>Mở Task View (ảnh thu nhỏ tất cả cửa sổ)</td></tr>
                    <tr><td><span class="keycap">Win</span> + <span class="keycap">←</span> / <span class="keycap">→</span></td><td>Snap cửa sổ sang nửa trái / phải</td></tr>
                    <tr><td><span class="keycap">Win</span> + <span class="keycap">↑</span> / <span class="keycap">↓</span></td><td>Phóng to / khôi phục / thu nhỏ</td></tr>
                    <tr><td><span class="keycap">Win</span> + <span class="keycap">D</span></td><td>Thu nhỏ tất cả để xem Desktop</td></tr>
                    <tr><td><span class="keycap">Alt</span> + <span class="keycap">F4</span></td><td>Đóng cửa sổ đang active</td></tr>
                </table>
            </div>
        `,
        session3: `
            <h4>3. Làm việc đa nhiệm thông minh</h4>
            <p>Một lập trình viên giỏi không mở 20 cửa sổ cùng lúc. Bé hãy dùng quy tắc <strong>3 cửa sổ</strong>:</p>
            <div class="flow-row">
                <div class="flow-item"><b>📖 1. Nguồn thông tin</b><br>Trang web hướng dẫn hoặc tài liệu</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>🛠️ 2. Nơi làm việc</b><br>Notepad, Paint hoặc trình soạn code</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>📁 3. Nơi lưu trữ</b><br>File Explorer để lưu và kiểm tra tệp</div>
            </div>
            <p>Ba cửa sổ này snap trái – phải hoặc chồng lên nhau hợp lý sẽ giúp bé không bị lạc. Khi xong việc, đóng những cửa sổ không cần để giải phóng RAM.</p>

            <h4>3.1 Điều hướng bằng bàn phím trong menu</h4>
            <ul>
                <li><strong><span class="keycap">Alt</span> + chữ cái gạch chân:</strong> mở menu trực tiếp, ví dụ <span class="keycap">Alt</span> + <span class="keycap">F</span> mở menu File.</li>
                <li><strong>Phím mũi tên:</strong> di chuyển giữa các mục trong menu.</li>
                <li><strong><span class="keycap">Enter</span>:</strong> chọn mục đang sáng.</li>
                <li><strong><span class="keycap">Esc</span>:</strong> đóng menu mà không chọn gì.</li>
                <li><strong><span class="keycap">Tab</span>:</strong> chuyển giữa các nút trong hộp thoại.</li>
            </ul>

            <h4>3.2 Chẩn đoán lỗi cửa sổ thường gặp</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🪟 Cửa sổ biến mất</strong><br>Bấm biểu tượng ứng dụng trên Taskbar để khôi phục, hoặc <span class="keycap">Alt</span> + <span class="keycap">Tab</span>.</div>
                <div class="rich-card"><strong>📏 Cửa sổ bị kéo ra ngoài màn hình</strong><br>Chọn cửa sổ rồi nhấn <span class="keycap">Win</span> + <span class="keycap">↑</span> để đưa về chính giữa.</div>
                <div class="rich-card"><strong>⏳ Cửa sổ không phản hồi</strong><br>Chờ vài giây, nếu vẫn đơ thì mở Task Manager → End task.</div>
                <div class="rich-card"><strong>🔒 Không bấm được nút nào</strong><br>Có thể đang có hộp thoại ẩn phía sau. Nhấn <span class="keycap">Esc</span> hoặc <span class="keycap">Alt</span> + <span class="keycap">Tab</span> để tìm.</div>
            </div>
            <div class="vocab-row">
                <span class="vocab-chip"><b>Window</b> cửa sổ</span>
                <span class="vocab-chip"><b>Title bar</b> thanh tiêu đề</span>
                <span class="vocab-chip"><b>Menu bar</b> thanh menu</span>
                <span class="vocab-chip"><b>Dialog</b> hộp thoại</span>
                <span class="vocab-chip"><b>Snap</b> chia đôi màn hình</span>
                <span class="vocab-chip"><b>Task View</b> xem đa nhiệm</span>
            </div>
        `,
        tasks: [
            { id: "t7_1", text: "Mở 3 ứng dụng Notepad, Calculator và Paint. Dùng Win+← và Win+→ để snap Notepad sang trái, Calculator sang phải; ghi lại cảm giác so với việc kéo chuột." },
            { id: "t7_2", text: "Chỉ dùng bàn phím: Alt+Tab chuyển qua lại 3 cửa sổ 5 lần, dùng Alt+F4 đóng từng cửa sổ, sau đó mở lại bằng Win+R." },
            { id: "t7_3", text: "Khám phá menu của Notepad và Paint: liệt kê 5 lệnh quan trọng cùng phím tắt tương ứng (ví dụ Save = Ctrl+S) ra giấy." }
        ],
        quiz: [
            { q: "Bộ phận nào của cửa sổ hiển thị tên ứng dụng và tên tệp?", options: ["A. Thanh tiêu đề (Title bar)", "B. Thanh trạng thái", "C. Vùng làm việc", "D. Thanh cuộn"], ans: 0, exp: "Thanh tiêu đề nằm trên cùng, hiển thị tên ứng dụng/tệp và chứa các nút điều khiển." },
            { q: "Nút nào dùng để phóng to cửa sổ?", options: ["A. Nút —", "B. Nút □", "C. Nút ✕", "D. Nút ?"], ans: 1, exp: "Nút □ (Maximize) phóng to cửa sổ toàn màn hình; bấm lần nữa để khôi phục." },
            { q: "Muốn chia đôi màn hình với một cửa sổ bên trái, bé dùng phím tắt nào?", options: ["A. Win + ←", "B. Ctrl + ←", "C. Alt + F4", "D. Shift + Tab"], ans: 0, exp: "Win + mũi tên trái snap cửa sổ sang nửa trái màn hình." },
            { q: "Menu hiện ra khi nháy phải chuột được gọi là gì?", options: ["A. Menu ngữ cảnh (Context menu)", "B. Menu Start", "C. Menu hamburger", "D. Menu thanh"], ans: 0, exp: "Menu ngữ cảnh chứa các lệnh phù hợp với đối tượng được nháy phải." },
            { q: "Hộp thoại (Dialog box) thường dùng để làm gì?", options: ["A. Hỏi bé lựa chọn hoặc xác nhận trước khi thực hiện", "B. Tắt máy", "C. Vẽ tranh", "D. Nghe nhạc"], ans: 0, exp: "Hộp thoại yêu cầu xác nhận hoặc lựa chọn, thường có nút OK và Cancel." },
            { q: "Phím tắt Alt + Tab dùng để làm gì?", options: ["A. Chuyển đổi giữa các cửa sổ đang mở", "B. Đóng cửa sổ", "C. Lưu tệp", "D. Phóng to chữ"], ans: 0, exp: "Alt + Tab mở danh sách cửa sổ để chuyển nhanh." },
            { q: "Khi thu nhỏ cửa sổ, nó đi đâu?", options: ["A. Nằm trên Taskbar và vẫn đang chạy", "B. Bị xóa khỏi máy", "C. Chuyển vào Recycle Bin", "D. Tự động lưu và tắt"], ans: 0, exp: "Thu nhỏ chỉ ẩn cửa sổ xuống Taskbar; ứng dụng vẫn chạy." },
            { q: "Tổ hợp phím nào đóng cửa sổ đang hoạt động?", options: ["A. Alt + F4", "B. Ctrl + S", "C. Win + D", "D. Ctrl + Z"], ans: 0, exp: "Alt + F4 đóng cửa sổ đang active." },
            { q: "Trong hộp thoại, phím Tab có tác dụng gì?", options: ["A. Chuyển giữa các nút và ô nhập liệu", "B. Đóng hộp thoại", "C. Xóa toàn bộ", "D. Đổi màu"], ans: 0, exp: "Tab di chuyển tiêu điểm giữa các thành phần trong hộp thoại." },
            { q: "Muốn xem tất cả cửa sổ đang mở dưới dạng thu nhỏ, bé dùng gì?", options: ["A. Win + Tab (Task View)", "B. Ctrl + C", "C. Alt + F4", "D. Win + L"], ans: 0, exp: "Task View (Win + Tab) hiển thị toàn bộ cửa sổ và Desktop ảo." }
        ]
    },

    // ==========================================
    // BÀI 08 — TỆP TIN VÀ CÁC ĐỊNH DẠNG DỮ LIỆU SỐ
    // ==========================================
    8: {
        id: 8,
        chapterId: 1,
        chapterTitle: "Chương 1 — Khám phá thế giới máy tính",
        title: "Tệp tin và các định dạng dữ liệu số",
        badge: "Nhà Sưu Tầm Tệp Tin",
        desc: "Hiểu tệp tin là gì, đọc được phần mở rộng (.txt, .jpg, .mp3, .exe…), biết chọn đúng định dạng cho từng loại dữ liệu và tổ chức tệp khoa học trên Windows 10.",
        session1: `
            <h4>1. Tệp tin — Chiếc hộp đựng dữ liệu số</h4>
            <p>Mọi thứ bé lưu trên máy tính đều nằm trong các <strong>tệp tin (file)</strong>: bài văn, bức ảnh, bài hát, trò chơi, trang web. Hãy tưởng tượng mỗi tệp là một chiếc hộp có:</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🏷️ Tên tệp</strong><br>Ví dụ <code>BaiHoc</code>. Bé nên đặt tên dễ hiểu, không dấu, không khoảng trắng khi học lập trình.</div>
                <div class="rich-card"><strong>🔖 Phần mở rộng</strong><br>Phần sau dấu chấm, ví dụ <code>.txt</code>. Nó cho Windows biết đây là loại dữ liệu gì.</div>
                <div class="rich-card"><strong>📦 Nội dung</strong><br>Dữ liệu thật bên trong: chữ, pixel ảnh, nốt nhạc số, mã lệnh.</div>
                <div class="rich-card"><strong>📏 Dung lượng</strong><br>Kích thước tệp, tính bằng B, KB, MB, GB.</div>
            </div>
            <p>Tên đầy đủ của tệp gồm <strong>tên + phần mở rộng</strong>. Ví dụ: <code>BaiHoc.txt</code> — trong đó <em>BaiHoc</em> là tên, <em>.txt</em> là phần mở rộng.</p>

            <h4>1.1 Bảng định dạng tệp thông dụng</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Định dạng</th><th>Loại dữ liệu</th><th>Ứng dụng mở</th><th>Đặc điểm</th></tr>
                    <tr><td><code>.txt</code></td><td>Văn bản thuần</td><td>Notepad</td><td>Nhẹ, không định dạng màu sắc</td></tr>
                    <tr><td><code>.docx</code></td><td>Văn bản có định dạng</td><td>Microsoft Word</td><td>Font, màu, bảng biểu</td></tr>
                    <tr><td><code>.pdf</code></td><td>Tài liệu in</td><td>Edge, Adobe Reader</td><td>Giữ nguyên bố cục trên mọi máy</td></tr>
                    <tr><td><code>.jpg</code> / <code>.png</code></td><td>Hình ảnh</td><td>Photos, Paint</td><td>JPG nhỏ gọn, PNG hỗ trợ nền trong suốt</td></tr>
                    <tr><td><code>.mp3</code> / <code>.wav</code></td><td>Âm thanh</td><td>Windows Media Player</td><td>MP3 nhỏ, WAV chất lượng cao nhưng nặng</td></tr>
                    <tr><td><code>.mp4</code></td><td>Video</td><td>Movies &amp; TV</td><td>Phim, clip có hình và tiếng</td></tr>
                    <tr><td><code>.exe</code></td><td>Chương trình</td><td>Windows</td><td>Cài đặt hoặc chạy ứng dụng</td></tr>
                    <tr><td><code>.zip</code></td><td>Tệp nén</td><td>File Explorer</td><td>Gom nhiều tệp, giảm dung lượng</td></tr>
                    <tr><td><code>.html</code></td><td>Trang web</td><td>Edge</td><td>Mã HTML hiển thị thành trang web</td></tr>
                </table>
            </div>
            <div class="warn-box">🛑 <strong>Cẩn thận với tệp .exe lạ!</strong> Tệp <code>.exe</code> có thể cài phần mềm độc hại. Chỉ chạy tệp .exe khi bé biết rõ nguồn gốc và đã được người lớn kiểm tra.</div>

            <h4>1.2 Đơn vị dung lượng</h4>
            <p>Máy tính đếm dung lượng theo hệ nhị phân. Bé chỉ cần nhớ thứ tự từ nhỏ đến lớn:</p>
            <div class="flow-row">
                <div class="flow-item"><b>Byte (B)</b><br>1 ký tự ≈ 1 B</div>
                <div class="flow-item"><b>Kilobyte (KB)</b><br>1 KB ≈ 1.024 B</div>
                <div class="flow-item"><b>Megabyte (MB)</b><br>1 MB ≈ 1.024 KB</div>
                <div class="flow-item"><b>Gigabyte (GB)</b><br>1 GB ≈ 1.024 MB</div>
                <div class="flow-item"><b>Terabyte (TB)</b><br>1 TB ≈ 1.024 GB</div>
            </div>
            <p>Ví dụ: một trang văn bản chỉ vài KB; một bức ảnh điện thoại khoảng 2–5 MB; một bộ phim HD khoảng 1–4 GB; một ổ cứng laptop thường 256 GB hoặc 512 GB.</p>
        `,
        session2: `
            <h4>2. Nhìn thấy phần mở rộng trong File Explorer</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Mở <strong>File Explorer</strong> bằng <span class="keycap">Win</span> + <span class="keycap">E</span>.</li>
                    <li>Chuyển sang tab <strong>View</strong> trên thanh Ribbon.</li>
                    <li>Tích chọn <strong>File name extensions</strong>. Lập tức bé sẽ thấy đuôi tệp như <code>.txt</code>, <code>.jpg</code>, <code>.exe</code> hiện ra.</li>
                    <li>Trong cùng tab View, chọn <strong>Details</strong> để xem thêm cột Type, Size, Date modified.</li>
                    <li>Nháy vào tiêu đề cột <strong>Type</strong> để sắp xếp tệp theo loại — rất tiện khi tìm ảnh hoặc tài liệu.</li>
                </ol>
            </div>

            <h4>2.1 Thực hành: tạo thư mục và tệp có quy tắc</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol class="step-list">
                    <li>Mở <strong>Documents</strong>, nhấn <span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">N</span> để tạo thư mục mới, đặt tên <code>HocTap_Win10</code>.</li>
                    <li>Mở thư mục đó, nháy phải vùng trống → <strong>New</strong> → <strong>Text Document</strong>. Đặt tên <code>BaiHoc.txt</code>.</li>
                    <li>Mở tệp bằng Notepad, gõ vài dòng, nhấn <span class="keycap">Ctrl</span> + <span class="keycap">S</span> để lưu.</li>
                    <li>Nháy phải tệp → <strong>Properties</strong> (hoặc <span class="keycap">Alt</span> + <span class="keycap">Enter</span>) để xem loại tệp, dung lượng, vị trí lưu.</li>
                    <li>Nhấn <span class="keycap">F2</span> để đổi tên tệp thành <code>2025-01-15_BaiHoc.txt</code> theo quy tắc ngày-tháng-năm.</li>
                    <li>Nhấn <span class="keycap">Delete</span> để chuyển tệp vào <strong>Recycle Bin</strong>. Mở Recycle Bin, chọn tệp → <strong>Restore</strong> để lấy lại.</li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Quy tắc đặt tên cho người học lập trình:</strong> dùng chữ không dấu, không khoảng trắng, có thể dùng dấu gạch dưới <code>_</code> hoặc gạch ngang <code>-</code>. Ví dụ tốt: <code>ngay15_baitap.js</code>. Ví dụ dễ gây lỗi: <code>Bài tập số 1 (bản cuối).js</code>.</div>

            <h4>2.2 Sao chép, di chuyển và hoàn tác</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <tr><th>Thao tác</th><th>Phím tắt</th><th>Kết quả</th></tr>
                    <tr><td>Sao chép</td><td><span class="keycap">Ctrl</span> + <span class="keycap">C</span></td><td>Tạo bản sao, tệp gốc vẫn còn</td></tr>
                    <tr><td>Cắt (di chuyển)</td><td><span class="keycap">Ctrl</span> + <span class="keycap">X</span></td><td>Chuyển tệp sang vị trí mới</td></tr>
                    <tr><td>Dán</td><td><span class="keycap">Ctrl</span> + <span class="keycap">V</span></td><td>Đặt bản sao vào thư mục đích</td></tr>
                    <tr><td>Hoàn tác</td><td><span class="keycap">Ctrl</span> + <span class="keycap">Z</span></td><td>Hủy thao tác vừa làm</td></tr>
                    <tr><td>Xóa tạm</td><td><span class="keycap">Delete</span></td><td>Đưa vào Recycle Bin (có thể khôi phục)</td></tr>
                    <tr><td>Xóa vĩnh viễn</td><td><span class="keycap">Shift</span> + <span class="keycap">Delete</span></td><td>Xóa hẳn, không qua Recycle Bin</td></tr>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Shift + Delete rất nguy hiểm!</strong> Tệp sẽ biến mất vĩnh viễn, không thể Restore. Chỉ dùng khi bé chắc chắn 100% và đã có bản sao lưu.</div>
        `,
        session3: `
            <h4>3. Vì sao cùng một nội dung lại có nhiều định dạng?</h4>
            <p>Cùng một bức ảnh có thể lưu thành JPG, PNG hoặc BMP. Cùng một bài văn có thể là TXT, DOCX hoặc PDF. Mỗi định dạng là một cách đóng gói dữ liệu với mục đích khác nhau:</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🖼️ Ảnh: JPG vs PNG</strong><br>JPG nén mất một ít chi tiết để dung lượng nhỏ — hợp để chia sẻ. PNG giữ nguyên chất lượng và nền trong suốt — hợp cho logo, hình cần sắc nét.</div>
                <div class="rich-card"><strong>📄 Văn bản: TXT vs DOCX vs PDF</strong><br>TXT nhẹ và mở được ở mọi nơi. DOCX cho bé chỉnh sửa đẹp. PDF khóa bố cục để người khác xem đúng ý bé.</div>
                <div class="rich-card"><strong>🎵 Âm thanh: WAV vs MP3</strong><br>WAV là bản ghi gần như nguyên gốc, rất nặng. MP3 nén lại, nhẹ hơn nhiều nhưng tai người khó nhận ra khác biệt.</div>
                <div class="rich-card"><strong>🎬 Video: MP4 vs MOV</strong><br>MP4 phổ biến trên mọi thiết bị. MOV thường dùng trong dựng phim chuyên nghiệp.</div>
            </div>

            <h4>3.1 Chọn định dạng theo mục đích</h4>
            <ul>
                <li><strong>Gửi bài cho cô giáo:</strong> PDF để bố cục không bị lệch.</li>
                <li><strong>Lưu ảnh kỷ niệm:</strong> JPG nếu chỉ để xem; PNG nếu cần chỉnh sửa nhiều lần.</li>
                <li><strong>Viết code:</strong> tệp <code>.html</code>, <code>.css</code>, <code>.js</code> dạng văn bản thuần, không dùng Word.</li>
                <li><strong>Gửi nhiều tệp:</strong> nén thành <code>.zip</code> để gửi một lần.</li>
                <li><strong>Cài phần mềm:</strong> <code>.exe</code> hoặc <code>.msi</code>, chỉ tải từ nguồn tin cậy.</li>
            </ul>

            <h4>3.2 Tổ chức kho tệp khoa học</h4>
            <p>Một cây thư mục tốt giúp bé tìm lại mọi thứ trong 5 giây. Hãy tham khảo cấu trúc sau:</p>
            <div class="flow-row">
                <div class="flow-item"><b>📁 HocTap</b><br>BaiGiang, BaiTap, DuAn</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>📁 HinhAnh</b><br>AnhLop, AnhGiaDinh</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>📁 GiaiTri</b><br>Nhac, Phim, Game</div>
                <div class="flow-arrow">➡️</div>
                <div class="flow-item"><b>📁 SaoLuu</b><br>Bản sao lưu quan trọng</div>
            </div>
            <div class="ok-box">🎯 <strong>Nguyên tắc vàng:</strong> Mỗi tệp chỉ nên nằm ở <strong>một nơi duy nhất</strong> và có tên nói rõ nội dung. Tránh đặt tên kiểu <code>abc.txt</code>, <code>moi.txt</code>, <code>final2_thucsu.txt</code>.</div>
            <div class="vocab-row">
                <span class="vocab-chip"><b>File</b> tệp tin</span>
                <span class="vocab-chip"><b>Folder</b> thư mục</span>
                <span class="vocab-chip"><b>Extension</b> phần mở rộng</span>
                <span class="vocab-chip"><b>Format</b> định dạng</span>
                <span class="vocab-chip"><b>Properties</b> thuộc tính</span>
                <span class="vocab-chip"><b>Backup</b> sao lưu</span>
            </div>
        `,
        tasks: [
            { id: "t8_1", text: "Bật hiển thị phần mở rộng tệp trong File Explorer, tạo thư mục 'HocTap_Win10' trong Documents và tạo bên trong 3 tệp: BaiHoc.txt, GhiChu.txt, DanhSach.txt." },
            { id: "t8_2", text: "Đổi tên một tệp theo quy tắc '2025-01-15_BaiHoc.txt', mở Properties để ghi lại loại tệp và dung lượng, sau đó xóa tệp vào Recycle Bin rồi Restore lại." },
            { id: "t8_3", text: "Tạo bộ sưu tập 5 tệp thuộc ít nhất 3 định dạng khác nhau (ảnh, văn bản, âm thanh...), lập bảng gồm: tên tệp – định dạng – dung lượng – ứng dụng mở được." }
        ],
        quiz: [
            { q: "Phần mở rộng của tệp cho biết điều gì?", options: ["A. Loại dữ liệu và ứng dụng có thể mở tệp", "B. Tên người tạo", "C. Ngày tạo máy tính", "D. Giá tiền của tệp"], ans: 0, exp: "Phần mở rộng (extension) xác định định dạng dữ liệu và ứng dụng phù hợp để mở." },
            { q: "Tệp nào là văn bản thuần?", options: ["A. BaiHoc.txt", "B. Anh.jpg", "C. Nhac.mp3", "D. Game.exe"], ans: 0, exp: ".txt là định dạng văn bản thuần, mở bằng Notepad." },
            { q: "Định dạng nào phù hợp nhất để gửi bài trình bày giữ nguyên bố cục?", options: ["A. PDF", "B. EXE", "C. MP3", "D. ZIP"], ans: 0, exp: "PDF giữ nguyên bố cục trên mọi máy, phù hợp để gửi tài liệu." },
            { q: "1 GB xấp xỉ bằng bao nhiêu MB?", options: ["A. 10 MB", "B. 100 MB", "C. 1.024 MB", "D. 1.000.000 MB"], ans: 2, exp: "1 GB ≈ 1.024 MB theo hệ nhị phân." },
            { q: "Tệp .exe là gì?", options: ["A. Chương trình có thể chạy/cài đặt trên Windows", "B. Một bức ảnh", "C. Một bài hát", "D. Một trang web"], ans: 0, exp: ".exe là tệp thực thi; cần cẩn thận với tệp .exe từ nguồn lạ." },
            { q: "Muốn xóa tệp nhưng vẫn có thể khôi phục, bé dùng cách nào?", options: ["A. Nhấn Delete để đưa vào Recycle Bin", "B. Nhấn Shift+Delete", "C. Định dạng lại ổ cứng", "D. Rút USB"], ans: 0, exp: "Delete đưa tệp vào Recycle Bin, từ đó có thể Restore." },
            { q: "Phím tắt nào đổi tên tệp/thư mục?", options: ["A. F2", "B. F5", "C. Ctrl+C", "D. Alt+F4"], ans: 0, exp: "F2 cho phép đổi tên tệp hoặc thư mục đang chọn." },
            { q: "Vì sao nên đặt tên tệp không dấu khi học lập trình?", options: ["A. Tránh lỗi đường dẫn và font chữ trong các công cụ lập trình", "B. Để tên dài hơn", "C. Để máy chạy chậm hơn", "D. Không có lý do"], ans: 0, exp: "Tên không dấu giúp tránh lỗi khi công cụ lập trình xử lý đường dẫn." },
            { q: "Định dạng nào hỗ trợ nền trong suốt tốt nhất?", options: ["A. PNG", "B. JPG", "C. MP3", "D. EXE"], ans: 0, exp: "PNG hỗ trợ kênh alpha (nền trong suốt), phù hợp cho logo." },
            { q: "Cách nào giúp gửi nhiều tệp cùng lúc gọn nhất?", options: ["A. Nén thành một tệp .zip", "B. Đổi tất cả thành .exe", "C. In ra giấy", "D. Đổi tên thành một tệp"], ans: 0, exp: "Nén .zip gom nhiều tệp thành một gói nhỏ gọn để chia sẻ." }
        ]
    },

    9: {
        id: 9,
        chapterId: 1,
        chapterTitle: "Chương 1 — Khám phá thế giới máy tính",
        title: "Internet và 5 quy tắc An toàn số cho trẻ em",
        badge: "Hiệp Sĩ An Toàn Mạng",
        desc: "Hiểu Internet – website – trình duyệt hoạt động ra sao, nhận diện website giả và lừa đảo trực tuyến, xây dựng 5 quy tắc an toàn số để tự bảo vệ mình mỗi ngày.",
        session1: `
            <h4>1. Internet — con đường cao tốc của thế giới số</h4>
            <p>Hãy tưởng tượng <strong>Internet</strong> là một mạng lưới đường cao tốc khổng lồ nối hàng tỉ ngôi nhà trên khắp hành tinh. Mỗi ngôi nhà là một chiếc máy tính, điện thoại hoặc máy chủ. Khi bé gõ một địa chỉ web, dữ liệu sẽ chạy qua các con đường này chỉ trong vài phần trăm giây.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🌍 Internet</strong><p>Hạ tầng mạng toàn cầu: cáp quang, vệ tinh, Wi-Fi, 4G/5G. Không có Internet thì không có website, video hay game online.</p></div>
                <div class="rich-card"><strong>🏠 Website</strong><p>Một “ngôi nhà” chứa nội dung (chữ, ảnh, video) đặt trên máy chủ. Mỗi nhà có một địa chỉ riêng gọi là URL.</p></div>
                <div class="rich-card"><strong>🚗 Trình duyệt</strong><p>“Chiếc xe” đưa bé đến ngôi nhà đó. Microsoft Edge, Chrome, Firefox là các trình duyệt.</p></div>
            </div>
            <p>Ở nhà, chiếc <strong>router Wi-Fi</strong> là cánh cổng nối máy tính của bé với Internet. Nhà cung cấp dịch vụ (Viettel, VNPT, FPT…) giống như đơn vị làm đường cao tốc đó.</p>

            <h4>2. Đọc một địa chỉ web (URL) như đọc địa chỉ nhà</h4>
            <p>Mỗi URL có cấu trúc rõ ràng. Ví dụ:</p>
            <div class="flow-row">
                <div class="flow-item"><strong>https://</strong><br><em>Giao thức</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>edu.vn</strong><br><em>Tên miền</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>/bai-hoc/tin-hoc</strong><br><em>Đường dẫn</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thành phần</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>https://</strong></td><td>Kết nối được mã hóa, có ổ khóa 🔒</td><td>https://edu.vn</td></tr>
                        <tr><td><strong>http://</strong></td><td>Không mã hóa — không nên nhập mật khẩu</td><td>http://example.com</td></tr>
                        <tr><td><strong>Tên miền</strong></td><td>Tên “ngôi nhà” trên Internet</td><td>wikipedia.org</td></tr>
                        <tr><td><strong>.vn / .org / .win</strong></td><td>Đuôi tên miền; đuôi lạ cần cảnh giác</td><td>free-iphone.win</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Dấu hiệu an toàn cơ bản:</strong> địa chỉ bắt đầu bằng <strong>https://</strong>, có biểu tượng ổ khóa, tên miền đúng chính tả và không có dấu hiệu lạ.</div>

            <h4>3. Thực hành trên Windows 10</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Microsoft Edge</strong> từ Start Menu hoặc Taskbar.</li>
                    <li>Bấm vào thanh địa chỉ, gõ <code>edu.vn</code> rồi nhấn <strong>Enter</strong>.</li>
                    <li>Quan sát biểu tượng ổ khóa bên trái địa chỉ — đó là dấu hiệu HTTPS.</li>
                    <li>Mở thêm một thẻ mới bằng <span class="keycap">Ctrl</span> + <span class="keycap">T</span> và thử một địa chỉ khác.</li>
                </ol>
            </div>
        `,
        session2: `
            <h4>1. Mật khẩu — chìa khóa của ngôi nhà số</h4>
            <p>Mật khẩu giống như chìa khóa cửa nhà. Nếu đặt chìa khóa dưới tấm thảm, người lạ có thể vào bất cứ lúc nào. Một mật khẩu mạnh cần:</p>
            <ul>
                <li><strong>Dài từ 12 ký tự trở lên</strong> — càng dài càng khó đoán.</li>
                <li><strong>Trộn chữ hoa, chữ thường, số và ký hiệu</strong> như <code>!</code> <code>@</code> <code>#</code>.</li>
                <li><strong>Không chứa thông tin cá nhân</strong>: tên, ngày sinh, số điện thoại, tên trường.</li>
                <li><strong>Mỗi trang một mật khẩu khác nhau</strong> — nếu một trang bị lộ, các trang khác vẫn an toàn.</li>
            </ul>
            <div class="rich-grid">
                <div class="rich-card"><strong>❌ Yếu</strong><p><code>123456</code><br><code>ngaysinh2014</code><br><code>truongcuaem</code></p></div>
                <div class="rich-card"><strong>✅ Mạnh</strong><p><code>7#Lm2@Qp9!vT</code><br><code>CaVoiXanh-Di-hoc_2026</code></p></div>
            </div>
            <div class="note-box">💡 <strong>Mẹo câu mật khẩu:</strong> ghép 4 từ ngẫu nhiên không liên quan, thêm số và ký hiệu: <code>BanhMi + SaoHoa + 42!</code>. Bé dễ nhớ nhưng máy tính rất khó đoán.</div>

            <h4>2. Thông tin cá nhân — không chia sẻ tùy tiện</h4>
            <p>Những thông tin sau chỉ nên chia sẻ với bố mẹ, thầy cô và chỉ khi thật cần thiết:</p>
            <div class="vocab-row">
                <span class="vocab-chip">Họ tên đầy đủ</span>
                <span class="vocab-chip">Địa chỉ nhà</span>
                <span class="vocab-chip">Tên trường, lớp</span>
                <span class="vocab-chip">Số điện thoại</span>
                <span class="vocab-chip">Ảnh thẻ / CCCD</span>
                <span class="vocab-chip">Mã OTP</span>
                <span class="vocab-chip">Mật khẩu</span>
                <span class="vocab-chip">Vị trí đang ở</span>
            </div>
            <div class="warn-box">⚠️ <strong>Mã OTP là bí mật tuyệt đối.</strong> Không ai — kể cả người tự xưng là nhân viên ngân hàng, công an hay người quen — được yêu cầu bé đọc mã OTP. Đọc OTP cho người lạ nghĩa là mở cửa cho họ lấy tiền.</div>

            <h4>3. Nhận diện lừa đảo trực tuyến (Phishing)</h4>
            <p>Kẻ lừa đảo thường đóng vai người tốt để lấy thông tin. Hãy nhớ 5 dấu hiệu vàng:</p>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Quà quá lớn</strong> — trúng iPhone, nhận 10 triệu, “miễn phí 100%”.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Ép thời gian</strong> — “chỉ còn 2 phút”, “làm ngay kẻo mất”.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đòi mật khẩu hoặc OTP</strong> — ngân hàng, trường học thật không bao giờ hỏi mật khẩu qua tin nhắn.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Tên miền lạ</strong> — <code>free-iphone.win</code>, <code>vn-bank-secure.xyz</code>, sai chính tả so với trang thật.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Link và tệp đáng ngờ</strong> — link rút gọn, tệp <code>.exe</code>, <code>.zip</code> từ người lạ.</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>Ví dụ thật trong mô phỏng:</strong> trang “CHÚC MỪNG! BẠN ĐÃ TRÚNG IPHONE 15!” yêu cầu nhập số điện thoại và mật khẩu. Đó là 100% lừa đảo — không có món quà nào miễn phí chỉ vì bé bấm một cái nút.</div>
            <div class="ok-box">✅ <strong>Quy tắc vàng:</strong> Không nhập mật khẩu/OTP vào bất kỳ trang nào mở từ tin nhắn hay quảng cáo. Luôn tự gõ địa chỉ trang chính thức hoặc dùng trang đã lưu.</div>
        `,
        session3: `
            <h4>1. Quy trình 4 bước khi gặp điều bất thường</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>DỪNG</strong><br><em>Không bấm, không nhập</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>SUY NGHĨ</strong><br><em>Điều này có hợp lý?</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>HỎI</strong><br><em>Bố mẹ / thầy cô</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>BÁO</strong><br><em>Nếu đã lỡ bấm</em></div>
            </div>

            <h4>2. Năm quy tắc an toàn số của em</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>1. Bảo vệ mật khẩu</strong><p>Mật khẩu dài, mạnh, mỗi trang một mật khẩu; không chia sẻ cho bạn bè.</p></div>
                <div class="rich-card"><strong>2. Giữ kín thông tin cá nhân</strong><p>Không đăng địa chỉ, số điện thoại, tên trường lên mạng xã hội.</p></div>
                <div class="rich-card"><strong>3. Kiểm tra trước khi tin</strong><p>So sánh 2–3 nguồn; nghi ngờ quà tặng, tin nhắn ép thời gian.</p></div>
                <div class="rich-card"><strong>4. Không gặp người lạ</strong><p>Không đi gặp người quen qua mạng khi chưa có bố mẹ đồng ý.</p></div>
                <div class="rich-card"><strong>5. Báo ngay khi có chuyện</strong><p>Nếu bị đe dọa, bị lừa hoặc thấy điều lạ, nói ngay với người lớn tin cậy.</p></div>
            </div>

            <h4>3. Khi nào chắc chắn phải hỏi người lớn?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Vì sao nguy hiểm?</th><th>Việc cần làm</th></tr></thead>
                    <tbody>
                        <tr><td>Người lạ hỏi địa chỉ nhà, trường học</td><td>Có thể tìm đến bé ngoài đời</td><td>Không trả lời, chặn và báo bố mẹ</td></tr>
                        <tr><td>Popup “Máy bạn bị virus, bấm để quét”</td><td>Dẫn đến trang giả hoặc tải mã độc</td><td>Đóng tab, không bấm, báo người lớn</td></tr>
                        <tr><td>Ai đó xin mã OTP</td><td>Chiếm tài khoản, mất tiền</td><td>Tuyệt đối không đọc, báo ngay</td></tr>
                        <tr><td>Được rủ gửi ảnh riêng tư</td><td>Ảnh có thể bị phát tán</td><td>Từ chối, chặn, kể với bố mẹ</td></tr>
                        <tr><td>Bị bắt nạt trên mạng</td><td>Ảnh hưởng tâm lý</td><td>Lưu bằng chứng, báo người lớn</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Không phải mọi thứ trên Internet đều đúng.</strong> Một bài viết được nhiều lượt thích vẫn có thể sai. Hãy kiểm tra chéo và ưu tiên nguồn chính thức: trường học, cơ quan nhà nước, bách khoa toàn thư.</div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Người lớn tin cậy là “lá chắn” của bé. Hỏi không phải là yếu — hỏi là thông minh.</div>
        `,
        tasks: [
            { id: "t9_1", text: "Mở Microsoft Edge, lần lượt truy cập edu.vn, wikipedia.org và free-iphone.win. Ghi lại 2 dấu hiệu an toàn và 3 dấu hiệu đáng ngờ của các trang này." },
            { id: "t9_2", text: "Tạo 3 mật khẩu mạnh theo công thức 4 từ + số + ký hiệu. Không dùng thông tin thật của em, lưu vào Notepad với tên 'MatKhauManh.txt'." },
            { id: "t9_3", text: "Viết 5 quy tắc an toàn số của riêng em và giải thích cho bố mẹ nghe trong 2 phút." }
        ],
        quiz: [
            { q: "Internet là gì?", options: ["A. Một ứng dụng trong Windows 10", "B. Mạng lưới máy tính toàn cầu kết nối hàng tỉ thiết bị", "C. Một loại ổ cứng", "D. Một trang web duy nhất"], ans: 1, exp: "Internet là hạ tầng mạng toàn cầu; website và ứng dụng chạy trên nền hạ tầng đó." },
            { q: "Trình duyệt web là gì?", options: ["A. Phần mềm giúp mở và hiển thị website", "B. Một loại cáp mạng", "C. Một tệp văn bản", "D. Một loại mật khẩu"], ans: 0, exp: "Microsoft Edge, Chrome, Firefox là trình duyệt — công cụ để xem website." },
            { q: "Địa chỉ bắt đầu bằng https:// cho biết điều gì?", options: ["A. Trang web rất nổi tiếng", "B. Kết nối được mã hóa và có ổ khóa bảo mật", "C. Trang web miễn phí", "D. Trang web của trường học"], ans: 1, exp: "HTTPS mã hóa dữ liệu giữa trình duyệt và máy chủ. Đây là dấu hiệu an toàn cơ bản, nhưng vẫn cần kiểm tra tên miền." },
            { q: "Mật khẩu nào mạnh nhất trong các lựa chọn sau?", options: ["A. 123456", "B. ngaysinh2014", "C. 7#Lm2@Qp9!vT", "D. tenminh"], ans: 2, exp: "Mật khẩu mạnh dài 12+ ký tự, có hoa, thường, số, ký hiệu và không chứa thông tin cá nhân." },
            { q: "Thông tin nào tuyệt đối không được chia sẻ cho người lạ?", options: ["A. Màu yêu thích", "B. Mã OTP và mật khẩu", "C. Tên một bộ phim", "D. Môn học yêu thích"], ans: 1, exp: "OTP và mật khẩu là chìa khóa tài khoản; chia sẻ nghĩa là mất quyền kiểm soát." },
            { q: "Dấu hiệu nào sau đây là điển hình của lừa đảo trực tuyến?", options: ["A. Quà tặng quá lớn, ép thời gian, đòi mật khẩu", "B. Trang web có nhiều hình ảnh", "C. Trang web dùng chữ to", "D. Trang web có màu xanh"], ans: 0, exp: "Quà lớn bất thường + áp lực thời gian + đòi thông tin bí mật là bộ ba của lừa đảo." },
            { q: "Một người lạ nhắn tin hỏi địa chỉ nhà và trường học của em. Em nên làm gì?", options: ["A. Trả lời đầy đủ cho lịch sự", "B. Không trả lời, chặn và báo bố mẹ", "C. Gửi ảnh thẻ học sinh", "D. Hẹn gặp riêng"], ans: 1, exp: "Thông tin vị trí có thể khiến em gặp nguy hiểm ngoài đời. Hãy chặn và báo người lớn." },
            { q: "Nhận được tệp đính kèm .exe từ một người không quen biết, em nên làm gì?", options: ["A. Mở ngay để xem", "B. Không mở, xóa và báo người lớn", "C. Chuyển tiếp cho bạn bè", "D. Đổi tên tệp rồi mở"], ans: 1, exp: "Tệp .exe có thể là mã độc. Không mở tệp từ nguồn lạ, dù đã đổi tên." },
            { q: "Khi trang web hiện “Máy bạn bị virus! Bấm vào đây để quét ngay”, em nên làm gì?", options: ["A. Bấm ngay để sửa máy", "B. Đóng tab, không bấm và báo người lớn", "C. Nhập mật khẩu để quét", "D. Tải thêm phần mềm lạ"], ans: 1, exp: "Đây là chiêu dụ bấm link độc. Hãy đóng tab và nhờ người lớn kiểm tra bằng công cụ thật." },
            { q: "Quy trình 4 bước khi gặp điều bất thường trên mạng là gì?", options: ["A. Bấm thử → tải về → cài đặt → kể lại", "B. Dừng → Suy nghĩ → Hỏi người lớn → Báo nếu đã lỡ bấm", "C. Chia sẻ → đăng công khai → chờ đợi", "D. Tắt máy → quên đi → không nói ai"], ans: 1, exp: "DỪNG – SUY NGHĨ – HỎI – BÁO giúp em không tự xử lý nguy hiểm một mình." }
        ]
    },

    10: {
        id: 10,
        chapterId: 1,
        chapterTitle: "Chương 1 — Khám phá thế giới máy tính",
        title: "Dự án: Bản đồ hệ thống máy tính của em",
        badge: "Bậc Thầy Bản Đồ Máy Tính",
        desc: "Ôn tập toàn bộ Chương 1 bằng dự án thực tế: khám phá máy tính đang dùng, đo thông số thật, vẽ bản đồ 4 lớp hệ thống và thuyết trình 3 phút như một kỹ sư nhí.",
        session1: `
            <h4>1. Bốn lớp của một hệ thống máy tính</h4>
            <p>Một chiếc máy tính giống như một <strong>ngôi nhà thông minh</strong>. Muốn ngôi nhà hoạt động, cần đủ 4 lớp, từ dưới lên:</p>
            <div class="flow-row">
                <div class="flow-item"><strong>Phần cứng</strong><br><em>Nền móng, gạch</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Hệ điều hành</strong><br><em>Điện, nước</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Ứng dụng</strong><br><em>Đồ đạc</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Dữ liệu</strong><br><em>Đồ vật cá nhân</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Lớp</th><th>Vai trò</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Phần cứng</strong></td><td>Phần chạm được: tính toán, lưu trữ, hiển thị</td><td>CPU, RAM, ổ cứng SSD, màn hình, bàn phím</td></tr>
                        <tr><td><strong>Hệ điều hành</strong></td><td>Quản lý phần cứng, tạo môi trường cho ứng dụng</td><td>Windows 10, Linux, macOS, Android</td></tr>
                        <tr><td><strong>Ứng dụng</strong></td><td>Giúp người dùng làm một việc cụ thể</td><td>Notepad, Paint, Calculator, Edge</td></tr>
                        <tr><td><strong>Dữ liệu</strong></td><td>Nội dung được tạo ra và lưu lại</td><td>Tệp .txt, .png, .mp3, thư mục, ảnh</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Nhớ nhanh:</strong> Phần cứng là “cơ thể”, hệ điều hành là “bộ não điều khiển”, ứng dụng là “kỹ năng”, dữ liệu là “ký ức”.</div>

            <h4>2. Vòng lặp IPO nối bốn lớp như thế nào?</h4>
            <p>Khi bé gõ phím, cả bốn lớp phối hợp tức thì:</p>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Input:</strong> bàn phím (phần cứng) nhận phím bấm, hệ điều hành chuyển tín hiệu tới ứng dụng.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Process:</strong> CPU xử lý, RAM giữ dữ liệu tạm, ứng dụng tính toán theo lệnh.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Output:</strong> màn hình hiện chữ, loa phát âm thanh.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Lưu trữ:</strong> nếu bé bấm Save, dữ liệu được ghi xuống ổ cứng thành tệp.</div></div>
            </div>

            <h4>3. Bảng từ vựng 15 thuật ngữ cần thuộc</h4>
            <div class="vocab-row">
                <span class="vocab-chip">CPU — bộ xử lý</span>
                <span class="vocab-chip">RAM — bộ nhớ tạm</span>
                <span class="vocab-chip">SSD/HDD — ổ lưu trữ</span>
                <span class="vocab-chip">Mainboard — bo mạch chủ</span>
                <span class="vocab-chip">PSU — nguồn điện</span>
                <span class="vocab-chip">GPU — xử lý đồ họa</span>
                <span class="vocab-chip">OS — hệ điều hành</span>
                <span class="vocab-chip">Driver — trình điều khiển</span>
                <span class="vocab-chip">Application — ứng dụng</span>
                <span class="vocab-chip">File — tệp tin</span>
                <span class="vocab-chip">Folder — thư mục</span>
                <span class="vocab-chip">Extension — phần mở rộng</span>
                <span class="vocab-chip">Cloud — lưu trữ đám mây</span>
                <span class="vocab-chip">Backup — sao lưu</span>
                <span class="vocab-chip">Network — mạng</span>
            </div>
        `,
        session2: `
            <h4>1. Khám phá máy tính đang dùng</h4>
            <p>Mỗi chiếc máy có một “căn cước công dân” kỹ thuật số. Hãy tìm hiểu máy của bé bằng Windows 10:</p>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Settings</strong> bằng <span class="keycap">Win</span> + <span class="keycap">I</span>.</li>
                    <li>Chọn <strong>System</strong> → <strong>About</strong>.</li>
                    <li>Ghi lại: <strong>Device name</strong> (tên máy), <strong>Processor</strong> (CPU), <strong>Installed RAM</strong>, <strong>Windows edition</strong>.</li>
                    <li>Mở <strong>Task Manager</strong> bằng <span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span>, chuyển sang tab <strong>Performance</strong>.</li>
                    <li>Quan sát CPU, Memory (RAM), Disk đang dùng bao nhiêu phần trăm.</li>
                </ol>
            </div>
            <div class="rich-grid">
                <div class="rich-card"><strong>🖥️ Device name</strong><p>Tên riêng của máy, ví dụ <code>CODER-NHI-PC</code>. Dùng khi cần kết nối hoặc nhờ hỗ trợ.</p></div>
                <div class="rich-card"><strong>🧠 Processor</strong><p>Tên CPU, số nhân và tốc độ. CPU càng mạnh, xử lý càng nhanh.</p></div>
                <div class="rich-card"><strong>💾 Installed RAM</strong><p>Bộ nhớ tạm. 8 GB đủ học tập; 16 GB thoải mái hơn khi mở nhiều ứng dụng.</p></div>
                <div class="rich-card"><strong>🪟 Windows edition</strong><p>Phiên bản Windows: Home hay Pro. Cho biết máy có những tính năng nào.</p></div>
            </div>

            <h4>2. Đọc thông số như một kỹ sư</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Chỉ số</th><th>Bình thường</th><th>Cần chú ý</th></tr></thead>
                    <tbody>
                        <tr><td>CPU</td><td>Dưới 50% khi học bài</td><td>Trên 90% liên tục → có ứng dụng ngốn CPU</td></tr>
                        <tr><td>RAM</td><td>Dưới 70%</td><td>Trên 85% → máy bắt đầu chậm, nên đóng bớt ứng dụng</td></tr>
                        <tr><td>Disk</td><td>Dưới 50%</td><td>100% kéo dài → ổ cứng đang bận, chờ hoặc kiểm tra</td></tr>
                        <tr><td>Ổ C:</td><td>Còn trên 20% trống</td><td>Dưới 10% → Windows không đủ chỗ làm việc</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng nhầm RAM với ổ cứng!</strong> RAM là bàn làm việc (tạm thời, mất khi tắt máy). Ổ cứng là tủ đựng đồ (giữ lại khi tắt máy). Tắt máy thì RAM trống, còn tệp trong ổ cứng vẫn còn.</div>
        `,
        session3: `
            <h4>1. Vẽ bản đồ hệ thống máy tính</h4>
            <p>Bản đồ hệ thống là sơ đồ cho thấy các thành phần của máy và cách chúng kết nối. Một bản đồ tốt cần:</p>
            <ul>
                <li><strong>4 khối lớn</strong> cho 4 lớp: Phần cứng → Hệ điều hành → Ứng dụng → Dữ liệu.</li>
                <li><strong>Mũi tên có nhãn</strong> cho luồng Input → Process → Output.</li>
                <li><strong>Ví dụ thật</strong> lấy từ chính máy bé đang dùng.</li>
                <li><strong>Chú thích ngắn</strong> giải thích vai trò từng khối.</li>
            </ul>
            <div class="flow-row">
                <div class="flow-item"><strong>Bàn phím / Chuột</strong><br><em>Input</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>CPU + RAM</strong><br><em>Process</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Màn hình / Loa</strong><br><em>Output</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Ổ cứng</strong><br><em>Lưu trữ</em></div>
            </div>
            <div class="note-box">💡 <strong>Mẹo trình bày:</strong> Vẽ từ dưới lên theo 4 lớp, dùng 4 màu khác nhau. Ghi tên thật của máy (ví dụ <code>CODER-NHI-PC</code>) để bản đồ mang dấu ấn cá nhân.</div>

            <h4>2. Thuyết trình 3 phút</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Mở đầu (30 giây):</strong> “Đây là bản đồ máy tính của em, gồm 4 lớp: phần cứng, hệ điều hành, ứng dụng và dữ liệu.”</div></div>
                <div class="step"><span class="num">2</span><div><strong>Phần cứng (45 giây):</strong> Kể tên CPU, RAM, ổ cứng của máy và nhiệm vụ từng bộ phận.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Hệ điều hành & ứng dụng (45 giây):</strong> Windows 10 quản lý máy; Notepad, Paint, Edge giúp em làm việc.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Dữ liệu & IPO (45 giây):</strong> Giải thích một thao tác thật: gõ chữ → CPU xử lý → màn hình hiện → lưu thành tệp .txt.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Kết luận (15 giây):</strong> “Bốn lớp phối hợp nhịp nhàng giúp máy tính hoạt động. Hiểu chúng giúp em tự tin làm chủ công nghệ.”</div></div>
            </div>

            <h4>3. Tiêu chí tự đánh giá dự án</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Đạt</th><th>Xuất sắc</th></tr></thead>
                    <tbody>
                        <tr><td>Đủ 4 lớp</td><td>Có đủ 4 khối</td><td>Có ví dụ thật từ máy của em</td></tr>
                        <tr><td>Luồng IPO</td><td>Có mũi tên Input → Output</td><td>Giải thích được bước Process</td></tr>
                        <tr><td>Thuyết trình</td><td>Đủ 3 phút, nói rõ ràng</td><td>Trả lời được 1 câu hỏi của người nghe</td></tr>
                        <tr><td>Từ vựng</td><td>Dùng đúng 10 thuật ngữ</td><td>Dùng đúng 15 thuật ngữ</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Sản phẩm cuối chương:</strong> Một bản đồ hệ thống trên giấy A4 + một bài thuyết trình 3 phút + bảng 15 thuật ngữ. Đây chính là “hành trang” để bước vào Chương 2 — Làm chủ Windows 10.</div>
        `,
        tasks: [
            { id: "t10_1", text: "Mở Settings → System → About, ghi lại Device name, Processor, Installed RAM và Windows edition vào Notepad." },
            { id: "t10_2", text: "Mở Task Manager → Performance, ghi CPU / Memory / Disk đang dùng bao nhiêu % và nhận xét máy đang khỏe hay yếu." },
            { id: "t10_3", text: "Vẽ bản đồ 4 lớp hệ thống máy tính của em trên giấy A4 (có mũi tên IPO và ví dụ thật), sau đó thuyết trình 3 phút cho bố mẹ nghe." }
        ],
        quiz: [
            { q: "Thứ tự 4 lớp của một hệ thống máy tính từ dưới lên là gì?", options: ["A. Dữ liệu → Ứng dụng → Hệ điều hành → Phần cứng", "B. Phần cứng → Hệ điều hành → Ứng dụng → Dữ liệu", "C. Ứng dụng → Phần cứng → Dữ liệu → Hệ điều hành", "D. Hệ điều hành → Dữ liệu → Phần cứng → Ứng dụng"], ans: 1, exp: "Phần cứng là nền, hệ điều hành quản lý phần cứng, ứng dụng chạy trên hệ điều hành và tạo ra dữ liệu." },
            { q: "CPU có nhiệm vụ chính là gì?", options: ["A. Lưu ảnh và video", "B. Xử lý tính toán và thực thi lệnh", "C. Hiển thị hình ảnh", "D. Cấp nguồn điện"], ans: 1, exp: "CPU là bộ xử lý trung tâm — nơi thực hiện các phép tính và lệnh của chương trình." },
            { q: "RAM khác ổ cứng ở điểm nào?", options: ["A. RAM giữ dữ liệu tạm thời và mất khi tắt máy; ổ cứng giữ dữ liệu lâu dài", "B. RAM to hơn ổ cứng", "C. RAM là nơi lưu ảnh, ổ cứng là nơi tính toán", "D. Không có gì khác"], ans: 0, exp: "RAM là bộ nhớ tạm cho công việc đang chạy; ổ cứng lưu tệp bền vững." },
            { q: "Windows 10 thuộc lớp nào trong bản đồ hệ thống?", options: ["A. Phần cứng", "B. Hệ điều hành", "C. Ứng dụng", "D. Dữ liệu"], ans: 1, exp: "Windows 10 là hệ điều hành, đứng giữa phần cứng và ứng dụng." },
            { q: "Notepad và Paint thuộc lớp nào?", options: ["A. Phần cứng", "B. Hệ điều hành", "C. Ứng dụng", "D. Dữ liệu"], ans: 2, exp: "Đây là các ứng dụng giúp người dùng thực hiện một công việc cụ thể." },
            { q: "Tệp BaiHoc.txt và ảnh AnhKyNiem.png thuộc lớp nào?", options: ["A. Phần cứng", "B. Hệ điều hành", "C. Ứng dụng", "D. Dữ liệu"], ans: 3, exp: "Tệp tin là dữ liệu — nội dung được tạo ra và lưu lại." },
            { q: "Khi bé bấm Save trong Notepad, dữ liệu được ghi ở đâu?", options: ["A. Vào CPU", "B. Vào ổ cứng thành tệp", "C. Vào màn hình", "D. Vào bàn phím"], ans: 1, exp: "Save ghi nội dung xuống ổ cứng (SSD/HDD) thành tệp để giữ lại sau khi tắt máy." },
            { q: "Muốn xem tên máy, CPU và RAM trên Windows 10, bé vào đâu?", options: ["A. Settings → System → About", "B. Paint → File", "C. Edge → History", "D. Recycle Bin"], ans: 0, exp: "Settings → System → About hiển thị Device name, Processor, Installed RAM và Windows edition." },
            { q: "Task Manager → Performance dùng để làm gì?", options: ["A. Đổi hình nền", "B. Xem CPU, RAM, Disk đang được dùng bao nhiêu", "C. Tạo thư mục mới", "D. In tài liệu"], ans: 1, exp: "Performance cho biểu đồ tài nguyên thời gian thực, giúp biết máy đang khỏe hay quá tải." },
            { q: "Bản đồ hệ thống máy tính giúp ích gì cho bé?", options: ["A. Hiểu các thành phần liên kết thế nào và giải thích máy hoạt động ra sao", "B. Làm máy chạy nhanh hơn ngay lập tức", "C. Xóa được virus", "D. Tăng dung lượng ổ cứng"], ans: 0, exp: "Bản đồ là công cụ tư duy: giúp nhìn thấy bức tranh tổng thể và giải thích hệ thống rõ ràng." }
        ]
    },
11: {
        id: 11,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Desktop, Start Menu và Thanh Taskbar",
        badge: "Chủ Nhân Desktop",
        desc: "Làm quen ba “khu vực vàng” của Windows 10: màn hình Desktop, Start Menu chứa mọi ứng dụng và thanh Taskbar điều khiển tất cả. Biết ba nơi này là biết cách dùng máy.",
        session1: `
            <h4>1. Desktop — mặt bàn làm việc của em</h4>
            <p>Khi đăng nhập vào Windows 10, thứ đầu tiên bé nhìn thấy là <strong>Desktop</strong> (màn hình nền). Hãy nghĩ Desktop giống như <strong>mặt bàn học</strong>: trên đó có sách vở (biểu tượng), có tấm khăn trải bàn (hình nền) và những khoảng trống để đặt thêm đồ mới.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🖼️ Hình nền (Background)</strong><p>Ảnh phủ toàn màn hình. Đổi bằng nháy phải Desktop → Personalize → Background. Không ảnh hưởng gì tới hoạt động của máy, chỉ để đẹp và dễ chịu.</p></div>
                <div class="rich-card"><strong>📁 Biểu tượng (Icon)</strong><p>Ô nhỏ có hình và chữ. Mỗi biểu tượng là một “cánh cửa”: nháy đúp để mở ứng dụng hoặc thư mục bên trong.</p></div>
                <div class="rich-card"><strong>⬜ Khoảng trống</strong><p>Vùng không có biểu tượng. Đây là nơi an toàn để nháy phải mở menu, tạo thư mục mới hoặc đổi hình nền.</p></div>
            </div>

            <h4>2. Hai loại biểu tượng trên Desktop</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Loại</th><th>Nhìn ra sao?</th><th>Ví dụ</th><th>Nên làm gì</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Biểu tượng hệ thống</strong></td><td>Hình lớn, không có mũi tên nhỏ ở góc</td><td>🖥️ This PC, 🗑️ Recycle Bin, 🌐 Microsoft Edge</td><td>Giữ nguyên, không xóa</td></tr>
                        <tr><td><strong>Lối tắt (Shortcut)</strong></td><td>Góc dưới trái có mũi tên <strong>↗</strong> nhỏ</td><td>Lối tắt tới thư mục HocTap, tới một tệp</td><td>Dùng để mở nhanh; xóa lối tắt không làm mất tệp gốc</td></tr>
                        <tr><td><strong>Thư mục / tệp thật</strong></td><td>Hình thư mục vàng hoặc tệp có đuôi</td><td>📁 BaiTap, 📄 GhiChu.txt</td><td>Xóa là mất thật — cẩn thận!</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>3. Nháy một lần và nháy đúp khác nhau thế nào?</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>Nháy 1 lần</strong><br><em>CHỌN vật</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Nháy 2 lần nhanh</strong><br><em>MỞ vật</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Nháy phải</strong><br><em>MỞ MENU lựa chọn</em></div>
            </div>
            <p>Nếu bé nháy đúp một biểu tượng mà nó chỉ “sáng lên” rồi thôi, nghĩa là hai lần nháy quá chậm. Hãy nháy nhanh hơn, hoặc nháy 1 lần rồi bấm <span class="keycap">Enter</span>.</p>

            <h4>4. Menu nháy phải Desktop — “hộp đồ nghề” của em</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Thu nhỏ tất cả cửa sổ (bấm vạch dọc <strong>Show desktop</strong> ở góc phải cùng Taskbar, hoặc <span class="keycap">Win</span> + <span class="keycap">D</span>).</li>
                    <li><strong>Nháy phải</strong> vào vùng trống trên Desktop.</li>
                    <li>Chọn <strong>New</strong> → <strong>Folder</strong> để tạo thư mục mới, đặt tên <code>BaiTap_Win10</code>.</li>
                    <li>Nháy phải lần nữa → <strong>Refresh</strong> khi cần vẽ lại màn hình.</li>
                    <li>Nháy phải → <strong>Personalize</strong> để đổi hình nền.</li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Giữ Desktop gọn gàng:</strong> mỗi bàn học chỉ nên có 5–10 thứ cần dùng. Nếu có quá nhiều biểu tượng, hãy tạo một thư mục <code>LuuTru</code> và gom bớt vào đó.</div>
        `,
        session2: `
            <h4>1. Start Menu — ngăn kéo chứa mọi ứng dụng</h4>
            <p>Nếu Desktop là mặt bàn, thì <strong>Start Menu</strong> là <strong>ngăn kéo tủ</strong> đựng toàn bộ đồ dùng của máy: ứng dụng, trò chơi, cài đặt, tệp vừa mở. Không cần nhớ ứng dụng nằm ở đâu — chỉ cần mở Start Menu rồi tìm.</p>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Bấm nút <strong>⊞ Start</strong> ở góc trái thanh Taskbar, hoặc nhấn phím <span class="keycap">Win</span> trên bàn phím.</li>
                    <li>Gõ vài chữ cái đầu của ứng dụng (ví dụ gõ <code>not</code> để tìm Notepad).</li>
                    <li>Bấm ứng dụng xuất hiện ở kết quả để mở ngay.</li>
                    <li>Muốn đóng Start Menu mà không mở gì: bấm phím <span class="keycap">Esc</span> hoặc bấm ra vùng trống.</li>
                </ol>
            </div>

            <h4>2. Năm khu vực bên trong Start Menu</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Ô tìm kiếm:</strong> gõ tên ứng dụng, tệp hoặc cài đặt. Đây là cách nhanh nhất, nhanh hơn cả tìm bằng mắt.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Cột trái:</strong> các biểu tượng nhỏ như tài khoản, Documents, Pictures, Settings và nút <strong>Nguồn ⏻</strong> (Sleep / Restart / Shut down).</div></div>
                <div class="step"><span class="num">3</span><div><strong>Danh sách ứng dụng A → Z:</strong> cuộn chuột để xem toàn bộ. Mỗi nhóm chữ cái có một tiêu đề.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Ô ghim (Tiles):</strong> các ô vuông màu tạo hình đẹp, dùng để mở nhanh ứng dụng yêu thích.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Nút tài khoản:</strong> đổi người dùng, khóa máy, đăng xuất.</div></div>
            </div>

            <h4>3. Ghim và bỏ ghim ứng dụng</h4>
            <p>“Ghim” nghĩa là treo ứng dụng ở một nơi cố định để luôn mở được bằng một cú nháy. Có hai nơi ghim:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Muốn ghim vào đâu</th><th>Cách làm</th><th>Bỏ ghim</th></tr></thead>
                    <tbody>
                        <tr><td>Start Menu (ô ghim)</td><td>Nháy phải ứng dụng → <strong>Pin to Start</strong></td><td>Nháy phải → <strong>Unpin from Start</strong></td></tr>
                        <tr><td>Taskbar (thanh dưới cùng)</td><td>Nháy phải ứng dụng → <strong>More</strong> → <strong>Pin to taskbar</strong></td><td>Nháy phải → <strong>Unpin from taskbar</strong></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Mẹo chọn nơi ghim:</strong> ứng dụng dùng hằng ngày (trình duyệt, File Explorer) → ghim Taskbar. Ứng dụng dùng vài lần mỗi tuần (Paint, Calculator) → ghim Start Menu. Còn lại để trong danh sách A → Z.</div>

            <h4>4. Start Menu khác Desktop ở điểm nào?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Desktop</th><th>Start Menu</th></tr></thead>
                    <tbody>
                        <tr><td>Chứa gì</td><td>Những thứ em tự đặt lên</td><td>Toàn bộ ứng dụng có trong máy</td></tr>
                        <tr><td>Mở bằng</td><td>Nháy đúp biểu tượng</td><td>Nút ⊞ hoặc phím Win</td></tr>
                        <tr><td>Tìm kiếm</td><td>Không có</td><td>Có ô tìm kiếm rất mạnh</td></tr>
                        <tr><td>Dùng khi nào</td><td>Mở nhanh đồ hay dùng</td><td>Tìm ứng dụng chưa biết tên chính xác</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session3: `
            <h4>1. Năm vùng của thanh Taskbar</h4>
            <p>Thanh ngang dưới cùng màn hình là <strong>Taskbar</strong> — “bảng điều khiển” của Windows. Hãy đọc nó từ trái sang phải:</p>
            <div class="flow-row">
                <div class="flow-item"><strong>⊞ Start</strong><br><em>Mở ngăn kéo</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>🔍 Tìm kiếm</strong><br><em>Gõ là ra</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>🗔 Task View</strong><br><em>Xem mọi cửa sổ</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>📝 App đang mở</strong><br><em>Chuyển qua lại</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>🔔 Khay hệ thống</strong><br><em>Giờ, âm lượng, mạng</em></div>
            </div>

            <h4>2. Nút ứng dụng trên Taskbar có 3 trạng thái</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Trạng thái</th><th>Dấu hiệu nhìn thấy</th><th>Bấm vào thì sao?</th></tr></thead>
                    <tbody>
                        <tr><td>Chưa mở</td><td>Chỉ có biểu tượng</td><td>Mở ứng dụng</td></tr>
                        <tr><td>Đang mở nhưng bị che</td><td>Có gạch nhỏ dưới biểu tượng</td><td>Đưa cửa sổ lên trên</td></tr>
                        <tr><td>Đang hoạt động</td><td>Nền sáng hơn, gạch dài hơn</td><td>Thu nhỏ cửa sổ xuống Taskbar</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Bí kíp tăng tốc:</strong> nhấn <span class="keycap">Win</span> + số thứ tự (1–9) để mở ứng dụng đang ghim ở vị trí đó trên Taskbar. Ví dụ <span class="keycap">Win</span> + <span class="keycap">1</span> mở ứng dụng đầu tiên.</div>

            <h4>3. Khay hệ thống (System Tray) — góc phải</h4>
            <div class="vocab-row">
                <span class="vocab-chip">🔊 Âm lượng</span>
                <span class="vocab-chip">📶 Wi-Fi / mạng</span>
                <span class="vocab-chip">🔋 Pin (máy tính xách tay)</span>
                <span class="vocab-chip">🕒 Đồng hồ &amp; ngày</span>
                <span class="vocab-chip">🔔 Trung tâm thông báo</span>
                <span class="vocab-chip">⌃ Mũi tên hiện biểu tượng ẩn</span>
                <span class="vocab-chip">🖥️ Show desktop</span>
            </div>
            <p>Bấm vào mũi tên <strong>⌃</strong> để xem các biểu tượng đang chạy ngầm (diệt virus, đồng bộ, Bluetooth). Bấm vào <strong>🔔</strong> để mở trung tâm thông báo và các nút nhanh: Wi-Fi, Bluetooth, chế độ máy bay, độ sáng.</p>

            <h4>4. Thực hành tổng hợp</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Nháy phải Desktop → <strong>New</strong> → <strong>Folder</strong>, đặt tên <code>BaiTap_Win10</code>.</li>
                    <li>Mở <strong>Start Menu</strong>, gõ <code>not</code> rồi mở <strong>Notepad</strong>.</li>
                    <li>Bấm nút <strong>—</strong> để thu nhỏ Notepad, sau đó bấm lại nút Notepad trên Taskbar để mở lên.</li>
                    <li>Bấm vào <strong>🕒 đồng hồ</strong> ở khay hệ thống để xem lịch tháng.</li>
                    <li>Bấm <strong>Show desktop</strong> (vạch dọc sát mép phải Taskbar) để thu nhỏ tất cả cửa sổ trong một cú nháy.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Nhớ nhanh:</strong> Desktop = mặt bàn, Start Menu = ngăn kéo chứa mọi thứ, Taskbar = bảng điều khiển. Ba nơi này phối hợp giúp bé mở bất cứ thứ gì trong 2 cú nháy.</div>
        `,
        tasks: [
            { id: "t11_1", text: "Nháy phải vùng trống Desktop, tạo thư mục mới tên 'BaiTap_Win10', sau đó đổi hình nền bằng Personalize." },
            { id: "t11_2", text: "Mở Start Menu bằng phím Win, tìm Notepad bằng cách gõ 'not', mở nó rồi thu nhỏ và mở lại bằng nút trên Taskbar." },
            { id: "t11_3", text: "Quan sát Taskbar: kể tên 5 vùng của thanh này và chỉ ra biểu tượng đồng hồ, âm lượng, mạng. Ghi lại vào Notepad." }
        ],
        quiz: [
            { q: "Desktop trong Windows 10 là gì?", options: ["A. Màn hình nền đầu tiên khi đăng nhập, chứa biểu tượng và hình nền", "B. Một ứng dụng soạn thảo văn bản", "C. Một loại ổ cứng", "D. Một trang web"], ans: 0, exp: "Desktop là mặt bàn làm việc số: hình nền, biểu tượng và khoảng trống nháy phải." },
            { q: "Muốn MỞ một thư mục trên Desktop, bé làm gì?", options: ["A. Nháy một lần", "B. Nháy đúp chuột", "C. Giữ chuột 5 giây", "D. Bấm phím Space"], ans: 1, exp: "Nháy 1 lần để CHỌN, nháy đúp để MỞ tệp hoặc thư mục." },
            { q: "Biểu tượng có mũi tên nhỏ ↗ ở góc là gì?", options: ["A. Biểu tượng hệ thống không xóa được", "B. Lối tắt (shortcut) — xóa nó không mất dữ liệu gốc", "C. Một loại virus", "D. Thư mục bị khóa"], ans: 1, exp: "Mũi tên ↗ đánh dấu shortcut: chỉ là đường dẫn tới nơi khác." },
            { q: "Nháy phải vùng trống trên Desktop sẽ mở ra gì?", options: ["A. Menu ngữ cảnh với View, Sort by, New, Personalize", "B. Task Manager", "C. Microsoft Word", "D. Màn hình khóa"], ans: 0, exp: "Menu nháy phải là “hộp đồ nghề” cho Desktop: tạo thư mục, sắp xếp, đổi hình nền." },
            { q: "Cách nhanh nhất để mở Start Menu bằng bàn phím là gì?", options: ["A. Nhấn phím Esc", "B. Nhấn phím Win", "C. Nhấn Ctrl + P", "D. Nhấn F12"], ans: 1, exp: "Phím Windows (có logo 4 ô vuông) mở và đóng Start Menu." },
            { q: "Muốn tìm ứng dụng trong Start Menu mà không muốn cuộn chuột, bé làm gì?", options: ["A. Gõ vài chữ cái đầu vào ô tìm kiếm", "B. Bấm Refresh nhiều lần", "C. Tắt máy rồi bật lại", "D. Mở Recycle Bin"], ans: 0, exp: "Gõ vài chữ như 'not' sẽ lọc ra Notepad ngay lập tức." },
            { q: "Ghim ứng dụng vào Taskbar để làm gì?", options: ["A. Xóa ứng dụng khỏi máy", "B. Mở ứng dụng nhanh bằng một cú nháy", "C. Tăng dung lượng ổ cứng", "D. Đổi hình nền"], ans: 1, exp: "Ghim giúp ứng dụng hay dùng luôn nằm sẵn trên Taskbar." },
            { q: "Thanh Taskbar nằm ở đâu trên màn hình?", options: ["A. Phía trên cùng", "B. Chính giữa màn hình", "C. Mép dưới cùng", "D. Bên trong Start Menu"], ans: 2, exp: "Mặc định Taskbar nằm ở mép dưới, chứa Start, ô tìm kiếm, các app đang mở và khay hệ thống." },
            { q: "Khi một ứng dụng đang mở nhưng bị cửa sổ khác che, trên Taskbar có dấu hiệu gì?", options: ["A. Biểu tượng mờ hẳn đi", "B. Có gạch nhỏ dưới biểu tượng", "C. Biểu tượng chuyển sang màu đỏ", "D. Không có dấu hiệu nào"], ans: 1, exp: "Gạch nhỏ dưới biểu tượng cho biết ứng dụng đang chạy nhưng chưa phải cửa sổ trên cùng." },
            { q: "Khay hệ thống ở góc phải Taskbar chứa những gì?", options: ["A. Đồng hồ, âm lượng, mạng, thông báo", "B. Toàn bộ tệp trong máy", "C. Danh sách 63 bài học", "D. Các trò chơi"], ans: 0, exp: "Khay hệ thống gồm đồng hồ, âm lượng, Wi-Fi, pin, mũi tên biểu tượng ẩn và nút Show desktop." }
        ]
    },
12: {
        id: 12,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Quản lý cửa sổ đa nhiệm với Task View",
        badge: "Bậc Thầy Đa Nhiệm",
        desc: "Mở nhiều cửa sổ cùng lúc mà không rối: snap trái/phải, thu nhỏ, chuyển đổi bằng Task View và Alt+Tab, tạo Desktop ảo để tách việc học và việc chơi.",
        session1: `
            <h4>1. Đa nhiệm là gì?</h4>
            <p><strong>Đa nhiệm</strong> (multitasking) là làm nhiều việc cùng lúc trên máy tính. Ví dụ: vừa mở Notepad để chép bài, vừa mở Edge để tra từ mới, vừa mở Calculator để tính điểm. Mỗi ứng dụng chạy trong một <strong>cửa sổ</strong> riêng.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🪟 1 ứng dụng = 1 cửa sổ</strong><p>Windows không xếp chồng các ứng dụng thành một đống — mỗi ứng dụng có khung riêng với thanh tiêu đề riêng.</p></div>
                <div class="rich-card"><strong>✨ Cửa sổ đang hoạt động</strong><p>Chỉ MỘT cửa sổ nhận phím bấm tại một thời điểm. Cửa sổ đó có thanh tiêu đề sáng hơn, các cửa sổ khác mờ đi.</p></div>
                <div class="rich-card"><strong>📚 Giới hạn thực tế</strong><p>Mở 3–4 cửa sổ là đủ. Mở 15 cửa sổ cùng lúc sẽ làm máy chậm, pin tụt nhanh và chính bé bị rối.</p></div>
            </div>

            <h4>2. Ba nút điều khiển ở góc phải thanh tiêu đề</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nút</th><th>Tên</th><th>Tác dụng</th><th>Phím tắt</th></tr></thead>
                    <tbody>
                        <tr><td><strong>—</strong></td><td>Minimize (Thu nhỏ)</td><td>Cửa sổ biến xuống Taskbar, vẫn đang chạy</td><td><span class="keycap">Win</span> + <span class="keycap">↓</span></td></tr>
                        <tr><td><strong>□</strong></td><td>Maximize / Restore</td><td>Phóng to hết màn hình, bấm lần nữa trở lại kích thước cũ</td><td><span class="keycap">Win</span> + <span class="keycap">↑</span></td></tr>
                        <tr><td><strong>✕</strong></td><td>Close (Đóng)</td><td>Tắt hẳn cửa sổ và ứng dụng</td><td><span class="keycap">Alt</span> + <span class="keycap">F4</span></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Thu nhỏ khác Đóng!</strong> Thu nhỏ (—) chỉ giấu cửa sổ xuống Taskbar, dữ liệu vẫn còn. Đóng (✕) thì ứng dụng dừng hẳn — nếu chưa lưu, bài làm có thể mất. Hãy bấm <span class="keycap">Ctrl</span> + <span class="keycap">S</span> trước khi đóng.</div>

            <h4>3. Vì sao cần quản lý cửa sổ?</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Nhìn thấy cả hai thứ cùng lúc:</strong> chép bài từ Edge sang Notepad mà không phải chuyển qua chuyển lại 20 lần.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Không mất dấu việc đang làm:</strong> cửa sổ nào cũng còn trên Taskbar, không bị “biến mất”.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Máy chạy nhanh hơn:</strong> mỗi cửa sổ mở là một phần RAM bị chiếm. Đóng cái không dùng là cách tăng tốc miễn phí.</div></div>
            </div>
        `,
        session2: `
            <h4>1. Snap — chia đôi màn hình trong 1 giây</h4>
            <p><strong>Snap</strong> là tính năng dán cửa sổ vào một nửa màn hình. Có 3 cách làm:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách</th><th>Thao tác</th><th>Kết quả</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Kéo chuột</strong></td><td>Giữ thanh tiêu đề, kéo sát mép trái hoặc mép phải màn hình rồi thả</td><td>Cửa sổ chiếm nửa màn hình</td></tr>
                        <tr><td><strong>Phím tắt</strong></td><td><span class="keycap">Win</span> + <span class="keycap">←</span> hoặc <span class="keycap">Win</span> + <span class="keycap">→</span></td><td>Snap trái / snap phải</td></tr>
                        <tr><td><strong>Bốn góc</strong></td><td><span class="keycap">Win</span> + <span class="keycap">←</span> rồi <span class="keycap">Win</span> + <span class="keycap">↑</span></td><td>Cửa sổ chiếm 1/4 góc trên trái</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Cách học gọn nhất:</strong> Notepad snap TRÁI (chép bài) + Edge snap PHẢI (tra cứu). Hai cửa sổ vừa khít, không chồng lên nhau.</div>

            <h4>2. Task View — nhìn thấy mọi cửa sổ cùng lúc</h4>
            <p>Khi mở 4–5 cửa sổ, bé sẽ quên mất mình đang có gì. <strong>Task View</strong> hiện ra tất cả cửa sổ dưới dạng hình thu nhỏ để chọn lại.</p>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Nhấn <span class="keycap">Win</span> + <span class="keycap">Tab</span> (hoặc bấm nút <strong>🗔 Task View</strong> cạnh ô tìm kiếm trên Taskbar).</li>
                    <li>Quan sát các hình thu nhỏ của mọi cửa sổ đang mở.</li>
                    <li>Bấm vào hình thu nhỏ để chuyển tới cửa sổ đó.</li>
                    <li>Nhấn <span class="keycap">Esc</span> để thoát Task View mà không đổi cửa sổ.</li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Task View còn có Timeline:</strong> kéo xuống dưới để xem những tệp và trang web bé đã mở trước đó (nếu máy có bật tính năng này).</div>

            <h4>3. Desktop ảo — tách không gian làm việc</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>Desktop 1</strong><br><em>Học tập</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Desktop 2</strong><br><em>Giải trí</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Desktop 3</strong><br><em>Dự án</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Muốn làm gì</th><th>Phím tắt</th></tr></thead>
                    <tbody>
                        <tr><td>Tạo Desktop ảo mới</td><td><span class="keycap">Ctrl</span> + <span class="keycap">Win</span> + <span class="keycap">D</span></td></tr>
                        <tr><td>Chuyển sang Desktop ảo bên trái / phải</td><td><span class="keycap">Ctrl</span> + <span class="keycap">Win</span> + <span class="keycap">←</span> / <span class="keycap">→</span></td></tr>
                        <tr><td>Đóng Desktop ảo đang dùng</td><td><span class="keycap">Ctrl</span> + <span class="keycap">Win</span> + <span class="keycap">F4</span></td></tr>
                        <tr><td>Chuyển nhanh giữa các cửa sổ vừa dùng</td><td><span class="keycap">Alt</span> + <span class="keycap">Tab</span></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Desktop ảo không phải “máy khác”.</strong> Vẫn là một máy, một ổ cứng, một tài khoản — chỉ là các nhóm cửa sổ được xếp riêng để bé không bị rối mắt.</div>
        `,
        session3: `
            <h4>1. Quy trình 5 bước làm việc đa nhiệm</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Chuẩn bị:</strong> mở đúng 2–3 ứng dụng cần dùng, không mở thêm cho vui.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Snap:</strong> cửa sổ chính snap trái (nơi bé làm việc), cửa sổ tra cứu snap phải.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Làm việc:</strong> chuyển qua lại bằng <span class="keycap">Alt</span> + <span class="keycap">Tab</span> thay vì bấm chuột nhiều lần.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Lưu:</strong> bấm <span class="keycap">Ctrl</span> + <span class="keycap">S</span> sau mỗi đoạn quan trọng.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Dọn dẹp:</strong> đóng hết cửa sổ không dùng, giữ máy nhẹ và pin lâu.</div></div>
            </div>

            <h4>2. Ba tình huống thực tế — chọn cách làm đúng</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Cách làm tốt nhất</th><th>Vì sao?</th></tr></thead>
                    <tbody>
                        <tr><td>Vừa đọc bài trên Edge vừa chép vào Notepad</td><td>Snap Edge phải + Notepad trái</td><td>Nhìn được cả hai, không phải chuyển qua lại</td></tr>
                        <tr><td>Mở 8 cửa sổ, không biết cái nào là cái nào</td><td>Mở Task View (<span class="keycap">Win</span> + <span class="keycap">Tab</span>)</td><td>Thấy toàn bộ cửa sổ dưới dạng hình thu nhỏ</td></tr>
                        <tr><td>Máy chạy chậm, quạt kêu to</td><td>Đóng bớt cửa sổ không dùng, kiểm tra Task Manager</td><td>Giải phóng RAM và CPU</td></tr>
                        <tr><td>Muốn tách “việc học” và “việc chơi”</td><td>Tạo Desktop ảo (<span class="keycap">Ctrl</span> + <span class="keycap">Win</span> + <span class="keycap">D</span>)</td><td>Không bị lẫn cửa sổ giữa hai việc</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>3. Lỗi thường gặp của người mới đa nhiệm</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>❌ Mở quá nhiều tab</strong><p>20 tab Edge + 5 cửa sổ Notepad. Máy chậm, mắt mỏi, không tìm lại được gì.</p></div>
                <div class="rich-card"><strong>❌ Bấm ✕ khi chưa lưu</strong><p>Bài làm 30 phút biến mất. Luôn <span class="keycap">Ctrl</span> + <span class="keycap">S</span> trước.</p></div>
                <div class="rich-card"><strong>❌ Tưởng thu nhỏ là đã tắt</strong><p>Cửa sổ vẫn chạy ngầm và vẫn chiếm RAM. Muốn tắt hẳn phải bấm ✕.</p></div>
                <div class="rich-card"><strong>❌ Kéo nhầm thanh</strong><p>Kéo phần nội dung thay vì thanh tiêu đề thì cửa sổ không di chuyển. Hãy kéo đúng thanh tiêu đề.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Tiêu chí của một “bậc thầy đa nhiệm”:</strong> mở vừa đủ, snap gọn gàng, chuyển cửa sổ bằng phím tắt, lưu bài thường xuyên và đóng sạch khi xong việc.</div>
        `,
        tasks: [
            { id: "t12_1", text: "Mở Notepad và Calculator, snap Notepad sang nửa TRÁI và Calculator sang nửa PHẢI màn hình, sau đó chụp lại bố cục." },
            { id: "t12_2", text: "Mở thêm File Explorer, thu nhỏ một cửa sổ rồi mở lại bằng nút trên Taskbar. Dùng Alt+Tab để chuyển giữa 3 cửa sổ và ghi lại cảm nhận." },
            { id: "t12_3", text: "Trên máy thật: nhấn Win+Tab để mở Task View, quan sát các cửa sổ, rồi thoát bằng Esc. Giải thích cho bố mẹ nghe Task View dùng để làm gì." }
        ],
        quiz: [
            { q: "Mỗi ứng dụng đang chạy trong Windows 10 nằm ở đâu?", options: ["A. Trong một cửa sổ riêng", "B. Trong ổ D", "C. Trong Recycle Bin", "D. Trong Start Menu"], ans: 0, exp: "Mỗi ứng dụng có một cửa sổ với thanh tiêu đề và 3 nút điều khiển riêng." },
            { q: "Nút — ở góc phải thanh tiêu đề làm gì?", options: ["A. Đóng ứng dụng", "B. Thu nhỏ cửa sổ xuống Taskbar, ứng dụng vẫn chạy", "C. Xóa tệp", "D. Đổi hình nền"], ans: 1, exp: "Minimize chỉ giấu cửa sổ; ứng dụng vẫn đang chạy và vẫn chiếm RAM." },
            { q: "Muốn phóng to cửa sổ hết màn hình, bấm nút nào?", options: ["A. —", "B. ✕", "C. □", "D. ⊞"], ans: 2, exp: "Nút □ là Maximize; bấm lần nữa để trở về kích thước cũ (Restore)." },
            { q: "Snap cửa sổ sang nửa TRÁI bằng phím tắt là gì?", options: ["A. Win + ←", "B. Ctrl + ←", "C. Alt + ←", "D. Shift + ←"], ans: 0, exp: "Win + ← snap trái, Win + → snap phải, Win + ↑ phóng to." },
            { q: "Task View (Win + Tab) dùng để làm gì?", options: ["A. Xóa các cửa sổ đang mở", "B. Xem tất cả cửa sổ dưới dạng hình thu nhỏ và chuyển tới cửa sổ cần", "C. Tắt máy", "D. Đổi mật khẩu"], ans: 1, exp: "Task View là “bản đồ” các cửa sổ đang mở; bấm vào hình thu nhỏ để chuyển tới." },
            { q: "Tổ hợp Alt + Tab dùng để làm gì?", options: ["A. Chuyển nhanh giữa các cửa sổ đang mở", "B. Đóng cửa sổ", "C. In tài liệu", "D. Tạo thư mục"], ans: 0, exp: "Giữ Alt và bấm Tab để đi qua danh sách cửa sổ, thả tay để chọn." },
            { q: "Ctrl + Win + D tạo ra gì?", options: ["A. Một thư mục mới", "B. Một Desktop ảo mới", "C. Một tệp văn bản", "D. Một tài khoản mới"], ans: 1, exp: "Desktop ảo giúp tách nhóm cửa sổ: một cái cho việc học, một cái cho giải trí." },
            { q: "Máy đang chậm vì mở quá nhiều cửa sổ. Bé nên làm gì?", options: ["A. Đóng bớt cửa sổ không dùng", "B. Mở thêm ứng dụng cho nhanh", "C. Rút dây mạng", "D. Đổi hình nền"], ans: 0, exp: "Mỗi cửa sổ chiếm RAM và CPU; đóng bớt là cách giải phóng tài nguyên nhanh nhất." },
            { q: "Trước khi bấm ✕ đóng Notepad, bé nên làm gì?", options: ["A. Bấm Ctrl + S để lưu bài", "B. Bấm Ctrl + P để in", "C. Tắt màn hình", "D. Không cần làm gì"], ans: 0, exp: "Đóng ứng dụng mà chưa lưu có thể mất nội dung. Ctrl + S lưu lại trước." },
            { q: "Snap để hai cửa sổ cạnh nhau đem lại lợi ích gì?", options: ["A. Làm máy nóng hơn", "B. Nhìn được cả hai nội dung cùng lúc mà không phải chuyển qua lại", "C. Xóa dữ liệu trùng", "D. Tăng tốc mạng"], ans: 1, exp: "Đây là lợi ích chính của snap: vừa đọc vừa làm, giảm thao tác chuyển cửa sổ." }
        ]
    },
13: {
        id: 13,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Bí kíp Phím tắt Windows 10 thần tốc",
        badge: "Phù Thủy Phím Tắt",
        desc: "Học 24 phím tắt quan trọng nhất của Windows 10 theo 5 nhóm, hiểu cách đọc tổ hợp phím, luyện phản xạ và biết cách tránh bấm nhầm.",
        session1: `
            <h4>1. Vì sao phím tắt “thần tốc” hơn chuột?</h4>
            <p>Mỗi lần rời tay khỏi bàn phím để cầm chuột, bé mất khoảng 1–2 giây. Làm 100 lần là mất gần 3 phút. <strong>Phím tắt</strong> (keyboard shortcut) cho phép làm việc đó trong 0,3 giây, và tay không phải rời khỏi bàn phím.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>⚡ Nhanh hơn</strong><p>Một tổ hợp phím thay cho 3–4 thao tác chuột.</p></div>
                <div class="rich-card"><strong>🎯 Chính xác hơn</strong><p>Không bị nháy lệch, không mở nhầm nút.</p></div>
                <div class="rich-card"><strong>🧠 Nhớ lâu hơn</strong><p>Mỗi phím tắt gắn với một chữ cái có nghĩa (S = Save, F = Find, C = Copy).</p></div>
            </div>

            <h4>2. Cách đọc một tổ hợp phím</h4>
            <p>Dấu <strong>+</strong> nghĩa là <strong>giữ phím trước rồi mới bấm phím sau</strong>, không phải bấm cùng lúc và cũng không phải bấm dấu cộng.</p>
            <div class="flow-row">
                <div class="flow-item"><strong>Giữ Ctrl</strong><br><em>không thả</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Bấm S</strong><br><em>1 lần</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Thả cả hai</strong><br><em>phím tắt chạy</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phím</th><th>Vị trí</th><th>Tên đầy đủ</th><th>Dùng nhiều trong</th></tr></thead>
                    <tbody>
                        <tr><td><span class="keycap">Win</span></td><td>Hàng dưới, góc trái, có logo 4 ô vuông</td><td>Windows key</td><td>Mở Start, mọi tổ hợp hệ thống</td></tr>
                        <tr><td><span class="keycap">Ctrl</span></td><td>Góc trái dưới, cạnh phím Win</td><td>Control</td><td>Sao chép, lưu, tìm kiếm</td></tr>
                        <tr><td><span class="keycap">Alt</span></td><td>Cạnh phím Ctrl</td><td>Alternate</td><td>Chuyển cửa sổ, đóng cửa sổ</td></tr>
                        <tr><td><span class="keycap">Shift</span></td><td>Trên phím Ctrl, có mũi tên ↑</td><td>Shift</td><td>Gõ chữ hoa, chọn vùng</td></tr>
                        <tr><td><span class="keycap">Tab</span></td><td>Bên trái bàn phím, có 2 mũi tên</td><td>Tab</td><td>Nhảy giữa các ô, chuyển cửa sổ</td></tr>
                        <tr><td><span class="keycap">Esc</span></td><td>Góc trái trên</td><td>Escape</td><td>Thoát, hủy lệnh đang làm</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Mẹo nhớ:</strong> S = <em>Save</em> (lưu), C = <em>Copy</em> (sao chép), X = <em>cut</em> (cắt), V = <em>paste</em> (dán — chữ V giống mũi tên chỉ xuống), F = <em>Find</em> (tìm), Z = hoàn tác (nét vẽ ngoằn ngoèo quay lui).</div>

            <h4>3. Ba lỗi khi mới học phím tắt</h4>
            <div class="warn-box">⚠️ <strong>Lỗi 1:</strong> bấm Ctrl và S cùng lúc thay vì giữ Ctrl trước. Hãy giữ chắc Ctrl, rồi mới bấm S.<br>
            ⚠️ <strong>Lỗi 2:</strong> quên thả tay — giữ Ctrl quá lâu làm các phím sau bị hiểu sai. Bấm xong hãy thả cả hai.<br>
            ⚠️ <strong>Lỗi 3:</strong> bấm phím tắt khi không có cửa sổ nào đang hoạt động, nên không thấy gì xảy ra. Hãy nháy vào cửa sổ cần làm việc trước.</div>
        `,
        session2: `
            <h4>1. Nhóm 1 — Hệ thống & mở nhanh (7 phím)</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phím tắt</th><th>Việc xảy ra</th></tr></thead>
                    <tbody>
                        <tr><td><span class="keycap">Win</span></td><td>Mở / đóng Start Menu</td></tr>
                        <tr><td><span class="keycap">Win</span> + <span class="keycap">I</span></td><td>Mở Settings (cài đặt)</td></tr>
                        <tr><td><span class="keycap">Win</span> + <span class="keycap">E</span></td><td>Mở File Explorer (E = Explorer)</td></tr>
                        <tr><td><span class="keycap">Win</span> + <span class="keycap">D</span></td><td>Hiện Desktop / thu nhỏ tất cả cửa sổ</td></tr>
                        <tr><td><span class="keycap">Win</span> + <span class="keycap">L</span></td><td>Khóa máy (L = Lock)</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span></td><td>Mở Task Manager ngay lập tức</td></tr>
                        <tr><td><span class="keycap">Alt</span> + <span class="keycap">F4</span></td><td>Đóng cửa sổ đang hoạt động</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Nhóm 2 — Quản lý cửa sổ (6 phím)</h4>
            <div class="vocab-row">
                <span class="vocab-chip">Win + ↑ — phóng to</span>
                <span class="vocab-chip">Win + ↓ — thu nhỏ / khôi phục</span>
                <span class="vocab-chip">Win + ← — snap trái</span>
                <span class="vocab-chip">Win + → — snap phải</span>
                <span class="vocab-chip">Alt + Tab — chuyển cửa sổ</span>
                <span class="vocab-chip">Win + Tab — Task View</span>
            </div>

            <h4>3. Nhóm 3 — Tệp &amp; soạn thảo (9 phím)</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phím tắt</th><th>Việc xảy ra</th><th>Ghi nhớ</th></tr></thead>
                    <tbody>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">C</span></td><td>Sao chép vùng đã chọn</td><td>C = Copy</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">X</span></td><td>Cắt vùng đã chọn</td><td>X như cái kéo</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">V</span></td><td>Dán nội dung vừa sao chép</td><td>V như mũi tên dán xuống</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">Z</span></td><td>Hoàn tác (undo) bước vừa làm</td><td>Z = quay lui</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">Y</span></td><td>Làm lại (redo) bước vừa hoàn tác</td><td>Y = đi tiếp</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">A</span></td><td>Chọn tất cả (All)</td><td>A = All</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">S</span></td><td>Lưu (Save)</td><td>S = Save</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">F</span></td><td>Tìm chữ trong trang hoặc tệp</td><td>F = Find</td></tr>
                        <tr><td><span class="keycap">F2</span></td><td>Đổi tên tệp / thư mục đang chọn</td><td>F2 = Rename</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>4. Nhóm 4 — Trình duyệt Edge (5 phím)</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phím tắt</th><th>Việc xảy ra</th></tr></thead>
                    <tbody>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">T</span></td><td>Mở thẻ (tab) mới</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">W</span></td><td>Đóng thẻ đang mở</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">T</span></td><td>Mở lại thẻ vừa đóng (cứu hộ!)</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">L</span></td><td>Chọn thanh địa chỉ để gõ URL</td></tr>
                        <tr><td><span class="keycap">F5</span></td><td>Tải lại trang (Refresh)</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>5. Nhóm 5 — Chụp màn hình (3 phím)</h4>
            <div class="vocab-row">
                <span class="vocab-chip">PrtSc — chép màn hình vào clipboard</span>
                <span class="vocab-chip">Win + PrtSc — lưu ảnh vào Pictures</span>
                <span class="vocab-chip">Win + Shift + S — cắt vùng màn hình</span>
            </div>
            <div class="ok-box">✅ <strong>Chỉ cần 5 phím để học tốt:</strong> <span class="keycap">Ctrl</span>+<span class="keycap">S</span>, <span class="keycap">Ctrl</span>+<span class="keycap">C</span>, <span class="keycap">Ctrl</span>+<span class="keycap">V</span>, <span class="keycap">Alt</span>+<span class="keycap">Tab</span> và <span class="keycap">Win</span>+<span class="keycap">Tab</span>. Thuộc 5 phím này là đã nhanh hơn 80% người dùng thông thường.</div>
        `,
        session3: `
            <h4>1. Lộ trình 7 ngày luyện phím tắt</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Ngày 1–2:</strong> chỉ luyện <span class="keycap">Ctrl</span>+<span class="keycap">S</span> và <span class="keycap">Ctrl</span>+<span class="keycap">Z</span>. Lưu và hoàn tác mọi lúc.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Ngày 3–4:</strong> thêm bộ ba sao chép: <span class="keycap">Ctrl</span>+<span class="keycap">C</span>, <span class="keycap">Ctrl</span>+<span class="keycap">X</span>, <span class="keycap">Ctrl</span>+<span class="keycap">V</span>.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Ngày 5:</strong> luyện chuyển cửa sổ: <span class="keycap">Alt</span>+<span class="keycap">Tab</span> và snap bằng <span class="keycap">Win</span>+<span class="keycap">←</span>/<span class="keycap">→</span>.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Ngày 6:</strong> luyện mở nhanh: <span class="keycap">Win</span>+<span class="keycap">E</span>, <span class="keycap">Win</span>+<span class="keycap">I</span>, <span class="keycap">Ctrl</span>+<span class="keycap">Shift</span>+<span class="keycap">Esc</span>.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Ngày 7:</strong> thi “thần tốc”: nhờ bố mẹ đọc tên hành động, bé bấm phím tắt trong 2 giây.</div></div>
            </div>
            <div class="note-box">💡 <strong>Ghi nhớ bằng tay:</strong> viết 5 phím tắt đang luyện lên giấy nhớ dán cạnh màn hình. Não nhớ qua mắt rất tốt trong 3 ngày đầu.</div>

            <h4>2. Bấm nhầm — cách xử lý an toàn</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nếu lỡ bấm…</th><th>Chuyện gì xảy ra</th><th>Cách xử lý</th></tr></thead>
                    <tbody>
                        <tr><td><span class="keycap">Alt</span> + <span class="keycap">F4</span></td><td>Đóng cửa sổ đang làm việc</td><td>Bấm <span class="keycap">Ctrl</span>+<span class="keycap">Z</span> hoặc mở lại; nếu chưa lưu thì Notepad sẽ hỏi có lưu không</td></tr>
                        <tr><td><span class="keycap">Win</span> + <span class="keycap">L</span></td><td>Khóa máy, phải nhập PIN lại</td><td>Nhập PIN <code>1234</code> (trong mô phỏng) để vào lại</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">Alt</span> + <span class="keycap">Del</span></td><td>Màn hình bảo mật của Windows</td><td>Bấm <span class="keycap">Esc</span> để quay lại</td></tr>
                        <tr><td><span class="keycap">Win</span> + <span class="keycap">D</span></td><td>Tất cả cửa sổ biến mất</td><td>Bấm lại <span class="keycap">Win</span>+<span class="keycap">D</span> — cửa sổ hiện lại, không mất gì</td></tr>
                        <tr><td><span class="keycap">Ctrl</span> + <span class="keycap">W</span></td><td>Đóng thẻ trình duyệt</td><td>Bấm <span class="keycap">Ctrl</span>+<span class="keycap">Shift</span>+<span class="keycap">T</span> để mở lại thẻ vừa đóng</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Tuyệt đối không bấm:</strong> <span class="keycap">Shift</span> + <span class="keycap">Delete</span> khi chưa chắc chắn — tổ hợp này xóa vĩnh viễn, <strong>không</strong> vào Recycle Bin. Còn <span class="keycap">Alt</span> + <span class="keycap">F4</span> khi đang ở Desktop sẽ mở hộp thoại tắt máy: bấm <span class="keycap">Esc</span> để hủy.</div>

            <h4>3. Bài tự kiểm tra</h4>
            <p>Che cột phím tắt, đọc tên hành động rồi tự nhớ phím:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Hành động</th><th>Phím tắt</th></tr></thead>
                    <tbody>
                        <tr><td>Lưu bài</td><td><span class="keycap">Ctrl</span> + <span class="keycap">S</span></td></tr>
                        <tr><td>Mở File Explorer</td><td><span class="keycap">Win</span> + <span class="keycap">E</span></td></tr>
                        <tr><td>Mở Task Manager</td><td><span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span></td></tr>
                        <tr><td>Snap cửa sổ sang phải</td><td><span class="keycap">Win</span> + <span class="keycap">→</span></td></tr>
                        <tr><td>Mở lại thẻ vừa đóng</td><td><span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">T</span></td></tr>
                        <tr><td>Đổi tên tệp</td><td><span class="keycap">F2</span></td></tr>
                        <tr><td>Chụp một vùng màn hình</td><td><span class="keycap">Win</span> + <span class="keycap">Shift</span> + <span class="keycap">S</span></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Phím tắt không phải “mẹo của dân chuyên”. Đó là cách làm việc chuẩn của Windows 10. Thuộc 10 phím tắt là bé đã tiết kiệm hàng giờ mỗi tuần.</div>
        `,
        tasks: [
            { id: "t13_1", text: "Mở Notepad, gõ một đoạn 30 chữ rồi bấm Ctrl+S để lưu. Sau đó bấm Ctrl+Z để hoàn tác và Ctrl+Y để làm lại." },
            { id: "t13_2", text: "Dùng phím tắt thay chuột: Win+E mở File Explorer, Win+I mở Settings, Ctrl+Shift+Esc mở Task Manager. Ghi lại phím nào mở được nhanh nhất." },
            { id: "t13_3", text: "Nhờ bố mẹ đọc 10 hành động, em bấm phím tắt tương ứng trong 2 giây. Ghi lại số phím đúng và luyện lại những phím còn sai." }
        ],
        quiz: [
            { q: "Dấu + trong 'Ctrl + S' có nghĩa là gì?", options: ["A. Bấm phím cộng trên bàn phím", "B. Giữ phím Ctrl rồi bấm phím S", "C. Bấm Ctrl sau đó bấm S thật chậm", "D. Bấm cả hai phím cùng một lúc"], ans: 1, exp: "Giữ phím đứng trước, bấm phím sau, rồi thả cả hai." },
            { q: "Phím tắt để lưu tài liệu là gì?", options: ["A. Ctrl + P", "B. Ctrl + S", "C. Ctrl + L", "D. Ctrl + F"], ans: 1, exp: "S = Save. Đây là phím tắt quan trọng nhất, nên luyện thành phản xạ." },
            { q: "Win + E mở ứng dụng gì?", options: ["A. Microsoft Edge", "B. File Explorer", "C. Excel", "D. Task Manager"], ans: 1, exp: "E = Explorer. Mở nhanh cửa sổ tệp và thư mục." },
            { q: "Tổ hợp nào mở Task Manager ngay lập tức?", options: ["A. Ctrl + Shift + Esc", "B. Win + T", "C. Alt + F4", "D. Ctrl + Alt + S"], ans: 0, exp: "Ctrl + Shift + Esc mở Task Manager; Ctrl+Alt+Del mở màn hình bảo mật có nhiều lựa chọn hơn." },
            { q: "Ctrl + Z dùng để làm gì?", options: ["A. Xóa vĩnh viễn", "B. Hoàn tác bước vừa làm", "C. Tô màu chữ", "D. Mở trang mới"], ans: 1, exp: "Z là hoàn tác (undo); Ctrl + Y là làm lại (redo)." },
            { q: "Muốn chuyển nhanh giữa các cửa sổ đang mở, bấm gì?", options: ["A. Alt + Tab", "B. Ctrl + Tab", "C. Win + F", "D. Shift + Tab"], ans: 0, exp: "Giữ Alt và bấm Tab để đi qua danh sách cửa sổ." },
            { q: "Phím nào dùng để đổi tên tệp đang chọn?", options: ["A. F1", "B. F2", "C. F5", "D. F12"], ans: 1, exp: "F2 mở chế độ đổi tên ngay trên tên tệp." },
            { q: "Ctrl + Shift + T dùng khi nào?", options: ["A. Lỡ đóng một thẻ trình duyệt và muốn mở lại", "B. Tắt máy", "C. Đổi hình nền", "D. Tạo thư mục"], ans: 0, exp: "Đây là phím tắt “cứu hộ” trong Edge: mở lại thẻ vừa đóng." },
            { q: "Tổ hợp Win + Shift + S cho phép làm gì?", options: ["A. Lưu tệp văn bản", "B. Cắt một vùng màn hình để chụp ảnh", "C. Đổi mật khẩu", "D. Mở Task Manager"], ans: 1, exp: "Đây là công cụ Snipping: kéo chọn vùng cần chụp, ảnh được sao chép vào clipboard." },
            { q: "Vì sao cần thận trọng với Shift + Delete?", options: ["A. Vì nó xóa vĩnh viễn, không vào Recycle Bin", "B. Vì nó tắt máy", "C. Vì nó đổi hình nền", "D. Vì nó in tài liệu"], ans: 0, exp: "Shift + Delete bỏ qua Recycle Bin — gần như không khôi phục được bằng cách thông thường." }
        ]
    },
14: {
        id: 14,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "File Explorer & Bí Ẩn Phần Mở Rộng Tệp (.ext)",
        badge: "Thám Tử Đuôi Tệp",
        desc: "Mở File Explorer như một thám tử: đọc thanh địa chỉ, bật hiển thị phần mở rộng, đoán đúng loại dữ liệu từ đuôi tệp và nhận diện tệp nguy hiểm trước khi mở.",
        session1: `
            <h4>1. File Explorer là “tủ hồ sơ” của máy tính</h4>
            <p>Mỗi bức ảnh, bài văn, bài hát trong máy đều là một <strong>tệp</strong>. Tất cả tệp được cất trong các <strong>thư mục</strong>. <strong>File Explorer</strong> là ứng dụng giúp bé nhìn thấy, mở, sắp xếp và dọn dẹp tủ hồ sơ đó.</p>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở File Explorer bằng <span class="keycap">Win</span> + <span class="keycap">E</span> hoặc nháy đúp biểu tượng <strong>This PC</strong> trên Desktop.</li>
                    <li>Quan sát 5 khu vực của cửa sổ (bảng dưới đây).</li>
                    <li>Bấm <strong>Documents</strong> ở cột trái để mở thư mục tài liệu.</li>
                    <li>Nháy đúp một thư mục bất kỳ để “đi vào” nó, bấm mũi tên <strong>←</strong> ở góc trái để quay lại.</li>
                </ol>
            </div>

            <h4>2. Năm khu vực của cửa sổ File Explorer</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Khu vực</th><th>Nằm ở đâu</th><th>Chức năng</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Thanh công cụ</strong></td><td>Hàng trên cùng</td><td>New folder, Copy, Cut, Paste, Sort, Properties, Delete</td></tr>
                        <tr><td><strong>Thanh địa chỉ</strong></td><td>Dưới thanh công cụ</td><td>Hiện đường dẫn hiện tại: <code>This PC › Documents › HocTap</code></td></tr>
                        <tr><td><strong>Ngăn điều hướng</strong></td><td>Cột trái</td><td>Quick access + This PC + các ổ đĩa</td></tr>
                        <tr><td><strong>Khung tệp</strong></td><td>Giữa, rộng nhất</td><td>Hiện các thư mục và tệp bên trong</td></tr>
                        <tr><td><strong>Thanh trạng thái</strong></td><td>Dưới cùng</td><td>Đếm số mục, báo Extensions ON/OFF</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Nhai một lần = CHỌN, nháy đúp = MỞ.</strong> Chọn tệp rồi mới bấm Copy / Delete / Properties. Bấm Delete khi chưa chọn gì thì chỉ hiện thông báo nhắc nhở.</div>

            <h4>3. This PC, ổ đĩa và đường dẫn</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>This PC</strong><br><em>Cả máy</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Local Disk (C:)</strong><br><em>Ổ hệ thống</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Users</strong><br><em>Người dùng</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Documents</strong><br><em>Tài liệu</em></div>
            </div>
            <p>Chuỗi này gọi là <strong>đường dẫn</strong> (path). Mỗi dấu <code>\\</code> là một bậc đi xuống trong cây thư mục. Bé chỉ cần đọc đường dẫn là biết mình đang đứng ở đâu.</p>
        `,
        session2: `
            <h4>1. Phần mở rộng tệp (.ext) là “nhãn dán” loại dữ liệu</h4>
            <p>Tên tệp có hai phần: <strong>tên</strong> + dấu chấm + <strong>phần mở rộng</strong>. Ví dụ <code>BaiViet.txt</code>: tên là <em>BaiViet</em>, phần mở rộng là <em>.txt</em>.</p>
            <p>Phần mở rộng cho Windows biết <strong>tệp này thuộc loại dữ liệu gì</strong> và <strong>nên mở bằng ứng dụng nào</strong>. Đổi đuôi tệp không làm thay đổi nội dung bên trong — nó chỉ đổi cách máy tính hiểu tệp đó.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Đuôi</th><th>Loại dữ liệu</th><th>Ứng dụng mở</th></tr></thead>
                    <tbody>
                        <tr><td><code>.txt</code></td><td>Văn bản thuần</td><td>Notepad</td></tr>
                        <tr><td><code>.docx</code></td><td>Văn bản có định dạng</td><td>Microsoft Word (hoặc WordPad)</td></tr>
                        <tr><td><code>.pdf</code></td><td>Tài liệu không sửa được</td><td>Microsoft Edge</td></tr>
                        <tr><td><code>.png / .jpg</code></td><td>Hình ảnh</td><td>Photos, Paint</td></tr>
                        <tr><td><code>.mp3</code></td><td>Âm thanh</td><td>Groove Music</td></tr>
                        <tr><td><code>.mp4</code></td><td>Video</td><td>Movies &amp; TV</td></tr>
                        <tr><td><code>.zip</code></td><td>Tệp nén (chứa nhiều tệp)</td><td>Windows giải nén sẵn</td></tr>
                        <tr><td><code>.exe</code></td><td>Chương trình chạy được</td><td>Phải cẩn thận!</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Bật hiển thị phần mở rộng — việc đầu tiên nên làm</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở File Explorer (<span class="keycap">Win</span> + <span class="keycap">E</span>).</li>
                    <li>Bấm <strong>View</strong> trên thanh trên cùng, rồi tích <strong>File name extensions</strong>.</li>
                    <li>Quan sát: <code>BaiViet.txt</code> hiện rõ đuôi <code>.txt</code>, không còn bị giấu thành <code>BaiViet</code>.</li>
                    <li>Trong bài giả lập, nút này là <strong>👁 Extensions: OFF / ON</strong> trên thanh công cụ.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Vì sao phải bật?</strong> Khi đuôi bị giấu, một tệp tên <code>AnhDep.jpg.exe</code> chỉ hiện là <code>AnhDep.jpg</code> — trông như ảnh nhưng thực ra là chương trình có thể gài mã độc. Bật hiển thị đuôi là “mở mắt” cho bé.</div>

            <h4>3. Ba dấu hiệu tệp nguy hiểm</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Hai đuôi liền nhau:</strong> <code>giaythiep.png.exe</code> — đuôi cuối cùng (.exe) mới là đuôi thật.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đuôi chạy được từ nguồn lạ:</strong> <code>.exe</code>, <code>.bat</code>, <code>.cmd</code>, <code>.scr</code> — không mở, không bấm “Run”.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Tên dụ dỗ:</strong> <code>TrungThuong.exe</code>, <code>MoTaKhoaHoc.exe</code> gửi qua tin nhắn từ người không quen.</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>Windows sẽ cảnh báo</strong> “Windows protected your PC” khi bé mở một tệp <code>.exe</code> lạ. Đây là lời nhắc quan trọng: hãy dừng lại và hỏi người lớn, không bấm “More info → Run anyway” khi chưa được phép.</div>
        `,
        session3: `
            <h4>1. Properties — xem “lý lịch” của tệp</h4>
            <p>Nháy phải tệp → <strong>Properties</strong> để biết:</p>
            <div class="vocab-row">
                <span class="vocab-chip">Name — tên tệp</span>
                <span class="vocab-chip">Type — loại dữ liệu</span>
                <span class="vocab-chip">Location — thư mục chứa</span>
                <span class="vocab-chip">Size — dung lượng</span>
                <span class="vocab-chip">Modified — lần sửa cuối</span>
                <span class="vocab-chip">Extension — phần mở rộng</span>
            </div>
            <div class="note-box">💡 <strong>Đọc dung lượng:</strong> 1 KB ≈ một đoạn văn ngắn, 1 MB ≈ một bức ảnh, 1 GB ≈ một bộ phim ngắn. Một tệp ảnh “500 MB” gần như chắc chắn không phải ảnh bình thường.</div>

            <h4>2. Sắp xếp để tìm nhanh</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Kiểu sắp xếp</th><th>Dùng khi nào</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Name</strong></td><td>Tìm theo tên đã biết</td></tr>
                        <tr><td><strong>Date modified</strong></td><td>Tìm bài vừa làm, tệp mới sửa</td></tr>
                        <tr><td><strong>Type</strong></td><td>Gom ảnh riêng, văn bản riêng</td></tr>
                        <tr><td><strong>Size</strong></td><td>Tìm tệp nặng để dọn bớt</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>3. Quy trình 4 bước trước khi mở bất kỳ tệp lạ</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>Nhìn đuôi</strong><br><em>.exe? dừng</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Xem Properties</strong><br><em>loại, dung lượng</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Hỏi nguồn</strong><br><em>ai gửi, có quen?</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Hỏi người lớn</strong><br><em>nếu còn nghi</em></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> File Explorer không chỉ để “mở tệp”. Nó là nơi bé kiểm tra tệp trước khi mở. Đọc đuôi tệp là kỹ năng an toàn số quan trọng nhất trong Chương 2.</div>
        `,
        tasks: [
            { id: "t14_1", text: "Mở File Explorer bằng Win + E, bật hiển thị phần mở rộng, rồi ghi lại 5 tệp trong Documents kèm đuôi của từng tệp." },
            { id: "t14_2", text: "Mở Properties của một tệp bất kỳ, ghi lại Name, Type, Location, Size. Nhận xét dung lượng lớn hay nhỏ và giải thích đuôi tệp cho bố mẹ nghe." },
            { id: "t14_3", text: "Sắp xếp thư mục Documents theo Type rồi theo Date modified. Ghi lại sự khác nhau giữa hai cách sắp xếp và cách nào hữu ích hơn cho em." }
        ],
        quiz: [
            { q: "File Explorer dùng để làm gì?", options: ["A. Soạn thảo văn bản", "B. Xem, mở và quản lý tệp, thư mục trong máy", "C. Lướt web", "D. Chơi nhạc"], ans: 1, exp: "File Explorer là công cụ quản lý tệp: xem, mở, sao chép, đổi tên, xóa." },
            { q: "Tệp BaiViet.txt có phần mở rộng là gì?", options: ["A. BaiViet", "B. .txt", "C. Bai", "D. txt.BaiViet"], ans: 1, exp: "Phần sau dấu chấm cuối cùng là phần mở rộng: .txt (văn bản thuần)." },
            { q: "Phần mở rộng tệp cho Windows biết điều gì?", options: ["A. Tệp nặng bao nhiêu", "B. Loại dữ liệu và ứng dụng nên dùng để mở", "C. Ai là người tạo tệp", "D. Tệp nằm ở ổ nào"], ans: 1, exp: "Đuôi tệp quyết định Windows gán ứng dụng mặc định để mở tệp đó." },
            { q: "Muốn thấy đuôi tệp trong File Explorer, bé làm gì?", options: ["A. Bấm View → tích File name extensions", "B. Bấm Delete", "C. Đổi hình nền", "D. Mở Task Manager"], ans: 0, exp: "Mặc định Windows giấu đuôi tệp; bật File name extensions để nhìn thấy." },
            { q: "Tệp nào sau đây cần cảnh giác nhất khi nhận từ người lạ?", options: ["A. GhiChu.txt", "B. AnhDep.jpg", "C. BaiTap.pdf", "D. QuaTang.exe"], ans: 3, exp: ".exe là chương trình chạy được, có thể gài mã độc. Không mở tệp .exe từ nguồn lạ." },
            { q: "Tệp có tên 'giaythiep.png.exe' thực chất là gì?", options: ["A. Một tệp ảnh", "B. Một chương trình (.exe) đang giả làm ảnh", "C. Một tệp văn bản", "D. Một thư mục"], ans: 1, exp: "Đuôi cuối cùng mới quyết định loại tệp. Đây là chiêu đánh lừa phổ biến." },
            { q: "Properties của tệp cho biết những thông tin gì?", options: ["A. Name, Type, Location, Size", "B. Mật khẩu Wi-Fi", "C. Lịch sử duyệt web", "D. Danh sách bạn bè"], ans: 0, exp: "Properties là “lý lịch” tệp: tên, loại, nơi lưu, dung lượng, ngày sửa." },
            { q: "Đổi đuôi tệp từ .png sang .txt thì điều gì xảy ra?", options: ["A. Ảnh biến thành văn bản thật", "B. Chỉ đổi cách Windows hiểu tệp, nội dung bên trong không đổi", "C. Tệp bị xóa", "D. Ảnh nét hơn"], ans: 1, exp: "Đuôi chỉ là nhãn; đổi nhãn không chuyển đổi dữ liệu thật bên trong." },
            { q: "Một tệp ảnh có dung lượng 500 MB thường cho thấy điều gì?", options: ["A. Đó là ảnh chất lượng rất cao, bình thường", "B. Có gì đó bất thường — cần kiểm tra lại nguồn tệp", "C. Ảnh rất cũ", "D. Ảnh chụp bằng điện thoại"], ans: 1, exp: "Ảnh thông thường chỉ vài MB. Dung lượng quá lớn là dấu hiệu cần kiểm tra." },
            { q: "Phép so sánh nào đúng giữa This PC và Documents?", options: ["A. Documents nằm bên trong This PC", "B. This PC nằm trong Documents", "C. Hai thư mục hoàn toàn không liên quan", "D. Documents là một ổ đĩa"], ans: 0, exp: "This PC là cấp cao nhất; bên trong có các ổ đĩa, và Documents là một thư mục người dùng." }
        ]
    },
15: {
        id: 15,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Tạo và Tổ chức Cây thư mục khoa học",
        badge: "Kiến Trúc Sư Thư Mục",
        desc: "Hiểu cây thư mục và đường dẫn, biết quy tắc đặt tên, tự xây một cây thư mục học tập 3 cấp gọn gàng và tìm lại tệp chỉ trong vài giây.",
        session1: `
            <h4>1. Thư mục là gì?</h4>
            <p><strong>Thư mục</strong> (folder) là chiếc hộp dùng để đựng tệp và đựng cả những chiếc hộp nhỏ hơn. Nhờ vậy, hàng nghìn tệp trong máy không bị đổ đống trên Desktop mà được xếp theo từng nhóm rõ ràng.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>📁 Thư mục</strong><p>Đựng tệp hoặc thư mục con. Không có kích thước cố định.</p></div>
                <div class="rich-card"><strong>📄 Tệp</strong><p>Chứa nội dung thật: chữ, ảnh, âm thanh. Có đuôi như .txt, .png.</p></div>
                <div class="rich-card"><strong>🗂️ Ổ đĩa</strong><p>Cấp cao nhất: C:, D:. Bên trong ổ C: có Users, Windows, Program Files.</p></div>
            </div>

            <h4>2. Cây thư mục — hình dung như cái cây</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>This PC</strong><br><em>Gốc</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Local Disk (C:)</strong><br><em>Thân</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Users › Documents</strong><br><em>Cành</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>BaiViet.txt</strong><br><em>Lá</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Khái niệm</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Thư mục cha</strong></td><td>Hộp chứa thư mục hiện tại</td><td>HocTap là cha của TinHoc</td></tr>
                        <tr><td><strong>Thư mục con</strong></td><td>Hộp nằm bên trong</td><td>TinHoc là con của HocTap</td></tr>
                        <tr><td><strong>Thư mục anh em</strong></td><td>Cùng một cha</td><td>TinHoc và Toan đều trong HocTap</td></tr>
                        <tr><td><strong>Đường dẫn</strong></td><td>Địa chỉ đầy đủ của tệp</td><td><code>Documents\\HocTap\\TinHoc\\Bai1.txt</code></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Đường dẫn là “địa chỉ nhà” của tệp.</strong> Mỗi dấu <code>\\</code> là một bậc: đi vào Documents, rồi vào HocTap, rồi vào TinHoc, cuối cùng là tệp Bai1.txt.</div>

            <h4>3. Vì sao phải tổ chức thư mục?</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tìm nhanh:</strong> biết “bài Tin học ở đâu” thay vì mở 200 tệp trên Desktop.</div></div>
                <div class="step"><span class="num">2</span><div><strong>An toàn:</strong> xóa nhầm cả thư mục luôn dễ khôi phục hơn xóa lẻ từng tệp.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Sao lưu dễ:</strong> chỉ cần copy một thư mục HocTap là đủ toàn bộ bài học.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Làm việc nhóm:</strong> người khác mở máy là hiểu ngay cấu trúc.</div></div>
            </div>
        `,
        session2: `
            <h4>1. Tạo thư mục mới</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở File Explorer, đi tới thư mục sẽ chứa thư mục mới (ví dụ <strong>Documents</strong>).</li>
                    <li>Bấm <strong>New folder</strong> trên thanh công cụ (hoặc nháy phải → New → Folder).</li>
                    <li>Gõ tên, ví dụ <code>HocTap</code>, rồi bấm <span class="keycap">Enter</span>.</li>
                    <li>Nếu gõ sai tên: chọn thư mục, bấm <span class="keycap">F2</span> để đổi tên.</li>
                </ol>
            </div>

            <h4>2. Quy tắc đặt tên — ngắn, rõ, không dấu</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nên đặt</th><th>Không nên đặt</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td><code>HocTap</code></td><td><code>Học Tập Của Tôi</code></td><td>Không dấu dễ gõ, ít lỗi khi chia sẻ</td></tr>
                        <tr><td><code>TinHoc_2026</code></td><td><code>tinhoc</code>, <code>TINHOC</code>, <code>Tin hoc</code></td><td>Thống nhất một kiểu để sắp xếp ổn định</td></tr>
                        <tr><td><code>01_BaiTap</code></td><td><code>BaiTapMoiNhat2</code></td><td>Số thứ tự giúp thư mục tự xếp đúng thứ tự</td></tr>
                        <tr><td><code>AnhGiaDinh</code></td><td><code>asdfgh</code></td><td>Tên có nghĩa: 6 tháng sau vẫn hiểu</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Chín ký tự Windows không cho dùng trong tên tệp/thư mục:</strong>
            <code>\\</code> <code>/</code> <code>:</code> <code>*</code> <code>?</code> <code>"</code> <code>&lt;</code> <code>&gt;</code> <code>|</code>.
            Ngoài ra, tên không được kết thúc bằng dấu chấm hoặc khoảng trắng.</div>

            <h4>3. Ba thao tác cơ bản với thư mục</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>✏️ Đổi tên</strong><p>Chọn thư mục → <span class="keycap">F2</span> → gõ tên mới → Enter. Đổi tên cha không làm mất tệp bên trong.</p></div>
                <div class="rich-card"><strong>📋 Sao chép</strong><p><span class="keycap">Ctrl</span> + <span class="keycap">C</span> rồi <span class="keycap">Ctrl</span> + <span class="keycap">V</span>: có hai bản, cả hai đều dùng được.</p></div>
                <div class="rich-card"><strong>🗑 Xóa</strong><p><span class="keycap">Delete</span> chuyển vào Recycle Bin (khôi phục được). Xóa thư mục là xóa cả nội dung bên trong.</p></div>
            </div>
            <div class="note-box">💡 <strong>Nesting — lồng nhau:</strong> nên lồng tối đa <strong>3 cấp</strong> (HocTap › TinHoc › BaiTap). Lồng quá sâu vừa khó tìm, vừa dễ quên đường dẫn.</div>
        `,
        session3: `
            <h4>1. Cây thư mục học tập mẫu</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cấp 1</th><th>Cấp 2</th><th>Cấp 3 (chứa tệp)</th></tr></thead>
                    <tbody>
                        <tr><td rowspan="2"><strong>HocTap</strong></td><td>TinHoc</td><td>BaiTap, GhiChu, HinhAnh</td></tr>
                        <tr><td>Toan</td><td>DeThi, BaiGiai</td></tr>
                        <tr><td rowspan="2"><strong>GiaiTri</strong></td><td>Nhac</td><td>NhacThieuNhi</td></tr>
                        <tr><td>Phim</td><td>PhimHoathinh</td></tr>
                        <tr><td><strong>DuAn</strong></td><td>WebCaNhan</td><td>Anh, MaNguon</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Quy tắc 3-5-7:</strong> mỗi thư mục chỉ nên có <strong>3–5 thư mục con</strong> và <strong>tối đa 7 tệp “nổi”</strong> bên ngoài. Nhiều hơn thì hãy tạo thêm một nhóm mới.</div>

            <h4>2. Quy trình 5 bước dựng cây thư mục</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Liệt kê</strong> các loại việc em làm trên máy: học, giải trí, dự án, ảnh gia đình.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Chọn 3–4 thư mục cấp 1</strong> tương ứng, đặt tên không dấu.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Tạo cấp 2</strong> cho từng môn hoặc từng loại (TinHoc, Toan, Nhac…).</div></div>
                <div class="step"><span class="num">4</span><div><strong>Di chuyển tệp cũ</strong> vào đúng chỗ bằng Cut → Paste.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Dọn cuối tuần:</strong> xóa tệp trùng, đổi tên tệp <code>untitled</code>, gom ảnh vào Pictures.</div></div>
            </div>

            <h4>3. Lỗi thường gặp khi tổ chức thư mục</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Lỗi</th><th>Hậu quả</th><th>Cách sửa</th></tr></thead>
                    <tbody>
                        <tr><td>Để mọi thứ trên Desktop</td><td>Rối mắt, dễ xóa nhầm</td><td>Chuyển vào HocTap / GiaiTri</td></tr>
                        <tr><td>Đặt tên có dấu, có khoảng trắng lạ</td><td>Lỗi khi chia sẻ, tải lên mạng</td><td>Dùng không dấu, gạch dưới</td></tr>
                        <tr><td>Tạo “Mới thư mục (2)”, “(3)”…</td><td>Không biết bản nào là bản cuối</td><td>Đặt tên theo ngày: <code>BaiTap_2026-03</code></td></tr>
                        <tr><td>Lồng 6–7 cấp</td><td>Phải bấm quá nhiều lần mới tới tệp</td><td>Giữ tối đa 3 cấp</td></tr>
                        <tr><td>Lưu tệp vào Program Files, Windows</td><td>Có thể làm hỏng hệ thống</td><td>Chỉ lưu trong Documents, Pictures, Desktop</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Một cây thư mục tốt là cây mà <strong>6 tháng sau bé vẫn tìm được tệp trong 10 giây</strong>. Tổ chức một lần, tiết kiệm hàng giờ về sau.</div>
        `,
        tasks: [
            { id: "t15_1", text: "Trong Documents, tạo thư mục HocTap, bên trong tạo tiếp TinHoc và Toan. Chụp lại cây thư mục vừa tạo." },
            { id: "t15_2", text: "Đổi tên một thư mục bằng F2, sau đó thử đặt tên có chứa ký tự * hoặc ? và ghi lại điều Windows báo." },
            { id: "t15_3", text: "Vẽ cây thư mục của riêng em trên giấy (3 cấp, 3–4 nhánh cấp 1), rồi tạo đúng cấu trúc đó trên máy thật." }
        ],
        quiz: [
            { q: "Thư mục là gì?", options: ["A. Một tệp văn bản", "B. Chiếc hộp dùng để đựng tệp và thư mục con", "C. Một ổ đĩa", "D. Một ứng dụng"], ans: 1, exp: "Thư mục giúp nhóm tệp lại theo từng chủ đề." },
            { q: "Trong đường dẫn Documents\\HocTap\\TinHoc, thư mục cha của TinHoc là gì?", options: ["A. Documents", "B. HocTap", "C. This PC", "D. TinHoc"], ans: 1, exp: "Thư mục đứng ngay trước là cha: HocTap chứa TinHoc." },
            { q: "Hai thư mục TinHoc và Toan cùng nằm trong HocTap được gọi là gì?", options: ["A. Thư mục gốc", "B. Thư mục anh em", "C. Ổ đĩa", "D. Tệp hệ thống"], ans: 1, exp: "Cùng một thư mục cha nên chúng là thư mục anh em." },
            { q: "Tổ hợp nào đổi tên thư mục đang chọn?", options: ["A. F2", "B. F5", "C. Ctrl + R", "D. Alt + F4"], ans: 0, exp: "F2 mở chế độ đổi tên ngay trên tên thư mục hoặc tệp." },
            { q: "Tên thư mục nào KHÔNG hợp lệ trên Windows?", options: ["A. HocTap_2026", "B. TinHoc", "C. Bai?Tap", "D. 01_GhiChu"], ans: 2, exp: "Dấu ? là một trong 9 ký tự bị cấm trong tên tệp/thư mục." },
            { q: "Nên lồng thư mục tối đa bao nhiêu cấp để dễ tìm?", options: ["A. 1 cấp", "B. Khoảng 3 cấp", "C. 7–8 cấp", "D. Không giới hạn"], ans: 1, exp: "3 cấp là đủ cho hầu hết nhu cầu; sâu quá sẽ khó tìm và dễ quên đường dẫn." },
            { q: "Đặt tên thư mục '01_BaiTap' có lợi gì?", options: ["A. Thư mục tự xếp theo đúng thứ tự và dễ nhận biết", "B. Thư mục chạy nhanh hơn", "C. Tự động sao lưu", "D. Không cần đuôi tệp"], ans: 0, exp: "Số thứ tự giúp sắp xếp ổn định và cho biết thứ tự ưu tiên." },
            { q: "Xóa một thư mục thì điều gì xảy ra với các tệp bên trong?", options: ["A. Chúng tự chuyển sang Desktop", "B. Chúng bị chuyển vào Recycle Bin cùng thư mục", "C. Chúng được nén lại", "D. Không ảnh hưởng gì"], ans: 1, exp: "Xóa thư mục là xóa cả cây con bên trong; tất cả vào Recycle Bin (trừ khi xóa vĩnh viễn)." },
            { q: "Vì sao không nên lưu tệp vào thư mục Windows hoặc Program Files?", options: ["A. Vì các thư mục đó bị khóa và có thể làm hỏng hệ thống", "B. Vì chúng quá nhỏ", "C. Vì chúng không hiển thị trong Explorer", "D. Vì chúng dùng để chứa ảnh"], ans: 0, exp: "Đây là thư mục hệ thống; ghi nhầm vào có thể làm Windows lỗi." },
            { q: "Một cây thư mục tốt là cây mà…", options: ["A. Có thật nhiều thư mục con", "B. Sáu tháng sau vẫn tìm được tệp trong khoảng 10 giây", "C. Đặt tên tiếng Anh hết", "D. Tất cả tệp để trên Desktop"], ans: 1, exp: "Mục tiêu cuối cùng của tổ chức thư mục là tìm lại nhanh và không nhầm." }
        ]
    },
16: {
        id: 16,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Sao chép, Di chuyển và Thùng rác Recycle Bin",
        badge: "Chúa Tể Copy-Paste",
        desc: "Phân biệt Copy – Cut – Paste, kéo thả đúng cách và làm chủ Recycle Bin: xóa an toàn, khôi phục khi lỡ tay, dọn thùng rác đúng lúc.",
        session1: `
            <h4>1. Ba lệnh vàng: Copy – Cut – Paste</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Lệnh</th><th>Phím tắt</th><th>Bản gốc ở chỗ cũ?</th><th>Dùng khi nào</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Copy</strong> (sao chép)</td><td><span class="keycap">Ctrl</span> + <span class="keycap">C</span></td><td><strong>Còn</strong></td><td>Muốn có thêm một bản, giữ nguyên bản gốc</td></tr>
                        <tr><td><strong>Cut</strong> (cắt)</td><td><span class="keycap">Ctrl</span> + <span class="keycap">X</span></td><td><strong>Mất</strong> (chuyển đi)</td><td>Muốn dời tệp sang thư mục khác</td></tr>
                        <tr><td><strong>Paste</strong> (dán)</td><td><span class="keycap">Ctrl</span> + <span class="keycap">V</span></td><td>—</td><td>Đặt nội dung đã Copy/Cut vào chỗ mới</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="rich-grid">
                <div class="rich-card"><strong>📋 Copy + Paste</strong><p>Giống photocopy tờ giấy: bản gốc vẫn trong ngăn kéo, tờ mới ra đời.</p></div>
                <div class="rich-card"><strong>✂ Cut + Paste</strong><p>Giống bốc tờ giấy trong ngăn kéo này sang ngăn kéo khác: chỉ còn một tờ.</p></div>
                <div class="rich-card"><strong>🧠 Clipboard</strong><p>“Bộ nhớ tạm” của Windows. Chỉ giữ <strong>một</strong> lần Copy gần nhất — Copy mới sẽ thay nội dung cũ.</p></div>
            </div>
            <div class="note-box">💡 <strong>Mẹo nhìn nhanh:</strong> sau khi Cut, biểu tượng tệp mờ đi một chút. Đó là dấu hiệu “đang chờ được dán”.</div>

            <h4>2. Quy trình 3 bước chuẩn</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>CHỌN</strong><br><em>nháy 1 lần</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>COPY / CUT</strong><br><em>Ctrl+C hoặc Ctrl+X</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>MỞ ĐÍCH</strong><br><em>đi vào thư mục nhận</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>PASTE</strong><br><em>Ctrl+V</em></div>
            </div>
            <div class="warn-box">⚠️ <strong>Lỗi thường gặp:</strong> bấm Paste khi chưa vào thư mục đích → tệp được dán ngay vào chỗ cũ. Windows sẽ đặt tên bản sao là <code>BaiViet - Copy.txt</code> và bé dễ tưởng mình đã chuyển tệp.</div>
        `,
        session2: `
            <h4>1. Kéo thả (Drag &amp; Drop) — nhanh nhưng cần hiểu luật</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thao tác</th><th>Kết quả</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>Kéo sang thư mục khác <strong>cùng ổ đĩa</strong></td><td><strong>Di chuyển</strong> (mất bản gốc)</td><td>Cùng ổ nên Windows tối ưu bằng cách dời</td></tr>
                        <tr><td>Kéo sang thư mục <strong>khác ổ đĩa</strong></td><td><strong>Sao chép</strong> (còn bản gốc)</td><td>Phải tạo bản mới ở ổ kia</td></tr>
                        <tr><td>Giữ <span class="keycap">Ctrl</span> khi kéo</td><td><strong>Sao chép</strong> (còn bản gốc)</td><td>Ctrl luôn ép Copy</td></tr>
                        <tr><td>Giữ <span class="keycap">Shift</span> khi kéo</td><td><strong>Di chuyển</strong></td><td>Shift luôn ép Move</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Trước khi thả tay</strong>, nhìn thẳng vào tên tệp đang kéo: nếu có chữ “+ Copy” nghĩa là đang sao chép. Không có chữ đó là đang di chuyển — bản gốc sẽ mất.</div>

            <h4>2. Khi tên trùng nhau: dấu (1), (2)</h4>
            <p>Nếu thư mục đích đã có tệp cùng tên, Windows sẽ hỏi hoặc tự đổi tên bản mới thành <code>BaiViet (1).txt</code>. Hãy nhớ:</p>
            <ul>
                <li>Windows <strong>không ghi đè</strong> tự động khi sao chép — nó tạo bản có số.</li>
                <li>Bản có số <strong>không phải</strong> bản mới nhất: hãy mở Properties để xem <em>Date modified</em>.</li>
                <li>Cuối tuần nên dọn các tệp có “(1)”, “(2)” để tránh nhầm lẫn.</li>
            </ul>

            <h4>3. Chuyển cả thư mục hay chỉ một tệp?</h4>
            <div class="vocab-row">
                <span class="vocab-chip">1 tệp — nháy 1 lần</span>
                <span class="vocab-chip">Nhiều tệp liền nhau — Shift + nháy</span>
                <span class="vocab-chip">Nhiều tệp rời nhau — Ctrl + nháy</span>
                <span class="vocab-chip">Cả thư mục — chọn thư mục đó</span>
            </div>
            <div class="ok-box">✅ <strong>Nguyên tắc an toàn:</strong> Trước khi Cut (di chuyển), hãy chắc chắn thư mục đích đã mở sẵn. Nếu chỉ muốn “thử cho biết”, dùng Copy chứ đừng Cut.</div>
        `,
        session3: `
            <h4>1. Recycle Bin — “thùng rác có nắp”</h4>
            <p>Khi bé bấm <span class="keycap">Delete</span>, tệp không mất ngay. Windows chuyển nó vào <strong>Recycle Bin</strong> (Thùng rác) — giống việc bé bỏ giấy nháp vào thùng thay vì ném vào lửa.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Hành động</th><th>Tệp đi đâu?</th><th>Khôi phục được?</th></tr></thead>
                    <tbody>
                        <tr><td><span class="keycap">Delete</span></td><td>Recycle Bin</td><td><strong>Có</strong> — Restore</td></tr>
                        <tr><td><span class="keycap">Shift</span> + <span class="keycap">Delete</span></td><td>Mất vĩnh viễn</td><td><strong>Không</strong> (bằng cách thông thường)</td></tr>
                        <tr><td>Empty Recycle Bin</td><td>Mất vĩnh viễn toàn bộ thùng</td><td><strong>Không</strong></td></tr>
                        <tr><td>Xóa tệp quá lớn</td><td>Mất vĩnh viễn ngay</td><td><strong>Không</strong></td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Khôi phục tệp đã xóa</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Recycle Bin</strong> từ Desktop (hoặc từ Start Menu).</li>
                    <li>Chọn tệp cần cứu. Nếu không nhớ tên, đổi cách sắp xếp sang <strong>Date deleted</strong>.</li>
                    <li>Bấm <strong>Restore</strong> — tệp quay lại đúng thư mục cũ như chưa từng bị xóa.</li>
                    <li>Khi thùng rác chứa nhiều tệp không cần nữa: bấm <strong>Empty Recycle Bin</strong> để giải phóng dung lượng.</li>
                </ol>
            </div>
            <div class="warn-box">⚠️ <strong>Recycle Bin không phải “kho lưu an toàn”.</strong> Thùng rác vẫn chiếm dung lượng ổ cứng. Nếu ổ C: gần đầy, Windows có thể tự dọn thùng rác — và tệp của bé mất thật.</div>

            <h4>3. Quy trình 4 câu hỏi trước khi xóa</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Đây là tệp gì?</strong> — mở Properties, xem Type và Size.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Còn dùng không?</strong> — nếu không chắc, chuyển vào thư mục <code>LuuTru</code> thay vì xóa.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Có bản sao ở đâu chưa?</strong> — với tệp quan trọng, hãy Copy sang ổ D: hoặc OneDrive trước.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Xóa thường hay vĩnh viễn?</strong> — luôn chọn <span class="keycap">Delete</span>; chỉ dùng <span class="keycap">Shift</span>+<span class="keycap">Delete</span> khi thật chắc chắn.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Copy để giữ, Cut để chuyển, Delete để cất vào thùng rác. Ba từ này khác nhau rõ ràng — và biết khác nhau chính là kỹ năng quản lý dữ liệu của người dùng giỏi.</div>
        `,
        tasks: [
            { id: "t16_1", text: "Trong Documents, Copy tệp BaiHoc.txt sang thư mục HocTap rồi kiểm tra: bản gốc còn không? Sau đó Cut tệp GhiChu.txt sang HocTap và kiểm tra lại." },
            { id: "t16_2", text: "Xóa một tệp bằng Delete, mở Recycle Bin, Restore nó rồi ghi lại tệp đã quay về đúng thư mục nào." },
            { id: "t16_3", text: "Vẽ bảng 3 cột Copy – Cut – Delete và ghi ví dụ thực tế của em cho từng lệnh. Giải thích cho bố mẹ nghe sự khác nhau." }
        ],
        quiz: [
            { q: "Ctrl + C khác Ctrl + X ở điểm nào?", options: ["A. Ctrl+C sao chép (bản gốc còn), Ctrl+X cắt (bản gốc mất khi dán)", "B. Không khác gì nhau", "C. Ctrl+X là xóa vĩnh viễn", "D. Ctrl+C chỉ dùng được trong Notepad"], ans: 0, exp: "Copy giữ bản gốc; Cut chuyển bản gốc sang chỗ mới." },
            { q: "Phím tắt để dán nội dung đã sao chép là gì?", options: ["A. Ctrl + V", "B. Ctrl + P", "C. Ctrl + D", "D. Ctrl + N"], ans: 0, exp: "V là Paste; P là Print (in); N là New (mới)." },
            { q: "Clipboard của Windows giữ được bao nhiêu lần sao chép?", options: ["A. Tất cả mọi lần", "B. Một lần gần nhất (Copy mới thay Copy cũ)", "C. 10 lần", "D. Không giữ gì"], ans: 1, exp: "Nếu cần nhiều mục, Windows 10 có Clipboard history (Win + V) — nhưng mặc định chỉ một mục." },
            { q: "Kéo một tệp sang thư mục khác trong CÙNG ổ đĩa thì kết quả là gì?", options: ["A. Sao chép (còn bản gốc)", "B. Di chuyển (bản gốc mất)", "C. Xóa tệp", "D. Nén tệp"], ans: 1, exp: "Cùng ổ đĩa: kéo thả = di chuyển. Giữ Ctrl nếu muốn sao chép." },
            { q: "Muốn chắc chắn kéo thả là SAO CHÉP, bé giữ phím nào?", options: ["A. Shift", "B. Ctrl", "C. Alt", "D. Esc"], ans: 1, exp: "Ctrl ép Copy, Shift ép Move khi kéo thả." },
            { q: "Sau khi bấm Delete, tệp đi đâu?", options: ["A. Vào Recycle Bin", "B. Mất vĩnh viễn", "C. Vào Documents", "D. Vào ổ D:"], ans: 0, exp: "Delete chuyển tệp vào Recycle Bin — vẫn khôi phục được bằng Restore." },
            { q: "Tổ hợp nào xóa tệp KHÔNG vào Recycle Bin?", options: ["A. Delete", "B. Shift + Delete", "C. Ctrl + D", "D. Alt + Delete"], ans: 1, exp: "Shift + Delete xóa vĩnh viễn, không qua thùng rác." },
            { q: "Restore trong Recycle Bin làm gì?", options: ["A. Xóa vĩnh viễn tệp", "B. Đưa tệp về đúng thư mục trước khi xóa", "C. Nén tệp", "D. Đổi tên tệp"], ans: 1, exp: "Restore khôi phục tệp về vị trí ban đầu." },
            { q: "Vì sao không nên để Recycle Bin đầy mãi?", options: ["A. Vì nó chiếm dung lượng ổ cứng và có thể bị Windows tự dọn", "B. Vì nó làm đổi hình nền", "C. Vì nó làm mất mạng", "D. Vì nó chặn Task Manager"], ans: 0, exp: "Tệp trong thùng rác vẫn chiếm chỗ; khi ổ đầy Windows có thể tự xóa vĩnh viễn." },
            { q: "Bé muốn DỜI một tệp sang thư mục khác (không giữ bản cũ). Nên dùng gì?", options: ["A. Copy rồi Paste", "B. Cut rồi Paste", "C. Delete", "D. Shift + Delete"], ans: 1, exp: "Cut + Paste di chuyển tệp; Copy + Paste sẽ để lại hai bản." }
        ]
    },
17: {
        id: 17,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Tìm kiếm tệp nâng cao với Windows Search",
        badge: "Thám Tử Tìm Kiếm",
        desc: "Biết tìm đúng chỗ: ô tìm kiếm trên Taskbar, ô trong File Explorer, ký tự đại diện * và ?, lọc theo loại tệp — và biết phải làm gì khi không tìm thấy.",
        session1: `
            <h4>1. Windows có ba “cửa” tìm kiếm</h4>
            <p>Máy tính chứa hàng nghìn tệp. Thay vì mở từng thư mục, hãy để Windows tìm giúp. Có ba nơi tìm kiếm, mỗi nơi mạnh ở một việc:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cửa tìm kiếm</th><th>Mở bằng</th><th>Tìm được gì</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Ô tìm kiếm trên Taskbar</strong></td><td>Bấm ô “Tìm kiếm trên web và Windows” hoặc <span class="keycap">Win</span> + <span class="keycap">S</span></td><td>Ứng dụng, tệp, cài đặt, cả kết quả web</td></tr>
                        <tr><td><strong>Ô tìm kiếm trong Start Menu</strong></td><td><span class="keycap">Win</span> rồi gõ luôn</td><td>Ứng dụng và tệp hay dùng — nhanh nhất</td></tr>
                        <tr><td><strong>Ô tìm kiếm trong File Explorer</strong></td><td><span class="keycap">Win</span> + <span class="keycap">E</span> rồi bấm ô 🔍</td><td>Tệp và thư mục trong thư mục đang mở (và các thư mục con)</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Khác biệt quan trọng:</strong> Start Menu tìm trong <em>những gì Windows đã đánh dấu</em> (ứng dụng, tệp hay dùng). File Explorer tìm trong <em>thư mục bé đang đứng</em>. Muốn tìm cả máy thì mở <strong>This PC</strong> rồi mới tìm.</div>

            <h4>2. Gõ từ khóa thế nào cho hiệu quả?</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>✅ Gõ ngắn</strong><p><code>bai</code> thay vì “bài tập tin học số 3 của em”. Windows tự đoán phần còn lại.</p></div>
                <div class="rich-card"><strong>✅ Gõ phần nhớ được</strong><p>Nhớ đuôi tệp thì gõ <code>.txt</code>; nhớ tên thì gõ một phần tên.</p></div>
                <div class="rich-card"><strong>❌ Đừng gõ dấu</strong><p>Tên tệp thường không dấu. Gõ <code>baitap</code> sẽ ra cả <code>BaiTap_1.txt</code>.</p></div>
                <div class="rich-card"><strong>❌ Đừng gõ cả câu</strong><p>Tìm kiếm so khớp <em>tên</em>, không hiểu câu hỏi dài.</p></div>
            </div>

            <h4>3. Ba bước tìm kiếm chuẩn</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>1. Chọn phạm vi</strong><br><em>thư mục / This PC</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>2. Gõ từ khóa</strong><br><em>Enter</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>3. Mở kết quả</strong><br><em>nháy đúp</em></div>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở File Explorer (<span class="keycap">Win</span> + <span class="keycap">E</span>), bấm <strong>This PC</strong> ở cột trái.</li>
                    <li>Bấm vào ô tìm kiếm 🔍 ở góc phải thanh địa chỉ, gõ <code>bai</code> rồi nhấn <span class="keycap">Enter</span>.</li>
                    <li>Kết quả hiện kèm đường dẫn của từng tệp để bé biết nó nằm ở đâu.</li>
                    <li>Muốn hủy tìm kiếm: bấm dấu ✕ trong ô tìm kiếm hoặc nhấn <span class="keycap">Esc</span>.</li>
                </ol>
            </div>
        `,
        session2: `
            <h4>1. Ký tự đại diện — tìm theo “mẫu” tên</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Mẫu</th><th>Nghĩa</th><th>Tìm được</th></tr></thead>
                    <tbody>
                        <tr><td><code>*.png</code></td><td>Mọi tệp có đuôi .png</td><td>Anh1.png, Logo.png, BieuTuong.png</td></tr>
                        <tr><td><code>bai*</code></td><td>Tên bắt đầu bằng “bai”</td><td>bai1.txt, BaiTap.docx</td></tr>
                        <tr><td><code>*bai*</code></td><td>Tên có chứa “bai” ở bất kỳ đâu</td><td>BaiTap.docx, LamBai.txt</td></tr>
                        <tr><td><code>bai?.txt</code></td><td>“bai” + đúng 1 ký tự</td><td>bai1.txt, baiA.txt (không ra bai12.txt)</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 Dấu <code>*</code> thay cho <strong>bao nhiêu ký tự cũng được</strong>, dấu <code>?</code> thay cho <strong>đúng một ký tự</strong>. Đây là cách nhanh nhất để “gom” mọi tệp cùng loại.</div>

            <h4>2. Lọc kết quả theo loại và ngày (máy thật)</h4>
            <p>Trên Windows 10 thật, sau khi tìm kiếm, thanh trên có thêm tab <strong>Search</strong> với các bộ lọc:</p>
            <div class="vocab-row">
                <span class="vocab-chip">Date modified — hôm nay / tuần này</span>
                <span class="vocab-chip">Kind — Document / Picture / Music</span>
                <span class="vocab-chip">Size — Small / Medium / Large</span>
                <span class="vocab-chip">Other properties — tên, tác giả</span>
            </div>
            <div class="ok-box">✅ <strong>Ví dụ thực tế:</strong> “Tìm bài văn em làm tuần trước mà quên tên” → mở Documents → gõ <code>.docx</code> → lọc <strong>Date modified: Last week</strong>. Không cần nhớ tên vẫn tìm ra.</div>

            <h4>3. Tìm trong cài đặt</h4>
            <p>Quên một cài đặt nằm ở đâu? Mở <strong>Settings</strong> (<span class="keycap">Win</span> + <span class="keycap">I</span>) và gõ vào ô tìm kiếm phía trên, ví dụ:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Gõ</th><th>Settings đưa tới</th></tr></thead>
                    <tbody>
                        <tr><td><code>display</code></td><td>System → Display (độ phân giải, độ sáng)</td></tr>
                        <tr><td><code>storage</code></td><td>System → Storage (dung lượng ổ đĩa)</td></tr>
                        <tr><td><code>default</code></td><td>Apps → Default apps</td></tr>
                        <tr><td><code>update</code></td><td>Update &amp; Security → Windows Update</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session3: `
            <h4>1. Khi không tìm thấy — kiểm tra theo thứ tự</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Chính tả:</strong> gõ <code>baiviet</code> mà tệp tên <code>bai_viet</code> thì không khớp. Thử từ khóa ngắn hơn.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Phạm vi:</strong> bé đang tìm trong Documents nhưng tệp nằm trên Desktop. Chuyển sang <strong>This PC</strong>.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đuôi bị giấu:</strong> bật hiển thị phần mở rộng để thấy tên thật.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Tệp đã bị xóa:</strong> mở <strong>Recycle Bin</strong> tìm ở đó.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Chưa được đánh dấu (index):</strong> thư mục lạ hoặc ổ ngoài có thể chưa được Windows lập chỉ mục → mở đúng thư mục rồi tìm trong đó.</div></div>
            </div>

            <h4>2. Bốn mẹo tìm nhanh của thám tử</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>⌨️ Win + S</strong><p>Mở ô tìm kiếm từ bất cứ đâu, gõ tên ứng dụng để mở — không cần chuột.</p></div>
                <div class="rich-card"><strong>🧩 Tìm theo đuôi</strong><p><code>.txt</code> cho ghi chú, <code>.png</code> cho ảnh, <code>.pdf</code> cho tài liệu.</p></div>
                <div class="rich-card"><strong>🕒 Tìm theo thời gian</strong><p>Nhớ “làm hôm qua” nhưng quên tên → lọc Date modified.</p></div>
                <div class="rich-card"><strong>🗂️ Tìm rồi mở thư mục chứa</strong><p>Nháy phải kết quả → <strong>Open file location</strong> để biết tệp nằm ở đâu.</p></div>
            </div>

            <h4>3. Bài tập thám tử</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Yêu cầu</th><th>Cách làm</th></tr></thead>
                    <tbody>
                        <tr><td>Tìm mọi ảnh trong máy</td><td>This PC → tìm <code>*.png</code> hoặc <code>*.jpg</code></td></tr>
                        <tr><td>Tìm bài tập làm tuần trước</td><td>Documents → <code>.docx</code> → Date modified: Last week</td></tr>
                        <tr><td>Tìm tệp tên có chữ “bai”</td><td>Gõ <code>*bai*</code></td></tr>
                        <tr><td>Tìm lại tệp vừa xóa</td><td>Recycle Bin → sắp xếp Date deleted</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Người dùng giỏi không nhớ đường dẫn — họ biết cách tìm. Ba câu hỏi giúp tìm đúng: tìm <strong>cái gì</strong>, trong <strong>phạm vi nào</strong>, theo <strong>dấu hiệu gì</strong> (tên, đuôi, ngày).</div>
        `,
        tasks: [
            { id: "t17_1", text: "Mở File Explorer, chọn This PC, tìm 'bai' rồi ghi lại 3 kết quả kèm đường dẫn của chúng." },
            { id: "t17_2", text: "Tìm mọi tệp ảnh bằng mẫu *.png, sau đó tìm bằng *.jpg. Ghi lại số kết quả mỗi lần." },
            { id: "t17_3", text: "Mở Settings và dùng ô tìm kiếm để tới 4 trang: Display, Storage, Default apps, Windows Update. Ghi lại đường đi của từng trang." }
        ],
        quiz: [
            { q: "Phím tắt mở ô tìm kiếm của Windows là gì?", options: ["A. Win + S", "B. Ctrl + S", "C. Alt + F", "D. Win + E"], ans: 0, exp: "Win + S mở ô tìm kiếm; Win + E mở File Explorer; Ctrl + S là lưu." },
            { q: "Ô tìm kiếm trong File Explorer tìm ở đâu?", options: ["A. Chỉ trong thư mục đang mở và các thư mục con của nó", "B. Toàn bộ Internet", "C. Chỉ trên Desktop", "D. Chỉ trong Recycle Bin"], ans: 0, exp: "Phạm vi tìm phụ thuộc vị trí bé đang đứng; muốn tìm cả máy phải chọn This PC." },
            { q: "Mẫu *.png dùng để làm gì?", options: ["A. Tìm mọi tệp có đuôi .png", "B. Xóa mọi ảnh", "C. Đổi tên ảnh", "D. Nén ảnh"], ans: 0, exp: "Dấu * thay cho phần tên bất kỳ, nên *.png tìm mọi tệp PNG." },
            { q: "Dấu ? trong mẫu tìm kiếm có nghĩa là gì?", options: ["A. Đúng một ký tự bất kỳ", "B. Không có ký tự nào", "C. Nhiều ký tự bất kỳ", "D. Một dấu chấm"], ans: 0, exp: "? thay cho đúng 1 ký tự; * thay cho 0 hoặc nhiều ký tự." },
            { q: "Tìm 'bai' trên This PC nhưng không thấy BaiTap.docx. Nguyên nhân có thể là gì?", options: ["A. Tệp nằm trong Recycle Bin hoặc Windows chưa lập chỉ mục thư mục đó", "B. Máy hết pin", "C. Chuột bị lỗi", "D. Chưa bật Wi-Fi"], ans: 0, exp: "Tệp đã xóa hoặc thư mục chưa được index đều có thể không hiện trong kết quả." },
            { q: "Muốn tìm bài làm của tuần trước mà không nhớ tên, nên lọc theo gì?", options: ["A. Date modified", "B. Size (dung lượng)", "C. Màu biểu tượng", "D. Tên ổ đĩa"], ans: 0, exp: "Lọc theo ngày sửa giúp giới hạn kết quả vào khoảng thời gian bé nhớ." },
            { q: "Tìm kiếm trong Settings giúp ích gì?", options: ["A. Tìm nhanh trang cài đặt mà không phải nhớ nó nằm ở nhóm nào", "B. Xóa ứng dụng", "C. Tăng dung lượng ổ", "D. Đổi mật khẩu Wi-Fi"], ans: 0, exp: "Gõ 'storage', 'display'… Settings đưa thẳng tới trang tương ứng." },
            { q: "Tổ hợp nào mở File Explorer để bắt đầu tìm kiếm trong máy?", options: ["A. Win + E", "B. Win + I", "C. Win + L", "D. Win + D"], ans: 0, exp: "Win + E mở File Explorer; sau đó chọn This PC và gõ từ khóa." },
            { q: "Tìm được tệp nhưng muốn biết nó nằm ở thư mục nào, bé làm gì?", options: ["A. Nháy phải kết quả → Open file location", "B. Bấm Delete", "C. Đổi hình nền", "D. Khởi động lại máy"], ans: 0, exp: "Open file location mở đúng thư mục chứa tệp." },
            { q: "Cách hủy tìm kiếm trong File Explorer?", options: ["A. Bấm ✕ trong ô tìm kiếm hoặc nhấn Esc", "B. Tắt máy", "C. Bấm F5 nhiều lần", "D. Mở Task Manager"], ans: 0, exp: "Xóa từ khóa (✕ hoặc Esc) để trở lại danh sách thư mục bình thường." }
        ]
    },
18: {
        id: 18,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Ứng dụng mặc định và Cách mở tệp tin",
        badge: "Bậc Thầy Ứng Dụng",
        desc: "Hiểu chuyện gì xảy ra khi nháy đúp một tệp, biết đổi ứng dụng mặc định, dùng Open with đúng lúc và xử lý khi tệp không chịu mở.",
        session1: `
            <h4>1. Nháy đúp một tệp thì Windows làm gì?</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>1. Đọc đuôi tệp</strong><br><em>.txt</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>2. Tra bảng mặc định</strong><br><em>.txt → Notepad</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>3. Mở ứng dụng đó</strong><br><em>kèm tệp bên trong</em></div>
            </div>
            <p>Bảng “đuôi tệp → ứng dụng” chính là <strong>ứng dụng mặc định</strong>. Mỗi đuôi tệp có thể có một ứng dụng mặc định riêng, và bé có quyền đổi bất cứ lúc nào.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Đuôi</th><th>Ứng dụng mặc định thường dùng</th><th>Ghi chú</th></tr></thead>
                    <tbody>
                        <tr><td><code>.txt</code></td><td>Notepad</td><td>Văn bản thuần, không định dạng</td></tr>
                        <tr><td><code>.png / .jpg</code></td><td>Photos (hoặc Paint)</td><td>Paint dùng khi muốn sửa ảnh</td></tr>
                        <tr><td><code>.mp3</code></td><td>Groove Music</td><td>Trình phát nhạc mặc định</td></tr>
                        <tr><td><code>.mp4</code></td><td>Movies &amp; TV</td><td>Trình phát video</td></tr>
                        <tr><td><code>.html</code></td><td>Microsoft Edge</td><td>Tệp trang web mở bằng trình duyệt</td></tr>
                        <tr><td><code>.pdf</code></td><td>Microsoft Edge</td><td>Edge đọc được PDF, không cần cài thêm</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Nếu Windows chưa biết mở bằng gì?</h4>
            <p>Khi gặp đuôi lạ (ví dụ <code>.sb3</code>, <code>.psd</code>), Windows hiện hộp thoại <strong>“How do you want to open this file?”</strong> — nghĩa là máy chưa có ứng dụng phù hợp hoặc chưa được đặt mặc định.</p>
            <div class="warn-box">⚠️ <strong>Đừng bấm “Look for an app in the Store” một cách vô tội vạ.</strong> Hãy hỏi người lớn trước, và chỉ cài ứng dụng từ nguồn tin cậy như Microsoft Store.</div>

            <h4>3. Open with — mở bằng ứng dụng khác</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li><strong>Nháy phải</strong> tệp cần mở.</li>
                    <li>Chọn <strong>Open with</strong> → chọn ứng dụng muốn dùng (ví dụ mở ảnh bằng Paint để sửa).</li>
                    <li>Muốn lần sau cũng tự mở bằng ứng dụng đó: tích <strong>“Always use this app to open .ext files”</strong>.</li>
                    <li>Nếu mở nhầm, quay lại Settings → Apps → Default apps để đổi lại.</li>
                </ol>
            </div>
        `,
        session2: `
            <h4>1. Đổi ứng dụng mặc định trong Settings</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Settings</strong> bằng <span class="keycap">Win</span> + <span class="keycap">I</span>.</li>
                    <li>Chọn <strong>Apps</strong> → <strong>Default apps</strong>.</li>
                    <li>Tìm đuôi tệp cần đổi (ví dụ <code>.txt</code>) rồi bấm vào ứng dụng đang dùng.</li>
                    <li>Chọn ứng dụng mới trong danh sách. Xong — mọi tệp <code>.txt</code> sẽ mở bằng ứng dụng đó.</li>
                </ol>
            </div>
            <div class="rich-grid">
                <div class="rich-card"><strong>📄 .txt → Notepad</strong><p>Nhẹ, mở nhanh, chỉ có chữ. Phù hợp ghi chú.</p></div>
                <div class="rich-card"><strong>🖼️ .png → Paint</strong><p>Đổi mặc định sang Paint để sửa ảnh ngay khi mở.</p></div>
                <div class="rich-card"><strong>🌐 .html → Edge</strong><p>Trình duyệt là ứng dụng đúng cho tệp trang web.</p></div>
                <div class="rich-card"><strong>📕 .pdf → Edge</strong><p>Đọc PDF, tìm chữ, phóng to — đủ cho học tập.</p></div>
            </div>

            <h4>2. Đặt mặc định ngay từ menu Open with</h4>
            <p>Nếu bé biết chắc “từ giờ tệp loại này luôn mở bằng ứng dụng này”, dùng <strong>Open with → Always use this app</strong>. Đây là cách nhanh nhất, nhưng cũng dễ đổi nhầm — nên kiểm tra lại ngay sau khi đổi bằng cách nháy đúp thử một tệp.</p>
            <div class="warn-box">⚠️ <strong>Cảnh báo an toàn:</strong> không bao giờ đặt một tệp <code>.exe</code> lạ làm “ứng dụng mặc định” cho mọi tệp. Đây là chiêu đánh tráo phổ biến của mã độc.</div>

            <h4>3. Khi tệp không chịu mở</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Hiện tượng</th><th>Nguyên nhân thường gặp</th><th>Cách xử lý</th></tr></thead>
                    <tbody>
                        <tr><td>Không có ứng dụng nào</td><td>Máy chưa cài phần mềm cho đuôi đó</td><td>Hỏi người lớn, cài từ Microsoft Store</td></tr>
                        <tr><td>Mở ra chữ lộn xộn</td><td>Mở tệp nhị phân bằng Notepad (sai ứng dụng)</td><td>Open with → chọn đúng ứng dụng</td></tr>
                        <tr><td>Báo “Windows protected your PC”</td><td>Tệp .exe từ nguồn lạ</td><td>Đóng lại, không bấm Run anyway</td></tr>
                        <tr><td>Ứng dụng mở nhưng trắng trơn</td><td>Tệp hỏng hoặc không đúng định dạng</td><td>Kiểm tra dung lượng, tải lại bản gốc</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session3: `
            <h4>1. Quy trình 4 bước khi tệp mở sai</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Xác định đuôi thật:</strong> bật hiển thị phần mở rộng, xem Properties.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Chọn ứng dụng đúng:</strong> Open with → chọn ứng dụng phù hợp.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đặt mặc định</strong> nếu muốn lần sau tự đúng: Settings → Apps → Default apps.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Thử lại:</strong> nháy đúp tệp khác cùng loại để kiểm tra.</div></div>
            </div>

            <h4>2. Ba nhóm ứng dụng bé nên biết</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nhóm</th><th>Ví dụ</th><th>Dùng để</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Soạn thảo &amp; văn bản</strong></td><td>Notepad, WordPad, Word</td><td>Ghi chú, viết bài, làm báo cáo</td></tr>
                        <tr><td><strong>Đa phương tiện</strong></td><td>Paint, Photos, Groove Music, Movies &amp; TV</td><td>Xem, sửa ảnh, nghe nhạc, xem video</td></tr>
                        <tr><td><strong>Làm việc &amp; học tập</strong></td><td>Edge, Calculator, Store</td><td>Tra cứu, tính toán, cài thêm ứng dụng</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Nguyên tắc “một đuôi — một mặc định”:</strong> nếu bé thường sửa ảnh, đặt Paint làm mặc định cho .png. Nếu chỉ xem ảnh, để Photos. Không có lựa chọn nào “đúng tuyệt đối” — chỉ có lựa chọn phù hợp với việc bé làm.</div>

            <h4>3. Cài ứng dụng mới một cách an toàn</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>✅ Microsoft Store</strong><p>Nguồn chính thức, ứng dụng được kiểm tra, cập nhật tự động.</p></div>
                <div class="rich-card"><strong>✅ Trang chính hãng</strong><p>Ví dụ trang chủ của nhà sản xuất, có hướng dẫn rõ ràng.</p></div>
                <div class="rich-card"><strong>❌ Tệp .exe từ tin nhắn</strong><p>Nguy cơ cao, dù tên trông quen thuộc.</p></div>
                <div class="rich-card"><strong>❌ Trang “tải miễn phí, crack”</strong><p>Gần như luôn kèm mã độc.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Ứng dụng mặc định là “người mở cửa” cho từng loại tệp. Hiểu và đổi được nó nghĩa là bé kiểm soát được máy mình — chứ không phải để máy tự quyết.</div>
        `,
        tasks: [
            { id: "t18_1", text: "Mở Settings → Apps → Default apps, đổi ứng dụng mặc định cho tệp .txt rồi mở thử một tệp .txt để kiểm tra." },
            { id: "t18_2", text: "Nháy phải một tệp ảnh, chọn Open with → Paint, sửa một nét rồi lưu lại. Ghi lại cảm nhận khi dùng Open with." },
            { id: "t18_3", text: "Liệt kê 5 đuôi tệp em gặp hằng ngày và ứng dụng mặc định tương ứng của chúng. Đánh dấu đuôi nào nên đổi cho phù hợp với em." }
        ],
        quiz: [
            { q: "Khi bé nháy đúp một tệp, Windows dựa vào đâu để biết mở bằng ứng dụng nào?", options: ["A. Kích thước tệp", "B. Phần mở rộng (đuôi) của tệp", "C. Màu biểu tượng", "D. Ngày tạo tệp"], ans: 1, exp: "Windows tra bảng đuôi tệp → ứng dụng mặc định rồi mở ứng dụng đó." },
            { q: "Ứng dụng mặc định là gì?", options: ["A. Ứng dụng tự mở khi nháy đúp một loại tệp", "B. Ứng dụng cài sẵn không xóa được", "C. Ứng dụng chạy khi bật máy", "D. Ứng dụng chiếm nhiều RAM nhất"], ans: 0, exp: "Mỗi đuôi tệp có thể có ứng dụng mặc định riêng, đổi được trong Settings." },
            { q: "Muốn đổi ứng dụng mặc định cho tệp .png, bé vào đâu?", options: ["A. Settings → Apps → Default apps", "B. Settings → Devices → Printers", "C. File Explorer → Delete", "D. Task Manager → Performance"], ans: 0, exp: "Default apps là nơi quản lý bảng đuôi tệp → ứng dụng." },
            { q: "Lệnh 'Open with' dùng để làm gì?", options: ["A. Mở tệp bằng một ứng dụng khác ứng dụng mặc định", "B. Xóa tệp", "C. Đổi tên tệp", "D. Nén tệp"], ans: 0, exp: "Open with cho phép chọn ứng dụng mở tệp ngay lần này, và đặt luôn làm mặc định nếu muốn." },
            { q: "Mở tệp bằng Notepad mà thấy ký tự lộn xộn. Vì sao?", options: ["A. Notepad không phải ứng dụng đúng cho loại tệp đó", "B. Máy bị virus chắc chắn", "C. Tệp không tồn tại", "D. Ổ cứng đầy"], ans: 0, exp: "Tệp nhị phân (ảnh, video) mở bằng trình soạn văn bản sẽ ra ký tự rác — hãy chọn đúng ứng dụng." },
            { q: "Tệp .pdf mở được bằng ứng dụng nào có sẵn trên Windows 10?", options: ["A. Microsoft Edge", "B. Notepad", "C. Paint", "D. Calculator"], ans: 0, exp: "Edge đọc PDF sẵn, không cần cài thêm phần mềm." },
            { q: "Đuôi tệp nào cần đặc biệt cảnh giác khi đặt làm mặc định?", options: ["A. .exe", "B. .txt", "C. .png", "D. .pdf"], ans: 0, exp: ".exe là chương trình chạy được — đặt mặc định cho .exe lạ là chiêu đánh tráo của mã độc." },
            { q: "Máy chưa có ứng dụng cho một đuôi lạ. Windows sẽ làm gì?", options: ["A. Hiện hộp thoại hỏi mở bằng ứng dụng nào", "B. Tự xóa tệp", "C. Khởi động lại máy", "D. Đổi đuôi tệp"], ans: 0, exp: "Windows hỏi “How do you want to open this file?” để bé chọn ứng dụng." },
            { q: "Cài ứng dụng mới an toàn nhất từ đâu?", options: ["A. Microsoft Store", "B. Link trong tin nhắn lạ", "C. Trang “tải miễn phí crack”", "D. Email không rõ người gửi"], ans: 0, exp: "Microsoft Store là nguồn chính thức có kiểm tra; các nguồn khác cần người lớn xem xét." },
            { q: "Sau khi đổi ứng dụng mặc định, bé nên làm gì để chắc chắn?", options: ["A. Nháy đúp mở thử một tệp cùng loại", "B. Tắt máy ngay", "C. Xóa tệp đó", "D. Đổi hình nền"], ans: 0, exp: "Thử lại bằng một tệp cùng đuôi là cách kiểm tra nhanh và chắc chắn." }
        ]
    },
19: {
        id: 19,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Làm chủ Settings và Control Panel trên Win 10",
        badge: "Tổng Chỉ Huy Cài Đặt",
        desc: "Biết tìm đúng trang cài đặt trong 12 nhóm của Settings, hiểu Control Panel cổ điển khác gì Settings và biết những cài đặt nào an toàn để tự đổi.",
        session1: `
            <h4>1. Settings — bảng điều khiển của Windows</h4>
            <p><strong>Settings</strong> là nơi thay đổi mọi thứ về máy: độ sáng màn hình, âm thanh, mật khẩu, cập nhật, ứng dụng mặc định. Mở bằng <span class="keycap">Win</span> + <span class="keycap">I</span>, hoặc Start Menu → ⚙️ Settings.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nhóm</th><th>Chứa gì</th><th>Bé hay dùng khi nào</th></tr></thead>
                    <tbody>
                        <tr><td><strong>System</strong></td><td>Display, Sound, Power &amp; sleep, Storage, About</td><td>Đổi độ sáng, xem RAM, dọn ổ đĩa</td></tr>
                        <tr><td><strong>Devices</strong></td><td>Mouse, Typing, Printers &amp; scanners, Bluetooth</td><td>Chỉnh tốc độ chuột, thêm máy in</td></tr>
                        <tr><td><strong>Network &amp; Internet</strong></td><td>Wi-Fi, Ethernet, Proxy</td><td>Kiểm tra kết nối mạng</td></tr>
                        <tr><td><strong>Personalization</strong></td><td>Background, Colors, Themes, Lock screen</td><td>Đổi hình nền, màu nhấn, chế độ tối</td></tr>
                        <tr><td><strong>Apps</strong></td><td>Default apps, Optional features</td><td>Đổi ứng dụng mặc định, gỡ ứng dụng</td></tr>
                        <tr><td><strong>Accounts</strong></td><td>Your info, Sign-in options</td><td>Đổi PIN, mật khẩu, ảnh đại diện</td></tr>
                        <tr><td><strong>Time &amp; Language</strong></td><td>Date &amp; time, Region, Language</td><td>Sửa giờ, thêm ngôn ngữ</td></tr>
                        <tr><td><strong>Privacy</strong></td><td>Camera, Microphone, Location</td><td>Kiểm soát ứng dụng được dùng gì</td></tr>
                        <tr><td><strong>Update &amp; Security</strong></td><td>Windows Update, Windows Security</td><td>Cập nhật hệ thống, quét virus</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Hai tầng của Settings: nhóm → trang</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>Nhóm</strong><br><em>System</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Trang</strong><br><em>Display</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Thiết lập</strong><br><em>Độ sáng, độ phân giải</em></div>
            </div>
            <div class="note-box">💡 <strong>Cách tìm nhanh:</strong> bấm ô tìm kiếm trên cùng của Settings và gõ từ khóa: <code>display</code>, <code>sound</code>, <code>storage</code>, <code>update</code>, <code>default</code>. Không cần nhớ đường đi.</div>
        `,
        session2: `
            <h4>1. Control Panel — “bảng điều khiển” cổ điển</h4>
            <p>Trước Windows 8, mọi cài đặt nằm trong <strong>Control Panel</strong>. Windows 10 vẫn giữ nó để tương thích với các cài đặt cũ, nhưng Microsoft khuyến khích người dùng mới dùng Settings.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Control Panel (cổ điển)</th><th>Settings (hiện đại)</th></tr></thead>
                    <tbody>
                        <tr><td>Giao diện dạng danh sách/cửa sổ nhỏ</td><td>Giao diện thẻ lớn, thân thiện cảm ứng</td></tr>
                        <tr><td>Một số cài đặt sâu (driver, quản lý tài khoản hệ thống)</td><td>Hầu hết cài đặt hằng ngày</td></tr>
                        <tr><td>Có từ Windows 95/XP</td><td>Có từ Windows 8, hoàn thiện ở Windows 10</td></tr>
                        <tr><td>Mở bằng: Start Menu → gõ “control panel”</td><td>Mở bằng: <span class="keycap">Win</span> + <span class="keycap">I</span></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Không cần chọn phe:</strong> hai nơi điều khiển cùng một hệ thống. Đổi trong Settings hay Control Panel đều cho kết quả như nhau.</div>

            <h4>2. Năm nhóm lớn trong Control Panel</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🖥️ System and Security</strong><p>Thông tin máy, Windows Update, công cụ quản trị.</p></div>
                <div class="rich-card"><strong>🖱️ Hardware and Sound</strong><p>Chuột, bàn phím, âm thanh, máy in.</p></div>
                <div class="rich-card"><strong>📦 Programs</strong><p>Gỡ cài đặt phần mềm, ứng dụng mặc định.</p></div>
                <div class="rich-card"><strong>👤 User Accounts</strong><p>Tài khoản người dùng, mật khẩu, PIN.</p></div>
                <div class="rich-card"><strong>🎨 Appearance and Personalization</strong><p>Hình nền, màu, chủ đề, thanh Taskbar.</p></div>
            </div>

            <h4>3. Năm trang Settings bé nên biết rõ</h4>
            <div class="vocab-row">
                <span class="vocab-chip">System → Display: độ sáng, độ phân giải</span>
                <span class="vocab-chip">System → Sound: âm lượng, thiết bị phát</span>
                <span class="vocab-chip">System → Storage: dung lượng ổ đĩa</span>
                <span class="vocab-chip">System → About: tên máy, CPU, RAM</span>
                <span class="vocab-chip">Update &amp; Security: cập nhật, diệt virus</span>
            </div>
        `,
        session3: `
            <h4>1. Quy trình 4 bước khi cần đổi một cài đặt</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Xác định việc cần làm:</strong> “đổi độ sáng” hay “xem dung lượng ổ”.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Tìm trang:</strong> dùng ô tìm kiếm trong Settings với từ khóa tiếng Anh đơn giản.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đổi và kiểm tra:</strong> thay đổi xong nhìn ngay kết quả (màn hình sáng hơn, âm lượng to hơn…).</div></div>
                <div class="step"><span class="num">4</span><div><strong>Nếu sai:</strong> đổi lại như cũ hoặc dùng Reset ở trang đó. Không cần cài lại Windows.</div></div>
            </div>

            <h4>2. Cài đặt nào tự đổi được, cài đặt nào cần người lớn?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>An toàn — tự đổi được</th><th>Cần hỏi người lớn</th></tr></thead>
                    <tbody>
                        <tr><td>Hình nền, màu nhấn, chế độ tối</td><td>Cài lại Windows, đổi ổ khởi động (BIOS/UEFI)</td></tr>
                        <tr><td>Độ sáng, âm lượng, độ phân giải</td><td>Bật/tắt bảo vệ Windows Defender</td></tr>
                        <tr><td>Múi giờ, định dạng ngày tháng</td><td>Xóa tài khoản người dùng</td></tr>
                        <tr><td>Ứng dụng mặc định, gỡ ứng dụng Store</td><td>Cài driver, thay đổi Registry</td></tr>
                        <tr><td>Kết nối Wi-Fi đã biết</td><td>Đổi mật khẩu router, quyền quản trị</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Ba thứ đừng “nghịch thử”:</strong> <strong>Registry Editor</strong> (regedit), <strong>BIOS/UEFI</strong>, và các mục <strong>Advanced system settings</strong> liên quan bộ nhớ ảo. Những thay đổi này có thể làm máy không khởi động được.</div>

            <h4>3. Bài tập khám phá Settings</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Việc cần làm</th><th>Đường đi</th></tr></thead>
                    <tbody>
                        <tr><td>Xem máy có bao nhiêu RAM</td><td>System → About</td></tr>
                        <tr><td>Kiểm tra ổ C: còn bao nhiêu chỗ</td><td>System → Storage</td></tr>
                        <tr><td>Đổi hình nền</td><td>Personalization → Background</td></tr>
                        <tr><td>Đặt Notepad làm mặc định cho .txt</td><td>Apps → Default apps</td></tr>
                        <tr><td>Kiểm tra bản cập nhật</td><td>Update &amp; Security → Windows Update</td></tr>
                        <tr><td>Xem cài đặt kiểu cổ điển</td><td>Start Menu → Control Panel</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Settings là “phòng điều khiển” của máy. Biết tìm đúng trang, biết cái gì an toàn để đổi, và biết hỏi người lớn khi cần — đó là kỹ năng của một người dùng tự tin, không phải “thợ nghịch máy”.</div>
        `,
        tasks: [
            { id: "t19_1", text: "Mở Settings bằng Win + I, dùng ô tìm kiếm để tới 5 trang: Display, Sound, Storage, About, Default apps. Ghi lại nhóm và tên trang của từng mục." },
            { id: "t19_2", text: "Đổi hình nền trong Personalization → Background, sau đó đổi lại như cũ. Ghi lại cảm nhận về cách Settings tổ chức theo nhóm." },
            { id: "t19_3", text: "Mở Control Panel, bấm vào 'System and Security' và quan sát Settings mở ra đúng trang nào. Ghi lại điểm giống và khác giữa hai công cụ." }
        ],
        quiz: [
            { q: "Phím tắt mở Settings là gì?", options: ["A. Win + I", "B. Win + E", "C. Win + L", "D. Ctrl + I"], ans: 0, exp: "Win + I mở Settings; Win + E mở File Explorer." },
            { q: "Muốn xem tên máy, CPU và RAM, vào đâu?", options: ["A. System → About", "B. Personalization → Colors", "C. Devices → Printers", "D. Update → Windows Security"], ans: 0, exp: "About hiển thị Device name, Processor, Installed RAM và phiên bản Windows." },
            { q: "Trang nào dùng để đổi hình nền?", options: ["A. Personalization → Background", "B. System → Storage", "C. Accounts → Your info", "D. Apps → Default apps"], ans: 0, exp: "Background nằm trong nhóm Personalization." },
            { q: "Tìm nhanh một trang cài đặt trong Settings bằng cách nào?", options: ["A. Gõ từ khóa vào ô tìm kiếm của Settings", "B. Bấm Delete nhiều lần", "C. Mở Task Manager", "D. Đổi hình nền"], ans: 0, exp: "Ô tìm kiếm đưa thẳng tới trang cần tìm." },
            { q: "Control Panel khác Settings ở điểm chính nào?", options: ["A. Control Panel là công cụ cài đặt cổ điển, Settings là giao diện mới; cả hai điều khiển cùng hệ thống", "B. Control Panel nhanh hơn Settings", "C. Settings chỉ dùng được khi có mạng", "D. Control Panel chỉ để in tài liệu"], ans: 0, exp: "Hai giao diện cho cùng một bộ cài đặt; Microsoft khuyến nghị Settings cho người dùng mới." },
            { q: "Mục nào trong Control Panel chứa tùy chọn gỡ phần mềm?", options: ["A. Programs", "B. Clock and Region", "C. User Accounts", "D. Hardware and Sound"], ans: 0, exp: "Programs chứa Uninstall a program và Default programs." },
            { q: "Cài đặt nào bé NÊN hỏi người lớn trước khi đổi?", options: ["A. BIOS/UEFI và Registry Editor", "B. Hình nền", "C. Múi giờ", "D. Âm lượng"], ans: 0, exp: "Những thay đổi sâu ở BIOS hoặc Registry có thể làm máy không khởi động được." },
            { q: "Kiểm tra ổ C: còn bao nhiêu dung lượng trống ở đâu?", options: ["A. System → Storage", "B. System → Sound", "C. Devices → Mouse", "D. Personalization → Lock screen"], ans: 0, exp: "Storage hiển thị dung lượng đã dùng và còn trống của từng ổ đĩa." },
            { q: "Sau khi đổi một cài đặt mà thấy không ổn, bé nên làm gì?", options: ["A. Đổi lại như cũ ở đúng trang đó", "B. Cài lại Windows ngay", "C. Rút dây nguồn", "D. Xóa ổ C:"], ans: 0, exp: "Hầu hết cài đặt đều đổi lại được; không cần hành động mạnh tay." },
            { q: "Windows Update nằm trong nhóm nào của Settings?", options: ["A. Update & Security", "B. Devices", "C. Accounts", "D. Time & Language"], ans: 0, exp: "Update & Security chứa Windows Update và Windows Security." }
        ]
    },
20: {
        id: 20,
        chapterId: 2,
        chapterTitle: "Chương 2 — Làm chủ Windows 10",
        title: "Dự án: Không gian Windows 10 ngăn nắp",
        badge: "Nhà Thiết Kế Không Gian Số",
        desc: "Tổng kết Chương 2 bằng một dự án thật: sắp xếp Desktop, dùng Start Menu và Taskbar, quản lý tệp bằng File Explorer, biết Copy–Cut–Recycle Bin và cài đặt máy theo cách của em.",
        session1: `
            <h4>1. “Không gian ngăn nắp” nghĩa là gì?</h4>
            <p>Sau 9 bài học của Chương 2, bé đã có đủ công cụ. Một <strong>không gian Windows ngăn nắp</strong> là không gian mà:</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>👀 Nhìn là thấy</strong><p>Desktop chỉ có những thứ cần dùng, không quá 10 biểu tượng.</p></div>
                <div class="rich-card"><strong>🔎 Tìm là ra</strong><p>Mỗi tệp nằm trong một cây thư mục rõ ràng, tìm được trong 10 giây.</p></div>
                <div class="rich-card"><strong>🧹 Xóa là an toàn</strong><p>Biết Copy / Cut trước khi xóa, và biết cứu lại từ Recycle Bin.</p></div>
                <div class="rich-card"><strong>⚙️ Cài là chủ động</strong><p>Hình nền, ứng dụng mặc định, độ phân giải — đều do bé chọn.</p></div>
            </div>

            <h4>2. Bản đồ kỹ năng của Chương 2</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Bài</th><th>Kỹ năng</th><th>Bài tập tương ứng</th></tr></thead>
                    <tbody>
                        <tr><td>11</td><td>Desktop, Start Menu, Taskbar</td><td>Tạo thư mục trên Desktop, mở app từ Start</td></tr>
                        <tr><td>12</td><td>Quản lý cửa sổ đa nhiệm</td><td>Snap 2 cửa sổ cạnh nhau</td></tr>
                        <tr><td>13</td><td>Phím tắt</td><td>Ctrl + S, Ctrl + Shift + Esc, Win + E</td></tr>
                        <tr><td>14</td><td>File Explorer &amp; đuôi tệp</td><td>Bật Extensions, xem Properties</td></tr>
                        <tr><td>15</td><td>Cây thư mục</td><td>Dựng HocTap › TinHoc/Toan</td></tr>
                        <tr><td>16</td><td>Copy / Cut / Recycle Bin</td><td>Sao chép, di chuyển, khôi phục</td></tr>
                        <tr><td>17</td><td>Windows Search</td><td>Tìm bằng từ khóa và <code>*.png</code></td></tr>
                        <tr><td>18</td><td>Ứng dụng mặc định</td><td>Đổi .txt sang ứng dụng khác</td></tr>
                        <tr><td>19</td><td>Settings &amp; Control Panel</td><td>Display, Storage, About, Update</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Dự án này không có kiến thức mới.</strong> Nó là bài kiểm tra xem bé có tự làm được một “không gian số” sạch sẽ từ đầu đến cuối hay không.</div>
        `,
        session2: `
            <h4>1. Không gian mẫu — “bàn học số” của một học sinh lớp 5</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Khu vực</th><th>Quy tắc</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Desktop</strong></td><td>Tối đa 10 biểu tượng, không để tệp rời</td><td>This PC, Recycle Bin, 2 thư mục chính</td></tr>
                        <tr><td><strong>Taskbar</strong></td><td>Ghim 4–5 ứng dụng dùng hằng ngày</td><td>File Explorer, Edge, Notepad, Settings</td></tr>
                        <tr><td><strong>Documents</strong></td><td>Cây 3 cấp theo môn học</td><td>HocTap › TinHoc, Toan, TiengAnh</td></tr>
                        <tr><td><strong>Pictures</strong></td><td>Chia theo năm hoặc sự kiện</td><td>2026_Tet, 2026_DiBien</td></tr>
                        <tr><td><strong>Recycle Bin</strong></td><td>Dọn mỗi cuối tuần</td><td>Không để tồn quá 20 tệp</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Mười hai bước của dự án</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div>Nháy phải Desktop → New → Folder, tạo thư mục <code>BaiTap_Win10</code>.</div></div>
                <div class="step"><span class="num">2</span><div>Mở Start Menu, tìm ứng dụng bằng cách gõ tên.</div></div>
                <div class="step"><span class="num">3</span><div>Mở File Explorer và đi tới <strong>Documents</strong>.</div></div>
                <div class="step"><span class="num">4</span><div>Bật <strong>hiển thị phần mở rộng tệp</strong> (Extensions: ON).</div></div>
                <div class="step"><span class="num">5</span><div>Tìm tệp bằng ô tìm kiếm với từ khóa <code>bai</code>.</div></div>
                <div class="step"><span class="num">6</span><div>Chọn <code>BaiHoc.txt</code> rồi bấm <strong>Copy</strong>.</div></div>
                <div class="step"><span class="num">7</span><div>Đi vào thư mục <code>BaiTap_Win10</code>.</div></div>
                <div class="step"><span class="num">8</span><div>Bấm <strong>Paste</strong> để có bản sao trong thư mục mới.</div></div>
                <div class="step"><span class="num">9</span><div>Xóa tệp nháp <code>GhiChu.txt</code> bằng nút 🗑 Delete.</div></div>
                <div class="step"><span class="num">10</span><div>Mở <strong>Recycle Bin</strong> và bấm <strong>Restore</strong> để cứu tệp vừa xóa.</div></div>
                <div class="step"><span class="num">11</span><div>Đổi hình nền Desktop (Personalize → Background).</div></div>
                <div class="step"><span class="num">12</span><div>Vào Settings → Apps → Default apps, chọn lại ứng dụng mặc định cho <code>.txt</code>.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Hoàn thành 12 bước này là đủ điểm “Nhà Thiết Kế Không Gian Số”.</strong> Mỗi bước đều là kỹ năng đã học trong Chương 2 — không có bước nào mới.</div>
        `,
        session3: `
            <h4>1. Thuyết trình 3 phút về không gian số của em</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Mở đầu (30 giây):</strong> “Đây là không gian Windows 10 của em, được sắp xếp để tìm tệp trong 10 giây.”</div></div>
                <div class="step"><span class="num">2</span><div><strong>Desktop &amp; Taskbar (40 giây):</strong> giải thích vì sao chỉ để 10 biểu tượng và 4 ứng dụng ghim.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Cây thư mục (40 giây):</strong> chỉ vào cây HocTap › TinHoc/Toan và nói quy tắc đặt tên.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Copy, Cut, Recycle Bin (40 giây):</strong> kể một lần em suýt xóa nhầm và đã cứu lại thế nào.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Kết luận (30 giây):</strong> “Máy tính ngăn nắp giúp em học nhanh hơn và không mất bài.”</div></div>
            </div>

            <h4>2. Tiêu chí tự đánh giá</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Đạt</th><th>Xuất sắc</th></tr></thead>
                    <tbody>
                        <tr><td>Desktop gọn</td><td>Dưới 15 biểu tượng</td><td>Dưới 10 biểu tượng, có 2 thư mục chính</td></tr>
                        <tr><td>Cây thư mục</td><td>3 cấp, tên không dấu</td><td>Có số thứ tự, có quy tắc đặt tên riêng</td></tr>
                        <tr><td>Đuôi tệp</td><td>Bật Extensions</td><td>Giải thích được vì sao phải bật</td></tr>
                        <tr><td>Copy/Cut</td><td>Phân biệt được 2 lệnh</td><td>Dùng đúng lệnh cho từng tình huống</td></tr>
                        <tr><td>Recycle Bin</td><td>Biết Restore</td><td>Biết khi nào nên Empty và vì sao</td></tr>
                        <tr><td>Settings</td><td>Đổi được hình nền, xem Storage</td><td>Tìm được cài đặt bằng ô search</td></tr>
                        <tr><td>Thuyết trình</td><td>Đủ 3 phút</td><td>Trả lời được câu hỏi của người nghe</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Mẹo giữ không gian sạch:</strong> mỗi thứ Sáu dành 5 phút “dọn nhà số”: xóa tệp trùng, đổi tên tệp <code>untitled</code>, kiểm tra Recycle Bin, và ghim lại ứng dụng hay dùng.</div>
            <div class="ok-box">✅ <strong>Sản phẩm cuối chương:</strong> một không gian Windows 10 mà người khác mở máy lên là hiểu ngay cấu trúc — kèm bài thuyết trình 3 phút. Đây là hành trang để bước vào Chương 3: Tùy biến và chăm sóc máy tính.</div>
        `,
        tasks: [
            { id: "t20_1", text: "Dọn Desktop xuống dưới 10 biểu tượng: tạo thư mục HocTap và GiaiTri, chuyển các tệp rời vào đúng chỗ." },
            { id: "t20_2", text: "Chạy đủ 12 bước của dự án trong bài giả lập và ghi lại bước nào khó nhất với em." },
            { id: "t20_3", text: "Chuẩn bị và thuyết trình 3 phút về không gian số của em cho bố mẹ nghe, dựa trên bảng tiêu chí tự đánh giá." }
        ],
        quiz: [
            { q: "Một không gian Windows ngăn nắp nên có Desktop khoảng bao nhiêu biểu tượng?", options: ["A. Không quá 10 biểu tượng cần dùng", "B. Càng nhiều càng tốt", "C. Đúng 50 biểu tượng", "D. Không có biểu tượng nào"], ans: 0, exp: "Dưới 10 biểu tượng giúp nhìn nhanh và tránh xóa nhầm." },
            { q: "Taskbar nên ghim những ứng dụng nào?", options: ["A. 4–5 ứng dụng dùng hằng ngày", "B. Tất cả ứng dụng trong máy", "C. Chỉ Recycle Bin", "D. Không ghim ứng dụng nào"], ans: 0, exp: "Ghim vừa đủ để mở nhanh, tránh làm thanh Taskbar rối." },
            { q: "Muốn tìm lại tệp sau khi lỡ xóa, bé mở gì?", options: ["A. Recycle Bin và bấm Restore", "B. Settings → Display", "C. Task Manager", "D. Microsoft Store"], ans: 0, exp: "Delete đưa tệp vào Recycle Bin; Restore đưa về chỗ cũ." },
            { q: "Vì sao phải bật hiển thị phần mở rộng tệp?", options: ["A. Để phát hiện tệp ngụy trang như .jpg.exe", "B. Để máy chạy nhanh hơn", "C. Để tăng dung lượng ổ", "D. Để đổi hình nền"], ans: 0, exp: "Thấy đuôi thật giúp nhận diện tệp nguy hiểm trước khi mở." },
            { q: "Bước nào KHÔNG thuộc dự án ‘Không gian Windows 10 ngăn nắp’?", options: ["A. Cài lại driver card đồ họa", "B. Tạo thư mục trên Desktop", "C. Bật Extensions trong File Explorer", "D. Đổi hình nền"], ans: 0, exp: "Dự án chỉ dùng kỹ năng Chương 2, không cần cài driver." },
            { q: "Cây thư mục học tập nên lồng tối đa bao nhiêu cấp?", options: ["A. Khoảng 3 cấp", "B. 7 cấp", "C. 10 cấp", "D. Không giới hạn"], ans: 0, exp: "3 cấp đủ rõ ràng và vẫn nhanh khi tìm tệp." },
            { q: "Sau khi Copy một tệp rồi Paste sang thư mục khác, bản gốc thế nào?", options: ["A. Vẫn còn ở chỗ cũ", "B. Bị xóa", "C. Chuyển sang ổ D:", "D. Đổi tên"], ans: 0, exp: "Copy tạo bản thứ hai; bản gốc vẫn nguyên." },
            { q: "Muốn kiểm tra ổ C: còn bao nhiêu chỗ trống, vào đâu?", options: ["A. Settings → System → Storage", "B. Settings → Personalization", "C. Recycle Bin", "D. Taskbar → đồng hồ"], ans: 0, exp: "Storage hiển thị dung lượng từng ổ đĩa." },
            { q: "Việc dọn dẹp nào nên làm mỗi tuần?", options: ["A. Xóa tệp trùng, đổi tên tệp untitled, kiểm tra Recycle Bin", "B. Cài lại Windows", "C. Xóa toàn bộ Documents", "D. Tắt Windows Update"], ans: 0, exp: "Dọn nhẹ hằng tuần giữ không gian số luôn sạch mà không mất dữ liệu." },
            { q: "Tiêu chí quan trọng nhất của một không gian số tốt là gì?", options: ["A. Tìm được tệp nhanh và không mất dữ liệu", "B. Có nhiều thư mục nhất", "C. Hình nền đẹp nhất", "D. Cài nhiều ứng dụng nhất"], ans: 0, exp: "Mục tiêu cuối cùng: tìm nhanh, dùng an toàn, không mất bài." }
        ]
    },
21: {
        id: 21,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Cá nhân hóa giao diện Windows 10 (Themes & Dark Mode)",
        badge: "Nhà Tạo Mốt Windows",
        desc: "Làm cho máy tính mang dấu ấn của em: hình nền, màu nhấn, chủ đề sáng/tối, màn hình khóa — và biết khi nào nên dùng màu sáng, khi nào nên dùng màu tối.",
        session1: `
            <h4>1. Bốn thứ tạo nên “diện mạo” Windows</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🖼️ Hình nền (Background)</strong><p>Ảnh phủ kín Desktop. Có thể là ảnh, màu đơn sắc hoặc bộ ảnh tự đổi (slideshow).</p></div>
                <div class="rich-card"><strong>🎨 Màu nhấn (Accent color)</strong><p>Màu của nút Start, viền cửa sổ, nút bấm — thứ khiến máy “trông giống của em”.</p></div>
                <div class="rich-card"><strong>🌗 Chủ đề (Theme)</strong><p>Bộ gồm màu sáng/tối, âm thanh, con trỏ chuột. Đổi một lần là đổi cả gói.</p></div>
                <div class="rich-card"><strong>🔒 Màn hình khóa</strong><p>Hình hiện trước khi đăng nhập. Có thể là ảnh, slideshow hoặc Windows Spotlight.</p></div>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở Settings bằng <span class="keycap">Win</span> + <span class="keycap">I</span>.</li>
                    <li>Chọn <strong>Personalization</strong> → <strong>Background</strong>.</li>
                    <li>Chọn kiểu: <strong>Picture</strong> (một ảnh), <strong>Solid color</strong> (màu), <strong>Slideshow</strong> (tự đổi).</li>
                    <li>Bấm vào một ảnh mẫu hoặc <strong>Browse</strong> để chọn ảnh trong Pictures.</li>
                </ol>
            </div>

            <h4>2. Màu nhấn — nhỏ mà “chất”</h4>
            <p>Vào <strong>Personalization → Colors</strong>, chọn màu mà em thích. Hai tùy chọn đi kèm rất đáng biết:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tùy chọn</th><th>Nghĩa</th><th>Khi nào dùng</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Transparency effects</strong></td><td>Hiệu ứng trong suốt cho Start, Taskbar</td><td>Máy khỏe; tắt nếu máy yếu hoặc khó đọc chữ</td></tr>
                        <tr><td><strong>Show accent color on Start / Taskbar</strong></td><td>Tô màu nhấn lên Start và Taskbar</td><td>Muốn máy nổi bật, dễ nhận ra</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Tương phản là trên hết:</strong> màu nhấn chỉ nên để “điểm nhấn”. Nếu mọi thứ đều rực rỡ, mắt sẽ mỏi và khó đọc chữ.</div>
        `,
        session2: `
            <h4>1. Dark mode — chế độ tối</h4>
            <p><strong>Dark mode</strong> đổi nền của các ứng dụng và Settings sang màu tối, chữ sáng. Bật ở <strong>Personalization → Colors</strong> → mục <strong>Choose your default app mode</strong> → <strong>Dark</strong>.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Nên dùng</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>Buổi tối, phòng thiếu sáng</td><td>Dark mode + Night light</td><td>Giảm ánh sáng xanh, đỡ chói mắt</td></tr>
                        <tr><td>Ban ngày, phòng sáng</td><td>Light mode</td><td>Chữ đen trên nền sáng dễ đọc hơn khi có nắng</td></tr>
                        <tr><td>Đọc tài liệu dài</td><td>Dark mode (nền tối, chữ xám nhẹ)</td><td>Giảm độ chói của nền trắng</td></tr>
                        <tr><td>Làm việc với ảnh, màu sắc</td><td>Light mode</td><td>Màu hiển thị chính xác hơn trên nền sáng</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Không phải ai cũng hợp dark mode.</strong> Một số bạn thấy chữ sáng trên nền tối bị “nhòe”. Hãy thử 2 ngày rồi tự quyết định.</div>

            <h4>2. Theme — gói cài sẵn</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Settings → <strong>Personalization</strong> → <strong>Themes</strong>.</li>
                    <li>Chọn một theme có sẵn hoặc bấm <strong>Get more themes in Microsoft Store</strong>.</li>
                    <li>Muốn tự gói: đổi hình nền + màu + âm thanh, rồi bấm <strong>Save theme</strong>.</li>
                    <li>Đổi qua lại nhanh: nháy phải Desktop → <strong>Personalize</strong>.</li>
                </ol>
            </div>
            <div class="warn-box">⚠️ <strong>Theme tải trên mạng có thể chứa tệp độc.</strong> Chỉ tải theme từ Microsoft Store hoặc nguồn chính thức. Tệp theme lạ dạng <code>.themepack</code> từ người lạ là rủi ro.</div>

            <h4>3. Màn hình khóa và ảnh đại diện</h4>
            <div class="vocab-row">
                <span class="vocab-chip">Windows Spotlight — ảnh tự đổi mỗi ngày</span>
                <span class="vocab-chip">Picture — một ảnh cố định</span>
                <span class="vocab-chip">Slideshow — trình chiếu ảnh</span>
                <span class="vocab-chip">Lock screen status — tin nhắn, thời tiết</span>
            </div>
            <div class="ok-box">✅ <strong>Quy tắc thẩm mỹ đơn giản:</strong> một hình nền sáng màu + màu nhấn tương phản + chữ dễ đọc. Đẹp là khi dễ dùng, không phải khi nhiều hiệu ứng.</div>
        `,
        session3: `
            <h4>1. Cá nhân hóa có giới hạn — đừng làm máy chậm</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Việc làm</th><th>Ảnh hưởng</th><th>Lời khuyên</th></tr></thead>
                    <tbody>
                        <tr><td>Slideshow hình nền mỗi 10 giây</td><td>Tốn RAM, hao pin nhẹ</td><td>Đặt 30 phút/lần là đủ</td></tr>
                        <tr><td>Ảnh nền 8K</td><td>Nặng, có thể giật khi chuyển cửa sổ</td><td>Dùng ảnh cỡ màn hình (1920×1080)</td></tr>
                        <tr><td>Nhiều hiệu ứng trong suốt</td><td>Máy yếu sẽ khựng</td><td>Tắt Transparency nếu máy chậm</td></tr>
                        <tr><td>Nhiều theme “độ chế”</td><td>Có thể chứa mã độc</td><td>Chỉ dùng Microsoft Store</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Cá nhân hóa cho người khó nhìn</h4>
            <p>Windows có sẵn các lựa chọn hỗ trợ, rất hữu ích cho cả người lớn trong nhà:</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔍 Magnifier</strong><p>Phóng to một vùng màn hình — bật bằng <span class="keycap">Win</span> + <span class="keycap">+</span>.</p></div>
                <div class="rich-card"><strong>🎚️ High contrast theme</strong><p>Tăng tương phản mạnh cho người khiếm thị.</p></div>
                <div class="rich-card"><strong>🅰️ Text size</strong><p>Tăng cỡ chữ toàn hệ thống mà không đổi độ phân giải.</p></div>
                <div class="rich-card"><strong>🖱️ Cursor size</strong><p>Làm con trỏ chuột to hơn, dễ thấy hơn.</p></div>
            </div>

            <h4>3. Bài thực hành: tạo “bộ nhận diện” của em</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div>Chọn <strong>một</strong> hình nền em thích (từ Pictures, không tải linh tinh).</div></div>
                <div class="step"><span class="num">2</span><div>Chọn màu nhấn tương phản với hình nền (nền tối → màu sáng).</div></div>
                <div class="step"><span class="num">3</span><div>Thử Dark mode 2 ngày, ghi lại cảm nhận về mắt.</div></div>
                <div class="step"><span class="num">4</span><div>Đặt màn hình khóa là ảnh gia đình hoặc Windows Spotlight.</div></div>
                <div class="step"><span class="num">5</span><div>Lưu lại thành một theme riêng để đổi qua lại khi cần.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Cá nhân hóa là để máy phục vụ em tốt hơn — dễ nhìn, dễ đọc, ít mỏi mắt. Nếu một thay đổi làm máy chậm hoặc khó đọc, hãy đổi lại.</div>
        `,
        tasks: [
            { id: "t21_1", text: "Đổi hình nền Desktop sang một ảnh trong Pictures, rồi đổi màu nhấn sang màu tương phản với ảnh đó." },
            { id: "t21_2", text: "Bật Dark mode trong Personalization → Colors, dùng thử 1 ngày rồi ghi lại cảm nhận về mắt và độ dễ đọc." },
            { id: "t21_3", text: "Chọn màn hình khóa (Windows Spotlight hoặc ảnh gia đình) và giải thích cho bố mẹ nghe sự khác nhau giữa 3 kiểu màn hình khóa." }
        ],
        quiz: [
            { q: "Bốn thứ tạo nên diện mạo Windows là gì?", options: ["A. Hình nền, màu nhấn, chủ đề, màn hình khóa", "B. CPU, RAM, ổ cứng, màn hình", "C. Tệp, thư mục, ổ đĩa, Taskbar", "D. Chuột, bàn phím, loa, camera"], ans: 0, exp: "Đó là bốn mục trong nhóm Personalization." },
            { q: "Đổi hình nền nằm ở đâu?", options: ["A. Personalization → Background", "B. System → Storage", "C. Devices → Mouse", "D. Accounts → Your info"], ans: 0, exp: "Background cho chọn Picture, Solid color hoặc Slideshow." },
            { q: "Màu nhấn (Accent color) là gì?", options: ["A. Màu của nút Start, viền cửa sổ và các nút bấm", "B. Màu của màn hình khi tắt máy", "C. Màu của ổ cứng", "D. Màu của tệp tin"], ans: 0, exp: "Màu nhấn tạo điểm nhấn cho giao diện, không đổi nội dung." },
            { q: "Dark mode phù hợp nhất khi nào?", options: ["A. Buổi tối hoặc phòng thiếu sáng", "B. Ngoài trời nắng gắt", "C. Khi in tài liệu", "D. Khi chụp ảnh màn hình"], ans: 0, exp: "Nền tối giảm chói; ban ngày nên dùng Light mode để dễ đọc." },
            { q: "Theme (chủ đề) gồm những gì?", options: ["A. Hình nền, màu sắc, âm thanh, con trỏ chuột", "B. Chỉ hình nền", "C. Các tệp trong Documents", "D. Danh sách ứng dụng đã cài"], ans: 0, exp: "Theme là một gói nhiều thiết lập giao diện đi cùng nhau." },
            { q: "Tải theme từ đâu an toàn nhất?", options: ["A. Microsoft Store hoặc nguồn chính thức", "B. Link trong tin nhắn người lạ", "C. Trang web tải miễn phí không rõ nguồn", "D. Email quảng cáo"], ans: 0, exp: "Theme lạ có thể chứa tệp độc; chỉ dùng nguồn chính thức." },
            { q: "Hiệu ứng Transparency nên tắt khi nào?", options: ["A. Khi máy yếu hoặc khó đọc chữ", "B. Khi cần in tài liệu", "C. Khi tắt máy", "D. Khi dùng Dark mode"], ans: 0, exp: "Hiệu ứng trong suốt tốn tài nguyên đồ họa và có thể làm chữ khó đọc." },
            { q: "Đặt slideshow hình nền đổi mỗi 10 giây có tác hại gì?", options: ["A. Tốn tài nguyên và gây phân tán", "B. Làm hỏng ổ cứng", "C. Xóa tệp ảnh", "D. Đổi mật khẩu"], ans: 0, exp: "Đổi quá nhanh làm máy bận và mắt mỏi; 30 phút/lần là hợp lý." },
            { q: "Bật Magnifier trong Windows bằng phím nào?", options: ["A. Win và dấu +", "B. Ctrl và M", "C. Alt và F4", "D. Win và L"], ans: 0, exp: "Win + dấu cộng bật kính lúp phóng to màn hình." },
            { q: "Tiêu chí đúng của việc cá nhân hóa giao diện là gì?", options: ["A. Dễ nhìn, dễ đọc, máy vẫn nhẹ", "B. Càng nhiều hiệu ứng càng tốt", "C. Càng nhiều màu càng đẹp", "D. Phải giống máy của bạn bè"], ans: 0, exp: "Cá nhân hóa phục vụ việc học và sức khỏe mắt, không phải để khoe hiệu ứng." }
        ]
    },
22: {
        id: 22,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Độ phân giải màn hình và Tần số quét",
        badge: "Bậc Thầy Màn Hình",
        desc: "Hiểu pixel, độ phân giải, tỉ lệ khung hình, tần số quét Hz và cách chọn thiết lập màn hình phù hợp — vừa nét vừa không mỏi mắt.",
        session1: `
            <h4>1. Màn hình được tạo từ hàng triệu điểm ảnh</h4>
            <p>Mỗi điểm sáng nhỏ trên màn hình gọi là <strong>pixel</strong> (điểm ảnh). Một màn hình Full HD có <strong>1920 pixel</strong> theo chiều ngang và <strong>1080 pixel</strong> theo chiều dọc — tổng cộng hơn 2 triệu điểm ảnh.</p>
            <div class="flow-row">
                <div class="flow-item"><strong>1920</strong><br><em>số pixel ngang</em></div>
                <div class="flow-arrow">×</div>
                <div class="flow-item"><strong>1080</strong><br><em>số pixel dọc</em></div>
                <div class="flow-arrow">=</div>
                <div class="flow-item"><strong>Full HD</strong><br><em>≈ 2,07 triệu pixel</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tên gọi</th><th>Độ phân giải</th><th>Phù hợp với</th></tr></thead>
                    <tbody>
                        <tr><td>HD</td><td>1280 × 720</td><td>Màn hình nhỏ, máy cũ</td></tr>
                        <tr><td>Full HD (1080p)</td><td>1920 × 1080</td><td>Phổ biến nhất cho học tập</td></tr>
                        <tr><td>2K / QHD</td><td>2560 × 1440</td><td>Màn hình lớn, đồ họa</td></tr>
                        <tr><td>4K / UHD</td><td>3840 × 2160</td><td>Màn hình rất lớn, dựng phim</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Tỉ lệ khung hình</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tỉ lệ</th><th>Nghĩa</th><th>Gặp ở đâu</th></tr></thead>
                    <tbody>
                        <tr><td><strong>16 : 9</strong></td><td>Ngang gấp 1,78 lần dọc</td><td>Hầu hết màn hình, TV, video YouTube</td></tr>
                        <tr><td><strong>16 : 10</strong></td><td>Hơi cao hơn 16:9</td><td>Nhiều laptop văn phòng</td></tr>
                        <tr><td><strong>21 : 9</strong></td><td>Rất rộng (ultrawide)</td><td>Màn hình cong, chơi game</td></tr>
                        <tr><td><strong>4 : 3</strong></td><td>Gần vuông</td><td>Màn hình cũ, máy chiếu</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Vì sao quan trọng?</strong> Nếu ảnh 16:9 hiển thị trên màn hình 4:3, ảnh sẽ bị kéo méo hoặc có viền đen. Tỉ lệ khung hình giữ cho hình đúng dạng.</div>

            <h4>3. Scale — tỉ lệ hiển thị</h4>
            <p>Màn hình 4K có rất nhiều pixel, nên chữ và biểu tượng sẽ <em>nhỏ xíu</em> nếu để 100%. Windows có <strong>Scale</strong> để phóng to giao diện mà <strong>không giảm độ nét</strong>:</p>
            <div class="vocab-row">
                <span class="vocab-chip">100% — màn hình 1080p</span>
                <span class="vocab-chip">125% — laptop 1080p nhỏ</span>
                <span class="vocab-chip">150% — màn hình 2K</span>
                <span class="vocab-chip">200% — màn hình 4K</span>
            </div>
        `,
        session2: `
            <h4>1. Tần số quét (Hz) — “số lần màn hình vẽ lại mỗi giây”</h4>
            <p>Màn hình không đứng yên: nó <strong>vẽ lại</strong> toàn bộ hình ảnh nhiều lần mỗi giây. Con số đó là <strong>tần số quét</strong>, đơn vị <strong>Hz</strong>.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>60 Hz</strong><p>60 lần/giây. Đủ cho học tập, đọc bài, xem video.</p></div>
                <div class="rich-card"><strong>120 Hz</strong><p>Mượt gấp đôi. Cuộn trang, di chuyển chuột thấy rõ khác biệt.</p></div>
                <div class="rich-card"><strong>144 Hz</strong><p>Phổ biến cho chơi game nhanh, hình ảnh chuyển động rất mượt.</p></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Độ phân giải</th><th>Tần số quét</th></tr></thead>
                    <tbody>
                        <tr><td>Quyết định điều gì</td><td>Hình <strong>nét</strong> đến đâu (bao nhiêu pixel)</td><td>Hình <strong>mượt</strong> đến đâu (bao nhiêu lần vẽ/giây)</td></tr>
                        <tr><td>Đơn vị</td><td>pixel (1920 × 1080)</td><td>Hz (60, 120, 144)</td></tr>
                        <tr><td>Tăng thì</td><td>Cần card đồ họa mạnh hơn</td><td>Cần card đồ họa mạnh hơn</td></tr>
                        <tr><td>Bé cảm nhận rõ khi</td><td>Đọc chữ, xem ảnh chi tiết</td><td>Cuộn trang, xem video chuyển động nhanh</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng nhầm Hz với FPS!</strong> Hz là khả năng <em>của màn hình</em>; FPS là số khung hình <em>game</em> tạo ra mỗi giây. Màn hình 144 Hz vẫn chỉ hiển thị mượt nếu máy tạo được nhiều FPS.</div>

            <h4>2. Xem và đổi thiết lập màn hình</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở Settings → <strong>System</strong> → <strong>Display</strong>.</li>
                    <li>Mục <strong>Display resolution</strong>: chọn độ phân giải <em>có chữ (Recommended)</em>.</li>
                    <li>Mục <strong>Scale and layout</strong>: chọn 100% / 125% / 150%.</li>
                    <li>Bấm <strong>Advanced display settings</strong> để xem tần số quét hiện tại (Hz).</li>
                    <li>Nếu màn hình bị “đen 15 giây” sau khi đổi, đừng hoảng — Windows đang thử, và sẽ tự quay lại nếu bé không bấm <strong>Keep changes</strong>.</li>
                </ol>
            </div>
        `,
        session3: `
            <h4>1. Chọn thiết lập phù hợp với mắt và máy</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Thiết lập nên dùng</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>Laptop 14" học online</td><td>1920 × 1080, Scale 125%</td><td>Chữ to vừa đọc, hình vẫn nét</td></tr>
                        <tr><td>Màn hình 24" văn phòng</td><td>1920 × 1080, Scale 100%</td><td>Đúng độ nét gốc của màn hình</td></tr>
                        <tr><td>Màn hình 4K 27"</td><td>3840 × 2160, Scale 150–200%</td><td>Nét mà giao diện không nhỏ xíu</td></tr>
                        <tr><td>Máy yếu, xem video giật</td><td>Hạ độ phân giải hoặc tắt hiệu ứng</td><td>Giảm tải cho card đồ họa</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng chọn độ phân giải “lạ” không có nhãn Recommended</strong> nếu không rõ tác dụng: hình có thể bị mờ, méo hoặc mất tín hiệu. Hãy quay lại sau 15 giây nếu màn hình tối.</div>

            <h4>2. Chăm sóc mắt khi dùng màn hình</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>⏱️ Quy tắc 20-20-20</strong><p>Mỗi 20 phút, nhìn ra xa 20 feet (6 m) trong 20 giây.</p></div>
                <div class="rich-card"><strong>🌙 Night light</strong><p>Giảm ánh sáng xanh vào buổi tối, dễ ngủ hơn.</p></div>
                <div class="rich-card"><strong>💡 Ánh sáng phòng</strong><p>Không ngồi trong phòng tối với màn hình sáng nhất.</p></div>
                <div class="rich-card"><strong>📏 Khoảng cách</strong><p>Cách màn hình khoảng một cánh tay, ngang tầm mắt.</p></div>
            </div>

            <h4>3. Bài kiểm tra “thợ chỉnh màn hình”</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div>Mở Settings → System → Display, ghi lại <strong>độ phân giải hiện tại</strong> và <strong>tỉ lệ scale</strong>.</div></div>
                <div class="step"><span class="num">2</span><div>Bấm <strong>Advanced display settings</strong>, ghi lại <strong>tần số quét (Hz)</strong>.</div></div>
                <div class="step"><span class="num">3</span><div>Tính tổng số pixel: 1920 × 1080 = ? (gợi ý: hơn 2 triệu).</div></div>
                <div class="step"><span class="num">4</span><div>Bật <strong>Night light</strong>, quan sát màu màn hình thay đổi.</div></div>
                <div class="step"><span class="num">5</span><div>Đổi scale lên 125% rồi quay lại 100%, chọn mức dễ đọc hơn.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Độ phân giải quyết định <strong>nét</strong>, tần số quét quyết định <strong>mượt</strong>, scale quyết định <strong>dễ đọc</strong>. Ba con số này phối hợp — không có “càng cao càng tốt” cho mọi người.</div>
        `,
        tasks: [
            { id: "t22_1", text: "Mở Settings → System → Display, ghi lại độ phân giải hiện tại và tỉ lệ scale. Tính tổng số pixel của màn hình em." },
            { id: "t22_2", text: "Bấm Advanced display settings để xem tần số quét, rồi bật Night light và ghi lại cảm nhận về màu màn hình." },
            { id: "t22_3", text: "Thử Scale 100% và 125%, chọn mức dễ đọc nhất và giải thích cho bố mẹ nghe sự khác nhau giữa độ phân giải và tần số quét." }
        ],
        quiz: [
            { q: "Pixel là gì?", options: ["A. Một điểm ảnh nhỏ trên màn hình", "B. Một loại tệp ảnh", "C. Một cổng kết nối", "D. Một ứng dụng"], ans: 0, exp: "Màn hình gồm hàng triệu pixel; nhiều pixel hơn thì hình chi tiết hơn." },
            { q: "1920 × 1080 nghĩa là gì?", options: ["A. 1920 pixel ngang và 1080 pixel dọc", "B. 1920 Hz và 1080 FPS", "C. 1920 MB dung lượng", "D. 1920 giây thời lượng pin"], ans: 0, exp: "Con số đầu là chiều ngang, con số sau là chiều dọc tính bằng pixel." },
            { q: "Tần số quét 60 Hz nghĩa là gì?", options: ["A. Màn hình vẽ lại hình ảnh 60 lần mỗi giây", "B. Màn hình sáng 60%", "C. Máy chạy 60 phút mỗi lần sạc", "D. Màn hình rộng 60 cm"], ans: 0, exp: "Hz là số lần vẽ lại hình mỗi giây; càng cao càng mượt." },
            { q: "Tỉ lệ 16:9 là tỉ lệ phổ biến của loại màn hình nào?", options: ["A. Màn hình, TV và video YouTube thông thường", "B. Chỉ máy chiếu cũ", "C. Chỉ màn hình điện thoại", "D. Chỉ màn hình cong"], ans: 0, exp: "16:9 là tỉ lệ phổ biến nhất hiện nay cho màn hình và video." },
            { q: "Màn hình 4K có độ phân giải nào?", options: ["A. 3840 × 2160", "B. 1920 × 1080", "C. 1280 × 720", "D. 2560 × 1440"], ans: 0, exp: "4K/UHD là 3840 × 2160, gấp 4 lần số pixel của Full HD." },
            { q: "Scale 150% dùng để làm gì?", options: ["A. Phóng to giao diện, chữ và biểu tượng cho dễ đọc", "B. Tăng độ phân giải thật của màn hình", "C. Tăng tần số quét", "D. Giảm dung lượng ổ đĩa"], ans: 0, exp: "Scale phóng to giao diện mà không làm giảm độ nét." },
            { q: "Độ phân giải khác tần số quét ở điểm nào?", options: ["A. Độ phân giải quyết định độ nét, tần số quét quyết định độ mượt", "B. Chúng giống hệt nhau", "C. Tần số quét quyết định độ nét", "D. Độ phân giải chỉ dành cho game"], ans: 0, exp: "Pixel quyết định nét; Hz quyết định mượt." },
            { q: "Sau khi đổi độ phân giải, màn hình tối 15 giây. Bé nên làm gì?", options: ["A. Chờ; nếu không bấm Keep changes thì Windows tự quay lại", "B. Rút dây nguồn ngay", "C. Cài lại Windows", "D. Bấm nhiều phím cùng lúc"], ans: 0, exp: "Windows thử thiết lập mới và tự hoàn tác nếu không được xác nhận." },
            { q: "Quy tắc 20-20-20 dùng để làm gì?", options: ["A. Giảm mỏi mắt khi dùng màn hình lâu", "B. Tăng tốc máy tính", "C. Giảm dung lượng ảnh", "D. Tăng tần số quét"], ans: 0, exp: "Mỗi 20 phút nhìn xa 20 feet trong 20 giây để mắt được nghỉ." },
            { q: "Chọn độ phân giải nào là an toàn nhất?", options: ["A. Độ phân giải có nhãn (Recommended)", "B. Cái cao nhất trong danh sách", "C. Cái thấp nhất", "D. Bất kỳ, không ảnh hưởng gì"], ans: 0, exp: "Nhãn Recommended là thiết lập gốc phù hợp nhất với màn hình." }
        ]
    },
23: {
        id: 23,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Thiết lập Âm thanh, Micro và Độ nhạy chuột",
        badge: "DJ Âm Thanh Nhí",
        desc: "Chỉnh âm thanh cho vừa tai, chọn đúng micro để học online và tinh chỉnh chuột cho dễ dùng — kèm quy tắc bảo vệ thính giác và mắt.",
        session1: `
            <h4>1. Ba lớp âm thanh của Windows</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔊 Âm lượng hệ thống</strong><p>Mức chung cho toàn máy. Bấm biểu tượng loa ở khay hệ thống để kéo.</p></div>
                <div class="rich-card"><strong>🎵 Âm lượng ứng dụng</strong><p>Mỗi ứng dụng có mức riêng. Volume Mixer cho phép chỉnh từng cái.</p></div>
                <div class="rich-card"><strong>🔔 Âm thanh thông báo</strong><p>Tiếng khi có tin nhắn, khi cắm USB, khi lỗi. Tắt được nếu thấy ồn.</p></div>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Bấm biểu tượng <strong>🔊 loa</strong> ở góc phải Taskbar.</li>
                    <li>Kéo thanh âm lượng, hoặc bấm vào tên thiết bị để đổi loa / tai nghe.</li>
                    <li>Mở <strong>Settings → System → Sound</strong> để chọn Output chi tiết.</li>
                    <li>Nháy phải biểu tượng loa → <strong>Open Volume mixer</strong> để chỉnh riêng từng ứng dụng.</li>
                </ol>
            </div>

            <h4>2. Bảo vệ thính giác — quy tắc 60/60</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thói quen</th><th>Ảnh hưởng</th><th>Nên làm</th></tr></thead>
                    <tbody>
                        <tr><td>Đeo tai nghe ở mức 100%</td><td>Gây ù tai, giảm thính lực dần</td><td>Giữ dưới 60% âm lượng</td></tr>
                        <tr><td>Nghe liên tục 3–4 giờ</td><td>Tai không kịp phục hồi</td><td>Nghỉ sau mỗi 60 phút</td></tr>
                        <tr><td>Tăng âm lượng để át tiếng ồn</td><td>Đây là dấu hiệu âm lượng đã quá to</td><td>Giảm tiếng ồn xung quanh trước</td></tr>
                        <tr><td>Dùng tai nghe khi ngủ</td><td>Tai bị kích thích suốt đêm</td><td>Tắt thiết bị trước khi ngủ</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Nếu sau khi nghe nhạc bé thấy ù tai hoặc phải nói to hơn bình thường</strong> — đó là dấu hiệu âm lượng quá lớn. Hãy giảm ngay và nghỉ nghe vài giờ.</div>
        `,
        session2: `
            <h4>1. Micro — “tai nghe ngược” của máy tính</h4>
            <p>Micro thu âm thanh để bé học online, ghi âm, gọi video. Nếu chọn sai micro hoặc mức thu quá thấp, người bên kia sẽ không nghe thấy bé.</p>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Settings → System → Sound</strong>.</li>
                    <li>Mục <strong>Input</strong>: chọn đúng micro (Microphone Array hoặc Headset Microphone).</li>
                    <li>Nói thử và xem thanh mức âm lượng có nhảy không.</li>
                    <li>Nếu quá nhỏ: tăng <strong>Microphone level</strong>. Nếu bị rè: hạ xuống.</li>
                    <li>Kiểm tra quyền: <strong>Settings → Privacy → Microphone</strong> phải cho phép ứng dụng dùng micro.</li>
                </ol>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Vấn đề</th><th>Nguyên nhân thường gặp</th><th>Cách xử lý</th></tr></thead>
                    <tbody>
                        <tr><td>Người kia không nghe thấy</td><td>Chọn sai thiết bị Input hoặc micro bị tắt tiếng</td><td>Chọn lại micro, bật tiếng trong ứng dụng</td></tr>
                        <tr><td>Tiếng rất nhỏ</td><td>Mức thu thấp, ngồi xa micro</td><td>Tăng Microphone level, ngồi gần hơn</td></tr>
                        <tr><td>Tiếng rè, vỡ</td><td>Mức thu quá cao</td><td>Giảm mức thu xuống khoảng 50–70%</td></tr>
                        <tr><td>Có tiếng vọng</td><td>Loa mở to, micro thu lại tiếng loa</td><td>Dùng tai nghe, hạ âm lượng loa</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Thói quen tốt:</strong> tắt micro (Mute) khi không phát biểu trong lớp học online, và kiểm tra đèn micro trên máy để biết nó đang bật hay tắt.</div>

            <h4>2. Quyền riêng tư với micro và camera</h4>
            <div class="vocab-row">
                <span class="vocab-chip">Privacy → Microphone: cho phép / chặn</span>
                <span class="vocab-chip">Privacy → Camera: cho phép / chặn</span>
                <span class="vocab-chip">Chỉ bật cho ứng dụng thật sự cần</span>
                <span class="vocab-chip">Tắt khi không dùng</span>
            </div>
        `,
        session3: `
            <h4>1. Chuột — chỉnh cho vừa tay</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thiết lập</th><th>Tác dụng</th><th>Khi nào cần đổi</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Primary button</strong></td><td>Chọn nút chuột chính (trái/phải)</td><td>Người thuận tay trái</td></tr>
                        <tr><td><strong>Cursor speed</strong></td><td>Tốc độ di chuyển con trỏ</td><td>Thấy con trỏ quá nhanh hoặc quá chậm</td></tr>
                        <tr><td><strong>Double-click speed</strong></td><td>Khoảng cách giữa 2 lần nháy</td><td>Nháy đúp hay bị “trượt”</td></tr>
                        <tr><td><strong>Pointer size</strong></td><td>Kích thước con trỏ</td><td>Khó nhìn thấy con trỏ</td></tr>
                        <tr><td><strong>Scroll lines</strong></td><td>Số dòng cuộn mỗi nấc lăn</td><td>Cuộn quá ít hoặc quá nhiều</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Settings → Devices → Mouse</strong>.</li>
                    <li>Kéo thanh <strong>Cursor speed</strong> tới mức thấy vừa.</li>
                    <li>Bấm <strong>Additional mouse options</strong> để chỉnh tốc độ nháy đúp và con trỏ.</li>
                    <li>Đổi <strong>Primary button</strong> sang Right nếu bé thuận tay trái.</li>
                </ol>
            </div>

            <h4>2. Bảng chẩn đoán nhanh</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Con trỏ nhảy lung tung:</strong> giảm Cursor speed, kiểm tra mặt bàn/đệm chuột.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Nháy đúp không ăn:</strong> tăng Double-click speed hoặc nháy chậm hơn một chút.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Chuột không di chuyển:</strong> kiểm tra pin (chuột không dây) và cổng USB.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Cuộn trang quá nhanh:</strong> giảm số dòng cuộn trong Wheel settings.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Âm thanh vừa tai, micro rõ tiếng, chuột vừa tay — ba điều nhỏ này quyết định bé học online có thoải mái hay không. Chỉnh một lần, dùng cả năm.</div>
        `,
        tasks: [
            { id: "t23_1", text: "Mở Settings → System → Sound, kéo âm lượng xuống dưới 60% và thử Volume Mixer để chỉnh riêng một ứng dụng." },
            { id: "t23_2", text: "Chọn micro đúng trong mục Input, bấm Test và ghi lại thanh mức âm lượng có nhảy khi nói hay không." },
            { id: "t23_3", text: "Vào Settings → Devices → Mouse, chỉnh Cursor speed tới mức vừa ý và thử bật Primary button sang Right trong 1 phút." }
        ],
        quiz: [
            { q: "Muốn chỉnh âm lượng toàn máy, bé bấm vào đâu?", options: ["A. Biểu tượng 🔊 loa ở khay hệ thống", "B. Recycle Bin", "C. Notepad", "D. Task Manager"], ans: 0, exp: "Biểu tượng loa ở góc phải Taskbar mở thanh âm lượng chính." },
            { q: "Volume Mixer dùng để làm gì?", options: ["A. Chỉnh âm lượng riêng cho từng ứng dụng", "B. Tăng dung lượng ổ đĩa", "C. Đổi hình nền", "D. Cài ứng dụng"], ans: 0, exp: "Mixer cho phép hạ tiếng game nhưng vẫn nghe rõ bài giảng." },
            { q: "Quy tắc 60/60 khi dùng tai nghe là gì?", options: ["A. Âm lượng dưới 60% và nghỉ sau mỗi 60 phút", "B. Nghe 60 bài hát mỗi ngày", "C. Dùng tai nghe 60 giây rồi tắt", "D. Chỉ nghe vào lúc 6 giờ"], ans: 0, exp: "Giữ âm lượng dưới 60% và nghỉ sau mỗi 60 phút để bảo vệ thính giác." },
            { q: "Chọn micro ở đâu trên Windows 10?", options: ["A. Settings → System → Sound → Input", "B. Settings → Personalization", "C. Settings → Update", "D. File Explorer"], ans: 0, exp: "Mục Input trong Sound là nơi chọn thiết bị thu âm." },
            { q: "Người bên kia nghe tiếng rè, vỡ khi bé nói. Nguyên nhân thường gặp?", options: ["A. Microphone level quá cao", "B. Micro bị ngắt kết nối mạng", "C. Ổ cứng đầy", "D. Chưa bật Dark mode"], ans: 0, exp: "Thu quá cao làm tín hiệu bị vỡ; hạ mức thu xuống khoảng 50–70%." },
            { q: "Ứng dụng không dùng được micro dù đã cắm. Kiểm tra gì?", options: ["A. Settings → Privacy → Microphone", "B. Settings → System → Storage", "C. Task Manager → Performance", "D. Recycle Bin"], ans: 0, exp: "Quyền micro nằm trong Privacy; nếu bị chặn thì ứng dụng không thu được." },
            { q: "Muốn đổi tốc độ con trỏ chuột, vào đâu?", options: ["A. Settings → Devices → Mouse", "B. Settings → Apps", "C. Settings → Accounts", "D. Settings → Time & Language"], ans: 0, exp: "Cursor speed nằm trong Devices → Mouse." },
            { q: "Bé thuận tay trái, nên đổi thiết lập chuột nào?", options: ["A. Primary button sang Right", "B. Tắt chuột", "C. Đổi độ phân giải", "D. Tắt Night light"], ans: 0, exp: "Đổi nút chính sang phải giúp người thuận tay trái dùng thoải mái hơn." },
            { q: "Nháy đúp hay bị trượt (không mở được tệp). Cách sửa?", options: ["A. Tăng tốc độ nháy đúp trong Additional mouse options", "B. Giảm độ phân giải màn hình", "C. Xóa tệp đó", "D. Tắt âm thanh"], ans: 0, exp: "Tăng Double-click speed giúp Windows nhận hai lần nháy gần nhau hơn." },
            { q: "Thói quen nào tốt khi học online?", options: ["A. Tắt micro khi không phát biểu", "B. Mở loa to nhất", "C. Để micro bật cả buổi dù không nói", "D. Ngồi xa micro 3 mét"], ans: 0, exp: "Tắt micro khi không nói giúp lớp học không bị ồn và bảo vệ quyền riêng tư." }
        ]
    },
24: {
        id: 24,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Cài đặt phần mềm an toàn từ Microsoft Store",
        badge: "Thợ Săn Ứng Dụng An Toàn",
        desc: "Phân biệt ba nguồn phần mềm, cài ứng dụng đúng cách từ Microsoft Store, nhận diện bẫy phần mềm độc hại và biết gỡ ứng dụng khi không cần nữa.",
        session1: `
            <h4>1. Phần mềm là gì và đến từ đâu?</h4>
            <p><strong>Phần mềm</strong> (ứng dụng) là chương trình giúp máy tính làm một việc cụ thể: gõ văn bản, vẽ, học ngoại ngữ, lập trình. Có ba nguồn để có phần mềm:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nguồn</th><th>Ví dụ</th><th>Độ an toàn</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Microsoft Store</strong></td><td>Ứng dụng trong cửa hàng của Windows</td><td>✅ Cao — Microsoft kiểm duyệt</td></tr>
                        <tr><td><strong>Trang chính hãng</strong></td><td>Trang web của chính nhà sản xuất</td><td>✅ Cao nếu đúng địa chỉ</td></tr>
                        <tr><td><strong>Nguồn lạ</strong></td><td>Link trong tin nhắn, trang “tải miễn phí”, “crack”</td><td>❌ Rất rủi ro</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Microsoft Store</strong> từ Start Menu (biểu tượng 🛍️).</li>
                    <li>Gõ tên ứng dụng vào ô tìm kiếm, ví dụ <strong>Scratch</strong>.</li>
                    <li>Bấm <strong>Get</strong> hoặc <strong>Install</strong> để cài. Quá trình tự động, không cần bấm Next nhiều lần.</li>
                    <li>Cài xong, ứng dụng xuất hiện trong <strong>Start Menu</strong> để mở.</li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Vì sao Store an toàn hơn?</strong> Ứng dụng được kiểm tra trước khi phát hành, được cập nhật tự động và có thể gỡ sạch sẽ. Một cú bấm thay cho mười bước “Next → Next → Finish” đầy rủi ro.</div>
        `,
        session2: `
            <h4>1. Năm dấu hiệu phần mềm không an toàn</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Đòi tắt diệt virus</strong> trước khi cài — dấu hiệu nguy hiểm nhất.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Tải về tệp .exe lạ</strong> từ link rút gọn, tin nhắn, quảng cáo nhấp nháy.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Cài kèm phần mềm khác</strong> mà không hỏi (toolbar, “PC cleaner”, game lạ).</div></div>
                <div class="step"><span class="num">4</span><div><strong>Đòi quyền quản trị ngay</strong> khi chỉ là ứng dụng đơn giản.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Tên gần giống thật</strong>: “Micros0ft”, “GoogIe Chrome” (chữ I thay l).</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>“Crack”, “bản quyền miễn phí”, “full thuốc”</strong> — ngoài việc vi phạm bản quyền, các gói này gần như luôn kèm mã độc đánh cắp mật khẩu. Không có phần mềm trả phí nào miễn phí hợp pháp theo cách đó.</div>

            <h4>2. Quy trình 5 bước cài an toàn</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>1. Xác định</strong><br><em>cần gì</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>2. Chọn nguồn</strong><br><em>Store trước</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>3. Đọc kỹ</strong><br><em>nhà phát hành, quyền</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>4. Cài</strong><br><em>không bấm quảng cáo</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>5. Kiểm tra</strong><br><em>mở thử, xem tải</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Sau khi cài, kiểm tra gì?</th><th>Cách kiểm tra</th></tr></thead>
                    <tbody>
                        <tr><td>Ứng dụng có mở được không</td><td>Mở từ Start Menu</td></tr>
                        <tr><td>Máy có bị chậm bất thường</td><td>Task Manager → Performance</td></tr>
                        <tr><td>Có ứng dụng lạ tự cài kèm</td><td>Settings → Apps → danh sách ứng dụng</td></tr>
                        <tr><td>Ứng dụng có tự chạy khi khởi động</td><td>Task Manager → Start-up</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session3: `
            <h4>1. Gỡ ứng dụng khi không cần nữa</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Settings → Apps</strong> (hoặc Control Panel → Programs).</li>
                    <li>Tìm ứng dụng trong danh sách, bấm vào nó.</li>
                    <li>Bấm <strong>Uninstall</strong> và xác nhận.</li>
                    <li>Với ứng dụng từ Store: nháy phải trong Start Menu → <strong>Uninstall</strong> cũng được.</li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Gỡ đúng cách quan trọng hơn bé tưởng:</strong> xóa thư mục bằng File Explorer <em>không</em> gỡ được ứng dụng — nó vẫn còn trong hệ thống và vẫn chiếm chỗ.</div>

            <h4>2. Cập nhật và giấy phép</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Loại</th><th>Nghĩa</th><th>Lưu ý</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Miễn phí (Freeware)</strong></td><td>Dùng không mất tiền</td><td>Vẫn có thể kèm quảng cáo — đọc kỹ khi cài</td></tr>
                        <tr><td><strong>Miễn phí có giới hạn (Freemium)</strong></td><td>Dùng cơ bản miễn phí, trả tiền để mở thêm</td><td>Không cần mua nếu chưa thật cần</td></tr>
                        <tr><td><strong>Trả phí</strong></td><td>Mua giấy phép (license)</td><td>Nhờ người lớn mua qua kênh chính thức</td></tr>
                        <tr><td><strong>Cập nhật</strong></td><td>Bản mới sửa lỗi, vá bảo mật</td><td>Store tự cập nhật; đừng bỏ qua cập nhật bảo mật</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Không tải “bản cập nhật” từ link lạ.</strong> Kẻ xấu hay giả dạng thông báo “Cần cập nhật Chrome ngay” để dụ tải mã độc. Cập nhật luôn đi qua Store hoặc chính ứng dụng.</div>

            <h4>3. Bài tập “thợ săn ứng dụng”</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Việc cần làm</th><th>Cách làm</th></tr></thead>
                    <tbody>
                        <tr><td>Cài một ứng dụng học tập</td><td>Store → tìm tên → Get/Install</td></tr>
                        <tr><td>Kiểm tra ứng dụng đã cài</td><td>Start Menu hoặc Settings → Apps</td></tr>
                        <tr><td>Xem ứng dụng có tự khởi động không</td><td>Task Manager → Start-up</td></tr>
                        <tr><td>Gỡ ứng dụng không dùng</td><td>Settings → Apps → Uninstall</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Nguồn cài đặt quan trọng hơn tên ứng dụng. Một ứng dụng tốt tải từ nguồn xấu có thể làm hỏng máy; một ứng dụng đơn giản tải từ Store thì an toàn.</div>
        `,
        tasks: [
            { id: "t24_1", text: "Mở Microsoft Store, tìm và cài một ứng dụng học tập (ví dụ Scratch). Ghi lại số bước cần bấm so với cài bằng tệp .exe." },
            { id: "t24_2", text: "Mở Settings → Apps, tìm ứng dụng vừa cài, xem dung lượng và thử gỡ nó. Ghi lại cảm nhận." },
            { id: "t24_3", text: "Viết 5 dấu hiệu nhận biết phần mềm không an toàn và giải thích cho bố mẹ nghe vì sao không nên tải bản 'crack'." }
        ],
        quiz: [
            { q: "Nguồn cài phần mềm an toàn nhất cho Windows 10 là gì?", options: ["A. Microsoft Store", "B. Link trong tin nhắn lạ", "C. Trang tải miễn phí không rõ nguồn", "D. Email quảng cáo"], ans: 0, exp: "Store kiểm duyệt ứng dụng trước khi phát hành và cập nhật tự động." },
            { q: "Dấu hiệu nào là nguy hiểm nhất khi cài phần mềm?", options: ["A. Yêu cầu tắt diệt virus trước khi cài", "B. Ứng dụng có biểu tượng đẹp", "C. Ứng dụng miễn phí", "D. Ứng dụng có tiếng Việt"], ans: 0, exp: "Phần mềm hợp pháp không bao giờ yêu cầu tắt bảo vệ hệ thống." },
            { q: "Tệp nào KHÔNG nên mở khi nhận từ người lạ?", options: ["A. .exe", "B. .txt", "C. .png", "D. .pdf"], ans: 0, exp: ".exe là chương trình chạy được, có thể gài mã độc." },
            { q: "Cài xong một ứng dụng, bé nên kiểm tra gì?", options: ["A. Máy có chậm bất thường và có ứng dụng lạ kèm theo không", "B. Đổi hình nền", "C. Xóa ổ C:", "D. Tắt Windows Update"], ans: 0, exp: "Task Manager và Settings → Apps giúp phát hiện ứng dụng lạ hoặc tải nặng." },
            { q: "Muốn gỡ ứng dụng đã cài, bé làm gì?", options: ["A. Settings → Apps → chọn ứng dụng → Uninstall", "B. Xóa thư mục trong File Explorer", "C. Kéo biểu tượng ra Recycle Bin", "D. Đổi tên ứng dụng"], ans: 0, exp: "Xóa thư mục không gỡ được ứng dụng khỏi hệ thống." },
            { q: "Vì sao không nên tải bản 'crack' của phần mềm trả phí?", options: ["A. Thường kèm mã độc và vi phạm bản quyền", "B. Vì nặng hơn bản thật", "C. Vì không có tiếng Việt", "D. Vì không cài được trên Windows 10"], ans: 0, exp: "Bản crack gần như luôn bị chèn mã đánh cắp dữ liệu." },
            { q: "Microsoft Store cập nhật ứng dụng thế nào?", options: ["A. Tự động cập nhật khi có bản mới", "B. Phải tải lại từ đầu mỗi lần", "C. Không bao giờ cập nhật", "D. Cập nhật qua email"], ans: 0, exp: "Store tự cập nhật để vá lỗi và bảo mật." },
            { q: "Thông báo 'Cần cập nhật Chrome ngay' hiện từ trang lạ. Bé nên làm gì?", options: ["A. Đóng trang, chỉ cập nhật qua Store/chính ứng dụng", "B. Bấm tải ngay", "C. Nhập mật khẩu để cập nhật", "D. Gửi link cho bạn bè"], ans: 0, exp: "Đây là chiêu giả mạo phổ biến để dụ tải mã độc." },
            { q: "Phần mềm miễn phí (freeware) có hoàn toàn không rủi ro?", options: ["A. Không — vẫn cần đọc kỹ vì có thể kèm quảng cáo hoặc phần mềm phụ", "B. Có — miễn phí là an toàn tuyệt đối", "C. Chỉ an toàn khi tải từ nguồn lạ", "D. Chỉ an toàn khi tắt diệt virus"], ans: 0, exp: "Miễn phí không đồng nghĩa an toàn; nguồn tải mới là yếu tố quyết định." },
            { q: "Một ứng dụng muốn dùng micro và camera dù không cần. Bé nên làm gì?", options: ["A. Từ chối quyền và kiểm tra Privacy", "B. Đồng ý hết cho nhanh", "C. Cài thêm ứng dụng khác", "D. Tắt máy"], ans: 0, exp: "Chỉ cấp quyền cho ứng dụng thật sự cần; kiểm tra ở Settings → Privacy." }
        ]
    },
25: {
        id: 25,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Quản lý Startup Apps giúp Win 10 khởi động siêu tốc",
        badge: "Tay Đua Khởi Động",
        desc: "Hiểu vì sao máy khởi động chậm, biết xem danh sách ứng dụng tự chạy, tắt đúng thứ nên tắt và giữ lại những gì cần thiết cho an toàn.",
        session1: `
            <h4>1. Chuyện gì xảy ra khi bé bật máy?</h4>
            <p>Ngay sau khi đăng nhập, Windows không chỉ mở Desktop. Nó còn <strong>tự chạy thêm một danh sách ứng dụng</strong> — gọi là <strong>Startup Apps</strong>. Mỗi ứng dụng chiếm một phần RAM, CPU và ổ đĩa, khiến máy lâu sẵn sàng.</p>
            <div class="flow-row">
                <div class="flow-item"><strong>1. Bật nguồn</strong><br><em>nạp Windows</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>2. Đăng nhập</strong><br><em>PIN / mật khẩu</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>3. Chạy Startup Apps</strong><br><em>đồng bộ, chat, cập nhật…</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>4. Máy sẵn sàng</strong><br><em>mượt hay ì</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Ứng dụng tự chạy</th><th>Có cần chạy ngay khi bật máy?</th></tr></thead>
                    <tbody>
                        <tr><td>OneDrive (đồng bộ tệp)</td><td>Chỉ khi bé cần tệp ngay — thường có thể tắt</td></tr>
                        <tr><td>Spotify, game, launcher</td><td>Không — chỉ mở khi dùng</td></tr>
                        <tr><td>Discord, Zalo, Messenger</td><td>Không cần ngay; mở khi muốn nhắn tin</td></tr>
                        <tr><td>Windows Defender</td><td><strong>Có</strong> — bảo vệ máy từ đầu</td></tr>
                        <tr><td>Driver âm thanh, cảm ứng</td><td><strong>Có</strong> — cần cho phần cứng hoạt động</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Startup impact</strong> là cột cho biết ứng dụng ảnh hưởng nhiều hay ít tới thời gian khởi động: Low / Medium / High. Ưu tiên tắt những ứng dụng <strong>High</strong> mà bé không dùng ngay.</div>
        `,
        session2: `
            <h4>1. Hai nơi xem Startup Apps</h4>
            <div class="win10-box">
                <span class="win10-tag">Cách 1 — Task Manager</span>
                <ol>
                    <li>Nhấn <span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span> để mở Task Manager.</li>
                    <li>Chuyển sang tab <strong>Start-up</strong>.</li>
                    <li>Xem 3 cột: <strong>Name</strong> (tên), <strong>Publisher</strong> (nhà phát hành), <strong>Status</strong> (Enabled / Disabled).</li>
                    <li>Chọn một ứng dụng → bấm <strong>Disable</strong> để không cho tự chạy.</li>
                </ol>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Cách 2 — Settings</span>
                <ol>
                    <li>Mở Settings → <strong>Apps</strong> → <strong>Startup</strong>.</li>
                    <li>Mỗi ứng dụng có một công tắc. Tắt những ứng dụng không cần.</li>
                    <li>Hai nơi này điều khiển cùng một danh sách.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Disable không phải Uninstall.</strong> Ứng dụng vẫn còn trên máy, bé vẫn mở được bình thường — chỉ không tự chạy khi bật máy nữa.</div>

            <h4>2. Quy tắc quyết định bật hay tắt</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Câu hỏi</th><th>Nếu “Không”</th><th>Nếu “Có”</th></tr></thead>
                    <tbody>
                        <tr><td>Có dùng ứng dụng này trong 5 phút đầu sau khi bật máy?</td><td>Tắt được</td><td>Giữ bật</td></tr>
                        <tr><td>Nhà phát hành có đáng tin (Microsoft, hãng phần cứng)?</td><td>Tắt, kiểm tra lại nguồn</td><td>Giữ bật</td></tr>
                        <tr><td>Đây là bảo mật / driver / tiện ích hệ thống?</td><td>—</td><td><strong>Luôn giữ</strong></td></tr>
                        <tr><td>Tắt xong máy vẫn dùng bình thường?</td><td>Bật lại</td><td>Tắt vĩnh viễn</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng tắt bừa:</strong> một số mục không rõ tên có thể là driver bàn phím, cảm ứng, hay bảo mật. Nếu không biết, hãy tra tên đó hoặc hỏi người lớn trước khi Disable.</div>
            <div class="warn-box">⚠️ <strong>Cảnh giác phần mềm “tăng tốc máy”:</strong> các công cụ “PC cleaner”, “optimizer” thường tự cài thêm, tự chạy khi khởi động và làm máy chậm hơn. Không cần chúng — Task Manager là đủ.</div>
        `,
        session3: `
            <h4>1. Đo kết quả sau khi tắt</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div>Trước khi tắt: mở Task Manager → Performance và ghi lại mức RAM lúc vừa khởi động.</div></div>
                <div class="step"><span class="num">2</span><div>Tắt 2–3 ứng dụng Startup impact High không cần thiết.</div></div>
                <div class="step"><span class="num">3</span><div>Khởi động lại máy, đo lại thời gian tới khi mở được ứng dụng đầu tiên.</div></div>
                <div class="step"><span class="num">4</span><div>Nếu một ứng dụng cần dùng mà giờ phải mở tay quá phiền: bật lại.</div></div>
            </div>

            <h4>2. Bốn việc khác cũng giúp khởi động nhanh</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>💾 Còn chỗ trống trên ổ C:</strong><p>Dưới 10% trống thì Windows chậm rõ rệt. Dọn bằng Storage Sense.</p></div>
                <div class="rich-card"><strong>🔌 Tắt Fast Startup (khi cần)</strong><p>Giúp khởi động nhanh nhưng đôi khi gây lỗi driver; chỉ tắt khi gặp sự cố.</p></div>
                <div class="rich-card"><strong>🧹 Ít ứng dụng nền</strong><p>Đóng bớt cửa sổ và ứng dụng ở khay hệ thống trước khi tắt máy.</p></div>
                <div class="rich-card"><strong>🔄 Cập nhật Windows</strong><p>Bản cập nhật thường sửa lỗi khiến máy khởi động chậm.</p></div>
            </div>

            <h4>3. Bảng chẩn đoán “máy khởi động chậm”</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Dấu hiệu</th><th>Nguyên nhân có thể</th><th>Việc cần làm</th></tr></thead>
                    <tbody>
                        <tr><td>Máy lên hình nhưng đơ 2–3 phút</td><td>Quá nhiều Startup Apps</td><td>Task Manager → Start-up → Disable bớt</td></tr>
                        <tr><td>Đèn ổ cứng sáng liên tục</td><td>Ứng dụng nền đang quét/đồng bộ</td><td>Chờ hoặc tạm tắt đồng bộ</td></tr>
                        <tr><td>Chậm dần sau nhiều tháng</td><td>Ổ C: gần đầy</td><td>Settings → Storage → dọn tệp tạm</td></tr>
                        <tr><td>Chỉ chậm khi mở trình duyệt</td><td>Quá nhiều tab, tiện ích mở rộng</td><td>Đóng tab, gỡ extension lạ</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Máy khởi động nhanh không phải nhờ phần mềm “tăng tốc”, mà nhờ <strong>bớt thứ tự chạy</strong> và <strong>giữ ổ C: đủ trống</strong>. Hai việc đơn giản, hiệu quả thật.</div>
        `,
        tasks: [
            { id: "t25_1", text: "Mở Task Manager bằng Ctrl+Shift+Esc, sang tab Start-up và ghi lại tên + nhà phát hành + trạng thái của 3 ứng dụng đầu tiên." },
            { id: "t25_2", text: "Disable một ứng dụng có Startup impact High mà em không dùng ngay, khởi động lại máy và ghi lại cảm nhận về tốc độ." },
            { id: "t25_3", text: "Mở Settings → Apps → Startup, tắt thêm một ứng dụng nữa và giải thích cho bố mẹ nghe vì sao Disable không phải Uninstall." }
        ],
        quiz: [
            { q: "Startup Apps là gì?", options: ["A. Ứng dụng tự chạy khi Windows khởi động", "B. Ứng dụng đã gỡ khỏi máy", "C. Ứng dụng trong Microsoft Store", "D. Ứng dụng chỉ chạy khi có mạng"], ans: 0, exp: "Chúng tự khởi động cùng Windows và chiếm tài nguyên ngay từ đầu." },
            { q: "Xem danh sách ứng dụng khởi động ở đâu?", options: ["A. Task Manager → tab Start-up", "B. Settings → Personalization", "C. File Explorer → Documents", "D. Recycle Bin"], ans: 0, exp: "Task Manager có tab Start-up; Settings → Apps → Startup cũng được." },
            { q: "Bấm Disable một ứng dụng Startup có nghĩa là gì?", options: ["A. Ứng dụng không tự chạy khi bật máy, vẫn còn trên máy", "B. Ứng dụng bị gỡ hoàn toàn", "C. Ứng dụng bị xóa dữ liệu", "D. Ứng dụng chuyển sang ổ D:"], ans: 0, exp: "Disable chỉ bỏ khỏi danh sách tự khởi động." },
            { q: "Ứng dụng nào nên GIỮ bật?", options: ["A. Windows Defender và driver phần cứng", "B. Spotify", "C. Game launcher", "D. Ứng dụng chat"], ans: 0, exp: "Bảo mật và driver cần chạy ngay để máy an toàn và hoạt động đúng." },
            { q: "Startup impact High nghĩa là gì?", options: ["A. Ứng dụng làm chậm khởi động nhiều", "B. Ứng dụng rất quan trọng", "C. Ứng dụng chiếm nhiều dung lượng ổ", "D. Ứng dụng mới cập nhật"], ans: 0, exp: "Impact cao nghĩa là nó kéo dài thời gian khởi động đáng kể." },
            { q: "Mục nào KHÔNG nên tắt?", options: ["A. Driver bàn phím / cảm ứng", "B. Spotify", "C. Game launcher", "D. Ứng dụng chỉnh ảnh"], ans: 0, exp: "Tắt driver có thể làm bàn phím hoặc cảm ứng không hoạt động." },
            { q: "Sau khi Disable vài Startup Apps, máy vẫn chậm. Nguyên nhân khác có thể là gì?", options: ["A. Ổ C: gần đầy hoặc quá nhiều tab trình duyệt", "B. Màn hình quá sáng", "C. Chưa đổi hình nền", "D. Chưa bật Dark mode"], ans: 0, exp: "Dung lượng trống ít và nhiều tab cũng làm máy chậm." },
            { q: "Vì sao nên cảnh giác phần mềm “tăng tốc máy”?", options: ["A. Chúng thường tự cài thêm và tự chạy khi khởi động", "B. Chúng làm máy nhanh hơn thật", "C. Chúng miễn phí nên an toàn", "D. Chúng chỉ dành cho người lớn"], ans: 0, exp: "Nhiều “optimizer” lại là nguyên nhân làm máy chậm và chứa quảng cáo." },
            { q: "Muốn kiểm tra tải máy sau khi tắt Startup Apps, xem ở đâu?", options: ["A. Task Manager → Performance", "B. Paint", "C. Notepad", "D. Microsoft Store"], ans: 0, exp: "Performance cho thấy CPU, RAM, Disk ngay sau khi khởi động." },
            { q: "Việc nào giúp khởi động nhanh mà an toàn nhất?", options: ["A. Tắt bớt Startup Apps không cần và giữ ổ C: đủ trống", "B. Cài thêm phần mềm dọn dẹp", "C. Tắt Windows Update", "D. Xóa thư mục Windows"], ans: 0, exp: "Bớt thứ tự chạy + đủ dung lượng trống là hai việc hiệu quả và an toàn nhất." }
        ]
    },
26: {
        id: 26,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Dọn dẹp ổ đĩa thông minh với Storage Sense",
        badge: "Chiến Binh Dọn Dẹp",
        desc: "Hiểu vì sao ổ C: đầy, đọc được bảng dung lượng trong Settings, dùng Storage Sense dọn tệp tạm an toàn và biết thứ gì tuyệt đối không được xóa.",
        session1: `
            <h4>1. Ổ đĩa và dung lượng</h4>
            <p>Ổ cứng lưu mọi thứ: Windows, ứng dụng, ảnh, bài học. Dung lượng tính bằng <strong>GB</strong> (gigabyte) và <strong>TB</strong> (terabyte): 1 TB = 1024 GB.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>💾 Ổ C:</strong><p>Chứa Windows và ứng dụng. Cần nhiều chỗ trống nhất — dưới 10% là máy bắt đầu chậm.</p></div>
                <div class="rich-card"><strong>📦 Ổ D:</strong><p>Thường để lưu ảnh, video, tệp cá nhân. Dễ dọn hơn và ít ảnh hưởng hệ thống.</p></div>
                <div class="rich-card"><strong>☁️ OneDrive</strong><p>Lưu trên mây, không chiếm ổ cứng (trừ khi chọn “Always keep on this device”).</p></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thứ chiếm chỗ</th><th>Ví dụ</th><th>Có xóa an toàn?</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Tệp tạm</strong></td><td>Cache trình duyệt, tệp cài đặt còn sót</td><td>✅ Có</td></tr>
                        <tr><td><strong>Recycle Bin</strong></td><td>Tệp đã xóa nhưng chưa dọn thùng</td><td>✅ Có (sau khi chắc chắn)</td></tr>
                        <tr><td><strong>Downloads cũ</strong></td><td>Bộ cài, ảnh tải về không dùng</td><td>✅ Có, nhưng xem kỹ trước</td></tr>
                        <tr><td><strong>Windows.old</strong></td><td>Bản Windows cũ sau khi nâng cấp</td><td>✅ Có (sau ~10 ngày)</td></tr>
                        <tr><td><strong>Thư mục Windows</strong></td><td>System32, driver hệ thống</td><td>❌ <strong>Tuyệt đối không</strong></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Ba thư mục không bao giờ xóa:</strong> <code>C:\\Windows</code>, <code>C:\\Program Files</code>, và thư mục người dùng chứa tài khoản. Xóa chúng có thể làm Windows không khởi động được.</div>
        `,
        session2: `
            <h4>1. Xem dung lượng trong Settings</h4>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Settings</strong> (<span class="keycap">Win</span> + <span class="keycap">I</span>).</li>
                    <li>Chọn <strong>System</strong> → <strong>Storage</strong>.</li>
                    <li>Quan sát thanh dung lượng từng mục: Apps, Documents, Pictures, System &amp; reserved.</li>
                    <li>Bấm <strong>Temporary files</strong> để xem nhóm tệp tạm có thể xóa.</li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Đọc bảng dung lượng:</strong> nếu “System &amp; reserved” chiếm quá lớn, đó là Windows và tệp hệ thống — đừng xóa tay. Nếu “Pictures” lớn, hãy chuyển ảnh cũ sang ổ D: hoặc OneDrive.</div>

            <h4>2. Storage Sense — người dọn dẹp tự động</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tùy chọn</th><th>Nghĩa</th><th>Nên đặt</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Storage Sense</strong></td><td>Bật chế độ tự dọn dẹp</td><td>Bật</td></tr>
                        <tr><td><strong>Run Storage Sense</strong></td><td>Tần suất tự chạy</td><td>Weekly (hằng tuần)</td></tr>
                        <tr><td><strong>Delete temporary files</strong></td><td>Tự xóa tệp tạm</td><td>Bật</td></tr>
                        <tr><td><strong>Delete files in Recycle Bin</strong></td><td>Tự dọn tệp trong thùng rác sau 30 ngày</td><td>Bật</td></tr>
                        <tr><td><strong>Delete files in Downloads</strong></td><td>Tự xóa tệp tải về lâu ngày</td><td>Cân nhắc — có thể mất tệp cần</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Dọn ngay một lần</span>
                <ol>
                    <li>Settings → System → Storage → <strong>Temporary files</strong>.</li>
                    <li>Xem danh sách nhóm tệp và dung lượng từng nhóm.</li>
                    <li>Tích các nhóm an toàn (Temporary files, Thumbnails, Delivery Optimization).</li>
                    <li>Bấm <strong>Remove files</strong> — trong bài giả lập là nút <strong>Clean now</strong>.</li>
                </ol>
            </div>
        `,
        session3: `
            <h4>1. Quy trình dọn dẹp 5 bước an toàn</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Đo:</strong> xem Free space trong Storage. Dưới 20 GB là cần dọn.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Dọn tệp tạm:</strong> Temporary files → Remove files.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Dọn thùng rác:</strong> mở Recycle Bin, xem lại rồi Empty.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Xem Downloads:</strong> xóa bộ cài đã cài xong, giữ tệp đang cần.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Kiểm tra lại:</strong> Free space tăng bao nhiêu? Ghi lại con số.</div></div>
            </div>

            <h4>2. Ba mẹo giữ ổ C: luôn rộng</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>📂 Lưu vào ổ D:</strong><p>Ảnh, video, dự án lớn nên để ổ D: hoặc OneDrive.</p></div>
                <div class="rich-card"><strong>🗑️ Dọn thùng rác hằng tuần:</strong><p>Recycle Bin vẫn chiếm chỗ cho tới khi Empty.</p></div>
                <div class="rich-card"><strong>📥 Bật Storage Sense:</strong><p>Để Windows tự dọn thay vì nhớ thủ công.</p></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Dấu hiệu | Cách xử lý</th><th></th></tr></thead>
                    <tbody>
                        <tr><td>Máy chậm, quạt kêu to</td><td>Kiểm tra Storage, dọn tệp tạm, xem Task Manager</td></tr>
                        <tr><td>Không cài được ứng dụng mới</td><td>Free space dưới 5 GB — dọn ngay</td></tr>
                        <tr><td>Windows Update lỗi</td><td>Thiếu chỗ cho bản cập nhật — dọn tệp tạm</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Dọn dẹp thông minh là <strong>chỉ xóa thứ được phép xóa</strong>. Tệp tạm, thùng rác, bộ cài cũ: an toàn. Windows, Program Files: không bao giờ chạm vào.</div>
        `,
        tasks: [
            { id: "t26_1", text: "Mở Settings → System → Storage, ghi lại dung lượng của Apps, Pictures, System & reserved và Free space." },
            { id: "t26_2", text: "Bật Storage Sense, chọn tần suất Weekly rồi bấm Temporary files → Clean now. Ghi lại dung lượng được giải phóng." },
            { id: "t26_3", text: "Mở Recycle Bin, xem lại các tệp và Empty Recycle Bin. Giải thích cho bố mẹ nghe vì sao không được xóa thư mục Windows." }
        ],
        quiz: [
            { q: "Ổ nào chứa Windows và cần nhiều chỗ trống nhất?", options: ["A. Ổ C:", "B. Ổ D:", "C. USB", "D. OneDrive"], ans: 0, exp: "Windows và ứng dụng nằm trên ổ C:, nên cần dư chỗ để hệ thống làm việc." },
            { q: "Dấu hiệu ổ C: sắp đầy?", options: ["A. Free space còn dưới 10%", "B. Màn hình sáng hơn", "C. Chuột chạy chậm", "D. Đồng hồ sai giờ"], ans: 0, exp: "Dưới 10% trống thì Windows thiếu chỗ cho tệp tạm và cập nhật." },
            { q: "Storage Sense là gì?", options: ["A. Tính năng tự dọn tệp tạm theo lịch", "B. Một ổ đĩa ảo", "C. Trình diệt virus", "D. Ứng dụng chỉnh ảnh"], ans: 0, exp: "Storage Sense tự động dọn tệp tạm và thùng rác." },
            { q: "Nhóm tệp nào xóa được an toàn?", options: ["A. Temporary files và Recycle Bin", "B. C:\\Windows", "C. C:\\Program Files", "D. Thư mục tài khoản người dùng"], ans: 0, exp: "Tệp tạm và thùng rác là an toàn; các thư mục hệ thống thì không." },
            { q: "Nên đặt Storage Sense chạy bao lâu một lần?", options: ["A. Weekly (hằng tuần)", "B. Không bao giờ", "C. Mỗi phút", "D. Mỗi năm"], ans: 0, exp: "Hằng tuần là đủ để ổ C: không bị đầy." },
            { q: "Tệp trong Recycle Bin có chiếm dung lượng không?", options: ["A. Có, cho tới khi Empty", "B. Không, đã xóa là hết", "C. Chỉ khi tắt máy", "D. Chỉ tệp ảnh"], ans: 0, exp: "Thùng rác vẫn chiếm chỗ cho đến khi được làm trống." },
            { q: "Máy báo không đủ chỗ để cài ứng dụng. Nên làm gì trước?", options: ["A. Dọn tệp tạm và thùng rác", "B. Xóa thư mục Windows", "C. Tắt máy", "D. Đổi hình nền"], ans: 0, exp: "Dọn tệp tạm giải phóng chỗ nhanh và an toàn." },
            { q: "Ảnh, video lớn nên lưu ở đâu?", options: ["A. Ổ D: hoặc OneDrive", "B. C:\\Windows", "C. C:\\Program Files", "D. Recycle Bin"], ans: 0, exp: "Giữ ổ C: nhẹ bằng cách đặt dữ liệu lớn ở ổ khác." },
            { q: "Thư mục Windows.old là gì?", options: ["A. Bản Windows cũ sau khi nâng cấp, xóa được sau khoảng 10 ngày", "B. Thư mục chứa ảnh", "C. Ứng dụng diệt virus", "D. Bản sao lưu OneDrive"], ans: 0, exp: "Windows.old giữ bản cũ để có thể quay lại; sau thời hạn thì xóa an toàn." },
            { q: "Bấm Clean now trong Temporary files có tác dụng gì?", options: ["A. Xóa tệp tạm và tăng dung lượng trống", "B. Xóa mọi tệp trong Documents", "C. Cài lại Windows", "D. Tắt Storage Sense"], ans: 0, exp: "Đây là cách dọn ngay, không cần chờ lịch tự động." }
        ]
    },
27: {
        id: 27,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Cập nhật hệ thống Windows Update & Windows Defender",
        badge: "Hiệp Sĩ Bảo Vệ Windows",
        desc: "Hiểu vì sao phải cập nhật, cách kiểm tra bản mới, cách Windows Defender bảo vệ máy và thói quen giữ máy an toàn mỗi tuần.",
        session1: `
            <h4>1. Vì sao phải cập nhật?</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🛡️ Vá lỗi bảo mật</strong><p>Lỗ hổng được phát hiện mỗi tháng. Bản cập nhật đóng lỗ hổng đó lại.</p></div>
                <div class="rich-card"><strong>🔧 Sửa lỗi hệ thống</strong><p>Treo ứng dụng, lỗi âm thanh, lỗi in ấn — thường được sửa trong bản cập nhật.</p></div>
                <div class="rich-card"><strong>⚡ Thêm tính năng</strong><p>Tính năng mới như chụp màn hình, quản lý cửa sổ được bổ sung dần.</p></div>
                <div class="rich-card"><strong>🔌 Cập nhật driver</strong><p>Giúp phần cứng chạy ổn định hơn với Windows.</p></div>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở <strong>Settings</strong> → <strong>Update &amp; Security</strong> → <strong>Windows Update</strong>.</li>
                    <li>Bấm <strong>Check for updates</strong> và chờ (có thể mất vài phút).</li>
                    <li>Nếu có bản mới, bấm <strong>Install now</strong>; khi xong có thể cần <strong>Restart now</strong>.</li>
                    <li>Đặt <strong>Active hours</strong> để Windows không tự khởi động lại trong giờ học.</li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Đừng tắt Windows Update.</strong> Nhiều người tắt vì “thấy phiền”, nhưng đó là lúc máy dễ bị tấn công nhất. Hãy đặt Active hours thay vì tắt.</div>
        `,
        session2: `
            <h4>1. Windows Defender — “vệ sĩ” có sẵn</h4>
            <p><strong>Windows Defender</strong> (nay gọi là <strong>Microsoft Defender</strong>) là phần mềm diệt virus có sẵn trong Windows 10, không cần mua.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Mối nguy</th><th>Nghĩa</th><th>Cách lây</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Virus</strong></td><td>Chương trình phá hoại tệp</td><td>Tệp tải về, USB lạ</td></tr>
                        <tr><td><strong>Trojan</strong></td><td>Giả làm ứng dụng tốt để lấy quyền truy cập</td><td>Phần mềm “crack”, tệp .exe lạ</td></tr>
                        <tr><td><strong>Ransomware</strong></td><td>Khóa tệp và đòi tiền chuộc</td><td>Email đính kèm, link lạ</td></tr>
                        <tr><td><strong>Spyware</strong></td><td>Theo dõi thói quen, đánh cắp mật khẩu</td><td>Tiện ích mở rộng trình duyệt lạ</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Quét máy</span>
                <ol>
                    <li>Settings → <strong>Update &amp; Security</strong> → <strong>Windows Security</strong>.</li>
                    <li>Chọn <strong>Virus &amp; threat protection</strong>.</li>
                    <li>Bấm <strong>Quick scan</strong> cho lần kiểm tra nhanh (vài phút).</li>
                    <li>Dùng <strong>Scan options</strong> → <strong>Full scan</strong> mỗi tháng một lần.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Lịch tốt:</strong> Quick scan mỗi tuần, Full scan mỗi tháng, và luôn để <strong>Real-time protection</strong> ở trạng thái On.</div>
        `,
        session3: `
            <h4>1. Quy trình 4 bước giữ máy an toàn</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Cập nhật:</strong> mỗi tuần kiểm tra Windows Update một lần.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Quét:</strong> Quick scan hằng tuần; Full scan mỗi tháng.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Kiểm soát nguồn:</strong> chỉ cài từ Store hoặc trang chính hãng.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Sao lưu:</strong> tệp quan trọng nên có bản sao ở OneDrive/ổ D:.</div></div>
            </div>

            <h4>2. Khi Defender phát hiện mối đe dọa</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thông báo</th><th>Nghĩa</th><th>Việc cần làm</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Threat found</strong></td><td>Phát hiện tệp nguy hiểm</td><td>Bấm <strong>Quarantine</strong> (cách ly) hoặc <strong>Remove</strong>, không bấm “Allow”</td></tr>
                        <tr><td><strong>Quarantined</strong></td><td>Tệp đã bị khóa an toàn</td><td>Để nguyên, chỉ khôi phục nếu thật chắc chắn</td></tr>
                        <tr><td><strong>Removed</strong></td><td>Tệp đã bị xóa</td><td>Chạy lại Quick scan để xác nhận</td></tr>
                        <tr><td><strong>Protection is off</strong></td><td>Bảo vệ thời gian thực bị tắt</td><td>Bật lại ngay; nếu bị chặn, báo người lớn</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Không bấm “Allow” hay “Ignore” khi Defender báo có mối đe dọa</strong> — trừ khi người lớn đã kiểm tra và xác nhận tệp đó an toàn.</div>

            <h4>3. Ba hiểu lầm thường gặp</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>❌ “Mac/Linux không bị virus”</strong><p>Vẫn có, chỉ ít hơn. Và mọi máy đều nên cập nhật.</p></div>
                <div class="rich-card"><strong>❌ “Cài 2 phần mềm diệt virus càng an toàn”</strong><p>Sai — chúng tranh nhau và làm máy chậm. Một cái đủ.</p></div>
                <div class="rich-card"><strong>❌ “Máy chậm là do virus”</strong><p>Phần lớn do ổ đầy hoặc quá nhiều Startup Apps.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Cập nhật + quét định kỳ + cẩn thận nguồn tải là bộ ba bảo vệ máy. Không có phần mềm nào thay được thói quen của người dùng.</div>
        `,
        tasks: [
            { id: "t27_1", text: "Mở Settings → Update & Security → Windows Update, bấm Check for updates và ghi lại kết quả (đã mới nhất hay có bản mới)." },
            { id: "t27_2", text: "Mở Windows Security → Virus & threat protection, chạy Quick scan và ghi lại kết quả sau khi quét." },
            { id: "t27_3", text: "Viết lịch chăm sóc tuần của em: ngày nào cập nhật, ngày nào quét virus, ngày nào dọn ổ đĩa." }
        ],
        quiz: [
            { q: "Vì sao cần cập nhật Windows thường xuyên?", options: ["A. Để vá lỗi bảo mật và sửa lỗi hệ thống", "B. Để máy đổi màu", "C. Để xóa tệp cũ", "D. Để tăng dung lượng ổ"], ans: 0, exp: "Phần lớn bản cập nhật là vá lỗ hổng bảo mật." },
            { q: "Windows Update nằm ở đâu?", options: ["A. Settings → Update & Security", "B. Settings → Personalization", "C. File Explorer", "D. Task Manager"], ans: 0, exp: "Windows Update và Windows Security đều nằm trong Update & Security." },
            { q: "Active hours dùng để làm gì?", options: ["A. Ngăn Windows tự khởi động lại trong giờ bé dùng máy", "B. Đếm giờ chơi game", "C. Tăng thời lượng pin", "D. Đổi giờ hệ thống"], ans: 0, exp: "Đặt Active hours thay vì tắt hẳn Windows Update." },
            { q: "Windows Defender là gì?", options: ["A. Phần mềm diệt virus có sẵn trong Windows 10", "B. Ứng dụng chỉnh ảnh", "C. Trình duyệt web", "D. Ứng dụng nghe nhạc"], ans: 0, exp: "Defender bảo vệ máy mà không cần mua phần mềm khác." },
            { q: "Quick scan khác Full scan thế nào?", options: ["A. Quick quét nhanh các vị trí trọng yếu; Full quét toàn bộ ổ đĩa", "B. Full nhanh hơn Quick", "C. Hai loại giống nhau", "D. Quick chỉ quét ảnh"], ans: 0, exp: "Quick nhanh vài phút; Full lâu hơn nhưng kỹ hơn." },
            { q: "Defender báo 'Threat found'. Bé nên làm gì?", options: ["A. Chọn Quarantine hoặc Remove", "B. Bấm Allow", "C. Tắt Defender", "D. Bỏ qua và chơi tiếp"], ans: 0, exp: "Cách ly hoặc xóa là hành động an toàn." },
            { q: "Ransomware là gì?", options: ["A. Mã độc khóa tệp và đòi tiền chuộc", "B. Phần mềm chỉnh ảnh", "C. Bản cập nhật Windows", "D. Một loại ổ cứng"], ans: 0, exp: "Ransomware mã hóa dữ liệu để tống tiền." },
            { q: "Cài hai phần mềm diệt virus cùng lúc có tốt hơn không?", options: ["A. Không — chúng tranh nhau và làm máy chậm", "B. Có — an toàn gấp đôi", "C. Có — máy chạy nhanh hơn", "D. Chỉ tốt khi dùng Windows 7"], ans: 0, exp: "Một phần mềm diệt virus đủ; hai cái gây xung đột." },
            { q: "Cách nào giúp máy an toàn lâu dài?", options: ["A. Cập nhật đều, quét định kỳ, chỉ cài từ nguồn tin cậy", "B. Tắt Windows Update", "C. Tải phần mềm từ link lạ", "D. Tắt Defender"], ans: 0, exp: "Đây là bộ ba bảo vệ: cập nhật, quét, kiểm soát nguồn." },
            { q: "Sao lưu dữ liệu quan trọng để đâu?", options: ["A. OneDrive hoặc ổ D:", "B. Chỉ trên Desktop", "C. Trong C:\\Windows", "D. Trong Recycle Bin"], ans: 0, exp: "Bản sao ở nơi khác giúp cứu dữ liệu nếu ổ C: hỏng." }
        ]
    },
28: {
        id: 28,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Làm chủ Task Manager và Giải phóng hiệu năng",
        badge: "Bác Sĩ Hiệu Năng",
        desc: "Đọc được bảng tiến trình, hiểu CPU – RAM – Disk đang chạy bao nhiêu phần trăm, biết End task đúng lúc và khi nào chỉ cần khởi động lại.",
        session1: `
            <h4>1. Task Manager — “bảng theo dõi sức khỏe” của máy</h4>
            <p><strong>Task Manager</strong> cho bé thấy máy đang chạy những gì và chương trình nào đang ngốn tài nguyên. Mở bằng <span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span>.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tab</th><th>Cho biết gì</th><th>Khi nào dùng</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Processes</strong></td><td>Danh sách tiến trình và CPU / Memory / Disk của từng cái</td><td>Tìm ứng dụng ngốn tài nguyên</td></tr>
                        <tr><td><strong>Performance</strong></td><td>Đồ thị CPU, RAM, Disk, GPU theo thời gian thực</td><td>Xem máy đang khỏe hay quá tải</td></tr>
                        <tr><td><strong>App history</strong></td><td>Ứng dụng đã dùng bao nhiêu CPU / mạng</td><td>Biết ứng dụng nào “ăn” nhiều</td></tr>
                        <tr><td><strong>Start-up</strong></td><td>Ứng dụng tự chạy khi khởi động</td><td>Giảm thời gian khởi động</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Đừng hoảng khi thấy nhiều dòng.</strong> Windows có hàng chục tiến trình nền bình thường. Chỉ cần chú ý những dòng có CPU hoặc Memory cao bất thường.</div>

            <h4>2. Ba con số quan trọng</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🧠 CPU %</strong><p>Dưới 50% là thoải mái. Trên 90% kéo dài nghĩa là có ứng dụng đang “vắt kiệt” máy.</p></div>
                <div class="rich-card"><strong>💾 Memory (RAM)</strong><p>Dưới 70% tốt. Trên 85% máy bắt đầu ì, nên đóng bớt ứng dụng.</p></div>
                <div class="rich-card"><strong>💽 Disk %</strong><p>Lên 100% kéo dài là ổ cứng đang bận — chờ hoặc kiểm tra ứng dụng đang ghi dữ liệu.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Đọc bảng Processes</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cột</th><th>Nghĩa</th><th>Dấu hiệu cần chú ý</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Name</strong></td><td>Tên tiến trình</td><td>Tên lạ, không rõ nguồn gốc</td></tr>
                        <tr><td><strong>CPU</strong></td><td>% CPU đang dùng</td><td>Một dòng trên 60% liên tục</td></tr>
                        <tr><td><strong>Memory</strong></td><td>RAM đang chiếm (MB)</td><td>Trình duyệt chiếm trên 1 GB là bình thường nếu nhiều tab</td></tr>
                        <tr><td><strong>Disk</strong></td><td>% hoạt động ổ đĩa</td><td>100% kéo dài vài phút</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Mở Task Manager bằng <span class="keycap">Ctrl</span> + <span class="keycap">Shift</span> + <span class="keycap">Esc</span>.</li>
                    <li>Bấm tiêu đề cột <strong>CPU</strong> để sắp xếp — ứng dụng ngốn nhiều nhất lên đầu.</li>
                    <li>Chuyển sang tab <strong>Performance</strong> để xem đồ thị tổng.</li>
                    <li>Bấm vào từng mục (CPU / Memory / Disk) để xem chi tiết.</li>
                </ol>
            </div>

            <h4>2. End task — dùng đúng lúc</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Có nên End task?</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>Ứng dụng treo, không bấm được gì</td><td>✅ Có</td><td>Đây chính là công dụng của End task</td></tr>
                        <tr><td>Ứng dụng đang mở nhưng không dùng</td><td>✅ Có — hoặc bấm ✕</td><td>Giải phóng RAM</td></tr>
                        <tr><td>Tiến trình hệ thống như <code>explorer.exe</code></td><td>⚠️ Cẩn thận</td><td>Tắt sẽ mất Taskbar/Desktop; khởi động lại được nhưng dễ gây rối</td></tr>
                        <tr><td>Tiến trình lạ không rõ tên</td><td>⚠️ Hỏi người lớn</td><td>Có thể là driver hoặc bảo mật</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Trước khi End task, hãy lưu bài.</strong> Ứng dụng bị kết thúc sẽ mất phần chưa lưu. Với tệp đang viết, hãy thử <span class="keycap">Ctrl</span> + <span class="keycap">S</span> trước.</div>
        `,
        session3: `
            <h4>1. Quy trình 4 bước khi máy chậm</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Đo:</strong> mở Performance, xem CPU / Memory / Disk đang ở mức nào.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Xác định thủ phạm:</strong> sang Processes, sắp xếp theo CPU rồi theo Memory.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Xử lý nhẹ trước:</strong> đóng tab thừa, đóng cửa sổ không dùng.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Xử lý mạnh:</strong> End task ứng dụng treo, hoặc Restart máy nếu vẫn ì.</div></div>
            </div>

            <h4>2. Ba cách giải phóng hiệu năng</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách</th><th>Tác dụng</th><th>Mức độ</th></tr></thead>
                    <tbody>
                        <tr><td>Đóng ứng dụng / tab không dùng</td><td>Giải phóng RAM ngay</td><td>Nhẹ, an toàn</td></tr>
                        <tr><td>Disable Startup Apps</td><td>Giảm tải khi khởi động</td><td>Trung bình</td></tr>
                        <tr><td>Dọn ổ C: (Storage Sense)</td><td>Giảm nghẽn ổ đĩa</td><td>Trung bình</td></tr>
                        <tr><td>Restart máy</td><td>Xóa sạch RAM, làm mới tiến trình</td><td>Mạnh, hiệu quả</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Task Manager là “máy đo”, không phải “nút thần kỳ”. Đọc đúng số → biết đúng bệnh → chọn cách chữa nhẹ nhất trước.</div>
        `,
        tasks: [
            { id: "t28_1", text: "Mở Task Manager, ghi lại CPU / Memory / Disk % ở tab Performance khi máy đang mở 3 ứng dụng." },
            { id: "t28_2", text: "Ở tab Processes, sắp xếp theo CPU rồi ghi lại 3 tiến trình ngốn nhiều nhất và dung lượng RAM của chúng." },
            { id: "t28_3", text: "Đóng bớt ứng dụng không dùng, đo lại Performance và ghi lại mức giảm của RAM." }
        ],
        quiz: [
            { q: "Mở Task Manager bằng phím tắt nào?", options: ["A. Ctrl + Shift + Esc", "B. Ctrl + S", "C. Win + L", "D. Alt + F4"], ans: 0, exp: "Đây là phím tắt mở thẳng Task Manager." },
            { q: "Tab nào hiển thị đồ thị CPU/RAM theo thời gian thực?", options: ["A. Performance", "B. Processes", "C. App history", "D. Start-up"], ans: 0, exp: "Performance cho biểu đồ tài nguyên trực tiếp." },
            { q: "CPU ở mức nào được coi là thoải mái?", options: ["A. Dưới 50%", "B. Luôn trên 90%", "C. Đúng 100%", "D. 0%"], ans: 0, exp: "Dưới 50% là máy còn nhiều dư địa." },
            { q: "RAM trên 85% thì nên làm gì?", options: ["A. Đóng bớt ứng dụng không dùng", "B. Mở thêm ứng dụng", "C. Đổi hình nền", "D. Tắt màn hình"], ans: 0, exp: "Đóng ứng dụng giải phóng RAM ngay." },
            { q: "End task dùng khi nào?", options: ["A. Ứng dụng bị treo hoặc không dùng nữa", "B. Khi muốn tắt máy", "C. Khi muốn đổi mật khẩu", "D. Khi cài ứng dụng mới"], ans: 0, exp: "End task buộc dừng tiến trình." },
            { q: "Trước khi End task, bé nên làm gì?", options: ["A. Lưu bài (Ctrl + S)", "B. Đổi hình nền", "C. Tắt Wi-Fi", "D. Mở thêm tab"], ans: 0, exp: "Dữ liệu chưa lưu sẽ mất khi tiến trình bị dừng." },
            { q: "Disk lên 100% kéo dài nghĩa là gì?", options: ["A. Ổ cứng đang bận, máy sẽ ì", "B. Máy sắp hết pin", "C. Màn hình sắp hỏng", "D. Chuột bị lỗi"], ans: 0, exp: "Ổ đĩa bận làm mọi thao tác chậm lại." },
            { q: "Disable Startup Apps khác End task thế nào?", options: ["A. Disable bỏ khỏi danh sách tự khởi động; End task dừng tiến trình đang chạy", "B. Hai cái giống nhau", "C. End task xóa ứng dụng", "D. Disable xóa dữ liệu"], ans: 0, exp: "Disable là thiết lập lâu dài, End task là dừng ngay lúc này." },
            { q: "Máy chậm, đã đóng ứng dụng mà vẫn ì. Bước tiếp theo?", options: ["A. Restart máy", "B. Cài thêm phần mềm", "C. Xóa thư mục Windows", "D. Tắt Defender"], ans: 0, exp: "Restart làm sạch RAM và làm mới tiến trình." },
            { q: "Tiến trình lạ không rõ tên, bé nên làm gì?", options: ["A. Hỏi người lớn hoặc tra tên trước khi End task", "B. End task ngay", "C. Xóa ổ C:", "D. Tắt máy ngay"], ans: 0, exp: "Có thể là driver/bảo mật; cần kiểm tra trước." }
        ]
    },
29: {
        id: 29,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Chẩn đoán và tự xử lý các sự cố máy tính thường gặp",
        badge: "Thợ Săn Lỗi",
        desc: "Bình tĩnh khi máy gặp sự cố: quan sát, xác định phạm vi, thử cách đơn giản nhất trước và biết khi nào phải gọi người lớn.",
        session1: `
            <h4>1. Năm sự cố thường gặp nhất</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Sự cố</th><th>Dấu hiệu</th><th>Nguyên nhân thường gặp</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Máy chậm</strong></td><td>Mở ứng dụng lâu, quạt kêu to</td><td>Ổ C: đầy, nhiều Startup Apps, quá nhiều tab</td></tr>
                        <tr><td><strong>Không có mạng</strong></td><td>Biểu tượng Wi-Fi có dấu ⚠️</td><td>Router mất điện, sai mật khẩu, chế độ máy bay</td></tr>
                        <tr><td><strong>Ứng dụng treo</strong></td><td>Bấm không phản hồi, cửa sổ trắng</td><td>Hết RAM, lỗi ứng dụng, tệp bị hỏng</td></tr>
                        <tr><td><strong>Không có âm thanh</strong></td><td>Video chạy nhưng im lặng</td><td>Tắt tiếng, chọn sai thiết bị phát, loa hỏng</td></tr>
                        <tr><td><strong>Màn hình đen</strong></td><td>Máy vẫn chạy nhưng không hiện gì</td><td>Cáp lỏng, màn hình tắt, máy chưa khởi động xong</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Nguyên tắc đầu tiên: bình tĩnh.</strong> 90% sự cố không làm mất dữ liệu. Hoảng lên và bấm loạn sẽ làm mọi thứ tệ hơn.</div>

            <h4>2. Ba công cụ bé đã có</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>📊 Task Manager</strong><p>Xem ứng dụng nào treo, ngốn RAM, chiếm ổ đĩa.</p></div>
                <div class="rich-card"><strong>⚙️ Settings</strong><p>Kiểm tra Wi-Fi, âm thanh, màn hình, cập nhật.</p></div>
                <div class="rich-card"><strong>🛡️ Windows Security</strong><p>Quét virus khi máy có dấu hiệu lạ.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Quy trình chẩn đoán 4 bước</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>1. Quan sát</strong><br><em>chuyện gì xảy ra?</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>2. Xác định phạm vi</strong><br><em>một app hay cả máy?</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>3. Thử cách nhẹ nhất</strong><br><em>từ đơn giản đến mạnh</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>4. Ghi lại</strong><br><em>đã thử gì, kết quả sao</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Bước</th><th>Câu hỏi tự hỏi</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td>Quan sát</td><td>Thông báo lỗi ghi gì?</td><td>“No internet”, “App not responding”</td></tr>
                        <tr><td>Phạm vi</td><td>Chỉ một ứng dụng hay mọi thứ?</td><td>Chỉ Edge lỗi → do Edge; mọi app lỗi → do hệ thống</td></tr>
                        <tr><td>Thử nhẹ trước</td><td>Cách rẻ nhất là gì?</td><td>Tải lại trang → tắt/bật Wi-Fi → khởi động lại</td></tr>
                        <tr><td>Ghi lại</td><td>Lần sau gặp lại thì sao?</td><td>Ghi chú để không thử lại từ đầu</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Thứ tự thử từ nhẹ đến mạnh</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tải lại / mở lại:</strong> F5, đóng rồi mở lại ứng dụng.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Kiểm tra thiết lập:</strong> âm lượng, Wi-Fi, chế độ máy bay.</div></div>
                <div class="step"><span class="num">3</span><div><strong>End task ứng dụng treo:</strong> Task Manager → End task.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Đăng xuất / khởi động lại máy:</strong> giải quyết phần lớn lỗi tạm thời.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Kiểm tra cập nhật &amp; quét virus:</strong> có thể lỗi đã được vá.</div></div>
                <div class="step"><span class="num">6</span><div><strong>Nhờ người lớn:</strong> khi đã thử hết mà vẫn lỗi.</div></div>
            </div>
        `,
        session3: `
            <h4>1. Bảng tra nhanh 8 sự cố</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Sự cố</th><th>Thử ngay</th><th>Nếu vẫn lỗi</th></tr></thead>
                    <tbody>
                        <tr><td>Wi-Fi có dấu ⚠️</td><td>Bật/tắt Wi-Fi, kiểm tra chế độ máy bay</td><td>Khởi động lại router (nhờ người lớn)</td></tr>
                        <tr><td>Không có âm thanh</td><td>Xem biểu tượng loa, chọn đúng Output</td><td>Kiểm tra tai nghe/loa, chạy troubleshooter</td></tr>
                        <tr><td>Ứng dụng treo</td><td>Chờ 10 giây, rồi End task</td><td>Khởi động lại máy</td></tr>
                        <tr><td>Máy chậm bất thường</td><td>Đóng tab, xem Performance</td><td>Dọn ổ, Disable Startup, quét virus</td></tr>
                        <tr><td>Màn hình đen</td><td>Di chuột/bấm phím, kiểm tra cáp</td><td>Giữ nút nguồn 10 giây rồi bật lại</td></tr>
                        <tr><td>Không in được</td><td>Kiểm tra máy in đã bật và cùng Wi-Fi</td><td>Settings → Devices → Printers</td></tr>
                        <tr><td>Bàn phím gõ sai ký tự</td><td>Kiểm tra layout ngôn ngữ (VI/EN)</td><td>Settings → Time &amp; Language</td></tr>
                        <tr><td>Máy tự khởi động lại</td><td>Ghi lại thời điểm, kiểm tra cập nhật</td><td>Nhờ người lớn kiểm tra phần cứng</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Ba điều tuyệt đối không làm</h4>
            <div class="warn-box">⚠️ <strong>Không tự mở máy / tháo ốc:</strong> dễ mất bảo hành và có thể bị điện giật.<br>
            ⚠️ <strong>Không chạy “tool sửa lỗi” tải trên mạng:</strong> phần lớn là mã độc.<br>
            ⚠️ <strong>Không xóa thư mục hệ thống để “dọn lỗi”:</strong> làm Windows không khởi động được.</div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Thợ sửa giỏi không phải người biết nhiều mẹo, mà là người <strong>thử đúng thứ tự</strong> và <strong>ghi lại đã làm gì</strong>. Kiên nhẫn thắng may mắn.</div>
        `,
        tasks: [
            { id: "t29_1", text: "Tạo một sự cố nhỏ (mở 6 tab + 3 ứng dụng), dùng Task Manager xác định thủ phạm rồi xử lý. Ghi lại các bước đã làm." },
            { id: "t29_2", text: "Kiểm tra âm thanh: tắt tiếng rồi bật lại, đổi Output sang tai nghe và ghi lại cách khôi phục âm thanh." },
            { id: "t29_3", text: "Viết 'sổ tay sự cố' 5 dòng: sự cố – đã thử gì – kết quả, cho những lỗi em từng gặp." }
        ],
        quiz: [
            { q: "Bước đầu tiên khi máy gặp sự cố là gì?", options: ["A. Bình tĩnh quan sát thông báo lỗi", "B. Rút dây nguồn", "C. Cài lại Windows", "D. Xóa ổ C:"], ans: 0, exp: "Quan sát giúp xác định đúng vấn đề trước khi làm gì." },
            { q: "Máy chậm, quạt kêu to. Nguyên nhân thường gặp?", options: ["A. Ổ C: đầy hoặc nhiều Startup Apps", "B. Màn hình quá sáng", "C. Chuột hết pin", "D. Sai múi giờ"], ans: 0, exp: "Đây là hai nguyên nhân phổ biến nhất gây chậm." },
            { q: "Chỉ một ứng dụng bị treo, các ứng dụng khác vẫn bình thường. Nên làm gì?", options: ["A. End task ứng dụng đó", "B. Cài lại Windows", "C. Xóa ổ D:", "D. Đổi mật khẩu"], ans: 0, exp: "Phạm vi lỗi chỉ ở một ứng dụng thì xử lý riêng ứng dụng đó." },
            { q: "Wi-Fi có dấu ⚠️. Việc nên thử đầu tiên?", options: ["A. Tắt/bật Wi-Fi và kiểm tra chế độ máy bay", "B. Xóa tệp trong Documents", "C. Cài lại driver", "D. Mở Task Manager"], ans: 0, exp: "Cách nhẹ nhất trước: bật/tắt Wi-Fi, kiểm tra chế độ máy bay." },
            { q: "Màn hình đen nhưng máy vẫn chạy. Nên thử gì?", options: ["A. Di chuột, bấm phím, kiểm tra cáp màn hình", "B. Xóa thư mục Windows", "C. Cài thêm ứng dụng", "D. Tắt Defender"], ans: 0, exp: "Có thể màn hình đang tắt hoặc cáp lỏng." },
            { q: "Thứ tự xử lý sự cố đúng là gì?", options: ["A. Cách nhẹ nhất trước, mạnh dần", "B. Cài lại Windows trước", "C. Tháo máy trước", "D. Xóa dữ liệu trước"], ans: 0, exp: "Từ nhẹ đến mạnh giúp tránh mất dữ liệu không cần thiết." },
            { q: "Vì sao nên ghi lại đã thử gì?", options: ["A. Để không thử lại từ đầu và nhờ người lớn dễ hơn", "B. Để máy chạy nhanh hơn", "C. Để tăng dung lượng ổ", "D. Để đổi hình nền"], ans: 0, exp: "Ghi chú giúp chẩn đoán nhanh ở lần sau." },
            { q: "Không nên làm gì khi máy lỗi?", options: ["A. Tự tháo máy hoặc chạy tool sửa lỗi tải trên mạng", "B. Khởi động lại máy", "C. Kiểm tra Task Manager", "D. Hỏi người lớn"], ans: 0, exp: "Tháo máy có thể mất bảo hành; tool lạ thường chứa mã độc." },
            { q: "Đã thử hết cách mà vẫn lỗi. Nên làm gì?", options: ["A. Nhờ người lớn hoặc thợ kỹ thuật", "B. Tự tháo máy", "C. Xóa toàn bộ ổ C:", "D. Bỏ mặc"], ans: 0, exp: "Biết giới hạn của mình cũng là kỹ năng." },
            { q: "Bàn phím gõ ra ký tự lạ. Kiểm tra gì trước?", options: ["A. Layout ngôn ngữ (VI/EN)", "B. Độ phân giải màn hình", "C. Tần số quét", "D. Hình nền"], ans: 0, exp: "Sai layout ngôn ngữ là nguyên nhân phổ biến." }
        ]
    },
30: {
        id: 30,
        chapterId: 3,
        chapterTitle: "Chương 3 — Tùy biến và chăm sóc máy tính",
        title: "Dự án: Tối ưu và chăm sóc máy tính cá nhân",
        badge: "Kỹ Sư Chăm Sóc Máy",
        desc: "Tổng kết Chương 3 bằng dự án thật: đo sức khỏe máy, dọn ổ đĩa, cập nhật, quét virus, tắt Startup Apps và lập lịch chăm sóc hằng tuần.",
        session1: `
            <h4>1. Sáu chỉ số sức khỏe của một chiếc máy</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Chỉ số</th><th>Đo ở đâu</th><th>Mức tốt</th></tr></thead>
                    <tbody>
                        <tr><td>Dung lượng ổ C: trống</td><td>Settings → System → Storage</td><td>Trên 20%</td></tr>
                        <tr><td>RAM đang dùng</td><td>Task Manager → Performance</td><td>Dưới 70%</td></tr>
                        <tr><td>Số Startup Apps đang bật</td><td>Task Manager → Start-up</td><td>Tối đa 4–5 ứng dụng thật cần</td></tr>
                        <tr><td>Bản cập nhật</td><td>Settings → Update &amp; Security</td><td>“You're up to date”</td></tr>
                        <tr><td>Bảo vệ virus</td><td>Windows Security</td><td>Protected, real-time On</td></tr>
                        <tr><td>Bản sao lưu dữ liệu</td><td>OneDrive / ổ D:</td><td>Có ít nhất 1 bản</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Máy khỏe không phải máy mạnh nhất</strong>, mà là máy không bị nghẽn ở bất kỳ chỉ số nào.</div>

            <h4>2. Vì sao cần lịch chăm sóc?</h4>
            <p>Máy tính giống chiếc xe đạp: không hỏng ngay, nhưng bụi và thiếu hơi làm đi nặng dần. Chăm sóc 10 phút mỗi tuần tốt hơn sửa 2 giờ mỗi năm.</p>
        `,
        session2: `
            <h4>1. Lịch chăm sóc mẫu</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tần suất</th><th>Việc cần làm</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Hằng tuần</strong></td><td>Kiểm tra Windows Update, Quick scan virus, dọn Recycle Bin, đóng tab thừa</td></tr>
                        <tr><td><strong>Hằng tháng</strong></td><td>Dọn Temporary files (Clean now), Full scan, xem lại Startup Apps, dọn Downloads</td></tr>
                        <tr><td><strong>Hằng quý</strong></td><td>Sao lưu dữ liệu quan trọng, kiểm tra dung lượng từng ổ, gỡ ứng dụng không dùng</td></tr>
                        <tr><td><strong>Khi có dấu hiệu lạ</strong></td><td>Task Manager → xác định thủ phạm → xử lý từ nhẹ đến mạnh</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Checklist 10 bước của dự án</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div>Mở Settings → Storage, ghi lại Free space.</div></div>
                <div class="step"><span class="num">2</span><div>Bật Storage Sense và chọn Weekly.</div></div>
                <div class="step"><span class="num">3</span><div>Bấm Temporary files → Clean now, ghi lại dung lượng được dọn.</div></div>
                <div class="step"><span class="num">4</span><div>Mở Recycle Bin và Empty.</div></div>
                <div class="step"><span class="num">5</span><div>Kiểm tra Windows Update, cài bản mới nếu có.</div></div>
                <div class="step"><span class="num">6</span><div>Chạy Quick scan trong Windows Security.</div></div>
                <div class="step"><span class="num">7</span><div>Mở Task Manager → Start-up, Disable 1–2 ứng dụng không cần.</div></div>
                <div class="step"><span class="num">8</span><div>Xem Performance, ghi lại CPU / RAM / Disk.</div></div>
                <div class="step"><span class="num">9</span><div>Kiểm tra có bản sao lưu dữ liệu quan trọng (OneDrive / ổ D:).</div></div>
                <div class="step"><span class="num">10</span><div>Ghi lại “trước và sau” để thấy máy nhẹ hơn bao nhiêu.</div></div>
            </div>
        `,
        session3: `
            <h4>1. Báo cáo sức khỏe máy của em</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Chỉ số</th><th>Trước khi chăm sóc</th><th>Sau khi chăm sóc</th></tr></thead>
                    <tbody>
                        <tr><td>Free space ổ C:</td><td>… GB</td><td>… GB</td></tr>
                        <tr><td>RAM đang dùng</td><td>… %</td><td>… %</td></tr>
                        <tr><td>Startup Apps đang bật</td><td>… ứng dụng</td><td>… ứng dụng</td></tr>
                        <tr><td>Bản cập nhật</td><td>Có/không</td><td>Đã cập nhật</td></tr>
                        <tr><td>Quét virus</td><td>Chưa quét</td><td>Không phát hiện</td></tr>
                        <tr><td>Sao lưu</td><td>Chưa có</td><td>Đã có bản sao</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Cách trình bày:</strong> vẽ bảng “trước – sau” lên giấy A4, kèm 1 câu kết luận: “Máy của em tăng thêm … GB chỗ trống và giảm … % RAM sau khi chăm sóc.”</div>

            <h4>2. Tiêu chí tự đánh giá</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Đạt</th><th>Xuất sắc</th></tr></thead>
                    <tbody>
                        <tr><td>Dọn ổ đĩa</td><td>Đã Clean now + Empty Recycle Bin</td><td>Bật Storage Sense Weekly</td></tr>
                        <tr><td>Cập nhật &amp; bảo vệ</td><td>Đã check update + Quick scan</td><td>Đặt lịch Full scan hằng tháng</td></tr>
                        <tr><td>Startup Apps</td><td>Disable được 1 ứng dụng</td><td>Giải thích được vì sao giữ Defender/driver</td></tr>
                        <tr><td>Đo hiệu quả</td><td>Có số liệu trước – sau</td><td>Vẽ được bảng báo cáo rõ ràng</td></tr>
                        <tr><td>Sao lưu</td><td>Biết nơi sao lưu</td><td>Đã có bản sao thật của tệp quan trọng</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Sản phẩm cuối chương:</strong> một máy tính sạch hơn, nhanh hơn + một bảng báo cáo “trước – sau” + lịch chăm sóc dán cạnh màn hình. Đây là hành trang bước vào Chương 4 — Internet và phần mềm.</div>
        `,
        tasks: [
            { id: "t30_1", text: "Đo 6 chỉ số sức khỏe máy (dung lượng, RAM, Startup, Update, Defender, sao lưu) và ghi vào bảng trước – sau." },
            { id: "t30_2", text: "Chạy đủ 10 bước checklist của dự án trong bài giả lập, ghi lại dung lượng được dọn và số Startup Apps đã tắt." },
            { id: "t30_3", text: "Lập lịch chăm sóc tuần/tháng/quý của riêng em và dán cạnh màn hình; giải thích cho bố mẹ nghe 3 việc quan trọng nhất." }
        ],
        quiz: [
            { q: "Sáu chỉ số sức khỏe máy gồm những gì?", options: ["A. Dung lượng, RAM, Startup, Update, Defender, sao lưu", "B. Màu hình nền, font chữ, âm lượng, độ sáng, con trỏ, theme", "C. CPU, GPU, RAM, SSD, PSU, Mainboard", "D. Wi-Fi, Bluetooth, USB, HDMI, LAN, VGA"], ans: 0, exp: "Đây là 6 chỉ số được theo dõi trong dự án chăm sóc máy." },
            { q: "Free space ổ C: nên ở mức nào?", options: ["A. Trên 20%", "B. Dưới 5%", "C. Đúng 100%", "D. 0%"], ans: 0, exp: "Trên 20% giúp Windows có đủ chỗ làm việc." },
            { q: "Việc nào nên làm HẰNG TUẦN?", options: ["A. Kiểm tra Update, Quick scan, dọn Recycle Bin", "B. Cài lại Windows", "C. Thay ổ cứng", "D. Xóa thư mục Windows"], ans: 0, exp: "Đây là ba việc nhẹ, nhanh, nên làm mỗi tuần." },
            { q: "Full scan virus nên chạy bao lâu một lần?", options: ["A. Mỗi tháng", "B. Mỗi giờ", "C. Mỗi năm", "D. Không bao giờ"], ans: 0, exp: "Full scan kỹ hơn nên chạy hằng tháng." },
            { q: "Bấm Clean now trong Temporary files giúp gì?", options: ["A. Giải phóng dung lượng ổ C:", "B. Tăng RAM", "C. Tăng tốc mạng", "D. Đổi độ phân giải"], ans: 0, exp: "Xóa tệp tạm giúp ổ C: có thêm chỗ trống." },
            { q: "Startup Apps nên giữ lại những gì?", options: ["A. Bảo mật và driver cần thiết", "B. Mọi ứng dụng", "C. Chỉ game", "D. Chỉ ứng dụng chat"], ans: 0, exp: "Defender và driver cần chạy ngay từ đầu." },
            { q: "Sao lưu dữ liệu quan trọng để đâu?", options: ["A. OneDrive hoặc ổ D:", "B. Recycle Bin", "C. C:\\Windows", "D. Desktop"], ans: 0, exp: "Bản sao ở nơi khác giúp cứu dữ liệu khi ổ C: hỏng." },
            { q: "Mục đích của bảng 'trước – sau' là gì?", options: ["A. Thấy rõ hiệu quả chăm sóc bằng số liệu", "B. Trang trí màn hình", "C. Để in nhiều màu", "D. Để tăng dung lượng"], ans: 0, exp: "Số liệu giúp chứng minh việc chăm sóc có tác dụng." },
            { q: "Khi có dấu hiệu lạ, bước đầu tiên trong lịch chăm sóc là gì?", options: ["A. Mở Task Manager để xác định thủ phạm", "B. Cài lại Windows", "C. Tháo máy", "D. Xóa ổ D:"], ans: 0, exp: "Xác định nguyên nhân trước khi xử lý." },
            { q: "Máy khỏe nghĩa là gì?", options: ["A. Không bị nghẽn ở chỉ số nào, dữ liệu được sao lưu", "B. Có cấu hình mạnh nhất", "C. Có nhiều ứng dụng nhất", "D. Có hình nền đẹp nhất"], ans: 0, exp: "Sức khỏe là sự cân bằng, không phải cấu hình cao." }
        ]
    },
31: {
        id: 31,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Trình duyệt web Edge, URL và Bảo mật HTTPS",
        badge: "Nhà Thám Hiểm Web",
        desc: "Đọc hiểu một địa chỉ web, nhận ra dấu hiệu HTTPS an toàn, dùng thành thạo các nút của Edge và biết cách tránh trang giả mạo.",
        session1: `
            <h4>1. Trình duyệt là “chiếc xe” đưa bé lên Internet</h4>
            <p><strong>Microsoft Edge</strong> là trình duyệt có sẵn trong Windows 10. Nó nhận địa chỉ web, tải nội dung từ máy chủ và hiển thị cho bé xem.</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>🌐 Internet</strong><p>Mạng lưới toàn cầu nối hàng tỉ thiết bị.</p></div>
                <div class="rich-card"><strong>🏠 Website</strong><p>Ngôi nhà chứa nội dung, có địa chỉ riêng (URL).</p></div>
                <div class="rich-card"><strong>🚗 Trình duyệt</strong><p>Edge, Chrome, Firefox — chiếc xe đưa bé tới ngôi nhà đó.</p></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nút trên Edge</th><th>Công dụng</th></tr></thead>
                    <tbody>
                        <tr><td><strong>← →</strong></td><td>Quay lại / tiến tới trang vừa xem</td></tr>
                        <tr><td><strong>↻</strong></td><td>Tải lại trang (F5)</td></tr>
                        <tr><td><strong>🏠</strong></td><td>Về trang chủ / trang mới</td></tr>
                        <tr><td><strong>⭐</strong></td><td>Lưu trang yêu thích (bookmark)</td></tr>
                        <tr><td><strong>＋</strong></td><td>Mở thẻ (tab) mới — Ctrl + T</td></tr>
                            <tr><td><strong>⋯</strong></td><td>Menu: lịch sử, tải xuống, cài đặt</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Đọc một URL như đọc địa chỉ nhà</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>https://</strong><br><em>giao thức</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>edu.vn</strong><br><em>tên miền</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>/bai-hoc</strong><br><em>đường dẫn</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thành phần</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>https://</strong></td><td>Kết nối mã hóa, có ổ khóa 🔒</td><td>https://edu.vn</td></tr>
                        <tr><td><strong>http://</strong></td><td>Không mã hóa — không nhập mật khẩu</td><td>http://example.com</td></tr>
                        <tr><td><strong>Tên miền</strong></td><td>Tên “ngôi nhà” trên Internet</td><td>wikipedia.org</td></tr>
                        <tr><td><strong>.vn / .org / .edu</strong></td><td>Đuôi tên miền</td><td>edu.vn, wikipedia.org</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Ba dấu hiệu an toàn:</strong> có <strong>https://</strong>, có <strong>ổ khóa 🔒</strong>, tên miền <strong>đúng chính tả</strong> và không có ký tự lạ.</div>

            <h4>2. Trang giả mạo trông thế nào?</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tên miền gần giống:</strong> <code>faceb00k.com</code>, <code>micros0ft.com</code>.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đuôi lạ:</strong> <code>.win</code>, <code>.xyz</code>, <code>.top</code> cho trang đòi tiền/thông tin.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đòi mật khẩu/OTP</strong> ngay khi vừa vào.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Quà quá lớn</strong>: “Trúng iPhone 15”, “Nhận 10 triệu”.</div></div>
            </div>
        `,
        session3: `
            <h4>1. Quy trình 4 bước trước khi nhập thông tin</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Nhìn ổ khóa:</strong> có 🔒 và https:// chưa?</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đọc tên miền:</strong> đúng chính tả, đúng trang mình định vào?</div></div>
                <div class="step"><span class="num">3</span><div><strong>Tự gõ địa chỉ:</strong> không bấm link từ tin nhắn lạ.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Hỏi người lớn:</strong> nếu trang đòi tiền, OTP hoặc thông tin cá nhân.</div></div>
            </div>

            <h4>2. Ba thói quen dùng Edge an toàn</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔖 Lưu trang hay dùng</strong><p>Dùng ⭐ để lưu, lần sau mở từ bookmark — không cần bấm link lạ.</p></div>
                <div class="rich-card"><strong>🧹 Đóng tab không dùng</strong><p>Mỗi tab chiếm RAM; 20 tab làm máy ì.</p></div>
                <div class="rich-card"><strong>🕵️ Duyệt riêng tư khi cần</strong><p>Ctrl + Shift + N mở InPrivate — không lưu lịch sử trên máy dùng chung.</p></div>
            </div>
            <div class="warn-box">⚠️ <strong>Không bao giờ nhập mật khẩu vào trang mở từ tin nhắn.</strong> Hãy tự gõ địa chỉ chính thức hoặc dùng bookmark đã lưu.</div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Trình duyệt chỉ hiển thị những gì máy chủ gửi. Việc kiểm tra địa chỉ và ổ khóa là của chính bé.</div>
        `,
        tasks: [
            { id: "t31_1", text: "Mở Edge, lần lượt vào edu.vn và wikipedia.org. Ghi lại địa chỉ đầy đủ và dấu hiệu HTTPS của từng trang." },
            { id: "t31_2", text: "Dùng Ctrl + T mở 3 thẻ, lưu một trang bằng ⭐ rồi mở lại từ bookmark." },
            { id: "t31_3", text: "Viết 3 dấu hiệu trang web an toàn và 3 dấu hiệu trang giả mạo, giải thích cho bố mẹ nghe." }
        ],
        quiz: [
            { q: "Trình duyệt web dùng để làm gì?", options: ["A. Mở và hiển thị website", "B. Soạn văn bản", "C. Diệt virus", "D. Quản lý tệp"], ans: 0, exp: "Edge, Chrome, Firefox là trình duyệt." },
            { q: "https:// cho biết điều gì?", options: ["A. Kết nối được mã hóa, có ổ khóa", "B. Trang rất nổi tiếng", "C. Trang miễn phí", "D. Trang của trường học"], ans: 0, exp: "HTTPS mã hóa dữ liệu giữa trình duyệt và máy chủ." },
            { q: "Phần nào trong URL là tên miền?", options: ["A. edu.vn", "B. https://", "C. /bai-hoc", "D. www"], ans: 0, exp: "Tên miền là phần ngay sau giao thức." },
            { q: "Trang nào đáng ngờ nhất?", options: ["A. faceb00k.com", "B. wikipedia.org", "C. edu.vn", "D. github.com"], ans: 0, exp: "Số 0 thay chữ o là chiêu giả mạo phổ biến." },
            { q: "Tổ hợp mở thẻ mới trong Edge?", options: ["A. Ctrl + T", "B. Ctrl + W", "C. Alt + F4", "D. Win + E"], ans: 0, exp: "Ctrl + T mở tab mới; Ctrl + W đóng tab." },
            { q: "Nên nhập mật khẩu khi nào?", options: ["A. Khi địa chỉ có https, đúng tên miền và do em tự gõ", "B. Khi bấm link từ tin nhắn", "C. Khi trang đòi OTP", "D. Khi trang hứa tặng quà"], ans: 0, exp: "Tự gõ địa chỉ chính thức là cách an toàn nhất." },
            { q: "Muốn quay lại trang vừa xem, bấm nút nào?", options: ["A. ←", "B. ＋", "C. ⭐", "D. ⋯"], ans: 0, exp: "Nút ← là Back." },
            { q: "InPrivate (Ctrl+Shift+N) dùng khi nào?", options: ["A. Khi dùng máy chung và không muốn lưu lịch sử", "B. Khi muốn tải nhanh hơn", "C. Khi muốn in tài liệu", "D. Khi cài ứng dụng"], ans: 0, exp: "InPrivate không lưu lịch sử trên máy." },
            { q: "Đuôi tên miền nào thường bị dùng cho trang lừa đảo?", options: ["A. .win, .xyz, .top", "B. .edu, .gov", "C. .vn", "D. .org"], ans: 0, exp: "Các đuôi rẻ, ít kiểm soát hay bị lạm dụng." },
            { q: "Thói quen nào giúp tránh trang giả mạo?", options: ["A. Lưu trang hay dùng bằng bookmark", "B. Bấm mọi link được gửi", "C. Tắt HTTPS", "D. Dùng nhiều tab nhất có thể"], ans: 0, exp: "Bookmark giúp mở đúng trang chính thức." }
        ]
    },
32: {
        id: 32,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Kỹ năng tìm kiếm thông tin thông minh trên Google",
        badge: "Bậc Thầy Tìm Kiếm",
        desc: "Chọn từ khóa đúng, dùng dấu ngoặc kép và các toán tử tìm kiếm, đánh giá độ tin cậy của kết quả và ghi lại nguồn đã dùng.",
        session1: `
            <h4>1. Từ khóa quyết định một nửa kết quả</h4>
            <p>Máy tìm kiếm không hiểu câu hỏi dài như con người. Nó so khớp <strong>từ khóa</strong> với nội dung trang web. Vì vậy chọn từ khóa là kỹ năng quan trọng nhất.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Câu hỏi của bé</th><th>Từ khóa tốt</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>“Làm sao để máy tính chạy nhanh hơn ạ?”</td><td><code>máy tính chậm windows 10 cách sửa</code></td><td>Bỏ từ đệm, thêm bối cảnh</td></tr>
                        <tr><td>“Cho con hỏi con mèo ăn gì?”</td><td><code>mèo ăn gì</code></td><td>Ngắn, đúng chủ đề</td></tr>
                        <tr><td>“Bài tập toán lớp 5 trang 20”</td><td><code>toán lớp 5 trang 20 giải</code></td><td>Có môn, lớp, số trang, từ “giải”</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Bốn mẹo chọn từ khóa:</strong> bỏ từ đệm (ạ, nhé, cho con hỏi), thêm bối cảnh (windows 10, lớp 5), dùng danh từ cụ thể, và thử 2–3 cách viết khác nhau.</div>

            <h4>2. Ba toán tử hữu ích nhất</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Toán tử</th><th>Ví dụ</th><th>Tác dụng</th></tr></thead>
                    <tbody>
                        <tr><td><strong>"..."</strong> (ngoặc kép)</td><td><code>"phím tắt windows 10"</code></td><td>Tìm đúng cụm từ, không tách rời</td></tr>
                        <tr><td><strong>site:</strong></td><td><code>site:edu.vn toán lớp 5</code></td><td>Chỉ tìm trong một website</td></tr>
                        <tr><td><strong>-</strong> (trừ)</td><td><code>python -rắn</code></td><td>Loại bỏ kết quả không liên quan</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Đánh giá độ tin cậy của kết quả</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Dấu hiệu đáng tin</th><th>Dấu hiệu cần cảnh giác</th></tr></thead>
                    <tbody>
                        <tr><td>Tên miền chính thức: .edu, .gov, .org uy tín</td><td>Tên miền lạ, nhiều số, đuôi .xyz/.top</td></tr>
                        <tr><td>Có tác giả, ngày cập nhật rõ ràng</td><td>Không ghi tác giả, không có ngày</td></tr>
                        <tr><td>Nội dung giải thích, có ví dụ</td><td>Chỉ toàn quảng cáo, nút tải về nhấp nháy</td></tr>
                        <tr><td>Được nhiều nguồn khác nhắc lại</td><td>Chỉ một trang duy nhất nói vậy</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Kiểm tra chéo 3 nguồn</span>
                <ol>
                    <li>Tìm cùng câu hỏi, mở <strong>3 kết quả</strong> khác nhau.</li>
                    <li>So sánh: các trang có nói giống nhau không?</li>
                    <li>Nếu khác nhau, ưu tiên trang chính thức (trường học, cơ quan, bách khoa).</li>
                    <li>Ghi lại nguồn đã dùng để trích dẫn khi làm bài.</li>
                </ol>
            </div>
            <div class="warn-box">⚠️ <strong>“Nhiều lượt thích” không phải bằng chứng đúng.</strong> Một bài viết lan truyền vẫn có thể sai. Hãy kiểm tra nguồn gốc.</div>
        `,
        session3: `
            <h4>1. Tìm kiếm có mục đích — 4 bước</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Xác định cần tìm gì:</strong> một con số, một cách làm, hay một khái niệm?</div></div>
                <div class="step"><span class="num">2</span><div><strong>Viết từ khóa:</strong> 3–6 từ, có bối cảnh.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đọc tiêu đề + mô tả</strong> trước khi bấm: có đúng chủ đề không?</div></div>
                <div class="step"><span class="num">4</span><div><strong>Ghi nguồn:</strong> tên trang + đường dẫn, để dùng lại hoặc trích dẫn.</div></div>
            </div>

            <h4>2. Ba lỗi tìm kiếm thường gặp</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>❌ Gõ cả câu hỏi dài</strong><p>“Cho con hỏi làm thế nào để…” → máy bỏ sót từ khóa quan trọng.</p></div>
                <div class="rich-card"><strong>❌ Bấm kết quả quảng cáo</strong><p>Dòng đầu có chữ “Được tài trợ” / “Ad” — thường là quảng cáo, không phải nội dung tốt nhất.</p></div>
                <div class="rich-card"><strong>❌ Tin ngay kết quả đầu</strong><p>Kết quả đầu chưa chắc đúng nhất. Hãy so 2–3 trang.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Tìm kiếm giỏi = <strong>từ khóa gọn</strong> + <strong>kiểm tra chéo</strong> + <strong>ghi lại nguồn</strong>. Ba kỹ năng này dùng được cả đời.</div>
        `,
        tasks: [
            { id: "t32_1", text: "Tìm 'máy tính chậm windows 10 cách sửa' rồi thử lại với 'cách làm máy tính nhanh hơn ạ'. So sánh 2 kết quả." },
            { id: "t32_2", text: "Dùng toán tử ngoặc kép và site: để tìm tài liệu trên một trang .edu. Ghi lại 2 kết quả tốt nhất." },
            { id: "t32_3", text: "Chọn một câu hỏi, mở 3 trang khác nhau và ghi lại trang nào đáng tin hơn — kèm lý do." }
        ],
        quiz: [
            { q: "Từ khóa nào tốt nhất để tìm cách sửa máy chậm?", options: ["A. máy tính chậm windows 10 cách sửa", "B. cho con hỏi làm sao ạ", "C. máy tính", "D. giúp em với"], ans: 0, exp: "Từ khóa gọn, có bối cảnh cho kết quả chính xác hơn." },
            { q: "Dấu ngoặc kép trong tìm kiếm có tác dụng gì?", options: ["A. Tìm đúng cụm từ đó", "B. Tìm nhiều kết quả hơn", "C. Xóa kết quả", "D. Dịch sang tiếng Anh"], ans: 0, exp: "\"cụm từ\" buộc máy tìm nguyên cụm." },
            { q: "Toán tử site: dùng để làm gì?", options: ["A. Chỉ tìm trong một website", "B. Tìm mọi website", "C. Tìm ảnh", "D. Tìm video"], ans: 0, exp: "site:edu.vn giới hạn kết quả trong trang đó." },
            { q: "Dấu trừ trong tìm kiếm có tác dụng gì?", options: ["A. Loại bỏ kết quả chứa từ đó", "B. Thêm kết quả", "C. Đổi ngôn ngữ", "D. Tìm số âm"], ans: 0, exp: "python -rắn sẽ bỏ kết quả về con rắn." },
            { q: "Kết quả nào đáng tin hơn?", options: ["A. Trang .edu có tác giả và ngày cập nhật", "B. Trang không ghi tác giả", "C. Trang toàn quảng cáo", "D. Trang có nhiều nút tải nhấp nháy"], ans: 0, exp: "Nguồn chính thức, có tác giả và ngày cập nhật đáng tin hơn." },
            { q: "Vì sao phải kiểm tra chéo 2–3 nguồn?", options: ["A. Một trang có thể sai hoặc thiên lệch", "B. Để tìm nhanh hơn", "C. Để tăng lượt xem", "D. Để lưu bookmark"], ans: 0, exp: "So sánh nhiều nguồn giúp phát hiện thông tin sai." },
            { q: "Dòng kết quả có chữ 'Được tài trợ' nghĩa là gì?", options: ["A. Đó là quảng cáo", "B. Đó là trang chính thức", "C. Đó là trang của trường", "D. Đó là kết quả đúng nhất"], ans: 0, exp: "Đó là quảng cáo trả tiền, không phải kết quả tự nhiên tốt nhất." },
            { q: "Cách tìm đúng cụm 'phím tắt windows 10'?", options: ["A. Đặt trong ngoặc kép", "B. Gõ không dấu", "C. Thêm dấu trừ", "D. Viết hoa toàn bộ"], ans: 0, exp: "Ngoặc kép giữ nguyên cụm từ." },
            { q: "Nên ghi lại nguồn khi nào?", options: ["A. Luôn luôn, khi dùng thông tin để làm bài", "B. Không bao giờ", "C. Chỉ khi nguồn nước ngoài", "D. Chỉ khi có ảnh"], ans: 0, exp: "Ghi nguồn giúp trích dẫn và kiểm tra lại sau." },
            { q: "Lỗi nào khiến kết quả tìm kiếm kém?", options: ["A. Gõ cả câu hỏi dài có nhiều từ đệm", "B. Dùng 3–6 từ khóa", "C. Thêm bối cảnh", "D. Thử nhiều cách viết"], ans: 0, exp: "Từ đệm làm loãng từ khóa chính." }
        ]
    },
33: {
        id: 33,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Tải tệp tin và nhận diện nguồn tải đáng tin cậy",
        badge: "Thợ Săn Nguồn Tải",
        desc: "Biết tệp tải về nằm ở đâu, kiểm tra đuôi tệp trước khi mở, nhận diện nguồn tải an toàn và tránh bẫy nút “Download” giả.",
        session1: `
            <h4>1. Tải xuống là gì?</h4>
            <p><strong>Tải xuống</strong> (download) là sao chép một tệp từ máy chủ trên Internet về máy của bé. Mặc định Edge lưu vào thư mục <strong>Downloads</strong>.</p>
            <div class="win10-box">
                <span class="win10-tag">Thao tác Windows 10</span>
                <ol>
                    <li>Bấm <strong>⋯</strong> trên Edge → <strong>Downloads</strong> (hoặc <span class="keycap">Ctrl</span> + <span class="keycap">J</span>) để xem danh sách tải về.</li>
                    <li>Mở File Explorer → <strong>Downloads</strong> để thấy tệp thật trên máy.</li>
                    <li>Bật hiển thị đuôi tệp để biết mình vừa tải loại gì.</li>
                    <li>Tệp xong việc nên xóa để ổ C: không đầy.</li>
                </ol>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Đuôi tệp</th><th>Dùng để</th><th>Mức rủi ro</th></tr></thead>
                    <tbody>
                        <tr><td><code>.pdf</code>, <code>.docx</code>, <code>.pptx</code></td><td>Tài liệu học tập</td><td>Thấp</td></tr>
                        <tr><td><code>.png</code>, <code>.jpg</code>, <code>.mp4</code></td><td>Ảnh, video</td><td>Thấp</td></tr>
                        <tr><td><code>.zip</code>, <code>.rar</code></td><td>Tệp nén nhiều tệp</td><td>Trung bình — giải nén rồi mới xem</td></tr>
                        <tr><td><code>.exe</code>, <code>.msi</code></td><td>Bộ cài chương trình</td><td><strong>Cao</strong> — chỉ từ nguồn tin cậy</td></tr>
                        <tr><td><code>.bat</code>, <code>.cmd</code>, <code>.scr</code></td><td>Kịch bản chạy lệnh</td><td><strong>Rất cao</strong> — không mở khi không hiểu</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Ba nguồn tải đáng tin</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>✅ Trang chính thức</strong><p>Website của chính nhà sản xuất (microsoft.com, mozilla.org).</p></div>
                <div class="rich-card"><strong>✅ Microsoft Store</strong><p>Ứng dụng được kiểm duyệt, cập nhật tự động.</p></div>
                <div class="rich-card"><strong>✅ Trang trường / cơ quan</strong><p>Tài liệu học tập từ .edu, .gov.</p></div>
            </div>
            <h4>2. Năm dấu hiệu nguồn tải xấu</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Nút Download giả:</strong> nhiều nút cùng ghi “DOWNLOAD” nhưng chỉ một cái thật — thường cái to, nhấp nháy là quảng cáo.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đòi điền khảo sát</strong> trước khi cho tải.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đòi tắt diệt virus</strong> hoặc cài thêm phần mềm phụ.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Tên tệp đáng ngờ:</strong> <code>setup_free_full_crack.exe</code>.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Đuôi đôi:</strong> <code>phim.mp4.exe</code> — đuôi cuối mới là thật.</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>Chỉ bấm nút tải khi đã đọc tên miền.</strong> Kẻ xấu đặt quảng cáo có nút Download giả ngay trên trang tải thật.</div>
        `,
        session3: `
            <h4>1. Quy trình 5 bước tải an toàn</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Xác định nguồn:</strong> Store hay trang chính thức? Không rõ thì dừng.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đọc tên miền</strong> trên thanh địa chỉ trước khi bấm.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Tải về</strong> rồi mở Downloads kiểm tra tên + đuôi.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Quét trước khi mở</strong> nếu là .exe / .zip (Defender quét tự động khi mở).</div></div>
                <div class="step"><span class="num">5</span><div><strong>Dọn tệp cài</strong> sau khi dùng xong.</div></div>
            </div>

            <h4>2. Khi tệp tải về không mở được</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Hiện tượng</th><th>Nguyên nhân</th><th>Cách xử lý</th></tr></thead>
                    <tbody>
                        <tr><td>Tải xong nhưng dung lượng 0 KB</td><td>Tải lỗi hoặc trang chặn</td><td>Tải lại, kiểm tra mạng</td></tr>
                        <tr><td>“Windows protected your PC”</td><td>Tệp .exe không rõ nguồn</td><td>Đóng lại, không bấm Run anyway</td></tr>
                        <tr><td>Mở ra ký tự lộn xộn</td><td>Chọn sai ứng dụng</td><td>Open with → chọn đúng app</td></tr>
                        <tr><td>Trình duyệt chặn tải</td><td>Tệp bị đánh dấu nguy hiểm</td><td>Không bỏ qua cảnh báo; hỏi người lớn</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Nguồn tải quan trọng hơn tên tệp. Một tệp có tên đẹp từ nguồn xấu vẫn nguy hiểm; một tệp đơn giản từ nguồn tốt thì an toàn.</div>
        `,
        tasks: [
            { id: "t33_1", text: "Mở Edge → Downloads (Ctrl+J), sau đó mở thư mục Downloads trong File Explorer và bật hiển thị đuôi tệp." },
            { id: "t33_2", text: "Liệt kê 5 tệp em từng tải, ghi đuôi và đánh dấu tệp nào cần cẩn thận." },
            { id: "t33_3", text: "Viết 5 dấu hiệu nguồn tải xấu và giải thích vì sao không bao giờ tắt diệt virus để cài phần mềm." }
        ],
        quiz: [
            { q: "Edge lưu tệp tải về ở đâu mặc định?", options: ["A. Thư mục Downloads", "B. Desktop", "C. C:\\Windows", "D. Recycle Bin"], ans: 0, exp: "Downloads là thư mục mặc định cho tệp tải về." },
            { q: "Tổ hợp mở danh sách tải xuống trong Edge?", options: ["A. Ctrl + J", "B. Ctrl + T", "C. Ctrl + S", "D. Win + E"], ans: 0, exp: "Ctrl + J mở trang Downloads." },
            { q: "Đuôi tệp nào nguy hiểm nhất?", options: ["A. .exe", "B. .pdf", "C. .png", "D. .docx"], ans: 0, exp: ".exe là chương trình chạy được, có thể chứa mã độc." },
            { q: "Tệp 'phim.mp4.exe' thực chất là gì?", options: ["A. Chương trình .exe giả làm video", "B. Video chất lượng cao", "C. Tệp nén", "D. Tài liệu PDF"], ans: 0, exp: "Đuôi cuối cùng quyết định loại tệp." },
            { q: "Nguồn tải nào đáng tin nhất?", options: ["A. Microsoft Store hoặc trang chính thức của hãng", "B. Link trong tin nhắn lạ", "C. Trang tải miễn phí không rõ nguồn", "D. Quảng cáo nhấp nháy"], ans: 0, exp: "Store và trang chính thức được kiểm duyệt." },
            { q: "Trang có nhiều nút 'DOWNLOAD' nhấp nháy. Bé nên làm gì?", options: ["A. Không bấm; tìm nút tải thật hoặc đổi nguồn", "B. Bấm nút to nhất", "C. Bấm hết các nút", "D. Tắt diệt virus"], ans: 0, exp: "Nút nhấp nháy thường là quảng cáo dẫn tới mã độc." },
            { q: "Windows báo 'Windows protected your PC'. Nên làm gì?", options: ["A. Đóng lại, không bấm Run anyway", "B. Bấm Run anyway", "C. Tắt Defender", "D. Tải lại nhiều lần"], ans: 0, exp: "Đây là cảnh báo tệp không rõ nguồn." },
            { q: "Tải xong một tệp .zip, nên làm gì trước khi dùng?", options: ["A. Giải nén và xem bên trong", "B. Chạy trực tiếp", "C. Đổi tên thành .exe", "D. Tắt diệt virus"], ans: 0, exp: "Tệp nén cần giải nén để biết nội dung thật." },
            { q: "Sau khi cài xong, tệp cài nên làm gì?", options: ["A. Xóa để tiết kiệm dung lượng", "B. Giữ mãi trong Downloads", "C. Chuyển vào C:\\Windows", "D. Đổi tên thành .txt"], ans: 0, exp: "Bộ cài đã dùng xong không cần giữ." },
            { q: "Tải về tệp 0 KB nghĩa là gì?", options: ["A. Tải lỗi hoặc bị chặn — cần tải lại", "B. Tệp rỗng có ích", "C. Máy hết pin", "D. Đã cài xong"], ans: 0, exp: "Tệp 0 KB là dấu hiệu tải thất bại." }
        ]
    },
34: {
        id: 34,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Phân loại phần mềm: Freeware, Shareware, Open Source",
        badge: "Chuyên Gia Phần Mềm",
        desc: "Phân biệt phần mềm miễn phí, dùng thử, mã nguồn mở và trả phí; biết quyền gì mình có khi dùng mỗi loại.",
        session1: `
            <h4>1. Bốn loại phần mềm bé sẽ gặp</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Loại</th><th>Nghĩa</th><th>Ví dụ</th><th>Bé được làm gì?</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Freeware</strong></td><td>Miễn phí, nhưng <em>không</em> công khai mã nguồn</td><td>Zoom, Adobe Reader</td><td>Dùng thoải mái, không sửa mã</td></tr>
                        <tr><td><strong>Shareware</strong></td><td>Dùng thử vài ngày rồi phải mua</td><td>WinRAR (bản dùng thử), nhiều tiện ích</td><td>Dùng thử, mua nếu tiếp tục dùng</td></tr>
                        <tr><td><strong>Open Source</strong></td><td>Miễn phí <em>và</em> công khai mã nguồn</td><td>VLC, Firefox, Scratch, Python</td><td>Dùng, xem và học từ mã nguồn</td></tr>
                        <tr><td><strong>Trả phí (Commercial)</strong></td><td>Mua giấy phép</td><td>Microsoft Office, Photoshop</td><td>Dùng khi có giấy phép hợp lệ</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Freeware ≠ Open Source.</strong> Careful! Miễn phí chỉ nói về <em>tiền</em>; mã nguồn mở nói về <em>quyền xem và sửa mã</em>. Một phần mềm có thể miễn phí nhưng đóng mã.</div>

            <h4>2. Vì sao nhiều phần mềm miễn phí?</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🎓 Cộng đồng làm vì đam mê</strong><p>VLC, Scratch — hàng nghìn người cùng đóng góp.</p></div>
                <div class="rich-card"><strong>🏢 Hãng dùng bản miễn phí để quảng cáo</strong><p>Bản cơ bản miễn phí, bản nâng cao trả tiền.</p></div>
                <div class="rich-card"><strong>📣 Thu tiền từ quảng cáo/ủng hộ</strong><p>Vẫn miễn phí nhưng có thể có quảng cáo.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Đọc bảng so sánh để chọn đúng</h4>
            <table class="scroll-table lesson-table">
                <thead><tr><th>Nhu cầu</th><th>Lựa chọn hợp lý</th></tr></thead>
                <tbody>
                    <tr><td>Gõ văn bản đơn giản</td><td>Notepad (có sẵn) hoặc LibreOffice Writer (open source)</td></tr>
                    <tr><td>Xem video mọi định dạng</td><td>VLC (open source, miễn phí)</td></tr>
                    <tr><td>Lập trình kéo thả</td><td>Scratch (miễn phí, open source)</td></tr>
                    <tr><td>Chỉnh ảnh cơ bản</td><td>Paint (có sẵn) hoặc GIMP (open source)</td></tr>
                    <tr><td>Soạn thảo chuyên nghiệp</td><td>Microsoft Word (trả phí) — nhờ người lớn mua</td></tr>
                </tbody>
            </table>
            <div class="warn-box">⚠️ <strong>Bản “dùng thử” hết hạn</strong> sẽ nhắc mua hoặc ngừng hoạt động. Không tìm “key crack” — vừa vi phạm pháp luật vừa dễ dính mã độc.</div>

            <h4>2. Ba câu hỏi trước khi cài bất kỳ phần mềm nào</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Có bản miễn phí/open source làm được việc này không?</strong> Thường là có.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Phần mềm này có cần quyền quản trị / micro / camera không?</strong> Nếu không cần mà vẫn đòi → cảnh giác.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Ai là nhà phát hành?</strong> Tên tuổi rõ ràng, có trang chính thức.</div></div>
            </div>
        `,
        session3: `
            <h4>1. Giấy phép là gì?</h4>
            <p><strong>Giấy phép</strong> (license) là bản thỏa thuận nói bé <em>được phép</em> làm gì với phần mềm. Có bốn mức quyền thường gặp:</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Quyền</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Dùng</strong></td><td>Chạy phần mềm trên máy của mình</td></tr>
                        <tr><td><strong>Xem mã nguồn</strong></td><td>Đọc cách nó được viết (chỉ open source)</td></tr>
                        <tr><td><strong>Sửa</strong></td><td>Thay đổi mã để phù hợp nhu cầu</td></tr>
                        <tr><td><strong>Chia sẻ lại</strong></td><td>Phát hành bản đã sửa cho người khác</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Sắp học ở bài 37–38:</strong> giấy phép MIT, GPL, Creative Commons — những “luật chơi” của phần mềm và nội dung số.</div>

            <h4>2. Bảng phân loại nhanh</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Đặc điểm</th><th>Freeware</th><th>Shareware</th><th>Open Source</th><th>Trả phí</th></tr></thead>
                    <tbody>
                        <tr><td>Mất tiền?</td><td>Không</td><td>Sau thời gian thử</td><td>Không</td><td>Có</td></tr>
                        <tr><td>Công khai mã?</td><td>Không</td><td>Không</td><td>Có</td><td>Không</td></tr>
                        <tr><td>Được sửa mã?</td><td>Không</td><td>Không</td><td>Có (theo giấy phép)</td><td>Không</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Biết loại phần mềm giúp bé chọn đúng: <strong>miễn phí để học</strong>, <strong>trả phí khi thật cần</strong>, <strong>mã nguồn mở để học cách người ta viết code</strong>.</div>
        `,
        tasks: [
            { id: "t34_1", text: "Tìm 3 phần mềm open source em có thể dùng cho việc học và ghi lại chúng dùng để làm gì." },
            { id: "t34_2", text: "Mở Microsoft Store, tìm 2 ứng dụng miễn phí và 1 ứng dụng trả phí; ghi lại giá và tính năng khác nhau." },
            { id: "t34_3", text: "Vẽ bảng 4 cột Freeware / Shareware / Open Source / Trả phí và điền 2 ví dụ mỗi loại." }
        ],
        quiz: [
            { q: "Freeware là gì?", options: ["A. Phần mềm miễn phí nhưng không công khai mã nguồn", "B. Phần mềm phải mua", "C. Phần mềm công khai mã nguồn", "D. Phần mềm chỉ dùng thử 30 ngày"], ans: 0, exp: "Miễn phí về tiền nhưng mã nguồn vẫn đóng." },
            { q: "Open Source khác Freeware ở điểm nào?", options: ["A. Công khai mã nguồn để xem và sửa", "B. Đắt hơn", "C. Không dùng được lâu", "D. Không có giao diện"], ans: 0, exp: "Open source cho phép xem/sửa mã theo giấy phép." },
            { q: "Shareware là gì?", options: ["A. Dùng thử một thời gian rồi phải mua", "B. Miễn phí vĩnh viễn", "C. Luôn có mã nguồn mở", "D. Phần mềm của Microsoft"], ans: 0, exp: "Shareware là bản dùng thử có giới hạn." },
            { q: "Phần mềm nào là open source?", options: ["A. VLC", "B. Microsoft Office", "C. Photoshop", "D. Windows 10"], ans: 0, exp: "VLC, Firefox, Scratch, Python là open source." },
            { q: "Hết hạn dùng thử, bé nên làm gì?", options: ["A. Nhờ người lớn mua hoặc tìm phần mềm miễn phí thay thế", "B. Tìm key crack", "C. Tắt diệt virus", "D. Đổi ngày hệ thống"], ans: 0, exp: "Crack vi phạm bản quyền và thường kèm mã độc." },
            { q: "Câu hỏi nào KHÔNG cần hỏi trước khi cài?", options: ["A. Phần mềm có màu gì", "B. Có bản miễn phí làm được việc đó không", "C. Phần mềm đòi quyền gì", "D. Ai là nhà phát hành"], ans: 0, exp: "Màu sắc không phải tiêu chí an toàn." },
            { q: "Phần mềm miễn phí có luôn không có quảng cáo?", options: ["A. Không — nhiều phần mềm miễn phí có quảng cáo", "B. Có — miễn phí là không quảng cáo", "C. Chỉ open source mới có quảng cáo", "D. Chỉ phần mềm trả phí có quảng cáo"], ans: 0, exp: "Quảng cáo là cách nhiều phần mềm miễn phí tồn tại." },
            { q: "Giấy phép phần mềm nói điều gì?", options: ["A. Bé được phép làm gì với phần mềm đó", "B. Giá của máy tính", "C. Tốc độ mạng", "D. Kích thước màn hình"], ans: 0, exp: "License quy định quyền dùng, xem, sửa, chia sẻ." },
            { q: "Phần mềm nào có sẵn trong Windows và miễn phí?", options: ["A. Notepad", "B. Photoshop", "C. Microsoft Word", "D. WinRAR bản đầy đủ"], ans: 0, exp: "Notepad, Paint, Calculator là ứng dụng có sẵn miễn phí." },
            { q: "Vì sao nên ưu tiên thử bản miễn phí trước khi mua?", options: ["A. Để biết phần mềm có phù hợp nhu cầu không", "B. Để dùng miễn phí mãi mãi", "C. Để bán lại giấy phép", "D. Để tăng dung lượng ổ"], ans: 0, exp: "Thử trước giúp tránh mua phần mềm không cần." }
        ]
    },
35: {
        id: 35,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Khám phá các nền tảng game PC an toàn",
        badge: "Game Thủ Thông Thái",
        desc: "Chọn nơi tải game an toàn, nhận diện game lừa đảo và biết cách cân bằng thời gian chơi với học tập.",
        session1: `
            <h4>1. Bốn nơi có game lành mạnh</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nơi</th><th>Đặc điểm</th><th>An toàn?</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Microsoft Store</strong></td><td>Game đã kiểm duyệt, cài/gỡ dễ</td><td>✅ Cao</td></tr>
                        <tr><td><strong>Trang chủ hãng game</strong></td><td>Epic Games, Steam — có tài khoản, thanh toán rõ ràng</td><td>✅ Cao (cần người lớn khi mua)</td></tr>
                        <tr><td><strong>Game web trong trình duyệt</strong></td><td>Scratch, game học tập trên trang .edu</td><td>✅ Cao</td></tr>
                        <tr><td><strong>Trang “tải game full crack miễn phí”</strong></td><td>Cam kết phi thực tế, nhiều nút tải giả</td><td>❌ Rất nguy hiểm</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="rich-grid">
                <div class="rich-card"><strong>🐱 Scratch</strong><p>Tự làm game bằng kéo thả — vừa chơi vừa học lập trình.</p></div>
                <div class="rich-card"><strong>🧩 Game học tập</strong><p>Toán, tiếng Anh, gõ phím trên trang của trường.</p></div>
                <div class="rich-card"><strong>🎮 Game trả phí hợp pháp</strong><p>Mua qua kênh chính thức, có người lớn duyệt.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Năm dấu hiệu game lừa đảo</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Hứa “full crack, miễn phí 100%”</strong> — game trả phí không có bản miễn phí hợp pháp.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đòi tắt diệt virus</strong> hoặc cài “driver hỗ trợ”.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đòi chuyển khoản / thẻ cào để mở khóa</strong> — không có hoàn tiền.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Bắt đăng nhập bằng tài khoản mạng xã hội</strong> ngay trên trang lạ.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Link tải qua “quảng cáo” nhấp nháy</strong> thay vì nút tải chính thức.</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>“Vật phẩm miễn phí” trong chat game:</strong> không ai tặng skin/thẻ miễn phí. Đó là chiêu lấy tài khoản.</div>

            <h4>2. Ba câu hỏi trước khi tải game</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Câu hỏi</th><th>Nếu câu trả lời là “không”</th></tr></thead>
                    <tbody>
                        <tr><td>Nguồn tải có chính thức không?</td><td>Dừng lại</td></tr>
                        <tr><td>Game có phù hợp lứa tuổi không? (xem nhãn tuổi)</td><td>Chọn game khác</td></tr>
                        <tr><td>Bố mẹ có biết em đang cài game này không?</td><td>Hỏi trước khi cài</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session3: `
            <h4>1. Chơi game lành mạnh</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thói quen</th><th>Lợi ích</th></tr></thead>
                    <tbody>
                        <tr><td>Đặt giới hạn thời gian (30–60 phút/ngày)</td><td>Mắt và não có thời gian nghỉ</td></tr>
                        <tr><td>Học xong mới chơi</td><td>Không bị phân tâm, không trì hoãn</td></tr>
                        <tr><td>Nghỉ 10 phút mỗi giờ</td><td>Giảm mỏi mắt, đỡ đau lưng</td></tr>
                        <tr><td>Không nạp tiền khi chưa hỏi bố mẹ</td><td>Tránh mất tiền oan</td></tr>
                        <tr><td>Không kết bạn/gặp người lạ qua game</td><td>An toàn cá nhân</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Mẹo hay:</strong> dùng hẹn giờ trên điện thoại. Khi chuông reo, lưu game và nghỉ — tự đặt luật cho mình là kỹ năng của người lớn.</div>

            <h4>2. Từ người chơi thành người làm game</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Quan sát:</strong> game này hay ở điểm nào? Điều khiển, âm thanh, cách tính điểm?</div></div>
                <div class="step"><span class="num">2</span><div><strong>Ghi lại ý tưởng:</strong> một game em muốn làm, nhân vật, luật chơi.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Học công cụ:</strong> Scratch trước, rồi HTML/JavaScript ở Chương 5.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Làm thử phiên bản nhỏ:</strong> một màn, một nhân vật, một luật.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Chơi game an toàn = nguồn chính thức + giới hạn thời gian + không nạp tiền tùy tiện. Và người chơi giỏi nhất là người hiểu game được làm ra thế nào.</div>
        `,
        tasks: [
            { id: "t35_1", text: "Mở Microsoft Store, tìm 3 game phù hợp lứa tuổi và ghi lại nhãn tuổi của từng game." },
            { id: "t35_2", text: "Vào Scratch, mở một game mẫu và ghi lại 3 thứ em quan sát được (nhân vật, luật, cách tính điểm)." },
            { id: "t35_3", text: "Viết 5 dấu hiệu game lừa đảo và cam kết thời gian chơi mỗi ngày của em." }
        ],
        quiz: [
            { q: "Nơi tải game an toàn nhất?", options: ["A. Microsoft Store hoặc trang chủ hãng game", "B. Trang tải game crack", "C. Link trong tin nhắn lạ", "D. Quảng cáo nhấp nháy"], ans: 0, exp: "Store và trang chủ hãng được kiểm duyệt." },
            { q: "Dấu hiệu game lừa đảo là gì?", options: ["A. Hứa full crack miễn phí, đòi tắt diệt virus", "B. Có hướng dẫn chơi", "C. Có nhãn tuổi rõ ràng", "D. Có bản dùng thử"], ans: 0, exp: "Đây là hai dấu hiệu nguy hiểm nhất." },
            { q: "Có nên nạp tiền vào game khi chưa hỏi bố mẹ?", options: ["A. Không", "B. Có, nếu game hay", "C. Có, nếu rẻ", "D. Có, nếu bạn rủ"], ans: 0, exp: "Trẻ em cần người lớn đồng ý trước khi dùng tiền." },
            { q: "Thời gian chơi hợp lý mỗi ngày?", options: ["A. Khoảng 30–60 phút, có nghỉ giữa giờ", "B. Càng nhiều càng tốt", "C. 5 giờ liên tục", "D. Không giới hạn"], ans: 0, exp: "Giới hạn giúp bảo vệ mắt và thời gian học." },
            { q: "Ai đó trong game tặng em skin miễn phí, đòi đăng nhập tài khoản. Nên làm gì?", options: ["A. Từ chối và báo người lớn", "B. Đăng nhập ngay", "C. Gửi mật khẩu", "D. Gửi OTP"], ans: 0, exp: "Đây là chiêu đánh cắp tài khoản." },
            { q: "Scratch là gì?", options: ["A. Công cụ làm game bằng kéo thả, miễn phí", "B. Game bắn súng", "C. Trình duyệt web", "D. Phần mềm diệt virus"], ans: 0, exp: "Scratch giúp học lập trình qua việc làm game." },
            { q: "Trước khi cài game, nên hỏi gì?", options: ["A. Nguồn có chính thức, game có phù hợp tuổi, bố mẹ có biết", "B. Game có đẹp không", "C. Có nhiều người chơi không", "D. Có nhạc hay không"], ans: 0, exp: "Ba câu hỏi về nguồn, độ tuổi và sự đồng ý của người lớn." },
            { q: "Nghỉ bao lâu sau mỗi giờ chơi?", options: ["A. Khoảng 10 phút", "B. Không cần nghỉ", "C. 10 giây", "D. 3 giờ"], ans: 0, exp: "Nghỉ ngắn giúp mắt và cơ thể phục hồi." },
            { q: "Nhãn tuổi trên game dùng để làm gì?", options: ["A. Cho biết game phù hợp lứa tuổi nào", "B. Cho biết giá game", "C. Cho biết dung lượng", "D. Cho biết tốc độ mạng cần có"], ans: 0, exp: "Nhãn tuổi giúp chọn game phù hợp." },
            { q: "Muốn đi từ người chơi thành người làm game, bước đầu nên làm gì?", options: ["A. Quan sát game hay ở điểm nào và ghi lại ý tưởng", "B. Tải game crack", "C. Nạp tiền thật nhiều", "D. Chơi 10 giờ mỗi ngày"], ans: 0, exp: "Quan sát và ghi ý tưởng là bước đầu của nhà thiết kế game." }
        ]
    },
36: {
        id: 36,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Làm quen với GitHub và kho mã nguồn thế giới",
        badge: "Nhà Khám Phá GitHub",
        desc: "Hiểu repository, commit, branch, pull request; biết tìm mã nguồn mở trên GitHub và đọc hồ sơ một dự án.",
        session1: `
            <h4>1. GitHub là gì?</h4>
            <p><strong>GitHub</strong> là nơi lưu trữ mã nguồn lớn nhất thế giới, giống như “mạng xã hội của lập trình viên”. Mỗi dự án trên GitHub gọi là một <strong>repository</strong> (kho mã).</p>
            <div class="rich-grid">
                <div class="rich-card"><strong>📦 Repository</strong><p>Một thư mục chứa mã nguồn + lịch sử thay đổi.</p></div>
                <div class="rich-card"><strong>💾 Commit</strong><p>Một lần “lưu” kèm lời nhắn: đã thay đổi gì.</p></div>
                <div class="rich-card"><strong>🌿 Branch</strong><p>Nhánh thử nghiệm — làm hỏng cũng không ảnh hưởng bản chính.</p></div>
                <div class="rich-card"><strong>🔀 Pull request</strong><p>Đề nghị gộp nhánh của em vào bản chính.</p></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Khái niệm</th><th>Ví dụ dễ hiểu</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Repository</strong></td><td>Một quyển vở bài tập của cả lớp</td></tr>
                            <tr><td><strong>Commit</strong></td><td>Ghi thêm một trang mới rồi ghi ngày giờ</td></tr>
                        <tr><td><strong>Branch</strong></td><td>Một tờ giấy nháp để thử ý tưởng</td></tr>
                        <tr><td><strong>Pull request</strong></td><td>Đưa tờ nháp cho lớp trưởng xem và xin gộp</td></tr>
                        <tr><td><strong>Issue</strong></td><td>Ghi chú “chỗ này bị lỗi” để mọi người cùng sửa</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Đọc trang một repository</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tên dự án + mô tả:</strong> dự án làm gì, dùng ngôn ngữ gì, bao nhiêu ⭐.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Danh sách tệp:</strong> thường có <code>README.md</code> — hướng dẫn đọc trước tiên.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Commits:</strong> xem dự án còn được cập nhật không.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Issues:</strong> lỗi đang gặp và cách xử lý.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Releases:</strong> bản phát hành chính thức để tải về.</div></div>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thử trên trình duyệt</span>
                <ol>
                    <li>Mở Edge, gõ <code>github.com</code>.</li>
                    <li>Tìm kiếm một dự án em quan tâm, ví dụ <code>scratch</code>.</li>
                    <li>Đọc phần mô tả + README (nếu có bản tiếng Việt thì càng tốt).</li>
                    <li>Ghi lại: dự án làm gì, ngôn ngữ chính, cập nhật lần cuối khi nào.</li>
                </ol>
            </div>
        `,
        session3: `
            <h4>1. Ba cách dùng GitHub khi em mới học</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔍 Học từ mã của người khác</strong><p>Đọc một tệp nhỏ để xem người ta viết thế nào.</p></div>
                <div class="rich-card"><strong>📥 Tải bản phát hành</strong><p>Vào Releases để tải phần mềm chính thức — an toàn hơn trang lạ.</p></div>
                <div class="rich-card"><strong>📝 Tập ghi issue</strong><p>Báo lỗi lịch sự, rõ ràng: đang làm gì, mong gì, thấy gì.</p></div>
            </div>
            <h4>2. GitHub khác Google Drive ở đâu?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>GitHub</th><th>Google Drive</th></tr></thead>
                    <tbody>
                        <tr><td>Lưu gì</td><td>Mã nguồn + lịch sử thay đổi</td><td>Tệp bất kỳ</td></tr>
                        <tr><td>Xem ai sửa gì</td><td>Có — từng commit</td><td>Hạn chế</td></tr>
                        <tr><td>Nhiều người cùng làm</td><td>Có — branch + pull request</td><td>Dễ ghi đè nhau</td></tr>
                        <tr><td>Công khai cho cộng đồng</td><td>Có (public repo)</td><td>Chỉ khi chia sẻ link</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Không chạy mã lạ tải từ GitHub khi chưa hiểu.</strong> GitHub là nơi ai cũng đăng được mã — uy tín đến từ ⭐, số người đóng góp và thời gian tồn tại, không phải từ cái tên đẹp.</div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> GitHub = nơi lưu và chia sẻ mã nguồn. Hiểu <strong>repo → commit → branch → pull request</strong> là hiểu cách cả thế giới cùng làm phần mềm.</div>
        `,
        tasks: [
            { id: "t36_1", text: "Mở github.com, tìm một dự án mã nguồn mở và ghi lại: tên, mục đích, ngôn ngữ chính, số ⭐." },
            { id: "t36_2", text: "Mở README của một dự án và chép lại 3 bước cài đặt hoặc sử dụng." },
            { id: "t36_3", text: "Vẽ sơ đồ: repository → commit → branch → pull request, giải thích cho bạn cùng lớp." }
        ],
        quiz: [
            { q: "GitHub là gì?", options: ["A. Nơi lưu trữ và chia sẻ mã nguồn lớn nhất thế giới", "B. Trình duyệt web", "C. Phần mềm diệt virus", "D. Trò chơi trực tuyến"], ans: 0, exp: "GitHub là nền tảng lưu mã nguồn cho lập trình viên." },
            { q: "Repository nghĩa là gì?", options: ["A. Một kho chứa mã nguồn của dự án", "B. Một loại virus", "C. Tên một ngôn ngữ lập trình", "D. Trang chủ của GitHub"], ans: 0, exp: "Repo là thư mục dự án kèm lịch sử thay đổi." },
            { q: "Commit là gì?", options: ["A. Một lần lưu thay đổi kèm lời nhắn", "B. Một loại tệp ảnh", "C. Tên nhánh chính", "D. Nút tải về"], ans: 0, exp: "Commit ghi lại em đã thay đổi gì." },
            { q: "Branch dùng để làm gì?", options: ["A. Thử nghiệm ý tưởng mà không ảnh hưởng bản chính", "B. Xóa dự án", "C. Đổi mật khẩu", "D. Tăng tốc mạng"], ans: 0, exp: "Nhánh giúp thử nghiệm an toàn." },
            { q: "Tệp nào nên đọc đầu tiên trong repo?", options: ["A. README.md", "B. .gitignore", "C. package-lock.json", "D. LICENSE"], ans: 0, exp: "README hướng dẫn dự án làm gì và dùng thế nào." },
            { q: "Pull request là gì?", options: ["A. Đề nghị gộp nhánh của em vào bản chính", "B. Tải mã về máy", "C. Xóa một commit", "D. Tạo tài khoản"], ans: 0, exp: "PR là cách góp thay đổi cho dự án." },
            { q: "Đánh giá một dự án GitHub có đáng tin không dựa vào?", options: ["A. Số ⭐, người đóng góp, lần cập nhật cuối", "B. Màu giao diện", "C. Số lượng ảnh", "D. Tên dự án nghe hay"], ans: 0, exp: "Các chỉ số hoạt động phản ánh độ tin cậy." },
            { q: "Issue dùng để làm gì?", options: ["A. Báo lỗi hoặc đề xuất cải tiến", "B. Lưu mật khẩu", "C. Đăng ảnh", "D. Chơi game"], ans: 0, exp: "Issue là nơi thảo luận lỗi và ý tưởng." },
            { q: "Releases trên GitHub là gì?", options: ["A. Các bản phát hành chính thức để tải", "B. Danh sách người dùng", "C. Nhánh thử nghiệm", "D. Trang quảng cáo"], ans: 0, exp: "Releases chứa bản đã đóng gói để tải về." },
            { q: "Có nên chạy ngay mã tải từ GitHub không?", options: ["A. Không, chỉ chạy khi đã hiểu và tin nguồn", "B. Có, luôn luôn", "C. Có nếu tên hay", "D. Có nếu nhiều ⭐"], ans: 0, exp: "Ai cũng đăng được mã, cần kiểm tra trước." }
        ]
    },
37: {
        id: 37,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Mã nguồn mở (Open Source) là gì?",
        badge: "Công Dân Mã Nguồn Mở",
        desc: "Hiểu mã nguồn mở, đọc mã của người khác, biết các dự án mã nguồn mở nổi tiếng và cách đóng góp khi còn nhỏ.",
        session1: `
            <h4>1. Mã nguồn mở nghĩa là gì?</h4>
            <p>Phần mềm thường được chia làm hai phần: <strong>mã nguồn</strong> (câu lệnh lập trình viên viết) và <strong>bản chạy</strong> (tệp .exe máy hiểu). <strong>Mã nguồn mở</strong> nghĩa là mã nguồn được công khai để mọi người đọc, sửa và chia sẻ tiếp.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th></th><th>Mã đóng (Closed source)</th><th>Mã mở (Open source)</th></tr></thead>
                    <tbody>
                        <tr><td>Xem mã nguồn</td><td>❌ Không</td><td>✅ Có</td></tr>
                        <tr><td>Sửa mã</td><td>❌ Không</td><td>✅ Có (theo giấy phép)</td></tr>
                        <tr><td>Chia sẻ bản sửa</td><td>❌ Không</td><td>✅ Thường được phép</td></tr>
                        <tr><td>Ví dụ</td><td>Windows, Photoshop</td><td>Linux, Firefox, VLC, Scratch</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Không phải cứ miễn phí là mã nguồn mở.</strong> Miễn phí nói về tiền; mã nguồn mở nói về <em>quyền đọc và sửa mã</em>.</div>

            <h4>2. Vì sao mã nguồn mở mạnh?</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>👀 Nhiều người soi lỗi</strong><p>Hàng nghìn người đọc mã → lỗi bảo mật được tìm thấy nhanh.</p></div>
                <div class="rich-card"><strong>🧠 Học được cách làm</strong><p>Đọc mã thật là cách học lập trình nhanh nhất.</p></div>
                <div class="rich-card"><strong>🔁 Không bị khóa</strong><p>Hãng đóng cửa vẫn có người tiếp tục phát triển.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Năm dự án mã nguồn mở nên biết</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Dự án</th><th>Dùng để</th><th>Ghi chú</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Linux</strong></td><td>Hệ điều hành</td><td>Chạy phần lớn máy chủ Internet</td></tr>
                        <tr><td><strong>Firefox</strong></td><td>Trình duyệt web</td><td>Do tổ chức phi lợi nhuận Mozilla làm</td></tr>
                        <tr><td><strong>VLC</strong></td><td>Xem video mọi định dạng</td><td>Miễn phí, không quảng cáo</td></tr>
                        <tr><td><strong>Scratch</strong></td><td>Học lập trình kéo thả</td><td>Do MIT phát triển cho trẻ em</td></tr>
                        <tr><td><strong>Python</strong></td><td>Ngôn ngữ lập trình</td><td>Cộng đồng rất lớn, dễ học</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Ba cách đọc mã nguồn khi mới học</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Chọn tệp nhỏ:</strong> tìm tệp vài chục dòng, đừng mở dự án nghìn dòng.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đọc từ trên xuống:</strong> chú ý tên hàm, tên biến — chúng thường nói lên ý nghĩa.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Ghi lại câu hỏi:</strong> chỗ nào không hiểu thì tra cứu hoặc hỏi — đó chính là cách học.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Đọc mã của người khác là kỹ năng quan trọng hơn viết mã.</strong> Lập trình viên chuyên nghiệp dành phần lớn thời gian để đọc mã.</div>
        `,
        session3: `
            <h4>1. Đóng góp cho mã nguồn mở khi em còn nhỏ</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Việc làm</th><th>Khó không?</th><th>Giá trị</th></tr></thead>
                    <tbody>
                        <tr><td>Sửa lỗi chính tả trong tài liệu</td><td>Rất dễ</td><td>Cao — tài liệu dễ đọc hơn</td></tr>
                        <tr><td>Dịch hướng dẫn sang tiếng Việt</td><td>Dễ</td><td>Rất cao — giúp bạn Việt</td></tr>
                        <tr><td>Báo lỗi rõ ràng (issue)</td><td>Dễ</td><td>Cao — giúp nhóm sửa nhanh</td></tr>
                        <tr><td>Viết mã sửa lỗi</td><td>Khó hơn</td><td>Rất cao — cần học thêm</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Khi báo lỗi, đừng viết “không chạy được”.</strong> Hãy ghi: em đang làm gì, em mong gì, thực tế thấy gì, dùng phiên bản nào.</div>

            <h4>2. Văn hóa cộng đồng</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🤝 Lịch sự</strong><p>Người làm mã nguồn mở thường làm miễn phí. Cảm ơn và kiên nhẫn.</p></div>
                <div class="rich-card"><strong>📚 Tự tìm trước</strong><p>Đọc README, tìm trong Issues trước khi hỏi.</p></div>
                <div class="rich-card"><strong>🧾 Ghi nguồn</strong><p>Dùng mã của người khác thì ghi rõ nguồn và giấy phép.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Mã nguồn mở là cách cả thế giới cùng xây phần mềm. Em có thể bắt đầu đóng góp ngay từ việc nhỏ nhất: sửa một lỗi chính tả trong tài liệu.</div>
        `,
        tasks: [
            { id: "t37_1", text: "Tìm trên GitHub một dự án mã nguồn mở nhỏ, mở 1 tệp mã và ghi lại 3 điều em hiểu được." },
            { id: "t37_2", text: "Ghi bảng so sánh mã đóng / mã mở với 3 tiêu chí và 2 ví dụ mỗi loại." },
            { id: "t37_3", text: "Chọn 1 việc đóng góp phù hợp với em (sửa chính tả, dịch, báo lỗi) và viết 3 dòng mô tả cách làm." }
        ],
        quiz: [
            { q: "Mã nguồn mở nghĩa là gì?", options: ["A. Mã nguồn được công khai để đọc, sửa, chia sẻ", "B. Phần mềm không có bản quyền", "C. Phần mềm miễn phí có quảng cáo", "D. Phần mềm của chính phủ"], ans: 0, exp: "Open source nói về quyền với mã nguồn." },
            { q: "Miễn phí và mã nguồn mở có giống nhau không?", options: ["A. Không — một bên nói về tiền, một bên nói về mã nguồn", "B. Có, hoàn toàn giống", "C. Chỉ khác tên gọi", "D. Chỉ phần mềm Việt Nam khác"], ans: 0, exp: "Freeware có thể đóng mã; open source có thể thu phí hỗ trợ." },
            { q: "Dự án nào là mã nguồn mở?", options: ["A. VLC", "B. Photoshop", "C. Windows 10", "D. Microsoft Office"], ans: 0, exp: "VLC là phần mềm mã nguồn mở nổi tiếng." },
            { q: "Vì sao mã nguồn mở thường an toàn về bảo mật?", options: ["A. Nhiều người đọc mã nên lỗi được phát hiện nhanh", "B. Không ai tấn công", "C. Không cần mật khẩu", "D. Do chính phủ kiểm tra"], ans: 0, exp: "Nhiều người soi mã giúp phát hiện lỗi." },
            { q: "Scratch do tổ chức nào phát triển?", options: ["A. MIT", "B. Microsoft", "C. Google", "D. Apple"], ans: 0, exp: "Scratch do MIT Media Lab phát triển cho trẻ em." },
            { q: "Cách đóng góp dễ nhất cho người mới?", options: ["A. Sửa lỗi chính tả trong tài liệu", "B. Viết lại toàn bộ dự án", "C. Xóa mã cũ", "D. Đổi tên dự án"], ans: 0, exp: "Bắt đầu từ việc nhỏ, dễ kiểm chứng." },
            { q: "Báo lỗi (issue) tốt cần gì?", options: ["A. Đang làm gì, mong gì, thấy gì, phiên bản nào", "B. Chỉ ghi 'không chạy'", "C. Gửi ảnh chụp màn hình mờ", "D. Viết nhiều dấu chấm than"], ans: 0, exp: "Thông tin rõ ràng giúp nhóm sửa nhanh." },
            { q: "Dùng mã của người khác, em phải làm gì?", options: ["A. Ghi rõ nguồn và tuân theo giấy phép", "B. Không cần ghi gì", "C. Đổi tên tác giả", "D. Bán lại"], ans: 0, exp: "Giấy phép quy định cách được dùng lại." },
            { q: "Hệ điều hành mã nguồn mở phổ biến nhất là?", options: ["A. Linux", "B. Windows 10", "C. macOS", "D. iOS"], ans: 0, exp: "Linux chạy phần lớn máy chủ trên Internet." },
            { q: "Vì sao đọc mã nguồn của người khác giúp em giỏi hơn?", options: ["A. Em học được cách người ta giải quyết vấn đề", "B. Em không cần tự viết nữa", "C. Em được tự động cộng điểm", "D. Em không phải học lý thuyết"], ans: 0, exp: "Đọc mã thật là cách học nghề nhanh nhất." }
        ]
    },
38: {
        id: 38,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Bản quyền số, Giấy phép MIT và Creative Commons",
        badge: "Hiệp Sĩ Bản Quyền",
        desc: "Hiểu bản quyền số, phân biệt giấy phép MIT, GPL và các mức Creative Commons, biết cách dùng ảnh và nhạc hợp pháp.",
        session1: `
            <h4>1. Bản quyền số là gì?</h4>
            <p><strong>Bản quyền</strong> là quyền của người tạo ra tác phẩm: bài viết, ảnh, nhạc, đoạn mã, video. Trên Internet, tác phẩm vẫn thuộc về tác giả — <strong>không phải cứ tải được là được dùng tự do</strong>.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Hành động</th><th>Cần gì?</th></tr></thead>
                    <tbody>
                        <tr><td>Xem ảnh để học</td><td>Không cần xin phép</td></tr>
                        <tr><td>Đăng lại ảnh lên trang của em</td><td>Cần ghi nguồn + xin phép, hoặc ảnh có giấy phép cho phép</td></tr>
                        <tr><td>Dùng nhạc trong video</td><td>Nhạc phải có giấy phép phù hợp</td></tr>
                        <tr><td>Dùng mã nguồn trong dự án</td><td>Tuân theo giấy phép của mã đó</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>“Trên Internet là của chung” là hiểu sai nguy hiểm.</strong> Đăng lại ảnh/nhạc không xin phép có thể vi phạm bản quyền.</div>

            <h4>2. Ba loại giấy phép bé sẽ gặp</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>MIT</strong><p>Rất thoáng: dùng, sửa, bán đều được, chỉ cần giữ dòng ghi công tác giả. Dùng cho mã nguồn.</p></div>
                <div class="rich-card"><strong>GPL</strong><p>Dùng và sửa được, nhưng nếu phát hành bản sửa thì phải mở mã. Dùng cho mã nguồn.</p></div>
                <div class="rich-card"><strong>Creative Commons</strong><p>Dùng cho ảnh, nhạc, bài viết — có nhiều mức từ thoáng đến chặt.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Bốn mức Creative Commons</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Ký hiệu</th><th>Nghĩa</th><th>Em được làm gì</th></tr></thead>
                    <tbody>
                        <tr><td><strong>CC0</strong></td><td>Không giữ quyền gì</td><td>Dùng thoải mái, không cần ghi nguồn</td></tr>
                        <tr><td><strong>CC BY</strong></td><td>Chỉ cần ghi công</td><td>Dùng, sửa, chia sẻ — nhớ ghi tên tác giả</td></tr>
                        <tr><td><strong>CC BY-SA</strong></td><td>Ghi công + chia sẻ tương tự</td><td>Bản sửa của em cũng phải dùng CC BY-SA</td></tr>
                        <tr><td><strong>CC BY-NC</strong></td><td>Ghi công + phi thương mại</td><td>Không được dùng để bán</td></tr>
                        <tr><td><strong>CC BY-ND</strong></td><td>Ghi công + không sửa</td><td>Dùng nguyên bản, không chỉnh sửa</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Mẹo nhớ:</strong> BY = ghi công, SA = chia sẻ tương tự, NC = phi thương mại, ND = không sửa. Đọc ký hiệu trước khi dùng ảnh.</div>

            <h4>2. Nơi tìm ảnh, nhạc hợp pháp</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🖼️ Wikimedia Commons</strong><p>Ảnh có giấy phép rõ ràng, ghi kèm điều kiện.</p></div>
                <div class="rich-card"><strong>🎨 Openclipart, Pixabay</strong><p>Ảnh/vector miễn phí cho dự án học tập.</p></div>
                <div class="rich-card"><strong>🎵 Free Music Archive</strong><p>Nhạc CC cho video — nhớ đọc điều kiện.</p></div>
            </div>

            <h4>3. Khi nào cần xin phép tác giả?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Không cần xin phép</th><th>Cần xin phép</th></tr></thead>
                    <tbody>
                        <tr><td>Học cá nhân, ghi chú riêng</td><td>✅</td><td>—</td></tr>
                        <tr><td>Bài tập nộp cho cô giáo</td><td>✅ (kèm ghi nguồn)</td><td>—</td></tr>
                        <tr><td>Đăng lên mạng xã hội của em</td><td>—</td><td>✅ hoặc ảnh có giấy phép CC</td></tr>
                        <tr><td>Bán sản phẩm có dùng tác phẩm đó</td><td>—</td><td>✅ Luôn luôn</td></tr>
                        <tr><td>Sửa ảnh rồi đăng lại</td><td>—</td><td>✅ (trừ CC BY / CC BY-SA)</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Quy tắc đơn giản cho học sinh:</strong> dùng cho <em>việc học của mình</em> thì thoải mái, nhưng khi <em>đăng lên cho người khác xem</em> — luôn ghi nguồn và kiểm tra giấy phép.</div>
        `,
        session3: `
            <h4>1. Quy trình 4 bước dùng tài nguyên hợp pháp</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tìm nguồn có giấy phép:</strong> ưu tiên CC0, CC BY, Wikimedia.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đọc điều kiện:</strong> có cần ghi công? có cấm sửa? có cấm bán?</div></div>
                <div class="step"><span class="num">3</span><div><strong>Ghi công đúng cách:</strong> tên tác giả + tên giấy phép + đường dẫn nguồn.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Lưu lại bằng chứng:</strong> chụp màn hình trang giấy phép, phòng khi cần.</div></div>
            </div>

            <h4>2. Ví dụ ghi công</h4>
            <div class="win10-box">
                <span class="win10-tag">Mẫu ghi công</span>
                <p>“Ảnh: <em>Tên tác giả</em> — <em>Tên giấy phép</em> — <em>đường dẫn</em>.”</p>
                <p>Ví dụ: “Ảnh: Nguyễn Văn A — CC BY 4.0 — commons.wikimedia.org/wiki/File:abc.jpg”</p>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Bản quyền không cản em sáng tạo — nó dạy em <strong>tôn trọng người làm ra sản phẩm</strong> và ghi công đúng cách.</div>
        `,
        tasks: [
            { id: "t38_1", text: "Tìm 3 ảnh trên Wikimedia Commons, ghi lại tên tác giả và loại giấy phép của từng ảnh." },
            { id: "t38_2", text: "Viết một dòng ghi công đúng chuẩn cho một ảnh em muốn dùng trong bài trình bày." },
            { id: "t38_3", text: "So sánh MIT và GPL: giống nhau ở đâu, khác nhau ở đâu? Viết 4 dòng." }
        ],
        quiz: [
            { q: "Bản quyền số bảo vệ ai?", options: ["A. Người tạo ra tác phẩm", "B. Người tải về", "C. Nhà cung cấp mạng", "D. Hãng máy tính"], ans: 0, exp: "Bản quyền thuộc về tác giả." },
            { q: "Tải được một ảnh nghĩa là gì?", options: ["A. Chỉ được xem, muốn đăng lại cần giấy phép hoặc xin phép", "B. Được dùng tự do mọi mục đích", "C. Được bán lại", "D. Được xóa tên tác giả"], ans: 0, exp: "Tải được không đồng nghĩa với được dùng tự do." },
            { q: "Giấy phép MIT yêu cầu gì?", options: ["A. Giữ dòng ghi công tác giả", "B. Phải mở mã bản sửa", "C. Cấm dùng thương mại", "D. Phải trả tiền"], ans: 0, exp: "MIT rất thoáng, chỉ cần giữ ghi công." },
            { q: "Giấy phép GPL có điểm đặc biệt gì?", options: ["A. Phát hành bản sửa thì phải mở mã", "B. Cấm sửa mã", "C. Cấm dùng cá nhân", "D. Không cần ghi công"], ans: 0, exp: "GPL yêu cầu chia sẻ lại mã nguồn." },
            { q: "CC BY nghĩa là gì?", options: ["A. Được dùng nếu ghi công tác giả", "B. Cấm dùng", "C. Chỉ dùng trong trường học", "D. Phải trả tiền"], ans: 0, exp: "BY = attribution = ghi công." },
            { q: "CC BY-NC cấm điều gì?", options: ["A. Dùng cho mục đích thương mại", "B. Ghi công", "C. Chia sẻ", "D. Sửa ảnh"], ans: 0, exp: "NC = non-commercial = phi thương mại." },
            { q: "CC BY-ND cấm điều gì?", options: ["A. Chỉnh sửa tác phẩm", "B. Ghi công", "C. Tải về", "D. Chia sẻ nguyên bản"], ans: 0, exp: "ND = no derivatives = không sửa." },
            { q: "Ghi công đúng cách gồm những gì?", options: ["A. Tên tác giả, tên giấy phép, đường dẫn nguồn", "B. Chỉ tên tác giả", "C. Chỉ đường dẫn", "D. Không cần gì"], ans: 0, exp: "Đủ ba thông tin giúp người khác kiểm tra." },
            { q: "Nguồn ảnh nào an toàn về giấy phép?", options: ["A. Wikimedia Commons", "B. Ảnh tìm thấy trên mạng không rõ nguồn", "C. Ảnh chụp từ sách", "D. Ảnh trong nhóm chat"], ans: 0, exp: "Wikimedia ghi rõ giấy phép từng ảnh." },
            { q: "Vì sao nên lưu lại bằng chứng giấy phép?", options: ["A. Để chứng minh em dùng hợp pháp khi cần", "B. Để bán ảnh", "C. Để xóa ảnh", "D. Để tăng dung lượng"], ans: 0, exp: "Bằng chứng giúp bảo vệ em nếu bị hỏi." }
        ]
    },
39: {
        id: 39,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Bảo vệ mật khẩu và Phòng chống lừa đảo trực tuyến",
        badge: "Vệ Sĩ Mật Khẩu",
        desc: "Tạo mật khẩu mạnh dễ nhớ, quản lý nhiều mật khẩu, bật xác thực 2 lớp và nhận diện 6 kiểu lừa đảo phổ biến.",
        session1: `
            <h4>1. Mật khẩu mạnh trông thế nào?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Mật khẩu</th><th>Độ mạnh</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td><code>123456</code></td><td>❌ Rất yếu</td><td>Có trong danh sách bị lộ phổ biến nhất</td></tr>
                        <tr><td><code>ngaythangnamsinh</code></td><td>❌ Yếu</td><td>Dễ đoán từ Facebook</td></tr>
                        <tr><td><code>MeoTrang@2024</code></td><td>🟡 Trung bình</td><td>Có hoa, số, ký tự đặc biệt</td></tr>
                        <tr><td><code>MeoTrangAn3Ca!2024</code></td><td>✅ Mạnh</td><td>Dài, nhiều loại ký tự, không phải câu quen</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Công thức dễ nhớ:</strong> ghép 4 từ không liên quan + 1 số + 1 ký tự. Ví dụ: <code>CaVoiSachBongDen!7</code> — dài, dễ nhớ với em, cực khó đoán với người khác.</div>

            <h4>2. Ba sai lầm phổ biến</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>❌ Dùng một mật khẩu cho mọi nơi</strong><p>Lộ một chỗ là mất hết.</p></div>
                <div class="rich-card"><strong>❌ Ghi mật khẩu vào giấy dán màn hình</strong><p>Ai đi qua cũng đọc được.</p></div>
                <div class="rich-card"><strong>❌ Gửi mật khẩu qua tin nhắn</strong><p>Tin nhắn có thể bị chụp lại hoặc chuyển tiếp.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Xác thực 2 lớp (2FA) là gì?</h4>
            <p><strong>2FA</strong> là lớp bảo vệ thứ hai: ngoài mật khẩu, em cần thêm mã từ điện thoại. Kẻ trộm có mật khẩu vẫn không vào được.</p>
            <div class="flow-row">
                <div class="flow-item"><strong>1. Mật khẩu</strong><br><em>thứ em biết</em></div>
                <div class="flow-arrow">+</div>
                <div class="flow-item"><strong>2. Mã 6 số</strong><br><em>thứ em có</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>Vào được</strong><br><em>an toàn hơn</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Loại 2FA</th><th>An toàn</th><th>Ghi chú</th></tr></thead>
                    <tbody>
                        <tr><td>Mã qua SMS</td><td>🟡 Trung bình</td><td>Tiện nhưng có thể bị chặn SIM</td></tr>
                        <tr><td>Ứng dụng Authenticator</td><td>✅ Tốt</td><td>Mã đổi mỗi 30 giây</td></tr>
                        <tr><td>Khóa bảo mật vật lý</td><td>✅✅ Rất tốt</td><td>Cần mua thiết bị riêng</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Sáu kiểu lừa đảo phổ biến</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Trúng thưởng:</strong> “Chúc mừng, em trúng iPhone” — cần nhập tài khoản để “nhận”.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Giả mạo người quen:</strong> tài khoản bạn bè bị hack rồi nhờ chuyển tiền.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Giả mạo ngân hàng/trường học:</strong> email đòi “cập nhật thông tin gấp”.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Link độc:</strong> tin nhắn “xem ảnh này” kèm link lạ.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Việc làm online:</strong> “làm 5 phút nhận 500k” — thực chất lừa tiền cọc.</div></div>
                <div class="step"><span class="num">6</span><div><strong>Hỗ trợ kỹ thuật giả:</strong> popup “máy bạn bị virus, gọi số này”.</div></div>
            </div>
        `,
        session3: `
            <h4>1. Quy tắc 4 KHÔNG</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>KHÔNG</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>KHÔNG bấm link lạ</td><td>Có thể dẫn tới trang giả mạo hoặc tải mã độc</td></tr>
                        <tr><td>KHÔNG cung cấp mã OTP cho ai</td><td>OTP là chìa khóa cuối cùng của tài khoản</td></tr>
                        <tr><td>KHÔNG chuyển tiền khi chưa hỏi bố mẹ</td><td>Lừa đảo luôn tạo cảm giác gấp gáp</td></tr>
                        <tr><td>KHÔNG cài ứng dụng theo lời người lạ</td><td>Có thể là ứng dụng theo dõi máy</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Khi nghi ngờ, làm 3 việc này</span>
                <ol>
                    <li><strong>Dừng lại</strong> — không bấm, không trả lời.</li>
                    <li><strong>Kiểm tra kênh khác</strong> — gọi trực tiếp cho người đó.</li>
                    <li><strong>Báo người lớn</strong> — kể cả khi em đã lỡ bấm.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Mật khẩu mạnh + 2FA + 4 KHÔNG là bộ ba bảo vệ em trên Internet. Không có phần mềm nào thay thế được sự cảnh giác của chính em.</div>
        `,
        tasks: [
            { id: "t39_1", text: "Tạo 3 mật khẩu mạnh theo công thức 4 từ + số + ký tự và kiểm tra độ mạnh bằng cách đếm số ký tự." },
            { id: "t39_2", text: "Bật 2FA cho một tài khoản (nhờ bố mẹ hỗ trợ) và ghi lại các bước đã làm." },
            { id: "t39_3", text: "Viết 6 kiểu lừa đảo và cách phản ứng đúng cho mỗi kiểu." }
        ],
        quiz: [
            { q: "Mật khẩu nào mạnh nhất?", options: ["A. MeoTrangAn3Ca!2024", "B. 123456", "C. matkhau", "D. ngaysinh2014"], ans: 0, exp: "Dài, nhiều loại ký tự và không phải câu quen." },
            { q: "Nên dùng bao nhiêu mật khẩu?", options: ["A. Mỗi tài khoản một mật khẩu riêng", "B. Một mật khẩu cho tất cả", "C. Hai mật khẩu cho mọi nơi", "D. Không cần mật khẩu"], ans: 0, exp: "Lộ một chỗ không kéo theo các tài khoản khác." },
            { q: "2FA là gì?", options: ["A. Lớp bảo vệ thứ hai ngoài mật khẩu", "B. Loại virus", "C. Tên một mạng xã hội", "D. Cách đổi hình nền"], ans: 0, exp: "2FA cần thêm mã từ điện thoại/ứng dụng." },
            { q: "Có nên đưa mã OTP cho người khác?", options: ["A. Không, tuyệt đối không", "B. Có, nếu họ tự xưng là nhân viên", "C. Có, nếu họ là bạn", "D. Có, nếu họ hứa tặng quà"], ans: 0, exp: "Không ai có quyền hỏi OTP của em." },
            { q: "Tin nhắn 'Em trúng iPhone, nhập tài khoản để nhận' là gì?", options: ["A. Lừa đảo trúng thưởng", "B. Quà thật từ nhà trường", "C. Khuyến mãi hợp pháp", "D. Thông báo của Windows"], ans: 0, exp: "Quà bất ngờ đòi thông tin là dấu hiệu lừa đảo." },
            { q: "Bạn thân nhắn tin nhờ chuyển tiền gấp. Nên làm gì?", options: ["A. Gọi điện trực tiếp kiểm tra rồi báo bố mẹ", "B. Chuyển ngay", "C. Gửi mật khẩu", "D. Bỏ qua không nói gì"], ans: 0, exp: "Tài khoản bạn có thể đã bị chiếm." },
            { q: "Popup 'Máy bạn bị virus, gọi số này' là gì?", options: ["A. Hỗ trợ kỹ thuật giả", "B. Cảnh báo thật của Windows", "C. Quảng cáo hợp pháp", "D. Thông báo của nhà mạng"], ans: 0, exp: "Windows không bao giờ yêu cầu gọi điện." },
            { q: "Quy tắc 4 KHÔNG gồm gì?", options: ["A. Không bấm link lạ, không đưa OTP, không chuyển tiền, không cài app theo lời lạ", "B. Không học bài, không ngủ", "C. Không dùng máy tính", "D. Không nói chuyện với ai"], ans: 0, exp: "Bốn điều không để tự bảo vệ." },
            { q: "Nếu em lỡ bấm link lạ, nên làm gì?", options: ["A. Báo ngay cho bố mẹ và đổi mật khẩu", "B. Giấu đi", "C. Bấm thêm vài lần", "D. Tắt máy và quên"], ans: 0, exp: "Báo sớm giúp xử lý kịp thời." },
            { q: "Ghi mật khẩu ở đâu là an toàn nhất?", options: ["A. Trong ứng dụng quản lý mật khẩu có khóa chính", "B. Giấy dán màn hình", "C. Tin nhắn cho bạn", "D. Tên tệp trên Desktop"], ans: 0, exp: "Trình quản lý mật khẩu mã hóa và bảo vệ bằng khóa chính." }
        ]
    },
40: {
        id: 40,
        chapterId: 4,
        chapterTitle: "Chương 4 — Nhà thám hiểm Internet và phần mềm",
        title: "Dự án: Bộ sưu tập phần mềm hữu ích của em",
        badge: "Kiến Trúc Sư Phần Mềm",
        desc: "Dự án cuối chương: lập danh sách phần mềm cần thiết, ghi rõ nguồn và giấy phép, cài đặt an toàn và thuyết trình bộ sưu tập.",
        session1: `
            <h4>1. Mục tiêu dự án</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🎯 Mục tiêu 1</strong><p>Chọn được 8 phần mềm thật sự cần cho việc học và sáng tạo.</p></div>
                <div class="rich-card"><strong>🎯 Mục tiêu 2</strong><p>Ghi rõ nguồn tải, loại giấy phép, dung lượng cho từng phần mềm.</p></div>
                <div class="rich-card"><strong>🎯 Mục tiêu 3</strong><p>Cài đặt an toàn và kiểm tra bằng Windows Security.</p></div>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Sản phẩm cuối cùng</span>
                <ol>
                    <li>Một tệp <code>BoSuuTapPhanMem.txt</code> trên Desktop ghi danh sách 8 phần mềm.</li>
                    <li>Một thư mục <code>PhanMem</code> chứa các bộ cài hoặc ghi chú.</li>
                    <li>Bài thuyết trình 3 phút trước lớp hoặc trước bố mẹ.</li>
                </ol>
            </div>

            <h4>2. Tiêu chí chọn phần mềm</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Câu hỏi kiểm tra</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Cần thiết</strong></td><td>Em có dùng ít nhất 1 lần/tuần không?</td></tr>
                        <tr><td><strong>An toàn</strong></td><td>Nguồn tải có chính thức không?</td></tr>
                        <tr><td><strong>Hợp pháp</strong></td><td>Giấy phép cho phép dùng miễn phí không?</td></tr>
                        <tr><td><strong>Nhẹ</strong></td><td>Dung lượng có phù hợp ổ C: không?</td></tr>
                        <tr><td><strong>Có thay thế miễn phí</strong></td><td>Có bản open source làm được việc đó không?</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Bộ sưu tập mẫu — 8 phần mềm</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>#</th><th>Phần mềm</th><th>Dùng để</th><th>Loại</th><th>Nguồn</th></tr></thead>
                    <tbody>
                        <tr><td>1</td><td>Microsoft Edge</td><td>Lướt web</td><td>Có sẵn</td><td>Windows</td></tr>
                        <tr><td>2</td><td>Notepad</td><td>Ghi chú nhanh</td><td>Có sẵn</td><td>Windows</td></tr>
                        <tr><td>3</td><td>Paint</td><td>Vẽ, chỉnh ảnh đơn giản</td><td>Có sẵn</td><td>Windows</td></tr>
                        <tr><td>4</td><td>VLC</td><td>Xem video</td><td>Open Source</td><td>videolan.org</td></tr>
                        <tr><td>5</td><td>Scratch</td><td>Học lập trình</td><td>Miễn phí</td><td>scratch.mit.edu</td></tr>
                        <tr><td>6</td><td>LibreOffice</td><td>Soạn văn bản, bảng tính</td><td>Open Source</td><td>libreoffice.org</td></tr>
                        <tr><td>7</td><td>7-Zip</td><td>Nén, giải nén tệp</td><td>Open Source</td><td>7-zip.org</td></tr>
                        <tr><td>8</td><td>GIMP</td><td>Chỉnh ảnh nâng cao</td><td>Open Source</td><td>gimp.org</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng cài quá nhiều.</strong> Mỗi phần mềm chiếm dung lượng và có thể chạy nền. 8–12 ứng dụng cần thiết là đủ cho một máy học tập.</div>
        `,
        session3: `
            <h4>1. Quy trình 6 bước hoàn thành dự án</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Khảo sát nhu cầu:</strong> em học gì, sáng tạo gì, giải trí gì?</div></div>
                <div class="step"><span class="num">2</span><div><strong>Lập danh sách 8 phần mềm</strong> kèm mục đích sử dụng.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Kiểm tra nguồn + giấy phép</strong> từng phần mềm.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Cài đặt an toàn:</strong> chỉ từ Store hoặc trang chính thức.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Ghi lại vào tệp</strong> <code>BoSuuTapPhanMem.txt</code> và lưu trên Desktop.</div></div>
                <div class="step"><span class="num">6</span><div><strong>Kiểm tra máy:</strong> Task Manager (Start-up), Windows Security (Scan), Storage.</div></div>
            </div>

            <h4>2. Mẫu ghi chép cho mỗi phần mềm</h4>
            <div class="win10-box">
                <span class="win10-tag">Mẫu 4 dòng</span>
                <ol>
                    <li><strong>Tên:</strong> VLC</li>
                    <li><strong>Dùng để:</strong> xem video mọi định dạng</li>
                    <li><strong>Nguồn + giấy phép:</strong> videolan.org — GPL (open source)</li>
                    <li><strong>Dung lượng:</strong> khoảng 40 MB</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Một bộ sưu tập phần mềm tốt không phải nhiều nhất, mà là <strong>đủ dùng, an toàn, hợp pháp và nhẹ máy</strong>. Đây cũng là cách người lớn chọn phần mềm cho công việc.</div>
        `,
        tasks: [
            { id: "t40_1", text: "Lập danh sách 8 phần mềm cần cho việc học của em, ghi mục đích, nguồn và giấy phép." },
            { id: "t40_2", text: "Tạo thư mục PhanMem trên Desktop và lưu tệp BoSuuTapPhanMem.txt bằng Notepad." },
            { id: "t40_3", text: "Thuyết trình 3 phút: vì sao em chọn 8 phần mềm này và chúng an toàn ở điểm nào." }
        ],
        quiz: [
            { q: "Tiêu chí quan trọng nhất khi chọn phần mềm?", options: ["A. Cần thiết và có nguồn an toàn", "B. Giao diện đẹp", "C. Nhiều người tải", "D. Tên nghe hay"], ans: 0, exp: "Cần thiết + an toàn là hai tiêu chí gốc." },
            { q: "Phần mềm nên cài từ đâu?", options: ["A. Microsoft Store hoặc trang chủ nhà phát triển", "B. Trang tải tổng hợp không rõ nguồn", "C. Link trong nhóm chat", "D. Quảng cáo"], ans: 0, exp: "Nguồn chính thức giảm rủi ro mã độc." },
            { q: "Vì sao không nên cài quá nhiều phần mềm?", options: ["A. Chiếm dung lượng và có thể chạy nền làm chậm máy", "B. Máy sẽ đẹp hơn", "C. Không có lý do", "D. Windows sẽ tự xóa"], ans: 0, exp: "Nhiều ứng dụng chạy nền làm giảm hiệu năng." },
            { q: "Trước khi cài, cần kiểm tra gì về giấy phép?", options: ["A. Có được dùng miễn phí/hợp pháp không", "B. Màu biểu tượng", "C. Số lượng ảnh chụp", "D. Tên tác giả"], ans: 0, exp: "Giấy phép quyết định em có được dùng hay không." },
            { q: "Ứng dụng nào có sẵn trong Windows 10?", options: ["A. Notepad", "B. VLC", "C. GIMP", "D. LibreOffice"], ans: 0, exp: "Notepad, Paint, Edge có sẵn." },
            { q: "Sau khi cài nhiều phần mềm, nên kiểm tra gì?", options: ["A. Task Manager → Start-up và Windows Security → Scan", "B. Đổi hình nền", "C. Đổi độ phân giải", "D. Tắt máy 3 lần"], ans: 0, exp: "Kiểm tra khởi động và quét virus sau khi cài." },
            { q: "Bộ sưu tập tốt nên có bao nhiêu phần mềm?", options: ["A. Khoảng 8–12 ứng dụng thật sự cần", "B. Càng nhiều càng tốt", "C. Trên 100 ứng dụng", "D. Chỉ 1 ứng dụng"], ans: 0, exp: "Đủ dùng quan trọng hơn nhiều." },
            { q: "Mục nào cần ghi trong bộ sưu tập?", options: ["A. Tên, mục đích, nguồn, giấy phép, dung lượng", "B. Chỉ tên", "C. Chỉ màu biểu tượng", "D. Chỉ giá tiền"], ans: 0, exp: "Năm thông tin giúp quản lý và kiểm tra." },
            { q: "Phần mềm thay thế miễn phí cho Microsoft Word là?", options: ["A. LibreOffice Writer", "B. Notepad", "C. Paint", "D. VLC"], ans: 0, exp: "LibreOffice là bộ văn phòng open source." },
            { q: "Bài học chính của dự án này?", options: ["A. Chọn phần mềm đủ dùng, an toàn, hợp pháp, nhẹ máy", "B. Cài càng nhiều càng giỏi", "C. Dùng phần mềm crack cho tiết kiệm", "D. Không cần kiểm tra nguồn"], ans: 0, exp: "Đó là cách người lớn chọn phần mềm cho công việc." }
        ]
    },
41: {
        id: 41,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "Website hoạt động như thế nào & Bộ Ba Siêu Đẳng",
        badge: "Kiến Trúc Sư Web",
        desc: "Hiểu trình duyệt tải và hiển thị website ra sao, phân biệt HTML (nội dung), CSS (giao diện) và JavaScript (hành vi).",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"utf-8\">\n  <title>Trang đầu tiên của em</title>\n  <style>\n    body { font-family: Arial, sans-serif; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    button { padding: 10px 18px; border-radius: 8px; border: none; background: #22c55e; color: #06210f; font-weight: 700; }\n  </style>\n</head>\n<body>\n  <h1>Xin chào, mình là Coder Nhí!</h1>\n  <p>Đây là trang web đầu tiên mình tự viết.</p>\n  <button onclick=\"alert('Bé đã bấm nút!')\">Bấm thử nhé</button>\n</body>\n</html>",
        session1: `
            <h4>1. Một website đến màn hình em như thế nào?</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>1. Gõ địa chỉ</strong><br><em>browser</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>2. Hỏi máy chủ</strong><br><em>DNS + HTTP</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>3. Nhận tệp</strong><br><em>HTML, CSS, JS</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>4. Vẽ ra</strong><br><em>render</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Bước</th><th>Chuyện gì xảy ra</th></tr></thead>
                    <tbody>
                        <tr><td>DNS</td><td>Đổi tên miền thành địa chỉ IP của máy chủ</td></tr>
                        <tr><td>HTTP/HTTPS</td><td>Trình duyệt xin tệp, máy chủ gửi về</td></tr>
                        <tr><td>Parse</td><td>Trình duyệt đọc HTML, dựng cây DOM</td></tr>
                        <tr><td>Render</td><td>Áp CSS, tính bố cục, vẽ lên màn hình</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Bộ ba siêu đẳng</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🦴 HTML — xương</strong><p>Nội dung và cấu trúc: tiêu đề, đoạn văn, ảnh, nút. Không có HTML thì không có gì để hiển thị.</p></div>
                <div class="rich-card"><strong>🎨 CSS — quần áo</strong><p>Màu sắc, font chữ, khoảng cách, bố cục. Không có CSS thì trang rất xấu nhưng vẫn đọc được.</p></div>
                <div class="rich-card"><strong>🧠 JavaScript — bộ não</strong><p>Phản ứng khi bấm nút, tính điểm, đổi nội dung. Không có JS thì trang chỉ để đọc.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Trang HTML nhỏ nhất</h4>
            <div class="code-box"><pre><span class="tag">&lt;!DOCTYPE html&gt;</span>
<span class="tag">&lt;html&gt;</span>
  <span class="tag">&lt;head&gt;</span>
    <span class="tag">&lt;title&gt;</span>Trang của em<span class="tag">&lt;/title&gt;</span>
  <span class="tag">&lt;/head&gt;</span>
  <span class="tag">&lt;body&gt;</span>
    <span class="tag">&lt;h1&gt;</span>Xin chào!<span class="tag">&lt;/h1&gt;</span>
  <span class="tag">&lt;/body&gt;</span>
<span class="tag">&lt;/html&gt;</span></pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thẻ</th><th>Nghĩa</th><th>Ghi nhớ</th></tr></thead>
                    <tbody>
                        <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Khai báo đây là HTML5</td><td>Luôn ở dòng 1</td></tr>
                        <tr><td><code>&lt;html&gt;</code></td><td>Bọc toàn bộ trang</td><td>Thẻ gốc</td></tr>
                        <tr><td><code>&lt;head&gt;</code></td><td>Thông tin về trang</td><td>Không hiện trên màn hình</td></tr>
                        <tr><td><code>&lt;title&gt;</code></td><td>Tên hiện trên tab</td><td>Quan trọng cho SEO</td></tr>
                        <tr><td><code>&lt;body&gt;</code></td><td>Nội dung người xem thấy</td><td>Mọi thứ hiển thị ở đây</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Thẻ luôn đi theo cặp:</strong> mở <code>&lt;h1&gt;</code> thì phải đóng <code>&lt;/h1&gt;</code>. Quên đóng là lỗi phổ biến nhất của người mới.</div>
        `,
        session3: `
            <h4>1. Thêm CSS và JavaScript vào cùng trang</h4>
            <div class="code-box"><pre><span class="tag">&lt;style&gt;</span>
  h1 { color: #38bdf8; }
<span class="tag">&lt;/style&gt;</span>
...
<span class="tag">&lt;button</span> <span class="attr">onclick</span>=<span class="str">"alert('Chào bé!')"</span><span class="tag">&gt;</span>Bấm em<span class="tag">&lt;/button&gt;</span></pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Muốn làm gì</th><th>Dùng gì</th></tr></thead>
                    <tbody>
                        <tr><td>Thêm tiêu đề, đoạn văn, ảnh</td><td>HTML</td></tr>
                        <tr><td>Đổi màu, font, canh giữa</td><td>CSS</td></tr>
                        <tr><td>Bấm nút thì hiện thông báo</td><td>JavaScript</td></tr>
                        <tr><td>Đếm số lần bấm</td><td>JavaScript + HTML</td></tr>
                    </tbody>
                </table>
            </div>
            <h4>2. Ba tệp, ba nhiệm vụ</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tệp</th><th>Chứa gì</th><th>Nếu xóa đi</th></tr></thead>
                    <tbody>
                        <tr><td><code>index.html</code></td><td>Nội dung và cấu trúc</td><td>Không còn trang để mở</td></tr>
                        <tr><td><code>style.css</code></td><td>Màu sắc, font, bố cục</td><td>Trang vẫn đọc được nhưng rất xấu</td></tr>
                        <tr><td><code>script.js</code></td><td>Hành vi, tính toán</td><td>Nút bấm không phản hồi</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> HTML = nội dung, CSS = giao diện, JS = hành vi. Ba ngôn ngữ này là nền tảng của mọi website em từng thấy.</div>
        `,
        tasks: [
            { id: "t41_1", text: "Mở tab Sân chơi Code, bấm Chạy Thử Code và đọc mã. Đổi chữ trong thẻ h1 thành tên em rồi chạy lại." },
            { id: "t41_2", text: "Đổi màu chữ của h1 trong phần <style> thành màu cam (#f97316) và quan sát kết quả." },
            { id: "t41_3", text: "Liệt kê 3 thành phần HTML, 3 thuộc tính CSS và 1 hành vi JavaScript trên trang của em." }
        ],
        quiz: [
            { q: "HTML dùng để làm gì?", options: ["A. Tạo nội dung và cấu trúc trang", "B. Tô màu trang", "C. Tính điểm game", "D. Kết nối Internet"], ans: 0, exp: "HTML là bộ xương của trang web." },
            { q: "CSS dùng để làm gì?", options: ["A. Trang trí: màu, font, bố cục", "B. Tạo nội dung", "C. Lưu dữ liệu", "D. Quét virus"], ans: 0, exp: "CSS lo phần giao diện." },
            { q: "JavaScript dùng để làm gì?", options: ["A. Tạo hành vi, phản ứng khi người dùng thao tác", "B. Tạo tiêu đề", "C. Đổi màu chữ", "D. Nén tệp"], ans: 0, exp: "JS xử lý sự kiện và logic." },
            { q: "Thẻ nào chứa nội dung hiển thị trên trang?", options: ["A. body", "B. head", "C. title", "D. meta"], ans: 0, exp: "Mọi thứ trong body mới hiện ra." },
            { q: "Thẻ <title> hiển thị ở đâu?", options: ["A. Trên tab của trình duyệt", "B. Giữa trang", "C. Cuối trang", "D. Trong ảnh"], ans: 0, exp: "Title là tên tab." },
            { q: "Khi trình duyệt tải trang, nó nhận những tệp nào?", options: ["A. HTML, CSS, JavaScript và tài nguyên khác", "B. Chỉ HTML", "C. Chỉ ảnh", "D. Chỉ CSS"], ans: 0, exp: "Trang hiện đại gồm nhiều tệp." },
            { q: "DNS làm gì?", options: ["A. Đổi tên miền thành địa chỉ IP", "B. Vẽ trang", "C. Lưu mật khẩu", "D. Nén ảnh"], ans: 0, exp: "DNS là danh bạ của Internet." },
            { q: "Lỗi phổ biến nhất của người mới là gì?", options: ["A. Quên đóng thẻ", "B. Viết quá nhiều CSS", "C. Dùng quá nhiều ảnh", "D. Đổi màu quá nhiều"], ans: 0, exp: "Thẻ phải mở và đóng theo cặp." },
            { q: "Không có CSS thì trang thế nào?", options: ["A. Vẫn đọc được nhưng xấu", "B. Không mở được", "C. Không có chữ", "D. Bị lỗi mạng"], ans: 0, exp: "CSS chỉ làm đẹp, không phải điều kiện hiển thị." },
            { q: "Thuộc tính onclick dùng để làm gì?", options: ["A. Chạy JavaScript khi bấm vào phần tử", "B. Đổi màu chữ", "C. Tải ảnh", "D. Đổi font"], ans: 0, exp: "onclick là bộ xử lý sự kiện bấm." }
        ]
    },
42: {
        id: 42,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "Chuẩn bị môi trường code trên Windows 10",
        badge: "Kỹ Sư Môi Trường",
        desc: "Tạo thư mục dự án đúng chuẩn, lưu tệp .html bằng Notepad, bật phần mở rộng tệp và dùng DevTools/View Source để kiểm tra.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Môi trường đã sẵn sàng</title>\n  <style>\n    body { font-family: Arial; background: #f8fafc; color: #0f172a; padding: 26px; }\n    .check { padding: 10px 14px; margin: 8px 0; border-radius: 8px; background: #dcfce7; border-left: 5px solid #16a34a; }\n  </style>\n</head>\n<body>\n  <h1>Kiểm tra môi trường</h1>\n  <div class=\"check\">Notepad: sẵn sàng</div>\n  <div class=\"check\">Thư mục dự án: sẵn sàng</div>\n  <div class=\"check\">Hiển thị đuôi tệp: sẵn sàng</div>\n</body>\n</html>",
        session1: `
            <h4>1. Cấu trúc thư mục dự án chuẩn</h4>
            <div class="code-box"><pre>WebsiteCuaEm/
  index.html      ← trang chính
  style.css       ← giao diện (sau này)
  script.js       ← hành vi (sau này)
  images/         ← ảnh</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Quy tắc</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>Tên tệp không dấu, không khoảng trắng</td><td><code>trang-chu.html</code> tốt hơn <code>Trang chủ.html</code></td></tr>
                        <tr><td>Trang chính luôn tên <code>index.html</code></td><td>Máy chủ tự tìm tệp này khi mở thư mục</td></tr>
                        <tr><td>Ảnh để trong thư mục <code>images</code></td><td>Gọn gàng, dễ sao lưu</td></tr>
                        <tr><td>Một dự án một thư mục riêng</td><td>Tránh lẫn với tệp khác</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Bật hiển thị đuôi tệp trước khi code.</strong> Nếu không, Notepad có thể lưu thành <code>index.html.txt</code> và trình duyệt sẽ không mở đúng.</div>

            <h4>2. Những công cụ có sẵn trên Windows 10</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>📝 Notepad</strong><p>Soạn mã cơ bản. Lưu với Encoding UTF-8 để không lỗi tiếng Việt.</p></div>
                <div class="rich-card"><strong>🌐 Edge</strong><p>Mở tệp .html để xem kết quả. F5 để tải lại.</p></div>
                <div class="rich-card"><strong>🔍 DevTools</strong><p>F12 để xem lỗi, xem mã, thử sửa CSS trực tiếp.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Tạo và lưu trang đầu tiên — từng bước</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tạo thư mục:</strong> Desktop → chuột phải → New → Folder → <code>WebsiteCuaEm</code>.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Bật đuôi tệp:</strong> File Explorer → View → tick <em>File name extensions</em>.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Mở Notepad:</strong> gõ mã HTML đơn giản.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Lưu:</strong> Ctrl + S → chọn thư mục → File name: <code>index.html</code> → Save as type: <em>All Files</em> → Encoding: <em>UTF-8</em>.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Mở bằng Edge:</strong> nháy đúp tệp, hoặc chuột phải → Open with → Microsoft Edge.</div></div>
            </div>
            <div class="note-box">💡 <strong>Mẹo:</strong> kéo tệp <code>index.html</code> vào cửa sổ Edge để mở nhanh. Sau khi sửa mã, chỉ cần bấm F5.</div>

            <h4>2. Đọc lỗi bằng DevTools</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phím / Tab</th><th>Dùng để</th></tr></thead>
                    <tbody>
                        <tr><td>F12</td><td>Mở/đóng DevTools</td></tr>
                        <tr><td>Ctrl + U</td><td>Xem mã nguồn trang (View Source)</td></tr>
                        <tr><td>Tab Elements</td><td>Xem cấu trúc HTML thật</td></tr>
                        <tr><td>Tab Console</td><td>Xem lỗi JavaScript màu đỏ</td></tr>
                        <tr><td>Tab Network</td><td>Xem tệp nào tải lỗi 404</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session3: `
            <h4>1. Ba lỗi môi trường hay gặp và cách sửa</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Hiện tượng</th><th>Nguyên nhân</th><th>Cách sửa</th></tr></thead>
                    <tbody>
                        <tr><td>Mở tệp ra thấy mã, không thấy trang</td><td>Tệp lưu thành .txt</td><td>Bật đuôi tệp, đổi tên thành .html</td></tr>
                        <tr><td>Tiếng Việt bị lỗi ô vuông</td><td>Thiếu <code>&lt;meta charset="utf-8"&gt;</code></td><td>Thêm thẻ meta vào head</td></tr>
                        <tr><td>Sửa mã mà trang không đổi</td><td>Chưa lưu hoặc chưa F5</td><td>Ctrl + S rồi F5</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Kiểm tra 3 phút</span>
                <ol>
                    <li>Tạo thư mục <code>WebsiteCuaEm</code> trên Desktop.</li>
                    <li>Lưu <code>index.html</code> bằng Notepad với UTF-8.</li>
                    <li>Mở bằng Edge, thấy tiêu đề đúng tiếng Việt là xong.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Môi trường tốt giúp em không mất thời gian vì những lỗi vặt: đúng thư mục, đúng đuôi tệp, đúng encoding.</div>
        `,
        tasks: [
            { id: "t42_1", text: "Tạo thư mục WebsiteCuaEm trên Desktop, bật hiển thị đuôi tệp và chụp lại ảnh màn hình." },
            { id: "t42_2", text: "Lưu tệp index.html bằng Notepad với UTF-8, mở bằng Edge và kiểm tra tiếng Việt." },
            { id: "t42_3", text: "Mở DevTools (F12), vào tab Console và ghi lại một lỗi bất kỳ nếu có." }
        ],
        quiz: [
            { q: "Tên tệp trang chính nên là gì?", options: ["A. index.html", "B. trangchu.txt", "C. Trang Chủ.html", "D. home.docx"], ans: 0, exp: "index.html là tên chuẩn cho trang chính." },
            { q: "Vì sao phải bật hiển thị đuôi tệp?", options: ["A. Để biết tệp thật là .html hay .txt", "B. Để máy nhanh hơn", "C. Để có thêm dung lượng", "D. Để tắt virus"], ans: 0, exp: "Không bật sẽ khó phát hiện đuôi bị sai." },
            { q: "Encoding nào nên chọn khi lưu tệp HTML có tiếng Việt?", options: ["A. UTF-8", "B. ANSI", "C. UTF-16", "D. ASCII"], ans: 0, exp: "UTF-8 hiển thị đúng tiếng Việt." },
            { q: "Phím nào mở DevTools trong Edge?", options: ["A. F12", "B. F5", "C. F1", "D. F9"], ans: 0, exp: "F12 mở công cụ phát triển." },
            { q: "Tab nào trong DevTools hiện lỗi JavaScript?", options: ["A. Console", "B. Elements", "C. Network", "D. Sources"], ans: 0, exp: "Console hiện thông báo lỗi." },
            { q: "Tên tệp nào là tốt nhất cho web?", options: ["A. trang-chu.html", "B. Trang chủ.html", "C. TRANGCHỦ.HTML", "D. trang chủ.html"], ans: 0, exp: "Không dấu, không khoảng trắng, chữ thường." },
            { q: "Mở tệp ra chỉ thấy mã chứ không thấy trang, vì sao?", options: ["A. Tệp bị lưu thành .txt hoặc mở sai ứng dụng", "B. Máy hết pin", "C. Thiếu CSS", "D. Thiếu ảnh"], ans: 0, exp: "Kiểm tra đuôi tệp và ứng dụng mở." },
            { q: "Sau khi sửa mã, cần làm gì để thấy thay đổi?", options: ["A. Lưu (Ctrl+S) rồi tải lại (F5)", "B. Khởi động lại máy", "C. Cài lại Edge", "D. Đổi tên tệp"], ans: 0, exp: "Lưu và tải lại là đủ." },
            { q: "Ảnh nên để trong thư mục nào?", options: ["A. images", "B. C:\\Windows", "C. Downloads", "D. Recycle Bin"], ans: 0, exp: "Thư mục images giúp dự án gọn gàng." },
            { q: "Thiếu thẻ nào làm tiếng Việt bị lỗi?", options: ["A. <meta charset=\"utf-8\">", "B. <title>", "C. <body>", "D. <html>"], ans: 0, exp: "Meta charset khai báo bảng mã." }
        ]
    },
43: {
        id: 43,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "Viết Trang Web Tương Tác Đầu Tiên",
        badge: "Người Viết Web Đầu Tiên",
        desc: "Dùng các thẻ HTML thông dụng, thêm nút bấm có phản hồi bằng JavaScript và tự tay làm một trang giới thiệu bản thân.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Giới thiệu bản thân</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    .card { background: #152142; padding: 16px; border-radius: 10px; margin-top: 12px; }\n    button { padding: 10px 18px; border: none; border-radius: 8px; background: #22c55e; font-weight: 700; cursor: pointer; }\n    #out { margin-top: 12px; color: #fbbf24; font-weight: 700; }\n  </style>\n</head>\n<body>\n  <h1>Chào, mình là Bảo An!</h1>\n  <div class=\"card\">\n    <p>Mình 10 tuổi, thích vẽ và lập trình.</p>\n    <ul>\n      <li>Môn yêu thích: Tin học</li>\n      <li>Ước mơ: làm game</li>\n    </ul>\n  </div>\n  <button onclick=\"document.getElementById('out').innerText = 'Cảm ơn bạn đã ghé thăm!' \">Bấm để chào</button>\n  <div id=\"out\"></div>\n</body>\n</html>",
        session1: `
            <h4>1. Sáu thẻ HTML em dùng nhiều nhất</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thẻ</th><th>Dùng cho</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><code>&lt;h1&gt;…&lt;/h1&gt;</code></td><td>Tiêu đề lớn (h1→h6)</td><td>Chào mừng!</td></tr>
                        <tr><td><code>&lt;p&gt;…&lt;/p&gt;</code></td><td>Đoạn văn</td><td>Mình thích học Tin.</td></tr>
                        <tr><td><code>&lt;ul&gt;&lt;li&gt;…&lt;/li&gt;&lt;/ul&gt;</code></td><td>Danh sách gạch đầu dòng</td><td>Sở thích</td></tr>
                        <tr><td><code>&lt;img src="…"&gt;</code></td><td>Hình ảnh</td><td>Ảnh đại diện</td></tr>
                        <tr><td><code>&lt;button&gt;…&lt;/button&gt;</code></td><td>Nút bấm</td><td>Bấm thử</td></tr>
                        <tr><td><code>&lt;div&gt;…&lt;/div&gt;</code></td><td>Nhóm nội dung (khối)</td><td>Một “khung” thông tin</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="code-box"><pre><span class="tag">&lt;h1&gt;</span>Chào, mình là Bảo An!<span class="tag">&lt;/h1&gt;</span>
<span class="tag">&lt;p&gt;</span>Mình 10 tuổi.<span class="tag">&lt;/p&gt;</span>
<span class="tag">&lt;ul&gt;</span>
  <span class="tag">&lt;li&gt;</span>Thích vẽ<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>Thích code<span class="tag">&lt;/li&gt;</span>
<span class="tag">&lt;/ul&gt;</span></pre></div>

            <h4>2. Phần tử vs thuộc tính</h4>
            <div class="win10-box">
                <span class="win10-tag">Đọc một thẻ</span>
                <p><code>&lt;img src="meo.png" alt="Ảnh con mèo" width="200"&gt;</code></p>
                <ul>
                    <li><strong>Phần tử:</strong> <code>img</code></li>
                    <li><strong>Thuộc tính:</strong> <code>src</code>, <code>alt</code>, <code>width</code></li>
                    <li><strong>Giá trị:</strong> <code>"meo.png"</code>, <code>"Ảnh con mèo"</code>, <code>200</code></li>
                </ul>
            </div>
        `,
        session2: `
            <h4>1. Cho nút bấm hoạt động</h4>
            <div class="code-box"><pre><span class="tag">&lt;button</span> <span class="attr">onclick</span>=<span class="str">"chao()"</span><span class="tag">&gt;</span>Bấm mình đi<span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;div</span> <span class="attr">id</span>=<span class="str">"out"</span><span class="tag">&gt;&lt;/div&gt;</span>

<span class="tag">&lt;script&gt;</span>
  function chao() {
    document.getElementById("out").innerText = "Xin chào bạn!";
  }
<span class="tag">&lt;/script&gt;</span></pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thành phần</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>id="out"</code></td><td>Đặt “tên” cho phần tử để tìm tới</td></tr>
                        <tr><td><code>document.getElementById("out")</code></td><td>Tìm phần tử có id đó</td></tr>
                        <tr><td><code>.innerText = "…"</code></td><td>Đổi chữ bên trong phần tử</td></tr>
                        <tr><td><code>onclick="chao()"</code></td><td>Khi bấm thì gọi hàm chao</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Ba bước của mọi tương tác:</strong> có phần tử → có sự kiện → có hàm xử lý. Hiểu ba bước này là em làm được mọi nút bấm.</div>
        `,
        session3: `
            <h4>1. Tự làm trang giới thiệu bản thân</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tiêu đề:</strong> h1 với tên em.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đoạn giới thiệu:</strong> p với 1–2 câu về em.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Danh sách sở thích:</strong> ul + 3 li.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Nút bấm:</strong> button + onclick đổi chữ trong div#out.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Trang trí:</strong> thêm vài dòng CSS cho dễ đọc.</div></div>
            </div>

            <h4>2. Checklist trước khi coi là xong</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Kiểm tra</th><th>Đạt khi</th></tr></thead>
                    <tbody>
                        <tr><td>Có &lt;!DOCTYPE html&gt;</td><td>Dòng đầu tiên</td></tr>
                        <tr><td>Có meta charset</td><td>Tiếng Việt hiển thị đúng</td></tr>
                        <tr><td>Thẻ đóng đủ</td><td>DevTools Console không báo lỗi</td></tr>
                        <tr><td>Nút bấm chạy</td><td>Bấm thì chữ đổi</td></tr>
                        <tr><td>Tên tệp đúng</td><td><code>index.html</code></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Trang web đầu tiên không cần đẹp — cần <strong>chạy được</strong>. Có nội dung, có nút bấm phản hồi là em đã là người làm web.</div>
        `,
        tasks: [
            { id: "t43_1", text: "Trong Sân chơi Code, đổi tên và sở thích thành của em rồi bấm Chạy Thử Code." },
            { id: "t43_2", text: "Thêm một nút thứ hai đổi màu nền trang bằng document.body.style.background." },
            { id: "t43_3", text: "Lưu trang thành index.html trong thư mục WebsiteCuaEm và mở bằng Edge." }
        ],
        quiz: [
            { q: "Thẻ nào tạo tiêu đề lớn nhất?", options: ["A. h1", "B. p", "C. li", "D. div"], ans: 0, exp: "h1 là tiêu đề cấp 1, lớn nhất." },
            { q: "Thẻ nào tạo danh sách gạch đầu dòng?", options: ["A. ul + li", "B. p + br", "C. h1 + h2", "D. div + span"], ans: 0, exp: "ul là danh sách, li là từng mục." },
            { q: "Thuộc tính src dùng cho thẻ nào?", options: ["A. img", "B. p", "C. h1", "D. ul"], ans: 0, exp: "src chỉ đường dẫn tới ảnh." },
            { q: "onclick là gì?", options: ["A. Thuộc tính xử lý sự kiện bấm", "B. Thẻ HTML", "C. Thuộc tính CSS", "D. Tên tệp"], ans: 0, exp: "onclick chạy mã khi bấm vào phần tử." },
            { q: "document.getElementById dùng để làm gì?", options: ["A. Tìm phần tử theo id", "B. Tạo tệp mới", "C. Đổi màu nền", "D. Xóa trang"], ans: 0, exp: "Nó tìm phần tử có id tương ứng." },
            { q: "innerText dùng để làm gì?", options: ["A. Đổi nội dung chữ của phần tử", "B. Đổi ảnh", "C. Đổi màu", "D. Tạo nút"], ans: 0, exp: "innerText đặt chữ bên trong phần tử." },
            { q: "Thẻ div dùng để làm gì?", options: ["A. Nhóm nội dung thành một khối", "B. Tạo ảnh", "C. Tạo bảng", "D. Chạy JavaScript"], ans: 0, exp: "div là khối bao nội dung." },
            { q: "Thuộc tính alt của ảnh dùng để làm gì?", options: ["A. Mô tả ảnh khi ảnh không tải được", "B. Đổi kích thước", "C. Đổi màu", "D. Thêm viền"], ans: 0, exp: "alt là văn bản thay thế cho ảnh." },
            { q: "Muốn bấm nút thì chữ đổi, cần đủ mấy phần?", options: ["A. 3: phần tử, sự kiện, hàm xử lý", "B. 1", "C. 2", "D. 5"], ans: 0, exp: "Phần tử + sự kiện + hàm." },
            { q: "Dòng nào phải có ở đầu tệp HTML?", options: ["A. <!DOCTYPE html>", "B. <body>", "C. <script>", "D. <img>"], ans: 0, exp: "DOCTYPE khai báo chuẩn HTML5." }
        ]
    },
44: {
        id: 44,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "HTML Biểu mẫu (Form), Nút bấm và Ô nhập liệu",
        badge: "Thợ Xây Biểu Mẫu",
        desc: "Tạo form nhập liệu bằng input, label, select; đọc giá trị bằng JavaScript và kiểm tra dữ liệu trước khi xử lý.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Form đầu tiên</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    label { display:block; margin-top:12px; font-weight:700; }\n    input, select { width: 260px; padding: 8px; border-radius: 6px; border: 1px solid #2b3a6b; margin-top: 4px; }\n    button { margin-top: 14px; padding: 10px 18px; border:none; border-radius:8px; background:#22c55e; font-weight:700; cursor:pointer; }\n    #ketqua { margin-top:14px; color:#fbbf24; font-weight:700; }\n  </style>\n</head>\n<body>\n  <h1>Phiếu đăng ký câu lạc bộ</h1>\n\n  <label for=\"ten\">Tên của em:</label>\n  <input id=\"ten\" type=\"text\" placeholder=\"Ví dụ: Bảo An\">\n\n  <label for=\"tuoi\">Tuổi:</label>\n  <input id=\"tuoi\" type=\"number\" min=\"6\" max=\"15\">\n\n  <label for=\"clb\">Câu lạc bộ muốn tham gia:</label>\n  <select id=\"clb\">\n    <option>Lập trình</option>\n    <option>Vẽ</option>\n    <option>Tiếng Anh</option>\n  </select>\n\n  <button onclick=\"gui()\">Gửi đăng ký</button>\n  <div id=\"ketqua\"></div>\n\n  <script>\n    function gui() {\n      const ten = document.getElementById('ten').value.trim();\n      const tuoi = document.getElementById('tuoi').value;\n      const clb = document.getElementById('clb').value;\n      const out = document.getElementById('ketqua');\n      if (ten === '') { out.innerText = 'Em chưa nhập tên!'; return; }\n      out.innerText = 'Chào ' + ten + ' (' + tuoi + ' tuổi) — CLB ' + clb;\n    }\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Bốn loại ô nhập liệu cơ bản</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thẻ</th><th>Dùng cho</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><code>&lt;input type="text"&gt;</code></td><td>Chữ, tên</td><td>Nhập họ tên</td></tr>
                        <tr><td><code>&lt;input type="number"&gt;</code></td><td>Số, tuổi</td><td>min, max</td></tr>
                        <tr><td><code>&lt;input type="checkbox"&gt;</code></td><td>Chọn nhiều</td><td>Sở thích</td></tr>
                        <tr><td><code>&lt;select&gt;&lt;option&gt;</code></td><td>Chọn một từ danh sách</td><td>Chọn lớp</td></tr>
                        <tr><td><code>&lt;textarea&gt;</code></td><td>Đoạn văn dài</td><td>Lời nhắn</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="code-box"><pre><span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"ten"</span><span class="tag">&gt;</span>Tên của em:<span class="tag">&lt;/label&gt;</span>
<span class="tag">&lt;input</span> <span class="attr">id</span>=<span class="str">"ten"</span> <span class="attr">type</span>=<span class="str">"text"</span> <span class="attr">placeholder</span>=<span class="str">"Nhập tên"</span><span class="tag">&gt;</span></pre></div>
            <div class="note-box">💡 <strong>Luôn dùng label:</strong> nhãn giúp người dùng biết ô đó nhập gì, và bấm vào nhãn cũng nhảy vào ô. Đây là thói quen của người làm web chuyên nghiệp.</div>

            <h4>2. Ba thuộc tính hay dùng</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>placeholder</strong><p>Chữ mờ gợi ý bên trong ô, biến mất khi gõ.</p></div>
                <div class="rich-card"><strong>required</strong><p>Bắt buộc nhập, trình duyệt sẽ chặn nếu để trống.</p></div>
                <div class="rich-card"><strong>min / max</strong><p>Giới hạn số cho ô number (ví dụ tuổi 6–15).</p></div>
            </div>
        `,
        session2: `
            <h4>1. Đọc dữ liệu người dùng nhập</h4>
            <div class="code-box"><pre><span class="tag">&lt;script&gt;</span>
  function gui() {
    const ten = document.getElementById("ten").value;
    const tuoi = document.getElementById("tuoi").value;
    document.getElementById("ketqua").innerText =
      "Chào " + ten + " - " + tuoi + " tuổi";
  }
<span class="tag">&lt;/script&gt;</span></pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Câu lệnh</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>.value</code></td><td>Lấy chữ người dùng đã nhập</td></tr>
                        <tr><td><code>.trim()</code></td><td>Bỏ khoảng trắng ở hai đầu</td></tr>
                        <tr><td><code>ten === ""</code></td><td>Kiểm tra ô có bị bỏ trống không</td></tr>
                        <tr><td><code>if (…) return;</code></td><td>Dừng lại nếu dữ liệu sai</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Kiểm tra dữ liệu (validation)</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Bỏ trống?</strong> Tên rỗng thì báo lỗi, không xử lý tiếp.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đúng kiểu?</strong> Ô tuổi phải là số, không phải chữ.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Trong phạm vi?</strong> Tuổi từ 6 đến 15.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Thông báo rõ:</strong> “Em chưa nhập tên!” tốt hơn “Lỗi”.</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>Không bao giờ tin dữ liệu người dùng nhập.</strong> Kể cả trang nhỏ cũng phải kiểm tra trước khi dùng — đây là nguyên tắc bảo mật đầu tiên của lập trình web.</div>
        `,
        session3: `
            <h4>1. Form hoàn chỉnh gồm những gì?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Nhiệm vụ</th></tr></thead>
                    <tbody>
                        <tr><td>Tiêu đề</td><td>Nói rõ form dùng để làm gì</td></tr>
                        <tr><td>Label + input</td><td>Từng câu hỏi và ô nhập tương ứng</td></tr>
                        <tr><td>Nút gửi</td><td>button với onclick</td></tr>
                        <tr><td>Vùng kết quả</td><td>div có id để hiện phản hồi</td></tr>
                        <tr><td>Kiểm tra</td><td>Báo lỗi rõ ràng khi thiếu dữ liệu</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Thử thách nhỏ</span>
                <ol>
                    <li>Thêm ô chọn “Giới tính” bằng select.</li>
                    <li>Thêm checkbox “Đồng ý tham gia”.</li>
                    <li>Nếu chưa tick thì hiện “Em cần đồng ý trước khi gửi”.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Mọi trang web em dùng đều có form: đăng nhập, bình luận, đặt hàng. Hiểu <strong>input → value → kiểm tra → phản hồi</strong> là hiểu 90% web.</div>
        `,
        tasks: [
            { id: "t44_1", text: "Trong Sân chơi Code, thêm ô nhập tên lớp và hiện kết quả có cả tên lớp." },
            { id: "t44_2", text: "Thêm kiểm tra: nếu tuổi nhỏ hơn 6 hoặc lớn hơn 15 thì báo 'Tuổi không hợp lệ'." },
            { id: "t44_3", text: "Thêm select chọn câu lạc bộ thứ ba và checkbox đồng ý, xử lý khi chưa tick." }
        ],
        quiz: [
            { q: "Thẻ nào tạo ô nhập chữ?", options: ["A. input type=\"text\"", "B. select", "C. label", "D. div"], ans: 0, exp: "input type text là ô nhập chữ." },
            { q: "Thẻ nào tạo danh sách chọn một?", options: ["A. select + option", "B. input text", "C. textarea", "D. checkbox"], ans: 0, exp: "select chứa nhiều option." },
            { q: "Thuộc tính placeholder dùng để làm gì?", options: ["A. Hiện chữ gợi ý mờ trong ô", "B. Bắt buộc nhập", "C. Giới hạn số", "D. Đổi màu"], ans: 0, exp: "Placeholder là gợi ý." },
            { q: "Làm sao lấy chữ người dùng nhập?", options: ["A. .value", "B. .innerText", "C. .text", "D. .getText"], ans: 0, exp: "value chứa dữ liệu của ô nhập." },
            { q: "label dùng để làm gì?", options: ["A. Đặt nhãn cho ô nhập", "B. Tạo nút", "C. Tạo bảng", "D. Chạy JavaScript"], ans: 0, exp: "Label mô tả ô nhập và tăng khả năng truy cập." },
            { q: "Vì sao phải kiểm tra dữ liệu trước khi dùng?", options: ["A. Người dùng có thể bỏ trống hoặc nhập sai", "B. Để trang đẹp hơn", "C. Để tăng tốc mạng", "D. Để tiết kiệm pin"], ans: 0, exp: "Không bao giờ tin dữ liệu người dùng." },
            { q: "Thuộc tính nào bắt buộc phải nhập?", options: ["A. required", "B. placeholder", "C. max", "D. id"], ans: 0, exp: "required buộc nhập." },
            { q: "Ô nhập số dùng type nào?", options: ["A. number", "B. text", "C. checkbox", "D. radio"], ans: 0, exp: "type number chỉ cho nhập số." },
            { q: "textarea dùng để làm gì?", options: ["A. Nhập đoạn văn dài", "B. Chọn nhiều", "C. Tạo nút", "D. Tạo tiêu đề"], ans: 0, exp: "textarea cho nhiều dòng chữ." },
            { q: "Thông báo lỗi tốt nên thế nào?", options: ["A. Rõ ràng, nói người dùng cần làm gì", "B. Chỉ ghi 'Lỗi'", "C. Không cần thông báo", "D. Hiện mã lỗi dài"], ans: 0, exp: "Thông báo rõ giúp người dùng sửa nhanh." }
        ]
    },
45: {
        id: 45,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "Làm đẹp trang web với CSS (Màu sắc, Font chữ)",
        badge: "Nghệ Sĩ CSS",
        desc: "Chọn màu bằng mã hex, đổi font chữ, cỡ chữ, khoảng cách và bo góc để trang web dễ đọc và đẹp hơn.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Trang đẹp đầu tiên</title>\n  <style>\n    body {\n      font-family: 'Segoe UI', Arial, sans-serif;\n      background: #f1f5f9;\n      color: #0f172a;\n      padding: 28px;\n      line-height: 1.6;\n    }\n    h1 {\n      color: #0ea5e9;\n      font-size: 32px;\n      margin-bottom: 6px;\n    }\n    .card {\n      background: #ffffff;\n      border: 1px solid #e2e8f0;\n      border-radius: 12px;\n      padding: 18px 22px;\n      max-width: 520px;\n      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);\n    }\n    .highlight { color: #16a34a; font-weight: 700; }\n  </style>\n</head>\n<body>\n  <h1>Trang của Bảo An</h1>\n  <div class=\"card\">\n    <p>Mình thích <span class=\"highlight\">lập trình</span> và vẽ.</p>\n    <p>Đây là trang web đầu tiên mình tự làm đẹp bằng CSS.</p>\n  </div>\n</body>\n</html>",
        session1: `
            <h4>1. Ba cách viết màu trong CSS</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách viết</th><th>Ví dụ</th><th>Khi nào dùng</th></tr></thead>
                    <tbody>
                        <tr><td>Tên màu</td><td><code>red</code>, <code>blue</code></td><td>Thử nhanh</td></tr>
                        <tr><td>Mã hex</td><td><code>#0ea5e9</code></td><td>Dùng thật — chính xác</td></tr>
                        <tr><td>rgb / rgba</td><td><code>rgba(14,165,233,0.5)</code></td><td>Khi cần độ trong suốt</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Đọc mã hex:</strong> <code>#RRGGBB</code> — hai ký tự đầu là đỏ, hai giữa là xanh lá, hai cuối là xanh dương. <code>#ff0000</code> là đỏ tươi, <code>#00ff00</code> là xanh lá.</div>

            <h4>2. Cấu trúc một quy tắc CSS</h4>
            <div class="code-box"><pre><span class="tag">h1</span> {
  <span class="attr">color</span>: #0ea5e9;
  <span class="attr">font-size</span>: 32px;
  <span class="attr">margin-bottom</span>: 6px;
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>h1</code></td><td>Bộ chọn (selector) — chọn phần tử nào</td></tr>
                        <tr><td><code>color</code></td><td>Thuộc tính — đổi cái gì</td></tr>
                        <tr><td><code>#0ea5e9</code></td><td>Giá trị — đổi thành gì</td></tr>
                        <tr><td><code>{ }</code></td><td>Bọc các thuộc tính của bộ chọn</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Font chữ và cỡ chữ</h4>
            <div class="code-box"><pre><span class="tag">body</span> {
  <span class="attr">font-family</span>: 'Segoe UI', Arial, sans-serif;
  <span class="attr">font-size</span>: 16px;
  <span class="attr">line-height</span>: 1.6;
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thuộc tính</th><th>Tác dụng</th></tr></thead>
                    <tbody>
                        <tr><td><code>font-family</code></td><td>Chọn họ chữ; nên có 2–3 dự phòng</td></tr>
                        <tr><td><code>font-size</code></td><td>Cỡ chữ (px hoặc rem)</td></tr>
                        <tr><td><code>font-weight</code></td><td>Độ đậm: 400 bình thường, 700 đậm</td></tr>
                        <tr><td><code>line-height</code></td><td>Khoảng cách dòng — 1.5–1.7 dễ đọc</td></tr>
                        <tr><td><code>text-align</code></td><td>Canh trái / giữa / phải</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Chữ nhỏ hơn 14px rất khó đọc trên màn hình.</strong> Nội dung chính nên 16–18px, tiêu đề 24–36px.</div>

            <h4>2. Ba bộ chọn CSS cần biết</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>Thẻ</strong><p><code>p { }</code> — áp cho mọi thẻ p.</p></div>
                <div class="rich-card"><strong>Class</strong><p><code>.highlight { }</code> — áp cho phần tử có class="highlight". Dùng nhiều lần.</p></div>
                <div class="rich-card"><strong>ID</strong><p><code>#out { }</code> — chỉ một phần tử duy nhất. Ưu tiên cao hơn class.</p></div>
            </div>
        `,
        session3: `
            <h4>1. Bảng thuộc tính trang trí nhanh</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Muốn</th><th>Viết</th></tr></thead>
                    <tbody>
                        <tr><td>Bo góc</td><td><code>border-radius: 12px;</code></td></tr>
                        <tr><td>Đổ bóng nhẹ</td><td><code>box-shadow: 0 6px 18px rgba(0,0,0,.08);</code></td></tr>
                        <tr><td>Đệm bên trong</td><td><code>padding: 18px 22px;</code></td></tr>
                        <tr><td>Khoảng cách ngoài</td><td><code>margin: 12px 0;</code></td></tr>
                        <tr><td>Viền</td><td><code>border: 1px solid #e2e8f0;</code></td></tr>
                        <tr><td>Nền</td><td><code>background: #ffffff;</code></td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Quy tắc thiết kế cho người mới</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Một màu chính + một màu nhấn.</strong> Đừng dùng 7 màu trong một trang.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Tương phản đủ cao:</strong> chữ tối trên nền sáng, hoặc ngược lại.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Thoáng:</strong> padding nhiều hơn em nghĩ một chút.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Nhất quán:</strong> mọi khung dùng cùng bo góc và cùng cỡ chữ.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> CSS tốt là CSS <strong>dễ đọc</strong> trước, đẹp sau. Ba thứ tạo khác biệt lớn nhất: cỡ chữ, khoảng cách và tương phản màu.</div>
        `,
        tasks: [
            { id: "t45_1", text: "Đổi màu chính của trang sang màu tím (#7c3aed) và màu nhấn sang cam (#f97316)." },
            { id: "t45_2", text: "Thử 3 giá trị border-radius khác nhau (4px, 12px, 24px) và ghi lại em thích nhất." },
            { id: "t45_3", text: "Tạo class .highlight thứ hai với màu khác và dùng nó cho một từ trong đoạn văn." }
        ],
        quiz: [
            { q: "CSS dùng để làm gì?", options: ["A. Trang trí giao diện trang web", "B. Tạo nội dung", "C. Xử lý sự kiện", "D. Lưu dữ liệu"], ans: 0, exp: "CSS lo màu sắc, font, bố cục." },
            { q: "Mã #ff0000 là màu gì?", options: ["A. Đỏ", "B. Xanh lá", "C. Xanh dương", "D. Trắng"], ans: 0, exp: "#RRGGBB với RR lớn nhất là đỏ." },
            { q: "Bộ chọn .highlight chọn phần tử nào?", options: ["A. Có class=\"highlight\"", "B. Có id=\"highlight\"", "C. Thẻ highlight", "D. Tất cả phần tử"], ans: 0, exp: "Dấu chấm là class." },
            { q: "Bộ chọn #out chọn phần tử nào?", options: ["A. Có id=\"out\"", "B. Có class=\"out\"", "C. Thẻ out", "D. Thẻ p"], ans: 0, exp: "Dấu # là id, chỉ một phần tử." },
            { q: "Thuộc tính nào bo tròn góc?", options: ["A. border-radius", "B. box-shadow", "C. margin", "D. padding"], ans: 0, exp: "border-radius bo góc." },
            { q: "line-height phù hợp cho dễ đọc?", options: ["A. 1.5 – 1.7", "B. 0.5", "C. 5", "D. 0.8"], ans: 0, exp: "1.5–1.7 là khoảng thoải mái cho mắt." },
            { q: "Cỡ chữ nội dung chính nên là?", options: ["A. 16–18px", "B. 8px", "C. 10px", "D. 40px"], ans: 0, exp: "16–18px dễ đọc trên màn hình." },
            { q: "padding khác margin thế nào?", options: ["A. padding là đệm bên trong, margin là khoảng cách bên ngoài", "B. Giống hệt nhau", "C. padding là màu nền", "D. margin là viền"], ans: 0, exp: "Padding ở trong, margin ở ngoài." },
            { q: "font-family nên có mấy lựa chọn?", options: ["A. 2–3, phòng khi font đầu không có", "B. 1", "C. 10", "D. Không cần"], ans: 0, exp: "Danh sách dự phòng giúp hiển thị ổn định." },
            { q: "Lỗi thiết kế phổ biến của người mới?", options: ["A. Dùng quá nhiều màu và chữ quá nhỏ", "B. Dùng quá ít màu", "C. Bo góc quá ít", "D. Không dùng ảnh"], ans: 0, exp: "Ít màu và chữ đủ lớn là hai nguyên tắc vàng." }
        ]
    },

    46: {
        id: 46,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "Bố cục giao diện hiện đại với Box Model và Flexbox",
        badge: "Kiến Trúc Sư Bố Cục",
        desc: "Hiểu mô hình hộp (content, padding, border, margin), dùng display:flex để xếp hàng ngang, canh giữa và chia cột.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Flexbox đầu tiên</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 26px; }\n    h1 { color: #38bdf8; }\n    .hang { display: flex; gap: 14px; flex-wrap: wrap; }\n    .hop {\n      flex: 1; min-width: 150px;\n      background: #152142; border: 1px solid #2b3a6b;\n      border-radius: 12px; padding: 18px;\n    }\n    .hop strong { color: #fbbf24; display: block; margin-bottom: 6px; }\n    .center { display: flex; justify-content: center; align-items: center; height: 90px; background: #1e293b; border-radius: 12px; margin-top: 18px; }\n  </style>\n</head>\n<body>\n  <h1>Ba môn mình thích</h1>\n  <div class=\"hang\">\n    <div class=\"hop\"><strong>Tin học</strong>Lập trình và máy tính</div>\n    <div class=\"hop\"><strong>Toán</strong>Tư duy logic</div>\n    <div class=\"hop\"><strong>Mỹ thuật</strong>Vẽ và sáng tạo</div>\n  </div>\n  <div class=\"center\">Khối này được canh giữa bằng Flexbox</div>\n</body>\n</html>",
        session1: `
            <h4>1. Mô hình hộp — mọi phần tử đều là một cái hộp</h4>
            <div class="flow-row">
                <div class="flow-item"><strong>margin</strong><br><em>khoảng cách ngoài</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>border</strong><br><em>viền</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>padding</strong><br><em>đệm trong</em></div>
                <div class="flow-arrow">→</div>
                <div class="flow-item"><strong>content</strong><br><em>nội dung</em></div>
            </div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Ví dụ</th><th>Giống như</th></tr></thead>
                    <tbody>
                        <tr><td><strong>content</strong></td><td>Chữ, ảnh bên trong</td><td>Món hàng trong hộp</td></tr>
                        <tr><td><strong>padding</strong></td><td><code>padding: 16px;</code></td><td>Lớp xốp bọc món hàng</td></tr>
                        <tr><td><strong>border</strong></td><td><code>border: 1px solid #ccc;</code></td><td>Vỏ hộp</td></tr>
                        <tr><td><strong>margin</strong></td><td><code>margin: 12px;</code></td><td>Khoảng trống giữa hai hộp</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>box-sizing: border-box</strong> giúp <code>width</code> tính cả padding và border — tránh hộp bị tràn khi em đặt width cố định. Nên đặt một lần cho toàn trang: <code>* { box-sizing: border-box; }</code>.</div>

            <h4>2. Vấn đề thường gặp của bố cục</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>😵 Các hộp chồng lên nhau</strong><p>Thiếu margin hoặc dùng position sai.</p></div>
                <div class="rich-card"><strong>📏 Hộp bị tràn ngang</strong><p>Width + padding vượt chiều rộng màn hình.</p></div>
                <div class="rich-card"><strong>📐 Muốn xếp hàng ngang</strong><p>Cần Flexbox — đây là phần tiếp theo.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Flexbox — xếp phần tử thành hàng</h4>
            <div class="code-box"><pre><span class="tag">.hang</span> {
  <span class="attr">display</span>: flex;
  <span class="attr">gap</span>: 14px;
  <span class="attr">flex-wrap</span>: wrap;
}
<span class="tag">.hop</span> {
  <span class="attr">flex</span>: 1;
  <span class="attr">min-width</span>: 150px;
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thuộc tính</th><th>Tác dụng</th></tr></thead>
                    <tbody>
                        <tr><td><code>display: flex</code></td><td>Biến phần tử cha thành hàng ngang</td></tr>
                        <tr><td><code>gap</code></td><td>Khoảng cách giữa các phần tử con</td></tr>
                        <tr><td><code>flex: 1</code></td><td>Các con chia đều chỗ trống</td></tr>
                        <tr><td><code>flex-wrap: wrap</code></td><td>Hết chỗ thì tự xuống dòng</td></tr>
                        <tr><td><code>justify-content</code></td><td>Canh theo trục ngang</td></tr>
                        <tr><td><code>align-items</code></td><td>Canh theo trục dọc</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Canh giữa hoàn hảo</h4>
            <div class="code-box"><pre><span class="tag">.center</span> {
  <span class="attr">display</span>: flex;
  <span class="attr">justify-content</span>: center;
  <span class="attr">align-items</span>: center;
  <span class="attr">height</span>: 90px;
}</pre></div>
            <div class="ok-box">✅ <strong>Trước đây phải dùng nhiều mẹo phức tạp để canh giữa. Flexbox làm việc đó trong 3 dòng.</strong></div>
        `,
        session3: `
            <h4>1. Bố cục trang thường gặp</h4>
            <div class="code-box"><pre><span class="tag">.trang</span> { <span class="attr">display</span>: flex; <span class="attr">gap</span>: 16px; }
<span class="tag">.cot-chinh</span> { <span class="attr">flex</span>: 2; }
<span class="tag">.cot-phu</span> { <span class="attr">flex</span>: 1; }</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Muốn</th><th>Viết</th></tr></thead>
                    <tbody>
                        <tr><td>Hai cột 2:1</td><td>flex: 2 và flex: 1</td></tr>
                        <tr><td>Ba thẻ đều nhau</td><td>flex: 1 cho cả ba</td></tr>
                        <tr><td>Thanh điều hướng hai đầu</td><td><code>justify-content: space-between</code></td></tr>
                        <tr><td>Nội dung canh giữa dọc</td><td><code>align-items: center</code></td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Kiểm tra bố cục bằng mắt và bằng số</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Thu nhỏ cửa sổ:</strong> hộp phải tự xuống dòng, không tràn ngang.</div></div>
                <div class="step"><span class="num">2</span><div><strong>F12 → Elements:</strong> rê chuột vào phần tử để thấy hộp margin/padding.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Kiểm tra số:</strong> không có thanh cuộn ngang mới là bố cục đạt.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Box Model giải thích <strong>kích thước</strong>, Flexbox giải thích <strong>vị trí</strong>. Hai khái niệm này là 80% công việc dựng bố cục web.</div>
        `,
        tasks: [
            { id: "t46_1", text: "Trong Sân chơi Code, đổi gap thành 30px và quan sát khoảng cách giữa ba thẻ." },
            { id: "t46_2", text: "Thêm một thẻ thứ tư và cho cả bốn thẻ tự xuống dòng khi thu nhỏ cửa sổ." },
            { id: "t46_3", text: "Dùng justify-content: space-between để đưa hai phần tử về hai đầu hàng." }
        ],
        quiz: [
            { q: "Thứ tự từ trong ra ngoài của Box Model?", options: ["A. content → padding → border → margin", "B. margin → border → padding → content", "C. content → margin → border → padding", "D. padding → content → margin → border"], ans: 0, exp: "Nội dung ở trong, margin ở ngoài cùng." },
            { q: "padding là gì?", options: ["A. Đệm bên trong, giữa nội dung và viền", "B. Khoảng cách ngoài", "C. Viền", "D. Màu nền"], ans: 0, exp: "Padding là lớp đệm bên trong." },
            { q: "margin là gì?", options: ["A. Khoảng cách bên ngoài giữa các phần tử", "B. Đệm trong", "C. Viền", "D. Bóng đổ"], ans: 0, exp: "Margin tạo khoảng trống bên ngoài." },
            { q: "display: flex làm gì?", options: ["A. Xếp các phần tử con thành hàng", "B. Đổi màu", "C. Bo góc", "D. Ẩn phần tử"], ans: 0, exp: "Flex tạo bố cục một chiều." },
            { q: "gap dùng để làm gì?", options: ["A. Tạo khoảng cách giữa các phần tử con", "B. Đổi font", "C. Tạo viền", "D. Canh chữ"], ans: 0, exp: "gap là khoảng trống giữa các con." },
            { q: "flex: 1 có tác dụng gì?", options: ["A. Các con chia đều chỗ trống", "B. Phần tử chiếm toàn bộ", "C. Phần tử biến mất", "D. Đổi màu"], ans: 0, exp: "flex:1 chia đều không gian." },
            { q: "Muốn canh giữa theo chiều ngang?", options: ["A. justify-content: center", "B. align-items: center", "C. text-align: left", "D. margin: 0"], ans: 0, exp: "justify-content lo trục ngang của flex." },
            { q: "flex-wrap: wrap có tác dụng gì?", options: ["A. Tự xuống dòng khi hết chỗ", "B. Cắt bớt phần tử", "C. Đổi hướng chữ", "D. Ẩn phần tử"], ans: 0, exp: "wrap cho phép xuống dòng." },
            { q: "box-sizing: border-box giúp gì?", options: ["A. width tính cả padding và border", "B. Tăng kích thước", "C. Đổi màu viền", "D. Xóa margin"], ans: 0, exp: "Tránh hộp bị tràn khi đặt width." },
            { q: "Bố cục đạt khi nào?", options: ["A. Không có thanh cuộn ngang khi thu nhỏ cửa sổ", "B. Có nhiều màu", "C. Dùng nhiều div", "D. Không dùng flex"], ans: 0, exp: "Bố cục tốt phải co giãn theo màn hình." }
        ]
    },
47: {
        id: 47,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "JavaScript: Biến số, Phép tính và Xuất dữ liệu",
        badge: "Pháp Sư Biến Số",
        desc: "Khai báo biến bằng let/const, dùng kiểu dữ liệu chuỗi và số, thực hiện phép tính và xuất kết quả ra trang bằng innerText/console.log.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Biến số và phép tính</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    .box { background: #152142; padding: 16px; border-radius: 10px; margin-top: 12px; }\n    .kq { color: #fbbf24; font-weight: 700; }\n  </style>\n</head>\n<body>\n  <h1>Máy tính điểm của em</h1>\n  <div class=\"box\">\n    <p>Toán: <span class=\"kq\" id=\"toan\"></span></p>\n    <p>Văn: <span class=\"kq\" id=\"van\"></span></p>\n    <p>Trung bình: <span class=\"kq\" id=\"tb\"></span></p>\n  </div>\n\n  <script>\n    const diemToan = 9;\n    let diemVan = 8;\n    const diemTB = (diemToan * 2 + diemVan) / 3;\n\n    document.getElementById('toan').innerText = diemToan;\n    document.getElementById('van').innerText = diemVan;\n    document.getElementById('tb').innerText = diemTB.toFixed(2);\n\n    console.log('Điểm trung bình là', diemTB);\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Biến là gì?</h4>
            <p><strong>Biến</strong> là một cái hộp có tên, dùng để chứa dữ liệu. Em đặt tên hộp rồi bỏ giá trị vào, sau đó dùng tên đó ở bất kỳ đâu.</p>
            <div class="code-box"><pre><span class="tag">let</span> diemToan = 9;
<span class="tag">const</span> truongHoc = "Tiểu học Lê Lợi";
<span class="tag">let</span> dangHoc = <span class="attr">true</span>;</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Từ khóa</th><th>Dùng khi</th><th>Đổi giá trị được không?</th></tr></thead>
                    <tbody>
                        <tr><td><code>let</code></td><td>Giá trị sẽ thay đổi (điểm, số lần bấm)</td><td>✅ Có</td></tr>
                        <tr><td><code>const</code></td><td>Giá trị cố định (tên trường, hằng số)</td><td>❌ Không</td></tr>
                        <tr><td><code>var</code></td><td>Cách cũ — không nên dùng nữa</td><td>✅ Có</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Quy tắc đặt tên biến:</strong> viết theo kiểu <em>camelCase</em> — chữ đầu thường, chữ sau viết hoa: <code>diemToan</code>, <code>soLanBam</code>, <code>tenHocSinh</code>. Không dấu, không khoảng trắng, không bắt đầu bằng số.</div>

            <h4>2. Ba kiểu dữ liệu gặp ngay</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔢 Number</strong><p><code>9</code>, <code>3.14</code>, <code>-5</code> — dùng để tính toán.</p></div>
                <div class="rich-card"><strong>🔤 String</strong><p><code>"Bảo An"</code> — luôn đặt trong dấu nháy.</p></div>
                <div class="rich-card"><strong>✅ Boolean</strong><p><code>true</code> / <code>false</code> — đúng hoặc sai.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Phép tính trong JavaScript</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phép</th><th>Ký hiệu</th><th>Ví dụ</th><th>Kết quả</th></tr></thead>
                    <tbody>
                        <tr><td>Cộng</td><td><code>+</code></td><td><code>7 + 3</code></td><td>10</td></tr>
                        <tr><td>Trừ</td><td><code>-</code></td><td><code>7 - 3</code></td><td>4</td></tr>
                        <tr><td>Nhân</td><td><code>*</code></td><td><code>7 * 3</code></td><td>21</td></tr>
                        <tr><td>Chia</td><td><code>/</code></td><td><code>7 / 2</code></td><td>3.5</td></tr>
                        <tr><td>Chia lấy dư</td><td><code>%</code></td><td><code>7 % 2</code></td><td>1</td></tr>
                        <tr><td>Lũy thừa</td><td><code>**</code></td><td><code>2 ** 4</code></td><td>16</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="code-box"><pre><span class="tag">const</span> a = 9, b = 8;
<span class="tag">const</span> tb = (a * 2 + b) / 3;      <span class="attr">// 8.666…</span>
console.log(tb.toFixed(2));       <span class="attr">// "8.67"</span>
console.log(Math.round(tb));      <span class="attr">// 9</span></pre></div>

            <h4>2. Xuất dữ liệu ra đâu?</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách</th><th>Dùng khi</th><th>Người xem thấy?</th></tr></thead>
                    <tbody>
                        <tr><td><code>innerText</code></td><td>Hiện kết quả trên trang</td><td>✅ Có</td></tr>
                        <tr><td><code>console.log()</code></td><td>Kiểm tra khi đang code</td><td>❌ Chỉ trong DevTools</td></tr>
                        <tr><td><code>alert()</code></td><td>Thông báo nhanh</td><td>✅ Hộp thoại</td></tr>
                        <tr><td><code>textContent</code></td><td>Như innerText, an toàn hơn</td><td>✅ Có</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Cộng chuỗi với số:</strong> <code>"5" + 3</code> ra <code>"53"</code> chứ không phải 8. Muốn cộng số, dùng <code>Number("5") + 3</code>.</div>
        `,
        session3: `
            <h4>1. Bài toán thực tế: tính tiền mua vở</h4>
            <div class="code-box"><pre><span class="tag">const</span> giaVo = 12000;
<span class="tag">let</span> soQuyen = 5;
<span class="tag">const</span> tongTien = giaVo * soQuyen;
<span class="tag">const</span> giamGia = tongTien * 0.1;
<span class="tag">const</span> phaiTra = tongTien - giamGia;

document.getElementById("kq").innerText =
  "Tổng: " + tongTien + "đ — Giảm: " + giamGia + "đ — Trả: " + phaiTra + "đ";</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Kiểu dữ liệu</th><th>Ví dụ đúng</th><th>Ví dụ sai</th></tr></thead>
                    <tbody>
                        <tr><td>Number</td><td><code>12000</code></td><td><code>"12000"</code> (là chuỗi)</td></tr>
                        <tr><td>String</td><td><code>"Bảo An"</code></td><td><code>Bảo An</code> (thiếu nháy)</td></tr>
                        <tr><td>Boolean</td><td><code>true</code></td><td><code>"true"</code> (là chuỗi)</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Ba lỗi phổ biến nhất</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Dùng biến chưa khai báo:</strong> Console báo <em>“x is not defined”</em>.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Gán lại const:</strong> Console báo <em>“Assignment to constant variable”</em>.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Quên dấu nháy cho chuỗi:</strong> lỗi cú pháp ngay dòng đó.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Biến là hộp có tên, kiểu dữ liệu quyết định cách tính. Khi kết quả sai, <strong>console.log từng biến</strong> để tìm thủ phạm.</div>
        `,
        tasks: [
            { id: "t47_1", text: "Trong Sân chơi Code, đổi điểm Toán thành 8, Văn thành 9 và xem điểm trung bình mới." },
            { id: "t47_2", text: "Thêm biến điểm Anh và tính trung bình cộng của ba môn." },
            { id: "t47_3", text: "Dùng console.log in ra 3 giá trị: điểm Toán, điểm Văn, điểm trung bình và xem trong DevTools." }
        ],
        quiz: [
            { q: "let dùng khi nào?", options: ["A. Khi giá trị sẽ thay đổi", "B. Khi giá trị cố định", "C. Không bao giờ", "D. Chỉ cho chuỗi"], ans: 0, exp: "let cho phép gán lại giá trị." },
            { q: "const dùng khi nào?", options: ["A. Khi giá trị không đổi", "B. Khi cần tính toán", "C. Khi in ra màn hình", "D. Khi tạo mảng"], ans: 0, exp: "const là hằng, không gán lại được." },
            { q: "Cách đặt tên biến đúng?", options: ["A. diemToan", "B. điểm toán", "C. 2diem", "D. diem-toan"], ans: 0, exp: "camelCase, không dấu, không bắt đầu bằng số." },
            { q: "7 % 2 bằng bao nhiêu?", options: ["A. 1", "B. 3", "C. 3.5", "D. 0"], ans: 0, exp: "% là chia lấy dư." },
            { q: "2 ** 4 bằng bao nhiêu?", options: ["A. 16", "B. 8", "C. 6", "D. 24"], ans: 0, exp: "** là lũy thừa: 2×2×2×2." },
            { q: "\"5\" + 3 bằng gì?", options: ["A. \"53\"", "B. 8", "C. 15", "D. Lỗi"], ans: 0, exp: "Chuỗi + số sẽ nối chuỗi." },
            { q: "innerText dùng để làm gì?", options: ["A. Hiện chữ lên trang", "B. In ra Console", "C. Tạo biến", "D. Đổi màu"], ans: 0, exp: "innerText đặt chữ vào phần tử." },
            { q: "console.log hiện ở đâu?", options: ["A. Tab Console trong DevTools", "B. Trên trang web", "C. Trong Notepad", "D. Trong File Explorer"], ans: 0, exp: "console.log chỉ hiện trong DevTools." },
            { q: "Lỗi 'Assignment to constant variable' nghĩa là gì?", options: ["A. Gán lại giá trị cho const", "B. Thiếu dấu nháy", "C. Sai tên biến", "D. Thiếu thẻ HTML"], ans: 0, exp: "Không thể gán lại const." },
            { q: "Muốn làm tròn 2 chữ số thập phân dùng gì?", options: ["A. toFixed(2)", "B. round(2)", "C. Math.fix(2)", "D. Number(2)"], ans: 0, exp: "toFixed(2) làm tròn và trả về chuỗi." }
        ]
    },
48: {
        id: 48,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "JavaScript: Điều kiện If - Else và Luật trò chơi",
        badge: "Trọng Tài Điều Kiện",
        desc: "Dùng if / else if / else, các toán tử so sánh và logic để tạo luật chơi: đúng/sai, thắng/thua, xếp loại điểm.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Luật trò chơi</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    input, button { padding: 9px 12px; border-radius: 8px; border: 1px solid #2b3a6b; font-size: 15px; }\n    button { background: #22c55e; border: none; font-weight: 700; cursor: pointer; }\n    #kq { margin-top: 14px; font-weight: 700; }\n  </style>\n</head>\n<body>\n  <h1>Đoán số từ 1 đến 10</h1>\n  <p>Máy đã nghĩ một số. Em đoán thử nhé!</p>\n  <input id=\"so\" type=\"number\" min=\"1\" max=\"10\" placeholder=\"Nhập 1-10\">\n  <button onclick=\"doanSo()\">Đoán</button>\n  <div id=\"kq\"></div>\n\n  <script>\n    const biMat = 7;\n\n    function doanSo() {\n      const so = Number(document.getElementById('so').value);\n      const kq = document.getElementById('kq');\n\n      if (so === '') {\n        kq.innerText = 'Em chưa nhập số!';\n      } else if (so < 1 || so > 10) {\n        kq.innerText = 'Chỉ đoán từ 1 đến 10 thôi!';\n      } else if (so === biMat) {\n        kq.innerText = '🎉 Đúng rồi! Số bí mật là 7.';\n      } else if (so < biMat) {\n        kq.innerText = 'Số của em nhỏ hơn. Thử lại nhé!';\n      } else {\n        kq.innerText = 'Số của em lớn hơn. Thử lại nhé!';\n      }\n    }\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. if — nếu… thì…</h4>
            <div class="code-box"><pre><span class="tag">const</span> diem = 8;

<span class="tag">if</span> (diem &gt;= 8) {
  console.log("Giỏi lắm!");
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Toán tử</th><th>Nghĩa</th><th>Ví dụ đúng</th></tr></thead>
                    <tbody>
                        <tr><td><code>===</code></td><td>Bằng (cả kiểu)</td><td><code>5 === 5</code></td></tr>
                        <tr><td><code>!==</code></td><td>Khác</td><td><code>5 !== 6</code></td></tr>
                        <tr><td><code>&gt;</code>, <code>&lt;</code></td><td>Lớn hơn, nhỏ hơn</td><td><code>7 &gt; 5</code></td></tr>
                        <tr><td><code>&gt;=</code>, <code>&lt;=</code></td><td>Lớn/nhỏ hơn hoặc bằng</td><td><code>8 &gt;= 8</code></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Dùng <code>===</code> chứ không dùng <code>==</code>.</strong> <code>==</code> tự đổi kiểu và gây lỗi khó hiểu: <code>"5" == 5</code> là true, còn <code>"5" === 5</code> là false.</div>

            <h4>2. else và else if</h4>
            <div class="code-box"><pre><span class="tag">if</span> (diem &gt;= 9) {
  loai = "Xuất sắc";
} <span class="tag">else if</span> (diem &gt;= 8) {
  loai = "Giỏi";
} <span class="tag">else if</span> (diem &gt;= 6.5) {
  loai = "Khá";
} <span class="tag">else</span> {
  loai = "Cần cố gắng";
}</pre></div>
            <div class="note-box">💡 <strong>Thứ tự quan trọng:</strong> JavaScript kiểm tra từ trên xuống và dừng ở điều kiện đầu tiên đúng. Vì vậy hãy đặt điều kiện chặt nhất lên trước.</div>
        `,
        session2: `
            <h4>1. Kết hợp điều kiện: && và ||</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Toán tử</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><code>&amp;&amp;</code></td><td>VÀ — cả hai phải đúng</td><td><code>tuoi &gt;= 6 &amp;&amp; tuoi &lt;= 15</code></td></tr>
                        <tr><td><code>||</code></td><td>HOẶC — một trong hai đúng</td><td><code>mon === "Toán" || mon === "Văn"</code></td></tr>
                        <tr><td><code>!</code></td><td>PHỦ ĐỊNH — đảo lại</td><td><code>!daDongY</code></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="code-box"><pre><span class="tag">if</span> (tuoi &gt;= 6 &amp;&amp; tuoi &lt;= 15 &amp;&amp; coDongY) {
  console.log("Đủ điều kiện tham gia");
} <span class="tag">else</span> {
  console.log("Chưa đủ điều kiện");
}</pre></div>

            <h4>2. Luật trò chơi kéo–búa–bao</h4>
            <div class="code-box"><pre><span class="tag">if</span> (nguoi === may) {
  kq = "Hòa";
} <span class="tag">else if</span> (
  (nguoi === "kéo" &amp;&amp; may === "bao") ||
  (nguoi === "búa" &amp;&amp; may === "kéo") ||
  (nguoi === "bao" &amp;&amp; may === "búa")
) {
  kq = "Em thắng!";
} <span class="tag">else</span> {
  kq = "Máy thắng";
}</pre></div>
            <div class="ok-box">✅ <strong>Luật chơi game chính là điều kiện.</strong> Viết được luật bằng if/else là em đã có thể làm game.</div>
        `,
        session3: `
            <h4>1. Kiểm tra dữ liệu theo thứ tự</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Rỗng chưa?</strong> <code>if (giaTri === "")</code> → báo “chưa nhập”.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đúng kiểu chưa?</strong> <code>isNaN(so)</code> → báo “phải là số”.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Trong phạm vi?</strong> <code>so &lt; 1 || so &gt; 10</code> → báo giới hạn.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Xử lý chính:</strong> đúng/sai, thắng/thua, xếp loại.</div></div>
            </div>

            <h4>2. Bảng xếp loại hoàn chỉnh</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Điểm</th><th>Xếp loại</th><th>Điều kiện viết</th></tr></thead>
                    <tbody>
                        <tr><td>9 – 10</td><td>Xuất sắc</td><td><code>diem &gt;= 9</code></td></tr>
                        <tr><td>8 – 8.9</td><td>Giỏi</td><td><code>diem &gt;= 8</code></td></tr>
                        <tr><td>6.5 – 7.9</td><td>Khá</td><td><code>diem &gt;= 6.5</code></td></tr>
                        <tr><td>5 – 6.4</td><td>Trung bình</td><td><code>diem &gt;= 5</code></td></tr>
                        <tr><td>Dưới 5</td><td>Cần cố gắng</td><td><code>else</code></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> if/else là cách máy “suy nghĩ”. Viết điều kiện rõ ràng, đúng thứ tự, và luôn có nhánh <code>else</code> cho trường hợp còn lại.</div>
        `,
        tasks: [
            { id: "t48_1", text: "Trong Sân chơi Code, đổi số bí mật thành 3 và thử đoán để thấy thông báo nhỏ hơn/lớn hơn." },
            { id: "t48_2", text: "Thêm biến đếm số lần đoán và hiện 'Em đã đoán N lần' sau mỗi lần bấm." },
            { id: "t48_3", text: "Viết bảng xếp loại 5 mức bằng if / else if / else cho điểm từ 0 đến 10." }
        ],
        quiz: [
            { q: "if dùng để làm gì?", options: ["A. Chạy mã khi điều kiện đúng", "B. Lặp lại nhiều lần", "C. Tạo biến", "D. In ra màn hình"], ans: 0, exp: "if kiểm tra điều kiện." },
            { q: "Toán tử nào so sánh bằng cả kiểu?", options: ["A. ===", "B. ==", "C. =", "D. =>"], ans: 0, exp: "=== so sánh nghiêm, không đổi kiểu." },
            { q: "\"5\" === 5 cho kết quả gì?", options: ["A. false", "B. true", "C. Lỗi", "D. undefined"], ans: 0, exp: "Khác kiểu nên false." },
            { q: "&& nghĩa là gì?", options: ["A. VÀ — cả hai phải đúng", "B. HOẶC", "C. PHỦ ĐỊNH", "D. BẰNG"], ans: 0, exp: "&& yêu cầu tất cả điều kiện đúng." },
            { q: "|| nghĩa là gì?", options: ["A. HOẶC — một điều kiện đúng là đủ", "B. VÀ", "C. PHỦ ĐỊNH", "D. SO SÁNH"], ans: 0, exp: "|| chỉ cần một điều kiện đúng." },
            { q: "Nhánh else chạy khi nào?", options: ["A. Khi mọi điều kiện trên đều sai", "B. Khi điều kiện đầu đúng", "C. Luôn luôn", "D. Không bao giờ"], ans: 0, exp: "else là trường hợp còn lại." },
            { q: "Vì sao đặt điều kiện chặt nhất lên trước?", options: ["A. JS dừng ở điều kiện đúng đầu tiên", "B. Để code ngắn hơn", "C. Để máy chạy nhanh hơn", "D. Không có lý do"], ans: 0, exp: "Thứ tự ảnh hưởng kết quả." },
            { q: "Kiểm tra giá trị không phải số dùng gì?", options: ["A. isNaN(so)", "B. isNumber(so)", "C. typeOf(so)", "D. notNum(so)"], ans: 0, exp: "isNaN trả về true khi không phải số." },
            { q: "!daDongY nghĩa là gì?", options: ["A. Chưa đồng ý", "B. Đã đồng ý", "C. Đồng ý hai lần", "D. Lỗi cú pháp"], ans: 0, exp: "! đảo giá trị boolean." },
            { q: "Trong kéo–búa–bao, khi nào là hòa?", options: ["A. Khi hai bên chọn giống nhau", "B. Khi em chọn búa", "C. Khi máy chọn bao", "D. Luôn luôn"], ans: 0, exp: "Giống nhau thì hòa." }
        ]
    },
49: {
        id: 49,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "JavaScript: Vòng lặp và Quản lý danh sách với Mảng",
        badge: "Bậc Thầy Vòng Lặp",
        desc: "Tạo mảng, thêm/xóa phần tử, duyệt mảng bằng for và forEach, dùng vòng lặp để sinh nội dung HTML tự động.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Mảng và vòng lặp</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    ul { list-style: none; padding: 0; }\n    li { background: #152142; border: 1px solid #2b3a6b; border-radius: 8px; padding: 10px 14px; margin-bottom: 8px; }\n    .so { color: #fbbf24; font-weight: 700; margin-right: 8px; }\n  </style>\n</head>\n<body>\n  <h1>Danh sách việc cần làm</h1>\n  <ul id=\"ds\"></ul>\n\n  <script>\n    const viec = ['Học bài Toán', 'Làm bài Tin học', 'Đọc sách 20 phút', 'Dọn bàn học'];\n    const ds = document.getElementById('ds');\n\n    for (let i = 0; i < viec.length; i++) {\n      ds.innerHTML += '<li><span class=\"so\">' + (i + 1) + '.</span>' + viec[i] + '</li>';\n    }\n\n    console.log('Tổng số việc:', viec.length);\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Mảng là danh sách có thứ tự</h4>
            <div class="code-box"><pre><span class="tag">const</span> monHoc = ["Toán", "Văn", "Tin"];

console.log(monHoc[0]);       <span class="attr">// "Toán"</span>
console.log(monHoc.length);   <span class="attr">// 3</span></pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thao tác</th><th>Cách viết</th><th>Kết quả</th></tr></thead>
                    <tbody>
                        <tr><td>Lấy phần tử</td><td><code>monHoc[1]</code></td><td>"Văn"</td></tr>
                        <tr><td>Đếm số phần tử</td><td><code>monHoc.length</code></td><td>3</td></tr>
                        <tr><td>Thêm cuối</td><td><code>monHoc.push("Anh")</code></td><td>4 phần tử</td></tr>
                        <tr><td>Xóa cuối</td><td><code>monHoc.pop()</code></td><td>3 phần tử</td></tr>
                        <tr><td>Tìm vị trí</td><td><code>monHoc.indexOf("Tin")</code></td><td>2</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Mảng bắt đầu từ 0.</strong> Phần tử đầu tiên là <code>[0]</code>, phần tử thứ ba là <code>[2]</code>. Đây là lỗi “lệch một” kinh điển của người mới.</div>

            <h4>2. Vì sao cần vòng lặp?</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>Không lặp</strong><p>4 việc → viết 4 dòng giống nhau. 40 việc → 40 dòng.</p></div>
                <div class="rich-card"><strong>Có lặp</strong><p>4 hay 400 việc vẫn chỉ 3 dòng code.</p></div>
                <div class="rich-card"><strong>Ít lỗi hơn</strong><p>Sửa một chỗ là sửa cho mọi phần tử.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Vòng lặp for kinh điển</h4>
            <div class="code-box"><pre><span class="tag">for</span> (<span class="attr">let</span> i = 0; i &lt; viec.length; i++) {
  console.log(i + 1, viec[i]);
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>let i = 0</code></td><td>Bắt đầu từ 0</td></tr>
                        <tr><td><code>i &lt; viec.length</code></td><td>Điều kiện chạy tiếp</td></tr>
                        <tr><td><code>i++</code></td><td>Mỗi lần tăng thêm 1</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. forEach và for...of</h4>
            <div class="code-box"><pre><span class="attr">// Cách 1: forEach</span>
viec.forEach(<span class="tag">function</span> (v, i) {
  console.log(i + 1, v);
});

<span class="attr">// Cách 2: for...of (dễ đọc nhất)</span>
<span class="tag">for</span> (<span class="tag">const</span> v <span class="tag">of</span> viec) {
  console.log(v);
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Vòng lặp</th><th>Dùng khi</th></tr></thead>
                    <tbody>
                        <tr><td><code>for</code></td><td>Cần biết số thứ tự <code>i</code></td></tr>
                        <tr><td><code>for...of</code></td><td>Chỉ cần từng phần tử</td></tr>
                        <tr><td><code>forEach</code></td><td>Làm gì đó cho mỗi phần tử, có cả <code>i</code></td></tr>
                        <tr><td><code>while</code></td><td>Lặp đến khi điều kiện sai (cẩn thận vòng lặp vô hạn)</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Vòng lặp vô hạn:</strong> nếu điều kiện không bao giờ sai (ví dụ quên <code>i++</code>), trình duyệt sẽ treo. Luôn kiểm tra phần tăng biến đếm.</div>
        `,
        session3: `
            <h4>1. Sinh HTML tự động từ mảng</h4>
            <div class="code-box"><pre><span class="tag">const</span> ds = document.getElementById("ds");
<span class="tag">let</span> html = "";

viec.forEach(<span class="tag">function</span> (v, i) {
  html += "&lt;li&gt;" + (i + 1) + ". " + v + "&lt;/li&gt;";
});

ds.innerHTML = html;</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách</th><th>Khi nào dùng</th></tr></thead>
                    <tbody>
                        <tr><td><code>innerHTML +=</code></td><td>Nối thêm một phần tử ngay lập tức</td></tr>
                        <tr><td>Gom vào biến rồi gán một lần</td><td>Nhiều phần tử — nhanh hơn</td></tr>
                        <tr><td><code>textContent</code></td><td>Chỉ chữ, an toàn hơn với dữ liệu người dùng</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Bài toán thực tế: bảng điểm</h4>
            <div class="code-box"><pre><span class="tag">const</span> diem = [9, 8, 7.5, 6, 10];
<span class="tag">let</span> tong = 0;

diem.forEach(<span class="tag">function</span> (d) { tong += d; });

console.log("Trung bình:", (tong / diem.length).toFixed(2));</pre></div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Mảng + vòng lặp = xử lý được mọi danh sách: điểm số, việc cần làm, sản phẩm, câu hỏi trắc nghiệm. Đây là cặp đôi mạnh nhất của lập trình.</div>
        `,
        tasks: [
            { id: "t49_1", text: "Thêm một việc mới vào mảng bằng push và chạy lại để thấy danh sách dài hơn." },
            { id: "t49_2", text: "Tạo mảng 5 điểm số và tính điểm trung bình bằng vòng lặp." },
            { id: "t49_3", text: "Dùng for...of in ra các môn học theo dạng 'Môn 1: Toán' trong Console." }
        ],
        quiz: [
            { q: "Phần tử đầu tiên của mảng có chỉ số mấy?", options: ["A. 0", "B. 1", "C. 2", "D. -1"], ans: 0, exp: "Mảng bắt đầu từ 0." },
            { q: "Làm sao biết mảng có bao nhiêu phần tử?", options: ["A. .length", "B. .size", "C. .count", "D. .total"], ans: 0, exp: "length là số phần tử." },
            { q: "push dùng để làm gì?", options: ["A. Thêm phần tử vào cuối mảng", "B. Xóa phần tử đầu", "C. Đảo mảng", "D. Sắp xếp"], ans: 0, exp: "push thêm vào cuối." },
            { q: "pop dùng để làm gì?", options: ["A. Xóa phần tử cuối", "B. Thêm phần tử", "C. Tìm vị trí", "D. Nối chuỗi"], ans: 0, exp: "pop lấy/xóa phần tử cuối." },
            { q: "for...of dùng khi nào?", options: ["A. Chỉ cần từng phần tử của mảng", "B. Cần chỉ số i", "C. Lặp vô hạn", "D. Đổi màu"], ans: 0, exp: "for...of duyệt giá trị trực tiếp." },
            { q: "Vòng lặp vô hạn xảy ra khi nào?", options: ["A. Điều kiện không bao giờ sai (quên i++)", "B. Mảng quá dài", "C. Thiếu dấu nháy", "D. Dùng forEach"], ans: 0, exp: "Thiếu bước tăng biến đếm gây treo." },
            { q: "Muốn có cả chỉ số i, dùng gì?", options: ["A. for hoặc forEach", "B. for...of", "C. while", "D. push"], ans: 0, exp: "forEach có tham số thứ hai là i." },
            { q: "Cách nào nhanh hơn khi thêm nhiều phần tử HTML?", options: ["A. Gom vào biến rồi gán một lần", "B. innerHTML += trong vòng lặp", "C. alert()", "D. console.log()"], ans: 0, exp: "Gán một lần giảm số lần trình duyệt phải vẽ lại." },
            { q: "indexOf dùng để làm gì?", options: ["A. Tìm vị trí của phần tử", "B. Thêm phần tử", "C. Đếm số phần tử", "D. Xóa mảng"], ans: 0, exp: "indexOf trả về vị trí hoặc -1." },
            { q: "Mảng + vòng lặp giúp gì?", options: ["A. Xử lý được mọi danh sách như điểm, việc, sản phẩm", "B. Làm trang đẹp hơn", "C. Tăng tốc mạng", "D. Không có tác dụng"], ans: 0, exp: "Đây là cặp đôi mạnh nhất của lập trình." }
        ]
    },
50: {
        id: 50,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "Tương tác DOM: Lắng nghe sự kiện click nút bấm",
        badge: "Nhà Điều Khiển DOM",
        desc: "Chọn phần tử bằng getElementById và querySelector, đổi nội dung/style/class, gắn sự kiện bằng addEventListener và làm bộ đếm điểm.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Bộ đếm điểm</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    #diem { font-size: 54px; font-weight: 800; color: #fbbf24; }\n    button { padding: 12px 20px; margin-right: 8px; border: none; border-radius: 10px; font-size: 16px; font-weight: 700; cursor: pointer; }\n    .cong { background: #22c55e; color: #06210f; }\n    .tru { background: #ef4444; color: #fff; }\n    .reset { background: #64748b; color: #fff; }\n    #thongbao { margin-top: 12px; color: #94a3b8; }\n  </style>\n</head>\n<body>\n  <h1>Bộ đếm điểm</h1>\n  <div id=\"diem\">0</div>\n  <button class=\"cong\" id=\"btn-cong\">+1 điểm</button>\n  <button class=\"tru\" id=\"btn-tru\">-1 điểm</button>\n  <button class=\"reset\" id=\"btn-reset\">Đặt lại</button>\n  <div id=\"thongbao\">Bấm nút để bắt đầu!</div>\n\n  <script>\n    let diem = 0;\n    const elDiem = document.getElementById('diem');\n    const elTb = document.getElementById('thongbao');\n\n    function capNhat() {\n      elDiem.innerText = diem;\n      elDiem.style.color = diem >= 10 ? '#22c55e' : '#fbbf24';\n      if (diem >= 10) elTb.innerText = 'Em đã đạt 10 điểm!';\n    }\n\n    document.getElementById('btn-cong').addEventListener('click', function () {\n      diem = diem + 1;\n      capNhat();\n    });\n\n    document.getElementById('btn-tru').addEventListener('click', function () {\n      if (diem > 0) diem = diem - 1;\n      capNhat();\n    });\n\n    document.getElementById('btn-reset').addEventListener('click', function () {\n      diem = 0;\n      elTb.innerText = 'Đã đặt lại. Bấm nút để bắt đầu!';\n      capNhat();\n    });\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. DOM là gì?</h4>
            <p>Khi trình duyệt đọc HTML, nó dựng một <strong>cây DOM</strong> (Document Object Model). Mỗi thẻ HTML trở thành một “vật thể” mà JavaScript có thể tìm, đọc và sửa.</p>
            <div class="code-box"><pre><span class="tag">&lt;body&gt;</span>
  <span class="tag">&lt;h1</span> <span class="attr">id</span>=<span class="str">"tieude"</span><span class="tag">&gt;</span>Xin chào<span class="tag">&lt;/h1&gt;</span>
  <span class="tag">&lt;button</span> <span class="attr">id</span>=<span class="str">"nut"</span><span class="tag">&gt;</span>Bấm<span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;/body&gt;</span></pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách chọn</th><th>Ví dụ</th><th>Ghi chú</th></tr></thead>
                    <tbody>
                        <tr><td>Theo id</td><td><code>getElementById("nut")</code></td><td>Nhanh nhất, chỉ một phần tử</td></tr>
                        <tr><td>Theo CSS selector</td><td><code>querySelector(".card")</code></td><td>Phần tử đầu tiên khớp</td></tr>
                        <tr><td>Nhiều phần tử</td><td><code>querySelectorAll("li")</code></td><td>Danh sách, phải lặp qua</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Đọc và sửa nội dung</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thuộc tính</th><th>Tác dụng</th></tr></thead>
                    <tbody>
                        <tr><td><code>innerText</code></td><td>Chữ hiển thị</td></tr>
                        <tr><td><code>innerHTML</code></td><td>Cho phép chèn thẻ HTML</td></tr>
                        <tr><td><code>value</code></td><td>Dữ liệu của ô nhập</td></tr>
                        <tr><td><code>style.color</code></td><td>Đổi màu chữ</td></tr>
                        <tr><td><code>classList.add()</code></td><td>Thêm class để đổi giao diện</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>innerHTML với dữ liệu người dùng</strong> có thể bị chèn mã độc. Với nội dung do người dùng nhập, dùng <code>textContent</code>.</div>
        `,
        session2: `
            <h4>1. Hai cách gắn sự kiện</h4>
            <div class="code-box"><pre><span class="attr">// Cách cũ — trong HTML</span>
&lt;button onclick="tang()"&gt;+1&lt;/button&gt;

<span class="attr">// Cách hiện đại — trong JavaScript</span>
document.getElementById("nut").addEventListener("click", tang);

<span class="tag">function</span> tang() {
  diem = diem + 1;
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Ưu điểm</th><th>addEventListener</th><th>onclick trong HTML</th></tr></thead>
                    <tbody>
                        <tr><td>Tách HTML và JS</td><td>✅</td><td>❌</td></tr>
                        <tr><td>Gắn nhiều sự kiện</td><td>✅</td><td>❌ (ghi đè)</td></tr>
                        <tr><td>Dễ đọc với người mới</td><td>Trung bình</td><td>✅</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Các sự kiện hay dùng</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Sự kiện</th><th>Xảy ra khi</th></tr></thead>
                    <tbody>
                        <tr><td><code>click</code></td><td>Bấm chuột / chạm</td></tr>
                        <tr><td><code>input</code></td><td>Đang gõ vào ô nhập</td></tr>
                        <tr><td><code>submit</code></td><td>Gửi form</td></tr>
                        <tr><td><code>keydown</code></td><td>Nhấn phím</td></tr>
                        <tr><td><code>mouseover</code></td><td>Rê chuột vào</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Mẫu chung của mọi tương tác:</strong> tìm phần tử → addEventListener → trong hàm, đọc state, cập nhật DOM.</div>
        `,
        session3: `
            <h4>1. Bộ đếm điểm hoàn chỉnh</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>State:</strong> <code>let diem = 0;</code> — dữ liệu thật.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Tìm phần tử:</strong> <code>getElementById("diem")</code>.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Gắn sự kiện:</strong> ba nút cộng, trừ, đặt lại.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Hàm cập nhật:</strong> đổi chữ, đổi màu, hiện thông báo.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Kiểm tra biên:</strong> không cho điểm âm.</div></div>
            </div>

            <h4>2. Nâng cấp giao diện bằng class</h4>
            <div class="code-box"><pre><span class="attr">// Trong CSS: .cao { color: #22c55e; font-size: 70px; }</span>
elDiem.classList.add("cao");      <span class="attr">// bật</span>
elDiem.classList.remove("cao");   <span class="attr">// tắt</span>
elDiem.classList.toggle("cao");   <span class="attr">// đảo trạng thái</span></pre></div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> JavaScript tương tác qua 3 bước: <strong>tìm phần tử → nghe sự kiện → cập nhật DOM</strong>. Hiểu ba bước này là em làm được mọi nút bấm, mọi bộ đếm, mọi game.</div>
        `,
        tasks: [
            { id: "t50_1", text: "Trong Sân chơi Code, bấm +1 mười lần và quan sát màu điểm đổi khi đạt 10." },
            { id: "t50_2", text: "Thêm nút '+5 điểm' bằng một button mới và một addEventListener mới." },
            { id: "t50_3", text: "Dùng classList.toggle để đổi màu nền trang mỗi lần bấm nút Đặt lại." }
        ],
        quiz: [
            { q: "DOM là gì?", options: ["A. Cây các phần tử HTML mà JS có thể sửa", "B. Một loại virus", "C. Trình duyệt", "D. Tệp CSS"], ans: 0, exp: "DOM là biểu diễn HTML dưới dạng cây." },
            { q: "Cách chọn phần tử theo id?", options: ["A. getElementById", "B. querySelectorAll", "C. getElementsByClass", "D. findById"], ans: 0, exp: "getElementById là nhanh nhất." },
            { q: "querySelector(\".card\") chọn gì?", options: ["A. Phần tử đầu tiên có class card", "B. Tất cả phần tử class card", "C. Phần tử có id card", "D. Thẻ card"], ans: 0, exp: "Chỉ phần tử đầu tiên khớp." },
            { q: "addEventListener dùng để làm gì?", options: ["A. Gắn hàm xử lý cho một sự kiện", "B. Tạo phần tử mới", "C. Đổi màu", "D. Xóa phần tử"], ans: 0, exp: "Nó lắng nghe sự kiện." },
            { q: "Sự kiện nào xảy ra khi bấm nút?", options: ["A. click", "B. input", "C. submit", "D. keydown"], ans: 0, exp: "click là bấm chuột/chạm." },
            { q: "Nên dùng gì để hiện chữ an toàn từ người dùng nhập?", options: ["A. textContent", "B. innerHTML", "C. alert", "D. style"], ans: 0, exp: "textContent không chạy mã HTML." },
            { q: "classList.toggle làm gì?", options: ["A. Bật/tắt một class", "B. Xóa tất cả class", "C. Thêm style", "D. Đổi id"], ans: 0, exp: "toggle đảo trạng thái class." },
            { q: "Mẫu chung của mọi tương tác là?", options: ["A. Tìm phần tử → nghe sự kiện → cập nhật DOM", "B. Tạo biến → in ra", "C. Đổi màu → lưu tệp", "D. Xóa → tạo lại"], ans: 0, exp: "Đó là ba bước cốt lõi." },
            { q: "Vì sao không cho điểm âm?", options: ["A. Cần kiểm tra biên để dữ liệu hợp lý", "B. Để code ngắn hơn", "C. Để trang đẹp hơn", "D. Không cần thiết"], ans: 0, exp: "Kiểm tra biên giữ dữ liệu đúng." },
            { q: "state (trạng thái) trong bộ đếm là gì?", options: ["A. Biến diem", "B. Thẻ div", "C. Tệp CSS", "D. Nút bấm"], ans: 0, exp: "State là dữ liệu thật của ứng dụng." }
        ]
    },
51: {
        id: 51,
        chapterId: 5,
        chapterTitle: "Chương 5 — Sáng tạo Website với HTML, CSS và JavaScript",
        title: "Dự án: Xây dựng Website tương tác cá nhân",
        badge: "Nhà Sáng Tạo Web",
        desc: "Dự án cuối chương 5: lên kế hoạch, dựng HTML, làm đẹp bằng CSS, thêm tương tác JS và kiểm tra trước khi chia sẻ.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Trang cá nhân của em</title>\n  <style>\n    * { box-sizing: border-box; }\n    body { margin: 0; font-family: 'Segoe UI', Arial, sans-serif; background: #0f172a; color: #e8eefc; }\n    header { padding: 34px 24px; text-align: center; background: linear-gradient(135deg, #1e3a8a, #0f172a); }\n    h1 { margin: 0 0 8px; color: #7dd3fc; }\n    .wrap { max-width: 760px; margin: 0 auto; padding: 24px; }\n    .card { background: #152142; border: 1px solid #2b3a6b; border-radius: 14px; padding: 18px 20px; margin-bottom: 16px; }\n    .row { display: flex; gap: 12px; flex-wrap: wrap; }\n    .mini { flex: 1; min-width: 150px; background: #1e293b; border-radius: 10px; padding: 14px; }\n    button { padding: 11px 20px; border: none; border-radius: 10px; background: #22c55e; color: #06210f; font-weight: 800; cursor: pointer; }\n    #loichao { margin-top: 12px; color: #fbbf24; font-weight: 700; }\n  </style>\n</head>\n<body>\n  <header>\n    <h1>Xin chào, mình là Bảo An</h1>\n    <p>Học sinh lớp 5 — thích lập trình và vẽ</p>\n  </header>\n\n  <div class=\"wrap\">\n    <div class=\"card\">\n      <h2>Sở thích của mình</h2>\n      <div class=\"row\">\n        <div class=\"mini\">💻 Lập trình</div>\n        <div class=\"mini\">🎨 Vẽ tranh</div>\n        <div class=\"mini\">📚 Đọc sách</div>\n      </div>\n    </div>\n\n    <div class=\"card\">\n      <h2>Gửi lời chào</h2>\n      <input id=\"ten\" placeholder=\"Nhập tên bạn\" style=\"padding:10px;border-radius:8px;border:1px solid #2b3a6b;\">\n      <button onclick=\"chao()\">Gửi lời chào</button>\n      <div id=\"loichao\"></div>\n    </div>\n  </div>\n\n  <script>\n    function chao() {\n      const ten = document.getElementById('ten').value.trim();\n      const out = document.getElementById('loichao');\n      if (ten === '') { out.innerText = 'Bạn chưa nhập tên!'; return; }\n      out.innerText = 'Chào ' + ten + '! Cảm ơn bạn đã ghé trang của mình.';\n    }\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Lên kế hoạch trước khi code</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Câu hỏi cần trả lời</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Mục đích</strong></td><td>Trang này để làm gì? Giới thiệu bản thân, khoe sản phẩm, hay lưu ghi chú?</td></tr>
                        <tr><td><strong>Người xem</strong></td><td>Ai sẽ xem? Bạn cùng lớp, bố mẹ, hay thầy cô?</td></tr>
                        <tr><td><strong>Nội dung</strong></td><td>3–5 khối thông tin chính là gì?</td></tr>
                        <tr><td><strong>Tương tác</strong></td><td>Cần nút bấm nào? Nút đó làm gì?</td></tr>
                        <tr><td><strong>Màu sắc</strong></td><td>Một màu chính + một màu nhấn.</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Mẫu kế hoạch 5 dòng</span>
                <ol>
                    <li><strong>Mục đích:</strong> giới thiệu bản thân</li>
                    <li><strong>Người xem:</strong> bạn cùng lớp</li>
                    <li><strong>Khối nội dung:</strong> giới thiệu, sở thích, dự án, liên hệ</li>
                    <li><strong>Tương tác:</strong> nút gửi lời chào, nút đổi màu nền</li>
                    <li><strong>Màu:</strong> xanh dương + vàng</li>
                </ol>
            </div>
        `,
        session2: `
            <h4>1. Cấu trúc HTML của một trang cá nhân</h4>
            <div class="code-box"><pre><span class="tag">&lt;header&gt;</span>  … tên và giới thiệu ngắn
<span class="tag">&lt;main&gt;</span>
  <span class="tag">&lt;section</span> <span class="attr">class</span>=<span class="str">"card"</span><span class="tag">&gt;</span> sở thích
  <span class="tag">&lt;section</span> <span class="attr">class</span>=<span class="str">"card"</span><span class="tag">&gt;</span> dự án đã làm
  <span class="tag">&lt;section</span> <span class="attr">class</span>=<span class="str">"card"</span><span class="tag">&gt;</span> liên hệ / lời chào
<span class="tag">&lt;/main&gt;</span>
<span class="tag">&lt;footer&gt;</span>  … dòng bản quyền nhỏ</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thẻ</th><th>Nên dùng cho</th></tr></thead>
                    <tbody>
                        <tr><td><code>header</code></td><td>Phần đầu trang: tên, khẩu hiệu</td></tr>
                        <tr><td><code>main</code></td><td>Nội dung chính</td></tr>
                        <tr><td><code>section</code></td><td>Từng khối nội dung có tiêu đề</td></tr>
                        <tr><td><code>footer</code></td><td>Dòng cuối trang</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Dùng thẻ đúng nghĩa</strong> (semantic) giúp trang dễ đọc với người dùng, dễ bảo trì và tốt cho tìm kiếm.</div>
        `,
        session3: `
            <h4>1. Quy trình 6 bước hoàn thiện dự án</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Dựng HTML:</strong> đủ nội dung, chưa cần đẹp.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Thêm CSS:</strong> font, màu, khoảng cách, bo góc.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Bố cục Flexbox:</strong> các khối xếp hàng, tự xuống dòng.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Thêm JS:</strong> ít nhất một nút bấm có phản hồi thật.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Kiểm tra lỗi:</strong> F12 → Console không có chữ đỏ.</div></div>
                <div class="step"><span class="num">6</span><div><strong>Kiểm tra hiển thị:</strong> thu nhỏ cửa sổ, không tràn ngang.</div></div>
            </div>

            <h4>2. Checklist chất lượng</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Đạt khi</th></tr></thead>
                    <tbody>
                        <tr><td>Nội dung</td><td>3–5 khối, chữ đúng chính tả, có tiếng Việt đúng dấu</td></tr>
                        <tr><td>Giao diện</td><td>Chữ ≥16px, tương phản cao, khoảng cách thoáng</td></tr>
                        <tr><td>Bố cục</td><td>Không có thanh cuộn ngang ở 1280px và 375px</td></tr>
                        <tr><td>Tương tác</td><td>Nút bấm phản hồi ngay, có kiểm tra dữ liệu rỗng</td></tr>
                        <tr><td>Kỹ thuật</td><td>Không lỗi Console, thẻ đóng đủ</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Một website tốt bắt đầu từ <strong>kế hoạch</strong>, không phải từ code. Nội dung rõ → bố cục gọn → tương tác có ích → kiểm tra kỹ.</div>
        `,
        tasks: [
            { id: "t51_1", text: "Viết kế hoạch 5 dòng cho trang cá nhân của em (mục đích, người xem, nội dung, tương tác, màu)." },
            { id: "t51_2", text: "Dựng trang hoàn chỉnh trong Sân chơi Code, có ít nhất 3 khối nội dung và 1 nút tương tác." },
            { id: "t51_3", text: "Kiểm tra bằng F12 (Console), thu nhỏ cửa sổ và ghi lại 2 điều em phải sửa." }
        ],
        quiz: [
            { q: "Bước đầu tiên khi làm website là gì?", options: ["A. Lên kế hoạch nội dung và mục đích", "B. Viết CSS ngay", "C. Chọn màu", "D. Cài phần mềm"], ans: 0, exp: "Kế hoạch trước, code sau." },
            { q: "Thẻ semantic nào dùng cho phần đầu trang?", options: ["A. header", "B. div", "C. span", "D. b"], ans: 0, exp: "header mô tả đúng nghĩa phần đầu trang." },
            { q: "Mỗi khối nội dung có tiêu đề nên bọc bằng gì?", options: ["A. section", "B. br", "C. img", "D. table"], ans: 0, exp: "section chia khối nội dung." },
            { q: "Khi nào coi là bố cục đạt?", options: ["A. Không có thanh cuộn ngang ở mọi kích thước", "B. Có nhiều ảnh", "C. Dùng nhiều màu", "D. Có nhiều div"], ans: 0, exp: "Bố cục phải co giãn theo màn hình." },
            { q: "Kiểm tra lỗi JavaScript ở đâu?", options: ["A. Tab Console trong DevTools", "B. Notepad", "C. File Explorer", "D. Settings"], ans: 0, exp: "Console hiện lỗi đỏ." },
            { q: "Cỡ chữ tối thiểu cho nội dung chính?", options: ["A. 16px", "B. 10px", "C. 12px", "D. 8px"], ans: 0, exp: "16px là mức dễ đọc tối thiểu." },
            { q: "Tương tác cần kiểm tra gì?", options: ["A. Dữ liệu rỗng và phản hồi rõ ràng", "B. Chỉ cần nút đẹp", "C. Không cần kiểm tra", "D. Chỉ cần nhiều nút"], ans: 0, exp: "Luôn kiểm tra dữ liệu trước khi dùng." },
            { q: "Thẻ nào chứa nội dung chính của trang?", options: ["A. main", "B. head", "C. title", "D. meta"], ans: 0, exp: "main là nội dung chính." },
            { q: "Màu sắc nên chọn thế nào?", options: ["A. Một màu chính + một màu nhấn", "B. Bảy màu khác nhau", "C. Càng nhiều càng tốt", "D. Chỉ màu đen"], ans: 0, exp: "Ít màu giúp trang gọn và chuyên nghiệp." },
            { q: "Sau khi hoàn thành, nên làm gì?", options: ["A: Kiểm tra Console, thu nhỏ cửa sổ, nhờ người khác xem", "B. Nộp ngay", "C. Xóa tệp CSS", "D. Đổi tên tệp"], ans: 0, exp: "Kiểm tra trước khi chia sẻ là thói quen tốt." }
        ]
    },
52: {
        id: 52,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Tư Duy Thuật Toán & Chia Nhỏ Vấn Đề",
        badge: "Nhà Tư Duy Thuật Toán",
        desc: "Hiểu thuật toán là gì, biết chia một bài toán lớn thành các bước nhỏ, vẽ lưu đồ và kiểm tra thuật toán bằng tay.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Thuật toán đầu tiên</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    ol { background: #152142; padding: 18px 18px 18px 40px; border-radius: 12px; }\n    li { margin: 8px 0; }\n    .kq { color: #fbbf24; font-weight: 700; }\n  </style>\n</head>\n<body>\n  <h1>Thuật toán tính điểm trung bình</h1>\n  <ol>\n    <li>Nhập điểm Toán</li>\n    <li>Nhập điểm Văn</li>\n    <li>Tính tổng = Toán + Văn</li>\n    <li>Chia tổng cho 2</li>\n    <li>In kết quả</li>\n  </ol>\n  <p>Kết quả: <span class=\"kq\" id=\"kq\"></span></p>\n\n  <script>\n    const toan = 9;\n    const van = 7;\n    const tong = toan + van;\n    const tb = tong / 2;\n    document.getElementById('kq').innerText = tb;\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Thuật toán là gì?</h4>
            <p><strong>Thuật toán</strong> là một dãy bước rõ ràng, có thứ tự, để giải một bài toán. Nó giống như công thức nấu ăn: làm đúng thứ tự thì ra món.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thuật toán trong đời sống</th><th>Thuật toán trong máy tính</th></tr></thead>
                    <tbody>
                        <tr><td>Pha mì: đun nước → cho mì → chờ 3 phút → cho gia vị</td><td>Sắp xếp điểm: so sánh → đổi chỗ → lặp lại</td></tr>
                        <tr><td>Đi học: mặc đồ → đi bộ → lên xe → tới trường</td><td>Tìm số lớn nhất: gán max = số đầu → so sánh từng số</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="rich-grid">
                <div class="rich-card"><strong>1. Có đầu vào</strong><p>Dữ liệu ban đầu: điểm, danh sách, con số.</p></div>
                <div class="rich-card"><strong>2. Có các bước</strong><p>Mỗi bước làm một việc rõ ràng.</p></div>
                <div class="rich-card"><strong>3. Có đầu ra</strong><p>Kết quả: điểm trung bình, danh sách đã sắp xếp.</p></div>
            </div>

            <h4>2. Ba đặc điểm của thuật toán tốt</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Đặc điểm</th><th>Nghĩa</th><th>Phản ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Rõ ràng</strong></td><td>Mỗi bước chỉ hiểu theo một cách</td><td>“Làm cho đẹp lên”</td></tr>
                        <tr><td><strong>Hữu hạn</strong></td><td>Phải kết thúc sau số bước nhất định</td><td>“Lặp đến khi vừa ý”</td></tr>
                        <tr><td><strong>Hiệu quả</strong></td><td>Không làm thừa bước</td><td>Sắp xếp 3 lần liên tiếp</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Chia nhỏ vấn đề — kỹ năng quan trọng nhất</h4>
            <div class="win10-box">
                <span class="win10-tag">Ví dụ: làm game hứng trái cây</span>
                <ol>
                    <li>Vẽ cái giỏ di chuyển theo chuột ← <em>bài toán con 1</em></li>
                    <li>Rơi trái cây từ trên xuống ← <em>bài toán con 2</em></li>
                    <li>Kiểm tra trái cây chạm giỏ ← <em>bài toán con 3</em></li>
                    <li>Tăng điểm khi hứng được ← <em>bài toán con 4</em></li>
                    <li>Kết thúc khi hứng trượt 3 lần ← <em>bài toán con 5</em></li>
                </ol>
            </div>
            <div class="note-box">💡 <strong>Mỗi bài toán con phải làm được độc lập.</strong> Nếu một bước vẫn còn mơ hồ, chia nhỏ tiếp cho đến khi nó chỉ còn 3–5 dòng code.</div>

            <h4>2. Viết giả mã (pseudo-code) trước khi code</h4>
            <div class="code-box"><pre><span class="attr">BẮT ĐẦU</span>
  cho gio.x = vị trí chuột
  mỗi khung hình:
    tạo trái cây ngẫu nhiên
    cho trái cây rơi xuống
    NẾU trái cây chạm giỏ:
      điểm = điểm + 1
      xóa trái cây
    NẾU trái cây rơi khỏi màn hình:
      sốLầnTrượt = sốLầnTrượt + 1
<span class="attr">KẾT THÚC</span></pre></div>
            <div class="ok-box">✅ <strong>Giả mã là bản nháp bằng tiếng Việt.</strong> Viết xong giả mã, việc chuyển sang JavaScript chỉ còn là dịch từng dòng.</div>
        `,
        session3: `
            <h4>1. Kiểm tra thuật toán bằng tay (dry run)</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Bước</th><th>toan</th><th>van</th><th>tong</th><th>tb</th></tr></thead>
                    <tbody>
                        <tr><td>Ban đầu</td><td>9</td><td>7</td><td>—</td><td>—</td></tr>
                        <tr><td>tong = toan + van</td><td>9</td><td>7</td><td>16</td><td>—</td></tr>
                        <tr><td>tb = tong / 2</td><td>9</td><td>7</td><td>16</td><td>8</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Kiểm tra với 3 loại dữ liệu:</strong> bình thường (9, 7), biên (0, 10), và bất thường (chữ thay vì số). Thuật toán tốt phải xử lý được cả ba.</div>

            <h4>2. Bốn bước giải bất kỳ bài toán nào</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Hiểu đề:</strong> đầu vào là gì, đầu ra là gì?</div></div>
                <div class="step"><span class="num">2</span><div><strong>Chia nhỏ:</strong> liệt kê các bài toán con.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Viết giả mã:</strong> các bước bằng tiếng Việt.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Kiểm tra tay:</strong> chạy thử với số cụ thể trước khi code.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Lập trình viên giỏi không code nhanh hơn — họ <strong>suy nghĩ rõ hơn</strong> trước khi code.</div>
        `,
        tasks: [
            { id: "t52_1", text: "Viết giả mã 5 bước cho việc tính tiền mua 3 quyển vở có giảm giá 10%." },
            { id: "t52_2", text: "Chia bài toán 'làm game rắn săn mồi' thành 5 bài toán con và ghi ra giấy." },
            { id: "t52_3", text: "Chạy tay (dry run) thuật toán tìm số lớn nhất trong [4, 9, 2] và ghi lại từng bước." }
        ],
        quiz: [
            { q: "Thuật toán là gì?", options: ["A. Dãy bước rõ ràng để giải một bài toán", "B. Một ngôn ngữ lập trình", "C. Một loại máy tính", "D. Một tệp HTML"], ans: 0, exp: "Thuật toán là các bước có thứ tự." },
            { q: "Thuật toán tốt phải có?", options: ["A. Đầu vào, các bước rõ ràng, đầu ra", "B. Càng nhiều bước càng tốt", "C. Chỉ cần đầu ra", "D. Không cần kết thúc"], ans: 0, exp: "Ba phần cơ bản của thuật toán." },
            { q: "Kỹ năng quan trọng nhất khi giải bài toán lớn?", options: ["A. Chia nhỏ thành bài toán con", "B. Viết code thật nhanh", "C. Dùng nhiều thư viện", "D. Đổi màu giao diện"], ans: 0, exp: "Chia nhỏ giúp giải từng phần." },
            { q: "Giả mã (pseudo-code) là gì?", options: ["A. Các bước viết bằng ngôn ngữ thường", "B. Mã máy", "C. Một loại virus", "D. Tệp CSS"], ans: 0, exp: "Giả mã là bản nháp bằng tiếng Việt." },
            { q: "Dry run là gì?", options: ["A. Chạy thuật toán bằng tay với số cụ thể", "B. Chạy code trên máy nhanh", "C. Xóa code", "D. Cài lại hệ điều hành"], ans: 0, exp: "Dry run giúp phát hiện lỗi trước khi code." },
            { q: "Đặc điểm nào KHÔNG phải của thuật toán tốt?", options: ["A. Lặp vô hạn", "B. Rõ ràng", "C. Hữu hạn", "D. Hiệu quả"], ans: 0, exp: "Thuật toán phải kết thúc." },
            { q: "Kiểm tra thuật toán với dữ liệu nào?", options: ["A. Bình thường, biên và bất thường", "B. Chỉ dữ liệu đẹp", "C. Chỉ số 0", "D. Chỉ số âm"], ans: 0, exp: "Ba loại dữ liệu giúp phát hiện lỗi." },
            { q: "Bước đầu tiên khi giải bài toán?", options: ["A. Hiểu đầu vào và đầu ra", "B. Viết CSS", "C. Cài phần mềm", "D. Đổi tên tệp"], ans: 0, exp: "Hiểu đề trước khi làm." },
            { q: "Mỗi bài toán con nên nhỏ đến mức nào?", options: ["A. Khoảng 3–5 dòng code", "B. 200 dòng", "C. Càng lớn càng tốt", "D. Không cần nhỏ"], ans: 0, exp: "Nhỏ thì dễ làm đúng và dễ kiểm tra." },
            { q: "Lập trình viên giỏi khác người mới ở đâu?", options: ["A. Suy nghĩ rõ hơn trước khi code", "B. Gõ phím nhanh hơn", "C. Dùng máy đắt hơn", "D. Cài nhiều ứng dụng hơn"], ans: 0, exp: "Tư duy rõ ràng tạo ra code tốt." }
        ]
    },
53: {
        id: 53,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Vibe Coding — Sử dụng AI như Trợ lý Lập trình",
        badge: "Kỹ Sư Cùng AI",
        desc: "Hiểu Vibe Coding là gì, biết AI giỏi gì và yếu gì, quy trình 5 bước làm việc với AI và nguyên tắc an toàn khi dùng.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Quy trình Vibe Coding</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    .buoc { background: #152142; border-left: 4px solid #22c55e; padding: 12px 16px; border-radius: 0 8px 8px 0; margin-bottom: 10px; }\n    .buoc b { color: #fbbf24; }\n  </style>\n</head>\n<body>\n  <h1>Quy trình 5 bước với AI</h1>\n  <div class=\"buoc\"><b>1. Mô tả</b> — nói rõ em muốn gì</div>\n  <div class=\"buoc\"><b>2. Nhận mã</b> — AI trả về code mẫu</div>\n  <div class=\"buoc\"><b>3. Đọc hiểu</b> — từng dòng làm gì?</div>\n  <div class=\"buoc\"><b>4. Chạy thử</b> — có đúng ý em không?</div>\n  <div class=\"buoc\"><b>5. Sửa & hỏi tiếp</b> — lặp lại cho đến khi đạt</div>\n</body>\n</html>",
        session1: `
            <h4>1. Vibe Coding là gì?</h4>
            <p><strong>Vibe Coding</strong> là cách làm việc mà em mô tả ý tưởng bằng lời, AI viết mã, rồi em kiểm tra và tinh chỉnh. Em là <strong>người chỉ huy</strong>, AI là <strong>trợ lý</strong>.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>AI giỏi</th><th>AI yếu / dễ sai</th></tr></thead>
                    <tbody>
                        <tr><td>Viết mã mẫu nhanh</td><td>Không hiểu ý em nếu em nói mơ hồ</td></tr>
                        <tr><td>Giải thích khái niệm</td><td>Có thể bịa ra hàm không tồn tại</td></tr>
                        <tr><td>Gợi ý nhiều cách làm</td><td>Không biết máy em yếu hay mạnh</td></tr>
                        <tr><td>Sửa lỗi khi em dán thông báo lỗi</td><td>Không tự kiểm tra kết quả thay em</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>AI có thể sai rất tự tin.</strong> Mã do AI viết vẫn phải được em đọc, chạy thử và kiểm tra. Trách nhiệm cuối cùng là của em.</div>

            <h4>2. Ba điều AI không thể thay em</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🎯 Biết mình muốn gì</strong><p>Chỉ em biết game của em cần luật gì.</p></div>
                <div class="rich-card"><strong>✅ Kiểm tra đúng sai</strong><p>Phải chạy thử mới biết code có hoạt động.</p></div>
                <div class="rich-card"><strong>💡 Chọn ý tưởng</strong><p>AI đưa 5 phương án, em chọn một.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Quy trình 5 bước</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Mô tả rõ:</strong> “Tạo trang có 1 nút bấm, mỗi lần bấm điểm tăng 1, hiện điểm ở giữa.”</div></div>
                <div class="step"><span class="num">2</span><div><strong>Nhận mã:</strong> đọc qua, không dán mù.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Đọc hiểu:</strong> mỗi dòng làm gì? Chỗ nào chưa hiểu thì hỏi lại AI.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Chạy thử:</strong> bấm nút, nhập dữ liệu sai, thử phá xem có lỗi không.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Sửa & hỏi tiếp:</strong> “Nút bấm đúng rồi, giờ thêm nút đặt lại.”</div></div>
            </div>

            <h4>2. Mẫu hội thoại tốt</h4>
            <div class="code-box"><pre><span class="attr">Em:</span> Mình đang làm trang HTML có bộ đếm điểm.
     Máy mình dùng Notepad + Edge. Mình muốn thêm
     nút "Đặt lại" đưa điểm về 0. Code hiện tại:
     [dán code]

<span class="attr">AI:</span> Đây là phần cần thêm…

<span class="attr">Em:</span> Mình dán vào thì nút không chạy.
     Console báo: "Cannot read properties of null".
     Mình đã kiểm tra id là "btn-reset".</pre></div>
            <div class="note-box">💡 <strong>Nói rõ môi trường, code hiện tại và thông báo lỗi</strong> — ba thông tin này giúp AI trả lời đúng gấp nhiều lần.</div>
        `,
        session3: `
            <h4>1. Ba nguyên tắc an toàn khi dùng AI</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nguyên tắc</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>Không dán thông tin cá nhân</td><td>Họ tên, địa chỉ, số điện thoại, mật khẩu</td></tr>
                        <tr><td>Không chạy mã không hiểu</td><td>Mã có thể xóa tệp hoặc gửi dữ liệu đi</td></tr>
                        <tr><td>Luôn kiểm tra kết quả</td><td>AI không biết máy em, không thấy màn hình em</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="win10-box">
                <span class="win10-tag">Câu hỏi hay để hỏi AI</span>
                <ol>
                    <li>“Giải thích từng dòng code này cho mình.”</li>
                    <li>“Có cách nào đơn giản hơn không?”</li>
                    <li>“Đoạn này có lỗi gì nếu người dùng bỏ trống ô?”</li>
                    <li>“Mình muốn tự viết, chỉ gợi ý hướng làm thôi.”</li>
                </ol>
            </div>

            <h4>2. Khi nào KHÔNG nên dùng AI?</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>📝 Bài kiểm tra</strong><p>Dùng AI trong giờ kiểm tra là gian lận.</p></div>
                <div class="rich-card"><strong>🧠 Khi đang học khái niệm mới</strong><p>Tự làm 10 phút trước, rồi mới hỏi — não mới nhớ.</p></div>
                <div class="rich-card"><strong>🔐 Khi có dữ liệu riêng</strong><p>Không dán thông tin gia đình, trường học.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> AI giúp em đi nhanh hơn, nhưng <strong>em là người quyết định</strong>. Kỹ năng thật là: mô tả rõ, đọc hiểu, kiểm tra.</div>
        `,
        tasks: [
            { id: "t53_1", text: "Viết một yêu cầu rõ ràng (5 dòng) nhờ AI tạo trang đếm điểm, gồm môi trường và yêu cầu cụ thể." },
            { id: "t53_2", text: "Lấy code AI trả về, đọc và ghi chú mỗi dòng làm gì. Chỗ nào chưa hiểu thì hỏi lại." },
            { id: "t53_3", text: "Liệt kê 3 thông tin em KHÔNG bao giờ dán vào AI và giải thích vì sao." }
        ],
        quiz: [
            { q: "Vibe Coding là gì?", options: ["A. Mô tả ý tưởng bằng lời để AI viết mã, em kiểm tra", "B. Viết mã không cần suy nghĩ", "C. Một ngôn ngữ lập trình mới", "D. Cách cài Windows"], ans: 0, exp: "AI là trợ lý, em là người chỉ huy." },
            { q: "AI mạnh nhất ở việc gì?", options: ["A. Viết mã mẫu và giải thích khái niệm", "B. Biết máy em yếu hay mạnh", "C. Tự kiểm tra kết quả", "D. Biết em thích gì"], ans: 0, exp: "AI giỏi tạo mẫu và giải thích." },
            { q: "AI yếu ở điểm nào?", options: ["A. Có thể bịa hàm không tồn tại", "B. Không biết tiếng Việt", "C. Không viết được HTML", "D. Không giải thích được"], ans: 0, exp: "AI có thể sai rất tự tin." },
            { q: "Trách nhiệm kiểm tra code thuộc về ai?", options: ["A. Chính em", "B. AI", "C. Trình duyệt", "D. Nhà sản xuất máy"], ans: 0, exp: "Em là người chịu trách nhiệm cuối cùng." },
            { q: "Thông tin nào KHÔNG nên dán vào AI?", options: ["A. Mật khẩu và thông tin cá nhân", "B. Đoạn code HTML", "C. Thông báo lỗi", "D. Mô tả yêu cầu"], ans: 0, exp: "Không chia sẻ dữ liệu riêng tư." },
            { q: "Bước nào quan trọng nhất sau khi nhận code từ AI?", options: ["A. Đọc hiểu và chạy thử", "B. Dán ngay vào tệp", "C. Gửi cho bạn", "D. Đổi tên tệp"], ans: 0, exp: "Không chạy mã mình không hiểu." },
            { q: "Nên hỏi AI thế nào để có kết quả tốt?", options: ["A. Nêu rõ môi trường, code hiện tại, lỗi gặp phải", "B. Hỏi thật ngắn", "C. Chỉ nói 'sửa giúp'", "D. Không cần nói gì"], ans: 0, exp: "Ba thông tin giúp AI trả lời đúng." },
            { q: "Khi nào KHÔNG nên dùng AI?", options: ["A. Trong giờ kiểm tra", "B. Khi học khái niệm mới sau khi tự thử", "C. Khi cần gợi ý", "D. Khi cần giải thích lỗi"], ans: 0, exp: "Dùng AI trong kiểm tra là gian lận." },
            { q: "Vibe Coding có nghĩa là AI tự làm hết?", options: ["A. Không — em vẫn là người quyết định và kiểm tra", "B. Có, em chỉ cần bấm nút", "C. Có, AI biết em muốn gì", "D. Có, AI tự kiểm tra kết quả"], ans: 0, exp: "AI là trợ lý, không phải người chỉ huy." },
            { q: "Vì sao phải chạy thử mã AI?", options: ["A. AI không thấy màn hình và máy của em", "B. Để code đẹp hơn", "C. Để tăng tốc mạng", "D. Không cần chạy thử"], ans: 0, exp: "Chỉ chạy thử mới biết mã có hoạt động." }
        ]
    },
54: {
        id: 54,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Nghệ thuật viết Prompt chuẩn kỹ sư cho AI",
        badge: "Kiến Trúc Sư Prompt",
        desc: "Viết prompt theo cấu trúc 4 phần (vai trò, bối cảnh, yêu cầu, ràng buộc), biết sửa prompt khi kết quả sai và tránh prompt mơ hồ.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Mẫu prompt 4 phần</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    .p { background: #152142; border-radius: 10px; padding: 14px 16px; margin-bottom: 10px; border-left: 4px solid #7dd3fc; }\n    .p b { color: #fbbf24; display: block; margin-bottom: 4px; }\n  </style>\n</head>\n<body>\n  <h1>Prompt chuẩn kỹ sư</h1>\n  <div class=\"p\"><b>1. Vai trò</b>Bạn là giáo viên dạy lập trình cho trẻ 10 tuổi.</div>\n  <div class=\"p\"><b>2. Bối cảnh</b>Mình dùng Notepad và Edge trên Windows 10, đã biết HTML/CSS/JS cơ bản.</div>\n  <div class=\"p\"><b>3. Yêu cầu</b>Tạo trang bộ đếm điểm có 3 nút: +1, -1, Đặt lại.</div>\n  <div class=\"p\"><b>4. Ràng buộc</b>Một tệp HTML duy nhất, không thư viện ngoài, chú thích bằng tiếng Việt.</div>\n</body>\n</html>",
        session1: `
            <h4>1. Bốn phần của một prompt tốt</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Câu hỏi trả lời</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>1. Vai trò</strong></td><td>AI nên đóng vai gì?</td><td>“Bạn là giáo viên dạy trẻ 10 tuổi.”</td></tr>
                        <tr><td><strong>2. Bối cảnh</strong></td><td>Em đang làm gì, có gì sẵn?</td><td>“Mình dùng Notepad + Edge, đã biết JS cơ bản.”</td></tr>
                        <tr><td><strong>3. Yêu cầu</strong></td><td>Chính xác em muốn gì?</td><td>“Trang có 3 nút: +1, -1, Đặt lại.”</td></tr>
                        <tr><td><strong>4. Ràng buộc</strong></td><td>Giới hạn nào phải giữ?</td><td>“Một tệp duy nhất, không thư viện, chú thích tiếng Việt.”</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Prompt tốt giống bản yêu cầu công việc.</strong> Càng rõ ràng, kết quả càng ít phải sửa.</div>

            <h4>2. So sánh prompt mơ hồ và prompt rõ</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>❌ Mơ hồ</th><th>✅ Rõ ràng</th></tr></thead>
                    <tbody>
                        <tr><td>“Làm game giúp mình”</td><td>“Tạo game hứng trái cây: giỏ di chuyển theo chuột, trái rơi từ trên, hứng được +1 điểm, trượt 3 lần thì kết thúc. Một tệp HTML dùng canvas.”</td></tr>
                        <tr><td>“Sửa lỗi này”</td><td>“Nút Đặt lại không hoạt động. Console báo: Cannot read properties of null. Đây là code: …”</td></tr>
                        <tr><td>“Làm đẹp hơn”</td><td>“Đổi nền sang #0f172a, chữ 18px màu trắng, bo góc 12px, có bóng nhẹ.”</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Bốn kỹ thuật nâng cao</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Kỹ thuật</th><th>Ví dụ</th><th>Dùng khi</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Chia bước</strong></td><td>“Làm từng bước, bước 1 chỉ vẽ giỏ.”</td><td>Bài toán lớn</td></tr>
                        <tr><td><strong>Đưa ví dụ</strong></td><td>“Ví dụ: bấm +1 thì hiện 1, bấm tiếp hiện 2.”</td><td>Luật chơi phức tạp</td></tr>
                        <tr><td><strong>Yêu cầu giải thích</strong></td><td>“Giải thích từng dòng cho mình.”</td><td>Khi muốn học</td></tr>
                        <tr><td><strong>Chỉ gợi ý</strong></td><td>“Đừng viết code, chỉ gợi ý hướng làm.”</td><td>Khi muốn tự làm</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Khi kết quả sai, sửa prompt thế nào?</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Nói rõ cái sai:</strong> “Nút +1 chạy đúng, nhưng nút Đặt lại không đổi điểm.”</div></div>
                <div class="step"><span class="num">2</span><div><strong>Dán thông báo lỗi:</strong> nguyên văn dòng đỏ trong Console.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Nói điều đã thử:</strong> “Mình đã kiểm tra id là btn-reset.”</div></div>
                <div class="step"><span class="num">4</span><div><strong>Yêu cầu phạm vi nhỏ:</strong> “Chỉ sửa phần nút Đặt lại, giữ nguyên phần còn lại.”</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng viết “sửa hết đi”.</strong> Yêu cầu quá rộng khiến AI viết lại toàn bộ và có thể làm hỏng phần đang chạy tốt.</div>
        `,
        session3: `
            <h4>1. Prompt mẫu cho 4 tình huống thường gặp</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Prompt mẫu</th></tr></thead>
                    <tbody>
                        <tr><td>Học khái niệm</td><td>“Giải thích LocalStorage cho trẻ 10 tuổi, kèm 1 ví dụ lưu điểm game.”</td></tr>
                        <tr><td>Sửa lỗi</td><td>“Code này báo lỗi … Dòng lỗi là số mấy và sửa thế nào? Giải thích nguyên nhân.”</td></tr>
                        <tr><td>Thêm tính năng</td><td>“Thêm nút Đặt lại vào code sau, chỉ thêm phần cần thiết, không đổi id cũ.”</td></tr>
                        <tr><td>Kiểm tra</td><td>“Code này có lỗi gì nếu người dùng bỏ trống ô nhập? Liệt kê 3 trường hợp.”</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Ba lỗi prompt phổ biến</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>❌ Quá ngắn</strong><p>“Làm game” — AI phải đoán, kết quả không như ý.</p></div>
                <div class="rich-card"><strong>❌ Gộp nhiều việc</strong><p>“Làm game + đăng nhập + lưu điểm + đẹp” — AI làm dở mọi thứ.</p></div>
                <div class="rich-card"><strong>❌ Thiếu bối cảnh</strong><p>Không nói môi trường, AI dùng thư viện em không có.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Viết prompt là viết <strong>bản yêu cầu kỹ thuật</strong>: vai trò, bối cảnh, yêu cầu, ràng buộc. Rõ ràng ở đầu = ít sửa ở cuối.</div>
        `,
        tasks: [
            { id: "t54_1", text: "Viết 2 prompt cho cùng một yêu cầu: một mơ hồ, một đủ 4 phần. So sánh kết quả." },
            { id: "t54_2", text: "Viết prompt yêu cầu AI 'chỉ gợi ý hướng làm, không viết code' cho bài tập tuần này." },
            { id: "t54_3", text: "Viết prompt sửa lỗi đúng chuẩn: mô tả sai, dán lỗi, nói điều đã thử, giới hạn phạm vi." }
        ],
        quiz: [
            { q: "Prompt tốt gồm mấy phần chính?", options: ["A. 4: vai trò, bối cảnh, yêu cầu, ràng buộc", "B. 1", "C. 2", "D. 7"], ans: 0, exp: "Bốn phần tạo nên prompt chuẩn kỹ sư." },
            { q: "Phần 'bối cảnh' để làm gì?", options: ["A. Cho AI biết em đang dùng gì và đã biết gì", "B. Khen AI", "C. Yêu cầu màu sắc", "D. Xin lỗi AI"], ans: 0, exp: "Bối cảnh giúp AI chọn cách làm phù hợp." },
            { q: "Ràng buộc là gì?", options: ["A. Giới hạn phải giữ (1 tệp, không thư viện…)", "B. Lời cảm ơn", "C. Tên dự án", "D. Màu nền"], ans: 0, exp: "Ràng buộc định hình kết quả." },
            { q: "Prompt nào tốt hơn?", options: ["A. 'Tạo game hứng trái cây, giỏ theo chuột, trượt 3 lần thì kết thúc'", "B. 'Làm game giúp mình'", "C. 'Game'", "D. 'Làm gì đó vui vui'"], ans: 0, exp: "Rõ ràng thì kết quả đúng ý." },
            { q: "Khi AI trả lời sai, nên làm gì?", options: ["A. Nói rõ cái sai, dán lỗi, giới hạn phạm vi sửa", "B. Bỏ cuộc", "C. Yêu cầu làm lại toàn bộ", "D. Đổi máy"], ans: 0, exp: "Phản hồi cụ thể giúp AI sửa đúng." },
            { q: "Muốn tự làm bài, nên viết prompt thế nào?", options: ["A. 'Chỉ gợi ý hướng làm, đừng viết code'", "B. 'Viết hết code cho mình'", "C. 'Làm nhanh lên'", "D. 'Sửa hết đi'"], ans: 0, exp: "Yêu cầu chỉ gợi ý giúp em tự học." },
            { q: "Vì sao không nên gộp nhiều việc trong một prompt?", options: ["A. AI dễ làm dở tất cả", "B. Prompt dài quá", "C. Máy chậm", "D. Không có lý do"], ans: 0, exp: "Chia nhỏ giúp kết quả tốt hơn." },
            { q: "Thông tin nào nên có khi báo lỗi cho AI?", options: ["A. Thông báo lỗi nguyên văn và code liên quan", "B. Chỉ nói 'lỗi rồi'", "C. Chỉ gửi ảnh mờ", "D. Không cần gì"], ans: 0, exp: "Lỗi cụ thể giúp AI chẩn đoán nhanh." },
            { q: "Prompt nên nói rõ môi trường vì sao?", options: ["A. Để AI không gợi ý công cụ em không có", "B. Để prompt dài hơn", "C. Để AI khen em", "D. Không cần thiết"], ans: 0, exp: "Bối cảnh giúp AI chọn giải pháp phù hợp." },
            { q: "Câu nào là ràng buộc tốt?", options: ["A. 'Một tệp HTML duy nhất, không dùng thư viện ngoài'", "B. 'Làm cho đẹp'", "C. 'Làm nhanh'", "D. 'Tùy bạn'"], ans: 0, exp: "Ràng buộc phải cụ thể và kiểm chứng được." }
        ]
    },
55: {
        id: 55,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Đọc và kiểm tra cấu trúc mã nguồn do AI sinh ra",
        badge: "Thanh Tra Mã Nguồn",
        desc: "Đọc mã AI theo 5 lớp kiểm tra: cấu trúc, đặt tên, dữ liệu, bảo mật và hiệu năng; biết loại bỏ phần thừa.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Kiểm tra mã nguồn</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    .ok { color: #22c55e; } .warn { color: #fbbf24; }\n    table { border-collapse: collapse; width: 100%; margin-top: 12px; }\n    td, th { border: 1px solid #2b3a6b; padding: 8px 10px; text-align: left; }\n  </style>\n</head>\n<body>\n  <h1>5 lớp kiểm tra mã AI</h1>\n  <table>\n    <tr><th>Lớp</th><th>Câu hỏi</th></tr>\n    <tr><td class=\"ok\">1. Cấu trúc</td><td>Đủ thẻ đóng? Đúng thứ tự?</td></tr>\n    <tr><td class=\"ok\">2. Đặt tên</td><td>Tên biến có nghĩa không?</td></tr>\n    <tr><td class=\"ok\">3. Dữ liệu</td><td>Có kiểm tra rỗng/sai kiểu không?</td></tr>\n    <tr><td class=\"warn\">4. Bảo mật</td><td>Có innerHTML với dữ liệu người dùng?</td></tr>\n    <tr><td class=\"warn\">5. Hiệu năng</td><td>Có lặp lại việc không cần thiết?</td></tr>\n  </table>\n</body>\n</html>",
        session1: `
            <h4>1. Vì sao phải kiểm tra mã AI?</h4>
            <p>AI viết nhanh nhưng không thấy màn hình em, không biết em dùng máy gì, và đôi khi <strong>bịa ra hàm không tồn tại</strong>. Đọc lại là bước không thể bỏ.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Lỗi thường gặp ở mã AI</th><th>Dấu hiệu</th></tr></thead>
                    <tbody>
                        <tr><td>Dùng hàm không tồn tại</td><td>Console báo “is not a function”</td></tr>
                        <tr><td>Chọn phần tử trước khi DOM sẵn sàng</td><td>“Cannot read properties of null”</td></tr>
                        <tr><td>Thiếu kiểm tra dữ liệu</td><td>Bỏ trống ô là trang trắng</td></tr>
                        <tr><td>Dùng thư viện ngoài</td><td>Trang trắng vì không tải được CDN</td></tr>
                        <tr><td>Đặt tên vô nghĩa</td><td><code>a1</code>, <code>temp2</code>, <code>data3</code></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Đọc trước, dán sau.</strong> Một dòng <code>while(true)</code> thừa cũng đủ làm treo máy.</div>

            <h4>2. Cấu trúc tối thiểu của một trang HTML đúng</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Có chưa?</th></tr></thead>
                    <tbody>
                        <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Bắt buộc</td></tr>
                        <tr><td><code>&lt;html lang="vi"&gt;</code></td><td>Nên có</td></tr>
                        <tr><td><code>&lt;meta charset="utf-8"&gt;</code></td><td>Bắt buộc với tiếng Việt</td></tr>
                        <tr><td><code>&lt;title&gt;</code></td><td>Nên có</td></tr>
                        <tr><td><code>&lt;script&gt;</code> ở cuối body</td><td>Tốt nhất</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Năm lớp kiểm tra</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Cấu trúc:</strong> thẻ mở/đóng đủ, script đặt đúng chỗ.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đặt tên:</strong> tên biến/hàm nói rõ ý nghĩa.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Dữ liệu:</strong> có kiểm tra rỗng, sai kiểu, ngoài phạm vi.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Bảo mật:</strong> không dùng <code>innerHTML</code> với dữ liệu người dùng.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Hiệu năng:</strong> không lặp việc thừa trong vòng lặp.</div></div>
            </div>

            <h4>2. Ví dụ: sửa mã AI cho tốt hơn</h4>
            <div class="code-box"><pre><span class="attr">// AI viết:</span>
document.getElementById("out").innerHTML = ten;

<span class="attr">// Nên sửa thành:</span>
document.getElementById("out").textContent = ten;</pre></div>
            <div class="code-box"><pre><span class="attr">// AI viết (chạy được nhưng dở):</span>
for (let i = 0; i &lt; 100; i++) {
  document.getElementById("ds").innerHTML += "&lt;li&gt;" + i + "&lt;/li&gt;";
}

<span class="attr">// Nên sửa: gom rồi gán một lần</span>
let html = "";
for (let i = 0; i &lt; 100; i++) html += "&lt;li&gt;" + i + "&lt;/li&gt;";
document.getElementById("ds").innerHTML = html;</pre></div>
            <div class="note-box">💡 <strong>Nguyên tắc:</strong> mã chạy được chưa đủ — còn phải <strong>an toàn, dễ đọc, không lãng phí</strong>.</div>
        `,
        session3: `
            <h4>1. Bảng kiểm nhanh (dùng cho mọi mã AI)</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>#</th><th>Kiểm tra</th><th>Đạt khi</th></tr></thead>
                    <tbody>
                        <tr><td>1</td><td>Console sạch</td><td>Không có chữ đỏ</td></tr>
                        <tr><td>2</td><td>Thẻ đóng đủ</td><td>DevTools Elements đúng cây</td></tr>
                        <tr><td>3</td><td>Tên có nghĩa</td><td>Đọc hiểu không cần chú thích</td></tr>
                        <tr><td>4</td><td>Kiểm tra dữ liệu</td><td>Bỏ trống → có thông báo</td></tr>
                        <tr><td>5</td><td>Không thư viện lạ</td><td>Trang chạy khi không có mạng</td></tr>
                        <tr><td>6</td><td>Không lặp thừa</td><td>Vòng lặp không gọi DOM mỗi lần</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Ba câu hỏi để hỏi AI về mã của chính nó</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔍 “Giải thích từng phần”</strong><p>Buộc AI nói rõ ý định từng khối.</p></div>
                <div class="rich-card"><strong>🛡️ “Có rủi ro gì?”</strong><p>AI sẽ liệt kê trường hợp lỗi có thể xảy ra.</p></div>
                <div class="rich-card"><strong>✂️ “Có thể đơn giản hơn không?”</strong><p>Thường có cách ngắn hơn, dễ hiểu hơn.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Mã AI là <strong>bản nháp</strong>, không phải bản cuối. Năm lớp kiểm tra giúp em biến bản nháp thành sản phẩm dùng được.</div>
        `,
        tasks: [
            { id: "t55_1", text: "Lấy một đoạn mã AI (hoặc mã mẫu trong bài), chấm theo bảng 6 mục kiểm tra." },
            { id: "t55_2", text: "Tìm một chỗ dùng innerHTML với dữ liệu người dùng và đổi thành textContent." },
            { id: "t55_3", text: "Hỏi AI 'có thể đơn giản hơn không?' và ghi lại phiên bản ngắn hơn." }
        ],
        quiz: [
            { q: "Vì sao phải đọc mã AI trước khi dùng?", options: ["A. AI có thể bịa hàm không tồn tại hoặc viết mã nguy hiểm", "B. Để code dài hơn", "C. Để mất thời gian", "D. Không cần đọc"], ans: 0, exp: "AI có thể sai rất tự tin." },
            { q: "Lỗi 'Cannot read properties of null' thường do?", options: ["A. Chọn phần tử chưa tồn tại khi script chạy", "B. Thiếu CSS", "C. Sai màu", "D. Thiếu ảnh"], ans: 0, exp: "Script chạy trước khi DOM sẵn sàng." },
            { q: "Nên dùng gì thay innerHTML khi chèn chữ từ người dùng?", options: ["A. textContent", "B. innerHTML", "C. outerHTML", "D. document.write"], ans: 0, exp: "textContent không chạy mã HTML." },
            { q: "Đặt tên biến tốt là?", options: ["A. Có nghĩa, đọc hiểu được", "B. Ngắn nhất có thể", "C. a1, a2, a3", "D. Dùng số"], ans: 0, exp: "Tên rõ nghĩa giúp đọc và bảo trì." },
            { q: "Thẻ nào bắt buộc để tiếng Việt đúng?", options: ["A. meta charset=\"utf-8\"", "B. title", "C. footer", "D. img"], ans: 0, exp: "Meta charset khai báo bảng mã." },
            { q: "Vì sao không nên gọi DOM trong mỗi lần lặp?", options: ["A. Làm chậm vì trình duyệt phải vẽ lại nhiều lần", "B. Không có lý do", "C. Gây lỗi cú pháp", "D. Làm mất dữ liệu"], ans: 0, exp: "Gom lại rồi gán một lần nhanh hơn." },
            { q: "Phím tắt kiểm tra lỗi JavaScript?", options: ["A. F12 → Console", "B. F5", "C. Ctrl + S", "D. Alt + F4"], ans: 0, exp: "Console hiện lỗi đỏ." },
            { q: "Câu hỏi nào nên hỏi AI về mã của nó?", options: ["A. 'Có rủi ro gì và có thể đơn giản hơn không?'", "B. 'Có đẹp không?'", "C. 'Có nhanh không?'", "D. 'Có dài không?'"], ans: 0, exp: "Hỏi về rủi ro và đơn giản hoá rất hữu ích." },
            { q: "Vì sao phải kiểm tra thẻ đóng trong mã AI?", options: ["A. Thiếu thẻ đóng làm cây DOM sai và giao diện lỗi", "B. Để code dài hơn", "C. Để tăng dung lượng", "D. Không ảnh hưởng gì"], ans: 0, exp: "Cấu trúc sai làm trang hiển thị lỗi." },
            { q: "Mã AI dùng thư viện từ CDN gây vấn đề gì?", options: ["A. Trang không chạy khi mất mạng hoặc CDN bị chặn", "B. Máy nhanh hơn", "C. Không ảnh hưởng", "D. Tự động cập nhật"], ans: 0, exp: "Phụ thuộc mạng ngoài là rủi ro." }
        ]
    },
56: {
        id: 56,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Debugging — Kỹ năng truy tìm và sửa lỗi phần mềm",
        badge: "Thám Tử Lỗi",
        desc: "Đọc thông báo lỗi, dùng console.log và breakpoint, phân loại 3 nhóm lỗi và sửa theo quy trình 5 bước.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Bắt lỗi</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    input, button { padding: 9px 12px; border-radius: 8px; border: 1px solid #2b3a6b; }\n    button { background: #22c55e; border: none; font-weight: 700; cursor: pointer; }\n    #kq { margin-top: 12px; font-weight: 700; color: #fbbf24; }\n  </style>\n</head>\n<body>\n  <h1>Máy tính tổng 2 số</h1>\n  <input id=\"a\" type=\"number\" placeholder=\"Số thứ nhất\">\n  <input id=\"b\" type=\"number\" placeholder=\"Số thứ hai\">\n  <button onclick=\"tinh()\">Tính tổng</button>\n  <div id=\"kq\"></div>\n\n  <script>\n    function tinh() {\n      const aRaw = document.getElementById('a').value;\n      const bRaw = document.getElementById('b').value;\n\n      console.log('aRaw =', aRaw, '| bRaw =', bRaw);\n\n      if (aRaw === '' || bRaw === '') {\n        document.getElementById('kq').innerText = 'Em cần nhập cả hai số!';\n        return;\n      }\n\n      const a = Number(aRaw);\n      const b = Number(bRaw);\n\n      if (isNaN(a) || isNaN(b)) {\n        document.getElementById('kq').innerText = 'Chỉ nhập số thôi nhé!';\n        return;\n      }\n\n      document.getElementById('kq').innerText = 'Tổng là: ' + (a + b);\n    }\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Ba nhóm lỗi</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Nhóm</th><th>Dấu hiệu</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Lỗi cú pháp</strong></td><td>Console báo đỏ, code không chạy</td><td>Thiếu dấu ngoặc, thiếu <code>;</code></td></tr>
                        <tr><td><strong>Lỗi runtime</strong></td><td>Chạy được đến một lúc thì dừng</td><td>Truy cập <code>null.value</code></td></tr>
                        <tr><td><strong>Lỗi logic</strong></td><td>Chạy trơn nhưng kết quả sai</td><td>Tính trung bình chia cho 3 thay vì 2</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Lỗi logic là khó nhất</strong> vì không có thông báo nào cả — máy không biết em muốn gì, chỉ biết em viết gì.</div>

            <h4>2. Đọc thông báo lỗi như đọc bản tin</h4>
            <div class="code-box"><pre>Uncaught TypeError: Cannot read properties of null (reading 'value')
    at tinh (index.html:23:45)</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>TypeError</code></td><td>Loại lỗi: dùng sai kiểu dữ liệu</td></tr>
                        <tr><td><code>Cannot read … of null</code></td><td>Phần tử em tìm không tồn tại</td></tr>
                        <tr><td><code>at tinh</code></td><td>Lỗi nằm trong hàm <code>tinh</code></td></tr>
                        <tr><td><code>index.html:23:45</code></td><td>Dòng 23, cột 45 — chính xác vị trí</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. console.log — người bạn thân nhất</h4>
            <div class="code-box"><pre><span class="tag">function</span> tinh() {
  <span class="tag">const</span> a = document.getElementById("a").value;
  console.log("a =", a, typeof a);   <span class="attr">// kiểm tra giá trị và kiểu</span>

  <span class="tag">const</span> b = document.getElementById("b").value;
  console.log("b =", b);

  console.log("tổng =", a + b);      <span class="attr">// nếu ra "53" thì đang nối chuỗi!</span>
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách gỡ lỗi</th><th>Khi nào dùng</th></tr></thead>
                    <tbody>
                        <tr><td><code>console.log()</code></td><td>Kiểm tra giá trị biến</td></tr>
                        <tr><td><code>typeof</code></td><td>Biết biến là chuỗi hay số</td></tr>
                        <tr><td><code>debugger;</code></td><td>Dừng lại để xem từng bước</td></tr>
                        <tr><td>Breakpoint trong tab Sources</td><td>Chạy chậm từng dòng</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Quy trình 5 bước sửa lỗi</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Tái hiện lỗi:</strong> làm lại đúng thao tác gây lỗi.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Đọc lỗi:</strong> xem dòng nào, loại lỗi gì.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Thu hẹp:</strong> comment bớt phần code để tìm chỗ gây lỗi.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Sửa một chỗ:</strong> đổi một thứ mỗi lần.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Kiểm tra lại:</strong> chạy lại toàn bộ, không chỉ chỗ vừa sửa.</div></div>
            </div>
        `,
        session3: `
            <h4>1. Bảng tra nhanh 6 lỗi thường gặp</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thông báo</th><th>Nguyên nhân</th><th>Cách sửa</th></tr></thead>
                    <tbody>
                        <tr><td>is not defined</td><td>Dùng biến chưa khai báo / sai tên</td><td>Kiểm tra tên, khai báo bằng let/const</td></tr>
                        <tr><td>Cannot read properties of null</td><td>getElementById sai id hoặc script chạy quá sớm</td><td>Kiểm tra id, đặt script cuối body</td></tr>
                        <tr><td>is not a function</td><td>Gọi hàm không tồn tại / sai chính tả</td><td>Kiểm tra tên hàm</td></tr>
                        <tr><td>Unexpected token</td><td>Thiếu ngoặc, thừa dấu phẩy</td><td>Xem dòng báo lỗi và dòng trước đó</td></tr>
                        <tr><td>Assignment to constant variable</td><td>Gán lại cho const</td><td>Đổi const thành let</td></tr>
                        <tr><td>Kết quả nối chuỗi "53"</td><td>Cộng chuỗi với số</td><td>Dùng Number() trước khi cộng</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Thói quen của người gỡ lỗi giỏi</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🔬 Sửa một thứ mỗi lần</strong><p>Đổi 5 chỗ cùng lúc thì không biết chỗ nào có tác dụng.</p></div>
                <div class="rich-card"><strong>📝 Ghi lại lỗi</strong><p>Viết: lỗi gì, đã thử gì, kết quả ra sao.</p></div>
                <div class="rich-card"><strong>🧹 Kiểm tra lại toàn bộ</strong><p>Sửa chỗ này có thể làm hỏng chỗ khác.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Gỡ lỗi không phải đoán mò — đó là quy trình: <strong>tái hiện → đọc → thu hẹp → sửa một chỗ → kiểm tra lại</strong>.</div>
        `,
        tasks: [
            { id: "t56_1", text: "Trong Sân chơi Code, bỏ trống một ô và bấm Tính để thấy thông báo kiểm tra dữ liệu." },
            { id: "t56_2", text: "Xóa dòng Number() và quan sát lỗi logic khi cộng chuỗi — ghi lại kết quả." },
            { id: "t56_3", text: "Ghi lại 3 lỗi em từng gặp, nguyên nhân và cách sửa." }
        ],
        quiz: [
            { q: "Lỗi cú pháp xảy ra khi nào?", options: ["A. Code viết sai quy tắc nên không chạy được", "B. Kết quả tính sai", "C. Máy hết pin", "D. Mạng chậm"], ans: 0, exp: "Lỗi cú pháp làm code không chạy." },
            { q: "Lỗi logic là gì?", options: ["A. Code chạy nhưng kết quả sai", "B. Code không chạy", "C. Máy bị treo", "D. Thiếu ảnh"], ans: 0, exp: "Máy làm đúng điều em viết, không đúng điều em muốn." },
            { q: "console.log dùng để làm gì?", options: ["A. In giá trị để kiểm tra", "B. Tạo biến", "C. Đổi màu", "D. Lưu tệp"], ans: 0, exp: "Đây là công cụ gỡ lỗi cơ bản nhất." },
            { q: "typeof dùng để làm gì?", options: ["A. Kiểm tra kiểu dữ liệu", "B. Đổi kiểu", "C. Xóa biến", "D. In ra trang"], ans: 0, exp: "typeof cho biết string, number…" },
            { q: "Cannot read properties of null nghĩa là?", options: ["A. Phần tử cần dùng không tồn tại", "B. Mạng bị lỗi", "C. Sai mật khẩu", "D. Hết dung lượng"], ans: 0, exp: "getElementById không tìm thấy phần tử." },
            { q: "Khi gỡ lỗi, nên sửa bao nhiêu chỗ mỗi lần?", options: ["A. Một chỗ", "B. Càng nhiều càng tốt", "C. Tất cả cùng lúc", "D. Không sửa"], ans: 0, exp: "Sửa một chỗ để biết nguyên nhân." },
            { q: "Vì sao phải kiểm tra lại toàn bộ sau khi sửa?", options: ["A. Sửa chỗ này có thể làm hỏng chỗ khác", "B. Để code dài hơn", "C. Để mất thời gian", "D. Không cần"], ans: 0, exp: "Luôn kiểm tra lại toàn bộ." },
            { q: "Dấu hiệu của lỗi nối chuỗi khi tính tổng?", options: ["A. Kết quả ra '53' thay vì 8", "B. Trang trắng", "C. Console báo đỏ", "D. Không bấm được"], ans: 0, exp: "Cộng chuỗi với số sẽ nối chuỗi." },
            { q: "Bước đầu tiên khi gỡ lỗi là gì?", options: ["A. Tái hiện lỗi", "B. Xóa code", "C. Cài lại máy", "D. Đổi trình duyệt"], ans: 0, exp: "Phải tái hiện được mới sửa được." },
            { q: "Dòng index.html:23:45 trong thông báo lỗi cho biết gì?", options: ["A. Dòng 23, cột 45", "B. Số dòng tệp", "C. Kích thước tệp", "D. Phiên bản trình duyệt"], ans: 0, exp: "Đó là vị trí chính xác của lỗi." }
        ]
    },
57: {
        id: 57,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Lưu điểm số và tiến trình chơi với LocalStorage",
        badge: "Người Giữ Kỷ Lục",
        desc: "Hiểu LocalStorage là gì, lưu và đọc dữ liệu bằng setItem/getItem, lưu điểm cao nhất và xử lý dữ liệu JSON.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Lưu điểm cao nhất</title>\n  <style>\n    body { font-family: Arial; background: #0f172a; color: #e8eefc; padding: 24px; }\n    h1 { color: #38bdf8; }\n    .diem { font-size: 46px; font-weight: 800; color: #fbbf24; }\n    button { padding: 11px 18px; border: none; border-radius: 10px; background: #22c55e; font-weight: 700; cursor: pointer; margin-right: 8px; }\n    #kyLuc { margin-top: 14px; color: #94a3b8; }\n  </style>\n</head>\n<body>\n  <h1>Điểm của em</h1>\n  <div class=\"diem\" id=\"diem\">0</div>\n  <button onclick=\"themDiem()\">+1 điểm</button>\n  <button onclick=\"xoaHet()\">Đặt lại</button>\n  <div id=\"kyLuc\"></div>\n\n  <script>\n    let diem = Number(localStorage.getItem('diem')) || 0;\n    let kyLuc = Number(localStorage.getItem('kyluc')) || 0;\n\n    function ve() {\n      document.getElementById('diem').innerText = diem;\n      document.getElementById('kyLuc').innerText =\n        'Kỷ lục của em: ' + kyLuc + ' điểm (đã lưu trên máy)';\n    }\n\n    function themDiem() {\n      diem = diem + 1;\n      if (diem > kyLuc) {\n        kyLuc = diem;\n        localStorage.setItem('kyluc', kyLuc);\n      }\n      localStorage.setItem('diem', diem);\n      ve();\n    }\n\n    function xoaHet() {\n      diem = 0;\n      localStorage.setItem('diem', 0);\n      ve();\n    }\n\n    ve();\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. LocalStorage là gì?</h4>
            <p><strong>LocalStorage</strong> là bộ nhớ nhỏ của trình duyệt, lưu dữ liệu <em>trên máy em</em> và <em>không mất khi tắt trình duyệt</em>. Mỗi tên miền có khoảng 5 MB.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Đặc điểm</th><th>LocalStorage</th></tr></thead>
                    <tbody>
                        <tr><td>Dung lượng</td><td>~5 MB mỗi trang web</td></tr>
                        <tr><td>Kiểu dữ liệu</td><td>Chỉ lưu <strong>chuỗi</strong> (string)</td></tr>
                        <tr><td>Tồn tại sau khi tắt máy</td><td>✅ Có</td></tr>
                        <tr><td>Gửi lên máy chủ</td><td>❌ Không</td></tr>
                        <tr><td>Dùng cho</td><td>Điểm cao, cài đặt giao diện, tiến trình</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Không lưu mật khẩu hay thông tin riêng tư</strong> vào LocalStorage — bất kỳ ai dùng máy đều đọc được.</div>

            <h4>2. Bốn lệnh cần nhớ</h4>
            <div class="code-box"><pre>localStorage.setItem("ten", "Bảo An");   <span class="attr">// lưu</span>
localStorage.getItem("ten");             <span class="attr">// "Bảo An"</span>
localStorage.removeItem("ten");          <span class="attr">// xóa một mục</span>
localStorage.clear();                    <span class="attr">// xóa tất cả</span></pre></div>
        `,
        session2: `
            <h4>1. Dữ liệu luôn là chuỗi</h4>
            <div class="code-box"><pre>localStorage.setItem("diem", 10);
localStorage.getItem("diem");        <span class="attr">// "10" — là chuỗi!</span>

Number(localStorage.getItem("diem")) <span class="attr">// 10 — số</span>

<span class="attr">// Cách an toàn, có giá trị mặc định</span>
let diem = Number(localStorage.getItem("diem")) || 0;</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tình huống</th><th>Kết quả</th></tr></thead>
                    <tbody>
                        <tr><td>Chưa lưu gì</td><td><code>getItem</code> trả về <code>null</code></td></tr>
                        <tr><td>Đã lưu "10"</td><td>So sánh <code>"10" &gt; 9</code> vẫn đúng nhưng <code>"10" + 1</code> ra "101"</td></tr>
                        <tr><td>Dùng <code>|| 0</code></td><td>Không bao giờ bị NaN khi mới bắt đầu</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Lưu cả một đối tượng bằng JSON</h4>
            <div class="code-box"><pre><span class="tag">const</span> tienTrinh = {
  diemCao: 25,
  manDaQua: 3,
  amThanh: <span class="attr">true</span>
};

<span class="attr">// Lưu: đổi thành chuỗi JSON</span>
localStorage.setItem("tienTrinh", JSON.stringify(tienTrinh));

<span class="attr">// Đọc: đổi lại thành đối tượng</span>
<span class="tag">const</span> da = JSON.parse(localStorage.getItem("tienTrinh") || "{}");
console.log(da.diemCao);   <span class="attr">// 25</span></pre></div>
            <div class="note-box">💡 <strong>JSON.stringify</strong> = đóng gói; <strong>JSON.parse</strong> = mở gói. Luôn có <code>|| "{}"</code> để tránh lỗi khi chưa có dữ liệu.</div>
        `,
        session3: `
            <h4>1. Lưu điểm cao nhất — công thức chuẩn</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Đọc kỷ lục cũ</strong> khi trang vừa mở: <code>let kyLuc = Number(localStorage.getItem("kyluc")) || 0;</code></div></div>
                <div class="step"><span class="num">2</span><div><strong>So sánh</strong> khi kết thúc lượt: nếu điểm mới lớn hơn thì cập nhật.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Lưu ngay</strong> bằng <code>setItem</code> — đừng chờ đến khi đóng trang.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Hiện ra</strong> cho người chơi thấy để có động lực.</div></div>
            </div>

            <h4>2. Kiểm tra LocalStorage trên máy</h4>
            <div class="win10-box">
                <span class="win10-tag">Xem dữ liệu đã lưu</span>
                <ol>
                    <li>Mở trang bằng Edge.</li>
                    <li>Bấm F12 → tab <strong>Application</strong>.</li>
                    <li>Chọn <strong>Local Storage</strong> ở cột trái.</li>
                    <li>Thấy các cặp khóa–giá trị em đã lưu.</li>
                </ol>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> LocalStorage biến trang web thành ứng dụng <strong>nhớ được</strong> người dùng: điểm cao, cài đặt, tiến trình. Chỉ lưu chuỗi, nên hãy <code>Number()</code> hoặc <code>JSON.parse</code> khi đọc.</div>
        `,
        tasks: [
            { id: "t57_1", text: "Trong Sân chơi Code, bấm +1 vài lần, tải lại trang (chạy lại) và xem điểm có còn không." },
            { id: "t57_2", text: "Mở F12 → Application → Local Storage và ghi lại các khóa em thấy." },
            { id: "t57_3", text: "Lưu một đối tượng gồm điểm cao, số màn đã qua bằng JSON.stringify rồi đọc lại." }
        ],
        quiz: [
            { q: "LocalStorage lưu dữ liệu ở đâu?", options: ["A. Trên máy, trong trình duyệt", "B. Trên máy chủ", "C. Trong RAM mất khi tắt máy", "D. Trong USB"], ans: 0, exp: "LocalStorage nằm trên máy người dùng." },
            { q: "Dữ liệu LocalStorage mất khi nào?", options: ["A. Khi người dùng xóa dữ liệu trình duyệt", "B. Khi tắt máy", "C. Khi đóng tab", "D. Sau 1 giờ"], ans: 0, exp: "Tắt máy không làm mất dữ liệu." },
            { q: "LocalStorage lưu được kiểu dữ liệu nào?", options: ["A. Chỉ chuỗi", "B. Mọi kiểu", "C. Chỉ số", "D. Chỉ mảng"], ans: 0, exp: "Mọi thứ được chuyển thành chuỗi." },
            { q: "Lệnh nào lưu dữ liệu?", options: ["A. setItem", "B. getItem", "C. removeItem", "D. clear"], ans: 0, exp: "setItem là lưu." },
            { q: "getItem trả về gì khi chưa lưu gì?", options: ["A. null", "B. 0", "C. Chuỗi rỗng", "D. Lỗi"], ans: 0, exp: "null khi khóa chưa tồn tại." },
            { q: "Đọc điểm số đúng cách?", options: ["A. Number(localStorage.getItem(\"diem\")) || 0", "B. localStorage.getItem(\"diem\") + 1", "C. localStorage.getItem(\"diem\")", "D. localStorage.diem"], ans: 0, exp: "Cần đổi sang số và có giá trị mặc định." },
            { q: "JSON.stringify dùng để làm gì?", options: ["A. Đổi đối tượng thành chuỗi để lưu", "B. Đổi chuỗi thành số", "C. Xóa dữ liệu", "D. In ra trang"], ans: 0, exp: "stringify là đóng gói." },
            { q: "Không nên lưu gì vào LocalStorage?", options: ["A. Mật khẩu và thông tin riêng tư", "B. Điểm cao", "C. Cài đặt âm thanh", "D. Tên người chơi"], ans: 0, exp: "Ai dùng máy cũng đọc được." },
            { q: "JSON.parse dùng để làm gì?", options: ["A. Đổi chuỗi JSON thành đối tượng", "B. Lưu dữ liệu", "C. Xóa dữ liệu", "D. In ra trang"], ans: 0, exp: "parse là mở gói." },
            { q: "Vì sao dùng || 0 khi đọc điểm?", options: ["A. Để tránh NaN khi chưa có dữ liệu", "B. Để tăng điểm", "C. Để xóa dữ liệu", "D. Để đổi màu"], ans: 0, exp: "Giá trị mặc định giúp trang không lỗi." }
        ]
    },

    58: {
        id: 58,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Thiết kế Game 2D: Nhân vật, Tọa độ và Va chạm",
        badge: "Nhà Thiết Kế Game",
        desc: "Hiểu hệ tọa độ canvas, vẽ nhân vật bằng hình chữ nhật, di chuyển theo phím và phát hiện va chạm bằng so sánh tọa độ.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Game 2D đầu tiên</title>\n  <style>\n    body { margin: 0; background: #0f172a; color: #e8eefc; font-family: Arial; text-align: center; padding: 18px; }\n    canvas { background: #111c36; border: 2px solid #2b3a6b; border-radius: 12px; margin-top: 10px; }\n    p { color: #94a3b8; }\n  </style>\n</head>\n<body>\n  <h2>Dùng phím ← → để di chuyển, hứng ô vuông vàng</h2>\n  <canvas id=\"cv\" width=\"420\" height=\"300\"></canvas>\n  <p>Điểm: <b id=\"diem\">0</b></p>\n\n  <script>\n    const cv = document.getElementById('cv');\n    const ctx = cv.getContext('2d');\n\n    let gio = { x: 180, y: 260, w: 70, h: 18, speed: 6 };\n    let trái = { x: 200, y: 0, size: 18 };\n    let diem = 0;\n    const phim = {};\n\n    document.addEventListener('keydown', e => phim[e.key] = true);\n    document.addEventListener('keyup', e => phim[e.key] = false);\n\n    function chamNhau(a, b) {\n      return a.x < b.x + b.size &&\n             a.x + a.w > b.x &&\n             a.y < b.y + b.size &&\n             a.y + a.h > b.y;\n    }\n\n    function lap() {\n      if (phim['ArrowLeft']) gio.x -= gio.speed;\n      if (phim['ArrowRight']) gio.x += gio.speed;\n      if (gio.x < 0) gio.x = 0;\n      if (gio.x + gio.w > cv.width) gio.x = cv.width - gio.w;\n\n      trái.y += 3;\n      if (trái.y > cv.height) {\n        trái.y = 0;\n        trái.x = Math.random() * (cv.width - trái.size);\n      }\n\n      if (chamNhau(gio, trái)) {\n        diem++;\n        document.getElementById('diem').innerText = diem;\n        trái.y = 0;\n        trái.x = Math.random() * (cv.width - trái.size);\n      }\n\n      ctx.clearRect(0, 0, cv.width, cv.height);\n      ctx.fillStyle = '#22c55e';\n      ctx.fillRect(gio.x, gio.y, gio.w, gio.h);\n      ctx.fillStyle = '#fbbf24';\n      ctx.fillRect(trái.x, trái.y, trái.size, trái.size);\n\n      requestAnimationFrame(lap);\n    }\n\n    lap();\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Hệ tọa độ canvas — gốc ở góc trên bên trái</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Khái niệm</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>x</code></td><td>Tọa độ ngang, tăng khi đi sang phải</td></tr>
                        <tr><td><code>y</code></td><td>Tọa độ dọc, <strong>tăng khi đi xuống</strong></td></tr>
                        <tr><td><code>width</code>, <code>height</code></td><td>Kích thước canvas</td></tr>
                        <tr><td>Gốc (0, 0)</td><td>Góc trên bên trái, không phải góc dưới</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="warn-box">⚠️ <strong>Lỗi kinh điển:</strong> trong toán học trục y hướng lên, nhưng trên màn hình trục y hướng <em>xuống</em>. Muốn nhân vật đi lên, phải <strong>giảm</strong> y.</div>

            <h4>2. Vẽ nhân vật bằng hình chữ nhật</h4>
            <div class="code-box"><pre><span class="tag">const</span> ctx = canvas.getContext("2d");

ctx.fillStyle = "#22c55e";          <span class="attr">// màu tô</span>
ctx.fillRect(100, 200, 60, 60);     <span class="attr">// x, y, rộng, cao</span>

ctx.clearRect(0, 0, canvas.width, canvas.height); <span class="attr">// xóa khung hình</span></pre></div>
            <div class="note-box">💡 <strong>Mỗi khung hình phải xóa rồi vẽ lại.</strong> Nếu không xóa, nhân vật sẽ để lại “vệt” phía sau.</div>
        `,
        session2: `
            <h4>1. Điều khiển bằng bàn phím</h4>
            <div class="code-box"><pre><span class="tag">const</span> phim = {};

document.addEventListener("keydown", e => phim[e.key] = <span class="attr">true</span>);
document.addEventListener("keyup",   e => phim[e.key] = <span class="attr">false</span>);

<span class="attr">// trong vòng lặp</span>
<span class="tag">if</span> (phim["ArrowLeft"])  nhanVat.x -= 6;
<span class="tag">if</span> (phim["ArrowRight"]) nhanVat.x += 6;</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách làm</th><th>Ưu / nhược</th></tr></thead>
                    <tbody>
                        <tr><td>Lưu trạng thái phím</td><td>✅ Di chuyển mượt, giữ phím đi liên tục</td></tr>
                        <tr><td>Tăng vị trí ngay trong keydown</td><td>❌ Giật, không mượt</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Giới hạn trong màn hình</h4>
            <div class="code-box"><pre><span class="tag">if</span> (nhanVat.x &lt; 0) nhanVat.x = 0;
<span class="tag">if</span> (nhanVat.x + nhanVat.w &gt; canvas.width)
  nhanVat.x = canvas.width - nhanVat.w;</pre></div>
            <div class="ok-box">✅ Luôn kẹp vị trí trong biên — nếu không nhân vật sẽ đi ra ngoài và biến mất.</div>
        `,
        session3: `
            <h4>1. Phát hiện va chạm bằng hình chữ nhật (AABB)</h4>
            <div class="code-box"><pre><span class="tag">function</span> chamNhau(a, b) {
  <span class="tag">return</span> a.x &lt; b.x + b.size &amp;&amp;
         a.x + a.w &gt; b.x &amp;&amp;
         a.y &lt; b.y + b.size &amp;&amp;
         a.y + a.h &gt; b.y;
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Điều kiện</th><th>Ý nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>a.x &lt; b.x + b.size</code></td><td>a chưa vượt qua phải của b</td></tr>
                        <tr><td><code>a.x + a.w &gt; b.x</code></td><td>a chưa vượt qua trái của b</td></tr>
                        <tr><td><code>a.y &lt; b.y + b.size</code></td><td>a chưa vượt qua dưới của b</td></tr>
                        <tr><td><code>a.y + a.h &gt; b.y</code></td><td>a chưa vượt qua trên của b</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Cả 4 điều kiện phải cùng đúng</strong> thì hai hộp mới chồng lên nhau. Đây là cách mọi game 2D cổ điển kiểm tra va chạm.</div>

            <h4>2. Vòng lặp game chuẩn</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Đọc input:</strong> phím nào đang nhấn.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Cập nhật:</strong> đổi tọa độ, kiểm tra va chạm.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Xóa:</strong> <code>clearRect</code>.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Vẽ:</strong> nhân vật, vật phẩm, điểm.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Lặp lại:</strong> <code>requestAnimationFrame</code>.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Game 2D = <strong>tọa độ + vòng lặp + va chạm</strong>. Chỉ ba khái niệm này tạo nên mọi game từ Pong đến Mario.</div>
        `,
        tasks: [
            { id: "t58_1", text: "Trong Sân chơi Code, giữ phím ← và → để di chuyển giỏ, thử hứng 5 ô vuông." },
            { id: "t58_2", text: "Đổi speed của giỏ thành 12 và ghi lại cảm giác khác biệt." },
            { id: "t58_3", text: "Vẽ thêm một vật cản màu đỏ ở giữa và kiểm tra va chạm với giỏ." }
        ],
        quiz: [
            { q: "Gốc tọa độ canvas ở đâu?", options: ["A. Góc trên bên trái", "B. Góc dưới bên trái", "C. Chính giữa", "D. Góc dưới bên phải"], ans: 0, exp: "Canvas có gốc ở trên trái." },
            { q: "Muốn nhân vật đi lên, phải làm gì với y?", options: ["A. Giảm y", "B. Tăng y", "C. Giữ nguyên", "D. Đổi x"], ans: 0, exp: "Trục y hướng xuống nên đi lên là giảm y." },
            { q: "Lệnh nào vẽ hình chữ nhật đặc?", options: ["A. fillRect", "B. strokeRect", "C. clearRect", "D. drawRect"], ans: 0, exp: "fillRect vẽ hình đặc." },
            { q: "Vì sao phải clearRect mỗi khung hình?", options: ["A. Để xóa hình cũ, tránh vệt mờ", "B. Để tăng tốc", "C. Để đổi màu", "D. Không cần thiết"], ans: 0, exp: "Không xóa sẽ để lại vệt." },
            { q: "Điều khiển mượt cần làm gì?", options: ["A. Lưu trạng thái phím rồi cập nhật trong vòng lặp", "B. Đổi vị trí ngay trong keydown", "C. Dùng onclick", "D. Dùng alert"], ans: 0, exp: "Lưu trạng thái phím cho chuyển động mượt." },
            { q: "Va chạm AABB cần mấy điều kiện cùng đúng?", options: ["A. 4", "B. 1", "C. 2", "D. 6"], ans: 0, exp: "Bốn điều kiện cho bốn cạnh." },
            { q: "requestAnimationFrame dùng để làm gì?", options: ["A. Lặp lại hàm vẽ theo từng khung hình", "B. Tải ảnh", "C. Đổi màu", "D. Lưu điểm"], ans: 0, exp: "Đây là vòng lặp game chuẩn." },
            { q: "Giới hạn biên để làm gì?", options: ["A. Nhân vật không đi ra ngoài màn hình", "B. Tăng điểm", "C. Đổi tốc độ", "D. Không cần"], ans: 0, exp: "Kẹp vị trí trong phạm vi canvas." },
            { q: "Thao tác nào xóa toàn bộ khung hình?", options: ["A. clearRect", "B. fillRect", "C. arc", "D. stroke"], ans: 0, exp: "Đáp án đúng là A." },
            { q: "Cách di chuyển nhân vật bằng phím mũi tên?", options: ["A. Lưu trạng thái phím rồi cập nhật trong vòng lặp", "B. alert() mỗi lần bấm", "C. Đổi màu mỗi khung hình", "D. Dùng console.log"], ans: 0, exp: "Đáp án đúng là A." }
        ]
    },
59: {
        id: 59,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Xây dựng Game tương tác hoàn chỉnh đầu tiên",
        badge: "Nhà Phát Triển Game",
        desc: "Ghép đủ 6 phần của một game hoàn chỉnh: trạng thái, điểm, mạng, tăng độ khó, màn hình thắng–thua và chơi lại.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Hứng sao hoàn chỉnh</title>\n  <style>\n    body { margin:0; background:#0f172a; color:#e8eefc; font-family:Arial; text-align:center; padding:16px; }\n    canvas { background:#111c36; border:2px solid #2b3a6b; border-radius:12px; }\n    button { padding:10px 20px; border:none; border-radius:10px; background:#22c55e; color:#06210f; font-weight:800; cursor:pointer; margin-top:10px; }\n    #hud { margin-top:8px; color:#94a3b8; }\n  </style>\n</head>\n<body>\n  <h2>Hứng sao</h2>\n  <canvas id=\"cv\" width=\"420\" height=\"320\"></canvas>\n  <div id=\"hud\">Điểm: <b id=\"diem\">0</b> — Mạng: <b id=\"mang\">3</b> — Cấp: <b id=\"cap\">1</b></div>\n  <button id=\"lai\">Chơi lại</button>\n\n  <script>\n    const cv = document.getElementById('cv');\n    const ctx = cv.getContext('2d');\n    const phim = {};\n\n    let gio, sao, diem, mang, cap, tocDo, dangChoi;\n\n    function reset() {\n      gio = { x: 180, y: 285, w: 70, h: 16 };\n      sao = { x: 200, y: 0, size: 18 };\n      diem = 0; mang = 3; cap = 1; tocDo = 2.5; dangChoi = true;\n      capNhat();\n    }\n\n    function capNhat() {\n      document.getElementById('diem').innerText = diem;\n      document.getElementById('mang').innerText = mang;\n      document.getElementById('cap').innerText = cap;\n    }\n\n    document.addEventListener('keydown', e => phim[e.key] = true);\n    document.addEventListener('keyup', e => phim[e.key] = false);\n    document.getElementById('lai').onclick = reset;\n\n    function chamNhau() {\n      return gio.x < sao.x + sao.size && gio.x + gio.w > sao.x &&\n             gio.y < sao.y + sao.size && gio.y + gio.h > sao.y;\n    }\n\n    function lap() {\n      if (dangChoi) {\n        if (phim['ArrowLeft']) gio.x -= 7;\n        if (phim['ArrowRight']) gio.x += 7;\n        if (gio.x < 0) gio.x = 0;\n        if (gio.x + gio.w > cv.width) gio.x = cv.width - gio.w;\n\n        sao.y += tocDo;\n\n        if (chamNhau()) {\n          diem++;\n          cap = Math.floor(diem / 5) + 1;\n          tocDo = 2.5 + cap * 0.6;\n          sao.y = 0;\n          sao.x = Math.random() * (cv.width - sao.size);\n          capNhat();\n        } else if (sao.y > cv.height) {\n          mang--;\n          sao.y = 0;\n          sao.x = Math.random() * (cv.width - sao.size);\n          capNhat();\n          if (mang <= 0) dangChoi = false;\n        }\n      }\n\n      ctx.clearRect(0, 0, cv.width, cv.height);\n      ctx.fillStyle = '#22c55e';\n      ctx.fillRect(gio.x, gio.y, gio.w, gio.h);\n      ctx.fillStyle = '#fbbf24';\n      ctx.fillRect(sao.x, sao.y, sao.size, sao.size);\n\n      if (!dangChoi) {\n        ctx.fillStyle = 'rgba(0,0,0,0.7)';\n        ctx.fillRect(0, 0, cv.width, cv.height);\n        ctx.fillStyle = '#fff';\n        ctx.font = '24px Arial';\n        ctx.textAlign = 'center';\n        ctx.fillText('Kết thúc! Điểm: ' + diem, cv.width / 2, cv.height / 2);\n      }\n\n      requestAnimationFrame(lap);\n    }\n\n    reset();\n    lap();\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Sáu phần của một game hoàn chỉnh</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Câu hỏi</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Luật chơi</strong></td><td>Thắng/thua khi nào?</td><td>Trượt 3 lần thì thua</td></tr>
                        <tr><td><strong>Điều khiển</strong></td><td>Người chơi làm gì?</td><td>Phím ← →</td></tr>
                        <tr><td><strong>Điểm</strong></td><td>Cái gì được thưởng?</td><td>Hứng được +1</td></tr>
                        <tr><td><strong>Độ khó</strong></td><td>Khó lên thế nào?</td><td>Mỗi 5 điểm tăng tốc</td></tr>
                        <tr><td><strong>Trạng thái</strong></td><td>Đang chơi hay đã kết thúc?</td><td><code>dangChoi</code></td></tr>
                        <tr><td><strong>Chơi lại</strong></td><td>Làm sao bắt đầu lại?</td><td>Nút Chơi lại gọi <code>reset()</code></td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Thiếu “chơi lại” là lỗi rất hay gặp.</strong> Người chơi thua xong không biết làm gì tiếp — họ sẽ đóng tab.</div>

            <h4>2. Quản lý trạng thái game</h4>
            <div class="code-box"><pre><span class="tag">let</span> dangChoi = <span class="attr">true</span>;

<span class="tag">function</span> lap() {
  <span class="tag">if</span> (dangChoi) {
    <span class="attr">// chỉ cập nhật khi đang chơi</span>
  }
  <span class="attr">// luôn vẽ</span>
  requestAnimationFrame(lap);
}</pre></div>
            <div class="warn-box">⚠️ Khi game kết thúc, <strong>vẫn phải vẽ</strong> màn hình kết thúc — chỉ dừng phần cập nhật.</div>
        `,
        session2: `
            <h4>1. Tăng độ khó theo điểm</h4>
            <div class="code-box"><pre><span class="attr">// Cấp = mỗi 5 điểm tăng 1</span>
cap = Math.floor(diem / 5) + 1;
tocDo = 2.5 + cap * 0.6;</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Điểm</th><th>Cấp</th><th>Tốc độ rơi</th></tr></thead>
                    <tbody>
                        <tr><td>0–4</td><td>1</td><td>3.1</td></tr>
                        <tr><td>5–9</td><td>2</td><td>3.7</td></tr>
                        <tr><td>10–14</td><td>3</td><td>4.3</td></tr>
                        <tr><td>15+</td><td>4</td><td>4.9</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Màn hình kết thúc</h4>
            <div class="code-box"><pre>ctx.fillStyle = "rgba(0,0,0,0.7)";
ctx.fillRect(0, 0, cv.width, cv.height);
ctx.fillStyle = "#fff";
ctx.font = "24px Arial";
ctx.textAlign = "center";
ctx.fillText("Kết thúc! Điểm: " + diem, cv.width / 2, cv.height / 2);</pre></div>
            <div class="ok-box">✅ <strong>Một game “hoàn chỉnh” khác game “chạy được” ở chỗ: có thắng/thua rõ ràng và chơi lại được.</strong></div>
        `,
        session3: `
            <h4>1. Kiểm tra game trước khi khoe bạn bè</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Kiểm tra</th><th>Đạt khi</th></tr></thead>
                    <tbody>
                        <tr><td>Di chuyển</td><td>Giữ phím đi mượt, không vượt biên</td></tr>
                        <tr><td>Hứng</td><td>Chạm đúng thì +1, không cộng hai lần</td></tr>
                        <tr><td>Trượt</td><td>Mất 1 mạng, hết mạng thì dừng</td></tr>
                        <tr><td>Độ khó</td><td>Lên cấp thì nhanh hơn rõ rệt</td></tr>
                        <tr><td>Chơi lại</td><td>Điểm, mạng, cấp về mặc định</td></tr>
                        <tr><td>Lỗi Console</td><td>Không có chữ đỏ</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Ba lỗi game hay gặp</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🐛 Cộng điểm liên tục</strong><p>Va chạm đúng nhưng không đặt lại vị trí vật → mỗi khung hình +1.</p></div>
                <div class="rich-card"><strong>🐛 Vật không xuất hiện lại</strong><p>Quên đặt <code>y = 0</code> sau khi trượt.</p></div>
                <div class="rich-card"><strong>🐛 Mất kiểm soát</strong><p>Không kẹp biên nên nhân vật đi ra ngoài.</p></div>
            </div>
            <h4>3. Ba kiểu tính điểm phổ biến</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Kiểu</th><th>Cách tính</th><th>Phù hợp với</th></tr></thead>
                    <tbody>
                        <tr><td>Cộng dồn</td><td>Mỗi lần đúng +1</td><td>Game hứng, game bấm</td></tr>
                        <tr><td>Theo thời gian</td><td>Điểm = thời gian sống sót</td><td>Game né tránh</td></tr>
                        <tr><td>Thưởng chuỗi</td><td>Đúng liên tiếp +2, +3…</td><td>Game nhịp điệu, quiz</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Thưởng chuỗi tạo động lực mạnh:</strong> người chơi cố không mắc lỗi để giữ chuỗi — đây là mẹo thiết kế của nhiều game nổi tiếng.</div>

            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Game = vòng lặp + trạng thái + luật. Viết xong luật rồi mới làm đẹp.</div>
        `,
        tasks: [
            { id: "t59_1", text: "Chơi thử đến khi thua, ghi lại điểm cao nhất của em." },
            { id: "t59_2", text: "Đổi số điểm để lên cấp từ 5 thành 3 và cảm nhận độ khó." },
            { id: "t59_3", text: "Thêm hiển thị 'Cấp' trên màn hình kết thúc (ví dụ: Kết thúc! Điểm: 12 — Cấp 3)." }
        ],
        quiz: [
            { q: "Game hoàn chỉnh cần mấy phần cơ bản?", options: ["A. 6: luật, điều khiển, điểm, độ khó, trạng thái, chơi lại", "B. 2", "C. 3", "D. 10"], ans: 0, exp: "Sáu phần tạo nên game dùng được." },
            { q: "Biến dangChoi dùng để làm gì?", options: ["A. Biết game đang chạy hay đã kết thúc", "B. Lưu điểm cao", "C. Đổi màu", "D. Tăng tốc độ"], ans: 0, exp: "Trạng thái điều khiển vòng lặp." },
            { q: "Khi game kết thúc vẫn phải làm gì?", options: ["A. Vẽ màn hình kết thúc", "B. Dừng hoàn toàn", "C. Xóa canvas", "D. Tải lại trang"], ans: 0, exp: "Chỉ dừng cập nhật, vẫn vẽ." },
            { q: "Tăng độ khó thường dựa vào gì?", options: ["A. Điểm hoặc thời gian chơi", "B. Màu nền", "C. Kích thước canvas", "D. Tên người chơi"], ans: 0, exp: "Điểm càng cao, tốc độ càng tăng." },
            { q: "Vì sao cần nút Chơi lại?", options: ["A. Người chơi thua xong cần bắt đầu lại", "B. Để trang đẹp", "C. Để tăng điểm", "D. Không cần"], ans: 0, exp: "Thiếu chơi lại thì người chơi bỏ đi." },
            { q: "Lỗi 'cộng điểm liên tục' do đâu?", options: ["A. Không đặt lại vị trí vật sau va chạm", "B. Thiếu CSS", "C. Sai font", "D. Thiếu ảnh"], ans: 0, exp: "Vật vẫn chồng lên giỏ nên mỗi khung hình +1." },
            { q: "Điểm cần đặt lại khi nào?", options: ["A. Khi bắt đầu lượt mới", "B. Mỗi khung hình", "C. Khi đổi màu", "D. Không bao giờ"], ans: 0, exp: "reset() đưa điểm về 0." },
            { q: "Kiểm tra nào quan trọng nhất trước khi khoe bạn?", options: ["A. Luật thắng/thua và chơi lại hoạt động đúng", "B. Màu đẹp", "C. Có nhiều hiệu ứng", "D. Âm thanh to"], ans: 0, exp: "Luật đúng là nền tảng của game." },
            { q: "Điều gì xảy ra nếu không đặt lại vị trí vật sau va chạm?", options: ["A. Điểm tăng liên tục mỗi khung hình", "B. Game dừng", "C. Vật biến mất", "D. Không ảnh hưởng"], ans: 0, exp: "Đáp án đúng là A." },
            { q: "Muốn tăng độ khó mượt, nên thay đổi gì?", options: ["A. Tốc độ rơi hoặc khoảng cách xuất hiện", "B. Màu nền", "C. Kích thước canvas", "D. Tên tệp"], ans: 0, exp: "Đáp án đúng là A." }
        ]
    },
60: {
        id: 60,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Thêm âm thanh, hiệu ứng hạt và trải nghiệm mượt mà",
        badge: "Nghệ Sĩ Game Feel",
        desc: "Thêm âm thanh bằng Audio, tạo hiệu ứng hạt khi va chạm, làm chuyển động mượt bằng delta time và tinh chỉnh cảm giác chơi.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Hiệu ứng hạt</title>\n  <style>\n    body { margin:0; background:#0f172a; color:#e8eefc; font-family:Arial; text-align:center; padding:16px; }\n    canvas { background:#111c36; border:2px solid #2b3a6b; border-radius:12px; }\n    p { color:#94a3b8; }\n  </style>\n</head>\n<body>\n  <h2>Bấm chuột vào canvas để tạo hiệu ứng hạt</h2>\n  <canvas id=\"cv\" width=\"420\" height=\"300\"></canvas>\n  <p>Số hạt: <b id=\"dem\">0</b></p>\n\n  <script>\n    const cv = document.getElementById('cv');\n    const ctx = cv.getContext('2d');\n    let hat = [];\n\n    cv.addEventListener('click', e => {\n      const r = cv.getBoundingClientRect();\n      const x = e.clientX - r.left;\n      const y = e.clientY - r.top;\n\n      for (let i = 0; i < 18; i++) {\n        const goc = Math.random() * Math.PI * 2;\n        const luc = 1 + Math.random() * 3;\n        hat.push({\n          x: x, y: y,\n          vx: Math.cos(goc) * luc,\n          vy: Math.sin(goc) * luc,\n          life: 1,\n          size: 2 + Math.random() * 3\n        });\n      }\n    });\n\n    function lap() {\n      ctx.clearRect(0, 0, cv.width, cv.height);\n\n      hat.forEach(h => {\n        h.x += h.vx;\n        h.y += h.vy;\n        h.vy += 0.08;          // trọng lực\n        h.life -= 0.02;\n      });\n\n      hat = hat.filter(h => h.life > 0);\n\n      hat.forEach(h => {\n        ctx.globalAlpha = Math.max(h.life, 0);\n        ctx.fillStyle = '#fbbf24';\n        ctx.beginPath();\n        ctx.arc(h.x, h.y, h.size, 0, Math.PI * 2);\n        ctx.fill();\n      });\n\n      ctx.globalAlpha = 1;\n      document.getElementById('dem').innerText = hat.length;\n      requestAnimationFrame(lap);\n    }\n\n    lap();\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Âm thanh trong game</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cách làm</th><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
                    <tbody>
                        <tr><td><code>new Audio("ting.mp3")</code></td><td>Đơn giản, dễ hiểu</td><td>Cần tệp âm thanh thật</td></tr>
                        <tr><td>Web Audio API (oscillator)</td><td>Không cần tệp, tạo tiếng bằng mã</td><td>Cú pháp dài hơn</td></tr>
                        <tr><td>Thẻ <code>&lt;audio&gt;</code></td><td>Có sẵn trong HTML</td><td>Khó quản lý nhiều âm</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="code-box"><pre><span class="tag">const</span> tiengAn = <span class="tag">new</span> Audio("ting.mp3");

<span class="tag">function</span> an() {
  tiengAn.currentTime = 0;   <span class="attr">// tua về đầu để bấm liên tục được</span>
  tiengAn.play();
}</pre></div>
            <div class="warn-box">⚠️ <strong>Âm thanh phải có nút tắt.</strong> Tự phát tiếng khi mở trang là điều rất khó chịu — và nhiều trình duyệt sẽ chặn.</div>

            <h4>2. Ba loại âm thanh trong game</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🎵 Nhạc nền</strong><p>Lặp lại, âm lượng nhỏ, có thể tắt.</p></div>
                <div class="rich-card"><strong>🔔 Hiệu ứng (SFX)</strong><p>Ngắn: hứng được, va chạm, thắng.</p></div>
                <div class="rich-card"><strong>⚠️ Cảnh báo</strong><p>Tiếng khác biệt cho mất mạng, hết giờ.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Hiệu ứng hạt (particle)</h4>
            <div class="code-box"><pre><span class="tag">for</span> (<span class="tag">let</span> i = 0; i &lt; 18; i++) {
  <span class="tag">const</span> goc = Math.random() * Math.PI * 2;
  <span class="tag">const</span> luc = 1 + Math.random() * 3;
  hat.push({
    x: x, y: y,
    vx: Math.cos(goc) * luc,
    vy: Math.sin(goc) * luc,
    life: 1,
    size: 2 + Math.random() * 3
  });
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Thuộc tính</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                        <tr><td><code>vx</code>, <code>vy</code></td><td>Vận tốc theo hai trục</td></tr>
                        <tr><td><code>life</code></td><td>Tuổi thọ, giảm dần đến 0 thì xóa</td></tr>
                        <tr><td><code>globalAlpha</code></td><td>Độ mờ — dùng life để mờ dần</td></tr>
                        <tr><td><code>vy += 0.08</code></td><td>Trọng lực kéo hạt rơi xuống</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Luôn lọc bỏ hạt chết:</strong> <code>hat = hat.filter(h =&gt; h.life &gt; 0)</code>. Không lọc thì mảng phình ra và game chậm dần.</div>
        `,
        session3: `
            <h4>1. Chuyển động mượt với delta time</h4>
            <div class="code-box"><pre><span class="tag">let</span> lan = 0;

<span class="tag">function</span> lap(bayGio) {
  <span class="tag">const</span> dt = Math.min((bayGio - lan) / 16.7, 3);
  lan = bayGio;

  nhanVat.x += 6 * dt;   <span class="attr">// tốc độ ổn định trên mọi máy</span>
  requestAnimationFrame(lap);
}</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Vấn đề</th><th>Cách xử lý</th></tr></thead>
                    <tbody>
                        <tr><td>Máy nhanh chạy game nhanh hơn</td><td>Nhân với <code>dt</code></td></tr>
                        <tr><td>Tab bị ẩn rồi quay lại bị nhảy</td><td><code>Math.min(dt, 3)</code></td></tr>
                        <tr><td>Chuyển động giật</td><td>Tăng tốc độ khung hình, giảm khối lượng tính toán</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Bảng “game feel” — 6 tinh chỉnh nhỏ, khác biệt lớn</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tinh chỉnh</th><th>Hiệu quả</th></tr></thead>
                    <tbody>
                        <tr><td>Rung nhẹ khi va chạm (screen shake)</td><td>Cảm giác va đập mạnh</td></tr>
                        <tr><td>Nhân vật phồng lên một chút</td><td>Cảm giác đàn hồi</td></tr>
                        <tr><td>Hạt bắn ra khi hứng được</td><td>Phần thưởng thị giác</td></tr>
                        <tr><td>Âm thanh ngắn, khác nhau mỗi hành động</td><td>Phản hồi rõ ràng</td></tr>
                        <tr><td>Số điểm nhảy lên rồi thu nhỏ</td><td>Nhấn mạnh thành tích</td></tr>
                        <tr><td>Đổi màu nền theo cấp</td><td>Cảm giác tiến bộ</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Hiệu ứng không làm game hay hơn về luật, nhưng làm người chơi <strong>cảm thấy</strong> hành động của mình có ý nghĩa. Đó là “game feel”.</div>
        `,
        tasks: [
            { id: "t60_1", text: "Bấm vào canvas nhiều chỗ khác nhau để tạo hiệu ứng hạt và quan sát hạt mờ dần." },
            { id: "t60_2", text: "Đổi trọng lực từ 0.08 thành 0.3 và ghi lại cảm giác khác biệt." },
            { id: "t60_3", text: "Thêm nút bật/tắt âm thanh vào một game của em (dùng biến trạng thái)." }
        ],
        quiz: [
            { q: "Cách đơn giản nhất phát âm thanh trong JS?", options: ["A. new Audio(\"ting.mp3\").play()", "B. alert()", "C. console.log()", "D. fillRect()"], ans: 0, exp: "Audio là cách đơn giản nhất." },
            { q: "Vì sao đặt currentTime = 0 trước khi play?", options: ["A. Để phát lại từ đầu khi bấm liên tục", "B. Để tăng âm lượng", "C. Để tắt tiếng", "D. Không cần"], ans: 0, exp: "Nếu không, âm thanh không phát lại ngay." },
            { q: "Game nên có nút tắt âm thanh vì?", options: ["A. Tôn trọng người chơi và trình duyệt có thể chặn", "B. Để game nhẹ hơn", "C. Để tăng điểm", "D. Không cần"], ans: 0, exp: "Tự phát tiếng gây khó chịu." },
            { q: "Hiệu ứng hạt thường có thuộc tính nào?", options: ["A. vx, vy, life", "B. color only", "C. width, height", "D. id, class"], ans: 0, exp: "Vận tốc và tuổi thọ là cốt lõi." },
            { q: "Vì sao phải lọc bỏ hạt đã chết?", options: ["A. Nếu không mảng phình ra và game chậm dần", "B. Để tăng điểm", "C. Để đổi màu", "D. Không cần"], ans: 0, exp: "Mảng phình làm giảm hiệu năng." },
            { q: "delta time dùng để làm gì?", options: ["A. Giữ tốc độ ổn định trên mọi máy", "B. Tăng điểm", "C. Đổi màu", "D. Lưu game"], ans: 0, exp: "dt bù chênh lệch khung hình." },
            { q: "Vì sao giới hạn Math.min(dt, 3)?", options: ["A. Tránh nhảy vọt khi tab bị ẩn rồi quay lại", "B. Để tăng tốc", "C. Để giảm điểm", "D. Không cần"], ans: 0, exp: "Khi tab ẩn, dt có thể rất lớn." },
            { q: "game feel là gì?", options: ["A. Cảm giác phản hồi khi chơi: rung, âm thanh, hiệu ứng", "B. Đồ họa 3D", "C. Số lượng màn", "D. Tốc độ mạng"], ans: 0, exp: "Game feel là cảm giác của hành động." },
            { q: "globalAlpha dùng để làm gì?", options: ["A. Đặt độ mờ của hình vẽ", "B. Đổi màu", "C. Xóa canvas", "D. Tăng điểm"], ans: 0, exp: "Đáp án đúng là A." },
            { q: "Vì sao cần nút tắt âm thanh?", options: ["A. Tôn trọng người chơi và tránh bị trình duyệt chặn", "B. Để game nhẹ hơn", "C. Để tăng điểm", "D. Để đổi màu"], ans: 0, exp: "Đáp án đúng là A." }
        ]
    },
61: {
        id: 61,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Phát triển ứng dụng tiện ích hữu ích cho đời sống",
        badge: "Kỹ Sư Tiện Ích",
        desc: "Chọn ý tưởng ứng dụng có ích, thiết kế 3 màn hình cơ bản, dùng LocalStorage để lưu dữ liệu và hoàn thiện một công cụ nhỏ.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Ứng dụng tính tiền học tập</title>\n  <style>\n    body { margin:0; background:#0f172a; color:#e8eefc; font-family:Arial; padding:24px; }\n    .wrap { max-width: 520px; margin: 0 auto; }\n    h1 { color:#38bdf8; font-size:24px; }\n    label { display:block; margin-top:12px; font-weight:700; font-size:14px; }\n    input { width:100%; padding:10px; border-radius:8px; border:1px solid #2b3a6b; margin-top:5px; box-sizing:border-box; }\n    button { margin-top:16px; padding:12px 20px; border:none; border-radius:10px; background:#22c55e; color:#06210f; font-weight:800; cursor:pointer; width:100%; }\n    .kq { margin-top:16px; background:#152142; border-radius:12px; padding:14px 16px; font-weight:700; color:#fbbf24; }\n    .hint { color:#94a3b8; font-size:13px; margin-top:6px; }\n  </style>\n</head>\n<body>\n  <div class=\"wrap\">\n    <h1>Tính tiền vở cần mua</h1>\n    <label>Giá một quyển (đồng)</label>\n    <input id=\"gia\" type=\"number\" value=\"12000\">\n\n    <label>Số quyển cần mua</label>\n    <input id=\"so\" type=\"number\" value=\"5\">\n\n    <label>Giảm giá (%)</label>\n    <input id=\"giam\" type=\"number\" value=\"10\">\n\n    <button onclick=\"tinh()\">Tính tổng</button>\n    <div class=\"kq\" id=\"kq\">Nhập số rồi bấm Tính tổng.</div>\n    <div class=\"hint\">Kết quả được làm tròn tới đồng.</div>\n  </div>\n\n  <script>\n    function tinh() {\n      const gia = Number(document.getElementById('gia').value);\n      const so = Number(document.getElementById('so').value);\n      const giam = Number(document.getElementById('giam').value) || 0;\n      const kq = document.getElementById('kq');\n\n      if (isNaN(gia) || isNaN(so) || gia <= 0 || so <= 0) {\n        kq.innerText = 'Em cần nhập giá và số quyển lớn hơn 0.';\n        return;\n      }\n\n      const tong = gia * so;\n      const phaiTra = tong * (1 - giam / 100);\n      kq.innerText = 'Tổng: ' + tong.toLocaleString('vi-VN') + 'đ — Sau giảm: ' + Math.round(phaiTra).toLocaleString('vi-VN') + 'đ';\n    }\n  </script>\n</body>\n</html>",
        session1: `
            <h4>1. Ứng dụng tốt bắt đầu từ một việc có thật</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Ý tưởng</th><th>Giải quyết việc gì</th></tr></thead>
                    <tbody>
                        <tr><td>Tính tiền mua đồ dùng học tập</td><td>Không tính nhầm khi mua nhiều món</td></tr>
                        <tr><td>Thời gian biểu học bài</td><td>Không quên việc, biết còn bao lâu</td></tr>\n                        <tr><td>Danh sách việc cần làm</td><td>Đánh dấu việc đã xong</td></tr>
                        <tr><td>Đếm số trang đã đọc</td><td>Theo dõi tiến bộ đọc sách</td></tr>
                        <tr><td>Quy đổi điểm 10 → điểm 100</td><td>So sánh điểm giữa các bài</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Tiêu chí chọn ý tưởng:</strong> em gặp việc đó ít nhất 1 lần/tuần, làm bằng tay mất hơn 1 phút, và kết quả có thể tính bằng công thức. Đủ ba điều kiện là làm được.</div>

            <h4>2. Ba màn hình của một ứng dụng</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>1. Nhập liệu</strong><p>Ô nhập, nhãn rõ ràng, có giá trị mặc định hợp lý.</p></div>
                <div class="rich-card"><strong>2. Kết quả</strong><p>Hiện ngay sau khi bấm, dễ đọc, có đơn vị.</p></div>
                <div class="rich-card"><strong>3. Trạng thái lưu</strong><p>Nhớ dữ liệu lần trước bằng LocalStorage.</p></div>
            </div>
        `,
        session2: `
            <h4>1. Công thức và định dạng số</h4>
            <div class="code-box"><pre><span class="tag">const</span> tong = gia * so;
<span class="tag">const</span> phaiTra = tong * (1 - giam / 100);

<span class="attr">// 12000 → "12.000" theo kiểu Việt Nam</span>
tong.toLocaleString("vi-VN");

<span class="attr">// Làm tròn tới đồng</span>
Math.round(phaiTra);</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Cần</th><th>Cách làm</th></tr></thead>
                    <tbody>
                        <tr><td>Định dạng 12.000</td><td><code>toLocaleString("vi-VN")</code></td></tr>
                        <tr><td>Làm tròn</td><td><code>Math.round()</code></td></tr>
                        <tr><td>Lấy 2 số lẻ</td><td><code>toFixed(2)</code></td></tr>
                        <tr><td>Giá trị mặc định</td><td><code>|| 0</code></td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Kiểm tra dữ liệu — bắt buộc với ứng dụng thật</h4>
            <div class="code-box"><pre><span class="tag">if</span> (isNaN(gia) || isNaN(so) || gia &lt;= 0 || so &lt;= 0) {
  kq.innerText = "Em cần nhập giá và số quyển lớn hơn 0.";
  <span class="tag">return</span>;
}</pre></div>
            <div class="warn-box">⚠️ <strong>Không kiểm tra dữ liệu là lỗi nghiêm trọng nhất của ứng dụng.</strong> Người dùng luôn nhập những thứ em không nghĩ tới: chữ, số âm, bỏ trống.</div>
        `,
        session3: `
            <h4>1. Lưu dữ liệu để lần sau không phải nhập lại</h4>
            <div class="code-box"><pre><span class="attr">// Lưu khi tính xong</span>
localStorage.setItem("gia", gia);

<span class="attr">// Đọc khi mở trang</span>
document.getElementById("gia").value =
  localStorage.getItem("gia") || 12000;</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Dữ liệu nên lưu</th><th>Vì sao</th></tr></thead>
                    <tbody>
                        <tr><td>Giá trị gần nhất của ô nhập</td><td>Người dùng hay dùng lại cùng số</td></tr>
                        <tr><td>Đơn vị ưa thích</td><td>Đỡ phải chọn lại</td></tr>
                        <tr><td>Lịch sử tính gần đây</td><td>So sánh, đối chiếu</td></tr>
                        <tr><td>Cài đặt giao diện</td><td>Trải nghiệm cá nhân</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Checklist hoàn thiện ứng dụng</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Nhãn rõ:</strong> mỗi ô nhập nói rõ cần điền gì, kèm đơn vị.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Giá trị mặc định:</strong> ô nào cũng có số hợp lý để thử ngay.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Kiểm tra dữ liệu:</strong> bỏ trống, số âm, chữ → có thông báo.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Kết quả dễ đọc:</strong> có đơn vị, định dạng nghìn, làm tròn.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Nhớ dữ liệu:</strong> lần sau mở vẫn còn giá trị cũ.</div></div>
                <div class="step"><span class="num">6</span><div><strong>Chạy được trên màn hình nhỏ:</strong> không tràn ngang.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Ứng dụng tiện ích không cần phức tạp — cần <strong>đúng việc, đúng số, dễ dùng</strong>. Một công cụ nhỏ chạy tốt còn giá trị hơn ứng dụng lớn nhiều lỗi.</div>
        `,
        tasks: [
            { id: "t61_1", text: "Dùng thử ứng dụng tính tiền với 3 bộ số khác nhau và kiểm tra kết quả bằng tay." },
            { id: "t61_2", text: "Nhập chữ vào ô số và ghi lại thông báo em nhận được." },
            { id: "t61_3", text: "Nghĩ 3 ý tưởng tiện ích cho chính em và chấm theo 3 tiêu chí (thường gặp, mất thời gian, tính được bằng công thức)." }
        ],
        quiz: [
            { q: "Tiêu chí chọn ý tưởng ứng dụng?", options: ["A. Việc thường gặp, làm tay mất thời gian, tính được bằng công thức", "B. Càng phức tạp càng tốt", "C. Giống ứng dụng nổi tiếng", "D. Có nhiều màu"], ans: 0, exp: "Ba tiêu chí thực tế để chọn ý tưởng." },
            { q: "Ba màn hình cơ bản của ứng dụng?", options: ["A. Nhập liệu, kết quả, trạng thái lưu", "B. Đăng nhập, thanh toán, quảng cáo", "C. Menu, game, cài đặt", "D. Chỉ một màn hình"], ans: 0, exp: "Ba phần cốt lõi của ứng dụng nhỏ." },
            { q: "toLocaleString(\"vi-VN\") dùng để làm gì?", options: ["A. Định dạng số kiểu Việt Nam (12.000)", "B. Đổi ngôn ngữ trang", "C. Làm tròn số", "D. Đổi màu"], ans: 0, exp: "Định dạng dấu chấm phân cách nghìn." },
            { q: "Làm tròn tới đồng dùng gì?", options: ["A. Math.round()", "B. toFixed()", "C. Number()", "D. isNaN()"], ans: 0, exp: "Math.round làm tròn số nguyên." },
            { q: "isNaN dùng để kiểm tra gì?", options: ["A. Giá trị không phải số", "B. Giá trị rỗng", "C. Giá trị âm", "D. Giá trị chẵn"], ans: 0, exp: "isNaN phát hiện dữ liệu không phải số." },
            { q: "Vì sao phải kiểm tra dữ liệu?", options: ["A. Người dùng có thể nhập chữ, số âm hoặc bỏ trống", "B. Để trang đẹp hơn", "C. Để tăng tốc", "D. Không cần"], ans: 0, exp: "Đây là lỗi nghiêm trọng nhất của ứng dụng." },
            { q: "Nên lưu gì vào LocalStorage trong ứng dụng tiện ích?", options: ["A. Giá trị gần nhất và cài đặt", "B. Mật khẩu", "C. Toàn bộ mã nguồn", "D. Không lưu gì"], ans: 0, exp: "Lưu dữ liệu dùng lại giúp đỡ nhập." },
            { q: "Một ứng dụng tốt cần nhất điều gì?", options: ["A. Đúng việc, đúng số, dễ dùng", "B. Nhiều hiệu ứng", "C. Nhiều màn hình", "D. Âm thanh"], ans: 0, exp: "Giá trị thực nằm ở việc nó giải quyết." },
            { q: "Vì sao nên có giá trị mặc định trong ô nhập?", options: ["A. Người dùng thử được ngay mà không phải nghĩ", "B. Để trang đẹp", "C. Để tăng tốc", "D. Không cần"], ans: 0, exp: "Đáp án đúng là A." },
            { q: "Ứng dụng tính tiền cần kiểm tra gì trước khi tính?", options: ["A. Giá và số lượng lớn hơn 0 và là số", "B. Màu ô nhập", "C. Kích thước chữ", "D. Tên tệp"], ans: 0, exp: "Đáp án đúng là A." }
        ]
    },
62: {
        id: 62,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Kiểm thử sản phẩm, lấy ý kiến bạn bè và sửa lỗi",
        badge: "Chuyên Gia Kiểm Thử",
        desc: "Lập kịch bản kiểm thử, thử các trường hợp biên, thu thập phản hồi đúng cách và sửa lỗi theo mức ưu tiên.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Bảng kiểm thử</title>\n  <style>\n    body { margin:0; background:#0f172a; color:#e8eefc; font-family:Arial; padding:24px; }\n    h1 { color:#38bdf8; font-size:22px; }\n    table { border-collapse:collapse; width:100%; max-width:640px; }\n    th, td { border:1px solid #2b3a6b; padding:10px 12px; text-align:left; font-size:14px; }\n    th { background:#152142; color:#7dd3fc; }\n    .pass { color:#22c55e; font-weight:700; }\n    .fail { color:#ef4444; font-weight:700; }\n  </style>\n</head>\n<body>\n  <h1>Bảng kiểm thử của em</h1>\n  <table>\n    <tr><th>Trường hợp</th><th>Mong đợi</th><th>Kết quả</th></tr>\n    <tr><td>Nhập số bình thường</td><td>Tính đúng</td><td class=\"pass\">Đạt</td></tr>\n    <tr><td>Bỏ trống ô</td><td>Có thông báo</td><td class=\"pass\">Đạt</td></tr>\n    <tr><td>Nhập chữ</td><td>Có thông báo</td><td class=\"fail\">Lỗi</td></tr>\n    <tr><td>Nhập số 0</td><td>Có thông báo</td><td class=\"pass\">Đạt</td></tr>\n    <tr><td>Nhập số rất lớn</td><td>Không tràn giao diện</td><td class=\"pass\">Đạt</td></tr>\n  </table>\n</body>\n</html>",
        session1: `
            <h4>1. Kiểm thử là gì?</h4>
            <p><strong>Kiểm thử</strong> là việc chủ động tìm cách làm sản phẩm <em>sai</em>, trước khi người khác tìm ra. Người kiểm thử giỏi không hỏi “có chạy không?” mà hỏi “làm cách nào cho nó hỏng?”.</p>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Loại kiểm thử</th><th>Câu hỏi</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Chức năng</strong></td><td>Tính năng có làm đúng việc của nó?</td></tr>
                        <tr><td><strong>Biên</strong></td><td>Số 0, số âm, số rất lớn, chuỗi rỗng thì sao?</td></tr>\n                        <tr><td><strong>Giao diện</strong></td><td>Có tràn, có che chữ, có bấm được trên màn hình nhỏ?</td></tr>
                        <tr><td><strong>Trải nghiệm</strong></td><td>Người mới có hiểu phải làm gì không?</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Quy tắc vàng:</strong> thử với dữ liệu <em>người dùng thật sẽ nhập</em>, không phải dữ liệu em muốn họ nhập.</div>

            <h4>2. Bộ dữ liệu kiểm thử tối thiểu</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Kiểu dữ liệu</th><th>Ví dụ</th><th>Mục đích</th></tr></thead>
                    <tbody>
                        <tr><td>Bình thường</td><td>12000, 5</td><td>Kiểm tra tính đúng</td></tr>
                        <tr><td>Biên dưới</td><td>0, 1</td><td>Kiểm tra giới hạn</td></tr>
                        <tr><td>Biên trên</td><td>999999999</td><td>Kiểm tra tràn số, giao diện</td></tr>
                        <tr><td>Sai kiểu</td><td>“abc”</td><td>Kiểm tra thông báo lỗi</td></tr>
                        <tr><td>Rỗng</td><td>(bỏ trống)</td><td>Kiểm tra mặc định</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Lấy ý kiến bạn bè đúng cách</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Đưa nhiệm vụ, không đưa hướng dẫn:</strong> “Bạn thử tính tiền 3 quyển giúp mình nhé.”</div></div>
                <div class="step"><span class="num">2</span><div><strong>Im lặng quan sát:</strong> chỗ nào bạn dừng lại, chỗ nào bấm sai — đó là lỗi thiết kế.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Hỏi cảm nhận, không hỏi lời khen:</strong> “Chỗ nào khó hiểu nhất?”</div></div>
                <div class="step"><span class="num">4</span><div><strong>Ghi lại nguyên văn:</strong> đừng diễn giải lại theo ý mình.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Cảm ơn, không tranh luận:</strong> người dùng không sai khi họ không hiểu.</div></div>
            </div>
            <div class="warn-box">⚠️ <strong>Đừng hỏi “Bạn thấy có đẹp không?”</strong> — ai cũng trả lời “đẹp” cho lịch sự. Hãy hỏi “Bạn có biết phải bấm gì tiếp theo không?”.</div>

            <h4>2. Ba câu hỏi phỏng vấn hiệu quả nhất</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🤔 “Bạn nghĩ nút này làm gì?”</strong><p>Kiểm tra nhãn, biểu tượng có rõ không.</p></div>
                <div class="rich-card"><strong>😣 “Chỗ nào khó chịu nhất?”</strong><p>Tìm điểm cần sửa trước.</p></div>
                <div class="rich-card"><strong>🔁 “Bạn có dùng lại không? Vì sao?”</strong><p>Đo giá trị thật của sản phẩm.</p></div>
            </div>
        `,
        session3: `
            <h4>1. Phân loại lỗi để sửa đúng thứ tự</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Mức</th><th>Loại lỗi</th><th>Xử lý</th></tr></thead>
                    <tbody>
                        <tr><td>🔴 Cao</td><td>Không dùng được / tính sai / mất dữ liệu</td><td>Sửa ngay</td></tr>
                        <tr><td>🟠 Trung bình</td><td>Dùng được nhưng khó hiểu</td><td>Sửa trong buổi</td></tr>
                        <tr><td>🟡 Thấp</td><td>Chữ nhỏ, màu chưa đẹp</td><td>Để sau</td></tr>
                        <tr><td>⚪ Mong muốn</td><td>“Giá mà có thêm…”</td><td>Ghi lại, làm ở phiên bản sau</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Sửa từ mức cao nhất.</strong> Đừng dành 30 phút đổi màu trong khi nút quan trọng bị lỗi.</div>

            <h4>2. Sau khi sửa — kiểm tra lại toàn bộ</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Chạy lại bảng kiểm thử cũ:</strong> đảm bảo lỗi vừa sửa không làm hỏng chỗ khác.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Thêm trường hợp mới:</strong> lỗi em vừa gặp phải trở thành bài kiểm tra cho lần sau.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Ghi lại phiên bản:</strong> “v1.1 — sửa lỗi nhập chữ”.</div></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Sản phẩm không bao giờ “xong” ngay lần đầu. Quy trình đúng là: <strong>kiểm thử → nghe phản hồi → sửa theo ưu tiên → kiểm tra lại</strong>.</div>
        `,
        tasks: [
            { id: "t62_1", text: "Lập bảng 5 trường hợp kiểm thử cho ứng dụng/game của em, gồm cả trường hợp biên." },
            { id: "t62_2", text: "Nhờ một bạn dùng thử mà em không hướng dẫn, ghi lại chỗ bạn dừng lại." },
            { id: "t62_3", text: "Phân loại các lỗi tìm được thành 4 mức và chọn 2 lỗi mức cao nhất để sửa." }
        ],
        quiz: [
            { q: "Kiểm thử là gì?", options: ["A. Chủ động tìm cách làm sản phẩm sai", "B. Bấm thử một lần rồi kết luận", "C. Khoe sản phẩm", "D. Đọc lại code"], ans: 0, exp: "Kiểm thử là tìm lỗi trước người khác." },
            { q: "Trường hợp biên là gì?", options: ["A. Giá trị giới hạn: 0, 1, rất lớn, rỗng", "B. Dữ liệu đẹp nhất", "C. Dữ liệu ngẫu nhiên mọi lúc", "D. Chỉ số dương"], ans: 0, exp: "Biên là chỗ dễ phát sinh lỗi." },
            { q: "Nên kiểm thử với dữ liệu nào?", options: ["A. Dữ liệu người dùng thật sẽ nhập", "B. Chỉ dữ liệu em muốn", "C. Chỉ số chẵn", "D. Chỉ dữ liệu mẫu"], ans: 0, exp: "Người dùng luôn nhập ngoài dự kiến." },
            { q: "Khi nhờ bạn dùng thử, nên làm gì?", options: ["A. Đưa nhiệm vụ và im lặng quan sát", "B. Hướng dẫn từng bước", "C. Tự bấm hộ", "D. Không nói gì cả"], ans: 0, exp: "Quan sát giúp phát hiện lỗi thiết kế." },
            { q: "Câu hỏi nào KHÔNG nên hỏi khi lấy phản hồi?", options: ["A. 'Bạn thấy có đẹp không?'", "B. 'Chỗ nào khó hiểu nhất?'", "C. 'Bạn nghĩ nút này làm gì?'", "D. 'Bạn có dùng lại không?'"], ans: 0, exp: "Ai cũng trả lời đẹp cho lịch sự." },
            { q: "Thứ tự sửa lỗi đúng?", options: ["A. Lỗi không dùng được → khó hiểu → thẩm mỹ → mong muốn", "B. Đẹp trước, chức năng sau", "C. Mong muốn trước", "D. Lỗi nào cũng như nhau"], ans: 0, exp: "Sửa lỗi mức cao trước." },
            { q: "Sau khi sửa một lỗi, phải làm gì?", options: ["A. Chạy lại toàn bộ bảng kiểm thử", "B. Chỉ thử chỗ vừa sửa", "C. Nộp luôn", "D. Đổi tên sản phẩm"], ans: 0, exp: "Sửa chỗ này có thể làm hỏng chỗ khác." },
            { q: "Lỗi vừa gặp nên làm gì?", options: ["A. Thêm vào bảng kiểm thử cho lần sau", "B. Bỏ qua", "C. Xóa code", "D. Đổi máy"], ans: 0, exp: "Biến lỗi thành bài kiểm tra thường trực." },
            { q: "Bộ dữ liệu kiểm thử tối thiểu gồm?", options: ["A. Bình thường, biên, sai kiểu, rỗng", "B. Chỉ dữ liệu đẹp", "C. Chỉ số 0", "D. Chỉ chuỗi"], ans: 0, exp: "Đáp án đúng là A." },
            { q: "Vì sao phải im lặng khi bạn dùng thử?", options: ["A. Để thấy chỗ bạn tự hiểu sai", "B. Để bạn sợ", "C. Để nhanh hơn", "D. Không có lý do"], ans: 0, exp: "Đáp án đúng là A." }
        ]
    },
63: {
        id: 63,
        chapterId: 6,
        chapterTitle: "Chương 6 — Vibe Coding và Xây dựng Game với AI",
        title: "Dự án Tốt Nghiệp: Nhà Sáng Tạo Phần Mềm Nhí",
        badge: "Nhà Sáng Tạo Phần Mềm Nhí",
        desc: "Dự án cuối khóa: chọn ý tưởng, lập kế hoạch 5 giai đoạn, xây sản phẩm hoàn chỉnh, kiểm thử, thuyết trình và bàn giao.",
        hasCodePlayground: true,
        defaultCode: "<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Sản phẩm tốt nghiệp</title>\n  <style>\n    * { box-sizing: border-box; }\n    body { margin:0; font-family:'Segoe UI', Arial, sans-serif; background:#0f172a; color:#e8eefc; }\n    header { padding:36px 24px; text-align:center; background:linear-gradient(135deg,#1e3a8a,#0f172a); }\n    h1 { margin:0 0 8px; color:#7dd3fc; }\n    .wrap { max-width:720px; margin:0 auto; padding:24px; }\n    .card { background:#152142; border:1px solid #2b3a6b; border-radius:14px; padding:18px 20px; margin-bottom:16px; }\n    .row { display:flex; gap:12px; flex-wrap:wrap; }\n    .mini { flex:1; min-width:150px; background:#1e293b; border-radius:10px; padding:14px; }\n    button { padding:11px 20px; border:none; border-radius:10px; background:#22c55e; color:#06210f; font-weight:800; cursor:pointer; }\n    #kq { margin-top:12px; color:#fbbf24; font-weight:700; }\n  </style>\n</head>\n<body>\n  <header>\n    <h1>Sản phẩm tốt nghiệp của em</h1>\n    <p>Khóa học Coder Nhí Win 10 — 63 bài</p>\n  </header>\n\n  <div class=\"wrap\">\n    <div class=\"card\">\n      <h2>Em đã học được gì</h2>\n      <div class=\"row\">\n        <div class=\"mini\">🖥️ Windows 10</div>\n        <div class=\"mini\">📁 Tệp & thư mục</div>\n        <div class=\"mini\">🌐 Internet an toàn</div>\n        <div class=\"mini\">💻 HTML/CSS/JS</div>\n        <div class=\"mini\">🎮 Làm game</div>\n      </div>\n    </div>\n\n    <div class=\"card\">\n      <h2>Thử sản phẩm của em</h2>\n      <button onclick=\"document.getElementById('kq').innerText='Cảm ơn bạn đã trải nghiệm sản phẩm của mình!'\">Bấm để thử</button>\n      <div id=\"kq\"></div>\n    </div>\n  </div>\n</body>\n</html>",
        session1: `
            <h4>1. Chọn đề tài tốt nghiệp</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Hướng</th><th>Ví dụ</th><th>Phù hợp khi</th></tr></thead>
                    <tbody>
                        <tr><td>Game nhỏ</td><td>Hứng sao, rắn săn mồi, đoán số</td><td>Em thích luật chơi và điểm số</td></tr>
                        <tr><td>Ứng dụng tiện ích</td><td>Tính tiền, thời gian biểu, sổ đọc sách</td><td>Em thích giải việc thật</td></tr>
                        <tr><td>Trang giới thiệu</td><td>Trang cá nhân, trang lớp, trang câu lạc bộ</td><td>Em thích trình bày, thiết kế</td></tr>
                        <tr><td>Công cụ học tập</td><td>Flashcard từ vựng, trắc nghiệm nhanh</td><td>Em thích ôn bài</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="note-box">💡 <strong>Chọn đề tài em làm được trong 3–5 buổi.</strong> Sản phẩm nhỏ hoàn chỉnh luôn tốt hơn sản phẩm lớn còn dở dang.</div>

            <h4>2. Bộ tiêu chí chấm sản phẩm</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Tiêu chí</th><th>Điểm</th><th>Đạt khi</th></tr></thead>
                    <tbody>
                        <tr><td>Hoạt động đúng</td><td>40</td><td>Làm được việc đã mô tả</td></tr>
                        <tr><td>Giao diện</td><td>20</td><td>Chữ rõ, bố cục gọn, không tràn</td></tr>
                        <tr><td>Tương tác</td><td>20</td><td>Có phản hồi, có kiểm tra dữ liệu</td></tr>
                        <tr><td>Kiểm thử</td><td>10</td><td>Có bảng kiểm thử, không lỗi Console</td></tr>
                        <tr><td>Thuyết trình</td><td>10</td><td>Giải thích được cách làm</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session2: `
            <h4>1. Kế hoạch 5 giai đoạn</h4>
            <div class="step-list">
                <div class="step"><span class="num">1</span><div><strong>Mô tả (30 phút):</strong> viết mục đích, người dùng, 3–5 tính năng, không code.</div></div>
                <div class="step"><span class="num">2</span><div><strong>Dựng khung (1 buổi):</strong> HTML đủ nội dung, CSS cơ bản, chưa cần đẹp.</div></div>
                <div class="step"><span class="num">3</span><div><strong>Làm tính năng (1–2 buổi):</strong> từng tính năng một, xong cái nào chạy cái đó.</div></div>
                <div class="step"><span class="num">4</span><div><strong>Kiểm thử & sửa (1 buổi):</strong> bảng kiểm thử, nhờ 1 bạn dùng thử.</div></div>
                <div class="step"><span class="num">5</span><div><strong>Thuyết trình (30 phút):</strong> 5 slide hoặc 5 câu nói.</div></div>
            </div>

            <h4>2. Cấu trúc bài thuyết trình 5 phần</h4>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Phần</th><th>Nội dung</th><th>Thời lượng</th></tr></thead>
                    <tbody>
                        <tr><td>1. Vấn đề</td><td>Em muốn giải quyết việc gì?</td><td>30 giây</td></tr>
                        <tr><td>2. Ý tưởng</td><td>Sản phẩm làm gì, cho ai?</td><td>30 giây</td></tr>
                        <tr><td>3. Demo</td><td>Chạy thử 2–3 tính năng chính</td><td>2 phút</td></tr>
                        <tr><td>4. Cách làm</td><td>Công nghệ gì, khó khăn gì, sửa thế nào?</td><td>1 phút</td></tr>
                        <tr><td>5. Bài học</td><td>Em học được gì, làm gì tiếp?</td><td>30 giây</td></tr>
                    </tbody>
                </table>
            </div>
        `,
        session3: `
            <h4>1. Bàn giao sản phẩm gọn gàng</h4>
            <div class="code-box"><pre>SanPhamTotNghiep/
  index.html        ← sản phẩm chính
  style.css
  script.js
  images/
  README.txt        ← mô tả + cách chạy + tác giả</pre></div>
            <div class="table-scroll">
                <table class="lesson-table">
                    <thead><tr><th>Trong README.txt nên có</th><th>Ví dụ</th></tr></thead>
                    <tbody>
                        <tr><td>Tên sản phẩm</td><td>Hứng Sao — game 2D</td></tr>
                        <tr><td>Tác giả, lớp</td><td>Bảo An, lớp 5A</td></tr>
                        <tr><td>Cách chạy</td><td>Mở index.html bằng Edge</td></tr>
                        <tr><td>Cách chơi</td><td>Phím ← →, hứng 10 sao để lên cấp</td></tr>
                        <tr><td>Đã kiểm thử</td><td>5 trường hợp, không lỗi Console</td></tr>
                    </tbody>
                </table>
            </div>

            <h4>2. Lộ trình tiếp theo sau khóa học</h4>
            <div class="rich-grid">
                <div class="rich-card"><strong>🌱 Học sâu hơn</strong><p>Python, hoặc JavaScript nâng cao (mảng, hàm, object).</p></div>
                <div class="rich-card"><strong>🛠️ Làm thêm sản phẩm</strong><p>Mỗi tháng một sản phẩm nhỏ — quan trọng là hoàn chỉnh.</p></div>
                <div class="rich-card"><strong>🤝 Tham gia cộng đồng</strong><p>Scratch, GitHub: đọc mã, báo lỗi, dịch tài liệu.</p></div>
            </div>
            <div class="ok-box">✅ <strong>Bài học cốt lõi:</strong> Sau 63 bài, em không chỉ biết dùng máy tính — em biết <strong>tạo ra sản phẩm</strong> từ ý tưởng đến bàn giao. Đó là điểm khác biệt giữa người dùng và nhà sáng tạo.</div>
        `,
        tasks: [
            { id: "t63_1", text: "Viết bản mô tả dự án 5 dòng: mục đích, người dùng, 3 tính năng chính." },
            { id: "t63_2", text: "Xây sản phẩm hoàn chỉnh: HTML + CSS + JS, có kiểm tra dữ liệu và chạy không lỗi Console." },
            { id: "t63_3", text: "Viết README.txt và thuyết trình 5 phần trước lớp hoặc trước bố mẹ." }
        ],
        quiz: [
            { q: "Nên chọn đề tài tốt nghiệp thế nào?", options: ["A. Vừa sức, làm xong trong 3–5 buổi", "B. Càng lớn càng tốt", "C. Giống game nổi tiếng", "D. Nhiều tính năng nhất"], ans: 0, exp: "Sản phẩm nhỏ hoàn chỉnh tốt hơn lớn dở dang." },
            { q: "Giai đoạn đầu tiên của dự án?", options: ["A. Mô tả mục đích và tính năng, chưa code", "B. Viết CSS ngay", "C. Cài phần mềm", "D. Kiểm thử"], ans: 0, exp: "Mô tả trước khi code." },
            { q: "Tiêu chí chiếm điểm cao nhất?", options: ["A. Hoạt động đúng", "B. Giao diện đẹp", "C. Nhiều hiệu ứng", "D. Tên hay"], ans: 0, exp: "Sản phẩm phải làm được việc đã mô tả." },
            { q: "README.txt nên có gì?", options: ["A. Tên, tác giả, cách chạy, cách dùng", "B. Mã nguồn đầy đủ", "C. Ảnh chụp màn hình", "D. Danh sách bạn bè"], ans: 0, exp: "README giúp người khác dùng sản phẩm." },
            { q: "Bài thuyết trình gồm mấy phần?", options: ["A. 5: vấn đề, ý tưởng, demo, cách làm, bài học", "B. 2", "C. 3", "D. 10"], ans: 0, exp: "Năm phần cho bài nói ngắn gọn." },
            { q: "Khi demo nên làm gì?", options: ["A. Chạy 2–3 tính năng chính đã kiểm thử", "B. Thử tính năng chưa xong", "C. Đọc mã nguồn", "D. Không demo"], ans: 0, exp: "Chỉ demo phần đã chắc chắn hoạt động." },
            { q: "Sau khóa học nên làm gì?", options: ["A. Làm thêm sản phẩm nhỏ mỗi tháng", "B. Dừng học", "C. Chỉ chơi game", "D. Xóa toàn bộ sản phẩm"], ans: 0, exp: "Thực hành đều là cách tiến bộ." },
            { q: "Điểm khác biệt lớn nhất sau khóa học?", options: ["A. Biết tạo ra sản phẩm, không chỉ dùng máy", "B. Biết cài Windows", "C. Biết đổi hình nền", "D. Biết gõ nhanh"], ans: 0, exp: "Từ người dùng thành nhà sáng tạo." },
            { q: "Bước cuối cùng của dự án tốt nghiệp?", options: ["A. Viết README và thuyết trình", "B. Xóa mã nguồn", "C. Đổi tên tệp", "D. Cài lại máy"], ans: 0, exp: "Đáp án đúng là A." },
            { q: "Vì sao nên làm sản phẩm nhỏ mỗi tháng?", options: ["A. Thực hành đều giúp tiến bộ nhanh", "B. Để có nhiều tệp", "C. Để khoe", "D. Không có lý do"], ans: 0, exp: "Đáp án đúng là A." }
        ]
    }
};
