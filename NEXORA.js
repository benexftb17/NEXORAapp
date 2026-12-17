"use strict";

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const schoolData = {
  "التعليم الثانوي": [
    "السنة الأولى ثانوي",
    "السنة الثانية ثانوي",
    "السنة الثالثة ثانوي"
  ],
  "البكالوريا": [
    "مراجعة البكالوريا"
  ]
};

const branches = {
  first: [
    "جذع مشترك علوم وتكنولوجيا",
    "جذع مشترك آداب"
  ],
  advanced: [
    "علوم تجريبية",
    "رياضيات",
    "تقني رياضي",
    "تسيير واقتصاد",
    "آداب وفلسفة",
    "لغات أجنبية"
  ]
};

const subjectStyles = {
  "اللغة العربية": ["ع", "#C18BFF"],
  "الرياضيات": ["∑", "#69A5FF"],
  "الفيزياء": ["Φ", "#50DDB4"],
  "علوم الطبيعة": ["Bio", "#F18DBB"],
  "النشاط العلمي": ["Sc", "#50DDB4"],
  "اللغة الفرنسية": ["FR", "#FFD16D"],
  "اللغة الإنجليزية": ["EN", "#65D6E8"],
  "التاريخ والجغرافيا": ["HG", "#E8A56C"],
  "التربية الإسلامية": ["إس", "#78D6A0"],
  "التربية المدنية": ["مد", "#A9B5FF"],
  "الإعلام الآلي": ["IT", "#6ED8E8"],
  "التكنولوجيا": ["Tc", "#A6B5C9"],
  "الفلسفة": ["فل", "#D29BFF"],
  "الاقتصاد": ["Ec", "#65D6A8"],
  "المحاسبة": ["مح", "#F0B66D"],
  "القانون": ["قا", "#9FAEFF"],
  "التسيير": ["تس", "#69CDBB"],
  "التربية البدنية": ["SP", "#FF9D78"],
  "التربية الفنية": ["فن", "#F18DBB"],
  "الأمازيغية": ["ⵣ", "#E6B86B"],
  "اللغة الأجنبية الثالثة": ["L3", "#80C8FF"]
};

const subjectData = {
  firstScience: [
    "اللغة العربية", "الرياضيات", "الفيزياء", "علوم الطبيعة",
    "اللغة الفرنسية", "اللغة الإنجليزية", "التاريخ والجغرافيا", "التربية الإسلامية",
    "الإعلام الآلي", "التكنولوجيا", "التربية البدنية"
  ],
  firstLiterature: [
    "اللغة العربية", "الرياضيات", "اللغة الفرنسية", "اللغة الإنجليزية",
    "علوم الطبيعة", "الفيزياء", "التاريخ والجغرافيا", "التربية الإسلامية",
    "الإعلام الآلي", "التربية البدنية"
  ],
  science: [
    "اللغة العربية", "الرياضيات", "الفيزياء", "علوم الطبيعة",
    "اللغة الفرنسية", "اللغة الإنجليزية", "التاريخ والجغرافيا", "التربية الإسلامية",
    "الفلسفة", "التربية البدنية"
  ],
  maths: [
    "اللغة العربية", "الرياضيات", "الفيزياء", "علوم الطبيعة",
    "اللغة الفرنسية", "اللغة الإنجليزية", "التاريخ والجغرافيا", "التربية الإسلامية",
    "الفلسفة", "التربية البدنية"
  ],
  technical: [
    "اللغة العربية", "الرياضيات", "الفيزياء", "التكنولوجيا",
    "اللغة الفرنسية", "اللغة الإنجليزية", "التاريخ والجغرافيا", "التربية الإسلامية",
    "الفلسفة", "التربية البدنية"
  ],
  management: [
    "اللغة العربية", "الرياضيات", "الاقتصاد", "المحاسبة",
    "التسيير", "القانون", "اللغة الفرنسية", "اللغة الإنجليزية",
    "التاريخ والجغرافيا", "التربية الإسلامية", "الفلسفة"
  ],
  literature: [
    "اللغة العربية", "الفلسفة", "التاريخ والجغرافيا", "اللغة الفرنسية",
    "اللغة الإنجليزية", "الرياضيات", "التربية الإسلامية"
  ],
  languages: [
    "اللغة العربية", "اللغة الفرنسية", "اللغة الإنجليزية", "اللغة الأجنبية الثالثة",
    "الفلسفة", "التاريخ والجغرافيا", "الرياضيات", "التربية الإسلامية"
  ]
};

const FILE_KEYS = {
  years: {
    "السنة الأولى ثانوي": "year1",
    "السنة الثانية ثانوي": "year2",
    "السنة الثالثة ثانوي": "year3",
    "مراجعة البكالوريا": "year3"
  },
  branches: {
    "جذع مشترك علوم وتكنولوجيا": "common-science",
    "جذع مشترك آداب": "common-arts",
    "علوم تجريبية": "exp-science",
    "رياضيات": "math-branch",
    "تقني رياضي": "tech-math",
    "تسيير واقتصاد": "management-eco",
    "آداب وفلسفة": "literature-philo",
    "لغات أجنبية": "languages"
  },
  terms: {
    "الفصل الأول": "term1",
    "الفصل الثاني": "term2",
    "الفصل الثالث": "term3"
  },
  subjects: {
    "اللغة العربية": "arabic",
    "الرياضيات": "math",
    "الفيزياء": "physics",
    "علوم الطبيعة": "science",
    "النشاط العلمي": "science-activity",
    "اللغة الفرنسية": "french",
    "اللغة الإنجليزية": "english",
    "التاريخ والجغرافيا": "history-geo",
    "التربية الإسلامية": "islamic",
    "التربية المدنية": "civics",
    "الإعلام الآلي": "computer",
    "التكنولوجيا": "technology",
    "الفلسفة": "philosophy",
    "الاقتصاد": "economics",
    "المحاسبة": "accounting",
    "القانون": "law",
    "التسيير": "management",
    "التربية البدنية": "sport",
    "التربية الفنية": "arts",
    "الأمازيغية": "amazigh",
    "اللغة الأجنبية الثالثة": "third-language"
  }
};

// ملفات ZIP التي يقرأ منها الموقع الدروس (توضع بجانب index.html).
const LESSON_ZIPS = ["lessons.zip"];
const LESSON_TYPES = ["lessons", "summaries", "exercises", "tests"];
let lessonIndexPromise = null;
const lessonBlobUrls = new Map();

