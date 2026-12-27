const fs = require('fs');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
console.log('first 400 chars:');
console.log(s.slice(0, 400));
console.log('\n...');
console.log('last 600 chars:');
console.log(s.slice(-600));
console.log('\nlength:', s.length);