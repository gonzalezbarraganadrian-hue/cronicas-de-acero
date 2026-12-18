module.exports={nombre:'Las cinco misiones arrancan y avanzan turnos sin errores',limite:150,async prueba(p,h){
  await h.abrir();
  for(const t of['defensa','rescate','cabecilla','totems','escolta']){
    await h.batalla({heroes:[['caballero',9],['mago',9],['clerigo',9],['cazador',9]],etapa:6,opts:{misNow:t}});
    h.igual(await p.evaluate(()=>B.mis&&B.mis.t),t,'la misión '+t+' debe activarse');
    h.ok(await p.evaluate(()=>$('#panel').innerText.length>20),t+': el panel explica el objetivo');
    await p.evaluate(async()=>{for(let i=0;i<4&&B&&B.phase==='player';i++){for(const u of heroes()){u.hp=u.mhp}const c=B.units.find(u=>u.kind==='carreta');if(c)c.hp=c.mhp;await endTurn()}});
  }
}};
