module.exports={nombre:'Mapa de región: campaña y partida corta',async prueba(p,h){
  await h.abrir();
  const r=await p.evaluate(()=>{const out={};
    NEW_MODE='campaign';newRun('normal');run.squad.push(makeUnit('caballero','p',3));let M=genRegion();out.camp=[M.R,rowSt(M,0),rowSt(M,M.R-1),rowSt(M,M.R)];
    let tab=0;for(let i=0;i<30;i++){M=genRegion();if(Object.values(M.nodes).some(n=>n.type==='tavern'))tab++}out.tab=tab;
    NEW_MODE='short';newRun('normal');run.squad.push(makeUnit('caballero','p',3));M=genRegion();out.short=[M.R,M.step,rowSt(M,0),rowSt(M,1),rowSt(M,M.R)];
    run.stage=10;M=genRegion();out.short2=[rowSt(M,0),rowSt(M,M.R)];NEW_MODE='campaign';return out});
  h.igual(r.camp,[9,1,9,10],'campaña: filas y etapas');
  h.igual(r.short,[5,2,1,3,10],'partida corta: filas, paso y etapas');
  h.igual(r.short2,[11,20],'partida corta, región 2');
  h.ok(r.tab===30,'alguna región salió sin taberna ('+r.tab+'/30)');
}};
