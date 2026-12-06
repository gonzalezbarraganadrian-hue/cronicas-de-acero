// Resume los resultados del simulador. Uso directo: node tools/simulador/informe.js (lee resultados.json)
const fs=require('fs'),path=require('path');
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,med=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[s.length>>1]:0};
const f1=n=>(Math.round(n*10)/10).toString(),pc=n=>Math.round(n*100)+'%';
module.exports=function(out){
  const L=[];const P=(...a)=>L.push(a.join(''));
  const diffs=[...new Set(out.map(r=>r.diff))];
  const ok=out.filter(r=>r.result!=='error');
  P('## Resultado por dificultad\n');
  P('| Dificultad | Partidas | Etapa media | Mediana | Pasa jefe 1 (10) | Jefe 2 (20) | Jefe 3 (30) | Jefe 5 (50) | Llega a 60 | Atascos/errores |');
  P('|---|---|---|---|---|---|---|---|---|---|');
  for(const d of diffs){const R=ok.filter(r=>r.diff===d),st=R.map(r=>r.stage),fr=n=>pc(R.filter(r=>r.stage>n||r.result==='tope').length/R.length);
    P(`| ${d} | ${R.length} | ${f1(mean(st))} | ${med(st)} | ${fr(10)} | ${fr(20)} | ${fr(30)} | ${fr(50)} | ${pc(R.filter(r=>r.result==='tope').length/R.length)} | ${out.filter(r=>r.diff===d&&(r.result==='atasco'||r.result==='error')).length} |`)}
  P('\n## Oro\n');
  P('| Dificultad | Oro sin gastar al llegar a cada jefe (1º/2º/3º/4º/5º) | Gasto: curar / evolucionar / contratar / equipo / pociones (media por partida) |');P('|---|---|---|');
  for(const d of diffs){const R=ok.filter(r=>r.diff===d);const gb=[0,1,2,3,4].map(i=>{const v=R.map(r=>r.goldAtBoss[i]).filter(x=>x!=null);return v.length?Math.round(mean(v))+` (${v.length})`:'–'});
    const sp=k=>Math.round(mean(R.map(r=>r.spent[k]||0)));P(`| ${d} | ${gb.join(' / ')} | ${sp('heal')} / ${sp('evo')} / ${sp('recruit')} / ${sp('gear')} / ${sp('pot')} |`)}
  P('\n## Combates (vida perdida por combate, % de la vida total de la compañía)\n');
  P('| Dificultad | Región 1 | Región 2 | Región 3 | Región 4 | Región 5 | Élite | Jefe | Turnos medios |');P('|---|---|---|---|---|---|---|---|---|');
  for(const d of diffs){const Bt=ok.filter(r=>r.diff===d).flatMap(r=>r.battles);const reg=i=>{const v=Bt.filter(b=>Math.floor((b.st-1)/10)===i&&b.kind==='normal').map(b=>b.hpLoss);return v.length?pc(mean(v)):'–'};
    P(`| ${d} | ${[0,1,2,3,4].map(reg).join(' | ')} | ${pc(mean(Bt.filter(b=>b.kind==='elite').map(b=>b.hpLoss)))} | ${pc(mean(Bt.filter(b=>b.kind==='boss').map(b=>b.hpLoss)))} | ${f1(mean(Bt.map(b=>b.turns)))} |`)}
  P('\n## Dónde cae la compañía (de las que llegan a cada región, % que cae en ella)\n');
  P('| Dificultad | Región 1 | Región 2 | Región 3 | Región 4 | Región 5 | Región 6 |');P('|---|---|---|---|---|---|---|');
  for(const d of diffs){const R=ok.filter(r=>r.diff===d&&r.result!=='atasco');P(`| ${d} | ${[0,1,2,3,4,5].map(i=>{const reach=R.filter(r=>r.stage>i*10||r.result==='tope'),die=reach.filter(r=>r.result!=='tope'&&Math.floor((r.stage-1)/10)===i);return reach.length?pc(die.length/reach.length)+` (${reach.length})`:'–'}).join(' | ')} |`)}
  P('\n## Clases del equipo inicial (etapa media de las partidas que la incluyen al empezar)\n');
  P('| Clase | Partidas | Normal | Todas |');P('|---|---|---|---|');
  {const ck=[...new Set(ok.flatMap(r=>r.comp))];const rr=ck.map(k=>{const R=ok.filter(r=>r.comp.includes(k));return{k,n:R.length,nm:mean(R.filter(r=>r.diff==='normal').map(r=>r.stage)),a:mean(R.map(r=>r.stage))}}).sort((a,b)=>b.a-a.a);
   for(const r of rr)P(`| ${r.k} | ${r.n} | ${f1(r.nm)} | ${f1(r.a)} |`)}
  P('\n## Héroes (todas las dificultades)\n');
  P('| Clase | Veces en la compañía | Etapa media alcanzada por su compañía | % que cae | Bajas medias | Nivel medio final |');P('|---|---|---|---|---|---|');
  const H=ok.flatMap(r=>r.heroes);const kinds=[...new Set(H.map(h=>h.kind))];
  const rows=kinds.map(k=>{const h=H.filter(x=>x.kind===k);return{k,n:h.length,st:mean(h.map(x=>x.stage)),dead:mean(h.map(x=>x.dead?1:0)),kills:mean(h.map(x=>x.k)),lvl:mean(h.map(x=>x.lvl))}}).sort((a,b)=>b.st-a.st);
  for(const r of rows)P(`| ${r.k} | ${r.n} | ${f1(r.st)} | ${pc(r.dead)} | ${f1(r.kills)} | ${f1(r.lvl)} |`);
  P('\n## Otros\n');
  P(`- Partidas: ${out.length} · errores: ${out.filter(r=>r.result==='error').length} · atascos: ${out.filter(r=>r.result==='atasco').length}`);
  P(`- Equipo comprado por partida: ${f1(mean(ok.map(r=>r.gearBought)))} · pociones usadas: ${f1(mean(ok.map(r=>r.potUsed)))} · evoluciones: ${f1(mean(ok.map(r=>r.evos)))}`);
  const errs=[...new Set(out.flatMap(r=>[...(r.errs||[]),r.err].filter(Boolean)))];if(errs.length)P('- Errores de página: '+errs.slice(0,8).join(' | '));
  const txt=L.join('\n');console.log(txt);fs.writeFileSync(path.join(__dirname,'informe.md'),'# Informe del simulador\n\n'+txt+'\n');return txt;
};
if(require.main===module)module.exports(JSON.parse(fs.readFileSync(path.join(__dirname,'resultados.json'),'utf8')));
