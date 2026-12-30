
/* ═══════════ v2026.11.11 — fechas, formulario "Pedir actualización", idiomas ═══════════ */
var JD_BIZ_MAIL='business.joeldroidmods@gmail.com';
function _jdEsc2(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function updateBannerBasedOnFilter(){}      /* el inicio queda libre: sin banners */
function jdUpdateSummary(){}

/* Fecha completa en tarjetas: "11 de noviembre de 2026" */
function jdRefreshDates(){
  Array.prototype.forEach.call(document.querySelectorAll('.jd-date[data-ts]'),function(e){ e.textContent=window._jdDateTxt(Number(e.getAttribute('data-ts'))); });
  var d=document.getElementById('det-lastupd'); if(d&&d.dataset.ts) d.textContent=window._jdDateTxt(Number(d.dataset.ts));
}
function jdDetailExtras(game){
  try{
    var d=document.getElementById('det-lastupd');
    if(d){ if(game.timestamp>0){ d.dataset.ts=game.timestamp; d.textContent=window._jdDateTxt(game.timestamp);} else { d.dataset.ts=''; d.textContent='—'; } }
    JDI18N.apply(document.getElementById('det-newver'));
  }catch(e){}
}

/* ── Formulario: el usuario escribe qué juego/versión pide ── */
function jdOpenReqForm(){
  var g=(siteState.gamesList||[]).filter(function(x){return String(x.id)===String(currentDetailId);})[0]||{};
  var m=document.getElementById('jd-req-modal'); if(!m) return;
  document.getElementById('jd-req-game').value=g.name||'';
  document.getElementById('jd-req-ver').value='';
  document.getElementById('jd-req-url').value='';
  var st=document.getElementById('jd-req-status'); st.textContent=''; st.className='jd-req-st';
  document.getElementById('jd-req-send').disabled=false;
  m.style.display='flex'; document.body.style.overflow='hidden';
  try{ JDI18N.apply(m); }catch(e){}
}
function jdCloseReqForm(){ var m=document.getElementById('jd-req-modal'); if(m) m.style.display='none'; document.body.style.overflow=''; }
document.addEventListener('click',function(e){ var m=document.getElementById('jd-req-modal'); if(m&&e.target===m) jdCloseReqForm(); });
function jdSendReq(){
  var $=function(id){ return document.getElementById(id); };
  var name=$('jd-req-game').value.trim(), ver=$('jd-req-ver').value.trim(), url=$('jd-req-url').value.trim(), st=$('jd-req-status');
  var say=function(k,cls){ st.textContent=jdT(k); st.className='jd-req-st '+cls; };
  if(name.length<2||!ver){ say('req_need','err'); return; }
  if(url&&!/^https?:\/\/\S+$/i.test(url)){ say('req_bad_url','err'); return; }
  var last=0; try{ last=Number(localStorage.getItem('jd_req_last')||0); }catch(e){}
  if(Date.now()-last<60000){ say('req_wait','err'); return; }
  var btn=$('jd-req-send'); btn.disabled=true;
  var g=(siteState.gamesList||[]).filter(function(x){return String(x.id)===String(currentDetailId);})[0]||{};
  _jdEnsureSession().then(function(u){
    if(!u) throw {code:'no-session'};
    return _db.collection('comments').add({
      gameId:'__req__', kind:'req', gameName:name.slice(0,80), version:ver.slice(0,30), url:url.slice(0,300),
      fromGame:String(currentDetailId||''), siteVersion:String(g.ver||'').slice(0,30), name:'reporte', text:'reporte de actualización',
      uid:u.uid, ts:firebase.firestore.FieldValue.serverTimestamp()
    });
  }).then(function(){
    try{ localStorage.setItem('jd_req_last',String(Date.now())); }catch(e){}
    say('req_sent','ok'); setTimeout(jdCloseReqForm,1700);
  }).catch(function(e){ btn.disabled=false; say('req_err','err'); try{console.warn('[JD req]',e);}catch(_){} });
}

/* Idioma: textos nuevos + fechas se actualizan al cambiar de idioma */
(function(){
  var o=applyTranslations;
  applyTranslations=function(){
    var r=o.apply(this,arguments);
    try{ JDI18N.apply(); jdRefreshDates(); }catch(e){}
    return r;
  };
})();
document.addEventListener('DOMContentLoaded',function(){ try{ JDI18N.apply(); }catch(e){} });

/* ═══════════ GUARDIÁN DE IDIOMA v1 — sin bucles, con respaldo automático a Español ═══════════
   Causas corregidas:
   · Traducciones lentas de un idioma anterior llegaban tarde y pisaban el idioma nuevo (pt↔en).
     Ahora cada cambio de idioma tiene una "época": las respuestas viejas se descartan.
   · Los textos del panel (copyright, comunicado) se reescribían en español antes de traducir.
   Si aun así algo entra en bucle, el sitio vuelve solo a Español (idioma oficial). */
window.__JD_EP=window.__JD_EP||0;
(function(){
  var rawTr=trAPI;
  trAPI=function(text,cb){
    var ep=window.__JD_EP, lg=currentLang;
    return rawTr(text,function(out){ if(ep!==window.__JD_EP||lg!==currentLang) return; cb(out); });
  };
  var calls=[], tripped=false;
  function trip(why){
    if(tripped) return; tripped=true;
    try{ console.warn('[JD idioma] Bucle detectado ('+why+'). Se vuelve a Español.'); }catch(e){}
    try{ sessionStorage.setItem('jd_lang_lock','1'); localStorage.setItem('selectedLang','es'); }catch(e){}
    window.__JD_EP++;
    try{ _jdStopObserver(); }catch(e){}
    try{ guardObs.forEach(function(o){ o.disconnect(); }); }catch(e){}
    currentLang='es';
    try{ document.documentElement.lang='es'; }catch(e){}
    try{ applyUIChanges(); }catch(e){}
    try{ applyTranslations('es'); }catch(e){}
    try{ if(typeof renderGames==='function') renderGames(); }catch(e){}
    try{ if(currentDetailId){ var d=currentDetailId; currentDetailId=null; showDetail(d); } }catch(e){}
    try{ showToast('🌐 Idioma restablecido a Español'); }catch(e){}
    setTimeout(function(){ tripped=false; },15000);
  }
  var guardObs=[];
  var prev=applyTranslations;
  applyTranslations=function(l){
    if(tripped&&l!=='es') return;                       /* bloqueado mientras dura el respaldo a Español */
    if(l==='es'){ window.__JD_EP++; return prev.apply(this,arguments); }
    var now=Date.now(); calls.push(now); calls=calls.filter(function(t){return now-t<3000;});
    if(calls.length>14){ trip('demasiados cambios de idioma'); return; }
    window.__JD_EP++;
    return prev.apply(this,arguments);
  };
  /* Vigila los textos que antes parpadeaban */
  function watchEl(id){
    var el=document.getElementById(id); if(!el||typeof MutationObserver==='undefined') return;
    var hits=[];
    var o=new MutationObserver(function(){
      var n=Date.now(); hits.push(n); hits=hits.filter(function(t){return n-t<4000;});
      if(hits.length>16) trip('parpadeo en #'+id);
    });
    o.observe(el,{childList:true,characterData:true,subtree:true}); guardObs.push(o);
  }
  document.addEventListener('DOMContentLoaded',function(){ ['copyright-text-ui','copyright-text-det','ann-text-ui'].forEach(watchEl); });
  /* Elegir un idioma a mano levanta el bloqueo */
  var rawSel=selectLanguage;
  selectLanguage=function(){ try{ sessionStorage.removeItem('jd_lang_lock'); }catch(e){} tripped=false; return rawSel.apply(this,arguments); };
})();
/* Si el guardián ya actuó en esta sesión, la detección automática se omite */
try{ if(sessionStorage.getItem('jd_lang_lock')==='1'&&!localStorage.getItem('selectedLang')) localStorage.setItem('selectedLang','es'); }catch(e){}


