(function () {
  "use strict";
  if (window.__jwNavPrefetchReady) return;
  window.__jwNavPrefetchReady = true;

  var seen = Object.create(null);
  var MAX = 12;

  function sameOrigin(href) {
    try {
      var u = new URL(href, location.href);
      return u.origin === location.origin && /\.html?$/i.test(u.pathname);
    } catch (e) {
      return false;
    }
  }

  function prefetch(href) {
    if (!href || seen[href] || Object.keys(seen).length >= MAX) return;
    seen[href] = 1;
    var link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "document";
    link.href = href;
    document.head.appendChild(link);
  }

  function fromTarget(t) {
    if (!t || !t.closest) return;
    var a = t.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto|tel|javascript):/i.test(href)) return;
    if (!sameOrigin(href)) return;
    prefetch(new URL(href, location.href).href);
  }

  document.addEventListener("mouseover", function (e) {
    fromTarget(e.target);
  }, { passive: true });
  document.addEventListener("touchstart", function (e) {
    fromTarget(e.target);
  }, { passive: true });
  document.addEventListener("focusin", function (e) {
    fromTarget(e.target);
  }, { passive: true });
})();
