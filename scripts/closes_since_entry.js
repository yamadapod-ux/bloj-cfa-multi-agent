#!/usr/bin/env node
// Daily closes since each entry date, as JSON on stdout:  node scripts/closes_since_entry.js CRM:2026-05-29 ALLY:2026-12-10
// Used by check-triggers.js check 4. Source: Yahoo chart API. Exits 1 if any ticker fails.
(async () => {
  const out = {};
  for (const a of process.argv.slice(2)) {
    const [t, d] = a.split(':');
    const u = `https://query1.finance.yahoo.com/v8/finance/chart/${t}?period1=${Date.parse(d) / 1000}&period2=${Math.floor(Date.now() / 1000)}&interval=1d`;
    const j = await (await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(15000) })).json();
    const r = j.chart.result[0], c = r.indicators.quote[0].close;
    out[t] = r.timestamp.map((s, i) => [new Date(s * 1000).toISOString().slice(0, 10), c[i]]).filter(x => x[1]).map(x => [x[0], Math.round(x[1] * 100) / 100]);
  }
  process.stdout.write(JSON.stringify(out));
})().catch(e => { console.error('ERROR: ' + e.message); process.exit(1); });
