window.__portfolioFx = true;

const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const mobileMenu = document.querySelector('.mobile-menu');
if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.removeAttribute('open'));
  });
  document.addEventListener('click', (event) => {
    if (!mobileMenu.contains(event.target)) mobileMenu.removeAttribute('open');
  });
}

/* ---------- Theme toggle (circular reveal where supported) ---------- */
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

function updateThemeButton() {
  const darkMode = root.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(darkMode));
  themeToggle.setAttribute('aria-label', darkMode ? 'Switch to light theme' : 'Switch to dark theme');
  themeIcon.textContent = darkMode ? '☀' : '☾';
}

function applyTheme(nextTheme) {
  root.dataset.theme = nextTheme;
  try { localStorage.setItem('portfolio-theme', nextTheme); } catch (error) {}
  updateThemeButton();
}

updateThemeButton();
themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  if (!document.startViewTransition || reducedMotion) {
    applyTheme(nextTheme);
    return;
  }
  const rect = themeToggle.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => applyTheme(nextTheme));
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' }
    );
  });
});

/* ---------- Split the title into letters ---------- */
const splitTarget = document.querySelector('[data-split]');
if (splitTarget && !reducedMotion) {
  const text = splitTarget.textContent.trim();
  splitTarget.setAttribute('aria-label', text);
  splitTarget.textContent = '';
  let index = 0;
  text.split(' ').forEach((word, wordIndex, words) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'word';
    wordSpan.setAttribute('aria-hidden', 'true');
    [...word].forEach((char) => {
      const charSpan = document.createElement('span');
      charSpan.className = 'char';
      charSpan.textContent = char;
      charSpan.style.setProperty('--i', index++);
      wordSpan.appendChild(charSpan);
    });
    splitTarget.appendChild(wordSpan);
    if (wordIndex < words.length - 1) splitTarget.appendChild(document.createTextNode(' '));
  });
}

document.querySelectorAll('[data-hero]').forEach((item, index) => {
  item.style.setProperty('--d', index);
});

/* ---------- Film leader countdown → opening shot ---------- */
const leader = document.getElementById('leader');
const leaderNum = document.getElementById('leader-num');
const leaderSkip = document.getElementById('leader-skip');
let started = false;
const leaderTimers = [];

function startFilm() {
  if (started) return;
  started = true;
  leaderTimers.forEach(clearTimeout);
  leader.classList.add('is-flash');
  setTimeout(() => {
    leader.classList.add('is-done');
    document.body.classList.remove('loading');
    root.classList.add('is-ready');
    startTimecode();
  }, reducedMotion ? 0 : 160);
  try { sessionStorage.setItem('portfolio-intro-seen', '1'); } catch (error) {}
}

let introSeen = false;
try { introSeen = sessionStorage.getItem('portfolio-intro-seen') === '1'; } catch (error) {}

if (reducedMotion || introSeen) {
  leader.classList.add('is-done');
  document.body.classList.remove('loading');
  root.classList.add('is-ready');
  started = true;
  // Run the timecode on the next frame so its function is defined
  requestAnimationFrame(() => startTimecode());
} else {
  [2, 1].forEach((number, index) => {
    leaderTimers.push(setTimeout(() => { leaderNum.textContent = number; }, 600 * (index + 1)));
  });
  leaderTimers.push(setTimeout(startFilm, 1800));
  leaderSkip.addEventListener('click', startFilm);
  leader.addEventListener('click', startFilm);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') startFilm();
  });
}

/* ---------- Timecode in the letterbox (24 fps) ---------- */
const timecodeEl = document.getElementById('timecode');
let timecodeStart = 0;
let timecodeRunning = false;
const pad = (n) => String(n).padStart(2, '0');

function tickTimecode(now) {
  if (!timecodeRunning) return;
  const elapsed = (now - timecodeStart) / 1000;
  const frames = Math.floor((elapsed % 1) * 24);
  const seconds = Math.floor(elapsed) % 60;
  const minutes = Math.floor(elapsed / 60) % 60;
  const hours = Math.floor(elapsed / 3600);
  timecodeEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
  requestAnimationFrame(tickTimecode);
}

function startTimecode() {
  if (reducedMotion || timecodeRunning) return;
  timecodeStart = performance.now();
  timecodeRunning = true;
  requestAnimationFrame(tickTimecode);
}

/* ---------- Typing headline ---------- */
const typingText = document.getElementById('typing-text');
const roles = [
  'Junior Software Developer | Building Scalable Web Applications',
  'PHP · Java · Full-Stack Development',
  'Building Modern Web Applications'
];

if (!reducedMotion) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  function typeRole() {
    const role = roles[roleIndex];
    typingText.textContent = role.slice(0, characterIndex);
    if (deleting) {
      characterIndex -= 1;
      if (characterIndex < 1) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    } else {
      characterIndex += 1;
      if (characterIndex > roles[roleIndex].length) {
        deleting = true;
        characterIndex = roles[roleIndex].length;
        setTimeout(typeRole, 1800);
        return;
      }
    }
    setTimeout(typeRole, deleting ? 30 : 70);
  }
  setTimeout(typeRole, 5000);
}

