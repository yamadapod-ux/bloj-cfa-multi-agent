const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
const arr = sb2.__N;
// all entries whose headline mentions NOW or CRM or REGN or ADSK or ALLY
const keys = ['ServiceNow', 'Salesforce', 'Regeneron', 'Autodesk', 'Ally', 'cemdi', 'ACCESS-1', 'Pomerantz', 'Hagens', 'Rosen', 'Truist', 'Wall Street Zen'];
console.log('=== news.js entries mentioning key names ===');
for (const x of arr) {
  const h = x.headline || '';
  if (keys.some(k => h.includes(k))) console.log(' ', x.date, '|', x.impact, '|', h.slice(0, 180));
}
console.log('\ntotal entries:', arr.length);