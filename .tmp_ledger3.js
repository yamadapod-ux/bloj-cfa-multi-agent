const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== action ledger ACT-0030 / ACT-0041 / ACT-0046 full ===');
const j = JSON.parse(fs.readFileSync(root + '/portfolio/actions.json', 'utf8'));
for (const id of ['ACT-0030', 'ACT-0041', 'ACT-0046', 'ACT-0050', 'ACT-0051', 'ACT-0056']) {
  const i = j.items.find(x => x.id === id);
  console.log('\n=== ' + id + ' | ' + i.status + ' | owner ' + i.owner + ' | due ' + i.due + ' ===');
  console.log(i.title);
  console.log('history entries:', (i.history || []).length);
  const last = (i.history || []).slice(-2);
  for (const h of last) console.log('  ' + h.date + ' ' + h.action + ': ' + h.detail.slice(0, 300));
}