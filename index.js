const examList = document.getElementById("examList");

const loadExams = () => JSON.parse(localStorage.getItem("exams") || "[]");

const renderList = () => {
  const exams = loadExams();
  examList.innerHTML = "";

  if (exams.length === 0) {
    examList.innerHTML = '<p class="empty">Hozircha imtihonlar mavjud emas.</p>';
    return;
  }

  exams.forEach((exam) => {
    const item = document.createElement("div");
    item.className = "exam-item";

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = exam.title;
    const link = document.createElement("a");
    link.href = exam.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Ko'rish";

    info.append(title, link);
    item.append(info);
    examList.append(item);
  });
};

renderList();
