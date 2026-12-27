const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(s + '\n;this.__N = (typeof NEWS_DATA !== "undefined") ? NEWS_DATA : (typeof NEWS_ITEMS !== "undefined") ? NEWS_ITEMS : null;', sandbox);
const arr = sandbox.__N;
console.log('entries:', arr ? arr.length : 'null');
if (arr) {
  console.log('last 8:');
  for (const n of arr.slice(-8)) {
    console.log('\n---', n.date, '|', (n.title || '').slice(0, 200));
    console.log('  impact:', n.impact, '| tickers:', (n.tickers || []).join(','));
    console.log('  url:', (n.url || '').slice(0, 150));
  }
}