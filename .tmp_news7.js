const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
// find the actual variable name
const names = [...s.matchAll(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\[/gm)].map(m => m[1]);
console.log('top-level array consts:', names);
const sb = {};
vm.createContext(sb);
vm.runInContext(s + '\n;this.__N = ' + (names[0] || 'null') + ';', sb);
const arr = sb.__N;
console.log('entries:', arr ? arr.length : 'null');
if (arr) {
  console.log('\nlast 8:');
  for (const n of arr.slice(-8)) {
    console.log('\n---', n.date, '|', (n.title || '').slice(0, 250));
    console.log('  impact:', n.impact, '| tickers:', (n.tickers || []).join(','));
    console.log('  url:', (n.url || '').slice(0, 160));
  }
  const dates = arr.map(n => n.date).filter(Boolean).sort();
  console.log('\ndate range:', dates[0], '->', dates[dates.length - 1]);
}