/* ==========================================================================
   MUI PHUI'S 18TH BIRTHDAY UNIVERSE — INTERACTIVE ENGINE
   ========================================================================== */

// Editable content configuration (easy to customize later)
const GALLERY_PHOTOS = [
  {
    src: './assets/photos/mom-sweet.jpg',
    caption: "With Kuchu Puchu — her 'meri pyaari cutie pie' 💕",
    tag: 'Mom & Mui Phui',
    tilt: '-2.5deg',
  },
  {
    src: './assets/photos/mom-silly.jpg',
    caption: 'Zero filter, pure silly energy with Mom 😜',
    tag: 'Iconic Selfie',
    tilt: '2.2deg',
  },
  {
    src: './assets/photos/durga-puja.jpg',
    caption: 'Durga Puja Pandal Nights ✨🙏',
    tag: 'Festive Memory',
    tilt: '-1.8deg',
  },
  {
    src: './assets/photos/sibling-trio.jpg',
    caption: 'The OG Sibling Squad ✌️💙',
    tag: 'Brother × Sister Trio',
    tilt: '2.6deg',
  },
  {
    src: './assets/photos/solo-hearts.jpg',
    caption: 'Main Character Energy ❤️✨',
    tag: 'Aishwarya',
    tilt: '-2deg',
  },
  {
    src: './assets/photos/cute-glasses.jpg',
    caption: 'Throwback cutie with the big round glasses 🤓💖',
    tag: 'Core Memory',
    tilt: '1.7deg',
  },
];

// Multi-page letter (ready for your custom letter text anytime!)
const LETTER_PAGES = [
  [
    'Dear Mui Phui (officially 18-year-old Aishwarya Singh!),',
    "First of all—HAPPY 18TH BIRTHDAY!! It still feels surreal that the little girl in the pink heart hoodie and sparkly party hat is stepping into adulthood today.",
    "No matter how old you get, to Mom (Kuchu Puchu) you'll always be her 'meri pyaari cutie pie', and to me, you'll always be my favorite partner-in-crime.",
  ],
  [
    'Thank you for every late-night laugh, every chaotic Roblox session, every Stranger Things debate, and every time you made our home brighter just by being in it.',
    "Eighteen is your chapter to dream wildly, chase everything you deserve, and keep radiating that fearless, funny, kind energy you carry everywhere.",
  ],
  [
    'And remember: whenever life gets loud, put your AirPods in, play Birds of a Feather, and know that your brother is always one call away—whether you need backup, snacks, or an emergency gossip session.',
    'Happy 18th Birthday, Mui Phui! Keep shining, keep laughing, and never stop being iconic. ❤️🎂',
    '— Forever your Brother (and #1 rival)',
  ],
];

const COMFORT_CARDS = [
  {
    emoji: '🎧',
    front: 'Open when you need to backbitch about Avani (AirPods)',
    back: 'Emergency AirPods Hotline Activated 🚨 Put both AirPods in right now, lock the door, and call me—I am 100% ready to listen and validate every single point ☕🔥',
    featured: true,
  },
  {
    emoji: '🛸',
    front: 'Open when 18 feels like The Upside Down',
    back: 'Even Eleven needed her squad. Take a deep breath, grab snacks, and remember you never have to figure out adulthood alone—we have your back always.',
    featured: false,
  },
  {
    emoji: '🎮',
    front: 'Open when you need an instant laugh',
    back: 'Scroll back up to the Comparison Slider and remember our Roblox hand-sign legacy. Instant mood boost guaranteed 😂🏆',
    featured: false,
  },
  {
    emoji: '💖',
    front: 'Open when you forget how loved you are',
    back: "Just remember Kuchu Puchu's words: you are our 'meri pyaari cutie pie'—today, at 18, and forever. ✨",
    featured: false,
  },
];

const DEFAULT_WISHES = [
  'Unlimited momos & iced coffee treats from Bhaiya 🥟☕',
  'A year full of peaceful nights & 10/10 playlists 🎧',
  'Every dream you quietly manifest at 18 coming true ✨',
  'Zero stress, maximum laughter, and endless good hair days 👑',
  'More Durga Puja nights & chaotic sibling road trips 🚗💫',
];

