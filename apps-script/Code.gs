// ===== NHẬN ĐIỂM & XEM ĐIỂM HỌC SINH – Toán 10, Bài 11 =====
// BƯỚC 1: ĐỔI mã bí mật dưới đây thành mã riêng của thầy/cô (chỉ thầy/cô biết).
//         Mã này dùng để XEM bảng điểm trên web. Học sinh không cần biết mã.
var TEACHER_KEY = "DOI-MA-BI-MAT-O-DAY";

var HEADER = ["Họ và tên", "Lớp", "Mã HS", "Đề", "Điểm", "Chi tiết", "Thời gian nộp"];

function sheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
}

// Chặn công thức độc hại (ô bắt đầu bằng = + - @)
function safe_(v) {
  var s = String(v === undefined || v === null ? "" : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Học sinh nộp bài -> ghi 1 dòng vào bảng tính
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var sh = sheet_();
    if (sh.getLastRow() === 0) sh.appendRow(HEADER);
    var d = JSON.parse(e.postData.contents);
    var row = sh.getLastRow() + 1;
    sh.getRange(row, 1, 1, 4).setNumberFormat("@");   // giữ nguyên dạng chữ
    sh.getRange(row, 6, 1, 2).setNumberFormat("@");
    sh.getRange(row, 1, 1, 7).setValues([[
      safe_(d.name), safe_(d.stuClass), safe_(d.stuCode), safe_(d.examTitle),
      Number(d.score), safe_(d.detail), safe_(d.time)
    ]]);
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
  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    if (i === 0 && r[0] === HEADER[0]) continue;
    if (!r[0] && !r[3]) continue;
    rows.push({
      name: r[0], stuClass: r[1], stuCode: r[2], examTitle: r[3],
      score: parseFloat(String(r[4]).replace(",", ".")) || 0,
      detail: r[5], time: r[6]
    });
  }
  return json_({ ok: true, rows: rows });
}
