module.exports={nombre:'Contra el atasco: el enemigo flaquea en el turno 15 y se retira en el 20',limite:150,async prueba(p,h){
  await h.abrir();await h.batalla({heroes:[['caballero',30]],etapa:8});
  await p.evaluate(()=>{const c=heroes()[0];c.mhp=c.hp=99999;c.def=999;c.atk=0;c.crit=0});
  let dem=false,fin=null;
  for(let t=0;t<26;t++){const st=await p.evaluate(()=>B?{t:B.turn,ph:B.phase,dem:!!B.demor}:null);if(!st||st.ph==='end'){fin=st;break}if(st.dem)dem=true;
    await p.evaluate(()=>{for(const u of players())u.acted=true;B.phase='player';endTurn()});
    for(let i=0;i<300;i++){await p.waitForTimeout(50);const ph=await p.evaluate(()=>B?B.phase:'no');if(ph==='player'||ph==='end'||ph==='no')break}}
  h.ok(dem,'en el turno 15 el enemigo debe flaquear');
  h.ok(await p.evaluate(()=>!B||B.phase==='end'||enemies().length===0),'en el turno 20 el combate debe terminar');
}};
