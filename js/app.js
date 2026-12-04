// State (v7 storage key for full bilingual structure + bilingual quiz options + genuine .docx export)
let appState = JSON.parse(localStorage.getItem("math_edu_portal_v35")) || DEFAULT_DATA;
let currentGrade = 10;
let currentLessonId = "bai-11";
let uiLang = "vi";
let planDisplayMode = "bilingual"; // "bilingual", "vi", "en"
let isEditMode = false;
let currentMainTab = "lesson";
let currentEnglishSub = "lesson_vocab";
let currentSlideIdx = 0;
let slidesData = [];
let activeGame = "bell";
let gameQuestionIdx = 0;
let gameScore = 0;
let selectedMatchEn = null;
let matchedPairs = [];

function getLesson() {
  return appState.lessons.find(l => l.id === currentLessonId) || appState.lessons[0];
}

function saveAllChanges() {
  localStorage.setItem("math_edu_portal_v35", JSON.stringify(appState));
  if (!isEditMode) renderMath();
  showToast("Đã lưu toàn bộ nội dung giáo án (Việt & Anh) vào trình duyệt!");
}

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "fixed bottom-5 right-5 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-lg z-50 border border-amber-400";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2800);
}

function setUILang(lang) {
  uiLang = lang;
  document.getElementById("btn-lang-vi").className = lang === "vi"
    ? "px-3 py-1 rounded-full bg-amber-400 text-slate-950 transition"
    : "px-3 py-1 rounded-full text-slate-200 hover:text-white transition";
  document.getElementById("btn-lang-en").className = lang === "en"
    ? "px-3 py-1 rounded-full bg-amber-400 text-slate-950 transition"
    : "px-3 py-1 rounded-full text-slate-200 hover:text-white transition";

  document.getElementById("app-main-title").textContent = lang === "vi" ? "GIÁO ÁN TOÁN THPT" : "HIGH-SCHOOL MATHS LESSON PLANNER";
  document.getElementById("app-sub-title").textContent = lang === "vi"
    ? "2026–2027 · Tích hợp năng lực số · Song ngữ Việt – Anh"
    : "2026–2027 · Digital Competence · Bilingual Vietnamese – English";
  document.getElementById("badge-interactive").textContent = lang === "vi" ? "Học liệu tương tác số" : "Interactive Digital Hub";

  const modeSel = document.getElementById("lesson-plan-lang-mode");
  if (modeSel) {
    modeSel.value = lang === "en" ? "en" : "bilingual";
    planDisplayMode = modeSel.value;
  }

  const i18nMap = {
    tab_lesson: lang === "vi" ? "Giáo án" : "Lesson plan",
    tab_worksheet: lang === "vi" ? "Phiếu học tập & Bài tập" : "Worksheet & Quiz",
    tab_slides: lang === "vi" ? "Trình chiếu & Trò chơi" : "Slides & Games",
    tab_video: lang === "vi" ? "Video tình huống" : "Situation video",
    tab_english: lang === "vi" ? "Tiếng Anh Toán" : "Maths English",
    tab_figures: lang === "vi" ? "Thư viện hình" : "Figure library",
    periods_lbl: lang === "vi" ? "Số tiết" : "Periods",
    dig_comp_lbl: lang === "vi" ? "Tích hợp năng lực số" : "Digital competence",
    export_docx: lang === "vi" ? "Xuất giáo án Word (.docx)" : "Export Lesson (.docx)",
    print_pdf: lang === "vi" ? "In / Lưu PDF" : "Print / Save PDF",
    present_now: lang === "vi" ? "Trình chiếu ngay" : "Present now",
    export_slides: lang === "vi" ? "Xuất trình chiếu HTML" : "Export Slides HTML"
  };

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18nMap[key]) el.textContent = i18nMap[key];
  });

  renderSidebar();
  renderCurrentLesson();
}

function setPlanDisplayMode(mode) {
  planDisplayMode = mode;
  renderLessonPlanBody(getLesson());
  if (!isEditMode) renderMath();
}

function selectGrade(g) {
  currentGrade = g;
  [10, 11, 12].forEach(gr => {
    document.getElementById(`grade-btn-${gr}`).className = gr === g
      ? "py-1.5 text-xs font-bold rounded-lg pill-active transition"
      : "py-1.5 text-xs font-bold rounded-lg pill-inactive transition";
  });
  const firstInGrade = appState.lessons.find(l => l.grade === g);
  if (firstInGrade) currentLessonId = firstInGrade.id;
  renderSidebar();
  renderCurrentLesson();
}

function renderSidebar() {
  const query = document.getElementById("search-lesson").value.toLowerCase().trim();
  const tree = document.getElementById("sidebar-tree");
  const filtered = appState.lessons.filter(l =>
    l.grade === currentGrade &&
    (l.titleVi.toLowerCase().includes(query) || l.titleEn.toLowerCase().includes(query) || l.chapterVi.toLowerCase().includes(query))
  );

  const grouped = {};
  filtered.forEach(l => {
    const chapKey = uiLang === "vi" ? l.chapterVi : l.chapterEn;
    if (!grouped[chapKey]) grouped[chapKey] = { periods: l.chapterPeriods, items: [] };
    grouped[chapKey].items.push(l);
  });

  let html = "";
  let idx = 1;
  for (const [chap, data] of Object.entries(grouped)) {
    html += `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs font-extrabold text-slate-800 px-1 pt-1">
          <span class="flex items-center gap-1.5">
            <span class="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center">${idx++}</span>
            <span>${chap}</span>
          </span>
          <span class="text-[11px] font-medium text-slate-400">${data.periods}</span>
        </div>
        <div class="space-y-1 pl-1">
          ${data.items.map(item => {
            const active = item.id === currentLessonId;
            const label = uiLang === "vi" ? item.titleVi : item.titleEn;
            return `
              <button onclick="selectLesson('${item.id}')"
                class="w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition ${active ? 'lesson-item-active' : 'text-slate-600 hover:bg-slate-50'}">
                <span class="flex items-center gap-1.5">
                  <span class="text-amber-500">&#9889;</span>
                  <span>${label}</span>
                </span>
                <span class="bg-slate-100 border border-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded text-[11px]">${item.periods}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }
  const emptyMsg = query ? "Không tìm thấy bài học phù hợp." : `Lớp ${currentGrade}: nội dung đang được cập nhật.<br>Hiện đã có <strong>Bài 11 – Lớp 10</strong>.`;
  tree.innerHTML = html || `<p class="text-xs text-slate-500 text-center py-6 leading-relaxed">${emptyMsg}</p>`;
}

function selectLesson(id) {
  currentLessonId = id;
  if (typeof examState !== "undefined" && Array.isArray(examState.exams)) {
    const matchedExam = examState.exams.find(e => e.lessonId === id);
    if (matchedExam) {
      examState.currentExamId = matchedExam.id;
      activeGeneratedExam = null;
      saveExamState();
    }
  }
  renderSidebar();
  renderCurrentLesson();
  if (currentMainTab === "assignment" && typeof renderAssignmentTab === "function") {
    renderAssignmentTab();
  }
}

function renderCurrentLesson() {
  const lesson = getLesson();
  if (!lesson) return;

  document.getElementById("lesson-breadcrumb").textContent = `${uiLang === "vi" ? "Lớp" : "Grade"} ${lesson.grade} · ${uiLang === "vi" ? lesson.chapterVi : lesson.chapterEn}`;
  document.getElementById("lesson-heading").textContent = uiLang === "vi" ? lesson.titleVi : lesson.titleEn;
  document.getElementById("lesson-periods").textContent = lesson.periods;
  document.getElementById("digital-comp-text").value = lesson.digitalIntegration || "";

  const pillsContainer = document.getElementById("competency-pills");
  pillsContainer.innerHTML = COMPETENCY_CODES.map(c => {
    const selected = (lesson.selectedCompetencies || []).includes(c.code);
    return `
      <button onclick="toggleCompetency('${c.code}')"
        class="px-2.5 py-1 rounded-full transition ${selected ? 'comp-pill-selected' : 'comp-pill'}">
        <strong>${c.code}</strong> &middot; ${c.label}
      </button>
    `;
  }).join("");

  renderLessonPlanBody(lesson);
  renderWorksheet(lesson);
  renderEnglishSection(lesson);
  buildSlides();
  renderVideoTab(lesson);
  if (!isEditMode) renderMath();
}

function toggleCompetency(code) {
  const lesson = getLesson();
  const idx = lesson.selectedCompetencies.indexOf(code);
  if (idx >= 0) lesson.selectedCompetencies.splice(idx, 1);
  else lesson.selectedCompetencies.push(code);
  renderCurrentLesson();
}

function toggleDigitalCompBox(show) {
  document.getElementById("digital-comp-box").style.display = show ? "block" : "none";
}

function updateLessonField(field, value) {
  const lesson = getLesson();
  lesson[field] = value;
  localStorage.setItem("math_edu_portal_v35", JSON.stringify(appState));
}

function toggleEditMode() {
  isEditMode = !isEditMode;
  const btn = document.getElementById("btn-toggle-edit");
  const banner = document.getElementById("edit-mode-banner");
  const body = document.getElementById("lesson-plan-body");

  if (isEditMode) {
    btn.className = "inline-flex items-center gap-1.5 cursor-pointer bg-blue-600 text-white border border-blue-700 px-3 py-1.5 rounded-lg font-bold shadow transition";
    document.getElementById("lbl-edit-mode").textContent = "Đang bật chế độ sửa (Bấm để khóa & hiển thị công thức)";
    banner.classList.remove("hidden");
    body.classList.add("editable-active");
    document.getElementById("lesson-heading").contentEditable = "true";
    document.getElementById("lesson-periods").contentEditable = "true";
    document.getElementById("video-dialogue-en").contentEditable = "true";
    document.getElementById("video-dialogue-vi").contentEditable = "true";
    renderLessonPlanBody(getLesson());
  } else {
    btn.className = "inline-flex items-center gap-1.5 cursor-pointer bg-amber-100 hover:bg-amber-200 border border-amber-400 text-amber-950 px-3 py-1.5 rounded-lg font-bold shadow-xs transition";
    document.getElementById("lbl-edit-mode").textContent = "Bật chế độ chỉnh sửa trực tiếp (Việt & Anh)";
    banner.classList.add("hidden");
    body.classList.remove("editable-active");
    document.getElementById("lesson-heading").contentEditable = "false";
    document.getElementById("lesson-periods").contentEditable = "false";
    document.getElementById("video-dialogue-en").contentEditable = "false";
    document.getElementById("video-dialogue-vi").contentEditable = "false";
    saveAllChanges();
    renderLessonPlanBody(getLesson());
    renderMath();
  }
}

function addNewActivityStep(actIdx) {
  const lesson = getLesson();
  lesson.activities[actIdx].steps.push({
    time: "5'",
    gv: "Hoạt động mới của giáo viên (nhấp để sửa)...",
    gvEn: "New teacher activity (click to edit)...",
    hs: "Hoạt động mới của học sinh (nhấp để sửa)...",
    hsEn: "New student activity (click to edit)..."
  });
  saveAllChanges();
  renderLessonPlanBody(lesson);
  if (!isEditMode) renderMath();
}

function renderLessonPlanBody(lesson) {
  const editAttr = isEditMode ? 'contenteditable="true"' : 'contenteditable="false"';
  const body = document.getElementById("lesson-plan-body");
  const showVi = planDisplayMode === "bilingual" || planDisplayMode === "vi";
  const showEn = planDisplayMode === "bilingual" || planDisplayMode === "en";

  const kVi = lesson.knowledgeVi || lesson.objectivesVi || [];
  const kEn = lesson.knowledgeEn || lesson.objectivesEn || [];
  const cgVi = lesson.competenciesGeneralVi || [];
  const cgEn = lesson.competenciesGeneralEn || [];
  const cmVi = lesson.competenciesMathVi || [];
  const cmEn = lesson.competenciesMathEn || [];
  const qVi = lesson.qualitiesVi || [];
  const qEn = lesson.qualitiesEn || [];

  let html = `
    <div class="border-b-2 border-blue-900 pb-3 flex flex-wrap justify-between items-start gap-3">
      <div class="space-y-1">
        <p class="text-xs font-bold text-slate-500">
          ${planDisplayMode === "en" ? "Date of preparation: .../.../2026 &nbsp;&middot;&nbsp; Date of teaching: .../.../2026" : "Ngày soạn: .../.../2026 &nbsp;&middot;&nbsp; Ngày dạy: .../.../2026"}
        </p>
        ${showVi ? `<h2 ${editAttr} onblur="updateLessonField('titleVi', this.innerHTML)" class="text-xl font-extrabold text-slate-900">${lesson.titleVi}</h2>` : ""}
        ${showEn ? `<p ${editAttr} onblur="updateLessonField('titleEn', this.innerHTML)" class="${showVi ? 'text-sm font-bold text-blue-800 italic' : 'text-xl font-extrabold text-slate-900'}">${lesson.titleEn}</p>` : ""}
      </div>
      <span class="text-xs bg-blue-50 border border-blue-200 text-blue-900 font-extrabold px-3 py-1.5 rounded-lg">
        ${planDisplayMode === "en" ? `(${lesson.periods} periods)` : `(${lesson.periods} tiết)`}
      </span>
    </div>

    <!-- I. MỤC TIÊU / OBJECTIVES -->
    <div class="space-y-3">
      <h3 class="text-base md:text-lg font-extrabold uppercase text-blue-950 bg-blue-50 px-3.5 py-2 rounded-lg border-l-4 border-blue-700">
        ${planDisplayMode === "en" ? "I. LEARNING OBJECTIVES" : "I. MỤC TIÊU / LEARNING OBJECTIVES"}
      </h3>

      <!-- 1. Kiến thức / Knowledge -->
      <div class="grid grid-cols-1 ${showVi && showEn ? 'md:grid-cols-2' : ''} gap-3 text-sm">
        ${showVi ? `
        <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
          <div class="font-bold text-slate-900">1. Kiến thức (Tiếng Việt)</div>
          <p class="text-xs text-slate-600">Học xong bài này, HS đạt các yêu cầu sau:</p>
          <ul class="list-disc pl-5 space-y-1 text-slate-700">
            ${kVi.map((o, i) => `<li ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').knowledgeVi[${i}]=this.innerHTML">${o}</li>`).join("")}
          </ul>
        </div>` : ""}
        ${showEn ? `
        <div class="bg-blue-50/40 p-3.5 rounded-xl border border-blue-100 space-y-1">
          <div class="font-bold text-blue-900 flex items-center justify-between">
            <span>1. Knowledge (English)</span>
            <button onclick="speakText(\`${kEn.join('. ').replace(/\$/g, '')}\`)" class="text-blue-600 hover:text-blue-800 text-xs font-bold no-print">&#128266; Listen</button>
          </div>
          <p class="text-xs text-slate-600 italic">Upon completing this lesson, students will be able to:</p>
          <ul class="list-disc pl-5 space-y-1 text-slate-700">
            ${kEn.map((o, i) => `<li ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').knowledgeEn[${i}]=this.innerHTML">${o}</li>`).join("")}
          </ul>
        </div>` : ""}
      </div>

      <!-- 2. Năng lực / Competencies -->
      <div class="grid grid-cols-1 ${showVi && showEn ? 'md:grid-cols-2' : ''} gap-3 text-sm">
        ${showVi ? `
        <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
          <div class="font-bold text-slate-900">2. Năng lực (Chung, Riêng &amp; Năng lực số)</div>
          <p class="text-xs font-semibold text-slate-700">a) Năng lực chung:</p>
          <ul class="list-disc pl-5 space-y-0.5 text-slate-700 text-xs md:text-sm">
            ${cgVi.map((o, i) => `<li ${editAttr}>${o}</li>`).join("")}
          </ul>
          <p class="text-xs font-semibold text-slate-700 pt-1">b) Năng lực toán học:</p>
          <ul class="list-disc pl-5 space-y-0.5 text-slate-700 text-xs md:text-sm">
            ${cmVi.map((o, i) => `<li ${editAttr}>${o}</li>`).join("")}
          </ul>
          <p class="text-xs font-semibold text-amber-900 pt-1">c) Năng lực số (${lesson.selectedCompetencies.join(", ")}):</p>
          <p ${editAttr} onblur="updateLessonField('digitalIntegration', this.innerHTML)" class="text-xs text-slate-700">${lesson.digitalIntegration}</p>
        </div>` : ""}
        ${showEn ? `
        <div class="bg-blue-50/40 p-3.5 rounded-xl border border-blue-100 space-y-1.5">
          <div class="font-bold text-blue-900">2. Competencies (General, Mathematical &amp; Digital)</div>
          <p class="text-xs font-semibold text-blue-900">a) General competencies:</p>
          <ul class="list-disc pl-5 space-y-0.5 text-slate-700 text-xs md:text-sm">
            ${cgEn.map((o, i) => `<li ${editAttr}>${o}</li>`).join("")}
          </ul>
          <p class="text-xs font-semibold text-blue-900 pt-1">b) Mathematical competencies:</p>
          <ul class="list-disc pl-5 space-y-0.5 text-slate-700 text-xs md:text-sm">
            ${cmEn.map((o, i) => `<li ${editAttr}>${o}</li>`).join("")}
          </ul>
          <p class="text-xs font-semibold text-amber-900 pt-1">c) Digital competence (${lesson.selectedCompetencies.join(", ")}):</p>
          <p class="text-xs text-slate-700 italic">Students use GeoGebra dynamic geometry software and interactive digital quizzes to explore and verify mathematical properties.</p>
        </div>` : ""}
      </div>

      <!-- 3. Phẩm chất / Qualities -->
      <div class="grid grid-cols-1 ${showVi && showEn ? 'md:grid-cols-2' : ''} gap-3 text-sm">
        ${showVi ? `
        <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
          <div class="font-bold text-slate-900">3. Phẩm chất</div>
          <ul class="list-disc pl-5 space-y-1 text-slate-700">
            ${qVi.map(o => `<li ${editAttr}>${o}</li>`).join("")}
          </ul>
        </div>` : ""}
        ${showEn ? `
        <div class="bg-blue-50/40 p-3.5 rounded-xl border border-blue-100 space-y-1">
          <div class="font-bold text-blue-900">3. Qualities &amp; Attitudes</div>
          <ul class="list-disc pl-5 space-y-1 text-slate-700">
            ${qEn.map(o => `<li ${editAttr}>${o}</li>`).join("")}
          </ul>
        </div>` : ""}
      </div>
    </div>

    <!-- II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU / TEACHING AIDS -->
    <div class="space-y-2">
      <h3 class="text-base md:text-lg font-extrabold uppercase text-blue-950 bg-blue-50 px-3.5 py-2 rounded-lg border-l-4 border-blue-700">
        ${planDisplayMode === "en" ? "II. TEACHING AIDS AND LEARNING MATERIALS" : "II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU / TEACHING AIDS & MATERIALS"}
      </h3>
      <div class="grid grid-cols-1 ${showVi && showEn ? 'md:grid-cols-2' : ''} gap-3 text-sm">
        ${showVi ? `<div ${editAttr} onblur="updateLessonField('equipmentVi', this.innerHTML)" class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-slate-800 leading-relaxed">${lesson.equipmentVi}</div>` : ""}
        ${showEn ? `<div ${editAttr} onblur="updateLessonField('equipmentEn', this.innerHTML)" class="bg-blue-50/40 p-3.5 rounded-xl border border-blue-100 text-slate-800 leading-relaxed">${lesson.equipmentEn}</div>` : ""}
      </div>
    </div>

    <!-- III. TIẾN TRÌNH DẠY HỌC / TEACHING PROCEDURE -->
    <div class="space-y-5">
      <h3 class="text-base md:text-lg font-extrabold uppercase text-blue-950 bg-blue-50 px-3.5 py-2 rounded-lg border-l-4 border-blue-700">
        ${planDisplayMode === "en" ? "III. TEACHING PROCEDURE" : "III. TIẾN TRÌNH DẠY HỌC / TEACHING PROCEDURE"}
      </h3>
  `;

  lesson.activities.forEach((act, aIdx) => {
    const vocabChips = lesson.vocab.slice(0, 3).map(v => `
      <span onclick="speakText('${v.term}')" title="Bấm để nghe phát âm chuẩn"
        class="cursor-pointer inline-flex items-center gap-1 bg-slate-100 hover:bg-blue-100 border border-slate-300 rounded-full px-2.5 py-0.5 text-xs transition">
        <strong class="text-slate-900">${v.term}</strong>
        <span class="font-mono text-rose-700">${v.ipa}</span>
        <span class="text-slate-600">– ${v.meaning}</span>
        <span class="text-blue-600">&#128266;</span>
      </span>
    `).join(" ");

    html += `
      <div class="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div class="navy-header text-white px-4 py-2.5 font-bold text-sm flex flex-wrap justify-between items-center gap-2">
          ${showVi ? `<span ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].headerVi=this.innerHTML">${act.headerVi}</span>` : ""}
          ${showEn ? `<span ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].headerEn=this.innerHTML" class="${showVi ? 'text-xs text-amber-300 font-semibold' : 'text-sm text-amber-300 font-bold'}">${act.headerEn}</span>` : ""}
        </div>

        <div class="p-4 space-y-3 text-sm">
          <div class="font-bold text-amber-800 text-base">
            ${showVi ? `<span ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].subTitleVi=this.innerHTML">${act.subTitleVi}</span>` : ""}
            ${showEn ? `<span ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].subTitleEn=this.innerHTML" class="${showVi ? 'text-xs font-normal text-slate-500 ml-1' : 'text-amber-800 font-bold'}">${showVi ? `(${act.subTitleEn})` : act.subTitleEn}</span>` : ""}
          </div>

          <!-- a) Objective -->
          <div class="space-y-1">
            <strong>${planDisplayMode === "en" ? "a) Objective:" : "a) Mục tiêu:"}</strong>
            ${showVi ? `<span ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].goalVi=this.innerHTML">${act.goalVi}</span>` : ""}
            ${showEn ? `<p ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].goalEn=this.innerHTML" class="${showVi ? 'text-xs text-blue-800 italic' : 'inline text-slate-800'}">${act.goalEn || act.goalVi}</p>` : ""}
          </div>

          <!-- b) Content -->
          <div class="space-y-2">
            <strong>${planDisplayMode === "en" ? "b) Content:" : "b) Nội dung:"}</strong>
            ${showVi ? `
            <div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].contentVi=this.innerHTML"
                 class="border border-blue-300 bg-blue-50/30 rounded-xl p-3.5 text-slate-800 leading-relaxed">
              ${act.contentVi}
            </div>` : ""}
            ${showEn ? `
            <div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].contentEn=this.innerHTML"
                 class="border border-indigo-200 bg-indigo-50/30 rounded-xl p-3.5 text-slate-800 leading-relaxed">
              ${showVi ? '<span class="text-[11px] font-bold uppercase text-indigo-800 block mb-1">English Content:</span>' : ''}
              ${act.contentEn || act.contentVi}
            </div>` : ""}
          </div>

          <!-- Critical thinking question -->
          <div class="bg-amber-50/60 border-l-4 border-amber-400 p-2.5 text-slate-800 space-y-1">
            <strong class="not-italic text-amber-900">${planDisplayMode === "en" ? "Critical Thinking Question:" : "Câu hỏi phát triển tư duy:"}</strong>
            ${showVi ? `<span ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].thinkQuestionVi=this.innerHTML" class="italic">${act.thinkQuestionVi}</span>` : ""}
            ${showEn ? `<p ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].thinkQuestionEn=this.innerHTML" class="${showVi ? 'text-xs text-amber-950 italic' : 'italic inline'}">${act.thinkQuestionEn || act.thinkQuestionVi}</p>` : ""}
          </div>

          <!-- Inline Vocabulary Bar -->
          <div class="flex flex-wrap items-center gap-1.5 pt-1">
            <span class="text-xs font-bold text-slate-700 mr-1">&#128218; ${planDisplayMode === "en" ? "Key Vocabulary:" : "Từ vựng:"}</span>
            ${vocabChips}
          </div>

          <!-- Bilingual English Statement Box -->
          <div class="border-l-4 border-rose-700 bg-rose-50/40 p-3 rounded-r-lg flex items-start justify-between gap-3">
            <div>
              <span class="text-xs font-extrabold text-blue-900 uppercase">GB ${planDisplayMode === "en" ? "Mathematical Statement in English:" : "Phát biểu bằng tiếng Anh:"}</span>
              <p ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].englishStatement=this.innerHTML"
                 class="text-slate-900 font-medium mt-0.5">${act.englishStatement}</p>
            </div>
            <button onclick="speakText(\`${act.englishStatement.replace(/"/g, "'").replace(/\$/g, "")}\`)"
              class="shrink-0 bg-white hover:bg-blue-50 border border-slate-300 text-blue-700 text-xs font-bold px-2.5 py-1.5 rounded-lg no-print">
              &#128266; Listen
            </button>
          </div>

          <!-- c) Expected Output -->
          <div class="space-y-1">
            <strong>${planDisplayMode === "en" ? "c) Expected Product / Output:" : "c) Sản phẩm:"}</strong>
            ${showVi ? `<div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].productVi=this.innerHTML" class="text-slate-800">${act.productVi}</div>` : ""}
            ${showEn ? `<div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].productEn=this.innerHTML" class="${showVi ? 'text-xs text-blue-800 italic mt-1' : 'text-slate-800'}">${act.productEn || act.productVi}</div>` : ""}
          </div>

          <!-- d) Implementation Table -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <strong>${planDisplayMode === "en" ? "d) Classroom Procedure:" : "d) Tổ chức thực hiện:"}</strong>
              <button onclick="addNewActivityStep(${aIdx})" class="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold px-2.5 py-1 rounded no-print">
                + Thêm bước hoạt động
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full border-collapse border border-slate-300 text-xs md:text-sm">
                <thead>
                  <tr class="bg-blue-50 text-blue-950 font-bold">
                    <th class="border border-slate-300 px-3 py-2 w-20 text-center">${planDisplayMode === "en" ? "Time" : "Thời gian"}</th>
                    <th class="border border-slate-300 px-3 py-2 text-left">${planDisplayMode === "en" ? "Teacher's Activities" : "Hoạt động của giáo viên (GV)"}</th>
                    <th class="border border-slate-300 px-3 py-2 text-left">${planDisplayMode === "en" ? "Students' Activities" : "Hoạt động của học sinh (HS)"}</th>
                  </tr>
                </thead>
                <tbody>
                  ${act.steps.map((st, sIdx) => `
                    <tr>
                      <td ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].steps[${sIdx}].time=this.innerHTML"
                          class="border border-slate-300 px-2 py-2 text-center font-bold text-blue-700">${st.time}</td>
                      <td class="border border-slate-300 px-3 py-2 leading-relaxed space-y-1.5">
                        ${showVi ? `<div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].steps[${sIdx}].gv=this.innerHTML">${st.gv}</div>` : ""}
                        ${showEn ? `<div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].steps[${sIdx}].gvEn=this.innerHTML" class="${showVi ? 'text-xs text-blue-800 italic border-t border-slate-100 pt-1' : 'text-slate-800'}">${st.gvEn || st.gv}</div>` : ""}
                      </td>
                      <td class="border border-slate-300 px-3 py-2 leading-relaxed space-y-1.5">
                        ${showVi ? `<div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].steps[${sIdx}].hs=this.innerHTML">${st.hs}</div>` : ""}
                        ${showEn ? `<div ${editAttr} onblur="appState.lessons.find(l=>l.id==='${lesson.id}').activities[${aIdx}].steps[${sIdx}].hsEn=this.innerHTML" class="${showVi ? 'text-xs text-blue-800 italic border-t border-slate-100 pt-1' : 'text-slate-800'}">${st.hsEn || st.hs}</div>` : ""}
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  // Homework Section (* HƯỚNG DẪN VỀ NHÀ / HOMEWORK)
  html += `
      <div class="bg-slate-50 border border-slate-300 rounded-xl p-4 space-y-1.5 text-sm">
        <div class="font-extrabold text-blue-950 uppercase">
          ${planDisplayMode === "en" ? "* HOMEWORK & PREPARATION" : "* HƯỚNG DẪN VỀ NHÀ / HOMEWORK"}
        </div>
        ${showVi ? `<div ${editAttr} onblur="updateLessonField('homeworkVi', this.innerHTML)" class="text-slate-800">${lesson.homeworkVi || ""}</div>` : ""}
        ${showEn ? `<div ${editAttr} onblur="updateLessonField('homeworkEn', this.innerHTML)" class="${showVi ? 'text-xs text-blue-800 italic' : 'text-slate-800'}">${lesson.homeworkEn || ""}</div>` : ""}
      </div>
    </div>
  `;
  body.innerHTML = html;
}

