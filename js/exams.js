let examState = JSON.parse(localStorage.getItem("math_exams_v9")) || {
  exams: DEFAULT_EXAMS,
  currentExamId: "de-bai-11",
  submissions: []
};
let showAllSolutionsMode = false;

function saveExamState() {
  localStorage.setItem("math_exams_v9", JSON.stringify(examState));
}

function getCurrentExam() {
  return examState.exams.find(e => e.id === examState.currentExamId) || examState.exams[0];
}

function openAssignTab() {
  switchMainTab("assignment");
}

function selectExam(id) {
  examState.currentExamId = id;
  activeGeneratedExam = null;
  saveExamState();
  document.getElementById("exam-grading-result").classList.add("hidden");
  renderAssignmentTab();
}

function toggleAllAssignmentSolutions() {
  showAllSolutionsMode = !showAllSolutionsMode;
  const btn = document.getElementById("btn-toggle-all-sol");
  if (btn) {
    btn.innerHTML = showAllSolutionsMode ? "&#128065; Ẩn đáp án chi tiết" : "&#128161; Hiện tất cả đáp án chi tiết";
  }
  renderAssignmentTab();
}

function printExamAndSolutions() {
  showAllSolutionsMode = true;
  renderAssignmentTab();
  setTimeout(() => window.print(), 300);
}

// ==================== BỘ TỰ SINH ĐỀ MỚI HOÀN TOÀN (THAY ĐỔI SỐ LIỆU, TỌA ĐỘ, TỈ SỐ CHO MỌI CÂU HỎI) ====================
let activeGeneratedExam = null;
let activeVariantCode = "MĐ-101";
let lastIdentityKey = "";

