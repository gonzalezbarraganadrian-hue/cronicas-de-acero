module.exports={nombre:'Pactos: se sellan en un evento y se cobran dos regiones después',async prueba(p,h){
  await h.abrir();
  const r=await p.evaluate(async()=>{newRun('normal');run.first=false;run.squad.push(makeUnit('caballero','p',5),makeUnit('mago','p',5));run.stage=3;run.gold=100;
    run.forceEv='El usurero del camino';let done=false;show('s-shop');mystery(()=>{done=true});const b=[...document.querySelectorAll('#evO button')][0];b.click();document.querySelector('#evO button').click();
    const g1=run.gold,P=run.pacts[0];
    // una región después: nada
    run.stage=12;run.map=null;openMap();await new Promise(r=>setTimeout(r,800));const pronto=!$('#evModal').hidden;
    // dos regiones después: viene a cobrar
    $('#evModal').hidden=true;run.stage=22;run.map=null;openMap();await new Promise(r=>setTimeout(r,800));
    return{g1,P,pronto,cobra:!$('#evModal').hidden&&$('#evTitle').textContent,done}});
  h.ok(r.g1>100&&r.P&&r.P.k==='usurero'&&r.P.due===2,'el préstamo da oro y queda apuntado');
  h.ok(!r.pronto,'no cobra antes de tiempo');h.igual(r.cobra,'El usurero viene a cobrar','dos regiones después viene a cobrar');
  const r2=await p.evaluate(()=>{run.gold=1000;showEv(PACTS.usurero.ev(run.pacts[0]),()=>{});const g=run.gold;document.querySelector('#evO button').click();return{antes:g,despues:run.gold,d:run.pacts[0].g}});
  h.igual(r2.antes-r2.despues,r2.d,'pagar la deuda descuenta lo prometido');
  // los tres pactos generan su cobro sin errores
  const r3=await p.evaluate(()=>Object.keys(PACTS).map(k=>{const E=PACTS[k].ev({k,g:300,h:run.squad[0].id});return E.o.length}));
  h.ok(r3.every(n=>n>=2),'cada cobro tiene opciones');
}};
