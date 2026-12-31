
const wishes = [
  {
    title: "Happiness",
    text: "May your days be filled with genuine happiness, little surprises and countless reasons to smile."
  },
  {
    title: "Success",
    text: "May every bit of hard work take you closer to your dreams. I hope you achieve the things you've been working for."
  },
  {
    title: "Peace",
    text: "May you find peace in difficult moments, courage in uncertain times and comfort in the little things."
  },
  {
    title: "New Dreams",
    text: "May 2027 bring you exciting opportunities, new dreams and the confidence to follow your own path."
  },
  {
    title: "Good Health",
    text: "May you stay healthy, strong and full of energy throughout the year. Take care of yourself, always."
  },
  {
    title: "Beautiful Memories",
    text: "May this year give you moments that turn into beautiful memories you'll look back on with a smile."
  },
  {
    title: "Self-Belief",
    text: "Whenever life feels difficult, may you remember your own strength and never stop believing in yourself."
  },
  {
    title: "A Wonderful Year",
    text: "May 2027 be kinder, brighter and more beautiful than you imagined. You deserve a year full of good things."
  }
];

const nodes = [...document.querySelectorAll(".heart-node")];
const progress = document.getElementById("progress");
const instruction = document.getElementById("instruction");
const overlay = document.getElementById("messageOverlay");
const messageNumber = document.getElementById("messageNumber");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const nextWishBtn = document.getElementById("nextWishBtn");

const wishSection = document.getElementById("wishSection");
const friendSection = document.getElementById("friendSection");
const finishSection = document.getElementById("finishSection");

const friendAnswer = document.getElementById("friendAnswer");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");
const skipBtn = document.getElementById("skipBtn");
const finishBtn = document.getElementById("finishBtn");
// FINAL DIARY ELEMENTS
const diarySection = document.getElementById("diarySection");
const diaryIntro = document.getElementById("diaryIntro");
const diaryOpenBtn = document.getElementById("diaryOpenBtn");
const greetingSection = document.getElementById("greetingSection");

const diaryPages = document.querySelectorAll(".diary-page");
const diaryPageCount = document.getElementById("diaryPageCount");

const diaryPrev = document.getElementById("diaryPrev");
const diaryNext = document.getElementById("diaryNext");
const diaryFinish = document.getElementById("diaryFinish");

let diaryCurrentPage = 0;

let currentIndex = 0;
let activeIndex = -1;
let sending = false;

// Add your deployed Google Apps Script Web App URL here.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby4eCJn_RtmGFUkIqq1iFaoPF6Dgja19W1aonN0Y7ybPNdtlOZCcpCyP78pkY38Fnx3rQ/exec";

function updateProgress() {
  progress.textContent = `${currentIndex} / 8 WISHES DISCOVERED`;
}

function revealNext() {
  if (currentIndex >= wishes.length) {
    showFriendQuestion();
    return;
  }

  nodes[currentIndex].classList.add("visible", "next");
  instruction.textContent = `Tap heart ${currentIndex + 1} to discover your next wish.`;
}

function openWish(index) {
  if (index !== currentIndex || activeIndex !== -1) return;

  activeIndex = index;
  nodes[index].classList.remove("next");

  messageNumber.textContent = `WISH 0${index + 1}`;
  messageTitle.textContent = wishes[index].title;
  messageText.textContent = wishes[index].text;

  nextWishBtn.textContent =
    index === 7 ? "COMPLETE THE HEART ♡" : "NEXT LITTLE WISH →";

  overlay.classList.add("show");
}

nodes.forEach((node, index) => {
  node.addEventListener("click", () => openWish(index));
});

nextWishBtn.addEventListener("click", () => {
  if (activeIndex < 0) return;

  nodes[activeIndex].classList.add("done");
  nodes[activeIndex].classList.remove("next");

  currentIndex++;
  activeIndex = -1;

  overlay.classList.remove("show");
  updateProgress();

  if (currentIndex < wishes.length) {
    revealNext();
  } else {
    document.getElementById("heartStage").classList.add("complete");
    instruction.textContent = "Eight little wishes. One big heart. ♡";

    setTimeout(showFriendQuestion, 1600);
  }
});

