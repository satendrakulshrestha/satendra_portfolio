/**
 * =========================================================
 * SATENDRA KULSHRESTHA — Portfolio JavaScript
 * Author: Satendra Kulshrestha
 * Version: 1.0.0
 * =========================================================
 */

/* ─── EMAILJS CONFIG ────────────────────────────────────── */
// Replace with your EmailJS credentials from https://emailjs.com
const EMAILJS_SERVICE_ID  = 'service_effcu6q';
const EMAILJS_TEMPLATE_ID = 'template_c0e6cnc';
const EMAILJS_PUBLIC_KEY  = 'NACSiK2lCelvzaVy-';

/* ─── MODAL DATA ─────────────────────────────────────────── */
const projectData = {
  'food-app': {
    title: 'Food App UI/UX Prototype',
    emoji: '🍔',
    desc: `A comprehensive mobile food delivery experience designed from the ground up using Figma. The project involved deep user research, journey mapping, and iterative prototyping across 40+ screens. Key UX challenges solved include reducing checkout friction, improving restaurant discovery, and designing an accessible order-tracking experience.`,
    stack: ['Figma', 'Prototyping', 'User Flow', 'Mobile UI', 'Usability Testing'],
    live: '#',
    github: '#',
  },
  'nutrition': {
    title: 'Nutrition Tracker App',
    emoji: '🥦',
    desc: `A health-first application that transforms complex nutritional data into a delightful, intuitive experience. Features include a food logging system with smart search, data visualization dashboards, meal planning modules, and progress-gamification to drive retention. Built with React on the frontend with a MongoDB backend.`,
    stack: ['Figma', 'React', 'Node.js', 'MongoDB', 'Chart.js', 'Data Visualization'],
    live: '#',
    github: '#',
  },
  'mobile': {
    title: 'Mobile App Prototype',
    emoji: '📱',
    desc: `A high-fidelity interactive prototype showcasing advanced micro-interactions, gesture-based navigation, and an immersive onboarding experience for a lifestyle application. Designed natively for both iOS and Android with platform-specific interaction patterns, achieving a 94% usability score in testing sessions.`,
    stack: ['Figma', 'Prototyping', 'Micro-interactions', 'iOS/Android', 'Animation'],
    live: '#',
    github: '#',
  },
  'branding': {
    title: 'Logo Design & Branding',
    emoji: '✦',
    desc: `End-to-end brand identity systems for multiple clients across diverse industries. Each project began with a strategic brand discovery workshop, followed by competitive analysis, moodboarding, and iterative logo development in Adobe Illustrator. Deliverables included full brand guidelines, color systems, typography scales, and asset libraries.`,
    stack: ['Adobe Illustrator', 'Photoshop', 'Canva', 'Brand Identity', 'Typography'],
    live: '#',
    github: 'https://behance.net',
  },
};

/* ─── UTILITY ────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

/* ─── 1. LOADER ──────────────────────────────────────────── */
function initLoader() {
  const loader = $('#loader');
  if (!loader) return;

  // Initialize EmailJS after loader
  if (window.emailjs && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('fade-out');
      document.body.classList.remove('no-scroll');
      // Trigger hero animations
      $$('.hero .reveal-up, .hero .reveal-left, .hero .reveal-right').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 100);
      });
    }, 2400);
  });

  document.body.classList.add('no-scroll');
}

/* ─── 2. CUSTOM CURSOR ───────────────────────────────────── */
function initCursor() {
  const dot  = $('#cursorDot');
  const ring = $('#cursorRing');
  if (!dot || !ring) return;

  // Touch devices: skip
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;
  let raf;

  document.addEventListener('mousemove', e => {
    dotX = e.clientX;
    dotY = e.clientY;
  });

  document.addEventListener('mousedown', () => dot.classList.add('clicked'));
  document.addEventListener('mouseup',   () => dot.classList.remove('clicked'));

  function animateCursor() {
    // Dot follows exactly
    dot.style.left  = `${dotX}px`;
    dot.style.top   = `${dotY}px`;
    // Ring lags behind
    ringX += (dotX - ringX) * 0.12;
    ringY += (dotY - ringY) * 0.12;
    ring.style.left = `${ringX}px`;
    ring.style.top  = `${ringY}px`;
    raf = requestAnimationFrame(animateCursor);
  }
  raf = requestAnimationFrame(animateCursor);

  // Hover states
  const hoverTargets = 'a, button, .project__card, .skill__card, .about__card, .timeline__content, input, textarea, .social__link, .social__btn';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverTargets)) ring.classList.add('hovered');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverTargets)) ring.classList.remove('hovered');
  });
}

