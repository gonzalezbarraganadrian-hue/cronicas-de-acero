module.exports={nombre:'Monturas: tratante ambulante, mercader sin monturas, nombre y veteranía',limite:120,async prueba(p,h){
  await h.abrir();
  const r=await p.evaluate(()=>{newRun('normal');run.squad.push(makeUnit('caballero','p',5));let n=0;for(let i=0;i<120;i++){run.stage=10*(i%6);if(Object.values(genRegion().nodes).some(x=>x.type==='nomad'))n++}
    run.stage=12;stockMerchant();return{tratante:n/120,mstock:(run.mstock||[]).length,salvajes:Object.keys(GEAR).filter(k=>GEAR[k].wild)}});
  h.ok(r.tratante>.3&&r.tratante<.8,'el tratante sale en torno a la mitad de las regiones ('+r.tratante+')');
  h.igual(r.mstock,0,'el mercader normal no vende monturas');
  h.ok(r.salvajes.includes('m_playa')&&r.salvajes.includes('m_salam'),'hay monturas que solo se consiguen domándolas');
  const c=await p.evaluate(()=>{run.stage=12;run.gold=2000;run.map=genRegion();const n=Object.values(run.map.nodes).find(x=>x.type!=='boss');n.type='nomad';travel(n);return run.gold});
  await p.waitForTimeout(500);await p.evaluate(()=>[...document.querySelectorAll('#evO button')][0].click());await p.waitForTimeout(300);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#evO button')][0];b&&b.click()});await p.waitForTimeout(500);
  h.ok(await p.evaluate(()=>arsenal().some(k=>GEAR[k].s==='montura')),'comprar al tratante deja la montura en el arsenal');
  // nombre a los 4 combates, +1 ATQ a los 10
  await p.evaluate(()=>{B=null;newRun('normal');const u=makeUnit('caballero','p',20);run.squad.push(u,makeUnit('mago','p',8));arsenal().push('m_caballo');equip(u,'m_caballo')});
  for(let i=0;i<10;i++){await p.evaluate(i=>{run.stage=3+i;ANIM_ON=false;startBattle('normal')},i);await h.fase();await p.evaluate(async()=>{for(const e of enemies())e.dead=true;await checkEnd()});await p.waitForTimeout(700)}
  const m=await p.evaluate(()=>{const u=run.squad[0];return{n:u.mrec&&u.mrec.n,nombre:mName(u),bond:mBond(u)}});
  h.ok(m.n>=10&&m.bond>=10,'tras 10 combates la montura es veterana ('+m.n+')');h.ok(!!m.nombre,'la montura tiene nombre');
}};
