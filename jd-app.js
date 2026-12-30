
// ════════════════════════════════════════════════════════════════
// SISTEMA DE TEMAS DE FONDO — 12 temas, tiempo real, panel admin
// ════════════════════════════════════════════════════════════════
var _bgStyleEl=null;
var _bgActive='neon';

// ── Definición de todos los temas ────────────────────────────────
var BG_THEMES={
  neon:{
    label:'Figuras Neón',icon:'⬡',
    build:function(bg,N){
      var NEON=['#3b82f6','#06b6d4','#8b5cf6','#ec4899','#10b981','#f59e0b','#60a5fa','#a78bfa','#34d399','#f472b6','#38bdf8','#c084fc'];
      var SHAPES=['s-circle','s-square','s-tri','s-hex','s-diamond','s-ring'];
      var rules='';
      for(var i=0;i<N;i++){
        var sh=SHAPES[i%SHAPES.length],sz=24+Math.floor(Math.random()*42);
        var left=Math.floor(Math.random()*95),dur=(16+Math.random()*20).toFixed(1),delay=(-Math.random()*22).toFixed(1);
        var c=NEON[i%NEON.length];
        var d=document.createElement('div');d.className='bg-shape '+sh;bg.appendChild(d);
        rules+='.bg-shape:nth-child('+(i+1)+'){width:'+sz+'px;height:'+sz+'px;left:'+left+'%;border:1px solid '+c+';box-shadow:0 0 4px '+c+',0 0 8px '+c+'55;animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  snow:{
    label:'Nieve',icon:'❄️',
    build:function(bg,N){
      var rules='';
      for(var i=0;i<N*1.4;i++){
        var sz=3+Math.floor(Math.random()*7),left=Math.floor(Math.random()*98),dur=(8+Math.random()*14).toFixed(1),delay=(-Math.random()*14).toFixed(1);
        var d=document.createElement('div');d.className='bg-particle bg-snow';bg.appendChild(d);
        rules+='.bg-snow:nth-child('+(i+1)+'){width:'+sz+'px;height:'+sz+'px;left:'+left+'%;opacity:'+(0.5+Math.random()*0.5).toFixed(2)+';animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  christmas:{
    label:'Navidad',icon:'🎄',
    build:function(bg,N){
      var rules='';
      var svgs=[
        // arbol
        '<svg viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg"><polygon points="20,2 36,38 4,38" fill="#15803d"/><polygon points="20,10 32,30 8,30" fill="#16a34a"/><rect x="16" y="38" width="8" height="10" fill="#92400e"/><circle cx="20" cy="2" r="3" fill="#fbbf24"/></svg>',
        // bola navidad
        '<svg viewBox="0 0 30 35" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="0" width="6" height="6" rx="2" fill="#9ca3af"/><circle cx="15" cy="20" r="14" fill="#ef4444"/><ellipse cx="10" cy="14" rx="4" ry="2" fill="rgba(255,255,255,.3)"/></svg>',
        // estrella
        '<svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg"><polygon points="15,1 18.5,11 29,11 21,17.5 24,28 15,22 6,28 9,17.5 1,11 11.5,11" fill="#fbbf24"/></svg>',
        // copo de nieve
        '<svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg"><line x1="15" y1="2" x2="15" y2="28" stroke="white" stroke-width="2"/><line x1="2" y1="15" x2="28" y2="15" stroke="white" stroke-width="2"/><line x1="6" y1="6" x2="24" y2="24" stroke="white" stroke-width="2"/><line x1="24" y1="6" x2="6" y2="24" stroke="white" stroke-width="2"/></svg>'
      ];
      for(var i=0;i<N;i++){
        var sz=20+Math.floor(Math.random()*28),left=Math.floor(Math.random()*95),dur=(9+Math.random()*12).toFixed(1),delay=(-Math.random()*12).toFixed(1);
        var d=document.createElement('div');d.className='bg-particle bg-tree';
        d.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+left+'%';
        d.innerHTML=svgs[i%svgs.length];bg.appendChild(d);
        rules+='.bg-tree:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  newyear:{
    label:'Año Nuevo',icon:'🎆',
    build:function(bg,N){
      var CONF=['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#06b6d4','#fbbf24'];
      var rules='';
      // confeti
      for(var i=0;i<N*1.5;i++){
        var w=5+Math.floor(Math.random()*8),h=w*0.4+Math.floor(Math.random()*4);
        var left=Math.floor(Math.random()*98),dur=(5+Math.random()*8).toFixed(1),delay=(-Math.random()*10).toFixed(1);
        var c=CONF[i%CONF.length];
        var d=document.createElement('div');d.className='bg-particle bg-confetti';
        d.style.cssText='width:'+w+'px;height:'+h+'px;left:'+left+'%;background:'+c+';border-radius:2px';
        bg.appendChild(d);
        rules+='.bg-confetti:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      // estrellas
      for(var j=0;j<8;j++){
        var fw=document.createElement('div');fw.className='bg-particle bg-firework';
        var fLeft=5+Math.floor(Math.random()*90),fTop=10+Math.floor(Math.random()*60);
        var fc=CONF[j%CONF.length];
        fw.style.cssText='left:'+fLeft+'%;top:'+fTop+'%;width:40px;height:40px;';
        fw.innerHTML='<svg viewBox="0 0 40 40"><polygon points="20,1 24,14 38,14 27,22 31,36 20,28 9,36 13,22 2,14 16,14" fill="'+fc+'"/></svg>';
        bg.appendChild(fw);
        rules+='.bg-firework:nth-child('+(N*2+j+1)+'){animation-duration:'+(2+Math.random()*3).toFixed(1)+'s;animation-delay:'+(Math.random()*4).toFixed(1)+'s;}';
      }
      return rules;
    }
  },
  easter:{
    label:'Pascua',icon:'🐣',
    build:function(bg,N){
      var EGG_COLORS=[['#f87171','#fbbf24'],['#34d399','#60a5fa'],['#a78bfa','#f472b6'],['#fbbf24','#10b981'],['#60a5fa','#f87171']];
      var rules='';
      for(var i=0;i<N;i++){
        var sz=22+Math.floor(Math.random()*20),left=Math.floor(Math.random()*95),dur=(10+Math.random()*14).toFixed(1),delay=(-Math.random()*14).toFixed(1);
        var cols=EGG_COLORS[i%EGG_COLORS.length];
        var d=document.createElement('div');d.className='bg-particle bg-egg';
        d.style.cssText='width:'+sz+'px;height:'+(sz*1.3).toFixed(0)+'px;left:'+left+'%';
        d.innerHTML='<svg viewBox="0 0 40 52" xmlns="http://www.w3.org/2000/svg">'+
          '<ellipse cx="20" cy="28" rx="18" ry="22" fill="'+cols[0]+'"/>'+
          '<path d="M2,28 Q10,10 20,8 Q30,10 38,28" fill="'+cols[1]+'"/>'+
          '<ellipse cx="12" cy="20" rx="3" ry="4" fill="rgba(255,255,255,.3)"/></svg>';
        bg.appendChild(d);
        rules+='.bg-egg:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  peru:{
    label:'Fiestas Patrias Perú',icon:'🇵🇪',
    build:function(bg,N){
      var rules='';
      for(var i=0;i<N;i++){
        var sz=24+Math.floor(Math.random()*24),left=Math.floor(Math.random()*94),dur=(10+Math.random()*14).toFixed(1),delay=(-Math.random()*14).toFixed(1);
        var d=document.createElement('div');d.className='bg-particle bg-flag';
        d.style.cssText='width:'+sz+'px;height:'+(sz*0.65).toFixed(0)+'px;left:'+left+'%';
        d.innerHTML='<svg viewBox="0 0 45 30" xmlns="http://www.w3.org/2000/svg">'+
          // Palo
          '<line x1="2" y1="0" x2="2" y2="35" stroke="#92400e" stroke-width="2"/>'+
          // Franjas roja-blanca-roja
          '<rect x="3" y="0" width="14" height="30" fill="#dc2626"/>'+
          '<rect x="17" y="0" width="14" height="30" fill="white"/>'+
          '<rect x="31" y="0" width="14" height="30" fill="#dc2626"/>'+
          // Escudo simplificado
          '<ellipse cx="24" cy="15" rx="5" ry="6" fill="#16a34a"/>'+
          '<ellipse cx="24" cy="11" rx="2" ry="2" fill="#3b82f6"/>'+
          '</svg>';
        bg.appendChild(d);
        rules+='.bg-flag:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  valentine:{
    label:'San Valentín',icon:'❤️',
    build:function(bg,N){
      var HEARTS=['#ef4444','#f43f5e','#ec4899','#f87171','#fda4af'];
      var rules='';
      for(var i=0;i<N;i++){
        var sz=16+Math.floor(Math.random()*24),left=Math.floor(Math.random()*95),dur=(8+Math.random()*12).toFixed(1),delay=(-Math.random()*12).toFixed(1);
        var c=HEARTS[i%HEARTS.length];
        var d=document.createElement('div');d.className='bg-particle bg-heart';
        d.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+left+'%';
        d.innerHTML='<svg viewBox="0 0 30 28" xmlns="http://www.w3.org/2000/svg">'+
          '<path d="M15,26 L3,14 C-1,8 2,2 8,2 C11,2 13,4 15,6 C17,4 19,2 22,2 C28,2 31,8 27,14 Z" fill="'+c+'"/>'+
          '<ellipse cx="9" cy="9" rx="3" ry="2" fill="rgba(255,255,255,.35)"/></svg>';
        bg.appendChild(d);
        rules+='.bg-heart:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  halloween:{
    label:'Halloween',icon:'🎃',
    build:function(bg,N){
      var rules='';
      var svgs=[
        // Calabaza
        '<svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg"><path d="M18,4 L22,4 L22,8" fill="none" stroke="#15803d" stroke-width="2"/><ellipse cx="20" cy="22" rx="18" ry="14" fill="#ea580c"/><rect x="14" y="16" width="5" height="5" rx="1" fill="#1c1917"/><rect x="21" y="16" width="5" height="5" rx="1" fill="#1c1917"/><path d="M13,25 L17,23 L20,26 L23,23 L27,25" stroke="#1c1917" stroke-width="2" fill="none"/></svg>',
        // Fantasma
        '<svg viewBox="0 0 30 36" xmlns="http://www.w3.org/2000/svg"><path d="M2,36 L2,14 Q2,2 15,2 Q28,2 28,14 L28,36 Q23,30 20,36 Q17,30 15,36 Q12,30 10,36 Q7,30 4,36 Z" fill="rgba(255,255,255,.8)"/><circle cx="11" cy="16" r="3" fill="#1c1917"/><circle cx="19" cy="16" r="3" fill="#1c1917"/></svg>',
        // Murciélago
        '<svg viewBox="0 0 50 24" xmlns="http://www.w3.org/2000/svg"><path d="M25,12 Q18,2 2,6 Q10,10 12,16 Q18,14 25,12 Z" fill="#4c1d95"/><path d="M25,12 Q32,2 48,6 Q40,10 38,16 Q32,14 25,12 Z" fill="#4c1d95"/><circle cx="25" cy="14" r="5" fill="#4c1d95"/><circle cx="22" cy="12" r="1.5" fill="#fbbf24"/><circle cx="28" cy="12" r="1.5" fill="#fbbf24"/></svg>'
      ];
      for(var i=0;i<N;i++){
        var sz=22+Math.floor(Math.random()*22),left=Math.floor(Math.random()*94),dur=(9+Math.random()*13).toFixed(1),delay=(-Math.random()*13).toFixed(1);
        var d=document.createElement('div');d.className='bg-particle bg-leaf';
        d.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+left+'%';
        d.innerHTML=svgs[i%svgs.length];bg.appendChild(d);
        rules+='.bg-leaf:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  spring:{
    label:'Primavera',icon:'🌸',
    build:function(bg,N){
      var PETALS=[['#f9a8d4','#fbcfe8'],['#fde68a','#fef3c7'],['#a5f3fc','#cffafe'],['#c4b5fd','#ede9fe']];
      var rules='';
      for(var i=0;i<N;i++){
        var sz=18+Math.floor(Math.random()*20),left=Math.floor(Math.random()*95),dur=(10+Math.random()*14).toFixed(1),delay=(-Math.random()*14).toFixed(1);
        var cols=PETALS[i%PETALS.length];
        var d=document.createElement('div');d.className='bg-particle bg-flower';
        d.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+left+'%';
        d.innerHTML='<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">'+
          '<ellipse cx="20" cy="8" rx="6" ry="9" fill="'+cols[0]+'"/>'+
          '<ellipse cx="32" cy="20" rx="9" ry="6" fill="'+cols[0]+'"/>'+
          '<ellipse cx="20" cy="32" rx="6" ry="9" fill="'+cols[0]+'"/>'+
          '<ellipse cx="8" cy="20" rx="9" ry="6" fill="'+cols[0]+'"/>'+
          '<circle cx="20" cy="20" r="7" fill="'+cols[1]+'"/></svg>';
        bg.appendChild(d);
        rules+='.bg-flower:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  summer:{
    label:'Verano',icon:'🌊',
    build:function(bg,N){
      var BCOLORS=['rgba(96,165,250,.4)','rgba(6,182,212,.35)','rgba(167,243,208,.4)','rgba(255,255,255,.25)'];
      var rules='';
      for(var i=0;i<N;i++){
        var sz=20+Math.floor(Math.random()*40),left=Math.floor(Math.random()*95),dur=(10+Math.random()*16).toFixed(1),delay=(-Math.random()*16).toFixed(1);
        var c=BCOLORS[i%BCOLORS.length],bw=(sz*0.06).toFixed(1);
        var d=document.createElement('div');d.className='bg-particle bg-bubble';
        d.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+left+'%;border:'+bw+'px solid '+c+';background:'+c.replace('.4)','.08)').replace('.35)','.07)').replace('.25)','.05)')+';box-shadow:inset 0 0 '+(sz/4)+'px rgba(255,255,255,.2)';
        bg.appendChild(d);
        rules+='.bg-bubble:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  galaxy:{
    label:'Galaxia',icon:'🌌',
    build:function(bg,N){
      var COLS=['#f9fafb','#fbbf24','#60a5fa','#c4b5fd','#f9a8d4'];
      var rules='';
      for(var i=0;i<N*1.6;i++){
        var sz=2+Math.floor(Math.random()*6),left=Math.floor(Math.random()*98),dur=(12+Math.random()*20).toFixed(1),delay=(-Math.random()*20).toFixed(1);
        var c=COLS[i%COLS.length];
        var d=document.createElement('div');d.className='bg-particle bg-galastar';
        d.innerHTML='<svg viewBox="0 0 20 20"><polygon points="10,1 12.4,7.3 19,7.6 14,11.8 15.8,18.5 10,14.8 4.2,18.5 6,11.8 1,7.6 7.6,7.3" fill="'+c+'"/></svg>';
        d.style.cssText='width:'+(sz+10)+'px;height:'+(sz+10)+'px;left:'+left+'%';
        bg.appendChild(d);
        rules+='.bg-galastar:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  },
  autumn:{
    label:'Otoño',icon:'🍂',
    build:function(bg,N){
      var LEAF_COLS=['#dc2626','#ea580c','#d97706','#ca8a04','#b45309'];
      var rules='';
      for(var i=0;i<N;i++){
        var sz=18+Math.floor(Math.random()*20),left=Math.floor(Math.random()*95),dur=(8+Math.random()*12).toFixed(1),delay=(-Math.random()*12).toFixed(1);
        var c=LEAF_COLS[i%LEAF_COLS.length];
        var d=document.createElement('div');d.className='bg-particle bg-leaf';
        d.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+left+'%';
        d.innerHTML='<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">'+
          '<path d="M20,4 Q32,4 36,20 Q36,34 20,38 Q8,32 6,20 Q6,8 20,4 Z" fill="'+c+'"/>'+
          '<line x1="20" y1="38" x2="20" y2="8" stroke="'+c+'" stroke-width="1.5" opacity=".5"/>'+
          '<line x1="20" y1="20" x2="30" y2="14" stroke="'+c+'" stroke-width="1" opacity=".4"/>'+
          '<line x1="20" y1="26" x2="10" y2="20" stroke="'+c+'" stroke-width="1" opacity=".4"/></svg>';
        bg.appendChild(d);
        rules+='.bg-leaf:nth-child('+(i+1)+'){animation-duration:'+dur+'s;animation-delay:'+delay+'s;}';
      }
      return rules;
    }
  }
};

// ── Motor principal de fondos ─────────────────────────────────────
function applyLightColors(){
  var lc = siteState.lightColors || {};
  var s = document.documentElement.style;
  // Solo aplica si está en modo claro
  if(!document.body.classList.contains('light-mode')) return;
  if(lc.bg)           s.setProperty('--bg-color',    lc.bg);
  if(lc.card)         s.setProperty('--card-bg',     lc.card);
  if(lc.text)         s.setProperty('--text-main',   lc.text);
  if(lc.textSecondary)s.setProperty('--text-secondary', lc.textSecondary);
  if(lc.brand){
    var c = Object.values(colorPalette).find(function(p){return p.hex===lc.brand;});
    if(c) s.setProperty('--brand-color', lc.brand);
  }
}

function applyBgTheme(themeKey, _userPick){
  var bg=document.getElementById('animated-bg');if(!bg)return;
  /* Idempotente: si el mismo tema ya está pintado, no se reconstruye nada */
  if(!_userPick && themeKey && themeKey===_bgActive && bg.firstChild) return;
  // Limpiar elementos anteriores
  while(bg.firstChild)bg.removeChild(bg.firstChild);
  if(_bgStyleEl){_bgStyleEl.parentNode&&_bgStyleEl.parentNode.removeChild(_bgStyleEl);_bgStyleEl=null;}
  if(!themeKey||themeKey==='none') return;
  var theme=BG_THEMES[themeKey];
  if(!theme)theme=BG_THEMES.neon;
  _bgActive=themeKey;
  var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
  var N=isMobile?18:30;
  var rules=theme.build(bg,N);
  if(rules){
    _bgStyleEl=document.createElement('style');
    _bgStyleEl.textContent=rules;
    document.head.appendChild(_bgStyleEl);
  }
  // Guardar SOLO si el admin eligió un tema distinto (antes guardaba SIEMPRE →
  // cada snapshot de Firebase volvía a escribir la config → bucle infinito que
  // saturaba a todos los visitantes y consumía la cuota de Firestore).
  if(typeof siteState!=='undefined'){
    var _bgChanged = siteState.bgTheme!==themeKey;
    siteState.bgTheme=themeKey;
    if(_bgChanged && typeof saveSettings==='function')saveSettings();
  }
  // Actualizar UI del admin si está abierto
  _refreshBgThemeUI();
}

function _refreshBgThemeUI(){
  Object.keys(BG_THEMES).forEach(function(k){
    var btn=document.getElementById('bgt-btn-'+k);
    if(btn)btn.classList.toggle('bgt-active',k===_bgActive);
  });
  var noneBtn=document.getElementById('bgt-btn-none');
  if(noneBtn)noneBtn.classList.toggle('bgt-active',_bgActive==='none'||!_bgActive);
}

function jdOpenPolicies(section){
  var view = document.getElementById('policies-view');
  var main = document.getElementById('home-view');
  var detail = document.getElementById('detail-view');
  if(main) main.classList.add('hidden');
  if(detail) detail.classList.add('hidden');
  if(view) view.classList.remove('hidden');
  var blocks = document.querySelectorAll('#policies-view [data-policy-section]');
  blocks.forEach(function(block){
    block.style.display = '';
  });
  if(section){
    blocks.forEach(function(block){
      if(block.getAttribute('data-policy-section') !== section && section !== 'all'){
        block.style.display = 'none';
      }
    });
    var target = document.querySelector('#policies-view [data-policy-section="'+section+'"]');
    if(target && typeof target.scrollIntoView === 'function'){
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  }
}

function jdClosePolicies(){
  var view = document.getElementById('policies-view');
  var main = document.getElementById('home-view');
  if(view) view.classList.add('hidden');
  if(main) main.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
}

// applyBgTheme se llama desde DOMContentLoaded después de loadSettings()

// ════════════════════════════════════════════════════════════════
// SISTEMA DE TRADUCCIÓN PROFESIONAL FINAL
// • Diccionario local (UI instantánea, 10 idiomas completos)
// • MyMemory API para contenido dinámico (descripciones, anuncio,
//   advertencias, copyright, verificado, botones globales)
// • Caché RAM + localStorage (no repite llamadas)
// • Auto-detección idioma navegador al cargar
// • Retraduce cuando el admin cambia cualquier texto
// ════════════════════════════════════════════════════════════════

var currentLang='es';
// ── Programador no-invasivo: ejecuta trabajo pesado en tiempo libre ──
// Usa MessageChannel (microtask yield) como polyfill de rIC para Safari
var _jdIdle = (function(){
  if(typeof requestIdleCallback === 'function'){
    return function(fn){ requestIdleCallback(fn, { timeout: 2000 }); };
  }
  // Fallback: MessageChannel da un yield antes del siguiente frame
  var ch = new MessageChannel();
  var queue = [];
  ch.port1.onmessage = function(){ if(queue.length){ var fn=queue.shift(); try{fn();}catch(e){} } };
  return function(fn){ queue.push(fn); ch.port2.postMessage(0); };
})();

var _trMem={};var _trQ={};

var LANG_FLAGS={
  es:'https://flagcdn.com/w40/es.png',en:'https://flagcdn.com/w40/us.png',
  pt:'https://flagcdn.com/w40/br.png',de:'https://flagcdn.com/w40/de.png',
  ru:'https://flagcdn.com/w40/ru.png','zh-CN':'https://flagcdn.com/w40/cn.png',
  ja:'https://flagcdn.com/w40/jp.png',tr:'https://flagcdn.com/w40/tr.png',
  hi:'https://flagcdn.com/w40/in.png',fr:'https://flagcdn.com/w40/fr.png'
};

// ══════════════════════════════════════════════════════════════════
// 📖 DICCIONARIO JSON PROFESIONAL — JoelDroid Mods YT
// Cubre TODA la UI: home, detalle, botones, advertencias, comentarios.
// Para agregar un idioma nuevo: copiar el bloque 'en' y traducir valores.
// Claves = texto original en español. Valor = traducción al idioma destino.
// ══════════════════════════════════════════════════════════════════
var TR={
es:{
  'Todo':'Todo','Actualizados':'Actualizados','Popular':'Popular',
  'Buscar aplicaciones...':'Buscar aplicaciones...',
  'Tutorial Oficial':'Tutorial Oficial','Tutorial de Instalación':'Tutorial de Instalación',
  'Ver Tutorial':'Ver Tutorial','Guía Paso a Paso':'Guía Paso a Paso',
  'Sigue el video para instalar correctamente el mod':'Sigue el video para instalar correctamente el mod',
  'Atrás':'Atrás','Compartir':'Compartir',
  'Descargar Mod Apk':'Descargar Mod Apk','Versión':'Versión','Peso':'Peso',
  'Seguridad':'Seguridad','100% SEGURO':'100% SEGURO',
  'Información del Juego':'Información del Juego',
  'Características del Mod':'Características del Mod',
  'Advertencia importante':'Advertencia importante',
  '¡ADVERTENCIA IMPORTANTE!':'¡ADVERTENCIA IMPORTANTE!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.',
  'Enlaces Oficiales':'Enlaces Oficiales','También te puede gustar':'También te puede gustar',
  'HOME':'HOME','Regresar al panel principal.':'Regresar al panel principal.',
  'Juegos':'Juegos','Nuestra colección de mods premium.':'Nuestra colección de mods premium.',
  'Sobre Nosotros':'Sobre Nosotros','El equipo detrás de JoelDroid Mods.':'El equipo detrás de JoelDroid Mods.',
  'Políticas y Condiciones':'Políticas y Condiciones','Términos de uso y privacidad.':'Términos de uso y privacidad.',
  'Entrar':'Entrar','Cancelar':'Cancelar','Descargar APK':'Descargar APK',
  'Ver Juego':'Ver Juego','Descargar Mod':'Descargar Mod',
  'Descargar Mod 1':'Descargar Mod 1','Descargar Mod 2':'Descargar Mod 2',
  'Mediafire-Seguro':'Mediafire-Seguro','Verificado':'Verificado',
  'No hay más juegos disponibles.':'No hay más juegos disponibles.',
  'CALIFICA ESTA APP':'CALIFICA ESTA APP',
  'Comparte tu opinión con otros usuarios':'Comparte tu opinión con otros usuarios',
  'Valoración':'Valoración','Comentarios':'Comentarios',
  'Escribe un comentario...':'Escribe un comentario...',
  'Publicar':'Publicar','Sé el primero en comentar':'Sé el primero en comentar',
  'Share':'Compartir'
},
en:{
  'Todo':'All','Actualizados':'Updated','Popular':'Popular',
  'Buscar aplicaciones...':'Search apps...',
  'Tutorial Oficial':'Official Tutorial','Tutorial de Instalación':'Installation Tutorial',
  'Ver Tutorial':'Watch Tutorial','Guía Paso a Paso':'Step by Step Guide',
  'Sigue el video para instalar correctamente el mod':'Follow the video to install the mod correctly',
  'Atrás':'Back','Compartir':'Share',
  'Descargar Mod Apk':'Download Mod Apk','Versión':'Version','Peso':'Size',
  'Seguridad':'Security','100% SEGURO':'100% SAFE',
  'Información del Juego':'Game Information',
  'Características del Mod':'Mod Features',
  'Advertencia importante':'Important Warning',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ IMPORTANT WARNING!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'If the game has installation issues, make sure to uninstall any previous version from the Google Play Store to avoid conflicts.',
  'Enlaces Oficiales':'Official Links','También te puede gustar':'You may also like',
  'HOME':'HOME','Regresar al panel principal.':'Return to main panel.',
  'Juegos':'Games','Nuestra colección de mods premium.':'Our premium mod collection.',
  'Sobre Nosotros':'About Us','El equipo detrás de JoelDroid Mods.':'The team behind JoelDroid Mods.',
  'Políticas y Condiciones':'Policies & Terms','Términos de uso y privacidad.':'Terms of use and privacy.',
  'Entrar':'Login','Cancelar':'Cancel','Descargar APK':'Download APK',
  'Ver Juego':'View Game','Descargar Mod':'Download Mod',
  'Descargar Mod 1':'Download Mod 1','Descargar Mod 2':'Download Mod 2',
  'Mediafire-Seguro':'Mediafire-Safe','Verificado':'Verified',
  'No hay más juegos disponibles.':'No more games available.',
  'CALIFICA ESTA APP':'RATE THIS APP',
  'Comparte tu opinión con otros usuarios':'Share your opinion with other users',
  'Valoración':'Rating','Comentarios':'Comments',
  'Escribe un comentario...':'Write a comment...',
  'Publicar':'Post','Sé el primero en comentar':'Be the first to comment',
  'Share':'Share'
},
pt:{
  'Todo':'Tudo','Actualizados':'Atualizados','Popular':'Popular',
  'Buscar aplicaciones...':'Buscar aplicativos...',
  'Tutorial Oficial':'Tutorial Oficial','Tutorial de Instalación':'Tutorial de Instalação',
  'Ver Tutorial':'Ver Tutorial','Guía Paso a Paso':'Guia Passo a Passo',
  'Sigue el video para instalar correctamente el mod':'Siga o vídeo para instalar o mod corretamente',
  'Atrás':'Voltar','Compartir':'Compartilhar',
  'Descargar Mod Apk':'Baixar Mod Apk','Versión':'Versão','Peso':'Tamanho',
  'Seguridad':'Segurança','100% SEGURO':'100% SEGURO',
  'Información del Juego':'Informações do Jogo',
  'Características del Mod':'Recursos do Mod',
  'Advertencia importante':'Aviso importante',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ AVISO IMPORTANTE!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'Se o jogo tiver problemas de instalação, desinstale versões anteriores da Google Play Store para evitar conflitos.',
  'Enlaces Oficiales':'Links Oficiais','También te puede gustar':'Você também pode gostar',
  'HOME':'INÍCIO','Regresar al panel principal.':'Voltar ao painel principal.',
  'Juegos':'Jogos','Nuestra colección de mods premium.':'Nossa coleção de mods premium.',
  'Sobre Nosotros':'Sobre Nós','El equipo detrás de JoelDroid Mods.':'A equipe por trás do JoelDroid Mods.',
  'Políticas y Condiciones':'Políticas e Termos','Términos de uso y privacidad.':'Termos de uso e privacidade.',
  'Entrar':'Entrar','Cancelar':'Cancelar','Descargar APK':'Baixar APK',
  'Ver Juego':'Ver Jogo','Descargar Mod':'Baixar Mod',
  'Descargar Mod 1':'Baixar Mod 1','Descargar Mod 2':'Baixar Mod 2',
  'Mediafire-Seguro':'Mediafire-Seguro','Verificado':'Verificado',
  'No hay más juegos disponibles.':'Não há mais jogos.',
  'CALIFICA ESTA APP':'AVALIE ESTE APP',
  'Comparte tu opinión con otros usuarios':'Compartilhe sua opinião com outros usuários',
  'Valoración':'Avaliação','Comentarios':'Comentários',
  'Escribe un comentario...':'Escreva um comentário...',
  'Publicar':'Publicar','Sé el primero en comentar':'Seja o primeiro a comentar',
  'Share':'Compartilhar'
},
de:{
  'Todo':'Alle','Actualizados':'Aktualisiert','Popular':'Beliebt',
  'Buscar aplicaciones...':'Apps suchen...',
  'Tutorial Oficial':'Offizielles Tutorial','Tutorial de Instalación':'Installations-Tutorial',
  'Ver Tutorial':'Tutorial ansehen','Guía Paso a Paso':'Schritt-für-Schritt-Anleitung',
  'Sigue el video para instalar correctamente el mod':'Folge dem Video zur korrekten Mod-Installation',
  'Atrás':'Zurück','Compartir':'Teilen',
  'Descargar Mod Apk':'Mod Apk herunterladen','Versión':'Version','Peso':'Größe',
  'Seguridad':'Sicherheit','100% SEGURO':'100% SICHER',
  'Información del Juego':'Spielinformationen',
  'Características del Mod':'Mod-Funktionen',
  'Advertencia importante':'Wichtiger Hinweis',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ WICHTIGER HINWEIS!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'Bei Installationsproblemen, deinstalliere vorherige Versionen aus dem Google Play Store.',
  'Enlaces Oficiales':'Offizielle Links','También te puede gustar':'Das könnte dir gefallen',
  'HOME':'START','Regresar al panel principal.':'Zur Hauptseite zurück.',
  'Juegos':'Spiele','Nuestra colección de mods premium.':'Unsere Premium-Mod-Sammlung.',
  'Sobre Nosotros':'Über uns','El equipo detrás de JoelDroid Mods.':'Das Team hinter JoelDroid Mods.',
  'Políticas y Condiciones':'Richtlinien & Bedingungen','Términos de uso y privacidad.':'Nutzungsbedingungen & Datenschutz.',
  'Entrar':'Einloggen','Cancelar':'Abbrechen','Descargar APK':'APK Herunterladen',
  'Ver Juego':'Spiel ansehen','Descargar Mod':'Mod herunterladen',
  'Descargar Mod 1':'Mod 1 herunterladen','Descargar Mod 2':'Mod 2 herunterladen',
  'Mediafire-Seguro':'Mediafire-Sicher','Verificado':'Verifiziert',
  'No hay más juegos disponibles.':'Keine weiteren Spiele.',
  'CALIFICA ESTA APP':'APP BEWERTEN',
  'Comparte tu opinión con otros usuarios':'Teile deine Meinung mit anderen Nutzern',
  'Valoración':'Bewertung','Comentarios':'Kommentare',
  'Escribe un comentario...':'Kommentar schreiben...',
  'Publicar':'Veröffentlichen','Sé el primero en comentar':'Sei der Erste, der kommentiert',
  'Share':'Teilen'
},
ru:{
  'Todo':'Все','Actualizados':'Обновлённые','Popular':'Популярные',
  'Buscar aplicaciones...':'Поиск приложений...',
  'Tutorial Oficial':'Официальный туториал','Tutorial de Instalación':'Руководство по установке',
  'Ver Tutorial':'Смотреть туториал','Guía Paso a Paso':'Пошаговая инструкция',
  'Sigue el video para instalar correctamente el mod':'Следуйте видео для правильной установки мода',
  'Atrás':'Назад','Compartir':'Поделиться',
  'Descargar Mod Apk':'Скачать Mod Apk','Versión':'Версия','Peso':'Размер',
  'Seguridad':'Безопасность','100% SEGURO':'100% БЕЗОПАСНО',
  'Información del Juego':'Информация об игре',
  'Características del Mod':'Возможности мода',
  'Advertencia importante':'Важное предупреждение',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ ВАЖНОЕ ПРЕДУПРЕЖДЕНИЕ!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'При проблемах с установкой удалите предыдущие версии из Google Play Store.',
  'Enlaces Oficiales':'Официальные ссылки','También te puede gustar':'Вам также понравится',
  'HOME':'ГЛАВНАЯ','Regresar al panel principal.':'Вернуться на главную.',
  'Juegos':'Игры','Nuestra colección de mods premium.':'Коллекция премиум-модов.',
  'Sobre Nosotros':'О нас','El equipo detrás de JoelDroid Mods.':'Команда JoelDroid Mods.',
  'Políticas y Condiciones':'Политика и условия','Términos de uso y privacidad.':'Условия использования и конфиденциальность.',
  'Entrar':'Войти','Cancelar':'Отмена','Descargar APK':'Скачать APK',
  'Ver Juego':'Смотреть игру','Descargar Mod':'Скачать Mod',
  'Descargar Mod 1':'Скачать Mod 1','Descargar Mod 2':'Скачать Mod 2',
  'Mediafire-Seguro':'Mediafire-Безопасно','Verificado':'Проверено',
  'No hay más juegos disponibles.':'Нет больше игр.',
  'CALIFICA ESTA APP':'ОЦЕНИТЕ ПРИЛОЖЕНИЕ',
  'Comparte tu opinión con otros usuarios':'Поделитесь мнением с другими пользователями',
  'Valoración':'Рейтинг','Comentarios':'Комментарии',
  'Escribe un comentario...':'Написать комментарий...',
  'Publicar':'Опубликовать','Sé el primero en comentar':'Будьте первым, кто прокомментирует',
  'Share':'Поделиться'
},
'zh-CN':{
  'Todo':'全部','Actualizados':'已更新','Popular':'热门',
  'Buscar aplicaciones...':'搜索应用...',
  'Tutorial Oficial':'官方教程','Tutorial de Instalación':'安装教程',
  'Ver Tutorial':'观看教程','Guía Paso a Paso':'步骤指南',
  'Sigue el video para instalar correctamente el mod':'按视频正确安装Mod',
  'Atrás':'返回','Compartir':'分享',
  'Descargar Mod Apk':'下载 Mod Apk','Versión':'版本','Peso':'大小',
  'Seguridad':'安全性','100% SEGURO':'100% 安全',
  'Información del Juego':'游戏信息',
  'Características del Mod':'MOD特性',
  'Advertencia importante':'重要警告',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ 重要警告！',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'如遇安装问题，请先从Google Play商店卸载旧版本以避免冲突。',
  'Enlaces Oficiales':'官方链接','También te puede gustar':'您可能还喜欢',
  'HOME':'主页','Regresar al panel principal.':'返回主面板。',
  'Juegos':'游戏','Nuestra colección de mods premium.':'高级MOD合集。',
  'Sobre Nosotros':'关于我们','El equipo detrás de JoelDroid Mods.':'JoelDroid Mods团队。',
  'Políticas y Condiciones':'政策和条款','Términos de uso y privacidad.':'使用条款和隐私。',
  'Entrar':'登录','Cancelar':'取消','Descargar APK':'下载 APK',
  'Ver Juego':'查看游戏','Descargar Mod':'下载Mod',
  'Descargar Mod 1':'下载 Mod 1','Descargar Mod 2':'下载 Mod 2',
  'Mediafire-Seguro':'Mediafire-安全','Verificado':'已验证',
  'No hay más juegos disponibles.':'没有更多游戏。',
  'CALIFICA ESTA APP':'评价此应用',
  'Comparte tu opinión con otros usuarios':'与其他用户分享您的意见',
  'Valoración':'评分','Comentarios':'评论',
  'Escribe un comentario...':'写评论...',
  'Publicar':'发布','Sé el primero en comentar':'成为第一个评论的人',
  'Share':'分享'
},
ja:{
  'Todo':'すべて','Actualizados':'更新済み','Popular':'人気',
  'Buscar aplicaciones...':'アプリを検索...',
  'Tutorial Oficial':'公式チュートリアル','Tutorial de Instalación':'インストールガイド',
  'Ver Tutorial':'チュートリアルを見る','Guía Paso a Paso':'ステップガイド',
  'Sigue el video para instalar correctamente el mod':'動画に従ってModを正しくインストール',
  'Atrás':'戻る','Compartir':'共有',
  'Descargar Mod Apk':'Mod Apkをダウンロード','Versión':'バージョン','Peso':'サイズ',
  'Seguridad':'セキュリティ','100% SEGURO':'100% 安全',
  'Información del Juego':'ゲーム情報',
  'Características del Mod':'MOD機能',
  'Advertencia importante':'重要な警告',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ 重要な警告！',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'インストールに問題がある場合は、Google PlayストアからAPKの旧バージョンをアンインストールしてください。',
  'Enlaces Oficiales':'公式リンク','También te puede gustar':'おすすめ',
  'HOME':'ホーム','Regresar al panel principal.':'メインパネルへ戻る。',
  'Juegos':'ゲーム','Nuestra colección de mods premium.':'プレミアムMODコレクション。',
  'Sobre Nosotros':'私たちについて','El equipo detrás de JoelDroid Mods.':'JoelDroid Modsチーム。',
  'Políticas y Condiciones':'ポリシーと条件','Términos de uso y privacidad.':'利用規約とプライバシー。',
  'Entrar':'ログイン','Cancelar':'キャンセル','Descargar APK':'APKをダウンロード',
  'Ver Juego':'ゲームを見る','Descargar Mod':'Modをダウンロード',
  'Descargar Mod 1':'Mod 1をダウンロード','Descargar Mod 2':'Mod 2をダウンロード',
  'Mediafire-Seguro':'Mediafire-安全','Verificado':'認証済み',
  'No hay más juegos disponibles.':'ゲームなし。',
  'CALIFICA ESTA APP':'このアプリを評価',
  'Comparte tu opinión con otros usuarios':'他のユーザーと意見を共有',
  'Valoración':'評価','Comentarios':'コメント',
  'Escribe un comentario...':'コメントを書く...',
  'Publicar':'投稿','Sé el primero en comentar':'最初のコメントを書く',
  'Share':'共有'
},
tr:{
  'Todo':'Tümü','Actualizados':'Güncellenenler','Popular':'Popüler',
  'Buscar aplicaciones...':'Uygulama ara...',
  'Tutorial Oficial':'Resmi Eğitim','Tutorial de Instalación':'Kurulum Rehberi',
  'Ver Tutorial':'Eğitimi İzle','Guía Paso a Paso':'Adım Adım Rehber',
  'Sigue el video para instalar correctamente el mod':'Modu doğru yüklemek için videoyu izle',
  'Atrás':'Geri','Compartir':'Paylaş',
  'Descargar Mod Apk':'Mod Apk İndir','Versión':'Sürüm','Peso':'Boyut',
  'Seguridad':'Güvenlik','100% SEGURO':'%100 GÜVENLİ',
  'Información del Juego':'Oyun Bilgisi',
  'Características del Mod':'Mod Özellikleri',
  'Advertencia importante':'Önemli Uyarı',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ ÖNEMLİ UYARI!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'Kurulum sorunlarında Google Play Store önceki sürümünü kaldırın.',
  'Enlaces Oficiales':'Resmi Bağlantılar','También te puede gustar':'Bunları da beğenebilirsin',
  'HOME':'ANA SAYFA','Regresar al panel principal.':'Ana panele dön.',
  'Juegos':'Oyunlar','Nuestra colección de mods premium.':'Premium mod koleksiyonumuz.',
  'Sobre Nosotros':'Hakkımızda','El equipo detrás de JoelDroid Mods.':'JoelDroid Mods ekibi.',
  'Políticas y Condiciones':'Politika ve Koşullar','Términos de uso y privacidad.':'Kullanım şartları ve gizlilik.',
  'Entrar':'Giriş','Cancelar':'İptal','Descargar APK':'APK İndir',
  'Ver Juego':'Oyunu Gör','Descargar Mod':'Mod İndir',
  'Descargar Mod 1':'Mod 1 İndir','Descargar Mod 2':'Mod 2 İndir',
  'Mediafire-Seguro':'Mediafire-Güvenli','Verificado':'Doğrulandı',
  'No hay más juegos disponibles.':'Daha fazla oyun yok.',
  'CALIFICA ESTA APP':'UYGULAMAYI DEĞERLENDIR',
  'Comparte tu opinión con otros usuarios':'Görüşünü diğer kullanıcılarla paylaş',
  'Valoración':'Değerlendirme','Comentarios':'Yorumlar',
  'Escribe un comentario...':'Yorum yaz...',
  'Publicar':'Yayınla','Sé el primero en comentar':'İlk yorum yapan sen ol',
  'Share':'Paylaş'
},
hi:{
  'Todo':'सभी','Actualizados':'अपडेटेड','Popular':'लोकप्रिय',
  'Buscar aplicaciones...':'ऐप खोजें...',
  'Tutorial Oficial':'आधिकारिक ट्यूटोरियल','Tutorial de Instalación':'इंस्टॉलेशन गाइड',
  'Ver Tutorial':'ट्यूटोरियल देखें','Guía Paso a Paso':'चरण-दर-चरण गाइड',
  'Sigue el video para instalar correctamente el mod':'Mod सही तरीके से इंस्टॉल करने के लिए वीडियो देखें',
  'Atrás':'वापस','Compartir':'साझा करें',
  'Descargar Mod Apk':'Mod Apk डाउनलोड करें','Versión':'संस्करण','Peso':'आकार',
  'Seguridad':'सुरक्षा','100% SEGURO':'100% सुरक्षित',
  'Información del Juego':'गेम जानकारी',
  'Características del Mod':'Mod विशेषताएँ',
  'Advertencia importante':'महत्वपूर्ण चेतावनी',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ महत्वपूर्ण चेतावनी!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'इंस्टॉलेशन समस्याओं के लिए Google Play Store से पुराना संस्करण अनइंस्टॉल करें।',
  'Enlaces Oficiales':'आधिकारिक लिंक','También te puede gustar':'आपको यह भी पसंद आ सकता है',
  'HOME':'होम','Regresar al panel principal.':'मुख्य पैनल पर वापस।',
  'Juegos':'गेम्स','Nuestra colección de mods premium.':'प्रीमियम मॉड संग्रह।',
  'Sobre Nosotros':'हमारे बारे में','El equipo detrás de JoelDroid Mods.':'JoelDroid Mods टीम।',
  'Políticas y Condiciones':'नीतियां और शर्तें','Términos de uso y privacidad.':'उपयोग की शर्तें और गोपनीयता।',
  'Entrar':'प्रवेश करें','Cancelar':'रद्द करें','Descargar APK':'APK डाउनलोड करें',
  'Ver Juego':'गेम देखें','Descargar Mod':'Mod डाउनलोड करें',
  'Descargar Mod 1':'Mod 1 डाउनलोड करें','Descargar Mod 2':'Mod 2 डाउनलोड करें',
  'Mediafire-Seguro':'Mediafire-सुरक्षित','Verificado':'सत्यापित',
  'No hay más juegos disponibles.':'कोई और गेम नहीं।',
  'CALIFICA ESTA APP':'इस ऐप को रेट करें',
  'Comparte tu opinión con otros usuarios':'अन्य उपयोगकर्ताओं के साथ अपनी राय साझा करें',
  'Valoración':'रेटिंग','Comentarios':'टिप्पणियाँ',
  'Escribe un comentario...':'टिप्पणी लिखें...',
  'Publicar':'प्रकाशित करें','Sé el primero en comentar':'पहले टिप्पणी करने वाले बनें',
  'Share':'साझा करें'
},
fr:{
  'Todo':'Tout','Actualizados':'Mis à jour','Popular':'Populaire',
  'Buscar aplicaciones...':'Rechercher des apps...',
  'Tutorial Oficial':'Tutoriel Officiel','Tutorial de Instalación':'Tutoriel d\'Installation',
  'Ver Tutorial':'Voir le Tutoriel','Guía Paso a Paso':'Guide Pas à Pas',
  'Sigue el video para instalar correctamente el mod':'Suivez la vidéo pour installer le mod correctement',
  'Atrás':'Retour','Compartir':'Partager',
  'Descargar Mod Apk':'Télécharger Mod Apk','Versión':'Version','Peso':'Taille',
  'Seguridad':'Sécurité','100% SEGURO':'100% SÛR',
  'Información del Juego':'Informations sur le Jeu',
  'Características del Mod':'Fonctionnalités du Mod',
  'Advertencia importante':'Avertissement important',
  '¡ADVERTENCIA IMPORTANTE!':'⚠ AVERTISSEMENT IMPORTANT!',
  'Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.':'En cas de problème d\'installation, désinstallez les versions précédentes du Google Play Store pour éviter les conflits.',
  'Enlaces Oficiales':'Liens Officiels','También te puede gustar':'Vous aimerez aussi',
  'HOME':'ACCUEIL','Regresar al panel principal.':'Retour au panneau principal.',
  'Juegos':'Jeux','Nuestra colección de mods premium.':'Notre collection de mods premium.',
  'Sobre Nosotros':'À propos','El equipo detrás de JoelDroid Mods.':'L\'équipe derrière JoelDroid Mods.',
  'Políticas y Condiciones':'Politiques et Conditions','Términos de uso y privacidad.':'Conditions d\'utilisation et confidentialité.',
  'Entrar':'Entrer','Cancelar':'Annuler','Descargar APK':'Télécharger APK',
  'Ver Juego':'Voir le Jeu','Descargar Mod':'Télécharger Mod',
  'Descargar Mod 1':'Télécharger Mod 1','Descargar Mod 2':'Télécharger Mod 2',
  'Mediafire-Seguro':'Mediafire-Sûr','Verificado':'Vérifié',
  'No hay más juegos disponibles.':'Aucun autre jeu.',
  'CALIFICA ESTA APP':'ÉVALUER CETTE APP',
  'Comparte tu opinión con otros usuarios':'Partagez votre avis avec d\'autres utilisateurs',
  'Valoración':'Évaluation','Comentarios':'Commentaires',
  'Escribe un comentario...':'Écrire un commentaire...',
  'Publicar':'Publier','Sé el primero en comentar':'Soyez le premier à commenter',
  'Share':'Partager'
}
};

// ── Traducción instantánea por clave de diccionario ───────────────
function tStr(es){
  if(currentLang==='es') return es;
  var d=TR[currentLang];
  return(d&&d[es]!==undefined)?d[es]:es;
}
// Alias para i18n keys heredados
function t(key){
  var MAP={
    home_download_btn:'Descargar APK',download_mod_btn:'Descargar Mod Apk',
    rec_visit_btn:'Ver Juego',rec_download_btn:'Descargar Mod',
    safe_label:'Mediafire-Seguro',verification_text:'Verificado',
    download_btn1:'Descargar Mod 1',download_btn2:'Descargar Mod 2',
    filter_all:'Todo',filter_updated:'Actualizados',filter_popular:'Popular',
    back_btn:'Atrás',banner_title:null,banner_subtitle:null,ann_text:null
  };
  var es=MAP[key];
  if(es===null||es===undefined) return key;
  return tStr(es);
}

// ── MyMemory API: contenido dinamico con fallback robusto ───────────
// Si la API falla (limite excedido, sin conexion), muestra el texto
// ORIGINAL de Firebase. NUNCA muestra mensajes de error de la API.
function _ck(lang,txt){return lang+'|'+txt.slice(0,110);}
function trAPI(text,cb){
  if(!text||!text.trim()||currentLang==='es'){cb(text);return;}
  if(window.JDI18N){ JDI18N.tr(text,cb); return; }
  // Diccionario local de terminos clave — funciona sin API
  var _localDict={
    en:{'Descargar':'Download','Descarga':'Download','Versión':'Version',
        'Peso':'Size','Seguridad':'Security','Verificado':'Verified',
        'Actualizados':'Updated','Popular':'Popular','Todo':'All',
        'Requisitos':'Requirements','Características':'Features',
        'Gratis':'Free','Mod':'Mod','Juego':'Game'},
    pt:{'Descargar':'Baixar','Descarga':'Download','Versión':'Versão',
        'Peso':'Tamanho','Seguridad':'Segurança','Verificado':'Verificado',
        'Actualizados':'Atualizados','Todo':'Tudo','Gratis':'Grátis'},
    de:{'Descargar':'Herunterladen','Descarga':'Download','Versión':'Version',
        'Peso':'Größe','Seguridad':'Sicherheit','Verificado':'Verifiziert',
        'Actualizados':'Aktualisiert','Todo':'Alle','Gratis':'Kostenlos'},
    ru:{'Descargar':'Скачать','Descarga':'Скачать','Versión':'Версия',
        'Peso':'Размер','Seguridad':'Безопасность','Verificado':'Проверено',
        'Actualizados':'Обновлено','Todo':'Все','Gratis':'Бесплатно'},
    fr:{'Descargar':'Télécharger','Descarga':'Télécharger','Versión':'Version',
        'Peso':'Taille','Seguridad':'Sécurité','Verificado':'Vérifié',
        'Actualizados':'Mis à jour','Todo':'Tout','Gratis':'Gratuit'}
  };
  var ck=_ck(currentLang,text);
  // 1) Cache en memoria
  if(_trMem[ck]){cb(_trMem[ck]);return;}
  // 2) Cache en localStorage
  try{var s=localStorage.getItem('_t_'+ck);if(s&&s!=='NULL'&&s.indexOf('MYMEMORY')<0){_trMem[ck]=s;cb(s);return;}}catch(e){}
  // 3) Deduplicar peticiones en vuelo
  if(_trQ[ck]){_trQ[ck].push(cb);return;}
  _trQ[ck]=[cb];
  var lc={'zh-CN':'zh'}; var lk=lc[currentLang]||currentLang;
  // Timeout de seguridad: si la API tarda mas de 4s, usar texto original
  var _done=false;
  var _fallbackTimer=setTimeout(function(){
    if(_done)return; _done=true;
    (_trQ[ck]||[]).forEach(function(f){f(text);});delete _trQ[ck];
  },4000);
  fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair=es|'+lk)
    .then(function(r){return r.json();})
    .then(function(d){
      if(_done)return; _done=true; clearTimeout(_fallbackTimer);
      var tr=text; // default: texto original (NUNCA mensaje de error)
      if(d&&d.responseData&&d.responseData.translatedText){
        var t2=d.responseData.translatedText;
        // Rechazar respuestas que son mensajes de error de MyMemory
        var isErr=(t2==='NULL'||t2.indexOf('MYMEMORY')>=0||t2.indexOf('QUERY LENGTH')>=0||t2.indexOf('PLEASE')>=0||t2.length<1);
        if(!isErr) tr=t2;
      }
      _trMem[ck]=tr;
      try{localStorage.setItem('_t_'+ck,tr);}catch(e){}
      (_trQ[ck]||[]).forEach(function(f){f(tr);});delete _trQ[ck];
    })
    .catch(function(){
      if(_done)return; _done=true; clearTimeout(_fallbackTimer);
      // Error de red → texto original, sin mensajes de error visibles
      (_trQ[ck]||[]).forEach(function(f){f(text);});delete _trQ[ck];
    });
}
// Helper: traduce un elemento por ID y actualiza innerText
function trEl(id,text){
  if(!text) return;
  var el=document.getElementById(id); if(!el) return;
  el.innerText=text;
  trAPI(text,function(tr){var e=document.getElementById(id);if(e)e.innerText=tr;});
}

// ── Detectar idioma del navegador/dispositivo ─────────────────────
function detectBrowserLanguage(){
  // Revisar todos los idiomas preferidos del navegador/dispositivo
  var langs=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||navigator.userLanguage||'es'];
  var supported=['es','en','pt','de','ru','zh-CN','ja','tr','hi','fr'];
  for(var li=0;li<langs.length;li++){
    var bl=(langs[li]||'').toLowerCase();
    if(bl.startsWith('zh'))return'zh-CN';
    for(var i=0;i<supported.length;i++){
      if(bl.startsWith(supported[i].toLowerCase().split('-')[0]))return supported[i];
    }
  }
  return'es';
}

// ── Mapa key → español para data-i18n heredados ───────────────────
var LANG_FLAGS_KEYS={search_placeholder:'Buscar aplicaciones...',
  filter_all:'Todo',filter_updated:'Actualizados',filter_popular:'Popular',
  video_title:'Tutorial Oficial',install_tutorial_title:'Tutorial de Instalación',
  install_play_label:'Ver Tutorial',install_step_label:'Guía Paso a Paso',
  install_step_desc:'Sigue el video para instalar correctamente el mod',
  back_btn:'Atrás',download_mod_btn:'Descargar Mod Apk',
  label_version:'Versión',label_size:'Peso',label_security:'Seguridad',label_safe:'100% SEGURO',
  game_info_title:'Información del Juego',mod_features_title:'Características del Mod',
  warning_title:'Advertencia importante',official_links:'Enlaces Oficiales',
  recommended_title:'También te puede gustar',
  nav_home:'HOME',nav_home_desc:'Regresar al panel principal.',
  nav_games:'Juegos',nav_games_desc:'Nuestra colección de mods premium.',
  nav_about:'Sobre Nosotros',nav_about_desc:'El equipo detrás de JoelDroid Mods.',
  nav_policies:'Políticas y Condiciones',nav_policies_desc:'Términos de uso y privacidad.',
  login_btn:'Entrar',cancel_btn:'Cancelar',home_download_btn:'Descargar APK',
  rec_visit_btn:'Ver Juego',rec_download_btn:'Descargar Mod',
  safe_label:'Mediafire-Seguro',verification_text:'Verificado'
};

// ── applyTranslations: Sistema profesional — diccionario + API fallback ──
// PARTE CRÍTICA (síncrona, <1ms): idioma + visibilidad + filtros visibles
// PARTE DIFERIDA (idle): querySelectorAll pesados, trAPI calls a la red
function applyTranslations(lang){
  currentLang = lang;
  localStorage.setItem('selectedLang', lang);
  // Restaurar visibilidad si fue ocultada por el script pre-lang del <head>
  if(document.documentElement.style.visibility === 'hidden'){
    document.documentElement.style.visibility = '';
  }

  // ── CRÍTICO INMEDIATO: solo los elementos visibles above-the-fold ──
  // Filtros (siempre visibles)
  var chips = {all:'Todo', updated:'Actualizados', popular:'Popular'};
  Object.keys(chips).forEach(function(k){
    var el = document.getElementById('filter-'+k);
    if(el){ var sp=el.querySelector('span'); if(sp) sp.textContent=tStr(chips[k]); }
  });
  // Placeholder del buscador
  var sb = document.getElementById('search-bar');
  if(sb) sb.placeholder = tStr('Buscar aplicaciones...');
  // Bandera activa
  var fg = document.getElementById('current-flag');
  if(fg && LANG_FLAGS[lang]) fg.src = LANG_FLAGS[lang];
  // Botones de descarga de las tarjetas (siempre visibles)
  document.querySelectorAll('.global-dl-btn-text').forEach(function(el){
    var adminTxt = (typeof siteState!=='undefined'&&siteState.buttonSettings&&siteState.buttonSettings.globalHomeButtonText)||'';
    var defaults = ['Descargar APK','Download APK','Baixar APK','APK Herunterladen',
      'Скачать APK','下载 APK','APKをダウンロード','APK İndir','APK डाउनलोड करें','Télécharger APK',''];
    el.textContent = (defaults.indexOf(adminTxt)>=0) ? tStr('Descargar APK') : adminTxt;
  });
  // Modo claro (inmediato para evitar flash de color)
  applyLightColors();

  // ── DIFERIDO AL IDLE: trabajo pesado que no bloquea los anuncios ──
  _jdIdle(function(){
    // 1) Todos los [data-i18n] del DOM
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      if(key==='banner_title'||key==='banner_subtitle'||key==='ann_text') return;
      var es = LANG_FLAGS_KEYS[key];
      if(!es) return;
      el.textContent = tStr(es);
    });
    // 2) Placeholders extra
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
      var key = el.getAttribute('data-i18n-placeholder');
      var es = LANG_FLAGS_KEYS[key]||key;
      el.placeholder = tStr(es);
    });
    // 3) Botón compartir detalle
    var shareSpan = document.querySelector('#detail-view button[onclick="shareGame()"] span');
    if(shareSpan) shareSpan.textContent = tStr('Compartir');
    // 4) Textos detalle estáticos
    var warnTitle = document.querySelector('#download-section [style*="color:#ef4444"][style*="font-weight:900"]');
    if(warnTitle) warnTitle.textContent = tStr('¡ADVERTENCIA IMPORTANTE!');
    var warnBody = document.querySelector('#download-section [style*="color:#ef4444"][style*="font-weight:700"][style*="opacity"]');
    if(warnBody) warnBody.textContent = tStr('Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.');
    // 5) Rating labels
    var ratingLbl = document.querySelector('.ps-vote-lbl');
    if(ratingLbl) ratingLbl.textContent = tStr('CALIFICA ESTA APP');
    var ratingSubLbl = document.querySelector('.ps-vote-sublbl');
    if(ratingSubLbl) ratingSubLbl.textContent = tStr('Comparte tu opinión con otros usuarios');
    // 6) Botón descarga detalle
    var dlBtns = document.querySelectorAll('[data-i18n="download_mod_btn"]');
    dlBtns.forEach(function(el){
      var custom = typeof siteState!=='undefined' && siteState.buttonSettings && siteState.buttonSettings.globalDetailButtonText;
      if(custom && custom !== 'Descargar Mod Apk'){
        trAPI(custom, function(tr){ if(tr) el.textContent = tr; });
      } else {
        el.textContent = tStr('Descargar Mod Apk');
      }
    });
  });

  if(lang === 'es'){
    _jdStopObserver();
    return;
  }

  // ── DIFERIDO AL IDLE: llamadas a la API de traducción (red) ───────
  _jdIdle(function(){
    // Comunicado de anuncio
    var ann = document.getElementById('ann-text-ui');
    if(ann){
      var orig = ann.dataset.orig || ann.innerText.trim();
      if(!ann.dataset.orig && orig) ann.dataset.orig = orig;
      trAPI(orig, function(tr){ var e=document.getElementById('ann-text-ui'); if(e) e.innerText=tr; });
    }
    // Copyright
    ['copyright-text-ui','copyright-text-det'].forEach(function(id){
      var el = document.getElementById(id); if(!el) return;
      var orig = el.dataset.orig || el.innerText.trim();
      if(!el.dataset.orig && orig) el.dataset.orig = orig;
      trAPI(orig, function(tr){ var e=document.getElementById(id); if(e) e.innerText=tr; });
    });
    // Descripción del detalle abierto
    if(currentDetailId){
      var descEl = document.getElementById('det-desc');
      if(descEl && descEl.dataset.esOrig){
        trAPI(descEl.dataset.esOrig, function(tr){ var e=document.getElementById('det-desc'); if(e) e.innerText=tr; });
      }
    }
    // Observer + traducción de tarjetas Firebase
    _jdStartObserver();
    _jdTranslateNewCards();
  });
}

// ── selectLanguage: cambia idioma sin re-renderizar cards (evita parpadeo) ──
function selectLanguage(langCode, flagUrl){
  var m = document.getElementById('lang-menu');
  if(m) m.classList.remove('active');
  applyTranslations(langCode);
  // NO llamar renderGames() aquí — causa parpadeo innecesario.
  // applyTranslations() ya actualiza filtros, botones y lanza _jdTranslateNewCards().
  // Solo re-renderizar la vista de detalle si está abierta.
  if(currentDetailId) showDetail(currentDetailId);
}

/* ═══════════════════════════════════════════════════════════════════
   JD FIREBASE TRANSLATOR — MutationObserver edition v2
   ───────────────────────────────────────────────────────────────────
   • Watches #game-list AND #detail-view for Firebase-injected content
   • Translates [data-jd-tr] elements (mod labels, descriptions, menus)
   • Translates download button labels (Descargar Mod 1 / Mod 2)
   • Auto-detects browser language on first visit (no saved preference)
   • NEVER touches .notranslate elements (game names stay original)
   • Never modifies data-*, href, onclick, id or any JS variable
   ═══════════════════════════════════════════════════════════════════ */
var _jdObserver    = null;
var _jdDetObserver = null;
var _jdObsBusy     = false;

/* Translate a single translatable element safely */
function _jdTranslateEl(el){
  if(!el || el.classList.contains('notranslate')) return;
  if(currentLang === 'es') return;
  var orig = el.dataset.orig || el.innerText.trim();
  if(!orig || orig.length < 2) return;
  if(!el.dataset.orig) el.dataset.orig = orig;
  trAPI(orig, function(tr){
    if(tr && tr !== orig){
      /* Only update visible text, never attribute or dataset values */
      el.innerText = tr;
    }
  });
}

/* Translate all [data-jd-tr] elements already in #game-list */
function _jdTranslateNewCards(){
  if(currentLang === 'es') return;
  var gl = document.getElementById('game-list');
  if(!gl) return;
  gl.querySelectorAll('[data-jd-tr]').forEach(function(el){ _jdTranslateEl(el); });
  /* Also retranslate download button labels */
  gl.querySelectorAll('.global-dl-btn-text').forEach(function(el){
    el.textContent = tStr('Descargar APK');
  });
}

/* El texto del botón lleva el NOMBRE del juego + versión: jamás se traduce */
function _jdHasGameName(t){
  try{ var g=(siteState.gamesList||[]).filter(function(x){return String(x.id)===String(currentDetailId);})[0];
    var nm=g&&g.name?String(g.name).toLowerCase():''; return !!(nm&&String(t).toLowerCase().indexOf(nm.slice(0,8))>=0) || /\.apk\b/i.test(t) || /v?\d+\.\d+/.test(t);
  }catch(e){ return true; }
}
/* Translate detail-view dynamic content injected by Firebase/showDetail */
function _jdTranslateDetailView(){
  if(currentLang === 'es') return;
  /* Description */
  var descEl = document.getElementById('det-desc');
  if(descEl && descEl.dataset.esOrig){
    trAPI(descEl.dataset.esOrig, function(tr){
      var e = document.getElementById('det-desc'); if(e) e.innerText = tr;
    });
  }
  /* Botones de descarga 1 y 2: su título es NOMBRE + versión (.APK) y NUNCA se traduce (antes se reemplazaba por un texto genérico y el nombre desaparecía). */
  /* Mod features tags */
  document.querySelectorAll('#det-mod-features .mod-tag').forEach(function(el){ _jdTranslateEl(el); });
  /* Warning text in download section */
  var warnTitle = document.querySelector('#download-section [style*="color:#ef4444"][style*="font-weight:900"]');
  if(warnTitle) warnTitle.textContent = tStr('¡ADVERTENCIA IMPORTANTE!');
  var warnBody  = document.querySelector('#download-section [style*="color:#ef4444"][style*="font-weight:700"][style*="opacity"]');
  if(warnBody)  warnBody.textContent  = tStr('Si el juego presenta problemas al instalar, asegúrate de desinstalar cualquier versión previa de la Google Play Store para evitar conflictos.');
  /* Mediafire-Seguro labels */
  document.querySelectorAll('#det-download-buttons p.text-blue-500\\/60').forEach(function(el){
    el.textContent = tStr('Mediafire-Seguro');
  });
}

/* Start the MutationObserver on #game-list */
function _jdStartObserver(){
  if(_jdObserver) return;
  var gl = document.getElementById('game-list');
  if(!gl) return;
  _jdObserver = new MutationObserver(function(muts){
    /* Si el idioma ya es español, desconectar para no consumir CPU. */
    if(currentLang === 'es'){
      try{ _jdObserver.disconnect(); }catch(_){} _jdObserver = null; return;
    }
    if(_jdObsBusy) return;
    _jdObsBusy = true;
    setTimeout(function(){
      _jdObsBusy = false;
      muts.forEach(function(m){
        m.addedNodes.forEach(function(node){
          if(node.nodeType !== 1) return;
          /* Filtrar: solo procesar nodos con elementos traducibles propios. */
          if(!node.querySelector || (!node.querySelector('[data-jd-tr]') && !node.querySelector('.global-dl-btn-text'))) return;
          node.querySelectorAll('[data-jd-tr]').forEach(function(el){ _jdTranslateEl(el); });
          node.querySelectorAll('.global-dl-btn-text').forEach(function(b){
            b.textContent = tStr('Descargar APK');
          });
        });
      });
    }, 60);
  });
  _jdObserver.observe(gl, { childList: true, subtree: false });
  /* Also watch the detail view for Firebase-injected content */
  _jdStartDetailObserver();
}

/* Start observer on the detail-view to catch Firebase-injected content */
function _jdStartDetailObserver(){
  if(_jdDetObserver) return;
  var dv = document.getElementById('detail-view');
  if(!dv) return;
  _jdDetObserver = new MutationObserver(function(muts){
    if(currentLang === 'es'){
      _jdDetObserver.disconnect(); _jdDetObserver = null; return;
    }
    var hasRelevant = muts.some(function(m){
      return m.addedNodes.length > 0 || m.type === 'characterData';
    });
    if(!hasRelevant) return;
    clearTimeout(_jdDetObserver._t);
    _jdDetObserver._t = setTimeout(function(){
      _jdTranslateDetailView();
      /* Auto-desconectar: el contenido ya está traducido. */
      if(_jdDetObserver){ _jdDetObserver.disconnect(); _jdDetObserver = null; }
    }, 400);
  });
  /* subtree:false por rendimiento */
  _jdDetObserver.observe(dv, { childList: true, subtree: false });
}

/* Stop the observer (when switching back to Spanish) */
function _jdStopObserver(){
  if(_jdObserver){ _jdObserver.disconnect(); _jdObserver = null; }
  if(_jdDetObserver){ _jdDetObserver.disconnect(); _jdDetObserver = null; }
}


// ============================================================
// FIX 3: INSTALL TUTORIAL SECTION
// ============================================================
function getYoutubeThumb(videoId){
  // maxresdefault puede no existir en todos los videos, hqdefault es más seguro
  return'https://img.youtube.com/vi/'+videoId+'/hqdefault.jpg';
}

function applyInstallVideo(){
  var section=document.getElementById('install-tutorial-section');
  var thumbWrapper=document.getElementById('install-thumb-wrapper');
  var thumbImg=document.getElementById('install-thumb-img');
  var videoWrapper=document.getElementById('install-video-wrapper');
  var videoId=getYoutubeEmbedId(siteState.installYoutubeUrl||'');
  if(videoId&&section){
    section.classList.remove('hidden');
    // Resetear al estado con thumbnail (en caso de que estuviera reproduciendo)
    if(thumbWrapper)thumbWrapper.style.display='block';
    if(videoWrapper){videoWrapper.style.display='none';videoWrapper.innerHTML='';}
    if(thumbImg)thumbImg.src=getYoutubeThumb(videoId);
    // Guardar videoId para usar al hacer click
    section.dataset.videoId=videoId;
  }else if(section){
    section.classList.add('hidden');
    if(videoWrapper){videoWrapper.style.display='none';videoWrapper.innerHTML='';}
  }
}

function playInstallVideo(){
  var section=document.getElementById('install-tutorial-section');
  var thumbWrapper=document.getElementById('install-thumb-wrapper');
  var videoWrapper=document.getElementById('install-video-wrapper');
  if(!section||!section.dataset.videoId)return;
  var vid=section.dataset.videoId;
  // Ocultar thumbnail, mostrar iframe con autoplay muted
  if(thumbWrapper)thumbWrapper.style.display='none';
  if(videoWrapper){
    videoWrapper.style.display='block';
    videoWrapper.innerHTML='<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/'+vid+'?autoplay=1&mute=1&rel=0&modestbranding=1" title="Tutorial de Instalación" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
  }
}

function updateInstallVideo(){
  siteState.installYoutubeUrl=document.getElementById('install-youtube-url-in').value;
  var visEl=document.getElementById('install-visible-switch');
  siteState.installVisible=visEl?visEl.checked:true;
  applyInstallVideo();
  saveSettings();
}

// ============================================================
// LAZY LOADING
// ============================================================
// Lazy loading implementado más abajo con IntersectionObserver
var lazyObserver=null; // kept for legacy compat

// ============================================================
// STATE
// ============================================================
var currentDetailId=null;
var isDarkMode=(typeof window!=='undefined'&&window.__JD_INITIAL_DARK!==undefined)?!!window.__JD_INITIAL_DARK:false;
var currentFilter='all';
/* ═══ CARGA INSTANTÁNEA DE ICONOS POR URL EXTERNA ═══
   Las imágenes de Firebase Storage ya viven en CDN de Google y cargan rápido.
   Las URLs externas (Google Images, sitios de terceros) suelen ser lentas, sin
   caché global y con redirects. Las pasamos por wsrv.nl (Cloudflare, gratis,
   sin clave), que las re-sirve desde un CDN cercano, optimizadas en WebP.
   Esto elimina el "parpadeo" y empareja la velocidad con las imágenes Firebase. */
function _jdFastImg(url){
  try{
    if(!url) return '';
    var u = String(url).trim();
    if(!u) return '';
    if(/^https:\/\/play-lh\.googleusercontent\.com\/[^=?]+$/.test(u)) return u+'=s720-rw';
    if(u.indexOf('data:')===0){try{window.__jdBlobCache=window.__jdBlobCache||{};var k=u.length+':'+u.slice(-48);if(window.__jdBlobCache[k])return window.__jdBlobCache[k];var m=u.match(/^data:([^;,]+);base64,(.*)$/);if(m&&u.length>2048){var b=atob(m[2]),n=b.length,a=new Uint8Array(n);while(n--)a[n]=b.charCodeAt(n);var o=URL.createObjectURL(new Blob([a],{type:m[1]}));window.__jdBlobCache[k]=o;return o;}}catch(_b){}return u;}
    if(/^https?:\/\//i.test(u)===false) return u;
    // Hosts ya rápidos: no proxear
    if(/(^|\.)firebasestorage\.googleapis\.com$|(^|\.)googleusercontent\.com$|(^|\.)gstatic\.com$|(^|\.)wsrv\.nl$|(^|\.)flagcdn\.com$/i.test(new URL(u).hostname)) return u;
    // Proxy CDN global con caché agresivo + WebP
    return 'https://wsrv.nl/?url='+encodeURIComponent(u.replace(/^https?:\/\//,''))+'&output=webp&q=85&n=-1&maxage=30d';
  }catch(e){ return url; }
}
window._jdFastImg = _jdFastImg;
var searchQuery='';

var colorPalette={
  electricBlue:{name:'Azul Eléctrico',hex:'#2563EB',rgb:'37,99,235'},
  blue:{name:'Azul',hex:'#3b82f6',rgb:'59,130,246'},
  red:{name:'Rojo',hex:'#ef4444',rgb:'239,68,68'},
  green:{name:'Verde',hex:'#10b981',rgb:'16,185,129'},
  limeGreen:{name:'Verde Lima',hex:'#32CD32',rgb:'50,205,50'},
  yellow:{name:'Amarillo',hex:'#facc15',rgb:'250,204,21'},
  orange:{name:'Naranja',hex:'#f97316',rgb:'249,115,22'},
  purple:{name:'Morado',hex:'#8b5cf6',rgb:'139,92,246'},
  cyan:{name:'Celeste',hex:'#06b6d4',rgb:'6,182,212'},
  pink:{name:'Rosado',hex:'#ec4899',rgb:'236,72,153'},
  white:{name:'Blanco',hex:'#f3f4f6',rgb:'243,244,246'},
  black:{name:'Negro',hex:'#1f2937',rgb:'31,41,55'},
  brown:{name:'Café',hex:'#a16207',rgb:'161,98,7'},
  navyBlue:{name:'Azul Marino',hex:'#1e3a8a',rgb:'30,58,138'},
  gray:{name:'Gris',hex:'#6b7280',rgb:'107,114,128'},
  lightGray:{name:'Gris Claro',hex:'#9ca3af',rgb:'156,163,175'}
};

var initialGames=[];

var defaultSiteState={
  ui:{title:"JOELDROID",subtitle:"MODS YT",logoVisible:true,selectedColor:'electricBlue',titleTextColor:'#ffffff',subtitleTextColor:'#ffffff',logoUrl:null,logoColor:'#ffffff'},
  announcement:{visible:true,text:"¡BIENVENIDOS A JOELDROID! DISFRUTA LOS MEJORES MODS PREMIUM.",url:"",bgColor:"#ef4444"},
  banner:{visible:false,title:"",subtitle:"",bgColor:"#0f172a"},
  updatedBanner:{visible:true,title:"MODS ACTUALIZADOS",subtitle:"Nuevas versiones disponibles",bgColor:"#f97316"},
  popularBanner:{visible:true,title:"TOP DESCARGAS",subtitle:"Juegos más descargados",bgColor:"#ef4444",popularTopBadgeText:'MOD',popularTopBadgeColor:'red',popularBadgeText:'TOP',popularBadgeColor:'orange'},
  copyright:{text:"Copyright © {year} JoelDroid Mods YT. All rights reserved.",textColor:'#ffffff'},
  verification:{text:"Verificado",color:'#3b82f6'},
  buttonSettings:{globalHomeButtonText:"Descargar APK",globalHomeButtonColor:'#3b82f6',globalDetailButtonText:"Descargar Mod APK",globalDetailButtonColor:'#3b82f6'},
  youtubeUrl:"",
  installYoutubeUrl:"",
  youtubeVisible:true,
  installVisible:true,
  showGeoShapes:true,
  activeScene:'none',
  gamesList:[...initialGames]
};

var siteState=JSON.parse(JSON.stringify(defaultSiteState));

// ============================================================
// YOUTUBE
// ============================================================
function getYoutubeEmbedId(url){
  if(!url)return null;
  var re=/^.*((youtu\.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  var m=url.match(re);
  return(m&&m[7]&&m[7].length===11)?m[7]:null;
}

function updateYoutubeVideo(){
  siteState.youtubeUrl=document.getElementById('youtube-url-in').value;
  var visEl=document.getElementById('youtube-visible-switch');
  siteState.youtubeVisible=visEl?visEl.checked:true;
  applyYoutubeVideo();
  saveSettings();
}

function applyYoutubeVideo(){
  var section=document.getElementById('video-section');
  var wrapper=document.getElementById('video-wrapper');
  var videoId=getYoutubeEmbedId(siteState.youtubeUrl||'');
  var visible=siteState.youtubeVisible!==false;
  if(videoId&&visible&&section&&wrapper){
    section.classList.remove('hidden');
    wrapper.innerHTML='<button type="button" aria-label="Reproducir video tutorial" style="position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;cursor:pointer;background:#000 url(https://i.ytimg.com/vi/'+videoId+'/hqdefault.jpg) center/cover no-repeat;"><span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:68px;height:48px;border-radius:14px;background:#ff0000;display:flex;align-items:center;justify-content:center;"><span style="width:0;height:0;border-left:18px solid #fff;border-top:11px solid transparent;border-bottom:11px solid transparent;margin-left:4px;"></span></span></button>';
    wrapper.firstChild.onclick=function(){wrapper.innerHTML='<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/'+videoId+'?autoplay=1&rel=0&playsinline=1" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';};
  }else if(section){
    section.classList.add('hidden');
  }
}

// ============================================================
// FIX 1: RENDER GAMES — botones y verificación con idioma correcto
// ============================================================
function renderRecommendedGames(currentId){
  var container=document.getElementById('recommended-games');
  if(!container)return;
  var others=siteState.gamesList.filter(function(g){return g.id!==currentId&&g.visible;});
  var shuffled=others.sort(function(){return Math.random()-.5;}).slice(0,2);
  if(shuffled.length===0){container.innerHTML='<p class="text-xs opacity-40 text-center">No hay más juegos disponibles.</p>';return;}

  container.innerHTML=shuffled.map(function(g){
    return'<div class="recommended-card p-4">'+
      '<div class="flex gap-3 items-center mb-3">'+
        '<img src="'+_jdFastImg(g.thumb&&g.thumb!==''?g.thumb:(g.imagen||g.icon||'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2772%27 height=%2772%27%3E%3Crect width=%2772%27 height=%2772%27 rx=%2714%27 fill=%27%231e293b%27/%3E%3Ctext x=%2750%25%27 y=%2755%25%27 fill=%27%2360a5fa%27 font-family=%27Arial%27 font-size=%2726%27 font-weight=%27bold%27 text-anchor=%27middle%27 dominant-baseline=%27middle%27%3EJD%3C/text%3E%3C/svg%3E'))+'" loading="eager" decoding="async" fetchpriority="high" referrerpolicy="no-referrer" class="icon-img loaded w-16 h-16 rounded-2xl object-cover border border-blue-500/20 flex-shrink-0" alt="'+g.name+'">'+
        '<div class="min-w-0 flex-grow">'+
          '<p class="font-black text-xs uppercase tracking-tight notranslate leading-tight">'+g.name+'</p>'+
          '<p data-cdesc="'+g.id+'" class="text-[9px] opacity-60 font-medium line-clamp-2 mt-0.5 leading-relaxed">'+g.description+'</p>'+
          '<p class="text-[8px] font-black mt-1" style="color:'+siteState.verification.color+'">JoelDroid \u2022 '+siteState.verification.text+'</p>'+
        '</div>'+
      '</div>'+
      '<div class="flex gap-2">'+
        '<button onclick="showDetail(\''+g.id+'\')" class="rec-visit-btn flex-1 justify-center" style="background:linear-gradient(135deg,'+siteState.buttonSettings.globalDetailButtonColor+','+colorPalette.blue.hex+');">'+
          '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'+
          '<span>'+tStr('Ver Juego')+'</span>'+
        '</button>'+
        '<button onclick="showDetailAndScroll(\''+String(g.id).replace(/'/g,'\\\'')+'\')" class="rec-visit-btn flex-1 justify-center" style="background:linear-gradient(135deg,'+colorPalette.green.hex+','+colorPalette.cyan.hex+');">'+
          '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'+
          '<span>'+tStr('Descargar Mod')+'</span>'+
        '</button>'+
      '</div>'+
    '</div>';
  }).join('');
  observeLazyImages();
  refreshIcons();
  if(currentLang!=='es'){
    shuffled.forEach(function(g){
      trAPI(g.description,function(tr){
        document.querySelectorAll('[data-cdesc="'+g.id+'"]').forEach(function(e){e.innerText=tr;});
      });
    });
  }
}

function showDetailAndScroll(id){
  showDetail(id);
  setTimeout(function(){scrollToDownloads();},400);
}

function refreshIcons(){try{if(window.lucide&&window.lucide.createIcons)window.lucide.createIcons();}catch(e){}if(!window.lucide){setTimeout(refreshIcons,150);}}
function resetPage(){ try{ window.__jdDlWaitOff&&window.__jdDlWaitOff(); }catch(e){} window.location.href=_jdBaseUrl(); }

/* ── URL base limpia: elimina /index.html del pathname ──────────
   https://joeldroidmods.com/index.html → https://joeldroidmods.com/
   ──────────────────────────────────────────────────────────────── */
function _jdBaseUrl(){
  var origin = window.location.origin;
  var path   = window.location.pathname;
  // Quitar index.html del final si existe
  path = path.replace(/\/index\.html$/i, '/').replace(/\/index\.htm$/i, '/');
  /* Una página de juego (/mod/nombre/) NO es el inicio: el inicio siempre es la raíz */
  if(/^\/(mod|mods|game|juego|app|apps|download|descarga)(\/|$)/i.test(path)) path = '/';
  // Asegurar que termina en /
  if(!path.endsWith('/')) path += '/';
  return origin + path;
}
function toggleLangDropdown(){var m=document.getElementById('lang-menu');if(m)m.classList.toggle('active');}
function handleSearch(){searchQuery=document.getElementById('search-bar').value.toLowerCase().trim();if(searchQuery)window.jdCurrentCategory='all';renderGames();}

function setFilter(filter){
  currentFilter=filter;
  document.querySelectorAll('.filter-chip').forEach(function(el){el.classList.remove('active');});
  var el=document.getElementById('filter-'+filter);
  if(el)el.classList.add('active');
  renderGames();
  updateBannerBasedOnFilter();
}

// ════════════════════════════════════════════════════════════════
// ⚡ ULTRA-FAST PRE-RENDER — carga juegos desde localStorage en 0ms
// Se ejecuta ANTES de Firebase. En visitas repetidas los juegos
// aparecen al instante, sin ninguna espera de red.
// ════════════════════════════════════════════════════════════════

function _saveGamesCache(games){ try{ if(window.__jdSaveCache) window.__jdSaveCache(games); }catch(e){} }

function _loadGamesFromCache(){
  try{
    var games = window.__JD_STATIC_GAMES;
    if(!games || !games.length) return false;
    siteState.gamesList = games;
    renderGames();
    return true;
  }catch(e){ return false; }
}

// ════════════════════════════════════════════════════════════════
// SKELETON PLACEHOLDERS — se muestran al instante mientras Firebase carga
// ════════════════════════════════════════════════════════════════
function _renderSkeletons(n){
  var list = document.getElementById('game-list');
  if(!list) return;
  var frag = document.createDocumentFragment();
  for(var i=0; i<(n||12); i++){
    var c = document.createElement('div');
    c.className = 'jd-skeleton-card';
    c.innerHTML =
      '<div class="jd-sk-img"></div>'+
      '<div class="jd-sk-line"></div>'+
      '<div class="jd-sk-line jd-sk-line-sm"></div>'+
      '<div class="jd-sk-btn"></div>';
    frag.appendChild(c);
  }
  list.innerHTML = '';
  list.appendChild(frag);
}

// ════════════════════════════════════════════════════════════════
// RENDER GAMES — Lazy Loading + Paginación (12 iniciales) + Timestamp sort
// ════════════════════════════════════════════════════════════════
var _gamesPage = 0;
// ── Modo de grilla: se resetea SIEMPRE a "false" (3 filas habituales) en cada
//    carga/recarga de página. Solo pasa a "true" (4 filas x 4 juegos) cuando
//    el usuario, DENTRO de la sesión actual, le da clic manualmente a
//    Todos / Actualizados / Popular en la barra inferior. Ver jdTab().
var _jdExpandedGrid = false;
function _jdApplyGridMode(){
  var list = document.getElementById('game-list');
  if(list) list.classList.toggle('jd-cols4', !!_jdExpandedGrid);
}
function _jdCalcPageSize(){
  var w = (typeof window!=='undefined' && window.innerWidth) || 360;
  if(_jdExpandedGrid){
    return 4 * 4; // 4 columnas x 4 filas = 16 juegos (Todos/Actualizados/Popular)
  }
  var cols = w>=1024 ? 5 : (w>=768 ? 4 : 3);
  return cols * 3; // 3 filas habituales (Home / primera visita / visita nueva)
}
var _gamesPageSize = _jdCalcPageSize(); // adaptativo
if(typeof window!=='undefined'){
  var _jdResizePsTO;
  window.addEventListener('resize', function(){
    clearTimeout(_jdResizePsTO);
    _jdResizePsTO = setTimeout(function(){
      var n = _jdCalcPageSize();
      if(n !== _gamesPageSize){
        _gamesPageSize = n;
        try{ _gamesPage = 0; if(typeof renderGames==='function') renderGames(); }catch(e){}
      }
    }, 220);
  }, {passive:true});
}
var _gamesFiltered = [];
var _gamesLoadMoreObserver = null; // legacy, ya no se usa pero se conserva por referencia

function _jdStatsSafeId(id){ return String(id||'').replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,40); }
function _jdVisitScore(g){
  // Prioriza visitas REALES de Firebase (gameClicks_<id>); el campo g.visits
  // como respaldo (también lo incrementa _trackClick en mods/{id}.visits).
  var stats = window.__JD_STATS || {};
  var sid = _jdStatsSafeId(g && g.id);
  var live = Number(stats['gameClicks_'+sid] || 0);
  var seeded = Number((g && g.visits) || 0);
  return live > 0 ? live : seeded;
}

function _jdNormalizePublicSlug(s){
  try{ s = decodeURIComponent(String(s || '')); }catch(e){ s = String(s || ''); }
  return s.normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/\.html?$/i,'')
    .replace(/-Mod$/i,'')
    .replace(/Mod$/i,'')
    .replace(/[^a-zA-Z0-9]+/g,'-')
    .replace(/^-+|-+$/g,'')
    .toLowerCase() || 'mod';
}
function _jdPublicSlug(g){
  if(!g) return 'mod';
  var id = String(g.id || '').trim();
  /* La dirección sale del NOMBRE ACTUAL del juego (cambia solo si cambias el título).
     La tabla JD_SLUG_MAP ya NO decide la dirección: solo sirve para que los enlaces viejos sigan abriendo. */
  var explicit = (g.slug || g.nombre_url || g.urlSlug || '').toString().trim();
  if(explicit) return _jdNormalizePublicSlug(explicit);
  var name = (g.name || g.nombre || '').toString().trim();
  if(name) return _jdNormalizePublicSlug(name);
  return id || 'mod';
}
function _jdSlug(g){
  return _jdPublicSlug(g);
}
function _jdUpdateItemListJsonLd(games){
  try{
    var el=document.getElementById('jd-itemlist-jsonld'); if(!el) return;
    var base='https://joeldroidmods.com/';
    var top=(games||[]).filter(function(g){return g && g.visible!==false;}).slice(0,100);
    var items=top.map(function(g,i){
      var url = base+'mod/'+encodeURIComponent(_jdSlug(g))+'/';
      return {
        "@type":"ListItem","position":i+1,
        "url": url,
        "name": g.name||'',
        "item": {
          "@type":"SoftwareApplication",
          "name": g.name||'',
          "applicationCategory":"GameApplication",
          "operatingSystem":"Android",
          "url": url,
          "image": g.thumb||g.image||(base+'logo.png'),
          "description": (g.description||('Descarga '+(g.name||'')+' MOD APK gratis para Android.')).toString().slice(0,300),
          "softwareVersion": g.ver||g.version||'',
          "fileSize": g.size||'',
          "offers": {"@type":"Offer","price":"0","priceCurrency":"USD","availability":"https://schema.org/InStock"}
        }
      };
    });
    var graph = [{
      "@type":"ItemList",
      "name":"Mods APK destacados — JoelDroid Mods YT",
      "numberOfItems": items.length,
      "itemListOrder":"https://schema.org/ItemListOrderDescending",
      "itemListElement": items
    }];
    // Si la URL trae ?game=<slug>, añade el SoftwareApplication suelto al @graph
    try{
      var qp = new URLSearchParams(location.search);
      var gid = qp.get('mod') || qp.get('game');
      if(gid){
        var match = top.find(function(g){ return String(_jdSlug(g))===String(gid); });
        if(match){
          graph.push({
            "@type":"SoftwareApplication",
            "name": match.name||'',
            "applicationCategory":"GameApplication",
            "operatingSystem":"Android",
            "url": base+'mod/'+encodeURIComponent(gid)+'/',
            "image": match.thumb||match.image||(base+'logo.png'),
            "description": (match.description||'').toString().slice(0,300),
            "softwareVersion": match.ver||'',
            "fileSize": match.size||'',
            "offers":{"@type":"Offer","price":"0","priceCurrency":"USD","availability":"https://schema.org/InStock"}
          });
          // Sincroniza title/description/canonical para esta vista de juego
          try{
            var t = (match.name||'') + ' MOD APK — JoelDroid Mods YT'; if(window.__JD_SEO) t=window.__JD_SEO.title;
            document.title = t;
            var setM = function(sel,attr,val){ var el=document.querySelector(sel); if(el) el.setAttribute(attr,val); };
            var desc = (match.description||('Descarga '+match.name+' MOD APK gratis y seguro.')).toString().slice(0,200); if(window.__JD_SEO) desc=window.__JD_SEO.desc;
            setM('meta[name="description"]','content',desc);
            setM('meta[property="og:title"]','content',t);
            setM('meta[property="og:description"]','content',desc);
            setM('meta[property="og:url"]','content', base+'mod/'+encodeURIComponent(gid)+'/');
            setM('link[rel="canonical"]','href', base+'mod/'+encodeURIComponent(gid)+'/');
            setM('meta[name="twitter:title"]','content',t);
            setM('meta[name="twitter:description"]','content',desc);
            if(match.thumb){ setM('meta[property="og:image"]','content',match.thumb); setM('meta[name="twitter:image"]','content',match.thumb); }
          }catch(e){}
        }
      }
    }catch(e){}
    el.textContent = JSON.stringify({"@context":"https://schema.org","@graph":graph});
  }catch(e){}
}
function renderGames(){
  var list=document.getElementById('game-list');
  if(!list)return;

  // Sin datos: los skeletons ya están en el HTML desde el inicio (0ms)
  // Solo mostrar skeletons adicionales si la lista quedó completamente vacía
  if(!siteState.gamesList || siteState.gamesList.length === 0){
    if(!list.querySelector('.jd-card') && !list.querySelector('.jd-skeleton-card')){
      _renderSkeletons(12);
    }
    return;
  }

  // Filtro de búsqueda + categoría funcional desde configuración
  var q = searchQuery || '';
  var cat = window.jdCurrentCategory || 'all';
  var games = siteState.gamesList.filter(function(g){
    var visible = g.visible !== false;
    var haystack = [g.name,g.description,g.category,g.categoria,g.type,g.tipo,(g.features||[]).join(' ')].join(' ').toLowerCase();
    var matchSearch = !q || window.jdMatch(haystack,q);
    var matchCat = cat==='all' || _jdGameCategory(g)===cat;
    return visible && matchSearch && matchCat;
  });

  // Ordenamiento — prioridad: timestamp desc (siempre mueve los más nuevos/editados arriba)
  if(currentFilter==='updated'){
    games.sort(function(a,b){
      var ta = b.timestamp || new Date(b.lastUpdate||0).getTime() || 0;
      var tb = a.timestamp || new Date(a.lastUpdate||0).getTime() || 0;
      return ta - tb;
    });
  } else if(currentFilter==='popular'){
    games.sort(function(a,b){ return _jdVisitScore(b)-_jdVisitScore(a); });
  } else {
    // default: timestamp desc — juegos nuevos/editados primero
    games.sort(function(a,b){
      var ta = b.timestamp || 0;
      var tb = a.timestamp || 0;
      return ta - tb;
    });
  }

  _gamesFiltered = games;
  if(window.jdViewSync) window.jdViewSync();
  _gamesPage = 0;
  _gamesPageSize = _jdCalcPageSize();
  _jdApplyGridMode();

  // ── Render (sin vaciar primero) ──
  // Si es el MISMO filtro/búsqueda que ya estaba en pantalla, conservamos la
  // cantidad de tarjetas que el usuario ya había cargado con scroll: así una
  // actualización en vivo (Firebase) NO borra las filas de abajo ni provoca saltos.
  var _viewKey = currentFilter+'|'+q+'|'+cat+'|'+(_jdExpandedGrid?1:0);
  var _prevShown = list.querySelectorAll('.jd-card').length;
  var _firstCount = (list.dataset.viewKey === _viewKey && _prevShown > _gamesPageSize) ? _prevShown : _gamesPageSize;
  list.dataset.viewKey = _viewKey;
  _renderGamesBatch(list, 0, _firstCount, true /* replace */);
  _gamesPage = Math.max(1, Math.ceil(_firstCount / _gamesPageSize));

  // Pager numerado (reemplaza infinite-scroll)
  _setupInfiniteScroll(list);

  refreshIcons();

  // Traducir descripciones si no es español
  if(currentLang !== 'es'){
    games.slice(0, _gamesPageSize).forEach(function(g){
      trAPI(g.description, function(tr){
        document.querySelectorAll('[data-cdesc="'+g.id+'"]').forEach(function(e){ e.innerText=tr; });
      });
    });
    var newVer = tStr(siteState.verification.text||'Verificado');
    document.querySelectorAll('.card-ver-txt').forEach(function(e){
      e.innerText = 'JoelDroid Mods YT \u2022 '+newVer;
    });
  }
  _jdUpdateItemListJsonLd(siteState.gamesList);
}

function _renderGamesBatch(list, start, count, replace){
  if(!list || !_gamesFiltered) return;
  var end = Math.min(start + count, _gamesFiltered.length);
  var games = _gamesFiltered.slice(start, end);
  if(!games.length){
    if(start === 0){
      // Vaciar solo cuando no hay resultados — no hay nada que parpadear
      list.innerHTML = '<p class="text-center opacity-40 text-xs py-8">No hay juegos disponibles.</p>';
    }
    return;
  }
  var _adminBtn = siteState.buttonSettings.globalHomeButtonText || '';
  var _defaults = ['Descargar APK','Download APK','Baixar APK','APK Herunterladen',
    '\u0421\u043a\u0430\u0447\u0430\u0442\u044c APK','\u4e0b\u8f7d APK',
    'APK\u3092\u30c0\u30a6\u30f3\u30ed\u30fc\u30c9','APK \u0130ndir',
    'APK \u0921\u093e\u0909\u0928\u0932\u094b\u0921 \u0915\u0930\u0947\u0902',
    'T\u00e9l\u00e9charger APK',''];
  var dlBtnText = (_defaults.indexOf(_adminBtn) >= 0) ? tStr('Descargar APK') : _adminBtn;

  var frag = document.createDocumentFragment();
  /* ── Mapa de tarjetas ya presentes en el DOM (render instantáneo o previo) ──
     Si el juego no cambió, se REUTILIZA el nodo existente: la imagen no se
     vuelve a pedir y no hay parpadeo ni retraso de 1-2 s. */
  var _prevCards = {};
  try{
    Array.prototype.forEach.call(list.querySelectorAll('.jd-card[data-gid]'), function(c){
      _prevCards[c.dataset.gid] = c;
    });
  }catch(_e){}
  games.forEach(function(g, _gIdx){
    var _sig = (typeof window._jdCardSig==='function') ? window._jdCardSig(g) : null;
    if(_sig && currentFilter==='popular') _sig += '~pop'; // la tarjeta de POPULAR lleva otros badges → no reutilizar la de Home
    var _reuse = _sig ? _prevCards[String(g.id)] : null;
    if(_reuse && _reuse.dataset.sig === _sig){
      /* Actualizar solo el botón (texto/color de admin) y reusar el nodo */
      try{
        var _rb = _reuse.querySelector('.jd-btn');
        if(_rb){
          _rb.style.background = siteState.buttonSettings.globalHomeButtonColor || '';
          var _rt = _rb.querySelector('.global-dl-btn-text');
          if(_rt) _rt.textContent = dlBtnText;
        }
      }catch(_e2){}
      frag.appendChild(_reuse);
      return;
    }
    /* ── Badge labels ──────────────────────────────────────────── */
    var modLabel = (g.modBadgeVisible !== false && g.modBadgeText) ? g.modBadgeText : 'MOD';
    var modColor = g.modBadgeBgColor || '#ef4444';
    var updateTag = (g.updateBadgeVisible && g.updateBadgeText)
      ? '<span translate="no" class="notranslate jd-upd-badge">'+g.updateBadgeText+'</span>' : '';

    /* ── Stars: read real rating, always show 5 ────────────────── */
    var miniR   = _loadGameRatings(g.id);
    var miniAvg = miniR.total > 0 ? (miniR.sum / miniR.total) : 0;
    var starsHtml = '';
    for(var si=1; si<=5; si++){
      starsHtml += '<span class="jd-star '+(si <= Math.round(miniAvg) ? 'on' : 'off')+'">&#9733;</span>';
    }

    /* ── Mod-type label (translatable, NOT the game name) ──────── */
    var features  = g.features || [];
    var modSuffix = features.length > 0 ? features[0]
      : (g.modBadgeVisible !== false && g.modBadgeText ? g.modBadgeText : 'MOD APK');

    var card = document.createElement('div');
    card.className = 'jd-card';
    card.dataset.gid = String(g.id);
    if(_sig) card.dataset.sig = _sig;
    card.setAttribute('onclick', "showDetail('"+String(g.id)+"')");

    /* ── Badges exclusivos del filtro POPULAR: MOD (izq) + TOP! 🔥 naranja (der) ── */
    var _popularBadgesHtml = '';
    if(currentFilter === 'popular' && !(siteState.popularBanner && siteState.popularBanner.visible === false)){
      // Llama en SVG (texto/vector, NO emoji del sistema) — trazo blanco, misma forma que el icono Lucide "flame"
      var _flameSvg = '<svg class="jd-flame" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
      _popularBadgesHtml += '<span translate="no" class="notranslate jd-mod-badge jd-pop-mod" style="background:linear-gradient(135deg,'+modColor+','+modColor+'cc);">'+modLabel+'</span>';
      _popularBadgesHtml += '<span translate="no" class="notranslate jd-upd-badge jd-pop-top">'+_flameSvg+'TOP!</span>';
    }

    /* Carga instantánea: eager + alta prioridad + onload marca .loaded para apagar skeleton */
    var _thumb = (g.thumb||'').toString();
    /* MISMA URL que el render instantáneo (proxy CDN) → la imagen ya está en caché
       del navegador y aparece al instante, sin re-descarga ni parpadeo. */
    var _thumbSrc = (typeof _jdFastImg==='function' && _thumb) ? _jdFastImg(_thumb) : _thumb;
    var _absIdx = start + _gIdx;
    var _imgHtml = '<img src="'+(window.jdIcon(_thumbSrc||'')||'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=')+'"'+
      ' class="jd-img icon-img-loaded'+(_thumb?'':' loaded')+'" alt="'+g.name+'"'+
      ' width="120" height="120"'+
      ' loading="'+(_absIdx < 8 ? 'eager' : 'lazy')+'" decoding="async" fetchpriority="'+(_absIdx < 4 ? 'high' : 'auto')+'"'+
      ' referrerpolicy="no-referrer"'+
      (/^https?:/i.test(_thumb)?' data-orig="'+_thumb.replace(/"/g,'&quot;')+'"':'')+
      ' onload="this.classList.add(\'loaded\')"'+
      ' onerror="_jdImgErr(this)">';
    /* ── VERSION PILL — bajo el ícono, mismo tamaño que mod label ── */
    var _verTxt = (g.ver || g.version || '').toString().trim();
    var _verHtml = _verTxt ? '<span translate="no" class="notranslate jd-ver-pill">'+_verTxt.replace(/[<>]/g,'')+'</span>' : '';
    card.innerHTML =
      '<div class="jd-img-box">'+
        _imgHtml+
        (currentFilter==='popular' ? '' : '<span translate="no" class="notranslate jd-mod-badge" style="background:linear-gradient(135deg,'+modColor+','+modColor+'cc);">'+modLabel+'</span>')+
        (currentFilter==='popular' ? '' : updateTag)+
        _popularBadgesHtml+
        _verHtml+
      '</div>'+
      '<div class="jd-info">'+
        /* Name: notranslate — stays in original language always */
        '<p class="jd-name notranslate">'+g.name+'</p>'+
        /* Mod label: translatable */
        '<p class="jd-mod-label" data-jd-tr="mod">'+modSuffix+'</p>'+
        (g.timestamp>0?'<p class="jd-date" data-ts="'+g.timestamp+'">'+_jdDateTxt(g.timestamp)+'</p>':'')+
        /* Button */
        '<button class="jd-btn"'+
                ' style="'+(g.homeButtonVisible!==false?'':'display:none;')+
                'background:'+siteState.buttonSettings.globalHomeButtonColor+';"'+
                ' type="button">'+
          '<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">'+
            '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'+
            '<polyline points="7 10 12 15 17 10"/>'+
            '<line x1="12" y1="15" x2="12" y2="3"/></svg>'+
          '<span class="global-dl-btn-text">'+dlBtnText+'</span>'+
        '</button>'+
      '</div>';
    frag.appendChild(card);
  });
  // ── Swap sin flash: si replace=true sustituir cards existentes en un solo frame ──
  if(replace){
    // Construir nuevo contenido como array de nodos (fragment ya tiene los cards)
    var newNodes = Array.from(frag.childNodes);
    // Obtener nodos a eliminar: solo .jd-card y .jd-skeleton-card
    var toRemove = Array.from(list.querySelectorAll('.jd-card, .jd-skeleton-card'));
    // Hacer el swap atómico en un solo requestAnimationFrame para eliminar el frame vacío
    // que causaba el parpadeo visible en la 3ra fila y siguientes
    if('replaceChildren' in list && toRemove.length === list.children.length){
      // replaceChildren() es atómico — sin frames vacíos, sin parpadeo
      list.replaceChildren(frag);
    } else {
      // Fallback: insertar nuevo contenido ANTES de eliminar el viejo (sin frame vacío)
      var firstOld = toRemove[0] || null;
      list.insertBefore(frag, firstOld);
      toRemove.forEach(function(c){ if(c.parentNode) c.parentNode.removeChild(c); });
    }
  } else {
    list.appendChild(frag);
  }
  _initLazyImages();
  /* Signal the translator that new Firebase content arrived */
  if(typeof _jdTranslateNewCards === 'function') _jdTranslateNewCards();
}
function _setupLoadMoreSentinel(list){
  // Legacy: ya no se usa. Mantengo el stub para compatibilidad si algo lo llama.
  var old = document.getElementById('load-more-sentinel');
  if(old && old.parentNode) old.parentNode.removeChild(old);
  if(_gamesLoadMoreObserver){ _gamesLoadMoreObserver.disconnect(); _gamesLoadMoreObserver=null; }
}

// ════════════════════════════════════════════════════════════════
// INFINITE SCROLL — sin barra de páginas, carga en lotes al llegar al final
// (Reemplaza al pager numerado. Elimina barrera visual, mejora tiempo de
//  permanencia y por tanto impresiones publicitarias.)
// ════════════════════════════════════════════════════════════════
var _gamesIOSentinel = null;
var _gamesIO = null;
var _GAMES_BATCH_MORE = 12; // lote incremental al hacer scroll

function _setupInfiniteScroll(list){
  // Limpieza de restos del pager legado
  var oldPager = document.getElementById('jd-pager');
  if(oldPager && oldPager.parentNode) oldPager.parentNode.removeChild(oldPager);

  // Desconectar observer previo si existe
  if(_gamesIO){ try{ _gamesIO.disconnect(); }catch(_e){} _gamesIO = null; }
  if(_gamesIOSentinel && _gamesIOSentinel.parentNode){ _gamesIOSentinel.parentNode.removeChild(_gamesIOSentinel); }

  var total = (_gamesFiltered||[]).length;
  var shown = list.querySelectorAll('.jd-card').length;
  if(shown >= total) return; // todo cargado

  // Sentinel invisible después del grid
  var sen = document.createElement('div');
  sen.id = 'jd-infinite-sentinel';
  sen.style.cssText = 'height:1px;width:100%;margin:0;padding:0;';
  list.parentNode && list.parentNode.insertBefore(sen, list.nextSibling);
  _gamesIOSentinel = sen;

  if(!('IntersectionObserver' in window)){
    // Fallback: cargar todo de una
    _renderGamesBatch(list, shown, total - shown, false);
    _gamesPage = Math.ceil(total / _gamesPageSize);
    return;
  }

  _gamesIO = new IntersectionObserver(function(entries){
    for(var i=0;i<entries.length;i++){
      if(!entries[i].isIntersecting) continue;
      var curShown = list.querySelectorAll('.jd-card').length;
      var totalNow = (_gamesFiltered||[]).length;
      if(curShown >= totalNow){
        _gamesIO.disconnect(); _gamesIO=null;
        if(_gamesIOSentinel && _gamesIOSentinel.parentNode) _gamesIOSentinel.parentNode.removeChild(_gamesIOSentinel);
        return;
      }
      _renderGamesBatch(list, curShown, _GAMES_BATCH_MORE, false /* append */);
      _gamesPage = Math.ceil((curShown + _GAMES_BATCH_MORE) / _gamesPageSize);
      refreshIcons();
      if(currentLang !== 'es'){
        _gamesFiltered.slice(curShown, curShown+_GAMES_BATCH_MORE).forEach(function(g){
          trAPI(g.description, function(tr){
            document.querySelectorAll('[data-cdesc="'+g.id+'"]').forEach(function(e){ e.innerText=tr; });
          });
        });
      }
    }
  }, { rootMargin: '600px 0px 600px 0px', threshold: 0 });
  _gamesIO.observe(sen);
}

// Stubs de compatibilidad — el pager numerado ya no existe.
function _renderPagination(list){ _setupInfiniteScroll(list); }
function _goToPage(n){
  var list = document.getElementById('game-list');
  if(!list) return;
  _setupInfiniteScroll(list);
  try{ window.scrollTo({ top: 0, behavior: 'smooth' }); }catch(_e){ window.scrollTo(0,0); }
}

function _loadMoreGames(){
  // Compat: si algún código viejo lo llama, avanzar de página.
  _goToPage(_gamesPage + 1);
}

// ── Lazy Loading de imágenes con IntersectionObserver ────────────
var _lazyIO = null;
function _initLazyImages(){
  var imgs = document.querySelectorAll('img.lazy-img[data-src]');
  if(!imgs.length) return;
  if(!('IntersectionObserver' in window)){
    // Fallback: cargar todas directamente
    imgs.forEach(function(img){
      if(img.dataset.src){ img.src=img.dataset.src; img.removeAttribute('data-src'); img.classList.add('loaded'); }
    });
    return;
  }
  if(!_lazyIO){
    _lazyIO = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        var img = entry.target;
        if(img.dataset.src){
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.onload = function(){ img.classList.add('loaded'); };
          img.onerror = function(){ img.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2772%27 height=%2772%27%3E%3Crect width=%2772%27 height=%2772%27 rx=%2714%27 fill=%27%231e293b%27/%3E%3Ctext x=%2750%25%27 y=%2755%25%27 fill=%27%2360a5fa%27 font-family=%27Arial%27 font-size=%2726%27 font-weight=%27bold%27 text-anchor=%27middle%27 dominant-baseline=%27middle%27%3EJD%3C/text%3E%3C/svg%3E'; img.classList.add('loaded'); };
          _lazyIO.unobserve(img);
        }
      });
    }, { rootMargin: '1500px' });
  }
  imgs.forEach(function(img){ _lazyIO.observe(img); });
}
/* compat: initLazyLoading ya no existe (lazy nativo con loading=lazy) */
function initLazyLoading(){}
/* compat: función eliminada pero aún invocada */
function observeLazyImages(){}

/* compat: función eliminada pero aún invocada en 4 sitios */

function scrollToDownloads(){
  var el=document.getElementById('download-section');
  if(el)el.scrollIntoView({behavior:'smooth'});
}

/* ── Capturas: cadena de respaldos sin crossorigin ── */
function _jdScrChain(raw){
  var out=[];
  try{
    if(!/^https?:\/\//i.test(raw)){ return [typeof _jdFastImg==='function'?_jdFastImg(raw):raw]; }
    var bare=raw.replace(/^https?:\/\//i,'');
    var host=new URL(raw).hostname;
    var fast=/(^|\.)firebasestorage\.googleapis\.com$|(^|\.)googleusercontent\.com$|(^|\.)gstatic\.com$/i.test(host);
    if(fast){ out.push(raw); }
    else{
      out.push('https://wsrv.nl/?url='+encodeURIComponent(bare)+'&output=webp&q=85&n=-1&maxage=30d');
      out.push(raw);
      out.push('https://i0.wp.com/'+bare);
      out.push('https://images.weserv.nl/?url='+encodeURIComponent(bare)+'&output=jpg&q=85');
    }
  }catch(e){ out=[raw]; }
  return out.length?out:[raw];
}
function _jdScrOk(img){
  try{
    clearTimeout(img.__jdT);
    var c=img.parentNode; if(c){ c.classList.remove('jd-scr-loading','jd-scr-fail'); }
    img.style.display='';
  }catch(e){}
}
function _jdScrNext(img){
  try{
    clearTimeout(img.__jdT);
    var chain=JSON.parse(img.getAttribute('data-chain')||'[]');
    var i=(+img.getAttribute('data-ci')||0)+1;
    if(i<chain.length){
      img.setAttribute('data-ci',i);
      img.src=chain[i];
      _jdScrWatch(img);
    }else{
      var c=img.parentNode; if(c){ c.classList.remove('jd-scr-loading'); c.classList.add('jd-scr-fail'); }
      /* último intento diferido (red lenta / host caído un instante) */
      if(!img.__jdRetried){
        img.__jdRetried=1;
        setTimeout(function(){
          try{
            if(img.naturalWidth>0) return;
            var ch=JSON.parse(img.getAttribute('data-chain')||'[]');
            var base=ch[1]||ch[0]; if(!base) return;
            img.setAttribute('data-ci','0');
            img.src=base+(base.indexOf('?')>-1?'&':'?')+'jdr='+Date.now();
            if(c){ c.classList.remove('jd-scr-fail'); c.classList.add('jd-scr-loading'); }
            _jdScrWatch(img);
          }catch(e){}
        },5000);
      }
    }
  }catch(e){}
}
function _jdScrErr(img){ _jdScrNext(img); }
/* Si un respaldo tarda demasiado (proxy lento) pasa al siguiente sin esperar el error */
function _jdScrWatch(img){
  try{
    clearTimeout(img.__jdT);
    img.__jdT=setTimeout(function(){
      if(!(img.complete && img.naturalWidth>0)) _jdScrNext(img);
    },5500);
  }catch(e){}
}
window._jdScrOk=_jdScrOk; window._jdScrErr=_jdScrErr;

/* Capturas (Play Store): se pintan al abrir la ficha y de nuevo cuando llegan (hidratación) */
function _jdRenderScreens(game){
  // ── Capturas de pantalla (estilo Play Store) ──────────────────
  var _scrSec=document.getElementById('det-screens-section');
  var _scrCont=document.getElementById('det-screens-scroller');
  var _scrList=Array.isArray(game.screenshots)?game.screenshots:(Array.isArray(game.capturas)?game.capturas:[]);
  _scrList=(_scrList||[]).filter(function(u){return u && String(u).trim();}).slice(0,4);
  if(_scrCont && _scrSec){
    if(_scrList.length){
      var _scrKey=_scrList.join('|');
      if(_scrCont.__jdKey===_scrKey && _scrCont.querySelector('.jd-screen-card')){ _scrSec.style.display=''; return; }
      _scrCont.__jdKey=_scrKey;
      var attr=function(v){return String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');};
      _scrCont.innerHTML=_scrList.map(function(u,i){
        var raw=String(u).trim();
        var chain=_jdScrChain(raw);
        var gameAlt=String(game.name||game.nombre||'juego').replace(/"/g,'');
        /* Sin crossorigin (rompía hosts sin CORS). Cadena de respaldos: proxy → URL original → proxy 2.
           Las 4 se piden ya (eager): son pocas y son lo que se ve al abrir la ficha. */
        return '<div class="jd-screen-card jd-scr-loading" data-full-src="'+attr(raw)+'" role="button" tabindex="0" aria-label="Abrir captura '+(i+1)+' de '+attr(gameAlt)+'">'+
          '<img src="'+attr(chain[0])+'" data-chain="'+attr(JSON.stringify(chain))+'" data-ci="0" alt="Captura de pantalla '+(i+1)+' de '+attr(gameAlt)+' MOD APK" loading="eager" decoding="async" fetchpriority="'+(i<2?'high':'auto')+'" draggable="false" referrerpolicy="no-referrer" onload="_jdScrOk(this)" onerror="_jdScrErr(this)">'+
        '</div>';
      }).join('');
      Array.prototype.forEach.call(_scrCont.querySelectorAll('img'),function(im){ _jdScrWatch(im); });
      _jdBindScreenScroller(_scrCont);
      // Detectar landscape al cargar la primera
      var _firstImg=_scrCont.querySelector('img');
      if(_firstImg){
        _firstImg.addEventListener('load',function(){
          if(this.naturalWidth>this.naturalHeight*1.2){
            _scrCont.querySelectorAll('.jd-screen-card').forEach(function(c){c.classList.add('landscape');});
          }
        });
      }
      _scrSec.style.display='';
    }else{
      _scrSec.style.display='none';
    }
  }

}

// FIX 1: showDetail — todos los textos de UI usan t(), nombres de juegos NO se traducen
function showDetail(id){
  window.__jdPendingDetail = null;
  /* La URL pasa a ?mod=slug → marcamos el deep-link como resuelto para que
     ninguna actualización posterior vuelva a abrir/reconstruir esta ficha. */
  window.__JD_DEEPLINK_RESOLVED = true;
  try{ window.__jdDlWaitOff && window.__jdDlWaitOff(); }catch(_w){}
  try{
    var _dvOpen = document.getElementById('detail-view');
    if(_dvOpen && !_dvOpen.classList.contains('hidden') &&
       String(currentDetailId)===String(id)){
      return; /* ya está en pantalla: no tocar el DOM ni el scroll ni el contador */
    }
  }catch(_e){}
  var game=siteState.gamesList.find(function(x){return String(x.id)===String(id);});
  currentDetailId=id;
  if(!game){
    console.warn('[showDetail] No encontrado id='+id, 'Lista:', siteState.gamesList.map(function(g){return g.id;}));
    return;
  }
  // Reiniciar el estado del cronómetro de descarga (6s) cada vez que se abre una ficha nueva
  try{ if(typeof _jdResetDlTimers==='function') _jdResetDlTimers(); }catch(e){}
  // Registrar click para estadísticas
  try{ _trackClick(id, game.name||game.nombre||''); }catch(e){}

  try{
    var _verT=(game.ver||game.version||'').toString().trim();
    var _vp=_verT?(' '+_verT.replace(/^v\s*/i,'V')):'';
    document.title=window.__JD_SEO?window.__JD_SEO.title:game.name.trim()+' MOD APK'+_vp+' Gratis | JoelDroid';
  }catch(e){}

  // ══ ACTUALIZAR URL CON ?mod= PARA COMPARTIR ══════════════════════
  // Cada juego (incluyendo los nuevos de Firebase) obtiene su propia
  // URL limpia automáticamente al abrir la ficha de detalle.
  // Ejemplo: https://joeldroidmods.com/?mod=Truck-Simulator-PRO-USA-Mod
  try {
    var _slug = (typeof _jdPublicSlug === 'function') ? _jdPublicSlug(game) : String(game.id || id);
    var _shareUrl = _jdBaseUrl() + '?mod=' + encodeURIComponent(_slug);
    var _st = { jdDetail: String(id), modId: String(id), slug: _slug };
    if(window.__jdFromPop){
      window.history.replaceState(_st, document.title, _shareUrl);
    }else if(window.__jdDeepArrive){
      /* llegó por enlace compartido: debajo queda el menú inicial → "Atrás" no lo saca del sitio */
      window.__jdDeepArrive = false;
      window.history.replaceState({ jdHome: 1 }, 'JoelDroid Mods', _jdBaseUrl());
      window.history.pushState(_st, document.title, _shareUrl);
      window.__jdCanBack = true;
    }else if(window.history.state && window.history.state.jdDetail && window.__jdCanBack){
      window.history.replaceState(_st, document.title, _shareUrl);
    }else{
      window.history.pushState(_st, document.title, _shareUrl);
      window.__jdCanBack = true;
    }
  } catch(e) {}

  // ══ ACTUALIZAR META OG TAGS DINÁMICAMENTE ════════════════════════
  // Así WhatsApp/Telegram ven la imagen y descripción del juego exacto
  // cuando alguien copia el link MIENTRAS tiene la ficha abierta.
  try {
    var _gameName  = game.name || game.nombre || '';
    var _gameDesc  = game.description || game.descripcion || ('Descarga el MOD APK de ' + _gameName + ' creado por JoelDroid Mods YT');
    var _gameThumb = game.thumb || game.imagen || game.icon || '';
    var _ogBase    = 'https://joeldroidmods.com/mod/' + encodeURIComponent(_slug) + '/';

    var _setMeta = function(sel, attr, val) {
      var el = document.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };

    // Title
    var _verRaw=(game.ver||game.version||'').toString().trim();
    var _verTag=_verRaw?(' '+_verRaw.replace(/^v\s*/i,'V')):'';
    var _seoTitle=_gameName.trim()+' MOD APK'+_verTag+' Gratis | JoelDroid';
    var _seoDesc=('Descarga '+_gameName.trim()+' MOD APK'+_verTag+' para Android con dinero infinito, monedas infinitas y todo desbloqueado. Actualizado por JoelDroid Mods. '+(_gameDesc||'')).substring(0,158);
    if(window.__JD_SEO){ _seoTitle=window.__JD_SEO.title; _seoDesc=window.__JD_SEO.desc; }
    _setMeta('meta[property="og:title"]',        'content', _seoTitle);
    _setMeta('meta[name="twitter:title"]',       'content', _seoTitle);
    _setMeta('meta[property="og:description"]',  'content', _seoDesc.substring(0, 158));
    _setMeta('meta[name="twitter:description"]', 'content', _seoDesc.substring(0, 158));
    _setMeta('meta[name="description"]',         'content', _seoDesc.substring(0, 158));
    var _kwEl=document.querySelector('meta[name="keywords"]');
    if(_kwEl){ _kwEl.setAttribute('content', _gameName+' mod apk, descargar '+_gameName+' mod, '+_gameName+' dinero infinito, '+_gameName+' hack, '+_gameName+_verTag+' mod apk, mod apk android 2026, JoelDroid Mods'); }
    // Image — usar thumb del juego si existe, si no el logo del sitio
    if (_gameThumb) {
      var _imgUrl = _gameThumb.startsWith('http') ? _gameThumb : (window.location.origin + '/' + _gameThumb);
      _setMeta('meta[property="og:image"]',      'content', _imgUrl);
      _setMeta('meta[name="twitter:image"]',     'content', _imgUrl);
    }
    // URL canónica del juego
    _setMeta('meta[property="og:url"]',          'content', _ogBase);
    _setMeta('link[rel="canonical"]',            'href',    _ogBase);
  } catch(e) {}

  // ══ JSON-LD VideoGame por juego — ayuda a Google a entender la ficha ══
  try {
    ['jd-game-jsonld','jd-breadcrumb-jsonld'].forEach(function(id){
      var o=document.getElementById(id); if(o&&o.parentNode) o.parentNode.removeChild(o);
    });
    var _imgSchema=(_gameThumb&&_gameThumb.indexOf('http')===0)?_gameThumb:(window.location.origin+'/logo.png');
    var _ld=document.createElement('script');
    _ld.type='application/ld+json'; _ld.id='jd-game-jsonld';
    _ld.textContent=JSON.stringify({
      '@context':'https://schema.org',
      '@type':['VideoGame','SoftwareApplication','MobileApplication'],
      'name':_gameName+' MOD APK',
      'alternateName':_gameName,
      'softwareVersion':_verRaw||'1.0',
      'operatingSystem':'Android',
      'applicationCategory':'GameApplication',
      'description':_seoDesc.substring(0,300),
      'image':_imgSchema,
      'url':_ogBase,
      'inLanguage':'es',
      'offers':{'@type':'Offer','price':'0','priceCurrency':'USD','availability':'https://schema.org/InStock'},
      'author':{'@type':'Organization','name':'JoelDroid Mods YT','url':'https://joeldroidmods.com/'},
      'publisher':{'@type':'Organization','name':'JoelDroid Mods YT','url':'https://joeldroidmods.com/'}
    });
    document.head.appendChild(_ld);
    var _bc=document.createElement('script');
    _bc.type='application/ld+json'; _bc.id='jd-breadcrumb-jsonld';
    _bc.textContent=JSON.stringify({
      '@context':'https://schema.org','@type':'BreadcrumbList',
      'itemListElement':[
        {'@type':'ListItem','position':1,'name':'Inicio','item':_jdBaseUrl()},
        {'@type':'ListItem','position':2,'name':_gameName+' MOD APK','item':_ogBase}
      ]
    });
    document.head.appendChild(_bc);
  } catch(e) {}
  // ══════════════════════════════════════════════════════════════════

  var dv=document.getElementById('detail-view');
  /* La ficha siempre abre desde el inicio real de la página, aunque la tarjeta
     se haya tocado después de desplazarse por el catálogo. */
  if(dv)dv.scrollTop=0;
  try{
    document.documentElement.scrollTop=0;
    document.body.scrollTop=0;
    window.scrollTo(0,0);
  }catch(e){}

  // Normalizar campos — acepta esquema en español (Firebase manual) O inglés (panel)
  // nombre|name, descripcion|description, imagen|thumb, enlace|downloadButtonLink1
  var _f = function(a,b,c){ return a||b||c||''; };
  var g = {
    name:                 _f(game.name, game.nombre, ''),
    description:          _f(game.description, game.descripcion, ''),
    thumb:                _f(game.thumb, game.imagen, game.icon, 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2772%27 height=%2772%27%3E%3Crect width=%2772%27 height=%2772%27 rx=%2714%27 fill=%27%231e293b%27/%3E%3Ctext x=%2750%25%27 y=%2755%25%27 fill=%27%2360a5fa%27 font-family=%27Arial%27 font-size=%2726%27 font-weight=%27bold%27 text-anchor=%27middle%27 dominant-baseline=%27middle%27%3EJD%3C/text%3E%3C/svg%3E'),
    size:                 _f(game.size, game.peso, game.tamaño, '—'),
    ver:                  _f(game.ver, game.version, game.versión, '—'),
    downloadButtonLink1:  _f(game.downloadButtonLink1, game.enlace, game.link, '#'),
    downloadButtonLink2:  _f(game.downloadButtonLink2, game.enlace2, game.link2, '#'),
    downloadButtonText1:  _f(game.downloadButtonText1, game.boton1, 'Descargar Mod 1'),
    downloadButtonText2:  _f(game.downloadButtonText2, game.boton2, 'Descargar Mod 2'),
    downloadButtonVisible1: game.downloadButtonVisible1!==false,
    downloadButtonVisible2: game.downloadButtonVisible2!==false,
    downloadButtonColor1: _f(game.downloadButtonColor1, game.color1, '#3b82f6'),
    downloadButtonColor2: _f(game.downloadButtonColor2, game.color2, '#3b82f6'),
    downloadNameSecondary:_f(game.downloadNameSecondary, game.subtitulo, ((game.name||game.nombre||'')+' MOD').toUpperCase().trim() || 'JUEGO MOD APP'),
    features:             game.features||game.caracteristicas||[],
    warningVisible:       game.warningVisible||game.advertencia_visible||false,
    warningText:          _f(game.warningText, game.advertencia, ''),
    updateBadgeVisible:   game.updateBadgeVisible!==false,
    updateBadgeText:      _f(game.updateBadgeText, 'UPDATE'),
    updateBadgeBgColor:   _f(game.updateBadgeBgColor, '#10b981'),
    modBadgeVisible:      game.modBadgeVisible!==false,
    modBadgeText:         _f(game.modBadgeText, 'MOD APP'),
    modBadgeBgColor:      _f(game.modBadgeBgColor, '#ef4444'),
  };
  // Reemplazar game con versión normalizada para el resto de showDetail
  game = Object.assign({}, game, g);

  // Null-safe setters
  var _set=function(elId,val){var e=document.getElementById(elId);if(e)e.innerText=val;};
  var _setH=function(elId,val){var e=document.getElementById(elId);if(e)e.innerHTML=val;};

  _set('det-name', game.name);
  _set('det-name-dl-secondary', game.downloadNameSecondary || (((game.name||'')+' MOD').toUpperCase().trim()) || 'JUEGO MOD APP');
  _set('det-desc', game.description);
  // Guardar original en español para re-traducción al cambiar idioma
  var _descEl=document.getElementById('det-desc');
  if(_descEl) _descEl.dataset.esOrig = game.description;
  if(currentLang!=='es'){
    trAPI(game.description,function(tr){var e=document.getElementById('det-desc');if(e)e.innerText=tr;});
  }

  var detIcon=document.getElementById('det-icon');
  if(detIcon){detIcon.src=_jdFastImg(game.thumb||'');detIcon.loading='eager';detIcon.fetchPriority='high';detIcon.decoding='async';detIcon.classList.add('loaded');}
  _set('det-size', game.size);
  _set('det-ver', game.ver);

  // Verificación con texto del idioma actual
  var verEl=document.getElementById('det-verification-text');
  if(verEl){
    verEl.innerText='JoelDroid Mods YT \u2022 '+(tStr(siteState.verification.text||'Verificado'));
    verEl.style.color=siteState.verification.color;
  }

  // Botón detalle con texto del idioma actual
  var dlBtn=document.getElementById('det-download-home-btn');
  var dlBtnSpan=dlBtn?dlBtn.querySelector('span'):null;
  if(dlBtnSpan)dlBtnSpan.textContent=siteState.buttonSettings.globalDetailButtonText||tStr('Descargar Mod Apk');
  if(dlBtn)dlBtn.style.background='linear-gradient(135deg,'+siteState.buttonSettings.globalDetailButtonColor+','+colorPalette.blue.hex+')';

  var featCont=document.getElementById('det-mod-features');
  if(featCont)featCont.innerHTML=(game.features||[]).map(function(f){return'<span class="mod-tag">'+f+'</span>';}).join('');

  try{ _jdRenderScreens(game); }catch(_sc){}
  try{ jdDetailExtras(game); }catch(_dx){}

  // Botones de descarga — MIGRADO A HTML ESTÁTICO (ver div#det-download-buttons en el HTML)
  // Los botones #btn-descarga-1 y #btn-descarga-2 son ahora elementos estáticos.
  // El JS solo actualiza sus links, textos, colores y visibilidad según el juego activo.
  var dlBtn1=document.getElementById('btn-descarga-1');
  var dlBtn1wrap=document.getElementById('btn-descarga-1-wrapper');
  var dlBtn1txt=document.getElementById('btn-descarga-1-texto');
  var dlBtn2=document.getElementById('btn-descarga-2');
  var dlBtn2wrap=document.getElementById('btn-descarga-2-wrapper');
  var dlBtn2txt=document.getElementById('btn-descarga-2-texto');
  var btn1Text=game.downloadButtonText1||'Descargar Mod 1';
  var btn2Text=game.downloadButtonText2||'Descargar Mod 2';

  // Texto enriquecido dentro del botón: NOMBRE + vX.Y.Z (FEATURES).APK
  // Se construye automáticamente desde Firebase/panel; sin retraso (se ejecuta antes de mostrar la vista).
  function _buildDlTitle(g){
    var name = (g && g.name) ? String(g.name) : '';
    var ver  = (g && g.ver) ? String(g.ver) : '';
    // Resaltar la primera feature como descriptor de mod (ej. "Dinero Infinito")
    var featLabel = '';
    if(g && Array.isArray(g.features) && g.features.length){
      featLabel = String(g.features[0]||'').replace(/^Mod\s+/i,'');
    }
    var parts = [];
    if(name) parts.push(name);
    if(ver)  parts.push(ver);
    var base = parts.join(' ');
    if(featLabel) base += ' (' + featLabel + ')';
    if(base) base += '.APK';
    return base || 'Descargar Mod';
  }
  var dlTitle = _buildDlTitle(game);

  if(dlBtn1){dlBtn1.dataset.link=game.downloadButtonLink1||'#'; if(game.downloadButtonColor1) dlBtn1.style.background='linear-gradient(135deg,'+game.downloadButtonColor1+' 0%, '+game.downloadButtonColor1+' 45%, #22d3ee 100%)';}
  if(dlBtn1txt){dlBtn1txt.textContent=dlTitle; dlBtn1txt.dataset.orig=btn1Text;}
  if(dlBtn1wrap){dlBtn1wrap.style.display=game.downloadButtonVisible1?'':'none';}
  if(dlBtn2){dlBtn2.dataset.link=game.downloadButtonLink2||'#'; if(game.downloadButtonColor2) dlBtn2.style.background='linear-gradient(135deg,'+game.downloadButtonColor2+' 0%, '+game.downloadButtonColor2+' 45%, #22d3ee 100%)';}
  if(dlBtn2txt){dlBtn2txt.textContent=dlTitle; dlBtn2txt.dataset.orig=btn2Text;}
  if(dlBtn2wrap){dlBtn2wrap.style.display=game.downloadButtonVisible2?'':'none';}

  // Chip de peso (auto desde Firebase)
  var _sz1=document.getElementById('btn-descarga-1-size');
  if(_sz1) _sz1.textContent = game.size || '—';
  var _sz2=document.getElementById('btn-descarga-2-size');
  if(_sz2) _sz2.textContent = game.size || '—';

  var dtTitle=document.getElementById('detail-site-title-ui');
  if(dtTitle)dtTitle.innerText=siteState.ui.title;
  var dtSub=document.getElementById('detail-site-subtitle-ui');
  if(dtSub)dtSub.innerText=siteState.ui.subtitle;

  /* Mostrar detalle como página real, no como modal/capa flotante. */
  document.body.classList.add('detail-open');
  if(dv){
    dv.classList.remove('hidden');
    dv.style.removeProperty('opacity');
    dv.style.transition = 'none';
    dv.style.setProperty('position','relative','important');
    dv.style.setProperty('inset','auto','important');
    dv.style.setProperty('z-index','auto','important');
    dv.style.setProperty('width','100%','important');
    dv.style.setProperty('min-height','100dvh','important');
    dv.style.setProperty('height','auto','important');
    dv.style.setProperty('max-height','none','important');
    dv.style.setProperty('overflow','visible','important');
    dv.style.setProperty('touch-action','auto','important');
    dv.style.setProperty('pointer-events','auto','important');
    dv.style.setProperty('isolation','auto','important');
    dv.style.setProperty('contain','none','important');
    dv.style.webkitOverflowScrolling = 'auto';
    dv.style.overscrollBehaviorY     = 'auto';
    dv.style.willChange              = '';
    dv.style.transform               = '';
  }
  try{
    document.documentElement.scrollTop=0;
    document.body.scrollTop=0;
    window.scrollTo({top:0,left:0,behavior:'auto'});
    if(dv)dv.scrollTop=0;
    requestAnimationFrame(function(){
      document.documentElement.scrollTop=0;
      document.body.scrollTop=0;
      window.scrollTo(0,0);
      if(dv)dv.scrollTop=0;
    });
  }catch(e){ window.scrollTo(0,0); }

  renderRecommendedGames(id);
  applyTranslations(currentLang);
  /* Re-translate detail content injected by Firebase (download btns, desc, features) */
  if(currentLang !== 'es'){
    setTimeout(function(){ _jdTranslateDetailView(); }, 120);
  }
  refreshIcons();
  initDetRatingsComments(id);
  try{ if(window.__jdEnsureFb) window.__jdEnsureFb(); jdHydrateGame(id,function(g){ if(g && String(currentDetailId)===String(id)) _jdRenderScreens(g); }); }catch(_h){}
}

function closeDetail(fromPop){
  if(fromPop!==true){
    try{
      if(window.__jdCanBack && window.history.state && window.history.state.jdDetail){
        window.__jdCanBack = false;
        window.history.back();      /* popstate cierra la ficha */
        return;
      }
    }catch(_b){}
  }
  try{ window.__jdDlWaitOff && window.__jdDlWaitOff(); }catch(_w){}
  var dv=document.getElementById('detail-view');
  if(dv)dv.classList.add('hidden');
  document.body.classList.remove('detail-open');
  window.__JD_DL_BUSY = false;
  try{ if(typeof _jdResetDlTimers==='function') _jdResetDlTimers(); }catch(e){}
  setTimeout(function(){ try{ window._jdFlushPending(); }catch(e){} }, 60);
  try{ window.scrollTo({top:0,left:0,behavior:'auto'}); }catch(e){}
  currentDetailId=null;
  try{ document.title = 'JoelDroid Mods - MOD APK & Games for Android | 2026'; }catch(e){}
  try{ window.history.replaceState({ jdHome: 1 }, '', _jdBaseUrl()); }catch(e){}

  // ══ RESTAURAR META OG AL ESTADO GENERAL DEL SITIO ════════════════
  try {
    var _setMeta = function(sel, attr, val) {
      var el = document.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    var _siteBase = _jdBaseUrl();
    _setMeta('meta[property="og:title"]',       'content', 'JoelDroid Mods - MOD APK & Games for Android | 2026');
    _setMeta('meta[name="twitter:title"]',       'content', 'JoelDroid Mods - MOD APK & Games for Android | 2026');
    _setMeta('meta[property="og:description"]',  'content', 'Download safe MOD APK for Android: truck simulator, bus simulator, car parking and unlimited money mods by JoelDroid Mods.');
    _setMeta('meta[name="twitter:description"]', 'content', 'Download safe and updated MOD APK for Android by JoelDroid Mods.');
    _setMeta('meta[name="description"]',         'content', 'Download safe MOD APK for Android on JoelDroid Mods: simulators, car parking, truck games and unlimited money mods.');
    _setMeta('meta[property="og:image"]',        'content', window.location.origin + '/logo.png');
    _setMeta('meta[name="twitter:image"]',       'content', window.location.origin + '/logo.png');
    _setMeta('meta[property="og:url"]',          'content', _siteBase);
    _setMeta('link[rel="canonical"]',            'href',    _siteBase);
  } catch(e) {}
  // ══════════════════════════════════════════════════════════════════
}

function shareGame(){
  if(!currentDetailId) return;
  var game = siteState.gamesList.find(function(g){ return String(g.id) === String(currentDetailId); });
  if(!game) return;

  // ── URL ULTRA-LIMPIA — solo ?mod=Nombre-Del-Juego ──────────────────
  // Compatible con GitHub Pages (archivo único index.html).
  // Sin /p/, sin id=xxxx, 100% profesional y legible.
  //
  // Ejemplo: https://joeldroidmods.com/?mod=Truck-Simulator-PRO-USA
  // ──────────────────────────────────────────────────────────────────
  var slug   = (typeof _jdPublicSlug === 'function') ? _jdPublicSlug(game) : slugifyTitle(game.name);
  var base   = _jdBaseUrl();
  var shareUrl = (window.__JD_MODSET && window.__JD_MODSET[slug]) ? 'https://joeldroidmods.com/mod/' + encodeURIComponent(slug) + '/' : base + '?mod=' + encodeURIComponent(slug);

  var shareTitle = game.name + ' MOD - JoelDroidMods.com';
  var shareText  = '\uD83C\uDFAE ' + game.name + ' MOD APK \u2014 Descarga gratis en JoelDroid Mods YT';

  if(navigator.share){
    navigator.share({ title: shareTitle, text: shareText, url: shareUrl })
      .then(function(){ showToast('\u2705 \u00A1Compartido!'); })
      .catch(function(e){ if(e.name!=='AbortError') _shareFallback(shareUrl); });
  } else {
    _shareFallback(shareUrl);
  }
}

// ────────────────────────────────────────────────────────────────────
// SLUGIFY — nombre de juego → slug legible para URL
// "Global Truck Online" → "Global-Truck-Online-Mod"
// "Futbol Liga!!"       → "Futbol-Liga-Mod"
// ────────────────────────────────────────────────────────────────────
function slugifyTitle(title){
  if(!title) return 'Mod';
  return title
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'') // quitar acentos
    .replace(/[^a-zA-Z0-9\s\-]/g,'')                // solo letras/numeros/espacios/guiones
    .trim()
    .replace(/[\s\-]+/g,'-')                         // espacios y guiones múltiples → un guion
    .replace(/^-+|-+$/g,'')                          // trim guiones extremos
    +'-Mod';
}

/* ══ SETTINGS — Bottom Sheet estilo Androeed ══ */
function openSettings(){
  var overlay=document.getElementById('settings-overlay');
  if(!overlay) return;
  var det=document.getElementById('jd-st-detail');
  var list=overlay.querySelector('.jd-st-list');
  var langSec=overlay.querySelector('.jd-st-lang-section');
  if(det){det.style.display='none';}
  if(list){list.style.display='';}
  if(langSec){langSec.style.display='';}
  jdStUpdateLangBtns();
  jdStUpdateToggles();
  overlay.style.display='flex';
  document.body.style.overflowX='hidden';
  refreshIcons();
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ overlay.classList.add('show'); }); });
}
function closeSettings(){
  var overlay=document.getElementById('settings-overlay');
  if(!overlay) return;
  overlay.classList.remove('show');
  setTimeout(function(){
    overlay.style.display='none';
    document.body.style.overflowX='';
  },300);
}
function jdStDetail(key){
  if(key==='policies'){ closeSettings(); jdOpenPolicies(); return; }
  var data={
    about:{title:'Sobre Nosotros',text:'JoelDroid Mods YT es una comunidad enfocada en información, pruebas y recursos para Android. Verificamos la presentación del contenido, mantenemos enlaces organizados y damos prioridad a una experiencia rápida, seria y compatible con publicidad legítima.'}
  };
  var d=data[key]||{title:'',text:''};
  var det=document.getElementById('jd-st-detail');
  var list=document.querySelector('.jd-st-list');
  var langSec=document.querySelector('.jd-st-lang-section');
  document.getElementById('jd-st-det-title').innerText=d.title;
  document.getElementById('jd-st-det-text').innerText=d.text;
  if(list){list.style.display='none';}
  if(langSec){langSec.style.display='none';}
  if(det){det.style.display='block';}
}
function jdStBack(){
  var det=document.getElementById('jd-st-detail');
  var list=document.querySelector('.jd-st-list');
  var langSec=document.querySelector('.jd-st-lang-section');
  if(det){det.style.display='none';}
  if(list){list.style.display='';}
  if(langSec){langSec.style.display='';}
}
function jdStLang(code){
  var flags={es:'https://flagcdn.com/w40/es.png',en:'https://flagcdn.com/w40/us.png',pt:'https://flagcdn.com/w40/br.png'};
  selectLanguage(code, flags[code]||'https://flagcdn.com/w40/es.png');
  jdStUpdateLangBtns();
  try{showToast('✅ Idioma aplicado');}catch(e){}
}
function jdStUpdateLangBtns(){
  var active=localStorage.getItem('selectedLang')||currentLang||'es';
  ['es','en','pt'].forEach(function(c){
    var btn=document.getElementById('jd-stlb-'+c);
    if(btn) btn.className='jd-st-lang-btn'+(active===c?'':' inactive');
  });
}
function jdStUpdateToggles(){
  var tb=document.getElementById('jd-st-theme-btn');
  if(tb){ tb.textContent=isDarkMode?'Tema oscuro':'Tema claro'; tb.className='jd-st-lang-btn'+(isDarkMode?'':' inactive'); }
  var gb=document.getElementById('jd-st-geo-btn');
  var geo=siteState.showGeoShapes!==false;
  if(gb){ gb.textContent=geo?'Fondo ON':'Fondo OFF'; gb.className='jd-st-lang-btn'+(geo?'':' inactive'); }
}
function jdStToggleTheme(){
  toggleTheme();
  jdStUpdateToggles();
  try{showToast('✅ Tema aplicado');}catch(e){}
}
function jdStToggleGeo(){
  toggleSceneGeo(siteState.showGeoShapes===false);
  jdStUpdateToggles();
  try{showToast(siteState.showGeoShapes!==false?'✅ Fondo activado':'✅ Fondo desactivado');}catch(e){}
}
function jdStResetCookieConsent(){
  try{localStorage.removeItem('jd_cookie_consent');}catch(e){}
  try{closeSettings();}catch(e){}
  try{jdOpenPolicies('cookies');}catch(e){}
  try{showToast('Cookies y privacidad');}catch(e){}
}
function filterChip(type){
  var chipMap={popular:'popular',updated:'updated',all:'all'};
  setFilter(chipMap[type]||'all');
  window.scrollTo({top:0,behavior:'smooth'});
}
function _jdGameCategory(g){
  var raw=[g.category,g.categoria,g.type,g.tipo,g.platform,g.name,g.description,(g.features||[]).join(' ')].join(' ').toLowerCase();
  if(/\b(app|apps|aplicaci[oó]n|herramienta|tool|vpn|editor|launcher)\b/.test(raw)) return 'apps';
  if(/\b(game|juego|juegos|simulator|truck|bus|car|racing|mod)\b/.test(raw)) return 'games';
  return 'games';
}
function filterByCategory(cat){
  window.jdCurrentCategory=cat||'all';
  currentFilter='all';
  document.querySelectorAll('.filter-chip').forEach(function(b){b.classList.remove('active');});
  var all=document.getElementById('filter-all'); if(all)all.classList.add('active');
  searchQuery='';
  var sb=document.getElementById('search-bar'); if(sb)sb.value='';
  renderGames();
  window.scrollTo({top:0,behavior:'smooth'});
  try{showToast(cat==='apps'?'📱 Aplicaciones':'🎮 Juegos y mods');}catch(e){}
}
// Alias para compatibilidad con código existente
/* dead code removed: showSettingDetails */
function backToSettingsMenu(){jdStBack();}

function showToast(message){
  var toast=document.getElementById('toast-notification');
  if(toast){
    toast.innerText=message;toast.style.display='block';
    setTimeout(function(){toast.classList.add('show');},10);
    setTimeout(function(){toast.classList.remove('show');setTimeout(function(){toast.style.display='none';},300);},3000);
  }
}

// ============================================================
// THEME
// ============================================================
function jdApplyTheme(dark){
  isDarkMode = !!dark;
  document.documentElement.classList.toggle('light-mode', !isDarkMode);
  document.body.classList.toggle('light-mode', !isDarkMode);
  try{ localStorage.setItem('darkMode', isDarkMode?'dark':'light'); }catch(e){}
  try{ localStorage.setItem('jd_manual_theme','1'); }catch(e){}
  var mt=document.querySelector('meta[name="theme-color"]');
  if(mt) mt.setAttribute('content', isDarkMode?'#020408':'#f0f4f8');
  try{ _jdSyncThemeIcon(); }catch(e){}
  try{ jdSyncTabThemeIcon(); }catch(e){}
  try{ applyLightColors(); }catch(e){}
  try{ applyUIChanges(); }catch(e){}
}
function toggleTheme(){ jdApplyTheme(!isDarkMode); }
function loadThemePreference(){
  var pref=null;
  try{ pref=localStorage.getItem('darkMode'); }catch(e){}
  jdApplyTheme(pref==='dark');
  return isDarkMode;
}
function autoThemeDetection(){ loadThemePreference(); }
// Sincroniza el icono del tema reemplazando el nodo (lucide a veces no
// re-renderiza el mismo <svg>, lo que provocaba que el primer click no
// reaccionara visualmente). Reemplazamos por un <i data-lucide> nuevo.
function _jdSyncThemeIcon(){
  var ti=document.getElementById('theme-icon');
  if(!ti) return;
  var parent=ti.parentNode;
  var fresh=document.createElement('i');
  fresh.id='theme-icon';
  fresh.setAttribute('data-lucide', isDarkMode?'moon':'sun');
  parent.replaceChild(fresh, ti);
  try{ if(window.lucide && lucide.createIcons) lucide.createIcons(); }catch(e){}
}

// ============================================================
// SETTINGS PERSISTENCE
// ============================================================
// ════════════════════════════════════════════════════════════════
// PERSISTENCIA GLOBAL — GitHub Gist (tiempo real, todos los usuarios)
// El admin configura su token y Gist ID en el panel de admin.
// Cuando guarda → se publica en GitHub → todos los visitantes
// cargan esos datos al abrir el sitio.
// ════════════════════════════════════════════════════════════════
var _ghCfg=null;
var _syncPending=false;

function _loadGHConfig(){
  try{return JSON.parse(localStorage.getItem('jd_gh_cfg')||'null');}catch(e){return null;}
}
function _saveGHConfig(cfg){
  try{localStorage.setItem('jd_gh_cfg',JSON.stringify(cfg));}catch(e){}
  _ghCfg=cfg;
}

// Guardar en localStorage (inmediato) + GitHub Gist (sync) + Firebase (global)
function testServers(){
  var show=function(msg,color){
    showToast(msg);
    var el=document.getElementById('server-status')||document.getElementById('gh-status');
    if(el){el.innerText=msg;el.style.color=color||'#60a5fa';}
  };
  show('Probando servidores...','#60a5fa');
  var fb_ok=_fbReady&&!!_db;
  var admin_ok=_isAdmin();
  var gh_cfg=_loadGHConfig();
  var gh_token=!!(gh_cfg&&gh_cfg.token&&gh_cfg.gistId);
  var r1='Firebase: '+(fb_ok?'OK':'NO LISTO');
  var r2='Admin: '+(admin_ok?(_fbUser&&_fbUser.email||'activo'):'NO autenticado');
  var r3='GitHub token: '+(gh_token?'Configurado':'Sin token');
  if(gh_token){
    fetch('https://api.github.com/gists/'+gh_cfg.gistId+'?t='+Date.now(),{
      headers:{'Authorization':'token '+gh_cfg.token}
    }).then(function(r){
      var r4='GitHub Gist: '+(r.ok?'OK '+r.status:'Error '+r.status);
      show(r4, r.ok?'#10b981':'#ef4444');
      alert(r1+' | '+r2+' | '+r3+' | '+r4);
    }).catch(function(e){
      show('Error GitHub: '+e.message,'#ef4444');
      alert(r1+' | '+r2+' | '+r3+' | Error: '+e.message);
    });
  } else {
    show(admin_ok?'Firebase OK — sin token GitHub':'Sin autenticacion admin', admin_ok?'#10b981':'#f59e0b');
    alert(r1+' | '+r2+' | '+r3);
  }
}


function _jdSaveSiteState(){
  try{ var c=Object.assign({},siteState); delete c.gamesList; localStorage.setItem('siteState',JSON.stringify(c)); }catch(e){}
}

function saveSettings(){
  // Guardar localmente siempre
  _jdSaveSiteState();
  // Si el admin está logueado, también persistir en Firebase para todos
  if(_fbReady && _isAdmin()) _fbSaveSiteConfig();
}

function _loadFromGitHub(cb){
  var cfg=_ghCfg||_loadGHConfig();
  if(!cfg||!cfg.gistId){if(cb)cb(false);return;}
  // Cachebuster para evitar respuestas cacheadas
  fetch('https://api.github.com/gists/'+cfg.gistId+'?_='+Date.now(),{
    headers:{'Accept':'application/vnd.github.v3+json'}
  }).then(function(r){return r.json();})
  .then(function(data){
    var file=data&&data.files&&data.files['joeldroid_state.json'];
    if(file&&file.content){
      try{
        var remote=JSON.parse(file.content);
        // Fusionar con defaults por si hay campos nuevos
        siteState={
          ...defaultSiteState,...remote,
          ui:{...defaultSiteState.ui,...(remote.ui||{})},
          announcement:{...defaultSiteState.announcement,...(remote.announcement||{})},
          banner:{...defaultSiteState.banner,...(remote.banner||{})},
          updatedBanner:{...defaultSiteState.updatedBanner,...(remote.updatedBanner||{})},
          popularBanner:{...defaultSiteState.popularBanner,...(remote.popularBanner||{})},
          copyright:{...defaultSiteState.copyright,...(remote.copyright||{})},
          verification:{...defaultSiteState.verification,...(remote.verification||{})},
          buttonSettings:{...defaultSiteState.buttonSettings,...(remote.buttonSettings||{})},
          bgTheme:remote.bgTheme||'neon',
          youtubeUrl:remote.youtubeUrl||'',
          installYoutubeUrl:remote.installYoutubeUrl||'',
          youtubeVisible:remote.youtubeVisible!==false,
          installVisible:remote.installVisible!==false,
          showGeoShapes:remote.showGeoShapes!==false,
          activeScene:remote.activeScene||'none',
          // gamesList NO se toma del Gist — Firebase es la fuente de juegos
          // Preservar juegos que ya están en siteState (de Firebase)
          gamesList:siteState.gamesList&&siteState.gamesList.length>0
            ? siteState.gamesList
            : (remote.gamesList||[])
        };
        _jdSaveSiteState();
        if(cb)cb(true);
      }catch(e){if(cb)cb(false);}
    }else{if(cb)cb(false);}
  }).catch(function(){if(cb)cb(false);});
}

function _showGHStatus(msg,color){
  var el=document.getElementById('gh-sync-status');
  if(!el)return;
  el.textContent=msg;el.style.color=color;el.style.display='block';
  setTimeout(function(){if(el)el.style.display='none';},4000);
}

function loadSettings(){
  // Primero cargar local (instantáneo)
  var saved=localStorage.getItem('siteState');
  if(saved){
    try{
      var p=JSON.parse(saved);
      siteState={
        ...defaultSiteState,...p,
        ui:{...defaultSiteState.ui,...(p.ui||{})},
        announcement:{...defaultSiteState.announcement,...(p.announcement||{})},
        banner:{...defaultSiteState.banner,...(p.banner||{})},
        updatedBanner:{...defaultSiteState.updatedBanner,...(p.updatedBanner||{})},
        popularBanner:{...defaultSiteState.popularBanner,...(p.popularBanner||{})},
        copyright:{...defaultSiteState.copyright,...(p.copyright||{})},
        verification:{...defaultSiteState.verification,...(p.verification||{})},
        buttonSettings:{...defaultSiteState.buttonSettings,...(p.buttonSettings||{})},
        bgTheme:p.bgTheme||'neon',
        youtubeUrl:p.youtubeUrl||'',
        installYoutubeUrl:p.installYoutubeUrl||'',
        youtubeVisible:p.youtubeVisible!==false,
        installVisible:p.installVisible!==false,
        showGeoShapes:p.showGeoShapes!==false,
        activeScene:p.activeScene||'none',
        gamesList:(siteState.gamesList&&siteState.gamesList.length)?siteState.gamesList:[]
      };
    }catch(e){}
  }
  // GitHub Gist — solo para config visual, NUNCA sobreescribe juegos de Firebase
  _ghCfg=_loadGHConfig();
  if(_ghCfg&&_ghCfg.gistId){
    _loadFromGitHub(function(ok){
      if(ok){
        // Re-aplicar todo con los datos remotos
        applyUIChanges();
        renderGames();
        applyTranslations(currentLang);
        applyYoutubeVideo();
        applyInstallVideo();
        setTimeout(function(){
          applyBgTheme(siteState.bgTheme||'neon');
          _clearScene();
          _restoreScene();
        },100);
      }
    });
  }
}

function getContrastColor(hex){
  var r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  return((.299*r+.587*g+.114*b)/255)>.5?'#000000':'#ffffff';
}

function changeBrandColor(color, _save){
  var c=colorPalette[color];if(!c)return;
  document.documentElement.style.setProperty('--brand-color',c.hex);
  document.documentElement.style.setProperty('--border-color','rgba('+c.rgb+',.7)');
  document.documentElement.style.setProperty('--neon-border','0 0 15px rgba('+c.rgb+',.6),inset 0 0 8px rgba('+c.rgb+',.3)');
  siteState.ui.selectedColor=color;
  document.querySelectorAll('#color-selector-ui .color-option').forEach(function(el){el.classList.remove('active');});
  var el=document.getElementById('color-option-'+color);if(el)el.classList.add('active');
  // Solo guardar cuando el usuario elige explícitamente (_save=true)
  // NO guardar cuando se llama desde applyUIChanges (render normal)
  if(_save===true) saveSettings();
}

// ════════════════════════════════════════════════════════════════

function applyUIChanges(){
  var _jdTrIds={'ann-text-ui':1,'copyright-text-ui':1,'copyright-text-det':1};
  var setTxt=function(id,v){
    var el=document.getElementById(id); if(!el) return;
    if(_jdTrIds[id]){
      /* texto del panel: se guarda el original y NO se reescribe en español si ya está traducido (evita parpadeo/bucle) */
      var same=(el.dataset.orig===v);
      el.dataset.orig=v;
      if(currentLang==='es'){ if(el.innerText!==v) el.innerText=v; }
      else if(!same||!el.dataset.trLang||el.dataset.trLang!==currentLang){
        trAPI(v,function(tr){ var e=document.getElementById(id); if(e&&e.innerText!==tr){ e.innerText=tr; } if(e) e.dataset.trLang=currentLang; });
      }
      return;
    }
    if(el.innerText!==v) el.innerText=v;
  };
  setTxt('site-title-ui',siteState.ui.title);
  setTxt('detail-site-title-ui',siteState.ui.title);
  setTxt('site-subtitle-ui',siteState.ui.subtitle);
  setTxt('detail-site-subtitle-ui',siteState.ui.subtitle);
  // LOGO — CUADRADO OVALADO con border-radius:20% — NUNCA circulo
  var lc=document.getElementById('logo-container');
  if(lc){
    lc.style.display=siteState.ui.logoVisible?'flex':'none';
    lc.style.borderRadius='20%';
    lc.style.overflow='hidden';
    lc.style.aspectRatio='1/1';
    var img=document.getElementById('logo-img'),svg=document.getElementById('logo-svg');
    // Logo: usar logoUrl del admin si está configurado, sino usar el logo de JoelDroid embebido
    var _lsrcFinal = (siteState.ui.logoUrl && siteState.ui.logoUrl.trim())
      ? siteState.ui.logoUrl
      : (typeof JD_LOGO_B64 !== 'undefined' ? JD_LOGO_B64 : '');
    if(_lsrcFinal){
      if(!img){
        img=document.createElement('img');
        img.id='logo-img';
        img.className='notranslate';
        img.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:20%;display:block;';
        lc.appendChild(img);
      }
      try{
        // Solo agregar cache-buster para URLs externas (no para data: URIs)
        var _lsrc = _lsrcFinal;
        if(_lsrc.indexOf('data:') !== 0 && (_lsrc.indexOf('firebasestorage')>=0||_lsrc.indexOf('githubusercontent')>=0)){
          _lsrc+=(_lsrc.indexOf('?')>=0?'&':'?')+'v='+Math.floor(Date.now()/300000);
        }
        img.onerror=function(){
          try{
            this.onerror=null;
            // Fallback: usar logo embebido en lugar de logo.png externo
            if(typeof JD_LOGO_B64 !== 'undefined') this.src = JD_LOGO_B64;
          }catch(fe){}
        };
        if(img.src!==_lsrc) img.src=_lsrc;
        img.style.borderRadius='20%';
        img.style.display='block';
        if(svg)svg.style.display='none';
      }catch(logoErr){
        if(svg){svg.style.color=siteState.ui.logoColor||'#fff';svg.style.display='block';}
        if(img)img.style.display='none';
      }
    }else{
      if(svg){svg.style.color=siteState.ui.logoColor;svg.style.display='block';}
      if(img)img.style.display='none';
      refreshIcons();
    }
  }
  // LOGO DETAIL VIEW — misma forma cuadrada ovalada
  var dlc=document.getElementById('detail-logo-container');
  if(dlc){ dlc.style.borderRadius='20%'; dlc.style.overflow='hidden'; }
  var dimg=document.getElementById('detail-logo-img');
  if(dimg){ dimg.style.borderRadius='20%'; }
  // FAVICON — sincronizar con el logo del Panel en tiempo real + cache busting
  _refreshFavicon();
  document.documentElement.style.setProperty('--title-text-color',siteState.ui.titleTextColor);
  document.documentElement.style.setProperty('--subtitle-text-color',siteState.ui.subtitleTextColor);
  changeBrandColor(siteState.ui.selectedColor, false); // render only, no save
  // ANNOUNCEMENT
  var ann=document.getElementById('site-announcement'),annTxt=document.getElementById('ann-text-ui');
  if(ann&&annTxt){
    ann.style.display=siteState.announcement.visible?'flex':'none';
    ann.style.background='transparent'; // siempre transparente
    annTxt.dataset.orig=siteState.announcement.text;
    annTxt.innerText=siteState.announcement.text;
    if(currentLang!=='es'){trAPI(siteState.announcement.text,function(tr){var e=document.getElementById('ann-text-ui');if(e)e.innerText=tr;});}
    annTxt.dataset.adminCustom='1';
    var _au=(siteState.announcement.url||'').trim();
    ann.style.cursor=/^https?:\/\//i.test(_au)?'pointer':'';
    ann.onclick=/^https?:\/\//i.test(_au)?function(){ window.open(_au,'_blank','noopener'); }:null;
  }
  var main=document.getElementById('home-view');
  if(main){if(!siteState.announcement.visible)main.classList.add('announcement-hidden');else main.classList.remove('announcement-hidden');}
  updateBannerBasedOnFilter();
  // COPYRIGHT
  var yr=new Date().getFullYear();
  var yearTxt=siteState.copyright.text.replace('{year}','2018\u2013'+yr);
  setTxt('copyright-text-ui',yearTxt);setTxt('copyright-text-det',yearTxt);
  applyYoutubeVideo();
  applyInstallVideo();
}

// Stubs — funciones de panel eliminadas
function renderColorSelector(){}
function liveUpdate(){ applyUIChanges(); }
function renderAdminUI(){}

function openGameEditor(){}
function closeGameEditor(){}
function saveGame(){}
function renderGameEditorList(){}
function deleteGameGlobal(){}

function slugify(name){
  if(!name) return '';
  return name.toString().toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '').trim()
    .replace(/\s+/g, '-').replace(/-+/g, '-');
}

function findGameBySlug(slug){
  if(!slug || !siteState.gamesList) return null;
  var bare = slug.replace(/-mod$/, '');
  return siteState.gamesList.find(function(g){
    if(g.visible === false) return false;
    var s = slugify(g.name);
    return s === slug || s === bare || s + '-mod' === slug;
  }) || null;
}

function _handle404Redirect(){
  try {
    var p = new URLSearchParams(window.location.search);
    var path = p.get('p') || '';
    var id = p.get('id') || '';
    // Si 404.html nos redirigió desde /download/?id=X -> redirigir de vuelta
    if (path === 'download' && id) {
      window.location.replace('/download/?id=' + encodeURIComponent(id) + (p.get('modo') ? '&modo=' + p.get('modo') : ''));
      return true;
    }
  } catch(e) {}
  return false;
}
function checkDeepLink(){
  try{
    /* Nunca reabrir/reconstruir una ficha ya abierta: eso reiniciaba la
       cuenta regresiva de descarga y devolvía al usuario al inicio. */
    if(window.__JD_DEEPLINK_RESOLVED) return;
    if(typeof currentDetailId!=='undefined' && currentDetailId){ window.__JD_DEEPLINK_RESOLVED = true; return; }
    if(!window.__JD_DEEPLINK){
      var p0  = new URLSearchParams(window.location.search || '');
      var h0  = String(window.location.hash || '').replace(/^#/, '');
      var hp  = new URLSearchParams(h0.indexOf('=') >= 0 ? h0 : '');
      var path = decodeURIComponent(window.location.pathname || '');
      var parts = path.split('/').filter(Boolean);
      var last = parts.length ? parts[parts.length-1] : '';
      if(/^index\.html?$/i.test(last)) last = '';
      var pathSlug = '';
      if(parts.length >= 2 && /^(game|juego|mod|mods|app|apps)$/i.test(parts[parts.length-2])) pathSlug = last;
      if(!pathSlug && last && !/\.html?$/i.test(last) && !/^(download|descarga)$/i.test(last)) pathSlug = last;
      var ms = p0.get('mod') || p0.get('slug') || hp.get('mod') || hp.get('slug') || pathSlug || '';
      var di = p0.get('id') || p0.get('gameId') || hp.get('id') || hp.get('gameId') || '';
      var gs = p0.get('game') || hp.get('game') || '';
      if(h0 && !ms && !di && !gs && /^\/?(game|juego|mod|mods)\//i.test(h0)) ms = h0.split('/').pop();
      if(ms || di || gs) window.__JD_DEEPLINK = { mod: ms||'', id: di||'', game: gs||'', opened:false, tries:0 };
    }
    if(!window.__JD_DEEPLINK || window.__JD_DEEPLINK.opened) return;
    var modSlug  = window.__JD_DEEPLINK.mod;
    var directId = window.__JD_DEEPLINK.id;
    var gameSlug = window.__JD_DEEPLINK.game;
    if(!modSlug && !directId && !gameSlug) return;

    function _normSlug(s){
      if(!s) return '';
      try{ s = decodeURIComponent(String(s)); }catch(_e){ s = String(s); }
      return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')
        .replace(/\.html?$/i,'').replace(/-Mod$/i,'').replace(/\bMod\b$/i,'')
        .replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-+|-+$/g,'').toLowerCase();
    }
    function _list(){
      var a = (siteState && siteState.gamesList && siteState.gamesList.length) ? siteState.gamesList : [];
      if((!a || !a.length) && window.__JD_STATIC_GAMES && window.__JD_STATIC_GAMES.length) a = window.__JD_STATIC_GAMES;
      return a || [];
    }
    var games = _list();
    var found = null;
    if(directId){
      found = games.find(function(x){ return x.visible !== false && String(x.id) === String(directId); }) || null;
    }
    if(modSlug && !found){
      var incomingNorm = _normSlug(modSlug);
      found = games.find(function(g){
        if(g.visible === false) return false;
        var name = g.name || g.nombre || '';
        var rawId = String(g.id || '');
        var rawSlug = String(g.slug || g.nombre_url || '');
        var generated = (typeof slugifyTitle === 'function') ? _normSlug(slugifyTitle(name)) : _normSlug(name);
        return rawId === String(modSlug) || _normSlug(rawId) === incomingNorm ||
          (rawSlug && (rawSlug === String(modSlug) || _normSlug(rawSlug) === incomingNorm)) ||
          generated === incomingNorm || _normSlug(name) === incomingNorm;
      }) || null;
      if(!found){ /* enlace viejo (alias): solo si ningún juego coincide por nombre */
        try{
          var _aid = window.__JD_SLUG_MAP && (window.__JD_SLUG_MAP[modSlug] || window.__JD_SLUG_MAP[incomingNorm]);
          if(_aid) found = games.find(function(x){ return x.visible !== false && String(x.id) === String(_aid); }) || null;
        }catch(_mapErr){}
      }
      if(!found && incomingNorm.length >= 4){
        found = games.find(function(g){
          if(g.visible === false) return false;
          var gNorm = _normSlug(g.name || g.nombre || '');
          return gNorm && (incomingNorm.indexOf(gNorm) !== -1 || gNorm.indexOf(incomingNorm) !== -1);
        }) || null;
      }
    }
    if(gameSlug && !found && typeof findGameBySlug === 'function') found = findGameBySlug(gameSlug);
    if(found){
      if(siteState && (!siteState.gamesList || !siteState.gamesList.length)) siteState.gamesList = games;
      window.__JD_DEEPLINK.opened = true;
      window.__jdDeepArrive = true;
      showDetail(found.id);
      return;
    }
    if(!games.length){ setTimeout(checkDeepLink, 300); return; }   /* lista aún no llegó: esperar sin rendirse */
    window.__JD_DEEPLINK.tries = (window.__JD_DEEPLINK.tries||0) + 1;
    if(window.__JD_DEEPLINK.tries < 30){
      setTimeout(checkDeepLink, window.__JD_DEEPLINK.tries < 20 ? 80 : 250);
    }else{
      window.__JD_DEEPLINK_RESOLVED = true;
      try{ window.__jdDlWaitOff && window.__jdDlWaitOff(); }catch(_w){}
      try{ window.history.replaceState({ jdHome: 1 }, '', _jdBaseUrl()); }catch(_r){}
      try{ showToast('⚠️ No se encontró el juego del enlace. Actualiza o revisa si sigue publicado.'); }catch(_e){}
    }
  }catch(e){}
}


// ════════════════════════════════════════════════════════════════════════
// CUENTAS + VALORACIONES + LIKES + COMENTARIOS  — v4 (rediseño completo)
//
// · Las cuentas viven en Firebase Authentication (servidor), NO en
//   localStorage. Si el usuario vuelve mañana, desde otro navegador o
//   después de limpiar datos, solo inicia sesión: la cuenta sigue ahí.
//   La sesión se mantiene abierta (persistencia LOCAL de Firebase).
// · Al crear la cuenta se pide un NOMBRE DE USUARIO (único). Los comentarios
//   muestran ese nombre y un avatar robot; el correo NUNCA se publica.
// · Valoraciones, likes y comentarios se guardan en Firestore y se ven
//   en tiempo real. Si algo falla se muestra el motivo real (no se
//   simula un guardado "local").
// ════════════════════════════════════════════════════════════════════════

// ── AVATARES ROBOT (SVG inline, sin archivos externos) ───────────────────
var JD_AVATARS = [
  {id:'r1', bg:'#fde047', head:'#fef9c3', dark:'#a16207'},   /* amarillo */
  {id:'r2', bg:'#4ade80', head:'#dcfce7', dark:'#15803d'},   /* verde    */
  {id:'r3', bg:'#60a5fa', head:'#dbeafe', dark:'#1d4ed8'},   /* azul     */
  {id:'r4', bg:'#fb923c', head:'#ffedd5', dark:'#c2410c'},   /* naranja  */
  {id:'r5', bg:'#f472b6', head:'#fce7f3', dark:'#be185d'},   /* rosado   */
  {id:'r6', bg:'#a78bfa', head:'#ede9fe', dark:'#6d28d9'},   /* morado   */
  {id:'r7', bg:'#22d3ee', head:'#cffafe', dark:'#0e7490'},   /* celeste  */
  {id:'r8', bg:'#f87171', head:'#fee2e2', dark:'#b91c1c'}    /* rojo     */
];
function _jdHash(s){ var h=0; s=String(s||''); for(var i=0;i<s.length;i++){ h=((h<<5)-h)+s.charCodeAt(i); h|=0; } return Math.abs(h); }
function jdAvatarFor(key){ return JD_AVATARS[_jdHash(key)%JD_AVATARS.length].id; }
function jdAvatarSvg(id){
  var a=JD_AVATARS.filter(function(x){ return x.id===id; })[0]||JD_AVATARS[0];
  return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">'+
    '<circle cx="32" cy="32" r="32" fill="'+a.bg+'"/>'+
    '<rect x="22" y="49" width="20" height="9" rx="3.5" fill="'+a.dark+'" opacity=".85"/>'+
    '<line x1="32" y1="9" x2="32" y2="17" stroke="'+a.dark+'" stroke-width="2.6" stroke-linecap="round"/>'+
    '<circle cx="32" cy="8.5" r="3" fill="'+a.dark+'"/>'+
    '<rect x="9.5" y="27" width="5" height="11" rx="2.5" fill="'+a.dark+'"/>'+
    '<rect x="49.5" y="27" width="5" height="11" rx="2.5" fill="'+a.dark+'"/>'+
    '<rect x="14" y="17" width="36" height="31" rx="10" fill="'+a.head+'" stroke="'+a.dark+'" stroke-width="2.4"/>'+
    '<circle cx="25" cy="30" r="5" fill="#fff" stroke="'+a.dark+'" stroke-width="1.6"/>'+
    '<circle cx="39" cy="30" r="5" fill="#fff" stroke="'+a.dark+'" stroke-width="1.6"/>'+
    '<circle cx="26" cy="31" r="2.4" fill="'+a.dark+'"/>'+
    '<circle cx="40" cy="31" r="2.4" fill="'+a.dark+'"/>'+
    '<path d="M25 40.5c2 2.6 12 2.6 14 0" fill="none" stroke="'+a.dark+'" stroke-width="2.4" stroke-linecap="round"/>'+
  '</svg>';
}
function jdAvatarHtml(id, size){
  size=size||32;
  return '<span class="jd-av" style="width:'+size+'px;height:'+size+'px">'+jdAvatarSvg(id)+'</span>';
}

// ── Nombre público seguro: jamás un correo ───────────────────────────────
function _jdCleanName(n){
  n=String(n==null?'':n).trim();
  if(n.indexOf('@')>=0) n=n.split('@')[0];        /* "juan@gmail.com" → "juan" */
  n=n.replace(/[^\w.\-\u00C0-\u024F ]/g,'').trim().slice(0,24);
  return n||'Usuario';
}
function _jdRcEsc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function _jdMaskEmail(e){
  e=String(e||''); var i=e.indexOf('@'); if(i<1) return '';
  return e.slice(0,Math.min(2,i))+'•••'+e.slice(i);
}

// ── Estado de sesión ─────────────────────────────────────────────────────
var _jdProfile = null;          /* {uid, username, avatar} del usuario actual */
var _jdAuthResolved = false;    /* true cuando Firebase ya informó el estado real */
var _jdAuthHooked = false;
(function(){ try{ _jdProfile = JSON.parse(localStorage.getItem('jd_user_hint')||'null'); }catch(e){} })();
function _jdSaveHint(p){ try{ if(p) localStorage.setItem('jd_user_hint',JSON.stringify(p)); else localStorage.removeItem('jd_user_hint'); }catch(e){} }

/* Usuario real (Firebase, no anónimo). Mientras el SDK carga, se usa la
   pista local SOLO para pintar la interfaz (nunca para escribir). */
function _jdRcUser(){
  var fb=(typeof _fbAuth!=='undefined'&&_fbAuth&&_fbAuth.currentUser&&!_fbAuth.currentUser.isAnonymous)?_fbAuth.currentUser:null;
  if(fb){
    var p=(_jdProfile&&_jdProfile.uid===fb.uid)?_jdProfile:null;
    return {uid:fb.uid, name:(p&&p.username)||_jdCleanName(fb.displayName)||'Usuario',
            avatar:(p&&p.avatar)||jdAvatarFor(fb.uid), isAdmin:fb.uid===ADMIN_UID, real:true};
  }
  if(!_jdAuthResolved && _jdProfile && _jdProfile.uid){
    return {uid:_jdProfile.uid, name:_jdProfile.username, avatar:_jdProfile.avatar, isAdmin:false, real:false};
  }
  return null;
}

/* Promesa: SDK cargado + estado de auth conocido */
function _jdFbReady(){
  return (typeof window.__jdEnsureFb==='function'?window.__jdEnsureFb():Promise.resolve()).then(function(){
    return new Promise(function(res){
      var t=0;(function w(){
        if(typeof _db!=='undefined'&&_db&&typeof _fbAuth!=='undefined'&&_fbAuth&&_jdAuthHooked&&_jdAuthResolved){res();return;}
        if(typeof _fbAuth!=='undefined'&&_fbAuth&&!_jdAuthHooked) _jdHookAuth();
        if(++t>300){res();return;}
        setTimeout(w,50);
      })();
    });
  });
}

(function _jdWaitHook(){ var t=0;(function w(){ if(typeof _fbAuth!=='undefined'&&_fbAuth){_jdHookAuth();return;} if(++t<600) setTimeout(w,100); })(); })();

/* Lee (o crea) el perfil público: usuarios/{uid} = {username, avatar}. SIN correo. */
// ── UI del modal de cuenta ───────────────────────────────────────────────
var _jdPickedAvatar = 'r1';
function openAuthModal(tab){
  var m=document.getElementById('auth-modal'); if(!m) return;
  m.style.display='flex'; document.body.style.overflowX='hidden';
  if(typeof window.__jdEnsureFb==='function') window.__jdEnsureFb();
  showAuthTab(_jdRcUser()&&!tab ? 'profile' : (tab||(_jdRcUser()?'profile':'login')));
}
function closeAuthModal(){
  var m=document.getElementById('auth-modal'); if(m) m.style.display='none';
  document.body.style.overflowX='';
}
function openUserMenu(){ openAuthModal(_jdRcUser()?'profile':'login'); }
function showAuthTab(tab){
  ['login','register','forgot','profile'].forEach(function(t){
    var el=document.getElementById('auth-panel-'+t); if(el) el.style.display=(t===tab)?'block':'none';
  });
  if(tab==='register') _jdRenderAvatarPicker('auth-avatar-picker',_jdPickedAvatar,function(id){ _jdPickedAvatar=id; });
  if(tab==='profile') _renderProfile();
  ['auth-err-login','auth-ok-login','auth-err-reg','auth-ok-reg','auth-err-forgot','auth-ok-forgot','auth-err-profile'].forEach(function(id){
    var el=document.getElementById(id); if(el){el.style.display='none';el.textContent='';}
  });
}
function showForgotPanel(){ showAuthTab('forgot'); }
function _showMsg(id,msg,type){
  var el=document.getElementById(id); if(!el) return;
  el.textContent=msg; el.style.display='block'; el.className=type==='ok'?'auth-success':'auth-error';
}
function _jdRenderAvatarPicker(boxId, selected, onPick){
  var box=document.getElementById(boxId); if(!box) return;
  box.innerHTML=JD_AVATARS.map(function(a){
    return '<button type="button" class="jd-av-opt'+(a.id===selected?' on':'')+'" data-av="'+a.id+'" aria-label="Avatar '+a.id+'">'+jdAvatarHtml(a.id,40)+'</button>';
  }).join('');
  Array.prototype.forEach.call(box.querySelectorAll('.jd-av-opt'),function(b){
    b.onclick=function(){
      Array.prototype.forEach.call(box.querySelectorAll('.jd-av-opt'),function(x){ x.classList.remove('on'); });
      b.classList.add('on'); onPick&&onPick(b.getAttribute('data-av'));
    };
  });
}
function _updateFAB(){
  var u=_jdRcUser();
  var dot=document.getElementById('user-fab-dot'), av=document.getElementById('user-fab-avatar'), fab=document.getElementById('user-fab');
  if(!dot||!av) return;
  if(u){
    dot.style.display='block';
    av.innerHTML=jdAvatarSvg(u.avatar);
    av.classList.add('jd-fab-robot');
    if(fab) fab.style.background='transparent';
  }else{
    dot.style.display='none';
    av.classList.remove('jd-fab-robot');
    av.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    if(fab) fab.style.background='linear-gradient(135deg,#2563eb,#06b6d4)';
  }
}
function _renderProfile(){
  var u=_jdRcUser(); if(!u) return;
  var av=document.getElementById('profile-avatar-big'); if(av){ av.innerHTML=jdAvatarSvg(u.avatar); }
  var un=document.getElementById('profile-username'); if(un) un.textContent=u.name;
  var em=document.getElementById('profile-email');
  if(em){ var fb=(_fbAuth&&_fbAuth.currentUser)||null; em.textContent=fb?_jdMaskEmail(fb.email):''; }
  var jn=document.getElementById('profile-joined');
  if(jn){ var fb2=(_fbAuth&&_fbAuth.currentUser)||null; var ct=fb2&&fb2.metadata&&fb2.metadata.creationTime;
    jn.textContent=ct?('Miembro desde '+new Date(ct).toLocaleDateString('es')):''; }
  _jdRenderAvatarPicker('profile-avatar-picker',u.avatar,function(id){ jdChangeAvatar(id); });
}
// ── Mensajes de error legibles ───────────────────────────────────────────
function _jdAuthErr(e){
  var c=(e&&e.code)||'';
  if(c==='auth/email-already-in-use') return 'Este correo ya tiene una cuenta. Inicia sesión.';
  if(c==='auth/invalid-email') return 'El correo no es válido.';
  if(c==='auth/weak-password') return 'La contraseña es muy débil (mínimo 6 caracteres).';
  if(c==='auth/too-many-requests') return 'Demasiados intentos. Espera unos minutos.';
  if(c==='auth/network-request-failed') return 'Sin conexión. Revisa tu internet.';
  if(c==='auth/operation-not-allowed') return 'El acceso por correo no está activado en Firebase (Authentication → Sign-in method → Correo/contraseña).';
  if(c==='auth/user-not-found'||c==='auth/wrong-password'||c==='auth/invalid-credential'||c==='auth/invalid-login-credentials') return 'Correo o contraseña incorrectos.';
  return 'No se pudo completar ('+(c||(e&&e.message)||'error')+')';
}
function _jdValidGmail(e){ return /^[a-zA-Z0-9._%+\-]+@gmail\.com$/.test(String(e||'').trim()); }
function _jdValidUser(u){ return /^[A-Za-z0-9_.\-]{3,20}$/.test(u); }
function _jdBusyBtn(id,on,txt){ var b=document.getElementById(id); if(!b) return; b.disabled=!!on; if(txt) b.textContent=txt; }

// ── Registro ─────────────────────────────────────────────────────────────
// ── Inicio de sesión (+ migración automática de cuentas locales antiguas) ──
function _jdLegacyHash(s){ var h=0; for(var i=0;i<s.length;i++){h=((h<<5)-h)+s.charCodeAt(i);h|=0;} return h.toString(36); }
function _jdLegacyFind(email,pass){
  try{
    var users=JSON.parse(localStorage.getItem('jd_users')||'[]');
    return users.filter(function(u){ return u.email===email && u.pass===_jdLegacyHash(pass); })[0]||null;
  }catch(e){ return null; }
}
/* ── Registro de usuarios dentro de la colección `ratings` (permitida por tus reglas) ──
   ratings/u_<uid> → {k:'u', username, avatar, enc(correo CIFRADO), createdAt, lastLogin}
   ratings/n_<usuario> → {k:'n', uid}   (reserva el nombre de usuario)
   El correo se cifra con la clave pública del admin: nadie más puede leerlo. */
function _jdUDoc(uid){ return _db.collection('ratings').doc('u_'+uid); }
var _jdPubKeyP=null;
function _jdPubKey(){
  if(_jdPubKeyP) return _jdPubKeyP;
  _jdPubKeyP=fetch('https://firestore.googleapis.com/v1/projects/joeldroid-mods/databases/(default)/documents/siteConfig/usersKey?key=AIzaSyD1-2HWci10K1klI7AqS-t1D0LfI_0FV9M',{cache:'no-store'})
    .then(function(r){ return r.ok?r.json():null; })
    .then(function(d){ var p=d&&d.fields&&d.fields.pub&&d.fields.pub.stringValue; return p?JSON.parse(p):null; })
    .catch(function(){ return null; })
    .then(function(k){ if(!k) _jdPubKeyP=null; return k; });
  return _jdPubKeyP;
}
function _jdB64(buf){ var b=new Uint8Array(buf),s=''; for(var i=0;i<b.length;i++) s+=String.fromCharCode(b[i]); return btoa(s); }
function _jdEncEmail(email){
  if(!window.crypto||!crypto.subtle||!email) return Promise.resolve('');
  return _jdPubKey().then(function(jwk){
    if(!jwk) return '';
    return crypto.subtle.importKey('jwk',jwk,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt'])
      .then(function(k){ return crypto.subtle.encrypt({name:'RSA-OAEP'},k,new TextEncoder().encode(String(email).toLowerCase())); })
      .then(_jdB64);
  }).catch(function(){ return ''; });
}
/* Guarda/actualiza el registro del usuario (sin romper nada si falla) */
function _jdSaveUser(user,p,isNew){
  return _jdEncEmail(user.email).then(function(enc){
    var ts=firebase.firestore.FieldValue.serverTimestamp();
    var d={k:'u',username:p.username,avatar:p.avatar,lastLogin:ts};
    if(enc) d.enc=enc;
    if(isNew) d.createdAt=ts;
    return _jdUDoc(user.uid).set(d,{merge:true});
  }).catch(function(e){ try{console.warn('[JD user]',e&&e.code||e);}catch(_){} });
}
function _jdLoadProfile(user,done){
  var finish=function(p){ _jdProfile=p; _jdSaveHint(p); done&&done(p); };
  var fallback={uid:user.uid,username:_jdCleanName(user.displayName||(user.email||'').split('@')[0]),avatar:jdAvatarFor(user.uid)};
  if(!_db){ finish(fallback); return; }
  _jdUDoc(user.uid).get().then(function(doc){
    var d=doc.exists?doc.data():null;
    if(d&&d.username){
      var p={uid:user.uid,username:d.username,avatar:d.avatar||jdAvatarFor(user.uid)};
      finish(p);
      _jdSaveUser(user,p,false);                 /* actualiza último ingreso y rellena el correo cifrado si faltaba */
    }else{
      finish(fallback);
      _jdSaveUser(user,fallback,true);
    }
  }).catch(function(){ finish((_jdProfile&&_jdProfile.uid===user.uid)?_jdProfile:fallback); });
}
function jdChangeAvatar(id){
  var u=_jdRcUser(); if(!u||!u.real||!_db) return;
  _jdUDoc(u.uid).set({k:'u',avatar:id,username:u.name},{merge:true}).then(function(){
    _jdProfile={uid:u.uid,username:u.name,avatar:id}; _jdSaveHint(_jdProfile);
    _updateFAB(); _renderProfile(); _updateDetCommentUI(); showToast('🤖 Avatar actualizado');
  }).catch(function(e){ _showMsg('auth-err-profile','No se pudo cambiar el avatar ('+(e&&e.code||'error')+')'); });
}
var _jdLastAuthKey='';
function _jdHookAuth(){
  if(_jdAuthHooked||typeof _fbAuth==='undefined'||!_fbAuth) return;
  _jdAuthHooked=true;
  _fbAuth.onAuthStateChanged(function(user){
    var real=!!(user&&!user.isAnonymous), key=real?user.uid:(user?'anon':'none');
    var after=function(){
      _jdAuthResolved=true; _updateFAB(); _updateDetCommentUI();
      if(_currentGameId&&key!==_jdLastAuthKey) initDetRatingsComments(_currentGameId);
      _jdLastAuthKey=key;
      if(real) setTimeout(_jdFlushPending,1200);
    };
    if(real){ _jdLoadProfile(user,after); }
    else{ if(_jdProfile){ _jdProfile=null; _jdSaveHint(null); } after(); }
  });
}
function doRegister(){
  var username=(document.getElementById('auth-user-reg').value||'').trim();
  var email=(document.getElementById('auth-email-reg').value||'').trim().toLowerCase();
  var pass=document.getElementById('auth-pass-reg').value||'';
  var pass2=document.getElementById('auth-pass2-reg').value||'';
  if(!username||!email||!pass||!pass2){_showMsg('auth-err-reg','Completa todos los campos');return;}
  if(!_jdValidUser(username)){_showMsg('auth-err-reg','Usuario: 3 a 20 caracteres (letras, números, _ . -). Sin espacios ni @.');return;}
  if(!_jdValidGmail(email)){_showMsg('auth-err-reg','Solo se aceptan correos @gmail.com');return;}
  if(pass.length<6){_showMsg('auth-err-reg','La contraseña debe tener al menos 6 caracteres');return;}
  if(pass!==pass2){_showMsg('auth-err-reg','Las contraseñas no coinciden');return;}
  _jdBusyBtn('auth-btn-register',true,'Creando…');
  var key=username.toLowerCase(), avatar=_jdPickedAvatar||jdAvatarFor(username);
  _jdEnsureSession().then(function(){
    if(!_fbAuth||!_db) throw {code:'auth/network-request-failed'};
    return _db.collection('ratings').doc('n_'+key).get().catch(function(){ return {exists:false}; }).then(function(d){
      if(d.exists) throw {code:'jd/username-taken'};
      return _fbAuth.createUserWithEmailAndPassword(email,pass);
    });
  }).then(function(cred){
    var user=cred.user;
    return user.updateProfile({displayName:username}).catch(function(){}).then(function(){
      return _jdEncEmail(email);
    }).then(function(enc){
      var ts=firebase.firestore.FieldValue.serverTimestamp(), b=_db.batch();
      b.set(_db.collection('ratings').doc('n_'+key),{k:'n',uid:user.uid,name:username});
      var ud={k:'u',username:username,avatar:avatar,createdAt:ts,lastLogin:ts}; if(enc) ud.enc=enc;
      b.set(_jdUDoc(user.uid),ud);
      return b.commit().catch(function(e){ try{console.warn('[JD reg]',e&&e.code||e);}catch(_){} });
    }).then(function(){
      _jdProfile={uid:user.uid,username:username,avatar:avatar}; _jdSaveHint(_jdProfile);
      _jdAuthResolved=true;
      _showMsg('auth-ok-reg','¡Cuenta creada! Bienvenido, '+username+' ✓','ok');
      _updateFAB(); _updateDetCommentUI(); if(_currentGameId) initDetRatingsComments(_currentGameId);
      setTimeout(function(){closeAuthModal();showToast('🤖 ¡Cuenta creada! Bienvenido, '+username+'!');},900);
    });
  }).catch(function(e){
    if(e&&e.code==='jd/username-taken') _showMsg('auth-err-reg','Ese nombre de usuario ya está en uso. Elige otro.');
    else _showMsg('auth-err-reg',_jdAuthErr(e));
  }).then(function(){ _jdBusyBtn('auth-btn-register',false,'Crear Cuenta'); });
}

function _jdRcStarsHtml(avg){
  var pct=Math.max(0,Math.min(100,avg/5*100));
  return '★★★★★<i style="width:'+pct+'%">★★★★★</i>';
}
function initDetRatingsComments(gameId){
  _currentGameId=String(gameId);
  [_jdRcUnsubR,_jdRcUnsubV,_jdRcUnsubC].forEach(function(f){ if(f){ try{f();}catch(e){} } });
  _jdRcUnsubR=_jdRcUnsubV=_jdRcUnsubC=null;
  _rcAgg={}; _rcMine={stars:0,react:0};
  _updateDetCommentUI(); _jdRcRenderRating(); _jdRcRenderComments([]);
  _jdEnsureSession().then(function(){
    if(!_db||_currentGameId!==String(gameId)) return;
    var gid=String(gameId);
    _jdRcUnsubR=_db.collection('ratings').doc('r_'+gid).onSnapshot(function(doc){
      _rcAgg=doc.exists?doc.data():{}; _jdRcRenderRating();
    },function(){});
    var u=_jdRcUser();
    if(u&&u.real){
      _jdRcUnsubV=_db.collection('ratings').doc('v_'+gid+'_'+u.uid).onSnapshot(function(doc){
        _rcMine=doc.exists?{stars:doc.data().stars||0,react:doc.data().react||0}:{stars:0,react:0}; _jdRcRenderRating();
      },function(){});
    }
    _jdRcUnsubC=_db.collection('comments').where('gameId','==',gid).limit(500).onSnapshot(function(snap){
      var arr=[]; snap.forEach(function(d){ var o=d.data(); o._id=d.id; if(!o.ts) o.tsLocal=Date.now(); arr.push(o); });
      arr.sort(function(a,b){ var ta=(a.ts&&a.ts.toMillis)?a.ts.toMillis():(a.tsLocal||Date.now()); var tb=(b.ts&&b.ts.toMillis)?b.ts.toMillis():(b.tsLocal||Date.now()); return tb-ta; });
      _jdRcRenderComments(arr.slice(0,50));
    },function(){ _jdRcRenderComments([]); });
  });
}

function doLogin(){
  var email=(document.getElementById('auth-email-login').value||'').trim().toLowerCase();
  var pass=document.getElementById('auth-pass-login').value||'';
  if(!email||!pass){_showMsg('auth-err-login','Completa todos los campos');return;}
  _jdBusyBtn('auth-btn-login',true,'Entrando…');
  _jdFbReady().then(function(){
    if(!_fbAuth) throw {code:'auth/network-request-failed'};
    return _fbAuth.signInWithEmailAndPassword(email,pass).catch(function(e){
      var c=(e&&e.code)||'';
      var legacy=(c==='auth/user-not-found'||c==='auth/invalid-credential'||c==='auth/invalid-login-credentials'||c==='auth/wrong-password')?_jdLegacyFind(email,pass):null;
      if(!legacy) throw e;
      /* Cuenta del sistema antiguo (solo en este navegador): se sube al servidor */
      var uname=_jdCleanName(legacy.username);
      return _fbAuth.createUserWithEmailAndPassword(email,pass).then(function(cred){
        var user=cred.user;
        try{ user.updateProfile({displayName:uname}); }catch(_){}
        if(_jdValidUser(uname)) _db.collection('ratings').doc('n_'+uname.toLowerCase()).set({k:'n',uid:user.uid,name:uname}).catch(function(){});
        return _jdSaveUser(user,{username:uname,avatar:jdAvatarFor(uname)},true).then(function(){ return cred; });
      });
    });
  }).then(function(cred){
    _jdLoadProfile(cred.user,function(p){
      _jdAuthResolved=true;
      _showMsg('auth-ok-login','¡Bienvenido, '+p.username+'! ✓','ok');
      _updateFAB(); _updateDetCommentUI(); if(_currentGameId) initDetRatingsComments(_currentGameId);
      setTimeout(function(){closeAuthModal();showToast('👋 Bienvenido, '+p.username+'!');},800);
    });
  }).catch(function(e){ _showMsg('auth-err-login',_jdAuthErr(e)); })
    .then(function(){ _jdBusyBtn('auth-btn-login',false,'Entrar'); });
}
function doLogout(){
  var done=function(){
    _jdProfile=null; _jdSaveHint(null);
    _updateFAB(); _updateDetCommentUI(); closeAuthModal(); showToast('👋 Sesión cerrada');
    if(_currentGameId) initDetRatingsComments(_currentGameId);
  };
  try{ if(_fbAuth) { _fbAuth.signOut().then(done,done); return; } }catch(e){}
  done();
}

// ── Recuperar contraseña (enlace oficial de Firebase, sin EmailJS) ────────
function doSendResetCode(){
  var email=(document.getElementById('auth-email-forgot').value||'').trim().toLowerCase();
  if(!_jdValidGmail(email)){_showMsg('auth-err-forgot','Escribe tu correo @gmail.com');return;}
  _jdBusyBtn('auth-btn-forgot',true,'Enviando…');
  _jdFbReady().then(function(){ return _fbAuth.sendPasswordResetEmail(email); })
    .then(function(){ _showMsg('auth-ok-forgot','Si ese correo tiene cuenta, te enviamos un enlace para crear una contraseña nueva. Revisa también Spam.','ok'); })
    .catch(function(e){
      if(e&&e.code==='auth/user-not-found') _showMsg('auth-ok-forgot','Si ese correo tiene cuenta, te enviamos un enlace para crear una contraseña nueva. Revisa también Spam.','ok');
      else _showMsg('auth-err-forgot',_jdAuthErr(e));
    }).then(function(){ _jdBusyBtn('auth-btn-forgot',false,'Enviar enlace'); });
}
function doResetPassword(){}
document.addEventListener('click',function(e){
  var m=document.getElementById('auth-modal'); if(m&&e.target===m) closeAuthModal();
});

// ── LOGIN DE ADMIN (settings) — sin cambios de comportamiento ────────────
function doFirebaseLogin(){
  var email = (document.getElementById('fb-login-email')||{}).value||'';
  var pass  = (document.getElementById('fb-login-pass')||{}).value||'';
  var status = document.getElementById('fb-login-status');
  if(!email||!pass){
    if(status) status.innerText='⚠️ Ingresa email y contraseña';
    return;
  }
  if(status) status.innerText='⏳ Iniciando sesión...';
  // Si Firebase no está listo, iniciarlo primero
  if(!_fbReady || !_fbAuth){
    if(status) status.innerText='⏳ Conectando Firebase...';
    _initFirebase();
    setTimeout(doFirebaseLogin, 1500);
    return;
  }
  _fbAuth.signInWithEmailAndPassword(email.trim(), pass)
    .then(function(cred){
      if(cred.user.uid === ADMIN_UID){
        if(status) status.innerText='✅ Admin verificado';
        setTimeout(function(){
          closeLogin();
          openAdmin();
        }, 500);
      } else {
        if(status) status.innerText='❌ UID no coincide. UID actual: '+cred.user.uid;
        _fbAuth.signOut();
      }
    })
    .catch(function(err){
      var msg = err.code === 'auth/wrong-password'  ? '❌ Contraseña incorrecta' :
                err.code === 'auth/user-not-found'  ? '❌ Email no registrado en Firebase' :
                err.code === 'auth/too-many-requests'? '❌ Demasiados intentos. Espera unos minutos' :
                '❌ Error: '+err.message;
      if(status) status.innerText = msg;
    });
}


// ════════════════════════════════════════════════════════════════════════
// VALORACIONES + LIKES + COMENTARIOS (Firestore, tiempo real)
//   ratings/r_<juego>                 → resumen público {total,sum,dist,likes,dislikes}
//   ratings/v_<juego>_<uid>           → voto del usuario {stars,react}
//   comments/{id}                     → {gameId,uid,name,avatar,text,ts}  (SIN correo)
// ════════════════════════════════════════════════════════════════════════
var _currentGameId=null;
var _jdRcUnsubR=null,_jdRcUnsubV=null,_jdRcUnsubC=null;
var _rcAgg={}, _rcMine={stars:0,react:0}, _rcLastSend=0;

function _jdRcGameReady(){return _currentGameId!==null&&typeof _currentGameId!=='undefined'&&String(_currentGameId).length>0;}
function _jdRcGame(){
  try{ return (siteState.gamesList||[]).filter(function(g){return String(g.id)===String(_currentGameId);})[0]||null; }catch(e){ return null; }
}
function _jdRcRequireLogin(cb){
  _jdFbReady().then(function(){
    var u=_jdRcUser();
    if(!u||!u.real){
      _updateDetCommentUI();
      showToast('🔐 Inicia sesión o crea una cuenta para participar');
      openAuthModal('login');
      return;
    }
    cb&&cb(u);
  });
  return true;
}
function _jdRcFail(e){
  var c=(e&&e.code)||'';
  if(c==='permission-denied') showToast('❌ Sin permiso en Firestore: publica las reglas del archivo firestore.rules');
  else if(c==='unavailable') showToast('📡 Sin conexión. Intenta de nuevo.');
  else showToast('❌ No se pudo guardar ('+(c||'error')+')');
}
function _jdRcNewAgg(a){
  a=a||{};
  return {total:a.total||0,sum:a.sum||0,dist:(a.dist&&a.dist.length===5)?a.dist.slice():[0,0,0,0,0],likes:a.likes||0,dislikes:a.dislikes||0};
}
/* Transacción: ajusta el resumen y el voto del usuario de forma atómica */
/* ── Votos: SIN transacción (no depende de ida y vuelta al servidor) ─────────
   Se calcula la diferencia contra el voto guardado del usuario y se aplica con
   incrementos atómicos. Es idempotente: si el envío se repite, no duplica.
   Si la conexión es lenta, el voto queda pendiente y se reenvía solo. */
var _JD_PEND_KEY='jd_pend_votes';
function _jdPendLoad(){ try{ return JSON.parse(localStorage.getItem(_JD_PEND_KEY)||'{}'); }catch(e){ return {}; } }
function _jdPendSave(o){ try{ if(Object.keys(o).length) localStorage.setItem(_JD_PEND_KEY,JSON.stringify(o)); else localStorage.removeItem(_JD_PEND_KEY); }catch(e){} }
function _jdTimeout(p,ms){ return new Promise(function(res,rej){ var t=setTimeout(function(){ rej({code:'jd/timeout'}); },ms); p.then(function(v){clearTimeout(t);res(v);},function(e){clearTimeout(t);rej(e);}); }); }
function _jdRcCommit(uid,gid,want){
  var voteRef=_db.collection('ratings').doc('v_'+gid+'_'+uid), aggRef=_db.collection('ratings').doc('r_'+gid);
  return _jdTimeout(voteRef.get(),7000).then(function(d){
    return d.exists?{stars:d.data().stars||0,react:d.data().react||0}:{stars:0,react:0};
  }).catch(function(){ return {stars:0,react:0,_unknown:true}; }).then(function(prev){
    var FV=firebase.firestore.FieldValue, inc=function(n){ return FV.increment(n); };
    var d={k:'r',gid:gid,
      total:inc((want.stars>0?1:0)-(prev.stars>0?1:0)), sum:inc(want.stars-prev.stars),
      likes:inc((want.react===1?1:0)-(prev.react===1?1:0)), dislikes:inc((want.react===-1?1:0)-(prev.react===-1?1:0))};
    var dm={}; for(var n=1;n<=5;n++){ var dl=(want.stars===n?1:0)-(prev.stars===n?1:0); if(dl) dm['d'+n]=inc(dl); }
    if(Object.keys(dm).length) d.dm=dm;
    var b=_db.batch();
    b.set(aggRef,d,{merge:true});
    b.set(voteRef,{k:'v',gid:gid,uid:uid,stars:want.stars,react:want.react,updatedAt:FV.serverTimestamp()});
    return _jdTimeout(b.commit(),15000);
  });
}
function _jdRcSend(u,patch){
  var gid=String(_currentGameId), cur=_rcMine||{stars:0,react:0};
  var want={stars:patch.stars!==undefined?patch.stars:(cur.stars||0), react:patch.react!==undefined?patch.react:(cur.react||0)};
  _rcMine={stars:want.stars,react:want.react}; _jdRcRenderRating();     /* se ve al instante */
  var pend=_jdPendLoad(); pend[gid+'|'+u.uid]={gid:gid,uid:u.uid,stars:want.stars,react:want.react}; _jdPendSave(pend);
  return _jdRcCommit(u.uid,gid,want).then(function(){
    var p=_jdPendLoad(); delete p[gid+'|'+u.uid]; _jdPendSave(p); return true;
  }).catch(function(e){
    var c=(e&&e.code)||'';
    if(c==='jd/timeout'||c==='unavailable'||c==='deadline-exceeded'){ showToast('📡 Conexión lenta: tu voto se enviará solo en cuanto vuelva la señal'); return false; }
    var p=_jdPendLoad(); delete p[gid+'|'+u.uid]; _jdPendSave(p);
    if(c==='permission-denied') showToast('❌ Firebase rechazó el voto (permisos). Revisa el panel → Diagnóstico.');
    else showToast('❌ No se pudo guardar el voto ('+(c||'error')+')');
    return false;
  });
}
/* Reenvía votos pendientes (otra visita, recuperar señal, iniciar sesión) */
var _jdFlushing=false;
function _jdFlushPending(){
  if(_jdFlushing) return; var pend=_jdPendLoad(), keys=Object.keys(pend); if(!keys.length) return;
  var u=_jdRcUser(); if(!u||!u.real||!_db) return;
  _jdFlushing=true;
  (function next(i){
    if(i>=keys.length){ _jdFlushing=false; return; }
    var v=pend[keys[i]]; if(v.uid!==u.uid){ next(i+1); return; }
    _jdRcCommit(v.uid,v.gid,{stars:v.stars,react:v.react}).then(function(){ var p=_jdPendLoad(); delete p[keys[i]]; _jdPendSave(p); }).catch(function(){}).then(function(){ next(i+1); });
  })(0);
}
window.addEventListener('online',function(){ setTimeout(_jdFlushPending,1500); });
function jdRcRate(stars){
  if(!_jdRcGameReady()){showToast('Abre un juego primero');return;}
  stars=Math.max(1,Math.min(5,parseInt(stars,10)||0));
  _jdRcRequireLogin(function(u){
    _jdRcSend(u,{stars:stars}).then(function(ok){ if(ok) showToast('⭐ ¡Valoración guardada!'); });
  });
}
function _jdRcReact(val){
  if(!_jdRcGameReady()){showToast('Abre un juego primero');return;}
  _jdRcRequireLogin(function(u){
    var cur=(_rcMine&&_rcMine.react)||0;
    _jdRcSend(u,{react:(cur===val)?0:val});
  });
}

function _jdCompact(n){ n=Number(n)||0; if(n>=1e6) return (n/1e6).toFixed(n>=1e7?0:1).replace(/\.0$/,'')+'M'; if(n>=1e3) return (n/1e3).toFixed(n>=1e4?0:1).replace(/\.0$/,'')+'K'; return String(n); }
function _jdRcRenderRating(){
  var agg=_rcAgg||{}, total=agg.total||0, sum=agg.sum||0;
  var g=_jdRcGame(), play=(g&&Number(g.playRating)>0)?Number(g.playRating):0, playN=(g&&Number(g.playRatingCount))||0;
  var comm=total>0?sum/total:0, avg=0;
  if(total>0&&play>0) avg=(sum+play*10)/(total+10);     /* la nota de la Play Store pesa como 10 votos y se ajusta con los votos reales */
  else if(total>0) avg=comm;
  else if(play>0) avg=play;
  var u=_jdRcUser(), mine=(u&&u.real)?_rcMine:{stars:0,react:0};
  var set=function(id,v){ var e=document.getElementById(id); if(e) e.textContent=v; };
  set('jd-rc-avg',avg>0?avg.toFixed(1):'—');
  var st=document.getElementById('jd-rc-avgstars'); if(st) st.innerHTML=_jdRcStarsHtml(avg);
  var shownVotes=total+(play>0?playN:0);
  set('jd-rc-count',_jdCompact(shownVotes)+' '+jdT(shownVotes===1?'votes_one':'votes_many'));
  var dist=[0,0,0,0,0];
  if(agg.dist&&agg.dist.length===5) dist=agg.dist.slice();
  if(agg.dm) for(var i=1;i<=5;i++) dist[i-1]=(dist[i-1]||0)+(agg.dm['d'+i]||0);
  dist=dist.map(function(x){ return Math.max(0,x||0); });
  var mx=Math.max.apply(null,dist.concat([1]));
  var db=document.getElementById('jd-rc-dist');
  if(db) db.innerHTML=[5,4,3,2,1].map(function(n){ var c=dist[n-1]||0;
    return '<div class="jd-rate-row"><span>'+n+'★</span><div class="jd-rate-bar"><i style="width:'+Math.round(c/mx*100)+'%"></i></div><span>'+c+'</span></div>'; }).join('');
  var src=document.getElementById('jd-rc-src');
  if(src){ var h=''; if(play>0) h+='<span>▶ '+jdT('src_play')+' '+play.toFixed(1)+(playN>0?' ('+_jdCompact(playN)+')':'')+'</span>'; if(total>0) h+='<span>👥 '+jdT('src_comm')+' '+comm.toFixed(1)+' ('+total+')</span>'; src.innerHTML=h; }
  set('jd-rc-your',mine.stars>0?(jdT('rate_yours')+': '+mine.stars+'/5'):jdT('rate_tap'));
  document.querySelectorAll('.jd-rc-star').forEach(function(b){b.classList.toggle('lit',parseInt(b.dataset.v)<=mine.stars);});
  set('jd-rc-likes-count',Math.max(0,agg.likes||0)); set('jd-rc-dislikes-count',Math.max(0,agg.dislikes||0));
  var lb=document.getElementById('jd-rc-like-btn'); if(lb) lb.classList.toggle('on',mine.react===1);
  var db2=document.getElementById('jd-rc-dislike-btn'); if(db2) db2.classList.toggle('on',mine.react===-1);
}

function jdRcLike(){_jdRcReact(1);} function jdRcDislike(){_jdRcReact(-1);}
function jdRcSend(){
  if(!_jdRcGameReady()){showToast('Abre un juego primero');return;}
  var inp=document.getElementById('jd-rc-input'); if(!inp) return;
  var txt=(inp.value||'').trim();
  if(!_jdRcUser()||!_jdRcUser().real){ _jdRcRequireLogin(); return; }
  if(txt.length<2){showToast('✏️ Escribe un comentario primero');return;}
  if(txt.length>500){showToast('Máximo 500 caracteres');return;}
  if(Date.now()-_rcLastSend<8000){showToast('⏳ Espera unos segundos antes de comentar de nuevo');return;}
  _jdRcRequireLogin(function(u){
    _rcLastSend=Date.now();
    _db.collection('comments').add({
      gameId:String(_currentGameId), uid:u.uid, name:_jdCleanName(u.name), avatar:u.avatar,
      text:txt, ts:firebase.firestore.FieldValue.serverTimestamp()
    }).then(function(){ inp.value='';inp.style.height='auto'; showToast('💬 Comentario publicado'); })
      .catch(function(e){ _rcLastSend=0; _jdRcFail(e); });
  });
}
function jdRcDelete(id){
  if(!id) return;
  _jdRcRequireLogin(function(){
    if(!confirm('¿Borrar este comentario?')) return;
    _db.collection('comments').doc(id).delete().then(function(){showToast('✅ Borrado');}).catch(_jdRcFail);
  });
}

function _jdRcAgo(ts){
  var d=Date.now()-ts;
  return d<60000?'ahora':d<3600000?Math.floor(d/60000)+'m':d<86400000?Math.floor(d/3600000)+'h':Math.floor(d/86400000)+'d';
}
function _jdRcRenderComments(docs){
  var box=document.getElementById('jd-rc-comments'); if(!box) return; docs=docs||[];
  if(!docs.length){box.innerHTML='<p class="jd-rc-empty">Sé el primero en comentar este mod.</p>';return;}
  var u=_jdRcUser(), me=(u&&u.real)?u.uid:null, isAdmin=!!(u&&u.isAdmin);
  box.innerHTML=docs.map(function(c){
    var nm=_jdCleanName(c.name);                         /* si un comentario viejo trae correo, solo se ve lo anterior a la @ */
    var av=c.avatar||jdAvatarFor(c.uid||nm);
    var ts=(c.ts&&c.ts.toMillis)?c.ts.toMillis():(c.tsLocal||Date.now());
    var canDel=(me&&c.uid===me)||isAdmin;
    return '<div class="jd-rc-c"><div class="jd-rc-c-av">'+jdAvatarSvg(av)+'</div><div class="jd-rc-c-body"><div class="jd-rc-c-head">'+
      '<span class="jd-rc-c-name">'+_jdRcEsc(nm)+'</span><span class="jd-rc-c-time">'+_jdRcAgo(ts)+'</span>'+
      (canDel?'<button class="jd-rc-c-del" onclick="jdRcDelete(\''+_jdRcEsc(c._id)+'\')" title="Borrar">✕</button>':'')+
      '</div><p class="jd-rc-c-text">'+_jdRcEsc(c.text).replace(/\n/g,'<br>')+'</p></div></div>';
  }).join('');
}
function _updateDetCommentUI(){
  var u=_jdRcUser(), ok=!!u;
  var root=document.getElementById('det-rating-comments'), inp=document.getElementById('jd-rc-input');
  var pill=document.getElementById('jd-rc-auth-pill'), av=document.getElementById('jd-rc-avatar'), sub=document.getElementById('jd-rc-sub');
  var call=document.getElementById('jd-rc-auth-call');
  if(root) root.classList.toggle('jd-rc-locked',!ok);
  if(call) call.style.display=ok?'none':'';
  if(inp){ inp.readOnly=!ok; inp.placeholder=ok?'Comenta aquí con respeto...':'¿Qué te pareció este juego?'; }
  if(pill){ pill.classList.toggle('on',ok); pill.textContent=ok?('✅ '+u.name):'🔐 Sesión requerida'; }
  if(av){ if(ok){ av.innerHTML=jdAvatarSvg(u.avatar); av.classList.add('jd-rc-avatar-robot'); } else { av.classList.remove('jd-rc-avatar-robot'); av.textContent='JD'; } }
  if(sub) sub.textContent=ok?'Tu cuenta está lista para participar en este mod.':'Entra con tu cuenta para puntuar, dar like y comentar este mod.';
}
/* Estrellas de las tarjetas de la home: resumen de la comunidad + nota de Google Play */
function _loadGameRatings(id){
  try{
    var s=(window.__JD_RATINGS||{})[String(id)]||{total:0,sum:0};
    var g=(siteState.gamesList||[]).filter(function(x){return String(x.id)===String(id);})[0];
    var play=(g&&g.playRating>0)?g.playRating:0;
    if(s.total>0&&play>0) return {total:s.total+10,sum:s.sum+play*10};
    if(s.total>0) return {total:s.total,sum:s.sum};
    if(play>0) return {total:1,sum:play};
  }catch(e){}
  return {total:0,sum:0};
}
window.__jdRefreshCardStars=function(){ try{ if(typeof renderGames==='function'&&!window._jdBusy()) renderGames(); }catch(e){} };

/* Compatibilidad con llamadas antiguas */
function detRateGame(s){jdRcRate(s);}
function detSubmitComment(){jdRcSend();}
function detDeleteComment(){}
function detStarHover(){}
function detStarHoverClear(){}
function initRatingsAndComments(){}
function openEmailPanel(){}
function closeEmailPanel(){}



// ════════════════════════════════════════════════════════════════
// SISTEMA DE ESCENAS ESTACIONALES — Tiempo real, panel de control
// 12 escenas globales: geo base + 11 temas
// ════════════════════════════════════════════════════════════════

var SCENES = {
  none:   {label:'Ninguna',icon:'⬜',desc:'Solo figuras base'},
  navidad:{label:'Navidad',icon:'🎄',desc:'Árboles, copos, regalos'},
  anionuevo:{label:'Año Nuevo',icon:'🎆',desc:'Fuegos artificiales, globos'},
  pascua: {label:'Pascua',icon:'🐣',desc:'Huevos de colores'},
  peru:   {label:'Fiestas Perú',icon:'🇵🇪',desc:'Bandera, bicolor'},
  amor:   {label:'San Valentín',icon:'❤️',desc:'Corazones, rosas'},
  halloween:{label:'Halloween',icon:'🎃',desc:'Calabazas, fantasmas'},
  stpatrick:{label:'San Patricio',icon:'☘️',desc:'Tréboles, verde'},
  independencia:{label:'4 de Julio',icon:'🇺🇸',desc:'Fuegos artificiales, EE.UU.'},
  oktoberfest:{label:'Oktoberfest',icon:'🍺',desc:'Otoño, hojas, cerveza'},
  carnaval:{label:'Carnaval',icon:'🎭',desc:'Confeti, colores'},
  diwali:  {label:'Diwali',icon:'🪔',desc:'Luces, flores, lámparas'}
};

var _sceneInterval=null;
var _sceneEls=[];
var _sceneDead=false;
// Límite máximo de elementos según capacidad del dispositivo
var _SCENE_MAX=(function(){
  var ua=navigator.userAgent;
  var isMobile=/Android|iPhone|iPad/i.test(ua);
  // Gama baja: pocas partículas
  if(document.documentElement.classList.contains('jd-lite'))return 12;
  if(isMobile)return 24;
  return 60; // Desktop/laptop
})();

// Temporizadores de escena rastreados: antes, cada re-aplicación dejaba intervalos
// vivos que se acumulaban y saturaban la CPU después de muchos cambios del panel.
var _jdSceneIvs=[];
function _jdKillSceneTimers(){ _jdSceneIvs.forEach(function(id){ clearInterval(id); }); _jdSceneIvs=[]; }
function _jdRunScene(fn){
  var orig=window.setInterval;
  window.setInterval=function(){ var id=orig.apply(window,arguments); _jdSceneIvs.push(id); return id; };
  try{ fn(); }finally{ window.setInterval=orig; }
}
// Limpiar escena actual
function _clearScene(){
  _jdKillSceneTimers();
  clearInterval(_sceneInterval);_sceneInterval=null;
  _sceneDead=true;
  _sceneEls.forEach(function(el){if(el.parentNode)el.parentNode.removeChild(el);});
  _sceneEls=[];
  setTimeout(function(){_sceneDead=false;},120);
}

// Crear elemento genérico de escena — siempre z-index:-2
function _mk(tag,css,parent){
  if(_sceneEls.length>=_SCENE_MAX)return document.createElement('div'); // devolver dummy sin agregar
  var el=document.createElement(tag||'div');
  // Forzar z-index negativo aunque el css inline diga otra cosa
  el.style.cssText=(css||'').replace(/z-index\s*:\s*[^;]+;?/gi,'')+'z-index:-2!important;';
  (parent||document.body).appendChild(el);
  _sceneEls.push(el);
  return el;
}

// Spawn: elemento animado desde abajo — SIEMPRE detrás del contenido
function _spawn(html,cls,sz,left,dur,delay,extra){
  if(_sceneEls.length>=_SCENE_MAX)return null;
  var el=document.createElement('div');
  el.style.cssText='position:fixed;z-index:-2;pointer-events:none!important;font-size:'+sz+'px;left:'+left+'%;bottom:-'+(sz+10)+'px;animation-duration:'+dur+'s;animation-delay:'+delay+'s;will-change:transform,opacity;'+(extra||'');
  el.className='scene-el '+(cls||'');
  el.innerHTML=html;
  document.body.appendChild(el);
  _sceneEls.push(el);
  return el;
}

// ── ESCENAS ──────────────────────────────────────────────────────

function _sceneNavidad(){
  var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
  var items=[
    {h:'🎄',n:isMobile?4:8,sz:[26,46],cls:''},
    {h:'❄️',n:isMobile?9:18,sz:[12,26],cls:'scene-snow'},
    {h:'🎁',n:isMobile?3:6,sz:[16,30],cls:''},
    {h:'⛄',n:isMobile?3:5,sz:[22,38],cls:''},
    {h:'🔔',n:isMobile?3:6,sz:[14,24],cls:''},
    {h:'🌟',n:isMobile?3:5,sz:[14,22],cls:''},
    {h:'🎅',n:isMobile?2:3,sz:[20,32],cls:''}
  ];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      var sz=it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0]));
      _spawn(it.h,it.cls||'scene-el',sz,Math.random()*95,12+Math.random()*18,(-Math.random()*20).toFixed(1));
    }
  });
}

function _sceneAnioNuevo(){
  // Elementos estáticos que suben — reducidos para performance
  var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
  var items=[
    {h:'🎆',n:isMobile?5:8,sz:[26,46]},
    {h:'🎇',n:isMobile?4:6,sz:[20,36]},
    {h:'🥂',n:isMobile?3:5,sz:[18,28]},
    {h:'🎉',n:isMobile?5:8,sz:[16,30]},
    {h:'✨',n:isMobile?5:8,sz:[14,24]},
    {h:'🎊',n:isMobile?4:6,sz:[16,28]},
    {h:'🎈',n:isMobile?4:6,sz:[20,32],cls:'scene-balloon'},
    {h:'🥳',n:isMobile?2:4,sz:[20,32]},
    {h:'🌟',n:isMobile?4:6,sz:[14,24]},
    {h:'🎁',n:isMobile?2:4,sz:[18,28]}
  ];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      var sz=it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0]));
      _spawn(it.h,it.cls||'',sz,Math.random()*95,10+Math.random()*14,(-Math.random()*18).toFixed(1));
    }
  });
  // Confeti de colores (rectángulos pequeños, ligeros)
  var cc=['#f43f5e','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#06b6d4','#fbbf24'];
  var confN=isMobile?12:20;
  for(var ci=0;ci<confN;ci++){
    var c=cc[ci%cc.length];
    var w=4+Math.random()*6, h2=8+Math.random()*8;
    var el=_mk('div','position:fixed;z-index:-2;width:'+w+'px;height:'+h2+'px;background:'+c+';left:'+Math.random()*98+'%;bottom:-20px;border-radius:1px;opacity:.9;animation:sceneRiseFixed '+(10+Math.random()*10).toFixed(1)+'s linear '+(-Math.random()*12).toFixed(1)+'s infinite;pointer-events:none');
    _sceneEls.push(el);
  }
  // Destellos tipo fuego — SOLO si no es móvil muy lento, tamaño mínimo, cleanup correcto
  var burstN=isMobile?3:5;
  var colors2=['#f43f5e','#3b82f6','#f59e0b','#10b981','#8b5cf6','#ec4899','#06b6d4'];
  var burstInterval=setInterval(function(){
    if(_sceneDead){clearInterval(burstInterval);return;}
    if(document.hidden)return;
    for(var b=0;b<burstN;b++){
      (function(){
        var c2=colors2[Math.floor(Math.random()*colors2.length)];
        var sz2=4+Math.floor(Math.random()*6);
        var el2=document.createElement('div');
        el2.style.cssText='position:fixed;z-index:-2;pointer-events:none!important;width:'+sz2+'px;height:'+sz2+'px;left:'+(8+Math.random()*84)+'%;top:'+(8+Math.random()*72)+'%;background:'+c2+';border-radius:50%;animation:firework .7s ease-out forwards;opacity:0';
        document.body.appendChild(el2);
        _sceneEls.push(el2);
        var tid=setTimeout(function(){
          if(el2.parentNode)el2.parentNode.removeChild(el2);
          var idx=_sceneEls.indexOf(el2);if(idx>-1)_sceneEls.splice(idx,1);
        },800);
      })();
    }
  },isMobile?1200:800);
  _sceneInterval=burstInterval;
}

function _scenePascua(){
  var eggs=['🥚','🐣','🐰','🌸','🌷','🐇','🍬'];
  var colors=['#f87171','#fb923c','#facc15','#4ade80','#60a5fa','#c084fc','#f472b6'];
  eggs.forEach(function(e){
    for(var i=0;i<7;i++){
      _spawn(e,'',18+Math.floor(Math.random()*24),Math.random()*95,14+Math.random()*14,(-Math.random()*20).toFixed(1));
    }
  });
  // Huevos coloridos SVG
  for(var i=0;i<12;i++){
    var c=colors[i%colors.length];
    var sz=20+Math.floor(Math.random()*20);
    var el=_spawn('','',sz,Math.random()*95,13+Math.random()*12,(-Math.random()*18).toFixed(1));
    el.innerHTML='<svg width="'+sz+'" height="'+(sz*1.3)+'" viewBox="0 0 40 52"><ellipse cx="20" cy="28" rx="18" ry="22" fill="'+c+'" opacity=".85"/><ellipse cx="20" cy="20" rx="16" ry="14" fill="'+c+'" opacity=".6"/><path d="M8 28 Q20 18 32 28" fill="none" stroke="white" stroke-width="2" opacity=".5"/></svg>';
  }
}

function _scenePeruFlag(){
  var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);

  // Bandera del Perú — 3 franjas verticales: ROJO | BLANCO | ROJO. Sin escudo. Sin verde.
  var flagHTML='<svg width="66" height="44" viewBox="0 0 66 44" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 0 5px rgba(217,16,35,.4));border-radius:2px;overflow:hidden">'
    +'<rect width="66" height="44" fill="#D91023"/>'
    +'<rect x="22" width="22" height="44" fill="#FFFFFF"/>'
    +'</svg>';

  // Escarapela peruana — anillos concéntricos rojo/blanco/rojo/blanco. Pequeña y estética.
  var escarapelaHTML='<svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 0 3px rgba(217,16,35,.5))">'
    +'<circle cx="15" cy="15" r="14" fill="#D91023"/>'
    +'<circle cx="15" cy="15" r="10" fill="#FFFFFF"/>'
    +'<circle cx="15" cy="15" r="6"  fill="#D91023"/>'
    +'<circle cx="15" cy="15" r="2.5" fill="#FFFFFF"/>'
    +'</svg>';

  // Banderas flotando en el fondo
  var flagN=isMobile?4:7;
  for(var i=0;i<flagN;i++){
    var el=_mk('div','position:fixed;z-index:-2;pointer-events:none!important;left:'+(4+Math.random()*86)+'%;bottom:'+(Math.random()*50)+'%;opacity:'+(0.4+Math.random()*0.3).toFixed(2)+';animation:flagWave '+(2.8+Math.random()*2).toFixed(1)+'s ease-in-out '+(Math.random()*2).toFixed(1)+'s infinite');
    el.innerHTML=flagHTML;
    _sceneEls.push(el);
  }

  // Escarapelas subiendo desde abajo
  var escN=isMobile?4:7;
  for(var j=0;j<escN;j++){
    var sz=16+Math.floor(Math.random()*14);
    var esc=_mk('div','position:fixed;z-index:-2;pointer-events:none!important;width:'+sz+'px;height:'+sz+'px;left:'+(Math.random()*93)+'%;bottom:-'+(sz+5)+'px;animation:sceneRiseFixed '+(11+Math.random()*10).toFixed(1)+'s linear '+(-Math.random()*14).toFixed(1)+'s infinite;opacity:.82');
    esc.innerHTML=escarapelaHTML;
    _sceneEls.push(esc);
  }

  // Serpentinas rojo/blanco — tiras finas diagonales
  var serN=isMobile?9:16;
  for(var k=0;k<serN;k++){
    var col=k%2===0?'#D91023':'#FFFFFF';
    var w2=2+Math.random()*4, h3=10+Math.random()*14;
    var ser=_mk('div','position:fixed;z-index:-2;width:'+w2+'px;height:'+h3+'px;background:'+col+';left:'+Math.random()*97+'%;bottom:-20px;border-radius:2px;opacity:.75;animation:sceneRiseFixed '+(9+Math.random()*9).toFixed(1)+'s linear '+(-Math.random()*13).toFixed(1)+'s infinite;pointer-events:none!important;transform:rotate('+(Math.random()*60-30).toFixed(0)+'deg)');
    _sceneEls.push(ser);
  }

  // Emojis festivos peruanos
  var items=[
    {h:'🇵🇪',n:isMobile?5:8,sz:[20,36]},
    {h:'🦙',n:isMobile?2:4,sz:[18,30]},
    {h:'⭐',n:isMobile?3:5,sz:[12,20]},
    {h:'🎊',n:isMobile?3:5,sz:[14,22]},
    {h:'🎉',n:isMobile?2:4,sz:[13,22]},
    {h:'🎈',n:isMobile?3:5,sz:[15,26],cls:'scene-balloon'},
    {h:'🌟',n:isMobile?2:4,sz:[11,19]}
  ];
  items.forEach(function(it){
    for(var i2=0;i2<it.n;i2++){
      var sz2=it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0]));
      _spawn(it.h,it.cls||'',sz2,Math.random()*95,11+Math.random()*14,(-Math.random()*17).toFixed(1));
    }
  });
}

function _sceneAmor(){
  var items=[{h:'❤️',n:14},{h:'💕',n:10},{h:'💗',n:8},{h:'🌹',n:8},{h:'💝',n:6},{h:'✨',n:10}];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      _spawn(it.h,'scene-heart',16+Math.floor(Math.random()*28),Math.random()*95,12+Math.random()*16,(-Math.random()*20).toFixed(1));
    }
  });
}

function _sceneHalloween(){
  var items=[{h:'🎃',n:8,sz:[28,50]},{h:'👻',n:10,sz:[22,40]},{h:'🕷️',n:8,sz:[16,28]},{h:'🦇',n:10,sz:[18,30]},{h:'🕸️',n:6,sz:[20,34]},{h:'🌕',n:4,sz:[30,50]}];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      _spawn(it.h,'',it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0])),Math.random()*95,10+Math.random()*14,(-Math.random()*18).toFixed(1));
    }
  });
}

