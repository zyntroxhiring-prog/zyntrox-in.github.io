// =========================================
// ZYNTROX — Premium JavaScript
// =========================================

// --- CURSOR GLOW ---
const glow = document.getElementById('cursor-glow');
if (glow) {
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

// --- NAVBAR SCROLL ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

// --- HAMBURGER ---
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');
burger && burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// --- SMOOTH SCROLL ---
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

// --- REVEAL ON SCROLL ---
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = (i % 4) * 90;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => revealObs.observe(el));

// --- ANIMATED COUNTERS ---
function animateNum(el) {
  const target  = parseFloat(el.dataset.target);
  const suffix  = el.dataset.suffix || '';
  const dur     = 1800;
  const start   = performance.now();
  function step(now) {
    const t = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(step);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateNum);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsBar = document.getElementById('hero-stats');
const statsSec = document.querySelector('.stats-section');
if (statsBar) counterObs.observe(statsBar);
if (statsSec) counterObs.observe(statsSec);

// --- HOW-IT-WORKS — click steps ---
const howSteps = document.querySelectorAll('.how-step');
const howImg   = document.getElementById('how-img');
howSteps.forEach(step => {
  step.addEventListener('click', () => {
    howSteps.forEach(s => s.classList.remove('active-step'));
    step.classList.add('active-step');
    if (howImg && step.dataset.img) {
      howImg.style.opacity = '0';
      setTimeout(() => {
        howImg.src = step.dataset.img;
        howImg.style.opacity = '1';
      }, 200);
      howImg.style.transition = 'opacity 0.3s';
    }
  });
});

// --- ACTIVE NAV HIGHLIGHT ---
const sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 150) current = s.id;
  });
  document.querySelectorAll('.nav-a').forEach(a => {
    const active = a.getAttribute('href') === `#${current}`;
    a.style.color = active ? 'var(--cyan)' : '';
    a.style.background = active ? 'rgba(0,198,255,0.06)' : '';
  });
}

// --- CONTACT FORM ---
function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('f-submit');
  const ok  = document.getElementById('form-ok');
  const form = document.getElementById('contact-form');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    form.reset();
    btn.innerHTML = 'Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    btn.disabled = false;
    ok.style.display = 'block';
    setTimeout(() => ok.style.display = 'none', 5000);
  }, 1200);
}

// --- LEADERBOARD PULSE (simulates live updates) ---
function pulseLB() {
  const rows = document.querySelectorAll('.lb-row');
  if (!rows.length) return;
  const r = rows[Math.floor(Math.random() * rows.length)];
  r.style.background = 'rgba(0,198,255,0.08)';
  setTimeout(() => r.style.background = '', 600);
}
setInterval(pulseLB, 2500);

// --- HERO PILL click ---
const pill = document.getElementById('hero-pill');
if (pill) {
  pill.addEventListener('click', () => {
    const el = document.getElementById('contact');
    el && el.scrollIntoView({ behavior: 'smooth' });
  });
}

console.log('%c⚡ Zyntrox · Built for India\'s next billion hires 🇮🇳', 
  'color: #00c6ff; font-size: 14px; font-weight: bold; padding: 8px 12px;');