function seededRng(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return function() {
    h += 0x6D2B79F5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function randNonZero(rng, min, max) {
  let v = 0;
  while (v === 0) v = randInt(rng, min, max);
  return v;
}

function pickOne(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = b; b = a % b; a = t; }
  return a || 1;
}

function fmtFrac(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  if (den === 1) return `${num}`;
  return num < 0 ? `-\\frac{${-num}}{${den}}` : `\\frac{${num}}{${den}}`;
}

function shuffleWithRng(arr, rng) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqOpt(txt, seen) {
  let t = String(txt), g = 0;
  while (seen.has(t) && g < 40) {
    const mm = t.match(/^\$(m = )?(-?\d+)\$$/);
    if (!mm) break;
    g++;
    t = "$" + (mm[1] || "") + (Number(mm[2]) + g) + "$";
  }
  seen.add(t);
  return t;
}

function makeMcQ(level, vi, en, correctVi, correctEn, wrongsVi, wrongsEn, expVi, expEn, rng) {
  // Bảo đảm 4 phương án khác nhau (tránh trùng đáp án đúng)
  const seen = new Set([String(correctVi)]);
  const wv = [], we = [];
  for (let i = 0; i < 3; i++) {
    const nv = uniqOpt(wrongsVi[i], seen);
    wv.push(nv);
    we.push(wrongsEn[i] === wrongsVi[i] ? nv : wrongsEn[i]);
  }
  const packed = [
    { vi: correctVi, en: correctEn, ok: true },
    { vi: wv[0], en: we[0], ok: false },
    { vi: wv[1], en: we[1], ok: false },
    { vi: wv[2], en: we[2], ok: false }
  ];
  const sh = shuffleWithRng(packed, rng);
  return {
    level,
    vi,
    en,
    optionsVi: sh.map(x => x.vi),
    optionsEn: sh.map(x => x.en),
    answer: sh.findIndex(x => x.ok),
    expVi,
    expEn
  };
}

function generateDynamicBai9Exam(baseExam, rng) {
  // Purely Bài 9 (Tích của một vectơ với một số): hướng, độ dài, cùng phương, phân tích vectơ, cân bằng lực
  const kNeg = randInt(rng, -7, -2);
  const kPos = randInt(rng, 2, 7);
  const c1 = randInt(rng, 2, 5);
  const c2 = randInt(rng, 2, 5);
  const r1 = randInt(rng, 2, 5);
  const pRatio = randInt(rng, 2, 5);
  const sumM = randInt(rng, 3, 6);
  const f1Val = pickOne(rng, [10, 20, 30, 40, 60]);

  // Notice: c1*(a + c2*b) - c1*(a - c2*b) = 2*c1*c2*b! Always clean!
  const cleanB = 2 * c1 * c2;

  const mc12 = [
    makeMcQ("NB",
      `Cho vectơ $\\overrightarrow{a} \\ne \\overrightarrow{0}$ và số thực $k = ${kNeg}$. Khẳng định nào sau đây đúng về vectơ $${kNeg}\\overrightarrow{a}$?`,
      `Given a nonzero vector $\\overrightarrow{a}$ and $k = ${kNeg}$. Which statement is true about $${kNeg}\\overrightarrow{a}$?`,
      `Ngược hướng với $\\overrightarrow{a}$ và có độ dài bằng $${-kNeg}|\\overrightarrow{a}|$`,
      `Opposite direction to $\\overrightarrow{a}$ with magnitude $${-kNeg}|\\overrightarrow{a}|$`,
      [
        `Cùng hướng với $\\overrightarrow{a}$ và có độ dài bằng $${-kNeg}|\\overrightarrow{a}|$`,
        `Ngược hướng với $\\overrightarrow{a}$ và có độ dài bằng $${kNeg}|\\overrightarrow{a}|$`,
        `Cùng hướng với $\\overrightarrow{a}$ và có độ dài bằng $${kNeg}|\\overrightarrow{a}|$`
      ],
      [
        `Same direction as $\\overrightarrow{a}$ with magnitude $${-kNeg}|\\overrightarrow{a}|$`,
        `Opposite direction to $\\overrightarrow{a}$ with magnitude $${kNeg}|\\overrightarrow{a}|$`,
        `Same direction as $\\overrightarrow{a}$ with magnitude $${kNeg}|\\overrightarrow{a}|$`
      ],
      `Vì $k = ${kNeg} < 0$ nên $${kNeg}\\overrightarrow{a}$ ngược hướng với $\\overrightarrow{a}$ và $|${kNeg}\\overrightarrow{a}| = ${-kNeg}|\\overrightarrow{a}|$.`,
      `Since $k = ${kNeg} < 0$, $${kNeg}\\overrightarrow{a}$ is opposite to $\\overrightarrow{a}$ with magnitude $${-kNeg}|\\overrightarrow{a}|$.`,
      rng
    ),
    makeMcQ("NB",
      `Cho điểm $M$ nằm trên đoạn thẳng $AB$ sao cho $AM = ${kPos}MB$. Đẳng thức vectơ nào sau đây đúng?`,
      `Point $M$ lies on segment $AB$ such that $AM = ${kPos}MB$. Which vector identity holds?`,
      `$\\overrightarrow{AM} = -${kPos}\\overrightarrow{BM}$`,
      `$\\overrightarrow{AM} = -${kPos}\\overrightarrow{BM}$`,
      [
        `$\\overrightarrow{AM} = ${kPos}\\overrightarrow{BM}$`,
        `$\\overrightarrow{AM} = \\frac{1}{${kPos}}\\overrightarrow{AB}$`,
        `$\\overrightarrow{MA} = ${kPos}\\overrightarrow{MB}$`
      ],
      [
        `$\\overrightarrow{AM} = ${kPos}\\overrightarrow{BM}$`,
        `$\\overrightarrow{AM} = \\frac{1}{${kPos}}\\overrightarrow{AB}$`,
        `$\\overrightarrow{MA} = ${kPos}\\overrightarrow{MB}$`
      ],
      `Vì $M$ nằm giữa $A, B$ nên $\\overrightarrow{AM}$ và $\\overrightarrow{BM}$ ngược hướng, kết hợp $AM = ${kPos}MB \\Rightarrow \\overrightarrow{AM} = -${kPos}\\overrightarrow{BM}$.`,
      `Since $M$ lies between $A, B$, $\\overrightarrow{AM}$ and $\\overrightarrow{BM}$ have opposite directions with $AM = ${kPos}MB$.`,
      rng
    ),
    makeMcQ("NB",
      `Rút gọn biểu thức vectơ $\\overrightarrow{u} = ${c1}(\\overrightarrow{a} + ${c2}\\overrightarrow{b}) - ${c1}(\\overrightarrow{a} - ${c2}\\overrightarrow{b})$ ta được:`,
      `Simplify $\\overrightarrow{u} = ${c1}(\\overrightarrow{a} + ${c2}\\overrightarrow{b}) - ${c1}(\\overrightarrow{a} - ${c2}\\overrightarrow{b})$:`,
      `$${cleanB}\\overrightarrow{b}$`,
      `$${cleanB}\\overrightarrow{b}$`,
      [
        `$${c1 * c2}\\overrightarrow{b}$`,
        `$${2 * c1}\\overrightarrow{a} + ${cleanB}\\overrightarrow{b}$`,
        `$-${cleanB}\\overrightarrow{b}$`
      ],
      [
        `$${c1 * c2}\\overrightarrow{b}$`,
        `$${2 * c1}\\overrightarrow{a} + ${cleanB}\\overrightarrow{b}$`,
        `$-${cleanB}\\overrightarrow{b}$`
      ],
      `$\\overrightarrow{u} = ${c1}\\overrightarrow{a} + ${c1 * c2}\\overrightarrow{b} - ${c1}\\overrightarrow{a} + ${c1 * c2}\\overrightarrow{b} = ${cleanB}\\overrightarrow{b}$.`,
      `$\\overrightarrow{u} = ${c1}\\overrightarrow{a} + ${c1 * c2}\\overrightarrow{b} - ${c1}\\overrightarrow{a} + ${c1 * c2}\\overrightarrow{b} = ${cleanB}\\overrightarrow{b}$.`,
      rng
    ),
    makeMcQ("NB",
      `Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là trung điểm $BC$. Với điểm $O$ bất kì, đẳng thức nào đúng?`,
      `In $\\triangle ABC$ with centroid $G$ and midpoint $M$ of $BC$, for any point $O$, which holds?`,
      `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$`,
      `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$`,
      [
        `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OG}$`,
        `$\\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GM}$`,
        `$\\overrightarrow{GA} = 2\\overrightarrow{GM}$`
      ],
      [
        `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OG}$`,
        `$\\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GM}$`,
        `$\\overrightarrow{GA} = 2\\overrightarrow{GM}$`
      ],
      `Chèn điểm $G$ và dùng $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{0}$, ta được $3\\overrightarrow{OG}$.`,
      `Inserting $G$ gives $3\\overrightarrow{OG} + (\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}) = 3\\overrightarrow{OG}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho điểm $K$ thỏa mãn $\\overrightarrow{KA} + ${r1}\\overrightarrow{KB} = \\overrightarrow{0}$. Với điểm $O$ bất kì, biểu thị $\\overrightarrow{OK}$ theo $\\overrightarrow{OA}, \\overrightarrow{OB}$:`,
      `Point $K$ satisfies $\\overrightarrow{KA} + ${r1}\\overrightarrow{KB} = \\overrightarrow{0}$. Express $\\overrightarrow{OK}$ in terms of $\\overrightarrow{OA}, \\overrightarrow{OB}$:`,
      `$${fmtFrac(1, r1 + 1)}\\overrightarrow{OA} + ${fmtFrac(r1, r1 + 1)}\\overrightarrow{OB}$`,
      `$${fmtFrac(1, r1 + 1)}\\overrightarrow{OA} + ${fmtFrac(r1, r1 + 1)}\\overrightarrow{OB}$`,
      [
        `$${fmtFrac(r1, r1 + 1)}\\overrightarrow{OA} + ${fmtFrac(1, r1 + 1)}\\overrightarrow{OB}$`,
        `$${fmtFrac(1, r1 + 1)}\\overrightarrow{OA} - ${fmtFrac(r1, r1 + 1)}\\overrightarrow{OB}$`,
        `$\\frac{1}{${r1}}\\overrightarrow{OA} + \\frac{1}{${r1 + 1}}\\overrightarrow{OB}$`
      ],
      [
        `$${fmtFrac(r1, r1 + 1)}\\overrightarrow{OA} + ${fmtFrac(1, r1 + 1)}\\overrightarrow{OB}$`,
        `$${fmtFrac(1, r1 + 1)}\\overrightarrow{OA} - ${fmtFrac(r1, r1 + 1)}\\overrightarrow{OB}$`,
        `$\\frac{1}{${r1}}\\overrightarrow{OA} + \\frac{1}{${r1 + 1}}\\overrightarrow{OB}$`
      ],
      `$(\\overrightarrow{OA} - \\overrightarrow{OK}) + ${r1}(\\overrightarrow{OB} - \\overrightarrow{OK}) = \\overrightarrow{0} \\Leftrightarrow ${r1 + 1}\\overrightarrow{OK} = \\overrightarrow{OA} + ${r1}\\overrightarrow{OB}$.`,
      `$(\\overrightarrow{OA} - \\overrightarrow{OK}) + ${r1}(\\overrightarrow{OB} - \\overrightarrow{OK}) = \\overrightarrow{0} \\Rightarrow \\overrightarrow{OK} = ${fmtFrac(1, r1 + 1)}\\overrightarrow{OA} + ${fmtFrac(r1, r1 + 1)}\\overrightarrow{OB}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho hai điểm phân biệt $A$ và $B$. Điểm $M$ thỏa mãn $\\overrightarrow{MA} + ${pRatio}\\overrightarrow{MB} = \\overrightarrow{0}$. Vị trí điểm $M$ là:`,
      `Given two distinct points $A$ and $B$. Point $M$ satisfies $\\overrightarrow{MA} + ${pRatio}\\overrightarrow{MB} = \\overrightarrow{0}$. Locate $M$:`,
      `$M$ thuộc đoạn $AB$ sao cho $AM = ${fmtFrac(pRatio, pRatio + 1)}AB$`,
      `$M$ lies on segment $AB$ with $AM = ${fmtFrac(pRatio, pRatio + 1)}AB$`,
      [
        `$M$ thuộc đoạn $AB$ sao cho $AM = ${fmtFrac(1, pRatio + 1)}AB$`,
        `$M$ là trung điểm của đoạn thẳng $AB$`,
        `$M$ nằm ngoài đoạn $AB$ sao cho $AM = ${pRatio}AB$`
      ],
      [
        `$M$ lies on segment $AB$ with $AM = ${fmtFrac(1, pRatio + 1)}AB$`,
        `$M$ is the midpoint of segment $AB$`,
        `$M$ lies outside segment $AB$ with $AM = ${pRatio}AB$`
      ],
      `Từ $\\overrightarrow{MA} + ${pRatio}\\overrightarrow{MB} = \\overrightarrow{0} \\Rightarrow \\overrightarrow{MA} = -${pRatio}\\overrightarrow{MB}$, suy ra $M$ thuộc đoạn $AB$ và $AM = ${fmtFrac(pRatio, pRatio + 1)}AB$.`,
      `From $\\overrightarrow{MA} + ${pRatio}\\overrightarrow{MB} = \\overrightarrow{0}$, $M$ lies on segment $AB$ with $AM = ${fmtFrac(pRatio, pRatio + 1)}AB$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho hình bình hành $ABCD$, gọi $G$ là trọng tâm tam giác $BCD$. Biểu thị $\\overrightarrow{AG}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$:`,
      `In parallelogram $ABCD$, $G$ is the centroid of $\\triangle BCD$. Express $\\overrightarrow{AG}$ in terms of $\\overrightarrow{AB}, \\overrightarrow{AD}$:`,
      `$\\frac{2}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AD}$`,
      `$\\frac{2}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AD}$`,
      [
        `$\\frac{1}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AD}$`,
        `$\\frac{2}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AD}$`,
        `$\\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$`
      ],
      [
        `$\\frac{1}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AD}$`,
        `$\\frac{2}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AD}$`,
        `$\\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$`
      ],
      `$3\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 2\\overrightarrow{AB} + 2\\overrightarrow{AD} \\Rightarrow \\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AD}$.`,
      `$3\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 2\\overrightarrow{AB} + 2\\overrightarrow{AD} \\Rightarrow \\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AD}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho tứ giác $ABCD$ có $M, N$ lần lượt là trung điểm $AB, CD$ và $O$ là trung điểm $MN$. Đẳng thức nào sau đây đúng?`,
      `In quadrilateral $ABCD$, $M, N$ are midpoints of $AB, CD$, and $O$ is the midpoint of $MN$. Which holds?`,
      `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\overrightarrow{0}$`,
      `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\overrightarrow{0}$`,
      [
        `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 2\\overrightarrow{MN}$`,
        `$\\overrightarrow{OA} + \\overrightarrow{OC} = \\overrightarrow{OB} + \\overrightarrow{OD}$`,
        `$\\overrightarrow{OA} + \\overrightarrow{OB} = \\overrightarrow{OC} + \\overrightarrow{OD}$`
      ],
      [
        `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 2\\overrightarrow{MN}$`,
        `$\\overrightarrow{OA} + \\overrightarrow{OC} = \\overrightarrow{OB} + \\overrightarrow{OD}$`,
        `$\\overrightarrow{OA} + \\overrightarrow{OB} = \\overrightarrow{OC} + \\overrightarrow{OD}$`
      ],
      `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 2(\\overrightarrow{OM} + \\overrightarrow{ON}) = \\overrightarrow{0}$.`,
      `$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 2(\\overrightarrow{OM} + \\overrightarrow{ON}) = \\overrightarrow{0}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho $\\triangle ABC$ có trọng tâm $G$, đặt $\\overrightarrow{GA} = \\overrightarrow{a}, \\overrightarrow{GB} = \\overrightarrow{b}$. Biểu thị $\\overrightarrow{BC}$ theo $\\overrightarrow{a}, \\overrightarrow{b}$:`,
      `In $\\triangle ABC$ with centroid $G$, let $\\overrightarrow{GA} = \\overrightarrow{a}, \\overrightarrow{GB} = \\overrightarrow{b}$. Express $\\overrightarrow{BC}$:`,
      `$-\\overrightarrow{a} - 2\\overrightarrow{b}$`,
      `$-\\overrightarrow{a} - 2\\overrightarrow{b}$`,
      [
        `$\\overrightarrow{a} + 2\\overrightarrow{b}$`,
        `$-2\\overrightarrow{a} - \\overrightarrow{b}$`,
        `$2\\overrightarrow{a} + \\overrightarrow{b}$`
      ],
      [
        `$\\overrightarrow{a} + 2\\overrightarrow{b}$`,
        `$-2\\overrightarrow{a} - \\overrightarrow{b}$`,
        `$2\\overrightarrow{a} + \\overrightarrow{b}$`
      ],
      `$\\overrightarrow{GC} = -\\overrightarrow{a} - \\overrightarrow{b} \\Rightarrow \\overrightarrow{BC} = \\overrightarrow{GC} - \\overrightarrow{GB} = -\\overrightarrow{a} - 2\\overrightarrow{b}$.`,
      `$\\overrightarrow{GC} = -\\overrightarrow{a} - \\overrightarrow{b} \\Rightarrow \\overrightarrow{BC} = \\overrightarrow{GC} - \\overrightarrow{GB} = -\\overrightarrow{a} - 2\\overrightarrow{b}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho $\\triangle ABC$ đều cạnh $a$. Tính độ dài của vectơ $\\overrightarrow{u} = \\overrightarrow{AB} + \\overrightarrow{AC}$:`,
      `Given an equilateral triangle $ABC$ of side $a$. Find $|\\overrightarrow{AB} + \\overrightarrow{AC}|$:`,
      `$a\\sqrt{3}$`,
      `$a\\sqrt{3}$`,
      [
        `$2a$`,
        `$a\\sqrt{2}$`,
        `$\\frac{a\\sqrt{3}}{2}$`
      ],
      [
        `$2a$`,
        `$a\\sqrt{2}$`,
        `$\\frac{a\\sqrt{3}}{2}$`
      ],
      `Gọi $M$ là trung điểm $BC$, ta có $|\\overrightarrow{AB} + \\overrightarrow{AC}| = 2AM = 2 \\cdot \\frac{a\\sqrt{3}}{2} = a\\sqrt{3}$.`,
      `Let $M$ be the midpoint of $BC$; $|\\overrightarrow{AB} + \\overrightarrow{AC}| = 2AM = a\\sqrt{3}$.`,
      rng
    ),
    makeMcQ("VD",
      `Cho $\\triangle ABC$ có trọng tâm $G$. Đường thẳng $d$ thay đổi đi qua $G$ cắt hai cạnh $AB, AC$ tại $M, N$ với $\\overrightarrow{AM} = x\\overrightarrow{AB}$ và $\\overrightarrow{AN} = y\\overrightarrow{AC}$ ($0 < x, y \\le 1$). Biết $\\frac{1}{x} + \\frac{1}{y} = ${sumM}$, giá trị nhỏ nhất của biểu thức $P = x + y$ bằng:`,
      `In $\\triangle ABC$ with centroid $G$, a line through $G$ cuts $AB, AC$ at $M, N$ with $\\overrightarrow{AM} = x\\overrightarrow{AB}, \\overrightarrow{AN} = y\\overrightarrow{AC}$ ($0 < x, y \\le 1$) and $\\frac{1}{x} + \\frac{1}{y} = ${sumM}$. Find the minimum value of $P = x + y$:`,
      `$${fmtFrac(4, sumM)}$`,
      `$${fmtFrac(4, sumM)}$`,
      [
        `$${fmtFrac(2, sumM)}$`,
        `$${fmtFrac(1, sumM)}$`,
        `$${fmtFrac(3, sumM)}$`
      ],
      [
        `$${fmtFrac(2, sumM)}$`,
        `$${fmtFrac(1, sumM)}$`,
        `$${fmtFrac(3, sumM)}$`
      ],
      `Áp dụng BĐT Cauchy-Schwarz: $${sumM}(x + y) = (x + y)\\left(\\frac{1}{x} + \\frac{1}{y}\\right) \\ge 4 \\Rightarrow x + y \\ge ${fmtFrac(4, sumM)}$.`,
      `By Cauchy-Schwarz, $${sumM}(x + y) = (x+y)\\left(\\frac{1}{x}+\\frac{1}{y}\\right) \\ge 4 \\Rightarrow x + y \\ge ${fmtFrac(4, sumM)}$.`,
      rng
    ),
    makeMcQ("VD",
      `Chất điểm $A$ cân bằng dưới ba lực $\\overrightarrow{F_1}, \\overrightarrow{F_2}, \\overrightarrow{F_3}$ có $|\\overrightarrow{F_1}| = ${f1Val}\\text{ N}$, $\\widehat{(\\overrightarrow{F_1}, \\overrightarrow{F_2})} = 90^\\circ$, $\\widehat{(\\overrightarrow{F_2}, \\overrightarrow{F_3})} = 120^\\circ$. Độ lớn lực $|\\overrightarrow{F_3}|$ là:`,
      `Particle $A$ is in equilibrium under $\\overrightarrow{F_1}, \\overrightarrow{F_2}, \\overrightarrow{F_3}$ with $|\\overrightarrow{F_1}| = ${f1Val}\\text{ N}$, $\\angle(\\overrightarrow{F_1}, \\overrightarrow{F_2}) = 90^\\circ$, $\\angle(\\overrightarrow{F_2}, \\overrightarrow{F_3}) = 120^\\circ$. Find $|\\overrightarrow{F_3}|$:`,
      `$${fmtFrac(2 * f1Val, 3)}\\sqrt{3}\\text{ N}$`,
      `$${fmtFrac(2 * f1Val, 3)}\\sqrt{3}\\text{ N}$`,
      [
        `$${fmtFrac(f1Val, 3)}\\sqrt{3}\\text{ N}$`,
        `$${2 * f1Val}\\text{ N}$`,
        `$${f1Val}\\sqrt{3}\\text{ N}$`
      ],
      [
        `$${fmtFrac(f1Val, 3)}\\sqrt{3}\\text{ N}$`,
        `$${2 * f1Val}\\text{ N}$`,
        `$${f1Val}\\sqrt{3}\\text{ N}$`
      ],
      `Hợp lực $\\overrightarrow{F} = \\overrightarrow{F_2} + \\overrightarrow{F_3} = -\\overrightarrow{F_1}$ có độ dài $${f1Val}\\text{ N}$ và tạo với $\\overrightarrow{F_3}$ góc $30^\\circ$, nên $|\\overrightarrow{F_3}| = \\frac{${f1Val}}{\\cos 30^\\circ} = ${fmtFrac(2 * f1Val, 3)}\\sqrt{3}\\text{ N}$.`,
      `Resultant $\\overrightarrow{F} = -\\overrightarrow{F_1}$ has magnitude $${f1Val}\\text{ N}$ and forms $30^\\circ$ with $\\overrightarrow{F_3}$, so $|\\overrightarrow{F_3}| = ${fmtFrac(2 * f1Val, 3)}\\sqrt{3}\\text{ N}$.`,
      rng
    )
  ];

  const tf2 = JSON.parse(JSON.stringify(baseExam.tf2));
  tf2.forEach(tfQ => {
    tfQ.items = shuffleWithRng(tfQ.items, rng).map((it, idx) => {
      const letter = String.fromCharCode(97 + idx);
      return {
        ...it,
        key: letter,
        vi: `${letter}) ${it.vi.replace(/^[a-d]\)\s*/, "")}`,
        en: `${letter}) ${it.en.replace(/^[a-d]\)\s*/, "")}`
      };
    });
  });

  const abLen = pickOne(rng, [15, 20, 25, 30, 35]);
  const maAns = (3 * abLen) / 5;
  const kRatio = randInt(rng, 2, 5);
  const sumCoeffs = kRatio + 1;

  const short4 = [
    {
      level: "NB",
      vi: `Câu 1: Cho đoạn thẳng $AB = ${abLen}\\text{ cm}$. Điểm $M$ thuộc đoạn $AB$ thỏa mãn $2\\overrightarrow{MA} + 3\\overrightarrow{MB} = \\overrightarrow{0}$. Tính độ dài đoạn $MA$ (đơn vị cm).`,
      en: `Question 1: Segment $AB = ${abLen}\\text{ cm}$. Point $M$ on $AB$ satisfies $2\\overrightarrow{MA} + 3\\overrightarrow{MB} = \\overrightarrow{0}$. Find $MA$ in cm.`,
      answers: [String(maAns)],
      expVi: `$2MA = 3MB$ và $MA + MB = ${abLen} \\Rightarrow MA = \\frac{3}{5} \\cdot ${abLen} = ${maAns}\\text{ (cm)}$.`,
      expEn: `$2MA = 3MB$ and $MA + MB = ${abLen} \\Rightarrow MA = ${maAns}\\text{ cm}$.`
    },
    {
      level: "TH",
      vi: `Câu 2: Cho $\\triangle ABC$ có $M$ là trung điểm $BC$, $N$ thuộc $AC$ sao cho $AN = 2NC$, $I$ là trung điểm $MN$. Biết $\\overrightarrow{AI} = a\\overrightarrow{AB} + b\\overrightarrow{AC}$, tính $12(a + b)$.`,
      en: `Question 2: In $\\triangle ABC$, $M$ is midpoint of $BC$, $N \\in AC$ with $AN = 2NC$, $I$ is midpoint of $MN$. Given $\\overrightarrow{AI} = a\\overrightarrow{AB} + b\\overrightarrow{AC}$, find $12(a + b)$.`,
      answers: ["10"],
      expVi: `$\\overrightarrow{AI} = \\frac{1}{4}\\overrightarrow{AB} + \\frac{7}{12}\\overrightarrow{AC} \\Rightarrow 12(a + b) = 10$.`,
      expEn: `$\\overrightarrow{AI} = \\frac{1}{4}\\overrightarrow{AB} + \\frac{7}{12}\\overrightarrow{AC} \\Rightarrow 12(a + b) = 10$.`
    },
    {
      level: "VD",
      vi: `Câu 3: Cho $\\triangle ABC$, lấy điểm $M$ thuộc cạnh $BC$ sao cho $MB = ${kRatio}MC$. Biết $\\overrightarrow{AM} = x\\overrightarrow{AB} + y\\overrightarrow{AC}$, tính giá trị biểu thức $T = ${sumCoeffs}(y - x)$.`,
      en: `Question 3: In $\\triangle ABC$, $M \\in BC$ with $MB = ${kRatio}MC$. Given $\\overrightarrow{AM} = x\\overrightarrow{AB} + y\\overrightarrow{AC}$, compute $T = ${sumCoeffs}(y - x)$.`,
      answers: [String(kRatio - 1)],
      expVi: `$\\overrightarrow{AM} = \\frac{1}{${sumCoeffs}}\\overrightarrow{AB} + \\frac{${kRatio}}{${sumCoeffs}}\\overrightarrow{AC} \\Rightarrow T = ${sumCoeffs}\\left(\\frac{${kRatio}}{${sumCoeffs}} - \\frac{1}{${sumCoeffs}}\\right) = ${kRatio - 1}$.`,
      expEn: `$\\overrightarrow{AM} = \\frac{1}{${sumCoeffs}}\\overrightarrow{AB} + \\frac{${kRatio}}{${sumCoeffs}}\\overrightarrow{AC} \\Rightarrow T = ${kRatio - 1}$.`
    },
    {
      level: "VD",
      vi: `Câu 4: Cho tứ giác $ABCD$ và điểm $G$ thỏa mãn $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$. Biết $\\overrightarrow{AG} = k(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$, tính $20k$.`,
      en: `Question 4: In quadrilateral $ABCD$, $G$ satisfies $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$. Given $\\overrightarrow{AG} = k(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$, find $20k$.`,
      answers: ["5"],
      expVi: `Chèn điểm $A$: $4\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} \\Rightarrow k = \\frac{1}{4} \\Rightarrow 20k = 5$.`,
      expEn: `$4\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} \\Rightarrow k = \\frac{1}{4} \\Rightarrow 20k = 5$.`
    }
  ];

  return {
    ...baseExam,
    mc12: [...shuffleWithRng(mc12.slice(0, 4), rng), ...shuffleWithRng(mc12.slice(4, 10), rng), ...shuffleWithRng(mc12.slice(10, 12), rng)],
    tf2: shuffleWithRng(tf2, rng).map((q, i) => ({
      ...q,
      titleVi: q.titleVi.replace(/^Câu [12]/, `Câu ${i + 1}`),
      titleEn: q.titleEn.replace(/^Question [12]/, `Question ${i + 1}`)
    })),
    short4
  };
}

function generateDynamicBai10Exam(baseExam, rng) {
  // Purely Bài 10 (Vectơ trong mặt phẳng tọa độ Oxy): tọa độ vectơ, phép toán tọa độ, độ dài, trung điểm/trọng tâm, cùng phương/thẳng hàng trên Oxy
  const ax = randInt(rng, -4, 4), ay = randInt(rng, -4, 4);
  const dx1 = randNonZero(rng, -5, 5), dy1 = randNonZero(rng, -5, 5);
  const bx = ax + dx1, by = ay + dy1;

  const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
  const [tx, ty, td] = pickOne(rng, triples);
  const mx = randInt(rng, -3, 3), my = randInt(rng, -3, 3);
  const nx = mx + tx, ny = my + ty;

  const gx = randInt(rng, -2, 4), gy = randInt(rng, -2, 4);
  const x1 = randInt(rng, -4, 4), y1 = randInt(rng, -4, 4);
  const x2 = randInt(rng, -4, 4), y2 = randInt(rng, -4, 4);
  const x3 = 3 * gx - x1 - x2, y3 = 3 * gy - y1 - y2;

  const u1 = randNonZero(rng, -6, 6), u2 = randNonZero(rng, -6, 6);

  const pa = randInt(rng, 1, 4), qa = randInt(rng, 1, 3);
  const pb = pa + randInt(rng, 1, 4), qb = qa + randInt(rng, 1, 4);
  const cx = pb - pa, cy = qb - qa;

  const colOptions = [
    { colY: 3, mAns: 4 },
    { colY: 1, mAns: 5 },
    { colY: 0, mAns: 7 }
  ];
  const { colY, mAns } = pickOne(rng, colOptions);

  const h = pickOne(rng, [3, 6, 9]);
  const xStorm = Number((13.8 + 0.025 * h).toFixed(3));
  const yStorm = Number((108.3 - (2 * h) / 12).toFixed(2));
  const xStormVi = String(xStorm).replace(".", ",");
  const yStormVi = String(yStorm).replace(".", ",");

  const pathPresets = [
    { sAx: 1, sAy: 2, sBx: 4, sBy: 6, mXVi: "1,75", mXEn: "1.75" },
    { sAx: 2, sAy: 1, sBx: 6, sBy: 3, mXVi: "3", mXEn: "3" },
    { sAx: 0, sAy: 3, sBx: 5, sBy: 2, mXVi: "3", mXEn: "3" },
    { sAx: -1, sAy: 2, sBx: 3, sBy: 6, mXVi: "0", mXEn: "0" }
  ];
  const pp = pickOne(rng, pathPresets);

  // Clean coordinate linear combination c = m*a + n*b with integers m, n
  const mCoeff = randInt(rng, -2, 3);
  const nCoeff = randInt(rng, -2, 3);
  const a1 = 2, a2 = 1, b1 = 3, b2 = 4;
  const c1x = mCoeff * a1 + nCoeff * b1;
  const c1y = mCoeff * a2 + nCoeff * b2;

  const mc12 = [
    makeMcQ("NB",
      `Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(${ax}; ${ay})$ và $B(${bx}; ${by})$. Tọa độ của vectơ $\\overrightarrow{AB}$ là:`,
      `In the $Oxy$ plane, given $A(${ax}; ${ay})$ and $B(${bx}; ${by})$. Find $\\overrightarrow{AB}$:`,
      `$(${dx1}; ${dy1})$`,
      `$(${dx1}; ${dy1})$`,
      [
        `$(${-dx1}; ${-dy1})$`,
        `$(${ax + bx}; ${ay + by})$`,
        `$(${dy1}; ${dx1})$`
      ],
      [
        `$(${-dx1}; ${-dy1})$`,
        `$(${ax + bx}; ${ay + by})$`,
        `$(${dy1}; ${dx1})$`
      ],
      `$\\overrightarrow{AB} = (${bx} - (${ax}); ${by} - (${ay})) = (${dx1}; ${dy1})$.`,
      `$\\overrightarrow{AB} = (${bx} - (${ax}); ${by} - (${ay})) = (${dx1}; ${dy1})$.`,
      rng
    ),
    makeMcQ("NB",
      `Trong mặt phẳng $Oxy$, cho $M(${mx}; ${my})$ và $N(${nx}; ${ny})$. Độ dài đoạn thẳng $MN$ bằng:`,
      `In $Oxy$, given $M(${mx}; ${my})$ and $N(${nx}; ${ny})$. Find the length $MN$:`,
      `$${td}$`,
      `$${td}$`,
      [
        `$${tx + ty}$`,
        `$${td * td}$`,
        `$\\sqrt{${tx + ty}}$`
      ],
      [
        `$${tx + ty}$`,
        `$${td * td}$`,
        `$\\sqrt{${tx + ty}}$`
      ],
      `$MN = \\sqrt{(${nx} - (${mx}))^2 + (${ny} - (${my}))^2} = \\sqrt{${tx}^2 + ${ty}^2} = ${td}$.`,
      `$MN = \\sqrt{${tx}^2 + ${ty}^2} = ${td}$.`,
      rng
    ),
    makeMcQ("NB",
      `Trong hệ trục $(O; \\overrightarrow{i}, \\overrightarrow{j})$, vectơ $\\overrightarrow{u} = ${u1}\\overrightarrow{i} + (${u2})\\overrightarrow{j}$ có tọa độ là:`,
      `In $(O; \\overrightarrow{i}, \\overrightarrow{j})$, vector $\\overrightarrow{u} = ${u1}\\overrightarrow{i} + (${u2})\\overrightarrow{j}$ has coordinates:`,
      `$(${u1}; ${u2})$`,
      `$(${u1}; ${u2})$`,
      [
        `$(${u2}; ${u1})$`,
        `$(${-u1}; ${-u2})$`,
        `$(${u1}; 0)$`
      ],
      [
        `$(${u2}; ${u1})$`,
        `$(${-u1}; ${-u2})$`,
        `$(${u1}; 0)$`
      ],
      `$\\overrightarrow{u} = x\\overrightarrow{i} + y\\overrightarrow{j} \\Leftrightarrow \\overrightarrow{u} = (x; y) = (${u1}; ${u2})$.`,
      `$\\overrightarrow{u} = (${u1}; ${u2})$.`,
      rng
    ),
    makeMcQ("NB",
      `Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(${x1}; ${y1}), B(${x2}; ${y2}), C(${x3}; ${y3})$. Tọa độ trọng tâm $G$ của $\\triangle ABC$ là:`,
      `In $Oxy$, given $\\triangle ABC$ with $A(${x1}; ${y1}), B(${x2}; ${y2}), C(${x3}; ${y3})$. Find centroid $G$:`,
      `$G(${gx}; ${gy})$`,
      `$G(${gx}; ${gy})$`,
      [
        `$G(${3 * gx}; ${3 * gy})$`,
        `$G(${gy}; ${gx})$`,
        `$G(${gx + 1}; ${gy - 1})$`
      ],
      [
        `$G(${3 * gx}; ${3 * gy})$`,
        `$G(${gy}; ${gx})$`,
        `$G(${gx + 1}; ${gy - 1})$`
      ],
      `$x_G = \\frac{${x1} + (${x2}) + (${x3})}{3} = ${gx}$; $y_G = \\frac{${y1} + (${y2}) + (${y3})}{3} = ${gy}$.`,
      `$G\\left(\\frac{x_A+x_B+x_C}{3}; \\frac{y_A+y_B+y_C}{3}\\right) = (${gx}; ${gy})$.`,
      rng
    ),
    makeMcQ("TH",
      `Trong lập trình Scratch, chú mèo đi qua $O(0; 0), A(${pa}; ${qa}), B(${pb}; ${qb})$ và điểm $C$ để $OABC$ là hình bình hành. Tọa độ điểm $C$ là:`,
      `In Scratch, the cat moves through $O(0; 0), A(${pa}; ${qa}), B(${pb}; ${qb})$, and $C$ so that $OABC$ is a parallelogram. Find $C$:`,
      `$C(${cx}; ${cy})$`,
      `$C(${cx}; ${cy})$`,
      [
        `$C(${pa + pb}; ${qa + qb})$`,
        `$C(${-cx}; ${-cy})$`,
        `$C(${cy}; ${cx})$`
      ],
      [
        `$C(${pa + pb}; ${qa + qb})$`,
        `$C(${-cx}; ${-cy})$`,
        `$C(${cy}; ${cx})$`
      ],
      `$OABC$ là hình bình hành $\\Leftrightarrow \\overrightarrow{OC} = \\overrightarrow{AB} = (${pb} - ${pa}; ${qb} - ${qa}) = (${cx}; ${cy})$.`,
      `$\\overrightarrow{OC} = \\overrightarrow{AB} = (${cx}; ${cy}) \\Rightarrow C(${cx}; ${cy})$.`,
      rng
    ),
    makeMcQ("TH",
      `Trong mặt phẳng $Oxy$, cho $A(m - 1; -1), B(2; -2), C(m + 3; ${colY})$. Ba điểm $A, B, C$ thẳng hàng khi $m$ bằng:`,
      `In $Oxy$, given $A(m - 1; -1), B(2; -2), C(m + 3; ${colY})$. They are collinear when $m$ equals:`,
      `$m = ${mAns}$`,
      `$m = ${mAns}$`,
      [
        `$m = ${mAns - 2}$`,
        `$m = ${mAns + 2}$`,
        `$m = ${-mAns}$`
      ],
      [
        `$m = ${mAns - 2}$`,
        `$m = ${mAns + 2}$`,
        `$m = ${-mAns}$`
      ],
      `$\\overrightarrow{AB} = (3 - m; -1)$ cùng phương $\\overrightarrow{AC} = (4; ${colY + 1}) \\Leftrightarrow \\frac{3 - m}{4} = \\frac{-1}{${colY + 1}} \\Leftrightarrow m = ${mAns}$.`,
      `$\\overrightarrow{AB}$ and $\\overrightarrow{AC}$ are collinear when $m = ${mAns}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho hình bình hành $ABCD$ có $A(${ax}; ${ay}), B(${bx}; ${by}), C(${bx + 2}; ${by - 3})$. Tọa độ đỉnh $D$ là:`,
      `Parallelogram $ABCD$ has $A(${ax}; ${ay}), B(${bx}; ${by}), C(${bx + 2}; ${by - 3})$. Find vertex $D$:`,
      `$D(${ax + 2}; ${ay - 3})$`,
      `$D(${ax + 2}; ${ay - 3})$`,
      [
        `$D(${ax - 2}; ${ay + 3})$`,
        `$D(${bx + 2}; ${ay - 3})$`,
        `$D(${ax + 2}; ${by - 3})$`
      ],
      [
        `$D(${ax - 2}; ${ay + 3})$`,
        `$D(${bx + 2}; ${ay - 3})$`,
        `$D(${ax + 2}; ${by - 3})$`
      ],
      `$\\overrightarrow{AD} = \\overrightarrow{BC} = (2; -3) \\Rightarrow D(${ax} + 2; ${ay} - 3) = (${ax + 2}; ${ay - 3})$.`,
      `$\\overrightarrow{AD} = \\overrightarrow{BC} = (2; -3) \\Rightarrow D(${ax + 2}; ${ay - 3})$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho $\\overrightarrow{u} = (${dx1}; ${dy1})$ và $\\overrightarrow{v} = (${3 * dx1}; m)$. Hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$ cùng phương khi $m$ bằng:`,
      `Given $\\overrightarrow{u} = (${dx1}; ${dy1})$ and $\\overrightarrow{v} = (${3 * dx1}; m)$. They are collinear when $m$ equals:`,
      `$${3 * dy1}$`,
      `$${3 * dy1}$`,
      [
        `$${-3 * dy1}$`,
        `$${dy1 + 3}$`,
        `$${2 * dy1}$`
      ],
      [
        `$${-3 * dy1}$`,
        `$${dy1 + 3}$`,
        `$${2 * dy1}$`
      ],
      `$\\overrightarrow{v} = 3\\overrightarrow{u} \\Rightarrow m = 3 \\cdot (${dy1}) = ${3 * dy1}$.`,
      `$\\overrightarrow{v} = 3\\overrightarrow{u} \\Rightarrow m = ${3 * dy1}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho $A(0; 1), B(1; 3), C(2; 7), D(0; 3)$. Giao điểm của hai đường thẳng $AC$ và $BD$ có tọa độ:`,
      `Given $A(0; 1), B(1; 3), C(2; 7), D(0; 3)$. Intersection of $AC$ and $BD$ is:`,
      `$\\left(\\frac{2}{3}; 3\\right)$`,
      `$\\left(\\frac{2}{3}; 3\\right)$`,
      [
        `$\\left(\\frac{2}{3}; -3\\right)$`,
        `$\\left(3; \\frac{2}{3}\\right)$`,
        `$(2; 3)$`
      ],
      [
        `$\\left(\\frac{2}{3}; -3\\right)$`,
        `$\\left(3; \\frac{2}{3}\\right)$`,
        `$(2; 3)$`
      ],
      `Đường thẳng $BD: y = 3$ cắt $AC: y = 3x + 1$ tại $\\left(\\frac{2}{3}; 3\\right)$.`,
      `Line $BD: y = 3$ intersects $AC: y = 3x + 1$ at $\\left(\\frac{2}{3}; 3\\right)$.`,
      rng
    ),
    makeMcQ("TH",
      `Trong mặt phẳng $Oxy$, cho $\\overrightarrow{a} = (2; 1), \\overrightarrow{b} = (3; 4), \\overrightarrow{c} = (${c1x}; ${c1y})$ và $\\overrightarrow{c} = m\\overrightarrow{a} + n\\overrightarrow{b}$. Tổng $m + n$ bằng:`,
      `In $Oxy$, given $\\overrightarrow{a} = (2; 1), \\overrightarrow{b} = (3; 4), \\overrightarrow{c} = (${c1x}; ${c1y})$ and $\\overrightarrow{c} = m\\overrightarrow{a} + n\\overrightarrow{b}$. Find $m + n$:`,
      `$${mCoeff + nCoeff}$`,
      `$${mCoeff + nCoeff}$`,
      [
        `$${mCoeff - nCoeff}$`,
        `$${-mCoeff - nCoeff}$`,
        `$${mCoeff + nCoeff + 2}$`
      ],
      [
        `$${mCoeff - nCoeff}$`,
        `$${-mCoeff - nCoeff}$`,
        `$${mCoeff + nCoeff + 2}$`
      ],
      `Ta có $m = ${mCoeff}, n = ${nCoeff}$ nên $m + n = ${mCoeff + nCoeff}$.`,
      `Here $m = ${mCoeff}$ and $n = ${nCoeff}$, so $m + n = ${mCoeff + nCoeff}$.`,
      rng
    ),
    makeMcQ("VD",
      `Tâm bão di chuyển thẳng đều từ $A(13,8; 108,3)$ đến $B(14,1; 106,3)$ trong $12$ giờ. Tọa độ tâm bão tại thời điểm $${h}$ giờ là:`,
      `A storm center moves uniformly from $A(13.8; 108.3)$ to $B(14.1; 106.3)$ in $12$ hours. Find its coordinates at hour $${h}$:`,
      `$(${xStormVi}; ${yStormVi})$`,
      `$(${xStorm}; ${yStorm})$`,
      [
        `$(${xStormVi}; ${(yStorm + 0.5).toFixed(1).replace(".", ",")})$`,
        `$(${(xStorm + 0.05).toFixed(3).replace(".", ",")}; ${yStormVi})$`,
        `$(${(xStorm - 0.05).toFixed(3).replace(".", ",")}; ${(yStorm - 0.5).toFixed(1).replace(".", ",")})$`
      ],
      [
        `$(${xStorm}; ${(yStorm + 0.5).toFixed(1)})$`,
        `$(${(xStorm + 0.05).toFixed(3)}; ${yStorm})$`,
        `$(${(xStorm - 0.05).toFixed(3)}; ${(yStorm - 0.5).toFixed(1)})$`
      ],
      `Tại giờ thứ $${h}$, $\\overrightarrow{AM} = \\frac{${h}}{12}\\overrightarrow{AB} \\Rightarrow M(${xStormVi}; ${yStormVi})$.`,
      `At hour $${h}$, $\\overrightarrow{AM} = \\frac{${h}}{12}\\overrightarrow{AB} \\Rightarrow M(${xStorm}; ${yStorm})$.`,
      rng
    ),
    makeMcQ("VD",
      `Trong mặt phẳng $Oxy$, cho hai điểm $A(${pp.sAx}; ${pp.sAy})$ và $B(${pp.sBx}; ${pp.sBy})$. Điểm $M$ thuộc trục hoành sao cho tổng khoảng cách $MA + MB$ đạt giá trị nhỏ nhất có hoành độ bằng:`,
      `In $Oxy$, given $A(${pp.sAx}; ${pp.sAy})$ and $B(${pp.sBx}; ${pp.sBy})$. Find the x-coordinate of $M(x; 0)$ on the x-axis that minimizes $MA + MB$:`,
      `$${pp.mXVi}$`,
      `$${pp.mXEn}$`,
      [
        `$${((pp.sAx + pp.sBx) / 2).toString().replace(".", ",")}$`,
        `$${pp.sAx}$`,
        `$${pp.sBx}$`
      ],
      [
        `$${(pp.sAx + pp.sBx) / 2}$`,
        `$${pp.sAx}$`,
        `$${pp.sBx}$`
      ],
      `Lấy $A'(${pp.sAx}; -${pp.sAy})$ đối xứng $A$ qua $Ox$: $M(x; 0) \\in A'B \\Rightarrow x = ${pp.mXVi}$.`,
      `Reflecting $A$ across $Ox$ to $A'(${pp.sAx}; -${pp.sAy})$ gives $x = ${pp.mXEn}$.`,
      rng
    )
  ];

  const tf2 = JSON.parse(JSON.stringify(baseExam.tf2));
  tf2.forEach(tfQ => {
    tfQ.items = shuffleWithRng(tfQ.items, rng).map((it, idx) => {
      const letter = String.fromCharCode(97 + idx);
      return {
        ...it,
        key: letter,
        vi: `${letter}) ${it.vi.replace(/^[a-d]\)\s*/, "")}`,
        en: `${letter}) ${it.en.replace(/^[a-d]\)\s*/, "")}`
      };
    });
  });

  const stormScaled = Math.round(1000 * (xStorm - 13.8));
  const short4 = [
    {
      level: "NB",
      vi: `Câu 1: Trong mặt phẳng $Oxy$, cho $A(${ax}; ${ay})$ và $B(${bx}; ${by})$. Tính tổng hoành độ và tung độ của vectơ $\\overrightarrow{AB}$.`,
      en: `Question 1: In $Oxy$, given $A(${ax}; ${ay})$ and $B(${bx}; ${by})$. Find the sum of the coordinates of $\\overrightarrow{AB}$.`,
      answers: [String(dx1 + dy1)],
      expVi: `$\\overrightarrow{AB} = (${dx1}; ${dy1}) \\Rightarrow ${dx1} + (${dy1}) = ${dx1 + dy1}$.`,
      expEn: `$\\overrightarrow{AB} = (${dx1}; ${dy1}) \\Rightarrow ${dx1} + (${dy1}) = ${dx1 + dy1}$.`
    },
    {
      level: "TH",
      vi: `Câu 2: Trong mặt phẳng $Oxy$, cho $A(m - 1; -1), B(2; -2), C(m + 3; ${colY})$. Tìm giá trị của $m$ để $A, B, C$ thẳng hàng.`,
      en: `Question 2: In $Oxy$, given $A(m - 1; -1), B(2; -2), C(m + 3; ${colY})$. Find $m$ so that $A, B, C$ are collinear.`,
      answers: [String(mAns)],
      expVi: `$\\overrightarrow{AB} = (3 - m; -1)$ cùng phương $\\overrightarrow{AC} = (4; ${colY + 1}) \\Leftrightarrow m = ${mAns}$.`,
      expEn: `Collinearity condition gives $m = ${mAns}$.`
    },
    {
      level: "VD",
      vi: `Câu 3: Trong mặt phẳng $Oxy$, cho $\\triangle ABC$ có $A(${x1}; ${y1}), B(${x2}; ${y2})$ và trọng tâm $G(${gx}; ${gy})$. Tính tổng hoành độ và tung độ của đỉnh $C$.`,
      en: `Question 3: In $Oxy$, $\\triangle ABC$ has $A(${x1}; ${y1}), B(${x2}; ${y2})$, and centroid $G(${gx}; ${gy})$. Find $x_C + y_C$.`,
      answers: [String(x3 + y3)],
      expVi: `$x_C = 3(${gx}) - (${x1}) - (${x2}) = ${x3}$ và $y_C = 3(${gy}) - (${y1}) - (${y2}) = ${y3} \\Rightarrow x_C + y_C = ${x3 + y3}$.`,
      expEn: `$C(${x3}; ${y3}) \\Rightarrow x_C + y_C = ${x3 + y3}$.`
    },
    {
      level: "VD",
      vi: `Câu 4: Tâm bão di chuyển thẳng đều từ $A(13,8; 108,3)$ đến $B(14,1; 106,3)$ trong $12$ giờ. Tính giá trị $1000(x_M - 13,8)$ tại thời điểm $${h}$ giờ.`,
      en: `Question 4: A storm moves uniformly from $A(13.8; 108.3)$ to $B(14.1; 106.3)$ in $12$ hours. Compute $1000(x_M - 13.8)$ at hour $${h}$.`,
      answers: [String(stormScaled)],
      expVi: `Tại giờ thứ $${h}$, $x_M = 13,8 + \\frac{${h}}{12}(0,3) = ${xStormVi} \\Rightarrow 1000(x_M - 13,8) = ${stormScaled}$.`,
      expEn: `At hour $${h}$, $x_M = ${xStorm} \\Rightarrow 1000(x_M - 13.8) = ${stormScaled}$.`
    }
  ];

  return {
    ...baseExam,
    mc12: [...shuffleWithRng(mc12.slice(0, 4), rng), ...shuffleWithRng(mc12.slice(4, 10), rng), ...shuffleWithRng(mc12.slice(10, 12), rng)],
    tf2: shuffleWithRng(tf2, rng).map((q, i) => ({
      ...q,
      titleVi: q.titleVi.replace(/^Câu [12]/, `Câu ${i + 1}`),
      titleEn: q.titleEn.replace(/^Question [12]/, `Question ${i + 1}`)
    })),
    short4
  };
}

function generateDynamicBai11Exam(baseExam, rng) {
  const u1 = randNonZero(rng, -5, 5), u2 = randNonZero(rng, -5, 5);
  const v1 = randNonZero(rng, -5, 5), v2 = randNonZero(rng, -5, 5);
  const dotUV = u1 * v1 + u2 * v2;

  const sideEq = pickOne(rng, [2, 4, 6, 8]);
  const dotEqAC = (sideEq * sideEq) / 2;
  const dotEqBC = -(sideEq * sideEq) / 2;

  const mAns = randNonZero(rng, -4, 4);
  const pU1 = randInt(rng, 2, 5);
  const tScale = pickOne(rng, [1, -1, 2]);
  // pU1*pV1 + m*pV2 = 0 với pV1 = -mAns*t, pV2 = pU1*t  =>  m = mAns
  const pV1 = -mAns * tScale, pV2 = pU1 * tScale;

  const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10]];
  const [la, lb, lc] = pickOne(rng, triples);

  const fForce = pickOne(rng, [20, 40, 60, 80]);
  const dDist = pickOne(rng, [5, 8, 10, 12]);
  const work60 = (fForce * dDist) / 2;

  // (t - r1)(t - r2) = 0 => t^2 - (r1+r2)t + r1*r2 = 0
  // Choose A(xA, yA), B(xB, yB) with yA*yB = r1*r2 - xA*xB and xA+xB = r1+r2
  const mPresets = [
    { ax: 1, ay: 2, bx: -4, by: 3, r1: -1, r2: -2, sumR: -3 },
    { ax: 2, ay: 3, bx: -5, by: 4, r1: -1, r2: -2, sumR: -3 },
    { ax: 0, ay: 2, bx: 5, by: 3, r1: 2, r2: 3, sumR: 5 },
    { ax: -1, ay: 3, bx: 6, by: 2, r1: 0, r2: 5, sumR: 5 }
  ];
  const mp = pickOne(rng, mPresets);
  // ---- Phần III (trả lời ngắn): dữ liệu RIÊNG, khác hẳn Phần I ----
  const saPairs = [[2, 3], [2, 5], [4, 3], [4, 5], [2, 4]];
  const [sp, sq] = pickOne(rng, saPairs);
  const sAB = (sp * sq) / 2;                       // a·b khi góc 60°
  const sa1 = 2 * sp * sp + sAB - sq * sq;         // (2a - b)·(a + b)
  const sumPresets = [[5, 5, 7, 8], [6, 8, 22, 12], [4, 4, 16, 8]];
  const [pa, pb, pab, psum] = pickOne(rng, sumPresets);
  const tx = randInt(rng, -3, 3), ty = randInt(rng, -3, 3);
  const d1 = randNonZero(rng, -4, 4), d2 = randNonZero(rng, -4, 4);
  const e1 = randNonZero(rng, -4, 4), e2 = randNonZero(rng, -4, 4);
  const sa3 = d1 * e1 + d2 * e2;                   // AB·AC
  const oyP = pickOne(rng, [{"ax":-4,"ay":-2,"bx":1,"by":1,"r1":-3,"r2":2},{"ax":-2,"ay":3,"bx":3,"by":4,"r1":1,"r2":6},{"ax":2,"ay":-2,"bx":-3,"by":-1,"r1":-4,"r2":1},{"ax":4,"ay":-1,"bx":-1,"by":2,"r1":-2,"r2":3}]);
  const oyS = oyP.ay + oyP.by;
  const oyQ = oyP.ay * oyP.by + oyP.ax * oyP.bx;


  const mc12 = [
    makeMcQ("NB",
      "Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ đều khác $\\overrightarrow{0}$. Khẳng định nào sau đây đúng?",
      "Given two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$. Which statement is true?",
      "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$",
      "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$",
      [
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\sin(\\overrightarrow{u}, \\overrightarrow{v})$",
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v}$ là một vectơ",
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow \\overrightarrow{u}, \\overrightarrow{v}$ cùng phương"
      ],
      [
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\sin(\\overrightarrow{u}, \\overrightarrow{v})$",
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v}$ is a vector",
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow \\overrightarrow{u}, \\overrightarrow{v}$ are collinear"
      ],
      "Theo định nghĩa, $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$ là một số thực.",
      "By definition, $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$ is a scalar.",
      rng
    ),
    makeMcQ("NB",
      `Trong mặt phẳng $Oxy$, cho $\\overrightarrow{u} = (${u1}; ${u2})$ và $\\overrightarrow{v} = (${v1}; ${v2})$. Tính tích vô hướng $\\overrightarrow{u} \\cdot \\overrightarrow{v}$:`,
      `In $Oxy$, given $\\overrightarrow{u} = (${u1}; ${u2})$ and $\\overrightarrow{v} = (${v1}; ${v2})$. Compute $\\overrightarrow{u} \\cdot \\overrightarrow{v}$:`,
      `$${dotUV}$`,
      `$${dotUV}$`,
      [
        `$${u1 * v2 - u2 * v1}$`,
        `$${u1 * v1 - u2 * v2}$`,
        `$${dotUV + 4}$`
      ],
      [
        `$${u1 * v2 - u2 * v1}$`,
        `$${u1 * v1 - u2 * v2}$`,
        `$${dotUV + 4}$`
      ],
      `$\\overrightarrow{u} \\cdot \\overrightarrow{v} = (${u1})\\cdot(${v1}) + (${u2})\\cdot(${v2}) = ${dotUV}$.`,
      `$\\overrightarrow{u} \\cdot \\overrightarrow{v} = (${u1})(${v1}) + (${u2})(${v2}) = ${dotUV}$.`,
      rng
    ),
    makeMcQ("NB",
      "Trong mặt phẳng $Oxy$, điều kiện cần và đủ để hai vectơ $\\overrightarrow{u} = (x_1; y_1)$ và $\\overrightarrow{v} = (x_2; y_2)$ vuông góc với nhau là:",
      "In $Oxy$, vectors $\\overrightarrow{u} = (x_1; y_1)$ and $\\overrightarrow{v} = (x_2; y_2)$ are perpendicular iff:",
      "$x_1x_2 + y_1y_2 = 0$",
      "$x_1x_2 + y_1y_2 = 0$",
      [
        "$x_1y_2 - x_2y_1 = 0$",
        "$x_1x_2 - y_1y_2 = 0$",
        "$x_1 + x_2 + y_1 + y_2 = 0$"
      ],
      [
        "$x_1y_2 - x_2y_1 = 0$",
        "$x_1x_2 - y_1y_2 = 0$",
        "$x_1 + x_2 + y_1 + y_2 = 0$"
      ],
      "$\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow x_1x_2 + y_1y_2 = 0$.",
      "$\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow x_1x_2 + y_1y_2 = 0$.",
      rng
    ),
    makeMcQ("NB",
      `Cho $\\triangle ABC$ đều cạnh $a = ${sideEq}$. Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$:`,
      `Given an equilateral triangle $ABC$ of side $a = ${sideEq}$. Compute $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$:`,
      `$${dotEqAC}$`,
      `$${dotEqAC}$`,
      [
        `$${-dotEqAC}$`,
        `$${sideEq * sideEq}$`,
        `$${dotEqAC}\\sqrt{3}$`
      ],
      [
        `$${-dotEqAC}$`,
        `$${sideEq * sideEq}$`,
        `$${dotEqAC}\\sqrt{3}$`
      ],
      `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${sideEq} \\cdot ${sideEq} \\cdot \\cos 60^\\circ = ${dotEqAC}$.`,
      `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${sideEq}^2 \\cos 60^\\circ = ${dotEqAC}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho $\\triangle ABC$ đều cạnh $a = ${sideEq}$. Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$:`,
      `Given an equilateral triangle $ABC$ of side $a = ${sideEq}$. Compute $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$:`,
      `$${dotEqBC}$`,
      `$${dotEqBC}$`,
      [
        `$${dotEqAC}$`,
        `$${-sideEq * sideEq}$`,
        `$${dotEqBC}\\sqrt{3}$`
      ],
      [
        `$${dotEqAC}$`,
        `$${-sideEq * sideEq}$`,
        `$${dotEqBC}\\sqrt{3}$`
      ],
      `$(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ \\Rightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{BC} = ${sideEq}^2 \\cos 120^\\circ = ${dotEqBC}$.`,
      `$(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ \\Rightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{BC} = ${dotEqBC}$.`,
      rng
    ),
    makeMcQ("TH",
      `Trong mặt phẳng $Oxy$, cho $\\overrightarrow{u} = (${pU1}; m)$ và $\\overrightarrow{v} = (${pV1}; ${pV2})$. Tìm $m$ để $\\overrightarrow{u} \\perp \\overrightarrow{v}$:`,
      `In $Oxy$, given $\\overrightarrow{u} = (${pU1}; m)$ and $\\overrightarrow{v} = (${pV1}; ${pV2})$. Find $m$ so that $\\overrightarrow{u} \\perp \\overrightarrow{v}$:`,
      `$m = ${mAns}$`,
      `$m = ${mAns}$`,
      [
        `$m = ${-mAns}$`,
        `$m = ${mAns + 2}$`,
        `$m = ${mAns - 2}$`
      ],
      [
        `$m = ${-mAns}$`,
        `$m = ${mAns + 2}$`,
        `$m = ${mAns - 2}$`
      ],
      `$\\overrightarrow{u} \\cdot \\overrightarrow{v} = (${pU1})(${pV1}) + m(${pV2}) = 0 \\Leftrightarrow m = ${mAns}$.`,
      `$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow m = ${mAns}$.`,
      rng
    ),
    makeMcQ("TH",
      `Cho hai vectơ $\\overrightarrow{a}, \\overrightarrow{b}$ thỏa mãn $|\\overrightarrow{a}| = ${la}, |\\overrightarrow{b}| = ${lb}$ và $|\\overrightarrow{a} + \\overrightarrow{b}| = ${lc}$. Tính tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b}$:`,
      `Given $|\\overrightarrow{a}| = ${la}, |\\overrightarrow{b}| = ${lb}$, and $|\\overrightarrow{a} + \\overrightarrow{b}| = ${lc}$. Find $\\overrightarrow{a} \\cdot \\overrightarrow{b}$:`,
      `$0$`,
      `$0$`,
      [
        `$${la * lb}$`,
        `$${-la * lb}$`,
        `$${lc}$`
      ],
      [
        `$${la * lb}$`,
        `$${-la * lb}$`,
        `$${lc}$`
      ],
      `Vì $|\\overrightarrow{a}|^2 + |\\overrightarrow{b}|^2 = ${la}^2 + ${lb}^2 = ${lc}^2 = |\\overrightarrow{a} + \\overrightarrow{b}|^2$ nên $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 0$.`,
      `Since $${la}^2 + ${lb}^2 = ${lc}^2$, $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 0$.`,
      rng
    ),
    makeMcQ("TH",
      "Trong mặt phẳng $Oxy$, cho $\\overrightarrow{a} = (3; 1)$ và $\\overrightarrow{b} = (2; 4)$. Góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng:",
      "In $Oxy$, given $\\overrightarrow{a} = (3; 1)$ and $\\overrightarrow{b} = (2; 4)$. Find the angle between $\\overrightarrow{a}$ and $\\overrightarrow{b}$:",
      "$45^\\circ$",
      "$45^\\circ$",
      ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$"],
      ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$"],
      "$\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\frac{6 + 4}{\\sqrt{10}\\sqrt{20}} = \\frac{\\sqrt{2}}{2} \\Rightarrow 45^\\circ$.",
      "$\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\frac{\\sqrt{2}}{2} \\Rightarrow 45^\\circ$.",
      rng
    ),
    makeMcQ("TH",
      "Trong mặt phẳng $Oxy$, cho $\\overrightarrow{a} = (-3; 1)$ và $\\overrightarrow{b} = (2; 6)$. Góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng:",
      "In $Oxy$, given $\\overrightarrow{a} = (-3; 1)$ and $\\overrightarrow{b} = (2; 6)$. Find the angle between $\\overrightarrow{a}$ and $\\overrightarrow{b}$:",
      "$90^\\circ$",
      "$90^\\circ$",
      ["$45^\\circ$", "$60^\\circ$", "$135^\\circ$"],
      ["$45^\\circ$", "$60^\\circ$", "$135^\\circ$"],
      "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = -6 + 6 = 0 \\Rightarrow 90^\\circ$.",
      "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 0 \\Rightarrow 90^\\circ$.",
      rng
    ),
    makeMcQ("TH",
      `Một lực $\\overrightarrow{F}$ có độ lớn $${fForce}\\text{ N}$ kéo một vật đi đoạn đường $${dDist}\\text{ m}$ theo hướng hợp với $\\overrightarrow{F}$ góc $60^\\circ$. Công sinh bởi lực $\\overrightarrow{F}$ là:`,
      `A force $\\overrightarrow{F}$ of $${fForce}\\text{ N}$ moves an object $${dDist}\\text{ m}$ at $60^\\circ$ to $\\overrightarrow{F}$. Find the work done:`,
      `$${work60}\\text{ J}$`,
      `$${work60}\\text{ J}$`,
      [
        `$${fForce * dDist}\\text{ J}$`,
        `$${work60}\\sqrt{3}\\text{ J}$`,
        `$${work60 / 2}\\text{ J}$`
      ],
      [
        `$${fForce * dDist}\\text{ J}$`,
        `$${work60}\\sqrt{3}\\text{ J}$`,
        `$${work60 / 2}\\text{ J}$`
      ],
      `$A = ${fForce} \\cdot ${dDist} \\cdot \\cos 60^\\circ = ${work60}\\text{ (J)}$.`,
      `$A = ${fForce} \\cdot ${dDist} \\cdot \\cos 60^\\circ = ${work60}\\text{ J}$.`,
      rng
    ),
    makeMcQ("VD",
      `Trong mặt phẳng $Oxy$, cho $A(${mp.ax}; ${mp.ay}), B(${mp.bx}; ${mp.by})$ và $M(t; 0) \\in Ox$. Tổng các giá trị của $t$ để $\\widehat{AMB} = 90^\\circ$ là:`,
      `In $Oxy$, given $A(${mp.ax}; ${mp.ay}), B(${mp.bx}; ${mp.by})$, and $M(t; 0) \\in Ox$. Find the sum of all $t$ such that $\\angle AMB = 90^\\circ$:`,
      `$${mp.sumR}$`,
      `$${mp.sumR}$`,
      [
        `$${-mp.sumR}$`,
        `$${mp.r1 * mp.r2}$`,
        `$${mp.sumR + 2}$`
      ],
      [
        `$${-mp.sumR}$`,
        `$${mp.r1 * mp.r2}$`,
        `$${mp.sumR + 2}$`
      ],
      `$\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = 0 \\Leftrightarrow (t - ${mp.ax})(t - ${mp.bx}) + ${mp.ay * mp.by} = 0$, có hai nghiệm $t = ${mp.r1}, t = ${mp.r2}$ nên tổng bằng $${mp.sumR}$.`,
      `$\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = 0$ gives $t = ${mp.r1}$ and $t = ${mp.r2}$, sum $= ${mp.sumR}$.`,
      rng
    ),
    makeMcQ("VD",
      "Trong mặt phẳng $Oxy$, cho $\\triangle ABC$ có $A(-4; 1), B(2; 4), C(2; -2)$. Tọa độ trực tâm $H$ của $\\triangle ABC$ là:",
      "In $Oxy$, given $\\triangle ABC$ with $A(-4; 1), B(2; 4), C(2; -2)$. Find the orthocenter $H$:",
      "$H\\left(\\frac{1}{2}; 1\\right)$",
      "$H\\left(\\frac{1}{2}; 1\\right)$",
      [
        "$H(0; 1)$",
        "$H(1; 1)$",
        "$H\\left(-\\frac{1}{2}; 1\\right)$"
      ],
      [
        "$H(0; 1)$",
        "$H(1; 1)$",
        "$H\\left(-\\frac{1}{2}; 1\\right)$"
      ],
      "Giải hệ $\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0$ và $\\overrightarrow{BH}\\cdot\\overrightarrow{AC} = 0$ được $H\\left(\\frac{1}{2}; 1\\right)$.",
      "Solving $\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0$ and $\\overrightarrow{BH}\\cdot\\overrightarrow{AC} = 0$ gives $H\\left(\\frac{1}{2}; 1\\right)$.",
      rng
    )
  ];

  const tf2 = JSON.parse(JSON.stringify(baseExam.tf2));

  // Câu Đúng/Sai về hai vectơ a, b: cho 1–2 ý SAI (ngẫu nhiên) để học sinh không thể đoán "tất cả đều Đúng"
  const TF_FALSE = {
    perp: {
      vi: `a) Hai vectơ $2\\overrightarrow{a} - 3\\overrightarrow{b}$ và $\\overrightarrow{b}$ vuông góc với nhau.`,
      en: `a) Vectors $2\\overrightarrow{a} - 3\\overrightarrow{b}$ and $\\overrightarrow{b}$ are perpendicular.`,
      expVi: `Sai. $(2\\overrightarrow{a} - 3\\overrightarrow{b}) \\cdot \\overrightarrow{b} = 2(6) - 3(16) = -36 \\neq 0$.`,
      expEn: `False. $(2\\overrightarrow{a} - 3\\overrightarrow{b}) \\cdot \\overrightarrow{b} = 2(6) - 3(16) = -36 \\neq 0$.`
    },
    square: {
      vi: `b) Bình phương vô hướng $(\\overrightarrow{a} + \\overrightarrow{b})^2 = 25$.`,
      en: `b) The scalar square $(\\overrightarrow{a} + \\overrightarrow{b})^2 = 25$.`,
      expVi: `Sai. $(\\overrightarrow{a} + \\overrightarrow{b})^2 = 9 + 2(6) + 16 = 37 \\neq 25$.`,
      expEn: `False. $(\\overrightarrow{a} + \\overrightarrow{b})^2 = 9 + 2(6) + 16 = 37 \\neq 25$.`
    },
    dot: {
      vi: `c) Tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 12$.`,
      en: `c) The dot product $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 12$.`,
      expVi: `Sai. $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3(4)\\cos 60^\\circ = 6 \\neq 12$.`,
      expEn: `False. $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3(4)\\cos 60^\\circ = 6 \\neq 12$.`
    },
    mag: {
      vi: `d) Độ dài vectơ $\\overrightarrow{a} - \\overrightarrow{b}$ bằng $5$.`,
      en: `d) The magnitude of $\\overrightarrow{a} - \\overrightarrow{b}$ is $5$.`,
      expVi: `Sai. $|\\overrightarrow{a} - \\overrightarrow{b}|^2 = 9 - 12 + 16 = 13$ nên $|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13} \\neq 5$.`,
      expEn: `False. $|\\overrightarrow{a} - \\overrightarrow{b}|^2 = 9 - 12 + 16 = 13$, so $|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13} \\neq 5$.`
    }
  };
  const tfKind = (en) => /perpendicular/.test(en) ? "perp" : /scalar square/.test(en) ? "square" : /dot product/.test(en) ? "dot" : /magnitude/.test(en) ? "mag" : "";
  tf2.forEach(tfQ => {
    if (!tfQ.items.every(it => tfKind(it.en) && it.answer === true)) return;
    const nFalse = rng() < 0.5 ? 1 : 2;
    const chosen = shuffleWithRng(["perp", "square", "dot", "mag"], rng).slice(0, nFalse);
    tfQ.items = tfQ.items.map(it => chosen.includes(tfKind(it.en)) ? { ...it, ...TF_FALSE[tfKind(it.en)], answer: false } : it);
  });
  tf2.forEach(tfQ => {
    tfQ.items = shuffleWithRng(tfQ.items, rng).map((it, idx) => {
      const letter = String.fromCharCode(97 + idx);
      return {
        ...it,
        key: letter,
        vi: `${letter}) ${it.vi.replace(/^[a-d]\)\s*/, "")}`,
        en: `${letter}) ${it.en.replace(/^[a-d]\)\s*/, "")}`
      };
    });
  });

  const sgn = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const short4 = [
    {
      level: "NB",
      vi: `Câu 1: Trong mặt phẳng $Oxy$, cho $A(${tx}; ${ty})$, $B(${tx + d1}; ${ty + d2})$ và $C(${tx + e1}; ${ty + e2})$. Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
      en: `Question 1: In $Oxy$, given $A(${tx}; ${ty})$, $B(${tx + d1}; ${ty + d2})$ and $C(${tx + e1}; ${ty + e2})$. Compute $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
      answers: [String(sa3)],
      expVi: `$\\overrightarrow{AB} = (${d1}; ${d2})$, $\\overrightarrow{AC} = (${e1}; ${e2})$ nên $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = (${d1})(${e1}) + (${d2})(${e2}) = ${sa3}$.`,
      expEn: `$\\overrightarrow{AB} = (${d1}; ${d2})$, $\\overrightarrow{AC} = (${e1}; ${e2})$, so $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${sa3}$.`
    },
    {
      level: "TH",
      vi: `Câu 2: Cho hai vectơ $\\overrightarrow{a}, \\overrightarrow{b}$ có $|\\overrightarrow{a}| = ${sp}$, $|\\overrightarrow{b}| = ${sq}$ và $(\\overrightarrow{a}, \\overrightarrow{b}) = 60^\\circ$. Tính $(2\\overrightarrow{a} - \\overrightarrow{b}) \\cdot (\\overrightarrow{a} + \\overrightarrow{b})$.`,
      en: `Question 2: Given $|\\overrightarrow{a}| = ${sp}$, $|\\overrightarrow{b}| = ${sq}$ and $(\\overrightarrow{a}, \\overrightarrow{b}) = 60^\\circ$. Compute $(2\\overrightarrow{a} - \\overrightarrow{b}) \\cdot (\\overrightarrow{a} + \\overrightarrow{b})$.`,
      answers: [String(sa1)],
      expVi: `$\\overrightarrow{a} \\cdot \\overrightarrow{b} = ${sp} \\cdot ${sq} \\cdot \\cos 60^\\circ = ${sAB}$ nên $(2\\overrightarrow{a} - \\overrightarrow{b}) \\cdot (\\overrightarrow{a} + \\overrightarrow{b}) = 2|\\overrightarrow{a}|^2 + \\overrightarrow{a} \\cdot \\overrightarrow{b} - |\\overrightarrow{b}|^2 = ${2 * sp * sp} + ${sAB} - ${sq * sq} = ${sa1}$.`,
      expEn: `$\\overrightarrow{a} \\cdot \\overrightarrow{b} = ${sAB}$, so the expression equals $2|\\overrightarrow{a}|^2 + \\overrightarrow{a} \\cdot \\overrightarrow{b} - |\\overrightarrow{b}|^2 = ${sa1}$.`
    },
    {
      level: "TH",
      vi: `Câu 3: Cho hai vectơ $\\overrightarrow{a}, \\overrightarrow{b}$ có $|\\overrightarrow{a}| = ${pa}$, $|\\overrightarrow{b}| = ${pb}$ và $\\overrightarrow{a} \\cdot \\overrightarrow{b} = ${pab}$. Tính $|\\overrightarrow{a} + \\overrightarrow{b}|$.`,
      en: `Question 3: Given $|\\overrightarrow{a}| = ${pa}$, $|\\overrightarrow{b}| = ${pb}$ and $\\overrightarrow{a} \\cdot \\overrightarrow{b} = ${pab}$. Compute $|\\overrightarrow{a} + \\overrightarrow{b}|$.`,
      answers: [String(psum)],
      expVi: `$|\\overrightarrow{a} + \\overrightarrow{b}|^2 = ${pa * pa} + 2 \\cdot ${pab} + ${pb * pb} = ${psum * psum}$ nên $|\\overrightarrow{a} + \\overrightarrow{b}| = ${psum}$.`,
      expEn: `$|\\overrightarrow{a} + \\overrightarrow{b}|^2 = ${psum * psum}$, so $|\\overrightarrow{a} + \\overrightarrow{b}| = ${psum}$.`
    },
    {
      level: "VD",
      vi: `Câu 4: Trong mặt phẳng $Oxy$, cho $A(${oyP.ax}; ${oyP.ay}), B(${oyP.bx}; ${oyP.by})$ và $M(0; t) \\in Oy$. Tính tích các giá trị của $t$ để $\\widehat{AMB} = 90^\\circ$.`,
      en: `Question 4: In $Oxy$, given $A(${oyP.ax}; ${oyP.ay}), B(${oyP.bx}; ${oyP.by})$ and $M(0; t) \\in Oy$. Find the product of all values of $t$ for which $\\angle AMB = 90^\\circ$.`,
      answers: [String(oyP.r1 * oyP.r2)],
      expVi: `$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = ${-oyP.ax * -oyP.bx} + (${oyP.ay} - t)(${oyP.by} - t) = t^2 ${sgn(-oyS)}t ${sgn(oyQ)} = 0$ có hai nghiệm $t = ${oyP.r1}$ và $t = ${oyP.r2}$ nên tích bằng $${oyP.r1 * oyP.r2}$.`,
      expEn: `$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ gives $t = ${oyP.r1}$ and $t = ${oyP.r2}$, product $= ${oyP.r1 * oyP.r2}$.`
    }
  ];

  return {
    ...baseExam,
    mc12: [...shuffleWithRng(mc12.slice(0, 4), rng), ...shuffleWithRng(mc12.slice(4, 10), rng), ...shuffleWithRng(mc12.slice(10, 12), rng)],
    tf2: shuffleWithRng(tf2, rng).map((q, i) => ({
      ...q,
      titleVi: q.titleVi.replace(/^Câu [12]/, `Câu ${i + 1}`),
      titleEn: q.titleEn.replace(/^Question [12]/, `Question ${i + 1}`)
    })),
    short4
  };
}

