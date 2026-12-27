const fs = require('fs'), vm = require('vm');
const code = fs.readFileSync('dashboard/macroRegime.js', 'utf8') + '\n;this.__M = MACRO_REGIME_HISTORY;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const h = sb.__M;
console.log('history len:', h.length);
for (const e of h.slice(-8)) {
  console.log(JSON.stringify({
    date: e.date,
    regime: e.regime,
    vix: e.indicators && e.indicators.vix,
    curve: e.indicators && e.indicators.curve,
    hy: e.indicators && e.indicators.hy,
    fed: e.indicators && e.indicators.fed,
    judgment: e.judgment || e.note || e.reason
  }));
}