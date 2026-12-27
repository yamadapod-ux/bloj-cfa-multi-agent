const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Where does the dashboard read totals? If from summary, dashboard shows stale 12/21.
// Check for any derived/total fields used by dashboard/index.html
console.log('summary keys:', Object.keys(p.summary));
console.log('\ntotalValue', p.summary.totalValue, '= cash', p.summary.currentCash, '+ invested', p.summary.investedValue, '=', p.summary.currentCash + p.summary.investedValue);
console.log('\n=> internally consistent with 12/21, but 6.01 below the 12/24 re-mark.');
console.log('\nIf CIO opens dashboard today, it shows:');
console.log('  total $10,011.72 / alpha +1.44% / lastUpdated 2026-12-21');
console.log('while the ledger (dataIntegrityLog) records 12/24: $10,017.73 / alpha -0.25%.');
console.log('=> Dashboard and ledger disagree by 1 session.');