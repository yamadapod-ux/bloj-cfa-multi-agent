const fs = require('fs');
const root = __dirname;
const raw = fs.readFileSync(root + '/data/market_pulse.json', 'utf8');
const j = JSON.parse(raw);
console.log('keys:', Object.keys(j));
console.log('\nraw cnbc keys:', Object.keys(j.raw.cnbc));
console.log('\nfull JSON:');
console.log(raw);
console.log('\n--- line count ---', raw.split('\n').length);