const fs = require('fs');
const root = __dirname;
const s = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
// news.js is a JS file with const NEWS_DATA = [...]
const m = s.match(/const\s+NEWS_DATA\s*=\s*(\[[\s\S]*\])\s*;?\s*$/);
if (!m) { console.log('NEWS_DATA not matched; trying looser'); }
const arr = eval('(' + (m ? m[1] : '[]') + ')');
console.log('news entries:', arr.length);
const recent = arr.slice(-12);
for (const n of recent) {
  console.log('\n---', n.date || n.publishedAt || '?', '|', (n.title || n.headline || '').slice(0, 220));
  console.log('  tickers:', (n.tickers || []).join(','), '| impact:', n.impact || n.severity || '', '| source:', (n.source || '').slice(0, 120));
}