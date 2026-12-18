module.exports={nombre:'Guía: todas las pestañas se abren sin errores ni «undefined»',async prueba(p,h){
  await h.abrir();await p.evaluate(()=>openGuide('reglas'));await p.waitForTimeout(300);
  const tabs=await p.$$eval('.tabs button',bs=>bs.length);h.ok(tabs>=7,'faltan pestañas en la guía');
  for(let i=0;i<tabs;i++){await p.evaluate(i=>document.querySelectorAll('.tabs button')[i].click(),i);await p.waitForTimeout(150);
    const t=await p.evaluate(()=>document.querySelector('#guide').innerText);const n=await p.evaluate(i=>document.querySelectorAll('.tabs button')[i].textContent,i);
    h.ok(!/undefined|NaN|\[object/.test(t),'la pestaña «'+n+'» muestra texto roto');h.ok(t.length>300,'la pestaña «'+n+'» está casi vacía')}
}};
