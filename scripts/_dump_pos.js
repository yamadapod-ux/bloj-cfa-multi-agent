const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync('dashboard/portfolio.js', 'utf8');
const sandbox = { };
vm.createContext(sandbox);
vm.runInContext(src + '\nthis.PORTFOLIO = PORTFOLIO;', sandbox);
const P = sandbox.PORTFOLIO;
function show(p, depth) {
  depth = depth || 0;
  if (p === null || typeof p !== 'object') return;
  if (Array.isArray(p)) return;
  const keys = Object.keys(p);
  if (keys.length <= 25 && keys.some(k => ['ticker','shares','costBasis','weightPct','stopLoss','stopDist','fv','mos','blendedFV'].includes(k))) {
    console.log('POS', JSON.stringify(p));
  }
}
console.log('=== top-level keys ===', Object.keys(P).join(', '));
const positions = P.positions || P.openPositions || null;
if (Array.isArray(positions)) {
  console.log('OPEN count:', positions.length);
  positions.forEach((p, i) => console.log('POS[' + i + ']', JSON.stringify(p)));
} else {
  console.log('positions key not array; keys:', Object.keys(P).slice(0, 80).join(', '));
}
console.log('=== summary ===', JSON.stringify(P.summary).slice(0, 2000));