function ensureJsZipLoaded() {
  if (typeof window.JSZip !== "undefined") return Promise.resolve(window.JSZip);
  if (window.__nexoraJsZipScriptPromise) return window.__nexoraJsZipScriptPromise;
  window.__nexoraJsZipScriptPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js";
    script.async = true;
    script.onload = () => resolve(window.JSZip || null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
  return window.__nexoraJsZipScriptPromise;
}

function parseLessonFileName(fileName) {
  let base = fileName.replace(/\.pdf$/i, "").replace(/_/g, " ").replace(/\s*NEXORA\s*$/i, "").trim();
  let m = base.match(/^[^\d\-–]*?\s*(\d{1,3})\s*[-–:.]\s*(.+)$/) || base.match(/^[^\d]*?(\d{1,3})\s+(.+)$/);
  if (m) return { num: parseInt(m[1], 10), title: m[2].trim() };
  m = base.match(/(\d{1,3})/);
  return { num: m ? parseInt(m[1], 10) : 0, title: base };
}

function loadLessonIndex() {
  if (lessonIndexPromise) return lessonIndexPromise;
  lessonIndexPromise = (async () => {
    const JSZipLib = await ensureJsZipLoaded();
    if (!JSZipLib) throw new Error("jszip");
    const yearKeys = Object.values(FILE_KEYS.years);
    const items = [];
    for (const zipName of LESSON_ZIPS) {
      const resp = await fetch("./" + encodeURIComponent(zipName), { cache: "no-cache" });
      if (!resp.ok) continue;
      const zip = await JSZipLib.loadAsync(await resp.arrayBuffer());
      Object.values(zip.files).forEach((entry) => {
        if (entry.dir || !entry.name.toLowerCase().endsWith(".pdf")) return;
        const cleanName = entry.name.replace(/\\/g, "/");
        const parts = cleanName.split("/").filter((p) => p && p !== "__MACOSX");
        const idx = parts.findIndex((p) => yearKeys.includes(p));
        if (idx < 0 || parts.length - idx !== 6) return;
        const [year, branch, term, subject, type, fileName] = parts.slice(idx);
        if (!LESSON_TYPES.includes(type)) return;
        const { num, title } = parseLessonFileName(fileName);
        items.push({ year, branch, term, subject, type, num, title, entry });
      });
    }
    items.sort((a, b) => a.num - b.num || a.title.localeCompare(b.title, "ar"));
    return items;
  })().catch((err) => {
    lessonIndexPromise = null;
    throw err;
  });
  return lessonIndexPromise;
}

async function getSubjectFiles(subject, type) {
  const key = [
    FILE_KEYS.years[currentYear],
    FILE_KEYS.branches[currentBranch],
    FILE_KEYS.terms[currentTerm],
    FILE_KEYS.subjects[subject]
  ];
  if (key.some((k) => !k)) return [];
  const list = await loadLessonIndex();
  const exact = list.filter((f) => f.year === key[0] && f.branch === key[1] && f.term === key[2] && f.subject === key[3] && f.type === type);
  if (exact.length > 0) return exact;
  if (type === "summaries") {
    return list.filter((f) => f.year === key[0] && f.branch === key[1] && f.term === key[2] && f.subject === key[3] && f.type === "lessons");
  }
  return [];
}

let currentLevel = "";
let currentYear = "";
let currentBranch = "";
let currentTerm = "";

function readStorageArray(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function switchTab(tabName) {
  document.querySelectorAll(".app-tab").forEach((tab) => {
    tab.classList.remove("active");
  });

  const targetTab = document.getElementById("tab-" + tabName);
  if (targetTab) targetTab.classList.add("active");

  document.querySelectorAll(".dock-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.tab === tabName);
  });

  if (tabName === "study") {
    resetStudyViews();
  } else if (tabName === "home") {
    updateHomeStats();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.switchTab = switchTab;

const studyViewsList = [
  "levelsView", "yearsView", "branchView", "termsView", "subjectsView", "lessonView"
];

function hideAllStudyViews() {
  studyViewsList.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  });
}

function updateStudyBreadcrumb(text, backAction) {
  const navHeader = document.getElementById("studyNavHeader");
  const breadcrumb = document.getElementById("studyBreadcrumb");
  const backBtn = document.getElementById("studyBackBtn");

  if (!navHeader || !breadcrumb || !backBtn) return;

  if (!text) {
    navHeader.hidden = true;
    return;
  }

  navHeader.hidden = false;
  breadcrumb.textContent = text;
  backBtn.onclick = backAction;
}

function resetStudyViews() {
  currentLevel = "";
  currentYear = "";
  currentBranch = "";
  currentTerm = "";

  hideAllStudyViews();
  const levelsView = document.getElementById("levelsView");
  if (levelsView) levelsView.hidden = false;
  updateStudyBreadcrumb("", null);
}

function showStudyView(viewId, breadcrumbText, backAction) {
  hideAllStudyViews();
  const view = document.getElementById(viewId);
  if (view) view.hidden = false;
  updateStudyBreadcrumb(breadcrumbText, backAction);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectLevel(level) {
  if (!schoolData[level]) return;

  currentLevel = level;
  currentYear = "";
  currentBranch = "";
  currentTerm = "";

  const yearsGrid = document.getElementById("yearsGrid");
  const yearsTitle = document.getElementById("yearsTitle");
  if (!yearsGrid || !yearsTitle) return;

  yearsGrid.innerHTML = "";
  yearsTitle.textContent = "اختر السنة - " + level;

  schoolData[level].forEach((year, idx) => {
    const button = document.createElement("button");
    button.className = "app-card glass-panel";
    button.style.setProperty("--accent", "#60a5fa");
    button.innerHTML = `
      <span class="card-icon" style="color:#60a5fa;">${idx + 1}</span>
      <div class="card-info">
        <h3>${year}</h3>
        <p>اكتشف الفصول والمواد الدراسية</p>
      </div>
      <span class="card-arrow">←</span>
    `;
    button.onclick = () => selectYear(year);
    yearsGrid.appendChild(button);
  });

  showStudyView("yearsView", level, resetStudyViews);
}
window.selectLevel = selectLevel;

function selectYear(year) {
  currentYear = year;
  currentBranch = "";

  if (currentLevel === "التعليم الثانوي" && year === "السنة الأولى ثانوي") {
    showBranches(branches.first);
    return;
  }

  if (currentLevel === "التعليم الثانوي" || currentLevel === "البكالوريا") {
    showBranches(branches.advanced);
    return;
  }

  showTerms();
}

function showBranches(list) {
  const grid = document.getElementById("branchesGrid");
  const title = document.getElementById("branchesTitle");
  if (!grid || !title) return;

  grid.innerHTML = "";
  title.textContent = "اختر شعبتك الدراسية";

  list.forEach((branch) => {
    const button = document.createElement("button");
    button.className = "app-card glass-panel";
    button.style.setProperty("--accent", "#a78bfa");
    button.innerHTML = `
      <span class="card-icon" style="color:#a78bfa;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
      </span>
      <div class="card-info">
        <h3>${branch}</h3>
        <p>عرض المواد المقررة للشعبة</p>
      </div>
      <span class="card-arrow">←</span>
    `;
    button.onclick = () => {
      currentBranch = branch;
      showTerms();
    };
    grid.appendChild(button);
  });

  showStudyView(
    "branchView",
    `${currentLevel} • ${currentYear}`,
    () => selectLevel(currentLevel)
  );
}

function showTerms() {
  const grid = document.getElementById("termsGrid");
  const title = document.getElementById("termsTitle");
  if (!grid || !title) return;

  grid.innerHTML = "";
  title.textContent = "فصول " + currentYear;

  const termMeta = [
    { name: "الفصل الأول", num: "01", color: "#34d399" },
    { name: "الفصل الثاني", num: "02", color: "#60a5fa" },
    { name: "الفصل الثالث", num: "03", color: "#fb923c" }
  ];

  termMeta.forEach((term) => {
    const button = document.createElement("button");
    button.className = "app-card glass-panel";
    button.style.setProperty("--accent", term.color);
    button.innerHTML = `
      <span class="card-icon" style="color:${term.color};">${term.num}</span>
      <div class="card-info">
        <h3>${term.name}</h3>
        <p>الدروس، الملخصات، والتمارين</p>
      </div>
      <span class="card-arrow">←</span>
    `;
    button.onclick = () => {
      currentTerm = term.name;
      showSubjects();
    };
    grid.appendChild(button);
  });

  const backAction = currentBranch
    ? () => showBranches(currentYear === "السنة الأولى ثانوي" ? branches.first : branches.advanced)
    : () => selectLevel(currentLevel);

  showStudyView(
    "termsView",
    currentBranch ? `${currentYear} • ${currentBranch}` : currentYear,
    backAction
  );
}

function getSubjects() {
  if (currentLevel === "البكالوريا") {
    return getBranchSubjects();
  }

  if (currentYear === "السنة الأولى ثانوي") {
    return currentBranch === "جذع مشترك آداب"
      ? subjectData.firstLiterature
      : subjectData.firstScience;
  }

  return getBranchSubjects();
}

function getBranchSubjects() {
  const map = {
    "علوم تجريبية": subjectData.science,
    "رياضيات": subjectData.maths,
    "تقني رياضي": subjectData.technical,
    "تسيير واقتصاد": subjectData.management,
    "آداب وفلسفة": subjectData.literature,
    "لغات أجنبية": subjectData.languages
  };
  return map[currentBranch] || subjectData.science;
}

function showSubjects() {
  const grid = document.getElementById("subjectsGrid");
  const title = document.getElementById("subjectsTitle");
  if (!grid || !title) return;

  grid.innerHTML = "";
  title.textContent = `${currentYear} - ${currentTerm}`;

  getSubjects().forEach((subject) => {
    const [symbol, color] = subjectStyles[subject] || ["م", "#A78BFA"];
    const button = document.createElement("button");
    button.className = "app-card glass-panel";
    button.style.setProperty("--accent", color);
    button.innerHTML = `
      <span class="card-icon" style="color:${color};font-size:1.1rem;">${symbol}</span>
      <div class="card-info">
        <h3>${subject}</h3>
        <p>الدروس والملخصات والتمارين</p>
      </div>
      <span class="card-arrow">←</span>
    `;
    button.onclick = () => showLessonPage(subject);
    grid.appendChild(button);
  });

  showStudyView("subjectsView", `${currentYear} • ${currentTerm}`, showTerms);
}

function showLessonPage(subject) {
  const lessonView = document.getElementById("lessonView");
  if (!lessonView) return;

  const [symbol, color] = subjectStyles[subject] || ["م", "#A78BFA"];

  lessonView.innerHTML = `
    <div class="glass-panel" style="border-radius:24px;padding:20px;margin-bottom:18px;border-right:4px solid ${color};">
      <div style="display:inline-grid;place-items:center;width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,0.08);color:${color};font-weight:800;font-size:1.2rem;margin-bottom:8px;">${symbol}</div>
      <span class="section-label">المادة الدراسية</span>
      <h2 style="font-size:1.35rem;font-weight:800;margin-bottom:4px;">${subject}</h2>
      <p style="font-size:0.85rem;color:var(--text-muted);">
        ${currentYear}${currentBranch ? " • " + currentBranch : ""} • ${currentTerm}
      </p>
    </div>

    <div class="cards-grid">
      <button class="app-card glass-panel lesson-option" style="--accent:#a78bfa;" data-type="lessons">
        <span class="card-icon" style="color:#a78bfa;">01</span>
        <div class="card-info">
          <h3>الدروس</h3>
          <p>تصفح الدروس المقررة والمرفقات</p>
        </div>
        <span class="card-arrow">←</span>
      </button>

      <button class="app-card glass-panel lesson-option" style="--accent:#60a5fa;" data-type="summaries">
        <span class="card-icon" style="color:#60a5fa;">02</span>
        <div class="card-info">
          <h3>الملخصات</h3>
          <p>ملخصات مركزة للمراجعة السريعة</p>
        </div>
        <span class="card-arrow">←</span>
      </button>

      <button class="app-card glass-panel lesson-option" style="--accent:#34d399;" data-type="exercises">
        <span class="card-icon" style="color:#34d399;">03</span>
        <div class="card-info">
          <h3>التمارين</h3>
          <p>سلاسل تمارين محلولة للتدريب</p>
        </div>
        <span class="card-arrow">←</span>
      </button>

      <button class="app-card glass-panel lesson-option" style="--accent:#fb923c;" data-type="tests">
        <span class="card-icon" style="color:#fb923c;">04</span>
        <div class="card-info">
          <h3>الفروض والاختبارات</h3>
          <p>نماذج اختبارات فصلية مع التصحيح</p>
        </div>
        <span class="card-arrow">←</span>
      </button>
    </div>

    <div id="lessonContent" class="glass-panel" style="display:none;border-radius:22px;padding:20px;margin-top:18px;text-align:center;"></div>
  `;

  lessonView.querySelectorAll(".lesson-option").forEach((btn) => {
    getSubjectFiles(subject, btn.dataset.type)
      .then((list) => {
        const p = btn.querySelector(".card-info p");
        if (list.length && p) p.textContent = `${list.length} ملف متاح`;
      })
      .catch(() => {});

    btn.onclick = async () => {
      const names = {
        lessons: "الدروس",
        summaries: "الملخصات",
        exercises: "التمارين",
        tests: "الفروض والاختبارات"
      };
      const sectionName = names[btn.dataset.type] || "المحتوى";
      const box = document.getElementById("lessonContent");
      if (!box) return;

      box.style.display = "block";
      box.style.textAlign = "center";
      box.innerHTML = `<p style="font-size:0.86rem;color:var(--text-muted);">جاري تحميل الملفات...</p>`;

      let items;
      try {
        items = (await getSubjectFiles(subject, btn.dataset.type)).map((f) => ({
          num: String(f.num).padStart(2, "0"),
          title: f.title,
          file: f.entry.name
        }));
      } catch (e) {
        box.innerHTML = `<p style="font-size:0.86rem;color:#f87171;">تعذر تحميل ملف الدروس (${LESSON_ZIPS.join("، ")}). تأكد أنه مرفوع بجانب index.html.</p>`;
        return;
      }

      box.style.display = "block";

      if (!items.length) {
        box.style.textAlign = "center";
        box.innerHTML = `
          <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:6px;">${sectionName} — ${subject}</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);">
            قريباً: ملفات ${sectionName} الخاصة بـ ${currentYear} (${currentTerm}) قيد الإضافة.
          </p>
        `;
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      box.style.textAlign = "right";
      box.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <h3 style="font-size:1.08rem;font-weight:800;margin-bottom:4px;">${sectionName} — ${subject}</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);">${currentYear}${currentBranch ? " • " + currentBranch : ""} • ${currentTerm}</p>
          </div>
          <span class="pill">${items.length} ملفات (PDF)</span>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${items
            .map(
              (item) => `
              <div class="glass-panel" style="padding:13px 14px;border-radius:16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <span style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(139,92,246,0.18);color:#c4b5fd;font-weight:800;font-size:0.85rem;flex-shrink:0;">${item.num}</span>
                  <div style="min-width:0;">
                    <strong style="display:block;font-size:0.9rem;line-height:1.4;">${escapeHtml(item.title)}</strong>
                    <span style="font-size:0.75rem;color:var(--text-muted);">ملف PDF • NEXORA</span>
                  </div>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" class="btn-primary" style="padding:8px 14px;font-size:0.8rem;border-radius:11px;" onclick="openLessonPdfInSite('${encodeURIComponent(item.file)}', '${encodeURIComponent(item.title)}')">فتح الدرس</button>
                  <button type="button" class="btn-secondary" style="padding:8px 12px;font-size:0.8rem;border-radius:11px;" onclick="downloadLessonPdfFile('${encodeURIComponent(item.file)}', '${encodeURIComponent(item.title)}')">تحميل</button>
                </div>
              </div>`
            )
            .join("")}
        </div>
      `;
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
  });

  showStudyView("lessonView", `${subject} • ${currentTerm}`, showSubjects);
}

function updateHomeStats() {
  const schedule = readStorageArray("nexoraSchedule");
  const notes = readStorageArray("nexoraNotes");

  const activeSubjects = new Set(schedule.map((s) => s && s.subject).filter(Boolean)).size;
  const completedCount = notes.length;
  const progressPercent = Math.min(100, completedCount * 10 + activeSubjects * 15);

  const progressEl = document.getElementById("overallProgress");
  const barEl = document.getElementById("overallProgressBar");
  const lessonsEl = document.getElementById("completedLessons");
  const subjectsEl = document.getElementById("studiedSubjects");

  if (progressEl) progressEl.textContent = `${progressPercent}%`;
  if (barEl) barEl.style.width = `${progressPercent}%`;
  if (lessonsEl) lessonsEl.textContent = String(completedCount);
  if (subjectsEl) subjectsEl.textContent = String(activeSubjects);
}

const THEME_META_COLORS = {
  midnight: "#0b0e1a",
  ocean: "#06131f",
  emerald: "#071612",
  pink: "#f7c2d6",
  light: "#f1f5f9"
};

window.setAppTheme = function (themeName) {
  const validThemes = ["midnight", "ocean", "emerald", "pink", "light"];
  const selectedTheme = validThemes.includes(themeName) ? themeName : "midnight";

  document.documentElement.setAttribute("data-theme", selectedTheme);
  if (document.body) {
    document.body.setAttribute("data-theme", selectedTheme);
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", THEME_META_COLORS[selectedTheme] || "#0b0e1a");
  }

  localStorage.setItem("nexora_theme", selectedTheme);
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.setTheme === selectedTheme);
  });
};

let currentFontSize = Number(localStorage.getItem("nexora_font_size")) || 16;
window.changeAppFontSize = function (delta) {
  if (delta === 0) currentFontSize = 16;
  else currentFontSize = Math.min(19, Math.max(14, currentFontSize + delta));
  document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);
  localStorage.setItem("nexora_font_size", String(currentFontSize));
};

let nexoraChatUnsubscribe = null;
let pomodoroInterval = null;

function openToolModal(title, htmlContent) {
  const overlay = document.getElementById("toolModalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  if (!overlay || !modalTitle || !modalBody) return;

  if (typeof nexoraChatUnsubscribe === "function") {
    nexoraChatUnsubscribe();
    nexoraChatUnsubscribe = null;
  }

  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  overlay.hidden = false;
}

function closeToolModal() {
  const overlay = document.getElementById("toolModalOverlay");
  if (overlay) overlay.hidden = true;

  if (typeof nexoraChatUnsubscribe === "function") {
    nexoraChatUnsubscribe();
    nexoraChatUnsubscribe = null;
  }
}

window.openToolModal = openToolModal;


window.resolveLessonPdfUrl = async function (rawFileName) {
  const name = String(rawFileName || "").trim();
  if (!name) return "";
  if (/^(https?:\/\/|blob:|data:)/i.test(name)) return name;
  if (lessonBlobUrls.has(name)) return lessonBlobUrls.get(name);
  const list = await loadLessonIndex();
  const hit = list.find((f) => f.entry.name === name);
  if (!hit) return "";
  const blob = await hit.entry.async("blob");
  const url = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
  lessonBlobUrls.set(name, url);
  return url;
};

function ensurePdfJsLoaded() {
  if (window.pdfjsLib) {
    return Promise.resolve(window.pdfjsLib);
  }
  if (window.__nexoraPdfJsPromise) {
    return window.__nexoraPdfJsPromise;
  }
  window.__nexoraPdfJsPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.async = true;
    script.onload = () => {
      if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      }
      resolve(window.pdfjsLib || null);
    };
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
  return window.__nexoraPdfJsPromise;
}

window.downloadLessonPdfFile = async function (encodedFileName, encodedTitle) {
  const safeEncoded = String(encodedFileName || "");
  const rawFileName = decodeURIComponent(safeEncoded);
  const url = await window.resolveLessonPdfUrl(rawFileName);
  const a = document.createElement("a");
  a.href = url;
  a.download = (encodedTitle ? decodeURIComponent(encodedTitle) : rawFileName.split("/").pop().replace(/\.pdf$/i, "")) + ".pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
};


function compressLessonImageFile(file, maxDim = 1024) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read-image-failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("load-image-failed"));
      img.onload = () => {
        const dims = [maxDim, 800, 640];
        const quals = [0.8, 0.68, 0.55];
        let best = "";
        for (const maxD of dims) {
          const ratio = Math.min(1, maxD / Math.max(img.width || 1, img.height || 1));
          const w = Math.max(1, Math.round((img.width || 1) * ratio));
          const h = Math.max(1, Math.round((img.height || 1) * ratio));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          for (const q of quals) {
            const out = canvas.toDataURL("image/jpeg", q);
            best = out;
            if (out.length <= 420000) {
              resolve(out);
              return;
            }
          }
        }
        if (best) resolve(best);
        else reject(new Error("empty-image"));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function isLessonImageSource(src = "") {
  const s = String(src || "").trim();
  return /^data:image\//i.test(s) || /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(s);
}

window.openLessonPdfInSite = async function (encodedFileName, lessonTitle) {
  const safeEncoded = String(encodedFileName || "");
  const decodedTitle = lessonTitle ? decodeURIComponent(String(lessonTitle)) : "عرض الدرس";
  const rawFileName = decodeURIComponent(safeEncoded);
  const fallbackUrl = "#";

  openToolModal(
    decodedTitle,
    `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:14px;background:var(--bg-input);border:1px solid var(--border-glass);">
          <span id="pdfReaderStatus" style="font-size:0.82rem;color:var(--text-muted);">جاري استخراج وعرض صفحات الدرس...</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="pdfDownloadActionBtn" class="btn-secondary" style="padding:6px 12px;font-size:0.78rem;border-radius:10px;">تحميل PDF</button>
            <a id="pdfExternalAction" href="${fallbackUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:6px 12px;font-size:0.78rem;text-decoration:none;border-radius:10px;">فتح خارجياً</a>
          </div>
        </div>

        <div id="nexoraPdfPagesContainer" style="width:100%;max-height:66dvh;min-height:380px;overflow-y:auto;border-radius:18px;padding:12px;border:1px solid var(--border-glass);background:rgba(15,23,42,0.55);display:flex;flex-direction:column;align-items:center;gap:14px;">
          <p style="font-size:0.85rem;color:var(--text-muted);margin:auto;">جاري تحميل ملف الدرس...</p>
        </div>
      </div>
    `
  );

  const dlBtn = document.getElementById("pdfDownloadActionBtn");
  if (dlBtn) {
    dlBtn.onclick = () => window.downloadLessonPdfFile(safeEncoded, encodeURIComponent(decodedTitle));
  }

  const resolvedUrl = await window.resolveLessonPdfUrl(rawFileName);
  const extEl = document.getElementById("pdfExternalAction");
  if (extEl && resolvedUrl && !resolvedUrl.startsWith("data:")) extEl.href = resolvedUrl;

  const container = document.getElementById("nexoraPdfPagesContainer");
  const statusEl = document.getElementById("pdfReaderStatus");
  if (!container) return;

  const finalSrc = resolvedUrl || fallbackUrl;
  if (isLessonImageSource(finalSrc) || isLessonImageSource(rawFileName)) {
    container.innerHTML = `
      <img
        src="${finalSrc}"
        alt="${escapeHtml(decodedTitle)}"
        style="width:100%;max-width:720px;height:auto;border-radius:14px;background:#ffffff;box-shadow:0 10px 28px rgba(0,0,0,0.32);display:block;"
      />
    `;
    if (statusEl) {
      statusEl.textContent = "تم عرض صورة الدرس داخل NEXORA";
    }
    return;
  }

  try {
    const pdfjs = await ensurePdfJsLoaded();
    const targetSrc = resolvedUrl || fallbackUrl;

    if (pdfjs && targetSrc) {
      const pdfDoc = await pdfjs.getDocument(targetSrc).promise;
      container.innerHTML = "";
      const totalPages = pdfDoc.numPages;

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = await pdfDoc.getPage(pageNum);
        const containerWidth = Math.max(260, (container.clientWidth || 340) - 28);
        const unscaledViewport = page.getViewport({ scale: 1 });
        const scale = Math.min(2.0, Math.max(0.75, containerWidth / unscaledViewport.width));
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        canvas.style.width = "100%";
        canvas.style.maxWidth = "680px";
        canvas.style.height = "auto";
        canvas.style.borderRadius = "12px";
        canvas.style.background = "#ffffff";
        canvas.style.boxShadow = "0 8px 24px rgba(0,0,0,0.28)";

        container.appendChild(canvas);
        await page.render({ canvasContext: ctx, viewport }).promise;
      }

      if (statusEl) {
        statusEl.textContent = `تم عرض الدرس داخل NEXORA (${totalPages} صفحة)`;
      }
      return;
    }
  } catch (err) {
    console.warn("PDF.js render fallback:", err);
  }

  const iframeSrc = resolvedUrl || fallbackUrl;
  container.innerHTML = `
    <iframe
      src="${iframeSrc}"
      title="${escapeHtml(decodedTitle)}"
      style="width:100%;height:60dvh;min-height:380px;border:none;border-radius:12px;background:#ffffff;"
    ></iframe>
  `;
  if (statusEl) {
    statusEl.textContent = "قارئ الدروس داخل NEXORA";
  }
};

window.closeToolModal = closeToolModal;

window.openStudentTool = function (type) {
  if (type === "calculator") {
    openToolModal(
      "الآلة الحاسبة العلمية",
      `
        <div class="calc-container">
          <div class="calc-display">
            <div id="calcHistory" class="calc-history"></div>
            <div id="calcScreen" class="calc-screen">0</div>
          </div>
          <div class="calc-grid">
            <button type="button" class="calc-btn clear" onclick="calcAction('C')">C</button>
            <button type="button" class="calc-btn op" onclick="calcAction('DEL')">⌫</button>
            <button type="button" class="calc-btn op" onclick="calcAction('(')">(</button>
            <button type="button" class="calc-btn op" onclick="calcAction(')')">)</button>

            <button type="button" class="calc-btn op" onclick="calcAction('sqrt(')">√</button>
            <button type="button" class="calc-btn op" onclick="calcAction('^2')">x²</button>
            <button type="button" class="calc-btn op" onclick="calcAction('PI')">π</button>
            <button type="button" class="calc-btn op" onclick="calcAction('/')">÷</button>

            <button type="button" class="calc-btn" onclick="calcAction('7')">7</button>
            <button type="button" class="calc-btn" onclick="calcAction('8')">8</button>
            <button type="button" class="calc-btn" onclick="calcAction('9')">9</button>
            <button type="button" class="calc-btn op" onclick="calcAction('*')">×</button>

            <button type="button" class="calc-btn" onclick="calcAction('4')">4</button>
            <button type="button" class="calc-btn" onclick="calcAction('5')">5</button>
            <button type="button" class="calc-btn" onclick="calcAction('6')">6</button>
            <button type="button" class="calc-btn op" onclick="calcAction('-')">−</button>

            <button type="button" class="calc-btn" onclick="calcAction('1')">1</button>
            <button type="button" class="calc-btn" onclick="calcAction('2')">2</button>
            <button type="button" class="calc-btn" onclick="calcAction('3')">3</button>
            <button type="button" class="calc-btn op" onclick="calcAction('+')">+</button>

            <button type="button" class="calc-btn" onclick="calcAction('0')">0</button>
            <button type="button" class="calc-btn" onclick="calcAction('.')">.</button>
            <button type="button" class="calc-btn op" onclick="calcAction('%')">%</button>
            <button type="button" class="calc-btn eq" onclick="calcAction('=')">=</button>
          </div>
        </div>
      `
    );
    window.calcExpression = "";
    return;
  }

  if (type === "pomodoro") {
    openToolModal(
      "مؤقت التركيز الدراسي",
      `
        <div style="text-align:center;padding:14px 0;">
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;">جلسة دراسة مركزة لمدة 25 دقيقة</p>
          <div id="pomodoroTimerDisplay" style="font-size:3rem;font-weight:800;letter-spacing:2px;margin:16px 0;color:var(--accent-primary);">25:00</div>
          <div style="display:flex;gap:10px;justify-content:center;">
            <button type="button" class="btn-primary" onclick="startPomodoro(25)">بدء 25 د</button>
            <button type="button" class="btn-secondary" onclick="startPomodoro(5)">راحة 5 د</button>
            <button type="button" class="btn-danger" onclick="stopPomodoro()">إيقاف</button>
          </div>
        </div>
      `
    );
    return;
  }

  if (type === "notes") {
    let notes = readStorageArray("nexoraNotes");
    openToolModal(
      "ملاحظاتي الدراسية",
      `
        <textarea id="noteInput" placeholder="اكتب ملخصك أو ملاحظتك هنا..." style="width:100%;height:110px;padding:12px;border-radius:14px;background:var(--bg-input);color:var(--text-main);border:1px solid var(--border-glass);font-size:0.95rem;resize:vertical;margin-bottom:12px;outline:none;"></textarea>
        <button id="saveNote" class="btn-primary full-width">حفظ الملاحظة</button>
        <div id="notesList" style="margin-top:16px;display:flex;flex-direction:column;gap:10px;"></div>
      `
    );

    const renderNotes = () => {
      const list = document.getElementById("notesList");
      if (!list) return;
      if (!notes.length) {
        list.innerHTML = `<p style="font-size:0.85rem;color:var(--text-muted);text-align:center;">لا توجد ملاحظات محفوظة بعد.</p>`;
        return;
      }
      list.innerHTML = notes
        .map(
          (note, idx) => `
          <div class="glass-panel" style="padding:12px 14px;border-radius:16px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <p style="white-space:pre-wrap;font-size:0.9rem;flex:1;">${escapeHtml(note)}</p>
            <button data-del-note="${idx}" class="btn-danger" style="padding:6px 10px;font-size:0.78rem;">حذف</button>
          </div>
        `
        )
        .join("");
    };

    document.getElementById("saveNote").onclick = () => {
      const input = document.getElementById("noteInput");
      const val = input.value.trim();
      if (!val) return;
      notes.unshift(val);
      localStorage.setItem("nexoraNotes", JSON.stringify(notes));
      input.value = "";
      renderNotes();
      updateHomeStats();
    };

    document.getElementById("notesList").onclick = (e) => {
      const btn = e.target.closest("[data-del-note]");
      if (!btn) return;
      notes.splice(Number(btn.dataset.delNote), 1);
      localStorage.setItem("nexoraNotes", JSON.stringify(notes));
      renderNotes();
      updateHomeStats();
    };

    renderNotes();
    return;
  }

  if (type === "favorites") {
    let favorites = readStorageArray("nexoraFavorites");
    openToolModal(
      "المفضلة",
      `
        <input id="favoriteInput" placeholder="اكتب اسم الدرس أو المادة لحفظها...">
        <button id="addFavorite" class="btn-primary full-width">إضافة إلى المفضلة</button>
        <div id="favoritesList" style="margin-top:16px;display:flex;flex-direction:column;gap:10px;"></div>
      `
    );

    const renderFavorites = () => {
      const list = document.getElementById("favoritesList");
      if (!list) return;
      if (!favorites.length) {
        list.innerHTML = `<p style="font-size:0.85rem;color:var(--text-muted);text-align:center;">قائمة المفضلة فارغة.</p>`;
        return;
      }
      list.innerHTML = favorites
        .map(
          (item, idx) => `
          <div class="glass-panel" style="padding:12px 14px;border-radius:16px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <span style="font-size:0.9rem;">${escapeHtml(item)}</span>
            <button data-del-fav="${idx}" class="btn-danger" style="padding:6px 10px;font-size:0.78rem;">حذف</button>
          </div>
        `
        )
        .join("");
    };

    document.getElementById("addFavorite").onclick = () => {
      const input = document.getElementById("favoriteInput");
      const val = input.value.trim();
      if (!val || favorites.includes(val)) return;
      favorites.push(val);
      localStorage.setItem("nexoraFavorites", JSON.stringify(favorites));
      input.value = "";
      renderFavorites();
    };

    document.getElementById("favoritesList").onclick = (e) => {
      const btn = e.target.closest("[data-del-fav]");
      if (!btn) return;
      favorites.splice(Number(btn.dataset.delFav), 1);
      localStorage.setItem("nexoraFavorites", JSON.stringify(favorites));
      renderFavorites();
    };

    renderFavorites();
    return;
  }

  if (type === "schedule") {
    let schedule = readStorageArray("nexoraSchedule");
    openToolModal(
      "جدول المراجعة الأسبوعي",
      `
        <select id="studyDay" class="nexora-select">
          <option>الأحد</option><option>الإثنين</option><option>الثلاثاء</option>
          <option>الأربعاء</option><option>الخميس</option><option>الجمعة</option><option>السبت</option>
        </select>
        <input id="studySubject" placeholder="المادة الدراسية (مثلاً: الرياضيات)">
        <input id="studyTime" type="time">
        <button id="addSchedule" class="btn-primary full-width">إضافة إلى الجدول</button>
        <div id="scheduleList" style="margin-top:16px;display:flex;flex-direction:column;gap:10px;"></div>
      `
    );

    const renderSchedule = () => {
      const list = document.getElementById("scheduleList");
      if (!list) return;
      if (!schedule.length) {
        list.innerHTML = `<p style="font-size:0.85rem;color:var(--text-muted);text-align:center;">لم تضف أي موعد بعد.</p>`;
        return;
      }
      list.innerHTML = schedule
        .map(
          (item, idx) => `
          <div class="glass-panel" style="padding:12px 14px;border-radius:16px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <strong style="font-size:0.92rem;">${escapeHtml(item.subject)}</strong>
              <p style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(item.day)} • ${escapeHtml(item.time)}</p>
            </div>
            <button data-del-sch="${idx}" class="btn-danger" style="padding:6px 10px;font-size:0.78rem;">حذف</button>
          </div>
        `
        )
        .join("");
    };

    document.getElementById("addSchedule").onclick = () => {
      const day = document.getElementById("studyDay").value;
      const subject = document.getElementById("studySubject").value.trim();
      const time = document.getElementById("studyTime").value;
      if (!subject || !time) return;

      schedule.push({ day, subject, time });
      localStorage.setItem("nexoraSchedule", JSON.stringify(schedule));
      document.getElementById("studySubject").value = "";
      document.getElementById("studyTime").value = "";
      renderSchedule();
      updateHomeStats();
    };

    document.getElementById("scheduleList").onclick = (e) => {
      const btn = e.target.closest("[data-del-sch]");
      if (!btn) return;
      schedule.splice(Number(btn.dataset.delSch), 1);
      localStorage.setItem("nexoraSchedule", JSON.stringify(schedule));
      renderSchedule();
      updateHomeStats();
    };

    renderSchedule();
    return;
  }

  if (type === "search") {
    openToolModal(
      "البحث في المنصة",
      `
        <input id="smartSearchInput" placeholder="ابحث عن مستوى، مادة، أو درس...">
        <div id="searchResults" style="display:flex;flex-direction:column;gap:8px;">
          <p style="font-size:0.85rem;color:var(--text-muted);text-align:center;">اكتب للبحث الفوري...</p>
        </div>
      `
    );

    const searchableItems = [
      ...Object.keys(schoolData),
      ...Object.values(schoolData).flat(),
      ...Object.values(branches).flat(),
      ...Object.keys(subjectStyles)
    ];

    const uniqueItems = [...new Set(searchableItems)];
    const input = document.getElementById("smartSearchInput");
    const resultsBox = document.getElementById("searchResults");

    input.oninput = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        resultsBox.innerHTML = `<p style="font-size:0.85rem;color:var(--text-muted);text-align:center;">اكتب للبحث الفوري...</p>`;
        return;
      }

      const matches = uniqueItems.filter((item) => item.toLowerCase().includes(q));
      if (!matches.length) {
        resultsBox.innerHTML = `<p style="font-size:0.85rem;color:var(--text-muted);text-align:center;">لا توجد نتائج مطابقة.</p>`;
        return;
      }

      resultsBox.innerHTML = matches
        .slice(0, 12)
        .map(
          (m) => `
          <div class="glass-panel" style="padding:11px 14px;border-radius:14px;font-size:0.88rem;">
            ${escapeHtml(m)}
          </div>
        `
        )
        .join("");
    };
    setTimeout(() => input.focus(), 60);
  }
};

window.calcExpression = "";
window.calcAction = function (val) {
  const screen = document.getElementById("calcScreen");
  const history = document.getElementById("calcHistory");
  if (!screen) return;

  if (val === "C") {
    window.calcExpression = "";
    screen.textContent = "0";
    if (history) history.textContent = "";
    return;
  }

  if (val === "DEL") {
    window.calcExpression = window.calcExpression.slice(0, -1);
    screen.textContent = window.calcExpression || "0";
    return;
  }

  if (val === "=") {
    try {
      if (history) history.textContent = window.calcExpression;
      const sanitized = window.calcExpression
        .replaceAll("sqrt(", "Math.sqrt(")
        .replaceAll("^2", "**2")
        .replaceAll("PI", "Math.PI")
        .replaceAll("%", "/100");
      const result = Function(`"use strict"; return (${sanitized})`)();
      const formatted = Number.isFinite(result) ? String(Number(result.toFixed(8))) : "خطأ";
      screen.textContent = formatted;
      window.calcExpression = formatted === "خطأ" ? "" : formatted;
    } catch (e) {
      screen.textContent = "خطأ في الصيغة";
      window.calcExpression = "";
    }
    return;
  }

  window.calcExpression += val;
  screen.textContent = window.calcExpression;
};

window.startPomodoro = function (minutes) {
  clearInterval(pomodoroInterval);
  let seconds = minutes * 60;
  const display = document.getElementById("pomodoroTimerDisplay");
  pomodoroInterval = setInterval(() => {
    seconds--;
    if (display) {
      const m = String(Math.floor(seconds / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      display.textContent = `${m}:${s}`;
    }
    if (seconds <= 0) {
      clearInterval(pomodoroInterval);
      if (display) display.textContent = "انتهى الوقت!";
    }
  }, 1000);
};

window.stopPomodoro = function () {
  clearInterval(pomodoroInterval);
  const display = document.getElementById("pomodoroTimerDisplay");
  if (display) display.textContent = "25:00";
};

const NEXORA_CHAT_ROOM_KEY = "nexora_chat_room_v2";

const NEXORA_CHAT_YEARS = [
  "السنة الثالثة ثانوي (BAC)",
  "السنة الثانية ثانوي",
  "السنة الأولى ثانوي"
];

const NEXORA_CHAT_BRANCHES = [
  "عام / جميع الشعب",
  "رياضيات",
  "علوم تجريبية",
  "تقني رياضي",
  "آداب وفلسفة",
  "لغات أجنبية",
  "تسيير واقتصاد",
  "جذع مشترك علوم وتكنولوجيا",
  "جذع مشترك آداب"
];

function getSelectedChatRoom() {
  try {
    const saved = JSON.parse(localStorage.getItem(NEXORA_CHAT_ROOM_KEY));
    if (saved && saved.year && saved.branch) return saved;
  } catch (e) {}
  return { year: NEXORA_CHAT_YEARS[0], branch: NEXORA_CHAT_BRANCHES[0] };
}

function getChatRoomId(room) {
  const clean = `${room.year}__${room.branch}`
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, "_")
    .replace(/^_|_$/g, "");
  return clean || "general_room";
}

function getCurrentStudentName() {
  const nameEl = document.getElementById("profileDisplayName");
  return (nameEl && nameEl.textContent.trim()) || "طالب NEXORA";
}

function getCurrentStudentUid() {
  return (window.nexoraCurrentUid && String(window.nexoraCurrentUid)) || "";
}

function openPeerChatModal() {
  const overlay = document.getElementById("toolModalOverlay");
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");
  if (!overlay || !title || !body) return;

  const room = getSelectedChatRoom();
  title.textContent = "محادثة الطلاب المباشرة (Online)";

  body.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:0.8rem;color:#10b981;">
      <span>● متصل الآن بغرفة النقاش المباشر</span>
      <span id="chatRoomOnlineBadge" style="color:var(--text-muted);">اختر مستواك وشعبتك</span>
    </div>

    <div class="chat-room-controls">
      <select id="chatYearSelect" class="chat-select" onchange="onChatRoomFilterChange()">
        ${NEXORA_CHAT_YEARS.map((y) => `<option value="${y}" ${room.year === y ? "selected" : ""}>${y}</option>`).join("")}
      </select>
      <select id="chatBranchSelect" class="chat-select" onchange="onChatRoomFilterChange()">
        ${NEXORA_CHAT_BRANCHES.map((b) => `<option value="${b}" ${room.branch === b ? "selected" : ""}>${b}</option>`).join("")}
      </select>
    </div>

    <div id="chatMessagesBox" class="chat-messages-box">
      <p style="text-align:center;opacity:0.7;font-size:0.82rem;">جاري الاتصال بالغرفة...</p>
    </div>

    <form id="peerChatForm" class="chat-form" onsubmit="sendPeerChatMessage(event)">
      <input id="peerChatInput" type="text" class="chat-input" placeholder="اكتب رسالتك أو سؤالك لزملائك..." required maxlength="400">
      <button type="submit" class="btn-primary">إرسال</button>
    </form>
  `;

  overlay.hidden = false;
  subscribeToPeerChatRoom();
}

function onChatRoomFilterChange() {
  const yearSelect = document.getElementById("chatYearSelect");
  const branchSelect = document.getElementById("chatBranchSelect");
  const room = {
    year: yearSelect ? yearSelect.value : NEXORA_CHAT_YEARS[0],
    branch: branchSelect ? branchSelect.value : NEXORA_CHAT_BRANCHES[0]
  };
  try {
    localStorage.setItem(NEXORA_CHAT_ROOM_KEY, JSON.stringify(room));
  } catch (e) {}
  subscribeToPeerChatRoom();
}

function renderChatMessages(messages) {
  const box = document.getElementById("chatMessagesBox");
  if (!box) return;

  const myName = getCurrentStudentName();
  if (!messages || messages.length === 0) {
    box.innerHTML = `<p style="text-align:center;opacity:0.7;font-size:0.82rem;margin:auto;">لا توجد رسائل في هذه الغرفة بعد. كن أول من يبدأ النقاش!</p>`;
    return;
  }

  box.innerHTML = messages
    .map((msg) => {
      const myUid = getCurrentStudentUid();
      const isMine = msg.senderUid && myUid ? msg.senderUid === myUid : msg.senderName === myName;
      const safeSender = escapeHtml(msg.senderName || "طالب");
      const safeText = escapeHtml(msg.text || "");
      const timeText = escapeHtml(msg.timeLabel || "");
      return `
        <div class="chat-bubble ${isMine ? "mine" : ""}">
          <div class="chat-meta">
            <strong>${safeSender}</strong>
            <span>${timeText}</span>
          </div>
          <div>${safeText}</div>
        </div>
      `;
    })
    .join("");

  box.scrollTop = box.scrollHeight;
}

function subscribeToPeerChatRoom() {
  if (typeof nexoraChatUnsubscribe === "function") {
    nexoraChatUnsubscribe();
    nexoraChatUnsubscribe = null;
  }

  const room = getSelectedChatRoom();
  const roomId = getChatRoomId(room);

  if (typeof window.nexoraListenRoomMessages === "function") {
    nexoraChatUnsubscribe = window.nexoraListenRoomMessages(roomId, renderChatMessages);
    return;
  }

  try {
    const localKey = `nexora_local_chat_${roomId}`;
    const list = JSON.parse(localStorage.getItem(localKey)) || [];
    renderChatMessages(list);
  } catch (e) {
    renderChatMessages([]);
  }
}

async function sendPeerChatMessage(event) {
  event.preventDefault();
  const input = document.getElementById("peerChatInput");
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  const room = getSelectedChatRoom();
  const roomId = getChatRoomId(room);
  const senderName = getCurrentStudentName();
  const now = new Date();
  const timeLabel = now.toLocaleTimeString("ar-DZ", { hour: "2-digit", minute: "2-digit" });

  const messageObj = {
    senderName,
    senderUid: getCurrentStudentUid(),
    text,
    year: room.year,
    branch: room.branch,
    timeLabel,
    createdAt: Date.now()
  };

  input.value = "";

  if (typeof window.nexoraSendRoomMessage === "function") {
    await window.nexoraSendRoomMessage(roomId, messageObj);
  } else {
    try {
      const localKey = `nexora_local_chat_${roomId}`;
      const list = JSON.parse(localStorage.getItem(localKey)) || [];
      list.push(messageObj);
      localStorage.setItem(localKey, JSON.stringify(list.slice(-80)));
      renderChatMessages(list);
    } catch (e) {}
  }
}

window.openPeerChatModal = openPeerChatModal;
window.onChatRoomFilterChange = onChatRoomFilterChange;
window.sendPeerChatMessage = sendPeerChatMessage;


const levelYearsMap = {
  "التعليم الثانوي": [
    "السنة الأولى ثانوي", "السنة الثانية ثانوي", "السنة الثالثة ثانوي"
  ],
  "البكالوريا": ["مراجعة البكالوريا"]
};

window.handleRegisterLevelChange = function () {
  const levelEl = document.getElementById("registerLevel");
  const yearEl = document.getElementById("registerYear");
  const branchWrap = document.getElementById("registerBranchWrapper");
  if (!levelEl || !yearEl) return;

  const lvl = levelEl.value;
  const years = levelYearsMap[lvl] || [];
  yearEl.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join("");

  if (branchWrap) {
    branchWrap.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
  }
};

window.handleRegisterYearChange = function () {
  const levelEl = document.getElementById("registerLevel");
  const branchWrap = document.getElementById("registerBranchWrapper");
  if (!levelEl || !branchWrap) return;
  const lvl = levelEl.value;
  branchWrap.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
};

window.handleProfileLevelChange = function (selectedYear = "") {
  const profileLevelSelect = document.getElementById("profileLevelSelect");
  const profileYearSelect = document.getElementById("profileYearSelect");
  const profileBranchGroup = document.getElementById("profileBranchGroup");
  if (!profileLevelSelect || !profileYearSelect) return;
  const lvl = profileLevelSelect.value;
  const years = levelYearsMap[lvl] || [];
  profileYearSelect.innerHTML = years
    .map((y) => `<option value="${y}" ${y === selectedYear ? "selected" : ""}>${y}</option>`)
    .join("");

  if (profileBranchGroup) {
    profileBranchGroup.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
  }
};

window.handleProfileYearChange = function () {
  const profileLevelSelect = document.getElementById("profileLevelSelect");
  const profileBranchGroup = document.getElementById("profileBranchGroup");
  if (!profileLevelSelect || !profileBranchGroup) return;
  const lvl = profileLevelSelect.value;
  profileBranchGroup.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
};

document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.handleProfileLevelChange === "function") window.handleProfileLevelChange("السنة الأولى ثانوي");
  const savedTheme = localStorage.getItem("nexora_theme") || "midnight";
  window.setAppTheme(savedTheme);

  if (currentFontSize !== 16) {
    document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);
  }

  const closeBtn = document.getElementById("closeModalBtn");
  const overlay = document.getElementById("toolModalOverlay");
  if (closeBtn) closeBtn.onclick = closeToolModal;
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeToolModal();
    });
  }

  updateHomeStats();
});

function dismissNexoraIntro() {
  const intro = document.getElementById("nexoraIntroOverlay");
  if (!intro || intro.classList.contains("is-hiding")) return;
  intro.classList.add("is-hiding");
  setTimeout(() => {
    if (intro && intro.parentNode) intro.remove();
  }, 600);
}

window.addEventListener("load", () => {
  setTimeout(dismissNexoraIntro, 1200);
});
setTimeout(dismissNexoraIntro, 2200);
