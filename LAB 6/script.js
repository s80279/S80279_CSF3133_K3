// 1. Questions Array: stores question text, options array, and correct answer
const questions = [
  {
    question: "Which HTML tag is used to link an external JavaScript file?",
    options: ["<js>", "<script>", "<javascript>", "<link>"],
    answer: "<script>"
  },
  {
    question: "Which DOM method selects an element by its id attribute?",
    options: [
      "document.getElementByClassName()",
      "document.querySelectorAll()",
      "document.getElementById()",
      "document.getElementByTag()"
    ],
    answer: "document.getElementById()"
  },
  {
    question: "Which Math method rounds a decimal number down to the nearest integer?",
    options: ["Math.ceil()", "Math.floor()", "Math.random()", "Math.abs()"],
    answer: "Math.floor()"
  },
  {
    question: "What does event.preventDefault() do in an event listener?",
    options: [
      "Stops the default browser action for that event",
      "Deletes the HTML element from the page",
      "Reloads the entire webpage",
      "Pauses all JavaScript timers"
    ],
    answer: "Stops the default browser action for that event"
  },
  {
    question: "Where does client-side form validation run?",
    options: [
      "Only on the database server",
      "In the user's web browser before sending data",
      "Inside the CSS stylesheet",
      "During zip file compression"
    ],
    answer: "In the user's web browser before sending data"
  }
];

// Quiz state variables
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let answeredCurrent = false;

// 2. Randomly shuffles a copy of the questions array (Fisher-Yates shuffle)
function shuffleQuestions() {
  shuffledQuestions = [...questions];
  for (let i = shuffledQuestions.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temp = shuffledQuestions[i];
    shuffledQuestions[i] = shuffledQuestions[randomIndex];
    shuffledQuestions[randomIndex] = temp;
  }
}

// 3. Starts a countdown timer for the current question
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 15;

  const timerEl = document.getElementById("timer");
  timerEl.textContent = `Time Left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answeredCurrent) {
        const feedbackEl = document.getElementById("feedback-section");
        const currentQ = shuffledQuestions[currentQuestionIndex];
        answeredCurrent = true;

        feedbackEl.textContent = `Time's up! Correct answer: ${currentQ.answer}`;
        feedbackEl.className = "feedback incorrect";

        disableOptions();
        document.getElementById("submit-btn").disabled = true;
        document.getElementById("next-btn").disabled = false;
      }
    }
  }, 1000);
}

// 4. Displays the current question and its answer options
function displayQuestion() {
  answeredCurrent = false;

  const currentQ = shuffledQuestions[currentQuestionIndex];
  const progressEl = document.getElementById("question-progress");
  const questionTextEl = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const feedbackEl = document.getElementById("feedback-section");
  const submitBtn = document.getElementById("submit-btn");
  const nextBtn = document.getElementById("next-btn");

  progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
  questionTextEl.textContent = currentQ.question;

  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  optionsContainer.innerHTML = "";

  currentQ.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quizOption";
    radio.value = option;
    radio.id = `option-${index}`;

    const span = document.createElement("span");
    span.textContent = option;

    label.appendChild(radio);
    label.appendChild(span);
    optionsContainer.appendChild(label);
  });

  submitBtn.disabled = false;
  nextBtn.disabled = true;

  nextBtn.textContent =
    currentQuestionIndex === shuffledQuestions.length - 1 ? "Finish Quiz" : "Next Question";

  startTimer();
}

// Helper to disable radio inputs once answered or timed out
function disableOptions() {
  const radios = document.querySelectorAll('input[name="quizOption"]');
  radios.forEach((radio) => {
    radio.disabled = true;
  });
}

// 5. Checks the selected answer, updates feedback, and increments score if right
function checkAnswer() {
  if (answeredCurrent) return;

  const selectedRadio = document.querySelector('input[name="quizOption"]:checked');
  const feedbackEl = document.getElementById("feedback-section");
  const scoreDisplayEl = document.getElementById("score-display");

  if (!selectedRadio) {
    feedbackEl.textContent = "Please select an answer before submitting.";
    feedbackEl.className = "feedback incorrect";
    return;
  }

  clearInterval(timerInterval);
  answeredCurrent = true;

  const currentQ = shuffledQuestions[currentQuestionIndex];
  const userAnswer = selectedRadio.value;

  if (userAnswer === currentQ.answer) {
    score++;
    feedbackEl.textContent = "Correct! Well done.";
    feedbackEl.className = "feedback correct";
  } else {
    feedbackEl.textContent = `Incorrect. The correct answer is: ${currentQ.answer}`;
    feedbackEl.className = "feedback incorrect";
  }

  scoreDisplayEl.textContent = `Current Score: ${score}`;
  disableOptions();
  document.getElementById("submit-btn").disabled = true;
  document.getElementById("next-btn").disabled = false;
}

// 6. Moves to the next question or shows final results if quiz is complete
function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
  } else {
    clearInterval(timerInterval);
    const quizSection = document.getElementById("quiz-section");
    const feedbackEl = document.getElementById("feedback-section");
    const submitBtn = document.getElementById("submit-btn");
    const nextBtn = document.getElementById("next-btn");
    const scoreDisplayEl = document.getElementById("score-display");
    const progressEl = document.getElementById("question-progress");
    const timerEl = document.getElementById("timer");

    quizSection.innerHTML = `
      <h2>Quiz Completed!</h2>
      <p>You answered ${score} out of ${shuffledQuestions.length} questions correctly.</p>
    `;
    feedbackEl.textContent = "";
    submitBtn.style.display = "none";
    nextBtn.style.display = "none";
    progressEl.textContent = "Completed";
    timerEl.textContent = "Time Left: 0s";
    scoreDisplayEl.textContent = `Final Score: ${score} / ${shuffledQuestions.length}`;
  }
}

// 7. Starts the quiz: shuffles questions, shows first question, and starts timer
function startQuiz() {
  shuffleQuestions();
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById("score-display").textContent = "Current Score: 0";
  displayQuestion();
}

// Automatically start the quiz when the page finishes loading
window.addEventListener("DOMContentLoaded", startQuiz);