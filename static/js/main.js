// ==========================================================
// Muhammed Shabeeb – Portfolio scripts
// ==========================================================

const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const mobileHire = document.querySelector('.mobile-hire');

// ---------- Mobile menu ----------
function closeMenu() {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

document.addEventListener('click', e => {
  if (!nav.contains(e.target)) closeMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) closeMenu();
});

// ---------- Navbar shadow on scroll ----------
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// ---------- Highlight the active section in the navbar ----------
const sections = document.querySelectorAll('main section[id]');
const linkFor = id => navLinks.querySelector(`a[href="#${id}"]:not(.btn)`);

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.querySelectorAll('a').forEach(a => a.classList.remove('active'));
    const link = linkFor(entry.target.id);
    if (link) link.classList.add('active');

    // hide the floating "Hire me" button when already at the contact section
    if (mobileHire) mobileHire.classList.toggle('hidden', entry.target.id === 'contact');
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ---------- Reveal-on-scroll animation ----------
const revealEls = document.querySelectorAll('.card, .case, .stat, .timeline > li, .extra-item, .about');
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ---------- Count-up numbers ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function countUp(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if (!reduceMotion) {
  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));
}

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();
