const selections = {
  grade: "",
  semester: "",
  subject: "",
  unit: ""
};

const areaOptions = {
  "체육": ["표현", "게임", "기초운동", "경쟁", "도전", "건강", "안전", "학기총정리"],
  "미술": ["감상", "그리기", "만들기", "표현", "디자인", "학기총정리"],
  "음악": ["기악", "감상", "가창", "창작", "학기총정리"]
};

// 선택 버튼 색상 및 선택값 관리
document.querySelectorAll(".button-group").forEach(group => {
  group.querySelectorAll(".choice-btn").forEach(button => {
    button.addEventListener("click", () => {
      group.querySelectorAll(".choice-btn").forEach(btn => btn.classList.remove("selected"));
      button.classList.add("selected");
      selections[group.id] = button.dataset.value;

      if (group.id === "subject") {
        updateUnitButtons();
      }
    });
  });
});

// 과목에 맞게 단원/영역 선택 버튼 변경
function updateUnitButtons() {
  const unitGroup = document.getElementById("unit");
  const subject = selections.subject;
  let choices;

  if (areaOptions[subject]) {
    choices = areaOptions[subject];
  } else if (subject === "도덕") {
    choices = ["1단원", "2단원", "3단원", "4단원", "5단원", "6단원", "7단원", "8단원", "학기총정리"];
  } else {
    choices = ["1단원", "2단원", "3단원", "4단원", "5단원", "6단원", "학기총정리"];
  }

  const heading = unitGroup.parentElement.querySelector("h2");
  heading.textContent = areaOptions[subject] ? "영역 선택 (선택 사항)" : "단원 선택 (선택 사항)";

  unitGroup.innerHTML = "";
  selections.unit = "";

  choices.forEach(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-btn";
    button.dataset.value = value;
    button.textContent = value;
    button.addEventListener("click", () => {
      unitGroup.querySelectorAll(".choice-btn").forEach(btn => btn.classList.remove("selected"));
      button.classList.add("selected");
      selections.unit = value;
    });
    unitGroup.appendChild(button);
  });
}

// 검색하기: 단원/영역은 선택하지 않아도 됨
function searchResources() {
  const { grade, semester, subject, unit } = selections;
  const missing = [];

  if (!subject) missing.push("과목");
  const specialSubject = ["창체", "기타"].includes(subject);
  if (!specialSubject && !grade) missing.push("학년");
  const semesterRequired = ["국어", "수학", "사회", "과학"];
  if (!specialSubject && semesterRequired.includes(subject) && !semester) missing.push("학기");

  if (missing.length > 0) {
    alert("다음 항목을 선택해 주세요.\n\n" + missing.join(", "));
    return;
  }

  const params = new URLSearchParams({ subject });
  if (!specialSubject) { params.set("grade", grade); params.set("semester", semester); }
  if (unit) params.set("unit", unit);

  location.href = "results.html?" + params.toString();
}
