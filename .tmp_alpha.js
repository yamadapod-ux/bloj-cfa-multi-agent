const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Verify alpha math with 12/24 data
const sp500AtInception = 7398.93;
const sp500Now = 7430.93;
const sp500Return = (sp500Now / sp500AtInception - 1) * 100;
const total = 10017.73;
const portfolioReturn = (total / 10000 - 1) * 100;
console.log('S&P return 12/24:', sp500Return.toFixed(2) + '%');
console.log('portfolio return:', portfolioReturn.toFixed(2) + '%');
console.log('alpha:', (portfolioReturn - sp500Return).toFixed(2) + '%');
console.log('\nDIL says sp500Return +0.43%, alpha -0.25%');
console.log('\n=> +0.43% implies sp500AtInception 7401.60 (7430.93/1.0043).');
console.log('   Or 12/23 base 7378.44 -> 7430.93 = +0.71%. Neither is +0.43%.');
console.log('   +0.43% could be 7,399.00 -> 7,430.93 (inception 7398.93 = +0.43%).');
console.log('   Check: 7430.93/7398.93 - 1 =', ((7430.93 / 7398.93) - 1) * 100, '%');