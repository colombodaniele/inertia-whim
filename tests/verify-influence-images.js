// Render the influence cards without a browser and verify the local Hum replacement.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const track = { innerHTML: '' };
vm.runInNewContext(fs.readFileSync('influences.js', 'utf8'), {
  document: { querySelector: selector => selector === '[data-influence-track]' ? track : null }
});
const cards = track.innerHTML.match(/<article[\s\S]*?<\/article>/gu);
assert.equal(cards.length, 35, 'All influences remain present');
const hum = cards.find(card => card.includes('<h2>Hum</h2>'));
assert.ok(hum);
assert.match(hum, /src="Pictures\/influences\/hum.webp"/u);
assert.match(hum, /srcset="Pictures\/influences\/hum.webp 900w"/u);
assert.doesNotMatch(hum, /weserv/u);
const bytes = fs.readFileSync('Pictures/influences/hum.webp');
assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
assert.ok(bytes.length < 150000);
console.log('PASS: 35 influence cards; Hum uses the bundled WebP with the correct native width.');
