/* ==========================================================================
   MUI PHUI • CHAPTER 18 — INTERACTIVE ENGINE
   ========================================================================== */

// Editable content configuration (easy to customize later)
const GALLERY_PHOTOS = [
  {
    src: './assets/photos/mom-sweet.jpg',
    caption: "With Kuchu Puchu — her 'meri pyaari cutie pie' 💕",
    tag: 'Mom & Mui Phui',
    category: 'mom',
    tape: 'tape-gold',
    tilt: '-2.4deg',
  },
  {
    src: './assets/photos/mom-silly.jpg',
    caption: 'Zero filter, pure silly energy with Mom 😜',
    tag: 'Iconic Selfie',
    category: 'mom',
    tape: 'tape-rose',
    tilt: '2.1deg',
  },
  {
    src: './assets/photos/durga-puja.jpg',
    caption: 'Durga Puja Pandal Nights ✨',
    tag: 'Festive Memory',
    category: 'squad',
    tape: 'tape-plum',
    tilt: '-1.8deg',
  },
  {
    src: './assets/photos/sibling-trio.jpg',
    caption: 'The OG Sibling Squad ✌️',
    tag: 'Brother × Sister Trio',
    category: 'squad',
    tape: 'tape-gold',
    tilt: '2.5deg',
  },
  {
    src: './assets/photos/solo-hearts.jpg',
    caption: 'Main Character Energy ❤️',
    tag: 'Aishwarya',
    category: 'solo',
    tape: 'tape-rose',
    tilt: '-2deg',
  },
  {
    src: './assets/photos/cute-glasses.jpg',
    caption: 'Throwback cutie in the round glasses 🤓',
    tag: 'Core Memory',
    category: 'solo',
    tape: 'tape-plum',
    tilt: '1.8deg',
  },
];

// Multi-page letter (ready for your exact letter text anytime!)
const LETTER_PAGES = [
  [
    'Dear Mui Phui (officially 18-year-old Aishwarya Singh!),',
    "First of all — HAPPY 18TH BIRTHDAY!! It still feels surreal that the little girl in the pink heart hoodie and sparkly party hat is stepping into adulthood today.",
    "No matter how old you get, to Mom (Kuchu Puchu) you'll always be her 'meri pyaari cutie pie', and to me, you'll always be my favorite partner-in-crime.",
  ],
  [
    'Thank you for every late-night laugh, every chaotic Roblox session, every Stranger Things debate, and every time you made our home brighter just by walking in.',
    'Eighteen is your chapter to dream wildly, chase everything you deserve, and keep radiating that fearless, funny, unmistakable energy you carry everywhere.',
  ],
  [
    'And remember: whenever life gets loud, put your AirPods in, play Birds of a Feather, and know that your brother is always one call away — whether you need backup, snacks, or an emergency gossip session.',
    'Happy 18th Birthday, Mui Phui! Keep shining, keep laughing, and never stop being iconic. ❤️🎂',
    '— Forever your Brother (and #1 rival)',
  ],
];

const COMFORT_CARDS = [
  {
    emoji: '🎧',
    front: 'Open when you need to backbitch about Avani (AirPods)',
    back: 'Emergency AirPods Hotline Activated. Put both AirPods in right now, lock the door, and call me — I am 100% ready to listen and validate every single point ☕🔥',
    featured: true,
    badge: 'TOP SECRET',
  },
  {
    emoji: '⚡',
    front: 'Open when 18 feels like The Upside Down',
    back: 'Even Eleven needed her squad. Take a breath, grab snacks, and remember you never have to figure out adulthood alone — we have your back always.',
    featured: false,
  },
  {
    emoji: '🎮',
    front: 'Open when you need an instant laugh',
    back: 'Scroll back up to the Forensic Twin Check and remember our Roblox hand-sign legacy. Instant mood boost guaranteed 😂🏆',
    featured: false,
  },
  {
    emoji: '✦',
    front: 'Open when you forget how loved you are',
    back: "Just remember Kuchu Puchu's words: you are our 'meri pyaari cutie pie' — today, at 18, and forever. ✨",
    featured: false,
  },
];

