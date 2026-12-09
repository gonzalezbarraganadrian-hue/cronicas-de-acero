// Simulador de equilibrio · IA que juega partidas completas dentro del propio juego.
// Se inyecta en la página después de cargar el juego (ver simular.js). No forma parte del juego.
(()=>{
// ---------- modo rápido: sin animaciones, sonido ni pantallas ----------
const nop=()=>{},anop=async()=>{};
wait=()=>Promise.resolve();
tween=(o,p)=>{Object.assign(o,p);return Promise.resolve()};
banner=anop;camTo=anop;projectile=anop;float=nop;burst=nop;sfx=nop;musGo=nop;musScreen=nop;musShop=nop;jingle=nop;toast=nop;
renderPanel=nop;updateHud=nop;renderMap=nop;saveGame=()=>true;statAdd=nop;
ANIM_ON=false;window.NO_STORY=1;story=async()=>{};
const tick=()=>new Promise(r=>setTimeout(r,0));
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;

// ---------- combate ----------
function expv(a,d,o={},dx,dy){const f=forecast(a,d,o,dx??d.x,dy??d.y);const h=(o.sure?100:f.hit)/100,c=Math.min(1,f.crit/100);
  return{e:f.dmg*h*(1+c),kill:f.dmg>=d.hp?h:(f.dmg*2>=d.hp?h*c:0)}}
function threatAt(u,x,y){let t=0;for(const e of enemies()){if(e.rooted)continue;const d=Math.abs(e.x-x)+Math.abs(e.y-y);
  if(d<=e.mov+e.rng[1]+1){const f=forecast(e,u,{},x,y);t+=f.dmg*f.hit/100*(d<=e.rng[1]?1.2:1)}}return t}
const HEALS={imposicion:12,imposicion2:18,sanar:12,sanar2:14,elixir:10};
function options(u){
  const res=reach(u),tiles=[...res.keys()].filter(k=>canEnd(u,k));const ox=u.x,oy=u.y,out=[];
  const near0=Math.min(...enemies().map(e=>man(e,u)));
  for(const k of tiles){const x=k%COLS,y=k/COLS|0;u.x=x;u.y=y;const t=terrAt(x,y);
    const th=threatAt(u,x,y),hpF=u.hp/u.mhp;
    let base=-th*(hpF<.5?.7:.35)-(t.dmg?u.mhp*t.dmg*1.5:0)+(t.heal&&u.hp<u.mhp?6:0)+(t.def||0)*.6;
    const dn=Math.min(...enemies().map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)));base-=dn*(u.heals?.5:1.1);
    out.push({k,s:base,act:null});
    // ataque normal
    for(const e of enemies())if(canHit(u,e)){const v=expv(u,e);let s=v.e+v.kill*(22+e.atk)+(e.boss?3:0);
      if(v.kill<1&&canHit(e,u,man(u,e)))s-=expv(e,u).e*.5*(1-v.kill);out.push({k,s:base+s,act:{t:'atk',e}})}
    // habilidades
    for(const ab of[u.abil,u.abil2].filter(Boolean)){if(cdOf(u,ab))continue;const a=ABIL[ab];
      if(a.tgt==='enemy'){const o=abilOpts(u,ab),hits=a.hits||1;
        for(const e of enemies()){if(!inR(u,e,a)||(a.ok&&!a.ok(u,e)))continue;const v=expv(u,e,o);let s=v.e*hits+Math.min(1,v.kill*hits)*(22+e.atk)+3;
          if(ab.startsWith('raices'))s+=6;if(ab.startsWith('ensartar'))s+=4;if(ab==='furia3')s+=foesOf(u).filter(q=>q!==e&&man(u,q)===1).length*8;
          if(!o.noCounter&&v.kill<1&&canHit(e,u,man(u,e)))s-=expv(e,u).e*.5;out.push({k,s:base+s,act:{t:'ab',ab,e}})}}
      else if(a.tgt==='tile'&&a.empty){if(players().filter(q=>q.summon).length<3&&near0<=8)for(const[cx,cy]of tilesInRange(x,y,a.rng))if(!unitAt(cx,cy)&&terrAt(cx,cy).cost<99){out.push({k,s:base+11,act:{t:'ab',ab,x:cx,y:cy}});break}}
      else if(a.tgt==='tile'){for(const[cx,cy]of tilesInRange(x,y,a.rng)){let s=0,n=0;
          for(const[ax,ay]of areaCells(a.area||'cross',cx,cy)){const e=unitAt(ax,ay);if(e&&e.team==='e'&&!e.dead){const v=expv(u,e,{magic:u.magic,mult:.85});s+=v.e+v.kill*(18+e.atk)+(a.desc.includes('Atrapa')?5:0)+(ab.startsWith('acido')?4:0);n++}}
          if(n)out.push({k,s:base+s+(n>1?4:0),act:{t:'ab',ab,x:cx,y:cy}})}}
      else if(a.tgt==='ally'){for(const q of players()){if(!inR(u,q,a)||(a.ok&&!a.ok(u,q)))continue;
          if(ab.startsWith('inspirar')){if(near0<=6)out.push({k,s:base+10+q.atk*.6,act:{t:'ab',ab,e:q}})}
          else{const miss=q.mhp-q.hp;if(miss<=0)continue;const amt=Math.min(miss,(HEALS[ab]||10)+u.lvl);out.push({k,s:base+amt*1.15+(q.hp<q.mhp*.35?14:0),act:{t:'ab',ab,e:q}})}}}
      else if(a.tgt==='self'){if(ab.startsWith('muro')&&th>0)out.push({k,s:base+th*.45+2,act:{t:'ab',ab}});
        if(ab==='oso'&&dn<=2)out.push({k,s:base+12,act:{t:'ab',ab}})}}
    // pociones
    if(!u.summon&&u.hp<u.mhp*.35){const p=inv().granpocion&&u.hp<u.mhp*.2?'granpocion':inv().pocion?'pocion':inv().granpocion?'granpocion':null;if(p)out.push({k,s:base+18+(u.mhp-u.hp)*.4,act:{t:'pot',p}})}
  }
  u.x=ox;u.y=oy;return{res,out};
}
async function actUnit(u){
  if(u.summon){u.acted=true;return}
  const{res,out}=options(u);out.sort((a,b)=>b.s-a.s);const best=out[0];
  B.origin={x:u.x,y:u.y};B.sel=u;
  if(best&&best.k!==key(u.x,u.y))await moveAlong(u,res,best.k);
  const A=best&&best.act;
  if(A){if(A.t==='atk'&&!A.e.dead)await attack(u,A.e);
    else if(A.t==='ab'){const a=ABIL[A.ab];setCd(u,A.ab);S.abil[A.ab]=(S.abil[A.ab]||0)+1;
      if(a.tgt==='tile')await a.run(u,A.x,A.y);else if(a.tgt==='self')await a.run(u);else if(!A.e.dead)await a.run(u,A.e)}
    else if(A.t==='pot'){useItem(A.p,u);S.potUsed++}}
  u.acted=true;B.sel=null;B.origin=null;
}
async function playBattle(){
  const kind=B.kind,st=B.stage,ratio=()=>{const q=run.squad;return q.length?q.reduce((a,u)=>a+u.hp,0)/q.reduce((a,u)=>a+u.mhp,0):0},r0=ratio(),n0=run.squad.length;
  for(let i=0;i<400&&B&&B.phase!=='player';i++)await tick();
  let turns=0;
  while(B){
    if(B.phase!=='player'){await tick();continue}
    if(B.turn>60){S.stall={kind:B.kind,st:B.stage,th:B.th,mis:B.mis&&B.mis.t,biome:B.biome,e:B.units.filter(u=>u.team!=='p'&&!u.dead).map(u=>u.kind+'@'+u.x+','+u.y+':'+B.m[u.y][u.x]),p:players().map(u=>u.kind+'@'+u.x+','+u.y+(u.rooted?'R':''))};return 'atasco'}
    let guard=0;
    while(B&&B.phase==='player'&&guard++<30){const left=players().filter(p=>!p.acted&&!p.summon);if(!left.length)break;
      // primero los que pueden rematar o curar
      await actUnit(left[0]);if(await checkEnd())break}
    if(!B)break;
    if(B.phase==='player'){B.phase='player';turns++;await endTurn()}
  }
  S.battles.push({kind,st,turns,hpLoss:Math.max(0,r0-ratio()),deaths:n0-run.squad.length});
  return 'ok';
}

