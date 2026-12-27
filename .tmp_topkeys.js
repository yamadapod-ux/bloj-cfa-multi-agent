const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Verify: the DIL entry has ticker PORTFOLIO (like all portfolio entries) - good.
// The 12/21 entries also have ticker PORTFOLIO presumably.
const e1224 = p.dataIntegrityLog.find(x => x.date === '2026-12-24');
const e1221 = p.dataIntegrityLog.find(x => x.date === '2026-12-21');
console.log('12/24:', e1224.ticker, '|', e1221.ticker);
console.log('\n=> Both are PORTFOLIO-tagged; consistent.');

// Check whether portfolio.js has a separate "lastReMark" or similar key
console.log('\n=== top-level keys ===');
console.log(Object.keys(p).join(', '));