// ===== NHẬN & XEM ĐIỂM HỌC SINH – Toán 10, Bài 11 (phiên bản 2: có TỔNG ĐIỂM + điểm thành phần) =====
// BƯỚC 1: ĐỔI mã bí mật dưới đây thành mã riêng của thầy/cô (chỉ thầy/cô biết).
//         Mã này dùng để XEM bảng điểm trên web. Học sinh không cần biết mã.
var TEACHER_KEY = "DOI-MA-BI-MAT-O-DAY";

// Điểm được ghi vào trang tính riêng tên "Bang diem" (tự tạo). Dữ liệu cũ ở các trang khác không bị ảnh hưởng.
var SHEET_NAME = "Bang diem";
var HEADER = [
  "Họ và tên", "Lớp", "Mã HS", "Mã đề / Đề",
  "TỔNG ĐIỂM (/10)", "Điểm trắc nghiệm (/3)", "Điểm Đúng/Sai (/2)", "Điểm trả lời ngắn (/5)",
  "Đúng TN (/12)", "Đúng Đ/S (/8 ý)", "Đúng TLN (/4)",
  "Thoát màn hình (lần)", "Thời gian làm (phút)", "Nộp lúc"
];

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADER.length).setValues([HEADER]).setFontWeight("bold").setBackground("#dbeafe").setWrap(true);
    sh.getRange(1, 5).setBackground("#fde68a");
    sh.setFrozenRows(1);
  }
  return sh;
}

// Chặn công thức độc hại (ô bắt đầu bằng = + - @)
function safe_(v) {
  var s = String(v === undefined || v === null ? "" : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function num_(v) {
  var n = parseFloat(String(v === undefined || v === null ? "" : v).replace(",", "."));
  return isFinite(n) ? n : 0;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Học sinh nộp bài -> ghi 1 dòng vào bảng tính
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var d = JSON.parse(e.postData.contents);
    var sh = sheet_();
    var row = sh.getLastRow() + 1;
    var total = d.total !== undefined ? num_(d.total) : num_(d.score);   // tương thích bản web cũ (chỉ có "score")
    var minutes = Math.round(num_(d.durationSec) / 6) / 10;
    sh.getRange(row, 1, 1, 4).setNumberFormat("@");
    sh.getRange(row, 14).setNumberFormat("@");
    sh.getRange(row, 1, 1, HEADER.length).setValues([[
      safe_(d.name), safe_(d.stuClass), safe_(d.stuCode), safe_(d.examTitle),
      total, num_(d.ptMC), num_(d.ptTF), num_(d.ptSA),
      num_(d.mcCorrect), num_(d.tfCorrect), num_(d.saCorrect),
      num_(d.violations), minutes, safe_(d.time)
    ]]);
    sh.getRange(row, 5).setNumberFormat("0.00").setFontWeight("bold");
    sh.getRange(row, 6, 1, 3).setNumberFormat("0.00");
    return ContentService.createTextOutput("OK");
  } finally {
    lock.releaseLock();
  }
}

// Giáo viên bấm "Tải điểm" trên web -> trả danh sách điểm (cần đúng TEACHER_KEY)
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action !== "list") return ContentService.createTextOutput("Webhook đang hoạt động.");
  if (TEACHER_KEY === "DOI-MA-BI-MAT-O-DAY") {
    return json_({ ok: false, error: "Thầy/cô chưa đổi TEACHER_KEY trong Apps Script." });
  }
  if (!p.key || p.key !== TEACHER_KEY) {
    return json_({ ok: false, error: "Sai mã giáo viên." });
  }
  var values = sheet_().getDataRange().getDisplayValues();
  var rows = [];
  for (var i = 1; i < values.length; i++) {          // dòng 1 là tiêu đề
    var r = values[i];
    if (!r[0] && !r[3]) continue;
    var o = {
      name: r[0], stuClass: r[1], stuCode: r[2], examTitle: r[3],
      score: num_(r[4]), ptMC: num_(r[5]), ptTF: num_(r[6]), ptSA: num_(r[7]),
      mcCorrect: num_(r[8]), tfCorrect: num_(r[9]), saCorrect: num_(r[10]),
      violations: num_(r[11]), durationMin: num_(r[12]), time: r[13]
    };
    o.detail = "Tổng " + o.score.toFixed(2) + "/10 · TN " + o.mcCorrect + "/12 (" + o.ptMC.toFixed(2) + "đ) · Đ/S " +
      o.tfCorrect + "/8 (" + o.ptTF.toFixed(2) + "đ) · TLN " + o.saCorrect + "/4 (" + o.ptSA.toFixed(2) + "đ) · Thoát màn: " +
      o.violations + " · " + o.durationMin + " phút";
    rows.push(o);
  }
  return json_({ ok: true, rows: rows });
}
