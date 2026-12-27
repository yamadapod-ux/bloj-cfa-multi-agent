const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;
console.log('12/21 entry 1: keys', Object.keys(p.dataIntegrityLog.find(x => x.date === '2026-12-21')));
console.log('\n12/24 entry: keys', Object.keys(p.dataIntegrityLog.find(x => x.date === '2026-12-24')));
console.log('\n=> 12/21 entries have NO severity/ticker fields; 12/24 has all 4. Inconsistent schema.');