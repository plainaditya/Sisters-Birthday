/* ==========================================================================
   MUI PHUI • CHAPTER XVIII — OPTIMIZED INTERACTIVE ENGINE
   ========================================================================== */

const GALLERY_PHOTOS = [
  { src: './assets/photos/mom-sweet.jpg', caption: "With Kuchu Puchu — her 'meri pyaari cutie pie' 💕", tag: 'Mom & Mui Phui', category: 'mom', tape: 'tape-gold', tilt: '-2.4deg' },
  { src: './assets/photos/mom-silly.jpg', caption: 'Zero filter, pure silly energy with Mom 😜', tag: 'Iconic Selfie', category: 'mom', tape: 'tape-rose', tilt: '2.1deg' },
  { src: './assets/photos/durga-puja.jpg', caption: 'Durga Puja Pandal Nights ✨', tag: 'Festive Memory', category: 'squad', tape: 'tape-plum', tilt: '-1.8deg' },
  { src: './assets/photos/sibling-trio.jpg', caption: 'The OG Sibling Squad ✌️', tag: 'Brother × Sister Trio', category: 'squad', tape: 'tape-gold', tilt: '2.5deg' },
  { src: './assets/photos/solo-hearts.jpg', caption: 'Main Character Energy ❤️', tag: 'Aishwarya', category: 'solo', tape: 'tape-rose', tilt: '-2deg' },
  { src: './assets/photos/cute-glasses.jpg', caption: 'Throwback cutie in the round glasses 🤓', tag: 'Core Memory', category: 'solo', tape: 'tape-plum', tilt: '1.8deg' },
];

// Multi-page letter (swap in your exact words anytime!)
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
    'Happy 18th Birthday, Mui Phui! Keep shining, keep laughing, and never stop being iconic. ❤️',
    '— Forever your Brother (and #1 rival)',
  ],
];

