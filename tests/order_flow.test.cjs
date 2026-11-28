const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('skynet-mascot-extension/content.js','utf8');
function environment() {
  const elements={};
  for(const name of ['#order-phone','#order-house','#order-code','.code-area','.verify-code','.create-order']) elements[name]={value:'',hidden:false,onclick:null};
  elements['#order-phone'].value='8 (999) 123-45-67'; elements['#order-house'].value='42'; elements['#order-code'].value='123456';
  const calls=[]; const context={tq:n=>elements[n], status:{textContent:''},selectedPhone:'9991234567',verifiedPhone:null,orderConsent:'42:9991234567',houseSelect:elements['#order-house'],phoneDigits:()=> '9991234567',api:async()=>({data:{result:'verified'}}),updateButton(){},calls};
  elements['.create-order'].onclick=async()=>{calls.push('create')};
  vm.createContext(context);return {elements,context,calls};
}
test('normalize valid Russian phone formats and reject extra text',()=>{
 const c=vm.createContext({}); const start=source.indexOf('  function formatPhone('); const end=source.indexOf('  async function api(',start);
 assert.ok(start>=0,'formatPhone must exist'); vm.runInContext(source.slice(start,end),c);
 assert.equal(c.formatPhone('8 (999) 123-45-67'),'+7 (999) 123-45-67');
 assert.equal(c.formatPhone('9991234567'),'+7 (999) 123-45-67');
 assert.equal(c.formatPhone('+7 999 123 45 67'),'+7 (999) 123-45-67');
 assert.equal(c.formatPhone('номер 89991234567'),null);
 assert.equal(c.formatPhone('+7 999 123'),null);
});
test('successful SMS verification submits a previously confirmed order',async()=>{
 const {context,calls}=environment();const start=source.indexOf("  tq('.verify-code').onclick="); const end=source.indexOf("  tq('.create-order').onclick=",start);vm.runInContext(source.slice(start,end),context);
 await context.tq('.verify-code').onclick(); assert.deepEqual(calls,['create']);
});
test('successful SMS verification does not create an unconfirmed order',async()=>{
 const {context,calls}=environment();context.orderConsent=null;const start=source.indexOf("  tq('.verify-code').onclick="); const end=source.indexOf("  tq('.create-order').onclick=",start);vm.runInContext(source.slice(start,end),context);
 await context.tq('.verify-code').onclick(); assert.deepEqual(calls,[]);
});
function fullFlow({sms=true}={}) {
 const {context,elements}=environment(); const requests=[];
 elements['.send-code']={onclick:null};elements['.code-area'].hidden=true;context.showSmsPrompt=()=>{elements['.code-area'].hidden=false}; elements['.order-result']={hidden:true,textContent:''};
 context.sessionCall=async()=>({claimed:true});context.savePatch=()=>{};context.test={hidden:false};context.message=()=>{};context.input={value:''};context.suggestions={hidden:true};
 context.orderStatus='not_created';context.orderInFlight=false;context.tariffStatus='not_requested';context.announcedConsent='42:9991234567';context.orderConsent=null;context.verifiedPhone=null;context.selectedPhone=null;context.result=elements['.order-result'];context.windowTariffs=()=>{};
 context.api=async(path,method,payload)=>{requests.push({path,method,payload});
   if(path.endsWith('/status'))return {data:{status:sms?'new':'verified'}};
   if(path.endsWith('/verify'))return {data:{result:payload?.code?'verified':'sent'}};
   if(path==='/orders')return {order_temp_ident:'temporary',order_id:1};
   if(path.endsWith('/tarifs'))return {data:{one:{id:1}}};
   throw Error('unexpected request '+path);
 };
 context.fetch=async()=>({ok:true,json:async()=>[]});
 const start=source.indexOf('  async function handleOrderMessage('),end=source.indexOf('  function formatPhone(',start);vm.runInContext(source.slice(start,end),context);
 const begin=source.indexOf("  tq('.send-code').onclick="),finish=source.indexOf('  // Панель для ручной проверки',begin);vm.runInContext(source.slice(begin,finish),context);
 return {context,elements,requests};
}
test('confirmation, typed SMS and order submission reach SkyNet once',async()=>{
 const {context,elements,requests}=fullFlow();
 await context.handleOrderMessage('подтверждаю заявку');
 assert.equal(requests.filter(r=>r.path==='/orders').length,0);
 assert.equal(elements['.code-area'].hidden,false);
 elements['#order-code'].value='123456'; await elements['.verify-code'].onclick();
 assert.equal(requests.filter(r=>r.path==='/orders').length,1);
 assert.equal(requests.find(r=>r.path==='/orders').payload.home_id,42);
 assert.equal(requests.find(r=>r.path==='/orders').payload.phones[0],'9991234567');
 assert.equal(requests.some(r=>r.path==='/orders/temporary/tarifs'),true);
});
test('confirmed order submits when phone already verified',async()=>{
 const {context,requests}=fullFlow({sms:false}); await context.handleOrderMessage('подтверждаю заявку');
 assert.equal(requests.filter(r=>r.path==='/orders').length,1);
});
test('incorrect SMS never submits the order',async()=>{
 const {context,elements,requests}=fullFlow(); await context.handleOrderMessage('подтверждаю заявку');
 context.api=async(path)=>path.endsWith('/verify')?{data:{result:'invalid'}}:null;
 elements['#order-code'].value='123456';await elements['.verify-code'].onclick();
 assert.equal(requests.filter(r=>r.path==='/orders').length,0);
});
test('bare подтверждаю accepts only the currently displayed order summary',async()=>{
 const {context,requests}=fullFlow();await context.handleOrderMessage('подтверждаю');
 assert.equal(requests.some(r=>r.path.endsWith('/status')),true);
});
test('bare подтверждаю does not accept an outdated summary',async()=>{
 const {context,requests}=fullFlow();context.announcedConsent='42:9990000000';await context.handleOrderMessage('подтверждаю');
 assert.equal(requests.length,0);
});
test('bare confirmation and spoken SMS create exactly one order',async()=>{
 const {context,requests}=fullFlow();const start=source.indexOf('  function parseSmsCode('),end=source.indexOf('  async function handleOrderMessage(',start);vm.runInContext(source.slice(start,end),context);
 await context.handleOrderMessage('подтверждаю');
 assert.equal(context.selectedPhone,'9991234567');assert.equal(requests.some(r=>r.path.endsWith('/verify')&&!r.payload?.code),true);
 await context.handleOrderMessage('код один два три четыре пять шесть');
 assert.equal(requests.filter(r=>r.path.endsWith('/verify')&&r.payload?.code==='123456').length,1);
 assert.equal(requests.filter(r=>r.path==='/orders').length,1);
});
