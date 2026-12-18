module.exports={nombre:'Escena de cerca: el golpe del compañero se ve y la vida mostrada es la real',async prueba(p,h){
  await h.abrir();
  let visto=0;
  for(let i=0;i<10&&visto<2;i++){
    await h.batalla({heroes:[['clerigo',14],['bardo',14]],etapa:14,anim:true});
    const r=await p.evaluate(async()=>{const[a,m]=heroes(),e=enemies()[0];for(const u of B.units)if(u!==a&&u!==m&&u!==e){u.x=-9;u.y=-9}
      Object.assign(a,{x:4,y:8});Object.assign(e,{x:4,y:7});Object.assign(m,{x:5,y:7});for(const u of[a,m,e]){u.px=u.x*T;u.py=u.y*T}
      a.bond=m.id;m.bond=a.id;SC.speed=4;let ult=null,actores=new Set();let on=true;(function f(){if(!on)return;if(SC.on&&SC.L){ult=Math.round(SC.L.hpShow);actores.add(SC.R.u.name)}requestAnimationFrame(f)})();
      await attack(a,e);on=false;return{j:B.joints||0,ult,hp:e.dead?0:e.hp,actores:actores.size}});
    if(r.j){visto++;h.igual(r.ult,r.hp,'la escena debe acabar mostrando la vida real del enemigo');h.ok(r.actores>=2,'el compañero debe entrar en la escena')}
  }
  h.ok(visto>=1,'no salió ningún ataque en pareja en 10 intentos');
}};