function generateParametricVariant(baseExam, rng) {
  if (baseExam.lessonId === "bai-9" || baseExam.id === "de-bai-9") {
    return generateDynamicBai9Exam(baseExam, rng);
  }
  if (baseExam.lessonId === "bai-10" || baseExam.id === "de-bai-10") {
    return generateDynamicBai10Exam(baseExam, rng);
  }
  if (baseExam.lessonId === "bai-11" || baseExam.id === "de-bai-11") {
    return generateDynamicBai11Exam(baseExam, rng);
  }
  const ex = JSON.parse(JSON.stringify(baseExam));
  const nbMc = shuffleWithRng(ex.mc12.filter(q => q.level === "NB"), rng).map(q => makeMcQ(q.level, q.vi, q.en, q.optionsVi[q.answer], (q.optionsEn || q.optionsVi)[q.answer], q.optionsVi.filter((_, i) => i !== q.answer), (q.optionsEn || q.optionsVi).filter((_, i) => i !== q.answer), q.expVi, q.expEn, rng));
  const thMc = shuffleWithRng(ex.mc12.filter(q => q.level === "TH"), rng).map(q => makeMcQ(q.level, q.vi, q.en, q.optionsVi[q.answer], (q.optionsEn || q.optionsVi)[q.answer], q.optionsVi.filter((_, i) => i !== q.answer), (q.optionsEn || q.optionsVi).filter((_, i) => i !== q.answer), q.expVi, q.expEn, rng));
  const vdMc = shuffleWithRng(ex.mc12.filter(q => q.level === "VD"), rng).map(q => makeMcQ(q.level, q.vi, q.en, q.optionsVi[q.answer], (q.optionsEn || q.optionsVi)[q.answer], q.optionsVi.filter((_, i) => i !== q.answer), (q.optionsEn || q.optionsVi).filter((_, i) => i !== q.answer), q.expVi, q.expEn, rng));
  ex.mc12 = [...nbMc, ...thMc, ...vdMc];
  ex.tf2 = shuffleWithRng(ex.tf2, rng);
  ex.short4 = shuffleWithRng(ex.short4, rng);
  return ex;
}

