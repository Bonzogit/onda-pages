const lenis = new Lenis({
  autoRaf: false,
  duration: 1,
  smoothWheel: true,
  touchMultiplier: 1.2
});
/* SET02 scroll clock bridge: Lenis + ScrollTrigger share GSAP ticker to remove dual-rAF jitter. */
(function () {
  var bridged = false, rafId = 0;
  function solo(t) { if (!bridged) { lenis.raf(t); rafId = requestAnimationFrame(solo); } }
  rafId = requestAnimationFrame(solo);
  function tryBridge() {
    if (!window.gsap || !window.ScrollTrigger) { setTimeout(tryBridge, 30); return; }
    bridged = true;
    cancelAnimationFrame(rafId);
    window.gsap.ticker.lagSmoothing(0);
    window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    lenis.on('scroll', window.ScrollTrigger.update);
    window.ScrollTrigger.refresh();
  }
  tryBridge();
})();
