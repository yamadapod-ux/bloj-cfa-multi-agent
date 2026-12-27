const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check the ACT-0051 evidence and whether it should have been closed
const j = JSON.parse(fs.readFileSync(root + '/portfolio/actions.json', 'utf8'));
const a = j.items.find(x => x.id === 'ACT-0051');
console.log('ACT-0051 status:', a.status);
console.log('created', a.created, 'due', a.due);
console.log('\nfirst history:', a.history[0]);
console.log('\nlast history:', a.history[a.history.length - 1]);
console.log('\n=> ACT-0051 is an "other" watch item (NVDA bill). Today 12/24 Trump said he will sign "soon".');
console.log('   So the condition "ยังไม่ลงลงบัตร" is still true (signing not dated). Item remains valid; no new item needed.');