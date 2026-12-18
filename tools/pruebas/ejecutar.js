// Pruebas automáticas de Crónicas de Acero.
// Uso:  node tools/pruebas/ejecutar.js            (todas)
//       node tools/pruebas/ejecutar.js pareja doma (solo las que contengan esas palabras)
// Necesita Playwright con Chromium (npm i -D playwright && npx playwright install chromium).
const fs=require('fs'),path=require('path'),os=require('os');
const {chromium}=require('playwright');
const ayuda=require('./ayuda');

const RAIZ=path.join(__dirname,'..','..');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'cda-pruebas-'));
const juego=fs.readFileSync(path.join(RAIZ,'index.html'),'utf8');
const CAB='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n';
// game.html: sin escenas de historia (más rápido); story.html: el juego tal cual
fs.writeFileSync(path.join(TMP,'game.html'),CAB+'<script>window.NO_STORY=1</script>\n'+juego);
fs.writeFileSync(path.join(TMP,'story.html'),CAB+juego);

const filtros=process.argv.slice(2).map(s=>s.toLowerCase());
const casos=fs.readdirSync(path.join(__dirname,'casos')).filter(f=>f.endsWith('.js')).sort()
  .map(f=>({archivo:f,...require(path.join(__dirname,'casos',f))}))
  .filter(c=>!filtros.length||filtros.some(t=>c.archivo.toLowerCase().includes(t)||c.nombre.toLowerCase().includes(t)));

(async()=>{
  const nav=await chromium.launch();let mal=0;const t0=Date.now();
  for(const c of casos){
    const ctx=await nav.newContext({viewport:{width:390,height:844},hasTouch:!!c.tactil});const p=await ctx.newPage();
    const errores=[];p.on('pageerror',e=>errores.push(e.message+' '+((e.stack||'').split('\n')[1]||'').trim()));
    const h=ayuda.crear(p,TMP);const ti=Date.now();let fallo=null;
    try{await Promise.race([c.prueba(p,h),new Promise((_,rej)=>setTimeout(()=>rej(new Error('tardó más de '+(c.limite||90)+' s')),(c.limite||90)*1000))]);
      if(errores.length)fallo='errores en la página:\n      '+errores.slice(0,5).join('\n      ')}
    catch(e){fallo=e.message+(errores.length?'\n      errores en la página: '+errores.slice(0,3).join(' · '):'')}
    const s=((Date.now()-ti)/1000).toFixed(1);
    if(fallo){mal++;console.log(`✘ ${c.nombre} (${s} s)\n      ${fallo}`)}else console.log(`✔ ${c.nombre} (${s} s)`);
    await ctx.close();
  }
  await nav.close();fs.rmSync(TMP,{recursive:true,force:true});
  console.log(`\n${casos.length-mal}/${casos.length} pruebas superadas en ${((Date.now()-t0)/1000).toFixed(0)} s`);
  process.exit(mal?1:0);
})();
