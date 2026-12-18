module.exports={nombre:'Jefes con variantes y señores que recuerdan a quien mataron',limite:200,async prueba(p,h){
  await h.abrir();
  const FOES_N=await p.evaluate(()=>Object.fromEntries(Object.keys(FOES).map(k=>[k,FOES[k].name])));
  const et={jefe:10,reylagarto:20,reina:30,faraon:40,capitan:50,demonio:60};
  for(const[k,st]of Object.entries(et))for(let v=0;v<3;v++){
    await h.batalla({heroes:[['caballero',st],['mago',st],['clerigo',st]],etapa:st,tipo:'boss',opts:{bvar:{[k]:v}}});
    const r=await p.evaluate(async()=>{const b=B.units.find(u=>u.boss);const n0=enemies().length,a0=b.atk;b.hp=Math.floor(b.mhp*.45);await bossCheck();return{k:b.kind,bvar:b.bvar||null,name:b.name,ph2:!!b.ph2,n:enemies().length-n0,info:unitBlock(b)}});
    h.igual(r.k,k,'jefe de la etapa '+st);h.ok(r.ph2,k+' v'+v+': la cólera debe dispararse');
    if(v)h.ok(r.bvar&&r.name!==FOES_N[k]&&/👑/.test(r.info),k+' v'+v+': variante con nombre y descripción ('+r.name+')');else h.ok(!r.bvar,'la variante 0 es la clásica')}
  // rencor
  await p.evaluate(()=>{SAGA.gr={jefe:2}});
  await h.batalla({heroes:[['caballero',10]],etapa:10,tipo:'boss',opts:{bvar:{jefe:0}}});
  const r=await p.evaluate(()=>{const b=B.units.find(u=>u.boss);return{g:b.grudge,mhp:b.mhp}});
  h.igual(r.g,2,'el Señor de la Guerra recuerda a dos compañías');
  await p.evaluate(()=>{SAGA.gr={}});
}};
