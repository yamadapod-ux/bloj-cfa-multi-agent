const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;
const arr = p.performanceHistory;
const idx = arr.findIndex(h => h.date === '2026-12-21');
console.log('12/21 index:', idx, 'of', arr.length);
console.log('\nlast 6 entries with index:');
for (let i = Math.max(0, arr.length - 6); i < arr.length; i++) console.log(' ', i, arr[i].date, arr[i].portfolioValue);
console.log('\nentry at idx 12/21 index + 1:', arr[idx + 1] && arr[idx + 1].date);
console.log('\n=> 12/21 is NOT last; array order may be by insertion. Check whether 12/21 sits between 12/20 and 12/24-like entries.');
// find the max date and its index
const maxIdx = arr.reduce((best, h, i) => (h.date > arr[best].date ? i : best), 0);
console.log('\nmax date:', arr[maxIdx].date, 'at index', maxIdx, 'of', arr.length);