const WISH_STORAGE_KEY = 'mui-phui-18-wishes';

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('gate-locked');

  initParticles();
  const launchConfetti = initConfetti();
  initGiftGate(launchConfetti);
  initCountdown();
  initUpsideDownToggle();
  initStrangerThingsWall();
  initCake(launchConfetti);
  const musicCtrl = initVinylPlayer();
  initComparisonSlider();
  initPiggyBoop(launchConfetti);
  initGalleryAndLightbox();
  initLetter();
  initRobloxJoke(launchConfetti);
  initWishJar();
  initComfortCards();
  initScrollReveal();

  // Attempt immediate autoplay as soon as site opens; fallback to first interaction if browser blocks autoplay
  let autoplayHandled = false;
  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

  function detachUnlock() {
    autoplayHandled = true;
    unlockEvents.forEach((evt) => document.removeEventListener(evt, tryAutoStart, true));
  }

  function tryAutoStart(e) {
    if (autoplayHandled) return;
    if (e && e.target && e.target.closest && e.target.closest('#mini-music-btn, #vinyl-play-btn')) {
      detachUnlock();
      return;
    }
    musicCtrl.play().then((started) => {
      if (started) detachUnlock();
    });
  }

  tryAutoStart();
  unlockEvents.forEach((evt) => document.addEventListener(evt, tryAutoStart, true));

  // Unwrap still ensures playback starts if not already playing
  const unwrapBtn = document.getElementById('unwrap-btn');
  unwrapBtn.addEventListener('click', () => {
    if (!autoplayHandled) tryAutoStart();
  });

  document.getElementById('confetti-btn').addEventListener('click', () => {
    launchConfetti(140);
  });
});

// ==========================================================================
// 1. GIFT GATE & LIVE COUNTDOWN
// ==========================================================================
function initGiftGate(launchConfetti) {
  const gate = document.getElementById('gift-gate');
  const unwrapBtn = document.getElementById('unwrap-btn');

  unwrapBtn.addEventListener('click', () => {
    gate.classList.add('opening');
    launchConfetti(200);
    setTimeout(() => {
      gate.classList.add('is-opened');
      document.body.classList.remove('gate-locked');
    }, 550);
  });
}

function initCountdown() {
  const label = document.getElementById('countdown-label');
  const grid = document.getElementById('countdown-grid');
  const hrsEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');

  // Target: Dec 22, 2026 00:00:00 local time
  const target = new Date(2026, 11, 22, 0, 0, 0).getTime();

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      label.textContent = "🎉 IT'S MIDNIGHT! HAPPY 18TH BIRTHDAY, MUI PHUI! 🎉";
      grid.innerHTML = '<div class="cd-unit"><span>18</span><small>OFFICIAL</small></div>';
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    hrsEl.textContent = String(hrs).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

// ==========================================================================
// 2. STRANGER THINGS UPSIDE DOWN MODE & LIGHTS WALL
// ==========================================================================
function initUpsideDownToggle() {
  const topBtn = document.getElementById('upside-down-btn');
  const inlineBtn = document.getElementById('toggle-ud-inline');
  const label = document.getElementById('st-btn-label');

  function toggleMode() {
    const active = document.body.classList.toggle('theme-upside-down');
    topBtn.classList.toggle('active', active);
    label.textContent = active ? 'Normal World' : 'Upside Down';
    inlineBtn.textContent = active ? '✨ Return to Normal World' : '🔦 Enter the Upside Down';
  }

  topBtn.addEventListener('click', toggleMode);
  inlineBtn.addEventListener('click', toggleMode);
}

function initStrangerThingsWall() {
  const grid = document.getElementById('st-lights-grid');
  const display = document.getElementById('st-message-display');
  const replayBtn = document.getElementById('replay-lights-btn');
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const palette = ['#ff4d6d', '#ffd166', '#4cc9f0', '#80ed99', '#c77dff', '#ff9f1c'];
  const nodeMap = {};

  letters.forEach((ch, idx) => {
    const node = document.createElement('div');
    node.className = 'st-letter-node';
    node.style.setProperty('--bulb-color', palette[idx % palette.length]);
    node.innerHTML = `<span class="st-bulb"></span><span class="st-char">${ch}</span>`;
    grid.appendChild(node);
    nodeMap[ch] = node;
  });

  let runToken = 0;

  async function playSignal() {
    const token = ++runToken;
    const message = 'HAPPY MUI PHUI';
    display.textContent = '';

    for (const ch of message) {
      if (token !== runToken) return;
      if (ch === ' ') {
        display.textContent += ' ';
        await wait(240);
        continue;
      }
      const node = nodeMap[ch];
      if (node) node.classList.add('lit');
      display.textContent += ch;
      await wait(270);
      if (node) node.classList.remove('lit');
      await wait(80);
    }

    if (token !== runToken) return;
    display.textContent = 'HAPPY 18TH MUI PHUI!';
  }

  replayBtn.addEventListener('click', playSignal);

  // Auto-play once visible
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        playSignal();
        observer.disconnect();
      }
    },
    { threshold: 0.35 }
  );
  observer.observe(grid);
}

