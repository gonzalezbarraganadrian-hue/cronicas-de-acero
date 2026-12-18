module.exports={nombre:'Registro del combate: anota golpes, contraataques, muertes y turnos solo de esta batalla',async prueba(p,h){
  await h.abrir();await h.batalla({heroes:[['caballero',20],['mago',20]],etapa:6});
  await p.evaluate(async()=>{const c=heroes()[0],e=enemies()[0];e.x=c.x+1;e.y=c.y;e.px=e.x*T;e.py=e.y*T;await attack(c,e);if(!e.dead){e.hp=1;e.eva=-999;c.atk=99;c.crit=0;await attack(c,e)}});
  await p.click('#bLog');await p.waitForTimeout(200);
  const t=await p.evaluate(()=>!$('#logModal').hidden&&$('#logBody').innerText);
  h.ok(t,'el botón 📜 debe abrir el registro');
  h.ok(/→/.test(t),'debe anotar los ataques');h.ok(/cae/.test(t),'debe anotar las muertes');h.ok(/TURNO 1/.test(t),'debe separar por turnos');
  h.ok(!/undefined|NaN/.test(t),'sin «undefined» ni «NaN»');
  await p.click('#logX');
  await h.batalla({heroes:[['caballero',20]],etapa:7});
  h.ok(await p.evaluate(()=>(B.log||[]).every(e=>!/→/.test(e.h))),'una batalla nueva empieza con el registro vacío');
}};
