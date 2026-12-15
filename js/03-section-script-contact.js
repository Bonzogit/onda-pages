(function(){
  'use strict';
  var API = 'https://cms2.nbshunyikeji.com/api/inquiry';
  var REFS = [
    ['ai', ['chatgpt.com','chat.openai.com','perplexity.ai','gemini.google.com','claude.ai','deepseek.com','doubao.com','yuanbao.tencent.com','kimi.com','tongyi.aliyun.com']],
    ['search', ['google.com','bing.com','baidu.com','sogou.com','so.com','yandex.com','duckduckgo.com']],
    ['social', ['weixin.qq.com','weibo.com','zhihu.com','xiaohongshu.com','linkedin.com','facebook.com','x.com','douyin.com','bilibili.com']]
  ];
  function hostOf(url){ try { var u=new URL(url,location.href); return u.hostname.toLowerCase().replace(/^www\./,''); } catch(e){ return ''; } }
  function classify(){
    var h=hostOf(document.referrer);
    var utm=new URLSearchParams(location.search).get('utm_source')||'';
    var s=(h||utm).toLowerCase();
    for (var i=0;i<REFS.length;i++){ var g=REFS[i][1]; for (var j=0;j<g.length;j++){ if (s.indexOf(g[j])>=0) return {channel:REFS[i][0],source:s}; } }
    return {channel: h ? 'referral' : 'direct', source: h||'(direct)'};
  }
  var touch;
  try {
    touch=JSON.parse(sessionStorage.getItem('gos_first_touch')||'null');
  } catch(e){ touch=null; }
  if (!touch){
    var c=classify();
    touch={channel:c.channel,source:c.source,landing:location.origin+location.pathname,first_seen:new Date().toISOString()};
    try { sessionStorage.setItem('gos_first_touch',JSON.stringify(touch)); } catch(e){}
  }
  function fill(form){
    var vals={gos_source:touch.source||'',gos_channel:touch.channel||'',gos_landing:touch.landing||'',gos_first_seen:touch.first_seen||''};
    Object.keys(vals).forEach(function(k){ var el=form.querySelector('[name="'+k+'"]'); if(el) el.value=vals[k]; });
  }
  document.querySelectorAll('form[data-lead-form]').forEach(function(form){ fill(form); });

  document.querySelectorAll('form[data-lead-form]').forEach(function(form){
    var busy=false;
    var note=form.querySelector('.contact__status');
    var btn=form.querySelector('button[type=submit]');
    function say(state,msg){ if(note){ note.dataset.state=state; note.textContent=msg; } }
    function val(n){ var el=form.elements[n]; return el?String(el.value||'').trim():''; }
    function mailtoFallback(){
      var lines=['称呼：'+val('name'),'公司：'+val('company'),'国家/地区：'+val('country'),'邮箱：'+val('email'),'手机/微信：'+val('phone'),'官网：'+val('website'),'目标市场：'+val('market'),'想了解的服务：'+val('topic'),'来源：'+(touch.source||''),'','需求：',val('message')];
      var subj=(form.dataset.subject||'出海业务咨询')+(val('company')?' - '+val('company'):'');
      var to=form.dataset.to||'596437387@qq.com';
      location.href='mailto:'+to+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines.join('\n'));
      say('fallback',note&&note.dataset.fallback||'已为你打开邮件客户端，点发送即可。');
    }
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(busy) return;
      fill(form);
      var name=val('name'), email=val('email'), phone=val('phone'), msg=val('message'), hp=val('hp');
      var okEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var okPhone=/^[+\w][\w\s()+.-]{4,59}$/.test(phone);
      if(!name || (email&&!okEmail) || (!okEmail&&!okPhone) || !msg){ say('error',note&&note.dataset.error||'请填写称呼，并留下邮箱或手机/微信。'); return; }
      if(hp){ say('sent',note&&note.dataset.success||'已收到'); return; }
      if(!window.fetch){ mailtoFallback(); return; }
      var data={name:name,company:val('company'),country:val('country'),email:email,phone:phone,market:val('market'),topic:val('topic'),website:val('website'),message:msg,
        hp:hp,gos_source:val('gos_source'),gos_channel:val('gos_channel'),gos_landing:val('gos_landing'),gos_first_seen:val('gos_first_seen'),source_page:location.href};
      busy=true; if(btn) btn.disabled=true;
      say('sending',note&&note.dataset.sending||'正在发送…');
      var ctl=window.AbortController?new AbortController():null, settled=false, timer=null;
      function finish(ok){
        if(settled) return; settled=true;
        if(timer) clearTimeout(timer);
        if(ok){ say('sent',note&&note.dataset.success||'已收到，我们会尽快联系你。'); form.reset(); fill(form); }
        else mailtoFallback();
        busy=false; if(btn) btn.disabled=false;
      }
      timer=setTimeout(function(){ if(ctl) ctl.abort(); finish(false); },15000);
      fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ctl?ctl.signal:void 0})
        .then(function(r){ return r.json().then(function(j){ return r.ok&&j&&j.ok; }); })
        .then(finish,function(){ finish(false); });
    });
  });
})();
