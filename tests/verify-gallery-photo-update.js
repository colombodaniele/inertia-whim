// Check gallery assets and retain the previous photos for a reversible update.
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const styles = fs.readFileSync('styles.css', 'utf8');
const gallery = html.match(/<section id="gallery"[\s\S]*?<\/section>/u)?.[0];
assert.ok(gallery, 'Gallery section exists');

for (const [member, name] of [
  ['Michal', 'IW_2026-10-24_Blue_Look_JR3A4482_V3.jpg'],
  ['Tony', 'IW_2026-10-24_Blue_Look_JR3A4554_V3.jpg'],
  ['Ophelia', 'IW_2026-10-24_Blue_Look_JR3A4457_V3-blue.jpg'],
  ['Richard', 'IW_2026-10-24_Blue_Look_JR3A4609_V3.jpg'],
  ['Dani', 'IW_2026-10-24_Blue_Look_JR3A4500_V3.jpg']
]) {
  const path = `Pictures/optimized/${name}`;
  assert.ok(gallery.includes(`src="${path}" alt="${member}"`), `${member} card uses the requested photo`);
  const bytes = fs.readFileSync(path);
  assert.equal(bytes[0], 0xff, `${member} asset starts with a JPEG marker`);
  assert.equal(bytes[1], 0xd8, `${member} asset starts with a JPEG marker`);
  assert.ok(bytes.length < 1024 * 1024, `${member} asset is under 1 MB`);
}

assert.match(styles, /gallery-image-michal\s*\{\s*object-position:\s*center top;/u);
for (const previous of ['Pictures/optimized/ophelia2.webp', 'Pictures/Richard1.jpeg', 'Pictures/optimized/dani1.webp']) {
  assert.ok(fs.existsSync(previous), `Previous photo retained: ${previous}`);
}
console.log('Gallery photo checks passed.');
