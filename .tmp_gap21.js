const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
console.log('=== 12/15-12/20 entries (the only recent ones) ===');
for (const x of arr.slice(0, 8)) console.log('\n', x.date, x.category, x.impact, (x.tickers || []).join(','));
console.log('\nsummary len:', x.summary ? x.summary.length : 0);