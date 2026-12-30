
/* ══════════════════════════════════════════════════════════════════════
   MOTOR DE DATOS DE JUEGOS v2.0 — UN SOLO CAMINO (sin bucles)

   Antes: 4 fuentes (caché, Gist, REST, SDK) se pisaban entre sí y una caché
   vieja podía "ganar" sobre el dato nuevo → la tarjeta aparecía, desaparecía
   y volvía a aparecer. Además se pintaban 2 juegos de relleno (initialGames).

   Ahora:
     1) Caché local LIGERA (sin capturas) → pinta en 0 ms.
     2) Se consulta UN documento diminuto (siteConfig/catalog → "rev").
        · Si la revisión no cambió → no se descarga nada más.
        · Si cambió (el panel publicó algo) → se baja la lista completa
          (SIN capturas base64) y se pinta UNA sola vez.
     3) Gist de GitHub: solo en la primera visita (sin caché) para ganar
        velocidad. Nunca pisa a datos más nuevos.
     4) Cuando el SDK de Firebase está listo, escucha ese mismo documento
        "catalog" → el cambio del panel llega en tiempo real.
   Las tarjetas ya pintadas se reutilizan por firma (sin parpadeo).
   ══════════════════════════════════════════════════════════════════════ */
(function(){
  'use strict';
  var PROJECT  = 'joeldroid-mods';
  var API_KEY  = 'AIzaSyD1-2HWci10K1klI7AqS-t1D0LfI_0FV9M';
  var FS_BASE  = 'https://firestore.googleapis.com/v1/projects/'+PROJECT+'/databases/(default)/documents';
  var GIST_URL = 'https://gist.githubusercontent.com/JoelDroidModsYT/5981d391897fe461dc5ac9ba7303b8f2/raw/games.json';
  var CACHE_KEY = 'jd_games_cache_v3';
  var OLD_KEY   = 'jd_games_cache_v2';
  var MAX_AGE_MS = 6*3600*1000;   /* sin cambios de "rev" se confía en la caché hasta 6 h */

  /* Campos que necesita la home + la ficha. Las capturas (base64, pesadísimas)
     NO se piden aquí: se cargan solo al abrir la ficha (jdHydrateGame). */
  var MASK = ['name','nombre','description','descripcion','thumb','imagen','icon','ver','version','size','peso',
    'visible','downloadButtonLink1','downloadButtonLink2','enlace','enlace2','link','downloadButtonText1',
    'downloadButtonText2','downloadButtonVisible1','downloadButtonVisible2','downloadButtonColor1',
    'downloadButtonColor2','downloadButtonColorKey1','downloadButtonColorKey2','downloadNameSecondary',
    'modBadgeText','modBadgeBgColor','modBadgeBgColorKey','modBadgeVisible','updateBadgeText',
    'updateBadgeBgColor','updateBadgeBgColorKey','updateBadgeVisible','update','lastUpdate','homeButtonVisible',
    'features','timestamp','order','visits','warningVisible','warningText','youtubeUrl','installYoutubeUrl',
    'category','categoria','type','tipo','slug','nombre_url','playRating','playRatingCount','playUrl',
    'playPackage','playVersion','dlPageName1','dlPageVer1','dlPageSize1','dlPageBtn1','dlPageName2','dlPageVer2',
    'dlPageSize2','dlPageBtn2'];
  var MASK_QS = MASK.map(function(f){ return '&mask.fieldPaths='+encodeURIComponent(f); }).join('');

  var state = { lastFp:'', serverDone:false, applied:false, pending:false, rev:0, savedAt:0, syncing:null, lastSyncAt:0 };
  window.__JD_STATIC_GAMES = [];
  window.__JD_STATS = window.__JD_STATS || {};

  /* Fecha COMPLETA: "13 de diciembre de 2026" (según idioma activo) */
  var _jdDF={};
  window._jdDateTxt=function(ts){
    try{
      ts=Number(ts); if(!ts) return '';
      if(ts<1e12) ts=ts*1000;                       /* admite segundos o milisegundos */
      var d=new Date(ts); if(isNaN(d.getTime())) return '';
      var l=(typeof currentLang!=='undefined'&&currentLang)||window.__JD_PRELANG||'es';
      var m={'zh-CN':'zh-CN',pt:'pt-BR',en:'en-US'}, loc=m[l]||l;
      if(!_jdDF[loc]) _jdDF[loc]=new Intl.DateTimeFormat(loc,{day:'numeric',month:'long',year:'numeric'});
      return _jdDF[loc].format(d);
    }catch(e){
      try{ var M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],D=new Date(ts);
        return D.getDate()+' de '+M[D.getMonth()]+' de '+D.getFullYear(); }catch(_){ return ''; }
    }
  };
  /* ── utilidades ─────────────────────────────────────────────────── */
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function _val(v){
    if(!v) return null;
    if(v.stringValue!==undefined) return v.stringValue;
    if(v.integerValue!==undefined) return Number(v.integerValue);
    if(v.doubleValue!==undefined) return Number(v.doubleValue);
    if(v.booleanValue!==undefined) return !!v.booleanValue;
    if(v.timestampValue!==undefined) return v.timestampValue;
    if(v.arrayValue) return (v.arrayValue.values||[]).map(_val);
    if(v.mapValue){ var o={},f=v.mapValue.fields||{}; Object.keys(f).forEach(function(k){o[k]=_val(f[k]);}); return o; }
    return null;
  }
  function _doc(doc){
    var f=doc.fields||{}, o={};
    Object.keys(f).forEach(function(k){ o[k]=_val(f[k]); });
    o.id=(doc.name||'').split('/').pop();
    return o;
  }
  function _num(x){ x=Number(x); return isFinite(x)?x:0; }
  function _bool(x,d){ return x===undefined||x===null ? d : x!==false; }
  function _arr(x){ return Array.isArray(x)?x.filter(function(s){return s!==null&&s!==''&&s!==undefined;}).map(String):[]; }

  /* Normaliza alias antiguos (nombre/imagen/enlace…) → forma única y LIGERA */
  function norm(d){
    var g={
      id:String(d.id),
      name:String(d.name||d.nombre||''),
      description:String(d.description||d.descripcion||''),
      thumb:String(d.thumb||d.imagen||d.icon||''),
      ver:String(d.ver||d.version||''),
      size:String(d.size||d.peso||''),
      visible:_bool(d.visible,true),
      downloadButtonLink1:String(d.downloadButtonLink1||d.enlace||d.link||''),
      downloadButtonLink2:String(d.downloadButtonLink2||d.enlace2||''),
      downloadButtonText1:String(d.downloadButtonText1||'Descargar MOD APK'),
      downloadButtonText2:String(d.downloadButtonText2||''),
      downloadButtonVisible1:_bool(d.downloadButtonVisible1,true),
      downloadButtonVisible2:d.downloadButtonVisible2===true,
      downloadButtonColor1:d.downloadButtonColor1||'', downloadButtonColor2:d.downloadButtonColor2||'',
      downloadButtonColorKey1:d.downloadButtonColorKey1||'', downloadButtonColorKey2:d.downloadButtonColorKey2||'',
      downloadNameSecondary:d.downloadNameSecondary||'',
      modBadgeText:String(d.modBadgeText||'MOD'), modBadgeBgColor:String(d.modBadgeBgColor||'#ef4444'),
      modBadgeBgColorKey:d.modBadgeBgColorKey||'', modBadgeVisible:_bool(d.modBadgeVisible,true),
      updateBadgeText:String(d.updateBadgeText||''), updateBadgeBgColor:String(d.updateBadgeBgColor||'#10b981'),
      updateBadgeBgColorKey:d.updateBadgeBgColorKey||'', updateBadgeVisible:d.updateBadgeVisible===true,
      update:d.update===true, lastUpdate:d.lastUpdate||'',
      homeButtonVisible:_bool(d.homeButtonVisible,true),
      features:_arr(d.features),
      timestamp:_num(d.timestamp), order:_num(d.order), visits:_num(d.visits),
      warningVisible:d.warningVisible===true, warningText:d.warningText||'',
      youtubeUrl:d.youtubeUrl||'', installYoutubeUrl:d.installYoutubeUrl||'',
      category:d.category||d.categoria||'', type:d.type||d.tipo||'', slug:d.slug||d.nombre_url||'',
      playRating:_num(d.playRating), playRatingCount:_num(d.playRatingCount),
      playUrl:d.playUrl||'', playPackage:d.playPackage||'', playVersion:d.playVersion||'',
      dlPageName1:d.dlPageName1||'', dlPageVer1:d.dlPageVer1||'', dlPageSize1:d.dlPageSize1||'', dlPageBtn1:d.dlPageBtn1||'',
      dlPageName2:d.dlPageName2||'', dlPageVer2:d.dlPageVer2||'', dlPageSize2:d.dlPageSize2||'', dlPageBtn2:d.dlPageBtn2||''
    };
    if(Array.isArray(d.screenshots)) g.screenshots=d.screenshots;
    return g;
  }
  /* Juegos de prueba/vacíos (p. ej. "Mi primer mod") nunca se muestran */
  function isPlaceholder(g){
    var n=String(g.name||'').trim().toLowerCase();
    if(!n) return true;
    if(/^mi primer mod/.test(n)||/^my first mod/.test(n)) return true;
    return !g.thumb && !g.downloadButtonLink1 && !g.downloadButtonLink2 && !String(g.description||'').trim();
  }
  function sortGames(list){
    return (list||[]).slice().sort(function(a,b){
      var ta=b.timestamp||0, tb=a.timestamp||0;
      if(ta!==tb) return ta-tb;
      return (a.order||0)-(b.order||0);
    });
  }
  /* Huella visual: ignora "visits" y capturas → cambios irrelevantes no repintan */
  function fingerprint(list){
    try{
      return (list||[]).map(function(g){
        return [g.id,g.name,g.thumb.length+':'+g.thumb.slice(-24),g.ver,g.size,g.visible===false?0:1,g.order,g.timestamp,
          g.modBadgeText,g.modBadgeBgColor,g.modBadgeVisible===false?0:1,g.updateBadgeVisible?1:0,g.updateBadgeText,
          g.homeButtonVisible===false?0:1,g.downloadButtonLink1,g.downloadButtonLink2,(g.features||[]).join('|'),
          g.playRating,g.playVersion,g.playUrl,g.description.length,g.dlPageName1,g.dlPageVer1,g.dlPageSize1,g.dlPageName2].join('~');
      }).join('\n');
    }catch(e){ return String((list||[]).length)+':'+Date.now(); }
  }

  /* ── caché local ligera ─────────────────────────────────────────── */
  function light(g){ var o={}; for(var k in g){ if(k!=='screenshots'&&k!=='capturas') o[k]=g[k]; } return o; }
  function readCache(){
    try{
      var raw=localStorage.getItem(CACHE_KEY);
      if(raw){
        var p=JSON.parse(raw);
        if(p&&p.games&&p.games.length) return p;
      }
      /* Migración única desde la caché antigua (v2) y liberación de su espacio */
      var old=localStorage.getItem(OLD_KEY);
      if(old){
        var arr=JSON.parse(old);
        try{ localStorage.removeItem(OLD_KEY); sessionStorage.removeItem('jd_ss_games'); }catch(_e){}
        if(arr&&arr.length){
          var games=arr.map(function(d){ return light(norm(d)); });
          return { v:3, rev:0, ts:0, games:games };   /* ts=0 → obliga a revalidar */
        }
      }
    }catch(e){}
    return null;
  }
  var CACHE_BUDGET = 1200000;   /* ~1.2 MB máx. → siempre queda espacio para los anuncios */
  function saveCache(games, rev){
    var obj={ v:3, rev:rev||state.rev||0, grev:state.gistRev||'', ts:Date.now(), games:games.map(light) };
    state.rev=obj.rev; state.savedAt=obj.ts;
    try{
      var str=JSON.stringify(obj);
      if(str.length>CACHE_BUDGET){
        /* imágenes base64 pesadas: solo se guardan las de las primeras 24 tarjetas */
        obj.games=obj.games.map(function(g,i){ if(i>=24&&/^data:/.test(g.thumb||'')){ var c={}; for(var k in g) c[k]=g[k]; c.thumb=''; return c; } return g; });
        str=JSON.stringify(obj);
      }
      if(str.length>CACHE_BUDGET){ obj.rev=0; obj.grev=''; obj.games=obj.games.slice(0,24).map(function(g){ var c={}; for(var k in g) c[k]=g[k]; c.description=String(c.description||'').slice(0,300); return c; }); str=JSON.stringify(obj); }
      if(str.length>CACHE_BUDGET){ localStorage.removeItem(CACHE_KEY); return; }
      localStorage.setItem(CACHE_KEY, str);
    }catch(e){ try{ localStorage.removeItem(CACHE_KEY); }catch(_){} }
  }
  window.__jdSaveCache = function(games){ saveCache(games, state.rev); };

  /* ── pintura instantánea (antes de que cargue el script principal) ── */
  function hasCards(){ var l=document.getElementById('game-list'); return !!(l&&l.querySelector('.jd-card')); }
  function instantPaint(games){
    var list=document.getElementById('game-list');
    if(!list) return;
    var visible=games.filter(function(g){ return g.visible!==false; }).slice(0,24);
    if(!visible.length) return;
    var frag=document.createDocumentFragment();
    visible.forEach(function(g,i){
      var mc=g.modBadgeBgColor||'#ef4444';
      var modLabel=(g.modBadgeVisible!==false&&g.modBadgeText)?g.modBadgeText:'MOD';
      var feats=g.features||[];
      var suffix=feats.length?feats[0]:((g.modBadgeVisible!==false&&g.modBadgeText)?g.modBadgeText:'MOD APK');
      var card=document.createElement('div');
      card.className='jd-card';
      card.dataset.gid=String(g.id);
      card.dataset.sig=window._jdCardSig(g);
      card.setAttribute('onclick',"showDetail('"+String(g.id).replace(/'/g,'')+"')");
      var ver=(g.ver||'').toString().trim();
      card.innerHTML=
        '<div class="jd-img-box">'+
          '<img src="'+esc(window._jdFastImg(window.jdIcon(g.thumb||'')))+'"'+(/^https?:/i.test(g.thumb||'')?' data-orig="'+esc(g.thumb)+'"':'')+' class="jd-img icon-img-loaded loaded" width="120" height="120" loading="'+(i<12?'eager':'lazy')+'" decoding="async" fetchpriority="'+(i<6?'high':'auto')+'" referrerpolicy="no-referrer" alt="'+esc(g.name)+'" onload="this.classList.add(\'loaded\')" onerror="_jdImgErr(this)">'+
          '<span translate="no" class="notranslate jd-mod-badge" style="background:linear-gradient(135deg,'+esc(mc)+','+esc(mc)+'cc);">'+esc(modLabel)+'</span>'+
          ((g.updateBadgeVisible&&g.updateBadgeText)?'<span translate="no" class="notranslate jd-upd-badge">'+esc(g.updateBadgeText)+'</span>':'')+
          (ver?'<span translate="no" class="notranslate jd-ver-pill">'+esc(ver)+'</span>':'')+
        '</div>'+
        '<div class="jd-info">'+
          '<p class="jd-name notranslate">'+esc(g.name)+'</p>'+
          '<p class="jd-mod-label" data-jd-tr="mod">'+esc(suffix)+'</p>'+
          (g.timestamp>0?'<p class="jd-date" data-ts="'+g.timestamp+'">'+esc(window._jdDateTxt(g.timestamp))+'</p>':'')+
          '<button class="jd-btn"'+(g.homeButtonVisible!==false?'':' style="display:none;"')+' type="button">'+
            '<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'+
            '<span class="global-dl-btn-text">Descargar APK</span>'+
          '</button>'+
        '</div>';
      frag.appendChild(card);
    });
    if(list.replaceChildren) list.replaceChildren(frag); else { list.innerHTML=''; list.appendChild(frag); }
    list.dataset.instantLoaded='1';
  }

  /* ── firma de tarjeta (reutiliza DOM ya pintado) ── */
  window._jdCardSig=function(g){
    try{
      var f=(g.features||[])[0]||'';
      return [g.id,g.name,(g.thumb||'').length+':'+(g.thumb||'').slice(-24),(g.ver||g.version||''),
        (g.modBadgeText||''),(g.modBadgeBgColor||''),(g.modBadgeVisible!==false?1:0),
        (g.updateBadgeVisible&&g.updateBadgeText?g.updateBadgeText:''),
        (g.homeButtonVisible!==false?1:0),f,(g.playRating||0),(g.timestamp||0)].join('~');
    }catch(e){ return String(g&&g.id||''); }
  };

  /* ── ¿hay algo delicado en pantalla que no se deba interrumpir? ── */
  window.__JD_DL_BUSY=false;
  window._jdBusy=function(){
    try{
      if(window.__JD_DL_BUSY) return true;
      var dv=document.getElementById('detail-view');
      if(dv&&!dv.classList.contains('hidden')) return true;
    }catch(e){}
    return false;
  };
  window._jdDeepLinkOnce=function(){
    try{
      if(window.__JD_DEEPLINK_RESOLVED) return;
      if(typeof currentDetailId!=='undefined'&&currentDetailId){ window.__JD_DEEPLINK_RESOLVED=true; return; }
      if(typeof checkDeepLink==='function') checkDeepLink();
    }catch(e){}
  };
  function repaint(){
    if(typeof renderGames==='function'&&typeof siteState!=='undefined'){
      try{ renderGames(); }catch(e){ try{console.warn('[JD] render:',e);}catch(_){} }
    }else{
      instantPaint(window.__JD_STATIC_GAMES);
    }
    window._jdDeepLinkOnce();
    try{ if(typeof updateBannerBasedOnFilter==='function') updateBannerBasedOnFilter(); }catch(e){}
    try{ if(document.getElementById('game-list-editor')&&typeof renderGameEditorList==='function') renderGameEditorList(); }catch(e){}
  }
  window._jdFlushPending=function(){
    if(!state.pending) return;
    state.pending=false;
    repaint();
  };

  /* ── ÚNICO punto de entrada de datos ────────────────────────────── */
  function apply(list, src, rev){
    try{
      if(!list||!list.length) return;                       /* nunca vaciar la home por una respuesta vacía */
      if(src==='gist'&&state.serverDone) return;   /* el Gist nunca pisa datos más nuevos de Firestore */
      if(src==='cache'&&state.applied) return;
      list=list.filter(function(g){ return !isPlaceholder(g); });
      if(!list.length) return;
      var sorted=sortGames(list);
      /* conservar contadores en memoria (no deben provocar repintados) */
      try{
        var prev=(typeof siteState!=='undefined'&&siteState.gamesList)?siteState.gamesList:window.__JD_STATIC_GAMES;
        var pm={}; (prev||[]).forEach(function(g){ pm[String(g.id)]=_num(g.visits); });
        sorted.forEach(function(g){ var pv=pm[String(g.id)]||0; if(pv>_num(g.visits)) g.visits=pv; });
        /* conservar capturas ya hidratadas */
        var ps={}; (prev||[]).forEach(function(g){ if(g.screenshots&&g.screenshots.length) ps[String(g.id)]=g.screenshots; });
        sorted.forEach(function(g){ if(!g.screenshots&&ps[String(g.id)]) g.screenshots=ps[String(g.id)]; });
      }catch(e){}
      if(src==='server'||src==='gist-live'){ state.serverDone=true; if(rev) state.rev=rev; }
      state.applied=true;
      var fp=fingerprint(sorted);
      if(src==='gist'){ if(fp!==state.lastFp) state.exact=false; } else state.exact=true;
      window.__JD_STATIC_GAMES=sorted;
      if(typeof siteState!=='undefined') siteState.gamesList=sorted;
      if(src!=='cache') saveCache(sorted, rev);
      if(fp===state.lastFp&&hasCards()){ window._jdDeepLinkOnce(); return; }   /* idéntico → cero repintado */
      state.lastFp=fp;
      if(window._jdBusy()){ state.pending=true; return; }
      repaint();
    }catch(e){ try{console.warn('[JD] apply:',e);}catch(_){} }
  }
  window._jdApplyGames=function(list,src){ apply(list, src==='firestore'?'server':src, 0); };

  /* ── red ────────────────────────────────────────────────────────── */
  function fetchRev(){
    return fetch(FS_BASE+'/siteConfig/catalog?key='+API_KEY,{cache:'no-store'}).then(function(r){
      if(r.status===404) return 0;
      if(!r.ok) throw new Error('HTTP '+r.status);
      return r.json();
    }).then(function(d){
      if(!d||typeof d!=='object') return 0;
      var f=(d.fields||{}).rev;
      return f?(_num(f.integerValue||f.doubleValue)):0;
    });
  }
  function fetchList(){
    var out=[], tok='';
    return (function page(){
      var url=FS_BASE+'/mods?pageSize=300&key='+API_KEY+MASK_QS+(tok?'&pageToken='+encodeURIComponent(tok):'');
      return fetch(url,{cache:'no-store'}).then(function(r){
        if(!r.ok) throw new Error('HTTP '+r.status);
        return r.json();
      }).then(function(d){
        (d.documents||[]).forEach(function(doc){ out.push(norm(_doc(doc))); });
        if(d.nextPageToken){ tok=d.nextPageToken; return page(); }
        return out;
      });
    })();
  }
  /* ══ CARGA DEL CATÁLOGO v3 (2026-12-07) ═════════════════════════════════
     PROBLEMA ENCONTRADO: cada visitante nuevo descargaba la lista completa
     desde Firestore (≈50 lecturas) + estadísticas (cientos de lecturas).
     Con 7.000–10.000 visitas al día se agota la cuota diaria de Firestore
     en pocas horas; desde ese momento Firestore responde 429 y los visitantes
     SIN caché se quedaban para siempre en el esqueleto (el Gist de respaldo
     se cortaba a los 4,5 s porque pesaba demasiado con las capturas base64).
     Los visitantes con caché (tú, por ejemplo) sí veían todo → por eso no
     se notaba desde tu celular.

     AHORA:
       1) Caché local → se pinta al instante (aunque sea vieja; luego se refresca).
       2) Fuente principal: games.json del Gist (CDN de GitHub, gratis, sin cuota).
       3) Solo si el Gist falla → Firestore (lista completa) como respaldo.
       4) Si todo falla → mensaje con botón "Reintentar" + reintento automático.
          NUNCA más un esqueleto infinito.
       5) Cambios del panel en vivo: el SDK escucha siteConfig/catalog y baja
          la revisión exacta del Gist (gistRev) → 0 lecturas extra de Firestore.
     ═══════════════════════════════════════════════════════════════════════ */
  var GIST_BASE = 'https://gist.githubusercontent.com/JoelDroidModsYT/5981d391897fe461dc5ac9ba7303b8f2/raw/';
  var MAX_RETRIES = 6;
  state.gistRev = '';
  state.retries = 0;

  function fetchJSON(url, ms){
    var ctl=(typeof AbortController!=='undefined')?new AbortController():null;
    var to=setTimeout(function(){ try{ ctl&&ctl.abort(); }catch(e){} }, ms||15000);
    return fetch(url,{cache:'no-store',signal:ctl?ctl.signal:undefined})
      .then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
      .then(function(d){ clearTimeout(to); return d; }, function(e){ clearTimeout(to); throw e; });
  }
  /* rev = revisión exacta del Gist (sha). Sin rev → última versión con anti-caché por minuto */
  function loadGist(rev){
    var url = rev ? (GIST_BASE+encodeURIComponent(rev)+'/games.json')
                  : (GIST_URL+'?v='+Math.floor(Date.now()/15000));
    var E=window.__JD_EARLY, p;
    if(!rev&&E&&E.g&&!E.used.g){ E.used.g=1; p=E.g.catch(function(){ return fetchJSON(url,15000); }); }
    else p=fetchJSON(url, 15000);
    return p.then(function(d){
      var g=Array.isArray(d)?d:((d&&d.games)||[]);
      if(!g.length) throw new Error('gist vacío');
      return g.map(function(x){ return norm(x); });
    });
  }

  /* Mensaje visible si de verdad no hay forma de cargar (nunca esqueleto infinito) */
  function showLoadError(){
    try{
      if(hasCards()) return;
      var list=document.getElementById('game-list'); if(!list) return;
      if(list.querySelector('.jd-load-error')) return;
      var box=document.createElement('div');
      box.className='jd-load-error';
      box.setAttribute('style','grid-column:1/-1;text-align:center;padding:28px 16px;border:1px solid var(--border-color,rgba(59,130,246,.3));border-radius:18px;background:rgba(59,130,246,.06);');
      box.innerHTML='<p style="font-weight:800;font-size:14px;margin:0 0 6px;">No se pudo cargar la lista de juegos</p>'+
        '<p style="font-size:12px;opacity:.7;margin:0 0 14px;">Revisa tu conexión. Reintentando automáticamente…</p>'+
        '<button type="button" style="padding:10px 22px;border-radius:12px;border:0;background:#2563eb;color:#fff;font-weight:800;font-size:12px;cursor:pointer;">Reintentar ahora</button>';
      box.querySelector('button').onclick=function(){ state.retries=0; bootLoad(true); };
      list.innerHTML=''; list.appendChild(box);
    }catch(e){}
  }
  function clearLoadError(){
    try{ var e=document.querySelector('#game-list .jd-load-error'); if(e) e.parentNode.removeChild(e); }catch(_){}
  }
  var _origRepaint = repaint;
  repaint = function(){ clearLoadError(); _origRepaint(); };

  /* ══ SINCRONIZACIÓN v4 (2026-12-12) ══════════════════════════════════
     Problemas corregidos:
      · Los visitantes con caché NO consultaban nada hasta 6 h → un juego nuevo
        solo aparecía cuando cargaba Firebase (tras los anuncios) ≈ 4 s después.
      · Si el panel no lograba subir el Gist (sin token, bloqueado, error), el
        juego existía en Firestore pero NUNCA llegaba al index.
     AHORA: en cada visita se lee UN documento diminuto (siteConfig/catalog, no
     espera a Firebase ni a los anuncios, ~300 ms). Con él se sabe si el Gist
     está al día:
       · misma revisión que la caché      → no se descarga nada (instantáneo)
       · Gist al día (gistAt ≈ rev)       → se baja ESA revisión exacta del Gist
       · Gist atrasado / el panel falló   → se baja la lista completa de Firestore
     La caché se pinta al instante y el cambio se aplica sin parpadeo.
     ══════════════════════════════════════════════════════════════════ */
  function fetchCatalog(){
    var E=window.__JD_EARLY, p;
    if(E&&E.c&&!E.used.c){ E.used.c=1; p=E.c.catch(function(){ return fetchJSON(FS_BASE+'/siteConfig/catalog?key='+API_KEY,5000); }); }
    else p=fetchJSON(FS_BASE+'/siteConfig/catalog?key='+API_KEY,5000);
    return p.then(function(d){
      var f=(d&&d.fields)||{}, o={};
      Object.keys(f).forEach(function(k){ o[k]=_val(f[k]); });
      return o;
    });
  }
  /* Solo los juegos modificados desde la última visita (1–3 documentos, casi instantáneo),
     en vez de bajar los ~50 juegos con sus iconos (varios MB). */
  function fetchDelta(sinceMs){
    var iso=new Date(sinceMs).toISOString();
    var body={structuredQuery:{from:[{collectionId:'mods'}],
      select:{fields:MASK.map(function(f){ return {fieldPath:f}; })},
      where:{fieldFilter:{field:{fieldPath:'updatedAt'},op:'GREATER_THAN',value:{timestampValue:iso}}}}};
    var ctl=(typeof AbortController!=='undefined')?new AbortController():null;
    var to=setTimeout(function(){ try{ ctl&&ctl.abort(); }catch(e){} },8000);
    return fetch(FS_BASE+':runQuery?key='+API_KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:ctl?ctl.signal:undefined})
      .then(function(r){ clearTimeout(to); if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
      .then(function(a){ return (a||[]).filter(function(x){ return x&&x.document; }).map(function(x){ return norm(_doc(x.document)); }); });
  }
  function viaFirestore(rev,count,sinceBase){
    var base=window.__JD_STATIC_GAMES;
    var since=_num(sinceBase)||state.rev;
    function full(){
      return fetchList().then(function(list){
        if(!list||!list.length) throw new Error('vacío');
        apply(list,'server',rev||0);
      });
    }
    if(!(base&&base.length&&since>0)) return full();
    return fetchDelta(since-600000).then(function(ch){
      if(!ch.length) return full();                         /* cambió algo que no se puede ubicar → lista completa */
      var map={}; base.forEach(function(g){ map[String(g.id)]=g; });
      ch.forEach(function(g){ map[String(g.id)]=g; });
      var merged=Object.keys(map).map(function(k){ return map[k]; });
      if(count&&merged.length>count) return full();         /* se eliminó algún juego */
      apply(merged,'server',rev||0);
    }).catch(function(){ return full(); });
  }
  function gistInSync(cat){
    var rev=_num(cat&&cat.rev), gat=_num(cat&&cat.gistAt), grev=String((cat&&cat.gistRev)||'');
    return !!(grev&&gat&&rev&&(rev-gat)<=6000);
  }
  function reconcile(cat){
    var rev=_num(cat&&cat.rev), grev=String((cat&&cat.gistRev)||''), gat=_num(cat&&cat.gistAt), cnt=_num(cat&&cat.count);
    if(rev&&rev===state.rev&&state.applied&&hasCards()) return Promise.resolve('same');
    /* lo que se ve ya es EXACTAMENTE la revisión actual del Gist → no hay nada que descargar */
    if(grev&&grev===state.gistRev&&state.exact&&state.applied&&hasCards()&&gistInSync(cat)) return Promise.resolve('same-gist');
    if(gistInSync(cat)){
      state.gistRev=grev;
      return loadGist(grev).then(function(l){ apply(l,'gist-live',rev); })
        .catch(function(){ return viaFirestore(rev,cnt,gat); });
    }
    /* el Gist quedó atrás (el panel no pudo subirlo): solo se piden a Firestore los juegos cambiados */
    return viaFirestore(rev,cnt,gat);
  }

  var booting=null;
  function bootLoad(manual){
    if(booting) return booting;
    state.lastSyncAt=Date.now();
    /* ══ GIST PRIMERO ══ games.json del Gist se pide YA, en paralelo, sin esperar a Firebase ni a los anuncios.
       Es la vía rápida (CDN de GitHub). Firebase solo aporta el aviso de "hay revisión nueva" y es respaldo. */
    var gp=loadGist('').then(function(l){ apply(l,'gist',0); return true; }, function(){ return false; });
    var cp=fetchCatalog();
    booting = cp.then(function(cat){ return reconcile(cat); }, function(){
      /* Firestore sin respuesta (cuota/red): el Gist es la única fuente */
      return gp.then(function(ok){ if(ok) return; return loadGist('').then(function(l){ apply(l,'gist',0); }); });
    }).catch(function(){
      if(state.applied||hasCards()) return;
      showLoadError();
      if(state.retries<MAX_RETRIES){
        var wait=Math.min(30000, 4000*Math.pow(1.6,state.retries++));
        setTimeout(function(){ booting=null; bootLoad(false); }, wait);
      }
    }).then(function(){ booting=null; });
    return booting;
  }
  function sync(force){ return bootLoad(true); }
  window.__jdSync=sync;
  window.__jdKnownRev=function(){ return state.rev; };

  /* Cambios EN VIVO (listener del SDK sobre siteConfig/catalog) */
  var liveTimer=null;
  window.__jdOnCatalog=function(data){
    try{
      data=data||{};
      var rev=_num(data.rev); if(!rev) return;
      if(rev===state.rev&&state.applied) return;
      clearTimeout(liveTimer);
      var run=function(c){ reconcile(c).catch(function(){}); };
      if(gistInSync(data)){
        var adm=false; try{ adm=_isAdmin(); }catch(_e){}
        liveTimer=setTimeout(function(){ run(data); }, (adm||!state.serverDone)?0:(400+Math.floor(Math.random()*2500)));
      }else{
        /* el panel está a mitad de publicar: se espera su segundo aviso (con el Gist) */
        liveTimer=setTimeout(function(){ fetchCatalog().then(run,function(){ run(data); }); }, 7000);
      }
    }catch(e){}
  };

  /* Hidrata UNA ficha: capturas desde Firestore (1 lectura); si falla, desde screens.json del Gist */
  var hydrating={}, screensP=null;
  function gistScreens(){
    if(!screensP) screensP=fetchJSON(GIST_BASE+'screens.json?v='+Math.floor(Date.now()/60000),15000).catch(function(){ screensP=null; return {}; });
    return screensP;
  }
  window.jdHydrateGame=function(id, cb){
    id=String(id);
    var findCur=function(){ return (typeof siteState!=='undefined'&&siteState.gamesList||[]).find(function(x){ return String(x.id)===id; }); };
    var g=findCur();
    if(g&&g.screenshots&&g.screenshots.length&&g.__hydrated){ cb&&cb(g); return; }
    if(hydrating[id]){ hydrating[id].push(cb); return; }
    hydrating[id]=[cb];
    var done=function(scr, full){
      var cur=findCur();
      if(cur&&scr&&scr.length){ cur.screenshots=scr; cur.__hydrated=true; }
      (hydrating[id]||[]).forEach(function(f){ try{ f&&f(cur||full||null); }catch(e){} });
      delete hydrating[id];
    };
    /* Capturas completas desde Firestore (como siempre); si falla, respaldo en screens.json del Gist */
    var good=function(list){ return _arr(list).filter(function(u){ u=String(u); return /^https?:\/\//i.test(u)||(/^data:image\/[a-z+.-]+;base64,/i.test(u)&&u.length>300)||/^blob:/i.test(u); }); };
    fetchJSON(FS_BASE+'/mods/'+encodeURIComponent(id)+'?key='+API_KEY,12000)
      .then(function(d){ var raw=_doc(d); var s=good(raw.screenshots||raw.capturas); if(!s.length) throw new Error('sin capturas'); done(s, norm(raw)); })
      .catch(function(){
        gistScreens().then(function(m){ done(good(m&&m[id]), null); }, function(){ done(null,null); });
      });
  };

  /* ── ARRANQUE ───────────────────────────────────────────────────── */
  var cached=readCache();
  var needNet=true;
  if(cached){
    state.rev=cached.rev||0; state.savedAt=cached.ts||0; state.gistRev=cached.grev||''; state.exact=!!cached.grev;
    var cg=sortGames(cached.games.map(function(g){ return norm(g); }).filter(function(g){ return !isPlaceholder(g); }));
    if(cg.length){
      /* Siempre se pinta la caché al instante (aunque sea vieja); luego se refresca */
      window.__JD_STATIC_GAMES=cg;
      state.applied=true;
      state.lastFp=fingerprint(cg);
      var go=function(){ try{ instantPaint(cg); }catch(e){} };
      if(document.getElementById('game-list')) go(); else document.addEventListener('DOMContentLoaded',go);
    }
  }
  bootLoad(false);   /* siempre: 1 lectura mínima; si nada cambió no se descarga nada */
  /* Estadísticas "Populares": 1 sola lectura pública, después de los anuncios */
  window.addEventListener('load',function(){ setTimeout(function(){ if(window.__jdAfterAds) window.__jdAfterAds(function(){ if(window.__jdLoadStats) window.__jdLoadStats(); }); },2500); });

  /* Al volver a la pestaña / recuperar red: si no hay juegos en pantalla, reintenta */
  function recheck(){
    if(document.hidden) return;
    if(!hasCards()){ state.retries=0; bootLoad(false); return; }
    if(Date.now()-state.lastSyncAt>120000) bootLoad(false);
  }
  document.addEventListener('visibilitychange',recheck);
  window.addEventListener('online',function(){ state.retries=0; if(!hasCards()) bootLoad(true); });
  setInterval(recheck,300000);
})();
