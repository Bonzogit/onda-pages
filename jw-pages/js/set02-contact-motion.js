/* 联系页入场动效
   来源：aethel-website-template/js/app.0b5853cb.93b0ceefb49e2c5f.js
   IX3 t-75d39b9e: duration .8 / position .2 / stagger .05 / ease 8 /
                   opacity 0→100 + y 20→0, scroll start "top 85%"
   IX3 t-ca567553: image scale 1→1.1, duration .4
   中文标题按整块淡入上移，避免拆字造成的卡顿。 */
(function () {
  'use strict';
  if (location.pathname.indexOf('contact-us.html') === -1) return;
  if (!window.gsap || !window.ScrollTrigger) return;
  var key = 'data-jw-contact-motion';
  if (document.body.getAttribute(key) === 'v1') return;
  document.body.setAttribute(key, 'v1');
    /* 减弱动态下保留入场动效（按用户要求只关无限旋转）20261214 */
  gsap.registerPlugin(ScrollTrigger);
  var root = '.jw-cf-section';
  var title = document.querySelector(root + " [animation='jw-word-up']");
  if (title) {
    gsap.set(title, { y: 20, opacity: 0 });
    ScrollTrigger.create({ trigger: title, start: 'top 85%', once: true, onEnter: function () {
      gsap.to(title, { y: 0, opacity: 1, duration: .8, delay: .2, ease: 'power3.out', force3D: true });
    }});
  }
  var cards = [].slice.call(document.querySelectorAll(root + " [animation='jw-card-up']"));
  if (cards.length) {
    gsap.set(cards, { y: 20, opacity: 0 });
    ScrollTrigger.batch(cards, { start: 'top 88%', once: true, onEnter: function (batch) {
      gsap.to(batch, { y: 0, opacity: 1, duration: .8, stagger: .05, ease: 'power3.out', force3D: true, overwrite: true });
    }});
  }
  var img = document.querySelector(root + ' .jw-cf-media img');
  if (img) {
    gsap.fromTo(img, { scale: 1 }, { scale: 1.1, duration: .4, ease: 'power2.out', force3D: true,
      scrollTrigger: { trigger: img, start: 'top 85%', once: true } });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