/* ---------- Floating dust / bokeh in the hero ---------- */
const dustCanvas = document.getElementById('dust');
if (dustCanvas && !reducedMotion) {
  const ctx = dustCanvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let particles = [];
  let running = false;

  // Pre-render one soft glowing dot and reuse it
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const sctx = sprite.getContext('2d');
  const gradient = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,236,200,1)');
  gradient.addColorStop(0.25, 'rgba(255,190,110,0.55)');
  gradient.addColorStop(1, 'rgba(255,140,60,0)');
  sctx.fillStyle = gradient;
  sctx.fillRect(0, 0, 64, 64);

  function resize() {
    const rect = dustCanvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dustCanvas.width = width * dpr;
    dustCanvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(70, (width * height) / 22000));
    particles = Array.from({ length: count }, () => makeParticle(true));
  }

  function makeParticle(anywhere) {
    const depth = Math.random();
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 20,
      size: 2 + depth * depth * 22,
      speed: 0.08 + depth * 0.45,
      drift: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.15 + Math.random() * 0.55
    };
  }

  function frame(time) {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y -= p.speed;
      p.x += p.drift + Math.sin(time / 2000 + p.phase) * 0.15;
      if (p.y < -30) Object.assign(p, makeParticle(false));
      const twinkle = 0.6 + Math.sin(time / 700 + p.phase) * 0.4;
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.drawImage(sprite, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    requestAnimationFrame(frame);
  }

  function setRunning(value) {
    if (value === running) return;
    running = value;
    if (running) requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting)).observe(dustCanvas);
  document.addEventListener('visibilitychange', () => setRunning(!document.hidden));
}

/* ---------- Stagger delays for grouped reveals ---------- */
document.querySelectorAll('[data-stagger]').forEach((group) => {
  [...group.children].forEach((child, index) => {
    child.style.setProperty('--stagger', `${index * 100}ms`);
  });
});

/* ---------- Count-up numbers ---------- */
function countUp(element) {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    element.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  }
  element.textContent = '0' + suffix;
  requestAnimationFrame(frame);
}

/* ---------- Scroll reveals ---------- */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.querySelectorAll('[data-count]').forEach(countUp);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

/* ---------- Active nav link ---------- */
const navLinks = [...document.querySelectorAll('.nav-links a:not(.nav-cta)')];
if ('IntersectionObserver' in window) {
  const linkFor = (id) => navLinks.find((link) => link.getAttribute('href') === `#${id}`);
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.remove('is-active'));
      const active = linkFor(entry.target.id);
      if (active) active.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
}

/* ---------- Scroll-linked effects ---------- */
const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const progressBar = document.querySelector('.scroll-progress span');
const toTop = document.querySelector('.to-top');
const toTopRing = document.querySelector('.to-top-ring');
const timeline = document.getElementById('timeline');
const ringLength = 2 * Math.PI * 21;
if (toTopRing) toTopRing.style.strokeDasharray = ringLength;

let ticking = false;
function onScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;

  progressBar.style.transform = `scaleX(${progress})`;
  header.classList.toggle('is-scrolled', scrollTop > 40);
  toTop.classList.toggle('is-visible', scrollTop > innerHeight * 0.8);
  if (toTopRing) toTopRing.style.strokeDashoffset = ringLength * (1 - progress);

  if (!reducedMotion) {
    const heroProgress = Math.min(Math.max(scrollTop / hero.offsetHeight, 0), 1);
    hero.style.setProperty('--p', heroProgress.toFixed(4));
  }

  if (timeline) {
    const rect = timeline.getBoundingClientRect();
    const start = innerHeight * 0.75;
    const lineProgress = Math.min(Math.max((start - rect.top) / rect.height, 0), 1);
    timeline.style.setProperty('--line', lineProgress.toFixed(3));
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- Pointer effects (desktop only) ---------- */
if (finePointer && !reducedMotion) {
  // Trailing cursor ring
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);
  let targetX = innerWidth / 2;
  let targetY = innerHeight / 2;
  let cursorX = targetX;
  let cursorY = targetY;

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursor.classList.add('is-on');
  });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
  document.addEventListener('pointerover', (event) => {
    cursor.classList.toggle('is-hover', !!event.target.closest('a, button, summary, .spot'));
  });

  (function follow() {
    cursorX += (targetX - cursorX) * 0.18;
    cursorY += (targetY - cursorY) * 0.18;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    requestAnimationFrame(follow);
  })();

  // Card spotlight
  document.querySelectorAll('.spot').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });

  // Lens flare drifts with the cursor, like a moving light source
  const flare = document.querySelector('.flare');
  hero.addEventListener('pointermove', (event) => {
    const x = event.clientX / innerWidth - 0.5;
    flare.style.setProperty('--fx', `${x * 120}px`);
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
    });
  });
}
