/* Inicio/Todo: UPDATE (2 días) y NEW! (7 días) pasan a la primera palabra del mod */
(function(){
  var list=document.getElementById('game-list'); if(!list) return;
  var DAY=864e5, queued=false;
  function color(w){
    w=w.toLowerCase();
    if(w.indexOf('dinero')===0) return ['#16a34a','#fff'];
    if(w.indexOf('moneda')===0) return ['#facc15','#1f2937'];
    if(w.indexOf('compra')===0) return ['#38bdf8','#082f49'];
    return ['#7c3aed','#fff'];
  }
  function run(){
    queued=false;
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
      var text=old?word:o;
      if(b.textContent===text) return;
      b.textContent=text;
      if(old){ var c=color(word); b.style.setProperty('background',c[0],'important'); b.style.setProperty('color',c[1],'important'); }
      else b.setAttribute('style',b.dataset.css);
    });
  }
  function queue(){ if(!queued){ queued=true; requestAnimationFrame(run); } }
  new MutationObserver(queue).observe(list,{childList:true,subtree:true});
  window.jdBadges=queue; queue();
})();
