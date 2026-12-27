const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
console.log('=== full recent list with dates ===');
for (const x of arr.slice(-15)) console.log(' ', x.date, '|', x.category, '|', x.impact, '|', (x.headline || '').slice(0, 140));