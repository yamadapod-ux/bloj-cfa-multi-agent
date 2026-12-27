const fs = require('fs');
const root = __dirname;
const script = fs.readFileSync(root + '/scripts/check-triggers.js', 'utf8');
const lines = script.split('\n');
console.log('=== lines 1-160 ===');
for (let i = 0; i < 160; i++) console.log((i + 1) + ': ' + lines[i]);