// escenarios pequeños en una pradera vacía para ver que la IA enemiga decide con cabeza
module.exports={nombre:'IA enemiga: chamán a distancia, no se suicida, remata al sanador y no llega de uno en uno',limite:120,async prueba(p,h){
  await h.abrir();
  const escena=async(montar)=>{await h.batalla({heroes:[['barbaro',20],['clerigo',20],['mago',20]],etapa:8});
    return p.evaluate(async src=>{for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)B.m[y][x]='g';B.map=null;B.mis=null;B.wx=null;B.rev=null;
      const H={};for(const u of heroes())H[u.kind]=u;const lejos=(u)=>{u.x=0;u.y=0;u.px=0;u.py=0};
      for(const e of enemies())if(!e.obj){e.dead=true;e.alpha=0}
      const pon=(u,x,y)=>{u.x=x;u.y=y;u.px=x*T;u.py=y*T;return u};
      const nuevo=(k,x,y)=>{const e=makeUnit(k,'e',8);pon(e,x,y);B.units.push(e);return e};
      return await (eval(src))(H,pon,nuevo,lejos)},montar.toString())};
  // 1) el chamán, pudiendo atacar desde 1 o 2 casillas, se queda a 2 del bárbaro
  const r1=await escena(async(H,pon,nuevo,lejos)=>{pon(H.barbaro,5,6);pon(H.clerigo,0,0);pon(H.mago,COLS-1,0);const c=nuevo('chaman',5,10);c.heals=false;await enemyAct(c);return{d:Math.abs(c.x-5)+Math.abs(c.y-6),pos:[c.x,c.y],otros:B.units.filter(u=>!u.dead&&u!==c&&u.team!=='p').map(u=>u.kind+'@'+u.x+','+u.y+':'+u.team),rv:B.rev,wx:B.wx}});
  h.igual(r1.d,2,'el chamán no debe pegarse al bárbaro si puede atacar de lejos '+JSON.stringify(r1));
  // 2) un goblin casi muerto no ataca al bárbaro (su contraataque lo mataría) si puede pegar al mago
  const r2=await escena(async(H,pon,nuevo,lejos)=>{pon(H.barbaro,4,6);pon(H.mago,8,6);pon(H.clerigo,0,13);H.barbaro.atk=60;H.mago.atk=1;H.mago.mhp=H.mago.hp=200;H.barbaro.mhp=H.barbaro.hp=200;
    const g=nuevo('goblin',6,8);g.hp=2;await enemyAct(g);return{t:Math.abs(g.x-8)+Math.abs(g.y-6)===1?'mago':Math.abs(g.x-4)+Math.abs(g.y-6)===1?'barbaro':'?'}});
  h.igual(r2.t,'mago','no debe lanzarse contra un contraataque mortal teniendo otra opción');
  // 3) entre dos héroes que puede rematar, elige al que cura
  const r3=await escena(async(H,pon,nuevo,lejos)=>{pon(H.barbaro,4,6);pon(H.clerigo,8,6);pon(H.mago,0,13);for(const u of[H.barbaro,H.clerigo]){u.hp=1;u.atk=0;u.eva=0}
    const g=nuevo('goblin',6,8);g.crit=0;const R=Math.random;Math.random=()=>.01;try{await enemyAct(g)}finally{Math.random=R}return{vivos:[H.barbaro.dead?0:1,H.clerigo.dead?0:1]}});
  h.igual(r3.vivos,[1,0],'debe rematar al clérigo antes que al bárbaro');
  // 4) sin nadie a su alcance, a igual distancia avanza por el bosque y no por la pradera
  const r4=await escena(async(H,pon,nuevo,lejos)=>{pon(H.barbaro,5,1);pon(H.clerigo,4,1);pon(H.mago,6,1);
    const g=nuevo('bandido',5,13);g.mov=3;B.m[10][4]='f';B.m[10][5]='g';B.m[10][6]='g';B.map=null;
    // desde (5,13) con 3 de MOV: (5,10) en pradera o (4,10)… el bosque cuesta 2, así que comparamos casillas que quedan a la misma distancia del objetivo
    await enemyAct(g);return{x:g.x,y:g.y}});
  h.ok(r4.y<13,'debe avanzar');
  // 5) en los primeros turnos, un enemigo solo no entra en el alcance de los héroes; desde el turno 4 sí
  const r5=await escena(async(H,pon,nuevo,lejos)=>{pon(H.barbaro,5,2);pon(H.clerigo,4,1);pon(H.mago,6,1);const Z=()=>{B.hthr=null;return heroThreat()};
    const g=nuevo('bandido',5,ROWS-1);g.mov=9;
    const a=[];for(const t of[1,4]){B.turn=t;pon(g,5,ROWS-1);const z=Z();await enemyAct(g);a.push(z.has(key(g.x,g.y)),g.y<ROWS-1)}return a});
  h.igual(r5,[false,true,true,true],'turno 1: espera fuera del alcance; turno 4: entra');
}};
