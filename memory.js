
const memories = [
  {
    image: "photos/p1.jpg.jpeg",
    title: "A Little Beginning",
    caption: "Every memorable journey starts with little moments."
  },
  {
    image: "photos/p2.jpg.jpeg",
    title: "A Random Moment",
    caption: "Sometimes the simplest moments become special."
  },
  {
    image: "photos/p3.jpg.jpeg",
    title: "Little Conversations",
    caption: "A few words can sometimes brighten an ordinary day."
  },
  {
    image: "photos/p4.jpg.jpeg",
    title: "A Happy Frame",
    caption: "Some moments deserve a place in our memories."
  },
  {
    image: "photos/p5.jpg.jpeg",
    title: "Just Another Day",
    caption: "Nothing extraordinary, just a moment worth keeping."
  },
  {
    image: "photos/p6.jpg.jpeg",
    title: "A New Memory",
    caption: "A little moment added to the collection."
  },
  {
    image: "photos/p7.jpg.jpeg",
    title: "The Little Things",
    caption: "It's often the little things that make a day memorable."
  },
  {
    image: "photos/p8.jpg.jpeg",
    title: "A Beautiful Moment",
    caption: "Some memories are best kept just as they are."
  },
  {
    image: "photos/p9.jpg.jpeg",
    title: "One More Memory",
    caption: "Another little frame from a year gone by."
  },
  {
    image: "photos/p10.jpg.jpeg",
    title: "A Year to Remember",
    caption: "And here is one more memory to complete the collection."
  }
];

let currentIndex = 0;

const photo = document.getElementById("memoryPhoto");
const placeholder = document.getElementById("photoPlaceholder");
const number = document.getElementById("photoNumber");
const title = document.getElementById("captionTitle");
const caption = document.getElementById("captionText");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const nextBtn = document.getElementById("nextBtn");

function showMemory(index) {
  const memory = memories[index];

  photo.style.display = "none";
  placeholder.style.display = "flex";

  photo.onload = () => {
    photo.style.display = "block";
    placeholder.style.display = "none";
  };

  photo.onerror = () => {
    photo.style.display = "none";
    placeholder.style.display = "flex";
  };

  photo.src = memory.image;

  number.textContent =
    String(index + 1).padStart(2, "0") + " / 10";

  title.textContent = memory.title;
  caption.textContent = memory.caption;

  progressFill.style.width =
    ((index + 1) / memories.length * 100) + "%";

  progressText.textContent =
    String(index + 1).padStart(2, "0") + " OF 10 MEMORIES";

  nextBtn.innerHTML =
    index === memories.length - 1
      ? "VIEW THE ALBUM <span>✧</span>"
      : "NEXT MEMORY <span>→</span>";
}

function showAlbum() {
  document.getElementById("memoryStage").classList.add("hidden");
  document.getElementById("albumStage").classList.remove("hidden");

  const albumGrid = document.getElementById("albumGrid");

  memories.forEach((memory, index) => {
    const item = document.createElement("div");
    item.className = "album-item";

    const img = document.createElement("img");
    img.src = memory.image;
    img.alt = memory.title;

    const empty = document.createElement("div");
    empty.className = "album-placeholder";
    empty.textContent = "✦";

    img.onload = () => {
      img.style.display = "block";
      empty.style.display = "none";
    };

    img.onerror = () => {
      img.style.display = "none";
      empty.style.display = "flex";
    };

    const label = document.createElement("span");
    label.textContent = String(index + 1).padStart(2, "0");

    item.appendChild(img);
    item.appendChild(empty);
    item.appendChild(label);

    albumGrid.appendChild(item);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < memories.length - 1) {
    currentIndex++;
    showMemory(currentIndex);
  } else {
    showAlbum();
  }
});

document.getElementById("continueBtn").addEventListener("click", () => {
  window.location.href = "apology.html";
});

showMemory(0);
