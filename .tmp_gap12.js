const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
const keys = ['Salesforce', 'ServiceNow', 'Regeneron', 'Autodesk', 'Ally', 'cemdi', 'ACCESS-1', 'Pomerantz', 'Hagens', 'Rosen', 'Truist', 'Wall Street Zen', 'Export Controls'];
console.log('=== 12/21-12/25 events and whether news.js has them ===');
const check = [
  ['2026-12-21', 'ALLY Truist maintains Buy, PT $48->$45', 'ALLY'],
  ['2026-12-22', 'REGN ACCESS-1 co-primary met, non-inferiority, 2027 filing', 'REGN'],
  ['2026-12-22', 'NOW Hagens Berman investor alert (lead plaintiff 9 Feb 2027)', 'NOW'],
  ['2026-12-23', 'NOW Rosen investor alert (class action, Feb 9 2027)', 'NOW'],
  ['2026-12-23', 'CRM Pomerantz investigation alert (no lawsuit filed)', 'CRM'],
  ['2026-12-24', 'Trump: will sign Export Controls Modernization Act "soon"', 'NVDA'],
  ['2026-12-24', 'ADSK Wall Street Zen upgrade to Buy; avg PT $315.73', 'ADSK'],
];
for (const [d, ev, t] of check) {
  const found = arr.some(x => x.date === d && ((x.tickers || []).includes(t) || (x.headline || '').toLowerCase().includes(t.toLowerCase())));
  console.log(' ', d, t.padEnd(6), found ? 'LOGGED' : 'NOT LOGGED', '|', ev.slice(0, 110));
}