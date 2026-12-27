const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
const i = pm.indexOf('2026-12-21');
console.log('index', i, 'of', pm.length);
// The section header may differ. Print around the occurrence if >0
if (i > 0) console.log(pm.slice(Math.max(0, i - 400), i + 8000));