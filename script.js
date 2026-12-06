/**
 * ============================================================
 * EASY PERSONALIZATION CONFIG
 * Edit any of these values to make the page extra personal!
 * ============================================================
 */
const CONFIG = {
  // Her name or cute nickname (leave "" for "Hey you" / "my favorite person")
  herName: "Mabi",

  // Your name for the signature (leave "" for "— Yours, always")
  yourName: "Nachi",

  // Optional custom love note on the celebration screen (leave "" for default)
  celebrationNote: "I can't wait to count down from ten with you, Mabi, and start the new year right. 💘",

  // Optional secret word / passcode gate (e.g. "0514" or an inside joke).
  // Leave "" to skip the passcode screen and open straight to the envelope!
  passcode: "",
  passcodeHint: "Enter our secret word to open your New Year note.",
};

// ============================================================
// Dynamic Target Year & Live Countdown
// ============================================================
function getTargetNewYear() {
  const now = new Date();
  // If it's Jan 1st before noon, celebrate the current year; otherwise count down to next year.
  if (now.getMonth() === 0 && now.getDate() === 1) {
    return now.getFullYear();
  }
  return now.getFullYear() + 1;
}

const TARGET_YEAR = getTargetNewYear();

function initPersonalization() {
  document.querySelectorAll(".target-year").forEach((el) => {
    el.textContent = String(TARGET_YEAR);
  });

  const serialEl = document.getElementById("ticket-serial");
  if (serialEl) serialEl.textContent = `NYE-${TARGET_YEAR}`;

  if (CONFIG.herName.trim()) {
    const name = CONFIG.herName.trim();
    document.getElementById("envelope-to").textContent = `For ${name}`;
    document.getElementById("ask-greeting").textContent = `Hey ${name} ✨`;
  }

  if (CONFIG.yourName.trim()) {
    document.getElementById("ask-signature").textContent = `— Love, ${CONFIG.yourName.trim()}`;
  }

  if (CONFIG.celebrationNote.trim()) {
    document.getElementById("yes-message").textContent = CONFIG.celebrationNote.trim();
  }

  if (CONFIG.passcode.trim()) {
    document.getElementById("gate-hint").textContent = CONFIG.passcodeHint;
  }
}

