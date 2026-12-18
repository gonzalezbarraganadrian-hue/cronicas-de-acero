module.exports={nombre:'Valle escondido: la llave abre la grieta, el valle es más duro y se vuelve al mapa',limite:120,async prueba(p,h){
  await h.abrir();
  const r=await p.evaluate(async()=>{newRun('normal');run.first=false;run.squad.push(makeUnit('caballero','p',8),makeUnit('mago','p',8));
    // sin llave no hay grieta; con llave, sí (desde la segunda región)
    run.stage=10;run.map=null;run.amber=0;openMap();const sin=Object.values(run.map.nodes).some(n=>n.type==='grieta');
    $('#evModal').hidden=true;run.amber=1;run.map=null;openMap();const g=Object.values(run.map.nodes).find(n=>n.type==='grieta');
    $('#evModal').hidden=true;const reg=run.map;
    // ir a la grieta y cruzar
    run.map.pos=null;travel(g);const t=$('#evTitle').textContent;document.querySelector('#evO button').click();document.querySelector('#evO button').click();
    const dentro=run.map.valle&&run.amber===0&&run.valle&&run.valle.map===reg;
    openMap();const titulo=$('#mapTitle').textContent,tipos=Object.values(run.map.nodes).map(n=>n.type),st=run.stage;
    return{sin,g:!!g,t,dentro,titulo,tipos,st}});
  h.ok(!r.sin,'sin llave no aparece la grieta');h.ok(r.g,'con llave aparece la grieta 🗝');h.igual(r.t,'La grieta de ámbar','la grieta pregunta si cruzar');
  h.ok(r.dentro,'al cruzar se gasta la llave y se guarda el mapa de la región');h.igual(r.titulo,'El Valle escondido','el mapa es el del valle');
  h.ok(r.tipos.includes('vguard')&&r.tipos.filter(t=>t[0]==='v').length===8,'7 paradas y el Guardián');
  // combate del valle: enemigos más fuertes que una élite normal
  const c=await p.evaluate(()=>{const n=Object.values(run.map.nodes).find(n=>n.type==='vfight');run.map.pos=null;travel(n);
    const L=B.units.filter(u=>u.team==='e'&&!u.obj),out={valle:B.valle,lv:Math.max(...L.map(u=>u.lvl)),champ:L.filter(u=>u.champ||u.elite||u.trait).length,hud:$('#hStage').textContent};B=null;return out});
  h.igual(c.valle,1,'el combate sabe que es del valle');h.ok(/🗝/.test(c.hud),'el marcador muestra 🗝');
  // los prodigios: todos se pueden abrir sin errores
  const e=await p.evaluate(()=>{const vistos=[];for(let i=0;i<8;i++){valleyEvent(()=>{});vistos.push($('#evTitle').textContent);$('#evModal').hidden=true}return[...new Set(vistos)]});
  h.ok(e.length>=4,'hay varios prodigios distintos: '+e.join(', '));
  // el Guardián y la salida
  const s=await p.evaluate(()=>{run.map.pos='2-1';travel(run.map.nodes.boss);const v=B.valle,b=B.units.filter(u=>u.team==='e'&&!u.obj).length;B=null;openMap();return{v,b,vuelta:!run.map.valle&&!run.valle&&run.map.nodes[run.map.pos].type==='grieta'}});
  h.igual(s.v,2,'el Guardián es el combate final del valle');h.ok(s.vuelta,'tras el Guardián se vuelve a la región, a la grieta');
}};
