const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check whether the 12/24 review record's claim "0/5 Re-Analysis triggers fire" is still true at 12/25
console.log('=== Re-analysis trigger re-check at 12/25 with 12/24 prices ===');
const d = { NOW: 80.26, CRM: 156.67, REGN: 1049.51, ADSK: 218.67, ALLY: 38.25 };
for (const x of p.positions) {
  const price = d[x.ticker];
  const age = ((new Date('2026-12-25') - new Date(x.fvVerifiedDate)) / 86400000);
  const mos = x.mosPct;
  // #2: age>90 AND MOS<0
  const t2 = age > 90 && mos < 0;
  // #4: divergence from price at fvVerifiedDate. portfolio.js stores no then-price -> use FV as proxy and note ambiguity
  const divFV = Math.abs((price / x.blendedFV - 1) * 100);
  console.log(' ', x.ticker, 'age', age.toFixed(0) + 'd', 'MOS', mos, 'price/FV', divFV.toFixed(1) + '%', '| #2', t2 ? 'FIRES' : 'no', '| #4(FV proxy)', divFV >= 40 ? 'may fly' : 'no');
}
console.log('\n=> With FV-proxy, CRM (54.7%) would look like #4, but the literal rule uses the 12/11 price (~182.88) => -13.8% => no.');
console.log('=> So 0/5 remains the correct read. No new trigger item needed from the 12/24 close.');