/* ─── 3. PARTICLE CANVAS ─────────────────────────────────── */
function initParticles() {
  const canvas = $('#particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function getColor(alpha) {
    const isDark = document.documentElement.dataset.theme === 'dark';
    return isDark
      ? `rgba(212, 175, 112, ${alpha})`
      : `rgba(184, 150, 62, ${alpha})`;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 1.8 + 0.4;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -(Math.random() * 0.4 + 0.1);
      this.alpha = Math.random() * 0.5 + 0.1;
      this.life  = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      // Fade in/out
      const progress = this.life / this.maxLife;
      this.currentAlpha = this.alpha * Math.sin(progress * Math.PI);
      if (this.life >= this.maxLife || this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = getColor(this.currentAlpha);
      ctx.fill();
    }
  }

  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.12 * Math.min(a.currentAlpha, b.currentAlpha) * 4;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = getColor(alpha);
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function initParticlesList() {
    const count = Math.min(60, Math.floor((W * H) / 12000));
    particles = Array.from({ length: count }, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animId = requestAnimationFrame(loop);
  }

  resize();
  initParticlesList();
  loop();

  const ro = new ResizeObserver(() => {
    resize();
    initParticlesList();
  });
  ro.observe(canvas.parentElement);
}

/* ─── 4. TYPING EFFECT ───────────────────────────────────── */
function initTyping() {
  const el = $('#typingText');
  if (!el) return;

  const roles = [
    'UI/UX Developer',
    'Frontend Developer',
    'Graphic Designer',
    'Digital Experience Architect',
    'Creative Problem Solver',
  ];

  let roleIdx = 0, charIdx = 0, deleting = false;
  let delay = 100;

  function type() {
    const current = roles[roleIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      delay = charIdx < current.length ? 90 : 1800;
      if (charIdx === current.length) deleting = true;
    } else {
      el.textContent = current.slice(0, --charIdx);
      delay = 45;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 500;
      }
    }
    setTimeout(type, delay);
  }

  // Start after loader
  setTimeout(type, 3000);
}

/* ─── 5. DARK MODE ───────────────────────────────────────── */
function initTheme() {
  const btn  = $('#themeToggle');
  const html = document.documentElement;
  const stored = localStorage.getItem('sk-theme');

  if (stored) {
    html.dataset.theme = stored;
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.dataset.theme = 'dark';
  }

  btn?.addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    localStorage.setItem('sk-theme', next);
  });
}

/* ─── 6. SCROLL PROGRESS ─────────────────────────────────── */
function initScrollProgress() {
  const bar = $('#scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = `${clamp(pct, 0, 100)}%`;
  }, { passive: true });
}