function generateUniqueExamForStudent(forceRandom = true) {
  const baseExam = examState.exams.find(e => e.id === examState.currentExamId) || examState.exams[0];
  const stuName = (document.getElementById("stu-fullname")?.value || "").trim();
  const stuCode = (document.getElementById("stu-code")?.value || "").trim();
  const salt = forceRandom ? `${Date.now()}-${Math.random()}` : `${stuName}|${stuCode}|${baseExam.id}`;
  const rng = seededRng(salt);
  const codeNum = Math.floor(100 + rng() * 900);
  activeVariantCode = `MĐ-${codeNum}`;
  activeGeneratedExam = generateParametricVariant(baseExam, rng);
  document.getElementById("exam-grading-result")?.classList.add("hidden");
  renderAssignmentTab();
  showToast(`Đã tự sinh đề mới (${activeVariantCode}) với số liệu & phương án mới!`);
}

function onStudentIdentityChange() {
  // Chế độ học sinh: không đổi đề khi nhập tên (tránh mất bài đang làm)
  if (typeof isStudentMode !== "undefined" && isStudentMode) return;
  const autoChk = document.getElementById("chk-auto-unique-per-student");
  if (!autoChk || !autoChk.checked) return;
  const stuName = (document.getElementById("stu-fullname")?.value || "").trim().toLowerCase();
  const stuCode = (document.getElementById("stu-code")?.value || "").trim().toLowerCase();
  const idKey = `${stuName}__${stuCode}__${examState.currentExamId}`;
  if ((stuName || stuCode) && idKey !== lastIdentityKey) {
    lastIdentityKey = idKey;
    generateUniqueExamForStudent(false);
  }
}

