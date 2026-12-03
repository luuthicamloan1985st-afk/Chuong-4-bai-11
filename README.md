# Giáo án Toán 10 – Bài 11: Tích vô hướng của hai vectơ (song ngữ Việt – Anh)

Web tĩnh (không cần server), chạy trực tiếp trên GitHub Pages.

## Cấu trúc
```
index.html          giao diện (khung HTML)
css/style.css       kiểu giao diện
js/config.js        CẤU HÌNH (liên kết Google Sheets nhận điểm)  <- thầy/cô chỉ cần sửa file này
js/constants.js     mã năng lực số, từ điển phiên âm
js/data-bai11.js    NỘI DUNG BÀI 11 (giáo án, từ vựng, câu hỏi, hoạt động)
js/app.js           giáo án, trình chiếu, trò chơi, xuất Word/HTML
js/exams-data.js    đề bài tập gốc của Bài 11
js/exams.js         sinh đề ngẫu nhiên, làm bài, chấm điểm
js/exam-guard.js    chế độ toàn màn hình khi học sinh làm bài
assets/             hình minh họa Bài 11
```

## Đưa lên GitHub Pages
1. Tạo repository mới (Public) trên github.com.
2. Upload TOÀN BỘ nội dung thư mục này (index.html phải nằm ở gốc repo, nhớ cả `.nojekyll`).
3. Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, thư mục `/ (root)` → Save.
4. Sau 1–2 phút, web chạy tại `https://<tên-github>.github.io/<tên-repo>/`.
5. Link giao bài cho học sinh: `https://<tên-github>.github.io/<tên-repo>/?mode=student&exam=de-bai-11#giao-bai-tap`
   (cũng có sẵn mã QR trong tab "Giao bài tập").

   

## Nhận điểm học sinh về Google Sheets
1. Mở web → tab *Giao bài tập* → bấm **Sao chép mã Google Apps Script**.
2. Tạo Google Sheet mới → Tiện ích mở rộng → Apps Script → dán mã → Triển khai → *Ứng dụng web*,
   "Người có quyền truy cập: Bất kỳ ai" → sao chép URL (kết thúc bằng `/exec`).
3. Dán URL vào `js/config.js` (`gsheetsWebhookUrl`), commit lại. Học sinh nộp bài là điểm về Sheet.
