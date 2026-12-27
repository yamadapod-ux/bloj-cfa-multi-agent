const fs = require('fs');
const root = __dirname;
const j = JSON.parse(fs.readFileSync(root + '/portfolio/actions.json', 'utf8'));
console.log('ledger items:', j.items.length, '| open:', j.items.filter(i => i.status === 'open').length);
console.log('\nAll open items:');
for (const i of j.items.filter(x => x.status === 'open')) {
  console.log('\n', i.id, '|', i.type, '| owner', i.owner, '| due', i.due, '|', i.status);
  console.log('  title:', i.title.slice(0, 300));
  if (i.hold_until) console.log('  hold_until:', i.hold_until);
}
console.log('\n\nOverdue (past due, still open):');
const bkk = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
console.log('today:', bkk);
for (const i of j.items.filter(x => x.status === 'open' && x.due && x.due < bkk)) {
  console.log(' ', i.id, 'due', i.due, 'overdue by', Math.round((new Date(bkk) - new Date(i.due)) / 86400000) + 'd');
}