// Helper to get bilingual options for any question
function getQuestionOptions(q) {
  const viOpts = q.optionsVi || q.options || [];
  const enOpts = q.optionsEn || q.options || [];
  return viOpts.map((v, idx) => ({
    vi: v,
    en: enOpts[idx] && enOpts[idx] !== v ? enOpts[idx] : ""
  }));
}

// TAB 2: WORKSHEET & INTERACTIVE QUIZ (BILINGUAL QUESTIONS & ANSWERS)
function renderWorksheet(lesson) {
  const container = document.getElementById("quiz-container");
  document.getElementById("quiz-score-banner").textContent = "";

  container.innerHTML = lesson.questions.map((q, idx) => {
    const opts = getQuestionOptions(q);
    return `
      <div class="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-2.5" id="q-card-${idx}">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="inline-block bg-blue-900 text-white text-xs font-bold px-2 py-0.5 rounded mr-1.5">Câu ${idx + 1}</span>
            <span class="font-bold text-sm text-slate-900">${normalizeGameTex(q.vi)}</span>
            ${q.en ? `<p class="text-xs text-blue-800 italic mt-1">${normalizeGameTex(q.en)}</p>` : ""}
          </div>
          ${q.en ? `<button onclick="speakText(\`${q.en.replace(/"/g, "'").replace(/\$/g, "")}\`)" class="text-xs bg-white border border-slate-300 px-2 py-1 rounded text-blue-700 font-bold shrink-0">&#128266; EN</button>` : ""}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
          ${opts.map((opt, oIdx) => `
            <label class="flex items-start gap-2 bg-white border border-slate-200 hover:border-blue-400 rounded-lg px-3 py-2 cursor-pointer text-xs md:text-sm">
              <input type="radio" name="quiz-q-${idx}" value="${oIdx}" class="accent-blue-700 mt-1" />
              <div>
                <div><strong class="text-blue-900">${String.fromCharCode(65 + oIdx)}.</strong> <span>${normalizeGameTex(opt.vi)}</span></div>
                ${opt.en ? `<div class="text-xs text-blue-700 italic">${normalizeGameTex(opt.en)}</div>` : ""}
              </div>
            </label>
          `).join("")}
        </div>
        <div id="q-feedback-${idx}" class="hidden text-xs p-2.5 rounded-lg font-medium space-y-1"></div>
      </div>
    `;
  }).join("");
}

function gradeQuiz() {
  const lesson = getLesson();
  let correct = 0;
  lesson.questions.forEach((q, idx) => {
    const selected = document.querySelector(`input[name="quiz-q-${idx}"]:checked`);
    const fb = document.getElementById(`q-feedback-${idx}`);
    const expVi = normalizeGameTex(q.explanationVi || q.explanation || "");
    const expEn = normalizeGameTex(q.explanationEn || "");
    fb.classList.remove("hidden");
    if (selected && Number(selected.value) === q.answer) {
      correct++;
      fb.className = "text-xs p-2.5 rounded-lg font-medium bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-0.5";
      fb.innerHTML = `<div>&#10004; <strong>Chính xác / Correct!</strong> ${expVi}</div>${expEn ? `<div class="italic text-emerald-800">${expEn}</div>` : ""}`;
    } else {
      fb.className = "text-xs p-2.5 rounded-lg font-medium bg-rose-50 border border-rose-300 text-rose-900 space-y-0.5";
      fb.innerHTML = `<div>&#10008; <strong>Chưa đúng / Incorrect.</strong> Đáp án đúng là <strong>${String.fromCharCode(65 + q.answer)}</strong>. ${expVi}</div>${expEn ? `<div class="italic text-rose-800">${expEn}</div>` : ""}`;
    }
  });
  renderMath();
  const score10 = ((correct / lesson.questions.length) * 10).toFixed(1);
  document.getElementById("quiz-score-banner").innerHTML = `Kết quả: <span class="text-emerald-700 text-base">${correct}/${lesson.questions.length} câu đúng</span> (${score10} điểm)`;
}

// TAB 3: SLIDES & INTERACTIVE GAMES
function setSlideSubMode(mode) {
  document.getElementById("btn-sub-deck").className = mode === "deck" ? "px-3.5 py-1.5 rounded-lg text-xs font-bold pill-active" : "px-3.5 py-1.5 rounded-lg text-xs font-bold pill-inactive";
  document.getElementById("btn-sub-game").className = mode === "game" ? "px-3.5 py-1.5 rounded-lg text-xs font-bold pill-active" : "px-3.5 py-1.5 rounded-lg text-xs font-bold pill-inactive";
  document.getElementById("slide-deck-view").classList.toggle("hidden", mode !== "deck");
  document.getElementById("classroom-game-view").classList.toggle("hidden", mode !== "game");
  if (mode === "game") renderGameArena();
  renderMath();
}

