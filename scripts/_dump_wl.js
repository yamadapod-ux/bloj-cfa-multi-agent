const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync('dashboard/portfolio.js', 'utf8');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(src + '\nthis.PORTFOLIO = PORTFOLIO;', sandbox);
const P = sandbox.PORTFOLIO;
const W = P.watchlist;
console.log('=== watchlist type ===', Array.isArray(W) ? 'array' : typeof W, Array.isArray(W) ? W.length : Object.keys(W || {}).slice(0, 30));
const arr = Array.isArray(W) ? W : Object.values(W || {});
arr.forEach(w => {
  const t = w.ticker || w.symbol || w.name;
  console.log('W', t, JSON.stringify({ status: w.status || w.state, type: w.type, recommendation: w.recommendation, notes: w.notes && w.notes.slice(0, 120) }));
});
console.log('=== tradeLog length ===', P.tradeLog ? P.tradeLog.length : 'n/a');
console.log('=== positions keys ===', P.positions.map(p => p.ticker + ':' + p.status).join(' | '));