
const countdownScreen = document.getElementById("countdownScreen");
const countNumber = document.getElementById("countNumber");
const yearScreen = document.getElementById("yearScreen");
const lastDigit = document.getElementById("lastDigit");
const yearLabel = document.getElementById("yearLabel");
const correctionText = document.getElementById("correctionText");
const finalScreen = document.getElementById("finalScreen");
const sky = document.getElementById("sky");

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Countdown: 5, 4, 3, 2, 1
async function startCountdown() {
  for (let count = 5; count >= 1; count--) {
    countNumber.textContent = count;
    countNumber.style.animation = "none";
    void countNumber.offsetWidth;
    countNumber.style.animation = "countPop 0.85s ease";
    await wait(1000);
  }

  countdownScreen.classList.add("hidden");
  showWrongYear();
}

// The unexpected 2026 moment
async function showWrongYear() {
  yearScreen.classList.remove("hidden");
  document.body.classList.add("error-mode");

  await wait(2400);

  correctionText.classList.remove("hidden");
  lastDigit.classList.add("fade-out");

  await wait(1200);

  lastDigit.textContent = "7";
  lastDigit.classList.remove("fade-out");

  yearLabel.textContent = "THAT'S MORE LIKE IT!";
  correctionText.textContent = "Now that's the right year!";

  await wait(1800);

  startCelebration();
}

const colors = [
  "#ffd166",
  "#ff6b9d",
  "#7ee8fa",
  "#ffffff",
  "#b8a1ff",
  "#8ee3a1"
];

function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

// Decorative fireworks
function createFirework() {
  const firework = document.createElement("div");

  firework.className = "firework";
  firework.style.left = (8 + Math.random() * 84) + "%";
  firework.style.top = (8 + Math.random() * 65) + "%";
  firework.style.color = randomColor();

  sky.appendChild(firework);

  setTimeout(() => firework.remove(), 1500);
}

// Floating balloons
function createBalloon() {
  const balloon = document.createElement("div");

  balloon.className = "balloon";
  balloon.style.left = Math.random() * 95 + "%";
  balloon.style.background = randomColor();
  balloon.style.animationDuration = (6 + Math.random() * 5) + "s";

  sky.appendChild(balloon);

  setTimeout(() => balloon.remove(), 12000);
}

// Falling confetti
function createConfetti() {
  const piece = document.createElement("div");

  piece.className = "confetti";
  piece.style.left = Math.random() * 100 + "%";
  piece.style.background = randomColor();
  piece.style.animationDuration = (3 + Math.random() * 4) + "s";

  sky.appendChild(piece);

  setTimeout(() => piece.remove(), 8000);
}

// Final celebration
function startCelebration() {
  document.body.classList.remove("error-mode");
  document.body.classList.add("celebrating");

  yearScreen.classList.add("hidden");
  finalScreen.classList.remove("hidden");

document.body.classList.add("photo-background");
  
  // Initial celebration burst
  for (let i = 0; i < 14; i++) {
    setTimeout(createFirework, i * 220);
  }

  for (let i = 0; i < 20; i++) {
    setTimeout(createBalloon, i * 250);
  }

  for (let i = 0; i < 100; i++) {
    setTimeout(createConfetti, i * 55);
  }

  // Continuous gentle effects
  setInterval(createFirework, 1100);
  setInterval(createBalloon, 1900);
  setInterval(createConfetti, 250);
}

// Go to the next page
document.getElementById("nextBtn").addEventListener("click", () => {
  window.location.href = "letter.html";
});

// Start everything
startCountdown();
