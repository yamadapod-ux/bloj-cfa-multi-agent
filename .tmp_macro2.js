const fs = require('fs');
const https = require('https');

const get = (u) => new Promise((res, rej) => {
  const r = https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' }, timeout: 15000 }, x => {
    let d = ''; x.on('data', c => d += c); x.on('end', () => {
      try { res(JSON.parse(d)); } catch (e) { rej(new Error('JSON ' + d.slice(0, 100))); }
    });
  });
  r.on('error', rej);
  r.on('timeout', () => r.destroy(new Error('timeout')));
});

(async () => {
  const J = {};
  try {
    const j = await get('https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX|.VIX&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1');
    J.cnbc = (j.FormattedQuoteResult.FormattedQuote || []).map(q => ({ s: q.symbol, last: q.last, prev: q.previous_day_closing, time: q.last_time, st: q.curmktstatus }));
  } catch (e) { J.cnbc = { e: e.message }; }
  try {
    const y = await get('https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=5d&interval=1d');
    J.gspc = y.chart.result[0].timestamp.map((t, i) => ({ d: new Date(t * 1000).toISOString().slice(0, 10), c: y.chart.result[0].indicators.quote[0].close[i] })).filter(x => x.c != null);
  } catch (e) { J.gspc = { e: e.message }; }
  try {
    const v = await get('https://query1.finance.yahoo.com/v8/finance/chart/%5EVIX?range=5d&interval=1d');
    J.vix = v.chart.result[0].timestamp.map((t, i) => ({ d: new Date(t * 1000).toISOString().slice(0, 10), c: v.chart.result[0].indicators.quote[0].close[i] })).filter(x => x.c != null);
  } catch (e) { J.vix = { e: e.message }; }
  try {
    J.hyOAS = (await get('https://api.stlouisfed.org/fred/series/observations?series_id=BAMLH0A0HYM2&sort_order=desc&limit=2&file_type=json')).observations.map(o => ({ d: o.date, v: o.value }));
  } catch (e) { J.hyOAS = { e: e.message }; }
  try {
    J.curve = (await get('https://api.stlouisfed.org/fred/series/observations?series_id=T10Y2Y&sort_order=desc&limit=2&file_type=json')).observations.map(o => ({ d: o.date, v: o.value }));
  } catch (e) { J.curve = { e: e.message }; }
  console.log(JSON.stringify(J, null, 1));
  fs.writeFileSync(__dirname + '/.tmp_macro.json', JSON.stringify(J, null, 1));
})().catch(e => console.log('FATAL', e.message));