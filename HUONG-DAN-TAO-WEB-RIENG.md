# Hướng dẫn tạo web riêng phục vụ giảng dạy (giao diện như file này)

## Cấp 1 – Dùng lại chính mã này, thêm bài mới (không cần lập trình nhiều)
Mỗi bài học là MỘT đối tượng trong mảng `lessons` của `js/data-bai11.js` (nên đổi tên file thành `data.js`).
Cách nhanh nhất:
1. Mở `js/data-bai11.js`, copy nguyên đối tượng bài 11 làm mẫu.
2. Gửi mẫu đó + nội dung SGK của bài mới cho Claude, nhờ: "Viết đối tượng bài mới theo đúng cấu trúc này
   (id, grade, chapterVi/En, titleVi/En, knowledgeVi/En, activities, vocab, questions...)".
3. Dán đối tượng mới vào mảng `lessons` (nhớ dấu phẩy giữa các bài), đổi `id` (vd `"bai-12"`), `grade`.
4. Đề bài tập: copy một đối tượng trong `js/exams-data.js`, đổi `id`, `lessonId`, nội dung câu hỏi.
5. Commit lên GitHub → web tự cập nhật. Sau khi sửa dữ liệu, tăng số phiên bản khóa lưu trữ
   (`math_edu_portal_v29` → `v30`, `math_exams_v7` → `v8`) để trình duyệt cũ nạp dữ liệu mới.

Mẹo: nút "+ Thêm bài học mới" trong web chỉ lưu trong trình duyệt của riêng thầy/cô, KHÔNG lên GitHub.
Muốn bài tồn tại cho mọi người, phải đưa vào file dữ liệu.

## Cấp 2 – Làm bản "chuẩn" hơn (khi muốn mở rộng nhiều bài, nhiều lớp)
- Công cụ: Node.js + Vite + Tailwind CSS (cài thật, thay cho Tailwind CDN) + KaTeX qua npm.
- Tách mỗi bài thành 1 file JSON: `data/lop10/bai-11.json`; web tự đọc danh sách bài.
- Lợi ích: tải nhanh, chạy được khi mất mạng, dễ quản lý hàng chục bài.
- Cách bắt đầu: `npm create vite@latest giao-an-toan` → `npm i katex jszip tailwindcss` → chuyển
  `css/style.css`, `js/*.js` sang `src/`. Triển khai bằng GitHub Actions lên Pages (Vite có mẫu sẵn).

## Cấp 3 – Có đăng nhập, lưu điểm thật, quản lý lớp
- Dùng **Supabase** hoặc **Firebase** (có gói miễn phí): bảng `students`, `submissions`, `exams`.
- Chấm điểm và giữ đáp án ở phía server (hàm Edge Function) để học sinh không xem được đáp án trong mã nguồn.
- Giáo viên đăng nhập xem bảng điểm theo lớp thay cho Google Sheets.

## Tên miền riêng (tùy chọn)
Mua tên miền (~250k–400k/năm) → Settings → Pages → Custom domain → trỏ CNAME về `<tên-github>.github.io`.
