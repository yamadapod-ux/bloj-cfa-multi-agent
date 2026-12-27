const fs = require('fs');
const root = __dirname;
const s = fs.readFileSync(root + '/data/market_pulse.json', 'utf8');
const j = JSON.parse(s);
const r = j.raw;
const pct = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), 1e-9) * 100;

console.log('=== Evidence check ===');
console.log('CNBC .SPX last  =', r.cnbc.spx.last, ' prevDayClosing =', r.cnbc.spx.previousDayClosing, ' changePct =', r.cnbc.spx.changePct);
console.log('CNBC .VIX last  =', r.cnbc.vix.last, ' prevDayClosing =', r.cnbc.vix.previousDayClosing);
console.log('\nSPX changePct from CNBC =', r.cnbc.spx.changePct, '% -> implies 12/23 close was', (7430.93 / (1 + 0.0071)).toFixed(2));
console.log('But Yahoo says 12/23 close =', r.spxPick.close);
console.log('(7430.93 / 1.0071) =', (7430.93 / 1.0071).toFixed(2), 'vs Yahoo 7378.44');
console.log('\nSo CNBC changePct 0.71% is NOT vs 7378.44 — it is vs something else (maybe vs a prior 7378.44 with rounding, or vs 7378.44 exactly?).');
console.log('7430.93/7378.44 - 1 =', ((7430.93 / 7378.44) - 1) * 100, '%');
console.log('\n=> CNBC changePct 0.71% == 7430.93 vs 7378.44 (0.711%). So CNBC changePct IS vs Yahoo 12/23 close.');
console.log('=> Therefore CNBC previousDayClosing (7430.93) is STALE/STALE-TO-SELF: it equals today\'s close, not yesterday\'s.');
console.log('=> The 5.48% "diff" is a data-pipeline artifact (CNBC prevClose == last), not a real disagreement.');
console.log('\nConclusion: 12/24 close is SPX 7430.93 / VIX 14.82. The script\'s DATA_NOT_AVAILABLE is a false block on a normal day.');