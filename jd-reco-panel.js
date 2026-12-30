/* Panel: 4 juegos recomendados (siteConfig/recommended) */
(function(){
  var box=document.getElementById('jd-rp'); if(!box) return;
  var data={items:[]}, covers={}, loadError=false;
  var esc=function(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');};
  var $=function(id){return document.getElementById(id);};
  function games(){ return (typeof siteState!=='undefined'&&siteState.gamesList)||[]; }
  function draw(){
    var h='<b>⭐ Juegos recomendados</b>';
    for(var i=0;i<4;i++){
      var it=data.items[i]||{};
      h+='<fieldset>Recomendado '+(i+1)+'<label style="display:flex;gap:8px;margin-top:6px"><input type="checkbox" id="rp-s'+i+'"'+(it.show!==false?' checked':'')+'> Visible en el menú</label><select id="rp-g'+i+'"><option value="">Ninguno</option>'+games().map(function(g){return '<option value="'+esc(g.id)+'"'+(String(g.id)===it.gid?' selected':'')+'>'+esc(g.name)+'</option>';}).join('')+'</select>'+
        '<input type="url" id="rp-i'+i+'" placeholder="Portada (vacío = captura del juego)" value="'+esc(it.img)+'"></fieldset>';
    }
    box.innerHTML=h+'<button type="button" id="rp-save">Guardar recomendados</button>';
    [0,1,2,3].forEach(function(i){
      var sel=$('rp-g'+i), inp=$('rp-i'+i), prev=sel.value;
      sel.addEventListener('change',function(){
        if(prev&&inp.value.trim()) covers[prev]=inp.value.trim();
        prev=sel.value; inp.value=covers[prev]||'';
      });
    });
    $('rp-save').onclick=function(){
      var cfg=ghCfg();
      if(loadError){ showToast('⚠️ No se pudo leer lo guardado. Recarga el panel antes de guardar.'); return; }
      if(!cfg){ showToast('⚠️ Conecta GitHub en el panel (mismo token que games.json)'); return; }
      data={on:true,items:[0,1,2,3].map(function(i){return {gid:$('rp-g'+i).value,img:$('rp-i'+i).value.trim(),show:$('rp-s'+i).checked};})};
      data.items.forEach(function(x){ if(!x.gid) return; if(x.img) covers[x.gid]=x.img; else delete covers[x.gid]; });
      data.covers=covers;
      var n=data.items.filter(function(x){return x.gid&&x.show;}).length;
      fetch('https://api.github.com/gists/'+GAMES_GIST_ID,{method:'PATCH',headers:{Authorization:'token '+cfg.token,'Content-Type':'application/json'},body:JSON.stringify({files:{'reco.json':{content:JSON.stringify(data)}}})})
        .then(function(r){ if(!r.ok) throw new Error('GitHub '+r.status); showToast('✅ Guardado en GitHub: '+n+' recomendados visibles'); })
        .catch(function(e){ showToast('❌ No se guardó: '+e.message); });
    };
  }
  function ghCfg(){ var c=(typeof _ghCfg!=='undefined'&&_ghCfg)||_loadGHConfig(); return c&&c.token?c:null; }
  box.innerHTML='<b>⭐ Juegos recomendados</b><p>Cargando juegos…</p>';
  var t=setInterval(function(){
    if(!games().length) return;
    clearInterval(t);
    var cfg=ghCfg();
    fetch('https://api.github.com/gists/'+GAMES_GIST_ID,{headers:cfg?{Authorization:'token '+cfg.token}:{},cache:'no-store'})
      .then(function(r){ if(!r.ok) throw new Error('GitHub '+r.status); return r.json(); })
      .then(function(g){ var f=g.files&&g.files['reco.json']; if(f){ data=JSON.parse(f.content); return; }
        return _db.collection('siteConfig').doc('recommended').get().then(function(d){ if(d.exists) data=JSON.parse(d.data().json); }).catch(function(){}); })
      .then(function(){
        covers=data.covers||{};
        (data.items||[]).forEach(function(x){ if(x.gid&&x.img) covers[x.gid]=x.img; });
        draw();
      })
      .catch(function(e){ loadError=true; draw(); showToast('⚠️ No se pudieron leer los recomendados: '+e.message); });
  },700);
})();
