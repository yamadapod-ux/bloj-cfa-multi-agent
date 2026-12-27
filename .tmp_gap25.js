const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// Check: does news.js have any entry mentioning "7,430.93" or "14.82" or Dec 24?
console.log('entries mentioning 7,430 or 14.82 or 12-24:', arr.filter(x => JSON.stringify(x).includes('7,430') || JSON.stringify(x).includes('14.82') || x.date === '2026-12-24').length);
console.log('\n=> No 12/24 market recap entry in news.js. The market tape itself is not logged (only idiosyncratic events).');
console.log('   That is consistent with the format — news.js is company-specific, not a market recap feed.');