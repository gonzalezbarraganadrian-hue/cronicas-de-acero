module.exports={nombre:'Ir y atacar: no se mueve si ya alcanza; si no, busca la mejor casilla',async prueba(p,h){
  await h.abrir();await h.batalla({heroes:[['lancero',8]],etapa:8});
  const a=await p.evaluate(()=>{B.wx=null;B.rev=null;const l=heroes()[0],e=enemies()[0];for(const u of B.units)if(u!==l&&u!==e){u.x=9;u.y=0}
    for(let y=3;y<=10;y++)B.m[y][4]='g';B.m[9][4]='h';B.map=null;Object.assign(l,{x:4,y:8,px:4*T,py:8*T});Object.assign(e,{x:4,y:7,px:4*T,py:7*T});
    B.sel=l;B.reach=reach(l);const k=planTile(l,e);const c1=[k%COLS,k/COLS|0];
    Object.assign(l,{x:4,y:10,px:4*T,py:10*T});Object.assign(e,{x:4,y:5,px:4*T,py:5*T});B.m[9][4]='g';B.reach=reach(l);const k2=planTile(l,e);return{pegado:c1,lejos:[k2%COLS,k2/COLS|0]}});
  h.igual(a.pegado,[4,8],'el lancero pegado al enemigo debe quedarse donde está');
  h.igual(Math.abs(a.lejos[1]-5)+Math.abs(a.lejos[0]-4),2,'desde lejos el lancero debe colocarse a 2 casillas');
}};