function getActiveExamForRender() {
  if (typeof currentLessonId === "string" && Array.isArray(examState.exams)) {
    const lessonExam = examState.exams.find(e => e.lessonId === currentLessonId);
    if (lessonExam && (!activeGeneratedExam || activeGeneratedExam.lessonId !== currentLessonId)) {
      examState.currentExamId = lessonExam.id;
    }
  }
  const baseExam = examState.exams.find(e => e.id === examState.currentExamId) || examState.exams[0];
  if (!activeGeneratedExam || activeGeneratedExam.id !== baseExam.id) {
    const stuName = (document.getElementById("stu-fullname")?.value || "").trim();
    const stuCode = (document.getElementById("stu-code")?.value || "").trim();
    const seed = stuName || stuCode ? `${stuName}|${stuCode}|${baseExam.id}` : `init-${baseExam.id}-${Date.now()}`;
    const rng = seededRng(seed);
    activeVariantCode = `MĐ-${Math.floor(100 + rng() * 900)}`;
    activeGeneratedExam = generateParametricVariant(baseExam, rng);
  }
  return activeGeneratedExam;
}

let isStudentMode = false;
let isTeacherPreviewingStudent = false;
let examSubmittedByStudent = false;


function isEnglishStudentExam(exam) {
  return Boolean(isStudentMode);
}

function applyStudentModeLayout() {
  const sidebar = document.getElementById("teacher-sidebar");
  const topTabs = document.getElementById("teacher-top-tabs");
  const mainEl = document.getElementById("workspace-main");
  const teacherControls = document.getElementById("teacher-only-assign-controls");
  const stuBanner = document.getElementById("student-azota-banner");
  const subLog = document.getElementById("teacher-submissions-log");
  const exitBtn = document.getElementById("btn-exit-student-preview");

  if (isStudentMode) {
    showAllSolutionsMode = false;
    if (sidebar) sidebar.classList.add("hidden");
    if (topTabs) topTabs.classList.add("hidden");
    if (mainEl) {
      mainEl.classList.remove("lg:col-span-9");
      mainEl.classList.add("lg:col-span-12", "max-w-4xl", "mx-auto", "w-full");
    }
    if (teacherControls) teacherControls.classList.add("hidden");
    if (stuBanner) stuBanner.classList.remove("hidden");
    if (subLog) subLog.classList.add("hidden");
    if (exitBtn) exitBtn.classList.toggle("hidden", !isTeacherPreviewingStudent);
  } else {
    if (sidebar) sidebar.classList.remove("hidden");
    if (topTabs) topTabs.classList.remove("hidden");
    if (mainEl) {
      mainEl.classList.remove("lg:col-span-12", "max-w-4xl", "mx-auto", "w-full");
      mainEl.classList.add("lg:col-span-9");
    }
    if (teacherControls) teacherControls.classList.remove("hidden");
    if (stuBanner) stuBanner.classList.add("hidden");
    if (subLog) subLog.classList.remove("hidden");
  }
}

function enterStudentPreviewMode() {
  isStudentMode = true;
  isTeacherPreviewingStudent = true;
  examSubmittedByStudent = false;
  showAllSolutionsMode = false;
  document.getElementById("exam-grading-result")?.classList.add("hidden");
  renderAssignmentTab();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function exitStudentMode() {
  isStudentMode = false;
  isTeacherPreviewingStudent = false;
  renderAssignmentTab();
}

function renderAssignmentTab() {
  applyStudentModeLayout();
  const exam = getActiveExamForRender();
  if (!exam) return;

  const enOnly = isEnglishStudentExam(exam);
  const stuTitleEl = document.getElementById("stu-banner-exam-title");
  if (stuTitleEl) stuTitleEl.textContent = enOnly ? exam.titleEn : `${exam.titleVi} (${exam.titleEn})`;
  const stuVarEl = document.getElementById("stu-banner-variant");
  if (stuVarEl) stuVarEl.textContent = enOnly ? `Exam Code: ${activeVariantCode}` : `Mã đề: ${activeVariantCode}`;
  const stuBanner = document.getElementById("student-azota-banner");
  if (stuBanner && enOnly) {
    const topTag = stuBanner.querySelector("span.bg-blue-900");
    if (topTag) topTag.textContent = "ONLINE ASSIGNMENT · NO LOGIN REQUIRED";
    const guideP = stuBanner.querySelector("p");
    if (guideP) {
      guideP.innerHTML = 'Instructions: Enter your <strong>Full Name</strong> and <strong>Class</strong> below &rarr; Complete all 3 sections (12 Multiple Choice · 2 True/False · 4 Short Answer) &rarr; Click <strong>"Submit &amp; Auto-Grade"</strong> to view your score and detailed solutions.';
    }
    const nameInp = document.getElementById("stu-fullname");
    if (nameInp && nameInp.previousElementSibling) nameInp.previousElementSibling.textContent = "Student Full Name *";
    if (nameInp) nameInp.placeholder = "e.g., Nguyen Minh Anh";
    const clsInp = document.getElementById("stu-class");
    if (clsInp && clsInp.previousElementSibling) clsInp.previousElementSibling.textContent = "Class *";
    if (clsInp) clsInp.placeholder = "e.g., 10A2";
    const codeInp = document.getElementById("stu-code");
    if (codeInp && codeInp.previousElementSibling) codeInp.previousElementSibling.textContent = "Student ID";
    if (codeInp) codeInp.placeholder = "e.g., STU01";
    document.querySelectorAll('button[onclick="submitAndGradeExam()"]').forEach(b => {
      b.innerHTML = '&#10004; Submit &amp; Auto-Grade';
    });
    const resetBtn = document.querySelector('button[onclick="resetExamInputs()"]');
    if (resetBtn) resetBtn.innerHTML = '&#8635; Clear &amp; Reset';
  }

  const pillsEl = document.getElementById("exam-selector-pills");
  pillsEl.innerHTML = examState.exams.map(e => {
    const active = e.id === exam.id;
    return `<button onclick="selectExam('${e.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${active ? 'pill-active' : 'pill-inactive'}">${e.titleVi}</button>`;
  }).join("");

  const nbCount = exam.mc12.filter(q => q.level === "NB").length + exam.short4.filter(q => q.level === "NB").length;
  const thCount = exam.mc12.filter(q => q.level === "TH").length + exam.short4.filter(q => q.level === "TH").length;
  const vdCount = exam.mc12.filter(q => q.level === "VD").length + exam.short4.filter(q => q.level === "VD").length;
  const vBadge = document.getElementById("exam-variant-badge"); if (vBadge) vBadge.textContent = "Mã đề tự sinh: " + activeVariantCode;
  let cleanBase = window.location.href.split("?")[0].split("#")[0];
  cleanBase = cleanBase.replace(/^(https?:\/\/)[a-z0-9]+--/i, "$1");
  const shareUrl = `${cleanBase}?mode=student&exam=${encodeURIComponent(exam.id)}#giao-bai-tap`;
  const shareInp = document.getElementById("assignment-share-link");
  if (shareInp) shareInp.value = shareUrl;
  const localWarn = document.getElementById("local-hosting-warning");
  if (localWarn) {
    const isLocal = window.location.protocol === "file:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    localWarn.classList.toggle("hidden", !isLocal);
  }
  const qrImg = document.getElementById("assignment-qr-img");
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(shareUrl)}`;
  }
  const webhookInp = document.getElementById("gsheets-webhook-url");
  if (webhookInp && !webhookInp.value) {
    webhookInp.value = (window.APP_CONFIG && window.APP_CONFIG.gsheetsWebhookUrl) || localStorage.getItem("math_gsheets_webhook_v1") || "";
  }
  document.getElementById("exam-matrix-summary").innerHTML =
    `Cấu trúc đề: <strong>12 TN</strong> · <strong>2 Đ/S (8 ý)</strong> · <strong>4 TLN</strong> &nbsp;|&nbsp; Phân bố: <strong>30% NB</strong> (${nbCount}) · <strong>50% TH</strong> (${thCount}) · <strong>20% VD</strong> (${vdCount})`;

  const area = document.getElementById("exam-questions-area");
  if (!document.getElementById("exam-anticheat-toolbar") && area && area.parentNode) {
    const bar = document.createElement("div");
    bar.id = "exam-anticheat-toolbar";
    bar.className = "space-y-2 no-print";
    bar.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-900 text-white rounded-xl px-4 py-3 border border-slate-700 shadow-xs">
        <div class="flex items-center gap-2.5">
          <span class="text-lg">&#9201;</span>
          <div>
            <div class="text-[11px] uppercase tracking-wider text-amber-300 font-bold">Thời gian làm bài (45 phút)</div>
            <div id="exam-countdown-timer" class="text-lg md:text-xl font-mono font-extrabold text-amber-400">${formatCountdownMMSS(examRemainingSeconds)}</div>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span id="exam-violation-badge" class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300">Thoát màn: ${screenViolationCount}/${MAX_SCREEN_VIOLATIONS}</span>
          <button id="btn-toggle-photo-shield" type="button" onclick="toggleScreenshotShield()" class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300 cursor-pointer">Chống chụp: BẬT</button>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-600">Thoát màn 2 lần &rarr; Tự nộp bài</span>
        </div>
      </div>
      <div id="exam-anticheat-alert" class="${screenViolationCount > 0 && !examIsSubmitted ? '' : 'hidden'} bg-rose-50 border-2 border-rose-400 text-rose-950 rounded-xl px-4 py-2.5 text-xs md:text-sm font-semibold"></div>
    `;
    area.parentNode.insertBefore(bar, area);
    startExamCountdownTimer();
  } else {
    updateAntiCheatStatusBar();
  }
  applyAntiScreenshotProtectionToArea();

  let html = "";

  // PART I: 12 MULTIPLE CHOICE
  html += `<div class="space-y-3">
    <div class="navy-header text-white px-4 py-2.5 rounded-xl font-extrabold text-sm">
      ${enOnly ? "PART I. MULTIPLE CHOICE QUESTIONS (12 QUESTIONS · 3.0 POINTS)" : "PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (12 CÂU · 3,0 ĐIỂM) — PART I. MULTIPLE CHOICE (12 QUESTIONS)"}
    </div>`;

  exam.mc12.forEach((q, idx) => {
    const lvlBadge = q.level === "NB"
      ? `<span class="bg-sky-100 text-sky-900 text-[11px] font-bold px-2 py-0.5 rounded">${enOnly ? "Recognition" : "Nhận biết (NB)"}</span>`
      : q.level === "TH"
      ? `<span class="bg-amber-100 text-amber-900 text-[11px] font-bold px-2 py-0.5 rounded">${enOnly ? "Comprehension" : "Thông hiểu (TH)"}</span>`
      : `<span class="bg-purple-100 text-purple-900 text-[11px] font-bold px-2 py-0.5 rounded">${enOnly ? "Application" : "Vận dụng cao (VD)"}</span>`;

    html += `<div class="border border-slate-200 rounded-xl p-4 bg-slate-50/40 space-y-2.5" id="exam-mc-card-${idx}">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="bg-blue-900 text-white text-xs font-extrabold px-2 py-0.5 rounded">${enOnly ? `Question ${idx + 1}` : `Câu ${idx + 1}`}</span>
            ${lvlBadge}
          </div>
          ${enOnly
            ? `<p class="font-bold text-sm md:text-base text-slate-900">${q.en || q.vi}</p>`
            : `<p class="font-bold text-sm text-slate-900">${q.vi}</p><p class="text-xs text-blue-800 italic">${q.en}</p>`}
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
        ${q.optionsVi.map((ov, oIdx) => {
          const oe = (q.optionsEn && q.optionsEn[oIdx]) || ov;
          const isAns = (!isStudentMode && showAllSolutionsMode) && oIdx === q.answer;
          return `<label class="flex items-start gap-2 ${isAns ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-400' : 'bg-white border-slate-200'} border hover:border-blue-400 rounded-lg px-3 py-2 cursor-pointer text-xs md:text-sm">
            <input type="radio" name="ex-mc-${idx}" value="${oIdx}" class="accent-blue-700 mt-1" />
            <div>
              ${enOnly
                ? `<div><strong class="text-blue-900">${String.fromCharCode(65 + oIdx)}.</strong> <span>${oe}</span></div>`
                : `<div><strong class="text-blue-900">${String.fromCharCode(65 + oIdx)}.</strong> <span>${ov}</span></div>${oe && oe !== ov ? `<div class="text-xs text-blue-700 italic">${oe}</div>` : ""}`}
            </div>
          </label>`;
        }).join("")}
      </div>
      <div id="ex-mc-fb-${idx}" class="${(!isStudentMode && showAllSolutionsMode) ? '' : 'hidden'} text-xs p-3 rounded-lg font-medium bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-1">
        ${enOnly
          ? `<div>&#10004; <strong>Correct Answer: ${String.fromCharCode(65 + q.answer)}</strong> — <strong>Solution:</strong> ${q.expEn || q.expVi || ""}</div>`
          : `<div>&#10004; <strong>Đáp án đúng: ${String.fromCharCode(65 + q.answer)}</strong> — <strong>Lời giải chi tiết:</strong> ${q.expVi || ""}</div>${q.expEn ? `<div class="italic text-emerald-800"><strong>Detailed Solution:</strong> ${q.expEn}</div>` : ""}`}
      </div>
    </div>`;
  });
  html += `</div>`;

  // PART II: 2 TRUE/FALSE QUESTIONS (4 SUB-ITEMS EACH)
  html += `<div class="space-y-3">
    <div class="navy-header text-white px-4 py-2.5 rounded-xl font-extrabold text-sm">
      ${enOnly ? "PART II. TRUE / FALSE QUESTIONS (2 QUESTIONS · 4 STATEMENTS EACH · 2.0 POINTS)" : "PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (2 CÂU · MỖI CÂU 4 Ý a, b, c, d · 2,0 ĐIỂM) — PART II. TRUE / FALSE"}
    </div>`;

  exam.tf2.forEach((tfQ, qIdx) => {
    const cleanTitleEn = (tfQ.titleEn || tfQ.titleVi).replace(/^Question\s*\d+\s*\([^)]+\):\s*/i, `Question ${qIdx + 1}: `);
    html += `<div class="border border-slate-200 rounded-xl p-4 bg-slate-50/40 space-y-3">
      <div>
        ${enOnly
          ? `<p class="font-extrabold text-sm md:text-base text-slate-950">${cleanTitleEn}</p>`
          : `<p class="font-extrabold text-sm text-slate-950">${tfQ.titleVi}</p><p class="text-xs text-blue-800 italic mt-0.5">${tfQ.titleEn}</p>`}
      </div>
      <div class="space-y-2">
        ${tfQ.items.map((it, iIdx) => `
          <div class="bg-white border border-slate-200 rounded-lg p-3 space-y-2 text-xs md:text-sm" id="ex-tf-row-${qIdx}-${iIdx}">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div class="space-y-0.5">
                ${enOnly
                  ? `<div class="font-semibold text-slate-900">${it.en || it.vi}</div>`
                  : `<div class="font-semibold text-slate-900">${it.vi}</div><div class="text-xs text-blue-700 italic">${it.en}</div>`}
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <label class="inline-flex items-center gap-1.5 cursor-pointer font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                  <input type="radio" name="ex-tf-${qIdx}-${iIdx}" value="true" class="accent-emerald-600" />
                  <span>${enOnly ? "True" : "Đúng (True)"}</span>
                </label>
                <label class="inline-flex items-center gap-1.5 cursor-pointer font-bold text-rose-800 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg">
                  <input type="radio" name="ex-tf-${qIdx}-${iIdx}" value="false" class="accent-rose-600" />
                  <span>${enOnly ? "False" : "Sai (False)"}</span>
                </label>
              </div>
            </div>
            <div class="${(!isStudentMode && showAllSolutionsMode) ? '' : 'hidden'} text-xs bg-blue-50/70 border-l-4 border-blue-600 px-3 py-2 text-blue-950 rounded-r">
              ${enOnly
                ? `<strong>Statement ${it.key}: ${it.answer ? "TRUE" : "FALSE"}.</strong> ${it.expEn || it.expVi || ""}`
                : `<strong>Đáp án ý ${it.key}: ${it.answer ? "ĐÚNG (TRUE)" : "SAI (FALSE)"}.</strong> ${it.expVi || ""} ${it.expEn ? `<span class="italic text-blue-800">(${it.expEn})</span>` : ""}`}
            </div>
          </div>
        `).join("")}
      </div>
      <div id="ex-tf-fb-${qIdx}" class="hidden text-xs p-3 rounded-lg font-medium space-y-1"></div>
    </div>`;
  });
  html += `</div>`;

  // PART III: 4 SHORT ANSWER QUESTIONS
  html += `<div class="space-y-3">
    <div class="navy-header text-white px-4 py-2.5 rounded-xl font-extrabold text-sm">
      ${enOnly ? "PART III. SHORT ANSWER QUESTIONS (4 QUESTIONS · 5.0 POINTS)" : "PHẦN III. CÂU HỎI TRẢ LỜI NGẮN (4 CÂU · 5,0 ĐIỂM) — PART III. SHORT ANSWER (4 QUESTIONS)"}
    </div>`;

  exam.short4.forEach((sq, idx) => {
    const lvlBadge = sq.level === "NB"
      ? `<span class="bg-sky-100 text-sky-900 text-[11px] font-bold px-2 py-0.5 rounded">${enOnly ? "Recognition" : "Nhận biết"}</span>`
      : sq.level === "TH"
      ? `<span class="bg-amber-100 text-amber-900 text-[11px] font-bold px-2 py-0.5 rounded">${enOnly ? "Comprehension" : "Thông hiểu"}</span>`
      : `<span class="bg-purple-100 text-purple-900 text-[11px] font-bold px-2 py-0.5 rounded">${enOnly ? "Application" : "Vận dụng cao"}</span>`;

    html += `<div class="border border-slate-200 rounded-xl p-4 bg-slate-50/40 space-y-2.5">
      <div class="flex items-center gap-2">
        ${lvlBadge}
        ${enOnly
          ? `<span class="font-bold text-sm md:text-base text-slate-900">${sq.en || sq.vi}</span>`
          : `<span class="font-bold text-sm text-slate-900">${sq.vi}</span>`}
      </div>
      ${enOnly ? "" : `<p class="text-xs text-blue-800 italic">${sq.en}</p>`}
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <span class="text-xs font-bold text-slate-700">${enOnly ? "Your answer:" : "Đáp án của em / Your answer:"}</span>
        <input id="ex-short-${idx}" type="text" placeholder="${enOnly ? "Enter your answer..." : "Nhập đáp án..."}" class="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-bold text-blue-950 w-56 focus:outline-none focus:border-blue-600" />
      </div>
      <div id="ex-short-fb-${idx}" class="${(!isStudentMode && showAllSolutionsMode) ? '' : 'hidden'} text-xs p-3 rounded-lg font-medium bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-1">
        ${enOnly
          ? `<div>&#10004; <strong>Correct Answer: ${(sq.answers || [])[0] || ""}</strong> — <strong>Solution:</strong> ${sq.expEn || sq.expVi || ""}</div>`
          : `<div>&#10004; <strong>Đáp số chuẩn: ${(sq.answers || [])[0] || ""}</strong> — <strong>Lời giải chi tiết:</strong> ${sq.expVi || ""}</div>${sq.expEn ? `<div class="italic text-emerald-800"><strong>Detailed Solution:</strong> ${sq.expEn}</div>` : ""}`}
      </div>
    </div>`;
  });
  html += `</div>`;

  area.innerHTML = html;
  renderSubmissionsTable();
  if (typeof renderMathInElement === "function") {
    renderMathInElement(area, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true }
      ],
      throwOnError: false
    });
  }
}

function normalizeShortAns(val) {
  return String(val || "").trim().replace(/\s+/g, "").replace(/,/g, ".").toLowerCase();
}


const EXAM_DURATION_SECONDS = 45 * 60;
const MAX_SCREEN_VIOLATIONS = 2;
let examRemainingSeconds = EXAM_DURATION_SECONDS;
let examTimerInterval = null;
let screenViolationCount = 0;
let examIsSubmitted = false;
let lastViolationTimestamp = 0;

function formatCountdownMMSS(sec) {
  const safe = Math.max(0, Number(sec) || 0);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function updateAntiCheatStatusBar() {
  const timerEl = document.getElementById("exam-countdown-timer");
  const violEl = document.getElementById("exam-violation-badge");
  const warnBox = document.getElementById("exam-anticheat-alert");
  if (timerEl) {
    timerEl.textContent = formatCountdownMMSS(examRemainingSeconds);
    if (examRemainingSeconds <= 300) {
      timerEl.className = "text-lg md:text-xl font-mono font-extrabold text-rose-600 animate-pulse";
    } else {
      timerEl.className = "text-lg md:text-xl font-mono font-extrabold text-amber-400";
    }
  }
  if (violEl) {
    violEl.textContent = `Thoát màn: ${screenViolationCount}/${MAX_SCREEN_VIOLATIONS}`;
    violEl.className = screenViolationCount >= 1
      ? "px-3 py-1 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800 border border-rose-300"
      : "px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300";
  }
  if (warnBox && screenViolationCount > 0 && !examIsSubmitted) {
    warnBox.classList.remove("hidden");
    warnBox.innerHTML = `&#9888;&#65039; <strong>CẢNH BÁO CHỐNG GIAN LẬN (${screenViolationCount}/${MAX_SCREEN_VIOLATIONS}):</strong> Hệ thống ghi nhận học sinh đã rời khỏi màn hình làm bài. Thoát màn hình đủ <strong>${MAX_SCREEN_VIOLATIONS} lần</strong> hệ thống sẽ <strong>tự động nộp bài</strong>!`;
  }
}

