const fs = require('fs');
const root = __dirname;
const script = fs.readFileSync(root + '/scripts/check-triggers.js', 'utf8');
const lines = script.split('\n');
console.log('total lines:', lines.length);
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/market_pulse|market_crash|referenceHigh|spx|VIX|vix|pulse/i.test(l)) {
    console.log((i + 1) + ': ' + l.trim().slice(0, 220));
  }
}