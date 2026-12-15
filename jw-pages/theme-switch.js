(function(){
  var KEY='jw-theme';
  var P={
    obsidian:{name:'曜石黑白',bg:'#0A0A0B',panel:'#141416',surface:'#1D1D20',primary:'#E9E9EC',btn_text:'#0A0A0B',accent:'#9CA3AF',red:'#E11D2A',text:'#F4F4F5',muted:'#A1A1AA',line:'#2A2A2F',light_bg:'#F4F4F2',light_text:'#141416',light_muted:'#52525B',alt:false},
    navy:{name:'黑白交替',bg:'#0B0B0C',panel:'#171719',surface:'#202024',primary:'#E4E4E7',btn_text:'#0B0B0C',accent:'#A1A1AA',red:'#E63946',text:'#F5F5F5',muted:'#A1A1AA',line:'#2C2C30',light_bg:'#F5F5F3',light_text:'#111114',light_muted:'#52525B',alt:true},
    carbon:{name:'碳晶银灰',bg:'#101012',panel:'#1A1A1D',surface:'#242428',primary:'#D4D4D8',btn_text:'#101012',accent:'#8B8B93',red:'#E11D2A',text:'#F1F1F2',muted:'#98989F',line:'#303036',light_bg:'#EDEDEB',light_text:'#141416',light_muted:'#4B4B52',alt:false},
    abyss:{name:'黑底红点',bg:'#0C0C0D',panel:'#171719',surface:'#1F1F22',primary:'#E63946',btn_text:'#FFFFFF',accent:'#A1A1AA',red:'#FF5A60',text:'#F5F5F5',muted:'#A1A1AA',line:'#2C2C30',light_bg:'#F4F4F2',light_text:'#141416',light_muted:'#52525B',alt:false}
  };
  var current='obsidian';

  function setAlt(on){
    var secs=Array.prototype.slice.call(document.querySelectorAll('section'));
    secs=secs.filter(function(s){return !s.parentElement || !s.parentElement.closest('section');});
    secs=secs.filter(function(s){return s.offsetHeight>160;});
    secs.forEach(function(s,i){s.classList.toggle('jw-light-section',!!on && i%2===1)});
  }
  function syncSwatch(k){
    var box=document.getElementById('jw-theme-switch');
    if(!box) return;
    Array.prototype.forEach.call(box.querySelectorAll('.jw-swatch'),function(b){
      b.classList.toggle('active',b.dataset.k===k);
    });
  }
  function apply(k){
    var p=P[k]; if(!p) return;
    current=k;
    var r=document.documentElement;
    ['bg','panel','surface','primary','btn_text','accent','red','text','muted','line','light_bg','light_text','light_muted'].forEach(function(n){
      r.style.setProperty('--jw-'+n.replace('_','-'),p[n]);
    });
    try{localStorage.setItem(KEY,k)}catch(e){}
    window.JIWAI_THEME=k;
    // DOM 未就绪时只写 CSS 变量；节点操作推迟到 onReady，避免 document.body 为 null
    if(document.readyState!=='loading'){ setAlt(p.alt); syncSwatch(k); }
  }
  function installThemeBox(){
    if(!/[?&]theme=1/.test(location.search)) return;
    if(!document.body || document.getElementById('jw-theme-switch')) return;
    var box=document.createElement('div');box.id='jw-theme-switch';
    var title=document.createElement('div');title.className='jw-label';title.textContent='配色';box.appendChild(title);
    Object.keys(P).forEach(function(k){
      var b=document.createElement('div');b.className='jw-swatch';b.dataset.k=k;
      b.style.background='linear-gradient(135deg,'+P[k].bg+' 50%,'+P[k].primary+' 50%)';
      b.title=P[k].name;b.onclick=function(){apply(k)};box.appendChild(b);
    });
    document.body.appendChild(box);
    syncSwatch(current);
  }
  function onReady(){
    setAlt(P[current].alt);
    installThemeBox();
  }
  window.JIWAI_SET_THEME=apply;
  var saved;try{saved=localStorage.getItem(KEY)}catch(e){}
  apply(P[saved]?saved:'obsidian');
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',onReady);
  else onReady();
  // 图片载入后 section 高度稳定，再算一次明暗交替分组
  window.addEventListener('load',function(){ setAlt(P[current].alt); });
})();
