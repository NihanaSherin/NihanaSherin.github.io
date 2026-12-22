// Sticky nav background
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const links = document.getElementById('links');
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open'); nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
}));

// Highlight current section in the nav
const navItems = [...links.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navItems.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
navItems.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

// Scroll reveal
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => reduce ? el.classList.add('show') : io.observe(el));

// 3D card stack follows the mouse a little
const d3 = document.getElementById('d3');
const hero = document.getElementById('home');
if (d3 && !reduce && window.matchMedia('(hover: hover)').matches) {
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    d3.querySelectorAll(':scope > div').forEach((c, i) => {
      const k = 1 + i * 0.3;
      c.style.transform = `rotateY(${-26 + x * 16 * k}deg) rotateX(${12 - y * 12 * k}deg)`;
    });
  });
  hero.addEventListener('mouseleave', () => d3.querySelectorAll(':scope > div').forEach(c => c.style.transform = ''));
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
