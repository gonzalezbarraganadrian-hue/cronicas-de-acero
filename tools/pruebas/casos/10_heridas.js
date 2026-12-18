module.exports={nombre:'Heridas en Fácil: la primera caída solo hiere; en Normal se muere',async prueba(p,h){
  await h.abrir();await h.batalla({dif:'facil',heroes:[['caballero',20],['mago',5]],etapa:3});
  const r1=await p.evaluate(async()=>{const m=B.units.find(u=>u.kind==='mago');await kill(m,enemies()[0]);return{herido:m.wound,sigue:run.squad.includes(m),caidos:run.fallen.length}});
  h.ok(r1.herido&&r1.sigue&&r1.caidos===0,'en Fácil la primera caída deja al héroe herido en la compañía');
  await p.evaluate(async()=>{for(const e of enemies())e.dead=true;await checkEnd()});await p.waitForTimeout(1200);
  h.ok(await p.evaluate(()=>{const m=run.squad.find(u=>u.kind==='mago');return !m.dead&&m.hp>0}),'tras ganar, el herido vuelve');
  await p.evaluate(()=>{run.stage=4;startBattle('normal')});await h.fase();
  h.ok(await p.evaluate(async()=>{const m=B.units.find(u=>u.kind==='mago');await kill(m,enemies()[0]);return run.fallen.length===1&&!run.squad.includes(m)}),'herido que vuelve a caer, muere');
  await h.batalla({heroes:[['caballero',20],['mago',5]],etapa:3});
  h.igual(await p.evaluate(async()=>{const m=B.units.find(u=>u.kind==='mago');await kill(m,enemies()[0]);return run.fallen.length}),1,'en Normal el héroe muere a la primera');
}};
