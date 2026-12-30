/* Inicio/Todo: UPDATE (2 días) y NEW! (7 días) pasan a la primera palabra del mod */
(function(){
  var list=document.getElementById('game-list'); if(!list) return;
  var DAY=864e5, queued=false;
  function tone(w){ w=w.toLowerCase(); return w.indexOf('dinero')===0?'din':w.indexOf('moneda')===0?'mon':w.indexOf('compra')===0?'com':'otr'; }
  function run(){
    queued=false;
    requestAnimationFrame(layout);
    var games=(typeof siteState!=='undefined'&&siteState.gamesList)||window.__JD_STATIC_GAMES||[], map={};
    games.forEach(function(g){ map[String(g.id)]=g; });
    var all=typeof currentFilter==='undefined'||currentFilter==='all';
    list.querySelectorAll('.jd-card').forEach(function(card){
      var b=card.querySelector('.jd-upd-badge'), g=map[card.dataset.gid];
      if(!b||!g) return;
      if(b.dataset.orig===undefined){ b.dataset.orig=b.textContent; b.dataset.css=b.getAttribute('style')||''; }
      var o=b.dataset.orig, days=/new|nuevo/i.test(o)?7:(/upd|actualiz/i.test(o)?2:0);
      var word=String((g.features||[])[0]||'').trim().split(/\s+/)[0];
      var old=all&&days&&word&&g.timestamp>0&&Date.now()-g.timestamp>=days*DAY;
      var text=old?word:o, c=b.classList.contains('jd-pop-top')?'top':(old?tone(word):(/new|nuevo/i.test(o)?'new':'upd'));
      if(b.dataset.c!==c) b.dataset.c=c;
      if(b.textContent!==text) b.textContent=text;
    });
  }
  /* nombre en una línea si cabe con un ajuste mínimo; si no, se deja en dos */
  function fit(el){
    var key=el.textContent+'|'+el.clientWidth;
    if(!el.clientWidth||el.__fit===key) return;
    el.__fit=key;
    var set=function(k,v){ el.style.setProperty(k,v,'important'); };
    ['white-space','letter-spacing','font-size'].forEach(function(k){ el.style.removeProperty(k); });
    var size=parseFloat(getComputedStyle(el).fontSize);
    set('white-space','nowrap');
    var tries=[['-0.02em',1],['-0.035em',1],['-0.045em',.96],['-0.05em',.92]];
    for(var i=0;el.scrollWidth>el.clientWidth&&i<tries.length;i++){ set('letter-spacing',tries[i][0]); set('font-size',(size*tries[i][1])+'px'); }
    if(el.scrollWidth>el.clientWidth) ['white-space','letter-spacing','font-size'].forEach(function(k){ el.style.removeProperty(k); });
  }
  function layout(){
    var first=list.querySelector('.jd-card');
    if(first&&first.offsetWidth) list.classList.toggle('jd-4col',first.offsetWidth<92);
    list.querySelectorAll('.jd-name,.jd-mod-label').forEach(fit);
  }
  addEventListener('resize',function(){ queue(); });
  if(document.fonts) document.fonts.ready.then(function(){ list.querySelectorAll('.jd-name,.jd-mod-label').forEach(function(e){ e.__fit=''; }); queue(); });
  function queue(){ if(!queued){ queued=true; requestAnimationFrame(run); } }
  new MutationObserver(queue).observe(list,{childList:true,subtree:true});
  window.jdBadges=queue; queue();
})();