// ==========================================================================
// 3. INTERACTIVE BIRTHDAY CAKE
// ==========================================================================
function initCake(launchConfetti) {
  const row = document.getElementById('candles-row');
  const blowBtn = document.getElementById('blow-candles-btn');
  const relightBtn = document.getElementById('relight-candles-btn');
  const banner = document.getElementById('wish-granted-banner');
  const instruction = document.getElementById('cake-instruction');
  const candleCount = 6;
  const candles = [];

  for (let i = 0; i < candleCount; i++) {
    const btn = document.createElement('button');
    btn.className = 'candle';
    btn.setAttribute('aria-label', `Birthday candle ${i + 1}`);
    btn.innerHTML = '<span class="flame"></span><span class="smoke-puff"></span>';
    btn.addEventListener('click', () => {
      if (!btn.classList.contains('out')) {
        btn.classList.add('out');
        checkAllOut();
      }
    });
    row.appendChild(btn);
    candles.push(btn);
  }

  function checkAllOut() {
    const allOut = candles.every((c) => c.classList.contains('out'));
    if (allOut) {
      banner.hidden = false;
      relightBtn.hidden = false;
      blowBtn.hidden = true;
      instruction.textContent = 'Wish locked in! 🎉';
      launchConfetti(220);
    }
  }

  blowBtn.addEventListener('click', async () => {
    for (const c of candles) {
      if (!c.classList.contains('out')) {
        c.classList.add('out');
        await wait(110);
      }
    }
    checkAllOut();
  });

  relightBtn.addEventListener('click', () => {
    candles.forEach((c) => c.classList.remove('out'));
    banner.hidden = true;
    relightBtn.hidden = true;
    blowBtn.hidden = false;
    instruction.textContent = 'Tap each flame or hit the button below to blow out all candles!';
  });
}

// ==========================================================================
// 4. VINYL RECORD PLAYER (BIRDS OF A FEATHER)
// ==========================================================================
function initVinylPlayer() {
  const audio = document.getElementById('bg-music');
  const disc = document.getElementById('vinyl-disc');
  const tonearm = document.getElementById('tonearm');
  const playBtn = document.getElementById('vinyl-play-btn');
  const miniBtn = document.getElementById('mini-music-btn');
  const miniText = document.getElementById('mini-music-text');
  const miniDot = document.getElementById('mini-disc-dot');
  const seek = document.getElementById('audio-seek');
  const currEl = document.getElementById('audio-current');
  const durEl = document.getElementById('audio-duration');
  const vol = document.getElementById('audio-volume');

  audio.volume = Number(vol.value);

  function syncUI(isPlaying) {
    disc.classList.toggle('playing', isPlaying);
    tonearm.classList.toggle('engaged', isPlaying);
    miniDot.classList.toggle('spinning', isPlaying);
    playBtn.textContent = isPlaying ? '⏸ Pause Record' : '▶ Spin Record';
    miniText.textContent = isPlaying ? 'Pause Song' : 'Play Song';
  }

  function togglePlay() {
    if (audio.paused) {
      audio.play().then(() => syncUI(true)).catch(() => syncUI(false));
    } else {
      audio.pause();
      syncUI(false);
    }
  }

  playBtn.addEventListener('click', togglePlay);
  miniBtn.addEventListener('click', togglePlay);

  audio.addEventListener('loadedmetadata', () => {
    durEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    currEl.textContent = formatTime(audio.currentTime);
    seek.value = String((audio.currentTime / audio.duration) * 100);
  });

  seek.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(seek.value) / 100) * audio.duration;
  });

  vol.addEventListener('input', () => {
    audio.volume = Number(vol.value);
  });

  return {
    play: () => {
      if (!audio.paused) {
        syncUI(true);
        return Promise.resolve(true);
      }
      return audio
        .play()
        .then(() => {
          syncUI(true);
          return true;
        })
        .catch(() => {
          syncUI(false);
          return false;
        });
    },
  };
}

