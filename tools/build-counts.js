// Writes counts.js so the hub works from file:// (no server, no fetch). Run: node tools/build-counts.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const out = {};
for (const d of fs.readdirSync(root).filter(n => n.endsWith('Guide'))) {
  const f = path.join(root, d, 'data.js');
  if (!fs.existsSync(f)) continue;
  out[d] = new Function(fs.readFileSync(f, 'utf8') + ';return ALL_CONCEPTS.length')();
}
fs.writeFileSync(path.join(root, 'counts.js'), 'window.COURSE_TOTALS = ' + JSON.stringify(out) + ';\n');
console.log(out);