function _sceneStPatrick(){
  var items=[{h:'☘️',n:16,sz:[20,38]},{h:'🍀',n:12,sz:[18,32]},{h:'🌈',n:4,sz:[36,56]},{h:'🍺',n:6,sz:[20,32]},{h:'🎩',n:5,sz:[22,36]},{h:'💚',n:8,sz:[16,26]}];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      _spawn(it.h,'scene-shamrock',it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0])),Math.random()*95,12+Math.random()*14,(-Math.random()*20).toFixed(1));
    }
  });
}

function _sceneIndependencia(){
  var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
  // Elementos principales
  var items=[
    {h:'🇺🇸',n:isMobile?5:8,sz:[26,44]},
    {h:'🎆',n:isMobile?4:7,sz:[22,38]},
    {h:'⭐',n:isMobile?5:9,sz:[14,26]},
    {h:'🎉',n:isMobile?4:7,sz:[16,28]},
    {h:'🦅',n:isMobile?2:4,sz:[22,36]},
    {h:'🎈',n:isMobile?4:7,sz:[20,32],cls:'scene-balloon'},
    {h:'🎊',n:isMobile?3:5,sz:[16,26]},
    {h:'🌟',n:isMobile?3:5,sz:[14,22]},
    {h:'🥁',n:isMobile?2:3,sz:[16,24]},
    {h:'🎇',n:isMobile?3:5,sz:[18,30]}
  ];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      var sz=it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0]));
      _spawn(it.h,it.cls||'',sz,Math.random()*95,10+Math.random()*14,(-Math.random()*18).toFixed(1));
    }
  });
  // Serpentinas rojo-blanco-azul
  var usColors=['#ef4444','#ffffff','#3b82f6'];
  var serN=isMobile?10:18;
  for(var k=0;k<serN;k++){
    var col=usColors[k%usColors.length];
    var w=3+Math.random()*5, h2=12+Math.random()*12;
    var ser=_mk('div','position:fixed;z-index:-2;width:'+w+'px;height:'+h2+'px;background:'+col+';left:'+Math.random()*97+'%;bottom:-20px;border-radius:2px;opacity:.85;animation:sceneRiseFixed '+(9+Math.random()*9).toFixed(1)+'s linear '+(-Math.random()*13).toFixed(1)+'s infinite;pointer-events:none;transform:rotate('+(Math.random()*60-30).toFixed(0)+'deg)');
    _sceneEls.push(ser);
  }
  // Destellos fuegos artificiales — controlados y sin bug
  var colors2=['#ef4444','#ffffff','#3b82f6','#fbbf24'];
  var burstInterval=setInterval(function(){
    if(_sceneDead){clearInterval(burstInterval);return;}
    if(document.hidden)return;
    (function(){
      var c=colors2[Math.floor(Math.random()*colors2.length)];
      var sz2=4+Math.floor(Math.random()*7);
      var el2=document.createElement('div');
      el2.style.cssText='position:fixed;z-index:-2;pointer-events:none!important;width:'+sz2+'px;height:'+sz2+'px;left:'+(8+Math.random()*84)+'%;top:'+(8+Math.random()*72)+'%;background:'+c+';border-radius:50%;animation:firework .7s ease-out forwards;opacity:0';
      document.body.appendChild(el2);
      _sceneEls.push(el2);
      setTimeout(function(){
        if(el2.parentNode)el2.parentNode.removeChild(el2);
        var idx=_sceneEls.indexOf(el2);if(idx>-1)_sceneEls.splice(idx,1);
      },800);
    })();
  },isMobile?1400:900);
  _sceneInterval=burstInterval;
}

