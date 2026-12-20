
// GESTION NADOR - Main JavaScript

// Search courses
function filterCourses() {
  const input = document.getElementById("search");

  const value = input.value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  document.querySelectorAll(".card").forEach(card => {
    const name = card.dataset.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    card.style.display = name.includes(value)
      ? "block"
      : "none";
  });
}

// Open a subject
function openCourse(name) {
  const resources = document.getElementById("resources");
  const title = document.getElementById("courseTitle");

  title.textContent = name;

  resources.style.display = "block";

  resources.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