function showFriendQuestion() {
  wishSection.style.display = "none";
  friendSection.classList.add("show");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showFinish() {
  friendSection.classList.remove("show");
  finishSection.classList.add("show");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

skipBtn.addEventListener("click", showFinish);

submitBtn.addEventListener("click", async () => {
  const answer = friendAnswer.value.trim();

  if (!answer) {
    formStatus.textContent = "Write something first, or choose Skip if you prefer.";
    return;
  }

  if (GOOGLE_SCRIPT_URL.includes("PASTE_YOUR")) {
    formStatus.textContent =
      "The Google Sheet connection is not set up yet. You can still skip this question.";
    return;
  }

  if (sending) return;

  sending = true;
  submitBtn.disabled = true;
  submitBtn.textContent = "SENDING...";

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
      },
      body: new URLSearchParams({
        answer: answer,
        page: "New Year 2027 Wishes"
      }).toString()
    });

    formStatus.textContent =
      "Your message has been sent. Thank you for sharing your thoughts!";
    submitBtn.textContent = "SENT ✓";

    setTimeout(showFinish, 1800);

  } catch (error) {
    formStatus.textContent =
      "Something went wrong. Please try again, or choose Skip.";
    submitBtn.disabled = false;
    submitBtn.textContent = "TRY AGAIN →";
    sending = false;
  }
});


/* =================================
   FINAL CHAPTER - DIARY EXPERIENCE
================================= */

// Open the black diary intro screen
if (finishBtn) {
  finishBtn.addEventListener("click", () => {
    finishSection.classList.remove("show");
    diaryIntro.classList.add("show");

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Open diary on book click
diaryOpenBtn.addEventListener("click", () => {
  diaryIntro.classList.remove("show");
  diarySection.classList.add("show");

  diaryCurrentPage = 0;
  showDiaryPage(0);

  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Show selected diary page with animation
function showDiaryPage(index, direction = "next") {
  if (index < 0 || index >= diaryPages.length) return;

  diaryCurrentPage = index;

  diaryPages.forEach((page, i) => {
    page.classList.remove(
      "active",
      "page-turn-next",
      "page-turn-prev"
    );

    if (i === index) {
      page.classList.add("active");

      // Restart animation
      void page.offsetWidth;

      page.classList.add(
        direction === "prev"
          ? "page-turn-prev"
          : "page-turn-next"
      );
    }
  });

  diaryPageCount.textContent =
    `${String(index + 1).padStart(2, "0")} / 04`;

  diaryPrev.style.display =
    index === 0 ? "none" : "inline-block";

  diaryNext.style.display =
    index === diaryPages.length - 1
      ? "none"
      : "inline-block";

  diaryFinish.style.display =
    index === diaryPages.length - 1
      ? "inline-block"
      : "none";
}

// Next page
diaryNext.addEventListener("click", () => {
  showDiaryPage(diaryCurrentPage + 1, "next");
});

// Previous page
diaryPrev.addEventListener("click", () => {
  showDiaryPage(diaryCurrentPage - 1, "prev");
});


// FINAL GREETING TO CLOSING SCENE

const closingSection =
  document.getElementById("closingSection");

diaryFinish.addEventListener("click", () => {

  diarySection.classList.remove("show");
  greetingSection.classList.add("show");

  window.scrollTo({ top: 0, behavior: "smooth" });

  // Automatically move to the final closing scene
  setTimeout(() => {

    greetingSection.classList.remove("show");
    closingSection.classList.add("show");

    window.scrollTo({ top: 0, behavior: "smooth" });
lockBackOnFinalScreen();
  }, 6000);

});

// CLOSE JOURNEY
const closeJourneyBtn = document.getElementById("closeJourneyBtn");
const closeNote = document.getElementById("closeNote");

if (closeJourneyBtn && closeNote) {
  closeJourneyBtn.addEventListener("click", () => {
    closeNote.classList.add("show");
    closeJourneyBtn.style.display = "none";
  });
}

// Show the first heart after the page settles.
setTimeout(revealNext, 900);
// PREVENT BACK NAVIGATION ON FINAL SCREEN

let finalBackGuardActive = false;

function lockBackOnFinalScreen() {
  if (finalBackGuardActive) return;

  finalBackGuardActive = true;

  history.pushState(
    { finalScreen: true },
    "",
    location.href
  );

  window.addEventListener("popstate", () => {
    if (closingSection.classList.contains("show")) {
      history.pushState(
        { finalScreen: true },
        "",
        location.href
      );

      closeNote.classList.add("show");
      closeJourneyBtn.style.display = "none";
    }
  });
}