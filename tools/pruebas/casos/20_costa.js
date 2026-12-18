module.exports={nombre:'La Costa: región 5, marea y jefe Capitán',async prueba(p,h){
  await h.abrir();
  h.igual(await p.evaluate(()=>[REGIONS.join(','),biomeOf(45),biomeOf(55)]),['pradera,cienaga,tundra,desierto,costa,volcan','costa','volcan'],'orden de regiones');
  await h.batalla({heroes:[['caballero',22],['mago',22]],etapa:44});
  h.igual(await p.evaluate(()=>B.biome),'costa','bioma');
  await h.batalla({heroes:[['caballero',22],['mago',22]],etapa:50,tipo:'boss'});
  h.igual(await p.evaluate(()=>B.units.find(u=>u.boss).kind),'capitan','jefe de la Costa');
}};
