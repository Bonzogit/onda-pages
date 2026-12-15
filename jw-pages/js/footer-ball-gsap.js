/* 内页 Bye 页脚球：复刻 Oonda 原版「句点滚动膨胀成大球」 */
(function(){
  if(!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var footer=document.getElementById('footer');
  if(!footer) return;
  var aperture=footer.querySelector('.footer__aperture');
  var period=footer.querySelector('.footer__period');
  var word=footer.querySelector('.footer__word');
  var tint=footer.querySelector('.footer__tint');
  if(!aperture||!period) return;
  // 原版逻辑：球宽 = --ap(564px)，句点宽 = 0.19em；球从「句点大小」放大到完整尺寸
  // 我方 aperture 用独立 scale 属性驱动，锚点 transform-origin: 0 100%（左下角）
  var apW=aperture.offsetWidth||564;
  var dotW=period.getBoundingClientRect().width;
  var start=0.007; // 从句点大小（约4px/564px）开始膨胀
  var st={s:start};
  aperture.style.scale=start;
  gsap.to(st,{s:1,ease:'none',
    onUpdate:function(){aperture.style.scale=st.s;},
    scrollTrigger:{trigger:footer,start:'top bottom',end:'top 25%',scrub:true}
  });
  if(word){
    var wy={v:30};
    gsap.to(wy,{v:0,ease:'none',onUpdate:function(){word.style.translate='0 '+wy.v+'%';},
      scrollTrigger:{trigger:footer,start:'top bottom',end:'top 40%',scrub:true}});
  }
  if(tint){
    gsap.fromTo(tint,{opacity:1},{opacity:0,ease:'none',
      scrollTrigger:{trigger:footer,start:'top 80%',end:'top 55%',scrub:true}});
  }
})();
