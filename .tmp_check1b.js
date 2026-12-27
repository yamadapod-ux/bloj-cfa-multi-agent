const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== Check 1 scan (live portfolio.js) ===');
let any = false;
for (const x of p.positions) {
  if (!x.status || !String(x.status).startsWith('OPEN')) continue;
  if (typeof x.stopDistancePct !== 'number') continue;
  const breach = x.stopDistancePct <= 0;
  if (breach) any = true;
  console.log(' ', x.ticker, 'stopDist', x.stopDistancePct, 'price', x.currentPrice, 'stop', x.stopLoss, '-> breach:', breach, '| status:', x.status);
}
console.log('\nany breach:', any);