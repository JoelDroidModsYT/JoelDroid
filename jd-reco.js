/* Carrusel de recomendados del menú principal */
(function(){
  var el=document.getElementById('jd-reco'); if(!el) return;
  var KEY='jd_reco', URL_='https://gist.githubusercontent.com/JoelDroidModsYT/5981d391897fe461dc5ac9ba7303b8f2/raw/reco.json';
  var st=document.createElement('style');
  st.textContent='#jd-reco{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;margin:8px 12px;scrollbar-width:none;grid-column:1/-1}#jd-reco[hidden]{display:none}'+
    '#jd-reco button{flex:0 0 86%;height:128px;touch-action:manipulation;position:relative;scroll-snap-align:start;border:0;padding:0;border-radius:16px;overflow:hidden;background:#1e293b;color:#fff;text-align:left}'+
    '#jd-reco button:only-child{flex-basis:100%}'+
    '#jd-reco .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'+
    '#jd-reco .top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:8px 10px 20px;background:linear-gradient(rgba(0,0,0,.8),transparent);font-weight:800;font-size:13px}'+
    '#jd-reco .top img{width:34px;height:34px;border-radius:9px}'+
    '#jd-reco .go{position:absolute;right:8px;bottom:8px;padding:6px 12px;border-radius:999px;background:#38bdf8;color:#04121f;font-size:11px;font-weight:800}';
  document.head.appendChild(st);
  var title=document.createElement('h2'); title.className='jd-all'; title.hidden=true; title.textContent='⭐ Los mejores juegos MOD recomendados'; el.parentNode.insertBefore(title,el);
  var esc=function(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');};
  function paint(list){
    title.hidden=!list.length;
    el.hidden=!list.length;
    el.innerHTML=list.map(function(x){return '<button type="button" data-id="'+esc(x.id)+'">'+(x.img?'<img class="bg" alt="" src="'+esc(x.img)+'">':'')+'<span class="top"><img alt="" src="'+esc(x.icon)+'">'+esc(x.name)+'</span><span class="go">Ver juego</span></button>';}).join('');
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
