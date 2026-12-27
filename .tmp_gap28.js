const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// Find entries dated 12/22-12/24 — none. So the gap is confirmed.
// But is there a separate "news" object in dashboard/data.js or elsewhere?
console.log('news.js entries:', arr.length);
console.log('max date:', arr.map(x => x.date).sort().pop());
// check data.js for NEWS or market data
const d = fs.readFileSync(root + '/dashboard/data.js', 'utf8');
console.log('\ndata.js length:', d.length);
console.log('data.js mentions 2026-12-24:', d.includes('2026-12-24'));
console.log('data.js mentions 12/24:', d.includes('12/24'));