(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme switch (light / dark / system) ---------- */
  const themeButtons = document.querySelectorAll('[data-theme-btn]');
  const getSaved = () => { try { return localStorage.getItem('theme') || 'system'; } catch { return 'system'; } };
  const applyTheme = (mode) => {
    if (mode === 'system') delete root.dataset.theme;
    else root.dataset.theme = mode;
    try { localStorage.setItem('theme', mode); } catch {}
    themeButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.themeBtn === mode));
  };
  themeButtons.forEach((b) => b.addEventListener('click', () => applyTheme(b.dataset.themeBtn)));
  applyTheme(getSaved());

  /* ---------- Sticky header style ---------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = document.querySelector('.nav__burger');
  const menu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Reveal on scroll (with small stagger per group) ---------- */
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 5) * 0.08}s`);
  });
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Active nav link ---------- */
  const links = [...document.querySelectorAll('.nav__links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${e.target.id}`));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => so.observe(s));
  }

  /* ---------- Code card: lines appear one by one ---------- */
  const code = document.querySelector('#code code');
  if (code && !reduceMotion) {
    code.innerHTML = code.innerHTML
      .split('\n')
      .map((line, i) => `<span class="line" style="animation-delay:${0.5 + i * 0.12}s">${line}</span>`)
      .join('\n');
  }

  /* ---------- Code card tilt + background glow follow the pointer ---------- */
  const card = document.querySelector('.code-card');
  const glow = document.querySelector('.bg-glow');
  if (window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
    window.addEventListener('pointermove', (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      glow.style.setProperty('--gx', `${x * 100}%`);
      glow.style.setProperty('--gy', `${y * 100}%`);
      if (card) card.style.transform = `rotateY(${(x - 0.5) * 14 - 4}deg) rotateX(${(0.5 - y) * 10 + 3}deg)`;
    }, { passive: true });
  }

  /* ---------- Spotlight on cards ---------- */
  document.querySelectorAll('.spot').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* ---------- Skill counts ---------- */
  document.querySelectorAll('.skills .card').forEach((c) => {
    const n = c.querySelectorAll('.tags li').length;
    const out = c.querySelector('.count');
    if (out) out.textContent = `${String(n).padStart(2, '0')} skills`;
  });

  /* ---------- Footer year ---------- */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