const DEFAULT_WISHES = [
  'Unlimited momos & iced coffee treats from Bhaiya',
  'A year of peaceful nights & 10/10 Billie Eilish playlists',
  'Every dream you quietly manifest at 18 turning real',
  'Zero stress, maximum laughter & endless good hair days',
  'More Durga Puja nights & chaotic sibling road trips',
];

const LYRIC_LINES = [
  '“Birds of a feather, we should stick together…”',
  '“I want you to stay, ’til I’m in the grave…”',
  '“And I don’t know what I’m crying for…”',
  '“I’ll love you ’til the day that I die…”',
];

const WISH_STORAGE_KEY = 'mui-phui-18-wishes';

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('gate-locked');

  initScrollChrome();
  initCursorGlow();
  initHeroTilt();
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

  // Attempt immediate autoplay; fallback to very first user interaction if blocked by browser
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

  document.getElementById('unwrap-btn').addEventListener('click', () => {
    if (!autoplayHandled) tryAutoStart();
  });

  document.getElementById('confetti-btn').addEventListener('click', () => {
    launchConfetti(160);
  });
});

// ==========================================================================
// SCROLL PROGRESS, NAV SCROLL-SPY, CURSOR GLOW & HERO TILT
// ==========================================================================
function initScrollChrome() {
  const bar = document.getElementById('scroll-progress');
  const links = [...document.querySelectorAll('.topbar-nav a')];
  const sections = links
    .map((a) => document.getElementById(a.dataset.section))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const offset = window.scrollY + 220;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    links.forEach((a) => a.classList.toggle('active', a.dataset.section === activeId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!window.matchMedia('(pointer: fine)').matches) return;
  document.addEventListener('pointermove', (e) => {
    glow.style.opacity = '1';
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

function initHeroTilt() {
  const stage = document.getElementById('hero-stage');
  const card = document.getElementById('hero-polaroid');
  if (!stage || !card || !window.matchMedia('(pointer: fine)').matches) return;

  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
  });

  stage.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// ==========================================================================
// 1. GIFT GATE & LIVE COUNTDOWN
// ==========================================================================
function initGiftGate(launchConfetti) {
  const gate = document.getElementById('gift-gate');
  const unwrapBtn = document.getElementById('unwrap-btn');

  unwrapBtn.addEventListener('click', () => {
    gate.classList.add('opening');
    launchConfetti(220);
    setTimeout(() => {
      gate.classList.add('is-opened');
      document.body.classList.remove('gate-locked');
    }, 620);
  });
}

function initCountdown() {
  const label = document.getElementById('countdown-label');
  const grid = document.getElementById('countdown-grid');
  const hrsEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  const target = new Date(2026, 11, 22, 0, 0, 0).getTime();

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      label.textContent = "IT'S OFFICIAL • HAPPY 18TH BIRTHDAY";
      grid.innerHTML = '<div class="cd-unit"><span>XVIII</span><small>CHAPTER UNLOCKED</small></div>';
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    hrsEl.textContent = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    minsEl.textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    secsEl.textContent = String(totalSec % 60).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

// ==========================================================================
// 2. STRANGER THINGS UPSIDE DOWN MODE & 3-ROW LIGHTS WALL
// ==========================================================================
function initUpsideDownToggle() {
  const topBtn = document.getElementById('upside-down-btn');
  const inlineBtn = document.getElementById('toggle-ud-inline');
  const label = document.getElementById('st-btn-label');

  function toggleMode() {
    const active = document.body.classList.toggle('theme-upside-down');
    topBtn.classList.toggle('active', active);
    label.textContent = active ? 'Normal World' : 'Upside Down';
    inlineBtn.querySelector('span').textContent = active
      ? 'Return to Normal World'
      : 'Enter the Upside Down';
  }

  topBtn.addEventListener('click', toggleMode);
  inlineBtn.addEventListener('click', toggleMode);
}

function initStrangerThingsWall() {
  const grid = document.getElementById('st-lights-grid');
  const display = document.getElementById('st-message-display');
  const replayBtn = document.getElementById('replay-lights-btn');
  const rows = ['ABCDEFGH', 'IJKLMNOPQ', 'RSTUVWXYZ'];
  const palette = ['#ff4d6d', '#ffd166', '#4cc9f0', '#80ed99', '#c77dff', '#ff9f1c'];
  const nodeMap = {};
  let bulbIdx = 0;

  rows.forEach((rowChars) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'st-wire-row';
    for (const ch of rowChars) {
      const node = document.createElement('div');
      node.className = 'st-letter-node';
      node.style.setProperty('--bulb-color', palette[bulbIdx % palette.length]);
      bulbIdx += 1;
      node.innerHTML = `<span class="st-bulb"></span><span class="st-char">${ch}</span>`;
      rowEl.appendChild(node);
      nodeMap[ch] = node;
    }
    grid.appendChild(rowEl);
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
      await wait(260);
      if (node) node.classList.remove('lit');
      await wait(80);
    }

    if (token !== runToken) return;
    display.textContent = 'HAPPY 18TH MUI PHUI!';
  }

  replayBtn.addEventListener('click', playSignal);

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        playSignal();
        observer.disconnect();
      }
    },
    { threshold: 0.3 }
  );
  observer.observe(grid);
}

