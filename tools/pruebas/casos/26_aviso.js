module.exports={nombre:'Avisos largos (reliquias del campamento) caben en la pantalla',async prueba(p,h){
  await h.abrir();
  await p.evaluate(()=>{newRun('normal');run.first=false;run.squad.push(makeUnit('paladin','p',7));run.relics.push('ojo');run.stage=10;show('s-shop');renderShop('camp')});
  await p.waitForTimeout(200);await p.click('[data-rel]');await p.waitForTimeout(200);
  const r=await p.evaluate(()=>{const t=$('#toast').getBoundingClientRect();return{izq:t.left,der:t.right,ancho:innerWidth,txt:$('#toast').textContent}});
  h.ok(r.izq>=0&&r.der<=r.ancho,'el aviso se sale de la pantalla '+JSON.stringify(r));h.ok(/crítico/.test(r.txt),'debe decir qué hace la reliquia');
}};
