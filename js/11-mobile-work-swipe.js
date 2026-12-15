/* 手机端出海服务横向滑动 + 卡片错落动效（兼容不支持animation-timeline的真机）20261214 */
(() => {
  if (!matchMedia('(max-width:699px)').matches) return;

  const work = document.getElementById('work');
  if (!work) return;
  const track = work.querySelector('.work__track');
  const cards = [...work.querySelectorAll('.case')];
  if (!track || !cards.length) return;

  // 卡片依次进场（不依赖 data-8b-live）
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const i = cards.indexOf(e.target);
          e.target.style.transitionDelay = (Math.max(0, i) * 60) + 'ms';
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    cards.forEach(c => { c.classList.add('is-enter'); io.observe(c); });
  } else {
    cards.forEach(c => c.classList.add('is-in'));
  }

  // 横向滑动时的弯曲错落：根据每张卡中心距视口中心的位置算 scale/rotate/Y
  let ticking = false;
  const update = () => {
    ticking = false;
    const vpCenter = innerWidth / 2;
    const tr = track.getBoundingClientRect();
    cards.forEach(card => {
      const r = card.getBoundingClientRect();
      const center = r.left + r.width / 2;
      const dist = (center - vpCenter) / innerWidth; // -1..1 大致范围
      const clamped = Math.max(-1.2, Math.min(1.2, dist));
      const abs = Math.abs(clamped);
      const scale = 1 - abs * 0.12;              // 边缘卡片略缩小
      const rotate = clamped * 4.5;                // 轻微倾斜
      const ty = abs * 20;                         // 边缘卡片略下移
      // 只作用在 transform，不影响进场 translateY（用 CSS 变量分离）
      card.style.setProperty('--sw-scale', scale.toFixed(3));
      card.style.setProperty('--sw-rot', rotate.toFixed(2) + 'deg');
      card.style.setProperty('--sw-y', ty.toFixed(1) + 'px');
      card.style.transform = `translateY(calc(var(--enter-y,0px) + var(--sw-y,0px))) rotate(var(--sw-rot,0deg)) scale(var(--sw-scale,1))`;
    });
  };
  const onScroll = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  track.addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  // 初始化
  requestAnimationFrame(() => { cards.forEach(c => c.classList.add('is-in')); update(); setTimeout(update, 300); });
})();
