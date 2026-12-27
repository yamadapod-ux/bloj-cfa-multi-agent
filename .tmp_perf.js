const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;
console.log('=== performanceHistory last 5 ===');
for (const h of p.performanceHistory.slice(-5)) {
  console.log(' ', h.date, 'value', h.portfolioValue, 'cash', h.cash, 'invested', h.investedValue, 'alpha', h.alpha, 'updated', h.lastUpdated);
}
console.log('\n=== tradeLog last 3 ===');
for (const t of p.tradeLog.slice(-3)) console.log(' ', t.date, t.ticker, t.action, t.shares, t.price);
console.log('\n=== closedPositions count:', p.closedPositions.length);
console.log('=== priceAudit count:', p.priceAudit.length);
console.log('=== watchlist count:', p.watchlist.length);