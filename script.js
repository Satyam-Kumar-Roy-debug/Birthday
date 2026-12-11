// =====================================================
// Sweety Beta's 12th December Birthday Website Script
// =====================================================

const state = {
  joyScore: 0,
  popsCount: 0,
  quests: {
    gift: false,
    pops: false,
    quiz: false,
    memory: false,
    scratch: false,
  },
  isPlayingTune: false,
};

// DOM Elements
const joyScoreEl = document.getElementById("joy-score");
const questCountEl = document.getElementById("quest-count");
const questStatusTextEl = document.getElementById("quest-status-text");
const progressFillEl = document.getElementById("progress-fill");
const popProgressEl = document.getElementById("pop-progress");

const countdownBox = document.getElementById("countdown-box");
const countdownLabel = document.getElementById("countdown-label");
const countdownGrid = document.getElementById("countdown-grid");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const carouselTrack = document.getElementById("carousel-track");
const carouselDotsEl = document.getElementById("carousel-dots");

const giftBoxBtn = document.getElementById("gift-box-btn");
const giftNoteEl = document.getElementById("gift-note");

const celebrateBtn = document.getElementById("celebrate-btn");
const spawnBalloonsBtn = document.getElementById("spawn-balloons-btn");
const floatingLayer = document.getElementById("floating-layer");
const musicBtn = document.getElementById("music-btn");

// =====================================================
// 1. Web Audio API (Offline Cute Sound Effects & Tune)
// =====================================================
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration = 0.15, type = "sine", volume = 0.12) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

function playPopSound() {
  playTone(620, 0.08, "triangle", 0.15);
  setTimeout(() => playTone(880, 0.08, "sine", 0.1), 40);
}

function playHappyBirthdayTune() {
  if (state.isPlayingTune) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  state.isPlayingTune = true;
  musicBtn.classList.add("active");
  musicBtn.textContent = "\uD83C\uDFB5 Playing...";

  // Classic Happy Birthday melody notes (Hz, duration in ms)
  const melody = [
    [261.6, 250], [261.6, 250], [293.7, 450], [261.6, 450], [349.2, 450], [329.6, 750],
    [261.6, 250], [261.6, 250], [293.7, 450], [261.6, 450], [392.0, 450], [349.2, 750],
    [261.6, 250], [261.6, 250], [523.3, 450], [440.0, 450], [349.2, 450], [329.6, 450], [293.7, 700],
    [466.2, 250], [466.2, 250], [440.0, 450], [349.2, 450], [392.0, 450], [349.2, 850],
  ];

  let elapsed = 0;
  melody.forEach(([freq, dur]) => {
    setTimeout(() => {
      playTone(freq, dur / 1000 * 0.9, "sine", 0.14);
    }, elapsed);
    elapsed += dur;
  });

  setTimeout(() => {
    state.isPlayingTune = false;
    musicBtn.classList.remove("active");
    musicBtn.textContent = "\uD83C\uDFB5 Tune";
  }, elapsed + 100);
}

musicBtn.addEventListener("click", playHappyBirthdayTune);

// =====================================================
// 2. Score & Quest Progress Helpers
// =====================================================
function addJoy(points) {
  state.joyScore += points;
  joyScoreEl.textContent = state.joyScore;
}

function updateQuestsUI() {
  const keys = Object.keys(state.quests);
  const completedCount = keys.filter((k) => state.quests[k]).length;
  const total = keys.length;
  questCountEl.textContent = `${completedCount} / ${total}`;
  questStatusTextEl.textContent =
    completedCount === total
      ? "All quests completed! Happy Birthday Sweety Beta!"
      : `${completedCount} of ${total} completed`;
  progressFillEl.style.width = `${(completedCount / total) * 100}%`;

  keys.forEach((key) => {
    const el = document.getElementById(`quest-${key}`);
    if (el) el.classList.toggle("completed", state.quests[key]);
  });
}

