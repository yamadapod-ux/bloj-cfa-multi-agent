const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;
const px = { NOW: 80.26, CRM: 156.67, REGN: 1049.51, ADSK: 218.67, ALLY: 38.25 };
const shares = { NOW: 1, CRM: 3, REGN: 0.42, ADSK: 1.2, ALLY: 2.76 };
let mv = 0;
console.log('=== 12/24 weights (invested/total) ===');
for (const t of Object.keys(px)) {
  const x = p.positions.find(y => y.ticker === t);
  const m = shares[t] * px[t];
  mv += m;
  console.log(' ', t, 'mv', m.toFixed(2), 'weight of total', (m / 10017.73 * 100).toFixed(2) + '%');
}
const cash = 8658.71;
const total = mv + cash;
console.log('\ntotal', total.toFixed(2), 'invested', mv.toFixed(2), 'cashPct', (cash / total * 100).toFixed(2));
console.log('\n=== Re-Analysis triggers with 12/24 prices (unchanged FV) ===');
for (const t of Object.keys(px)) {
  const x = p.positions.find(y => y.ticker === t);
  const div = Math.abs((px[t] / x.blendedFV - 1) * 100);
  console.log(' ', t, 'price/FV divergence', div.toFixed(1) + '%', 'MOS', x.mosPct, 'fvAge', ((new Date('2026-12-25') - new Date(x.fvVerifiedDate)) / 86400000).toFixed(0) + 'd');
}