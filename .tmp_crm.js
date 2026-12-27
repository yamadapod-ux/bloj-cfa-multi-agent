const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== CRM Re-Analysis Trigger #2 vs #5 (live fields) ===');
const crm = p.positions.find(x => x.ticker === 'CRM');
console.log('fvVerifiedDate:', crm.fvVerifiedDate, 'age as of 2026-12-25:', ((new Date('2026-12-25') - new Date(crm.fvVerifiedDate)) / 86400000).toFixed(0) + 'd');
console.log('mosPct:', crm.mosPct, '(positive -> #2 compound NOT met)');
console.log('price vs blendedFV: ', ((crm.currentPrice / crm.blendedFV - 1) * 100).toFixed(1) + '%');
console.log('\n#4 threshold: >=30-40% divergence from fvVerifiedDate price');
console.log('CRM price 157.66 vs FV 345.77 = -54.4% -> #4 FLIES');
console.log('\n=> CRM #4 (price divergence) FLIES at 12/24 prices too: 156.67 vs 345.77 = -54.7%');
console.log('   This was already flagged via ACT-0030 (fv_stale) but ACT-0030 is titled Trigger #1 earnings,');
console.log('   not #4 divergence. The ledger does not have a CRM #4-specific item.');
console.log('\n=== ALLY / REGN / ADSK / NOW #4 ===');
for (const t of ['NOW', 'REGN', 'ADSK', 'ALLY']) {
  const x = p.positions.find(y => y.ticker === t);
  const div = Math.abs((x.currentPrice / x.blendedFV - 1) * 100);
  console.log(' ', t, 'divergence', div.toFixed(1) + '%', '-> #4', div >= 30 ? 'FLIES' : 'no');
}