module.exports={nombre:'Cetrero: se desbloquea domando, el halcón marca presa y evoluciona',async prueba(p,h){
  await h.abrir();
  h.igual(await p.evaluate(()=>{newRun('normal');const a=!!UNL.cetrero;statAdd('tamed');const b=!!UNL.cetrero;statAdd('tamed');return[a,b,!!UNL.cetrero]}),[false,false,true],'se desbloquea a la segunda bestia domada');
  await h.batalla({heroes:[['cetrero',10],['caballero',10]],etapa:6});
  const r=await p.evaluate(async()=>{const c=heroes().find(u=>u.kind==='cetrero'),cab=heroes().find(u=>u.kind==='caballero'),e=enemies()[0];
    for(const u of B.units)if(u!==c&&u!==e&&u!==cab){u.x=-9;u.y=-9}Object.assign(e,{x:c.x,y:c.y-3,hp:999,mhp:999});e.px=e.x*T;e.py=e.y*T;
    const f0=forecast(cab,e);await ABIL.halcon.run(c,e);const f1=forecast(cab,e);
    const t=makeUnit('cetrero','p',30);run.gold=9999;evolve(t);run.gold=9999;evolve(t);
    return{antes:[f0.dmg,f0.hit],despues:[f1.dmg,f1.hit],marca:e.mark===B.turn,doma:[tameChance({hp:10,mhp:10},c),tameChance({hp:10,mhp:10},cab)],evo:[t.cls,t.abil,t.abil2]}});
  h.ok(r.marca,'el halcón marca al enemigo');h.ok(r.despues[0]>r.antes[0],'la presa recibe más daño');h.ok(r.despues[1]>=Math.min(100,r.antes[1]+15),'la presa es más fácil de acertar');
  h.igual(r.doma[0]-r.doma[1],25,'Cetrería: +25% para domar');h.igual([r.evo[0].replace('Señora','Señor'),r.evo[1],r.evo[2]],['Señor de las aves','halcon2','bandada'],'evoluciones');
}};
