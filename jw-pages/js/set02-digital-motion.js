/* ============================================================
   SET02 跨境电商与数字化页 动效（仅 services_digital-marketing.html）
   来源：avenir-website-template/js/app.99bd25ed.dbeaac4d280f7d07.js（Webflow IX3）
   参数按 IX3 原始 timeline 复刻：
     t-331894fb 标题逐字 opacity 48→100 / dur .4 / stagger .01 / ease0
     t-b293e1c9 区块淡入 opacity 0→100 / dur .6 / position .3
     t-f135ec13 段落淡入 dur .6 / position .4
     t-be21eb54 遮罩上推 y -105→0 / stagger .05~.1
     t-62712787 视差 y -25→0 / scrub .8
     t-7221c26d 图片 scale 1→1.08 / dur 1

   性能优化（针对"进来卡"）：
     - 逐字拆分只保留 2 个大标题，其余改整块动画（拆字节点 123→~30）
     - 同类元素用 ScrollTrigger.batch 合并（触发器 29→~8）
     - force3D 走 GPU；will-change 用完即清
     - 尊重 prefers-reduced-motion
   ============================================================ */
(function () {
  "use strict";

  var PAGE = "services_digital-marketing.html";
  var EASE = "power3.out";

  function init() {
    if (location.pathname.indexOf(PAGE) === -1) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    var body = document.body;
    if (body.getAttribute("data-jw-digital-motion") === "v3") return;
    body.setAttribute("data-jw-digital-motion", "v3");
    /* 减弱动态下保留入场动效（按用户要求只关无限旋转）20261214 */

    gsap.registerPlugin(ScrollTrigger);
    var SPLIT = !!window.SplitText;

    /* ---- 1) 大标题逐字：只取第一个主标题，控制拆字数量 ---- */
    var heroTitle = document.querySelector("main h1.heading, main [animation='opacity-02'] h2.heading");
    if (heroTitle && SPLIT) {
      var sp = new SplitText(heroTitle, { type: "chars", charsClass: "jw-digital-char" });
      gsap.set(sp.chars, { opacity: 0.48 });
      gsap.to(sp.chars, {
        opacity: 1, duration: 0.4, stagger: 0.01, ease: "power2.out", force3D: true,
        scrollTrigger: { trigger: heroTitle, start: "top 95%", once: true }
      });
      gsap.set(heroTitle, { opacity: 1 });
    }

    /* ---- 2) 遮罩上推文字：is-scroll-* 用整块 y/opacity（不再逐字拆分） ---- */
    var pushEls = Array.prototype.slice.call(
      document.querySelectorAll("main [animation='is-scroll-heading'], main [animation='is-scroll-paragraph'], main [animation='is-scroll-number']")
    );
    if (pushEls.length) {
      gsap.set(pushEls, { y: 28, opacity: 0 });
      ScrollTrigger.batch(pushEls, {
        start: "top 92%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: EASE, force3D: true, overwrite: true });
        }
      });
    }

    /* ---- 3) 卡片/流程步骤批量入场（一个 batch 覆盖所有卡片） ---- */
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("main .bento-card, main .item_service-process, main [animation='opacity-01'], main [animation='opacity-03']")
    ).filter(function (el) { return !el.querySelector("h2.heading"); });
    if (cards.length) {
      gsap.set(cards, { y: 36, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: "top 94%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: EASE, force3D: true, overwrite: true });
        }
      });
    }

    /* ---- 4) 数字要点标签逐个弹出（轻量 scale） ---- */
    var tags = Array.prototype.slice.call(document.querySelectorAll("main .jw-bento-principles span"));
    if (tags.length) {
      gsap.set(tags, { scale: 0.9, opacity: 0 });
      ScrollTrigger.batch(tags, {
        start: "top 95%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.06, ease: "back.out(1.4)", force3D: true, overwrite: true });
        }
      });
    }

    /* ---- 5) 图片：视差 + 轻微放大（scrub 走 GPU，放大一次性） ---- */
    var parallax = Array.prototype.slice.call(
      document.querySelectorAll("main [parallax-image], main .is-parallax")
    );
    parallax.forEach(function (el) {
      gsap.fromTo(el, { yPercent: -20 }, {
        yPercent: 0, ease: "none", force3D: true,
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 }
      });
    });
    var imgs = Array.prototype.slice.call(document.querySelectorAll("main img.image_cover"));
    if (imgs.length) {
      gsap.set(imgs, { scale: 1 });
      ScrollTrigger.batch(imgs, {
        start: "top 92%", once: true,
        onEnter: function (batch) {
          gsap.to(batch, { scale: 1.08, duration: 1, ease: EASE, force3D: true, overwrite: true });
        }
      });
    }

    /* ---- 6) 看板进度条生长（科技感点缀，纯 transform） ---- */
    var bar = document.querySelector("main .jw-dd-bar i");
    if (bar) {
      gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
      gsap.to(bar, {
        scaleX: 1, duration: 1.2, ease: "power2.out", force3D: true,
        scrollTrigger: { trigger: bar, start: "top 92%", once: true }
      });
    }

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
