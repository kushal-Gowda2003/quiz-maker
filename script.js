let quiz = [];

function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
}

document.getElementById("quizForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const question = document.getElementById("question").value.trim();
  const options = [
    document.getElementById("option1").value.trim(),
    document.getElementById("option2").value.trim(),
    document.getElementById("option3").value.trim(),
    document.getElementById("option4").value.trim()
  ];
  const correct = parseInt(document.getElementById("correct").value) - 1;

  if (question && options.every(opt => opt) && correct >= 0 && correct < 4) {
    quiz.push({ question, options, correct });
    this.reset();
    document.getElementById("saveMsg").innerText = "✅ Question added!";
  } else {
    document.getElementById("saveMsg").innerText = "❌ Fill all fields correctly.";
  }
});

// Save quiz to localStorage
function startQuiz() {
  if (quiz.length === 0) {
    document.getElementById("saveMsg").innerText = "❌ Add at least one question!";
    return;
  }
  localStorage.setItem("quizData", JSON.stringify(quiz));
  document.getElementById("saveMsg").innerText = "✅ Quiz saved successfully!";
  quiz = []; // clear current list
}

// Load quiz from localStorage
function loadQuizUI() {
  const data = JSON.parse(localStorage.getItem("quizData")) || [];
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<p>No quiz available. Please create and save a quiz first.</p>";
    return;
  }

  data.forEach((q, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><strong>Q${index + 1}: ${q.question}</strong></p>
      ${q.options.map((opt, i) =>
        `<label><input type="radio" name="answer${index}" value="${i}" required /> ${opt}</label><br>`
      ).join("")}
      <hr/>
    `;
    container.appendChild(div);
  });
}

function submitQuiz() {
  const data = JSON.parse(localStorage.getItem("quizData"));
  if (!data || data.length === 0) {
    document.getElementById("result").innerText = "❌ No quiz found.";
    return;
  }

  let score = 0;

  data.forEach((q, index) => {
    const selected = document.querySelector(`input[name="answer${index}"]:checked`);
    if (selected && parseInt(selected.value) === q.correct) {
      score++;
    }
  });

  document.getElementById("result").innerText = `🎉 You scored ${score} out of ${data.length}`;

  // Reset quiz UI after short delay
  setTimeout(() => {
    loadQuizUI(); // Reloads the quiz UI
    document.getElementById("result").innerText = "";
  }, 3000); // Delay of 3 seconds to show the result
}

function deleteQuiz() {
  if (confirm("Are you sure you want to delete all saved quiz questions?")) {
    localStorage.removeItem("quizData");
    document.getElementById("saveMsg").innerText = "🗑️ Quiz deleted successfully!";
  }
}

// Attach proper listener to the Take Quiz button
document.getElementById("takeQuizBtn").addEventListener("click", function () {
  showSection("take");
  loadQuizUI();
});

// Default to home on page load
showSection("home");