function startExamCountdownTimer() {
  if (examTimerInterval) clearInterval(examTimerInterval);
  examTimerInterval = setInterval(() => {
    if (examIsSubmitted) {
      clearInterval(examTimerInterval);
      return;
    }
    const assignPanel = document.getElementById("panel-assignment");
    const isAssignVisible = assignPanel && !assignPanel.classList.contains("hidden");
    if (!isAssignVisible && !isStudentMode) return;

    examRemainingSeconds--;
    updateAntiCheatStatusBar();
    if (examRemainingSeconds <= 0) {
      examRemainingSeconds = 0;
      updateAntiCheatStatusBar();
      clearInterval(examTimerInterval);
      submitAndGradeExam(true, "Hết giờ làm bài 45 phút");
    }
  }, 1000);
}

function resetExamSessionTimerAndViolations() {
  examRemainingSeconds = EXAM_DURATION_SECONDS;
  screenViolationCount = 0;
  examIsSubmitted = false;
  lastViolationTimestamp = 0;
  const warnBox = document.getElementById("exam-anticheat-alert");
  if (warnBox) warnBox.classList.add("hidden");
  updateAntiCheatStatusBar();
  startExamCountdownTimer();
}

function recordScreenExitViolation() {
  if (examIsSubmitted) return;
  const assignPanel = document.getElementById("panel-assignment");
  const isAssignVisible = assignPanel && !assignPanel.classList.contains("hidden");
  if (!isAssignVisible && !isStudentMode) return;

  const now = Date.now();
  if (now - lastViolationTimestamp < 1200) return;
  lastViolationTimestamp = now;

  flashExamBlurShield(1400);
  screenViolationCount++;
  updateAntiCheatStatusBar();

  if (screenViolationCount >= MAX_SCREEN_VIOLATIONS) {
    submitAndGradeExam(true, `Thoát màn hình ${MAX_SCREEN_VIOLATIONS}/${MAX_SCREEN_VIOLATIONS} lần`);
  } else {
    showToast(`Cảnh báo lần ${screenViolationCount}/${MAX_SCREEN_VIOLATIONS}: Không rời khỏi màn hình làm bài! Thoát thêm 1 lần sẽ tự động nộp bài.`);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    recordScreenExitViolation();
  }
});

window.addEventListener("blur", () => {
  setTimeout(() => {
    if (!document.hasFocus()) {
      recordScreenExitViolation();
    }
  }, 150);
});



let screenshotShieldEnabled = true;
let blurFlashTimeout = null;

function isExamSessionActive() {
  if (examIsSubmitted) return false;
  const assignPanel = document.getElementById("panel-assignment");
  const isAssignVisible = assignPanel && !assignPanel.classList.contains("hidden");
  return Boolean(isAssignVisible || isStudentMode);
}

function flashExamBlurShield(durationMs = 1400) {
  const area = document.getElementById("exam-questions-area");
  if (!area || !screenshotShieldEnabled) return;
  area.classList.add("exam-blur-active");
  if (blurFlashTimeout) clearTimeout(blurFlashTimeout);
  blurFlashTimeout = setTimeout(() => {
    area.classList.remove("exam-blur-active");
  }, durationMs);
}

function toggleScreenshotShield() {
  screenshotShieldEnabled = !screenshotShieldEnabled;
  const layer = document.getElementById("exam-anti-photo-watermark");
  const btn = document.getElementById("btn-toggle-photo-shield");
  const area = document.getElementById("exam-questions-area");
  if (layer) layer.classList.toggle("hidden", !screenshotShieldEnabled);
  if (!screenshotShieldEnabled && area) area.classList.remove("exam-blur-active");
  if (btn) {
    btn.textContent = screenshotShieldEnabled ? "Chống chụp: BẬT" : "Chống chụp: TẮT";
    btn.className = screenshotShieldEnabled
      ? "px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300 cursor-pointer"
      : "px-2.5 py-1 rounded-full text-xs font-bold bg-slate-700 text-slate-300 border border-slate-500 cursor-pointer";
  }
  showToast(screenshotShieldEnabled ? "Đã bật lớp chống chụp màn hình & nhiễu chống chụp thiết bị khác!" : "Đã tắt lớp chống chụp màn hình.");
}

function applyAntiScreenshotProtectionToArea() {
  const area = document.getElementById("exam-questions-area");
  if (!area) return;
  area.classList.add("exam-protected-area");
  if (screenshotShieldEnabled && !document.getElementById("exam-anti-photo-watermark")) {
    const wm = document.createElement("div");
    wm.id = "exam-anti-photo-watermark";
    wm.className = "anti-photo-grid-layer";
    area.appendChild(wm);
  }
  if (!area.dataset.shieldBound) {
    area.dataset.shieldBound = "1";
    area.addEventListener("contextmenu", (e) => {
      if (screenshotShieldEnabled && isExamSessionActive()) {
        e.preventDefault();
        flashExamBlurShield(900);
        showToast("Chế độ chống gian lận đang bật: không sao chép/chuột phải trên đề thi!");
      }
    });
    area.addEventListener("copy", (e) => {
      if (screenshotShieldEnabled && isExamSessionActive()) {
        e.preventDefault();
        flashExamBlurShield(900);
      }
    });
  }
}

window.addEventListener("keydown", (e) => {
  if (!screenshotShieldEnabled || !isExamSessionActive()) return;
  const isPrintScreen = e.key === "PrintScreen" || e.keyCode === 44;
  const isSnipCombo = (e.ctrlKey || e.metaKey) && e.shiftKey && ["s", "i", "j", "c"].includes(String(e.key || "").toLowerCase());
  if (isPrintScreen || isSnipCombo) {
    flashExamBlurShield(1800);
    recordScreenExitViolation();
  }
});

window.addEventListener("keyup", (e) => {
  if (!screenshotShieldEnabled || !isExamSessionActive()) return;
  if (e.key === "PrintScreen" || e.keyCode === 44) {
    flashExamBlurShield(1800);
    recordScreenExitViolation();
  }
});


function escHtmlSafe(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function buildSubmitNotice(enOnly, fullName, sentToTeacher) {
  const nm = escHtmlSafe(fullName);
  const note = sentToTeacher
    ? (enOnly
        ? `&#10004; The result of <strong>${nm}</strong> has been sent to your teacher.`
        : `&#10004; Kết quả của <strong>${nm}</strong> đã được gửi cho giáo viên.`)
    : (enOnly
        ? `&#9888; Your teacher has not enabled automatic score collection, so this result is saved on this device only. Please press <strong>Copy my result</strong> and send it to your teacher.`
        : `&#9888; Giáo viên chưa bật nhận điểm tự động nên kết quả chỉ lưu trên máy này. Hãy bấm <strong>Sao chép kết quả</strong> rồi gửi cho thầy/cô.`);
  const cls = sentToTeacher ? "bg-sky-50 border-sky-300 text-sky-950" : "bg-amber-50 border-amber-400 text-amber-950";
  return `<div class="mt-2 ${cls} border text-xs md:text-sm font-bold px-3.5 py-2 rounded-xl">${note}</div>
    <div class="mt-2 flex flex-wrap gap-2"><button type="button" onclick="exitFullscreenAndReview()" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-lg">&#128275; ${enOnly ? "Exit fullscreen &amp; review my answers" : "Thoát toàn màn hình &amp; Xem lại bài làm"}</button><button type="button" onclick="copySubmissionResult()" class="bg-blue-700 hover:bg-blue-800 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-lg">&#128203; ${enOnly ? "Copy my result" : "Sao chép kết quả"}</button></div>`;
}

function copySubmissionResult() {
  const r = examState.submissions[0];
  if (!r) return;
  const txt = `Họ tên: ${r.name} | Lớp: ${r.stuClass} | Mã HS: ${r.stuCode} | ${r.examTitle} | Điểm: ${r.score}/10 | ${r.detail} | ${r.time}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => showToast("Đã sao chép kết quả! Hãy dán và gửi cho giáo viên.")).catch(() => showToast(txt));
  } else {
    showToast(txt);
  }
}

function exitFullscreenAndReview() {
  if (typeof window.releaseExamGuard === "function") window.releaseExamGuard();
  const fab = document.getElementById("exam-review-fab");
  if (fab) fab.remove();
  const area = document.getElementById("exam-questions-area");
  if (area) {
    area.classList.remove("exam-blur-active");
    setTimeout(() => area.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
  }
  showToast("Đã thoát toàn màn hình. Cuộn xuống để xem lại bài làm và lời giải.");
}

function lockExamAfterSubmit(enOnly) {
  examSubmittedByStudent = true;
  if (!document.getElementById("exam-review-fab")) {
    const fab = document.createElement("button");
    fab.id = "exam-review-fab";
    fab.type = "button";
    fab.onclick = exitFullscreenAndReview;
    fab.className = "fixed bottom-4 right-4 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm md:text-base px-4 py-3 rounded-full shadow-2xl";
    fab.style.zIndex = "100000";
    fab.innerHTML = enOnly ? "&#128275; Exit fullscreen &amp; review my answers" : "&#128275; Thoát toàn màn hình &amp; Xem lại bài làm";
    (document.getElementById("panel-assignment") || document.body).appendChild(fab);
  }
  if (typeof window.releaseExamGuard === "function") window.releaseExamGuard();
  document.querySelectorAll("#exam-questions-area input, #stu-fullname, #stu-class, #stu-code").forEach(el => { el.disabled = true; });
  document.querySelectorAll('button[onclick="submitAndGradeExam()"]').forEach(b => {
    b.disabled = true;
    b.classList.add("opacity-50", "cursor-not-allowed");
  });
}

function unlockExamForRetry() {
  examSubmittedByStudent = false;
  const fab = document.getElementById("exam-review-fab");
  if (fab) fab.remove();
  document.querySelectorAll("#exam-questions-area input, #stu-fullname, #stu-class, #stu-code").forEach(el => { el.disabled = false; });
  document.querySelectorAll('button[onclick="submitAndGradeExam()"]').forEach(b => {
    b.disabled = false;
    b.classList.remove("opacity-50", "cursor-not-allowed");
  });
}

function submitAndGradeExam(isAutoSubmit = false, autoReason = "") {
  if (examIsSubmitted) return;
  const exam = getActiveExamForRender();
  const enOnly = isEnglishStudentExam(exam);
  const nameEl = document.getElementById("stu-fullname"), classEl = document.getElementById("stu-class");
  if (!isAutoSubmit && (!nameEl.value.trim() || !classEl.value.trim())) {
    showToast(enOnly ? "Please enter your Full Name and Class before submitting." : "Vui lòng nhập Họ và tên và Lớp trước khi nộp bài!");
    const miss = !nameEl.value.trim() ? nameEl : classEl;
    miss.scrollIntoView({ behavior: "smooth", block: "center" });
    miss.focus();
    return;
  }
  const fullName = document.getElementById("stu-fullname").value.trim() || (enOnly ? "Anonymous Student" : "Học sinh ẩn danh");
  const stuClass = document.getElementById("stu-class").value.trim() || (enOnly ? "N/A" : "Chưa ghi lớp");
  const stuCode = document.getElementById("stu-code").value.trim() || "-";

  // 1. Grade 12 MC (0.25đ each = 3.0đ)
  let mcCorrect = 0;
  exam.mc12.forEach((q, idx) => {
    const sel = document.querySelector(`input[name="ex-mc-${idx}"]:checked`);
    const fb = document.getElementById(`ex-mc-fb-${idx}`);
    fb.classList.remove("hidden");
    if (sel && Number(sel.value) === q.answer) {
      mcCorrect++;
      fb.className = "text-xs p-3 rounded-lg font-medium bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-1";
      fb.innerHTML = enOnly
        ? `<div>&#10004; <strong>Correct!</strong> ${q.expEn || q.expVi || ""}</div>`
        : `<div>&#10004; <strong>Đúng / Correct!</strong> ${q.expVi || ""}</div>${q.expEn ? `<div class="italic text-emerald-800">${q.expEn}</div>` : ""}`;
    } else {
      fb.className = "text-xs p-3 rounded-lg font-medium bg-rose-50 border border-rose-300 text-rose-950 space-y-1";
      fb.innerHTML = enOnly
        ? `<div>&#10008; <strong>Incorrect.</strong> Correct answer: <strong>${String.fromCharCode(65 + q.answer)}</strong>. ${q.expEn || q.expVi || ""}</div>`
        : `<div>&#10008; <strong>Sai / Incorrect.</strong> Đáp án đúng: <strong>${String.fromCharCode(65 + q.answer)}</strong>. ${q.expVi || ""}</div>${q.expEn ? `<div class="italic text-rose-800">${q.expEn}</div>` : ""}`;
    }
  });

  // 2. Grade 2 TF x 4 sub-items (0.25đ per sub-item = 1.0đ/câu -> 2.0đ total)
  let tfSubCorrect = 0;
  let tfSubTotal = 0;
  exam.tf2.forEach((tfQ, qIdx) => {
    let qSubCorrect = 0;
    tfQ.items.forEach((it, iIdx) => {
      tfSubTotal++;
      const sel = document.querySelector(`input[name="ex-tf-${qIdx}-${iIdx}"]:checked`);
      const row = document.getElementById(`ex-tf-row-${qIdx}-${iIdx}`);
      const userBool = sel ? (sel.value === "true") : null;
      if (userBool === it.answer) {
        tfSubCorrect++;
        qSubCorrect++;
        row.classList.add("border-emerald-400", "bg-emerald-50/40");
      } else {
        row.classList.add("border-rose-300", "bg-rose-50/40");
      }
    });
    const fb = document.getElementById(`ex-tf-fb-${qIdx}`);
    fb.classList.remove("hidden");
    fb.className = "text-xs p-3 rounded-lg font-medium bg-blue-50 border border-blue-200 text-blue-950 space-y-1";
    fb.innerHTML = enOnly
      ? `<div>Correct: <strong>${qSubCorrect}/4 statements</strong> — <strong>Detailed Solutions:</strong></div>` +
        tfQ.items.map(x => `<div>• <strong>${x.key}) ${x.answer ? "True" : "False"}:</strong> ${x.expEn || x.expVi || ""}</div>`).join("")
      : `<div>Đúng <strong>${qSubCorrect}/4 ý</strong> — <strong>Đáp án &amp; Lời giải chi tiết:</strong></div>` +
        tfQ.items.map(x => `<div>• <strong>${x.key}) ${x.answer ? "Đúng (True)" : "Sai (False)"}:</strong> ${x.expVi || ""} ${x.expEn ? `<span class="italic text-blue-800">(${x.expEn})</span>` : ""}</div>`).join("");
  });

  // 3. Grade 4 Short Answer (1.25đ each = 5.0đ)
  let shortCorrect = 0;
  exam.short4.forEach((sq, idx) => {
    const inp = document.getElementById(`ex-short-${idx}`);
    const fb = document.getElementById(`ex-short-fb-${idx}`);
    const userNorm = normalizeShortAns(inp ? inp.value : "");
    const acceptedNorms = (sq.answers || []).map(normalizeShortAns);
    fb.classList.remove("hidden");
    if (userNorm !== "" && acceptedNorms.includes(userNorm)) {
      shortCorrect++;
      fb.className = "text-xs p-3 rounded-lg font-medium bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-1";
      fb.innerHTML = enOnly
        ? `<div>&#10004; <strong>Correct!</strong> ${sq.expEn || sq.expVi || ""}</div>`
        : `<div>&#10004; <strong>Chính xác / Correct!</strong> ${sq.expVi || ""}</div>${sq.expEn ? `<div class="italic text-emerald-800">${sq.expEn}</div>` : ""}`;
    } else {
      fb.className = "text-xs p-3 rounded-lg font-medium bg-rose-50 border border-rose-300 text-rose-950 space-y-1";
      fb.innerHTML = enOnly
        ? `<div>&#10008; <strong>Correct Answer: ${(sq.answers || [])[0] || ""}</strong> — ${sq.expEn || sq.expVi || ""}</div>`
        : `<div>&#10008; <strong>Đáp án chuẩn: ${(sq.answers || [])[0] || ""}</strong> — ${sq.expVi || ""}</div>${sq.expEn ? `<div class="italic text-rose-800">${sq.expEn}</div>` : ""}`;
    }
  });

  const ptMC = mcCorrect * 0.25;
  const ptTF = tfSubCorrect * 0.25;
  const ptShort = shortCorrect * 1.25;
  const totalScore = (ptMC + ptTF + ptShort).toFixed(2);

  const resBox = document.getElementById("exam-grading-result");
  resBox.classList.remove("hidden");
  const autoBannerNote = isAutoSubmit
    ? `<div class="bg-rose-100 border border-rose-400 text-rose-950 text-xs md:text-sm font-extrabold px-3.5 py-2 rounded-xl">&#9888;&#65039; Bài làm đã được nộp tự động do: ${autoReason || "vi phạm thoát màn hình 2 lần / hết thời gian 45 phút"}.</div>`
    : "";
  resBox.innerHTML = enOnly ? `
    ${autoBannerNote}
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-xs font-extrabold uppercase text-emerald-800">AUTO-GRADED ASSIGNMENT RESULT</div>
        <div class="text-base font-extrabold text-slate-900 mt-0.5">Student: ${fullName} · Class: ${stuClass} · ID: ${stuCode}</div>
      </div>
      <div class="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-center shadow">
        <div class="text-[11px] uppercase font-bold opacity-90">Total Score</div>
        <div class="text-2xl font-extrabold">${totalScore} / 10</div>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-xs font-bold text-slate-800">
      <div class="bg-white border border-emerald-200 rounded-lg p-2.5">Part I (12 MC): <strong>${mcCorrect}/12</strong> (${ptMC.toFixed(2)} pts)</div>
      <div class="bg-white border border-emerald-200 rounded-lg p-2.5">Part II (2 T/F × 4): <strong>${tfSubCorrect}/${tfSubTotal}</strong> (${ptTF.toFixed(2)} pts)</div>
      <div class="bg-white border border-emerald-200 rounded-lg p-2.5">Part III (4 Short): <strong>${shortCorrect}/4</strong> (${ptShort.toFixed(2)} pts)</div>
    </div>
  ` : `
    ${autoBannerNote}
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-xs font-extrabold uppercase text-emerald-800">KẾT QUẢ CHẤM TỰ ĐỘNG / AUTO-GRADED RESULT</div>
        <div class="text-base font-extrabold text-slate-900 mt-0.5">Học sinh: ${fullName} · Lớp: ${stuClass} · Mã HS: ${stuCode}</div>
      </div>
      <div class="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-center shadow">
        <div class="text-[11px] uppercase font-bold opacity-90">Tổng điểm</div>
        <div class="text-2xl font-extrabold">${totalScore} / 10</div>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-xs font-bold text-slate-800">
      <div class="bg-white border border-emerald-200 rounded-lg p-2.5">Phần I (12 TN): <strong>${mcCorrect}/12 câu</strong> (${ptMC.toFixed(2)}đ)</div>
      <div class="bg-white border border-emerald-200 rounded-lg p-2.5">Phần II (2 Đ/S × 4 ý): <strong>${tfSubCorrect}/${tfSubTotal} ý</strong> (${ptTF.toFixed(2)}đ)</div>
      <div class="bg-white border border-emerald-200 rounded-lg p-2.5">Phần III (4 Trả lời ngắn): <strong>${shortCorrect}/4 câu</strong> (${ptShort.toFixed(2)}đ)</div>
    </div>
  `;

  examIsSubmitted = true;
  const qAreaEl = document.getElementById("exam-questions-area");
  if (qAreaEl) qAreaEl.classList.remove("exam-blur-active");
  if (examTimerInterval) clearInterval(examTimerInterval);
  const autoTag = isAutoSubmit ? ` [Tự động nộp: ${autoReason || "Chống gian lận/Hết giờ"}]` : "";
  const durationSec = Math.max(0, Math.round(EXAM_DURATION_SECONDS - examRemainingSeconds));
  const subRecord = {
    name: fullName,
    stuClass,
    stuCode,
    examTitle: `${exam.titleVi} [${activeVariantCode}]${autoTag}`,
    variant: activeVariantCode,
    score: totalScore,
    total: Number(totalScore),
    ptMC: Number(ptMC.toFixed(2)),
    ptTF: Number(ptTF.toFixed(2)),
    ptSA: Number(ptShort.toFixed(2)),
    mcCorrect,
    tfCorrect: tfSubCorrect,
    saCorrect: shortCorrect,
    violations: screenViolationCount,
    durationSec,
    detail: `Tổng ${totalScore}/10 · TN ${mcCorrect}/12 (${ptMC.toFixed(2)}đ) · Đ/S ${tfSubCorrect}/${tfSubTotal} (${ptTF.toFixed(2)}đ) · TLN ${shortCorrect}/4 (${ptShort.toFixed(2)}đ) · Thoát màn: ${screenViolationCount}/${MAX_SCREEN_VIOLATIONS}`,
    time: new Date().toLocaleString("vi-VN")
  };
  examState.submissions.unshift(subRecord);
  saveExamState();
  const webhookUrl = ((window.APP_CONFIG && window.APP_CONFIG.gsheetsWebhookUrl) || localStorage.getItem("math_gsheets_webhook_v1") || document.getElementById("gsheets-webhook-url")?.value || "").trim();
  if (webhookUrl) {
    fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(subRecord)
    }).catch(() => {});
  }
  renderSubmissionsTable();
  if (typeof renderMathInElement === "function") {
    renderMathInElement(document.getElementById("exam-questions-area"), {
      delimiters: [{ left: "$", right: "$", display: false }],
      throwOnError: false
    });
  }
  resBox.insertAdjacentHTML("beforeend", buildSubmitNotice(enOnly, fullName, !!webhookUrl));
  lockExamAfterSubmit(enOnly);
  resBox.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast(`Đã chấm xong cho ${fullName}: ${totalScore}/10 điểm!`);
}

