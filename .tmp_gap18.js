const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
console.log('entries:', arr.length);
console.log('12/20 at index 0, 11/02 at index', arr.findIndex(x => x.date === '2026-11-02'));
console.log('\n=> Newest-first confirmed. Insert new items at the top.');
console.log('\n=== what exactly is missing ===');
const missing = [
  ['2026-12-22', 'CLINICAL', 'POSITIVE', 'REGN', 'cemdi-poze ACCESS-1 met co-primary non-inferiority vs eculizumab; US BLA planned 2027'],
  ['2026-12-24', 'ANALYST', 'POSITIVE', 'ADSK', 'Wall Street Zen upgrades ADSK to Buy (25 Buy/4 Hold, avg PT $315.73)'],
  ['2026-12-24', 'REGULATORY', 'POSITIVE', 'NVDA', 'Trump confirms he will sign Export Controls Modernization Act "soon" (no veto, no date)'],
  ['2026-12-23', 'LEGAL', 'NEGATIVE', 'NOW', 'Rosen investor alert: ServiceNow securities class action, lead plaintiff deadline 9 Feb 2027'],
  ['2026-12-23', 'LEGAL', 'NEGATIVE', 'CRM', 'Pomerantz investor alert: Salesforce investigation, no lawsuit filed as of 9 Dec'],
  ['2026-12-22', 'LEGAL', 'NEGATIVE', 'NOW', 'Hagens Berman investor alert: ServiceNow class action, lead plaintiff 9 Feb 2027'],
];
console.log('\ncandidates not yet in news.js:');
for (const [d, c, i, t, h] of missing) {
  const dup = arr.some(x => x.date === d && (x.tickers || []).includes(t));
  console.log(' ', dup ? 'DUPLICATE' : 'new', d, t, i, '|', h.slice(0, 100));
}