const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check Re-Analysis Trigger Rule (5 triggers) for each OPEN position
console.log('=== Re-Analysis Trigger Check (per portfolio.js fields) ===');
const today = '2026-12-25';
for (const x of p.positions) {
  if (!x.status || !String(x.status).startsWith('OPEN')) continue;
  const fvDate = x.fvVerifiedDate;
  const age = Math.round((new Date(today) - new Date(fvDate)) / 86400000);
  const mos = x.mosPct;
  const price = x.currentPrice;
  const fv = x.blendedFV;
  const divergence = Math.abs((price / fv - 1) * 100);
  console.log('\n' + x.ticker + ': fvVerifiedDate ' + fvDate + ' (age ' + age + 'd), MOS ' + mos + '%, price ' + price + ', FV ' + fv + ', price-vs-FV ' + divergence.toFixed(1) + '%');
  const t1 = age >= 0; // earnings-driven: needs earnings date — not in fields, note unknown
  const t2 = age > 90 && mos != null && mos < 0;
  const t4 = divergence >= 30 || divergence >= 40;
  console.log('  #2 stale+MOS flip (age>90 & MOS<0):', t2, age > 90 ? '(age>90)' : '(age<=90)');
  console.log('  #4 price divergence >=30-40% from FV:', t4, '(' + divergence.toFixed(1) + '%)');
}