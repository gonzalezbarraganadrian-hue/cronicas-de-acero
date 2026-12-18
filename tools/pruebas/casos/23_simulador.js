// el simulador juega partidas enteras solo: sirve de prueba de humo de todo el bucle (mapa, combate, campamento)
const {execFileSync}=require('child_process'),path=require('path'),fs=require('fs');
module.exports={nombre:'Simulador: 24 partidas completas sin errores ni atascos',limite:240,async prueba(p,h){
  const dir=path.join(__dirname,'..','..','simulador'),inf=path.join(dir,'informe.md'),res=path.join(dir,'resultados.json');
  const g0=fs.readFileSync(inf,'utf8'),r0=fs.existsSync(res)?fs.readFileSync(res,'utf8'):null;
  let out;try{out=execFileSync('node',[path.join(dir,'simular.js'),'24','facil,normal','4'],{encoding:'utf8',timeout:230000,env:{...process.env,NODE_PATH:[path.join(__dirname,'..','node_modules'),process.env.NODE_PATH].filter(Boolean).join(path.delimiter)}})}
  finally{fs.writeFileSync(inf,g0);if(r0!==null)fs.writeFileSync(res,r0);else if(fs.existsSync(res))fs.rmSync(res)}
  const m=out.match(/errores: (\d+) · atascos: (\d+)/);h.ok(m,'no se pudo leer el resultado del simulador');
  h.igual([+m[1],+m[2]],[0,0],'errores y atascos');
}};