const COMFORT_CARDS = [
  {
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
    front: 'Open when you need to backbitch about Avani (AirPods)',
    back: 'Emergency AirPods Hotline Activated. Put both AirPods in right now, lock the door, and call me — I am 100% ready to listen and validate every single point ☕🔥',
    featured: true,
    badge: 'TOP SECRET',
  },
  {
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>',
    front: 'Open when 18 feels like The Upside Down',
    back: 'Even Eleven needed her squad. Take a breath, grab snacks, and remember you never have to figure out adulthood alone — we have your back always.',
    featured: false,
  },
  {
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>',
    front: 'Open when you need an instant laugh',
    back: 'Scroll back up to the Forensic Twin Check and remember our Roblox hand-sign legacy. Instant mood boost guaranteed 😂🏆',
    featured: false,
  },
  {
    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2z"/></svg>',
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
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const formatTime = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

document.addEventListener('DOMContentLoaded', () => {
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
  initScratchTicket(launchConfetti);
  initRobloxJoke(launchConfetti);
  initWishJar();
  initComfortCards();
  initScrollReveal();

  // Autoplay immediately; fallback to first gesture anywhere (without fighting Play/Pause clicks)
  let autoplayHandled = false;
  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];
  const detach = () => {
    autoplayHandled = true;
    unlockEvents.forEach((evt) => document.removeEventListener(evt, tryAutoStart, true));
  };
  function tryAutoStart(e) {
    if (autoplayHandled) return;
    if (e?.target?.closest?.('#mini-music-btn, #vinyl-play-btn')) { detach(); return; }
    musicCtrl.play().then((ok) => { if (ok) detach(); });
  }
  tryAutoStart();
  unlockEvents.forEach((evt) => document.addEventListener(evt, tryAutoStart, true));
  document.getElementById('unwrap-btn').addEventListener('click', () => { if (!autoplayHandled) tryAutoStart(); });
  document.getElementById('confetti-btn').addEventListener('click', () => launchConfetti(160));
});

/* Scroll progress + RAF-throttled nav scroll-spy (desktop & mobile dock) */
function initScrollChrome() {
  const bar = document.getElementById('scroll-progress');
  const allLinks = [...document.querySelectorAll('.topbar-nav a, .mobile-dock a')];
  const sectionIds = [...new Set(allLinks.map((a) => a.dataset.section))];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  let ticking = false;

  function update() {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
    const offset = window.scrollY + 220;
    let activeId = '';
    for (const sec of sections) if (sec.offsetTop <= offset) activeId = sec.id;
    allLinks.forEach((a) => a.classList.toggle('active', a.dataset.section === activeId));
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (REDUCED_MOTION || !window.matchMedia('(pointer: fine)').matches) return;
  document.addEventListener('pointermove', (e) => {
    glow.style.opacity = '1';
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

function initHeroTilt() {
  const stage = document.getElementById('hero-stage');
  const card = document.getElementById('hero-polaroid');
  if (REDUCED_MOTION || !window.matchMedia('(pointer: fine)').matches) return;
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    card.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 12}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 10}deg)`;
  });
  stage.addEventListener('pointerleave', () => { card.style.transform = 'rotateY(0deg) rotateX(0deg)'; });
}

function initGiftGate(launchConfetti) {
  const gate = document.getElementById('gift-gate');
  document.getElementById('unwrap-btn').addEventListener('click', () => {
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
  let timerId = null;

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      label.textContent = "IT'S OFFICIAL • HAPPY 18TH BIRTHDAY";
      grid.innerHTML = '<div class="cd-unit"><span>XVIII</span><small>CHAPTER UNLOCKED</small></div>';
      if (timerId) { clearInterval(timerId); timerId = null; }
      return;
    }
    const sec = Math.floor(diff / 1000);
    hrsEl.textContent = String(Math.floor(sec / 3600)).padStart(2, '0');
    minsEl.textContent = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    secsEl.textContent = String(sec % 60).padStart(2, '0');
  }
  tick();
  if (target > Date.now()) timerId = setInterval(tick, 1000);
}

function initUpsideDownToggle() {
  const topBtn = document.getElementById('upside-down-btn');
  const inlineBtn = document.getElementById('toggle-ud-inline');
  const label = document.getElementById('st-btn-label');
  function toggle() {
    const active = document.body.classList.toggle('theme-upside-down');
    topBtn.classList.toggle('active', active);
    label.textContent = active ? 'Normal World' : 'Upside Down';
    inlineBtn.querySelector('span').textContent = active ? 'Return to Normal World' : 'Enter the Upside Down';
  }
  topBtn.addEventListener('click', toggle);
  inlineBtn.addEventListener('click', toggle);
}

function initStrangerThingsWall() {
  const grid = document.getElementById('st-lights-grid');
  const display = document.getElementById('st-message-display');
  const rows = ['ABCDEFGH', 'IJKLMNOPQ', 'RSTUVWXYZ'];
  const palette = ['#ff4d6d', '#ffd166', '#4cc9f0', '#80ed99', '#c77dff', '#ff9f1c'];
  const nodeMap = {};
  let bulbIdx = 0;

  rows.forEach((chars) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'st-wire-row';
    for (const ch of chars) {
      const node = document.createElement('div');
      node.className = 'st-letter-node';
      node.style.setProperty('--bulb-color', palette[bulbIdx++ % palette.length]);
      node.innerHTML = `<span class="st-bulb"></span><span class="st-char">${ch}</span>`;
      rowEl.appendChild(node);
      nodeMap[ch] = node;
    }
    grid.appendChild(rowEl);
  });

  let token = 0;
  async function playSignal() {
    const myToken = ++token;
    display.textContent = '';
    for (const ch of 'HAPPY MUI PHUI') {
      if (myToken !== token) return;
      if (ch === ' ') { display.textContent += ' '; await wait(240); continue; }
      const n = nodeMap[ch];
      if (n) n.classList.add('lit');
      display.textContent += ch;
      await wait(250);
      if (n) n.classList.remove('lit');
      await wait(75);
    }
    if (myToken === token) display.textContent = 'HAPPY 18TH MUI PHUI!';
  }

  document.getElementById('replay-lights-btn').addEventListener('click', playSignal);
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { playSignal(); obs.disconnect(); }
  }, { threshold: 0.3 });
  obs.observe(grid);
}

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
      if (!btn.classList.contains('out')) { btn.classList.add('out'); checkAllOut(); }
    });
    row.appendChild(btn);
    candles.push(btn);
  }

  function checkAllOut() {
    if (!candles.every((c) => c.classList.contains('out'))) return;
    stage.classList.add('lights-out');
    banner.hidden = false;
    relightBtn.hidden = false;
    blowBtn.hidden = true;
    micBtn.hidden = true;
    instruction.textContent = 'Your 18th wish is sealed in the stars.';
    launchConfetti(260);
  }

  async function blowAll() {
    for (const c of candles) if (!c.classList.contains('out')) { c.classList.add('out'); await wait(100); }
    checkAllOut();
  }

  blowBtn.addEventListener('click', blowAll);
  micBtn.addEventListener('click', async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      instruction.textContent = 'Mic not supported here — tap the candles or Blow Out Candles!';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      instruction.textContent = 'Blow gently into your microphone…';
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      let active = true;
      (function listen() {
        if (!active) return;
        analyser.getByteFrequencyData(data);
        if (data.reduce((a, b) => a + b, 0) / data.length > 45) {
          active = false;
          stream.getTracks().forEach((t) => t.stop());
          ctx.close();
          blowAll();
          return;
        }
        requestAnimationFrame(listen);
      })();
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

function initVinylPlayer() {
  const audio = document.getElementById('bg-music');
  const deck = document.getElementById('turntable-deck');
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
  let lyricTimer = null;
  let lyricIdx = 0;

  function setLyricCycling(on) {
    if (on && !lyricTimer) {
      lyricTimer = setInterval(() => {
        if (document.hidden || audio.paused) return;
        lyricEl.style.opacity = '0';
        setTimeout(() => {
          lyricIdx = (lyricIdx + 1) % LYRIC_LINES.length;
          lyricEl.textContent = LYRIC_LINES[lyricIdx];
          lyricEl.style.opacity = '1';
        }, 380);
      }, 5200);
    } else if (!on && lyricTimer) {
      clearInterval(lyricTimer);
      lyricTimer = null;
    }
  }

  function syncDuration() {
    if (Number.isFinite(audio.duration) && audio.duration > 0) durEl.textContent = formatTime(audio.duration);
  }
  function syncUI(playing) {
    deck.classList.toggle('spinning', playing);
    disc.classList.toggle('playing', playing);
    tonearm.classList.toggle('engaged', playing);
    onairDot.classList.toggle('live', playing);
    statusText.textContent = playing ? 'NOW SPINNING' : 'STANDBY';
    eq.classList.toggle('active', playing);
    miniDot.classList.toggle('spinning', playing);
    playLabel.textContent = playing ? 'Pause Record' : 'Spin Record';
    miniText.textContent = playing ? 'Pause' : 'Play';
    setLyricCycling(playing);
  }
  function togglePlay() {
    if (audio.paused) audio.play().then(() => syncUI(true)).catch(() => syncUI(false));
    else { audio.pause(); syncUI(false); }
  }

  playBtn.addEventListener('click', togglePlay);
  miniBtn.addEventListener('click', togglePlay);
  syncDuration();
  audio.addEventListener('loadedmetadata', syncDuration);
  audio.addEventListener('durationchange', syncDuration);
  audio.addEventListener('timeupdate', () => {
    syncDuration();
    if (!audio.duration) return;
    currEl.textContent = formatTime(audio.currentTime);
    seek.value = String((audio.currentTime / audio.duration) * 100);
  });
  seek.addEventListener('input', () => { if (audio.duration) audio.currentTime = (Number(seek.value) / 100) * audio.duration; });
  vol.addEventListener('input', () => { audio.volume = Number(vol.value); });

  return {
    play: () => {
      if (!audio.paused) { syncUI(true); return Promise.resolve(true); }
      return audio.play().then(() => { syncUI(true); return true; }).catch(() => { syncUI(false); return false; });
    },
  };
}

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
    verdict.textContent = val >= 80 ? '100% CERTIFIED CUTIE' : val <= 20 ? 'LONG-LOST TWIN CONFIRMED 😂' : 'WAIT A SECOND… HOLD EVERYTHING 😂';
  }
  range.addEventListener('input', (e) => setPosition(e.target.value));
  chips.forEach((b) => b.addEventListener('click', () => setPosition(b.dataset.pos)));
  setPosition(50);
}

function initPiggyBoop(launchConfetti) {
  const counter = document.getElementById('oink-counter');
  const layer = document.getElementById('piggy-hearts-layer');
  const glyphs = ['🐷', '💖', '✨', '💕'];
  let count = 0;

  document.getElementById('oink-btn').addEventListener('click', () => {
    counter.textContent = `Oink! ×${++count}`;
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

function initGalleryAndLightbox() {
  const grid = document.getElementById('polaroid-grid');
  const filterBtns = document.querySelectorAll('.filter-chip');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');
  const lbThumbs = document.getElementById('lb-thumbs');
  let currentIdx = 0;

  // Build thumbnails once instead of recreating on every arrow press
  const thumbBtns = GALLERY_PHOTOS.map((photo, idx) => {
    const btn = document.createElement('button');
    btn.className = 'lb-thumb';
    btn.innerHTML = `<img src="${photo.src}" alt="${photo.tag}" />`;
    btn.addEventListener('click', () => openLightbox(idx));
    lbThumbs.appendChild(btn);
    return btn;
  });

  function renderGrid(filter = 'all') {
    grid.innerHTML = '';
    let i = 0;
    GALLERY_PHOTOS.forEach((photo, idx) => {
      if (filter !== 'all' && photo.category !== filter) return;
      const card = document.createElement('button');
      card.className = 'polaroid-item';
      card.style.setProperty('--tilt', photo.tilt);
      card.style.setProperty('--delay', `${i++ * 55}ms`);
      card.innerHTML = `<span class="washi-tape ${photo.tape}" aria-hidden="true"></span><img src="${photo.src}" alt="${photo.caption}" loading="lazy" decoding="async" /><span class="p-cap">${photo.caption}</span><span class="p-tag">${photo.tag}</span>`;
      card.addEventListener('click', () => openLightbox(idx));
      grid.appendChild(card);
    });
  }

  function openLightbox(idx) {
    currentIdx = (idx + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    const item = GALLERY_PHOTOS[currentIdx];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = item.caption;
    thumbBtns.forEach((b, i) => b.classList.toggle('active', i === currentIdx));
    lb.hidden = false;
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderGrid(btn.dataset.filter);
    });
  });

  renderGrid('all');
  document.getElementById('lb-close').addEventListener('click', () => { lb.hidden = true; });
  document.getElementById('lb-prev').addEventListener('click', () => openLightbox(currentIdx - 1));
  document.getElementById('lb-next').addEventListener('click', () => openLightbox(currentIdx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lb.hidden = true;
    if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
  });
}

function initLetter() {
  const closed = document.getElementById('envelope-closed');
  const parchment = document.getElementById('parchment-letter');
  const body = document.getElementById('letter-body');
  const pageInd = document.getElementById('letter-page-indicator');
  const dotsWrap = document.getElementById('letter-dots');
  const prev = document.getElementById('letter-prev');
  const next = document.getElementById('letter-next');
  let page = 0;

  const dotEls = LETTER_PAGES.map(() => {
    const d = document.createElement('span');
    d.className = 'letter-dot';
    dotsWrap.appendChild(d);
    return d;
  });

  function renderPage() {
    body.innerHTML = LETTER_PAGES[page].map((p) => `<p>${p}</p>`).join('');
    pageInd.textContent = `Page ${page + 1} of ${LETTER_PAGES.length}`;
    dotEls.forEach((d, i) => d.classList.toggle('active', i === page));
    prev.disabled = page === 0;
    next.textContent = page === LETTER_PAGES.length - 1 ? 'Read Again ↺' : 'Next Page →';
  }

  document.getElementById('open-letter-btn').addEventListener('click', () => {
    closed.classList.add('opening');
    setTimeout(() => { closed.hidden = true; parchment.hidden = false; renderPage(); }, 460);
  });
  prev.addEventListener('click', () => { if (page > 0) { page -= 1; renderPage(); } });
  next.addEventListener('click', () => { page = page < LETTER_PAGES.length - 1 ? page + 1 : 0; renderPage(); });
}

/* Interactive metallic gold foil scratch-off ticket */
function initScratchTicket(launchConfetti) {
  const canvas = document.getElementById('scratch-canvas');
  const hint = document.getElementById('ticket-hint');
  const resetBtn = document.getElementById('reset-ticket-btn');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let scratching = false;
  let revealed = false;

  function paintFoil() {
    revealed = false;
    resetBtn.hidden = true;
    hint.textContent = 'Rub across the gold foil with your mouse or finger to reveal your gift pass.';
    canvas.style.opacity = '1';
    canvas.style.pointerEvents = 'auto';
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, r.width, r.height);
    grad.addColorStop(0, '#c89236');
    grad.addColorStop(0.32, '#ffe5a8');
    grad.addColorStop(0.55, '#d49d42');
    grad.addColorStop(0.82, '#ffebb8');
    grad.addColorStop(1, '#b87f28');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, r.width, r.height);

    ctx.fillStyle = 'rgba(65, 32, 8, 0.72)';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE • CHAPTER XVIII PASS', r.width / 2, r.height / 2 + 5);
  }

  function scratchAt(e) {
    if (!scratching || revealed) return;
    const r = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkProgress() {
    if (revealed) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total += 1;
      if (data[i] === 0) cleared += 1;
    }
    if (total > 0 && cleared / total > 0.42) {
      revealed = true;
      canvas.style.transition = 'opacity 0.55s ease';
      canvas.style.opacity = '0';
      canvas.style.pointerEvents = 'none';
      hint.textContent = 'Golden Pass unlocked! Screenshot & claim anytime.';
      resetBtn.hidden = false;
      launchConfetti(180);
    }
  }

  canvas.addEventListener('pointerdown', (e) => { scratching = true; scratchAt(e); canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', scratchAt);
  canvas.addEventListener('pointerup', () => { scratching = false; checkProgress(); });
  canvas.addEventListener('pointercancel', () => { scratching = false; });
  resetBtn.addEventListener('click', () => { canvas.style.transition = 'none'; paintFoil(); });

  paintFoil();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (!revealed) paintFoil(); }, 180);
  });
}

function initRobloxJoke(launchConfetti) {
  const toast = document.getElementById('roblox-toast');
  const lines = ['OOF! Certified Roblox R-Hands Legend', 'GG Mui Phui! Squad badge unlocked', '+1000 Robux worth of sibling chaos'];
  let idx = 0;
  document.getElementById('roblox-btn').addEventListener('click', () => {
    toast.textContent = lines[idx++ % lines.length];
    launchConfetti(70);
  });
}

function initWishJar() {
  const starsWrap = document.getElementById('floating-stars');
  const rising = document.getElementById('rising-star');
  const pulled = document.getElementById('pulled-wish');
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

  let lastIdx = -1;
  document.getElementById('pull-wish-btn').addEventListener('click', () => {
    rising.classList.remove('fly');
    void rising.offsetWidth;
    rising.classList.add('fly');
    let idx = Math.floor(Math.random() * wishes.length);
    if (wishes.length > 1 && idx === lastIdx) idx = (idx + 1) % wishes.length;
    lastIdx = idx;
    pulled.textContent = wishes[idx];
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    wishes.push(text);
    try { localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishes.slice(DEFAULT_WISHES.length))); } catch (_) {}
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
    el.innerHTML = `<div class="comfort-inner"><div class="comfort-face comfort-front">${card.badge ? `<span class="classified-tag">${card.badge}</span>` : ''}<span class="c-icon" aria-hidden="true">${card.icon}</span><strong>${card.front}</strong><small>Tap to break seal</small></div><div class="comfort-face comfort-back"><p>${card.back}</p></div></div>`;
    el.addEventListener('click', () => el.classList.toggle('flipped'));
    grid.appendChild(el);
  });
}

function initParticles() {
  const canvas = document.getElementById('bg-particles');
  const ctx = canvas.getContext('2d');
  if (REDUCED_MOTION) return;
  let w = 0; let h = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * w, y: Math.random() * h,
    r: 1.4 + Math.random() * 2.6,
    vy: 0.16 + Math.random() * 0.4,
    vx: (Math.random() - 0.5) * 0.24,
    phase: Math.random() * Math.PI * 2,
    isStar: i % 3 === 0,
  }));

  function star(cx, cy, r) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 2);
    ctx.quadraticCurveTo(cx, cy, cx + r * 2, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r * 2);
    ctx.quadraticCurveTo(cx, cy, cx - r * 2, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r * 2);
    ctx.fill();
  }

  let rafId = null;
  function loop(t) {
    if (document.hidden) { rafId = null; return; }
    ctx.clearRect(0, 0, w, h);
    const isUD = document.body.classList.contains('theme-upside-down');
    for (const p of particles) {
      p.y += isUD ? -p.vy * 1.15 : p.vy * 0.7;
      p.x += p.vx;
      if (p.y > h + 10) p.y = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.x < -10) p.x = w + 10;
      const a = 0.22 + (Math.sin(t * 0.002 + p.phase) * 0.5 + 0.5) * 0.46;
      ctx.fillStyle = isUD ? `rgba(255, 76, 98, ${a})` : p.isStar ? `rgba(255, 226, 164, ${a})` : `rgba(255, 204, 224, ${a * 0.8})`;
      if (p.isStar && !isUD) star(p.x, p.y, p.r);
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2); ctx.fill(); }
    }
    rafId = requestAnimationFrame(loop);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !rafId) rafId = requestAnimationFrame(loop); });
  rafId = requestAnimationFrame(loop);
}

function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const colors = ['#ffe2a4', '#f27aa6', '#bfa2ff', '#ffffff', '#e5b363', '#ff5d8f'];
  let w = 0; let h = 0; let pieces = []; let animating = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function frame() {
    ctx.clearRect(0, 0, w, h);
    pieces = pieces.filter((p) => p.y < h + 30 && p.life > 0);
    for (const p of pieces) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.2; p.vx *= 0.99; p.rot += p.vRot; p.life -= 1;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 45);
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (pieces.length) requestAnimationFrame(frame);
    else { animating = false; ctx.clearRect(0, 0, w, h); }
  }

  return (count = 140) => {
    if (REDUCED_MOTION) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 3.5 + Math.random() * 10;
      pieces.push({
        x: w * (0.25 + Math.random() * 0.5), y: h * 0.36,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4.5,
        w: 5 + Math.random() * 7, h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI, vRot: (Math.random() - 0.5) * 0.24,
        color: colors[i % colors.length], life: 165 + Math.random() * 65,
      });
    }
    if (!animating) { animating = true; requestAnimationFrame(frame); }
  };
}

function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
}
