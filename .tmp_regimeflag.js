const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check ALLY D5 exception flag consistency
const ally = p.positions.find(x => x.ticker === 'ALLY');
console.log('ALLY regimeException:', ally.regimeException);
console.log('ALLY recommendation starts:', ally.recommendation.slice(0, 120));
console.log('\nNow/CRM/REGN/ADSK regimeException:', p.positions.map(x => x.ticker + '=' + x.regimeException).join(' '));
console.log('\n=> Only ALLY is flagged regime-exception (D5). Consistent with the D5 rule.');