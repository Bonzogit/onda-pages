/* T834-P01-B15 交互：点阵背景跟鼠标亮起 + 按钮磁吸 + 入场
   源自 T034 Alture B15 的 interaction_visual_wrap 鼠标跟随语义，
   改为点阵 mask 跟随（用户要求「背景小点点和鼠标有交互」）。
   仅桌面 hover:fine 生效，移动端/reduced-motion 静态降级。 */
(function () {
  'use strict';
  if (window.__jwT034Init) return;
  window.__jwT034Init = true;

  function init() {
    var scopes = [].slice.call(document.querySelectorAll('.jw-t034-scope'));
    if (!scopes.length) return;
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Source curve from Alture ease library:
       outBack G(t) = (t-1)*t*(2.70158*t + 1.70158) + 1; outCubic I(t) = (t-1)^3 + 1.
       Used for a restrained 0.96 / 0.90 / 0.97 scale bounce, staggered 0/.1/.2s. */
    function outBack(t) { t -= 1; return t * t * (2.70158 * t + 1.70158) + 1; }
    function outCubic(t) { var u = t - 1; return u * u * u + 1; }
    function bounce(el, fromScale, fromY, delay, duration) {
      if (!el || reduce) return;
      var start = null;
      function frame(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, Math.max(0, (ts - start - delay) / duration));
        if ((ts - start) < delay) { requestAnimationFrame(frame); return; }
        /* source outBack drives the settle; a damped sine adds a readable but restrained bounce */
        var amp = (1 - fromScale) * 0.55;
        var scale = fromScale + (1 - fromScale) * outBack(p) + amp * Math.sin(Math.PI * p);
        var y = fromY * (1 - outCubic(p)) - 4 * Math.sin(Math.PI * p) * (1 - p);
        var alpha = Math.min(1, p * 1.8);
        el.style.opacity = alpha.toFixed(3);
        el.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + scale.toFixed(4) + ')';
        if (p < 1) requestAnimationFrame(frame);
        else {
          el.style.opacity = '';
          el.style.transform = '';
          el.classList.remove('is-bouncing');
        }
      }
      el.classList.add('is-bouncing');
      el.style.opacity = '0';
      el.style.transform = 'translateY(' + fromY.toFixed(2) + 'px) scale(' + fromScale.toFixed(4) + ')';
      requestAnimationFrame(frame);
    }

    scopes.forEach(function (scope) {
      // 入场：滚入视口才触发，不再用固定 900ms 无条件 show（否则长页滚动前动画已播完）
      var shown = false;
      var kicker = scope.querySelector('.jw-t034-kicker');
      var title = scope.querySelector('.jw-t034-title');
      var desc = scope.querySelector('.jw-t034-desc');
      function show() {
        if (shown) return;
        shown = true;
        bounce(kicker, 0.96, 8, 0, 800);
        bounce(title, 0.90, 24, 100, 800);
        bounce(desc, 0.97, 12, 200, 800);
        scope.classList.add('is-in');
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { show(); io.unobserve(scope); } });
      }, { threshold: 0 });
      io.observe(scope);
      var inView = function () {
        var r = scope.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.95 && r.bottom > 0) show();
      };
      window.addEventListener('scroll', inView, { passive: true });
      inView();

      var panel = scope.querySelector('.jw-t034-panel');
      var btn = scope.querySelector('.jw-t034-btn');
      if (!panel || !fine || reduce) return;

      var raf = null, tx = 0, ty = 0, cx = null, cy = null;
      function loop() {
        if (cx === null) { cx = tx; cy = ty; }
        var dx = tx - cx, dy = ty - cy;
        var moving = Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3;
        if (moving) { cx += dx * 0.18; cy += dy * 0.18; } else { cx = tx; cy = ty; }
        panel.style.setProperty('--tmx', cx.toFixed(1) + 'px');
        panel.style.setProperty('--tmy', cy.toFixed(1) + 'px');
        raf = moving ? requestAnimationFrame(loop) : null;
      }
      panel.addEventListener('mousemove', function (ev) {
        var r = panel.getBoundingClientRect();
        tx = ev.clientX - r.left; ty = ev.clientY - r.top;
        panel.classList.add('is-pointing');
        if (raf === null) raf = requestAnimationFrame(loop);
      }, { passive: true });
      panel.addEventListener('mouseleave', function () {
        panel.classList.remove('is-pointing');
      });
      // 按钮磁吸
      if (btn) {
        btn.addEventListener('mousemove', function (ev) {
          var r = btn.getBoundingClientRect();
          var dx = (ev.clientX - (r.left + r.width / 2)) / (r.width / 2);
          var dy = (ev.clientY - (r.top + r.height / 2)) / (r.height / 2);
          btn.style.setProperty('--tbtn-x', (dx * 7).toFixed(1) + 'px');
          btn.style.setProperty('--tbtn-y', (dy * 5).toFixed(1) + 'px');
        }, { passive: true });
        btn.addEventListener('mouseleave', function () {
          btn.style.setProperty('--tbtn-x', '0px');
          btn.style.setProperty('--tbtn-y', '0px');
        });
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