function updateCountdown() {
  const labelEl = document.getElementById("countdown-label");
  const timeEl = document.getElementById("countdown-time");
  const now = new Date();
  const midnight = new Date(TARGET_YEAR, 0, 1, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();

  if (diff <= 0) {
    labelEl.textContent = `Happy ${TARGET_YEAR}!`;
    timeEl.textContent = "It's kiss o'clock 💋";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const pad = (n) => String(n).padStart(2, "0");
  labelEl.textContent = `Counting down to ${TARGET_YEAR}`;
  timeEl.textContent = `${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
}

// ============================================================
// Stage Management
// ============================================================
const gateStage = document.getElementById("gate-stage");
const envelopeStage = document.getElementById("envelope-stage");
const askStage = document.getElementById("ask-stage");
const yesStage = document.getElementById("yes-stage");

function showStage(stageToShow) {
  [gateStage, envelopeStage, askStage, yesStage].forEach((s) => {
    s.classList.toggle("hidden", s !== stageToShow);
  });
}

// ============================================================
// Optional Secret Passcode Gate
// ============================================================
const gateForm = document.getElementById("gate-form");
const gateInput = document.getElementById("gate-input");
const gateError = document.getElementById("gate-error");

if (CONFIG.passcode.trim()) {
  showStage(gateStage);
  gateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = gateInput.value.trim().toLowerCase();
    const expected = CONFIG.passcode.trim().toLowerCase();
    if (entered === expected) {
      gateError.textContent = "";
      showStage(envelopeStage);
    } else {
      gateError.textContent = "Hmm, not quite! Try again 🥺";
      gateInput.select();
    }
  });
} else {
  showStage(envelopeStage);
}

// ============================================================
// Stage 1: Envelope Reveal
// ============================================================
const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const envelopeBox = document.getElementById("envelope-box");
let envelopeOpened = false;

openEnvelopeBtn.addEventListener("click", (e) => {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelopeBox.classList.add("is-opening");

  const rect = envelopeBox.getBoundingClientRect();
  spawnFloatingPops(rect.left + rect.width / 2, rect.top + rect.height * 0.45, ["✨", "💖", "💌", "✨"], 8);

  setTimeout(() => {
    showStage(askStage);
  }, 620);
});

// ============================================================
// Stage 2: Playful "No" Dodge & Adorable Cat Reactions
// ============================================================
const askImage = document.getElementById("ask-image");
const illustrationFrame = document.getElementById("illustration-frame");
const moodCaption = document.getElementById("mood-caption");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const buttonArena = document.getElementById("button-arena");

const NO_STEPS = [
  {
    image: "assets/cat-shy-pleading.jpg",
    alt: "Pleading cute kitten in a gold party hat holding a pink heart",
    caption: "Wait… look at these sparkling eyes 🥺 Are you suuuure?",
    noText: "Still thinking…",
  },
  {
    image: "assets/black-cat-heart.svg",
    alt: "Cute black cat wearing a gold party hat and holding a big pink Love You heart",
    caption: "What if I promise unlimited hugs & forehead kisses too?",
    noText: "Nice try!",
  },
  {
    image: "assets/hey-you-cat.jpg",
    alt: "Funny close-up orange cat saying HEY YOU YES YOU I LOVE YOU",
    caption: "HEY YOU. YES YOU. I LOVE YOU. (Please say yes 😭)",
    noText: "Okay maybe…",
  },
  {
    image: "assets/cat-shy-pleading.jpg",
    alt: "Pleading cute kitten holding a heart with rosy cheeks",
    caption: "My tiny New Year's party hat is literally trembling right now…",
    noText: "Last chance!",
  },
  {
    image: "assets/cats-new-year-ask.jpg",
    alt: "Two cozy cats in party hats smiling warmly",
    caption: "The 'No' button officially retired for the night. Only one choice left! 💘",
    noText: "Okay fine, YES! 💖",
    converted: true,
  },
];

// Preload reaction assets so swaps are instant
["assets/cat-shy-pleading.jpg", "assets/black-cat-heart.svg", "assets/hey-you-cat.jpg", "assets/cats-kiss-celebration.jpg"].forEach(
  (src) => {
    const img = new Image();
    img.src = src;
  }
);

let noCount = 0;

function swapAskScene(step) {
  illustrationFrame.classList.add("is-swapping");
  setTimeout(() => {
    askImage.src = step.image;
    askImage.alt = step.alt;
    moodCaption.textContent = step.caption;
    illustrationFrame.classList.remove("is-swapping");
  }, 150);
}

function nudgeNoButton() {
  // Gently shift within safe bounds so it stays playful and never clips off-screen
  const maxX = Math.min(48, Math.floor(buttonArena.clientWidth * 0.14));
  const maxY = 14;
  const offsetX = (Math.random() * 2 - 1) * maxX;
  const offsetY = (Math.random() * 2 - 1) * maxY;
  noBtn.style.transform = `translate(${offsetX.toFixed(0)}px, ${offsetY.toFixed(0)}px)`;
}

function handleNoInteraction(e) {
  if (noCount >= NO_STEPS.length) {
    // Once converted, clicking it says YES!
    triggerYesCelebration(e);
    return;
  }

  const step = NO_STEPS[noCount];
  noCount += 1;

  swapAskScene(step);
  noBtn.textContent = step.noText;

  // Make the Yes button slightly bigger & warmer each time
  const yesScale = Math.min(1 + noCount * 0.055, 1.24);
  yesBtn.style.transform = `scale(${yesScale.toFixed(3)})`;

  if (step.converted) {
    noBtn.classList.add("is-converted");
    noBtn.style.transform = "translate(0, 0)";
  } else {
    nudgeNoButton();
  }
}

noBtn.addEventListener("click", handleNoInteraction);

// Playful dodge on desktop mouse hover for the first 2 attempts
noBtn.addEventListener("mouseenter", () => {
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && noCount < 2) {
    handleNoInteraction();
  }
});

// ============================================================
// Stage 3: Celebration + Practice Kisses
// ============================================================
let celebrationActive = false;
let kissCount = 0;
const practiceKissBtn = document.getElementById("practice-kiss-btn");
const kissCounterEl = document.getElementById("kiss-counter");
const replayBtn = document.getElementById("replay-btn");

function triggerYesCelebration(e) {
  showStage(yesStage);
  celebrationActive = true;

  const cx = e && e.clientX ? e.clientX : window.innerWidth / 2;
  const cy = e && e.clientY ? e.clientY : window.innerHeight / 2;
  spawnFloatingPops(cx, cy, ["💋", "💖", "✨", "🎆", "💘"], 16);

  // Kick off an immediate celebratory volley of pastel fireworks
  for (let i = 0; i < 5; i++) {
    setTimeout(() => launchFirework(), i * 240);
  }
}

yesBtn.addEventListener("click", triggerYesCelebration);

practiceKissBtn.addEventListener("click", (e) => {
  kissCount += 1;
  const rect = practiceKissBtn.getBoundingClientRect();
  const x = e.clientX || rect.left + rect.width / 2;
  const y = e.clientY || rect.top;

  spawnFloatingPops(x, y, ["💋", "💕", "✨", "🥰"], 7);
  launchFirework(x, Math.max(90, y - 140));

  const messages = [
    "1 practice kiss banked! 💋",
    "2 practice kisses! (We're getting really good at this)",
    "3 kisses! Midnight can't come fast enough ✨",
  ];
  kissCounterEl.textContent =
    kissCount <= messages.length
      ? messages[kissCount - 1]
      : `${kissCount} practice kisses banked & counting! 💘`;
});

replayBtn.addEventListener("click", () => {
  celebrationActive = false;
  envelopeOpened = false;
  noCount = 0;
  kissCount = 0;

  envelopeBox.classList.remove("is-opening");
  askImage.src = "assets/cats-new-year-ask.jpg";
  askImage.alt = "Two adorable cats in gold New Year party hats with hearts and fairy lights";
  moodCaption.textContent = "Before the clock strikes twelve, there's only one person I want right next to me...";
  yesBtn.style.transform = "";
  noBtn.style.transform = "";
  noBtn.textContent = "Hmm, let me think…";
  noBtn.classList.remove("is-converted");
  kissCounterEl.textContent = "";

  showStage(envelopeStage);
});

// ============================================================
// Floating Kisses / Hearts Helper
// ============================================================
const burstLayer = document.getElementById("burst-layer");

function spawnFloatingPops(x, y, symbols, count = 8) {
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "floating-pop";
    span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    span.style.left = `${x + (Math.random() - 0.5) * 70}px`;
    span.style.top = `${y + (Math.random() - 0.5) * 30}px`;
    span.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    span.style.setProperty("--rot", `${(Math.random() - 0.5) * 36}deg`);
    span.style.animationDelay = `${i * 35}ms`;
    burstLayer.appendChild(span);
    setTimeout(() => span.remove(), 1500);
  }
}

// ============================================================
// Starry Night & Celebratory Pastel Fireworks Canvas
// ============================================================
const canvas = document.getElementById("sky-canvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let stars = [];
let particles = [];

const FIREWORK_COLORS = ["#FFE08A", "#FF8EB3", "#FFC2D6", "#FFF5D6", "#FFB570", "#E5B8FF"];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const starCount = Math.min(95, Math.floor((width * height) / 11000));
  stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.4,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.015 + 0.006,
  }));
}

function launchFirework(targetX, targetY) {
  const x = targetX ?? width * (0.16 + Math.random() * 0.68);
  const y = targetY ?? height * (0.14 + Math.random() * 0.36);
  const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
  const count = 30;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
    const speed = 1.6 + Math.random() * 3.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.012 + Math.random() * 0.01,
      size: 2 + Math.random() * 2.2,
      color,
    });
  }
}

let lastAutoFirework = 0;

function animateSky(timestamp) {
  ctx.clearRect(0, 0, width, height);

  // Twinkling stars
  for (const s of stars) {
    s.phase += s.speed;
    const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 241, 214, ${alpha.toFixed(3)})`;
    ctx.fill();
  }

  // Gentle periodic celebration fireworks
  if (celebrationActive && timestamp - lastAutoFirework > 1550) {
    lastAutoFirework = timestamp;
    launchFirework();
  }

  // Update & draw firework sparkles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.045; // soft gravity
    p.vx *= 0.985;
    p.vy *= 0.985;
    p.life -= p.decay;

    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = Math.max(0, p.life);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  requestAnimationFrame(animateSky);
}

// ============================================================
// Init
// ============================================================
initPersonalization();
updateCountdown();
setInterval(updateCountdown, 1000);
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
requestAnimationFrame(animateSky);