function resetExamInputs() {
  unlockExamForRetry();
  document.getElementById("exam-grading-result").classList.add("hidden");
  resetExamSessionTimerAndViolations();
  renderAssignmentTab();
}

// ===== Xem điểm tất cả học sinh từ Google Sheets + xuất Excel =====
let cloudSubmissions = null;
let cloudLoadedAt = "";

function getSubmissionSource() {
  return cloudSubmissions || examState.submissions;
}

function getWebhookUrlNow() {
  return ((window.APP_CONFIG && window.APP_CONFIG.gsheetsWebhookUrl) ||
    localStorage.getItem("math_gsheets_webhook_v1") ||
    (document.getElementById("gsheets-webhook-url") || {}).value || "").trim();
}

function setCloudStatus(html, cls) {
  const el = document.getElementById("cloud-status");
  if (!el) return;
  el.className = "text-xs md:text-sm font-bold " + cls;
  el.innerHTML = html;
}

async function loadCloudScores() {
  const url = getWebhookUrlNow();
  const keyInp = document.getElementById("teacher-key-input");
  const key = ((keyInp && keyInp.value) || localStorage.getItem("math_teacher_key_v1") || "").trim();
  if (!url) {
    setCloudStatus("Chưa có đường dẫn Google Sheets. Hãy dán vào file js/config.js (xem hướng dẫn).", "text-rose-700");
    return;
  }
  if (!key) {
    setCloudStatus("Hãy nhập Mã giáo viên (chính là TEACHER_KEY trong Apps Script).", "text-rose-700");
    if (keyInp) keyInp.focus();
    return;
  }
  localStorage.setItem("math_teacher_key_v1", key);
  setCloudStatus("Đang tải điểm từ Google Sheets...", "text-sky-700");
  try {
    const res = await fetch(url + (url.indexOf("?") >= 0 ? "&" : "?") + "action=list&key=" + encodeURIComponent(key), { method: "GET" });
    const rawText = await res.text();
    let data = null;
    try { data = JSON.parse(rawText); } catch (_) { data = null; }
    if (!data) throw new Error("Mã Apps Script đang là bản CŨ (chưa trả điểm về web). Hãy thay bằng apps-script/Code.gs và triển khai Phiên bản mới");
    if (!data.ok) throw new Error(data.error || "Không đọc được dữ liệu.");
    cloudSubmissions = data.rows.map(r => ({
      name: String(r.name || ""),
      stuClass: String(r.stuClass || ""),
      stuCode: String(r.stuCode || ""),
      examTitle: String(r.examTitle || ""),
      score: Number(r.score || 0).toFixed(2),
      detail: String(r.detail || ""),
      time: String(r.time || ""),
      ptMC: r.ptMC, ptTF: r.ptTF, ptSA: r.ptSA,
      mcCorrect: r.mcCorrect, tfCorrect: r.tfCorrect, saCorrect: r.saCorrect,
      violations: r.violations, durationMin: r.durationMin
    })).reverse();
    cloudLoadedAt = new Date().toLocaleTimeString("vi-VN");
    renderSubmissionsTable();
    setCloudStatus("&#10004; Đã tải " + cloudSubmissions.length + " lượt nộp của tất cả học sinh từ Google Sheets lúc " + cloudLoadedAt + ".", "text-emerald-700");
  } catch (err) {
    setCloudStatus("Không tải được: " + escHtmlSafe(String((err && err.message) || err).replace(/\.+$/, "")) + ". Kiểm tra: đường dẫn kết thúc bằng /exec, quyền truy cập là 'Bất kỳ ai', đã triển khai phiên bản mới, và mã giáo viên đúng.", "text-rose-700");
  }
}

async function testSheetsConnection() {
  const url = getWebhookUrlNow();
  const keyInp = document.getElementById("teacher-key-input");
  const key = ((keyInp && keyInp.value) || localStorage.getItem("math_teacher_key_v1") || "").trim();
  const lines = [];
  const say = (ok, msg) => {
    lines.push(`<div class="${ok === true ? "text-emerald-700" : ok === false ? "text-rose-700" : "text-amber-700"}">${ok === true ? "&#10004;" : ok === false ? "&#10008;" : "&#9888;"} ${msg}</div>`);
    setCloudStatus(lines.join(""), "text-slate-700");
  };
  const fetchText = async (u, opts) => { const r = await fetch(u, opts); return r.text(); };
  const tryJson = (t) => { try { return JSON.parse(t); } catch (_) { return null; } };
  setCloudStatus("Đang kiểm tra kết nối...", "text-sky-700");
  if (!url) { say(false, "Chưa có đường dẫn Google Sheets. Hãy dán vào file <b>js/config.js</b> (xem HUONG-DAN-XEM-DIEM.md)."); return; }
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(url)) {
    say(false, "Đường dẫn chưa đúng dạng <code>https://script.google.com/macros/s/.../exec</code> (phải kết thúc bằng <b>/exec</b>).");
    return;
  }
  say(true, "Đường dẫn đúng định dạng.");
  let txt;
  try { txt = await fetchText(url); } catch (err) {
    say(false, "Không kết nối được tới Apps Script. Kiểm tra: đã <b>Triển khai</b> ứng dụng web, quyền truy cập là <b>Bất kỳ ai</b>, và đường dẫn chép đủ.");
    return;
  }
  if (/hoạt động/i.test(txt)) say(true, "Apps Script đang chạy và truy cập được từ web.");
  else { say(false, "Đường dẫn trả về trang khác (thường là trang đăng nhập Google). Hãy đặt quyền truy cập là <b>Bất kỳ ai</b> rồi triển khai lại."); return; }
  if (!key) { say(null, "Nhập <b>Mã giáo viên</b> rồi bấm lại để kiểm tra việc gửi và đọc điểm đầy đủ."); return; }
  const listUrl = url + "?action=list&key=" + encodeURIComponent(key);
  let listTxt;
  try { listTxt = await fetchText(listUrl); } catch (_) { say(false, "Không đọc được danh sách điểm."); return; }
  let data = tryJson(listTxt);
  if (!data) { say(false, "Mã Apps Script là <b>BẢN CŨ</b> (chưa có chức năng trả điểm về web). Hãy thay bằng nội dung file <b>apps-script/Code.gs</b> rồi <b>Triển khai → Phiên bản mới</b>."); return; }
  if (!data.ok) { say(false, escHtmlSafe(String(data.error || "Không đọc được dữ liệu").replace(/\.+$/, "")) + "."); return; }
  say(true, "Mã giáo viên đúng. Đọc được " + data.rows.length + " lượt nộp hiện có trong Google Sheets.");
  if (!confirm("Hệ thống sẽ gửi thử 1 dòng 'KIEM TRA KET NOI' vào Google Sheets để kiểm tra (thầy/cô có thể xóa dòng này sau). Tiếp tục?")) return;
  const testCode = "T" + String(Date.now()).slice(-6);
  try {
    await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name: "KIEM TRA KET NOI", stuClass: "TEST", stuCode: testCode, examTitle: "Dòng kiểm tra - có thể xóa", score: "0.00", detail: "test", time: new Date().toLocaleString("vi-VN") }) });
  } catch (_) { say(false, "Gửi dòng kiểm tra thất bại (lỗi mạng)."); return; }
  say(null, "Đã gửi dòng kiểm tra, đang chờ Google Sheets cập nhật...");
  await new Promise(r => setTimeout(r, 2500));
  try {
    const d2 = tryJson(await fetchText(listUrl));
    if (d2 && d2.ok && d2.rows.some(r => r.stuCode === testCode)) {
      say(true, "<b>KẾT NỐI HOÀN CHỈNH:</b> học sinh nộp bài → điểm vào Google Sheets → thầy/cô tải về web đều thành công. (Có thể xóa dòng 'KIEM TRA KET NOI' trong bảng tính.)");
    } else {
      say(false, "Đã gửi nhưng chưa thấy dòng kiểm tra trong Google Sheets. Hãy đợi vài giây rồi bấm lại; nếu vẫn không thấy, kiểm tra quyền <b>Bất kỳ ai</b> và đã triển khai <b>Phiên bản mới</b>.");
    }
  } catch (_) { say(false, "Không đọc lại được dữ liệu sau khi gửi thử."); }
}

function showLocalScores() {
  cloudSubmissions = null;
  renderSubmissionsTable();
  setCloudStatus("Đang xem điểm lưu trên trình duyệt này (chỉ gồm bài nộp làm trên máy này).", "text-slate-600");
}

