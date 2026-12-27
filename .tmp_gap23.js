const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
const i = arr.findIndex(x => x.date === '2026-12-11');
console.log('12/11 entry:');
console.log(JSON.stringify(arr[i], null, 1).slice(0, 1200));