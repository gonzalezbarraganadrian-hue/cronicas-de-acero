module.exports={nombre:'Despliegue con toques reales en la pantalla',tactil:true,async prueba(p,h){
  await h.abrir(true);
  await p.evaluate(()=>{newRun('normal');run.squad.push(makeUnit('caballero','p',3),makeUnit('mago','p',3),makeUnit('cazador','p',3));run.stage=3;run.first=false;startBattle('normal')});
  await h.fase('deploy',20000);
  const scr=(x,y)=>p.evaluate(([x,y])=>{const r=board.getBoundingClientRect();return [r.left+((x+.5)*T-B.cam.x)/VWZ()*r.width,r.top+((y+.5)*T-B.cam.y)/VHZ()*r.height]},[x,y]);
  // un hueco libre de la zona de despliegue que se vea en pantalla y no quede bajo los botones de zoom
  const info=await p.evaluate(()=>{const m=B.units.find(u=>u.kind==='mago');const zb=$('#zoomBtns')?.getBoundingClientRect?.();const r=board.getBoundingClientRect();
    const libres=[...B.dz].filter(k=>!unitAt(k%COLS,k/COLS|0)).map(k=>[k%COLS,k/COLS|0]).filter(([x,y])=>{const sx=r.left+((x+.5)*T-B.cam.x)/VWZ()*r.width,sy=r.top+((y+.5)*T-B.cam.y)/VHZ()*r.height;
      return sx>r.left+4&&sx<r.right-4&&sy>r.top+4&&sy<r.bottom-4&&!(zb&&zb.width&&sx>=zb.left-6&&sx<=zb.right+6&&sy>=zb.top-6&&sy<=zb.bottom+6)});
    return{m:[m.x,m.y],f:libres.sort((a,b)=>Math.abs(b[0]-m.x)+Math.abs(b[1]-m.y)-Math.abs(a[0]-m.x)-Math.abs(a[1]-m.y))[0]}});
  h.ok(info.f,'no hay huecos libres para recolocar');
  let [x,y]=await scr(...info.m);await p.mouse.click(x,y);await p.waitForTimeout(200);
  h.igual(await p.evaluate(()=>B.dsel&&B.dsel.kind),'mago','tocar al mago lo selecciona');
  [x,y]=await scr(...info.f);await p.mouse.click(x,y);await p.waitForTimeout(250);
  h.igual(await p.evaluate(()=>{const m=B.units.find(u=>u.kind==='mago');return[m.x,m.y]}),info.f,'el mago se recoloca donde se toca');
}};
