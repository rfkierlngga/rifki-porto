/* ==========================================================================
   MAIN — navbar, cursor glow, embers, parallax, scroll reveal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Loader --- */
  const loader = document.querySelector('.loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('done'), 500);
  });
  // fallback in case load event already fired / assets are simple
  setTimeout(() => loader && loader.classList.add('done'), 1800);

  /* --- Navbar scroll state --- */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Active nav link on scroll --- */
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href')));
  const setActive = () => {
    let current = sections[0];
    sections.forEach(sec => {
      if (sec && window.scrollY + 140 >= sec.offsetTop) current = sec;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current?.id);
    });
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* --- Mobile nav toggle --- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = links.style.display === 'flex';
      links.style.display = open ? 'none' : 'flex';
      links.style.cssText += open ? '' : `
        position:fixed; top:78px; left:50%; transform:translateX(-50%);
        flex-direction:column; background:rgba(9,8,11,0.95); padding:1.2rem 2rem;
        border-radius:18px; border:1px solid var(--border-strong); gap:1rem; z-index:60;`;
    });
    navLinks.forEach(a => a.addEventListener('click', () => {
      if (window.innerWidth <= 960) links.style.display = 'none';
    }));
  }

  /* --- Cursor glow (desktop only) --- */
  const glow = document.querySelector('.cursor-glow');
  if (glow && matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', e => {
      glow.style.opacity = '1';
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
    document.addEventListener('mouseleave', () => glow.style.opacity = '0');
  }

  /* --- Ember particles --- */
  const field = document.querySelector('.ember-field');
  if (field) {
    const count = window.innerWidth < 700 ? 14 : 26;
    for (let i = 0; i < count; i++) {
      const e = document.createElement('span');
      e.className = 'ember';
      e.style.left = Math.random() * 100 + '%';
      e.style.animationDuration = (8 + Math.random() * 10) + 's';
      e.style.animationDelay = (Math.random() * 10) + 's';
      e.style.opacity = (0.3 + Math.random() * 0.5).toFixed(2);
      field.appendChild(e);
    }
  }

  /* --- Parallax tilt on ID card via mouse --- */
  const idCard = document.querySelector('.id-card');
  const heroVisual = document.querySelector('.hero-visual');
  if (idCard && heroVisual && matchMedia('(hover: hover)').matches) {
    heroVisual.addEventListener('mousemove', e => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      idCard.style.transform = `rotate(${x * 6}deg) translate(${x * 12}px, ${y * 10 - 6}px)`;
    });
    heroVisual.addEventListener('mouseleave', () => { idCard.style.transform = ''; });
  }

  /* --- Scroll reveal via IntersectionObserver --- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale, .stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* --- Button ripple --- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.style.position = 'relative';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* --- Service card mouse glow position --- */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
    });
  });

});
