/* 手机端模块动效：安全版滚动淡入(去掉3D transform，WebKit渲染会让图片变灰) 20261214 */
(() => {
  if (!matchMedia('(max-width:699px)').matches) return;

  // 案例卡片：滚动进入时淡入（不用3D transform，WebKit对perspective+图片渲染有bug）
  const deck = document.querySelector('.capabilities__deck');
  if (deck && 'IntersectionObserver' in window) {
    const services = [...deck.querySelectorAll('.service')];
    services.forEach(s => {
      s.style.opacity = '0.4';
      s.style.transition = 'opacity .6s ease';
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    services.forEach(s => io.observe(s));
  }
})();
