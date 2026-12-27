const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb = {};
vm.createContext(sb);
vm.runInContext(s + '\n;this.__N = NEWS_DATA;', sb);
const arr = sb.__N;
console.log('entries:', arr.length);
for (const n of arr.slice(-10)) {
  console.log('\n---', n.date, '|', (n.title || '').slice(0, 250));
  console.log('  impact:', n.impact, '| tickers:', (n.tickers || []).join(','));
  console.log('  url:', (n.url || '').slice(0, 160));
}
console.log('\n=== max date in list ===');
const dates = arr.map(n => n.date).filter(Boolean).sort();
console.log(dates[0], '->', dates[dates.length - 1]);