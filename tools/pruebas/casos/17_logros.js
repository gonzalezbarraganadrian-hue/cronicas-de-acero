module.exports={nombre:'Logros nuevos: eventos de región, retirada enemiga y golpe de 100',limite:120,async prueba(p,h){
  await h.abrir();
  for(const k of['tormenta','miasma','ventisca','arena','llamas','eclipse']){
    await h.batalla({heroes:[['caballero',30]],etapa:{tormenta:4,miasma:14,ventisca:24,arena:34,llamas:44,eclipse:54}[k],opts:{forceRev:k}});
    await p.evaluate(async()=>{B.fled=true;const c=heroes()[0];c.atk=300;await attack(c,enemies()[0],{noCounter:true});for(const e of enemies())e.dead=true;await checkEnd()});await p.waitForTimeout(600)}
  h.igual(await p.evaluate(()=>['tormentas','paciencia','golpazo'].map(k=>!!ACHD[k])),[true,true,true],'tormentas / paciencia / golpazo');
}};