function _sceneOktoberfest(){
  var items=[{h:'🍂',n:14,sz:[18,36],cls:'scene-leaf'},{h:'🍁',n:12,sz:[16,30],cls:'scene-leaf'},{h:'🍺',n:7,sz:[22,36]},{h:'🎶',n:8,sz:[16,28]},{h:'🥨',n:6,sz:[20,32]}];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      _spawn(it.h,it.cls||'scene-leaf',it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0])),Math.random()*95,12+Math.random()*14,(-Math.random()*18).toFixed(1));
    }
  });
}

function _sceneCarnaval(){
  var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
  var items=[
    {h:'🎭',n:isMobile?4:7,sz:[22,38]},
    {h:'🎊',n:isMobile?5:10,sz:[16,30]},
    {h:'🎈',n:isMobile?5:10,sz:[20,36],cls:'scene-balloon'},
    {h:'🎉',n:isMobile?4:8,sz:[16,28]},
    {h:'🪅',n:isMobile?3:5,sz:[20,32]},
    {h:'🌟',n:isMobile?4:8,sz:[14,24]},
    {h:'💃',n:isMobile?2:4,sz:[20,30]},
    {h:'🥁',n:isMobile?2:3,sz:[16,24]},
    {h:'🎺',n:isMobile?2:3,sz:[16,24]},
    {h:'✨',n:isMobile?4:7,sz:[12,22]}
  ];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      var sz=it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0]));
      _spawn(it.h,it.cls||'',sz,Math.random()*95,11+Math.random()*14,(-Math.random()*18).toFixed(1));
    }
  });
  // Serpentinas de colores
  var cc=['#f43f5e','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#06b6d4','#fbbf24'];
  var serN=isMobile?14:24;
  for(var ci=0;ci<serN;ci++){
    var col=cc[ci%cc.length];
    var w=3+Math.random()*5, h2=10+Math.random()*14;
    var el=_mk('div','position:fixed;z-index:-2;width:'+w+'px;height:'+h2+'px;background:'+col+';left:'+Math.random()*98+'%;bottom:-20px;border-radius:2px;opacity:.9;animation:sceneRiseFixed '+(9+Math.random()*10).toFixed(1)+'s linear '+(-Math.random()*14).toFixed(1)+'s infinite;pointer-events:none;transform:rotate('+(Math.random()*70-35).toFixed(0)+'deg)');
    _sceneEls.push(el);
  }
}

