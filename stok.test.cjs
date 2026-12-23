// node --test stok.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = require('node:fs').readFileSync(__dirname + '/index.html', 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const date = '2026-01-01T00:00:00.000Z';
const row = (kind, quantity, price, name = 'Şal') => ({ kind, quantity, price, name, date });
const buy = row('buy', 5, 5000);
const sell = row('sell', 2, 7500);
const sample = [buy, sell];

// Tarayıcı yerine her test için ayrı bellek ve basit bir tablo kullan.
function app(initial = sample) {
  const state = { raw: JSON.stringify(initial), prompts: 0, writes: 0 };
  function node() {
    return {
      dataset: {}, disabled: false, textContent: '',
      insertRow: node, insertCell: node, append() {}, replaceChildren() {}, setAttribute() {},
      querySelector: node, addEventListener(type, fn) { this[type] = fn; },
      click() { state.filename = this.download; }
    };
  }
  const ids = new Map();
  const get = id => {
    if (!html.includes('id="' + id + '"')) throw Error(id);
    if (!ids.has(id)) ids.set(id, node());
    return ids.get(id);
  };
  const context = {
    Blob, document: { getElementById: get, createElement: node },
    URL: { createObjectURL(blob) { state.blob = blob; return 'blob:test'; } },
    setTimeout() {}, navigator: { locks: { request: (_, fn) => fn() } },
    window: { addEventListener() {}, confirm() { state.prompts++; return !state.cancel; } },
    localStorage: {
      getItem: () => state.raw,
      setItem(key, value) {
        if (state.full) throw new DOMException('full', 'QuotaExceededError');
        state.writes++;
        state.raw = value;
      }
    }
  };
  const api = vm.runInNewContext(script + '\n;({ summarize, priceInCents, saveEntry })', context);
  const restore = text => get('backup-file').change({
    target: { files: [{ name: 'test.json', size: text.length, text: async () => text }] }
  });
  return { ...api, state, get, restore };
}

test('Örnek satış, stok ve kâr', () => {
  const s = app().summarize(sample);
  const p = s.products.get('şal');
  assert.deepEqual([s.purchases, s.revenue, s.profit, p.quantity, p.cost], [25000,15000,5000,3,15000]);
});
test('Ağırlıklı ortalama, zarar, Türkçe ürün adları ve ayrı stoklar', () => {
  const s = app().summarize([buy, row('buy', 3, 9000, ' ŞAL '), row('buy', 1, 100, 'İpek'), sell, row('sell', 1, 3000)]);
  assert.equal(s.products.size, 2);
  assert.equal(s.products.get('şal').cost, 32500);
  assert.equal(s.profit, -1500);
  assert.equal(s.history[3].profit, 2000);
});
test('Yarım kuruş yukarı yuvarlanır, son satışta maliyet sıfırlanır', () => {
  const s = app().summarize([row('buy', 13, 4), row('buy', 1, 9), row('sell', 7, 5), row('sell', 7, 5)]);
  assert.equal(s.history[2].profit, 4);
  assert.equal(s.profit, 9);
  assert.equal(s.products.get('şal').cost, 0);
});
test('Stok silme satış ve kârı değiştirmez', () => {
  const s = app().summarize([...sample, row('remove', 3, 0)]);
  assert.equal(s.profit, 5000);
  assert.equal(s.revenue, 15000);
  assert.equal(s.products.get('şal').cost, 0);
});
test('Fiyat biçimi ve geçersiz girişler', () => {
  const { priceInCents: parse } = app();
  assert.deepEqual(['1,5','1.05','0','-1','1.111',''].map(parse), [150,105,0,null,null,null]);
});
test('Stok aşımı ve geçersiz düzeltme yazılmaz, geçerli düzeltme kârı yeniler', async () => {
  const a = app();
  await a.saveEntry(row('sell', 4, 100));
  await a.saveEntry({ quantity: 1 }, { index: 0, original: JSON.stringify(buy) });
  assert.equal(a.state.writes, 0);
  await a.saveEntry({ price: 6000 }, { index: 0, original: JSON.stringify(buy) });
  assert.equal(a.summarize(JSON.parse(a.state.raw)).profit, 3000);
});
test('Tarihli JSON indirilir, boş depoya eksiksiz döner', async () => {
  const a = app([...sample, row('remove',3,0)]);
  a.get('download').click();
  assert.match(a.state.filename, /^stok-yedek-\d{4}-\d\d-\d\d.*\.json$/);
  const b = app([]);
  await b.restore(await a.state.blob.text());
  assert.equal(b.state.raw, a.state.raw);
  assert.equal(b.state.prompts, 1);
  assert.equal(b.get('units').textContent, '0 adet');
});
test('Eski işlem dizisi okunur, iptal mevcut veriyi korur', async () => {
  const a = app();
  a.state.cancel = true;
  await a.restore(JSON.stringify([buy]));
  assert.equal(a.state.prompts, 1);
  assert.equal(a.state.writes, 0);
  a.state.cancel = false;
  await a.restore(JSON.stringify([buy]));
  assert.equal(a.state.raw, JSON.stringify([buy]));
});
test('Bozuk, boş, uyumsuz veya stok açısından geçersiz dosya onaya ulaşmaz', async () => {
  const a = app();
  const invalid = [{price:-1},{quantity:1.5},{date:'2026-02-31'},{kind:'other'},{name:' '}];
  for (const text of ['{','[]','null',JSON.stringify([sell]),
    JSON.stringify({format:'alis-satis-stok-takibi',version:2,createdAt:date,transactions:sample}),
    ...invalid.map(fields => JSON.stringify([{...buy,...fields}]))]) await a.restore(text);
  assert.equal(a.state.prompts, 0);
  assert.equal(a.state.writes, 0);
});
test('Kota hatası ve diğer sekmedeki değişiklik korunur', async () => {
  const a = app();
  a.state.full = true;
  await a.restore(JSON.stringify([buy]));
  assert.match(a.get('backup-status').textContent, /yeterli alan/);
  a.state.full = false;
  const pending = a.restore(JSON.stringify([buy]));
  a.state.raw = '[]';
  await pending;
  assert.equal(a.state.raw, '[]');
  assert.equal(a.state.writes, 0);
});
test('Örnek modunda iki işlem de kapanır', () => {
  const a = app();
  for (const disabled of [true,false]) {
    a.get('example').click();
    assert.equal(a.get('download').disabled, disabled);
    assert.equal(a.get('restore').disabled, disabled);
  }
});
