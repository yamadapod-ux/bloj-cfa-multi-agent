const fs = require('fs');
const root = __dirname;
const s = fs.readFileSync(root + '/data/market_pulse.json', 'utf8');
const j = JSON.parse(s);
const r = j.raw;
const pct = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), 1e-9) * 100;

console.log('=== 12/24 data (per CNBC, session closed 1:00pm ET) ===');
console.log('S&P:', r.cnbc.spx.last, 'prevDayClosing:', r.cnbc.spx.previousDayClosing, 'yrHi:', r.cnbc.spx.yrHi);
console.log('VIX:', r.cnbc.vix.last, 'prevDayClosing:', r.cnbc.vix.previousDayClosing);
console.log('\nSPX: current vs prevDayClosing diff =', pct(r.cnbc.spx.last, r.cnbc.spx.previousDayClosing).toFixed(2), '%');
console.log('VIX: current vs prevDayClosing diff =', pct(r.cnbc.vix.last, r.cnbc.vix.previousDayClosing).toFixed(2), '%');
console.log('\nBut Yahoo previous close (12/23):', r.spxPick.close, '/', r.vixPick.close);
console.log('SPX Yahoo vs CNBC: 7378.44 vs 7430.93 ->', pct(r.spxPick.close, r.cnbc.spx.last).toFixed(2), '%');
console.log('VIX Yahoo vs CNBC: 15.68 vs 14.82 ->', pct(r.vixPick.close, r.cnbc.vix.last).toFixed(2), '%');
console.log('\nInterpretation: CNBC previousDayClosing == current last for BOTH symbols => provider returns same-day close as "previous".');
console.log('The 5.48% VIX gap is Yahoo 12/23 close (15.68) vs CNBC 12/24 close (14.82) = a legitimate one-day move.');
console.log('The script flags DATA_NOT_AVAILABLE because it compares Yahoo prev-close to CNBC current close when marketOpen=true.');