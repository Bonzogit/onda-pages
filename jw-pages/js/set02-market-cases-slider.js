/* ============================================================
   SET02 海外市场开发页 案例轮播控制器
   模板 Webflow slider 的箭头/圆点在静态导出后不工作（slide 不切换）。
   这里接管同一 DOM：箭头点击 / 圆点点击 / 键盘左右 / 触摸滑动。
   切换方式：整体平移遮罩内的 slide 轨道，不改 slide 的 position，
   保留原生文档流高度，避免手机端遮罩高度塌陷把卡片裁掉。
   ============================================================ */
(function () {
  "use strict";
  function init() {
    if (location.pathname.indexOf("services_cloud-system-services.html") === -1) return;
    var slider = document.querySelector(".home-cases-slider");
    var mask = document.querySelector(".home-cases-slider-mask");
    var slides = Array.prototype.slice.call(document.querySelectorAll(".home-cases-slide"));
    var nav = document.querySelector(".home-cases-slider-nav");
    var prev = document.querySelector(".home-cases-arrow.is-left");
    var next = document.querySelector(".home-cases-arrow.is-right");
    if (!slider || !mask || slides.length < 2) return;

    var cur = 0;
    var dots = [];

    // 生成圆点（模板原为空容器）
    if (nav) {
      nav.innerHTML = "";
      nav.classList.remove("w-num");
      slides.forEach(function (_, i) {
        var d = document.createElement("div");
        d.setAttribute("role", "button");
        d.setAttribute("tabindex", "0");
        d.setAttribute("aria-label", "查看第 " + (i + 1) + " 个案例");
        d.className = i === 0 ? "w-active" : "";
        d.addEventListener("click", function () { go(i); });
        d.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(i); }
        });
        nav.appendChild(d);
        dots.push(d);
      });
    }

    // 把 slide 排成一条轨道（静态文档流，不 absolute）
    var track = document.createElement("div");
    track.className = "jw-cases-track";
    // 用拷贝数组搬移，避免 while 依赖实时 length
    slides.forEach(function (s) { track.appendChild(s); });
    mask.appendChild(track);
    mask.style.position = "relative";
    mask.style.overflow = "hidden";

    function layout() {
      var w = mask.clientWidth;
      track.style.display = "flex";
      track.style.width = (w * slides.length) + "px";
      track.style.transition = "transform .45s ease";
      slides.forEach(function (s) { s.style.width = w + "px"; s.style.flex = "0 0 " + w + "px"; });
      // 遮罩高度跟随当前卡，避免塌陷
      mask.style.height = slides[cur].offsetHeight + "px";
      track.style.transform = "translateX(" + (-w * cur) + "px)";
    }

    function go(i) {
      cur = (i + slides.length) % slides.length;
      layout();
      dots.forEach(function (d, idx) { d.className = idx === cur ? "w-active" : ""; });
    }

    // 让模板 slider 不再接管箭头/圆点
    slider.classList.remove("w-slider");
    mask.classList.remove("w-slider-mask");
    slides.forEach(function (s) { s.classList.remove("w-slide"); });
    [prev, next].forEach(function (a) {
      if (!a) return;
      a.classList.remove("w-slider-arrow-left", "w-slider-arrow-right");
    });

    if (prev) {
      prev.style.pointerEvents = "auto";
      prev.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); go(cur - 1); }, true);
    }
    if (next) {
      next.style.pointerEvents = "auto";
      next.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); go(cur + 1); }, true);
    }

    document.addEventListener("keydown", function (e) {
      var r = slider.getBoundingClientRect();
      if (r.top > innerHeight || r.bottom < 0) return;
      if (e.key === "ArrowLeft") go(cur - 1);
      if (e.key === "ArrowRight") go(cur + 1);
    });

    var startX = null;
    slider.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });

    go(0);
    window.addEventListener("resize", function () { layout(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
