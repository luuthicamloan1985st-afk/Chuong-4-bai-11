# Hướng dẫn xem điểm học sinh và xuất Excel

Có **2 cách**. Cách 1 luôn dùng được. Cách 2 xem ngay trong web (cần làm một lần bước thiết lập).

---

## Cách 1 – Xem trực tiếp trong Google Sheets (đơn giản nhất)

Khi học sinh nộp bài, mỗi lượt nộp là một dòng trong bảng tính Google Sheets đã kết nối.

**Với mã Apps Script bản 2 (file `apps-script/Code.gs`)**, điểm được ghi vào trang tính riêng tên **`Bang diem`** (tự tạo, có dòng tiêu đề tô màu). Mỗi dòng gồm:

| Cột | Nội dung |
|---|---|
| A–D | Họ và tên, Lớp, Mã HS, Mã đề / Đề |
| **E** | **TỔNG ĐIỂM (/10)** (cột in đậm, tiêu đề tô vàng) |
| F, G, H | Điểm trắc nghiệm (/3), Điểm Đúng/Sai (/2), Điểm trả lời ngắn (/5) |
| I, J, K | Số câu đúng: TN (/12), Đ/S (/8 ý), TLN (/4) |
| L, M | Số lần thoát màn hình, Thời gian làm bài (phút) |
| N | Thời điểm nộp |

Tải Excel: menu **Tệp (File) → Tải xuống (Download) → Microsoft Excel (.xlsx)** (nhớ đang mở trang tính `Bang diem`).

> Dữ liệu cũ (từ bản mã trước) vẫn nằm nguyên ở trang tính đầu tiên, không bị xóa hay trộn lẫn.

---

## Cách 2 – Xem điểm cả lớp ngay trong web (tab "Giao bài tập")

Cách này cần **thay mã Apps Script bằng bản mới** (bản mới có thêm chức năng "trả điểm về web", được bảo vệ bằng một mã bí mật của giáo viên).

### Bước 1. Thay mã Apps Script

1. Mở bảng tính Google Sheets đang nhận điểm.
2. Menu **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Bấm vào ô mã, nhấn `Ctrl + A` (chọn hết), nhấn `Delete`.
4. Dán mã mới (**bản 2**: có Tổng điểm và điểm thành phần). Có 2 cách lấy mã mới:
   - Mở file **`apps-script/Code.gs`** trong repo GitHub (hoặc trong thư mục đã giải nén), sao chép toàn bộ nội dung.
   - Hoặc mở web → tab **Giao bài tập** (chế độ giáo viên) → bấm nút **Sao chép mã Google Apps Script**.
5. **Đổi mã bí mật:** ở dòng đầu của mã có
   `var TEACHER_KEY = "DOI-MA-BI-MAT-O-DAY";`
   (Dán mã mới sẽ đưa mã này về mặc định, nên **phải đặt lại** dù trước đó thầy/cô đã đặt.) Hãy đổi nội dung trong ngoặc kép thành mã riêng của thầy/cô (ví dụ `Toan10-Loan-2026`). Mã này **chỉ thầy/cô biết**, dùng để xem điểm trên web. Không chia sẻ cho học sinh.
6. Bấm biểu tượng **Lưu** (hình đĩa mềm).

### Bước 2. Triển khai lại để mã mới có hiệu lực

**Nếu thầy/cô đã triển khai trước đó (đã có đường dẫn /exec):**
1. Góc trên bên phải bấm **Triển khai (Deploy) → Quản lý các bản triển khai (Manage deployments)**.
2. Bấm biểu tượng **bút chì** (Edit) ở bản triển khai đang dùng.
3. Mục **Phiên bản (Version)** chọn **Phiên bản mới (New version)**.
4. Kiểm tra: *Thực thi dưới tên* = **Tôi (Me)**; *Người có quyền truy cập* = **Bất kỳ ai (Anyone)**.
5. Bấm **Triển khai (Deploy)**. Đường dẫn /exec **giữ nguyên**, không cần sửa `config.js`.

**Nếu chưa triển khai bao giờ:**
1. **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)** → biểu tượng bánh răng → **Ứng dụng web (Web app)**.
2. *Thực thi dưới tên* = **Tôi**; *Người có quyền truy cập* = **Bất kỳ ai**. Bấm **Triển khai**.
3. Cấp quyền khi Google hỏi (nếu hiện "Google chưa xác minh ứng dụng": **Nâng cao → Đi tới … → Cho phép**).
4. Sao chép **URL ứng dụng web** (kết thúc bằng `/exec`) và dán vào file **`js/config.js`** trên GitHub:
   `gsheetsWebhookUrl: "https://script.google.com/macros/s/XXXX/exec"` rồi **Commit changes**.

### Bước 3. Xem điểm trong web

