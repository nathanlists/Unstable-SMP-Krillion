
const $ = (id) => document.getElementById(id);

const startScreen = $("start-screen");
const gameScreen = $("game-screen");
const resultScreen = $("result-screen");
const scoreDisplay = $("score");
const questionText = $("question-text");
const answerInput = $("answer-input");
const answerForm = $("answer-form");

const QUESTION_TIME = 25;
const MAX_QUESTIONS = 10;

let shuffledQuestions = [];
let currentIndex = 0;
let score = 0;
let results = [];
let timeLeft = QUESTION_TIME;
let timerInterval = null;
let advanceTimeout = null;
let celebrationOverlay = null;

// Character normalization
function normalize(value) {
  return value.trim().toLocaleLowerCase().replace(/\s+/g, " ");
}

// Character similarity using Levenshtein distance
function similarity(a, b) {
  if (a === b) return 1;
  if (!a.length || !b.length) return 0;

  const matrix = Array.from(
    { length: a.length + 1 },
    () => Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;

      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return 1 - matrix[a.length][b.length] /
    Math.max(a.length, b.length);
}

function findMatchingAnswer(input, answers) {
  const normalizedInput = normalize(input);

  let bestMatch = null;
  let bestSimilarity = 0;

  for (const answer of answers) {
    const matchScore = similarity(
      normalizedInput,
      normalize(answer.text)
    );

    if (matchScore > bestSimilarity) {
      bestSimilarity = matchScore;
      bestMatch = answer;
    }
  }

  return bestSimilarity >= 0.60 ? bestMatch : null;
}

// Randomize question order
function shuffle(items) {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

// Timer functions
function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function updateTimerDisplay() {
  const timer = $("timer");

  timer.textContent = `${timeLeft}s`;
  timer.classList.toggle("warning", timeLeft <= 5);
}

function startTimer() {
  stopTimer();

  timeLeft = QUESTION_TIME;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      stopTimer();
      timeExpired();
    }
  }, 1000);
}

