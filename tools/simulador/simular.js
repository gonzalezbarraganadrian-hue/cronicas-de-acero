// Simulador de equilibrio de Crónicas de Acero.
// Uso: node tools/simulador/simular.js [partidas por dificultad=40] [dificultades=facil,normal,dificil,pesadilla] [páginas en paralelo=3] [variante.js]
// La variante (opcional) es un archivo JS que se ejecuta tras cargar el juego para probar cambios de equilibrio sin tocarlo.
// Necesita Playwright con Chromium. Juega partidas completas con una IA sencilla y escribe un informe
// en tools/simulador/resultados.json y un resumen por consola.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),os=require('os');
const N=+(process.argv[2]||40),DIFFS=(process.argv[3]||'facil,normal,dificil,pesadilla').split(','),PAR=+(process.argv[4]||3);
const root=path.join(__dirname,'..','..');
let src=fs.readFileSync(path.join(root,'index.html'),'utf8');
src=src.replace('const wait=ms=>','var wait=ms=>');// el simulador necesita cambiar las esperas
src=src.replace(/<link[^>]+fonts\.(googleapis|gstatic)[^>]*>/g,'');// sin red
const tmp=path.join(os.tmpdir(),'cda_sim.html');fs.writeFileSync(tmp,'<!doctype html><meta charset="utf-8">'+src);
const VAR=process.argv[5]?fs.readFileSync(process.argv[5],'utf8'):'';
const ia=VAR+'\n'+fs.readFileSync(path.join(__dirname,'ia.js'),'utf8');
(async()=>{
  const b=await chromium.launch();const jobs=[];for(const d of DIFFS)for(let i=0;i<N;i++)jobs.push(d);
  const out=[];let done=0;const t0=Date.now();
  async function worker(){
    const ctx=await b.newContext();const p=await ctx.newPage();
    await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;try{localStorage.setItem('cda_audio',JSON.stringify({m:0,s:0}))}catch(e){}});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.goto('file://'+tmp);await p.waitForTimeout(300);await p.addScriptTag({content:ia});
    while(jobs.length){const d=jobs.shift();
      try{const r=await p.evaluate(d=>SIM.runOne(d),d);r.errs=errs.splice(0);out.push(r)}
      catch(e){out.push({diff:d,result:'error',err:String(e).slice(0,300),errs:errs.splice(0)});await p.reload();await p.waitForTimeout(300);await p.addScriptTag({content:ia})}
      done++;if(done%10===0)console.error(`${done} partidas · ${((Date.now()-t0)/1000|0)} s`)}
    await ctx.close();
  }
  await Promise.all(Array.from({length:PAR},worker));await b.close();
  fs.writeFileSync(path.join(__dirname,'resultados.json'),JSON.stringify(out));
  if(process.argv[5])console.log('Variante: '+path.basename(process.argv[5])+'\n');
  require('./informe.js')(out);
})();
