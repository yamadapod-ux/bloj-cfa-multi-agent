const fs = require('fs');
const root = __dirname;
// Rebuild the exact payload that WOULD have been written with the 12/24 close as authoritative
const old = JSON.parse(fs.readFileSync(root + '/data/market_pulse.json', 'utf8'));

// What check-triggers reads today
const today = new Date();
const bkk = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(today);
console.log('today Bangkok:', bkk);

// Simulated fixed payload (marketOpen=false, uses CNBC 12/24 close)
const fixed = {
  status: 'OK',
  generatedAt: old.generatedAt,
  marketOpen: false,
  sp500: {
    close: 7430.93,
    date: '2026-12-24',
    pctChangeDay: 0.71,
    referenceHigh: { value: 7844.52, date: '2026-10-06' },
  },
  vix: { close: 14.82, date: '2026-12-24' },
};
const below = (1 - fixed.sp500.referenceHigh.value / fixed.sp500.close) * 100;
const fired = fixed.vix.close > 30 || below >= 10 || (fixed.sp500.pctChangeDay ?? 0) <= -3;
console.log('\nIf payload were OK: VIX>30?', fixed.vix.close > 30, '| below>=10%?', below >= 10, '| day<=-3%?', (fixed.sp500.pctChangeDay ?? 0) <= -3);
console.log('fired =', fired);
console.log('belowHighPct =', below.toFixed(2));
console.log('\nSo check 3 would have printed "[ok] market pulse ปกติ" and fired 0 items — same outcome, but the data would be the real 12/24 close (7430.93 / 14.82) instead of 12/23 (7378.44 / 15.68).');
console.log('\nCurrent file keeps 12/23 data with status=DATA_NOT_AVAILABLE, so check 3 is blind to the actual 12/24 close (7430.93 / 14.82) — a real >30 VIX or -10% day would be missed.');