function _sceneDiwali(){
  var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
  var items=[
    {h:'🪔',n:isMobile?7:14,sz:[18,34]},
    {h:'✨',n:isMobile?7:14,sz:[12,26]},
    {h:'🌸',n:isMobile?5:9,sz:[16,28]},
    {h:'🌺',n:isMobile?4:8,sz:[18,30]},
    {h:'🎆',n:isMobile?3:6,sz:[20,34]},
    {h:'💛',n:isMobile?4:8,sz:[14,24]},
    {h:'🌼',n:isMobile?3:5,sz:[14,22]},
    {h:'🎈',n:isMobile?3:5,sz:[18,28],cls:'scene-balloon'}
  ];
  items.forEach(function(it){
    for(var i=0;i<it.n;i++){
      var sz=it.sz[0]+Math.floor(Math.random()*(it.sz[1]-it.sz[0]));
      _spawn(it.h,it.cls||'',sz,Math.random()*95,12+Math.random()*14,(-Math.random()*18).toFixed(1));
    }
  });
  // Destellos dorados con cleanup correcto
  var diwaliInterval=setInterval(function(){
    if(_sceneDead){clearInterval(diwaliInterval);return;}
    if(document.hidden)return;
    (function(){
      var sz2=4+Math.floor(Math.random()*7);
      var el2=document.createElement('div');
      el2.style.cssText='position:fixed;z-index:-2;pointer-events:none!important;width:'+sz2+'px;height:'+sz2+'px;left:'+(5+Math.random()*90)+'%;top:'+(5+Math.random()*85)+'%;background:#f59e0b;border-radius:50%;animation:firework .7s ease-out forwards;opacity:0;box-shadow:0 0 5px #f59e0b';
      document.body.appendChild(el2);
      _sceneEls.push(el2);
      setTimeout(function(){
        if(el2.parentNode)el2.parentNode.removeChild(el2);
        var idx=_sceneEls.indexOf(el2);if(idx>-1)_sceneEls.splice(idx,1);
      },800);
    })();
  },isMobile?1200:700);
  _sceneInterval=diwaliInterval;
}

