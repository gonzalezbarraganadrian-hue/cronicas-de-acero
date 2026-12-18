// Ayudas para las pruebas: abrir el juego, empezar combates y comprobar resultados.
const path=require('path');
function ok(cond,msg){if(!cond)throw new Error(msg)}
function igual(a,b,msg){if(JSON.stringify(a)!==JSON.stringify(b))throw new Error(`${msg}: se esperaba ${JSON.stringify(b)} y salió ${JSON.stringify(a)}`)}
function crear(p,dir){
  const h={ok,igual,
    // abre el juego limpio (sin partidas guardadas y sin consejos); historia=true carga las escenas
    async abrir(historia=false){await p.goto('file://'+path.join(dir,historia?'story.html':'game.html'));
      await p.evaluate(()=>{localStorage.clear();localStorage.setItem('cda_tipon','off')});await p.reload();await p.waitForTimeout(500)},
    // espera a que el combate llegue a una fase (player, deploy…)
    async fase(f='player',ms=15000){const t=Date.now();while(Date.now()-t<ms){if(await p.evaluate(f=>typeof B!=='undefined'&&B&&B.phase===f,f))return;
        // las notas de eventos (tormenta, misión…) esperan a que el jugador las cierre
        await p.evaluate(()=>{const m=document.querySelector('#tipModal');if(m&&!m.hidden)document.querySelector('#tipOk').click()});await p.waitForTimeout(100)}const st=await p.evaluate(()=>({fase:typeof B!=='undefined'&&B&&B.phase,modales:[...document.querySelectorAll('.modal')].filter(m=>!m.hidden).map(m=>m.id),pantalla:[...document.querySelectorAll('.screen')].filter(s=>!s.hidden).map(s=>s.id)}));throw new Error('el combate no llegó a la fase «'+f+'» '+JSON.stringify(st))},
    // nueva partida con héroes [[clase,nivel],…] en la etapa dada; opts se copia en run (forceRev, misNow…)
    async batalla({dif='normal',heroes=[['caballero',10]],etapa=4,tipo='normal',opts={},anim=false}={}){
      await p.evaluate(({dif,heroes,etapa,tipo,opts,anim})=>{ANIM_ON=anim;SPD=8;B=null;newRun(dif);for(const[k,l]of heroes)run.squad.push(makeUnit(k,'p',l));run.stage=etapa;run.first=false;Object.assign(run,opts);startBattle(tipo)},{dif,heroes,etapa,tipo,opts,anim});
      await h.fase('player');await p.evaluate(()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true))}};
  return h}
module.exports={crear,ok,igual};
