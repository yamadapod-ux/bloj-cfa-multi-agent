const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// Find the last entry before 12/15 and check whether 12/16-12/20 exist
const all = arr.map(x => x.date);
console.log('all dates sorted unique:', [...new Set(all)].sort().join(', '));
console.log('\ncount per date for 12/01+:');
const c = {};
for (const d of all) if (d >= '2026-12-01') c[d] = (c[d] || 0) + 1;
console.log(c);