/* ─── 7. NAVBAR ──────────────────────────────────────────── */
function initNavbar() {
  const nav  = $('#navbar');
  const ham  = $('#navHamburger');
  const menu = $('#navLinks');
  let lastY  = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav?.classList.toggle('scrolled', y > 40);
    nav?.classList.toggle('hidden', y > lastY + 5 && y > 200);
    if (y < lastY || y < 100) nav?.classList.remove('hidden');
    lastY = y;
  }, { passive: true });

  ham?.addEventListener('click', () => {
    const open = menu?.classList.toggle('open');
    ham.classList.toggle('active', open);
    ham.setAttribute('aria-expanded', String(open));
  });

  // Close menu on link click
  $$('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menu?.classList.remove('open');
      ham?.classList.remove('active');
      ham?.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ─── 8. SMOOTH SCROLL ───────────────────────────────────── */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = $(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = document.getElementById('navbar')?.offsetHeight || 72;
        window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
      }
    });
  });

  $('#backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── 9. SCROLL REVEAL ───────────────────────────────────── */
function initScrollReveal() {
  const elements = $$('.reveal-up, .reveal-left, .reveal-right');
  // Skip hero elements (handled by loader)
  const nonHero = elements.filter(el => !el.closest('.hero'));

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  nonHero.forEach(el => io.observe(el));
}

/* ─── 10. ANIMATED COUNTERS ──────────────────────────────── */
function initCounters() {
  const counters = $$('[data-count]');

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const end = parseInt(el.dataset.count, 10);
      let start = 0;
      const dur = 1600;
      const step = 16;
      const inc = end / (dur / step);

      const timer = setInterval(() => {
        start += inc;
        el.textContent = Math.min(Math.floor(start), end);
        if (start >= end) clearInterval(timer);
      }, step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
}

/* ─── 11. SKILL BARS ─────────────────────────────────────── */
function initSkillBars() {
  const fills = $$('.skill__fill');

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.width = `${el.dataset.level}%`;
      io.unobserve(el);
    });
  }, { threshold: 0.3 });

  fills.forEach(f => io.observe(f));
}

/* ─── 12. MAGNETIC BUTTONS ───────────────────────────────── */
function initMagneticButtons() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const strength = 0.35;
  $$('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ─── 13. TILT CARDS ─────────────────────────────────────── */
function initTiltCards() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  $$('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top)  / rect.height;
      const rotX = (y - 0.5) * -8;
      const rotY = (x - 0.5) *  8;
      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ─── 14. MOUSE GLOW FOLLOW ──────────────────────────────── */
function initMouseGlow() {
  const hero = $('.hero');
  if (!hero || window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  let glow = document.createElement('div');
  glow.style.cssText = `
    position:absolute;pointer-events:none;z-index:0;
    width:500px;height:500px;border-radius:50%;
    background:radial-gradient(circle,rgba(184,150,62,0.07) 0%,transparent 70%);
    transform:translate(-50%,-50%);transition:left .6s ease,top .6s ease;
    left:50%;top:50%;
  `;
  hero.appendChild(glow);

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    glow.style.left = `${e.clientX - rect.left}px`;
    glow.style.top  = `${e.clientY - rect.top}px`;
  });
}

/* ─── 15. PROJECT MODAL ──────────────────────────────────── */
function initModal() {
  const overlay = $('#modalOverlay');
  const close   = $('#modalClose');
  const content = $('#modalContent');
  if (!overlay || !close || !content) return;

  close.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(id) {
  const data = projectData[id];
  if (!data) return;
  const overlay = $('#modalOverlay');
  const content = $('#modalContent');

  content.innerHTML = `
    <div style="font-size:3rem;margin-bottom:1rem">${data.emoji}</div>
    <h2 class="modal__title">${data.title}</h2>
    <p class="modal__desc">${data.desc}</p>
    <div class="timeline__tags" style="margin-bottom:2rem">
      ${data.stack.map(t => `<span class="tag">${t}</span>`).join('')}
    </div>
    <div style="display:flex;gap:.75rem;flex-wrap:wrap">
      <a href="${data.live}" class="btn btn--primary magnetic" target="_blank" rel="noopener noreferrer">Live Preview ↗</a>
      <a href="${data.github}" class="btn btn--ghost magnetic" target="_blank" rel="noopener noreferrer">View Source</a>
    </div>
  `;
  overlay.hidden = false;
  document.body.classList.add('no-scroll');
  overlay.querySelector('.modal__close')?.focus();
  initMagneticButtons();
}

function closeModal() {
  const overlay = $('#modalOverlay');
  overlay.hidden = true;
  document.body.classList.remove('no-scroll');
}

/* ─── 16. CONTACT FORM ───────────────────────────────────── */
function initContactForm() {
  const form    = $('#contactForm');
  const submitBtn = $('#submitBtn');
  if (!form) return;

  function validate() {
    let valid = true;
    const name    = $('#userName');
    const email   = $('#userEmail');
    const message = $('#userMessage');

    // Name
    if (!name?.value.trim() || name.value.trim().length < 2) {
      $('#nameError').textContent = 'Please enter your name (min. 2 characters).';
      name?.classList.add('error');
      valid = false;
    } else {
      $('#nameError').textContent = '';
      name?.classList.remove('error');
    }

    // Email
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email?.value.trim() || !emailRx.test(email.value)) {
      $('#emailError').textContent = 'Please enter a valid email address.';
      email?.classList.add('error');
      valid = false;
    } else {
      $('#emailError').textContent = '';
      email?.classList.remove('error');
    }

    // Message
    if (!message?.value.trim() || message.value.trim().length < 10) {
      $('#messageError').textContent = 'Please enter a message (min. 10 characters).';
      message?.classList.add('error');
      valid = false;
    } else {
      $('#messageError').textContent = '';
      message?.classList.remove('error');
    }

    return valid;
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validate()) return;

    const btnText   = submitBtn.querySelector('.btn__text');
    const btnLoader = submitBtn.querySelector('.btn__loader');
    const success   = $('#formSuccess');
    const errorMsg  = $('#formError');

    // Loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    submitBtn.disabled = true;
    success.style.display   = 'none';
    errorMsg.style.display  = 'none';

    try {
      if (window.emailjs && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      } else {
        // Demo mode: simulate a successful send
        await new Promise(res => setTimeout(res, 1500));
      }
      success.style.display = 'block';
      form.reset();
    } catch {
      errorMsg.style.display = 'block';
    } finally {
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
      submitBtn.disabled = false;
    }
  });

  // Live validation
  $$('.form__input').forEach(input => {
    input.addEventListener('blur', validate);
    input.style.borderColor = '';
  });
}

