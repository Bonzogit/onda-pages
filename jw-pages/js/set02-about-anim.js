/* ============================================================
   SET02 首页 About 区块动效 v2（专属，仅 index.html 引用）
   来源：b2bizz-website-template / T087-P01-B04（层级浏览器拆开核对）
   源码动效：13 个元素 Webflow IX slideInBottom：
     - 初始 opacity:0；y 100→0，outQuart 缓动，duration 1000ms
     - delay 按元素 100/150/200ms 依次递增（SCROLL_INTO_VIEW，非 scrub）
   本地复刻：GSAP/ScrollTrigger + SplitText。
     - 标题 SplitText 逐字从下滑入（outQuart 用 power3.out 近似）
     - 段落 / 图片容器 / 5 组分隔线+列表 / 按钮 按源码 delay 依次入场
     - 图片本身 scale 1.12→1 轻微缩放，增强层次
     - 悬停：列表项左移+高亮、按钮微上浮、图片轻微放大（下见 css）
   不改 DOM 标记 / data-w-id / 结构 / 图片 / 文案；scrub 改 onEnter 一次性播放。
   ============================================================ */
(function () {
  function init() {
    if (!window.gsap || !window.ScrollTrigger) return;
    var root = document.querySelector('#jw-donor-T087-8999');
    if (!root || root.getAttribute('data-jw-anim-patched') === 't087-2') return;
    root.setAttribute('data-jw-anim-patched', 't087-2');

    var title = root.querySelector('.grid-about-title .heading-h3');
    var desc  = root.querySelector('.grid-about-title > p');
    var imgWrap = root.querySelector('.about-image-wrap');
    var img = root.querySelector('.about-image');
    var detail = root.querySelector('.about-detail-list');
    var dividers = detail ? Array.prototype.slice.call(detail.querySelectorAll('.divider')) : [];
    var lists = detail ? Array.prototype.slice.call(detail.querySelectorAll('.about-list')) : [];
    var btnWrap = root.querySelector('.about-button-wrap');

    // 源码 slideInBottom：y100→0、outQuart、1s；delay 100/150/200ms 递增
    var EASE = 'power3.out';
    var DUR = 1;
    var tl = gsap.timeline({
      defaults: { ease: EASE, duration: DUR },
      scrollTrigger: { trigger: root, start: 'top 78%', once: true }
    });

    // 标题：SplitText 逐字从下滑入
    if (title && window.SplitText) {
      var split = new SplitText(title, { type: 'chars', charsClass: 'jw-about-char' });
      gsap.set(split.chars, { opacity: 0, yPercent: 100 });
      tl.to(split.chars, { opacity: 1, yPercent: 0, duration: 0.9, stagger: 0.022 }, 0.1);
      gsap.set(title, { opacity: 1 });
    } else if (title) {
      gsap.set(title, { opacity: 0, y: 100 });
      tl.to(title, { opacity: 1, y: 0 }, 0.1);
    }

    // 段落：源码 delay 150ms
    if (desc) {
      gsap.set(desc, { opacity: 0, y: 100 });
      tl.to(desc, { opacity: 1, y: 0 }, 0.25);
    }

    // 图片容器：源码 delay 200ms；图片本身 scale 1.12→1
    if (imgWrap) {
      gsap.set(imgWrap, { opacity: 0, y: 100 });
      tl.to(imgWrap, { opacity: 1, y: 0 }, 0.35);
      if (img) {
        gsap.set(img, { scale: 1.12 });
        tl.to(img, { scale: 1, duration: 1.4 }, 0.35);
      }
    }

    // 5 组分隔线 + 列表：源码 delay 循环递增
    var base = 0.45;
    for (var i = 0; i < Math.max(dividers.length, lists.length); i++) {
      var t = base + i * 0.13;
      if (dividers[i]) {
        gsap.set(dividers[i], { opacity: 0, y: 100 });
        tl.to(dividers[i], { opacity: 1, y: 0, duration: 0.7 }, t);
      }
      if (lists[i]) {
        gsap.set(lists[i], { opacity: 0, y: 100 });
        tl.to(lists[i], { opacity: 1, y: 0, duration: 0.7 }, t + 0.05);
      }
    }

    // 按钮：源码最后一位 delay
    if (btnWrap) {
      gsap.set(btnWrap, { opacity: 0, y: 100 });
      tl.to(btnWrap, { opacity: 1, y: 0 }, base + Math.max(dividers.length, lists.length) * 0.13 + 0.1);
    }

    // 兜底：2.8s 后若仍在视口内且元素未显示，强制显示，避免永久隐藏
    setTimeout(function () {
      var r = root.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        [desc, imgWrap, btnWrap].concat(dividers, lists).forEach(function (el) {
          if (el && +getComputedStyle(el).opacity < 0.05) gsap.set(el, { opacity: 1, y: 0 });
        });
        if (title) gsap.set(title, { opacity: 1 });
        if (img) gsap.set(img, { scale: 1 });
      }
    }, 2800);

    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