// ==========================================================================
// 5. COMPARISON SLIDE BLOCK
// ==========================================================================
function initComparisonSlider() {
  const range = document.getElementById('compare-range');
  const overlay = document.getElementById('compare-overlay');
  const divider = document.getElementById('compare-divider');
  const chips = document.querySelectorAll('.compare-presets .chip-btn');

  function setPosition(pct) {
    const val = Math.max(0, Math.min(100, Number(pct)));
    range.value = String(val);
    overlay.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    divider.style.left = `${val}%`;
    chips.forEach((b) => b.classList.toggle('active', Number(b.dataset.pos) === val));
  }

  range.addEventListener('input', (e) => setPosition(e.target.value));
  chips.forEach((btn) => btn.addEventListener('click', () => setPosition(btn.dataset.pos)));
  setPosition(50);
}

// ==========================================================================
// 6. BEST FRIEND PIGGY BOOP
// ==========================================================================
function initPiggyBoop(launchConfetti) {
  const btn = document.getElementById('oink-btn');
  const counter = document.getElementById('oink-counter');
  let count = 0;

  btn.addEventListener('click', () => {
    count += 1;
    counter.textContent = `Oink! ×${count} 🐷💕`;
    if (count % 5 === 0) launchConfetti(70);
  });
}

// ==========================================================================
// 7. POLAROID GALLERY & LIGHTBOX
// ==========================================================================
function initGalleryAndLightbox() {
  const grid = document.getElementById('polaroid-grid');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  let currentIdx = 0;

  function openLightbox(idx) {
    currentIdx = (idx + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    const item = GALLERY_PHOTOS[currentIdx];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = item.caption;
    lb.hidden = false;
  }

  GALLERY_PHOTOS.forEach((photo, idx) => {
    const card = document.createElement('button');
    card.className = 'polaroid-item';
    card.style.setProperty('--tilt', photo.tilt);
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
      <span class="p-cap">${photo.caption}</span>
      <span class="p-tag">${photo.tag}</span>
    `;
    card.addEventListener('click', () => openLightbox(idx));
    grid.appendChild(card);
  });

  lbClose.addEventListener('click', () => { lb.hidden = true; });
  lbPrev.addEventListener('click', () => openLightbox(currentIdx - 1));
  lbNext.addEventListener('click', () => openLightbox(currentIdx + 1));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) lb.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lb.hidden = true;
    if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
  });
}

// ==========================================================================
// 8. WAX-SEAL ENVELOPE & MULTI-PAGE LETTER
// ==========================================================================
function initLetter() {
  const closed = document.getElementById('envelope-closed');
  const openBtn = document.getElementById('open-letter-btn');
  const parchment = document.getElementById('parchment-letter');
  const body = document.getElementById('letter-body');
  const pageInd = document.getElementById('letter-page-indicator');
  const prev = document.getElementById('letter-prev');
  const next = document.getElementById('letter-next');
  let page = 0;

  function renderPage() {
    body.innerHTML = LETTER_PAGES[page].map((p) => `<p>${p}</p>`).join('');
    pageInd.textContent = `Page ${page + 1} of ${LETTER_PAGES.length}`;
    prev.disabled = page === 0;
    next.textContent = page === LETTER_PAGES.length - 1 ? 'Back to Page 1 ↺' : 'Next Page →';
  }

  openBtn.addEventListener('click', () => {
    closed.hidden = true;
    parchment.hidden = false;
    renderPage();
  });

  prev.addEventListener('click', () => {
    if (page > 0) {
      page -= 1;
      renderPage();
    }
  });

  next.addEventListener('click', () => {
    page = page < LETTER_PAGES.length - 1 ? page + 1 : 0;
    renderPage();
  });
}

// ==========================================================================
// 9. ROBLOX JOKE, WISH JAR & COMFORT CARDS
// ==========================================================================
function initRobloxJoke(launchConfetti) {
  const btn = document.getElementById('roblox-btn');
  const toast = document.getElementById('roblox-toast');
  const lines = [
    'OOF! Certified Roblox R-Hands Legend 🏆',
    'GG Mui Phui! Squad goals unlocked 🎮',
    '1000 Robux worth of sibling chaos ✨',
  ];
  let idx = 0;

  btn.addEventListener('click', () => {
    toast.textContent = lines[idx % lines.length];
    idx += 1;
    launchConfetti(55);
  });
}

function initWishJar() {
  const starsWrap = document.getElementById('floating-stars');
  const pulled = document.getElementById('pulled-wish');
  const pullBtn = document.getElementById('pull-wish-btn');
  const form = document.getElementById('add-wish-form');
  const input = document.getElementById('custom-wish-input');

  let wishes = [...DEFAULT_WISHES];
  try {
    const saved = JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || '[]');
    if (Array.isArray(saved) && saved.length) wishes = [...DEFAULT_WISHES, ...saved];
  } catch (_) {}

  function renderJarStars() {
    starsWrap.innerHTML = '';
    const count = Math.min(wishes.length + 5, 16);
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'jar-star';
      s.textContent = i % 2 === 0 ? '⭐' : '✨';
      s.style.left = `${10 + ((i * 23) % 78)}%`;
      s.style.top = `${15 + ((i * 31) % 70)}%`;
      s.style.animationDelay = `${(i * 0.35) % 2.5}s`;
      starsWrap.appendChild(s);
    }
  }

  let lastIndex = -1;
  pullBtn.addEventListener('click', () => {
    let idx = Math.floor(Math.random() * wishes.length);
    if (wishes.length > 1 && idx === lastIndex) {
      idx = (idx + 1) % wishes.length;
    }
    lastIndex = idx;
    pulled.textContent = wishes[idx];
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    wishes.push(text);
    try {
      const customOnly = wishes.slice(DEFAULT_WISHES.length);
      localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(customOnly));
    } catch (_) {}
    pulled.textContent = `Dropped into jar: "${text}" 🌟`;
    input.value = '';
    renderJarStars();
  });

  renderJarStars();
}

function initComfortCards() {
  const grid = document.getElementById('comfort-grid');
  COMFORT_CARDS.forEach((card) => {
    const el = document.createElement('button');
    el.className = `comfort-card${card.featured ? ' featured' : ''}`;
    el.innerHTML = `
      <div class="comfort-inner">
        <div class="comfort-face comfort-front">
          <span class="c-emoji">${card.emoji}</span>
          <strong>${card.front}</strong>
          <small>Tap to reveal 💌</small>
        </div>
        <div class="comfort-face comfort-back">
          <p>${card.back}</p>
        </div>
      </div>
    `;
    el.addEventListener('click', () => el.classList.toggle('flipped'));
    grid.appendChild(el);
  });
}

// ==========================================================================
// 10. AMBIENT PARTICLES, CONFETTI ENGINE & SCROLL REVEAL
// ==========================================================================
function initParticles() {
  const canvas = document.getElementById('bg-particles');
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 48 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 2.4,
    vy: 0.25 + Math.random() * 0.5,
    vx: (Math.random() - 0.5) * 0.35,
    alpha: 0.25 + Math.random() * 0.55,
  }));

  function loop() {
    ctx.clearRect(0, 0, w, h);
    const isUD = document.body.classList.contains('theme-upside-down');
    for (const p of particles) {
      p.y += isUD ? -p.vy : p.vy;
      p.x += p.vx;
      if (p.y > h + 5) p.y = -5;
      if (p.y < -5) p.y = h + 5;
      if (p.x > w + 5) p.x = -5;
      if (p.x < -5) p.x = w + 5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isUD
        ? `rgba(255, 70, 95, ${p.alpha})`
        : `rgba(255, 214, 232, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
}

function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const colors = ['#ff6ea9', '#ffd166', '#b388ff', '#4cc9f0', '#80ed99', '#ffffff'];
  let pieces = [];
  let animating = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces = pieces.filter((p) => p.y < canvas.height + 30 && p.life > 0);
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.rot += p.vRot;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (pieces.length > 0) {
      requestAnimationFrame(frame);
    } else {
      animating = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  return function launch(count = 120) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      pieces.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        life: 160 + Math.random() * 60,
      });
    }
    if (!animating) {
      animating = true;
      requestAnimationFrame(frame);
    }
  };
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatTime(sec) {
  if (!Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
