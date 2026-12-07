
const selections = {
  grade: "",
  semester: "",
  subject: "",
  unit: ""
};

// 선택 버튼 색상 변경
document.querySelectorAll(".button-group").forEach(group => {
  group.querySelectorAll(".choice-btn").forEach(button => {
    button.addEventListener("click", () => {
      group.querySelectorAll(".choice-btn").forEach(btn => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
      selections[group.id] = button.dataset.value;
    });
  });
});

// 검색하기
function searchResources() {
  const { grade, semester, subject, unit } = selections;

  const missing = [];

  if (!grade) missing.push("학년");
  if (!subject) missing.push("과목");
  if (!unit) missing.push("단원");

  const semesterRequired = ["국어", "수학", "사회", "과학"];

  if (semesterRequired.includes(subject) && !semester) {
    missing.push("학기");
  }

  if (missing.length > 0) {
    alert("다음 항목을 선택해 주세요.\n\n" + missing.join(", "));
    return;
  }

  const params = new URLSearchParams({
    grade,
    semester,
    subject,
    unit
  });

  location.href = "results.html?" + params.toString();
}
