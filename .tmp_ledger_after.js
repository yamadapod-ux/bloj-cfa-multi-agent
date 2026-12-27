const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Confirm nothing changed in ledger this run (check-triggers ran, fired 0)
const j = JSON.parse(fs.readFileSync(root + '/portfolio/actions.json', 'utf8'));
console.log('items:', j.items.length, 'next_seq', j.next_seq, 'open', j.items.filter(i => i.status === 'open').length);
console.log('\nopen:');
for (const i of j.items.filter(x => x.status === 'open')) console.log(' ', i.id, i.type, i.owner, i.due || '-');
console.log('\nACT-0050 history last 3:');
const a = j.items.find(x => x.id === 'ACT-0050');
for (const h of a.history.slice(-3)) console.log(' ', h.date, h.action, h.detail.slice(0, 150));