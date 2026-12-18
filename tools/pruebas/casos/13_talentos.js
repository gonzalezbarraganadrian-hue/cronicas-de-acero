module.exports={nombre:'Talentos: «Decidir más tarde» pospone de verdad',async prueba(p,h){
  await h.abrir(true);
  await p.evaluate(()=>{TIP_ON=false;newRun('normal');run.first=false;const a=makeUnit('barbaro','p',15),c=makeUnit('mago','p',15);run.squad.push(a,c);a.tal=[];c.tal=[];run.stage=23;show('s-shop');renderShop('camp');talentQueue('camp')});
  const vis=()=>p.evaluate(()=>!$('#talModal').hidden&&$('#talH').textContent);
  const espera=async(cond,ms=4000)=>{const t=Date.now();let v;while(Date.now()-t<ms){v=await vis();if(cond(v))return v;await p.waitForTimeout(100)}return v};
  const v1=await espera(v=>v);h.ok(v1,'debe ofrecerse un talento');
  await p.click('#talX');const v2=await espera(v=>v&&v!==v1);h.ok(v2&&v2!==v1,'al posponer debe pasar al siguiente héroe ('+v1+' → '+v2+')');
  await p.click('#talX');await p.waitForTimeout(1200);h.ok(!(await vis()),'tras posponer a los dos, no debe volver a abrirse');
  h.ok(await p.evaluate(()=>document.querySelectorAll('.evob').length>=2),'deben quedar los botones ✨ para elegirlo luego');
  await p.evaluate(()=>document.querySelectorAll('.evob')[0].click());await p.waitForTimeout(300);h.ok(await vis(),'el botón ✨ abre el talento');
}};
