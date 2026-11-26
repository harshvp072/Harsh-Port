/* ============================================================
   PORTFOLIO - script.js
   ============================================================ */

'use strict';

/* 1. NAVBAR */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  if (window.scrollY > 40) { navbar.classList.add('scrolled'); }
  else { navbar.classList.remove('scrolled'); }
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top && window.scrollY < top + section.offsetHeight) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* 2. MOBILE NAV */
const navToggle  = document.getElementById('nav-toggle');
const navLinksEl = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinksEl.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinksEl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('click', e => {
  if (navbar.contains(e.target)) return;
  navLinksEl.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
});

/* 3. SCROLL REVEAL */
function addRevealClasses() {
  document.querySelectorAll('.section-header').forEach(el => el.classList.add('reveal'));
  document.querySelectorAll('.about-text, .about-card-wrap').forEach((el, i) => {
    el.classList.add('reveal');
    if (i === 1) el.classList.add('reveal-delay-2');
  });
  document.querySelectorAll('.about-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.classList.add('reveal-delay-' + Math.min(i + 1, 4));
  });
  document.querySelectorAll('.skill-category').forEach((el, i) => {
    el.classList.add('reveal');
    el.classList.add('reveal-delay-' + Math.min(i + 1, 4));
  });
  document.querySelectorAll('.project-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.classList.add('reveal-delay-' + Math.min((i % 2) + 1, 4));
  });
  document.querySelectorAll('.edu-card, .edu-connector').forEach((el, i) => {
    el.classList.add('reveal');
    el.classList.add('reveal-delay-' + Math.min(i + 1, 4));
  });
  document.querySelectorAll('.contact-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.classList.add('reveal-delay-' + Math.min(i + 1, 4));
  });
}
addRevealClasses();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* 4. TYPED ANIMATION */
const roles = ['Full-Stack Developer','AI/ML Engineer','Spring Boot Developer','MERN Stack Developer','Problem Solver'];

function createTypedElement() {
  const subtitleEl = document.querySelector('.hero-subtitle');
  if (!subtitleEl) return;
  const typedWrap = document.createElement('div');
  typedWrap.classList.add('typed-wrap');
  typedWrap.innerHTML = '<span class="typed-prefix">I\'m a </span><span class="typed-text"></span><span class="typed-cursor">|</span>';
  subtitleEl.insertAdjacentElement('beforebegin', typedWrap);
}

function runTyped() {
  const typedEl  = document.querySelector('.typed-text');
  const cursorEl = document.querySelector('.typed-cursor');
  if (!typedEl) return;
  let roleIndex = 0, charIndex = 0, isDeleting = false;
  function tick() {
    const current = roles[roleIndex];
    if (!isDeleting && charIndex <= current.length) {
      typedEl.textContent = current.slice(0, charIndex++);
      if (charIndex > current.length) { isDeleting = true; setTimeout(tick, 70 * 40); return; }
      setTimeout(tick, 70);
    } else if (isDeleting && charIndex >= 0) {
      typedEl.textContent = current.slice(0, charIndex--);
      if (charIndex < 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; charIndex = 0; setTimeout(tick, 400); return; }
      setTimeout(tick, 38);
    }
  }
  setInterval(() => { if (cursorEl) cursorEl.classList.toggle('blink-off'); }, 530);
  setTimeout(tick, 800);
}

createTypedElement();
runTyped();

(function injectTypedStyles() {
  const s = document.createElement('style');
  s.textContent = '.typed-wrap{display:flex;align-items:center;justify-content:center;gap:4px;font-size:clamp(1rem,2vw,1.15rem);font-weight:600;margin-bottom:16px;animation:fadeSlideUp 0.7s 0.15s ease both}.typed-prefix{color:var(--text-secondary)}.typed-text{color:var(--accent-light);font-family:var(--font-mono);min-width:2ch}.typed-cursor{color:var(--accent);font-weight:300;font-size:1.2em;line-height:1;transition:opacity 0.1s}.typed-cursor.blink-off{opacity:0}';
  document.head.appendChild(s);
})();

/* 5. SMOOTH SCROLL - internal anchors ONLY, never touches external links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - (navbar ? navbar.offsetHeight : 0), behavior: 'smooth' });
  });
});

/* 6. PROJECT CARD TILT */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const rx = (((e.clientY - r.top)  / r.height) - 0.5) * -8;
    const ry = (((e.clientX - r.left) / r.width)  - 0.5) *  8;
    card.style.transform  = 'translateY(-6px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    card.style.transition = 'transform 0.08s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'all 0.25s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* 7. COUNT-UP */
function countUp(el, target) {
  const suffix = el.textContent.replace(/[0-9]/g, '');
  let start = 0;
  const step = target / (1200 / 16);
  const t = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(t); }
    el.textContent = Math.floor(start) + suffix;
  }, 16);
}
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const n = parseInt(el.textContent.replace(/\D/g, ''), 10);
        if (!isNaN(n)) countUp(el, n);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* 8. SCROLL PROGRESS BAR */
(function() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  const s = document.createElement('style');
  s.textContent = '#scroll-progress{position:fixed;top:0;left:0;height:2px;background:linear-gradient(90deg,var(--accent),var(--purple),var(--cyan));z-index:9999;width:0%;transition:width 0.1s linear}';
  document.head.appendChild(s);
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    bar.style.width = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100) + '%';
  }, { passive: true });
})();
