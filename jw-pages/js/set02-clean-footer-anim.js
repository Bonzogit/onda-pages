/* T862-P01-B09 — Athlor footer interactions
   Source behaviour: .footer-loop marquee (CSS, 45s linear infinite).
   Added here: newsletter hand-off by email, back-to-top, no fake submission. */
(function () {
  var scope = document.querySelector('.jw-cl-scope[data-jw-block="T862-P01-B09"]');
  if (!scope || scope.dataset.jwAthV === '1') return;
  scope.dataset.jwAthV = '1';

  /* source rhythm: Athlor [animated-step] y50/.6s/stagger .2s + T034 0/.1/.2/.3s steps */
  var revealNodes = Array.prototype.slice.call(scope.querySelectorAll('.jw-ath-name, .jw-ath-nav a, .jw-ath-nav span, .jw-ath-social-link, .jw-ath-form, .jw-ath-note, .jw-ath-mark-block, .jw-ath-copy'));
  var cols = Array.prototype.slice.call(scope.querySelectorAll('.jw-ath-col'));
  var revealAll = function () { scope.classList.add('is-revealed'); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  if (reduced) {
    revealAll();
  } else {
    revealNodes.forEach(function (el) {
      var col = el.closest ? el.closest('.jw-ath-col') : null;
      var delay;
      if (col) {
        var ci = cols.indexOf(col);
        var siblings = Array.prototype.slice.call(col.querySelectorAll('.jw-ath-name, .jw-ath-nav a, .jw-ath-nav span, .jw-ath-social-link, .jw-ath-form, .jw-ath-note'));
        var si = siblings.indexOf(el);
        delay = ci * 0.2 + Math.max(0, si) * 0.1;
      } else {
        delay = el.classList.contains('jw-ath-mark-block') ? 0.6 : 0.7;
      }
      el.style.transitionDelay = delay.toFixed(2) + 's';
    });

    var inView = function () {
      var r = scope.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) revealAll();
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          revealAll();
          io.disconnect();
        }
      }, { threshold: 0.06 });
      io.observe(scope);
    } else {
      window.addEventListener('scroll', inView, { passive: true });
    }
    inView();
  }

  var form = scope.querySelector('.jw-ath-form');
  var field = scope.querySelector('.jw-ath-field');
  var msg = scope.querySelector('.jw-ath-form-msg');

  if (form && field && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = field.value.trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!ok) {
        msg.textContent = '请输入有效邮箱地址。';
        field.focus();
        return;
      }
      msg.textContent = '已打开邮件客户端，请发送完成订阅。';
      var subject = encodeURIComponent('订阅界外洞察');
      var body = encodeURIComponent('订阅邮箱：' + email);
      window.location.href = 'mailto:hello@jiewai.cn?subject=' + subject + '&body=' + body;
    });
  }

  var toTop = scope.querySelector('.jw-ath-totop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
