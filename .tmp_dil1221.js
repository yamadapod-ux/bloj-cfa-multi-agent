const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;
console.log('12/21 entries:');
for (const e of p.dataIntegrityLog.filter(x => x.date === '2026-12-21')) {
  console.log('\n[' + e.severity + ']\n', e.issue.slice(0, 800));
}