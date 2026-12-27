const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// Check whether any 12/22-12/24 events appear under a different ticker (e.g. "REGN" spelled differently)
const allTxt = arr.map(x => (x.headline || '') + ' ' + (x.summary || '') + ' ' + (x.tickers || []).join(',')).join('\n');
for (const k of ['ACCESS-1', 'cemdi', 'Pomerantz', 'Hagens', 'Rosen', 'Wall Street Zen', 'Export Controls Modernization', 'Truist']) {
  console.log(k, '->', allTxt.includes(k) ? 'FOUND' : 'absent');
}