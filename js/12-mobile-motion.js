/* 手机端通用进场动效 + 长标题自适应：不依赖data-8b-live 20261214 */
(() => {
  if (!matchMedia('(max-width:699px)').matches) return;

  // 长标题自适应：中文标题超过10字(或含括号长标题)降一档字号，避免撑爆/难看换行
  document.querySelectorAll('.m-text-3').forEach(el => {
    const t = (el.textContent || '').replace(/\s/g, '');
    if (t.length > 10) el.classList.add('is-long-title');
  });

  if (!('IntersectionObserver' in window)) return;
  const els = [...document.querySelectorAll('[data-8b-motion]')];
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('mob-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => io.observe(el));
})();
