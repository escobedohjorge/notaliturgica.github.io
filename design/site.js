(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav-links');
  const close = () => { if (!menu || !nav) return; nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); };
  menu?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  nav?.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);} }),{threshold:.08});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    document.documentElement.classList.add('motion');
  }
  // Mantiene los enlaces históricos de Flutter (incluidos los de las tiendas).
  const oldRoutes = {'#/privacy-Nota-Liturgica':'privacidad/','#/terms-Nota-Liturgica':'terminos/'};
  const route = () => { if(document.body.dataset.page === 'home' && oldRoutes[location.hash]) location.replace(oldRoutes[location.hash]); };
  route(); window.addEventListener('hashchange', route);
})();
