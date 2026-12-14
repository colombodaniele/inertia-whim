// Render the influence cards and check every bundled image against its source manifest.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const track = { innerHTML: '' };
vm.runInNewContext(fs.readFileSync('influences.js', 'utf8'), {
  document: { querySelector: selector => selector === '[data-influence-track]' ? track : null }
});
const cards = track.innerHTML.match(/<article[\s\S]*?<\/article>/gu);
assert.equal(cards.length, 35, 'All influences remain present');
const manifest = JSON.parse(fs.readFileSync('Pictures/influences/sources.json', 'utf8'));
assert.equal(manifest.length, 35);
assert.doesNotMatch(track.innerHTML, /https?:\/\//u, 'No runtime external image requests');
for (const [index, entry] of manifest.entries()) {
  const card = cards[index];
  assert.ok(card.includes(`<h2>${entry.name}</h2>`), 'Preserve artist order');
  assert.ok(card.includes(`src="${entry.local}"`));
  assert.ok(card.includes(`srcset="${entry.local} ${entry.width}w"`));
  const asset = fs.readFileSync(entry.local);
  assert.equal(asset.toString('ascii', 8, 12), 'WEBP');
  assert.ok(asset.length < 1024 * 1024, `${entry.name} asset under 1 MB`);
}
const hum = cards.find(card => card.includes('<h2>Hum</h2>'));
assert.ok(hum);
assert.match(hum, /src="Pictures\/influences\/hum.webp"/u);
assert.match(hum, /srcset="Pictures\/influences\/hum.webp 900w"/u);
assert.doesNotMatch(hum, /weserv/u);
const bytes = fs.readFileSync('Pictures/influences/hum.webp');
assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
assert.ok(bytes.length < 150000);
console.log('PASS: all 35 influence cards use local WebP assets in their original order.');
