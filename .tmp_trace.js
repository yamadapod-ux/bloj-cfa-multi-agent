const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Reconcile: 12/23 closes are NOT in positions[] either (12/19). So where would 78.08/153.80/1043.34/215.80/37.81 come from?
// They're from the 12/24 review's own lookup (DIL). Check if any array holds 12/23 values.
console.log('=== search portfolio.js for 12/23-era prices ===');
for (const v of [78.08, 153.8, 1043.34, 215.8, 37.81]) {
  console.log(v, 'appears', (fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8').split(String(v)).length - 1), 'times');
}
console.log('\n=== search positions.md for 78.08/153.80/1043.34/215.80/37.81 ===');
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
for (const v of ['78.08', '153.80', '1043.34', '215.80', '37.81']) {
  console.log(v, '->', pm.indexOf(v));
}