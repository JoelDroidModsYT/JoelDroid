/* Carrusel de recomendados del menú principal */
(function(){
  var el=document.getElementById('jd-reco'); if(!el) return;
  var KEY='jd_reco', URL_='https://gist.githubusercontent.com/JoelDroidModsYT/5981d391897fe461dc5ac9ba7303b8f2/raw/reco.json';
  var st=document.createElement('style');
  st.textContent='#jd-reco{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;overscroll-behavior-x:contain;margin:2px 12px 0;scrollbar-width:none;grid-column:1/-1}#jd-reco[hidden]{display:none}'+
    '#jd-reco button{flex:0 0 86%;height:128px;touch-action:manipulation;position:relative;scroll-snap-align:start;border:0;padding:0;border-radius:16px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(96,165,250,.45);background:#1e293b;color:#fff;text-align:left}'+
    '#jd-reco button:only-child{flex-basis:100%}'+
    '#jd-reco .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'+
    '#jd-reco .top{position:absolute;left:6px;top:6px;max-width:calc(100% - 12px);display:flex;align-items:center;gap:6px;padding:3px 9px 3px 3px;border-radius:10px;background:rgba(15,23,42,.82);font-weight:700;font-size:11px;white-space:nowrap;overflow:hidden}'+
    '#jd-reco .top img{width:22px;height:22px;border-radius:7px;flex:none}'+
    '#jd-reco .top span{overflow:hidden;text-overflow:ellipsis}'+
    '#jd-reco .go{position:absolute;right:7px;bottom:7px;padding:4px 10px;border-radius:999px;background:#2563eb;color:#fff;font-size:10px;font-weight:800}';
  st.textContent+='#jd-reco button{display:flex;flex-direction:column;height:auto;align-self:stretch;background:#111c33;color:#fff;box-shadow:none;border:1px solid #2b3a57}'+
    '#jd-reco .bg{position:static;order:1;display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#0b1220}'+
    '#jd-reco .top{position:static;order:2;flex:1;width:100%;max-width:none;box-sizing:border-box;min-height:0;padding:3px 78px 3px 4px;border-radius:0;background:none;white-space:normal;font-size:12px}'+
    '#jd-reco .top img{width:28px;height:28px}'+
    '#jd-reco .top span{overflow:visible;line-height:1.25}'+
    '#jd-reco .go{right:5px;bottom:7px;padding:4px 9px;font-size:9.5px}'+
    '.light-mode #jd-reco button{background:#fff;color:#0f172a;border-color:#cbdcfb}'+
    '.light-mode #jd-reco .bg{background:#e2e8f0}';
  document.head.appendChild(st);
  var title=document.createElement('h2'); title.className='jd-all'; title.hidden=true; title.className='jd-all jd-top-title'; title.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true"><path d="M12 2l3 6.3 6.9 1-5 4.8 1.2 6.9L12 17.8 5.9 21l1.2-6.9-5-4.8 6.9-1z"/></svg><span>Los mejores juegos MOD recomendados</span>'; el.parentNode.insertBefore(title,el);
  /* solo en Inicio/Todo sin búsqueda; y contador de juegos */
  window.jdViewSync=function(){
    var all=(typeof currentFilter==='undefined'||currentFilter==='all')&&!(typeof _jdExpandedGrid!=='undefined'&&_jdExpandedGrid)&&!(typeof searchQuery!=='undefined'&&searchQuery);
    document.body.classList.toggle('jd-noreco',!all);
    if(window.jdBadges) jdBadges();
    var h=document.querySelector('h2.jd-all:not(.jd-top-title)');
    var n=((typeof siteState!=='undefined'&&siteState.gamesList)||[]).filter(function(g){return g.visible!==false;}).length;
    if(h&&n) h.textContent='Todos los juegos ('+n+')';
  };
  jdViewSync();
  var esc=function(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');};
  function paint(list){
    title.hidden=!list.length;
    el.hidden=!list.length;
    el.innerHTML=list.map(function(x){return '<button type="button" data-id="'+esc(x.id)+'">'+(x.img?'<img class="bg" alt="" src="'+esc(x.img)+'">':'')+'<span class="top"><img alt="" src="'+esc(x.icon)+'">'+'<span>'+esc(x.name)+'</span></span><span class="go">Ver juego</span></button>';}).join('');
  }
  el.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&window.showDetail)showDetail(b.dataset.id);});
  try{ paint(JSON.parse(localStorage.getItem(KEY))||[]); }catch(e){}
  fetch(URL_+'?v='+Math.floor(Date.now()/15000),{cache:'no-store'}).then(function(r){ if(r.status===404) return null; if(!r.ok) throw 0; return r.json(); }).then(function(d){
    var c=d?d:{on:false,items:[]}, tries=0;
    (function wait(){
      var gs=(typeof siteState!=='undefined'&&siteState.gamesList)||[];
      if(!gs.length){ if(tries++<60) setTimeout(wait,500); return; }
      var list=(c.items||[]).map(function(it){
        if(c.on===false||it.show===false) return null;
        var g=gs.find(function(x){return String(x.id)===it.gid&&x.visible!==false;}); if(!g) return null;
        var icon=g.thumb||'';
        return {id:it.gid,name:g.name,img:it.img||(g.screenshots||[])[0]||'',icon:window.jdIcon?jdIcon(icon):icon};
      }).filter(Boolean);
      var done=function(){ paint(list); try{ localStorage.setItem(KEY,JSON.stringify(list)); }catch(e){} };
      done();
      list.forEach(function(x){ if(!x.img&&window.jdHydrateGame) jdHydrateGame(x.id,function(g){ var p=g&&g.screenshots&&g.screenshots[0]; if(p){ x.img=p; done(); } }); });
    })();
  }).catch(function(){});
  /* automático, pero el dedo siempre manda */
  var pause=0, finger=false;
  el.addEventListener('touchstart',function(){ finger=true; el.scrollTo({left:el.scrollLeft,behavior:'instant'}); },{passive:true});
  ['touchend','touchcancel'].forEach(function(n){ el.addEventListener(n,function(){ finger=false; pause=Date.now()+5000; },{passive:true}); });
  setInterval(function(){
    if(finger||document.hidden||Date.now()<pause||el.children.length<2||!el.offsetParent) return;
    var end=el.scrollLeft+el.clientWidth>=el.scrollWidth-10;
    el.scrollTo({left:end?0:el.scrollLeft+el.firstElementChild.offsetWidth+10,behavior:'smooth'});
  },3500);
})();
