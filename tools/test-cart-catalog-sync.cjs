const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../scripts.js'), 'utf8');
const functionSource = (name) => {
  const match = source.match(new RegExp('^function ' + name + '\\([^]*?^}', 'm'));
  assert.ok(match, name);
  return match[0];
};
const context = {
  getGameProductEntries: (game) => game?.entries || [],
  resolveProductPrice: (product) => product,
  getProductStatus: (product) => product.status || 'active',
  hasNumericPrice: (price) => /^RM \d+\.\d{2}$/.test(price),
  englishProductTitle: (_, product) => product.en
};
const names = ['getProductCartKey', 'getProductCartTitle', 'cleanTieredExchangeCartTitle',
  'getCartItemChineseTitle', 'getExchangeTier', 'calculateTieredExchange', 'reconcileCatalogCart'];
const reconcile = vm.runInNewContext(names.map(functionSource).join('\n') + '\nreconcileCatalogCart', context);
const item = { key: 'old', titleZh: '测试档', sectionKey: 'login', price: 'RM 360.00', quantity: 2 };
const entry = { sectionKey: 'login', product: { title: '测试档', en: 'Test pack', price: 'RM 375.00' } };
const game = { id: 'test', entries: [entry, { ...entry, sectionKey: 'uid', product: { ...entry.product, price: 'RM 399.00' } }] };
const repriced = reconcile([item], game);
assert.equal(repriced.changed, true);
assert.equal(repriced.items[0].price, 'RM 375.00');
assert.equal(repriced.items[0].quantity, 2);
assert.equal(reconcile(repriced.items, game).changed, false);
assert.equal(reconcile([{ ...item, sectionKey: '' }], game).items.length, 0);
assert.equal(reconcile([item], { ...game, entries: [{ ...entry, product: { ...entry.product, status: 'soldout' } }] }).items.length, 0);
assert.equal(reconcile([item], { ...game, entries: [] }).items.length, 0);
const renamed = reconcile([{ ...item, titleZh: '14500 金币', sectionKey: '' }], {
  id: 'pokemon-go', entries: [{ sectionKey: '', product: { title: '14,500 宝可币', en: '14,500 PokéCoins', price: 'RM 150.00' } }]
});
assert.equal(renamed.items[0].titleZh, '14,500 宝可币');
const exchange = reconcile([{ ...item, key: 'exchange:wechat:300:1.60:0', sectionKey: '', price: 'RM 188.00' }], {
  id: 'wechat', entries: [{ sectionKey: '', product: { tieredExchangeAmount: true, exchangeTiers: [{ min: 1, rate: 1.5, surcharge: 5 }] } }]
});
assert.equal(exchange.items[0].price, 'RM 205.00');
assert.equal(exchange.items[0].key, 'exchange:wechat:300:1.5:5');
console.log('PASS: current price, sold-out and removed items, section isolation, renamed products, exchange rates.');
