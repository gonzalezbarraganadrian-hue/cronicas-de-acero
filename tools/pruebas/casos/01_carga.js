module.exports={nombre:'El juego carga y la portada responde',async prueba(p,h){
  await h.abrir(true);
  h.ok(await p.evaluate(()=>!$('#s-title').hidden),'no se ve la portada');
  await p.click('#bNew');await p.waitForTimeout(300);
  h.ok(await p.evaluate(()=>{const m=$('#dfMode').closest('.modal');return !!m&&!m.hidden}),'«Nueva partida» no abre la elección de dificultad');
  const modos=await p.$$eval('#dfMode button',bs=>bs.map(b=>b.dataset.m));
  h.igual(modos.sort(),['campaign','daily','endless','short','weekly'],'modos de juego');
}};
