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
let audioCtx = null;

function getAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// Soft paper-rustle made with Web Audio: no MP3/file needed.
function pageSound(direction = 1) {
  try {
    const ctx = getAudio();
    const now = ctx.currentTime;

    const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.16, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.4) * 0.16;
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(direction > 0 ? 2600 : 1900, now);
    filter.Q.value = 0.65;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(now);

    // A very quiet low paper "thump" at the end.
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(105, now + 0.10);
    og.gain.setValueAtTime(0.0001, now);
    og.gain.exponentialRampToValueAtTime(0.018, now + 0.11);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(og).connect(ctx.destination);
    osc.start(now + 0.08);
    osc.stop(now + 0.2);
  } catch (_) {}
}

function render(animateSound = false) {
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

  if (animateSound) pageSound(1);
}

function goTo(n, sound = true) {
  const next = Math.max(0, Math.min(total, n));
  if (next === current) return;
  const direction = next > current ? 1 : -1;
  current = next;
  render(false);
  if (sound) pageSound(direction);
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

// Touch swipe.
let startX = 0;
let startY = 0;
book.addEventListener("touchstart", e => {
  startX = e.changedTouches[0].clientX;
  startY = e.changedTouches[0].clientY;
}, {passive:true});

book.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    goTo(current + (dx < 0 ? 1 : -1));
  }
}, {passive:true});

// Mouse drag gesture.
let dragging = false;
let dragStart = 0;
book.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  dragging = true;
  dragStart = e.clientX;
  book.setPointerCapture?.(e.pointerId);
});
book.addEventListener("pointerup", e => {
  if (!dragging) return;
  dragging = false;
  const dx = e.clientX - dragStart;
  if (Math.abs(dx) > 65) goTo(current + (dx < 0 ? 1 : -1));
});
book.addEventListener("pointercancel", () => dragging = false);

render(false);
