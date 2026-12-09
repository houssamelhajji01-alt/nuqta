(() => {
  const root = document.documentElement;
  // Theme toggle (remembers choice)
  const btn = document.querySelector('.theme-btn');
  if (btn) btn.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  // Reading progress
  const bar = document.querySelector('.progress span');
  const story = document.querySelector('.story');
  if (bar && story) {
    const upd = () => {
      const r = story.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      bar.style.setProperty('--p', p.toFixed(4));
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  // Reveal on scroll
  const io = 'IntersectionObserver' in window && new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
    io ? io.observe(el) : el.classList.add('in');
  });

  // Table of contents highlight
  const links = [...document.querySelectorAll('.toc ol a')];
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const tio = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { links.forEach((l) => l.classList.remove('active')); map.get(e.target.id)?.classList.add('active'); }
    }), { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, id) => { const h = document.getElementById(id); if (h) tio.observe(h); });
  }

  // Share: native sheet on mobile, copy link elsewhere
  const copy = document.querySelector('.sh.copy');
  if (copy) copy.addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: document.title, url }); return; } catch (e) {} }
    try { await navigator.clipboard.writeText(url); const t = copy.textContent; copy.textContent = copy.dataset.copied; setTimeout(() => (copy.textContent = t), 1600); } catch (e) {}
  });
})();