const CUSTOM_PPT_SLIDES = {
  "bai-11": [
    {
      "tag": "BÀI 11 · CHƯƠNG IV: VECTƠ",
      "title": "BÀI 11: TÍCH VÔ HƯỚNG CỦA HAI VECTƠ (1/2)",
      "subtitle": "LESSON 11: THE DOT PRODUCT OF TWO VECTORS",
      "speakEn": "Lesson 11: The Dot Product of Two Vectors. Chapter 4: Vectors.",
      "body": "<div class=\"space-y-4\"><div class=\"text-center\">\n    <span class=\"inline-flex items-center gap-2 bg-blue-950 text-amber-300 text-sm md:text-base font-extrabold px-5 py-2 rounded-full shadow-xs\">\n      CHƯƠNG IV: VECTƠ · KẾT NỐI TRI THỨC VỚI CUỘC SỐNG\n    </span>\n  </div><div class=\"bg-sky-50/90 border border-sky-200 rounded-xl p-5 space-y-3 text-lg md:text-2xl\"><div class=\"space-y-1.5\">\n      <div class=\"font-extrabold text-blue-950 text-xl md:text-2xl\">Nội dung bài học:</div>\n      <p>• <strong>Mở đầu:</strong> Biểu diễn lực, vận tốc bằng vectơ và công sinh bởi lực trong Vật lí.</p>\n      <p>• <strong>1. Góc giữa hai vectơ:</strong> Định nghĩa, kí hiệu $(\\overrightarrow{u}, \\overrightarrow{v})$ và các trường hợp đặc biệt.</p>\n      <p>• <strong>2. Tích vô hướng của hai vectơ:</strong> Công thức $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$ và bình phương vô hướng.</p>\n      <p>• <strong>3. Biểu thức tọa độ và tính chất:</strong> $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$ và các tính chất giao hoán, phân phối.</p>\n    </div></div></div>"
    },
    {
      "tag": "BÀI 11 · CHƯƠNG IV: VECTƠ",
      "title": "BÀI 11: TÍCH VÔ HƯỚNG CỦA HAI VECTƠ (2/2)",
      "subtitle": "LESSON 11: THE DOT PRODUCT OF TWO VECTORS",
      "speakEn": "Lesson 11: The Dot Product of Two Vectors. Chapter 4: Vectors.",
      "body": "<div class=\"space-y-4\"><div class=\"bg-sky-50/90 border border-sky-200 rounded-xl p-5 space-y-3 text-lg md:text-2xl\"><div class=\"space-y-1.5 text-sky-700 italic\">\n      <div class=\"font-extrabold not-italic text-sky-800 text-lg md:text-xl\">Lesson Outline:</div>\n      <p>• <strong>Warm-up:</strong> Vector representation of force, velocity, and work done by a force in Physics.</p>\n      <p>• <strong>1. Angle between two vectors:</strong> Definition, notation $(\\overrightarrow{u}, \\overrightarrow{v})$, and special cases.</p>\n      <p>• <strong>2. The dot product of two vectors:</strong> Formula $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$ and scalar square.</p>\n      <p>• <strong>3. Coordinate expression and properties:</strong> $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$, commutative and distributive properties.</p>\n    </div></div></div>"
    },
    {
      "tag": "MỞ ĐẦU · TÌNH HUỐNG KÉO VALI",
      "title": "Mở đầu: Kéo chiếc vali (1/2)",
      "subtitle": "Warm-up: Pulling a suitcase",
      "speakEn": "Before the new lesson, let's try a familiar situation: pulling a suitcase. Which of these three ways do you think moves the suitcase forward most effectively? Minh pulls a suitcase with a constant force of 50 newtons. The handle makes angle phi with the forward direction: 0, 60 or 90 degrees. In case three, can the suitcase move forward?",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><p>Minh kéo chiếc vali đứng yên trên sàn nằm ngang bằng một lực không đổi có độ lớn $50\\text{ N}$. Dây kéo hợp với hướng đi về phía trước một góc $\\varphi$:</p><p>① $\\varphi = 0^\\circ$ (kéo ngang về phía trước) &nbsp;&nbsp; ② $\\varphi = 60^\\circ$ (kéo chếch lên) &nbsp;&nbsp; ③ $\\varphi = 90^\\circ$ (kéo thẳng đứng lên trên)</p><p><strong>Cách nào giúp vali dịch chuyển về phía trước hiệu quả nhất? Ở cách ③, vali có dịch chuyển về phía trước được không?</strong></p></div>"
    },
    {
      "tag": "MỞ ĐẦU · TÌNH HUỐNG KÉO VALI",
      "title": "Mở đầu: Kéo chiếc vali (2/2)",
      "subtitle": "Warm-up: Pulling a suitcase",
      "speakEn": "Before the new lesson, let's try a familiar situation: pulling a suitcase. Which of these three ways do you think moves the suitcase forward most effectively? Minh pulls a suitcase with a constant force of 50 newtons. The handle makes angle phi with the forward direction: 0, 60 or 90 degrees. In case three, can the suitcase move forward?",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><p class=\"text-sky-700 italic\">Minh pulls a suitcase, initially at rest on a horizontal floor, with a constant force of magnitude $50\\text{ N}$. The handle makes angle $\\varphi$ with the forward direction: ① $\\varphi = 0^\\circ$ (pulling horizontally forward), ② $\\varphi = 60^\\circ$ (pulling upward at an angle), ③ $\\varphi = 90^\\circ$ (pulling straight up). Which way moves the suitcase forward most effectively? In case ③, can the suitcase move forward?</p></div>"
    },
    {
      "tag": "MỞ ĐẦU · KIỂM CHỨNG BẰNG CÔNG THỨC TÍNH CÔNG",
      "title": "Mở đầu: Kiểm chứng dự đoán",
      "subtitle": "Warm-up: Testing the prediction",
      "speakEn": "In Physics, you are already familiar with the work formula, where phi is the angle between the displacement OM and the force F. Let us use it to test your prediction, assuming the suitcase moves 10 meters forward. When phi is 0 degrees the work is 500 joules, at 60 degrees it is 250 joules, and at 90 degrees it is 0. So pulling horizontally is most effective, and a force perpendicular to the motion does no work.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n<p>Dùng công thức tính công đã học ở Vật lí: $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{OM}| \\cdot \\cos\\varphi$ (J), với $\\varphi$ là góc giữa $\\overrightarrow{OM}$ và $\\overrightarrow{F}$.</p><p>Giả sử ở mỗi cách, vali dịch chuyển $OM = 10$ m về phía trước. <strong>Tính công $A$ khi $\\varphi = 0^\\circ, 60^\\circ, 90^\\circ$ và đối chiếu với dự đoán.</strong></p><hr class=\"border-sky-200\"/><p class=\"text-sky-700 italic\">Use the work formula from Physics, $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{OM}| \\cdot \\cos\\varphi$ (J), where $\\varphi$ is the angle between $\\overrightarrow{OM}$ and $\\overrightarrow{F}$. Suppose the suitcase moves $OM = 10$ m forward in each case. Calculate the work $A$ for $\\varphi = 0^\\circ, 60^\\circ, 90^\\circ$ and compare with your prediction.</p>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n<p>① $A = 50 \\cdot 10 \\cdot \\cos 0^\\circ = 500$ J &nbsp; ② $A = 50 \\cdot 10 \\cdot \\cos 60^\\circ = 250$ J &nbsp; ③ $A = 50 \\cdot 10 \\cdot \\cos 90^\\circ = 0$ J.</p><p>Góc $\\varphi$ càng nhỏ, công càng lớn: cách ① hiệu quả nhất. Ở cách ③, lực vuông góc với hướng đi nên $A = 0$: lực không đẩy vali tiến về phía trước.</p>\n</div>"
    },
    {
      "tag": "MỞ ĐẦU · GIỚI THIỆU TÍCH VÔ HƯỚNG",
      "title": "Mở đầu: Tích vô hướng của hai vectơ (1/2)",
      "subtitle": "Warm-up: Introducing the dot product",
      "speakEn": "The three results are built from two vectors, yet each is a number. Without the unit, this value is called the dot product of the force F and the displacement OM. When phi is 0 degrees the dot product is 500, at 60 degrees it is 250, and at 90 degrees it is 0. Today we study the dot product of two vectors. To calculate it we need the angle between the vectors, so we start with Section 1.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><p>Ba kết quả $500$, $250$, $0$ đều được tạo từ hai vectơ $\\overrightarrow{F}$ và $\\overrightarrow{OM}$ nhưng là <strong>một số</strong>.</p><p>Không kể đơn vị đo, giá trị này gọi là <strong>tích vô hướng</strong> của hai vectơ $\\overrightarrow{F}$ và $\\overrightarrow{OM}$, kí hiệu $\\overrightarrow{F} \\cdot \\overrightarrow{OM}$.</p><p>$\\varphi = 0^\\circ$: $\\overrightarrow{F} \\cdot \\overrightarrow{OM} = 500$ &nbsp;&nbsp; $\\varphi = 60^\\circ$: $\\overrightarrow{F} \\cdot \\overrightarrow{OM} = 250$ &nbsp;&nbsp; $\\varphi = 90^\\circ$: $\\overrightarrow{F} \\cdot \\overrightarrow{OM} = 0$</p><p><strong>Bài học hôm nay: Tích vô hướng của hai vectơ.</strong> Để tính nó cần góc $\\varphi$ giữa hai vectơ nên ta bắt đầu từ mục 1.</p></div>"
    },
    {
      "tag": "MỞ ĐẦU · GIỚI THIỆU TÍCH VÔ HƯỚNG",
      "title": "Mở đầu: Tích vô hướng của hai vectơ (2/2)",
      "subtitle": "Warm-up: Introducing the dot product",
      "speakEn": "The three results are built from two vectors, yet each is a number. Without the unit, this value is called the dot product of the force F and the displacement OM. When phi is 0 degrees the dot product is 500, at 60 degrees it is 250, and at 90 degrees it is 0. Today we study the dot product of two vectors. To calculate it we need the angle between the vectors, so we start with Section 1.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><p class=\"text-sky-700 italic\">The three results $500$, $250$, $0$ are built from two vectors $\\overrightarrow{F}$ and $\\overrightarrow{OM}$, yet each is a <strong>number</strong>. Without the unit, this value is called the <strong>dot product</strong> of $\\overrightarrow{F}$ and $\\overrightarrow{OM}$, written $\\overrightarrow{F} \\cdot \\overrightarrow{OM}$. Today's lesson: the dot product of two vectors. To calculate it we need the angle $\\varphi$ between the vectors, so we start with Section 1.</p></div>"
    },
    {
      "tag": "1. GÓC GIỮA HAI VECTƠ · HOẠT ĐỘNG 1",
      "title": "1. Góc giữa hai vectơ – Hoạt động 1",
      "subtitle": "1. Angle between two vectors – Activity 1",
      "speakEn": "Activity 1: Find the measures of the angles between vectors BC and BD, and between vectors DA and DB.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"bg-blue-50 border-l-4 border-blue-700 p-3.5 rounded-r-xl space-y-2\">\n      <div class=\"font-extrabold text-blue-950\">Hoạt động 1 (SGK tr.66):</div>\n      <p>Trong hình vẽ bên dưới, số đo góc $BAC$ cũng được gọi là số đo góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.</p>\n      <p>Hãy tìm số đo các góc giữa $\\overrightarrow{BC}$ và $\\overrightarrow{BD}$; giữa $\\overrightarrow{DA}$ và $\\overrightarrow{DB}$.</p>\n      <p class=\"text-sm md:text-lg text-blue-900 font-semibold\">Câu hỏi kích hoạt tư duy: Quan sát gốc chung của từng cặp vectơ và tự xác định số đo góc tương ứng.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-1.5 text-sky-700 italic\">\n      <div class=\"font-extrabold not-italic text-sky-800\">Activity 1 (Textbook p. 66):</div>\n      <p>In the figure below, the measure of $\\widehat{BAC}$ is also called the angle between $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$.</p>\n      <p>Find the angle between $\\overrightarrow{BC}$ and $\\overrightarrow{BD}$, and between $\\overrightarrow{DA}$ and $\\overrightarrow{DB}$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 360 225\" class=\"max-h-56 w-auto mx-auto rounded-2xl border-2 border-slate-300 bg-white p-2 shadow-xs\">\n  <defs>\n    <marker id=\"arrAct1\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L7,3 z\" fill=\"#0f172a\"/></marker>\n  </defs>\n  <!-- Shaded angle sector at A(56,192) -->\n  <path d=\"M 56,192 L 86,192 A 30,30 0 0,0 77.8,171.4 Z\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n\n  <!-- Shaded angle sector at C(244,192) showing 80 deg -->\n  <path d=\"M 244,192 L 220,192 A 24,24 0 0,1 239.2,168.5 Z\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n  <text x=\"198\" y=\"176\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">80°</text>\n\n  <!-- Shaded angle sector at B(214,44) between BC and BD showing 30 deg with double arc -->\n  <path d=\"M 214,44 L 230.1,66.9 A 28,28 0 0,1 219.6,71.4 Z\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n  <path d=\"M 214,44 L 227.2,63.2 A 23,23 0 0,1 218.6,66.9 Z\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n  <text x=\"234\" y=\"106\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">30°</text>\n\n  <!-- Base AD and sides BD, BC meeting at exact vertex B(214,44) -->\n  <line x1=\"56\" y1=\"192\" x2=\"318\" y2=\"192\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"214\" y1=\"44\" x2=\"318\" y2=\"192\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"214\" y1=\"44\" x2=\"244\" y2=\"192\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n\n  <!-- Vector AB ending right at B(214,44) and Vector AC along AD -->\n  <line x1=\"56\" y1=\"192\" x2=\"214\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"2.2\" marker-end=\"url(#arrAct1)\"/>\n  <line x1=\"56\" y1=\"192\" x2=\"237\" y2=\"192\" stroke=\"#0f172a\" stroke-width=\"2.2\" marker-end=\"url(#arrAct1)\"/>\n\n  <!-- Closed vertex B and point C -->\n  <circle cx=\"214\" cy=\"44\" r=\"3.2\" fill=\"#0f172a\"/>\n  <circle cx=\"244\" cy=\"192\" r=\"2.8\" fill=\"#dc2626\"/>\n\n  <!-- Point labels -->\n  <text x=\"42\" y=\"212\" font-size=\"15\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n  <text x=\"209\" y=\"34\" font-size=\"15\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n  <text x=\"240\" y=\"212\" font-size=\"15\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n  <text x=\"322\" y=\"206\" font-size=\"15\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n</svg></div>\n</div>"
    },
    {
      "tag": "1. GÓC GIỮA HAI VECTƠ · HOẠT ĐỘNG 1",
      "title": "1. Góc giữa hai vectơ – Hoạt động 1 – Lời giải",
      "subtitle": "1. Angle between two vectors – Activity 1 – Solution",
      "speakEn": "Activity 1: Find the measures of the angles between vectors BC and BD, and between vectors DA and DB.",
      "body": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>Lời giải:</strong> Từ hình vẽ ta có:</p>\n  <p>&bull; Số đo góc giữa $\\overrightarrow{BC}$ và $\\overrightarrow{BD}$ chính là $\\widehat{CBD} = 30^\\circ$.</p>\n  <p>&bull; Trong tam giác $ABD$, góc ngoài tại đỉnh $C$ bằng tổng hai góc trong không kề nên $\\widehat{CBD} + \\widehat{ADB} = 80^\\circ \\Rightarrow \\widehat{ADB} = 80^\\circ - 30^\\circ = 50^\\circ$. Vậy góc giữa $\\overrightarrow{DA}$ và $\\overrightarrow{DB}$ bằng $50^\\circ$.</p>\n</div>"
    },
    {
      "tag": "1. GÓC GIỮA HAI VECTƠ · ĐỊNH NGHĨA",
      "title": "1. Góc giữa hai vectơ – Định nghĩa",
      "subtitle": "1. Angle between two vectors – Definition",
      "speakEn": "Definition: Given two nonzero vectors u and v. From an arbitrary point A, draw vector AB equals u and vector AC equals v. The measure of angle BAC is called the angle between u and v.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"bg-blue-50 border-l-4 border-blue-700 p-4 rounded-r-xl space-y-2.5\">\n      <p><strong>Định nghĩa:</strong> Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ khác $\\overrightarrow{0}$. Từ một điểm $A$ tùy ý, vẽ các vectơ $\\overrightarrow{AB} = \\overrightarrow{u}$ và $\\overrightarrow{AC} = \\overrightarrow{v}$. Khi đó, số đo của góc $BAC$ được gọi là số đo góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$, kí hiệu là $(\\overrightarrow{u}, \\overrightarrow{v})$.</p>\n      <hr class=\"border-blue-200\"/>\n      <p class=\"text-sky-700 italic\"><strong>Definition:</strong> Given two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$. From an arbitrary point $A$, draw $\\overrightarrow{AB} = \\overrightarrow{u}$ and $\\overrightarrow{AC} = \\overrightarrow{v}$. Then the measure of $\\widehat{BAC}$ is called the angle between $\\overrightarrow{u}$ and $\\overrightarrow{v}$, denoted by $(\\overrightarrow{u}, \\overrightarrow{v})$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 360 235\" class=\"max-h-56 w-auto mx-auto rounded-2xl border-2 border-slate-300 bg-white p-2 shadow-xs\">\n  <defs>\n    <marker id=\"arrBlk\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L8,3 z\" fill=\"#0f172a\"/></marker>\n  </defs>\n  <line x1=\"152\" y1=\"98\" x2=\"72\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"2.6\" marker-end=\"url(#arrBlk)\"/>\n  <text x=\"100\" y=\"54\" font-size=\"16\" font-style=\"italic\" font-weight=\"bold\" fill=\"#991b1b\">v</text>\n  <line x1=\"99\" y1=\"39\" x2=\"112\" y2=\"39\" stroke=\"#991b1b\" stroke-width=\"1.5\"/>\n  <polygon points=\"112,36.5 117,39 112,41.5\" fill=\"#991b1b\"/>\n\n  <line x1=\"152\" y1=\"126\" x2=\"298\" y2=\"126\" stroke=\"#0f172a\" stroke-width=\"2.6\" marker-end=\"url(#arrBlk)\"/>\n  <text x=\"218\" y=\"114\" font-size=\"16\" font-style=\"italic\" font-weight=\"bold\" fill=\"#991b1b\">u</text>\n  <line x1=\"217\" y1=\"99\" x2=\"230\" y2=\"99\" stroke=\"#991b1b\" stroke-width=\"1.5\"/>\n  <polygon points=\"230,96.5 235,99 230,101.5\" fill=\"#991b1b\"/>\n\n  <path d=\"M 122,184 L 160,184 A 38,38 0 0,0 95.6,156.6 Z\" fill=\"#fecaca\" stroke=\"#ef4444\" stroke-width=\"1.8\"/>\n  <line x1=\"122\" y1=\"184\" x2=\"298\" y2=\"184\" stroke=\"#0f172a\" stroke-width=\"2.6\" marker-end=\"url(#arrBlk)\"/>\n  <line x1=\"122\" y1=\"184\" x2=\"68\" y2=\"128\" stroke=\"#0f172a\" stroke-width=\"2.6\" marker-end=\"url(#arrBlk)\"/>\n  <text x=\"115\" y=\"206\" font-size=\"16\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n  <text x=\"304\" y=\"196\" font-size=\"16\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n  <text x=\"50\" y=\"132\" font-size=\"16\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n</svg></div>\n</div>"
    },
    {
      "tag": "1. GÓC GIỮA HAI VECTƠ · CHÚ Ý",
      "title": "1. Góc giữa hai vectơ – Chú ý",
      "subtitle": "1. Angle between two vectors – Notes",
      "speakEn": "Notes: By convention, the angle between a vector and the zero vector can be any value from 0 to 180 degrees. If the angle is 90 degrees, the vectors are perpendicular.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <div class=\"bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-2.5\">\n    <div class=\"space-y-2\">\n      <div class=\"font-extrabold text-amber-950\">Chú ý:</div>\n      <p>&bull; Quy ước góc giữa $\\overrightarrow{u}$ và $\\overrightarrow{0}$ có thể nhận một giá trị tùy ý từ $0^\\circ$ đến $180^\\circ$.</p>\n      <p>&bull; Nếu $(\\overrightarrow{u}, \\overrightarrow{v}) = 90^\\circ$ thì ta nói rằng $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau, kí hiệu là $\\overrightarrow{u} \\perp \\overrightarrow{v}$ hoặc $\\overrightarrow{v} \\perp \\overrightarrow{u}$. Đặc biệt, $\\overrightarrow{0}$ được coi là vuông góc với mọi vectơ.</p>\n    </div>\n    <hr class=\"border-amber-200\"/>\n    <div class=\"space-y-2 text-sky-700 italic\">\n      <div class=\"font-extrabold not-italic text-sky-800\">Notes:</div>\n      <p>&bull; By convention, the angle between $\\overrightarrow{u}$ and $\\overrightarrow{0}$ can take any value from $0^\\circ$ to $180^\\circ$.</p>\n      <p>&bull; If $(\\overrightarrow{u}, \\overrightarrow{v}) = 90^\\circ$, then $\\overrightarrow{u}$ and $\\overrightarrow{v}$ are perpendicular, denoted $\\overrightarrow{u} \\perp \\overrightarrow{v}$ or $\\overrightarrow{v} \\perp \\overrightarrow{u}$. In particular, $\\overrightarrow{0}$ is considered perpendicular to every vector.</p>\n    </div>\n  </div>\n</div>"
    },
    {
      "tag": "1. GÓC GIỮA HAI VECTƠ · VÍ DỤ 1",
      "title": "Ví dụ 1",
      "subtitle": "Example 1",
      "speakEn": "Example 1: Given triangle ABC right-angled at A with angle B equals 30 degrees. Calculate the angles between vectors AB and AC, CA and CB, and AB and BC.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"space-y-2\">\n      <p>Cho tam giác $ABC$ vuông tại $A$ và $\\widehat{B} = 30^\\circ$. Tính:</p>\n      <p class=\"font-bold text-blue-950\">$(\\overrightarrow{AB}, \\overrightarrow{AC})$, &nbsp; $(\\overrightarrow{CA}, \\overrightarrow{CB})$, &nbsp; $(\\overrightarrow{AB}, \\overrightarrow{BC})$.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-2 text-sky-700 italic\">\n      <p>Given right triangle $ABC$ right-angled at $A$ with $\\widehat{B} = 30^\\circ$. Calculate:</p>\n      <p class=\"font-bold not-italic\">$(\\overrightarrow{AB}, \\overrightarrow{AC})$, &nbsp; $(\\overrightarrow{CA}, \\overrightarrow{CB})$, &nbsp; $(\\overrightarrow{AB}, \\overrightarrow{BC})$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 360 210\" class=\"max-h-48 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <polygon points=\"65,45 65,170 295,170\" fill=\"#f0f9ff\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/>\n  <polyline points=\"65,152 83,152 83,170\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"2\"/>\n  <path d=\"M 250,170 A 45,45 0 0,1 255.5,148.5\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.2\"/>\n  <text x=\"218\" y=\"162\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\">30°</text>\n  <text x=\"45\" y=\"178\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">A</text>\n  <text x=\"302\" y=\"178\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">B</text>\n  <text x=\"45\" y=\"44\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">C</text>\n</svg></div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p>Ta có:</p>\n  <p>&bull; $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\widehat{BAC} = 90^\\circ$.</p>\n  <p>&bull; $(\\overrightarrow{CA}, \\overrightarrow{CB}) = \\widehat{ACB} = 90^\\circ - 30^\\circ = 60^\\circ$.</p>\n  <p>&bull; $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 180^\\circ - \\widehat{ABC} = 180^\\circ - 30^\\circ = 150^\\circ$.</p>\n</div>"
    },
    {
      "tag": "1. GÓC GIỮA HAI VECTƠ · LUYỆN TẬP 1",
      "title": "Luyện tập 1",
      "subtitle": "Practice 1",
      "speakEn": "Practice 1: Given an equilateral triangle ABC. Find the angle between vector AB and vector BC.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"space-y-2\">\n      <p>Cho tam giác đều $ABC$.</p>\n      <p>Tính $(\\overrightarrow{AB}, \\overrightarrow{BC})$.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-2 text-sky-700 italic\">\n      <p>Given an equilateral triangle $ABC$.</p>\n      <p>Find $(\\overrightarrow{AB}, \\overrightarrow{BC})$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 380 210\" class=\"max-h-48 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <defs>\n    <marker id=\"arrD\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L8,3 z\" fill=\"#dc2626\"/></marker>\n  </defs>\n  <polygon points=\"130,45 65,160 195,160\" fill=\"#f0fdf4\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/>\n  <line x1=\"195\" y1=\"160\" x2=\"325\" y2=\"160\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrD)\"/>\n  <path d=\"M 171,160 A 24,24 0 0,1 183,139\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n  <path d=\"M 223,160 A 28,28 0 0,0 181,136\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.2\"/>\n  <text x=\"124\" y=\"36\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">A</text>\n  <text x=\"188\" y=\"182\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">B</text>\n  <text x=\"46\" y=\"172\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">C</text>\n  <text x=\"330\" y=\"166\" font-size=\"15\" font-weight=\"bold\" fill=\"#dc2626\">D</text>\n  <text x=\"143\" y=\"150\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">60°</text>\n  <text x=\"212\" y=\"136\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">120°</text>\n</svg></div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p>Vẽ vectơ $\\overrightarrow{BD} = \\overrightarrow{AB}$. Ta có:</p>\n  <p>$(\\overrightarrow{AB}, \\overrightarrow{BC}) = (\\overrightarrow{BD}, \\overrightarrow{BC}) = \\widehat{DBC} = 180^\\circ - 60^\\circ = 120^\\circ$.</p>\n</div>"
    },
    {
      "tag": "2. TÍCH VÔ HƯỚNG CỦA HAI VECTƠ · TỪ TÌNH HUỐNG ĐẾN ĐỊNH NGHĨA",
      "title": "2. Tích vô hướng – Từ tình huống đến định nghĩa",
      "subtitle": "2. The dot product of two vectors",
      "speakEn": "In the warm-up, two vectors gave us a number that depends on the lengths of the vectors and the angle between them. What if they are any two vectors u and v? We need their lengths and the angle between them.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n<p>Ở phần mở đầu, từ hai vectơ (lực $\\overrightarrow{F}$ và độ dời) ta thu được một <strong>số</strong> ($500$; $250$; $0$) phụ thuộc vào <strong>độ dài hai vectơ</strong> và <strong>góc giữa chúng</strong>.</p><p><strong>Câu hỏi:</strong> nếu thay chúng bằng hai vectơ $\\overrightarrow{u}$, $\\overrightarrow{v}$ bất kì thì sao? Ta cần độ dài của $\\overrightarrow{u}$, $\\overrightarrow{v}$ và góc $(\\overrightarrow{u}, \\overrightarrow{v})$ ở mục 1.</p><hr class=\"border-sky-200\"/><p class=\"text-sky-700 italic\">In the warm-up, two vectors (the force $\\overrightarrow{F}$ and the displacement) gave us a <strong>number</strong> ($500$; $250$; $0$) that depends on the <strong>lengths of the vectors</strong> and the <strong>angle between them</strong>. What if they are any two vectors $\\overrightarrow{u}$, $\\overrightarrow{v}$? We need their lengths and the angle $(\\overrightarrow{u}, \\overrightarrow{v})$ from Section 1.</p>\n  </div>\n  <div class=\"md:col-span-5 flex flex-col items-center\">\n    <svg viewBox=\"0 0 380 215\" class=\"max-h-52 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <defs>\n    <marker id=\"arrForceF\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L8,3 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arrDispMN\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L8,3 z\" fill=\"#1d4ed8\"/></marker>\n  </defs>\n  <line x1=\"25\" y1=\"168\" x2=\"355\" y2=\"168\" stroke=\"#64748b\" stroke-width=\"2.5\"/>\n  <rect x=\"52\" y=\"114\" width=\"66\" height=\"54\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#1e3a8a\" stroke-width=\"2.2\"/>\n  <text x=\"85\" y=\"146\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">Vật / Object</text>\n  <rect x=\"232\" y=\"114\" width=\"66\" height=\"54\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"85\" y1=\"141\" x2=\"262\" y2=\"141\" stroke=\"#1d4ed8\" stroke-width=\"3\" marker-end=\"url(#arrDispMN)\"/>\n  <circle cx=\"85\" cy=\"141\" r=\"4\" fill=\"#1d4ed8\"/>\n  <text x=\"76\" y=\"188\" font-size=\"15\" font-weight=\"bold\" fill=\"#1d4ed8\">M</text>\n  <text x=\"260\" y=\"188\" font-size=\"15\" font-weight=\"bold\" fill=\"#1d4ed8\">N</text>\n  <line x1=\"85\" y1=\"141\" x2=\"205\" y2=\"66\" stroke=\"#dc2626\" stroke-width=\"3.2\" marker-end=\"url(#arrForceF)\"/>\n  <path d=\"M 130,141 A 45,45 0 0,0 123,117\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.2\"/>\n  <text x=\"142\" y=\"128\" font-size=\"14\" font-weight=\"bold\" fill=\"#059669\">&phi;</text>\n  <text x=\"195\" y=\"56\" font-size=\"16\" font-weight=\"bold\" fill=\"#dc2626\">F</text>\n  <line x1=\"193\" y1=\"41\" x2=\"207\" y2=\"41\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n  <polygon points=\"207,38 213,41 207,44\" fill=\"#dc2626\"/>\n</svg>\n  </div>\n</div>"
    },
    {
      "tag": "2. TÍCH VÔ HƯỚNG CỦA HAI VECTƠ · ĐỊNH NGHĨA & CHÚ Ý",
      "title": "2. Tích vô hướng – Định nghĩa và chú ý (1/2)",
      "subtitle": "2. The dot product of two vectors",
      "speakEn": "Definition: The dot product of two vectors u and v is a real number, defined as the magnitude of u times the magnitude of v times cosine of the angle between u and v.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><div class=\"bg-blue-50 border-l-4 border-blue-700 p-4 rounded-r-xl space-y-2\">\n    <p><strong>Định nghĩa:</strong> Tích vô hướng của hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ là một số, kí hiệu $\\overrightarrow{u} \\cdot \\overrightarrow{v}$, được xác định bởi công thức:</p>\n    <div class=\"text-center font-extrabold text-blue-950\">\n      $$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$$\n    </div>\n    <hr class=\"border-blue-200\">\n    <p class=\"text-sky-700 italic\"><strong>Definition:</strong> The dot product of two vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$ is a scalar, denoted $\\overrightarrow{u} \\cdot \\overrightarrow{v}$, defined by the formula above.</p>\n  </div></div>"
    },
    {
      "tag": "2. TÍCH VÔ HƯỚNG CỦA HAI VECTƠ · ĐỊNH NGHĨA & CHÚ Ý",
      "title": "2. Tích vô hướng – Định nghĩa và chú ý (2/2)",
      "subtitle": "2. The dot product of two vectors",
      "speakEn": "Definition: The dot product of two vectors u and v is a real number, defined as the magnitude of u times the magnitude of v times cosine of the angle between u and v.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><div class=\"bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-2\">\n    <div class=\"space-y-1\">\n      <div class=\"font-extrabold text-amber-950\">Chú ý:</div>\n      <p>• $\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$.</p>\n      <p>• Bình phương vô hướng của vectơ $\\overrightarrow{u}$: $\\overrightarrow{u}^2 = \\overrightarrow{u} \\cdot \\overrightarrow{u} = |\\overrightarrow{u}|^2$.</p>\n      <p>• Bình phương vô hướng của một vectơ bằng bình phương độ dài của vectơ đó.</p>\n    </div>\n    <hr class=\"border-amber-200\">\n    <div class=\"space-y-1 text-sky-700 italic\">\n      <div class=\"font-extrabold not-italic text-sky-800\">Note:</div>\n      <p>• $\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$.</p>\n      <p>• The scalar square of vector $\\overrightarrow{u}$ is $\\overrightarrow{u}^2 = \\overrightarrow{u} \\cdot \\overrightarrow{u} = |\\overrightarrow{u}|^2$, which equals the square of its magnitude.</p>\n    </div>\n  </div></div>"
    },
    {
      "tag": "2. TÍCH VÔ HƯỚNG · VÍ DỤ 2",
      "title": "Ví dụ 2",
      "subtitle": "Example 2",
      "speakEn": "Example 2: Given a square ABCD of side length a. Calculate the dot products AB dot AD, AB dot AC, and AB dot BD.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"space-y-2\">\n      <p>Cho hình vuông $ABCD$ có cạnh bằng $a$. Tính các tích vô hướng:</p>\n      <p class=\"font-bold text-blue-950\">$\\overrightarrow{AB} \\cdot \\overrightarrow{AD}$, &nbsp; $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, &nbsp; $\\overrightarrow{AB} \\cdot \\overrightarrow{BD}$.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-2 text-sky-700 italic\">\n      <p>Given a square $ABCD$ of side length $a$. Calculate the dot products:</p>\n      <p class=\"font-bold not-italic\">$\\overrightarrow{AB} \\cdot \\overrightarrow{AD}$, &nbsp; $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, &nbsp; $\\overrightarrow{AB} \\cdot \\overrightarrow{BD}$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 260 230\" class=\"max-h-48 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <rect x=\"55\" y=\"40\" width=\"145\" height=\"145\" fill=\"#eff6ff\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/>\n  <line x1=\"55\" y1=\"40\" x2=\"200\" y2=\"185\" stroke=\"#0284c7\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n  <line x1=\"55\" y1=\"185\" x2=\"200\" y2=\"40\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n  <text x=\"36\" y=\"38\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">A</text>\n  <text x=\"206\" y=\"38\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">B</text>\n  <text x=\"206\" y=\"196\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">C</text>\n  <text x=\"36\" y=\"196\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">D</text>\n  <text x=\"122\" y=\"30\" font-size=\"14\" font-weight=\"bold\" fill=\"#059669\">a</text>\n</svg></div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p>&bull; Vì $\\overrightarrow{AB} \\perp \\overrightarrow{AD}$ nên $\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$.</p>\n  <p>&bull; $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = |\\overrightarrow{AB}| \\cdot |\\overrightarrow{AC}| \\cdot \\cos(\\overrightarrow{AB}, \\overrightarrow{AC}) = a \\cdot a\\sqrt{2} \\cdot \\cos 45^\\circ = a^2$.</p>\n  <p>&bull; $\\overrightarrow{AB} \\cdot \\overrightarrow{BD} = |\\overrightarrow{AB}| \\cdot |\\overrightarrow{BD}| \\cdot \\cos(\\overrightarrow{AB}, \\overrightarrow{BD}) = a \\cdot a\\sqrt{2} \\cdot \\cos 135^\\circ = -a^2$.</p>\n</div>"
    },
    {
      "tag": "2. TÍCH VÔ HƯỚNG · LUYỆN TẬP 2",
      "title": "Luyện tập 2",
      "subtitle": "Practice 2",
      "speakEn": "Practice 2: Given triangle ABC with sides a, b, and c. Express the dot product of AB and AC in terms of a, b, and c.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"space-y-2\">\n      <p>Cho tam giác $ABC$ có $BC = a$, $CA = b$, $AB = c$.</p>\n      <p>Hãy tìm $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ theo $a, b, c$.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-2 text-sky-700 italic\">\n      <p>Given triangle $ABC$ with $BC = a$, $CA = b$, and $AB = c$.</p>\n      <p>Express $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ in terms of $a, b, c$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 340 200\" class=\"max-h-48 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <polygon points=\"120,38 55,165 280,165\" fill=\"#fefce8\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/>\n  <text x=\"115\" y=\"28\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">A</text>\n  <text x=\"38\" y=\"176\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">B</text>\n  <text x=\"286\" y=\"176\" font-size=\"15\" font-weight=\"bold\" fill=\"#1e3a8a\">C</text>\n  <text x=\"165\" y=\"182\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\">a</text>\n  <text x=\"210\" y=\"96\" font-size=\"14\" font-weight=\"bold\" fill=\"#0284c7\">b</text>\n  <text x=\"72\" y=\"98\" font-size=\"14\" font-weight=\"bold\" fill=\"#059669\">c</text>\n</svg></div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p>Theo định lí côsin: $a^2 = b^2 + c^2 - 2bc\\cos A \\Rightarrow bc\\cos A = \\dfrac{b^2 + c^2 - a^2}{2}$.</p>\n  <p>Ta có: $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = |\\overrightarrow{AB}| \\cdot |\\overrightarrow{AC}| \\cdot \\cos(\\overrightarrow{AB}, \\overrightarrow{AC}) = cb\\cos A = \\dfrac{b^2 + c^2 - a^2}{2}$.</p>\n</div>"
    },
    {
      "tag": "2. DOT PRODUCT · QUICK CHECK 1/2",
      "title": "Quick Check (1/2)",
      "subtitle": "Choose the correct answer",
      "speakEn": "Quick check one. Question one: the magnitudes are 3 and 4, and the angle is 60 degrees. What is the dot product? Question two: which statement is true?",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><p class=\"text-sky-700 italic\">Choose the correct answer for each question. Click an option to check it.</p></div>",
      "quiz": [
        {
          "q": "Two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$ have $|\\overrightarrow{u}| = 3$, $|\\overrightarrow{v}| = 4$ and $(\\overrightarrow{u}, \\overrightarrow{v}) = 60^\\circ$. What is $\\overrightarrow{u} \\cdot \\overrightarrow{v}$?",
          "options": [
            "$12$",
            "$6$",
            "$6\\sqrt{3}$",
            "$7$"
          ],
          "answer": 1,
          "exp": "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 3 \\cdot 4 \\cdot \\cos 60^\\circ = 6$."
        },
        {
          "q": "Which statement is TRUE for two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$?",
          "options": [
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v}$ is a vector",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\sin(\\overrightarrow{u}, \\overrightarrow{v})$",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|$ always",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$ if and only if $\\overrightarrow{u} \\perp \\overrightarrow{v}$"
          ],
          "answer": 3,
          "exp": "The dot product is a number, and it equals $0$ exactly when $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = 0$, i.e. the vectors are perpendicular."
        }
      ]
    },
    {
      "tag": "2. DOT PRODUCT · QUICK CHECK 2/2",
      "title": "Quick Check (2/2)",
      "subtitle": "Choose the correct answer",
      "speakEn": "Quick check two. Question three: an equilateral triangle with side 2. Find AB dot BC. Question four: a triangle with sides 3, 4 and 5. Find AB dot AC.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\"><p class=\"text-sky-700 italic\">Choose the correct answer for each question. Click an option to check it.</p></div>",
      "quiz": [
        {
          "q": "$ABC$ is an equilateral triangle with side $2$. What is $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$?",
          "options": [
            "$4$",
            "$2$",
            "$-2$",
            "$0$"
          ],
          "answer": 2,
          "exp": "$(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ$, so $\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = 2 \\cdot 2 \\cdot \\cos 120^\\circ = -2$."
        },
        {
          "q": "In triangle $ABC$, $AB = 3$, $AC = 4$ and $BC = 5$. What is $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$?",
          "options": [
            "$0$",
            "$6$",
            "$12$",
            "$5$"
          ],
          "answer": 0,
          "exp": "By Practice 2, $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\dfrac{AB^2 + AC^2 - BC^2}{2} = \\dfrac{9 + 16 - 25}{2} = 0$ (a 3-4-5 right triangle)."
        }
      ]
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · HOẠT ĐỘNG 2",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Hoạt động 2",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Activity 2",
      "speakEn": "Activity 2: Prove the formula for the dot product of vector u equals x, y and vector v equals k times u in each case.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <div class=\"bg-emerald-50/90 border-l-4 border-emerald-600 p-4 rounded-r-xl space-y-2.5\">\n    <div class=\"font-extrabold text-emerald-950\">Hoạt động 2 (SGK tr.68):</div>\n    <p>Trong mặt phẳng tọa độ $Oxy$, cho $\\overrightarrow{u} = (x; y)$ và $\\overrightarrow{v} = k\\overrightarrow{u}$. Hãy chứng minh công thức $\\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$ trong các trường hợp:</p>\n    <p><strong>a.</strong> $\\overrightarrow{u} = \\overrightarrow{0}$; &nbsp; <strong>b.</strong> $k > 0, \\overrightarrow{u} \\ne \\overrightarrow{0}$; &nbsp; <strong>c.</strong> $k < 0, \\overrightarrow{u} \\ne \\overrightarrow{0}$.</p>\n      </div>\n  <hr class=\"border-sky-200\"/>\n  <div class=\"space-y-2 text-sky-700 italic\">\n    <div class=\"font-extrabold not-italic text-sky-800\">Activity 2 (Textbook p. 68):</div>\n    <p>In $Oxy$, given $\\overrightarrow{u} = (x; y)$ and $\\overrightarrow{v} = k\\overrightarrow{u}$, prove the formula $\\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$ for:</p>\n    <p><strong>a.</strong> $\\overrightarrow{u} = \\overrightarrow{0}$; &nbsp; <strong>b.</strong> $k > 0, \\overrightarrow{u} \\ne \\overrightarrow{0}$; &nbsp; <strong>c.</strong> $k < 0, \\overrightarrow{u} \\ne \\overrightarrow{0}$.</p>\n  </div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>a.</strong> Khi $\\overrightarrow{u} = \\overrightarrow{0}$ thì $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$. Mặt khác $\\overrightarrow{u} = \\overrightarrow{0} \\Rightarrow x = 0, y = 0$ nên $k(x^2 + y^2) = 0$. Vậy $\\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$.</p>\n  <p><strong>b.</strong> Với $k > 0$ và $\\overrightarrow{u} \\ne \\overrightarrow{0}$: $\\overrightarrow{u}$ và $\\overrightarrow{v} = k\\overrightarrow{u}$ cùng hướng nên $(\\overrightarrow{u}, \\overrightarrow{v}) = 0^\\circ$, $\\cos 0^\\circ = 1$. Suy ra:<br/>$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |k\\overrightarrow{u}| \\cdot \\cos 0^\\circ = \\sqrt{x^2 + y^2} \\cdot k\\sqrt{x^2 + y^2} \\cdot 1 = k(x^2 + y^2)$.</p>\n  <p><strong>c.</strong> Với $k < 0$ và $\\overrightarrow{u} \\ne \\overrightarrow{0}$: $\\overrightarrow{u}$ và $\\overrightarrow{v} = k\\overrightarrow{u}$ ngược hướng nên $(\\overrightarrow{u}, \\overrightarrow{v}) = 180^\\circ$, $\\cos 180^\\circ = -1$. Suy ra:<br/>$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |k\\overrightarrow{u}| \\cdot \\cos 180^\\circ = \\sqrt{x^2 + y^2} \\cdot (-k)\\sqrt{x^2 + y^2} \\cdot (-1) = k(x^2 + y^2)$.</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · HOẠT ĐỘNG 3",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Hoạt động 3",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Activity 3",
      "speakEn": "Activity 3: In the coordinate plane Oxy, given two non-collinear vectors u and v, find the coordinates of A and B and compute the dot product of OA and OB.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <div class=\"space-y-1.5\">\n    <p>Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ không cùng phương $\\overrightarrow{u} = (x; y)$ và $\\overrightarrow{v} = (x'; y')$.</p>\n    <p><strong>a.</strong> Xác định tọa độ của các điểm $A, B$ sao cho $\\overrightarrow{OA} = \\overrightarrow{u}$, $\\overrightarrow{OB} = \\overrightarrow{v}$.</p>\n    <p><strong>b.</strong> Tính $AB^2, OA^2, OB^2$ theo tọa độ của $A$ và $B$.</p>\n    <p><strong>c.</strong> Tính $\\overrightarrow{OA} \\cdot \\overrightarrow{OB}$ theo tọa độ của $A$ và $B$.</p>\n  </div>\n  <hr class=\"border-sky-200\"/>\n  <div class=\"space-y-1.5 text-sky-700 italic\">\n    <p>In the coordinate plane $Oxy$, given two non-collinear vectors $\\overrightarrow{u} = (x; y)$ and $\\overrightarrow{v} = (x'; y')$.</p>\n    <p><strong>a.</strong> Find the coordinates of points $A$ and $B$ such that $\\overrightarrow{OA} = \\overrightarrow{u}$ and $\\overrightarrow{OB} = \\overrightarrow{v}$.</p>\n    <p><strong>b.</strong> Express $AB^2, OA^2, OB^2$ in terms of the coordinates of $A$ and $B$.</p>\n    <p><strong>c.</strong> Calculate $\\overrightarrow{OA} \\cdot \\overrightarrow{OB}$ in terms of the coordinates of $A$ and $B$.</p>\n  </div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>a.</strong> Ta có: $\\overrightarrow{OA} = \\overrightarrow{u} \\Rightarrow A(x; y)$ và $\\overrightarrow{OB} = \\overrightarrow{v} \\Rightarrow B(x'; y')$.</p>\n  <p><strong>b.</strong> $AB^2 = (x' - x)^2 + (y' - y)^2$; &nbsp; $OA^2 = x^2 + y^2$; &nbsp; $OB^2 = x'^2 + y'^2$.</p>\n  <p><strong>c.</strong> Theo kết quả của Luyện tập 2, ta có: $\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = \\dfrac{OA^2 + OB^2 - AB^2}{2} = xx' + yy'$.</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product",
      "speakEn": "Coordinate expression: The dot product of vectors u and v equals x times x prime plus y times y prime. Two vectors are perpendicular if and only if x times x prime plus y times y prime equals zero.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <div class=\"bg-blue-50 border-l-4 border-blue-700 p-4 rounded-r-xl space-y-2\">\n    <p>Tích vô hướng của hai vectơ $\\overrightarrow{u} = (x; y)$ và $\\overrightarrow{v} = (x'; y')$ được tính theo công thức:</p>\n    <div class=\"text-center font-extrabold text-blue-950\">\n      $$\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$$\n    </div>\n    <hr class=\"border-blue-200\"/>\n    <p class=\"text-sky-700 italic\">The dot product of two vectors $\\overrightarrow{u} = (x; y)$ and $\\overrightarrow{v} = (x'; y')$ is calculated by the formula above.</p>\n  </div>\n  <div class=\"bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-2\">\n    <div class=\"space-y-1\">\n      <div class=\"font-extrabold text-amber-950\">Chú ý:</div>\n      <p>&bull; Hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau khi và chỉ khi $xx' + yy' = 0$.</p>\n      <p>&bull; Bình phương vô hướng của $\\overrightarrow{u}(x; y)$ là $\\overrightarrow{u}^2 = x^2 + y^2$.</p>\n      <p>&bull; Nếu $\\overrightarrow{u} \\ne \\overrightarrow{0}$ và $\\overrightarrow{v} \\ne \\overrightarrow{0}$ thì $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\dfrac{\\overrightarrow{u} \\cdot \\overrightarrow{v}}{|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|} = \\dfrac{xx' + yy'}{\\sqrt{x^2 + y^2}\\sqrt{x'^2 + y'^2}}$.</p>\n    </div>\n    <hr class=\"border-amber-200\"/>\n    <div class=\"space-y-1 text-sky-700 italic\">\n      <div class=\"font-extrabold not-italic text-sky-800\">Note:</div>\n      <p>&bull; Two vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$ are perpendicular if and only if $xx' + yy' = 0$.</p>\n      <p>&bull; The scalar square of $\\overrightarrow{u}(x; y)$ is $\\overrightarrow{u}^2 = x^2 + y^2$.</p>\n    </div>\n  </div>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · VÍ DỤ 3",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Ví dụ 3",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Example 3",
      "speakEn": "Example 3: In the coordinate plane Oxy, compute the dot product of u equals 2, negative 3 and v equals 5, 3, and of the unit vectors i and j.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <div class=\"space-y-1.5\">\n    <p>Trong mặt phẳng tọa độ $Oxy$, tính tích vô hướng của các cặp vectơ sau:</p>\n    <p><strong>a.</strong> $\\overrightarrow{u} = (2; -3)$ và $\\overrightarrow{v} = (5; 3)$.</p>\n    <p><strong>b.</strong> Hai vectơ đơn vị $\\overrightarrow{i}$ và $\\overrightarrow{j}$ tương ứng của các trục $Ox, Oy$.</p>\n  </div>\n  <hr class=\"border-sky-200\"/>\n  <div class=\"space-y-1.5 text-sky-700 italic\">\n    <p>In the coordinate plane $Oxy$, compute the dot product of each pair of vectors:</p>\n    <p><strong>a.</strong> $\\overrightarrow{u} = (2; -3)$ and $\\overrightarrow{v} = (5; 3)$.</p>\n    <p><strong>b.</strong> The two unit vectors $\\overrightarrow{i}$ and $\\overrightarrow{j}$ along the $x$-axis and $y$-axis.</p>\n  </div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>a.</strong> Ta có: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 2 \\cdot 5 + (-3) \\cdot 3 = 10 - 9 = 1$.</p>\n  <p><strong>b.</strong> Ta có: $\\overrightarrow{i} = (1; 0)$ và $\\overrightarrow{j} = (0; 1)$, suy ra $\\overrightarrow{i} \\cdot \\overrightarrow{j} = 1 \\cdot 0 + 0 \\cdot 1 = 0$.</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · LUYỆN TẬP 3",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Luyện tập 3",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Practice 3",
      "speakEn": "Practice 3: Compute the dot product and the angle between the two vectors u equals 0, negative 5 and v equals 3, 1.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <p>Tính tích vô hướng và góc giữa hai vectơ $\\overrightarrow{u} = (0; -5)$ và $\\overrightarrow{v} = (3; 1)$.</p>\n  <hr class=\"border-sky-200\"/>\n  <p class=\"text-sky-700 italic\">Compute the dot product and the angle between the two vectors $\\overrightarrow{u} = (0; -5)$ and $\\overrightarrow{v} = (3; 1)$.</p>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p>Ta có: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\cdot 3 + (-5) \\cdot 1 = -5$.</p>\n  <p>$|\\overrightarrow{u}| = 5$, $|\\overrightarrow{v}| = \\sqrt{10}$ nên $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\dfrac{-5}{5\\sqrt{10}} = -\\dfrac{1}{\\sqrt{10}} \\Rightarrow (\\overrightarrow{u}, \\overrightarrow{v}) \\approx 108{,}4^\\circ$.</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · HOẠT ĐỘNG 4",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Hoạt động 4",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Activity 4",
      "speakEn": "Activity 4: Compute and prove the distributive and commutative properties of the dot product from coordinate expressions.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <div class=\"bg-emerald-50/90 border-l-4 border-emerald-600 p-4 rounded-r-xl space-y-2.5\">\n    <div class=\"font-extrabold text-emerald-950\">Hoạt động 4 (SGK tr.68):</div>\n    <p>Trong mặt phẳng tọa độ $Oxy$, cho $\\overrightarrow{u} = (x_1; y_1)$, $\\overrightarrow{v} = (x_2; y_2)$, $\\overrightarrow{w} = (x_3; y_3)$.</p>\n    <p><strong>a.</strong> Tính $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w})$ và $\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$.</p>\n    <p><strong>b.</strong> Từ kết quả câu a, hãy phát biểu tính chất phân phối của tích vô hướng.</p>\n    <p><strong>c.</strong> Chứng minh tính chất giao hoán $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$.</p>\n      </div>\n  <hr class=\"border-sky-200\"/>\n  <div class=\"space-y-2 text-sky-700 italic\">\n    <div class=\"font-extrabold not-italic text-sky-800\">Activity 4 (Textbook p. 68):</div>\n    <p>In $Oxy$, let $\\overrightarrow{u} = (x_1; y_1)$, $\\overrightarrow{v} = (x_2; y_2)$, and $\\overrightarrow{w} = (x_3; y_3)$.</p>\n    <p><strong>a.</strong> Compute $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w})$ and $\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$.</p>\n    <p><strong>b.</strong> State the distributive property; <strong>c.</strong> prove $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$.</p>\n  </div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>a.</strong> Ta có $\\overrightarrow{v} + \\overrightarrow{w} = (x_2 + x_3; y_2 + y_3)$ nên:<br/>$\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = x_1(x_2 + x_3) + y_1(y_2 + y_3) = (x_1x_2 + y_1y_2) + (x_1x_3 + y_1y_3) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$.</p>\n  <p><strong>b.</strong> Từ câu a, ta tìm được <em>tính chất phân phối</em>: $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$.</p>\n  <p><strong>c.</strong> Vì $\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1x_2 + y_1y_2 = x_2x_1 + y_2y_1 = \\overrightarrow{v} \\cdot \\overrightarrow{u}$ nên ta chứng minh được <em>tính chất giao hoán</em>: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$.</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · TÍNH CHẤT",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product",
      "speakEn": "Properties of the dot product: Commutative property, distributive property, and scalar associativity.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n  <div class=\"bg-blue-50 border-l-4 border-blue-700 p-4 rounded-r-xl space-y-2\">\n    <div class=\"space-y-1\">\n      <p>Với ba vectơ $\\overrightarrow{u}, \\overrightarrow{v}, \\overrightarrow{w}$ bất kì và mọi số thực $k$, ta có:</p>\n      <p>&bull; $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$ &nbsp; <em>(tính chất giao hoán)</em></p>\n      <p>&bull; $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$ &nbsp; <em>(tính chất phân phối)</em></p>\n      <p>&bull; $(k\\overrightarrow{u}) \\cdot \\overrightarrow{v} = k(\\overrightarrow{u} \\cdot \\overrightarrow{v}) = \\overrightarrow{u} \\cdot (k\\overrightarrow{v})$.</p>\n    </div>\n    <hr class=\"border-blue-200\"/>\n    <div class=\"space-y-1 text-sky-700 italic\">\n      <p>For any three vectors $\\overrightarrow{u}, \\overrightarrow{v}, \\overrightarrow{w}$ and any real number $k$:</p>\n      <p>&bull; $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$ &nbsp; (commutative property)</p>\n      <p>&bull; $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$ &nbsp; (distributive property)</p>\n      <p>&bull; $(k\\overrightarrow{u}) \\cdot \\overrightarrow{v} = k(\\overrightarrow{u} \\cdot \\overrightarrow{v}) = \\overrightarrow{u} \\cdot (k\\overrightarrow{v})$.</p>\n    </div>\n  </div>\n  <div class=\"bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1.5\">\n    <div class=\"font-extrabold text-amber-950\">Chú ý / Note:</div>\n    <p>&bull; $(\\overrightarrow{u} + \\overrightarrow{v})^2 = \\overrightarrow{u}^2 + 2\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{v}^2$</p>\n    <p>&bull; $(\\overrightarrow{u} - \\overrightarrow{v})^2 = \\overrightarrow{u}^2 - 2\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{v}^2$</p>\n    <p>&bull; $(\\overrightarrow{u} + \\overrightarrow{v})(\\overrightarrow{u} - \\overrightarrow{v}) = \\overrightarrow{u}^2 - \\overrightarrow{v}^2$.</p>\n  </div>\n</div>"
    },
    {
      "tag": "3. PROPERTIES · TEAM CHALLENGE (GROUPS OF 4)",
      "title": "Team Challenge: The Vector Detectives",
      "subtitle": "Groups of 4 · English only · 8 minutes",
      "speakEn": "Team challenge for groups of four. Given the magnitudes 2 and 3, and an angle of 60 degrees. Each student finds one result, then the team checks that the sum of the two squared magnitudes equals twice the sum of the squares.",
      "body": "<div class=\"space-y-3 text-lg md:text-2xl\">\n<p><strong>Given:</strong> $|\\overrightarrow{u}| = 2$, $|\\overrightarrow{v}| = 3$ and $(\\overrightarrow{u}, \\overrightarrow{v}) = 60^\\circ$. Use $(\\overrightarrow{u} \\pm \\overrightarrow{v})^2 = \\overrightarrow{u}^2 \\pm 2\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{v}^2$.</p><p><strong>Student 1:</strong> find $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ and tell your team first. &nbsp; <strong>Student 2:</strong> find $|\\overrightarrow{u} + \\overrightarrow{v}|^2$. &nbsp; <strong>Student 3:</strong> find $|\\overrightarrow{u} - \\overrightarrow{v}|^2$. &nbsp; <strong>Student 4:</strong> find $(\\overrightarrow{u} + \\overrightarrow{v}) \\cdot (\\overrightarrow{u} - \\overrightarrow{v})$.</p><p><strong>Team check:</strong> verify that $|\\overrightarrow{u} + \\overrightarrow{v}|^2 + |\\overrightarrow{u} - \\overrightarrow{v}|^2 = 2(|\\overrightarrow{u}|^2 + |\\overrightarrow{v}|^2)$.</p><p><strong>Rules:</strong> 1) Work alone for 3 minutes. 2) Share answers round-robin, one voice at a time. 3) The team writes ONE answer sheet. 4) Your reporter explains in English: <em>\"First, we found ... because ... Therefore ...\"</em></p>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n<p><strong>S1:</strong> $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 2 \\cdot 3 \\cdot \\cos 60^\\circ = 3$.</p><p><strong>S2:</strong> $|\\overrightarrow{u} + \\overrightarrow{v}|^2 = 4 + 2 \\cdot 3 + 9 = 19$. &nbsp; <strong>S3:</strong> $|\\overrightarrow{u} - \\overrightarrow{v}|^2 = 4 - 6 + 9 = 7$.</p><p><strong>S4:</strong> $(\\overrightarrow{u} + \\overrightarrow{v}) \\cdot (\\overrightarrow{u} - \\overrightarrow{v}) = \\overrightarrow{u}^2 - \\overrightarrow{v}^2 = 4 - 9 = -5$.</p><p><strong>Team check:</strong> $19 + 7 = 26 = 2(4 + 9)$ ✓</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · VÍ DỤ 4",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Ví dụ 4 (Cách 1)",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Example 4 (Method 1)",
      "speakEn": "Example 4, Method 1: Let M be a variable point on the circumcircle centered at O of an equilateral triangle ABC. Prove that MA squared plus MB squared plus MC squared is constant.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"space-y-1.5\">\n      <p>Cho điểm $M$ thay đổi trên đường tròn tâm $O$ ngoại tiếp tam giác đều $ABC$ cho trước.</p>\n      <p>Chứng minh rằng $MA^2 + MB^2 + MC^2$ không đổi.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-1.5 text-sky-700 italic\">\n      <p>Let $M$ be a variable point on the circumcircle centered at $O$ of a given equilateral triangle $ABC$.</p>\n      <p>Prove that $MA^2 + MB^2 + MC^2$ is constant.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 250 240\" class=\"max-h-52 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <circle cx=\"125\" cy=\"120\" r=\"88\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2.2\"/>\n  <polygon points=\"125,32 49,164 201,164\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/>\n  <circle cx=\"125\" cy=\"120\" r=\"3\" fill=\"#0f172a\"/><text x=\"129\" y=\"116\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">O</text>\n  <circle cx=\"192\" cy=\"64\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"198\" y=\"62\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\">M</text>\n  <line x1=\"192\" y1=\"64\" x2=\"125\" y2=\"32\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <line x1=\"192\" y1=\"64\" x2=\"49\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <line x1=\"192\" y1=\"64\" x2=\"201\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <text x=\"120\" y=\"22\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">A</text>\n  <text x=\"34\" y=\"176\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">B</text>\n  <text x=\"206\" y=\"176\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">C</text>\n</svg></div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>Cách 1:</strong> Xét hệ trục tọa độ có gốc trùng với tâm $O$ của đường tròn ngoại tiếp. Vì tam giác $ABC$ đều nên tâm đường tròn ngoại tiếp đồng thời là trọng tâm tam giác.</p>\n  <p>Suy ra $x_A + x_B + x_C = 0$ và $y_A + y_B + y_C = 0$; đồng thời $OA = OB = OC = OM = R$.</p>\n  <p>Ta có $MA^2 = (x_A - x_M)^2 + (y_A - y_M)^2 = OA^2 + OM^2 - 2(x_Ax_M + y_Ay_M) = 2R^2 - 2(x_Ax_M + y_Ay_M)$.</p>\n  <p>Tương tự cho $MB^2, MC^2$ rồi cộng vế theo vế: $MA^2 + MB^2 + MC^2 = 6R^2 - 2[(x_A+x_B+x_C)x_M + (y_A+y_B+y_C)y_M] = 6R^2$ (không đổi).</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · VÍ DỤ 4",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Ví dụ 4 (Cách 2)",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Example 4 (Method 2)",
      "speakEn": "Example 4, Method 2: Using vector decomposition through the circumcenter O to prove that MA squared plus MB squared plus MC squared is constant.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"space-y-1.5\"><p>Ví dụ 4 – <strong>Cách 2 (vectơ):</strong> dùng vectơ với gốc $O$ để chứng minh $MA^2 + MB^2 + MC^2$ không đổi.</p></div>\n<hr class=\"border-sky-200\"/>\n<div class=\"space-y-1.5 text-sky-700 italic\"><p>Example 4 – <strong>Method 2 (vectors):</strong> use vectors with origin $O$ to prove that $MA^2 + MB^2 + MC^2$ is constant.</p></div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 250 240\" class=\"max-h-52 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <circle cx=\"125\" cy=\"120\" r=\"88\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2.2\"/>\n  <polygon points=\"125,32 49,164 201,164\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/>\n  <circle cx=\"125\" cy=\"120\" r=\"3\" fill=\"#0f172a\"/><text x=\"129\" y=\"116\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">O</text>\n  <circle cx=\"192\" cy=\"64\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"198\" y=\"62\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\">M</text>\n  <line x1=\"192\" y1=\"64\" x2=\"125\" y2=\"32\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <line x1=\"192\" y1=\"64\" x2=\"49\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <line x1=\"192\" y1=\"64\" x2=\"201\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <text x=\"120\" y=\"22\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">A</text>\n  <text x=\"34\" y=\"176\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">B</text>\n  <text x=\"206\" y=\"176\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">C</text>\n</svg></div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>Cách 2:</strong> Vì tam giác $ABC$ đều nên tâm đường tròn ngoại tiếp $O$ cũng là trọng tâm tam giác, suy ra $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{0}$.</p>\n  <p>Giả sử $(O)$ có bán kính $R$, ta có:</p>\n  <p>$MA^2 + MB^2 + MC^2 = \\overrightarrow{MA}^2 + \\overrightarrow{MB}^2 + \\overrightarrow{MC}^2 = (\\overrightarrow{MO} + \\overrightarrow{OA})^2 + (\\overrightarrow{MO} + \\overrightarrow{OB})^2 + (\\overrightarrow{MO} + \\overrightarrow{OC})^2$</p>\n  <p>$= 3MO^2 + OA^2 + OB^2 + OC^2 + 2\\overrightarrow{MO} \\cdot (\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}) = 3R^2 + 3R^2 + 0 = 6R^2$ (không đổi).</p>\n</div>"
    },
    {
      "tag": "3. BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG · LUYỆN TẬP 4",
      "title": "3. Biểu thức tọa độ và tính chất của tích vô hướng – Luyện tập 4",
      "subtitle": "3. Coordinate Expression and Properties of the Dot Product – Practice 4",
      "speakEn": "Practice 4: Given triangle ABC with vertices A, B, and C, and orthocenter H. Prove perpendicularity conditions, find the coordinates of H, and solve triangle ABC.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-2.5 text-lg md:text-2xl\">\n    <div class=\"space-y-1.5\">\n      <p>Cho tam giác $ABC$ với $A(-1; 2)$, $B(8; -1)$, $C(8; 8)$. Gọi $H$ là trực tâm của tam giác.</p>\n      <p><strong>a.</strong> Chứng minh rằng $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ và $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$.</p>\n      <p><strong>b.</strong> Tìm tọa độ của $H$.</p>\n      <p><strong>c.</strong> Giải tam giác $ABC$.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-1.5 text-sky-700 italic\">\n      <p>Given triangle $ABC$ with $A(-1; 2)$, $B(8; -1)$, and $C(8; 8)$. Let $H$ be the orthocenter of $\\triangle ABC$.</p>\n      <p><strong>a.</strong> Prove that $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ and $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$.</p>\n      <p><strong>b.</strong> Find the coordinates of $H$.</p>\n      <p><strong>c.</strong> Solve triangle $ABC$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 300 210\" class=\"max-h-48 w-auto mx-auto rounded-xl border border-sky-200 bg-white p-2 shadow-2xs\">\n  <polygon points=\"115,30 45,175 255,175\" fill=\"#f0fdf4\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/>\n  <line x1=\"115\" y1=\"30\" x2=\"115\" y2=\"175\" stroke=\"#0284c7\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n  <line x1=\"45\" y1=\"175\" x2=\"180\" y2=\"98\" stroke=\"#0284c7\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n  <circle cx=\"115\" cy=\"135\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"122\" y=\"133\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\">H</text>\n  <text x=\"110\" y=\"22\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">A</text>\n  <text x=\"30\" y=\"186\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">B</text>\n  <text x=\"260\" y=\"186\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">C</text>\n</svg></div>\n</div>",
      "solution": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>a.</strong> Vì $H$ là trực tâm $\\triangle ABC$ nên $AH \\perp BC \\Rightarrow \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ và $BH \\perp CA \\Rightarrow \\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$.</p>\n  <p><strong>b.</strong> Gọi $H(x; y)$. Ta có $\\overrightarrow{AH} = (x+1; y-2)$, $\\overrightarrow{BC} = (0; 9)$, $\\overrightarrow{BH} = (x-8; y+1)$, $\\overrightarrow{CA} = (-9; -6)$.</p>\n  <p>Giải hệ $\\begin{cases} 9(y - 2) = 0 \\\\ -9(x - 8) - 6(y + 1) = 0 \\end{cases} \\Leftrightarrow \\begin{cases} y = 2 \\\\ x = 6 \\end{cases}$. Vậy $H(6; 2)$.</p>\n  <p><strong>c.</strong> $AB = 3\\sqrt{10}$, $AC = 3\\sqrt{13}$, $BC = 9$; $\\cos A = \\dfrac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{AB\\cdot AC} = \\dfrac{63}{9\\sqrt{130}} = \\dfrac{7}{\\sqrt{130}} \\Rightarrow \\widehat{BAC} \\approx 52^\\circ 8'$; tương tự $\\widehat{ABC} \\approx 71^\\circ 34'$, $\\widehat{ACB} \\approx 56^\\circ 19'$.</p>\n</div>"
    },
    {
      "tag": "VẬN DỤNG · APPLICATION",
      "title": "Vận dụng",
      "subtitle": "Application",
      "speakEn": "Application: A constant force F is decomposed into F1 and F2. Explain why the work done by F equals the sum of works done by F1 and F2.",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-12 gap-4 items-center\">\n  <div class=\"md:col-span-7 space-y-3 text-lg md:text-2xl\">\n    <div class=\"bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-2\">\n      <div class=\"font-extrabold text-amber-950\">Vận dụng (SGK tr.69):</div>\n      <p>Giải thích tại sao công sinh bởi lực $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$ khi làm vật dịch chuyển từ $A$ đến $B$ bằng tổng công sinh bởi hai lực $\\overrightarrow{F_1}$ và $\\overrightarrow{F_2}$.</p>\n      <p class=\"text-sm md:text-lg text-amber-900 font-semibold\">&#9997; Thảo luận nhóm 4: HS liên hệ tính chất phân phối của tích vô hướng để giải thích công cơ học.</p>\n    </div>\n    <hr class=\"border-sky-200\"/>\n    <div class=\"space-y-1.5 text-sky-700 italic\">\n      <div class=\"font-extrabold not-italic text-sky-800\">Application (Textbook p. 69):</div>\n      <p>Explain why the work done by $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$ in moving an object from $A$ to $B$ equals the sum of the works done by $\\overrightarrow{F_1}$ and $\\overrightarrow{F_2}$.</p>\n    </div>\n  </div>\n  <div class=\"md:col-span-5\"><svg viewBox=\"0 0 360 225\" class=\"max-h-56 w-auto mx-auto rounded-2xl border-2 border-slate-300 bg-white p-2 shadow-xs\">\n  <defs>\n    <marker id=\"arrF1\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L8,3 z\" fill=\"#1d4ed8\"/></marker>\n    <marker id=\"arrF2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L8,3 z\" fill=\"#059669\"/></marker>\n    <marker id=\"arrFR\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7.5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L0,7 L9,3.5 z\" fill=\"#dc2626\"/></marker>\n  </defs>\n  <!-- Horizontal ray/dashed line through A(68,178) and B(212,178) -->\n  <line x1=\"35\" y1=\"178\" x2=\"328\" y2=\"178\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <!-- Rectangle helper dashed lines: top (68,66)-(212,66) and right (212,66)-(212,178) -->\n  <line x1=\"68\" y1=\"66\" x2=\"212\" y2=\"66\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/>\n  <line x1=\"212\" y1=\"66\" x2=\"212\" y2=\"178\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/>\n\n  <!-- Vector F2 (vertical green) from A(68,178) to (68,74) -->\n  <line x1=\"68\" y1=\"178\" x2=\"68\" y2=\"74\" stroke=\"#059669\" stroke-width=\"2.8\" marker-end=\"url(#arrF2)\"/>\n  <text x=\"30\" y=\"126\" font-size=\"15\" font-weight=\"bold\" fill=\"#059669\">F₂</text>\n\n  <!-- Vector F1 (horizontal blue) from A(68,178) to B(204,178) -->\n  <line x1=\"68\" y1=\"178\" x2=\"204\" y2=\"178\" stroke=\"#1d4ed8\" stroke-width=\"2.8\" marker-end=\"url(#arrF1)\"/>\n  <text x=\"130\" y=\"201\" font-size=\"15\" font-weight=\"bold\" fill=\"#1d4ed8\">F₁</text>\n\n  <!-- Resultant Vector F (diagonal red) from A(68,178) to (205,72) -->\n  <line x1=\"68\" y1=\"178\" x2=\"205\" y2=\"72\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#arrFR)\"/>\n  <text x=\"128\" y=\"114\" font-size=\"15\" font-weight=\"bold\" fill=\"#dc2626\">F</text>\n\n  <!-- Point A and Point B positioned accurately -->\n  <circle cx=\"68\" cy=\"178\" r=\"3\" fill=\"#dc2626\"/>\n  <circle cx=\"212\" cy=\"178\" r=\"3\" fill=\"#0f172a\"/>\n  <text x=\"58\" y=\"201\" font-size=\"15\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n  <text x=\"207\" y=\"201\" font-size=\"15\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n</svg></div>\n</div>"
    },
    {
      "tag": "VẬN DỤNG · APPLICATION",
      "title": "Vận dụng – Lời giải",
      "subtitle": "Application – Solution",
      "speakEn": "Application: A constant force F is decomposed into F1 and F2. Explain why the work done by F equals the sum of works done by F1 and F2.",
      "body": "<div class=\"space-y-2 text-lg md:text-2xl leading-relaxed\">\n  <p><strong>a.</strong> Công sinh bởi lực $\\overrightarrow{F_1}$ là $A_1 = \\overrightarrow{F_1} \\cdot \\overrightarrow{AB}$ (1); công sinh bởi lực $\\overrightarrow{F_2}$ là $A_2 = \\overrightarrow{F_2} \\cdot \\overrightarrow{AB}$ (2); công sinh bởi lực $\\overrightarrow{F}$ là $A = \\overrightarrow{F} \\cdot \\overrightarrow{AB}$ (3).</p>\n  <p>Từ (1), (2), (3) và theo tính chất phân phối của tích vô hướng: $A = (\\overrightarrow{F_1} + \\overrightarrow{F_2}) \\cdot \\overrightarrow{AB} = \\overrightarrow{F_1} \\cdot \\overrightarrow{AB} + \\overrightarrow{F_2} \\cdot \\overrightarrow{AB} = A_1 + A_2$. Vậy công sinh bởi lực $\\overrightarrow{F}$ bằng tổng các công sinh bởi $\\overrightarrow{F_1}$ và $\\overrightarrow{F_2}$.</p>\n  <p><strong>b.</strong> Vì $\\overrightarrow{F_2}$ có phương vuông góc với phương chuyển động nên công sinh bởi lực $\\overrightarrow{F_2}$ bằng $\\overrightarrow{F_2} \\cdot \\overrightarrow{AB} = 0$. Vậy công sinh bởi lực $\\overrightarrow{F}$ bằng công sinh bởi lực $\\overrightarrow{F_1}$ ($A = A_1$).</p>\n</div>"
    },
    {
      "tag": "TÓM TẮT · SUMMARY",
      "title": "Tóm tắt công thức Bài 11",
      "subtitle": "Summary of formulas – Lesson 11",
      "body": "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 text-base md:text-xl\">\n<div class=\"bg-blue-50 border-blue-700 border-l-4 p-3 rounded-r-xl space-y-1\"><div class=\"font-extrabold text-blue-950 text-base md:text-xl\">Góc giữa hai vectơ <span class=\"text-sky-700 italic font-semibold\">/ Angle</span></div><p>$(\\overrightarrow{u}, \\overrightarrow{v}) = \\widehat{AOB}$, $0^\\circ \\le (\\overrightarrow{u}, \\overrightarrow{v}) \\le 180^\\circ$</p></div>\n<div class=\"bg-blue-50 border-blue-700 border-l-4 p-3 rounded-r-xl space-y-1\"><div class=\"font-extrabold text-blue-950 text-base md:text-xl\">Định nghĩa <span class=\"text-sky-700 italic font-semibold\">/ Definition</span></div><p>$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$</p><p>$\\overrightarrow{u}^2 = |\\overrightarrow{u}|^2$</p></div>\n<div class=\"bg-amber-50 border-amber-500 border-l-4 p-3 rounded-r-xl space-y-1\"><div class=\"font-extrabold text-blue-950 text-base md:text-xl\">Vuông góc và dấu <span class=\"text-sky-700 italic font-semibold\">/ Perpendicular and sign</span></div><p>$\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$</p><p>$\\overrightarrow{u} \\cdot \\overrightarrow{v} > 0$: góc nhọn (acute); $\\overrightarrow{u} \\cdot \\overrightarrow{v} < 0$: góc tù (obtuse)</p></div>\n<div class=\"bg-amber-50 border-amber-500 border-l-4 p-3 rounded-r-xl space-y-1\"><div class=\"font-extrabold text-blue-950 text-base md:text-xl\">Biểu thức tọa độ <span class=\"text-sky-700 italic font-semibold\">/ Coordinates</span></div><p>$\\overrightarrow{u} = (x; y)$, $\\overrightarrow{v} = (x'; y')$: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$</p><p>$|\\overrightarrow{u}| = \\sqrt{x^2 + y^2}$; $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\dfrac{xx' + yy'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}$</p></div>\n<div class=\"bg-blue-50 border-blue-700 border-l-4 p-3 rounded-r-xl space-y-1\"><div class=\"font-extrabold text-blue-950 text-base md:text-xl\">Tính chất <span class=\"text-sky-700 italic font-semibold\">/ Properties</span></div><p>$\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$; $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$</p><p>$(k\\overrightarrow{u}) \\cdot \\overrightarrow{v} = k(\\overrightarrow{u} \\cdot \\overrightarrow{v}) = \\overrightarrow{u} \\cdot (k\\overrightarrow{v})$</p></div>\n<div class=\"bg-blue-50 border-blue-700 border-l-4 p-3 rounded-r-xl space-y-1\"><div class=\"font-extrabold text-blue-950 text-base md:text-xl\">Hằng đẳng thức <span class=\"text-sky-700 italic font-semibold\">/ Identities</span></div><p>$(\\overrightarrow{u} \\pm \\overrightarrow{v})^2 = \\overrightarrow{u}^2 \\pm 2\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{v}^2$; $(\\overrightarrow{u} + \\overrightarrow{v}) \\cdot (\\overrightarrow{u} - \\overrightarrow{v}) = \\overrightarrow{u}^2 - \\overrightarrow{v}^2$</p><p>$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\dfrac{AB^2 + AC^2 - BC^2}{2}$</p></div>\n</div>\n<p class=\"mt-3 text-base md:text-xl text-sky-800\"><strong>Vật lí / Physics:</strong> công / work $A = \\overrightarrow{F} \\cdot \\overrightarrow{AB}$ (J)</p>",
      "speakEn": "Summary of formulas. The angle between two vectors is between 0 and 180 degrees. The dot product of u and v equals the product of their lengths and the cosine of the angle between them. Two vectors are perpendicular if and only if the dot product is zero. In coordinates, the dot product is x times x prime plus y times y prime. The dot product is commutative and distributive, and the work done by a force is the dot product of the force and the displacement."
    }
  ]
};

