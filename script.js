const book = document.getElementById("book");
const cover = document.querySelector(".book-cover");
const pages = [...document.querySelectorAll(".right-page")];
const backCover = document.querySelector(".back-cover");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const pageCounter = document.getElementById("pageCounter");
const toc = document.getElementById("toc");

let current = 0;
const total = 6;

function render() {
  // Cover opens first, then each paper turns from right to left.
  cover.style.transform = current >= 1 ? "rotateY(-180deg)" : "rotateY(0deg)";
  cover.style.zIndex = current >= 1 ? 0 : 20;

  pages.forEach((page, i) => {
    const pageNumber = i + 2;
    if (pageNumber <= current) {
      page.style.transform = "rotateY(-180deg)";
      page.style.zIndex = 2 + i;
    } else {
      page.style.transform = "rotateY(0deg)";
      page.style.zIndex = 10 - i;
    }
  });

  backCover.style.zIndex = current === total ? 30 : 0;

  const pct = Math.max(0, Math.min(100, (current / total) * 100));
  progressBar.style.width = pct + "%";
  pageCounter.textContent = `পৃষ্ঠা ${Math.max(1, current)} / ${total}`;

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === total;
  prevBtn.style.opacity = current === 0 ? ".35" : "1";
  nextBtn.style.opacity = current === total ? ".35" : "1";
}

function goTo(n) {
  current = Math.max(0, Math.min(total, n));
  render();
}

nextBtn.addEventListener("click", () => goTo(current + 1));
prevBtn.addEventListener("click", () => goTo(current - 1));

document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") goTo(current + 1);
  if (e.key === "ArrowLeft") goTo(current - 1);
});

document.getElementById("restartBtn").addEventListener("click", () => goTo(0));

document.getElementById("tocBtn").addEventListener("click", () => toc.classList.add("open"));
document.getElementById("closeToc").addEventListener("click", () => toc.classList.remove("open"));

document.querySelectorAll("[data-goto]").forEach(btn => {
  btn.addEventListener("click", () => {
    goTo(Number(btn.dataset.goto));
    toc.classList.remove("open");
  });
});

toc.addEventListener("click", e => {
  if (e.target === toc) toc.classList.remove("open");
});

// Touch swipe for mobile.
let startX = 0;
book.addEventListener("touchstart", e => startX = e.changedTouches[0].clientX, {passive:true});
book.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 45) goTo(current + (dx < 0 ? 1 : -1));
}, {passive:true});

render();
