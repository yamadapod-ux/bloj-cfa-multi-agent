const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Baseline cross-check: 12/23 closes per Longbridge/other
const base = { NOW: 78.08, CRM: 153.80, REGN: 1043.34, ADSK: 215.80, ALLY: 37.81 };
const px = { NOW: 80.26, CRM: 156.67, REGN: 1049.51, ADSK: 218.67, ALLY: 38.25 };
console.log('=== 12/24 vs 12/23 (per DIL) ===');
for (const t of Object.keys(px)) {
  const chg = ((px[t] / base[t] - 1) * 100);
  console.log(' ', t, base[t], '->', px[t], chg.toFixed(2) + '%');
}
console.log('\n=== DIL says NOW 79.31 is Dec 19; 78.08 is Dec 23; 80.26 is Dec 24 ===');
console.log('=> Three different dates in positions[]/summary vs DIL. Staleness confirmed.');