const fs = require('fs');
const vm = require('vm');
const root = __dirname;
const code = fs.readFileSync(root + '/dashboard/portfolio.js', 'utf8') + '\n;this.__P=PORTFOLIO;';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const p = sb.__P;

// Check whether 12/22 Regeneron ACCESS-1 readout should have been a news.js entry
// (it was 12/22, after news.js last update 12/20)
console.log('news.js max date:', (() => { const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8'); const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2); return sb2.__N.map(x => x.date).sort().pop(); })());
console.log('news.js last 3 dates:');
const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
const sb2 = {}; vm.createContext(sb2); vm.runInContext(n + '\n;this.__N=NEWS;', sb2);
console.log(sb2.__N.slice(-3).map(x => x.date).join(', '));
console.log('\n12/22-12/24 have 0 entries -> the ACCESS-1 readout, NOW/CRM alerts, ADSK upgrade, Trump signing statement');
console.log('are ALL unlogged in news.js. That is a gap: news.js is stale by 4 sessions.');
console.log('\nCheck if there is a separate news archive that holds them:');
console.log('news_archive dir exists?', fs.existsSync(root + '/dashboard/news_archive'));
if (fs.existsSync(root + '/dashboard/news_archive')) console.log(fs.readdirSync(root + '/dashboard/news_archive'));