/* Panel: juegos recomendados del menú principal (siteConfig/recommended) */
(function(){
  var box=document.getElementById('jd-rp'); if(!box) return;
  var data={on:false,items:[]}, loaded=false;
  var esc=function(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');};
  function games(){ return (typeof siteState!=='undefined'&&siteState.gamesList)||[]; }
  function draw(){
    var h='<b>⭐ Juegos recomendados</b><label style="display:flex;gap:8px;margin-top:10px"><input type="checkbox" id="rp-on"'+(data.on?' checked':'')+'> Mostrar en el menú principal</label>';
    for(var i=0;i<3;i++){
      var it=data.items[i]||{};
      h+='<fieldset>Recomendado '+(i+1)+'<select id="rp-g'+i+'"><option value="">Ninguno</option>'+games().map(function(g){return '<option value="'+esc(g.id)+'"'+(String(g.id)===it.gid?' selected':'')+'>'+esc(g.name)+'</option>';}).join('')+'</select>'+
        '<input type="url" id="rp-i'+i+'" placeholder="URL de la imagen grande" value="'+esc(it.img)+'">'+
        '<input type="url" id="rp-c'+i+'" placeholder="URL de icono (opcional)" value="'+esc(it.icon)+'"></fieldset>';
    }
    box.innerHTML=h+'<button type="button" id="rp-save">Guardar recomendados</button>';
    document.getElementById('rp-save').onclick=save;
  }
  function val(id){ return document.getElementById(id).value.trim(); }
  function save(){
    if(!_db||!_isAdmin()){ showToast('🔒 Inicia sesión como admin'); return; }
    var items=[0,1,2].map(function(i){return {gid:val('rp-g'+i),img:val('rp-i'+i),icon:val('rp-c'+i)};}).filter(function(x){return x.gid;});
    data={on:document.getElementById('rp-on').checked,items:items};
    _db.collection('siteConfig').doc('recommended').set({json:JSON.stringify(data)})
      .then(function(){ showToast('✅ Recomendados guardados'); })
      .catch(function(e){ showToast('❌ No se guardó: '+(e&&e.code)); });
  }
  var t=setInterval(function(){
    if(typeof _db==='undefined'||!_db||!games().length) return;
    clearInterval(t);
    _db.collection('siteConfig').doc('recommended').get().then(function(d){ if(d.exists) data=JSON.parse(d.data().json); loaded=true; draw(); })
      .catch(function(){ draw(); });
  },700);
  box.innerHTML='<b>⭐ Juegos recomendados</b><p>Cargando juegos…</p>';
})();
