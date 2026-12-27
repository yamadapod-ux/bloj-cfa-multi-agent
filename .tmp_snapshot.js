const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Summarize data state for report
console.log('=== data snapshot 2026-12-25 ===');
console.log('portfolio.js last DIL:', p.dataIntegrityLog[p.dataIntegrityLog.length - 1].date);
console.log('positions[] priceUpdated:', p.positions.map(x => x.priceUpdated).join('/'));
console.log('summary.lastUpdated:', p.summary.lastUpdated);
console.log('news.js last date:', (() => { const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8'); const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2); return sb2.__N.map(x => x.date).sort().pop(); })());
console.log('market_pulse.json:', JSON.parse(fs.readFileSync(root + '/data/market_pulse.json', 'utf8')).status);
console.log('macroRegime last record:', (() => { const n = fs.readFileSync(root + '/dashboard/macroRegime.js', 'utf8'); const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__M=MACRO_REGIME_HISTORY;', sb2); const h = sb2.__M; return h[h.length - 1].date + ' ' + h[h.length - 1].regime; })());