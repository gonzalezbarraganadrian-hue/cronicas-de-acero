module.exports={nombre:'Bestias salvajes: aparecen, se atacan y se doman',async prueba(p,h){
  await h.abrir();let w=null;
  // los eventos de región y las misiones tienen prioridad sobre la bestia: se repite hasta que salga un combate normal
  for(let i=0;i<8&&!w;i++){await h.batalla({heroes:[['caballero',20],['cazador',20]],etapa:45,opts:{forceWild:true}});
    w=await p.evaluate(()=>{const w=wildUnit();return w&&{k:w.wild,team:w.team}})}
  h.ok(w&&w.team==='n','debe aparecer una bestia neutral');
  const r=await p.evaluate(async()=>{const w=wildUnit(),c=heroes().find(u=>u.kind==='caballero');const sp=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[w.x+dx,w.y+dy]).find(([x,y])=>inb(x,y)&&!unitAt(x,y)&&terrAt(x,y).cost<99);
    Object.assign(c,{x:sp[0],y:sp[1],px:sp[0]*T,py:sp[1]*T,acted:false});onTap(c.x,c.y);onTap(c.x,c.y);await new Promise(r=>setTimeout(r,200));
    const boton=!!$('#aTame');const n0=enemies().length;const R=Math.random;Math.random=()=>0.01;await tameTry(c,w);Math.random=R;
    return{boton,domada:arsenal().includes(w.wild),viva:!w.dead||w.tamed,noEsEnemigo:enemies().length===n0}});
  h.ok(r.boton,'debe salir el botón 🐾 Domar junto a la bestia');h.ok(r.domada,'domarla debe dar la montura');h.ok(r.noEsEnemigo,'la bestia no cuenta como enemigo');
}};
