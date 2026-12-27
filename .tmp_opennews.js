const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// Entries for the 5 OPEN tickers since 12/15
const open = ['NOW', 'CRM', 'REGN', 'ADSK', 'ALLY'];
console.log('=== entries mentioning OPEN tickers since 2026-12-15 ===');
for (const x of arr) {
  if (x.date < '2026-12-15') continue;
  const tickers = x.tickers || [];
  if (tickers.some(t => open.includes(t))) {
    console.log('\n', x.date, '|', x.category, '|', x.impact, '|', tickers.join(','));
    console.log('  ', (x.headline || '').slice(0, 300));
  }
}