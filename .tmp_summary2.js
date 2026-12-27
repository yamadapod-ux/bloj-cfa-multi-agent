const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== consistency check: summary.sp500Current vs 12/24 close ===');
console.log('summary.sp500Current:', p.summary.sp500Current, '(12/18 close)');
console.log('12/24 close:', 7430.93);
console.log('summary.alpha:', p.summary.alpha, '| 12/24 alpha would be -0.25%');
console.log('\n=== summary.totalValue vs 12/24 total ===');
console.log('summary.totalValue:', p.summary.totalValue, '| 12/24:', 10017.73);
console.log('\n=== summary.investedValue ===');
console.log(p.summary.investedValue, '| 12/24:', 1359.02);
console.log('\n=== summary.currentCash ===');
console.log(p.summary.currentCash, '(matches 12/24 cash 8,658.71 — cash unchanged by design)');
console.log('\n=> summary block is a 12/21 snapshot. The 12/24 re-mark did NOT update it.');
console.log('   Only dataIntegrityLog carries the 12/24 numbers.');