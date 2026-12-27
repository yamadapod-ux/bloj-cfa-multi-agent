const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
const re = /## 📊 Portfolio Review — 2026-12-21/g;
const m = pm.match(re);
console.log('12-21 section at', m && m.index, 'of', pm.length);
if (m) {
  const start = m.index;
  console.log(pm.slice(start, start + 7000));
}