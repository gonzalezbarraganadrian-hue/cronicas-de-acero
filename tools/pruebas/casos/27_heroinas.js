module.exports={nombre:'Heroínas: nombre, aspecto (sin barba) y textos concuerdan',async prueba(p,h){
  await h.abrir();
  const r=await p.evaluate(()=>{newRun('normal');const us=[];for(let i=0;i<300;i++)us.push(makeUnit(pick(['mago','barbaro','alquimista','monje','caballero','paladin']),'p',3));
    const malas=us.filter(u=>u.fem!==NAMES_F.includes(u.name)).map(u=>u.name);
    const fem=us.filter(u=>u.fem),barbas=fem.filter(u=>LK(u).extras.includes('beard')).length,chicos=us.filter(u=>!u.fem&&u.kind==='mago'&&!LK(u).extras.includes('beard')).length;
    const maga=fem.find(u=>u.kind==='mago');return{n:fem.length,malas,barbas,chicos,maga:maga&&maga.cls,valq:makeUnit('valquiria','p',1).fem,asc:(()=>{const u=makeUnit('mago','p',3);u.legend='ascua';u.fem=undefined;return isFem(u)})()}});
  h.ok(r.n>90&&r.n<210,'más o menos la mitad deben ser heroínas ('+r.n+'/300)');
  h.igual(r.malas,[],'el nombre debe coincidir con héroe/heroína');
  h.igual(r.barbas,0,'ninguna heroína con barba');h.igual(r.chicos,0,'los magos siguen con barba');
  h.igual(r.maga,'Maga','la clase en femenino');h.ok(r.valq,'la valquiria siempre es heroína');h.ok(r.asc,'la Maestra Ascua es heroína');
  // partida antigua sin el dato: se deduce del nombre y se corrige la clase al cargar
  const t=await p.evaluate(()=>{const u=makeUnit('picaro','p',3);u.name='Leonor';delete u.fem;u.cls='Pícaro';const v=makeUnit('picaro','p',3);v.name='Hugo';delete v.fem;return[isFem(u),isFem(v),clsOf(u,u.cls)]});
  h.igual(t,[true,false,'Pícara'],'partidas guardadas de antes');
  // taberna: el recluta que se ve es el que se contrata
  const q=await p.evaluate(()=>{run.squad=[makeUnit('caballero','p',3)];run.gold=5000;show('s-shop');renderShop('start');
    const card=[...document.querySelectorAll('#s-shop .card')].find(c=>!c.classList.contains('off')&&!c.classList.contains('locked'));if(!card)return null;
    const visto=card.querySelector('.nm').textContent.split(' · ')[0].trim();card.click();const u=run.squad[run.squad.length-1];return{visto,nombre:u.name,n:run.squad.length}});
  h.ok(q&&q.n===2,'debe poder contratarse en la taberna');h.igual(q.visto,q.nombre,'el recluta contratado es el que se veía');
}};
