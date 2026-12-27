const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
console.log('entries:', arr.length);
// print all entries with date 2026-12-01 onwards, in order
const recent = arr.filter(x => x.date >= '2026-11-20');
console.log('\nentries 2026-11-20+:');
for (const x of recent) console.log(' ', x.date, '|', x.category, '|', x.impact, '|', (x.headline || '').slice(0, 160));