// ==========================================================================
// 3. BOUTIQUE CAKE + OPTIONAL MIC BLOW DETECTION
// ==========================================================================
function initCake(launchConfetti) {
  const stage = document.getElementById('cake-stage');
  const row = document.getElementById('candles-row');
  const blowBtn = document.getElementById('blow-candles-btn');
  const micBtn = document.getElementById('mic-blow-btn');
  const relightBtn = document.getElementById('relight-candles-btn');
  const banner = document.getElementById('wish-granted-banner');
  const instruction = document.getElementById('cake-instruction');
  const candles = [];

  for (let i = 0; i < 6; i++) {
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
    if (candles.every((c) => c.classList.contains('out'))) {
      stage.classList.add('lights-out');
      banner.hidden = false;
      relightBtn.hidden = false;
      blowBtn.hidden = true;
      micBtn.hidden = true;
      instruction.textContent = 'Your 18th wish is sealed in the stars.';
      launchConfetti(260);
    }
  }

  async function blowAllSequentially() {
    for (const c of candles) {
      if (!c.classList.contains('out')) {
        c.classList.add('out');
        await wait(110);
      }
    }
    checkAllOut();
  }

  blowBtn.addEventListener('click', blowAllSequentially);

  micBtn.addEventListener('click', async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      instruction.textContent = 'Mic not supported here — tap the candles or Blow Out Candles!';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      instruction.textContent = 'Blow gently into your microphone…';
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      let active = true;
      function listen() {
        if (!active) return;
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 45) {
          active = false;
          stream.getTracks().forEach((t) => t.stop());
          ctx.close();
          blowAllSequentially();
          return;
        }
        requestAnimationFrame(listen);
      }
      listen();
    } catch (_) {
      instruction.textContent = 'Mic access skipped — tap each flame or Blow Out Candles!';
    }
  });

  relightBtn.addEventListener('click', () => {
    candles.forEach((c) => c.classList.remove('out'));
    stage.classList.remove('lights-out');
    banner.hidden = true;
    relightBtn.hidden = true;
    blowBtn.hidden = false;
    micBtn.hidden = false;
    instruction.textContent = 'Tap any flickering flame directly, or blow them all out at once.';
  });
}

