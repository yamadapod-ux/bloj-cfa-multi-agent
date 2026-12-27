const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// Check for an existing NOW/CRM LEGAL entry pattern to model new entries
console.log('existing LEGAL entries:');
for (const x of arr) if (x.category === 'LEGAL') console.log(' ', x.date, x.impact, '|', (x.headline || '').slice(0, 200));
console.log('\n=> model new entries on this pattern.');