/* ============================================================
   SET02 海外市场开发页 文字/图片动效（仅 services_cloud-system-services.html 引用）
   来源：arcline-website-template/js/app.63f2eec7.2ed785de96ba3251.js
   本页 CSS/类名即来自该模板，动效按 Webflow IX3 原始参数复刻：

   [t-d77a0137] 标题逐字入场
     wf:scroll start "top bottom", scrub:null, enter:play（一次性）
     splitText chars；opacity 0%→100%，y 60px→0px
     duration .6s / stagger .01s / ease 29（easeOutQuart → GSAP power3.out）
     源选择器 [section-title], h2.heading-style-2 → 本页 h1 与 h2.heading-style-2

   [t-d90c70ba] 概述陈述逐字随滚动渐亮
     wf:scroll start "top bottom" end "10% top", scrub .8
     splitText chars；opacity 50%→100%，duration 1s，stagger 1s，ease 0
     源选择器 .service-details-overview-statement（本页原样存在）

   [t-640df578] 卡片/列表错落入场
     wf:scroll start "top 90%", scrub:null, enter:play
     直接子元素 opacity 0%→100%, y 60px→0px
     duration .6s / position .4s / stagger .2s from start / ease 29
     源选择器 .service-details-outcomes, .service-details-challenges-card（本页原样存在）

   [t-82a3ca21] 图片轻微放大（与卡片入场同一时间线）
     scale 1→1.08 / duration 1s / ease 29
     源选择器含 .home-cases-card-image（本页原样存在）；
     同源扩展到 hero 图与步骤图

   [t-a5e4648a] 普通区块淡入上浮
     opacity 0%→100%, y 60px→0px, duration .6s, ease 29

   尊重源码 conditionalPlayback: prefers-reduced-motion → skip-to-end。
   不改 DOM 结构、图片、文案、链接、颜色；只写 opacity / transform。
   不碰 tab 面板与轮播 slide 的 transform，避免与 set02-market-tabs.js / Webflow slider 冲突。
   ============================================================ */
(function () {
  "use strict";

  var PAGE = "services_cloud-system-services.html";
  var EASE = "power3.out"; // Webflow ease 29 ≈ easeOutQuart

  function init() {
    if (location.pathname.indexOf(PAGE) === -1) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    var body = document.body;
    if (body.getAttribute("data-jw-market-motion") === "v1") return;
    body.setAttribute("data-jw-market-motion", "v1");

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // 源码 skip-to-end：保持静态可读

    gsap.registerPlugin(ScrollTrigger);

    function revealOnce(el) {
      if (!el) return;
      gsap.set(el, { opacity: 0, y: 60 });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: EASE,
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    }

    function staggerKids(sel) {
      var g = document.querySelector("main " + sel);
      if (!g) return;
      var kids = Array.prototype.slice.call(g.children);
      if (!kids.length) return;
      gsap.set(kids, { opacity: 0, y: 60 });
      gsap.to(kids, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.2,
        delay: 0.4,
        ease: EASE,
        scrollTrigger: { trigger: g, start: "top 90%", once: true }
      });
    }

    /* 1) 标题逐字入场 — t-d77a0137 */
    var titles = Array.prototype.slice.call(
      document.querySelectorAll("main h1.home-hero-heading, main h2.heading-style-2")
    );
    titles.forEach(function (title) {
      if (window.SplitText) {
        var split = new SplitText(title, { type: "chars", charsClass: "jw-market-char" });
        gsap.set(split.chars, { opacity: 0, yPercent: 100 });
        gsap.to(split.chars, {
          opacity: 1,
          yPercent: 0,
          duration: 0.6,
          stagger: 0.01,
          ease: EASE,
          scrollTrigger: { trigger: title, start: "top bottom", once: true }
        });
        gsap.set(title, { opacity: 1 });
      } else {
        revealOnce(title);
      }
    });

    /* 2) 概述陈述逐字随滚动渐亮 — t-d90c70ba */
    var statement = document.querySelector("main .service-details-overview-statement");
    if (statement && window.SplitText) {
      var st = new SplitText(statement, { type: "chars", charsClass: "jw-market-char" });
      gsap.set(st.chars, { opacity: 0.5 });
      gsap.to(st.chars, {
        opacity: 1,
        duration: 1,
        stagger: 1,
        ease: "none",
        scrollTrigger: {
          trigger: statement,
          start: "top bottom",
          end: "10% top",
          scrub: 0.8
        }
      });
      gsap.set(statement, { opacity: 1 });
    } else if (statement) {
      gsap.fromTo(statement, { opacity: 0.5 }, {
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: statement, start: "top bottom", end: "10% top", scrub: 0.8 }
      });
    }

    /* 3) 卡片/列表错落入场 — t-640df578 */
    staggerKids(".service-details-challenges-card");
    staggerKids(".service-details-outcomes");
    staggerKids(".service-details-facts-card");
    staggerKids(".service-details-benefits-list");

    /* 4) 图片轻微放大 — t-82a3ca21 */
    var imgs = Array.prototype.slice.call(
      document.querySelectorAll(
        "main .home-cases-card-image, " +
        "main .service-details-hero-image, " +
        "main .service-details-approach-photo"
      )
    );
    imgs.forEach(function (img) {
      // 隐藏 tab 面板里的图片不参与（offsetParent 为 null）
      if (!img.offsetParent) return;
      var host = img.closest(".home-cases-card, .service-details-hero-media, .service-details-approach-panel") || img;
      gsap.fromTo(img, { scale: 1 }, {
        scale: 1.08,
        duration: 1,
        ease: EASE,
        scrollTrigger: { trigger: host, start: "top 90%", once: true }
      });
    });

    /* 5) 普通区块淡入上浮 — t-a5e4648a */
    [
      // 页内导航不放淡入：它在首屏底部，opacity 初始态会在刷新时露出白灰横条
      ".section_service-details-approach .service-details-step",
      ".service-details-fact",
      ".service-details-benefit"
    ].forEach(function (sel) {
      Array.prototype.slice.call(document.querySelectorAll("main " + sel)).forEach(function (el) {
        revealOnce(el);
      });
    });

    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".service-details-step")) {
        setTimeout(function () { ScrollTrigger.refresh(); }, 120);
      }
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
