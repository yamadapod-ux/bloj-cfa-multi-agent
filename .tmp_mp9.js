const fs = require('fs');
const root = __dirname;
const s = fs.readFileSync(root + '/data/market_pulse.json', 'utf8');
const j = JSON.parse(s);
const r = j.raw;
const pct = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), 1e-9) * 100;

console.log('=== What check-triggers.js Check 3 would read ===');
console.log('marketPulse.status === "DATA_NOT_AVAILABLE" ->', j.status === 'DATA_NOT_AVAILABLE');
console.log('so it would [warn] and skip — no fire');

console.log('\n=== But: is the 5.48 VIX diff REAL? ===');
console.log('Yahoo ^VIX 2026-12-23 close =', r.vixPick.close);
console.log('CNBC ^VIX last =', r.cnbc.vix.last, '(same date 2026-12-24, still REG_MKT = intraday)');
console.log('So CNBC "last" is NOT yesterday close — it is today\'s intraday (or pre-market).');
console.log('The script compares Yahoo PREVIOUS-CLOSE vs CNBC INTRADAY -> 5.48% diff -> false positive.');

console.log('\n=== Is 7378.44 real? ===');
console.log('Yahoo ^GSPC 2026-12-23 close = 7378.4399... (matches spxPick.close exactly)');
console.log('Yahoo ^GSPC 2026-12-24 close = 7430.9301... (matches cnbc.spx.last exactly)');
console.log('So on 12/24 the "last" IS the close (6.5h early session, closed). CNBC last_time says 2026-12-24 and marketStatus REG_MKT.');
console.log('\n=== The bug: CNBC previousDayClosing returns the CURRENT close (7430.93), not 12/23 close (7378.44) ===');
console.log('=> 7378.44 vs 7430.93 = 0.71% (SPX, under 2% ok)');
console.log('=> 15.68 vs 14.82 = 5.48% (VIX, over 2% -> DATA_NOT_AVAILABLE)');
console.log('VIX fell 15.68 -> 14.82 (-5.5%) which is a normal daily move, not a source disagreement.');
console.log('\n=== What should be used ===');
console.log('Market closed 12/24 (6.5h early session) -> use CNBC last (7430.93 / 14.82) as the authoritative close.');
console.log('But marketOpen flag is true because marketStatus is REG_MKT (still "open" per provider).');
console.log('So check 3 gets DATA_NOT_AVAILABLE and skips — meaning the VIX>30 / -10% / -3% checks are NOT evaluated today.');
console.log('That is the gap: a real VIX drop or crash on 12/24 would be missed until check-triggers sees a real OK payload.');