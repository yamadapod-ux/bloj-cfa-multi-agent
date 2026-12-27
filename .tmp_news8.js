const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb = {};
vm.createContext(sb);
vm.runInContext(s + '\n;this.__N = NEWS; this.__A = NEWS_ARCHIVED_MONTHS;', sb);
console.log('NEWS length:', sb.__N.length, 'ARCHIVED_MONTHS:', JSON.stringify(sb.__A).slice(0, 400));
console.log('\nfirst entry keys:', Object.keys(sb.__N[0] || {}));
console.log('\nlast 6 entries:');
for (const n of sb.__N.slice(-6)) {
  console.log('\n---', n.date, '|', (n.title || '').slice(0, 300));
  console.log('  impact:', n.impact, '| tickers:', (n.tickers || []).join(','));
  console.log('  url:', (n.url || '').slice(0, 160));
}
const dates = sb.__N.map(n => n.date).filter(Boolean).sort();
console.log('\ndate range:', dates[0], '->', dates[dates.length - 1]);