// Mapa de escenas → funciones
var _SCENE_FNS={
  navidad:_sceneNavidad,
  anionuevo:_sceneAnioNuevo,
  pascua:_scenePascua,
  peru:_scenePeruFlag,
  amor:_sceneAmor,
  halloween:_sceneHalloween,
  stpatrick:_sceneStPatrick,
  independencia:_sceneIndependencia,
  oktoberfest:_sceneOktoberfest,
  carnaval:_sceneCarnaval,
  diwali:_sceneDiwali
};

// Activar escena (tiempo real)
function activateScene(sceneKey){
  // Fade out existing scene elements before clearing
  _sceneEls.forEach(function(el){el.style.transition='opacity 0.3s';el.style.opacity='0';});
  setTimeout(function(){
    _clearScene();
    siteState.activeScene=sceneKey;
    saveSettings();
    _renderSceneSelector();
    if(sceneKey!=='none'&&_SCENE_FNS[sceneKey]){
      _jdRunScene(_SCENE_FNS[sceneKey]);
      showToast('🎨 Escena activada: '+SCENES[sceneKey].label);
    }
  },300);
}

// Activar/desactivar figuras geométricas base
function toggleSceneGeo(on){
  siteState.showGeoShapes=on;
  saveSettings();
  var bg=document.getElementById('animated-bg');
  if(bg)bg.style.display=on?'block':'none';
}

