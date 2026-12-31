
const envelopeArea = document.getElementById("envelopeArea");
const envelope = document.getElementById("envelope");
const intro = document.getElementById("intro");
const tapText = document.getElementById("tapText");
const letterContent = document.getElementById("letterContent");
const continueBtn = document.getElementById("continueBtn");

let opened = false;

envelopeArea.addEventListener("click", () => {
  if (opened) return;

  opened = true;

  envelope.classList.add("open");
  tapText.textContent = "A LITTLE MESSAGE IS WAITING FOR YOU...";

  setTimeout(() => {
    intro.style.display = "none";
    letterContent.classList.add("show");
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, 1900);
});

continueBtn.addEventListener("click", () => {
  window.location.href = "wishes.html";
});
