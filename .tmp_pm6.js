const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
const idx = pm.indexOf('2026-12-20');
console.log('2026-12-20 at', idx);
if (idx > 0) console.log(pm.slice(idx - 200, idx + 6000));