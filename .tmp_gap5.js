const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// 12/21-12/25 is empty. Count sessions with any news since 12/15
const dates = arr.map(x => x.date).sort();
console.log('sessions with news in the last 10 calendar days:', [...new Set(dates.filter(d => d >= '2026-12-15'))]);
console.log('12/21, 12/22, 12/23, 12/24 = 0 entries each');
console.log('\n=> news.js is 4 sessions stale. The 12/24 review said "news.js unchanged (0 NEW HIGH-IMPACT items)" which is');
console.log('   technically true ONLY if nothing new was HIGH-IMPACT. But there were new items:');
console.log('   - 12/22 REGN ACCESS-1 readout (positive, non-inferiority, 2027 filing) — arguably HIGH-IMPACT for a 4.4% position');
console.log('   - 12/22-23 NOW/CRM investor alerts (investigation notices, not filings) — routine');
console.log('   - 12/24 ADSK upgrade to Buy (25 Buy/4 Hold, avg PT $315.73) — likely HIGH-IMPACT (PT >15%?)');
console.log('   - 12/21 ALLY Truist PT $48->$45 (-6.25%) — below 15%, not high-impact');
console.log('So the "0 NEW HIGH-IMPACT" claim is plausible for NOW/CRM/ALLY but questionable for REGN/ADSK.');