module.exports={nombre:'Séptimo señor: aparece en la Forja, se enfurece y su victoria cuenta',async prueba(p,h){
  await h.abrir();await h.batalla({dif:'pesadilla',heroes:[['caballero',45],['mago',45],['clerigo',45],['barbaro',45]],etapa:60,tipo:'boss',opts:{lord7:true}});
  const r=await p.evaluate(()=>{const b=B.units.find(u=>u.boss);return{k:b.kind,th:B.th}});h.igual(r,{k:'sinnombre',th:'forja'},'jefe y escenario');
  const n=await p.evaluate(async()=>{const n0=enemies().length,b=B.units.find(u=>u.boss);b.hp=Math.floor(b.mhp*.4);await bossCheck();return enemies().length-n0});
  h.ok(n>0,'en su cólera llama refuerzos');
  await p.evaluate(async()=>{for(const e of enemies()){e.hp=0;await kill(e,heroes()[0])}await checkEnd()});await p.waitForTimeout(2500);
  h.ok(await p.evaluate(()=>run.won&&STATS.b_sinnombre>=1&&!!ACHD.septimo),'la victoria cuenta y da el logro');
}};