// ==========================================================================
// 4. AUDIOPHILE VINYL TURNTABLE (BIRDS OF A FEATHER)
// ==========================================================================
function initVinylPlayer() {
  const audio = document.getElementById('bg-music');
  const disc = document.getElementById('vinyl-disc');
  const tonearm = document.getElementById('tonearm');
  const onairDot = document.getElementById('onair-dot');
  const statusText = document.getElementById('deck-status-text');
  const eq = document.getElementById('audio-eq');
  const lyricEl = document.getElementById('lyric-whisper');
  const playBtn = document.getElementById('vinyl-play-btn');
  const playLabel = document.getElementById('vinyl-play-label');
  const miniBtn = document.getElementById('mini-music-btn');
  const miniText = document.getElementById('mini-music-text');
  const miniDot = document.getElementById('mini-disc-dot');
  const seek = document.getElementById('audio-seek');
  const currEl = document.getElementById('audio-current');
  const durEl = document.getElementById('audio-duration');
  const vol = document.getElementById('audio-volume');

  audio.volume = Number(vol.value);

  let lyricIdx = 0;
  setInterval(() => {
    if (audio.paused) return;
    lyricEl.style.opacity = '0';
    setTimeout(() => {
      lyricIdx = (lyricIdx + 1) % LYRIC_LINES.length;
      lyricEl.textContent = LYRIC_LINES[lyricIdx];
      lyricEl.style.opacity = '1';
    }, 380);
  }, 5200);

  function syncUI(isPlaying) {
    disc.classList.toggle('playing', isPlaying);
    tonearm.classList.toggle('engaged', isPlaying);
    onairDot.classList.toggle('live', isPlaying);
    statusText.textContent = isPlaying ? 'NOW SPINNING' : 'STANDBY';
    eq.classList.toggle('active', isPlaying);
    miniDot.classList.toggle('spinning', isPlaying);
    playLabel.textContent = isPlaying ? 'Pause Record' : 'Spin Record';
    miniText.textContent = isPlaying ? 'Pause' : 'Play';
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

  function syncDuration() {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      durEl.textContent = formatTime(audio.duration);
    }
  }
  syncDuration();
  audio.addEventListener('loadedmetadata', syncDuration);
  audio.addEventListener('durationchange', syncDuration);

  audio.addEventListener('timeupdate', () => {
    syncDuration();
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
// 5. FORENSIC COMPARISON SLIDER WITH LIVE VERDICT
// ==========================================================================
function initComparisonSlider() {
  const range = document.getElementById('compare-range');
  const overlay = document.getElementById('compare-overlay');
  const divider = document.getElementById('compare-divider');
  const meterFill = document.getElementById('meter-fill');
  const pctLeft = document.getElementById('pct-left');
  const pctRight = document.getElementById('pct-right');
  const verdict = document.getElementById('dna-verdict');
  const chips = document.querySelectorAll('.compare-presets .chip-btn');

  function setPosition(pct) {
    const val = Math.max(0, Math.min(100, Math.round(Number(pct))));
    range.value = String(val);
    overlay.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    divider.style.left = `${val}%`;
    meterFill.style.width = `${val}%`;
    pctLeft.textContent = `${val}% Mui Phui`;
    pctRight.textContent = `${100 - val}% Twin`;
    chips.forEach((b) => b.classList.toggle('active', Number(b.dataset.pos) === val));

    if (val >= 80) verdict.textContent = '100% CERTIFIED CUTIE';
    else if (val <= 20) verdict.textContent = 'LONG-LOST TWIN CONFIRMED 😂';
    else verdict.textContent = 'WAIT A SECOND… HOLD EVERYTHING 😂';
  }

  range.addEventListener('input', (e) => setPosition(e.target.value));
  chips.forEach((btn) => btn.addEventListener('click', () => setPosition(btn.dataset.pos)));
  setPosition(50);
}

// ==========================================================================
// 6. BEST FRIEND PIGGY BOOP WITH FLOATING HEARTS
// ==========================================================================
function initPiggyBoop(launchConfetti) {
  const btn = document.getElementById('oink-btn');
  const counter = document.getElementById('oink-counter');
  const layer = document.getElementById('piggy-hearts-layer');
  const glyphs = ['🐷', '💖', '✨', '💕'];
  let count = 0;

  btn.addEventListener('click', () => {
    count += 1;
    counter.textContent = `Oink! ×${count}`;
    for (let i = 0; i < 3; i++) {
      const span = document.createElement('span');
      span.className = 'floating-boop';
      span.textContent = glyphs[(count + i) % glyphs.length];
      span.style.left = `${18 + Math.random() * 64}%`;
      layer.appendChild(span);
      setTimeout(() => span.remove(), 1300);
    }
    if (count % 5 === 0) launchConfetti(80);
  });
}

// ==========================================================================
// 7. POLAROID WALL, CATEGORY FILTERS & THUMBNAIL LIGHTBOX
// ==========================================================================
function initGalleryAndLightbox() {
  const grid = document.getElementById('polaroid-grid');
  const filterBtns = document.querySelectorAll('.filter-chip');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');
  const lbThumbs = document.getElementById('lb-thumbs');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  let currentIdx = 0;

  function renderGrid(filter = 'all') {
    grid.innerHTML = '';
    GALLERY_PHOTOS.forEach((photo, idx) => {
      if (filter !== 'all' && photo.category !== filter) return;
      const card = document.createElement('button');
      card.className = 'polaroid-item';
      card.style.setProperty('--tilt', photo.tilt);
      card.innerHTML = `
        <span class="washi-tape ${photo.tape}" aria-hidden="true"></span>
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
        <span class="p-cap">${photo.caption}</span>
        <span class="p-tag">${photo.tag}</span>
      `;
      card.addEventListener('click', () => openLightbox(idx));
      grid.appendChild(card);
    });
  }

  function renderThumbs() {
    lbThumbs.innerHTML = '';
    GALLERY_PHOTOS.forEach((photo, idx) => {
      const btn = document.createElement('button');
      btn.className = `lb-thumb${idx === currentIdx ? ' active' : ''}`;
      btn.innerHTML = `<img src="${photo.src}" alt="${photo.tag}" />`;
      btn.addEventListener('click', () => openLightbox(idx));
      lbThumbs.appendChild(btn);
    });
  }

  function openLightbox(idx) {
    currentIdx = (idx + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    const item = GALLERY_PHOTOS[currentIdx];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = item.caption;
    renderThumbs();
    lb.hidden = false;
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGrid(btn.dataset.filter);
    });
  });

  renderGrid('all');

  lbClose.addEventListener('click', () => { lb.hidden = true; });
  lbPrev.addEventListener('click', () => openLightbox(currentIdx - 1));
  lbNext.addEventListener('click', () => openLightbox(currentIdx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.hidden = true; });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lb.hidden = true;
    if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
  });
}

