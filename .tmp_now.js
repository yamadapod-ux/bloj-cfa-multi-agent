const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Confirm ACT-0014 exists with hold_until 2026-12-31 for NOW
const j = JSON.parse(fs.readFileSync(root + '/portfolio/actions.json', 'utf8'));
const act14 = j.items.filter(i => i.ticker === 'NOW');
console.log('NOW-related ledger items:');
for (const i of act14) console.log(' ', i.id, i.type, i.status, 'hold_until', i.hold_until || '-', '|', i.title.slice(0, 100));
console.log('\ncheck-triggers uses: items where type=stop_loss AND ticker=NOW AND hold_until >= today');
const sl = j.items.filter(i => i.type === 'stop_loss' && i.ticker === 'NOW');
console.log('stop_loss items for NOW:', sl.length);
console.log('any with hold_until >= 2026-12-25:', sl.filter(i => i.hold_until && i.hold_until >= '2026-12-25').length);