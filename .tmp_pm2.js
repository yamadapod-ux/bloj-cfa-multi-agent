const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
console.log('positions.md total chars:', pm.length);
console.log('\nlast 1200 chars:');
console.log(pm.slice(-1200));