module.exports={nombre:'Misión del cabecilla: salida lateral alcanzable y huida en varios turnos',limite:150,async prueba(p,h){
  await h.abrir();
  for(const st of[6,24,44]){
    await h.batalla({heroes:[['caballero',30],['mago',30]],etapa:st,opts:{misNow:'cabecilla'}});
    const s=await p.evaluate(()=>{const l=misUnit('lead'),e=B.mis.exit;return{cols:COLS,x:e%COLS,y:e/COLS|0,d:exitField(e)[key(l.x,l.y)],ly:l.y}});
    h.ok(s.x===0||s.x===s.cols-1,'etapa '+st+': la salida debe estar en un borde lateral');
    h.ok(s.d<1e8,'etapa '+st+': la salida debe poder alcanzarse andando');
    h.ok(s.y>s.ly+3,'etapa '+st+': la salida debe estar bastante más abajo que el cabecilla');
    const t=await p.evaluate(async()=>{for(let i=0;i<12&&B&&B.phase!=='end';i++){for(const u of heroes()){u.hp=u.mhp;u.acted=true}if(B.mis.failed)break;await endTurn()}return{turno:B.turn,huyo:B.mis.failed}});
    h.ok(t.huyo,'etapa '+st+': si nadie lo frena, acaba escapando');h.ok(t.turno>=3,'etapa '+st+': no debe escapar antes del turno 3 (escapó en el '+t.turno+')');
  }
}};
