const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;

// Was ADSK upgrade (11/13, PT 265->310) logged? Yes. Was a similar 12/24 upgrade logged? No.
// Check if news.js has a cap on items per ticker or an exclusion rule
console.log('entries per ticker (top 10):');
const per = {};
for (const x of arr) for (const t of (x.tickers || [])) per[t] = (per[t] || 0) + 1;
Object.entries(per).sort((a, b) => b[1] - a[1]).slice(0, 12).forEach(([t, c]) => console.log(' ', t, c));
console.log('\n=> NVDA dominates (many items). ADSK only 1 (11/13). REGN 2 (11/11, 11/02).');
console.log('=> So a 12/24 ADSK upgrade would NOT duplicate an existing entry. It should have been logged.');