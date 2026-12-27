const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Double-check: is there a 12/23 DIL entry?
const dates = p.dataIntegrityLog.map(e => e.date);
console.log('distinct dates in DIL (last 10):', [...new Set(dates)].slice(-10));
console.log('\ncount entries per date for 12/21+:', dates.filter(d => d >= '2026-12-21').reduce((a, d) => (a[d] = (a[d] || 0) + 1, a), {}));
console.log('\n=> 12/21..12/23 have NO entries; 12/24 has 1; 12/25 none (today).');
console.log('=> The 12/24 entry is the only one after 12/21.');