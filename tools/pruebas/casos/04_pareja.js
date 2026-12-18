module.exports={nombre:'Ataques en pareja: solo compañeros de armas pegados al atacante',async prueba(p,h){
  await h.abrir();await h.batalla({heroes:[['caballero',20],['lancero',20]]});
  const r=await p.evaluate(async()=>{const res={};
    for(const cas of['ajeno','otro lado','diagonal']){let j=0;
      for(let i=0;i<30;i++){const[a,m]=heroes(),e=enemies()[0];for(const u of B.units)if(u!==a&&u!==m&&u!==e){u.x=-9;u.y=-9}
        Object.assign(a,{x:4,y:8,acted:false});Object.assign(e,{x:4,y:7,hp:999,mhp:999,dead:false});
        if(cas==='ajeno'){a.bond=m.bond=null;Object.assign(m,{x:5,y:7})}else{a.bond=m.id;m.bond=a.id;Object.assign(m,cas==='otro lado'?{x:4,y:6}:{x:5,y:7})}
        for(const u of[a,m,e]){u.px=u.x*T;u.py=u.y*T}a.hp=a.mhp;m.hp=m.mhp;B.joints=0;await attack(a,e);j+=B.joints||0}
      res[cas]=j}return res});
  h.igual(r.ajeno,0,'un aliado que no es compañero de armas no debe sumarse');
  h.igual(r['otro lado'],0,'el compañero al otro lado del enemigo no debe sumarse');
  h.ok(r.diagonal>=8&&r.diagonal<=28,'el compañero en diagonal debería sumarse a menudo (salió '+r.diagonal+'/30)');
}};
