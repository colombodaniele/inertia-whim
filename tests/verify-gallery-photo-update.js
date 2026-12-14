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
  ['Ophelia', 'IW_2026-10-24_Blue_Look_JR3A4457_V3-colour-v5.webp'],
  ['Richard', 'IW_2026-10-24_Blue_Look_JR3A4609_V3.jpg'],
  ['Dani', 'IW_2026-10-24_Blue_Look_JR3A4500_V3-keyboard-blue.webp']
]) {
  const path = `Pictures/optimized/${name}`;
  assert.ok(gallery.includes(`src="${path}" alt="${member}"`), `${member} card uses the requested photo`);
  const bytes = fs.readFileSync(path);
  // Lossless WebP preserves the approved deterministic colour edits exactly.
  if (name.endsWith('.webp')) {
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.ok(bytes.length < 2 * 1024 * 1024, `${member} lossless asset is under 2 MB`);
  } else {
    assert.equal(bytes[0], 0xff, `${member} asset starts with a JPEG marker`);
    assert.equal(bytes[1], 0xd8, `${member} asset starts with a JPEG marker`);
    assert.ok(bytes.length < 1024 * 1024, `${member} asset is under 1 MB`);
  }
}

assert.match(styles, /gallery-image-michal\s*\{\s*object-position:\s*center top;/u);
// Do not apply the old global blue filter over Ophelia's selective colour edit.
const opheliaStyle = styles.match(/\.featured-photo img\.gallery-image-ophelia-blue\s*\{([^}]+)\}/u)?.[1];
assert.ok(opheliaStyle);
assert.doesNotMatch(opheliaStyle, /filter\s*:/u);
assert.match(opheliaStyle, /transform:\s*scale\(1\.75\)/u);
for (const previous of ['Pictures/optimized/ophelia2.webp', 'Pictures/Richard1.jpeg', 'Pictures/optimized/dani1.webp']) {
  assert.ok(fs.existsSync(previous), `Previous photo retained: ${previous}`);
}
console.log('Gallery photo checks passed.');