// Renderizar el selector de escenas en el admin
function _renderSceneSelector(){
  var container=document.getElementById('scene-selector');
  if(!container)return;
  var active=siteState.activeScene||'none';
  container.innerHTML=Object.keys(SCENES).map(function(k){
    var sc=SCENES[k];
    var isActive=(k===active);
    return '<button onclick="activateScene(\''+k+'\')" style="'+
      'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;'+
      'padding:8px 4px;border-radius:12px;border:1.5px solid;cursor:pointer;transition:all .2s;'+
      'font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;'+
      'background:'+(isActive?'rgba(139,92,246,.25)':'rgba(255,255,255,.03)')+';'+
      'border-color:'+(isActive?'#a78bfa':'rgba(255,255,255,.1)')+';'+
      'color:'+(isActive?'#a78bfa':'var(--text-secondary)')+';'+
      'box-shadow:'+(isActive?'0 0 10px rgba(139,92,246,.4)':'none')+';'+
      '">'+
      '<span style="font-size:22px;line-height:1">'+sc.icon+'</span>'+
      '<span>'+sc.label+'</span>'+
      (isActive?'<span style="font-size:8px;color:#10b981;font-weight:900">✓ Activa</span>':'')+
    '</button>';
  }).join('');
}

// Restaurar escena guardada al iniciar
function _restoreScene(){
  var active=siteState.activeScene||'none';
  var showGeo=siteState.showGeoShapes!==false;
  // Geo shapes
  var bg=document.getElementById('animated-bg');
  if(bg)bg.style.display=showGeo?'block':'none';
  // Toggle checkbox
  var cb=document.getElementById('scene-geo-toggle');
  if(cb)cb.checked=showGeo;
  // Escena (primero se limpia la anterior: evita escenas duplicadas al iniciar)
  _jdKillSceneTimers();
  _sceneEls.forEach(function(el){if(el.parentNode)el.parentNode.removeChild(el);});
  _sceneEls=[];
  if(active!=='none'&&_SCENE_FNS[active]){
    _jdRunScene(_SCENE_FNS[active]);
  }
}

