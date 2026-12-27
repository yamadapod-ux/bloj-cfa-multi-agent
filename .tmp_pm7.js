const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
const i = pm.indexOf('## 📊 Portfolio Review — 2026-12-24');
console.log('12-24 section header at', i, 'total', pm.length);
if (i > 0) console.log(pm.slice(i, i + 6000));
else console.log('not found; searching variants');
for (const p of ['2026-12-24', 'Dec 24 2026', '2026-12-25', 'Dec 25 2026']) console.log(p, '->', pm.indexOf(p));