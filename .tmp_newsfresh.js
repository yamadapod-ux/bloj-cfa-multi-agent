const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check for any NEW news items since 2026-12-20 (news.js max date)
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N = NEWS;', sb2);
const arr = sb2.__N;
console.log('news max date:', arr.map(x => x.date).sort().pop());
console.log('entries with date >= 2026-12-21:', arr.filter(x => x.date >= '2026-12-21').length);
console.log('entries with date 2026-12-22/23/24:', arr.filter(x => ['2026-12-22', '2026-12-23', '2026-12-24'].includes(x.date)).length);
console.log('\nlast 3 entries:');
for (const x of arr.slice(-3)) console.log(' ', x.date, x.category, x.impact, (x.headline || '').slice(0, 120));
console.log('\n=> news.js last updated 2026-12-20. 12/21-12/25 = 0 entries.');