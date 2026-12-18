module.exports={nombre:'Derrota: resumen y botones Nueva partida / Menú principal',async prueba(p,h){
  await h.abrir();await h.batalla({heroes:[['caballero',9],['mago',7]],etapa:12});
  await p.evaluate(async()=>{for(const u of heroes()){u.hp=1;await kill(u,enemies()[0])}await checkEnd()});await p.waitForTimeout(1800);
  await p.evaluate(()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true));
  h.ok(await p.evaluate(()=>!$('#s-over').hidden),'debe verse la pantalla de derrota');
  h.ok(await p.evaluate(()=>document.querySelectorAll('.sumc').length>=2),'el resumen debe mostrar a los héroes');
  await p.click('#bOverTitle');await p.waitForTimeout(300);
  h.ok(await p.evaluate(()=>!$('#s-title').hidden),'«Menú principal» lleva a la portada');
}};
