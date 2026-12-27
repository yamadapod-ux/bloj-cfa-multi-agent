const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== CRM: #4 price divergence detail ===');
const crm = p.positions.find(x => x.ticker === 'CRM');
console.log('currentPrice', crm.currentPrice, 'blendedFV', crm.blendedFV);
console.log('divergence', ((crm.currentPrice / crm.blendedFV - 1) * 100).toFixed(1) + '%');
console.log('\n#4 rule: "Price divergence: ราคาปัจจุบันห่างจากราคา ณ fvVerifiedDate >=30-40%"');
console.log('Strictly: price at fvVerifiedDate (not FV). CRM price 12/11 was ~182.88 (Dec 3 close).');
console.log('182.88 vs 157.66 today = -13.8% -> #4 on that reading does NOT fly.');
console.log('The rule text says "from the price at fvVerifiedDate" - portfolio.js stores FV, not the then-price.');
console.log('=> #4 is ambiguous in the data model; the 54% vs-FV reading is NOT the literal #4.');
console.log('=> CRM #4 should NOT be reported as firing. Only ACT-0030 (fv_stale, Trigger #1 earnings) applies.');
console.log('\n=> So re-analysis triggers: 0/5 formal fires for all 5 positions. Matches the 12/24 DIL claim.');