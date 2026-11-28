const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const source=fs.readFileSync('skynet-mascot-extension/content.js','utf8');
test('spoken tariff confirmation selects a recent explicit proposal',()=>{
 const start=source.indexOf('  function resolveTariffSelection('),end=source.indexOf('  function renderTariffCard(',start);assert.ok(start>=0);
 const c=vm.createContext({});vm.runInContext(source.slice(start,end),c);
 const tariffs=[{id:400,title:'Хочу СкайНэт 400'}],history=[{role:'assistant',content:'Для вас подходит тариф 400. Ставлю «Хочу СкайНэт 400»?'}];
 assert.equal(c.resolveTariffSelection('повышается просто давай этот тариф',history,'400',tariffs),'400');
 assert.equal(c.resolveTariffSelection('нет, не надо этот тариф',history,'400',tariffs),null);
 assert.equal(c.resolveTariffSelection('давай этот тариф',[], '400',tariffs),null);
});
