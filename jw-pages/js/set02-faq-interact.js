/* SET02 FAQ 交互：结构来源 T699-P01-B12 (structa)
   复刻 Webflow tabs 切换 + accordion 点击展开 + 入场 stagger；仅作用于首页 FAQ 区块 */
(function () {
  'use strict';
  var SEC = 'section.section-faqs';

  function init() {
    var sec = document.querySelector(SEC);
    if (!sec || sec.getAttribute('data-faq-ready') === '1') return;
    var tabs = Array.prototype.slice.call(sec.querySelectorAll('.tabs-link'));
    var panes = Array.prototype.slice.call(sec.querySelectorAll('.w-tab-pane'));
    var accs = Array.prototype.slice.call(sec.querySelectorAll('.faq_accordion'));
    if (!tabs.length || !accs.length) return;
    sec.setAttribute('data-faq-ready', '1');

    /* --- 1) Tabs 切换：w--current / w--tab-active，带淡入 --- */
    tabs.forEach(function (tab, i) {
      tab.setAttribute('role', 'tab');
      tab.style.cursor = 'pointer';
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-w-tab');
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('w--current', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panes.forEach(function (pane) {
          var on = pane.getAttribute('data-w-tab') === target;
          pane.classList.toggle('w--tab-active', on);
          if (on) {
            pane.style.opacity = '0';
            pane.style.transform = 'translateY(8px)';
            requestAnimationFrame(function () {
              pane.style.transition = 'opacity .35s ease, transform .35s ease';
              pane.style.opacity = '1';
              pane.style.transform = 'translateY(0)';
            });
          }
          // 关闭该 pane 内已展开的项，避免切换后残留
          pane.querySelectorAll('.faq_accordion.is-open').forEach(closeAcc);
        });
      });
    });

    /* --- 2) Accordion 点击展开：height 0<->auto，icon 由 CSS rotate 45deg --- */
    function openAcc(acc) {
      var ans = acc.querySelector('.faq_answer');
      if (!ans) return;
      acc.classList.add('is-open');
      ans.style.height = ans.scrollHeight + 'px';
      // 展开完成后改为 auto，应对窗口变化
      setTimeout(function () {
        if (acc.classList.contains('is-open')) ans.style.height = 'auto';
      }, 480);
    }
    function closeAcc(acc) {
      var ans = acc.querySelector('.faq_answer');
      if (!ans) return;
      if (ans.style.height === 'auto') ans.style.height = ans.scrollHeight + 'px';
      requestAnimationFrame(function () { ans.style.height = '0px'; });
      acc.classList.remove('is-open');
    }
    accs.forEach(function (acc) {
      var q = acc.querySelector('.faq_question');
      if (!q) return;
      q.setAttribute('role', 'button');
      q.setAttribute('tabindex', '0');
      q.setAttribute('aria-expanded', 'false');
      function toggle(e) {
        if (e) e.preventDefault();
        var isOpen = acc.classList.contains('is-open');
        // 手风琴：同 pane 内先关其他
        var pane = acc.closest('.w-tab-pane');
        if (!isOpen && pane) pane.querySelectorAll('.faq_accordion.is-open').forEach(function (o) {
          if (o !== acc) { closeAcc(o); o.querySelector('.faq_question').setAttribute('aria-expanded', 'false'); }
        });
        if (isOpen) { closeAcc(acc); q.setAttribute('aria-expanded', 'false'); }
        else { openAcc(acc); q.setAttribute('aria-expanded', 'true'); }
      }
      q.addEventListener('click', toggle);
      q.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') toggle(e);
      });
    });

    /* --- 3) 入场：标签/标题/tab 条/首屏 accordion 随滚动淡入上移 --- */
    var revealEls = [
      sec.querySelector('.faq-badge'),
      sec.querySelector('.faq-title'),
      sec.querySelector('.faq-subtitle'),
      sec.querySelector('.tabs-menu'),
      sec.querySelector('.w-tab-pane.w--tab-active .faq-box')
    ].filter(Boolean);
    revealEls.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity .7s ease, transform .7s cubic-bezier(.22,1,.36,1)';
    });
    function reveal() {
      revealEls.forEach(function (el, i) {
        setTimeout(function () {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 90 * i);
      });
    }
    var revealed = false;
    function check() {
      if (revealed) return;
      var r = sec.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.82) { revealed = true; reveal(); }
    }
    window.addEventListener('scroll', check, { passive: true });
    check();
    // 兜底：2.5s 后无论是否触发都显示
    setTimeout(function () {
      if (!revealed) { revealed = true; }
      reveal();
    }, 2500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
