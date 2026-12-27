const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
const allTxt = arr.map(x => (x.headline || '') + ' ' + (x.summary || '') + ' ' + (x.tickers || []).join(',')).join('\n');
for (const k of ['Hagens', 'Rosen', 'Truist']) {
  const i = allTxt.indexOf(k);
  console.log('\n===', k, 'at char', i, '===');
  console.log(allTxt.slice(Math.max(0, i - 300), i + 500));
}