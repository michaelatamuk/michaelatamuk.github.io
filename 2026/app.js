const params = new URLSearchParams(location.search);
const items = document.querySelectorAll('.statement, .grid, .feature, .built, .about');

if (params.has('static')) {
  items.forEach(el => el.classList.add('in'));
} else {
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
  items.forEach(el => io.observe(el));
}

if (params.has('y')) {
  document.documentElement.style.scrollBehavior = 'auto';
  const target = parseInt(params.get('y'), 10) || 0;
  const apply = () => window.scrollTo(0, target);
  apply();
  window.addEventListener('load', () => { apply(); requestAnimationFrame(apply); });
  setTimeout(apply, 250);
}

const only = params.get('only');
if (only) {
  document.querySelectorAll('main > section').forEach(s => {
    if (s.id !== only && !s.classList.contains(only)) s.remove();
  });
}

const topbar = document.querySelector('.top');
const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
