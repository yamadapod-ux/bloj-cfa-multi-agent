const fs = require('fs');
const root = __dirname;
const script = fs.readFileSync(root + '/scripts/market_pulse.js', 'utf8');
const lines = script.split('\n');
console.log('=== lines 160-240 ===');
for (let i = 159; i < 240; i++) console.log((i + 1) + ': ' + lines[i]);