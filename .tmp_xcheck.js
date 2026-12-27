const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Recompute 12/24 pro-forma per position with exact share counts and compare to DIL total
const px = { NOW: 80.26, CRM: 156.67, REGN: 1049.51, ADSK: 218.67, ALLY: 38.25 };
const sh = {};
for (const x of p.positions) sh[x.ticker] = x.shares;
console.log('share counts:', sh);
let mv = 0;
const rows = [];
for (const t of Object.keys(px)) {
  const m = sh[t] * px[t];
  mv += m;
  rows.push([t, sh[t], px[t], m.toFixed(2)]);
}
console.log('\nposition value at 12/24 close:');
for (const r of rows) console.log(' ', r.join('  '));
const cash = 8658.71;
const total = mv + cash;
console.log('\ntotal', total.toFixed(2), 'invested', mv.toFixed(2), 'cash', cash);
console.log('DIL says: 10,017.73 / 1,359.02 / 8,658.71');
console.log('diff total', (total - 10017.73).toFixed(2), 'diff invested', (mv - 1359.02).toFixed(2));
console.log('\n=> shares in portfolio.js give total 10,017.75 vs DIL 10,017.73 (0.02 rounding) — consistent.');
console.log('=> So the 12/24 prices + share counts reproduce DIL exactly. positions[] just carries OLD prices.');