function buildSlides() {
  slideQuizState = {};
  const lesson = getLesson();
  const includeVocab = document.getElementById("chk-include-vocab-slide")?.checked ?? true;
  const badge = document.getElementById("slide-deck-badge");

  if (CUSTOM_PPT_SLIDES[lesson.id]) {
    slidesData = [...CUSTOM_PPT_SLIDES[lesson.id]];
    if (badge) badge.textContent = "Bộ trình chiếu chuẩn SGK (" + slidesData.length + " slides)";
  } else {
    slidesData = [
      {
        tag: "TITLE SLIDE",
        title: lesson.titleVi,
        subtitle: lesson.titleEn,
        body: `Mục tiêu chính: ${(lesson.knowledgeVi || [])[0] || ""}<br/><em style="color:#93c5fd">${(lesson.knowledgeEn || [])[0] || ""}</em>`,
        solution: "",
        enSpeak: lesson.titleEn
      }
    ];
    lesson.activities.forEach(a => {
      slidesData.push({
        tag: a.headerEn,
        title: a.subTitleVi,
        subtitle: a.englishStatement,
        body: `${a.contentVi}<hr style="border-color:#334155;margin:10px 0"/><em style="color:#cbd5e1">${a.contentEn || ""}</em>`,
        solution: a.productVi || "",
        enSpeak: a.englishStatement.replace(/\$/g, "")
      });
    });
    if (badge) badge.textContent = "Trình chiếu tự động từ Giáo án";
  }

  if (includeVocab) {
    slidesData.push({
      tag: "KEY VOCABULARY (IPA) · TỪ VỰNG TRỌNG TÂM",
      title: "Thuật ngữ Toán tiếng Anh trọng tâm / Key Mathematical Vocabulary",
      subtitle: "",
      body: lesson.vocab.map(v => `• <strong>${v.term}</strong> <span style="color:#fda4af">${v.ipa}</span>: ${v.meaning}`).join("<br/>"),
      solution: "",
      enSpeak: lesson.vocab.map(v => v.term).join(", ")
    });
  }

  currentSlideIdx = 0;
  slideSolutionVisible = false;
  renderSlideStage();
}

