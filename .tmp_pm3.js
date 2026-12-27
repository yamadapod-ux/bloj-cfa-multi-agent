const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
// find sections containing 2026-12-24 or 12/24
const idx = pm.indexOf('2026-12-24');
console.log('first 2026-12-24 at char', idx);
// print surrounding
if (idx > 0) console.log(pm.slice(Math.max(0, idx - 500), idx + 3000));