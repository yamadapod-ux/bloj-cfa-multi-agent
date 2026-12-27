const fs = require('fs');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8');
const m = s.match(/summary:\s*\{[\s\S]*?\},/);
console.log('summary object literal (first 1500 chars):');
console.log(m ? m[0].slice(0, 1500) : 'not found');
console.log('\n\nlastUpdated occurrences:', (s.match(/lastUpdated/g) || []).length);
const i = s.indexOf('lastUpdated:');
console.log('first lastUpdated at', i, '->', JSON.stringify(s.slice(i - 50, i + 120)));