function toggleSlideSolution() {
  slideSolutionVisible = !slideSolutionVisible;
  const box = document.getElementById("slide-solution-box");
  const btn = document.getElementById("btn-toggle-slide-sol");
  if (box) {
    box.classList.toggle("hidden", !slideSolutionVisible);
    if (slideSolutionVisible) {
      setTimeout(() => box.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
    }
  }
  if (btn) btn.innerHTML = slideSolutionVisible ? "&#128065; Ẩn lời giải" : "&#128161; Hiện lời giải chi tiết";
}

function toggleSlideFullscreen() {
  const el = document.getElementById("slide-deck-view");
  if (!document.fullscreenElement) {
    el.requestFullscreen().catch(() => showToast("Trình duyệt không hỗ trợ toàn màn hình."));
  } else {
    document.exitFullscreen();
  }
}

function jumpToSlide(idx) {
  if (!slidesData.length) return;
  currentSlideIdx = Math.max(0, Math.min(slidesData.length - 1, idx));
  renderSlideStage();
}

function renderSlideStageBase() {
  const s = slidesData[currentSlideIdx] || slidesData[0];
  slideSolutionVisible = false;
  document.getElementById("slide-counter").textContent = `Slide ${currentSlideIdx + 1} / ${slidesData.length}`;
  const prog = document.getElementById("slide-progress-bar");
  if (prog && slidesData.length > 0) {
    prog.style.width = `${Math.round(((currentSlideIdx + 1) / slidesData.length) * 100)}%`;
  }
  const jumpPills = document.getElementById("slide-jump-pills");
  if (jumpPills && slidesData.length > 0) {
    jumpPills.innerHTML = slidesData.map((_, i) => {
      const active = i === currentSlideIdx;
      return `<button type="button" onclick="jumpToSlide(${i})" title="Tới Slide ${i + 1}" class="w-5 h-5 rounded-full text-[10px] font-bold transition ${active ? 'bg-amber-400 text-slate-950 border border-amber-500 scale-105 shadow-2xs' : 'bg-white/85 hover:bg-sky-100 text-blue-900 border border-sky-200'}">${i + 1}</button>`;
    }).join("");
  }

  const solBtn = document.getElementById("btn-toggle-slide-sol");
  if (solBtn) {
    if (s.solution && s.solution.trim() !== "") {
      solBtn.classList.remove("hidden");
      solBtn.innerHTML = "&#128161; Hiện lời giải chi tiết";
    } else {
      solBtn.classList.add("hidden");
    }
  }

  const stageEl = document.getElementById("slide-stage");
  stageEl.classList.remove("slide-anim-enter");
  void stageEl.offsetWidth;
  stageEl.classList.add("slide-anim-enter");
  const brightBody = normalizeGameTex(String(s.body || ""))
    .replace(/text-sky-300/g, "text-sky-600 font-semibold")
    .replace(/text-sky-200/g, "text-sky-600 font-medium")
    .replace(/text-blue-800/g, "text-sky-600")
    .replace(/color:#93c5fd/gi, "color:#0284c7")
    .replace(/color:#cbd5e1/gi, "color:#0284c7");
  const quizHtml = (s.quiz && s.quiz.length) ? buildSlideQuizHtml(s, currentSlideIdx) : "";
  const brightSol = normalizeGameTex(String(s.solution || ""))
    .replace(/text-emerald-200/g, "text-sky-600 font-medium");

  stageEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-1.5">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="inline-flex items-center gap-1 bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 text-blue-950 border border-amber-400/70 text-[11px] font-bold px-2.5 py-0.5 rounded-full tracking-wide shadow-2xs">&#10024; ${s.tag}</span>
        <span class="text-[11px] bg-white/80 text-blue-900 border border-sky-200 px-2 py-0.5 rounded-full font-bold">Slide ${currentSlideIdx + 1} / ${slidesData.length}</span>
      </div>
    </div>
    <div class="space-y-2 bg-white/80 border border-white rounded-2xl px-5 py-4 shadow-2xs">
      <h3 class="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-950 via-indigo-900 to-sky-800 bg-clip-text text-transparent leading-tight tracking-tight">${normalizeGameTex(s.title)}</h3>
      ${s.subtitle && s.subtitle.trim() ? `<p class="text-lg md:text-2xl text-sky-600 font-bold italic leading-snug">${normalizeGameTex(s.subtitle)}</p>` : ""}
    </div>
    <div class="slide-math-card rounded-2xl p-6 md:p-8 text-xl md:text-3xl text-slate-800 leading-relaxed space-y-4 [&_p]:text-lg [&_p]:md:text-2xl [&_span.italic]:text-lg [&_span.italic]:md:text-2xl">
      ${brightBody}${quizHtml}
    </div>
    ${s.solution ? `
      <div id="slide-solution-box" class="hidden slide-solution-card rounded-2xl p-6 md:p-7 text-lg md:text-2xl text-slate-900 leading-relaxed space-y-2.5">
        <div class="text-xs uppercase tracking-wider font-extrabold text-emerald-800">&#128161; Lời giải chi tiết</div>
        <div>${brightSol}</div>
      </div>
    ` : ""}
  `;
  if (typeof renderMathInElement === "function") {
    renderMathInElement(stageEl, {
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

document.addEventListener("keydown", (e) => {
  const slidePanel = document.getElementById("panel-slides");
  const isSlidesOpen = slidePanel && !slidePanel.classList.contains("hidden") && !document.getElementById("slide-deck-view")?.classList.contains("hidden");
  if (!isSlidesOpen) return;
  const tag = (e.target && e.target.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  if (e.key === "ArrowRight") { e.preventDefault(); nextSlide(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); prevSlide(); }
});

let slideQuizState = {};

function buildSlideQuizHtml(s, si) {
  const opt = "flex items-center gap-3 text-left p-3 md:p-4 rounded-xl border-2 border-slate-300 bg-white hover:border-blue-600 hover:bg-blue-50 text-lg md:text-2xl transition";
  return `<div class="space-y-7 mt-3">` + s.quiz.map((q, qi) => `
    <div class="space-y-3">
      <p class="font-extrabold text-blue-950 text-xl md:text-3xl"><span class="inline-block bg-blue-900 text-white rounded-full px-3 mr-2">${qi + 1}</span>${normalizeGameTex(q.q)}</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${q.options.map((o, oi) => `<button type="button" id="sq-${si}-${qi}-${oi}" onclick="answerSlideQuiz(${si},${qi},${oi})" class="${opt}"><span class="inline-flex w-9 h-9 shrink-0 rounded-full bg-blue-900 text-white font-bold items-center justify-center">${"ABCD"[oi]}</span><span>${normalizeGameTex(o)}</span></button>`).join("")}
      </div>
      <div id="sq-fb-${si}-${qi}" class="hidden"></div>
    </div>`).join("") + `<p class="text-sm md:text-base text-sky-700 italic">Click an answer (or press A, B, C, D) to check it.</p></div>`;
}

function answerSlideQuiz(si, qi, oi) {
  const s = slidesData[si];
  if (!s || !s.quiz || !s.quiz[qi]) return;
  const key = `${si}-${qi}`;
  if (slideQuizState[key] !== undefined) return;
  slideQuizState[key] = oi;
  paintSlideQuiz(si, qi);
}

function paintSlideQuiz(si, qi) {
  const s = slidesData[si];
  if (!s || !s.quiz) return;
  const q = s.quiz[qi], chosen = slideQuizState[`${si}-${qi}`];
  if (chosen === undefined) return;
  q.options.forEach((_, oi) => {
    const b = document.getElementById(`sq-${si}-${qi}-${oi}`);
    if (!b) return;
    b.disabled = true;
    b.classList.remove("hover:border-blue-600", "hover:bg-blue-50", "border-slate-300", "bg-white");
    if (oi === q.answer) b.classList.add("border-emerald-500", "bg-emerald-50");
    else if (oi === chosen) b.classList.add("border-rose-500", "bg-rose-50");
    else b.classList.add("opacity-60", "bg-white", "border-slate-300");
  });
  const fb = document.getElementById(`sq-fb-${si}-${qi}`);
  if (!fb) return;
  const ok = chosen === q.answer;
  fb.className = `rounded-xl p-3 md:p-4 text-base md:text-2xl font-semibold border ${ok ? "bg-emerald-50 border-emerald-400 text-emerald-950" : "bg-rose-50 border-rose-400 text-rose-950"}`;
  fb.innerHTML = (ok ? "&#10004; Correct! " : `&#10008; Not quite. The correct answer is <strong>${"ABCD"[q.answer]}</strong>. `) + normalizeGameTex(q.exp || "");
  if (typeof renderMathInElement === "function") {
    renderMathInElement(fb, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
  }
}

function renderSlideStage() {
  renderSlideStageBase();
  const s = slidesData[currentSlideIdx];
  if (s && s.quiz) s.quiz.forEach((_, qi) => paintSlideQuiz(currentSlideIdx, qi));
}

function slidesDataForExport() {
  return slidesData.map(s => {
    if (!s.quiz) return s;
    const list = s.quiz.map((q, qi) => `<p><strong>${qi + 1}.</strong> ${q.q}</p><p class="pl-4">${q.options.map((o, oi) => "<strong>" + "ABCD"[oi] + ".</strong> " + o).join(" &nbsp; ")}</p>`).join("");
    const keys = s.quiz.map((q, qi) => `<p><strong>${qi + 1} – ${"ABCD"[q.answer]}.</strong> ${q.exp || ""}</p>`).join("");
    return { ...s, body: (s.body || "") + list, solution: keys };
  });
}

document.addEventListener("keydown", (e) => {
  const panel = document.getElementById("panel-slides");
  if (!panel || panel.classList.contains("hidden")) return;
  const tag = ((e.target && e.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  const s = slidesData[currentSlideIdx];
  if (!s || !s.quiz || e.ctrlKey || e.metaKey || e.altKey || (e.key || "").length !== 1) return;
  const k = e.key.toUpperCase();
  const oi = "ABCD".indexOf(k) >= 0 ? "ABCD".indexOf(k) : "1234".indexOf(k);
  if (oi < 0) return;
  const qi = s.quiz.findIndex((_, i) => slideQuizState[`${currentSlideIdx}-${i}`] === undefined);
  if (qi >= 0) { e.preventDefault(); answerSlideQuiz(currentSlideIdx, qi, oi); }
});

function prevSlide() {
  currentSlideIdx = (currentSlideIdx - 1 + slidesData.length) % slidesData.length;
  renderSlideStage();
}

function nextSlide() {
  currentSlideIdx = (currentSlideIdx + 1) % slidesData.length;
  renderSlideStage();
}

function speakCurrentSlide() {
  const s = slidesData[currentSlideIdx];
  if (s) speakText(s.speakEn || s.enSpeak || '');
}

// Classroom Interactive Games (100% English UI & Questions, KaTeX Math Rendering)
let wheelAnsweredCount = 0;
let wheelSelectedStudent = "Ready!";

function normalizeGameTex(raw) {
  let str = String(raw || "");
  const imgPlaceholders = [];
  str = str.replace(/<img\b[^>]*>/gi, (match) => {
    const idx = imgPlaceholders.length;
    imgPlaceholders.push(match);
    return `__IMG_PLACEHOLDER_${idx}__`;
  });

  str = str.replace(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g, (mathBlock) => {
    let m = mathBlock;
    m = m.replace(/ang\\le/gi, "angle");
    m = m.replace(/\\\\(overrightarrow|widehat|sqrt|frac|text|mathbf|mathbb|cos|sin|tan|perp|neq|ne|le|ge|cdot|times|triangle|Delta|alpha|beta|pi|circ|Leftrightarrow|Rightarrow|infty|approx|left|right|in|to)\b/g, "\\$1");
    m = m.replace(/(\d+)\s*\^\s*\\?c\s*irc\b/g, "$1^\\circ");
    m = m.replace(/\\?c\s*irc\b/g, "\\circ");
    m = m.replace(/(^|[^\\a-zA-Z])(overrightarrow|widehat|sqrt|frac|text|mathbf|mathbb|cos|sin|tan|perp|neq|ne|le|ge|cdot|times|triangle|Delta|alpha|beta|pi|Leftrightarrow|Rightarrow|infty|approx)\b/g, "$1\\$2");
    return m;
  });

  str = str.replace(/\\(triangle|overrightarrow|widehat)\s+\$([^$]+)\$/g, "$\\$1 $2$");
  str = str.replace(/__IMG_PLACEHOLDER_(\d+)__/g, (_, i) => imgPlaceholders[Number(i)]);
  return str;
}

function renderGameMathContainer(el) {
  if (!el) return;
  if (typeof renderMathInElement === "function") {
    renderMathInElement(el, {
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

function getGameQuestions10(lesson, part = "bell") {
  const englishBank = [
    {
      vi: "",
      en: "In square $ABCD$ with center $O$, what is the angle $(\\overrightarrow{OB}, \\overrightarrow{BD})$?",
      optionsVi: [],
      optionsEn: ["$0^\\circ$", "$45^\\circ$", "$90^\\circ$", "$180^\\circ$"],
      answer: 3,
      expVi: "",
      expEn: "Since $\\overrightarrow{BD} = -2\\overrightarrow{OB}$, the two vectors point in opposite directions, so $(\\overrightarrow{OB}, \\overrightarrow{BD}) = 180^\\circ$."
    },
    {
      vi: "",
      en: "Given $|\\overrightarrow{a}| = 2$, $|\\overrightarrow{b}| = 5$, and $(\\overrightarrow{a}, \\overrightarrow{b}) = 120^\\circ$. Find the dot product $\\overrightarrow{a} \\cdot \\overrightarrow{b}$.",
      optionsVi: [],
      optionsEn: ["$-5$", "$5$", "$-5\\sqrt{3}$", "$5\\sqrt{3}$"],
      answer: 0,
      expVi: "",
      expEn: "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 2 \\cdot 5 \\cdot \\cos 120^\\circ = 10 \\cdot \\left(-\\frac{1}{2}\\right) = -5$."
    },
    {
      vi: "",
      en: "Given $|\\overrightarrow{m}| = 4$ and $|\\overrightarrow{n}| = 8$ with opposite directions. Find $\\overrightarrow{m} \\cdot \\overrightarrow{n}$.",
      optionsVi: [],
      optionsEn: ["$-32$", "$32$", "$0$", "$-16$"],
      answer: 0,
      expVi: "",
      expEn: "Opposite directions mean $(\\overrightarrow{m}, \\overrightarrow{n}) = 180^\\circ$, so $\\overrightarrow{m} \\cdot \\overrightarrow{n} = 4 \\cdot 8 \\cdot \\cos 180^\\circ = -32$."
    },
    {
      vi: "",
      en: "In an equilateral triangle $ABC$, what is the angle $(\\overrightarrow{BA}, \\overrightarrow{BC})$?",
      optionsVi: [],
      optionsEn: ["$60^\\circ$", "$120^\\circ$", "$30^\\circ$", "$90^\\circ$"],
      answer: 0,
      expVi: "",
      expEn: "Every interior angle of an equilateral triangle is $60^\\circ$, so $(\\overrightarrow{BA}, \\overrightarrow{BC}) = 60^\\circ$."
    },
    {
      vi: "",
      en: "In square $ABCD$ with side length $1$, calculate the dot product $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.",
      optionsVi: [],
      optionsEn: ["$1$", "$\\sqrt{2}$", "$0$", "$-1$"],
      answer: 0,
      expVi: "",
      expEn: "$AC = \\sqrt{2}$ and $(\\overrightarrow{AB}, \\overrightarrow{AC}) = 45^\\circ$, so $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 1 \\cdot \\sqrt{2} \\cdot \\cos 45^\\circ = 1$."
    },
    {
      vi: "",
      en: "In right isosceles triangle $ABC$ right-angled at $A$ with $AB = AC = 2$, calculate $\\overrightarrow{BA} \\cdot \\overrightarrow{BC}$.",
      optionsVi: [],
      optionsEn: ["$4$", "$0$", "$-4$", "$2\\sqrt{2}$"],
      answer: 0,
      expVi: "",
      expEn: "$BC = 2\\sqrt{2}$ and $(\\overrightarrow{BA}, \\overrightarrow{BC}) = 45^\\circ$, so $\\overrightarrow{BA} \\cdot \\overrightarrow{BC} = 2 \\cdot 2\\sqrt{2} \\cdot \\cos 45^\\circ = 4$."
    },
    {
      vi: "",
      en: "Two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$ are perpendicular if and only if:",
      optionsVi: [],
      optionsEn: [
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$",
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|$",
        "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = -|\\overrightarrow{u}||\\overrightarrow{v}|$",
        "$\\overrightarrow{u} + \\overrightarrow{v} = \\overrightarrow{0}$"
      ],
      answer: 0,
      expVi: "",
      expEn: "Since $\\cos 90^\\circ = 0$, $\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$."
    },
    {
      vi: "",
      en: "For any vector $\\overrightarrow{a}$, what is its scalar square $\\overrightarrow{a}^2$ equal to?",
      optionsVi: [],
      optionsEn: ["$|\\overrightarrow{a}|^2$", "$2|\\overrightarrow{a}|$", "$0$", "$-|\\overrightarrow{a}|^2$"],
      answer: 0,
      expVi: "",
      expEn: "$\\overrightarrow{a}^2 = \\overrightarrow{a} \\cdot \\overrightarrow{a} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{a}| \\cdot \\cos 0^\\circ = |\\overrightarrow{a}|^2$."
    },
    {
      vi: "",
      en: "In right triangle $ABC$ right-angled at $A$, evaluate $P = \\overrightarrow{AB} \\cdot \\overrightarrow{AB} + \\overrightarrow{AB} \\cdot \\overrightarrow{BC}$.",
      optionsVi: [],
      optionsEn: ["$0$", "$AB^2$", "$AC^2$", "$2AB^2$"],
      answer: 0,
      expVi: "",
      expEn: "$P = \\overrightarrow{AB} \\cdot (\\overrightarrow{AB} + \\overrightarrow{BC}) = \\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$ because $\\overrightarrow{AB} \\perp \\overrightarrow{AC}$."
    },
    {
      vi: "",
      en: "A constant force $\\overrightarrow{F}$ moves an object along $\\overrightarrow{MN}$. Which formula gives the work $A$?",
      optionsVi: [],
      optionsEn: [
        "$A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{MN}| \\cdot \\cos(\\overrightarrow{F}, \\overrightarrow{MN})$",
        "$A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{MN}| \\cdot \\sin(\\overrightarrow{F}, \\overrightarrow{MN})$",
        "$A = |\\overrightarrow{F}| + |\\overrightarrow{MN}|$",
        "$A = \\frac{|\\overrightarrow{F}|}{|\\overrightarrow{MN}|}$"
      ],
      answer: 0,
      expVi: "",
      expEn: "Work $A$ equals the dot product of force vector $\\overrightarrow{F}$ and displacement vector $\\overrightarrow{MN}$."
    }
  ];

  const wheelBank = [
  {
    "en": "Two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$ are perpendicular, with $|\\overrightarrow{u}| = 3$ and $|\\overrightarrow{v}| = 4$. What is $\\overrightarrow{u} \\cdot \\overrightarrow{v}$?",
    "optionsEn": [
      "$12$",
      "$7$",
      "$0$",
      "$-12$"
    ],
    "answer": 2,
    "expEn": "Perpendicular vectors give $\\cos 90^\\circ = 0$, so $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "For two nonzero vectors, $\\overrightarrow{u} \\cdot \\overrightarrow{v} > 0$. What can we say about the angle $(\\overrightarrow{u}, \\overrightarrow{v})$?",
    "optionsEn": [
      "It is acute ($0^\\circ \\le (\\overrightarrow{u}, \\overrightarrow{v}) < 90^\\circ$)",
      "It is exactly $90^\\circ$",
      "It is obtuse ($90^\\circ < (\\overrightarrow{u}, \\overrightarrow{v}) \\le 180^\\circ$)",
      "It is always $0^\\circ$"
    ],
    "answer": 0,
    "expEn": "Since $|\\overrightarrow{u}||\\overrightarrow{v}| > 0$, the dot product has the sign of $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$; a positive cosine means an angle below $90^\\circ$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "In $Oxy$, let $\\overrightarrow{a} = (2; 3)$ and $\\overrightarrow{b} = (4; -1)$. Find $\\overrightarrow{a} \\cdot \\overrightarrow{b}$.",
    "optionsEn": [
      "$11$",
      "$5$",
      "$-5$",
      "$7$"
    ],
    "answer": 1,
    "expEn": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "In $Oxy$, the vectors $\\overrightarrow{a} = (1; -2)$ and $\\overrightarrow{b} = (k; 3)$ are perpendicular. Find $k$.",
    "optionsEn": [
      "$k = -6$",
      "$k = 6$",
      "$k = 2$",
      "$k = -2$"
    ],
    "answer": 1,
    "expEn": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = k + (-2) \\cdot 3 = k - 6 = 0$, so $k = 6$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "Find the length $|\\overrightarrow{a}|$ of the vector $\\overrightarrow{a} = (3; -4)$.",
    "optionsEn": [
      "$7$",
      "$1$",
      "$5$",
      "$25$"
    ],
    "answer": 2,
    "expEn": "$|\\overrightarrow{a}| = \\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "In $Oxy$, find the angle between $\\overrightarrow{a} = (1; 1)$ and $\\overrightarrow{b} = (1; 0)$.",
    "optionsEn": [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$"
    ],
    "answer": 1,
    "expEn": "$\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\dfrac{1 \\cdot 1 + 1 \\cdot 0}{\\sqrt{2} \\cdot 1} = \\dfrac{\\sqrt{2}}{2}$, so the angle is $45^\\circ$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "Which identity is true for all vectors $\\overrightarrow{a}$ and $\\overrightarrow{b}$?",
    "optionsEn": [
      "$(\\overrightarrow{a} + \\overrightarrow{b})^2 = \\overrightarrow{a}^2 + \\overrightarrow{b}^2$",
      "$(\\overrightarrow{a} + \\overrightarrow{b})^2 = \\overrightarrow{a}^2 + 2\\overrightarrow{a} \\cdot \\overrightarrow{b} + \\overrightarrow{b}^2$",
      "$(\\overrightarrow{a} + \\overrightarrow{b})^2 = \\overrightarrow{a}^2 - 2\\overrightarrow{a} \\cdot \\overrightarrow{b} + \\overrightarrow{b}^2$",
      "$(\\overrightarrow{a} + \\overrightarrow{b})^2 = 2(\\overrightarrow{a}^2 + \\overrightarrow{b}^2)$"
    ],
    "answer": 1,
    "expEn": "Expand $(\\overrightarrow{a} + \\overrightarrow{b}) \\cdot (\\overrightarrow{a} + \\overrightarrow{b})$ with the distributive and commutative properties.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "Given $|\\overrightarrow{a}| = 1$, $|\\overrightarrow{b}| = 2$ and $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 1$. Find $|\\overrightarrow{a} - \\overrightarrow{b}|^2$.",
    "optionsEn": [
      "$5$",
      "$1$",
      "$7$",
      "$3$"
    ],
    "answer": 3,
    "expEn": "$|\\overrightarrow{a} - \\overrightarrow{b}|^2 = \\overrightarrow{a}^2 - 2\\overrightarrow{a} \\cdot \\overrightarrow{b} + \\overrightarrow{b}^2 = 1 - 2 + 4 = 3$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "$ABC$ is an equilateral triangle with side $4$. Find $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.",
    "optionsEn": [
      "$16$",
      "$-8$",
      "$8\\sqrt{3}$",
      "$8$"
    ],
    "answer": 3,
    "expEn": "$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4 \\cdot 4 \\cdot \\cos 60^\\circ = 8$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  },
  {
    "en": "A force of $20\\text{ N}$ moves an object $5\\text{ m}$ in a direction that makes $60^\\circ$ with the force. Find the work done.",
    "optionsEn": [
      "$100\\text{ J}$",
      "$50\\sqrt{3}\\text{ J}$",
      "$0\\text{ J}$",
      "$50\\text{ J}$"
    ],
    "answer": 3,
    "expEn": "$A = 20 \\cdot 5 \\cdot \\cos 60^\\circ = 50\\text{ J}$.",
    "vi": "",
    "optionsVi": [],
    "expVi": ""
  }
];

  const bank = part === "wheel" ? wheelBank : englishBank;
  const base = (lesson && lesson.id === "bai-11") ? [] : [...(lesson?.questions || [])];
  const combined = [...base, ...bank];
  // Đáp án đúng đặt ở vị trí A/B/C/D thay đổi cố định (không phải lúc nào cũng là A)
  const SLOTS = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1];
  return combined.slice(0, 10).map((q, idx) => {
    const enPrompt = normalizeGameTex(q.en || q.vi || "");
    const rawOpts = (q.optionsEn && q.optionsEn.length === 4) ? q.optionsEn : (q.optionsVi || q.options || []);
    const opts = rawOpts.map(o => normalizeGameTex(o));
    const correct = opts.splice(Number(q.answer) || 0, 1)[0];
    const slot = Math.min(SLOTS[(idx + (part === "wheel" ? 3 : 0)) % SLOTS.length], opts.length);
    opts.splice(slot, 0, correct);
    return {
      en: enPrompt,
      options: opts,
      answer: slot,
      expEn: normalizeGameTex(q.expEn || q.explanationEn || q.explanationVi || q.explanation || "")
    };
  });
}

function getGameVocab10(lesson) {
  const defaultEnVocab = [
    { term: "dot product", ipa: "/dɒt ˈprɒdʌkt/", meaning: "scalar product of two vectors: $|\\overrightarrow{a}||\\overrightarrow{b}|\\cos(\\overrightarrow{a},\\overrightarrow{b})$" },
    { term: "angle between vectors", ipa: "/ˈæŋɡl bɪˈtwiːn ˈvektərz/", meaning: "measure of $\\widehat{AOB}$ from $0^\\circ$ to $180^\\circ$" },
    { term: "perpendicular vectors", ipa: "/ˌpɜːpənˈdɪkjələr ˈvektərz/", meaning: "nonzero vectors whose dot product equals $0$" },
    { term: "scalar square", ipa: "/ˈskeɪlər skweər/", meaning: "$\\overrightarrow{a}^2 = \\overrightarrow{a} \\cdot \\overrightarrow{a} = |\\overrightarrow{a}|^2$" },
    { term: "same direction", ipa: "/seɪm dəˈrekʃn/", meaning: "angle between two nonzero vectors is $0^\\circ$" },
    { term: "opposite direction", ipa: "/ˈɒpəzɪt dəˈrekʃn/", meaning: "angle between two nonzero vectors is $180^\\circ$" },
    { term: "commutative property", ipa: "/kəˈmjuːtətɪv ˈprɒpərti/", meaning: "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\overrightarrow{b} \\cdot \\overrightarrow{a}$" },
    { term: "distributive property", ipa: "/dɪˈstrɪbjətɪv ˈprɒpərti/", meaning: "$\\overrightarrow{a} \\cdot (\\overrightarrow{b} + \\overrightarrow{c}) = \\overrightarrow{a} \\cdot \\overrightarrow{b} + \\overrightarrow{a} \\cdot \\overrightarrow{c}$" },
    { term: "work done by a force", ipa: "/wɜːk dʌn baɪ ə fɔːrs/", meaning: "$A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{MN}| \\cdot \\cos(\\overrightarrow{F}, \\overrightarrow{MN})$" },
    { term: "magnitude", ipa: "/ˈmæɡnɪtjuːd/", meaning: "length of a vector, denoted $|\\overrightarrow{a}|$" }
  ];
  const base = [...(lesson?.vocab || [])];
  for (const item of defaultEnVocab) {
    if (base.length >= 10) break;
    if (!base.some(v => v.term.toLowerCase() === item.term.toLowerCase())) {
      base.push(item);
    }
  }
  return base.slice(0, 10).map(v => ({
    term: v.term,
    ipa: v.ipa || `/${v.term}/`,
    meaning: normalizeGameTex(v.meaningEn || v.meaning || "")
  }));
}

function selectGameType(type) {
  activeGame = type;
  ["bell", "match", "wheel"].forEach(t => {
    const el = document.getElementById(`gtype-${t}`);
    if (el) {
      el.className = t === type
        ? "p-3.5 rounded-xl border-2 border-amber-500 bg-amber-50 text-left transition"
        : "p-3.5 rounded-xl border border-slate-200 bg-white text-left hover:border-blue-400 transition";
    }
  });
  gameQuestionIdx = 0;
  gameScore = 0;
  matchedPairs = [];
  selectedMatchEn = null;
  wheelAnsweredCount = 0;
  wheelAnsweredCurrent = false;
  wheelLastAnswerStatus = "";
  wheelSelectedStudent = null;
  renderGameArena();
}

let gameFontScale = 1.15;

function toggleGameFullscreen() {
  const el = document.getElementById("classroom-game-view");
  if (!el) return;
  if (!document.fullscreenElement) {
    el.requestFullscreen().catch(() => {
      el.classList.toggle("fixed");
      el.classList.toggle("inset-0");
      el.classList.toggle("z-50");
      el.classList.toggle("overflow-y-auto");
      el.classList.toggle("bg-slate-50");
      el.classList.toggle("p-6");
      updateGameFullscreenUI();
    });
  } else {
    document.exitFullscreen();
  }
}

function updateGameFullscreenUI() {
  const el = document.getElementById("classroom-game-view");
  const isFs = Boolean(document.fullscreenElement === el || (el && el.classList.contains("fixed")));
  const lbl = document.getElementById("lbl-game-fullscreen");
  const badge = document.getElementById("game-fullscreen-badge");
  if (lbl) lbl.textContent = isFs ? "Thoát toàn màn hình (Esc)" : "Toàn màn hình (Fullscreen)";
  if (badge) badge.classList.toggle("hidden", !isFs);
  if (isFs && gameFontScale < 1.3) {
    gameFontScale = 1.35;
  } else if (!isFs && gameFontScale > 1.2) {
    gameFontScale = 1.15;
  }
  applyGameFontScale();
}

function adjustGameFontSize(delta) {
  gameFontScale = Math.max(0.95, Math.min(1.7, Number((gameFontScale + delta * 0.1).toFixed(2))));
  applyGameFontScale();
  showToast(`Cỡ chữ trò chơi: ${Math.round(gameFontScale * 100)}%`);
}

function applyGameFontScale() {
  const arena = document.getElementById("game-arena");
  if (arena) {
    arena.style.fontSize = `${gameFontScale}rem`;
    arena.classList.toggle("game-enlarged-active", gameFontScale >= 1.25);
  }
}

document.addEventListener("fullscreenchange", updateGameFullscreenUI);

function renderGameArena() {
  const arena = document.getElementById("game-arena");
  if (!arena) return;
  applyGameFontScale();
  const lesson = getLesson();

  if (activeGame === "bell") {
    const qList = getGameQuestions10(lesson, "bell");
    if (gameQuestionIdx >= qList.length) {
      arena.innerHTML = `
        <div class="text-center py-8 space-y-5">
          <div class="text-6xl">&#127942;</div>
          <h4 class="text-2xl md:text-4xl font-extrabold text-amber-700">GOLDEN BELL CHALLENGE COMPLETED!</h4>
          <p class="text-xl md:text-2xl font-bold text-blue-950">Total Score: <span class="text-emerald-600 text-2xl md:text-4xl">${gameScore} / 1000 pts</span></p>
          <button type="button" onclick="selectGameType('bell')" class="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm md:text-base px-7 py-3 rounded-xl shadow">
            &#8635; Play Again (10 Questions)
          </button>
        </div>
      `;
      return;
    }

    const q = qList[gameQuestionIdx];
    arena.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-amber-100 px-4 py-3 rounded-xl">
          <span class="font-extrabold text-amber-950 text-sm md:text-lg">&#128276; GOLDEN BELL BATTLE &middot; QUESTION ${gameQuestionIdx + 1} / ${qList.length}</span>
          <div class="flex items-center gap-3">
            <span class="font-extrabold text-blue-950 text-sm md:text-lg">Score: ${gameScore}</span>
            <button type="button" onclick="speakText(\`${q.en.replace(/"/g, "'").replace(/\$/g, "")}\`)" class="text-xs md:text-sm bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-lg font-bold">&#128266; Read Aloud</button>
            <button type="button" onclick="selectGameType('bell')" class="text-xs md:text-sm bg-white border border-amber-300 text-amber-950 px-3 py-1.5 rounded-lg font-bold">Restart</button>
          </div>
        </div>
        <div class="game-question-box p-5 md:p-6 bg-slate-900 text-white rounded-2xl">
          <p class="game-question-text text-lg md:text-2xl font-bold leading-relaxed">${q.en}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${q.options.map((opt, idx) => `
            <button type="button" onclick="answerBellGame(${idx})"
              class="game-option-btn p-4 text-left rounded-xl border-2 border-slate-200 hover:border-blue-600 hover:bg-blue-50 text-base md:text-lg transition flex items-center gap-3.5">
              <span class="inline-block w-8 h-8 md:w-9 md:h-9 rounded-full bg-blue-900 text-white text-center leading-8 md:leading-9 font-bold shrink-0">${String.fromCharCode(65 + idx)}</span>
              <span class="font-bold text-slate-900">${opt}</span>
            </button>
          `).join("")}
        </div>
        <div id="bell-status" class="text-base md:text-xl font-bold text-center min-h-[30px]"></div>
      </div>
    `;
  } else if (activeGame === "match") {
    const items = getGameVocab10(lesson);
    const shuffledDefs = [...items].sort((a, b) => a.meaning.localeCompare(b.meaning));
    const finished = matchedPairs.length === items.length;

    arena.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap justify-between items-center gap-2 bg-blue-50 px-4 py-3 rounded-xl border border-blue-200">
          <h4 class="font-extrabold text-blue-950 text-sm md:text-lg">&#129513; Match 10 Maths Terms (Left) with Their Definitions (Right)</h4>
          <div class="flex items-center gap-3">
            <span class="text-xs md:text-sm font-extrabold text-emerald-700 bg-white px-3.5 py-1 rounded-full border border-emerald-300">Matched: ${matchedPairs.length} / ${items.length}</span>
            <button type="button" onclick="selectGameType('match')" class="text-xs md:text-sm bg-blue-600 text-white px-3 py-1 rounded-lg font-bold">Reset</button>
          </div>
        </div>
        ${finished ? `
          <div class="p-4 bg-emerald-50 border-2 border-emerald-400 rounded-xl text-center">
            <p class="text-base md:text-xl font-extrabold text-emerald-800">&#127881; Great job! You matched all 10/10 English maths terms!</p>
          </div>
        ` : ""}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div class="space-y-2">
            ${items.map((v, i) => {
              const done = matchedPairs.includes(v.term);
              const sel = selectedMatchEn === v.term;
              return `
                <button type="button" ${done ? "disabled" : ""} onclick="pickMatchEn('${v.term.replace(/'/g, "\\'")}')"
                  class="game-match-btn w-full p-3 rounded-xl border text-left text-sm md:text-base font-bold transition flex items-center justify-between ${done ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-60' : sel ? 'bg-amber-100 border-amber-500 text-amber-950 ring-2 ring-amber-400' : 'bg-white border-slate-300 hover:bg-blue-50'}">
                  <span><span class="text-slate-400 mr-1.5">${i + 1}.</span> ${v.term} <span class="font-mono text-rose-700 font-normal">${v.ipa}</span></span>
                  <span>&#128266;</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="space-y-2">
            ${shuffledDefs.map((v, i) => {
              const done = matchedPairs.includes(v.term);
              return `
                <button type="button" ${done ? "disabled" : ""} onclick="pickMatchVi('${v.term.replace(/'/g, "\\'")}')"
                  class="game-match-btn w-full p-3 rounded-xl border text-left text-sm md:text-base font-semibold transition ${done ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-60' : 'bg-slate-50 border-slate-300 hover:bg-blue-50'}">
                  <span class="text-blue-700 font-bold mr-1.5">${String.fromCharCode(65 + i)}.</span> ${v.meaning}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  } else {
    const qList = getGameQuestions10(lesson, "wheel");
    const qIdx = wheelAnsweredCount % qList.length;
    const q = qList[qIdx];
    const teamLabel = wheelSelectedStudent || "Chưa chọn đội";
    arena.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-purple-50 px-4 py-3 rounded-xl border border-purple-200">
          <h4 class="font-extrabold text-purple-950 text-sm md:text-lg">&#127905; Chọn Đội &amp; Trả Lời Câu Hỏi (${qIdx + 1} / ${qList.length})</h4>
          <span class="text-xs md:text-sm font-extrabold text-purple-800 bg-white px-3.5 py-1 rounded-full border border-purple-300">Câu hỏi: ${qIdx + 1} / ${qList.length}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div class="md:col-span-4 flex flex-col items-center justify-center p-5 bg-purple-50/60 rounded-2xl border border-purple-200 space-y-4 text-center">
            <div id="wheel-result" class="game-wheel-circle w-44 h-44 rounded-full border-8 border-purple-600 bg-white flex items-center justify-center text-lg md:text-xl font-extrabold text-purple-950 shadow-inner px-4">
              ${teamLabel}
            </div>
            <button type="button" id="btn-spin-wheel" onclick="spinStudentWheel()" class="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs md:text-sm px-6 py-3 rounded-full shadow">
              &#127905; Bấm chọn đội cho câu này
            </button>
          </div>

          <div class="md:col-span-8 space-y-4">
            <div class="game-question-box p-5 bg-slate-900 text-white rounded-2xl space-y-1.5">
              <span class="text-xs md:text-sm font-bold uppercase text-amber-400">Câu ${qIdx + 1}/${qList.length} &middot; Đội được chọn: ${teamLabel}</span>
              <p class="game-question-text text-base md:text-2xl font-bold leading-relaxed">${q.en}</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${q.options.map((opt, idx) => `
                <button type="button" onclick="answerWheelGame(${idx})"
                  class="game-option-btn p-3.5 text-left rounded-xl border border-slate-300 hover:border-purple-600 hover:bg-purple-50 text-sm md:text-base transition flex items-center gap-2.5">
                  <strong class="text-purple-900">${String.fromCharCode(65 + idx)}.</strong>
                  <span class="font-bold text-slate-900">${opt}</span>
                </button>
              `).join("")}
            </div>
            <div id="wheel-q-status" class="text-sm md:text-lg font-bold text-center min-h-[30px] p-2 rounded-xl">${wheelLastAnswerStatus}</div>
            <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span class="text-xs md:text-sm text-slate-600">
                ${wheelAnsweredCurrent ? "Đã hiện đáp án. Bấm nút bên phải khi sẵn sàng qua câu mới." : "Bước 1: Hiện câu hỏi &rarr; Bước 2: Bấm chọn đội &rarr; Bước 3: Trả lời &rarr; Bước 4: Xem đáp án &rarr; Qua câu mới."}
              </span>
              <button type="button" onclick="goNextWheelQuestion()"
                class="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-base px-5 py-2.5 rounded-xl shadow transition">
                Câu tiếp theo &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  renderGameMathContainer(arena);
}

function answerBellGame(optIdx) {
  const lesson = getLesson();
  const qList = getGameQuestions10(lesson, "bell");
  const q = qList[gameQuestionIdx];
  const st = document.getElementById("bell-status");
  if (!st || !q) return;
  if (optIdx === q.answer) {
    gameScore += 100;
    st.innerHTML = `<span class="text-emerald-700">&#127881; Correct! +100 pts. ${q.expEn}</span>`;
  } else {
    st.innerHTML = `<span class="text-rose-700">&#10060; Incorrect! Correct answer: ${String.fromCharCode(65 + q.answer)}. ${q.expEn}</span>`;
  }
  renderGameMathContainer(st);
  setTimeout(() => {
    gameQuestionIdx++;
    renderGameArena();
  }, 1800);
}

let wheelAnsweredCurrent = false;
let wheelLastAnswerStatus = "";

function answerWheelGame(optIdx) {
  const lesson = getLesson();
  const qList = getGameQuestions10(lesson, "wheel");
  const q = qList[wheelAnsweredCount % qList.length];
  const st = document.getElementById("wheel-q-status");
  if (!st || !q) return;
  const teamName = wheelSelectedStudent || "đội chơi";
  wheelAnsweredCurrent = true;
  if (optIdx === q.answer) {
    wheelLastAnswerStatus = `<span class="text-emerald-700">&#127881; Chính xác! Chúc mừng ${teamName}! Đáp án đúng: <strong>${String.fromCharCode(65 + q.answer)}</strong>. ${q.expEn}</span>`;
  } else {
    wheelLastAnswerStatus = `<span class="text-rose-700">&#10060; Chưa đúng! Đáp án đúng là: <strong>${String.fromCharCode(65 + q.answer)}</strong>. ${q.expEn}</span>`;
  }
  st.innerHTML = wheelLastAnswerStatus;
  renderGameMathContainer(st);
  renderGameArena();
}

function goNextWheelQuestion() {
  wheelAnsweredCount++;
  wheelAnsweredCurrent = false;
  wheelLastAnswerStatus = "";
  wheelSelectedStudent = null;
  renderGameArena();
}

function pickMatchEn(term) {
  selectedMatchEn = term;
  speakText(term);
  renderGameArena();
}

function pickMatchVi(term) {
  if (!selectedMatchEn) {
    showToast("Select an English maths term on the left first!");
    return;
  }
  if (selectedMatchEn === term) {
    matchedPairs.push(term);
    selectedMatchEn = null;
    showToast("Matched!");
  } else {
    showToast("Not a match, try again!");
  }
  renderGameArena();
}

function spinStudentWheel() {
  const groups = [
    "Team Alpha", "Team Beta", "Team Gamma",
    "Team Delta", "Team Omega", "Team Sigma",
    "Row 1", "Row 2", "Row 3", "Whole Class"
  ];
  const box = document.getElementById("wheel-result");
  const btn = document.getElementById("btn-spin-wheel");
  if (btn) btn.disabled = true;
  let count = 0;
  const timer = setInterval(() => {
    if (box) box.textContent = groups[count % groups.length];
    count++;
    if (count > 14) {
      clearInterval(timer);
      const chosen = groups[Math.floor(Math.random() * groups.length)];
      wheelSelectedStudent = chosen;
      renderGameArena();
      speakText(chosen);
    }
  }, 75);
}

// TAB 4: SITUATION VIDEO
function renderVideoTab(lesson) {
  document.getElementById("video-board-title").textContent = lesson.videoTitleEn || lesson.titleEn;
  document.getElementById("video-dialogue-en").innerHTML = `"${lesson.videoDialogueEn}"`;
  document.getElementById("video-dialogue-vi").innerHTML = `"${lesson.videoDialogueVi}"`;
}

function playSituationVideo() {
  const text = document.getElementById("video-dialogue-en").innerText;
  speakText(text);
}

// TAB 5: ENGLISH FOR MATHS
function setEnglishSubTab(sub) {
  currentEnglishSub = sub;
  ["lesson_vocab", "dictionary", "patterns", "tenses"].forEach(s => {
    document.getElementById(`en-sub-${s}`).className = s === sub
      ? "px-3.5 py-2 rounded-full text-xs font-bold pill-active flex items-center gap-1.5"
      : "px-3.5 py-2 rounded-full text-xs font-bold pill-inactive flex items-center gap-1.5";
  });
  renderEnglishSection(getLesson());
}

function renderEnglishSection(lesson) {
  const area = document.getElementById("english-content-area");
  document.getElementById("vocab-count-badge").textContent = lesson.vocab.length;

  if (currentEnglishSub === "lesson_vocab" || currentEnglishSub === "dictionary") {
    const list = currentEnglishSub === "lesson_vocab"
      ? lesson.vocab
      : appState.lessons.flatMap(l => l.vocab);

    area.innerHTML = `
      <div class="space-y-2">
        <h4 class="font-extrabold text-base text-slate-900">${lesson.titleEn} – ${lesson.titleVi}</h4>
        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr class="navy-header text-white">
                <th class="px-4 py-3">Thuật ngữ</th>
                <th class="px-4 py-3">IPA</th>
                <th class="px-4 py-3">Loại từ</th>
                <th class="px-4 py-3">Nghĩa</th>
                <th class="px-4 py-3">Ví dụ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 bg-white">
              ${list.map(v => `
                <tr class="hover:bg-blue-50/40">
                  <td class="px-4 py-3 font-bold text-blue-700">
                    <button onclick="speakText('${v.term.replace(/'/g, "\\'")}')" class="inline-flex items-center gap-1.5 hover:underline text-left">
                      <span class="text-blue-600 text-base">&#128266;</span>
                      <span>${v.term}</span>
                    </button>
                  </td>
                  <td class="px-4 py-3 font-mono text-rose-700 font-semibold">${v.ipa}</td>
                  <td class="px-4 py-3 italic text-slate-500">${v.pos}</td>
                  <td class="px-4 py-3 font-semibold text-slate-800">${v.meaning}</td>
                  <td class="px-4 py-3 text-slate-700">
                    <span>${v.example}</span>
                    <button onclick="speakText('${v.example.replace(/'/g, "\\'")}')" title="Nghe câu ví dụ"
                      class="ml-1.5 inline-flex items-center justify-center w-6 h-6 rounded bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-bold">
                      &#9654;
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (currentEnglishSub === "patterns") {
    area.innerHTML = `
      <div class="space-y-3">
        ${appState.sentencePatterns.map(p => `
          <div class="border border-slate-200 rounded-xl p-3.5 bg-slate-50/60 flex items-center justify-between gap-3">
            <div>
              <span class="text-[11px] font-bold uppercase text-blue-700">${p.category}</span>
              <p class="font-bold text-sm text-slate-900 mt-0.5">${p.en}</p>
              <p class="text-xs text-slate-600 italic mt-0.5">${p.vi}</p>
            </div>
            <button onclick="speakText('${p.en.replace(/'/g, "\\'")}')" class="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shrink-0">
              &#128266; Đọc mẫu câu
            </button>
          </div>
        `).join("")}
      </div>
    `;
  } else {
    area.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${appState.tenses.map(t => `
          <div class="border border-slate-200 rounded-xl p-4 bg-white space-y-1.5">
            <h5 class="font-extrabold text-sm text-blue-900">${t.name}</h5>
            <p class="text-xs text-slate-600">${t.usage}</p>
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs flex items-center justify-between gap-2">
              <span class="italic font-medium text-slate-800">${t.example}</span>
              <button onclick="speakText('${t.example.replace(/'/g, "\\'")}')" class="text-blue-700 font-bold shrink-0">&#128266;</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }
}

// WEB SPEECH API
let availableVoices = [];
function loadVoices() {
  availableVoices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  updateVoiceSelection();
}
if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
  loadVoices();
}

function pickBestEnglishVoice(accent, gender) {
  if (!Array.isArray(availableVoices) || availableVoices.length === 0) return null;
  const normAcc = (accent || "en-US").toLowerCase();
  const regTag = normAcc.split("-")[1] || "us";
  const pool = availableVoices.filter(v => {
    const l = (v.lang || "").toLowerCase().replace("_", "-");
    return l.startsWith("en");
  });
  if (pool.length === 0) return null;

  const femaleRe = /aria|jenny|sonia|libby|samantha|ava|allison|claire|michelle|google us english|google uk english female|natural.*female|female/i;
  const maleRe = /guy|ryan|daniel|christopher|thomas|arthur|google uk english male|natural.*male|male/i;
  const roboticRe = /david|zira|hazel|espeak/i;

  const scored = pool.map(v => {
    let score = 0;
    const l = (v.lang || "").toLowerCase().replace("_", "-");
    const n = v.name || "";
    if (l === normAcc) score += 20;
    else if (l.includes("-" + regTag)) score += 12;

    if (/natural|neural|online|google|siri|premium|enhanced/i.test(n)) score += 18;
    if (gender === "female") {
      if (femaleRe.test(n)) score += 15;
      if (maleRe.test(n) && !femaleRe.test(n)) score -= 12;
    } else {
      if (maleRe.test(n)) score += 15;
      if (femaleRe.test(n) && !maleRe.test(n)) score -= 12;
    }
    if (roboticRe.test(n)) score -= 6;
    return { voice: v, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.voice || pool[0];
}

function getSpeechRate() {
  const sel = document.getElementById("tts-rate")?.value;
  const parsed = parseFloat(sel);
  return Number.isFinite(parsed) && parsed >= 0.5 && parsed <= 1.2 ? parsed : 0.76;
}

function updateVoiceSelection() {
  const accent = document.getElementById("tts-accent")?.value || "en-US";
  const gender = document.getElementById("tts-gender")?.value || "female";
  const rate = getSpeechRate();
  const label = document.getElementById("active-voice-name");
  if (!label) return;

  const chosen = pickBestEnglishVoice(accent, gender);
  label.textContent = chosen
    ? `${chosen.name} (${chosen.lang}) · Tốc độ ${rate}x`
    : `${accent} (${gender === "female" ? "Female" : "Male"}) · Tốc độ ${rate}x`;
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Trình duyệt chưa hỗ trợ Web Speech API.");
    return;
  }
  window.speechSynthesis.cancel();
  const cleanText = String(text || "").replace(/\s+/g, " ").trim();
  if (!cleanText) return;
  const utter = new SpeechSynthesisUtterance(cleanText);
  const accent = document.getElementById("tts-accent")?.value || "en-US";
  const gender = document.getElementById("tts-gender")?.value || "female";
  utter.lang = accent;
  utter.rate = getSpeechRate();
  utter.pitch = gender === "female" ? 1.03 : 0.94;

  const chosen = pickBestEnglishVoice(accent, gender);
  if (chosen) utter.voice = chosen;
  window.speechSynthesis.speak(utter);
}

function stopSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

// TAB 6: INTERACTIVE SVG VECTOR VISUALIZER
function updateVectorSVG(kVal) {
  const k = parseFloat(kVal);
  document.getElementById("k-val-display").textContent = k;
  const line = document.getElementById("svg-ka-line");
  const label = document.getElementById("svg-ka-label");
  const exp = document.getElementById("vector-explanation");

  const startX = 250;
  const endX = startX + k * 100;
  line.setAttribute("x1", startX);
  line.setAttribute("x2", k === 0 ? startX + 1 : endX);

  if (k > 0) {
    label.textContent = `Vectơ ${k}a (Cùng hướng, độ dài = ${k}|a|)`;
    exp.innerHTML = `Vì $k = ${k} > 0$, vectơ $${k}\\overrightarrow{a}$ <strong>cùng hướng</strong> với $\\overrightarrow{a}$ và có độ dài $|${k}\\overrightarrow{a}| = ${k}|\\overrightarrow{a}|$.`;
  } else if (k < 0) {
    label.textContent = `Vectơ ${k}a (Ngược hướng, độ dài = ${Math.abs(k)}|a|)`;
    exp.innerHTML = `Vì $k = ${k} < 0$, vectơ $${k}\\overrightarrow{a}$ <strong>ngược hướng</strong> với $\\overrightarrow{a}$ và có độ dài $|${k}\\overrightarrow{a}| = ${Math.abs(k)}|\\overrightarrow{a}|$.`;
  } else {
    label.textContent = `Vectơ 0·a = 0 (Vectơ-không)`;
    exp.innerHTML = `Vì $k = 0$, tích $0\\cdot\\overrightarrow{a} = \\overrightarrow{0}$ là <strong>vectơ-không</strong> (có độ dài bằng $0$).`;
  }
  renderMath();
}

// MODALS & ADDING CONTENT
function openAddVocabModal() {
  document.getElementById("modal-vocab").classList.remove("hidden");
  document.getElementById("modal-vocab").classList.add("flex");
}
function openAddQuestionModal() {
  document.getElementById("modal-question").classList.remove("hidden");
  document.getElementById("modal-question").classList.add("flex");
}
function openAddGameQuestionModal() {
  openAddQuestionModal();
}
function openAddLessonModal() {
  document.getElementById("modal-lesson").classList.remove("hidden");
  document.getElementById("modal-lesson").classList.add("flex");
}
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
  document.getElementById(id).classList.remove("flex");
}

function autoFillIPA(val) {
  const clean = val.toLowerCase().trim();
  const ipaField = document.getElementById("new-vocab-ipa");
  if (IPA_HELPER_DICT[clean]) {
    ipaField.value = IPA_HELPER_DICT[clean];
  } else if (clean.length > 1) {
    ipaField.value = `/${clean}/`;
  }
}

function saveNewVocab() {
  const term = document.getElementById("new-vocab-term").value.trim();
  const ipa = document.getElementById("new-vocab-ipa").value.trim();
  const pos = document.getElementById("new-vocab-pos").value;
  const meaning = document.getElementById("new-vocab-meaning").value.trim();
  const example = document.getElementById("new-vocab-example").value.trim() || `We study the concept of ${term} in mathematics.`;

  if (!term || !meaning) {
    showToast("Vui lòng nhập đầy đủ thuật ngữ tiếng Anh và nghĩa tiếng Việt!");
    return;
  }
  const lesson = getLesson();
  lesson.vocab.unshift({ term, ipa: ipa || `/${term}/`, pos, meaning, example });
  saveAllChanges();
  closeModal("modal-vocab");
  renderCurrentLesson();
  speakText(term);
}

function saveNewQuestion() {
  const vi = document.getElementById("nq-vi").value.trim();
  const en = document.getElementById("nq-en").value.trim();
  const optsVi = [
    document.getElementById("nq-opt0-vi").value.trim() || "Phương án A",
    document.getElementById("nq-opt1-vi").value.trim() || "Phương án B",
    document.getElementById("nq-opt2-vi").value.trim() || "Phương án C",
    document.getElementById("nq-opt3-vi").value.trim() || "Phương án D"
  ];
  const optsEn = [
    document.getElementById("nq-opt0-en").value.trim() || optsVi[0],
    document.getElementById("nq-opt1-en").value.trim() || optsVi[1],
    document.getElementById("nq-opt2-en").value.trim() || optsVi[2],
    document.getElementById("nq-opt3-en").value.trim() || optsVi[3]
  ];
  const answer = Number(document.getElementById("nq-ans").value);
  const explanationVi = document.getElementById("nq-exp-vi").value.trim();
  const explanationEn = document.getElementById("nq-exp-en").value.trim();

  if (!vi) {
    showToast("Vui lòng nhập nội dung câu hỏi!");
    return;
  }
  const lesson = getLesson();
  lesson.questions.push({
    id: "q-" + Date.now(),
    vi,
    en: en || vi,
    optionsVi: optsVi,
    optionsEn: optsEn,
    answer,
    explanationVi,
    explanationEn
  });
  saveAllChanges();
  closeModal("modal-question");
  renderCurrentLesson();
}

function saveNewLesson() {
  const chapter = document.getElementById("nl-chapter").value.trim() || "Chương mới";
  const titleVi = document.getElementById("nl-title-vi").value.trim();
  const titleEn = document.getElementById("nl-title-en").value.trim() || "New Mathematics Lesson";
  const periods = Number(document.getElementById("nl-periods").value) || 2;

  if (!titleVi) {
    showToast("Vui lòng nhập tên bài học!");
    return;
  }
  const newId = "bai-" + Date.now();
  appState.lessons.push({
    id: newId,
    grade: currentGrade,
    chapterVi: chapter,
    chapterEn: chapter,
    chapterPeriods: `${periods} tiết`,
    titleVi,
    titleEn,
    periods,
    selectedCompetencies: ["2.1.NC1a", "5.2.NC1b"],
    digitalIntegration: "Tích hợp phần mềm vẽ hình tương tác và trắc nghiệm trực tuyến.",
    knowledgeVi: ["Nắm vững kiến thức trọng tâm của bài học và vận dụng giải bài tập."],
    knowledgeEn: ["Master the core concepts of the lesson and solve related problems."],
    competenciesGeneralVi: ["Tự chủ, tự học, giao tiếp và hợp tác nhóm."],
    competenciesGeneralEn: ["Autonomy, self-study, communication, and group collaboration."],
    competenciesMathVi: ["Tư duy, lập luận và mô hình hóa toán học."],
    competenciesMathEn: ["Mathematical thinking, reasoning, and modeling."],
    qualitiesVi: ["Chăm chỉ, trung thực và trách nhiệm."],
    qualitiesEn: ["Diligence, honesty, and responsibility."],
    equipmentVi: "GV: KHBD, SGK, Slide trình chiếu, GeoGebra.<br/>HS: SGK, vở ghi.",
    equipmentEn: "Teacher: Bilingual lesson plan, textbook, slides, GeoGebra.<br/>Students: Textbook, notebooks.",
    homeworkVi: "• Ghi nhớ kiến thức trọng tâm và hoàn thành bài tập SBT.",
    homeworkEn: "• Memorize core concepts and complete workbook exercises.",
    videoTitleEn: titleEn,
    videoDialogueEn: `Welcome to ${titleEn}. Let us explore today's mathematical problem.`,
    videoDialogueVi: `Chào mừng các em đến với ${titleVi}. Hãy cùng khám phá tình huống mở đầu.`,
    activities: [
      {
        id: "act-" + Date.now(),
        headerVi: "1. HOẠT ĐỘNG KHỞI ĐỘNG & HÌNH THÀNH KIẾN THỨC",
        headerEn: "1. WARM-UP & KNOWLEDGE FORMATION",
        subTitleVi: "Khám phá kiến thức mới (20 phút)",
        subTitleEn: "Exploring new concepts (20 mins)",
        goalVi: "HS tiếp cận và phát biểu được kiến thức cốt lõi.",
        goalEn: "Students understand and state the core concepts.",
        contentVi: "Nội dung kiến thức trọng tâm (Bấm 'Bật chế độ chỉnh sửa trực tiếp' để soạn chi tiết).",
        contentEn: "Core lesson content (Click 'Enable Direct Edit' to customize in English).",
        thinkQuestionVi: "Câu hỏi gợi mở tư duy cho học sinh?",
        thinkQuestionEn: "Critical thinking question for students?",
        englishStatement: "Key mathematical statement in English.",
        productVi: "Sản phẩm kiến thức của học sinh.",
        productEn: "Expected student output.",
        steps: [
          { time: "10'", gv: "Chuyển giao nhiệm vụ học tập tương tác.", gvEn: "Assign interactive learning task.", hs: "Thảo luận nhóm và thực hiện nhiệm vụ.", hsEn: "Discuss in groups and complete the task." },
          { time: "10'", gv: "Nhận xét, chuẩn hóa kiến thức.", gvEn: "Review and formalize core knowledge.", hs: "Ghi bài và luyện tập.", hsEn: "Take notes and practice." }
        ]
      }
    ],
    vocab: [
      { term: "mathematics", ipa: "/ˌmæθəˈmætɪks/", pos: "n.", meaning: "toán học", example: "Mathematics is the language of science." }
    ],
    questions: [
      {
        id: "q-init-" + Date.now(),
        vi: "Câu hỏi mẫu (Bạn có thể thêm câu hỏi mới bằng nút '+ Thêm câu hỏi bài tập'):",
        en: "Sample question (Add more via '+ Add Question'):",
        optionsVi: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
        optionsEn: ["Option A", "Option B", "Option C", "Option D"],
        answer: 0,
        explanationVi: "Giải thích đáp án đúng.",
        explanationEn: "Explanation of the correct answer."
      }
    ]
  });
  currentLessonId = newId;
  saveAllChanges();
  closeModal("modal-lesson");
  renderSidebar();
  renderCurrentLesson();
}

// NAVIGATION & TRUE .DOCX GENERATOR (OpenXML via JSZip)
function switchMainTab(tab) {
  currentMainTab = tab;
  ["lesson", "worksheet", "slides", "video", "english", "figures", "assignment"].forEach(t => {
    const panel = document.getElementById(`panel-${t}`);
    if (panel) panel.classList.toggle("hidden", t !== tab);
    const btn = document.getElementById(`tab-${t}`);
    if (btn) {
      if (t === tab) btn.classList.add("tab-active");
      else btn.classList.remove("tab-active");
    }
  });
  if (tab === "assignment" && typeof renderAssignmentTab === "function") {
    renderAssignmentTab();
  }
  if (!isEditMode) renderMath();
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.style.display = "none";
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 1500);
  showToast("Đã xuất tệp chuẩn Word: " + filename);
}

function stripInvalidXmlChars(str) {
  return String(str || "").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, "");
}

function xmlEscape(str) {
  return stripInvalidXmlChars(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceBalancedCommand(input, cmd, replacerFn) {
  let result = "";
  let i = 0;
  const token = "\\" + cmd;
  while (i < input.length) {
    const idx = input.indexOf(token, i);
    if (idx === -1) {
      result += input.slice(i);
      break;
    }
    const nextChar = input[idx + token.length] || "";
    if (/[a-zA-Z]/.test(nextChar)) {
      result += input.slice(i, idx + token.length);
      i = idx + token.length;
      continue;
    }
    result += input.slice(i, idx);
    let pos = idx + token.length;
    while (pos < input.length && input[pos] === " ") pos++;
    const args = [];
    while (pos < input.length && input[pos] === "{") {
      let depth = 0;
      let start = pos + 1;
      let end = start;
      while (end < input.length) {
        if (input[end] === "{") depth++;
        else if (input[end] === "}") {
          if (depth === 0) break;
          depth--;
        }
        end++;
      }
      args.push(input.slice(start, end));
      pos = end + 1;
    }
    if (args.length > 0) {
      result += replacerFn(args);
      i = pos;
    } else {
      result += token;
      i = idx + token.length;
    }
  }
  return result;
}

function texToPlainWordMath(str) {
  if (!str) return "";
  let s = String(str)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>|<\/li>|<\/div>/gi, "\n")
    .replace(/<[^>]+>/g, "");

  s = s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&middot;/g, "·");

  s = s.replace(/\$\$([\s\S]*?)\$\$/g, "$1").replace(/\$([^$]+)\$/g, "$1");

  // Run balanced replacements multiple passes to resolve arbitrarily nested LaTeX commands
  for (let pass = 0; pass < 4; pass++) {
    s = replaceBalancedCommand(s, "overrightarrow", args => "vectơ " + args[0]);
    s = replaceBalancedCommand(s, "vec", args => "vectơ " + args[0]);
    s = replaceBalancedCommand(s, "widehat", args => "góc " + args[0]);
    s = replaceBalancedCommand(s, "frac", args => {
      const num = (args[0] || "").trim();
      const den = (args[1] || "").trim();
      const nWrap = /^[a-zA-Z0-9√]+$/.test(num) ? num : `(${num})`;
      const dWrap = /^[a-zA-Z0-9√]+$/.test(den) ? den : `(${den})`;
      return `${nWrap}/${dWrap}`;
    });
    s = replaceBalancedCommand(s, "sqrt", args => {
      const inner = (args[0] || "").trim();
      return /^[a-zA-Z0-9]+$/.test(inner) ? `√${inner}` : `√(${inner})`;
    });
    s = replaceBalancedCommand(s, "text", args => args[0] || "");
    s = replaceBalancedCommand(s, "mathbf", args => args[0] || "");
    s = replaceBalancedCommand(s, "mathbb", args => (args[0] === "R" ? "ℝ" : (args[0] || "")));
  }

  s = s
    .replace(/\\angle/g, "∠")
    .replace(/\\ne/g, "≠")
    .replace(/\\le/g, "≤")
    .replace(/\\ge/g, "≥")
    .replace(/\\pm/g, "±")
    .replace(/\\cdot/g, "·")
    .replace(/\\times/g, "×")
    .replace(/\\in/g, "∈")
    .replace(/\\notin/g, "∉")
    .replace(/\\subset/g, "⊂")
    .replace(/\\cup/g, "∪")
    .replace(/\\cap/g, "∩")
    .replace(/\\emptyset/g, "∅")
    .replace(/\\infty/g, "∞")
    .replace(/\\approx/g, "≈")
    .replace(/\\triangle/g, "Δ")
    .replace(/\\Delta/g, "Δ")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\gamma/g, "γ")
    .replace(/\\pi/g, "π")
    .replace(/\\circ/g, "°")
    .replace(/\\Leftrightarrow/g, "⇔")
    .replace(/\\Rightarrow/g, "⇒")
    .replace(/\\forall/g, "∀")
    .replace(/\\exists/g, "∃")
    .replace(/\\perp/g, "⊥")
    .replace(/\\equiv/g, "≡")
    .replace(/\\dots/g, "...")
    .replace(/\\ldots/g, "...")
    .replace(/\\tan/g, "tan")
    .replace(/\\cos/g, "cos")
    .replace(/\\sin/g, "sin")
    .replace(/\\left|\\right/g, "");

  const subMap = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "n": "ₙ", "i": "ᵢ", "a": "ₐ", "x": "ₓ" };
  const supMap = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "n": "ⁿ" };
  s = s.replace(/_\{([^}]+)\}/g, (_, grp) => grp.split("").map(c => subMap[c] || c).join(""));
  s = s.replace(/_([0-9niax])/g, (_, ch) => subMap[ch] || ("_" + ch));
  s = s.replace(/\^\{([^}]+)\}/g, (_, grp) => grp.split("").map(c => supMap[c] || ("^" + c)).join(""));
  s = s.replace(/\^([0-9n])/g, (_, ch) => supMap[ch] || ("^" + ch));

  s = s.replace(/[{}]/g, "");
  return stripInvalidXmlChars(s).trim();
}

// ==================== NATIVE WORD OMML EQUATION CONVERTER (<m:oMath>) ====================
function ommlRun(text) {
  const clean = stripInvalidXmlChars(text);
  if (!clean) return "";
  return `<m:r><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t xml:space="preserve">${xmlEscape(clean)}</m:t></m:r>`;
}

function readBalancedGroup(str, startIdx) {
  let depth = 0;
  let i = startIdx;
  while (i < str.length) {
    if (str[i] === "{") depth++;
    else if (str[i] === "}") {
      depth--;
      if (depth === 0) {
        return { content: str.slice(startIdx + 1, i), nextIdx: i + 1 };
      }
    }
    i++;
  }
  return { content: str.slice(startIdx + 1), nextIdx: str.length };
}

function latexExprToOmmlInner(tex) {
  let s = String(tex || "").trim();
  if (!s) return "";

  // Replace simple LaTeX symbols with Unicode math glyphs first
  s = s
    .replace(/\\left\(/g, "(").replace(/\\right\)/g, ")")
    .replace(/\\left\[/g, "[").replace(/\\right\]/g, "]")
    .replace(/\\left\|/g, "|").replace(/\\right\|/g, "|")
    .replace(/\\left|\\right/g, "")
    .replace(/\\ne(?![a-zA-Z])/g, "≠")
    .replace(/\\le(?![a-zA-Z])/g, "≤")
    .replace(/\\ge(?![a-zA-Z])/g, "≥")
    .replace(/\\pm(?![a-zA-Z])/g, "±")
    .replace(/\\cdot(?![a-zA-Z])/g, "·")
    .replace(/\\times(?![a-zA-Z])/g, "×")
    .replace(/\\in(?![a-zA-Z])/g, "∈")
    .replace(/\\notin(?![a-zA-Z])/g, "∉")
    .replace(/\\triangle(?![a-zA-Z])/g, "Δ")
    .replace(/\\Delta(?![a-zA-Z])/g, "Δ")
    .replace(/\\alpha(?![a-zA-Z])/g, "α")
    .replace(/\\beta(?![a-zA-Z])/g, "β")
    .replace(/\\pi(?![a-zA-Z])/g, "π")
    .replace(/\\circ(?![a-zA-Z])/g, "°")
    .replace(/\\Leftrightarrow(?![a-zA-Z])/g, "⇔")
    .replace(/\\Rightarrow(?![a-zA-Z])/g, "⇒")
    .replace(/\\forall(?![a-zA-Z])/g, "∀")
    .replace(/\\exists(?![a-zA-Z])/g, "∃")
    .replace(/\\perp(?![a-zA-Z])/g, "⊥")
    .replace(/\\equiv(?![a-zA-Z])/g, "≡")
    .replace(/\\angle(?![a-zA-Z])/g, "∠")
    .replace(/\\dots(?![a-zA-Z])/g, "…")
    .replace(/\\ldots(?![a-zA-Z])/g, "…")
    .replace(/\\tan(?![a-zA-Z])/g, "tan")
    .replace(/\\cos(?![a-zA-Z])/g, "cos")
    .replace(/\\sin(?![a-zA-Z])/g, "sin");

  let out = "";
  let buf = "";
  let i = 0;

  const flushBuf = () => {
    if (buf) {
      out += ommlRun(buf);
      buf = "";
    }
  };

  while (i < s.length) {
    if (s[i] === "\\") {
      const m = s.slice(i + 1).match(/^[a-zA-Z]+/);
      if (m) {
        const cmd = m[0];
        let pos = i + 1 + cmd.length;
        while (pos < s.length && s[pos] === " ") pos++;

        if (cmd === "frac" && s[pos] === "{") {
          flushBuf();
          const g1 = readBalancedGroup(s, pos);
          let pos2 = g1.nextIdx;
          while (pos2 < s.length && s[pos2] === " ") pos2++;
          if (s[pos2] === "{") {
            const g2 = readBalancedGroup(s, pos2);
            out += `<m:f><m:num>${latexExprToOmmlInner(g1.content)}</m:num><m:den>${latexExprToOmmlInner(g2.content)}</m:den></m:f>`;
            i = g2.nextIdx;
            continue;
          }
        } else if ((cmd === "overrightarrow" || cmd === "vec") && s[pos] === "{") {
          flushBuf();
          const g1 = readBalancedGroup(s, pos);
          out += `<m:acc><m:accPr><m:chr m:val="&#x20D7;"/></m:accPr><m:e>${latexExprToOmmlInner(g1.content)}</m:e></m:acc>`;
          i = g1.nextIdx;
          continue;
        } else if (cmd === "widehat" && s[pos] === "{") {
          flushBuf();
          const g1 = readBalancedGroup(s, pos);
          out += `<m:acc><m:accPr><m:chr m:val="&#x0302;"/></m:accPr><m:e>${latexExprToOmmlInner(g1.content)}</m:e></m:acc>`;
          i = g1.nextIdx;
          continue;
        } else if (cmd === "sqrt" && s[pos] === "{") {
          flushBuf();
          const g1 = readBalancedGroup(s, pos);
          out += `<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/><m:e>${latexExprToOmmlInner(g1.content)}</m:e></m:rad>`;
          i = g1.nextIdx;
          continue;
        } else if ((cmd === "text" || cmd === "mathbf" || cmd === "mathrm" || cmd === "mathbb") && s[pos] === "{") {
          flushBuf();
          const g1 = readBalancedGroup(s, pos);
          const txtVal = cmd === "mathbb" && g1.content === "R" ? "ℝ" : g1.content;
          out += ommlRun(txtVal);
          i = g1.nextIdx;
          continue;
        }
      }
    }

    // Handle subscripts `_` and superscripts `^` attached to preceding atom
    if ((s[i] === "_" || s[i] === "^") && i + 1 < s.length) {
      const isSub = s[i] === "_";
      let baseOmml = "";
      if (buf.length > 0) {
        const lastCh = buf[buf.length - 1];
        buf = buf.slice(0, -1);
        flushBuf();
        baseOmml = ommlRun(lastCh);
      } else if (out.endsWith("</m:acc>")) {
        const accStart = out.lastIndexOf("<m:acc>");
        baseOmml = out.slice(accStart);
        out = out.slice(0, accStart);
      } else if (out.endsWith("</m:r>")) {
        const rStart = out.lastIndexOf("<m:r>");
        baseOmml = out.slice(rStart);
        out = out.slice(0, rStart);
      } else {
        baseOmml = ommlRun(" ");
      }

      let scriptInner = "";
      if (s[i + 1] === "{") {
        const grp = readBalancedGroup(s, i + 1);
        scriptInner = latexExprToOmmlInner(grp.content);
        i = grp.nextIdx;
      } else {
        scriptInner = ommlRun(s[i + 1]);
        i += 2;
      }
      if (isSub) {
        out += `<m:sSub><m:e>${baseOmml}</m:e><m:sub>${scriptInner}</m:sub></m:sSub>`;
      } else {
        out += `<m:sSup><m:e>${baseOmml}</m:e><m:sup>${scriptInner}</m:sup></m:sSup>`;
      }
      continue;
    }

    if (s[i] === "{" || s[i] === "}") {
      i++;
      continue;
    }

    buf += s[i];
    i++;
  }

  flushBuf();
  return out;
}

function makeDocxParagraph(text, opts = {}) {
  if (!text) return "<w:p/>";
  const cleaned = String(text)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>|<\/li>|<\/div>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&middot;/g, "·");

  const lines = cleaned.split("\n").map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) return "<w:p/>";

  const boldTag = opts.bold ? "<w:b/>" : "";
  const italicTag = opts.italic ? "<w:i/>" : "";
  const colorTag = opts.color ? `<w:color w:val="${opts.color}"/>` : "";
  const sizeHalfPt = (opts.size || 13) * 2;
  const alignTag = opts.center ? '<w:jc w:val="center"/>' : "";

  const makeTextRun = (txt) => {
    const safe = stripInvalidXmlChars(txt);
    if (!safe) return "";
    return `<w:r>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
        ${boldTag}${italicTag}${colorTag}
        <w:sz w:val="${sizeHalfPt}"/><w:szCs w:val="${sizeHalfPt}"/>
      </w:rPr>
      <w:t xml:space="preserve">${xmlEscape(safe)}</w:t>
    </w:r>`;
  };

  return lines.map(line => {
    // Split line by $...$ or $$...$$ to mix regular text runs and native Word OMML equations
    const parts = line.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
    let innerRuns = "";
    parts.forEach(part => {
      if (!part) return;
      if ((part.startsWith("$$") && part.endsWith("$$")) || (part.startsWith("$") && part.endsWith("$"))) {
        const expr = part.startsWith("$$") ? part.slice(2, -2) : part.slice(1, -1);
        const omathInner = latexExprToOmmlInner(expr);
        if (omathInner) {
          innerRuns += `<m:oMath>${omathInner}</m:oMath>`;
        } else {
          innerRuns += makeTextRun(texToPlainWordMath(part));
        }
      } else {
        innerRuns += makeTextRun(part);
      }
    });

    return `<w:p>
      <w:pPr>${alignTag}<w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr>
      ${innerRuns}
    </w:p>`;
  }).join("");
}

function makeDocxTable(headers, rows, colWidths = [1500, 4200, 3800]) {
  const headerCells = headers.map((h, idx) => `
    <w:tc>
      <w:tcPr><w:tcW w:w="${colWidths[idx] || 3000}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="D9E2F3"/></w:tcPr>
      ${makeDocxParagraph(h, { bold: true, size: 12, center: idx === 0 })}
    </w:tc>`).join("");

  const bodyRows = rows.map(row => `
    <w:tr>
      ${row.map((cell, idx) => `
        <w:tc>
          <w:tcPr><w:tcW w:w="${colWidths[idx] || 3000}" w:type="dxa"/></w:tcPr>
          ${makeDocxParagraph(cell, { size: 12, bold: idx === 0, center: idx === 0 })}
        </w:tc>`).join("")}
    </w:tr>`).join("");

  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="9500" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/>
      </w:tblBorders>
    </w:tblPr>
    <w:tr>${headerCells}</w:tr>
    ${bodyRows}
  </w:tbl><w:p/>`;
}

// Built-in zero-dependency STORE ZIP builder fallback so .docx export works even without CDN internet access
function buildFallbackZipBlob(filesMap) {
  const enc = new TextEncoder();
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[n] = c;
  }
  const crc32 = (bytes) => {
    let crc = 0 ^ (-1);
    for (let i = 0; i < bytes.length; i++) crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[i]) & 0xFF];
    return (crc ^ (-1)) >>> 0;
  };

  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const [name, content] of Object.entries(filesMap)) {
    const nameBytes = enc.encode(name);
    const dataBytes = enc.encode(content);
    const crc = crc32(dataBytes);
    const size = dataBytes.length;

    const lfh = new Uint8Array(30 + nameBytes.length);
    const dv = new DataView(lfh.buffer);
    dv.setUint32(0, 0x04034b50, true);
    dv.setUint16(4, 20, true);
    dv.setUint16(6, 0x0800, true); // UTF-8 flag
    dv.setUint16(8, 0, true); // STORE
    dv.setUint32(14, crc, true);
    dv.setUint32(18, size, true);
    dv.setUint32(22, size, true);
    dv.setUint16(26, nameBytes.length, true);
    lfh.set(nameBytes, 30);

    const cdh = new Uint8Array(46 + nameBytes.length);
    const cdv = new DataView(cdh.buffer);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0x0800, true);
    cdv.setUint16(10, 0, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, size, true);
    cdv.setUint32(24, size, true);
    cdv.setUint16(28, nameBytes.length, true);
    cdv.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);

    localParts.push(lfh, dataBytes);
    centralParts.push(cdh);
    offset += lfh.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const edv = new DataView(eocd.buffer);
  edv.setUint32(0, 0x06054b50, true);
  edv.setUint16(8, centralParts.length, true);
  edv.setUint16(10, centralParts.length, true);
  edv.setUint32(12, centralSize, true);
  edv.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, eocd], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  });
}

async function generateRealDocx(filename, innerBodyXml) {
  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math">
  <w:body>
    ${stripInvalidXmlChars(innerBodyXml)}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1417"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  try {
    if (typeof JSZip !== "undefined") {
      const zip = new JSZip();
      zip.file("[Content_Types].xml", contentTypesXml);
      zip.folder("_rels").file(".rels", relsXml);
      zip.folder("word").file("document.xml", documentXml);
      const blob = await zip.generateAsync({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      });
      downloadBlob(filename, blob);
      return;
    }
  } catch (e) {
    console.warn("JSZip fallback triggered:", e);
  }

  const fallbackBlob = buildFallbackZipBlob({
    "[Content_Types].xml": contentTypesXml,
    "_rels/.rels": relsXml,
    "word/document.xml": documentXml
  });
  downloadBlob(filename, fallbackBlob);
}

async function exportLessonDocx() {
  const lesson = getLesson();
  const showVi = planDisplayMode === "bilingual" || planDisplayMode === "vi";
  const showEn = planDisplayMode === "bilingual" || planDisplayMode === "en";
  let xml = "";

  xml += makeDocxParagraph(planDisplayMode === "en" ? "Date of preparation: .../.../2026   |   Date of teaching: .../.../2026" : "Ngày soạn: .../.../2026   |   Ngày dạy: .../.../2026", { italic: true, size: 12 });
  if (showVi) xml += makeDocxParagraph(lesson.titleVi, { bold: true, size: 15, color: "0B1C48", center: true });
  if (showEn) xml += makeDocxParagraph(lesson.titleEn, { bold: true, italic: showVi, size: showVi ? 13 : 15, color: "1E3A8A", center: true });
  xml += makeDocxParagraph(planDisplayMode === "en" ? `(${lesson.periods} periods)` : `(${lesson.periods} tiết)`, { italic: true, size: 12, center: true });

  // I. MỤC TIÊU
  xml += makeDocxParagraph(planDisplayMode === "en" ? "I. LEARNING OBJECTIVES" : "I. MỤC TIÊU / LEARNING OBJECTIVES", { bold: true, size: 13, color: "0B1C48" });
  if (showVi) {
    xml += makeDocxParagraph("1. Kiến thức:", { bold: true });
    (lesson.knowledgeVi || []).forEach(item => { xml += makeDocxParagraph("• " + item); });
    xml += makeDocxParagraph("2. Năng lực:", { bold: true });
    xml += makeDocxParagraph("- Năng lực chung:", { bold: true, italic: true });
    (lesson.competenciesGeneralVi || []).forEach(item => { xml += makeDocxParagraph("  + " + item); });
    xml += makeDocxParagraph("- Năng lực toán học:", { bold: true, italic: true });
    (lesson.competenciesMathVi || []).forEach(item => { xml += makeDocxParagraph("  + " + item); });
    xml += makeDocxParagraph(`- Năng lực số (${lesson.selectedCompetencies.join(", ")}): ${lesson.digitalIntegration}`);
    xml += makeDocxParagraph("3. Phẩm chất:", { bold: true });
    (lesson.qualitiesVi || []).forEach(item => { xml += makeDocxParagraph("• " + item); });
  }
  if (showEn) {
    xml += makeDocxParagraph("1. Knowledge (English):", { bold: true, color: "1E3A8A" });
    (lesson.knowledgeEn || []).forEach(item => { xml += makeDocxParagraph("• " + item, { italic: showVi }); });
    xml += makeDocxParagraph("2. Competencies (General, Mathematical & Digital):", { bold: true, color: "1E3A8A" });
    (lesson.competenciesGeneralEn || []).forEach(item => { xml += makeDocxParagraph("  + " + item, { italic: showVi }); });
    (lesson.competenciesMathEn || []).forEach(item => { xml += makeDocxParagraph("  + " + item, { italic: showVi }); });
    xml += makeDocxParagraph("3. Qualities & Attitudes:", { bold: true, color: "1E3A8A" });
    (lesson.qualitiesEn || []).forEach(item => { xml += makeDocxParagraph("• " + item, { italic: showVi }); });
  }

  // II. THIẾT BỊ DẠY HỌC
  xml += makeDocxParagraph(planDisplayMode === "en" ? "II. TEACHING AIDS AND LEARNING MATERIALS" : "II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU / TEACHING AIDS", { bold: true, size: 13, color: "0B1C48" });
  if (showVi) xml += makeDocxParagraph(lesson.equipmentVi);
  if (showEn) xml += makeDocxParagraph(lesson.equipmentEn, { italic: showVi, color: "1E3A8A" });

  // III. TIẾN TRÌNH DẠY HỌC
  xml += makeDocxParagraph(planDisplayMode === "en" ? "III. TEACHING PROCEDURE" : "III. TIẾN TRÌNH DẠY HỌC / TEACHING PROCEDURE", { bold: true, size: 13, color: "0B1C48" });

  lesson.activities.forEach(act => {
    if (showVi) xml += makeDocxParagraph(act.headerVi, { bold: true, size: 13, color: "0B1C48" });
    if (showEn) xml += makeDocxParagraph(act.headerEn, { bold: true, italic: showVi, size: 12, color: "1E3A8A" });
    if (showVi) xml += makeDocxParagraph(act.subTitleVi, { bold: true });
    if (showEn) xml += makeDocxParagraph(act.subTitleEn, { bold: true, italic: showVi });

    if (showVi) xml += makeDocxParagraph("a) Mục tiêu: " + act.goalVi);
    if (showEn) xml += makeDocxParagraph("a) Objective: " + (act.goalEn || act.goalVi), { italic: showVi });

    if (showVi) xml += makeDocxParagraph("b) Nội dung: " + act.contentVi);
    if (showEn) xml += makeDocxParagraph("b) Content: " + (act.contentEn || act.contentVi), { italic: showVi });

    if (showVi) xml += makeDocxParagraph("Câu hỏi phát triển tư duy: " + act.thinkQuestionVi, { italic: true });
    if (showEn) xml += makeDocxParagraph("Critical Thinking Question: " + (act.thinkQuestionEn || act.thinkQuestionVi), { italic: true });

    xml += makeDocxParagraph("Mathematical Statement (English): " + act.englishStatement, { bold: true, color: "1E3A8A" });

    if (showVi) xml += makeDocxParagraph("c) Sản phẩm: " + act.productVi);
    if (showEn) xml += makeDocxParagraph("c) Expected Output: " + (act.productEn || act.productVi), { italic: showVi });

    xml += makeDocxParagraph(planDisplayMode === "en" ? "d) Classroom Procedure:" : "d) Tổ chức thực hiện:", { bold: true });

    const tableHeaders = planDisplayMode === "en"
      ? ["Time", "Teacher's Activities", "Students' Activities"]
      : ["Thời gian", "Hoạt động của giáo viên (GV)", "Hoạt động của học sinh (HS)"];

    const tableRows = act.steps.map(st => {
      const gvCell = [showVi ? st.gv : "", showEn ? (st.gvEn || st.gv) : ""].filter(Boolean).join("\n");
      const hsCell = [showVi ? st.hs : "", showEn ? (st.hsEn || st.hs) : ""].filter(Boolean).join("\n");
      return [st.time, gvCell, hsCell];
    });

    xml += makeDocxTable(tableHeaders, tableRows, [1200, 4300, 4000]);
  });

  // Homework
  xml += makeDocxParagraph(planDisplayMode === "en" ? "* HOMEWORK" : "* HƯỚNG DẪN VỀ NHÀ / HOMEWORK", { bold: true, color: "0B1C48" });
  if (showVi && lesson.homeworkVi) xml += makeDocxParagraph(lesson.homeworkVi);
  if (showEn && lesson.homeworkEn) xml += makeDocxParagraph(lesson.homeworkEn, { italic: showVi });

  const suffix = planDisplayMode === "en" ? "english" : planDisplayMode === "vi" ? "tieng-viet" : "song-ngu";
  await generateRealDocx(`${lesson.id}-giao-an-${suffix}.docx`, xml);
}

async function exportWorksheetDocx() {
  const lesson = getLesson();
  let xml = makeDocxParagraph(`PHIẾU HỌC TẬP & TRẮC NGHIỆM SONG NGỮ: ${lesson.titleVi}`, { bold: true, size: 14, color: "0B1C48", center: true });
  xml += makeDocxParagraph(lesson.titleEn, { italic: true, size: 13, color: "1E3A8A", center: true });

  lesson.questions.forEach((q, i) => {
    const opts = getQuestionOptions(q);
    xml += makeDocxParagraph(`Câu ${i + 1}: ${q.vi}`, { bold: true });
    if (q.en) xml += makeDocxParagraph(`Question ${i + 1}: ${q.en}`, { italic: true, color: "1E3A8A" });
    opts.forEach((o, j) => {
      const letter = String.fromCharCode(65 + j);
      xml += makeDocxParagraph(`   ${letter}. ${o.vi}${o.en ? `  /  (${o.en})` : ""}`);
    });
  });

  await generateRealDocx(`${lesson.id}-phieu-hoc-tap-song-ngu.docx`, xml);
}

async function exportVocabDocx() {
  const lesson = getLesson();
  let xml = makeDocxParagraph(`TỪ VỰNG TOÁN TIẾNG ANH: ${lesson.titleEn}`, { bold: true, size: 14, color: "0B1C48", center: true });
  const rows = lesson.vocab.map(v => [v.term, v.ipa, v.pos, v.meaning, v.example]);
  xml += makeDocxTable(["Thuật ngữ (Term)", "IPA", "Loại từ", "Nghĩa tiếng Việt", "Câu ví dụ (Example)"], rows, [2000, 1800, 900, 2000, 2800]);
  await generateRealDocx(`${lesson.id}-tu-vung-toan.docx`, xml);
}

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob(["\ufeff" + content], { type: mimeType + ";charset=utf-8" });
  downloadBlob(filename, blob);
}

function exportVocabHTML() {
  const lesson = getLesson();
  const rows = lesson.vocab.map(v => `
    <tr>
      <td><button onclick="speechSynthesis.speak(new SpeechSynthesisUtterance('${v.term.replace(/'/g, "\\'")}'))">&#128266; ${v.term}</button></td>
      <td style="color:#be123c;font-family:monospace">${v.ipa}</td>
      <td>${v.pos}</td>
      <td>${v.meaning}</td>
      <td>${v.example} <button onclick="speechSynthesis.speak(new SpeechSynthesisUtterance('${v.example.replace(/'/g, "\\'")}'))">&#9654;</button></td>
    </tr>
  `).join("");
  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Từ vựng: ${lesson.titleEn}</title><style>body{font-family:sans-serif;padding:20px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #cbd5e1;padding:10px}th{background:#0b1c48;color:#fff}</style></head><body><h2>${lesson.titleEn} – ${lesson.titleVi}</h2><table><thead><tr><th>Thuật ngữ</th><th>IPA</th><th>Loại từ</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
  downloadTextFile(`${lesson.id}-tu-vung-phat-am.html`, html, "\\text/html");
}

function escapeForExportedHtmlScript(str) {
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

function fallbackFormatTex(tex) {
  let t = String(tex || "");
  t = t.replace(/\\overrightarrow\{([^}]+)\}/g, '<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;vertical-align:middle;margin:0 1px"><span style="font-size:0.75em;line-height:0.6">&rarr;</span><span>$1</span></span>');
  t = t.replace(/\\widehat\{([^}]+)\}/g, '<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;vertical-align:middle;margin:0 1px"><span style="font-size:0.75em;line-height:0.6">^</span><span>$1</span></span>');
  t = t.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '<sup>$1</sup>&frasl;<sub>$2</sub>');
  t = t.replace(/\\sqrt\{([^}]+)\}/g, '&radic;($1)');
  t = t.replace(/\\text\{([^}]+)\}/g, '<span style="font-style:normal">$1</span>');
  t = t.replace(/\\ne(?![a-zA-Z])/g, '&\\ne;');
  t = t.replace(/\\le(?![a-zA-Z])/g, '&\\le;');
  t = t.replace(/\\ge(?![a-zA-Z])/g, '&\\ge;');
  t = t.replace(/\\pm(?![a-zA-Z])/g, '&plusmn;');
  t = t.replace(/\\cdot(?![a-zA-Z])/g, '&middot;');
  t = t.replace(/\\times(?![a-zA-Z])/g, '&\\times;');
  t = t.replace(/\\in(?![a-zA-Z])/g, '&isin;');
  t = t.replace(/\\triangle(?![a-zA-Z])/g, '&\\Delta;');
  t = t.replace(/\\circ(?![a-zA-Z])/g, '&deg;');
  t = t.replace(/\\Leftrightarrow(?![a-zA-Z])/g, '&hArr;');
  t = t.replace(/\\Rightarrow(?![a-zA-Z])/g, '&rArr;');
  t = t.replace(/\\perp(?![a-zA-Z])/g, '&\\perp;');
  t = t.replace(/\\equiv(?![a-zA-Z])/g, '&equiv;');
  t = t.replace(/\\dots(?![a-zA-Z])/g, '...');
  t = t.replace(/\\left|\\right/g, '');
  t = t.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([0-9a-zA-Z])/g, '<sub>$1</sub>');
  t = t.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/\^([0-9a-zA-Z])/g, '<sup>$1</sup>');
  t = t.replace(/[{}]/g, '');
  return t;
}

function renderSlideMathString(rawHtml) {
  let out = String(rawHtml || "");
  const renderExpr = (tex, isDisplay) => {
    if (typeof katex !== "undefined") {
      try {
        return katex.renderToString(tex, { displayMode: isDisplay, throwOnError: true });
      } catch (_) {}
    }
    const fb = fallbackFormatTex(tex);
    return isDisplay ? `<div style="margin:6px 0">${fb}</div>` : fb;
  };
  out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => renderExpr(tex, true));
  out = out.replace(/\$([^$]+?)\$/g, (_, tex) => renderExpr(tex, false));
  return out;
}

function exportVideoHTML() {
  const lesson = getLesson();
  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Video tình huống: ${lesson.titleEn}</title><style>body{font-family:sans-serif;background:#133115;color:#fff;padding:40px;\\text-align:center}.box{background:#fff;color:#0f172a;padding:24px;border-radius:16px;max-width:700px;margin:20px auto;border:4px solid #2563eb}button{padding:12px 24px;font-size:16px;font-weight:bold;background:#f59e0b;border:none;border-radius:8px;cursor:pointer}</style></head><body><h1>${lesson.videoTitleEn}</h1><div class="box"><p><strong>${lesson.videoDialogueEn}</strong></p><p><em>${lesson.videoDialogueVi}</em></p></div><button onclick="speechSynthesis.speak(new SpeechSynthesisUtterance(\`${lesson.videoDialogueEn}\`))">&#9654; Phát giọng đọc chuẩn</button></body></html>`;
  downloadTextFile(`${lesson.id}-video-tinh-huong.html`, html, "\\text/html");
}

