const fs = require('fs');
const vm = require('vm');
const root = __dirname;
// check news.js for a NEWS_LAST_UPDATED constant and how the dashboard decides staleness
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const m = n.match(/NEWS_LAST_UPDATED\s*=\s*"([^"]+)"/);
console.log('NEWS_LAST_UPDATED:', m && m[1]);
console.log('\nThe dashboard will show news up to', m && m[1]);
console.log('Today is 2026-12-25 -> 4 days / 6 sessions of news missing.');
console.log('\nCheck whether news.js has a comment about staleness/rotation:');
const lines = n.split('\n');
for (const l of lines.slice(0, 20)) console.log(' ', l.slice(0, 160));