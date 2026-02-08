const form = document.getElementById("examForm");
const adminList = document.getElementById("adminList");

const loadExams = () => JSON.parse(localStorage.getItem("exams") || "[]");
const saveExams = (exams) => localStorage.setItem("exams", JSON.stringify(exams));

const renderList = () => {
  const exams = loadExams();
  adminList.innerHTML = "";

  if (exams.length === 0) {
    adminList.innerHTML = '<p class="empty">Hozircha imtihonlar mavjud emas.</p>';
    return;
  }

  exams.forEach((exam, index) => {
    const item = document.createElement("div");
    item.className = "exam-item";

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = exam.title;
    const link = document.createElement("a");
    link.href = exam.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Havolani ko'rish";
    info.append(title, link);

    const actions = document.createElement("div");
    actions.className = "exam-actions";

    const editButton = document.createElement("button");
    editButton.className = "edit";
    editButton.textContent = "Tahrirlash";
    editButton.addEventListener("click", () => editExam(index));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "O'chirish";
    deleteButton.addEventListener("click", () => deleteExam(index));

    actions.append(editButton, deleteButton);
    item.append(info, actions);
    adminList.append(item);
  });
};

const editExam = (index) => {
  const exams = loadExams();
  const exam = exams[index];
  if (!exam) return;

  const newTitle = prompt("Yangi imtihon nomini kiriting:", exam.title);
  if (!newTitle) return;

  const newLink = prompt("Yangi havolani kiriting:", exam.link);
  if (!newLink) return;

  exams[index] = { title: newTitle.trim(), link: newLink.trim() };
  saveExams(exams);
  renderList();
};

const deleteExam = (index) => {
  const exams = loadExams();
  const exam = exams[index];
  if (!exam) return;

  const confirmed = confirm(`"${exam.title}" imtihonini o'chirishni xohlaysizmi?`);
  if (!confirmed) return;

  exams.splice(index, 1);
  saveExams(exams);
  renderList();
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const title = formData.get("title").trim();
  const link = formData.get("link").trim();

  const exams = loadExams();
  exams.push({ title, link });
  saveExams(exams);

  form.reset();
  renderList();
});

renderList();
