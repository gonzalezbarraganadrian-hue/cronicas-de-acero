module.exports={nombre:'Historia: los señores cuentan bien las esquirlas (la Costa va antes del fuego)',async prueba(p,h){
  await h.abrir();
  const t=await p.evaluate(()=>JSON.stringify(LORD_TX));
  h.ok(!/última antes del fuego/.test(t),'el Faraón no puede decir que su esquirla es la última antes del fuego');
  h.ok(!/Cuatro esquirlas|Cuatro pedazos/.test(t),'al Volcán se llega con cinco esquirlas');
  h.igual(await p.evaluate(()=>Object.keys(LORD_TX).filter(k=>FOES[k]&&FOES[k].boss).length>=7),true,'todos los señores tienen sus textos');
}};
