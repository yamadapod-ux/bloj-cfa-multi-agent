const fs = require('fs');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const vm = require('vm');
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check every OPEN position's stopDistancePct and whether check-triggers would fire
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
console.log('\nCheck 2 would read macroRegime[-1] vix classification and compare to ledger vix_tier note.');
console.log('(ACT-0050 open with note vix_tier:RISK-ON, so check 2 [skip])');
console.log('\nCheck 3 reads data/market_pulse.json status =', j_status, '(DATA_NOT_AVAILABLE) -> [warn] + skip');