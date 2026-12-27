const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

console.log('=== positions with 12/24 2-source prices (from 12/24 DIL) ===');
const map = {
  NOW: { p: 80.26, src: 'fool.com $79.94 (12/23) + ?', prev: 79.31 },
  CRM: { p: 156.67, src: '$156.67 (idc.chase 12/24 12:25 ET)', prev: 157.66 },
  REGN: { p: 1049.51, src: '?', prev: 1029.90 },
  ADSK: { p: 218.67, src: '$218.67 (Benzinga/Wall Street Zen 12/22; WSJ 218.82 intraday 12/24 9:40)', prev: 222.76 },
  ALLY: { p: 38.25, src: 'MarketBeat/Aries 38.25 (+1.16%)', prev: 36.54 },
};
for (const [t, v] of Object.entries(map)) {
  const x = p.positions.find(y => y.ticker === t);
  console.log('\n' + t + ':');
  console.log('  currentPrice in positions[]:', x.currentPrice, '(priceUpdated', x.priceUpdated + ')');
  console.log('  12/24 close:', v.p, 'vs prev', v.prev, '=> move', (((v.p / v.prev) - 1) * 100).toFixed(2) + '%');
  console.log('  blendedFV:', x.blendedFV, 'MOS%:', x.mosPct, 'conviction:', x.conviction);
  console.log('  12/24 DIL says MOS unaffected (no re-verify) -> FV/conviction unchanged');
}
console.log('\n=== priceUpdated field =', p.positions.map(x => x.priceUpdated).join(','), '(all 12-19)');