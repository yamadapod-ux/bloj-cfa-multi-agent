const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Overall DIL schema audit
const byKey = {};
for (const e of p.dataIntegrityLog) {
  const k = Object.keys(e).sort().join(',');
  byKey[k] = (byKey[k] || 0) + 1;
}
console.log('DIL schema variants:');
for (const [k, v] of Object.entries(byKey)) console.log(' ', v, 'entries ->', k);
console.log('\ntotal DIL entries:', p.dataIntegrityLog.length);
console.log('\nlatest 3 dates:', p.dataIntegrityLog.slice(-3).map(e => e.date).join(', '));