/* T295-P01-B08 客户评价中心聚焦轮播：单张步进 + 中间放大 + 点击侧卡居中 + 4s 自动播放 */
(function(){
  function init(){
    var sec=document.querySelector('[data-jw-block="T295-P01-B08"]');
    if(!sec) return;
    var wrap=sec.querySelector('.slider-testimonial-wrap');
    var mask=sec.querySelector('.testi-mask');
    var slides=Array.prototype.slice.call(sec.querySelectorAll('.testi-slide'));
    var nav=sec.querySelector('.slide-nav');
    if(!wrap||!mask||!slides.length) return;

    // 让原生 Webflow slider 不再接管（它按页平移、一次三张）
    wrap.classList.remove('w-slider');
    wrap.removeAttribute('data-animation');
    wrap.removeAttribute('data-autoplay');
    wrap.removeAttribute('data-infinite');
    wrap.removeAttribute('data-delay');
    mask.classList.remove('w-slider-mask');
    slides.forEach(function(s){ s.classList.remove('w-slide'); s.removeAttribute('style'); });
    if(nav){ nav.classList.remove('w-slider-nav','w-round'); nav.innerHTML=''; }

    var N=slides.length, active=0, timer=null, paused=false;

    // 生成 N 个圆点
    var dots=[];
    if(nav){
      for(var i=0;i<N;i++){
        (function(idx){
          var d=document.createElement('div');
          d.className='jw-dot'+(idx===0?' active':'');
          d.setAttribute('role','button');
          d.setAttribute('aria-label','查看第 '+(idx+1)+' 条评价');
          d.addEventListener('click',function(){ go(idx); restart(); });
          nav.appendChild(d); dots.push(d);
        })(i);
      }
    }

    function metrics(){
      var w=mask.clientWidth;
      if(w>=1100) return {cardW:420, step:372, side:.84, far:.70};
      if(w>=700)  return {cardW:360, step:300, side:.82, far:.68};
      return {cardW:Math.min(300,Math.max(240,w-56)), step:Math.min(280,Math.max(220,w-40)), side:.80, far:.66};
    }

    // 归一化最短距离：把每张卡放到离 active 最近的 [-N/2, N/2]
    function delta(i){
      var d=i-active;
      if(d>N/2) d-=N;
      if(d<-N/2) d+=N;
      return d;
    }

    function layout(){
      var m=metrics();
      slides.forEach(function(s){ s.style.width=m.cardW+'px'; });
      slides.forEach(function(s,i){
        var d=delta(i), ad=Math.abs(d);
        var x=d*m.step, sc=1, op=1, z=N-ad;
        if(ad===1){ sc=m.side; op=.55; }
        else if(ad===2){ sc=m.far; op=.22; }
        else if(ad>2){ sc=m.far; op=0; }
        s.style.zIndex=z;
        s.style.transform='translate(-50%,-50%) translateX('+x+'px) scale('+sc+')';
        s.style.opacity=op;
        s.style.pointerEvents=ad<=1?'auto':'none';
        s.style.cursor=ad<=1?'pointer':'default';
        s.setAttribute('aria-hidden',ad===0?'false':'true');
        if(dots[i]) dots[i].classList.toggle('active',i===active);
      });
    }

    function go(i){ active=((i%N)+N)%N; layout(); }
    function next(){ go(active+1); }
    function prev(){ go(active-1); }
    function stop(){ if(timer){ clearInterval(timer); timer=null; } }
    function restart(){ stop(); if(!paused) timer=setInterval(next,4000); }

    // 点击卡片：点中间的保持、点两侧的滑到中间
    slides.forEach(function(s,i){
      s.addEventListener('click',function(){
        if(i===active) return;
        if(Math.abs(delta(i))>1) return;
        go(i); restart();
      });
    });

    // 左右箭头热区：单张步进
    var pl=sec.querySelector('.cursor-icon-box.prev');
    var pr=sec.querySelector('.cursor-icon-box.next');
    if(pl) pl.addEventListener('click',function(){ prev(); restart(); });
    if(pr) pr.addEventListener('click',function(){ next(); restart(); });

    // 悬停暂停，离开继续
    wrap.addEventListener('mouseenter',function(){ paused=true; stop(); });
    wrap.addEventListener('mouseleave',function(){ paused=false; restart(); });

    // 触屏滑动切换
    var tx=0, ty=0;
    mask.addEventListener('touchstart',function(e){
      tx=e.touches[0].clientX; ty=e.touches[0].clientY;
    },{passive:true});
    mask.addEventListener('touchend',function(e){
      var dx=e.changedTouches[0].clientX-tx;
      var dy=e.changedTouches[0].clientY-ty;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
        go(dx<0?active+1:active-1); restart();
      }
    },{passive:true});

    var rt;
    window.addEventListener('resize',function(){ clearTimeout(rt); rt=setTimeout(layout,120); });

    layout(); restart();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
