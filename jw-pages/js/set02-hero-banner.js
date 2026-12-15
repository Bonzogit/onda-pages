(function(){
  function reveal(){
    var el=document.querySelector('.section-hero-visual[data-jw-block="T295-P01-B03"] .jw-hero-banner');
    if(!el) return;
    if(!('IntersectionObserver' in window)){ el.classList.add('jw-in'); return; }
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('jw-in'); io.unobserve(e.target); }
      });
    },{threshold:0.12});
    io.observe(el);
    // 兜底：900ms 后无论如何显示，避免移动端/滚动锚点不触发
    setTimeout(function(){ el.classList.add('jw-in'); },900);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',reveal);
  else reveal();
})();
