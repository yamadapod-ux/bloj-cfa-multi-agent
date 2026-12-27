const fs = require('fs'), vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P = PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== positions full ===');
for (const x of p.positions) console.log(JSON.stringify(x).slice(0, 900), '\n');

console.log('=== watchlist (13) tickers ===');
for (const w of p.watchlist) console.log(' ', w.ticker, '|', w.status || w.stage || '', '|', (w.targetDate || w.targetAnalysisDate || '').slice(0, 10));

console.log('\n=== priceWatch / lastUpdated per position ===');
for (const x of p.positions) console.log(' ', x.ticker, 'updated', x.priceUpdated, 'fvVerifiedDate', x.fvVerifiedDate, 'MOS', x.mos, 'conviction', x.conviction);