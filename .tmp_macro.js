const fs = require('fs');
const http = require('http');
const J = {};

const getJson = (url) => new Promise((resolve, reject) => {
  const req = http.get(url, { headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' }, timeout: 15000 }, res => {
    let d = ''; res.on('data', c => d += c); res.on('end', () => {
      try { resolve(JSON.parse(d)); } catch (e) { reject(new Error('JSON parse: ' + d.slice(0, 120))); }
    });
  });
  req.on('error', reject);
  req.on('timeout', () => req.destroy(new Error('timeout')));
});

(async () => {
  // 1) CNBC
  const cnbcUrl = 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX|.VIX&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1';
  try {
    const j = await getJson(cnbcUrl);
    const qs = j.FormattedQuoteResult.FormattedQuote;
    J.cnbc = qs.map(q => ({ symbol: q.symbol, last: q.last, prevClose: q.previous_day_closing, time: q.last_time, status: q.curmktstatus }));
  } catch (e) { J.cnbc = { error: e.message }; }

  // 2) Yahoo chart
  try {
    const y = await getJson('https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=5d&interval=1d');
    const r = y.chart.result[0];
    const ts = r.timestamp, c = r.indicators.quote[0].close;
    J.yahooGSPC = ts.map((t, i) => ({ date: new Date(t * 1000).toISOString().slice(0, 10), close: c[i] })).filter(x => x.close != null);
  } catch (e) { J.yahooGSPC = { error: e.message }; }

  try {
    const v = await getJson('https://query1.finance.yahoo.com/v8/finance/chart/%5EVIX?range=5d&interval=1d');
    const r = v.chart.result[0];
    const ts = r.timestamp, c = r.indicators.quote[0].close;
    J.yahooVIX = ts.map((t, i) => ({ date: new Date(t * 1000).toISOString().slice(0, 10), close: c[i] })).filter(x => x.close != null);
  } catch (e) { J.yahooVIX = { error: e.message }; }

  // 3) FRED for HY OAS and 10Y-2Y (latest available, no auth needed)
  try {
    const f = await getJson('https://api.stlouisfed.org/fred/series/observations?series_id=BAMLH0A0HYM2&sort_order=desc&limit=3&file_type=json');
    J.hyOAS = f.observations.map(o => ({ date: o.date, value: o.value }));
  } catch (e) { J.hyOAS = { error: e.message }; }
  try {
    const t = await getJson('https://api.stlouisfed.org/fred/series/observations?series_id=T10Y2Y&sort_order=desc&limit=3&file_type=json');
    J.curve = t.observations.map(o => ({ date: o.date, value: o.value }));
  } catch (e) { J.curve = { error: e.message }; }

  // 4) VIX futures 12M? Fed stance from fed funds futures - skip (hard). Use DFF.
  try {
    const d = await getJson('https://api.stlouisfed.org/fred/series/observations?series_id=DFF&sort_order=desc&limit=2&file_type=json');
    J.dff = d.observations.map(o => ({ date: o.date, value: o.value }));
  } catch (e) { J.dff = { error: e.message }; }

  // 5) FED funds futures implied path via CLOUD9? skip. Use FF futures from CBOE? skip.
  console.log(JSON.stringify(J, null, 1));
  fs.writeFileSync(root + '/.tmp_macro.js', JSON.stringify(J, null, 1));
})().catch(e => console.log('FATAL', e.message));