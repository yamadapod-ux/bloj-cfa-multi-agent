const fs = require('fs');
const root = __dirname;
const p = JSON.parse(fs.readFileSync(root + '/data/market_pulse.json', 'utf8'));

// Simulated "correct" payload if the script had used CNBC last as the close on a closed/early-closed session
const fixed = {
  status: 'OK',
  generatedAt: p.generatedAt,
  marketOpen: false,
  sp500: {
    close: p.raw.cnbc.spx.last,
    date: p.raw.cnbc.spx.time,
    pctChangeDay: p.raw.cnbc.spx.changePct,
    referenceHigh: p.raw.cnbc.spx.yrHi,
    closeBasis: 'close (12/24 early session closed)',
    sources: [
      { name: 'yahoo-chart-api', close: p.raw.spxPick.close, date: p.raw.spxPick.date },
      { name: 'cnbc-quote-api', close: p.raw.cnbc.spx.last, previousDayClosing: p.raw.cnbc.spx.previousDayClosing },
    ],
  },
  vix: {
    close: p.raw.cnbc.vix.last,
    date: p.raw.cnbc.vix.time,
    pctChangeDay: null,
    sources: [
      { name: 'yahoo-chart-api', close: p.raw.vixPick.close, date: p.raw.vixPick.date },
      { name: 'cnbc-quote-api', close: p.raw.cnbc.vix.last, previousDayClosing: p.raw.cnbc.vix.previousDayClosing },
    ],
  },
};
const closeFixed = (1 - fixed.sp500.referenceHigh / fixed.sp500.close) * 100;
console.log('if OK payload:');
console.log('  S&P close:', fixed.sp500.close, 'date', fixed.sp500.date);
console.log('  VIX close:', fixed.vix.close, 'date', fixed.vix.date);
console.log('  below reference high:', closeFixed.toFixed(2) + '%');
console.log('  VIX > 30?', fixed.vix.close > 30);
console.log('  below >= 10%?', closeFixed >= 10);
console.log('  dayChange <= -3%?', (fixed.sp500.pctChangeDay ?? 0) <= -3);
console.log('=> check-triggers Check 3 would print "[ok] market pulse ปกติ" — no fire.');

// Now what the CURRENT file yields
console.log('\nCurrent file: status =', p.status, '-> check 3 warns and skips.');

// Quantify what was skipped: if VIX had been 31 and this path had fired, it would have added a market_crash ledger item.
console.log('\nRisk: any real VIX spike >30 or -10% crash on 12/24 would NOT have been logged.');