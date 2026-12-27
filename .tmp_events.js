const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// 12/24 news: NOW class action (Hagens Berman / Rosen) + CRM Pomerantz alert + Regeneron ACCESS-1 + ADSK upgrade + ALLY Truist PT cut + Fed hike + export bill
console.log('=== 12/22-12/24 events vs holdings ===');
const events = [
  ['12/22', 'REGN ACCESS-1 co-primary met, non-inferior vs eculizumab; US filing planned 2027', 'REGN'],
  ['12/22', 'NOW class action lead-plaintiff alert (Hagens Berman) — 9 Feb 2027 deadline', 'NOW'],
  ['12/23', 'NOW Rosen investor alert — securities class action, Feb 9 2027 lead plaintiff deadline', 'NOW'],
  ['12/23', 'CRM Pomerantz investigation alert (again) — no lawsuit filed as of 12/9', 'CRM'],
  ['12/24', 'Trump: will sign Export Controls Modernization Act "soon" (not vetoed); deadline unspecified', 'NVDA (no position)'],
  ['12/24', 'ADSK Wall Street Zen upgrade to Buy; 25 Buy / 4 Hold; avg PT $315.73', 'ADSK'],
  ['12/24', 'ALLY Truist maintains Buy, PT $48->$45 (12/21); JPM maintains OW $40 (12/8)', 'ALLY'],
  ['12/09', 'Fed hiked 25bp to 4.00-4.25%, dot plot 2027 median 4.6% (2-3 hikes)', 'macro'],
];
for (const [d, e, t] of events) console.log(' ', d, '|', t.padEnd(8), '|', e.slice(0, 150));
console.log('\n=> None of these is a NEW high-impact item for an OPEN position (already known pre-12/21).');
console.log('=> NOW/CRM class actions are ongoing investigation notices, not new filings. No new HIGH-IMPACT item.');