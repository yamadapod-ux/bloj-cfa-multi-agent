const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;
const s = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8');
for (const v of [78.08, 153.8]) {
  const i = s.indexOf(String(v));
  console.log('\n===', v, 'at char', i, '===');
  console.log(s.slice(Math.max(0, i - 300), i + 300));
}