module.exports={nombre:'Gráficos: el modo ahorro baja la resolución y el menú lo cambia',async prueba(p,h){
  await h.abrir();await h.batalla({heroes:[['caballero',10]],etapa:24});
  const a=await p.evaluate(()=>{PERF.mode='alto';fitBoard();const k1=K;PERF.mode='ahorro';fitBoard();const k2=K;PERF.mode='auto';PERF.slow=false;fitBoard();return[k1,k2]});
  h.ok(a[1]<=a[0],'en ahorro la resolución no puede ser mayor');
  const modos=[];for(let i=0;i<3;i++){await p.evaluate(()=>$('#mGfx').click());modos.push(await p.evaluate(()=>PERF.mode))}
  h.igual(modos,['alto','ahorro','auto'],'el botón Gráficos recorre los tres modos');
}};