// ==========================================================================
// 8. LINEN ENVELOPE & MULTI-PAGE PARCHMENT LETTER
// ==========================================================================
function initLetter() {
  const closed = document.getElementById('envelope-closed');
  const openBtn = document.getElementById('open-letter-btn');
  const parchment = document.getElementById('parchment-letter');
  const body = document.getElementById('letter-body');
  const pageInd = document.getElementById('letter-page-indicator');
  const dots = document.getElementById('letter-dots');
  const prev = document.getElementById('letter-prev');
  const next = document.getElementById('letter-next');
  let page = 0;

  function renderPage() {
    body.innerHTML = LETTER_PAGES[page].map((p) => `<p>${p}</p>`).join('');
    pageInd.textContent = `Page ${page + 1} of ${LETTER_PAGES.length}`;
    dots.innerHTML = LETTER_PAGES.map(
      (_, i) => `<span class="letter-dot${i === page ? ' active' : ''}"></span>`
    ).join('');
    prev.disabled = page === 0;
    next.textContent = page === LETTER_PAGES.length - 1 ? 'Read Again ↺' : 'Next Page →';
  }

  openBtn.addEventListener('click', () => {
    closed.classList.add('opening');
    setTimeout(() => {
      closed.hidden = true;
      parchment.hidden = false;
      renderPage();
    }, 480);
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
// 9. ROBLOX CREST, MASON WISH JAR & COMFORT CARDS
// ==========================================================================
function initRobloxJoke(launchConfetti) {
  const btn = document.getElementById('roblox-btn');
  const toast = document.getElementById('roblox-toast');
  const lines = [
    'OOF! Certified Roblox R-Hands Legend',
    'GG Mui Phui! Squad badge unlocked',
    '+1000 Robux worth of sibling chaos',
  ];
  let idx = 0;

  btn.addEventListener('click', () => {
    toast.textContent = lines[idx % lines.length];
    idx += 1;
    launchConfetti(70);
  });
}

function initWishJar() {
  const starsWrap = document.getElementById('floating-stars');
  const rising = document.getElementById('rising-star');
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
    const count = Math.min(wishes.length + 6, 18);
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'jar-star';
      s.textContent = i % 3 === 0 ? '★' : '✦';
      s.style.fontSize = `${0.8 + (i % 3) * 0.28}rem`;
      s.style.left = `${10 + ((i * 23) % 78)}%`;
      s.style.top = `${16 + ((i * 31) % 68)}%`;
      s.style.animationDelay = `${(i * 0.32) % 2.4}s`;
      starsWrap.appendChild(s);
    }
  }

  let lastIndex = -1;
  pullBtn.addEventListener('click', () => {
    rising.classList.remove('fly');
    void rising.offsetWidth;
    rising.classList.add('fly');

    let idx = Math.floor(Math.random() * wishes.length);
    if (wishes.length > 1 && idx === lastIndex) idx = (idx + 1) % wishes.length;
    lastIndex = idx;
    pulled.textContent = wishes[idx];
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    wishes.push(text);
    try {
      localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishes.slice(DEFAULT_WISHES.length)));
    } catch (_) {}
    pulled.textContent = `Sealed inside: “${text}”`;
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
          ${card.badge ? `<span class="classified-tag">${card.badge}</span>` : ''}
          <span class="c-emoji">${card.emoji}</span>
          <strong>${card.front}</strong>
          <small>Tap to break seal</small>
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
// 10. 4-POINT SPARKLE / SPORE PARTICLES & GOLDEN CONFETTI CANNON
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

  const particles = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.5 + Math.random() * 2.8,
    vy: 0.16 + Math.random() * 0.4,
    vx: (Math.random() - 0.5) * 0.25,
    phase: Math.random() * Math.PI * 2,
    isStar: i % 3 === 0,
  }));

  function drawFourPointStar(cx, cy, r) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 2);
    ctx.quadraticCurveTo(cx, cy, cx + r * 2, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r * 2);
    ctx.quadraticCurveTo(cx, cy, cx - r * 2, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r * 2);
    ctx.fill();
  }

  function loop(t) {
    ctx.clearRect(0, 0, w, h);
    const isUD = document.body.classList.contains('theme-upside-down');
    for (const p of particles) {
      p.y += isUD ? -p.vy * 1.15 : p.vy * 0.7;
      p.x += p.vx;
      if (p.y > h + 10) p.y = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.x < -10) p.x = w + 10;
      const alpha = 0.22 + (Math.sin(t * 0.002 + p.phase) * 0.5 + 0.5) * 0.45;
      ctx.fillStyle = isUD
        ? `rgba(255, 76, 98, ${alpha})`
        : p.isStar
          ? `rgba(255, 226, 164, ${alpha})`
          : `rgba(255, 204, 224, ${alpha * 0.8})`;
      if (p.isStar && !isUD) {
        drawFourPointStar(p.x, p.y, p.r);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const colors = ['#ffe2a4', '#f27aa6', '#bfa2ff', '#ffffff', '#e5b363', '#ff5d8f'];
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
      p.vy += 0.2;
      p.vx *= 0.99;
      p.rot += p.vRot;
      p.life -= 1;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 45);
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

  return function launch(count = 140) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.5 + Math.random() * 10;
      pieces.push({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.36,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        w: 5 + Math.random() * 7,
        h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.24,
        color: colors[i % colors.length],
        life: 165 + Math.random() * 65,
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
    { threshold: 0.1 }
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