function csvSafe(v) {
  const s = String(v === undefined || v === null ? "" : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function crc32Bytes(bytes) {
  if (!crc32Bytes.table) {
    crc32Bytes.table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      crc32Bytes.table[n] = c >>> 0;
    }
  }
  let crc = -1;
  for (let i = 0; i < bytes.length; i++) crc = crc32Bytes.table[(crc ^ bytes[i]) & 255] ^ (crc >>> 8);
  return (crc ^ -1) >>> 0;
}

function zipStore(files) {
  const enc = new TextEncoder();
  const parts = [], central = [];
  let offset = 0;
  const u16 = n => [n & 255, (n >>> 8) & 255];
  const u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
  const time = 0, date = ((2025 - 1980) << 9) | (1 << 5) | 1;
  for (const name of Object.keys(files)) {
    const nameB = enc.encode(name), data = enc.encode(files[name]), crc = crc32Bytes(data);
    const local = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(time), ...u16(date), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(nameB.length), ...u16(0)];
    parts.push(new Uint8Array(local), nameB, data);
    central.push({ nameB, crc, size: data.length, offset });
    offset += local.length + nameB.length + data.length;
  }
  let cdSize = 0;
  const cdParts = [];
  for (const c of central) {
    const h = [0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(time), ...u16(date), ...u32(c.crc), ...u32(c.size), ...u32(c.size), ...u16(c.nameB.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(c.offset)];
    cdParts.push(new Uint8Array(h), c.nameB);
    cdSize += h.length + c.nameB.length;
  }
  const end = [0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(central.length), ...u16(central.length), ...u32(cdSize), ...u32(offset), ...u16(0)];
  return new Blob([...parts, ...cdParts, new Uint8Array(end)]);
}

function buildXlsxBlob(rows) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  const colName = n => { let s = ""; n++; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const widths = [6, 26, 9, 10, 34, 16, 14, 14, 14, 11, 12, 11, 13, 13, 20];
  const sheetRows = rows.map((r, ri) => '<row r="' + (ri + 1) + '">' + r.map((v, ci) => {
    const ref = colName(ci) + (ri + 1);
    if (typeof v === "number" && isFinite(v)) return '<c r="' + ref + '"><v>' + v + '</v></c>';
    return '<c r="' + ref + '" t="inlineStr"' + (ri === 0 ? ' s="1"' : "") + '><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
  }).join("") + "</row>").join("");
  const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const files = {
    "[Content_Types].xml": head + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
    "_rels/.rels": head + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    "xl/workbook.xml": head + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Bang diem" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels": head + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
    "xl/styles.xml": head + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
    "xl/worksheets/sheet1.xml": head + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>' + widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join("") + '</cols><sheetData>' + sheetRows + '</sheetData></worksheet>'
  };
  return new Blob([zipStore(files)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

const SUBMISSION_HEADER = ["STT", "Họ và tên", "Lớp", "Mã HS", "Mã đề / Đề", "TỔNG ĐIỂM (/10)", "Điểm trắc nghiệm (/3)", "Điểm Đúng/Sai (/2)", "Điểm trả lời ngắn (/5)", "Đúng TN (/12)", "Đúng Đ/S (/8 ý)", "Đúng TLN (/4)", "Thoát màn hình (lần)", "Thời gian làm (phút)", "Nộp lúc"];

function submissionRowValues(s, i) {
  const n = (x) => (x === undefined || x === null || x === "" || !isFinite(Number(x))) ? "" : Number(x);
  const dur = s.durationMin !== undefined ? n(s.durationMin) : (s.durationSec !== undefined ? Math.round(Number(s.durationSec) / 6) / 10 : "");
  return [i + 1, csvSafe(s.name), csvSafe(s.stuClass), csvSafe(s.stuCode), csvSafe(s.examTitle), n(s.score), n(s.ptMC), n(s.ptTF), n(s.ptSA), n(s.mcCorrect), n(s.tfCorrect), n(s.saCorrect), n(s.violations), dur, csvSafe(s.time)];
}

function exportSubmissionsXLSX() {
  const list = getSubmissionSource();
  if (!list.length) {
    showToast("Chưa có dữ liệu điểm nào để xuất!");
    return;
  }
  const rows = [SUBMISSION_HEADER].concat(list.map((s, i) => submissionRowValues(s, i)));
  downloadBlob("bang-diem-" + new Date().toISOString().slice(0, 10) + ".xlsx", buildXlsxBlob(rows));
  showToast("Đã tải bảng điểm Excel (.xlsx)!");
}

function renderSubmissionsTable() {
  const keyInp = document.getElementById("teacher-key-input");
  if (keyInp && !keyInp.value) keyInp.value = localStorage.getItem("math_teacher_key_v1") || "";
  const tbody = document.getElementById("submissions-tbody");
  const countLbl = document.getElementById("submissions-count-lbl");
  const filter = (document.getElementById("filter-sub-search")?.value || "").toLowerCase().trim();

  const list = getSubmissionSource().filter(s =>
    !filter ||
    s.name.toLowerCase().includes(filter) ||
    s.stuClass.toLowerCase().includes(filter) ||
    s.stuCode.toLowerCase().includes(filter) ||
    s.examTitle.toLowerCase().includes(filter)
  );

  if (countLbl) {
    const nums = list.map(s => Number(s.score)).filter(x => isFinite(x));
    const stat = nums.length ? ` · Điểm TB: ${(nums.reduce((a, c) => a + c, 0) / nums.length).toFixed(2)} · Cao nhất: ${Math.max(...nums).toFixed(2)} · Thấp nhất: ${Math.min(...nums).toFixed(2)}` : "";
    countLbl.textContent = `${cloudSubmissions ? "Nguồn: Google Sheets (tất cả học sinh)" : "Nguồn: trình duyệt này"} · ${getSubmissionSource().length} lượt nộp (hiển thị ${list.length})${stat}`;
  }

  if (!tbody) return;
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="px-4 py-6 text-center text-slate-400">Chưa có dữ liệu học sinh nộp bài.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((s, idx) => `
    <tr class="hover:bg-blue-50/40">
      <td class="px-3 py-2 font-bold text-slate-500">${idx + 1}</td>
      <td class="px-3 py-2 font-bold text-slate-900">${escHtmlSafe(s.name)}</td>
      <td class="px-3 py-2 font-semibold text-blue-800">${escHtmlSafe(s.stuClass)}</td>
      <td class="px-3 py-2 text-slate-700">${escHtmlSafe(s.stuCode)}</td>
      <td class="px-3 py-2 text-slate-700">${escHtmlSafe(s.examTitle)}</td>
      <td class="px-3 py-2 font-extrabold text-emerald-700">${escHtmlSafe(s.score)}</td>
      <td class="px-3 py-2 text-slate-600">${escHtmlSafe(s.detail)}</td>
      <td class="px-3 py-2 text-slate-500">${escHtmlSafe(s.time)}</td>
    </tr>
  `).join("");
}

// ==================== XUẤT ĐỀ & ĐÁP ÁN CHI TIẾT RA WORD (.DOCX) KHÔNG LỖI CÔNG THỨC ====================
async function exportExamWordDocx() {
  const exam = getActiveExamForRender();
  let xml = "";

  xml += makeDocxParagraph(exam.titleVi.toUpperCase(), { bold: true, size: 15, color: "0B1C48", center: true });
  xml += makeDocxParagraph(exam.titleEn, { italic: true, size: 13, color: "1E3A8A", center: true });
  xml += makeDocxParagraph("Cấu trúc đề: 12 Trắc nghiệm · 2 Đúng/Sai (mỗi câu 4 ý) · 4 Trả lời ngắn | Ma trận: 30% Nhận biết – 50% Thông hiểu – 20% Vận dụng", { italic: true, size: 11, center: true });
  xml += makeDocxParagraph("Họ và tên HS: ....................................................   Lớp: ...............   Mã HS: ...............", { size: 12 });

  // Part I
  xml += makeDocxParagraph("PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (12 CÂU · 3,0 ĐIỂM)", { bold: true, size: 13, color: "0B1C48" });
  exam.mc12.forEach((q, i) => {
    xml += makeDocxParagraph(`Câu ${i + 1} [${q.level}]: ${q.vi}`, { bold: true });
    xml += makeDocxParagraph(`Question ${i + 1}: ${q.en}`, { italic: true, color: "1E3A8A" });
    q.optionsVi.forEach((ov, j) => {
      const oe = (q.optionsEn && q.optionsEn[j]) || "";
      xml += makeDocxParagraph(`   ${String.fromCharCode(65 + j)}. ${ov}${oe ? `   /   (${oe})` : ""}`);
    });
  });

  // Part II
  xml += makeDocxParagraph("PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (2 CÂU · MỖI CÂU 4 Ý a, b, c, d · 2,0 ĐIỂM)", { bold: true, size: 13, color: "0B1C48" });
  exam.tf2.forEach((tfQ, qIdx) => {
    xml += makeDocxParagraph(tfQ.titleVi, { bold: true });
    xml += makeDocxParagraph(tfQ.titleEn, { italic: true, color: "1E3A8A" });
    const rows = tfQ.items.map(it => [`${it.vi}\n(${it.en})`, "[   ] Đúng", "[   ] Sai"]);
    xml += makeDocxTable(["Mệnh đề / Statement", "Đúng (True)", "Sai (False)"], rows, [6500, 1500, 1500]);
  });

  // Part III
  xml += makeDocxParagraph("PHẦN III. CÂU HỎI TRẢ LỜI NGẮN (4 CÂU · 5,0 ĐIỂM)", { bold: true, size: 13, color: "0B1C48" });
  exam.short4.forEach((sq, i) => {
    xml += makeDocxParagraph(`[${sq.level}] ${sq.vi}`, { bold: true });
    xml += makeDocxParagraph(sq.en, { italic: true, color: "1E3A8A" });
    xml += makeDocxParagraph("   Đáp số của học sinh: ................................................", { italic: true });
  });

  // Detailed Solutions Section
  xml += makeDocxParagraph("HƯỚNG DẪN CHẤM & ĐÁP ÁN CHI TIẾT (DETAILED ANSWER KEY)", { bold: true, size: 14, color: "0B1C48", center: true });

  xml += makeDocxParagraph("1. Đáp án & Lời giải chi tiết Phần I (12 câu trắc nghiệm):", { bold: true, color: "0B1C48" });
  const mcKeyRows = exam.mc12.map((q, i) => [
    `Câu ${i + 1}`,
    String.fromCharCode(65 + q.answer),
    `${q.expVi || ""}\n(${q.expEn || ""})`
  ]);
  xml += makeDocxTable(["Câu", "Đáp án", "Lời giải chi tiết (Việt – Anh)"], mcKeyRows, [1200, 1200, 7100]);

  xml += makeDocxParagraph("2. Đáp án & Lời giải chi tiết Phần II (2 câu Đúng/Sai):", { bold: true, color: "0B1C48" });
  exam.tf2.forEach((tfQ, qIdx) => {
    xml += makeDocxParagraph(`Câu ${qIdx + 1} (Đúng/Sai):`, { bold: true });
    const tfRows = tfQ.items.map(it => [
      `Ý ${it.key}`,
      it.answer ? "ĐÚNG (True)" : "SAI (False)",
      `${it.expVi || ""}\n(${it.expEn || ""})`
    ]);
    xml += makeDocxTable(["Ý", "Kết quả", "Giải thích chi tiết"], tfRows, [1200, 1800, 6500]);
  });

  xml += makeDocxParagraph("3. Đáp án & Lời giải chi tiết Phần III (4 câu trả lời ngắn):", { bold: true, color: "0B1C48" });
  const shortKeyRows = exam.short4.map((sq, i) => [
    `Câu ${i + 1}`,
    (sq.answers || [])[0] || "",
    `${sq.expVi || ""}\n(${sq.expEn || ""})`
  ]);
  xml += makeDocxTable(["Câu", "Đáp số", "Lời giải chi tiết (Việt – Anh)"], shortKeyRows, [1200, 1800, 6500]);

  await generateRealDocx(`${exam.id}-de-va-dap-an-chi-tiet.docx`, xml);
}

// ==================== XUẤT TỔNG HỢP GOOGLE SHEETS (MỞ TRỰC TIẾP TRÊN GOOGLE SHEETS & TẢI FILE .XLSX/.ODS) ====================
function exportExamAndGradesGoogleSheets() {
  const exam = getActiveExamForRender();

  // Build genuine SpreadsheetML XML (.xls / Excel & Google Sheets compatible multi-tab workbook with clean Unicode formulas)
  const cleanCell = (v) => xmlEscape(texToPlainWordMath(v));

  let sheet1Rows = `
    <Row><Cell ss:StyleID="sHeader"><Data ss:Type="String">Phần</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Câu / Mức độ</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Nội dung đề bài (Việt - Anh)</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Đáp án chuẩn</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Lời giải chi tiết</Data></Cell></Row>
  `;

  exam.mc12.forEach((q, i) => {
    const optsText = q.optionsVi.map((ov, j) => `${String.fromCharCode(65 + j)}. ${ov}`).join(" | ");
    sheet1Rows += `<Row>
      <Cell><Data ss:Type="String">Phần I (TN)</Data></Cell>
      <Cell><Data ss:Type="String">Câu ${i + 1} (${q.level})</Data></Cell>
      <Cell><Data ss:Type="String">${cleanCell(q.vi + "\n" + q.en + "\n" + optsText)}</Data></Cell>
      <Cell ss:StyleID="sBold"><Data ss:Type="String">${String.fromCharCode(65 + q.answer)}</Data></Cell>
      <Cell><Data ss:Type="String">${cleanCell((q.expVi || "") + "\n" + (q.expEn || ""))}</Data></Cell>
    </Row>`;
  });

  exam.tf2.forEach((tfQ, qIdx) => {
    tfQ.items.forEach(it => {
      sheet1Rows += `<Row>
        <Cell><Data ss:Type="String">Phần II (Đ/S)</Data></Cell>
        <Cell><Data ss:Type="String">Câu ${qIdx + 1} - Ý ${it.key}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell(it.vi + "\n" + it.en)}</Data></Cell>
        <Cell ss:StyleID="sBold"><Data ss:Type="String">${it.answer ? "Đúng (True)" : "Sai (False)"}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell((it.expVi || "") + "\n" + (it.expEn || ""))}</Data></Cell>
      </Row>`;
    });
  });

  exam.short4.forEach((sq, i) => {
    sheet1Rows += `<Row>
      <Cell><Data ss:Type="String">Phần III (TLN)</Data></Cell>
      <Cell><Data ss:Type="String">Câu ${i + 1} (${sq.level})</Data></Cell>
      <Cell><Data ss:Type="String">${cleanCell(sq.vi + "\n" + sq.en)}</Data></Cell>
      <Cell ss:StyleID="sBold"><Data ss:Type="String">${cleanCell((sq.answers || [])[0] || "")}</Data></Cell>
      <Cell><Data ss:Type="String">${cleanCell((sq.expVi || "") + "\n" + (sq.expEn || ""))}</Data></Cell>
    </Row>`;
  });

  let sheet2Rows = `
    <Row><Cell ss:StyleID="sHeader"><Data ss:Type="String">STT</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Họ và tên học sinh</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Lớp</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Mã HS</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Đề bài</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Điểm (Thang 10)</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Chi tiết từng phần</Data></Cell><Cell ss:StyleID="sHeader"><Data ss:Type="String">Thời gian nộp</Data></Cell></Row>
  `;
  if (examState.submissions.length === 0) {
    sheet2Rows += `<Row><Cell><Data ss:Type="Number">1</Data></Cell><Cell><Data ss:Type="String">Mẫu dữ liệu (Chưa có HS nộp)</Data></Cell><Cell><Data ss:Type="String">10A2</Data></Cell><Cell><Data ss:Type="String">HS01</Data></Cell><Cell><Data ss:Type="String">${cleanCell(exam.titleVi)}</Data></Cell><Cell><Data ss:Type="Number">0</Data></Cell><Cell><Data ss:Type="String">TN 0/12 · Đ/S 0/8 · TLN 0/4</Data></Cell><Cell><Data ss:Type="String">-</Data></Cell></Row>`;
  } else {
    examState.submissions.forEach((s, i) => {
      sheet2Rows += `<Row>
        <Cell><Data ss:Type="Number">${i + 1}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell(s.name)}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell(s.stuClass)}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell(s.stuCode)}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell(s.examTitle)}</Data></Cell>
        <Cell ss:StyleID="sBold"><Data ss:Type="Number">${Number(s.score) || 0}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell(s.detail)}</Data></Cell>
        <Cell><Data ss:Type="String">${cleanCell(s.time)}</Data></Cell>
      </Row>`;
    });
  }

  const workbookXml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Font ss:FontName="Times New Roman" ss:Size="12"/></Style>
  <Style ss:ID="sHeader"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Times New Roman" ss:Size="12" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0B1C48" ss:Pattern="Solid"/></Style>
  <Style ss:ID="sBold"><Font ss:FontName="Times New Roman" ss:Size="12" ss:Bold="1" ss:Color="#065F46"/></Style>
 </Styles>
 <Worksheet ss:Name="1_De_Va_Dap_An_Chi_Tiet">
  <Table>
   <Column ss:Width="90"/><Column ss:Width="110"/><Column ss:Width="340"/><Column ss:Width="110"/><Column ss:Width="360"/>
   ${sheet1Rows}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="2_Bang_Diem_Tong_Hop">
  <Table>
   <Column ss:Width="50"/><Column ss:Width="180"/><Column ss:Width="80"/><Column ss:Width="90"/><Column ss:Width="240"/><Column ss:Width="100"/><Column ss:Width="200"/><Column ss:Width="140"/>
   ${sheet2Rows}
  </Table>
 </Worksheet>
</Workbook>`;

  const blob = new Blob(["\ufeff" + workbookXml], { type: "application/vnd.ms-excel;charset=utf-8" });
  downloadBlob(`${exam.id}-tong-hop-google-sheets.xls`, blob);
  showToast("Đã xuất tệp tổng hợp (Đề + Đáp án + Bảng điểm) để tải lên Google Sheets / Excel!");
}

function exportSubmissionsCSV() {
  if (getSubmissionSource().length === 0) {
    showToast("Chưa có dữ liệu điểm nào để xuất!");
    return;
  }
  const q = (v) => typeof v === "number" ? String(v) : `"${String(v).replace(/"/g, '""')}"`;
  const rows = getSubmissionSource().map((s, i) => submissionRowValues(s, i).map(q).join(","));
  const csvContent = "\ufeff" + [SUBMISSION_HEADER.map(q).join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  downloadBlob("bang-diem-giao-bai-tap.csv", blob);
}

function clearSubmissionsLog() {
  examState.submissions = [];
  saveExamState();
  renderSubmissionsTable();
  showToast("Đã xóa lịch sử bảng điểm trên trình duyệt.");
}

function toggleCustomExamEditor(mode) {
  const box = document.getElementById("ne-custom-editor");
  const ta = document.getElementById("ne-json-editor");
  if (mode === "custom") {
    box.classList.remove("hidden");
    const base = getCurrentExam();
    ta.value = JSON.stringify({ mc12: base.mc12, tf2: base.tf2, short4: base.short4 }, null, 2);
  } else {
    box.classList.add("hidden");
  }
}

function openCreateExamModal() {
  document.getElementById("ne-source-mode").value = "template";
  document.getElementById("ne-custom-editor").classList.add("hidden");
  document.getElementById("modal-create-exam").classList.remove("hidden");
  document.getElementById("modal-create-exam").classList.add("flex");
}

function saveNewExam() {
  const titleVi = document.getElementById("ne-title-vi").value.trim() || `Đề ${examState.exams.length + 1} – Bài tập Toán song ngữ`;
  const titleEn = document.getElementById("ne-title-en").value.trim() || `Assignment ${examState.exams.length + 1} – Bilingual Maths`;
  const mode = document.getElementById("ne-source-mode").value;
  const baseExam = getCurrentExam();

  let mc12 = JSON.parse(JSON.stringify(baseExam.mc12));
  let tf2 = JSON.parse(JSON.stringify(baseExam.tf2));
  let short4 = JSON.parse(JSON.stringify(baseExam.short4));

  if (mode === "custom") {
    try {
      const parsed = JSON.parse(document.getElementById("ne-json-editor").value);
      if (Array.isArray(parsed.mc12)) mc12 = parsed.mc12;
      if (Array.isArray(parsed.tf2)) tf2 = parsed.tf2;
      if (Array.isArray(parsed.short4)) short4 = parsed.short4;
    } catch (e) {
      showToast("Dữ liệu JSON chưa hợp lệ, vui lòng kiểm tra lại dấu ngoặc!");
      return;
    }
  }

  const newExam = {
    id: "de-" + Date.now(),
    titleVi,
    titleEn,
    mc12,
    tf2,
    short4
  };

  examState.exams.push(newExam);
  examState.currentExamId = newExam.id;
  saveExamState();
  closeModal("modal-create-exam");
  renderAssignmentTab();
  showToast("Đã tạo đề mới cùng cấu trúc (12 TN · 2 Đ/S × 4 ý · 4 TLN)!");
}


function saveGSheetsWebhook(url) {
  const clean = (url || "").trim();
  if (clean && !/^https:\/\/script\.google(usercontent)?\.com\//.test(clean)) {
    showToast("Liên kết không hợp lệ: cần dạng https://script.google.com/macros/s/.../exec");
    return;
  }
  localStorage.setItem("math_gsheets_webhook_v1", clean);
  showToast(clean ? "Đã lưu liên kết Google Sheets nhận điểm học sinh tự động!" : "Đã xóa liên kết Google Sheets.");
}

function copyAppsScriptForSheets() {
  const code = "// ===== NHẬN & XEM ĐIỂM HỌC SINH – Toán 10, Bài 11 (phiên bản 2: có TỔNG ĐIỂM + điểm thành phần) =====\n// BƯỚC 1: ĐỔI mã bí mật dưới đây thành mã riêng của thầy/cô (chỉ thầy/cô biết).\n//         Mã này dùng để XEM bảng điểm trên web. Học sinh không cần biết mã.\nvar TEACHER_KEY = \"DOI-MA-BI-MAT-O-DAY\";\n\n// Điểm được ghi vào trang tính riêng tên \"Bang diem\" (tự tạo). Dữ liệu cũ ở các trang khác không bị ảnh hưởng.\nvar SHEET_NAME = \"Bang diem\";\nvar HEADER = [\n  \"Họ và tên\", \"Lớp\", \"Mã HS\", \"Mã đề / Đề\",\n  \"TỔNG ĐIỂM (/10)\", \"Điểm trắc nghiệm (/3)\", \"Điểm Đúng/Sai (/2)\", \"Điểm trả lời ngắn (/5)\",\n  \"Đúng TN (/12)\", \"Đúng Đ/S (/8 ý)\", \"Đúng TLN (/4)\",\n  \"Thoát màn hình (lần)\", \"Thời gian làm (phút)\", \"Nộp lúc\"\n];\n\nfunction sheet_() {\n  var ss = SpreadsheetApp.getActiveSpreadsheet();\n  var sh = ss.getSheetByName(SHEET_NAME);\n  if (!sh) sh = ss.insertSheet(SHEET_NAME);\n  if (sh.getLastRow() === 0) {\n    sh.getRange(1, 1, 1, HEADER.length).setValues([HEADER]).setFontWeight(\"bold\").setBackground(\"#dbeafe\").setWrap(true);\n    sh.getRange(1, 5).setBackground(\"#fde68a\");\n    sh.setFrozenRows(1);\n  }\n  return sh;\n}\n\n// Chặn công thức độc hại (ô bắt đầu bằng = + - @)\nfunction safe_(v) {\n  var s = String(v === undefined || v === null ? \"\" : v);\n  return /^[=+\\-@]/.test(s) ? \"'\" + s : s;\n}\n\nfunction num_(v) {\n  var n = parseFloat(String(v === undefined || v === null ? \"\" : v).replace(\",\", \".\"));\n  return isFinite(n) ? n : 0;\n}\n\nfunction json_(obj) {\n  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);\n}\n\n// Học sinh nộp bài -> ghi 1 dòng vào bảng tính\nfunction doPost(e) {\n  var lock = LockService.getScriptLock();\n  lock.waitLock(15000);\n  try {\n    var d = JSON.parse(e.postData.contents);\n    var sh = sheet_();\n    var row = sh.getLastRow() + 1;\n    var total = d.total !== undefined ? num_(d.total) : num_(d.score);   // tương thích bản web cũ (chỉ có \"score\")\n    var minutes = Math.round(num_(d.durationSec) / 6) / 10;\n    sh.getRange(row, 1, 1, 4).setNumberFormat(\"@\");\n    sh.getRange(row, 14).setNumberFormat(\"@\");\n    sh.getRange(row, 1, 1, HEADER.length).setValues([[\n      safe_(d.name), safe_(d.stuClass), safe_(d.stuCode), safe_(d.examTitle),\n      total, num_(d.ptMC), num_(d.ptTF), num_(d.ptSA),\n      num_(d.mcCorrect), num_(d.tfCorrect), num_(d.saCorrect),\n      num_(d.violations), minutes, safe_(d.time)\n    ]]);\n    sh.getRange(row, 5).setNumberFormat(\"0.00\").setFontWeight(\"bold\");\n    sh.getRange(row, 6, 1, 3).setNumberFormat(\"0.00\");\n    return ContentService.createTextOutput(\"OK\");\n  } finally {\n    lock.releaseLock();\n  }\n}\n\n// Giáo viên bấm \"Tải điểm\" trên web -> trả danh sách điểm (cần đúng TEACHER_KEY)\nfunction doGet(e) {\n  var p = (e && e.parameter) || {};\n  if (p.action !== \"list\") return ContentService.createTextOutput(\"Webhook đang hoạt động.\");\n  if (TEACHER_KEY === \"DOI-MA-BI-MAT-O-DAY\") {\n    return json_({ ok: false, error: \"Thầy/cô chưa đổi TEACHER_KEY trong Apps Script.\" });\n  }\n  if (!p.key || p.key !== TEACHER_KEY) {\n    return json_({ ok: false, error: \"Sai mã giáo viên.\" });\n  }\n  var values = sheet_().getDataRange().getDisplayValues();\n  var rows = [];\n  for (var i = 1; i < values.length; i++) {          // dòng 1 là tiêu đề\n    var r = values[i];\n    if (!r[0] && !r[3]) continue;\n    var o = {\n      name: r[0], stuClass: r[1], stuCode: r[2], examTitle: r[3],\n      score: num_(r[4]), ptMC: num_(r[5]), ptTF: num_(r[6]), ptSA: num_(r[7]),\n      mcCorrect: num_(r[8]), tfCorrect: num_(r[9]), saCorrect: num_(r[10]),\n      violations: num_(r[11]), durationMin: num_(r[12]), time: r[13]\n    };\n    o.detail = \"Tổng \" + o.score.toFixed(2) + \"/10 · TN \" + o.mcCorrect + \"/12 (\" + o.ptMC.toFixed(2) + \"đ) · Đ/S \" +\n      o.tfCorrect + \"/8 (\" + o.ptTF.toFixed(2) + \"đ) · TLN \" + o.saCorrect + \"/4 (\" + o.ptSA.toFixed(2) + \"đ) · Thoát màn: \" +\n      o.violations + \" · \" + o.durationMin + \" phút\";\n    rows.push(o);\n  }\n  return json_({ ok: true, rows: rows });\n}\n";
  navigator.clipboard?.writeText(code).then(() => {
    showToast("Đã sao chép mã Google Apps Script (bản 2)! Nhớ ĐỔI TEACHER_KEY trước khi triển khai (xem hướng dẫn).");
  }).catch(() => {
    showToast("Không sao chép được. Hãy mở file apps-script/Code.gs trong repo và sao chép thủ công.");
  });
}

function copyAssignmentNotice() {
  const exam = getActiveExamForRender();
  let cleanBase = window.location.href.split("?")[0].split("#")[0];
  cleanBase = cleanBase.replace(/^(https?:\/\/)[a-z0-9]+--/i, "$1");
  const shareUrl = `${cleanBase}?mode=student&exam=${encodeURIComponent(exam.id)}#giao-bai-tap`;
  const txt = `BÀI TẬP TOÁN SONG NGỮ: ${exam.titleVi} (${exam.titleEn})\nLink làm bài trực tiếp (Không cần đăng nhập): ${shareUrl}\nCấu trúc: 12 câu trắc nghiệm + 2 câu Đúng/Sai (4 ý) + 4 câu trả lời ngắn (30% Nhận biết - 50% Thông hiểu - 20% Vận dụng).\nHướng dẫn: Mở link -> Nhập Họ tên, Lớp -> Làm bài -> Bấm "Nộp bài & Chấm điểm ngay" để xem điểm & lời giải chi tiết.`;
  navigator.clipboard?.writeText(txt).then(() => {
    showToast("Đã sao chép link giao bài (không cần đăng nhập) để gửi qua Zalo / Teams!");
  }).catch(() => {
    showToast("Link giao bài tập: " + shareUrl);
  });
}

function exportStandaloneStudentExamHTML() {
  const baseExam = examState.exams.find(e => e.id === examState.currentExamId) || examState.exams[0];
  // Build a self-contained HTML file that opens directly in Student Mode (zero login, zero internet needed, auto-generates unique variant per student, hides answers until submitted)
  let standalone = document.documentElement.outerHTML;
  standalone = standalone.replace(
    "let isStudentMode = false;",
    `let isStudentMode = true;
examState.currentExamId = ${JSON.stringify(baseExam.id)};`
  );
  const blob = new Blob(["<!DOCTYPE html>\n" + standalone], { type: "text/html;charset=utf-8" });
  downloadBlob(`${baseExam.id}-bai-tap-hoc-sinh.html`, blob);
  showToast("Đã tải tệp bài tập học sinh! Cô có thể gửi thẳng tệp này qua Zalo/Teams.");
}

window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const examParam = params.get("exam");
  if (examParam && examState.exams.some(e => e.id === examParam)) {
    examState.currentExamId = examParam;
    const foundEx = examState.exams.find(e => e.id === examParam);
    if (foundEx && foundEx.lessonId) currentLessonId = foundEx.lessonId;
    activeGeneratedExam = null;
  }
  if (params.get("mode") === "student" || window.location.hash === "#giao-bai-tap" || window.location.hash === "#hs-lam-bai") {
    isStudentMode = true;
    isTeacherPreviewingStudent = false;
    showAllSolutionsMode = false;
    switchMainTab("assignment");
  }
});



window.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderCurrentLesson();
  renderMath();
});
