/* Panel: 4 juegos recomendados (siteConfig/recommended) */
(function(){
  var box=document.getElementById('jd-rp'); if(!box) return;
  var data={items:[]};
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
    $('rp-save').onclick=function(){
      if(!_db||!_isAdmin()){ showToast('🔒 Inicia sesión como admin'); return; }
      data={on:true,items:[0,1,2,3].map(function(i){return {gid:$('rp-g'+i).value,img:$('rp-i'+i).value.trim(),show:$('rp-s'+i).checked};})};
      _db.collection('siteConfig').doc('recommended').set({json:JSON.stringify(data)})
        .then(function(){ showToast('✅ Recomendados guardados'); })
        .catch(function(e){ showToast('❌ No se guardó: '+(e&&e.code)); });
    };
  }
  box.innerHTML='<b>⭐ Juegos recomendados</b><p>Cargando juegos…</p>';
  var t=setInterval(function(){
    if(typeof _db==='undefined'||!_db||!games().length) return;
    clearInterval(t);
    _db.collection('siteConfig').doc('recommended').get().then(function(d){ if(d.exists) data=JSON.parse(d.data().json); draw(); }).catch(draw);
  },700);
})();
