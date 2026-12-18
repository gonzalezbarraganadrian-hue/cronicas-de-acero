module.exports={nombre:'Retos diario y semanal: cada uno con su regla, y las reglas nuevas funcionan',async prueba(p,h){
  await h.abrir();
  const r=await p.evaluate(()=>{NEW_MODE='daily';newRun('normal');const d=run.wrule;NEW_MODE='weekly';newRun('normal');const w=run.wrule;NEW_MODE='campaign';newRun('normal');return{d,w,c:run.wrule,ok:!!ruleOf(d)}});
  h.ok(r.ok,'el diario tiene regla ('+r.d+')');h.ok(r.w,'el semanal tiene regla');h.igual(r.c,null,'la campaña no tiene regla');
  // sin pociones
  const sp=await p.evaluate(()=>{newRun('normal');run.wrule='sinpociones';run.squad.push(makeUnit('caballero','p',3));inv().pocion=3;show('s-shop');renderShop('merchant');return{n:Object.keys(inv()).length,txt:$('#s-shop').innerText.includes('Sin pociones')}});
  h.igual(sp,{n:0,txt:true},'sin pociones: mochila vacía y el mercader lo dice');
  // lobo solitario
  const lb=await p.evaluate(()=>{newRun('normal');run.wrule='lobo';run.gold=5000;show('s-shop');renderShop('start');const cs=()=>[...document.querySelectorAll('#cards .card')].filter(c=>!c.classList.contains('off'));
    cs()[0].click();const n1=run.squad.length,l=run.squad[0].lvl;return{n1,l,libres:cs().length}});
  h.igual(lb,{n1:1,l:10,libres:0},'lobo solitario: un héroe de nivel 10 y nada más al empezar');
  // acero y nada más
  const cu=await p.evaluate(()=>{newRun('normal');run.wrule='cuerpo';run.stage=8;rollOffers();return run.offers.every(o=>CLASSES[o.kind].rng[1]===1)});
  h.ok(cu,'acero y nada más: solo cuerpo a cuerpo en la taberna');
  // gigantes
  await h.batalla({heroes:[['caballero',8]],etapa:6,opts:{wrule:'gigantes'}});
  const gi=await p.evaluate(()=>{const e=enemies().find(u=>!u.obj&&!u.boss);const b=makeUnit(e.kind,'e',e.lvl);return e.mhp/b.mhp});
  h.ok(gi>1.2,'gigantes: más vida ('+gi.toFixed(2)+')');
}};
