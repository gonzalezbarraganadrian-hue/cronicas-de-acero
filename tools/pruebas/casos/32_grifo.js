module.exports={nombre:'Grifo: vuela sobre el agua profunda (y sin montura no se puede)',async prueba(p,h){
  await h.abrir();await h.batalla({heroes:[['clerigo',6]],etapa:12});
  const r=await p.evaluate(()=>{B.wx=null;B.rev=null;const u=heroes()[0];
    // agua profunda justo delante y nada más alrededor que estorbe
    for(let y=u.y-3;y<=u.y;y++)for(let x=0;x<COLS;x++)if(!(x===u.x&&y===u.y))B.m[y][x]='g';
    B.m[u.y-1][u.x]='w';B.m[u.y-2][u.x]='w';
    for(const e of enemies())if(Math.abs(e.y-u.y)<5){e.dead=true}
    const pie=reach(u).has(key(u.x,u.y-1));u.gear=u.gear||{};u.gear.montura='m_grifo';u.unhorsed=false;
    const R=reach(u);return{pie,vuela:R.has(key(u.x,u.y-1))&&R.has(key(u.x,u.y-2)),muro:(()=>{B.m[u.y-1][u.x]='x';return reach(u).has(key(u.x,u.y-1))})()}});
  h.ok(!r.pie,'a pie no se pisa el agua profunda');h.ok(r.vuela,'con el grifo se cruza y se posa en el agua profunda');h.ok(!r.muro,'los muros siguen cerrando el paso');
}};
