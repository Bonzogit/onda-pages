/* ============================================================
   SET02 专业配套与资源协同页 动效
   来源：aethel-website-template/js/app.0b5853cb.93b0ceefb49e2c5f.js
   IX3 t-75d39b9e "title-words":
     duration .8 / position .2 / stagger .05 / opacity 0→100 / y 20→0
   中文标题按整块 y/opacity 复刻，避免拆字节点过多；卡片用同一参数的批量错落入场。
   ============================================================ */
(function () {
  "use strict";
  var PAGE = "services_ai-strategy-consulting.html";
  function init() {
    if (location.pathname.indexOf(PAGE) === -1) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    var body = document.body;
    if (body.getAttribute("data-jw-support-motion") === "v2") return;
    body.setAttribute("data-jw-support-motion", "v2");
    /* 减弱动态下保留入场动效（按用户要求只关无限旋转）20261214 */
    gsap.registerPlugin(ScrollTrigger);

    var heads = Array.prototype.slice.call(document.querySelectorAll(".jw-svc-support-net [animation='jw-word-up']"));
    if (heads.length) {
      gsap.set(heads, { y: 20, opacity: 0 });
      ScrollTrigger.batch(heads, {
        start: "top 92%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power3.out", force3D: true, overwrite: true });
        }
      });
    }
    var cards = Array.prototype.slice.call(document.querySelectorAll(".jw-svc-support-net [animation='jw-card-up']"));
    if (cards.length) {
      gsap.set(cards, { y: 24, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: "top 94%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", force3D: true, overwrite: true });
        }
      });
    }
    // Native approach section: left copy cards and right notes enter in sequence.
    var approach = Array.prototype.slice.call(document.querySelectorAll("main.jw-svc-support .text_approach.is-first, main.jw-svc-support .right_approach"));
    if (approach.length) {
      gsap.set(approach, { y: 20, opacity: 0 });
      ScrollTrigger.batch(approach, {
        start: "top 90%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", force3D: true, overwrite: true });
        }
      });
    }
    // "我们的原则": four lines enter one by one, kept in normal flow (no stacking).
    var principleLines = Array.prototype.slice.call(document.querySelectorAll("main.jw-svc-support .section-swap-text .text-swap .heading-style-h2"));
    if (principleLines.length) {
      gsap.set(principleLines, { y: 18, opacity: 0 });
      ScrollTrigger.batch(principleLines, {
        start: "top 92%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out", force3D: true, overwrite: true });
        }
      });
    }
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
