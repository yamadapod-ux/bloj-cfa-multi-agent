const fs = require('fs');
const root = __dirname;
console.log('data dir:', fs.readdirSync(root + '/data'));
const g = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return { err: e.message }; } };
console.log('\ncurrent:', JSON.stringify(g(root + '/data/market_pulse.json')).slice(0, 400));
console.log('\ngit HEAD version:');
try {
  const { execFileSync } = require('child_process');
  const git = execFileSync('git', ['show', 'HEAD:data/market_pulse.json'], { cwd: root, encoding: 'utf8' });
  console.log(JSON.stringify(g(git)).slice(0, 600));
} catch (e) { console.log('git show err', e.message); }