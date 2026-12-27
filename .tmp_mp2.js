const fs = require('fs');
const root = __dirname;
const script = fs.readFileSync(root + '/scripts/market_pulse.js', 'utf8');
const lines = script.split('\n');
console.log('total lines:', lines.length);
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/function|const .*= *\(/ .test(l) || /spxPick|vixPick|previousDayClosing|marketOpen|2%/.test(l)) {
    if (l.trim().length < 200) console.log((i + 1) + ': ' + l);
  }
}