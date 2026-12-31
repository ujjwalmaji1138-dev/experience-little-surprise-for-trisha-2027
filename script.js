
const CONFIG = {
  password: "TRISHA",

  clues: [
    {
      title: "CLUE 01",
      text: "Not every peaceful soul is distant. Some carry a warmth that makes strangers feel familiar."
    },
    {
      title: "CLUE 02",
      text: "Some people build walls around their thoughts. Others turn their feelings into words and make conversations feel like an open book."
    },
    {
      title: "CLUE 03",
      text: "Even a little thunder cannot change the warmth of someone's heart."
    },
    {
      title: "CLUE 04",
      text: "Some follow the path they are given, while others quietly create their own—even when the road isn't easy."
    }
  ]
};

// BACKGROUND STARS

const starField = document.getElementById("starField");
const particles = document.getElementById("particles");

for (let i = 0; i < 110; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.opacity = Math.random();
  starField.appendChild(star);
}

for (let i = 0; i < 24; i++) {
  const particle = document.createElement("div");
  particle.className = "particle";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.animationDuration =
    (7 + Math.random() * 9) + "s";
  particle.style.animationDelay =
    Math.random() * 10 + "s";
  particles.appendChild(particle);
}

// PASSWORD VISIBILITY

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";

  passwordInput.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "◎" : "◉";
});

// HINT SYSTEM

const hintBtn = document.getElementById("hintBtn");
const hintArea = document.getElementById("hintArea");
const clueTitle = document.getElementById("clueTitle");
const clueText = document.getElementById("clueText");
const clueProgress = document.getElementById("clueProgress");
const progressFill = document.getElementById("progressFill");
const nextClue = document.getElementById("nextClue");

let currentClue = 0;
let cluesStarted = false;

hintBtn.addEventListener("click", () => {
  const isOpen = hintArea.classList.toggle("show");

  if (isOpen && !cluesStarted) {
    cluesStarted = true;
    displayClue();
  }

  hintBtn.innerHTML = isOpen
    ? "<span>×</span> Hide Hints"
    : "<span>?</span> Need a Hint?";
});

function displayClue() {
  const clue = CONFIG.clues[currentClue];

  clueTitle.textContent = clue.title;
  clueText.textContent = clue.text;

  clueProgress.textContent =
    `CLUE 0${currentClue + 1} / 04`;

  progressFill.style.width =
    ((currentClue + 1) / CONFIG.clues.length * 100) + "%";

  nextClue.textContent =
    currentClue === CONFIG.clues.length - 1
      ? "↻ READ ALL CLUES AGAIN"
      : "REVEAL NEXT CLUE →";

  clueText.style.animation = "none";
  void clueText.offsetWidth;
  clueText.style.animation = "fadeIn .5s ease";
}

nextClue.addEventListener("click", () => {
  if (currentClue === CONFIG.clues.length - 1) {
    currentClue = 0;
  } else {
    currentClue++;
  }

  displayClue();
});

// PASSWORD CHECK

const unlockBtn = document.getElementById("unlockBtn");
const message = document.getElementById("message");
const gateScreen = document.getElementById("gateScreen");
const successScreen = document.getElementById("successScreen");

function checkPassword() {
  const entered = passwordInput.value.trim().toUpperCase();

  if (!entered) {
    message.textContent =
      "A little guess is needed to unlock this mystery.";
    return;
  }

  if (entered === CONFIG.password) {
    message.textContent = "";
    unlockBtn.disabled = true;

    gateScreen.style.transition = "opacity 1.2s ease";
    gateScreen.style.transform = "scale(1.03)";
    gateScreen.style.opacity = "0";

    setTimeout(() => {
      gateScreen.style.display = "none";
      successScreen.classList.add("show");
    }, 1200);

  } else {
    message.textContent =
      "Not quite! Take another look at the clues. ✦";

    passwordInput.value = "";
    passwordInput.focus();
  }
}

unlockBtn.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkPassword();
  }
});