// =====================================================
// 3. Countdown to 12th December
// =====================================================
function updateCountdown() {
  const now = new Date();
  const isDec12Today = now.getMonth() === 11 && now.getDate() === 12;

  if (isDec12Today) {
    countdownLabel.textContent = "\uD83C\uDF89 Today is 12th December!";
    countdownGrid.innerHTML =
      '<div class="birthday-live-banner" style="grid-column: 1 / -1;">Happy Birthday Sweety Beta! Let\'s Celebrate!</div>';
    return;
  }

  let targetYear = now.getFullYear();
  if (now.getMonth() === 11 && now.getDate() > 12) {
    targetYear += 1;
  }
  const targetDate = new Date(targetYear, 11, 12, 0, 0, 0); // Month 11 = December
  const diff = targetDate - now;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(d).padStart(2, "0");
  hoursEl.textContent = String(h).padStart(2, "0");
  minutesEl.textContent = String(m).padStart(2, "0");
  secondsEl.textContent = String(s).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =====================================================
// 4. Confetti Engine (Pink, White, Red, Gold)
// =====================================================
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const CONFETTI_COLORS = ["#ff3b6b", "#ff7597", "#ffc2d4", "#ffffff", "#e11d48", "#fbbf24"];

function launchConfetti(count = 90) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.35 - 20,
      w: Math.random() * 9 + 5,
      h: Math.random() * 6 + 4,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * 4 + 2.5,
      rotation: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      life: 1,
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.y < canvas.height + 30 && p.life > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.rotation += p.vr;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }

  requestAnimationFrame(animateConfetti);
}
animateConfetti();

celebrateBtn.addEventListener("click", () => {
  playPopSound();
  launchConfetti(110);
  addJoy(5);
});

