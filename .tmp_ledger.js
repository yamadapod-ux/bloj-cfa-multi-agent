const fs = require('fs');
const root = __dirname;
// Verify check-triggers' idempotency rule for ACT-0050: it looks for an open regime_recall item whose title includes 'VIX tier เปลี่ยน'
const j = JSON.parse(fs.readFileSync(root + '/portfolio/actions.json', 'utf8'));
const open = j.items.filter(i => i.status === 'open');
console.log('open items:', open.length);
console.log('\nopen regime_recall items:');
for (const i of open.filter(x => x.type === 'regime_recall')) console.log(' ', i.id, '|', i.title.slice(0, 120));
console.log('\nlast vix_tier note across items:');
const notes = [];
for (const i of j.items) for (const h of (i.history || [])) if (h.detail && h.detail.startsWith('vix_tier:')) notes.push([i.id, h.date, h.detail]);
console.log(notes.slice(-4));