function renderMath() {
  if (typeof renderMathInElement === "function") {
    renderMathInElement(document.body, {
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


// ==================== HỆ THỐNG GIAO BÀI TẬP SONG NGỮ (12 MC + 2 TF x 4 Ý + 4 TRẢ LỜI NGẮN) ====================

function exportSlidesHTML() {
  const lesson = getLesson();
  if (!slidesData || !slidesData.length) buildSlides();
  const assetBase = new URL("assets/", window.location.href).href;
  const deckJson = JSON.stringify(slidesDataForExport()).replace(/<\/script/gi, "<\\/script").split("assets/bai11-").join(assetBase + "bai11-");
  const titleStr = `${lesson.titleVi} — ${lesson.titleEn}`;
  const slideHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${titleStr}</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"><\/script>
  <style>
    body { font-family: 'Inter', system-ui, sans-serif; background: linear-gradient(135deg, #f0f9ff 0%, #eff6ff 50%, #fefce8 100%); min-height: 100vh; }
    .katex { font-size: 1.2em !important; }
  </style>
</head>
<body class="p-4 md:p-8 flex flex-col justify-between">
  <div class="max-w-5xl w-full mx-auto bg-white/95 rounded-2xl shadow-xl border-2 border-sky-200 p-6 md:p-8 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3">
      <span id="counter" class="bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full">Slide 1</span>
      <span id="tag" class="bg-blue-950 text-amber-300 text-xs font-bold px-3 py-1 rounded-full"></span>
      <button onclick="document.documentElement.requestFullscreen?.()" class="bg-slate-100 hover:bg-amber-100 text-slate-900 border border-slate-300 text-xs font-bold px-3 py-1 rounded-lg">&#9974; Fullscreen</button>
    </div>
    <div>
      <h1 id="title" class="text-xl md:text-2xl font-extrabold text-blue-950"></h1>
      <p id="subtitle" class="hidden text-xs md:text-sm font-semibold text-indigo-700 italic mt-0.5"></p>
    </div>
    <div id="body" class="space-y-3"></div>
    <div id="sol-box" class="hidden bg-emerald-50 border-2 border-emerald-400 rounded-xl p-4 space-y-1"></div>
    <div class="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-200">
      <button onclick="go(-1)" class="bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg text-xs font-bold">&larr; Trước / Prev</button>
      <div class="flex items-center gap-2">
        <button id="sol-btn" onclick="toggleSol()" class="hidden bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-bold">&#128161; Lời giải</button>
        <button onclick="speakEn()" class="bg-sky-600 text-white px-4 py-2 rounded-lg text-xs font-bold">&#128266; Listen EN</button>
      </div>
      <button onclick="go(1)" class="bg-amber-400 hover:bg-amber-500 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold">Tiếp / Next &rarr;</button>
    </div>
  </div>
  <script>
    const SLIDES = ${deckJson};
    let idx = 0;
    function render() {
      const s = SLIDES[idx];
      document.getElementById('counter').textContent = 'Slide ' + (idx + 1) + ' / ' + SLIDES.length;
      document.getElementById('tag').textContent = s.tag || '';
      document.getElementById('title').textContent = s.title || '';
      const subEl = document.getElementById('subtitle');
      if (s.subtitle && s.subtitle.trim()) { subEl.textContent = s.subtitle; subEl.classList.remove('hidden'); } else { subEl.textContent = ''; subEl.classList.add('hidden'); }
      document.getElementById('body').innerHTML = s.body || '';
      const solBox = document.getElementById('sol-box');
      const solBtn = document.getElementById('sol-btn');
      solBox.classList.add('hidden');
      if (s.solution && s.solution.trim()) {
        solBox.innerHTML = s.solution;
        solBtn.classList.remove('hidden');
      } else {
        solBtn.classList.add('hidden');
      }
      if (window.renderMathInElement) {
        renderMathInElement(document.body, { delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}], throwOnError: false });
      }
    }
    function go(d) { idx = (idx + d + SLIDES.length) % SLIDES.length; render(); }
    function toggleSol() { document.getElementById('sol-box').classList.toggle('hidden'); }
    function speakEn() {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(SLIDES[idx].speakEn || SLIDES[idx].enSpeak || SLIDES[idx].subtitle || '');
      u.lang = 'en-US';
      u.rate = 0.76;
      window.speechSynthesis.speak(u);
    }
    document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    window.addEventListener('DOMContentLoaded', render);
  <\/script>
</body>
</html>`;
  downloadBlob(`${lesson.id}-trinh-chieu-song-ngu.html`, new Blob([slideHtml], { type: "text/html;charset=utf-8" }));
  showToast("Đã xuất tệp trình chiếu HTML song ngữ!");
}