// ONE IN A KRILLION animation
function showKrillionAnimation() {
  // Remove any previous celebration
  if (celebrationOverlay) {
    celebrationOverlay.remove();
  }

  const overlay = document.createElement("div");
  overlay.id = "krillion-celebration";

  overlay.innerHTML = `
    <div class="krillion-particles"></div>

    <div class="krillion-content">
      <div class="krillion-stars">✦ ✧ ✦</div>
      <h1>ONE IN A<br>KRILLION!</h1>
      <p>YOU FOUND THE RARE ONE</p>
      <div class="krillion-points">+10 POINTS</div>
      <div class="krillion-stars">✧ ✦ ✧</div>
    </div>
  `;

  const style = document.createElement("style");

  style.id = "krillion-animation-style";

  style.textContent = `
    #krillion-celebration {
      position: fixed;
      inset: 0;
      z-index: 999999;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      background: rgba(5, 10, 8, 0.97);
      animation: krillionFadeIn 0.25s ease-out;
    }

    .krillion-content {
      position: relative;
      z-index: 2;
      width: 100%;
      padding: 20px;
      text-align: center;
      animation: krillionPop 0.65s cubic-bezier(.2,1.5,.5,1);
    }

    .krillion-content h1 {
      color: #b7f34a;
      font-size: clamp(38px, 9vw, 90px);
      line-height: 1;
      font-weight: 700;
      letter-spacing: -0.06em;
      text-shadow:
        0 0 10px #b7f34a,
        0 0 30px #b7f34a,
        0 0 70px #b7f34a;
      animation: krillionGlow 0.6s infinite alternate;
    }

    .krillion-content p {
      color: white;
      font-family: 'DM Mono', monospace;
      letter-spacing: 3px;
      font-size: 12px;
    }

    .krillion-stars {
      color: #b7f34a;
      font-size: 42px;
      letter-spacing: 15px;
      animation: krillionSpin 4s linear infinite;
    }

    .krillion-points {
      display: inline-block;
      margin-top: 20px;
      padding: 12px 25px;
      border: 1px solid #b7f34a;
      border-radius: 50px;
      color: #b7f34a;
      font-weight: bold;
      font-size: 22px;
      box-shadow: 0 0 25px #b7f34a55;
    }

    .krillion-particles {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .krillion-particle {
      position: absolute;
      top: -20px;
      color: #b7f34a;
      font-size: 20px;
      animation: krillionFall linear forwards;
    }

    @keyframes krillionFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes krillionPop {
      0% { transform: scale(0.2); opacity: 0; }
      70% { transform: scale(1.12); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }

    @keyframes krillionGlow {
      from { filter: brightness(0.8); }
      to { filter: brightness(1.5); }
    }

    @keyframes krillionSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes krillionFall {
      to {
        transform: translateY(110vh) rotate(720deg);
        opacity: 0;
      }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(overlay);

  celebrationOverlay = overlay;

  // Generate falling particles
  const particles = overlay.querySelector(".krillion-particles");

  for (let i = 0; i < 65; i++) {
    const particle = document.createElement("span");

    particle.className = "krillion-particle";
    particle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
      (2 + Math.random() * 3) + "s";

    particle.style.animationDelay =
      Math.random() * 1.5 + "s";

    particles.appendChild(particle);
  }

  // Remove after celebration
  setTimeout(() => {
    overlay.remove();
    style.remove();
    celebrationOverlay = null;
  }, 2500);
}

// Start game
function startGame() {
  stopTimer();
  clearTimeout(advanceTimeout);

  if (celebrationOverlay) {
    celebrationOverlay.remove();
    celebrationOverlay = null;
  }

  if (!Array.isArray(QUESTIONS) || QUESTIONS.length === 0) {
    alert("Add at least one question to questions.js.");
    return;
  }

  shuffledQuestions = shuffle(QUESTIONS).slice(0, MAX_QUESTIONS);

  currentIndex = 0;
  score = 0;
  results = [];

  scoreDisplay.textContent = score;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  showQuestion();
}

// Display question
function showQuestion() {
  const item = shuffledQuestions[currentIndex];

  $("round-label").textContent =
    `QUESTION ${currentIndex + 1}`;

  $("progress-label").textContent =
    `${currentIndex + 1} / ${shuffledQuestions.length}`;

  $("progress-fill").style.width =
    `${(currentIndex / shuffledQuestions.length) * 100}%`;

  questionText.textContent = item.question;

  answerInput.value = "";
  $("feedback").textContent = "";

  answerInput.disabled = false;
  answerForm.querySelector("button").disabled = false;

  startTimer();
  answerInput.focus();
}

// Move to next question
function advanceQuestion() {
  currentIndex++;

  if (currentIndex < shuffledQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// Time expired
function timeExpired() {
  answerInput.disabled = true;
  answerForm.querySelector("button").disabled = true;

  $("feedback").textContent =
    "Time's up! Moving to the next question...";

  results.push({
    question: shuffledQuestions[currentIndex].question,
    answer: "Time ran out",
    points: 0,
    accepted: false
  });

  advanceTimeout = setTimeout(advanceQuestion, 1200);
}

// Submit answer
function submitAnswer(event) {
  event.preventDefault();

  const answer = answerInput.value.trim();

  if (!answer || timeLeft <= 0) return;

  const question = shuffledQuestions[currentIndex];

  const match = findMatchingAnswer(
    answer,
    question.answers
  );

  // Incorrect answer: allow retry
  if (!match) {
    $("feedback").textContent =
      "That answer isn't on the list. Try another answer!";

    answerInput.value = "";
    answerInput.focus();

    return;
  }

  stopTimer();

  const points = Math.max(0, Number(match.points) || 0);

  score += points;
  scoreDisplay.textContent = score;

  results.push({
    question: question.question,
    answer,
    points,
    accepted: true
  });

  answerInput.disabled = true;
  answerForm.querySelector("button").disabled = true;

  // Special 10-point event
  if (points === 10) {
    $("feedback").textContent =
      "ONE IN A KRILLION! You earned 10 points!";

    showKrillionAnimation();

    advanceTimeout = setTimeout(
      advanceQuestion,
      2700
    );

  } else {
    $("feedback").textContent =
      `Nice! "${match.text}" earned ${points} points!`;

    advanceTimeout = setTimeout(
      advanceQuestion,
      1100
    );
  }
}

// Final results
function showResults() {
  stopTimer();

  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  $("final-score").textContent = score;

  $("progress-fill").style.width = "100%";

  $("result-message").textContent =
    score >= 90
      ? "Incredible. You found some seriously rare answers."
      : score >= 55
      ? "Solid run. You avoided the obvious picks."
      : "Good start. Try thinking of answers people might overlook.";

  const container = $("round-results");
  container.innerHTML = "";

  results.forEach((result, index) => {
    const row = document.createElement("div");
    row.className = "result-row";

    const left = document.createElement("span");
    left.textContent = `${index + 1}. ${result.answer}`;

    const right = document.createElement("strong");
    right.textContent = `${result.points} pts`;

    row.append(left, right);
    container.append(row);
  });

  $("timer").textContent = "25s";
  $("timer").classList.remove("warning");
}

// Event listeners
$("start-button").addEventListener("click", startGame);

$("play-again-button").addEventListener(
  "click",
  startGame
);

answerForm.addEventListener(
  "submit",
  submitAnswer
);

// Question count
$("question-count").textContent =
  `${Math.min(QUESTIONS.length, MAX_QUESTIONS)} questions per game`;