/* ─── 17. PARALLAX HERO ──────────────────────────────────── */
function initParallax() {
  const hero = $('.hero');
  if (!hero || window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const glows = $$('.hero__glow');
  document.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth  - 0.5) * 2;
    const my = (e.clientY / window.innerHeight - 0.5) * 2;
    glows.forEach((g, i) => {
      const factor = (i % 2 === 0) ? 1 : -1;
      g.style.transform = `translateY(${my * 20 * factor}px) translateX(${mx * 20 * factor}px) scale(${i === 0 ? 1 : 1})`;
    });
  });
}

/* ─── 18. ACTIVE NAV LINK ────────────────────────────────── */
function initActiveNav() {
  const sections = $$('section[id]');
  const links    = $$('.nav__link');
  const navH     = document.getElementById('navbar')?.offsetHeight || 72;

  window.addEventListener('scroll', () => {
    const y = window.scrollY + navH + 100;
    sections.forEach(sec => {
      if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
        links.forEach(l => l.classList.remove('active'));
        links.find?.(l => l.getAttribute('href') === `#${sec.id}`)?.classList.add('active');
        // Manual since find isn't on NodeList
        links.forEach(l => {
          if (l.getAttribute('href') === `#${sec.id}`) l.style.color = 'var(--accent-gold)';
          else l.style.color = '';
        });
      }
    });
  }, { passive: true });
}

/* ─── INIT ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initTheme();
  initNavbar();
  initSmoothScroll();
  initScrollProgress();
  initScrollReveal();
  initCounters();
  initSkillBars();
  initTyping();
  initContactForm();
  initModal();
  initActiveNav();

  // Wait a tick so layout is stable
  requestAnimationFrame(() => {
    initParticles();
    initMagneticButtons();
    initTiltCards();
    initMouseGlow();
    initParallax();
  });
});

/* ─── EXPOSE FOR INLINE HANDLERS ────────────────────────── */
window.openModal  = openModal;
window.closeModal = closeModal;