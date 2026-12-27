const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
// find last occurrence of 'Portfolio Review —'
const re = /Portfolio Review —/g;
let m, last = -1, n = 0;
while ((m = re.exec(pm))) { last = m.index; n++; }
console.log('occurrences:', n, 'last at', last, 'of', pm.length);
console.log('\nlast occurrence context:');
console.log(pm.slice(last - 300, last + 3000));