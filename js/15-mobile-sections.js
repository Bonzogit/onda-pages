/* 手机端补齐原生动效：statement/method/studio/journal/contact/footer 20261214
   注：这些区块的原生规则挂在[data-8b-live]下，手机上被关闭，用JS+标准animation补回 */
(() => {
  if (!matchMedia('(max-width:699px)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const reveal = (sel, cls, opts) => {
    const els = [...document.querySelectorAll(sel)];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add(cls); io.unobserve(e.target); }
      });
    }, opts || { threshold: 0.15 });
    els.forEach(el => io.observe(el));
  };

  // ===== statement：完整复刻原版入场动效 =====
  // 1) 标题两行：分别从左(-6%)/右(9%)错开上浮(85%→0)，蓝点scale弹入
  const lines = [...document.querySelectorAll('#statement .statement__line')];
  lines.forEach((el, i) => {
    el.style.setProperty('--line-x', i === 0 ? '-6%' : '9%');
  });
  reveal('#statement .statement__line', 'm-line-enter', { threshold: 0.2 });
  reveal('#statement .statement__dot', 'm-pop', { threshold: 0.2 });

  // 2) 正文逐词渐显(原版ink动效)：把中文按字切成.w span，逐字错峰淡入
  const lead = document.querySelector('#statement .statement__lead[data-8b-split="words"], #statement .statement__lead');
  if (lead && !lead.dataset.motionSplit) {
    const text = lead.textContent;
    lead.textContent = '';
    const chars = [...text];
    chars.forEach((c, i) => {
      const w = document.createElement('span');
      w.className = 'm-word';
      w.style.setProperty('--i', String(i));
      w.textContent = c;
      lead.appendChild(w);
    });
    lead.dataset.motionSplit = '1';
  }
  reveal('#statement .statement__lead', 'm-ink', { threshold: 0.15 });

  // 3) 下方导航列表依次从下进入(原版arrive动效)
  const navItems = [...document.querySelectorAll('#statement .statement__index [data-8b-items] > *')];
  navItems.forEach((el, i) => el.style.setProperty('--i', String(i)));
  reveal('#statement .statement__index', 'm-arrive', { threshold: 0.15 });

  // method 流程步骤依次点亮 + 圆环旋转
  reveal('#method .step', 'm-light', { threshold: 0.2 });
  reveal('#method .method__station', 'm-pop', { threshold: 0.2 });
  const ring = document.querySelector('#method .method__ring');
  if (ring) ring.classList.add('m-spin');

  // studio 图片摊开（用scale/opacity，不用3D transform）
  reveal('#studio .shot', 'm-deal', { threshold: 0.15 });

  // journal 文章卡片渐显 + 图片圆形展开
  reveal('#journal .story', 'm-light', { threshold: 0.15 });
  reveal('#journal .journal__frame img', 'm-iris', { threshold: 0.15 });

  // contact 标题字重渐变
  reveal('#contact .contact__title', 'm-weight', { threshold: 0.15 });

  // footer 文字上浮
  reveal('#footer .footer__word', 'm-reveal', { threshold: 0.1 });
  reveal('#footer .footer__aperture', 'm-pop', { threshold: 0.1 });
})();
