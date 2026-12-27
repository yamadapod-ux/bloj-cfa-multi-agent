const fs = require('fs');
const root = __dirname;
const j = JSON.parse(fs.readFileSync(root + '/data/market_pulse.json', 'utf8'));
const r = j.raw;

// What the 12/24 close means for each held position and the market backdrop
console.log('=== 12/24 market backdrop (CNBC, session closed 1:00pm ET) ===');
console.log('S&P 500:', r.cnbc.spx.last, '(ref high', r.cnbc.spx.yrHi + ')', 'change', r.cnbc.spx.changePct + '%');
console.log('VIX:', r.cnbc.vix.last, '(yr high', r.cnbc.vix.yrHi + ')', 'prior close 15.68');
console.log('VIX change 15.68 -> 14.82 =', (((14.82 / 15.68) - 1) * 100).toFixed(2) + '%');
console.log('S&P vs ref high:', ((1 - r.cnbc.spx.yrHi / r.cnbc.spx.last) * 100).toFixed(2) + '%');
console.log('\nVIX < 20 for 3rd consecutive session (12/21 17.00, 12/22 17.35, 12/23 15.68, 12/24 14.82)');
console.log('=> ATLAS CRITERIA: VIX <20 + curve +0.17 + HY 358bp = 3/4 RISK-ON');
console.log('Fed stance still RISK-OFF per 12/19 record judgment');
console.log('\nPrior record 2026-12-19 = TRANSITIONAL-CAUTIOUS (judgment override)');
console.log('Atlas self-set re-call conditions: VIX<20 >=2 sessions + HY<400bp + Fed not worse');
console.log('All 3 now satisfied -> RISK-ON re-call is due, record still stale (12-19).');
console.log('But the ACT-0050 item is open and check-triggers skips (idempotent).');
console.log('Decision for CIO: Atlas should write the 12/25 regime record re-calling RISK-ON (conditions met),');
console.log('then ACT-0050 can close, Force Deploy re-activates (cash 86.49% > 30%), but no buy until watchlist pending reviewed.');