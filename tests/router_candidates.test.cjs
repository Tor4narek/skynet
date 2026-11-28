const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const s=fs.readFileSync('skynet-mascot-extension/content.js','utf8');
test('voice confirmation selects only a valid candidate and never guesses on no',()=>{
 const a=s.indexOf('  function parseRouterChoice('),b=s.indexOf('  function renderRouterCandidates(',a);assert.ok(a>=0&&b>a);
 const ctx=vm.createContext({});vm.runInContext(s.slice(a,b),ctx);
 assert.equal(ctx.parseRouterChoice('первый',3),0);assert.equal(ctx.parseRouterChoice('да',1),0);
 assert.equal(ctx.parseRouterChoice('да',3),-1);assert.equal(ctx.parseRouterChoice('четвертый',3),-1);assert.equal(ctx.parseRouterChoice('нет',1),-1);
});
