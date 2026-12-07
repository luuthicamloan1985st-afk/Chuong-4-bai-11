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
apps-script/Code.gs mã Google Apps Script nhận điểm + trả điểm về web
HUONG-DAN-XEM-DIEM.md  hướng dẫn xem điểm và xuất Excel
```

## Đưa lên GitHub Pages
1. Tạo repository mới (Public) trên github.com.
2. Upload TOÀN BỘ nội dung thư mục này (index.html phải nằm ở gốc repo, nhớ cả `.nojekyll`).
3. Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, thư mục `/ (root)` → Save.
4. Sau 1–2 phút, web chạy tại `https://<tên-github>.github.io/<tên-repo>/`.
5. Link giao bài cho học sinh: `https://<tên-github>.github.io/<tên-repo>/?mode=student&exam=de-bai-11#giao-bai-tap`
   (cũng có sẵn mã QR trong tab "Giao bài tập").

## Nhận và xem điểm học sinh
Xem hướng dẫn chi tiết trong **HUONG-DAN-XEM-DIEM.md** (nhận điểm vào Google Sheets, xem cả lớp ngay trong web, nút kiểm tra kết nối, tải Excel).
