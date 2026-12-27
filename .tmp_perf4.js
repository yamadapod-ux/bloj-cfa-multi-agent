const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// 12/21 performanceHistory entry — does it exist?
const h = p.performanceHistory.find(x => x.date === '2026-12-21');
console.log('12/21 perf entry:', h ? { date: h.date, value: h.portfolioValue, note: h.note.slice(0, 200) } : 'MISSING');
console.log('\nlast entry:', p.performanceHistory[p.performanceHistory.length - 1].date, p.performanceHistory[p.performanceHistory.length - 1].portfolioValue);
console.log('\n=> 12/21 has no perf row either; 12/19 and 12/20 do. So the 12/21 run wrote DIL only.');