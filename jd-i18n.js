/* JoelDroid — módulo de idioma compartido (index.html + descarga.html)  ·  v3 (2026-12-12)
   · Idiomas: es en pt de ru zh-CN ja tr hi fr id vi th.
   · NO usa Google Translate ni MyMemory: lee diccionarios ESTÁTICOS del propio sitio:
        /i18n/ui/<idioma>.json     → interfaz, políticas, botones
        /i18n/games/<idioma>.json  → descripciones/características de los juegos
     Ambos se generan solos (robot de GitHub, carpeta /translator) cuando cambias algo en el panel.
     La clave de cada entrada es el texto original en español (sin espacios repetidos).
   · El idioma se decide UNA sola vez (script del <head>) → sin saltos ES→otro idioma.
   · Nombres de juegos: nunca se traducen (.notranslate / data-notranslate). */
(function(){
  'use strict';
  var SUP=['es','en','pt','de','ru','zh-CN','ja','tr','hi','fr','id','vi','th'];
  var ALIAS={'in':'id','iw':'he','tl':'en','nb':'en'};
  function detect(){
    if(window.__JD_FORCE_ES) return 'es';
    try{
      var s=localStorage.getItem('selectedLang'); if(s&&SUP.indexOf(s)>=0) return s;
      var ls=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||'es'];
      for(var i=0;i<ls.length;i++){
        var b=String(ls[i]||'').toLowerCase(), base=b.split('-')[0];
        if(base==='zh') return 'zh-CN';
        base=ALIAS[base]||base;
        for(var j=0;j<SUP.length;j++){ if(SUP[j].toLowerCase().split('-')[0]===base) return SUP[j]; }
      }
    }catch(e){}
    return 'es';
  }
  function lang(){ if(window.__JD_FORCE_ES) return 'es'; return (typeof currentLang!=='undefined'&&currentLang)?currentLang:(window.__JD_PRELANG||detect()); }
  function norm(s){ return String(s==null?'':s).replace(/\s+/g,' ').trim(); }

  /* ── diccionarios ── */
  var DICT={}, READY={}, WAIT=[], LOADING={};
  function fetchJSON(u){
    return fetch(u,{cache:'no-cache'}).then(function(r){ return r.ok?r.json():{}; }).catch(function(){ return {}; });
  }
  function merge(l,a,b){
    var d=DICT[l]||(DICT[l]={}), k;
    [a,b].forEach(function(o){ if(o&&typeof o==='object') for(k in o){ if(typeof o[k]==='string'&&o[k]) d[norm(k)]=o[k]; } });
  }
  function load(l){
    if(l==='es') return Promise.resolve();
    if(READY[l]) return Promise.resolve();
    if(LOADING[l]) return LOADING[l];
    var pre=window.__JD_DICT_P;
    var p=(pre&&pre.lang===l)?pre.p:Promise.all([fetchJSON('/i18n/ui/'+l+'.json'),fetchJSON('/i18n/games/'+l+'.json')]);
    LOADING[l]=p.then(function(r){
      merge(l,r[0],r[1]); READY[l]=true; delete LOADING[l];
      var q=WAIT.splice(0); q.forEach(function(f){ try{ f(); }catch(e){} });
    });
    return LOADING[l];
  }
  function ready(){ var l=lang(); return l==='es'||!!READY[l]; }
  function whenReady(fn){ if(ready()) fn(); else { WAIT.push(fn); load(lang()); } }
  /* traduce un texto español (síncrono si el diccionario ya está) */
  function s(es){
    var l=lang(); if(l==='es'||es==null) return es;
    var d=DICT[l]; if(!d) return es;
    var v=d[norm(es)]; return v?v:es;
  }
  function tr(text,cb){
    text=String(text==null?'':text);
    if(lang()==='es'||!text.trim()){ cb(text); return; }
    if(ready()){ cb(s(text)); return; }
    var l=lang(); WAIT.push(function(){ if(lang()===l) cb(s(text)); }); load(l);
  }

  /* ── textos con clave (data-jd2 / jdT) ── */
  var K={"upd_summary": "Actualizado {date} · {n} {games}", "game_one": "juego", "game_many": "juegos", "updated_on": "Actualizado", "req_btn": "Pedir actualización", "ver_site": "Versión en el sitio", "ver_new": "Nueva versión (Play Store)", "last_update": "Última actualización", "req_checking": "Buscando en la Play Store…", "req_new": "¡Hay una versión nueva! Ya registramos tu pedido para actualizarla.", "req_latest": "Ya tienes la última versión. ¡Gracias por avisar!", "req_nolink": "Registramos tu pedido. Pronto actualizaremos este juego.", "req_fail": "No se pudo leer la Play Store ahora. Tu pedido quedó registrado.", "contact_title": "Contacto para negocios y publicidad", "contact_text": "¿Tienes una propuesta comercial o quieres anunciarte? Escríbenos:", "policies": "Políticas y condiciones", "privacy": "Privacidad", "cookies": "Cookies", "terms": "Términos", "contact": "Contacto", "rights": "Todos los derechos reservados.", "ads_note": "Publicidad servida por Monetag.", "close": "Cerrar", "share": "Compartir", "req_form_title": "Pedir actualización", "req_f_game": "Nombre del juego", "req_f_ver": "¿Qué versión pides?", "req_f_url": "URL de la Play Store (opcional)", "req_send": "Enviar reporte", "req_sent": "¡Reporte enviado! Lo revisaremos pronto.", "req_err": "No se pudo enviar. Intenta de nuevo.", "req_need": "Escribe el nombre del juego y la versión.", "req_bad_url": "La URL debe empezar con https://", "req_wait": "Espera un momento antes de enviar otro reporte.", "rate_title": "Valoración", "rate_tap": "Toca una estrella para puntuar", "rate_yours": "Tu voto", "votes_one": "voto", "votes_many": "votos", "src_play": "Play Store", "src_comm": "Comunidad", "play_rating": "Nota en Google Play"};
  function t(key,vars){
    var es=K[key]; if(es===undefined) return key;
    var out=s(es);
    if(vars) Object.keys(vars).forEach(function(k){ out=out.replace(new RegExp('\\{'+k+'\\}','g'),vars[k]); });
    return out;
  }
  function apply(root){
    root=root||document;
    var q=function(sel,fn){ Array.prototype.forEach.call(root.querySelectorAll(sel),fn); };
    q('[data-jd2]',function(e){ var v=t(e.getAttribute('data-jd2')); if(e.textContent!==v) e.textContent=v; });
    q('[data-jd2-title]',function(e){ var v=t(e.getAttribute('data-jd2-title')); e.setAttribute('title',v); e.setAttribute('aria-label',v); });
    q('[data-jd2-ph]',function(e){ e.setAttribute('placeholder',t(e.getAttribute('data-jd2-ph'))); });
  }

  var LOC={es:'es','zh-CN':'zh-CN',en:'en',pt:'pt-BR',de:'de',ru:'ru',ja:'ja',tr:'tr',hi:'hi',fr:'fr',id:'id',vi:'vi',th:'th-TH-u-ca-gregory'};
  function fmtDate(ts,long){
    var d=new Date(ts); if(isNaN(d)) return '';
    try{
      var o=(long==='card')?{day:'numeric',month:'short',year:'numeric'}:(long?{day:'numeric',month:'long',year:'numeric'}:{day:'2-digit',month:'short',year:'2-digit'});
      return new Intl.DateTimeFormat(LOC[lang()]||'es',o).format(d).replace(/\./g,'');
    }catch(e){ return d.toLocaleDateString(); }
  }
  function sameDay(a,b){ var x=new Date(a),y=new Date(b); return x.getFullYear()===y.getFullYear()&&x.getMonth()===y.getMonth()&&x.getDate()===y.getDate(); }

  /* ── traducción de la página completa (texto + placeholder/title) con el diccionario ── */
  var orig=new WeakMap(), touched=[];
  var SKIPSEL='.notranslate,[data-notranslate],[data-jd2],[translate="no"]';
  function okNode(n,skip){
    var p=n.parentNode; if(!p) return false;
    var tag=p.nodeName; if(tag==='SCRIPT'||tag==='STYLE'||tag==='NOSCRIPT'||tag==='TEXTAREA') return false;
    if(p.closest&&p.closest(SKIPSEL+(skip?','+skip:''))) return false;
    return true;
  }
  function doNode(n,skip){
    var cur=n.nodeValue, o=orig.get(n);
    if(o&&o.tr===cur) return;                     /* ya traducido por nosotros */
    var key=norm(cur); if(!key||!/[A-Za-zÁÉÍÓÚáéíóúñ¿¡]{2,}/.test(key)) return;
    if(!okNode(n,skip)) return;
    var v=DICT[lang()]&&DICT[lang()][key]; if(!v) return;
    var lead=cur.match(/^\s*/)[0], trail=cur.match(/\s*$/)[0], res=lead+v+trail;
    orig.set(n,{es:cur,tr:res}); touched.push(n); n.nodeValue=res;
  }
  function walkNodes(root,fn){
    if(root.nodeType===3){ fn(root); return; }
    if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11) return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
    while(w.nextNode()) fn(w.currentNode);
  }
  var ATTR=['placeholder','title','aria-label','alt'];
  function doAttrs(root,skip){
    if(!root.querySelectorAll) return;
    ATTR.forEach(function(a){
      Array.prototype.forEach.call(root.querySelectorAll('['+a+']'),function(e){
        if(e.closest&&e.closest(SKIPSEL+(skip?','+skip:''))) return;
        var cur=e.getAttribute(a), key=norm(cur), v=DICT[lang()]&&DICT[lang()][key];
        if(v&&v!==cur){ if(!e.__jdA) e.__jdA={}; if(!e.__jdA[a]) e.__jdA[a]=cur; e.setAttribute(a,v); }
      });
    });
  }
  function restore(){
    touched.forEach(function(n){ var o=orig.get(n); if(o&&n.parentNode) n.nodeValue=o.es; orig.delete(n); });
    touched=[];
    Array.prototype.forEach.call(document.querySelectorAll('*'),function(e){
      if(e.__jdA){ for(var a in e.__jdA) e.setAttribute(a,e.__jdA[a]); e.__jdA=null; }
    });
  }
  function autoDom(root,skip){
    if(lang()==='es') return;
    root=root||document.body;
    if(!ready()){ whenReady(function(){ autoDom(root,skip); }); return; }
    walkNodes(root,function(n){ doNode(n,skip); });
    doAttrs(root,skip);
  }
  /* Vigila contenido nuevo (juegos, comentarios, ficha…). Los cambios se procesan en el
     mismo ciclo, ANTES de pintar → no hay destello en español. */
  function watch(root,skip){
    if(typeof MutationObserver==='undefined') return;
    root=root||document.body;
    var obs=new MutationObserver(function(ms){
      if(lang()==='es'||!ready()) return;
      for(var i=0;i<ms.length;i++){
        var m=ms[i];
        if(m.type==='characterData'){ doNode(m.target,skip); }
        else{ for(var j=0;j<m.addedNodes.length;j++){ var a=m.addedNodes[j]; if(a.nodeType===1&&/^(SCRIPT|STYLE|LINK|IFRAME|IMG|SVG|CANVAS|VIDEO|META)$/i.test(a.nodeName)) continue; walkNodes(a,function(n){ doNode(n,skip); }); if(a.nodeType===1) doAttrs(a,skip); } }
      }
    });
    obs.observe(root,{childList:true,subtree:true,characterData:true});
    return obs;
  }

  /* El traductor del navegador (barra "Google Translate" de Chrome) NO debe actuar sobre una página que ya
     traducimos nosotros: dos traductores sobre el mismo texto se pisan, repintan sin parar y compiten con los anuncios. */
  function lockChrome(l){
    try{
      var h=document.documentElement, m=document.querySelector('meta[name="google"][data-jd]');
      var on=(l!=='es'&&DICT[l]&&Object.keys(DICT[l]).length>20);
      if(on){
        h.setAttribute('translate','no'); h.classList.add('notranslate');
        if(!m){ m=document.createElement('meta'); m.name='google'; m.content='notranslate'; m.setAttribute('data-jd','1'); document.head.appendChild(m); }
      }else{
        h.removeAttribute('translate'); h.classList.remove('notranslate'); if(m) m.remove();
      }
    }catch(e){}
  }
  /* Cambiar de idioma (selector manual): carga el diccionario y re-aplica */
  function use(l){
    if(window.__JD_FORCE_ES) l='es';
    if(SUP.indexOf(l)<0) l='es';
    try{ localStorage.setItem('selectedLang',l); }catch(e){}
    window.__JD_PRELANG=l;
    return load(l).then(function(){ restore(); lockChrome(l); try{ document.documentElement.lang=l; }catch(e){} });
  }
  function reveal(){ try{ if(window.__jdI18nOff) window.__jdI18nOff(); }catch(e){} }
  /* idioma activo desde el principio: cuando el diccionario llega se traduce todo y se muestra la página */
  (function boot(){
    var l=lang(); if(l==='es'){ reveal(); return; }
    load(l).then(function(){
      var go=function(){ lockChrome(l); try{ autoDom(document.body,window.__JD_SKIP||''); watch(document.body,window.__JD_SKIP||''); apply(document); }catch(e){} reveal(); };
      if(document.body) go(); else document.addEventListener('DOMContentLoaded',go);
    });
  })();

  window.JDI18N={ t:t, s:s, apply:apply, lang:lang, detect:detect, fmtDate:fmtDate, sameDay:sameDay, tr:tr, autoDom:autoDom, watch:watch, use:use, load:load, whenReady:whenReady, SUP:SUP, reveal:reveal };
  window.jdT=t; window.jdFmtDate=fmtDate;
})();
