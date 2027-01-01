#!/usr/bin/env node
/*
 * Screens every US-listed operating company in one pass, with free data and no API key.
 *   SEC frames       one call per line item covers all filers (last five fiscal years)
 *   SEC submissions  ticker and industry for each company (cached under raw/, which git ignores)
 *   CNBC quotes      price, 52-week high, market value, forward P/E (40 symbols per call)
 *
 * Usage: node scripts/market_scan.js [--min-fcf 100] [--out data/market_scan.json] [--limit 30]
 *
 * This is a first look, not a valuation. Cash flow is after stock-based pay, and a stock is judged
 * on the lower of two views: the last two years, and the five-year average margin on today's sales
 * (so a peak year alone can't pass). Known blind spots: banks, insurers and property companies are
 * left out because cash yield means nothing for them, and payment companies such as MELI count
 * customers' money as cash flow. Check every number against the filing before using it in a report.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CACHE = path.join(ROOT, 'raw', 'market_scan', 'tickers.json');
const UA = { 'User-Agent': 'Mozilla/5.0 (research script)' };
const TAX = 0.21;
const RULES = { offHigh: 0.20, yield: 0.06, roic: 0.10, growth: 0.03, debtToEbit: 3, fastGrowth: 0.20, minCap: 2e9 };
const DEBT_RATE = 0.06;  // turns interest paid into a rough debt figure when a filer uses an unusual debt label
const SEC_GAP_MS = 130; // SEC allows 10 requests a second
const TICKER_CACHE_DAYS = 180;

const ANNUAL = {
  ocf: ['NetCashProvidedByUsedInOperatingActivities'],
  capex: ['PaymentsToAcquirePropertyPlantAndEquipment', 'PaymentsToAcquireProductiveAssets'],
  sbc: ['ShareBasedCompensation'],
  ebit: ['OperatingIncomeLoss'],
  rev: ['RevenueFromContractWithCustomerExcludingAssessedTax', 'Revenues'],
  interest: ['InterestExpense', 'InterestExpenseNonoperating', 'InterestExpenseDebt', 'InterestPaidNet', 'InterestPaid'],
};
const POINT = {
  equity: ['StockholdersEquity'],
  debt: ['LongTermDebtNoncurrent', 'LongTermDebt', 'LongTermDebtAndCapitalLeaseObligations', 'ConvertibleLongTermNotesPayable',
    'ConvertibleNotesPayableNoncurrent', 'SeniorLongTermNotes', 'LongTermNotesPayable', 'LongTermLineOfCredit'],
  cash: ['CashAndCashEquivalentsAtCarryingValue'],
};

const sleep = ms => new Promise(r => setTimeout(r, ms));
let nextSecCall = 0;
async function sec(url) {
  const at = Math.max(Date.now(), nextSecCall);
  nextSecCall = at + SEC_GAP_MS;
  await sleep(at - Date.now());
  const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(40000) });
  if (r.status === 404) return null; // that period has no data yet
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function inParallel(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
}

function lastQuarters(today, n) {
  let y = today.getUTCFullYear(), q = Math.floor(today.getUTCMonth() / 3) + 1;
  const out = [];
  for (let i = 0; i < n; i++) { if (--q === 0) { q = 4; y--; } out.push(`CY${y}Q${q}I`); }
  return out;
}

// end date -> value for one company; the larger tag wins when two describe the same year
function series(frames, cik, tags, periods) {
  const out = {};
  for (const t of tags) for (const p of periods) {
    const v = frames[`${t}/${p}`] && frames[`${t}/${p}`].get(cik);
    if (v && (out[v.end] === undefined || v.val > out[v.end])) out[v.end] = v.val;
  }
  return out;
}

// newest quarter in which any of the tags has a value
function latestPoint(frames, cik, tags, quarters) {
  for (const q of quarters) {
    const vs = tags.map(t => frames[`${t}/${q}`] && frames[`${t}/${q}`].get(cik)).filter(Boolean);
    if (vs.length) return Math.max(...vs.map(v => v.val));
  }
  return null;
}

// Reported debt, unless interest paid says at least twice as much is owed (some filers split debt across labels).
function findDebt(reported, interest) {
  const implied = (interest || 0) / DEBT_RATE;
  if (implied > 2 * (reported || 0) && implied > 1e8) return { debt: implied, debtFrom: 'interest paid' };
  return reported === null ? { debt: 0, debtFrom: 'none found' } : { debt: reported, debtFrom: 'balance sheet' };
}

// Everything the screen needs to know about one company, or the reason it can't be judged.
function measure(frames, cik, quote, years, quarters) {
  const s = {};
  for (const k of Object.keys(ANNUAL)) s[k] = series(frames, cik, ANNUAL[k], years);
  const fcf = e => s.ocf[e] - s.capex[e] - (s.sbc[e] || 0);
  const ends = Object.keys(s.ocf).filter(e => e in s.capex).sort();
  const full = ends.filter(e => e in s.ebit && e in s.rev);
  const equity = latestPoint(frames, cik, POINT.equity, quarters);
  const cash = latestPoint(frames, cik, POINT.cash, quarters);
  if (!full.length || equity === null || cash === null) return null;
  const end = full[full.length - 1];
  const before = Object.keys(s.rev).filter(e => e < end).sort().pop();
  const { debt, debtFrom } = findDebt(latestPoint(frames, cik, POINT.debt, quarters), s.interest[end]);
  const ev = quote.cap + debt - cash, capital = equity + debt - cash;
  const prior = ends.filter(e => e < end).pop();
  const avgFcf = prior ? (fcf(end) + fcf(prior)) / 2 : fcf(end);
  const margins = ends.filter(e => s.rev[e] > 0).map(e => fcf(e) / s.rev[e]);
  const normalFcf = margins.reduce((a, b) => a + b, 0) / margins.length * s.rev[end];
  const yieldNow = ev > 0 ? avgFcf / ev : null, yieldNormal = ev > 0 ? normalFcf / ev : null;
  return {
    fiscalYearEnd: end,
    offHigh: 1 - quote.price / quote.high,
    fcfAfterStockPay: Math.round(avgFcf),
    yieldNow, yieldNormal, yearsOfData: margins.length,
    yield: ev > 0 ? Math.min(yieldNow, yieldNormal) : null,
    debt: Math.round(debt), debtFrom,
    roic: capital > 0 ? s.ebit[end] * (1 - TAX) / capital : Infinity, // returned more cash than it ever raised
    growth: before ? s.rev[end] / s.rev[before] - 1 : null,
    debtToEbit: s.ebit[end] > 0 ? (debt - cash) / s.ebit[end] : Infinity,
  };
}

function classify(m, cap) {
  if (cap < RULES.minCap || m.offHigh < RULES.offHigh || m.yield === null || m.growth === null) return null;
  if (m.roic < RULES.roic || m.debtToEbit >= RULES.debtToEbit) return null;
  if (m.yield >= RULES.yield && m.growth >= RULES.growth) return 'value';
  if (m.yield > 0 && m.growth >= RULES.fastGrowth) return 'growth';
  return null;
}

const SUFFIX = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 };
function num(x) {
  const t = String(x === undefined || x === null ? '' : x).replace(/[,%$]/g, '');
  const k = SUFFIX[t.slice(-1).toUpperCase()];
  const v = parseFloat(k ? t.slice(0, -1) : t);
  return Number.isFinite(v) ? v * (k || 1) : null;
}

async function main(argv) {
  const opt = (name, dflt) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : dflt; };
  const minFcf = Number(opt('--min-fcf', 100)) * 1e6, limit = Number(opt('--limit', 30));
  const outPath = path.resolve(ROOT, opt('--out', 'data/market_scan.json'));
  const t0 = Date.now(), today = new Date(), secs = () => Math.round((Date.now() - t0) / 1000);
  const Y = today.getUTCFullYear(), years = [5, 4, 3, 2, 1].map(n => `CY${Y - n}`), quarters = lastQuarters(today, 3);

  const jobs = [];
  for (const t of Object.values(ANNUAL).flat()) for (const p of years) jobs.push(`${t}/${p}`);
  for (const t of Object.values(POINT).flat()) for (const p of quarters) jobs.push(`${t}/${p}`);
  const frames = {};
  await inParallel(jobs, 6, async key => {
    const [t, p] = key.split('/');
    const j = await sec(`https://data.sec.gov/api/xbrl/frames/us-gaap/${t}/USD/${p}.json`);
    if (j) frames[key] = new Map(j.data.map(x => [x.cik, { end: x.end, val: x.val }]));
  });

  const ciks = new Set(years.flatMap(y => [...((frames[`${ANNUAL.ocf[0]}/${y}`] || new Map()).keys())]));
  const pool = [...ciks].filter(c => {
    const o = series(frames, c, ANNUAL.ocf, years), x = series(frames, c, ANNUAL.capex, years), b = series(frames, c, ANNUAL.sbc, years);
    const e = Object.keys(o).filter(k => k in x).sort().pop();
    return e && o[e] - x[e] - (b[e] || 0) >= minFcf;
  });
  console.log(`${ciks.size} filers · ${pool.length} with cash flow after stock pay of $${minFcf / 1e6}M or more · ${secs()}s`);

  const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
  const day = today.toISOString().slice(0, 10), oldest = new Date(Date.now() - TICKER_CACHE_DAYS * 864e5).toISOString().slice(0, 10);
  const missing = pool.filter(c => !cache[c] || cache[c].checked < oldest);
  let lookupErrors = 0;
  await inParallel(missing, 8, async c => {
    try {
      const j = await sec(`https://data.sec.gov/submissions/CIK${String(c).padStart(10, '0')}.json`);
      const i = ((j && j.exchanges) || []).findIndex(e => e === 'NYSE' || e === 'Nasdaq');
      cache[c] = { ticker: i >= 0 ? j.tickers[i] : null, name: j && j.name, sic: Number(j && j.sic) || 0, industry: (j && j.sicDescription) || '', checked: day };
    } catch (e) { lookupErrors++; }
  });
  fs.mkdirSync(path.dirname(CACHE), { recursive: true });
  fs.writeFileSync(CACHE, JSON.stringify(cache));
  const operating = pool.filter(c => cache[c] && cache[c].ticker && !(cache[c].sic >= 6000 && cache[c].sic <= 6799));
  console.log(`${missing.length} tickers looked up (${lookupErrors} failed) · ${operating.length} listed operating companies · ${secs()}s`);

  const bySymbol = new Map(operating.map(c => [cache[c].ticker.replace('-', '.'), c]));
  const symbols = [...bySymbol.keys()], batches = [];
  for (let i = 0; i < symbols.length; i += 40) batches.push(symbols.slice(i, i + 40));
  const quotes = new Map();
  await inParallel(batches, 4, async b => {
    const url = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${encodeURIComponent(b.join('|'))}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=0&output=json&events=1`;
    const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error(`CNBC ${r.status}`);
    for (const q of [].concat((await r.json()).FormattedQuoteResult.FormattedQuote)) {
      const v = { price: num(q.last), high: num(q.yrhiprice), cap: num(q.mktcapView), fpe: num(q.fpe), time: q.last_time };
      if (v.price && v.high && v.cap) quotes.set(q.symbol, v);
    }
  });

  const notes = fs.readFileSync(path.join(ROOT, 'portfolio', 'watchlist.md'), 'utf8');
  const reports = new Set(fs.readdirSync(path.join(ROOT, 'reports')).map(f => (f.match(/^([A-Z.]+)_\d{4}/) || [])[1]).filter(Boolean));
  const status = t => (reports.has(t) ? 'report' : new RegExp(`(?<![A-Z.])${t.replace('.', '\\.')}(?![A-Z])`).test(notes) ? 'scouted' : 'new');
  let judged = 0;
  const found = [];
  for (const [symbol, q] of quotes) {
    const c = bySymbol.get(symbol), m = measure(frames, c, q, years, quarters);
    if (!m) continue;
    judged++;
    const list = classify(m, q.cap);
    if (list) found.push({ ticker: symbol, list, status: status(symbol), name: cache[c].name, industry: cache[c].industry, price: q.price, priceTime: q.time, marketCap: q.cap, forwardPE: q.fpe, ...m });
  }
  found.sort((a, b) => b.yield - a.yield);
  const counts = { filers: ciks.size, priced: quotes.size, judged, notEnoughData: quotes.size - judged, value: found.filter(r => r.list === 'value').length, growth: found.filter(r => r.list === 'growth').length, neverLookedAt: found.filter(r => r.status === 'new').length };
  const clean = r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v === Infinity ? null : typeof v === 'number' && Math.abs(v) < 100 && k !== 'price' && k !== 'forwardPE' ? Number(v.toFixed(4)) : v]));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({
    scanned: today.toISOString(), rules: RULES, counts,
    sources: ['https://data.sec.gov/api/xbrl/frames/us-gaap/', 'https://data.sec.gov/submissions/', 'https://quote.cnbc.com/quote-html-webservice/restQuote/'],
    note: 'First look only. Cash flow is after stock-based pay; yield is on enterprise value and is the lower of yieldNow (two-year average) and yieldNormal (five-year average margin on latest sales); roic null = no net capital left in the business. Verify in the filing before use.',
    rows: found.map(clean),
  }, null, 1) + '\n');

  console.log(`${quotes.size} priced · ${judged} with full data · ${counts.value} value + ${counts.growth} growth pass · ${counts.neverLookedAt} never looked at · ${secs()}s`);
  const pct = x => (x === Infinity ? '  n/a' : (x * 100).toFixed(1).padStart(5) + '%');
  for (const r of found.slice(0, limit)) console.log(`${r.ticker.padEnd(6)}${r.list.padEnd(7)}${r.status.padEnd(8)}$${r.price.toFixed(2).padStart(8)}  -${(r.offHigh * 100).toFixed(0)}%  cap ${(r.marketCap / 1e9).toFixed(1).padStart(6)}B  yield ${pct(r.yieldNow)} now ${pct(r.yieldNormal)} normal  ROIC ${pct(r.roic)}  growth ${pct(r.growth)}  fwd P/E ${r.forwardPE === null ? 'n/a' : r.forwardPE}${r.debtFrom === 'balance sheet' ? '' : r.debtFrom === 'interest paid' ? '  (debt estimated)' : '  (no debt found)'}  FY ${r.fiscalYearEnd}  ${r.name}`);
  console.log(`saved ${path.relative(ROOT, outPath)}`);
}

if (require.main === module) main(process.argv.slice(2)).catch(e => { console.error(`[error] ${e.message}`); process.exit(1); });
module.exports = { measure, classify, findDebt, lastQuarters, num, series, latestPoint };
