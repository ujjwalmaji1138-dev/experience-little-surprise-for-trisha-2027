
const continueBtn = document.getElementById("continueBtn");

continueBtn.addEventListener("click", () => {
  continueBtn.disabled = true;
  continueBtn.innerHTML = "A NEW BEGINNING AWAITS... ✦";

  document.querySelector(".page").style.transition = "opacity 0.8s ease";
  document.querySelector(".page").style.opacity = "0";

  setTimeout(() => {
    window.location.href = "newyear.html";
  }, 850);
});
