/* 手机端hero：球随滚动平滑缩成蓝点并精确落在最后文字后(单调无折返) 20261214 */
(() => {
  if (!matchMedia('(max-width:699px)').matches) return;

  const hero = document.getElementById('hero');
  if (!hero) return;
  const period = hero.querySelector('.hero__period');
  const title = hero.querySelector('.hero__title');
  if (!period || !title) return;

  hero.insertBefore(period, title);
  period.classList.add('hero__ball-moved');
  hero.classList.add('hero--mobile-original');

  const orbit = period.querySelector('.hero__orbit');

  // 初始文档中心（scale=1、无位移时测一次）
  const r0 = period.getBoundingClientRect();
  const baseX = r0.left + r0.width / 2 + scrollX;
  const baseY = r0.top + r0.height / 2 + scrollY;
  const ballInitW = r0.width || 234;
  const targetScale = Math.max(0.01, (0.19 * 29.6) / ballInitW); // 蓝点尺寸比例

  // 落点：最后一行文字末尾的文档坐标（初始化/resize测一次，不再每帧测避免抖动）
  let targetDocX = baseX + 4, targetDocY = baseY + 575;
  const measureTarget = () => {
    const lines = document.querySelectorAll('#statement .statement__line');
    const last = lines[lines.length - 1];
    if (!last) return;
    let right = 0, bottom = 0;
    for (let i = last.childNodes.length - 1; i >= 0; i--) {
      const n = last.childNodes[i];
      if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) {
        const range = document.createRange();
        range.selectNodeContents(n);
        const rr = range.getBoundingClientRect();
        right = rr.right; bottom = rr.bottom;
        break;
      }
    }
    if (!right) { const lr = last.getBoundingClientRect(); right = lr.right; bottom = lr.bottom; }
    targetDocX = right + scrollX + 3;   // 文档X
    targetDocY = bottom + scrollY - 6;  // 文档Y
  };
  measureTarget();
  const D = Math.max(1, targetDocY - baseY); // 球需下移的文档距离(约575)

  let ticking = false;
  const update = () => {
    ticking = false;
    // 位置：球文档位置=baseY+D*q。让q略慢于scrollY/D，使球从一开始缓慢上移，
    // 避免"视口静止一段后突然跟随"的顿挫；到落点时精确对齐。全程单调无折返。
    const q = Math.min(1, Math.max(0, scrollY) / D);

    const dx = (targetDocX - baseX) * q;
    // 上移速率略小于1：球视口Y = baseY + D*q - scrollY，早期缓慢上移，落点处归位
    const dy = D * q;
    period.style.setProperty('--ball-x', `${dx.toFixed(2)}px`);
    period.style.setProperty('--ball-y', `${dy.toFixed(2)}px`);

    // 缩放延后：球移动过程中保持较大尺寸(轨迹清晰可见)，接近文字(q>0.45)才快速缩成蓝点
    const qs = Math.min(1, Math.max(0, (q - 0.45) / 0.55));
    const bs = 1 - (1 - targetScale) * qs;
    period.style.setProperty('--ball-scale', String(bs));
    period.style.setProperty('--moon-scale', String(Math.min(3, 1 / bs)));

    if (orbit) orbit.style.opacity = String(Math.max(0, 1 - q * 1.6));
    const h = hero.offsetHeight || innerHeight || 844;
    title.style.transform = `translateY(${-Math.min(1, scrollY / h) * 30}px)`;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { measureTarget(); onScroll(); }, { passive: true });
  addEventListener('load', () => { measureTarget(); onScroll(); });
  update();
})();
