/* Carrusel de recomendados del menú principal */
(function(){
  var el=document.getElementById('jd-reco'); if(!el) return;
  var KEY='jd_reco', URL_='https://gist.githubusercontent.com/JoelDroidModsYT/5981d391897fe461dc5ac9ba7303b8f2/raw/reco.json';
  var st=document.createElement('style');
  st.textContent='#jd-reco{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;margin:2px 12px 0;scrollbar-width:none;grid-column:1/-1}#jd-reco[hidden]{display:none}'+
    '#jd-reco button{flex:0 0 86%;height:128px;touch-action:manipulation;position:relative;scroll-snap-align:start;border:0;padding:0;border-radius:16px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(96,165,250,.45);background:#1e293b;color:#fff;text-align:left}'+
    '#jd-reco button:only-child{flex-basis:100%}'+
    '#jd-reco .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'+
    '#jd-reco .top{position:absolute;left:6px;top:6px;max-width:calc(100% - 12px);display:flex;align-items:center;gap:6px;padding:3px 9px 3px 3px;border-radius:10px;background:rgba(15,23,42,.82);font-weight:700;font-size:11px;white-space:nowrap;overflow:hidden}'+
    '#jd-reco .top img{width:22px;height:22px;border-radius:7px;flex:none}'+
    '#jd-reco .top span{overflow:hidden;text-overflow:ellipsis}'+
    '#jd-reco .go{position:absolute;right:7px;bottom:7px;padding:4px 10px;border-radius:999px;background:#2563eb;color:#fff;font-size:10px;font-weight:800}';
  st.textContent+='#jd-reco button{display:flex;background:#111c33}'+
    '#jd-reco .bg{position:static;order:2;flex:0 1 auto;width:228px;max-width:76%;height:calc(100% - 8px);object-fit:contain;margin:4px 4px 4px auto;border-radius:6px;background:#0b1220}'+
    '#jd-reco .top{position:static;order:1;flex:1;min-width:0;max-width:none;height:100%;flex-direction:column;align-items:flex-start;gap:4px;padding:7px 6px 34px;background:none;white-space:normal}'+
    '#jd-reco .top img{width:30px;height:30px}'+
    '#jd-reco .top span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;line-height:1.25;text-overflow:clip}'+
    '#jd-reco .go{left:6px;right:auto;bottom:7px;padding:4px 8px;white-space:nowrap}';
  document.head.appendChild(st);
  var title=document.createElement('h2'); title.className='jd-all'; title.hidden=true; title.className='jd-all jd-top-title'; title.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true"><path d="M12 2l3 6.3 6.9 1-5 4.8 1.2 6.9L12 17.8 5.9 21l1.2-6.9-5-4.8 6.9-1z"/></svg><span>Los mejores juegos MOD recomendados</span>'; el.parentNode.insertBefore(title,el);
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
  var pause=0;
  ['touchstart','touchmove','touchend'].forEach(function(n){el.addEventListener(n,function(e){e.stopPropagation();pause=Date.now()+6000;},{passive:true});});
  setInterval(function(){
    if(document.hidden||Date.now()<pause||el.children.length<2||!el.offsetParent) return;
    var end=el.scrollLeft+el.clientWidth>=el.scrollWidth-10;
    el.scrollTo({left:end?0:el.scrollLeft+el.firstElementChild.offsetWidth+10,behavior:'smooth'});
  },3500);
})();
