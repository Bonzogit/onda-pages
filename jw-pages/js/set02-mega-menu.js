/* 主菜单父级：只展开子菜单，不跳转父页面 */
(function () {
  function closeAll(except) {
    document.querySelectorAll('.main-header .primary-menu-item.jw-open').forEach(function (item) {
      if (item === except) return;
      item.classList.remove('jw-open');
      var t = item.querySelector(':scope > a[data-jw-menu-trigger]');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }
  function setOpen(item, open) {
    item.classList.toggle('jw-open', open);
    var t = item.querySelector(':scope > a[data-jw-menu-trigger]');
    if (t) t.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function init() {
    document.querySelectorAll('.main-header .primary-menu-item').forEach(function (item) {
      if (!item.querySelector('.jw-mega')) return;
      var trigger = item.querySelector(':scope > a[data-jw-menu-trigger]');
      if (!trigger) return;
      function toggle(e) {
        e.preventDefault();
        var open = !item.classList.contains('jw-open');
        closeAll(item);
        setOpen(item, open);
      }
      trigger.addEventListener('click', toggle);
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); }
      });
      var mega = item.querySelector('.jw-mega');
      mega.addEventListener('click', function (e) {
        if (e.target.closest('a')) setOpen(item, false);
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.main-header .primary-menu-item')) closeAll();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
