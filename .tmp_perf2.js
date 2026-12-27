const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// performanceHistory schema
console.log('performanceHistory[0] keys:', Object.keys(p.performanceHistory[0]));
console.log('last entry keys:', Object.keys(p.performanceHistory[p.performanceHistory.length - 1]));
console.log('\nlast entry:', p.performanceHistory[p.performanceHistory.length - 1]);
console.log('\ntradeLog[0] keys:', Object.keys(p.tradeLog[0]));
console.log('last trade:', p.tradeLog[p.tradeLog.length - 1]);
console.log('\nclosedPositions[0]:', p.closedPositions[0]);
console.log('\npriceAudit[0]:', p.priceAudit[0]);