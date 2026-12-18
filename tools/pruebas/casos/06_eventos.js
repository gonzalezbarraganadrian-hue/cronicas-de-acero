module.exports={nombre:'Eventos de región: cada uno cambia la regla que dice',limite:120,async prueba(p,h){
  await h.abrir();
  const medir=()=>p.evaluate(async()=>{const c=heroes().find(u=>u.kind==='cazador'),cab=heroes().find(u=>u.kind==='caballero'),e=enemies()[0];
    const o={rev:B.rev||null,wx:B.wx,bonus:run.bonus,...(()=>{const rv=B.rev,wx=B.wx;B.wx=null;const a=rngOf(c)[1];B.rev=null;const n=rngOf(c)[1];B.rev=rv;B.wx=wx;return{rng:a,rng0:n}})(),reach:reach(cab).size,reach0:(()=>{const rv=B.rev;B.rev=null;const n=reach(cab).size;B.rev=rv;return n})(),eAtk:atkOf(e)-e.atk};
    e.x=c.x;e.y=c.y-2;o.hit=forecast(c,e).hit;const rv=B.rev;B.rev=null;o.hit0=forecast(c,e).hit;B.rev=rv;const cl=heroes().find(u=>u.kind==='clerigo');cl.hp=1;await heal(cl,cl,20);o.cura=cl.hp-1;
    if(B.rev==='llamas'){const vida=()=>B.units.filter(u=>!u.dead).reduce((s,u)=>s+u.hp,0),v0=vida();B.phase='busy';await playerPhase(false);o.quema=v0-vida()}return o});
  const heroes=[['caballero',20],['cazador',20],['clerigo',20]];
  const base={};for(const st of[4,14,24,34,44,54]){await h.batalla({heroes,etapa:st});base[st]=await medir()}
  const ev={tormenta:4,miasma:14,ventisca:24,arena:34,llamas:44,eclipse:54};const r={};
  for(const[k,st]of Object.entries(ev)){await h.batalla({heroes,etapa:st,opts:{forceRev:k}});r[k]=await medir();h.igual(r[k].rev,k,'el evento '+k+' debe activarse');h.ok(r[k].bonus>=1.5,k+': debe dar +50% de oro')}
  h.igual(r.tormenta.hit0-r.tormenta.hit,Math.min(20,r.tormenta.hit0-10),'tormenta: −20% de acierto a distancia');
  h.ok(r.miasma.cura<=11,'miasma: cura a la mitad (curó '+r.miasma.cura+')');
  h.ok(r.ventisca.reach<r.ventisca.reach0,'ventisca: menos movimiento');
  h.igual(r.arena.rng,r.arena.rng0-1,'arena: alcance −1');
  h.ok(r.llamas.quema>0,'puerto en llamas: quema al empezar el turno');
  h.ok(r.eclipse.wx==='noche'&&r.eclipse.eAtk>=1,'eclipse: noche y +1 ATQ enemigo');
}};
