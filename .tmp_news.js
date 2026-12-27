const fs = require('fs');
const root = __dirname;
const st = fs.statSync(root + '/data/market_pulse.json');
const g = fs.readFileSync(root + '/data/market_pulse.json', 'utf8');
const http = require('https');
const cnbc = 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX|.VIX&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1';
const get = (u) => new Promise((res, rej) => { const r = https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' }, timeout: 12000 }, x => { let d = ''; x.on('data', c => d += c); x.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(new Error('JSON')); } }); }); r.on('error', rej); r.on('timeout', () => r.destroy(new Error('timeout'))); });
(async () => {
  console.log('market_pulse mtime:', st.mtime.toISOString(), 'size', st.size);
  console.log('generatedAt field:', JSON.parse(g).generatedAt);
  try {
    const j = await get(cnbc);
    console.log('CNBC now:', JSON.stringify(j.FormattedQuoteResult.FormattedQuote.map(q => ({ s: q.symbol, last: q.last, prev: q.previous_day_closing, time: q.last_time }))));
  } catch (e) { console.log('CNBC err', e.message); }
  // check news.js for 12-24/12-25 items for the held names
  try {
    const n = fs.readFileSync(root + '/dashboard/news.js', 'utf8');
    console.log('\nnews.js size:', n.length);
    for (const t of ['NOW', 'CRM', 'REGN', 'ADSK', 'ALLY', 'MSFT', 'META', 'GOOGL', 'AVGO', 'NVDA']) {
      const re = new RegExp('"' + t + '"[^}]{0,400}', 'g');
      const hits = n.match(re) || [];
      if (hits.length) console.log('\n[' + t + ']', hits.slice(0, 2).join('\n').slice(0, 900));
    }
  } catch (e) { console.log('news read err', e.message); }
})().catch(e => console.log('FATAL', e.message));