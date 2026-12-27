const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const script = fs.readFileSync(root + '/scripts/market_pulse.js', 'utf8');
console.log('script lines:', script.split('\n').length);
console.log(script.slice(0, 1200));
console.log('\n\n=== tail 1500 ===');
console.log(script.slice(-1500));