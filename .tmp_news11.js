const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb = {};
vm.createContext(sb);
vm.runInContext(s + '\n;this.__N = NEWS;', sb);
const arr = sb.__N;
// Count by date
const byDate = {};
for (const n of arr) byDate[n.date] = (byDate[n.date] || 0) + 1;
console.log('entries per date (last 15):');
Object.keys(byDate).sort().reverse().slice(0, 15).forEach(d => console.log(' ', d, byDate[d]));
console.log('\nmax date:', arr.map(n => n.date).sort().pop());
console.log('\n12/21-12/25 entries:', arr.filter(n => n.date >= '2026-12-21').length);