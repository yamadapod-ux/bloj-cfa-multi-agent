const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
for (const pat of ['Dec 24', 'Dec 25', '12/24', '12/25', 'December 24', 'Christmas']) {
  console.log(pat, '->', pm.indexOf(pat));
}
console.log('\nlast 3000 chars:');
console.log(pm.slice(-3000));