// ---------- equipo, taberna y mercader ----------
const GW={vamp:6,regen:7,oro:3,xp:4};
function gs(k,u){if(!k)return 0;const g=GEAR[k];return (g.atk||0)*(u&&u.heals?1.2:2.5)+(g.def||0)*2+(g.hp||0)*.6+(g.eva||0)*.25+(g.crit||0)*.25+(g.mov||0)*5+(g.sp?GW[g.sp]:0)}
function equipBest(){let changed=true,n=0;while(changed&&n++<40){changed=false;
  for(const k of [...new Set(arsenal())]){const s=GEAR[k].s;let bu=null,bd=0;for(const u of run.squad){if(!canWear(u,k))continue;const d=gs(k,u)-gs(gearOf(u)[s],u);if(d>bd){bd=d;bu=u}}
    if(bu){equip(bu,k);changed=true;break}}}}
function spend(cat,c){run.gold-=c;S.spent[cat]=(S.spent[cat]||0)+c}
function campAI(mode){
  if(typeof talDue==='function')for(const u of run.squad)while(talDue(u)>0){const o=talOffer(u);if(!o.length)break;takeTalent(u,o[0]);S.tals=(S.tals||0)+1}
  if(mode==='tavern'){
    for(const u of run.squad)if(u.tier<2&&u.lvl>=EVO_LVL[u.tier]&&run.gold>=EVO_COST[u.tier]){S.spent.evo=(S.spent.evo||0)+EVO_COST[u.tier];evolve(u);S.evos++}
    const sorted=[...run.squad].sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp);
    for(const u of sorted){const c=(u.mhp-u.hp)*DF().heal;if(c>0&&run.gold>=c){spend('heal',c);u.hp=u.mhp}}
    while(run.squad.length<6){const o=(run.offers||[]).filter(o=>!o.taken).sort((a,b)=>b.lvl-a.lvl)[0];if(!o)break;const c=recruitCost(o.kind,o.lvl);
      if(run.gold<c+150)break;spend('recruit',c);o.taken=true;const u=makeUnit(o.kind,'p',o.lvl);run.squad.push(u);S.hired.push(o.kind)}
  }
  if(mode==='merchant'){
    for(const k of[...(run.stock||[])]){const c=gearPrice(k),s=GEAR[k].s;const up=Math.max(0,...run.squad.filter(u=>canWear(u,k)).map(u=>gs(k,u)-gs(gearOf(u)[s],u)));
      if(up>1.5&&run.gold>=c+120){spend('gear',c);run.stock.splice(run.stock.indexOf(k),1);arsenal().push(k);S.gearBought++}}
    for(const p of['pocion','granpocion'])while((inv()[p]||0)<2&&run.gold>itemPrice(p)+200){spend('pot',itemPrice(p));inv()[p]=(inv()[p]||0)+1}
  }
  equipBest();
  for(const u of run.squad)if(u.hp<u.mhp*.4&&inv().pocion){useItem('pocion',u);S.potUsed++}
}
function chooseNode(av){
  const hp=mean(run.squad.map(u=>u.hp/u.mhp)),evo=run.squad.some(u=>u.tier<2&&u.lvl>=EVO_LVL[u.tier]&&run.gold>=EVO_COST[u.tier]);
  const sc=n=>({normal:10,elite:hp>.8&&run.squad.length>=4?14:1,tavern:(1-hp)*45+(evo?16:0)+(run.squad.length<4?10:0),rest:(1-hp)*32,treasure:12,ruins:hp>.6?12:2,mystery:9,merchant:run.gold>450?13:3,boss:100}[n.type]||5)+Math.random()*4;
  return av.slice().sort((a,b)=>sc(b)-sc(a))[0];
}
async function settle(){
  for(let i=0;i<5000;i++){
    if(B){const r=await playBattle();if(r==='atasco')return 'atasco';continue}
    if(!$('#s-over').hidden)return 'derrota';
    if(!$('#evModal').hidden){const bs=[...$('#evO').querySelectorAll('button')].filter(b=>!b.disabled);if(bs.length)bs[Math.random()*bs.length|0].click();await tick();continue}
    return 'ok';
  }
  return 'atasco';
}

