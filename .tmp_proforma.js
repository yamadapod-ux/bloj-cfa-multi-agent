const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Apply 12/24 closes to compute P&L, weights, total, alpha (beta = sp500Return from 12/24)
const px = { NOW: 80.26, CRM: 156.67, REGN: 1049.51, ADSK: 218.67, ALLY: 38.25 };
const prev = { NOW: 79.31, CRM: 157.66, REGN: 1029.90, ADSK: 222.76, ALLY: 36.54 };
const shares = { NOW: 1, CRM: 3, REGN: 0.42, ADSK: 1.2, ALLY: 2.76 };

let mv = 0, retSum = 0;
const rows = [];
for (const t of Object.keys(px)) {
  const x = p.positions.find(y => y.ticker === t);
  const m = shares[t] * px[t];
  mv += m;
  const chg = ((px[t] / prev[t]) - 1) * 100;
  const fvChg = ((px[t] / x.blendedFV) - 1) * 100;
  rows.push({ t, m, chg: fvChg, mos: x.mosPct, conv: x.conviction });
}
const cash = 8658.71;
const total = mv + cash;
console.log('=== 12/24 pro-forma (using 12/24 closes) ===');
for (const r of rows) console.log(' ', r.t, 'mv', r.m.toFixed(2), 'price-vs-FV', r.chg.toFixed(2) + '%', 'MOS', r.mos, 'conv', r.conv);
console.log('\ninvested:', mv.toFixed(2), 'cash:', cash, 'total:', total.toFixed(2));
console.log('cashPct:', (cash / total * 100).toFixed(2));
console.log('\nvs summary block (12/21): total 10011.72, cash 8658.71, invested 1353.01');
console.log('delta total:', (total - 10011.72).toFixed(2));
console.log('\nNote: 12/24 DIL said total 10,017.73 / invested 1,359.02 / cash 8,658.71 / alpha -0.25%');
console.log('My pro-forma total:', total.toFixed(2), 'invested', mv.toFixed(2));
console.log('=> difference vs DIL:', (total - 10017.73).toFixed(2), '(DIL may use slightly different share counts or ALLY 2.76 sh)');