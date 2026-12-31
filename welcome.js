
const beginBtn = document.getElementById("beginBtn");

beginBtn.addEventListener("click", () => {
  document.body.classList.add("leaving");

  beginBtn.disabled = true;

  setTimeout(() => {
    window.location.href = "memory.html";
  }, 850);
});