1. Mở web của thầy/cô (không dùng link học sinh `?mode=student`), bấm `Ctrl + F5`.
2. Vào tab **Giao bài tập**, cuộn đến khung **"Xem điểm của TẤT CẢ học sinh (đọc từ Google Sheets)"**.
3. Nhập **mã giáo viên** (đúng mã đã đặt ở `TEACHER_KEY`) → bấm **☁ Tải điểm từ Google Sheets**.
4. Bảng hiện đầy đủ họ tên, lớp, mã HS, điểm, thời gian; dòng trên cùng hiện **Điểm trung bình – Cao nhất – Thấp nhất**. Có ô tìm kiếm để lọc theo tên/lớp.
5. Bấm **📗 Tải Excel (.xlsx)** để tải file Excel (hoặc **Xuất CSV**). Mỗi lần bấm "Tải điểm" sẽ lấy dữ liệu mới nhất.

Trình duyệt sẽ nhớ mã giáo viên trên máy của thầy/cô. Nếu muốn xóa, bấm **Xem điểm trên máy này** hoặc xóa dữ liệu trình duyệt.

---

## Kiểm tra kết nối bằng một nút bấm (khuyên dùng)

Trong tab **Giao bài tập** (chế độ giáo viên), khung "Xem điểm của TẤT CẢ học sinh" có nút vàng **🔌 Kiểm tra kết nối Google Sheets**. Nhập mã giáo viên rồi bấm nút; web tự kiểm tra từng bước và báo kết quả:

| Dòng báo | Ý nghĩa |
|---|---|
| ✔ Đường dẫn đúng định dạng | `js/config.js` đã có đường dẫn dạng `.../exec` |
| ✔ Apps Script đang chạy và truy cập được từ web | Quyền truy cập "Bất kỳ ai" đã đúng |
| ✔ Mã giáo viên đúng. Đọc được N lượt nộp | Mã Apps Script là **bản mới** và mã giáo viên khớp |
| ✔ **KẾT NỐI HOÀN CHỈNH** | Web gửi được 1 dòng thử vào Google Sheets và đọc lại được. Có thể xóa dòng "KIEM TRA KET NOI" trong bảng tính |
| ✘ Mã Apps Script là BẢN CŨ | Cần thay mã bằng `apps-script/Code.gs` rồi Triển khai → Phiên bản mới |
| ✘ Đường dẫn trả về trang đăng nhập | Quyền truy cập chưa là **Bất kỳ ai** |
| ✘ Không kết nối được | Đường dẫn sai/chép thiếu, hoặc chưa triển khai |

Nút này gửi **1 dòng thử** (có hỏi xác nhận trước khi gửi).

## Kiểm thử một lần cho chắc

1. Mở link học sinh `https://<tên>.github.io/<repo>/?mode=student&exam=de-bai-11#giao-bai-tap`.
2. Nhập tên, lớp bất kỳ → làm vài câu → bấm **Nộp bài**.
3. Sau vài giây, mở Google Sheets: phải có một dòng mới. Rồi vào web giáo viên bấm "Tải điểm" để thấy dòng đó.

## Nếu có lỗi

| Hiện tượng | Cách xử lý |
|---|---|
| Web báo "Sai mã giáo viên" | Mã nhập khác với `TEACHER_KEY` trong Apps Script (phân biệt hoa/thường), hoặc quên bấm **Triển khai → Phiên bản mới** sau khi đổi mã |
| Báo "chưa đổi TEACHER_KEY" | Vẫn còn mã mặc định `DOI-MA-BI-MAT-O-DAY` |
| Báo "Chưa có đường dẫn Google Sheets" | Chưa dán đường dẫn `/exec` vào `js/config.js` (hoặc chưa Commit) |
| Học sinh nộp nhưng Google Sheets không có dòng mới | Quyền truy cập chưa là **Bất kỳ ai**; đường dẫn không kết thúc bằng `/exec`; hoặc học sinh dùng trang cũ (cần `Ctrl + F5`) |
| "Không tải được" nhưng Sheets có dữ liệu | Chưa triển khai **phiên bản mới** của mã; thử mở đường dẫn /exec trên trình duyệt, phải thấy chữ "Webhook đang hoạt động" |
| Sheets chỉ có thống kê đúng/sai, không thấy tổng điểm | Đang dùng mã Apps Script bản cũ (không có dòng tiêu đề, cột điểm không có tên). Thay bằng bản 2, triển khai **Phiên bản mới**, rồi mở trang tính **`Bang diem`** (cột E = TỔNG ĐIỂM) |
| Tên có dấu bị lỗi trong Excel khi mở CSV | Dùng **Tải Excel (.xlsx)** thay cho CSV |

## Lưu ý an toàn

- Chỉ người có **mã giáo viên** mới đọc được bảng điểm qua web. Đường dẫn /exec lộ công khai nhưng không đọc được dữ liệu nếu thiếu mã.
- Ai biết đường dẫn /exec vẫn có thể *gửi* điểm giả. Với bài luyện tập thì chấp nhận được; với bài kiểm tra có trọng số cao, hãy đối chiếu thêm với bài làm của học sinh.
- Tên bắt đầu bằng `=`, `+`, `-`, `@` được tự động chặn để không chạy công thức trong Excel/Sheets.
