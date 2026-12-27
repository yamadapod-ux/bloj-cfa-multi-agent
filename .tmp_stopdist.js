const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Verify NOW stopDist at 12/24: 80.26 vs stop 93 -> (93-80.26)/93
const now = p.positions.find(x => x.ticker === 'NOW');
console.log('NOW stopLoss', now.stopLoss, 'currentPrice', now.currentPrice, 'stopDist', now.stopDistancePct);
console.log('recomputed: ((93 - 80.26)/93)*100 =', (((93 - 80.26) / 93) * 100).toFixed(2));
console.log('=> 12/24 DIL says -13.70%; live field says -14.72% (12/19 price 79.31).');
console.log('\nCRM stopLoss', crm_stop = p.positions.find(x => x.ticker === 'CRM').stopLoss);
const crm = p.positions.find(x => x.ticker === 'CRM');
console.log('CRM recomputed at 156.67:', (((144.8 - 156.67) / 144.8) * 100).toFixed(2));
console.log('DIL says 8.20% -> matches ((144.8-156.67)/144.8)');
console.log('live field 8.88 -> matches 157.66');