function _fillGHInputs(){
  var cfg=_loadGHConfig();if(!cfg)return;
  var ti=document.getElementById('gh-token-in');
  var gi=document.getElementById('gh-gist-in');
  if(ti&&cfg.token)ti.value=cfg.token;
  if(gi&&cfg.gistId)gi.value=cfg.gistId;
}

// ════════════════════════════════════════════════════════════════
function shareApp(){
  var url=_jdBaseUrl().replace(/\/$/, ''); // URL base limpia sin index.html
  var title='JoelDroid Mods YT — Mods Premium';
  var text='🎮 Descarga los mejores Mods APK premium gratis en JoelDroid Mods YT';

  // Web Share API (Android Chrome, iOS Safari, Edge mobile)
  if(navigator.share){
    navigator.share({title:title,text:text,url:url})
      .then(function(){showToast('✅ ¡Compartido exitosamente!');})
      .catch(function(e){if(e.name!=='AbortError')_shareFallback(url);});
  }else{
    _shareFallback(url);
  }
}

function _shareFallback(url){
  // Fallback: copiar al portapapeles
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(url)
      .then(function(){showToast('🔗 Enlace copiado al portapapeles');})
      .catch(function(){_shareExecCopy(url);});
  }else{
    _shareExecCopy(url);
  }
}

function _shareExecCopy(url){
  // Fallback máximo: execCommand para navegadores viejos
  try{
    var ta=document.createElement('textarea');
    ta.value=url;ta.style.cssText='position:fixed;opacity:0;top:0;left:0;pointer-events:none';
    document.body.appendChild(ta);ta.focus();ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('🔗 Enlace copiado');
  }catch(e){
    showToast('📋 Copia este enlace: '+url);
  }
}

function list_hasCards(){ var l=document.getElementById('game-list'); return !!(l && l.querySelector('.jd-card')); }
/* ════════════════════════════════════════════════════════════════
   ESTADÍSTICAS v3 — compatibles con tus reglas actuales de Firestore

   Tus reglas solo permiten escribir a visitantes en las colecciones
   `ratings` y `comments` (con sesión, anónima o de usuario). Por eso TODO
   lo que cuenta el sitio se guarda ahí, en documentos con prefijo:
     ratings/s_d_AAAA-MM-DD → {k:'sd', day, visits, clicks}   (por día)
     ratings/s_g_<juego>    → {k:'sg', name, clicks}           (por juego)
   No hace falta editar reglas. Solo debe estar activado el inicio de sesión
   anónimo (Firebase → Authentication → Sign-in method → Anonymous).
   ════════════════════════════════════════════════════════════════ */
function _jdToday(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function _jdStatsSafeId(id){ return String(id||'').replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,40); }
var _jdAnonP=null;
/* Garantiza una sesión (anónima si no hay usuario) para poder leer/escribir */
function _jdEnsureSession(){
  return _jdFbReady().then(function(){
    if(!_fbAuth||!_db) return null;
    if(_fbAuth.currentUser) return _fbAuth.currentUser;
    if(!_jdAnonP) _jdAnonP=_fbAuth.signInAnonymously().then(function(c){ return c.user; }).catch(function(e){
      try{ localStorage.setItem('jd_diag_anon',(e&&e.code)||'error'); }catch(_){}
      return null;
    }).then(function(u){ _jdAnonP=null; return u; });
    return _jdAnonP;
  });
}
var _jdStatsWarned=false;
function _jdStatsWarn(what,e){
  if(_jdStatsWarned) return; _jdStatsWarned=true;
  try{ console.warn('[JD stats] No se pudo registrar '+what+': '+((e&&e.code)||e)+'. Revisa que el inicio de sesión anónimo esté activado en Firebase.'); }catch(_){}
}
function _jdStatInc(batch,docId,fields,incs){
  var d={}; Object.keys(fields).forEach(function(k){ d[k]=fields[k]; });
  incs.forEach(function(k){ d[k]=firebase.firestore.FieldValue.increment(1); });
  batch.set(_db.collection('ratings').doc(docId),d,{merge:true});
}
/* Una visita por sesión del navegador */
function _trackVisit(){
  try{ if(sessionStorage.getItem('jd_visit_counted')==='1') return; }catch(e){}
  _jdEnsureSession().then(function(u){
    if(!u) return;
    var day=_jdToday(), b=_db.batch();
    _jdStatInc(b,'s_d_'+day,{k:'sd',day:day},['visits']);
    return b.commit().then(function(){ try{sessionStorage.setItem('jd_visit_counted','1');}catch(e){} });
  }).catch(function(e){ _jdStatsWarn('visita',e); });
}
var _jdLastClickKey='', _jdLastClickAt=0;
function _trackClick(gameId, gameName){
  try{
    if(!gameId) return;
    var k=String(gameId), now=Date.now();
    if(k===_jdLastClickKey && (now-_jdLastClickAt)<1500) return;
    _jdLastClickKey=k; _jdLastClickAt=now;
    var sid=_jdStatsSafeId(gameId), day=_jdToday(), nm=String(gameName||'').slice(0,80);
    try{
      var g=(siteState.gamesList||[]).find(function(x){return String(x.id)===String(gameId);});
      if(g) g.visits=(Number(g.visits)||0)+1;
      window.__JD_STATS=window.__JD_STATS||{};
      window.__JD_STATS['gameClicks_'+sid]=(Number(window.__JD_STATS['gameClicks_'+sid])||0)+1;
    }catch(_e){}
    _jdEnsureSession().then(function(u){
      if(!u) return;
      var b=_db.batch();
      _jdStatInc(b,'s_g_'+sid,{k:'sg',name:nm,gid:String(gameId)},['clicks']);
      _jdStatInc(b,'s_d_'+day,{k:'sd',day:day},['clicks']);
      return b.commit();
    }).catch(function(e){ _jdStatsWarn('click',e); });
  }catch(e){}
}
function _ensureStatsAuth(cb){ if(cb) cb(); }
function _fbListenStatsPublic(){}

