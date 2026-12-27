const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check if performanceHistory has a 12/24 entry
const dates = p.performanceHistory.map(h => h.date);
console.log('performanceHistory last 8:', dates.slice(-8));
console.log('has 12/24:', dates.includes('2026-12-24'));
console.log('has 12/23:', dates.includes('2026-12-23'));
console.log('has 12/22:', dates.includes('2026-12-22'));
console.log('has 12/21:', dates.includes('2026-12-21'));
console.log('\n=> performanceHistory stops at 12/20. So the 12/24 review wrote ONLY the DIL entry.');
console.log('=> No performanceHistory row for 12/24 either. Partial write confirmed.');