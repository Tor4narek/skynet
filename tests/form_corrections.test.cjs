const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('skynet-mascot-extension/content.js', 'utf8');
const body = source.slice(source.indexOf('  function applyCapturedData('), source.indexOf('  async function handleOrderMessage('));
function setup() {
  const fields = { '#order-phone': { value: '89990000000', dispatchEvent() {} }, '#order-address': { value: 'ул. Примерная 12', dispatchEvent() {} } };
  const ctx = { tq: key => fields[key], Event: class {}, capturedPhone: '89990000001', capturedAddress: 'ул. Другая 4', autoPhone: '89990000000', autoAddress: 'Примерная 12', fieldVersions: {phone: 0, address: 0} };
  vm.createContext(ctx); vm.runInContext(body, ctx); return {ctx,fields};
}
test('explicit correction replaces a selected address and previous phone', () => {
  const {ctx, fields} = setup(); ctx.applyCapturedData({phone: 0, address: 0});
  assert.equal(fields['#order-address'].value, 'ул. Другая 4');
  assert.equal(fields['#order-phone'].value, '89990000001');
});
test('late response does not replace a field edited after the request', () => {
  const {ctx, fields} = setup(); ctx.fieldVersions.phone = 1; fields['#order-phone'].value = 'ручная правка';
  ctx.applyCapturedData({phone: 0, address: 0});
  assert.equal(fields['#order-phone'].value, 'ручная правка');
  assert.equal(fields['#order-address'].value, 'ул. Другая 4');
});