/* Lee los clics por juego (para POPULAR). 1) Firestore con sesión; 2) respaldo público siteConfig/popular */
window.__JD_VISITS_TOTAL=0;
function _jdLoadPopularStats(force){
  var FS='https://firestore.googleapis.com/v1/projects/joeldroid-mods/databases/(default)/documents/';
  var KEY='AIzaSyD1-2HWci10K1klI7AqS-t1D0LfI_0FV9M';
  function iv(f){ return f?Number(f.integerValue||f.doubleValue||0):0; }
  var base={}, total=0;
  /* histórico antiguo (público) */
  var _admL=false; try{ _admL=(typeof _isAdmin==='function')&&_isAdmin(); }catch(_a){}
  var legacy=!_admL?Promise.resolve():fetch(FS+'siteConfig/stats?key='+KEY,{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(d){
    if(!d||!d.fields) return; total+=iv(d.fields.visits);
    Object.keys(d.fields).forEach(function(k){ if(k.indexOf('gameClicks_')===0) base[k]=(base[k]||0)+iv(d.fields[k]); });
  }).catch(function(){});
  /* Antes CADA visitante leía todos los documentos de estadísticas (uno por día desde
     que existe el sitio + uno por juego) → cientos de lecturas por visita → cuota agotada.
     Ahora solo el admin hace esa consulta; los visitantes usan siteConfig/popular (1 lectura). */
  var _adm=false; try{ _adm=(typeof _isAdmin==='function')&&_isAdmin(); }catch(_a){}
  var live=(!_adm)?Promise.resolve(false):_jdEnsureSession().then(function(u){
    if(!u) throw new Error('sin sesión');
    return Promise.all([ _db.collection('ratings').where('k','==','sg').get(), _db.collection('ratings').where('k','==','sd').get() ]);
  }).then(function(rs){
    rs[0].forEach(function(d){ var o=d.data(); base['gameClicks_'+_jdStatsSafeId(o.gid||d.id.replace(/^s_g_/,''))]=(base['gameClicks_'+_jdStatsSafeId(o.gid||d.id.replace(/^s_g_/,''))]||0)+(o.clicks||0); });
    rs[1].forEach(function(d){ total+=(d.data().visits||0); });
    return true;
  }).catch(function(){ return false; });
  return Promise.all([legacy,live]).then(function(r){
    if(r[1]) return;
    /* respaldo: ranking publicado por el panel */
    return fetch(FS+'siteConfig/popular?key='+KEY,{cache:'no-store'}).then(function(x){return x.ok?x.json():null;}).then(function(d){
      var m=d&&d.fields&&d.fields.ranks&&d.fields.ranks.mapValue&&d.fields.ranks.mapValue.fields; if(!m) return;
      Object.keys(m).forEach(function(k){ base['gameClicks_'+k]=Math.max(base['gameClicks_'+k]||0,iv(m[k])); });
    }).catch(function(){});
  }).then(function(){
    window.__JD_STATS=base; window.__JD_VISITS_TOTAL=total;
    try{ (window.__JD_STATIC_GAMES||[]).forEach(function(g){ var v=base['gameClicks_'+_jdStatsSafeId(g.id)]; if(v) g.visits=v; }); }catch(e){}
    try{ if(typeof currentFilter!=='undefined'&&currentFilter==='popular'&&typeof renderGames==='function') renderGames(); }catch(e){}
    return base;
  });
}
window.__jdLoadStats=_jdLoadPopularStats;

/* Panel de estadísticas dentro de Ajustes (admin) */
function _listenStats(){
  _jdLoadPopularStats(true).then(function(base){
    var data={visits:window.__JD_VISITS_TOTAL||0};
    Object.keys(base||{}).forEach(function(k){ data[k]=base[k]; });
    (siteState.gamesList||[]).forEach(function(g){ data['gameName_'+_jdStatsSafeId(g.id)]=g.name; });
    _renderStatsPanel(data);
  });
}
function _renderStatsPanel(data){
  var panel = document.getElementById('stats-panel-content');
  if(!panel) return;
  if(!data){ panel.innerHTML='<p style="font-size:10px;opacity:.4;text-align:center;padding:16px">Sin datos todavía — espera a que haya visitas.</p>'; return; }
  var visits = data.visits||0;
  var clicks = [];
  Object.keys(data).forEach(function(k){
    if(k.indexOf('gameClicks_')===0){
      var gid = k.replace('gameClicks_','');
      clicks.push({name:data['gameName_'+gid]||gid, count:data[k]||0});
    }
  });
  clicks.sort(function(a,b){ return b.count-a.count; });
  var top = clicks.slice(0,8);
  var maxC = top.length ? top[0].count : 1;
  var colors = ['#60a5fa','#a78bfa','#34d399','#f59e0b','#f472b6','#06b6d4','#fb923c','#818cf8'];
  var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');};
  panel.innerHTML =
    '<div style="background:rgba(37,99,235,.12);border:1px solid rgba(37,99,235,.3);border-radius:14px;padding:14px 16px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between">'
      +'<div><p style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.1em;color:#60a5fa;opacity:.7;margin-bottom:2px">Visitas Totales</p>'
      +'<p style="font-size:30px;font-weight:900;color:#60a5fa;text-shadow:0 0 20px rgba(96,165,250,.5);line-height:1">'+visits.toLocaleString()+'</p></div>'
    +'</div>'
    +(top.length
      ?'<p style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.1em;color:#a78bfa;opacity:.7;margin-bottom:8px">🔥 Más clickeados</p>'
        +top.map(function(c,i){
          var pct=Math.round(c.count/maxC*100), col=colors[i%colors.length];
          return '<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;margin-bottom:3px">'
            +'<span style="font-size:9px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;padding-right:6px" class="notranslate">'+esc(c.name)+'</span>'
            +'<span style="font-size:9px;font-weight:900;color:'+col+'">'+c.count+'</span></div>'
            +'<div style="height:4px;background:rgba(255,255,255,.06);border-radius:2px"><div style="height:100%;width:'+pct+'%;background:'+col+';border-radius:2px"></div></div></div>';
        }).join('')
      :'<p style="font-size:9px;opacity:.35;text-align:center;padding:8px">Sin clicks registrados aún.</p>');
}
function refreshStats(){
  _listenStats(); showToast('📊 Estadísticas actualizadas');
}

// ════════════════════════════════════════════════════════════════
// Fix 5: Favicon con hash de la URL del logo — elimina caché definitivamente
// ════════════════════════════════════════════════════════════════
function _refreshFavicon(){
  // El favicon está embebido en base64 directamente en el HTML (data: URI).
  // No se sobreescribe con logo.png externo — siempre muestra el logo de JoelDroid.
  // Si el admin quiere cambiar el logo del sitio (header), ese cambio no afecta el favicon.
}

function _initShareBtn(){
  // El botón ya está en el HTML; solo validar que exista
  var btn=document.getElementById('share-fab');
  if(!btn)return;
  // Ocultar tooltip en táctil (ya tienen el menú nativo)
  if('ontouchstart' in window){
    btn.style.setProperty('--tooltip-display','none');
  }
}

// ════════════════════════════════════════════════════════════════
// 🔥 MOTOR FIREBASE — Firestore + Auth en tiempo real
// ════════════════════════════════════════════════════════════════
//
// REGLAS DE FIRESTORE (pega esto en Firebase Console → Firestore → Reglas):
// ─────────────────────────────────────────────────────────────────
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     // Cualquier usuario puede LEER los mods
//     match /mods/{modId} {
//       allow read: if true;
//       allow write: if request.auth != null && request.auth.uid == "eneOiCvY5UZSrn9k4DWkVJtVbrX2";
//     }
//     // Configuración del sitio — solo admin
//     match /siteConfig/{docId} {
//       allow read: if true;
//       allow write: if request.auth != null && request.auth.uid == "TU_ADMIN_UID_AQUI";
//     }
//     // Ratings y comentarios — cualquier usuario autenticado
//     match /ratings/{docId} {
//       allow read: if true;
//       allow write: if request.auth != null;
//     }
//     match /comments/{docId} {
//       allow read: if true;
//       allow write: if request.auth != null;
//     }
//   }
// }
// ─────────────────────────────────────────────────────────────────

// ════════════════════════════════════════════════════════════════
// 🔥 MOTOR FIREBASE — Sincronización global en tiempo real
// Todos los visitantes ven los cambios del panel al instante.
// El admin hace un cambio → Firestore → onSnapshot → todos los usuarios.
// ════════════════════════════════════════════════════════════════

var _db = null, _fbAuth = null, _fbUser = null;
var _fbReady = false, _fbInitDone = false;
var _fbModsUnsub = null, _fbCfgUnsub = null, _fbStatsUnsub = null;
var _syncPollTimer = null, _lastSyncHash = '';

// ── Inicializar Firebase con caché offline + reintentos inteligentes ──
var _fbRetryCount = 0;
function _initFirebase(){
  if(_fbInitDone) return;
  // Esperar SDK — reintento con backoff exponencial (no 300ms fijo)
  if(typeof firebase==='undefined' || !firebase.auth || !firebase.firestore){
    // SDK aún no cargó — reintentar en 50ms (defer scripts llegan rápido)
    setTimeout(_initFirebase, 50);
    return;
  }
  _fbInitDone = true;
  _fbRetryCount = 0;

  var key = FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey;
  if(!key || key.indexOf('PEGA_') === 0){
    _updateSyncUI(false, '⚠️ Firebase no configurado.');
    return;
  }

  try{
    if(!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    _db     = firebase.firestore();
    try{ _db.settings({ experimentalAutoDetectLongPolling:true, merge:true }); }catch(_lp){}
    _fbAuth = firebase.auth();
    // ── Persistencia offline — UNA sola llamada ──
    // Sesión persistente — el admin no se desloguea al cerrar
    _fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function(){});
    _fbReady = true;

    // ── ARRANCAR LISTENERS (UNA SOLA VEZ) ─────────────────────
    _fbListenMods();
    _fbListenConfig();
    _fbListenStatsPublic();

    // ── Reconexión automática al volver online ─────────────────
    window.addEventListener('online', function(){
      _fbListenMods();
      _fbListenConfig();
      _fbListenStatsPublic();
    });

    // ── Escuchar autenticación ────────────────────────────────
    _fbAuth.onAuthStateChanged(function(user){
      _fbUser = user;
      _updateAdminBtns(user);
      if(user && ADMIN_UID && user.uid === ADMIN_UID){
        _updateSyncUI(true, '✅ Admin activo: '+user.email);
        setTimeout(function(){
          if(!_isAdmin()) return;
          _db.collection('mods').limit(1).get()
            .then(function(snap){
              if(snap.empty && siteState.gamesList && siteState.gamesList.length > 0){
                _autoMigrateToFirestore();
              }
            })
            .catch(function(e){ console.warn('[Firebase] Error verificando mods:', e.message); });
        }, 800);
      } else if(user){
        _updateSyncUI(null, '⚠️ Sin permisos admin (UID: '+user.uid+')');
      } else {
        _updateSyncUI(null, '🔒 Modo visitante — tiempo real activo');
      }
    });

    _updateSyncUI(null, '✅ Firebase conectado — tiempo real activo para todos');
  } catch(e){
    _updateSyncUI(false, '❌ Error Firebase: '+e.message);
    console.error('[Firebase]', e);
    _fbInitDone = false;
    setTimeout(_initFirebase, 5000);
  }
}

// ════════════════════════════════════════════════════════════════
// LISTENERS EN TIEMPO REAL — se disparan en TODOS los dispositivos
// cuando el admin hace cualquier cambio desde el panel
// ════════════════════════════════════════════════════════════════

// Escuchar el documento diminuto siteConfig/catalog: cuando el panel publica,
// su "rev" cambia y TODOS los visitantes sincronizan al instante (sin bajar
// los documentos pesados por el SDK).
function _fbListenMods(){
  if(!_db) return;
  if(_fbModsUnsub){ try{ _fbModsUnsub(); }catch(e){} _fbModsUnsub = null; }
  _fbModsUnsub = _db.collection('siteConfig').doc('catalog').onSnapshot(function(doc){
    if(doc.metadata && doc.metadata.fromCache) return;
    if(!doc.exists) return;
    /* La descarga la hace el motor de datos (Gist exacto → 0 lecturas extra) */
    if(typeof window.__jdOnCatalog==='function') window.__jdOnCatalog(doc.data());
  }, function(err){
    if(err && (err.code==='unavailable' || err.code==='failed-precondition')) setTimeout(_fbListenMods, 5000);
  });
}
function _fbListenStatsPublic(){}

function _fbListenConfig(){
  if(!_db) return;
  if(_fbCfgUnsub){ _fbCfgUnsub(); _fbCfgUnsub = null; }

  _fbCfgUnsub = _db.collection('siteConfig').doc('main')
    .onSnapshot(function(doc){
      if(!doc.exists) return;
      if(doc.metadata && doc.metadata.hasPendingWrites) return;   /* eco de una escritura propia */
      var _raw = doc.data(); delete _raw.updatedAt;
      var _sig = ''; try{ _sig = JSON.stringify(_raw); }catch(_e){ _sig = String(Date.now()); }
      if(_sig === window.__jdCfgSig) return;                       /* nada cambió de verdad */
      window.__jdCfgSig = _sig;
      clearTimeout(window.__jdCfgT);
      /* varios guardados seguidos del panel → se aplican UNA sola vez */
      window.__jdCfgT = setTimeout(function(){ _jdApplyRemoteCfg(_raw); }, 700);
    }, function(err){
      console.error('[Firebase:config] Error:', err.code, err.message);
      if(err.code === 'unavailable' || err.code === 'failed-precondition'){
        setTimeout(_fbListenConfig, 3000);
      }
    });
}
function _jdApplyRemoteCfg(cfg){
    (function(){
      var prevGames = siteState.gamesList;
      siteState = _mergeState(cfg);
      siteState.gamesList = prevGames; // los juegos vienen de _fbListenMods
      _applyAllUI();
      // ── TRADUCCION DINAMICA: cuando el admin cambia textos en el Panel
      // (anuncios, banners, etc.), re-traducir en todos los idiomas activos.
      if(typeof currentLang !== 'undefined' && currentLang !== 'es'){
        _trMem = {};  // limpiar cache — nombre correcto de la variable
        setTimeout(function(){ applyTranslations(currentLang); }, 250);
      }
      // ── FAVICON + LOGO DINAMICO: si el admin cambio el logo, actualizar para todos ──
      _refreshFavicon();
      // Actualizar también el logo en el header y detail view con la nueva URL
      if(cfg && cfg.ui && cfg.ui.logoUrl){
        var dlc2=document.getElementById('detail-logo-container');
        if(dlc2){ dlc2.style.borderRadius='20%'; dlc2.style.overflow='hidden'; }
      }
    })();
}

// ════════════════════════════════════════════════════════════════
// ESCRITURA — Solo el admin puede escribir (lo garantizan las Reglas)
// ════════════════════════════════════════════════════════════════

// ── Guardar un juego en Firestore ──────────────────────────────
function _fbSaveGame(game){
  if(!_db || !_isAdmin()) return Promise.resolve();
  var id = String(game.id || Date.now());
  var data = Object.assign({}, game);
  data.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
  if(!data.createdAt) data.createdAt = firebase.firestore.FieldValue.serverTimestamp();
  if(!data.order && data.order !== 0) data.order = siteState.gamesList.length;
  if(!data.timestamp) data.timestamp = Date.now();
  return _db.collection('mods').doc(id).set(data, { merge: true })
    .then(function(){
      _updateSyncUI(true, '✅ Juego guardado en Firebase');
      /* Publicar games.json YA: los usuarios ven el cambio en su próxima carga */
      try{ if(typeof window.__jdSaveGamesToGist==='function') window.__jdSaveGamesToGist(siteState.gamesList||[]); }catch(e){}
    })
    .catch(function(e){ _updateSyncUI(false, '❌ Error guardando juego: '+e.message); return Promise.reject(e); });
}

// ── Eliminar un juego de Firestore ─────────────────────────────
function _fbDeleteGame(id){
  if(!_db || !_isAdmin()) return Promise.resolve();
  return _db.collection('mods').doc(String(id)).delete()
    .then(function(){
      _updateSyncUI(true, '✅ Juego eliminado de Firebase');
      try{ if(typeof window.__jdSaveGamesToGist==='function') window.__jdSaveGamesToGist((siteState.gamesList||[]).filter(function(g){ return String(g.id)!==String(id); })); }catch(e){}
    })
    .catch(function(e){ _updateSyncUI(false, '❌ Error eliminando juego: '+e.message); return Promise.reject(e); });
}

// ── Guardar configuración del sitio en Firestore (logo, colores, banners, etc.) ──
function _fbSaveSiteConfig(){
  if(!_db || !_isAdmin()) return;
  var cfg = Object.assign({}, siteState);
  delete cfg.gamesList; // los juegos van en /mods, no en siteConfig
  cfg.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
  _db.collection('siteConfig').doc('main').set(cfg, { merge: true })
    .then(function(){ _updateSyncUI(true, '✅ Configuración guardada — Conexión Segura ✓'); })
    .catch(function(e){ _updateSyncUI(false, '❌ Error guardando config: '+e.message); });
}

// ── Migrar juegos locales a Firestore si está vacío ────────────
function _autoMigrateToFirestore(){
  if(!_db || !_isAdmin()) return;
  var games = siteState.gamesList || [];
  if(!games.length) return;
  _updateSyncUI(null, '⏳ Migrando '+games.length+' juegos a Firestore...');
  var batch = _db.batch();
  games.forEach(function(g, i){
    var id = String(g.id || ('game_'+Date.now()+'_'+i));
    var data = Object.assign({}, g, {
      id: id, order: i,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    batch.set(_db.collection('mods').doc(id), data, { merge: true });
  });
  batch.commit()
    .then(function(){ _updateSyncUI(true, '✅ '+games.length+' juegos migrados a Firebase'); })
    .catch(function(e){ _updateSyncUI(false, '❌ Error en migración: '+e.message); });
}

// ── Migrar manualmente desde el panel ─────────────────────────
function fbMigrateLocalGames(){
  _autoMigrateToFirestore();
}

function _jdClearOwnStorageOnly(){
  var keepPrefixes=['firebase:','_grecaptcha','__Secure-','__Host-'];
  var removePrefixes=['jd_','_t_'];
  var removeExact=['siteState','selectedLang','currentLang'];
  try{
    var keys=[];
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i); if(!k) continue;
      var own=removeExact.indexOf(k)>=0 || removePrefixes.some(function(p){return k.indexOf(p)===0;});
      var protectedKey=keepPrefixes.some(function(p){return k.indexOf(p)===0;});
      if(own && !protectedKey) keys.push(k);
    }
    keys.forEach(function(k){ localStorage.removeItem(k); });
  }catch(e){}
  try{
    var skeys=[];
    for(var j=0;j<sessionStorage.length;j++){
      var s=sessionStorage.key(j); if(s && (s.indexOf('jd_')===0 || s.indexOf('_t_')===0)) skeys.push(s);
    }
    skeys.forEach(function(k){ sessionStorage.removeItem(k); });
  }catch(e){}
}
function clearAdminSession(){ _jdClearOwnStorageOnly(); window.location.reload(); }
function emergencyReset(){ _jdClearOwnStorageOnly(); window.location.reload(); }
function fbAdminLogin(){}
function fbAdminLogout(){}
/* dead code removed: testJSONBin */

// ════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════

function _isAdmin(){
  // Verificación primaria: usuario Firebase activo
  if(_fbUser && ADMIN_UID && _fbUser.uid === ADMIN_UID) return true;
  // Verificación secundaria: sesión persistente guardada (Auth asíncrono puede tardar)
  if(_fbReady && ADMIN_UID){
    try{
      var cached = localStorage.getItem('firebase:authUser:'+FIREBASE_CONFIG.apiKey+':[DEFAULT]');
      if(cached){
        var u = JSON.parse(cached);
        if(u && u.uid === ADMIN_UID) return true;
      }
    }catch(e){}
  }
  return false;
}

// Auto-migrar datos locales a Firestore si está vacío
function _fbAutoMigrateIfEmpty(){
  if(!_db || !_isAdmin()) return;
  _db.collection('mods').limit(1).get().then(function(snap){
    if(snap.empty){
      // Firestore vacío → migrar automáticamente
      _updateSyncUI(null, '⏳ Firestore vacío — publicando juegos automáticamente...');
      fbMigrateLocalGames();
    } else {
      _updateSyncUI(true, '✅ Admin activo: '+(_fbUser&&_fbUser.email||'')+' — '+snap.size+' mods en Firestore');
    }
  }).catch(function(e){
    _updateSyncUI(false, '❌ Error verificando Firestore: '+e.message+' — verifica las Reglas');
  });
}

var _pendingChanges = false;
function _markPendingChange(label){
  _pendingChanges = true;
  // Guardar inmediatamente local + Firebase
  localStorage.setItem('siteState', JSON.stringify(siteState));
  if(_fbReady && _isAdmin()) _fbSaveSiteConfig();
}
function _flushPendingChanges(){
  _pendingChanges = false;
  localStorage.setItem('siteState', JSON.stringify(siteState));
  if(_fbReady && _isAdmin()){
    _fbSaveSiteConfig();
    showToast('✅ Cambios guardados — visible para todos 🌍');
  } else {
    showToast('✅ Cambios guardados localmente');
  }
}
function _clearPendingChanges(){ _pendingChanges = false; }
function saveAllChanges(){ saveSettings(); _clearPendingChanges(); }

var _applyAllUIBusy = false;
function _applyAllUI(){
  // Guard anti-bucle: si ya está corriendo, esperar
  if(_applyAllUIBusy) return;
  _applyAllUIBusy = true;
  try{
    applyUIChanges();
  if(!window._jdBusy()) renderGames(); else window.__JD_PENDING = true;
  applyTranslations(currentLang);
    var _vSig=[siteState.youtubeUrl,siteState.youtubeVisible,siteState.installYoutubeUrl,siteState.installVisible].join('|');
    if(_vSig!==window.__jdVidSig){ window.__jdVidSig=_vSig; applyYoutubeVideo(); applyInstallVideo(); }
    updateBannerBasedOnFilter();
    var _sSig=[siteState.bgTheme,siteState.activeScene,siteState.showGeoShapes].join('|');
    var _sceneChanged=(_sSig!==window.__jdSceneSig); window.__jdSceneSig=_sSig;
    setTimeout(function(){
      if(_sceneChanged){ try{ applyBgTheme(siteState.bgTheme||'neon'); _clearScene(); _restoreScene(); }catch(e){} }
      _applyAllUIBusy = false;
    }, 100);
  }catch(e){ _applyAllUIBusy = false; }
}

function _mergeState(remote){
  return Object.assign({}, defaultSiteState, remote, {
    ui:            Object.assign({}, defaultSiteState.ui,            remote.ui||{}),
    announcement:  Object.assign({}, defaultSiteState.announcement,  remote.announcement||{}),
    banner:        Object.assign({}, defaultSiteState.banner,        remote.banner||{}),
    updatedBanner: Object.assign({}, defaultSiteState.updatedBanner, remote.updatedBanner||{}),
    popularBanner: Object.assign({}, defaultSiteState.popularBanner, remote.popularBanner||{}),
    copyright:     Object.assign({}, defaultSiteState.copyright,     remote.copyright||{}),
    verification:  Object.assign({}, defaultSiteState.verification,  remote.verification||{}),
    buttonSettings:Object.assign({}, defaultSiteState.buttonSettings,remote.buttonSettings||{}),
    bgTheme:           remote.bgTheme||'neon',
    youtubeUrl:        remote.youtubeUrl||'',
    installYoutubeUrl: remote.installYoutubeUrl||'',
    youtubeVisible:    remote.youtubeVisible!==false,
    installVisible:    remote.installVisible!==false,
    showGeoShapes:     remote.showGeoShapes!==false,
    activeScene:       remote.activeScene||'none',
    gamesList:         siteState.gamesList || remote.gamesList || []
  });
}

function _updateSyncUI(ok, msg){
  var el = document.getElementById('fb-status-bar');
  if(!el) return;
  el.textContent = msg || '';
  if(ok === true){
    el.style.color = '#10b981';
    el.style.background = 'rgba(16,185,129,.1)';
    el.style.borderColor = 'rgba(16,185,129,.3)';
  } else if(ok === false){
    el.style.color = '#ef4444';
    el.style.background = 'rgba(239,68,68,.1)';
    el.style.borderColor = 'rgba(239,68,68,.3)';
  } else {
    el.style.color = '#60a5fa';
    el.style.background = 'rgba(96,165,250,.1)';
    el.style.borderColor = 'rgba(96,165,250,.3)';
  }
  // También mostrar en el indicador de GitHub sync
  var ghEl = document.getElementById('gh-sync-status');
  if(ghEl){ ghEl.textContent = msg; ghEl.style.color = ok===true?'#10b981':ok===false?'#ef4444':'#60a5fa'; ghEl.style.display='block'; setTimeout(function(){if(ghEl)ghEl.style.display='none';},5000); }
}

function _updateAdminBtns(user){
  var lb = document.getElementById('fb-login-btn');
  var lo = document.getElementById('fb-logout-btn');
  if(lb) lb.classList.toggle('hidden', !!user);
  if(lo) lo.classList.toggle('hidden', !user);
}

// Fallback: guardar juego solo local (cuando Firebase no está configurado)

// Funciones de compatibilidad (usadas en el código existente)
function _jbConfigured(){ return _fbReady; }
function _showSyncStatus(m,c){ _updateSyncUI(c==='#10b981'?true:c==='#ef4444'?false:null, m); }
function _startPolling(){ /* Firebase usa onSnapshot — no necesita polling */ }
function _applyRemoteData(){ /* Firebase maneja esto con onSnapshot */ }
function _syncSave(msg){
  localStorage.setItem('siteState', JSON.stringify(siteState));
  if(_fbReady && _isAdmin()){
    _fbSaveSiteConfig();
    _updateSyncUI(true, msg || '✅ Guardado en Firebase — Conexión Segura ✓');
  } else {
    _updateSyncUI(null, msg||'Guardado localmente');
  }
}


// ══════════════════════════════════════════════════════════════════
// ARRANQUE DE LA APP — Todo dentro de DOMContentLoaded
// Elimina el error "Cannot set properties of null"
// porque el DOM ya existe cuando se ejecuta el código
// ══════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════
// SISTEMA DE DESCARGA SEGURA — JoelDroid Mods YT
// Flujo: irADescarga() → sessionStorage + localStorage (doble respaldo)
//        → modal anuncio 5s → descarga.html?id=X&modo=Y
// descarga.html lee jd_dl_payload desde sessionStorage (instantáneo)
// o localStorage (fallback cross-tab) o re-carga desde Firebase.
// ════════════════════════════════════════════════════════════════

// Prefetch de descarga.html al cargar el index
(function _prefetchDescarga() {
  try {
    // Intentar con ruta relativa directa (funciona en GitHub Pages y hosting normal)
    ['descarga.html', './descarga.html'].forEach(function(href){
      var link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = href;
      link.as = 'document';
      document.head.appendChild(link);
    });
  } catch(e) {}
})();

// ════════════════════════════════════════════════════════════════
// CRONÓMETRO DE 7s EN LOS BOTONES "OPCIÓN 1 / OPCIÓN 2" DE LA FICHA
// 1er clic → arranca cuenta regresiva visible (7→0), botón bloqueado.
// A los 4s el botón cambia de aspecto (sigue AZUL) para avisar al usuario.
// Al llegar a 0 el botón queda "listo" — recién en el 2do clic
// se dispara irADescarga() y navega a descarga.html.
// ════════════════════════════════════════════════════════════════
var _jdDlTimers = {};
var _JD_DL_SECS = 6;

function _jdDlParts(btn){
  if(!btn) return {};
  var body = btn.querySelector('.btn-dl-body');
  var bar  = btn.querySelector('.jd-dl-bar');
  if(!bar){
    bar = document.createElement('span');
    bar.className = 'jd-dl-bar';
    bar.innerHTML = '<i></i>';
    btn.appendChild(bar);
  }
  var cnt = btn.querySelector('.jd-dl-count');
  if(!cnt){
    cnt = document.createElement('span');
    cnt.className = 'jd-dl-count';
    var size = btn.querySelector('.btn-dl-size');
    if(size && size.parentNode) size.parentNode.insertBefore(cnt, size);
    else btn.appendChild(cnt);
  }
  return { body:body, bar:bar, fill:bar.firstChild, count:cnt,
           eyebrow: btn.querySelector('.btn-dl-eyebrow') };
}

function _jdResetDlTimers(){
  ['btn-descarga-1','btn-descarga-2'].forEach(function(bid){
    if(_jdDlTimers[bid]) { clearInterval(_jdDlTimers[bid]); delete _jdDlTimers[bid]; }
    var btn = document.getElementById(bid);
    if(!btn) return;
    btn.dataset.dlState = 'idle';
    btn.classList.remove('jd-dl-counting','jd-dl-urgent','jd-dl-ready',
                         'jd-dl-hot','jd-dl-warm','jd-dl-near');
    var p = _jdDlParts(btn);
    if(p.fill) p.fill.style.width = '0%';
    if(p.count) p.count.textContent = '';
    if(p.eyebrow) p.eyebrow.textContent = p.eyebrow.dataset.dlOrig || p.eyebrow.textContent;
  });
}

function jdHandleDlClick(btn, modo){
  if(!btn) return;
  var state = btn.dataset.dlState || 'idle';
  if(state === 'counting') return; // bloqueado mientras corre la cuenta

  var p = _jdDlParts(btn);
  if(p.eyebrow && !p.eyebrow.dataset.dlOrig) p.eyebrow.dataset.dlOrig = p.eyebrow.textContent;

  if(state === 'ready'){
    window.__JD_DL_BUSY = false;
    btn.dataset.dlState = 'idle';
    btn.classList.remove('jd-dl-ready','jd-dl-urgent','jd-dl-hot','jd-dl-warm','jd-dl-near');
    if(_jdDlTimers[btn.id]){ clearInterval(_jdDlTimers[btn.id]); delete _jdDlTimers[btn.id]; }
    irADescarga(currentDetailId, modo);
    return;
  }

  // idle → arranca la cuenta regresiva de 6 s
  window.__JD_DL_BUSY = true; // nada puede repintar ni mover el scroll ahora
  btn.dataset.dlState = 'counting';
  btn.classList.add('jd-dl-counting');
  btn.classList.remove('jd-dl-ready','jd-dl-urgent');

  var secs = _JD_DL_SECS;

  function paint(){
    // Etapa de color: rojo → naranja → amarillo (y azul al terminar)
    btn.classList.remove('jd-dl-hot','jd-dl-warm','jd-dl-near');
    btn.classList.add(secs >= 5 ? 'jd-dl-hot' : (secs >= 3 ? 'jd-dl-warm' : 'jd-dl-near'));
    btn.classList.toggle('jd-dl-urgent', secs <= 2);
    if(p.count) p.count.textContent = secs;
    if(p.fill)  p.fill.style.width = Math.round(((_JD_DL_SECS - secs) / _JD_DL_SECS) * 100) + '%';
    if(p.eyebrow){
      p.eyebrow.textContent = secs >= 5
        ? ('\u23F3 ESPERA ' + secs + ' S \u00B7 PREPARANDO ENLACE SEGURO')
        : (secs >= 3
            ? ('\u26A1 CASI LISTO \u00B7 FALTAN ' + secs + ' S')
            : ('\uD83D\uDD25 ' + secs + ' S \u00B7 NO CIERRES ESTA P\u00C1GINA'));
    }
  }

  function finish(){
    btn.dataset.dlState = 'ready';
    btn.classList.remove('jd-dl-counting','jd-dl-urgent','jd-dl-hot','jd-dl-warm','jd-dl-near');
    btn.classList.add('jd-dl-ready');
    if(p.fill)  p.fill.style.width = '100%';
    if(p.count) p.count.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><polyline points="7 11 12 16 17 11"/><path d="M4 19h16"/></svg>';
    if(p.eyebrow) p.eyebrow.textContent = '\u2705 \u00A1LISTO! TOCA AQU\u00CD PARA DESCARGAR';
    window.__JD_DL_BUSY = false;
    try{ if(navigator.vibrate) navigator.vibrate(35); }catch(_e){}
    try{ if(typeof showToast==='function') showToast('\u2705 Descarga desbloqueada \u00B7 toca el bot\u00F3n azul'); }catch(_e){}
  }

  paint();
  try{ if(navigator.vibrate) navigator.vibrate(12); }catch(_e){}

  _jdDlTimers[btn.id] = setInterval(function(){
    secs--;
    if(secs <= 0){
      clearInterval(_jdDlTimers[btn.id]);
      delete _jdDlTimers[btn.id];
      finish();
      return;
    }
    paint();
  }, 1000);
}

function irADescarga(gameId, modo) {
  if (!gameId) return;

  // Buscar el objeto completo del juego en la lista en memoria
  var game = (typeof siteState !== 'undefined' && siteState.gamesList)
    ? siteState.gamesList.find(function(g){ return String(g.id) === String(gameId); })
    : null;

  // Serializar TODOS los campos → sessionStorage + localStorage (doble respaldo)
  if (game) {
    try {
      var _slug = (typeof _jdPublicSlug === 'function')
        ? _jdPublicSlug(game)
        : ((typeof slugifyTitle === 'function') ? slugifyTitle(game.name || game.nombre || '') : String(gameId));
      var _link1 = game.downloadButtonLink1 || game.enlace || game.link || '#';
      var _link2 = game.downloadButtonLink2 || game.enlace2 || _link1;
      var payload = {
        id:    String(game.id),
        modo:  String(modo || 1),
        slug:  _slug,
        name:  game.name  || game.nombre  || '',
        thumb: game.thumb || game.imagen  || game.icon || '',
        ver:   game.ver   || game.version  || '',
        size:  game.size  || game.peso     || '',
        link1: _link1,
        link2: _link2,
        downloadButtonLink1: _link1,
        downloadButtonLink2: _link2,
        features: JSON.stringify(game.features || []),
        description: game.description || game.descripcion || '',
        ts: Date.now()
      };
      var payloadStr = JSON.stringify(payload);
      try { sessionStorage.setItem('jd_dl_payload', payloadStr); } catch(e){}
      /* localStorage: misma copia pero SIN imagen base64 (evita llenar la cuota) */
      var _lsPayload = payloadStr;
      if (/^data:/.test(payload.thumb||'')) { try { var _pl = JSON.parse(payloadStr); _pl.thumb=''; _lsPayload = JSON.stringify(_pl); } catch(_e){} }
      try { localStorage.setItem('jd_dl_payload', _lsPayload); } catch(e){}
    } catch(e) {}
  }

  // Navegar directo a descarga — sin modal, sin espera
  window.location.href = 'descarga.html?id=' + encodeURIComponent(String(gameId)) + '&modo=' + (modo || 1);
}

// Alias (compatibilidad)
function jdCerrarModalAd() {}


// Alias de compatibilidad por si algún código antiguo llama a ejecutarDescarga
function ejecutarDescarga(url) {
  irADescarga(currentDetailId, 1);
}


var _appInited = false;

window.addEventListener('DOMContentLoaded', function() {
  // Reset de emergencia por URL: abre el sitio con ?reset=1 para limpiar sesión
  if(window.location.search.indexOf('reset=1') >= 0){
    try{ if(typeof _jdClearOwnStorageOnly==='function') _jdClearOwnStorageOnly(); }catch(e){}
    window.location.replace(window.location.pathname);
    return;
  }
  if(_appInited) return;
  _appInited = true;

  // Manejar redireccionamiento desde 404.html
  if(_handle404Redirect()) return;

  // ── PASO 0: Carga ultra-rápida — 3 capas de caché ──────────────
  // Capa 1: __JD_STATIC_GAMES (sessionStorage+localStorage ya en memoria)
  // Capa 2: _loadGamesFromCache() renderiza inmediatamente si hay datos
  // Capa 3: Firebase actualiza en segundo plano
  initLazyLoading();
  loadSettings();

  // Intentar renderizar desde caché local AHORA (0ms)
  var _cacheHit = _loadGamesFromCache();

  // Si no hay caché, verificar que el instant-loader ya pintó algo
  var _list = document.getElementById('game-list');
  if(!_cacheHit && (!_list || !_list.querySelector('.jd-card'))){
    _renderSkeletons(12);
  }

  // ── Tema y language — usa la detección pre-render del <head> si está disponible
  if(!loadThemePreference()) autoThemeDetection();
  // __JD_PRELANG fue detectado ANTES del render (script inline del <head>)
  // Si existe, lo usamos directamente — evita flash y doble detección
  var savedLang = localStorage.getItem('selectedLang')
    || (typeof window.__JD_PRELANG !== 'undefined' ? window.__JD_PRELANG : null)
    || detectBrowserLanguage();
  currentLang = savedLang;

  // ── Renderizar interfaz con datos locales sin repintar si el cargador instantáneo ya pintó tarjetas
  if(!_cacheHit || !_list || !_list.querySelector('.jd-card')) renderGames();
  applyUIChanges();
  applyTranslations(savedLang);
  checkDeepLink();
  if(location.hash==='#policies') setTimeout(function(){ try{jdOpenPolicies();}catch(e){} },0);

  // ── Elementos seguros: ya existen porque DOMContentLoaded garantiza DOM listo
  var cy = document.getElementById('current-year');
  if(cy) cy.textContent='2018\u2013'+new Date().getFullYear();
  var cyd = document.getElementById('current-year-det');
  if(cyd) cyd.textContent='2018\u2013'+new Date().getFullYear();

  // ── Fondo animado, escena, FABs
  setTimeout(function(){ applyBgTheme(siteState.bgTheme||'neon'); }, 0);
  _updateFAB();
  _restoreScene();
  setTimeout(_fillGHInputs, 500);
  _initShareBtn();

  // ── Seguridad anti-hack (dentro de DOM listo)
  try{
    (function _antiHack(){
    
      // Limpieza de campos sensibles: solo en blur.
      ['gh-token-in','sec-current-code','sec-new-code'].forEach(function(id){
        var el=document.getElementById(id);
        if(!el) return;
        el.addEventListener('blur', function(){
          if(el.value && el.style.display==='none') el.value='';
        });
      });
    
    
      // 4) Proteger contra console injection — override básico en producción
      // Solo se activa si hay config de GitHub (= sitio en producción real)
      var _patchConsole=function(){
        var cfg=null;try{cfg=JSON.parse(localStorage.getItem('jd_gh_cfg')||'null');}catch(er){}
        if(cfg&&cfg.gistId){
          // En producción: limpiar console para no exponer datos
          // (El admin puede desactivar esto desconectando GitHub)
          var _noop=function(){};
          // Solo limpiamos log, no error (para no romper el sitio)
          // window.console.log=_noop; // Comentado: puede romper EmailJS
        }
      };
      setTimeout(_patchConsole,2000);
    
      // Sanitizador XSS conservador.
      var _sanitizeURL=function(){
        try{
          var params=decodeURIComponent(window.location.search+window.location.hash);
          // Solo bloqueamos inyección REAL de tags <script o protocolo javascript:
          var xssPatterns=/<script\s|javascript:[^/]/i;
          if(xssPatterns.test(params)){
            history.replaceState(null,'',window.location.pathname);
          }
        }catch(_){}
      };
      _sanitizeURL();
      // CSP definido en <head> como meta estático
    
      // 7) Watermark invisible anti-clonación
      var _wm=document.createElement('meta');
      _wm.name='jd-owner';
      _wm.content='JoelDroid Mods YT — Sitio protegido. No clonar sin autorización.';
      document.head.appendChild(_wm);
    })();
  }catch(_e){}

  // ── 🔥 Firebase: arranca DESPUÉS del DOM
  //    _fbListenMods y _fbListenConfig activarán onSnapshot
  //    → cualquier cambio del admin aparece en tiempo real para TODOS
  //    Se llama con setTimeout(0) para no bloquear el render inicial
  // Arrancar Firebase lo antes posible — polling cada 50ms
  // En lugar de esperar DOMContentLoaded completo
  (function _tryFirebase(){
    if(typeof firebase !== 'undefined' && firebase.auth && firebase.firestore){
      _initFirebase();
    } else {
      setTimeout(_tryFirebase, 50);
    }
  })();
  if(window.__jdAfterAds) window.__jdAfterAds(function(){ try{ _trackVisit(); }catch(e){} }); else setTimeout(function(){ try{ _trackVisit(); }catch(e){} }, 1500);

  // ── Performance: prefetch descarga.html ─────────────────────
  try{
    // Service Worker omitido (compatibilidad TrebEdit)
  }catch(e){}
});


// Fallback por si DOMContentLoaded ya disparó antes de que se registrara
// window.onload handles late init

window.onload=function(){
  if(typeof _appInited!=="undefined"&&_appInited)return;
  _appInited=true;
  initLazyLoading();loadSettings();
  if(!loadThemePreference())autoThemeDetection();
  var sl=localStorage.getItem("selectedLang")
    ||(typeof window.__JD_PRELANG!=='undefined'?window.__JD_PRELANG:null)
    ||detectBrowserLanguage();
  currentLang=sl;
  var _wlList=document.getElementById('game-list');
  var _wlCacheHit=!!(_wlList&&_wlList.querySelector('.jd-card'));
  if(!_wlCacheHit) renderGames();
  applyUIChanges();applyTranslations(sl);checkDeepLink();
  if(location.hash==='#policies') setTimeout(function(){ try{jdOpenPolicies();}catch(e){} },0);
  var cy=document.getElementById("current-year");if(cy)cy.textContent='2018\u2013'+new Date().getFullYear();
  var cyd=document.getElementById("current-year-det");if(cyd)cyd.textContent='2018\u2013'+new Date().getFullYear();
  setTimeout(function(){applyBgTheme(siteState.bgTheme||"neon");},0);
  _updateFAB();_restoreScene();setTimeout(_fillGHInputs,500);_initShareBtn();
  setTimeout(_initFirebase,0);
};

