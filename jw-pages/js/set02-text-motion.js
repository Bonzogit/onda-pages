/* ============================================================
   SET02 全站文字入场动效（除首页 index.html 外所有页面）
   效果复刻：首页 T087-P01-B04 的 Webflow IX "slideInBottom"
     - 标题：SplitText 逐字从下滑入（yPercent 100→0 / opacity 0→1）
     - 正文/列表/卡片/按钮：按块错峰上移淡入（y 100→0 / opacity 0→1）
     - ease outQuart ≈ GSAP power3.out；duration 1s；stagger 递增
     - scroll 进入视口一次性播放（非 scrub）
   兼容处理：
     - 每个元素只注册一次（data-jw-text-motion 标记 + WeakSet 双重保护）
     - 跳过首页、页头(.main-header)、页脚(.jw-ath-section)、CTA 区
     - 跳过已有专项动效脚本接管的页面（market/digital/support/contact 的专属容器）
     - 尊重 prefers-reduced-motion；load 后 refresh；2.8s 兜底显示防永久隐藏
   不改 DOM 结构 / 文案 / 图片 / 链接 / 颜色，只写 opacity 与 transform。
   ============================================================ */
(function () {
  "use strict";
  var KEY = "data-jw-text-motion";
  var V = "v1";

  function init() {
    // 首页由 set02-about-anim.js 专属处理，跳过
    var path = location.pathname || "";
    if (/(^|\/)index\.html$/.test(path) || /\/$/.test(path)) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    if (document.body.getAttribute(KEY) === V) return;
    document.body.setAttribute(KEY, V);
    /* 减弱动态下保留入场动效（按用户要求只关无限旋转）20261214 */

    gsap.registerPlugin(ScrollTrigger);
    var SPLIT = !!window.SplitText;
    var EASE = "power3.out";
    var seen = new WeakSet();

    // 已有专项动效接管的容器：这些页面/区块不再叠加，避免冲突
    var SPECIAL = [
      ".jw-svc-support-net",        // 专业配套页 support-motion
      ".jw-svc-market",             // 海外市场页 market-motion
      ".jw-svc-digital",            // 跨境电商页 digital-motion
      ".jw-cf-section"              // 联系页 contact-motion
    ];

    function inExcluded(el) {
      if (!el || seen.has(el)) return true;
      if (el.closest(".main-header, .jw-ath-section, [data-jw-cta], .section-cta, .jw-cf-section")) return true;
      for (var i = 0; i < SPECIAL.length; i++) {
        var s = document.querySelector(SPECIAL[i]);
        if (s && s.contains(el)) return true;
      }
      return false;
    }

    function claim(el) { if (el && !seen.has(el)) { seen.add(el); return true; } return false; }

    // 主内容范围：page-wrapper 内，排除页头页脚
    var root = document.querySelector(".page-wrapper") || document.body;

    // ---------- 1) 标题：逐字从下滑入 ----------
    var heads = Array.prototype.slice.call(
      root.querySelectorAll("h1, h2, [data-anim='split-up'], .heading, [class*='heading-']")
    ).filter(function (el) {
      return claim(el) && !inExcluded(el) &&
        !/[【】]/.test(el.className || "") && el.textContent.trim().length > 0;
    });

    heads.forEach(function (el) {
      var text = el.textContent.trim();
      // 中文长标题按整块入场，避免过多拆字节点造成卡顿
      if (SPLIT && text.length <= 14) {
        var sp = new SplitText(el, { type: "chars", charsClass: "jw-tm-char" });
        gsap.set(sp.chars, { opacity: 0, yPercent: 100 });
        gsap.set(el, { opacity: 1 });
        gsap.to(sp.chars, {
          opacity: 1, yPercent: 0, duration: 1, ease: EASE, stagger: 0.022,
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      } else {
        gsap.set(el, { opacity: 0, y: 100 });
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1, ease: EASE,
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      }
    });

    // ---------- 2) 正文/列表/卡片/按钮：按块错峰上移淡入 ----------
    var blocks = Array.prototype.slice.call(
      root.querySelectorAll("p, li, [data-anim='fade-in-right-1'], [data-anim='divider-move'], .button-wrap, .about-list, .service-details-outcomes, .service-details-challenges-card")
    ).filter(function (el) {
      return claim(el) && !inExcluded(el) &&
        // 避免标题内的 p 被重复处理
        !el.closest("h1, h2, h3");
    });

    if (blocks.length) {
      gsap.set(blocks, { opacity: 0, y: 100 });
      ScrollTrigger.batch(blocks, {
        start: "top 90%",
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            opacity: 1, y: 0, duration: 1, ease: EASE, stagger: 0.13,
            force3D: true, overwrite: "auto",
            onComplete: function () {
              var ts = this.targets();
              ts.forEach(function (t) { t.style.willChange = ""; });
            }
          });
        }
      });
    }

    // ---------- 3) 兜底：2.8s 后仍在视口内且未显示的元素强制显示 ----------
    setTimeout(function () {
      var vh = window.innerHeight;
      heads.concat(blocks).forEach(function (el) {
        if (!el) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) {
          var op = parseFloat(getComputedStyle(el).opacity);
          if (isNaN(op) || op < 0.05) {
            gsap.set(el, { opacity: 1, y: 0, clearProps: "transform" });
            if (el.classList.contains("jw-tm-char")) gsap.set(el, { opacity: 1, yPercent: 0 });
          }
        }
      });
    }, 2800);

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