// ---------- una partida ----------
let S;
async function runOne(diff,cap=60){
  S={diff,comp:[],hired:[],battles:[],spent:{},evos:0,gearBought:0,potUsed:0,abil:{},goldAtBoss:[],stage:0,result:'',stall:false};
  newRun(diff);run.test=true;
  const pool=Object.keys(CLASSES).filter(k=>!CLASSES[k].secret);
  while(run.squad.length<4){const ok=pool.filter(k=>recruitCost(k,1)<=run.gold);if(!ok.length)break;const k=pick(ok);run.gold-=recruitCost(k,1);run.squad.push(makeUnit(k,'p',1));S.comp.push(k)}
  run.first=false;openMap();
  let res='ok';
  while(true){
    if(run.stage>=cap){res='tope';break}
    const M=run.map,av=(M.pos===null?M.rows[0]:M.nodes[M.pos].next).map(id=>M.nodes[id]);
    const n=chooseNode(av);if(n.type==='boss')S.goldAtBoss.push(run.gold);
    travel(n);res=await settle();if(res!=='ok')break;
    campAI(run.screen||'camp');openMap();
  }
  if(B)B=null;
  const all=[...run.squad,...run.fallen];
  S.stage=run.stage;S.result=res;S.gold=run.gold;S.earned=run.earned;
  S.heroes=all.map(u=>({kind:u.kind,dead:run.fallen.includes(u),lvl:u.lvl,tier:u.tier,k:(u.st&&u.st.k)||0,stage:run.stage,gear:Object.values(u.gear||{}).filter(Boolean)}));
  return S;
}
window.SIM={runOne};
})();
