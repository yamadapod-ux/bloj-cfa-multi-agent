const fs = require('fs');
const root = __dirname;
// Read positions + watchlist + last portfolio.js update, and check the DECISIONS log tail for 12/24-12/25
const vm = require('vm');
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;
console.log('=== portfolio.js last DIL entries (2026-12-22 onward) ===');
for (const e of p.dataIntegrityLog.slice(-4)) {
  console.log('\n[' + e.date + ']', e.ticker, '|', e.severity);
  console.log(e.issue.slice(0, 600));
}
console.log('\n=== positions priceUpdated ===');
for (const x of p.positions) console.log(' ', x.ticker, 'priceUpdated', x.priceUpdated, 'currentPrice', x.currentPrice);