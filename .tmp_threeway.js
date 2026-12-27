const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== positions[] vs 12/24 DIL: per position ===');
const d = { NOW: 80.26, CRM: 156.67, REGN: 1049.51, ADSK: 218.67, ALLY: 38.25 };
for (const x of p.positions) {
  console.log(x.ticker, '| live', x.currentPrice, '| DIL', d[x.ticker], '| diff', (d[x.ticker] - x.currentPrice).toFixed(2));
}
console.log('\n=== summary block ===');
console.log('totalValue', p.summary.totalValue, 'invested', p.summary.investedValue, 'cash', p.summary.currentCash, 'lastUpdated', p.summary.lastUpdated);
console.log('DIL says total 10,017.73 invested 1,359.02 cash 8,658.71');
console.log('\n=> summary still 12/21 numbers; positions[] still 12/19; DIL says 12/24. Three-way inconsistency.');