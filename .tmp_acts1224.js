const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check whether 12/24 entry came with an ACT ledger item
const j = JSON.parse(fs.readFileSync(root + '/portfolio/actions.json', 'utf8'));
console.log('items created on 2026-12-24:');
for (const i of j.items.filter(x => (x.history || []).some(h => h.date === '2026-12-24' && h.action === 'created'))) {
  console.log(' ', i.id, i.type, '|', i.title.slice(0, 160));
}
console.log('\nitems created 2026-12-25:');
for (const i of j.items.filter(x => (x.history || []).some(h => h.date === '2026-12-25' && h.action === 'created'))) {
  console.log(' ', i.id, i.type, '|', i.title.slice(0, 160));
}