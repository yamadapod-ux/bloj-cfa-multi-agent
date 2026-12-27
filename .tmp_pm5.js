const fs = require('fs');
const root = __dirname;
const pm = fs.readFileSync(root + '/portfolio/positions.md', 'utf8');
// Find the 12/20-ish entries: search for 'Dec 21' or '12-21' or '2026-12-2'
for (const pat of ['2026-12-2', 'Dec 2', '12-2', 'Dec 21', 'Dec 22', 'Dec 23']) {
  console.log(pat, '->', pm.indexOf(pat));
}
console.log('\nchars:', pm.length);
// headings
const heads = [...pm.matchAll(/^#{1,4} .*$|^---$/gm)].map(m => m[0]);
console.log('\nlast 20 headings/dividers:');
console.log(heads.slice(-20).join('\n'));