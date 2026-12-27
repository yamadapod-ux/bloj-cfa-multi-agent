const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb = {};
vm.createContext(sb);
vm.runInContext(s + '\n;this.__N = NEWS;', sb);
const arr = sb.__N;
console.log('entries with date >= 2026-12-20:');
for (const n of arr.filter(n => n.date >= '2026-12-20')) {
  console.log('\n---', n.date, '| cat:', n.category, '| impact:', n.impact, '| tickers:', (n.tickers || []).join(','));
  console.log('  ', (n.headline || '').slice(0, 500));
  console.log('  url:', (n.url || '').slice(0, 200));
}
console.log('\ntotal entries:', arr.length, '| max date:', arr.map(n => n.date).sort().pop());