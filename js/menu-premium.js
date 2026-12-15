/* 移动端菜单：功能 + 高级感动效 20261214 */
(() => {
  const nav = document.getElementById('navigation');
  if (!nav) return;
  const toggle = nav.querySelector('.nav__menu');
  const menu = nav.querySelector('.menu');
  if (!toggle || !menu) return;
  const close = menu.querySelector('.menu__close');

  const setOpen = (open) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      menu.classList.remove('is-closing');
      // 强制回流后加 is-open 触发逐项入场
      void menu.offsetWidth;
      menu.classList.add('is-open');
      if (close) close.focus();
    } else {
      menu.classList.remove('is-open');
      menu.classList.add('is-closing');
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => setOpen(menu.hidden));
  if (close) close.addEventListener('click', () => setOpen(false));
  // 点击遮罩空白处关闭
  menu.addEventListener('click', (e) => { if (e.target === menu) setOpen(false); });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
    if (event.key !== 'Tab') return;
    const items = [...menu.querySelectorAll('a, button')];
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
})();