// =====================================================
// 5. Continuous Automatic Photo Carousel (1 image at a time)
// =====================================================
function initPhotoCarousel() {
  if (!carouselTrack) return;
  const originalSlides = Array.from(carouselTrack.children);
  const totalSlides = originalSlides.length;
  if (totalSlides === 0) return;

  // Clone first slide so forward sliding wraps seamlessly without jumping backward
  const firstClone = originalSlides[0].cloneNode(true);
  firstClone.setAttribute("aria-hidden", "true");
  carouselTrack.appendChild(firstClone);

  let currentIndex = 0;
  let autoTimer = null;

  // Build indicator dots
  carouselDotsEl.innerHTML = "";
  const dots = originalSlides.map((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot" + (idx === 0 ? " active" : "");
    dot.setAttribute("aria-label", `View photo ${idx + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(idx);
      restartAutoSlide();
    });
    carouselDotsEl.appendChild(dot);
    return dot;
  });

  function updateDots(activeIdx) {
    const normalized = activeIdx % totalSlides;
    dots.forEach((d, i) => d.classList.toggle("active", i === normalized));
  }

  function goToSlide(index, animate = true) {
    currentIndex = index;
    carouselTrack.style.transition = animate
      ? "transform 0.7s cubic-bezier(0.45, 0, 0.25, 1)"
      : "none";
    carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    updateDots(currentIndex);
  }

  carouselTrack.addEventListener("transitionend", () => {
    if (currentIndex === totalSlides) {
      goToSlide(0, false);
    }
  });

  function nextSlide() {
    if (currentIndex >= totalSlides) {
      goToSlide(0, false);
      // Force reflow before next transition
      void carouselTrack.offsetWidth;
    }
    goToSlide(currentIndex + 1, true);
  }

  function restartAutoSlide() {
    clearInterval(autoTimer);
    autoTimer = setInterval(nextSlide, 2600);
  }

  restartAutoSlide();
}

initPhotoCarousel();

// =====================================================
// 6. Interactive Gift Box
// =====================================================
giftBoxBtn.addEventListener("click", () => {
  const alreadyOpened = giftBoxBtn.classList.contains("opened");
  giftBoxBtn.classList.toggle("opened");
  giftNoteEl.classList.toggle("hidden");

  if (!alreadyOpened) {
    playPopSound();
    launchConfetti(100);
    if (!state.quests.gift) {
      state.quests.gift = true;
      addJoy(25);
      updateQuestsUI();
    }
  }
});

// =====================================================
// 7. Floating Clickable Hearts & Balloons
// =====================================================
const FLOATING_SYMBOLS = ["\uD83C\uDF88", "\u2764\uFE0F", "\uD83D\uDC97", "\uD83C\uDF38", "\u2728"];

function spawnFloatingItem() {
  const item = document.createElement("span");
  item.className = "floating-item";
  item.textContent = FLOATING_SYMBOLS[Math.floor(Math.random() * FLOATING_SYMBOLS.length)];
  item.style.left = `${Math.random() * 90 + 5}%`;
  const duration = Math.random() * 5 + 6;
  item.style.animationDuration = `${duration}s`;

  item.addEventListener("click", () => {
    playPopSound();
    addJoy(5);
    state.popsCount += 1;
    popProgressEl.textContent = Math.min(state.popsCount, 5);
    if (state.popsCount >= 5 && !state.quests.pops) {
      state.quests.pops = true;
      updateQuestsUI();
      launchConfetti(80);
    }
    item.remove();
  });

  item.addEventListener("animationend", () => item.remove());
  floatingLayer.appendChild(item);
}

// Spawn ambient floating hearts/balloons periodically
setInterval(spawnFloatingItem, 1800);
for (let i = 0; i < 4; i++) {
  setTimeout(spawnFloatingItem, i * 350);
}

spawnBalloonsBtn.addEventListener("click", () => {
  for (let i = 0; i < 6; i++) {
    setTimeout(spawnFloatingItem, i * 120);
  }
});

// Welcome confetti burst on initial load
window.addEventListener("load", () => {
  setTimeout(() => launchConfetti(70), 300);
});

// =====================================================
// 8. Arcade Tab Switching
// =====================================================
const arcadeTabs = document.querySelectorAll(".arcade-tab");
const gamePanels = {
  quiz: document.getElementById("panel-quiz"),
  memory: document.getElementById("panel-memory"),
  scratch: document.getElementById("panel-scratch"),
};

arcadeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.game;
    arcadeTabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle("active", isSelected);
      t.setAttribute("aria-selected", String(isSelected));
    });

    Object.entries(gamePanels).forEach(([key, panel]) => {
      const show = key === target;
      panel.classList.toggle("hidden", !show);
      panel.classList.toggle("active", show);
    });

    // Initialize scratch canvases once their container has real dimensions
    if (target === "scratch") {
      initScratchCanvases();
    }
  });
});

// =====================================================
// 9. GAME 1: Fancy Sibling Trivia Birthday Special
//    (Easy to customize questions below!)
// =====================================================
const TRIVIA_QUESTIONS = [
  {
    category: "Birthday Special",
    question: "Which date officially belongs to the sweetest sister, Sweety Beta?",
    options: ["12th December", "1st January", "14th February", "25th December"],
    correct: 0,
    reply: "12th December! The best day of the year!",
  },
  {
    category: "Sibling Vibes",
    question: "Who is officially the cutest and most dramatic sibling in the house?",
    options: ["Definitely Sweety Beta!", "The neighbor's cat", "Nobody", "A mystery stranger"],
    correct: 0,
    reply: "100% Sweety Beta — and we wouldn't change a thing!",
  },
  {
    category: "Sweet Treat Check",
    question: "What is the #1 rule on Sweety Beta's birthday?",
    options: [
      "Share zero cake unless she says so",
      "Go to sleep early",
      "Skip dessert",
      "Do extra homework",
    ],
    correct: 0,
    reply: "Birthday Queen gets the biggest slice of cake first!",
  },
  {
    category: "Royal Status",
    question: "If Sweety Beta asks for a birthday treat from her sibling, the answer is:",
    options: ["Yes, immediately!", "Maybe next year", "Ask again later", "Only half a cookie"],
    correct: 0,
    reply: "Screenshot this! You have official permission to claim a treat!",
  },
  {
    category: "Final Wish",
    question: "What does Sweety Beta deserve all year round?",
    options: [
      "Endless smiles, success & lots of love",
      "Boring Mondays",
      "Cold pizza",
      "Dead phone battery",
    ],
    correct: 0,
    reply: "Always wishing you the brightest, happiest year ahead!",
  },
];

let quizIndex = 0;
let quizScore = 0;
let quizStreak = 0;
let quizLocked = false;

const quizCounterEl = document.getElementById("quiz-counter");
const quizStreakEl = document.getElementById("quiz-streak");
const quizProgressFillEl = document.getElementById("quiz-progress-fill");
const quizCategoryEl = document.getElementById("quiz-category");
const quizQuestionTextEl = document.getElementById("quiz-question-text");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const quizNextBtn = document.getElementById("quiz-next-btn");
const quizPlayArea = document.getElementById("quiz-play-area");
const quizResultArea = document.getElementById("quiz-result-area");
const quizResultScoreEl = document.getElementById("quiz-result-score");
const quizResultMessageEl = document.getElementById("quiz-result-message");
const quizRestartBtn = document.getElementById("quiz-restart-btn");

function renderQuizQuestion() {
  quizLocked = false;
  const current = TRIVIA_QUESTIONS[quizIndex];

  quizCounterEl.textContent = `Question ${quizIndex + 1} / ${TRIVIA_QUESTIONS.length}`;
  quizStreakEl.textContent = `\uD83D\uDD25 Streak: ${quizStreak}`;
  quizProgressFillEl.style.width = `${(quizIndex / TRIVIA_QUESTIONS.length) * 100}%`;

  quizCategoryEl.textContent = current.category;
  quizQuestionTextEl.textContent = current.question;
  quizFeedbackEl.classList.add("hidden");
  quizNextBtn.classList.add("hidden");
  quizOptionsEl.innerHTML = "";

  current.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleQuizAnswer(idx, btn));
    quizOptionsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIdx, clickedBtn) {
  if (quizLocked) return;
  quizLocked = true;

  const current = TRIVIA_QUESTIONS[quizIndex];
  const optionButtons = quizOptionsEl.querySelectorAll(".quiz-option-btn");
  optionButtons.forEach((b) => (b.disabled = true));

  const isCorrect = selectedIdx === current.correct;
  if (isCorrect) {
    clickedBtn.classList.add("correct");
    quizScore += 1;
    quizStreak += 1;
    addJoy(15);
    playPopSound();
    launchConfetti(45);
    quizFeedbackEl.textContent = `\u2728 Spot on! ${current.reply}`;
  } else {
    clickedBtn.classList.add("wrong");
    optionButtons[current.correct].classList.add("correct");
    quizStreak = 0;
    playTone(260, 0.18, "triangle", 0.1);
    quizFeedbackEl.textContent = `\uD83D\uDE04 Nice try! ${current.reply}`;
  }

  quizStreakEl.textContent = `\uD83D\uDD25 Streak: ${quizStreak}`;
  quizFeedbackEl.classList.remove("hidden");
  quizNextBtn.textContent =
    quizIndex === TRIVIA_QUESTIONS.length - 1 ? "See Final Score \uD83C\uDF89" : "Next Question \u2192";
  quizNextBtn.classList.remove("hidden");
}

quizNextBtn.addEventListener("click", () => {
  quizIndex += 1;
  if (quizIndex < TRIVIA_QUESTIONS.length) {
    renderQuizQuestion();
  } else {
    showQuizResults();
  }
});

function showQuizResults() {
  quizProgressFillEl.style.width = "100%";
  quizPlayArea.classList.add("hidden");
  quizResultArea.classList.remove("hidden");
  quizResultScoreEl.textContent = `You scored ${quizScore} / ${TRIVIA_QUESTIONS.length}!`;

  if (quizScore === TRIVIA_QUESTIONS.length) {
    quizResultMessageEl.textContent =
      "Perfect score! Certified Birthday Queen & Best Sister Ever!";
  } else if (quizScore >= 3) {
    quizResultMessageEl.textContent =
      "Awesome job, Sweety Beta! You definitely know your birthday rules!";
  } else {
    quizResultMessageEl.textContent =
      "Haha, birthday rules still apply — you get cake and hugs either way!";
  }

  launchConfetti(120);
  if (!state.quests.quiz) {
    state.quests.quiz = true;
    addJoy(20);
    updateQuestsUI();
  }
}

quizRestartBtn.addEventListener("click", () => {
  quizIndex = 0;
  quizScore = 0;
  quizStreak = 0;
  quizResultArea.classList.add("hidden");
  quizPlayArea.classList.remove("hidden");
  renderQuizQuestion();
});

renderQuizQuestion();

// =====================================================
// 10. GAME 2: Birthday Memory Card Match (4x3 Mobile Grid)
// =====================================================
// 6 photos used for Memory Match pairs (remaining 10 photos are in the Carousel)
const MEMORY_ITEMS = [
  { id: "pair-1", img: "images/WhatsApp%20Image%202026-12-11%20at%2023.23.16%20(1).jpeg", fallback: "\uD83C\uDF82", label: "Photo 1" },
  { id: "pair-2", img: "images/WhatsApp%20Image%202026-12-11%20at%2023.24.06.jpeg", fallback: "\uD83C\uDF81", label: "Photo 2" },
  { id: "pair-3", img: "images/WhatsApp%20Image%202026-12-11%20at%2023.24.07.jpeg", fallback: "\uD83C\uDF39", label: "Photo 3" },
  { id: "pair-4", img: "images/WhatsApp%20Image%202026-12-11%20at%2023.22.52.jpeg", fallback: "\uD83D\uDC96", label: "Photo 4" },
  { id: "pair-5", img: "images/WhatsApp%20Image%202026-12-11%20at%2023.22.52%20(1).jpeg", fallback: "\uD83D\uDC51", label: "Photo 5" },
  { id: "pair-6", img: "images/WhatsApp%20Image%202026-12-11%20at%2023.22.53.jpeg", fallback: "\uD83C\uDF53", label: "Photo 6" },
];
const memoryGridEl = document.getElementById("memory-grid");
const memoryMovesEl = document.getElementById("memory-moves");
const memoryMatchesEl = document.getElementById("memory-matches");
const memoryTimerEl = document.getElementById("memory-timer");
const memoryWinBanner = document.getElementById("memory-win-banner");
const memoryRestartBtn = document.getElementById("memory-restart-btn");

let memoryFlipped = [];
let memoryLock = false;
let memoryMoves = 0;
let memoryMatches = 0;
let memorySeconds = 0;
let memoryInterval = null;

function formatTimer(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function startMemoryTimer() {
  if (memoryInterval) return;
  memoryInterval = setInterval(() => {
    memorySeconds += 1;
    memoryTimerEl.textContent = formatTimer(memorySeconds);
  }, 1000);
}

function stopMemoryTimer() {
  clearInterval(memoryInterval);
  memoryInterval = null;
}

function initMemoryGame() {
  stopMemoryTimer();
  memoryFlipped = [];
  memoryLock = false;
  memoryMoves = 0;
  memoryMatches = 0;
  memorySeconds = 0;

  memoryMovesEl.textContent = "0";
  memoryMatchesEl.textContent = "0 / 6";
  memoryTimerEl.textContent = "00:00";
  memoryWinBanner.classList.add("hidden");
  memoryGridEl.innerHTML = "";

  const deck = [...MEMORY_ITEMS, ...MEMORY_ITEMS].sort(() => Math.random() - 0.5);

  deck.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.dataset.pairId = item.id;
    card.setAttribute("aria-label", `Memory card ${index + 1}`);

    const backContent = item.img
      ? `<img class="memory-photo" src="${item.img}" alt="${item.label}" onerror="this.style.display='none';this.nextElementSibling.style.display='inline';" /><span class="memory-fallback" style="display:none;">${item.fallback}</span>`
      : `<span class="memory-fallback">${item.fallback}</span>`;

    card.innerHTML = `
      <span class="memory-card-inner">
        <span class="memory-face memory-front">&#10084;</span>
        <span class="memory-face memory-back">${backContent}</span>
      </span>
    `;
    card.addEventListener("click", () => handleMemoryCardClick(card));
    memoryGridEl.appendChild(card);
  });
}

function handleMemoryCardClick(card) {
  if (memoryLock || card.classList.contains("flipped") || card.classList.contains("matched")) {
    return;
  }

  startMemoryTimer();
  playTone(520, 0.08, "sine", 0.08);
  card.classList.add("flipped");
  memoryFlipped.push(card);

  if (memoryFlipped.length === 2) {
    memoryMoves += 1;
    memoryMovesEl.textContent = memoryMoves;
    memoryLock = true;

    const [first, second] = memoryFlipped;
    if (first.dataset.pairId === second.dataset.pairId) {
      first.classList.add("matched");
      second.classList.add("matched");
      memoryMatches += 1;
      memoryMatchesEl.textContent = `${memoryMatches} / ${MEMORY_ITEMS.length}`;
      addJoy(15);
      playPopSound();
      memoryFlipped = [];
      memoryLock = false;

      if (memoryMatches === MEMORY_ITEMS.length) {
        stopMemoryTimer();
        memoryWinBanner.classList.remove("hidden");
        launchConfetti(120);
        if (!state.quests.memory) {
          state.quests.memory = true;
          addJoy(25);
          updateQuestsUI();
        }
      }
    } else {
      setTimeout(() => {
        first.classList.remove("flipped");
        second.classList.remove("flipped");
        memoryFlipped = [];
        memoryLock = false;
      }, 650);
    }
  }
}

memoryRestartBtn.addEventListener("click", initMemoryGame);
initMemoryGame();

// =====================================================
// 11. GAME 3: Scratch-Off Birthday Cards
// =====================================================
const SCRATCH_WISHES = [
  {
    emoji: "\uD83D\uDC96",
    text: "You have the kindest heart & brightest smile, Sweety Beta!",
  },
  {
    emoji: "\uD83C\uDF1F",
    text: "May every big dream you hold come true this year!",
  },
  {
    emoji: "\uD83C\uDF81",
    text: "Official Voucher: 1 Birthday Treat + Unlimited Sibling Hugs!",
  },
];

const scratchGridEl = document.getElementById("scratch-grid");
const scratchResetBtn = document.getElementById("scratch-reset-btn");
const scratchProgressEl = document.getElementById("scratch-progress");
let scratchedCardsCount = 0;

function buildScratchCards() {
  scratchGridEl.innerHTML = "";
  scratchedCardsCount = 0;
  if (!state.quests.scratch) {
    scratchProgressEl.textContent = "0";
  }

  SCRATCH_WISHES.forEach((wish, index) => {
    const card = document.createElement("div");
    card.className = "scratch-card";
    card.innerHTML = `
      <div class="scratch-secret">
        <span class="scratch-emoji">${wish.emoji}</span>
        <p class="scratch-text">${wish.text}</p>
      </div>
      <canvas class="scratch-canvas" data-index="${index}" data-painted="false"></canvas>
    `;
    scratchGridEl.appendChild(card);
  });
}

function paintFoil(canvasEl) {
  const rect = canvasEl.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  canvasEl.width = rect.width;
  canvasEl.height = rect.height;

  const c = canvasEl.getContext("2d");
  const grad = c.createLinearGradient(0, 0, canvasEl.width, canvasEl.height);
  grad.addColorStop(0, "#ff7597");
  grad.addColorStop(0.5, "#ff3b6b");
  grad.addColorStop(1, "#e11d48");

  c.globalCompositeOperation = "source-over";
  c.fillStyle = grad;
  c.fillRect(0, 0, canvasEl.width, canvasEl.height);

  // Subtle decorative sparkles on the foil
  c.fillStyle = "rgba(255, 255, 255, 0.35)";
  for (let i = 0; i < 18; i++) {
    c.beginPath();
    c.arc(
      Math.random() * canvasEl.width,
      Math.random() * canvasEl.height,
      Math.random() * 4 + 1.5,
      0,
      Math.PI * 2
    );
    c.fill();
  }

  c.fillStyle = "#ffffff";
  c.font = "bold 16px Quicksand, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("\u2728 Scratch Here! \u2728", canvasEl.width / 2, canvasEl.height / 2);

  canvasEl.dataset.painted = "true";
  attachScratchHandlers(canvasEl);
}

function attachScratchHandlers(canvasEl) {
  if (canvasEl.dataset.bound === "true") return;
  canvasEl.dataset.bound = "true";

  const c = canvasEl.getContext("2d");
  let isDrawing = false;
  let revealed = false;
  let moveCounter = 0;

  function scratchAt(clientX, clientY) {
    if (revealed) return;
    const rect = canvasEl.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(x, y, 22, 0, Math.PI * 2);
    c.fill();
  }

  function checkCleared() {
    if (revealed) return;
    const imgData = c.getImageData(0, 0, canvasEl.width, canvasEl.height).data;
    let transparent = 0;
    const step = 16; // sample every 4th pixel for fast mobile performance
    for (let i = 3; i < imgData.length; i += step) {
      if (imgData[i] < 128) transparent += 1;
    }
    const ratio = transparent / (imgData.length / step);

    if (ratio > 0.42) {
      revealed = true;
      canvasEl.classList.add("cleared");
      canvasEl.parentElement.classList.add("revealed");
      playPopSound();
      addJoy(20);
      launchConfetti(50);

      scratchedCardsCount += 1;
      if (!state.quests.scratch) {
        scratchProgressEl.textContent = Math.min(scratchedCardsCount, 3);
      }
      if (scratchedCardsCount >= 3 && !state.quests.scratch) {
        state.quests.scratch = true;
        updateQuestsUI();
        launchConfetti(100);
      }
    }
  }

  canvasEl.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    canvasEl.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });

  canvasEl.addEventListener("pointermove", (e) => {
    if (!isDrawing) return;
    scratchAt(e.clientX, e.clientY);
    moveCounter += 1;
    if (moveCounter % 12 === 0) {
      checkCleared();
    }
  });

  const endScratch = () => {
    if (!isDrawing) return;
    isDrawing = false;
    checkCleared();
  };

  canvasEl.addEventListener("pointerup", endScratch);
  canvasEl.addEventListener("pointercancel", endScratch);
}

function initScratchCanvases(forceRepaint = false) {
  const canvases = scratchGridEl.querySelectorAll(".scratch-canvas");
  canvases.forEach((cv) => {
    if (forceRepaint || cv.dataset.painted !== "true") {
      cv.classList.remove("cleared");
      cv.parentElement.classList.remove("revealed");
      cv.dataset.bound = "false";
      paintFoil(cv);
    }
  });
}

scratchResetBtn.addEventListener("click", () => {
  buildScratchCards();
  initScratchCanvases(true);
});

buildScratchCards();

