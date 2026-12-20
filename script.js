
/* =================================
   GESTION NADOR - WEBSITE SYSTEM
================================= */

let currentLanguage = "fr";
let currentCourse = null;

const courses = {
  "Math": {
    fr: "Math",
    ar: "الرياضيات"
  },
  "Droit": {
    fr: "Droit",
    ar: "القانون"
  },
  "Introduction aux sciences de gestion": {
    fr: "Introduction aux sciences de gestion",
    ar: "مدخل لعلوم التسيير"
  },
  "Macroéconomie": {
    fr: "Macroéconomie",
    ar: "الاقتصاد الكلي"
  },
  "Microéconomie": {
    fr: "Microéconomie",
    ar: "الاقتصاد الجزئي"
  },
  "MTU": {
    fr: "MTU",
    ar: "منهجية العمل الجامعي"
  },
  "Comptabilité": {
    fr: "Comptabilité",
    ar: "المحاسبة"
  }
};

/* NORMALIZE SEARCH */

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/* CHANGE LANGUAGE */

function toggleLanguage() {
  currentLanguage = currentLanguage === "fr" ? "ar" : "fr";
  updateLanguage();
}

function updateLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-fr][data-ar]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  const search = document.getElementById("search");

  if (search) {
    search.placeholder =
      search.dataset[currentLanguage + "Placeholder"];
  }

  const langBtn = document.getElementById("langBtn");

  if (langBtn) {
    langBtn.textContent =
      currentLanguage === "fr" ? "العربية" : "Français";
  }

  updateCourseTitle();
}

/* SEARCH COURSES AND DOCUMENTS */

function filterCourses() {
  const searchInput = document.getElementById("search");

  if (!searchInput) return;

  const query = normalizeText(searchInput.value);

  const grid = document.getElementById("grid");
  const resources = document.getElementById("resources");

  // Return to the course list when searching
  if (query && resources && !resources.hidden) {
    closeCourse();
  }

  const cards = document.querySelectorAll(".card");
  let visibleCards = 0;

  cards.forEach(card => {
    const content = normalizeText(
      card.innerText + " " + (card.dataset.name || "")
    );

    const matches = content.includes(query);

    card.hidden = !matches;

    if (matches) visibleCards++;
  });

  // Search documents when document items are added later
  document.querySelectorAll(".document-item").forEach(documentItem => {
    const content = normalizeText(
      documentItem.innerText + " " +
      (documentItem.dataset.search || "")
    );

    documentItem.hidden = !content.includes(query);
  });

  let emptyMessage = document.getElementById("searchEmpty");

  if (!emptyMessage && grid) {
    emptyMessage = document.createElement("p");
    emptyMessage.id = "searchEmpty";
    emptyMessage.style.textAlign = "center";
    emptyMessage.style.padding = "25px";
    emptyMessage.style.color = "#e6b84c";
    grid.insertAdjacentElement("afterend", emptyMessage);
  }

  if (emptyMessage) {
    emptyMessage.hidden = visibleCards !== 0;

    emptyMessage.textContent =
      currentLanguage === "fr"
        ? "Aucune matière trouvée."
        : "لم يتم العثور على أي مادة.";
  }
}

/* OPEN COURSE */

function openCourse(courseName) {
  const course = courses[courseName];

  if (!course) return;

  currentCourse = courseName;

  const grid = document.getElementById("grid");
  const resources = document.getElementById("resources");
  const title = document.getElementById("courseTitle");

  if (grid) grid.hidden = true;
  if (resources) resources.hidden = false;

  if (title) {
    title.textContent = course[currentLanguage];
  }

  // Reset document message
  const documents = document.getElementById("documents");

  if (documents) {
    const message = documents.querySelector("p");

    if (message) {
      message.hidden = false;
      message.textContent =
        currentLanguage === "fr"
          ? "Aucun document disponible pour le moment."
          : "لا توجد وثائق متاحة حالياً.";
    }

    documents.querySelectorAll(".document-item").forEach(item => {
      item.hidden = false;
    });
  }

  resources.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* UPDATE COURSE TITLE */

function updateCourseTitle() {
  if (!currentCourse) return;

  const title = document.getElementById("courseTitle");

  if (title && courses[currentCourse]) {
    title.textContent = courses[currentCourse][currentLanguage];
  }
}

/* CLOSE COURSE */

function closeCourse() {
  currentCourse = null;

  const grid = document.getElementById("grid");
  const resources = document.getElementById("resources");

  if (grid) grid.hidden = false;
  if (resources) resources.hidden = true;

  const search = document.getElementById("search");

  if (search) {
    search.value = "";
    filterCourses();
  }

  if (grid) {
    grid.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

/* INITIALIZE WEBSITE */

updateLanguage();
filterCourses();
