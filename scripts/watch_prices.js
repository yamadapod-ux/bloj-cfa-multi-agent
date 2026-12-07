#!/usr/bin/env node
// scripts/watch_prices.js — งานด่วน (Opus 2026-12-07 · CIO เจอเอง) แผนปรับปรุงระบบ บลจ. CFA
// แก้บั๊ก: การ์ด Closest to Buy Zone + แท็บ Watchlist ใช้ REPORTS[].price (ราคา ณ วันวิเคราะห์)
// เป็น "ราคาปัจจุบัน" ทำให้ RKLB โชว์ $25 ทั้งที่ราคาจริงคือ $55.93 (4 ธ.ค. 2026)
//
// ดึงราคาปิดล่าสุดจริงของทุก ticker ที่ (1) rating BUY ใน dashboard/data.js REPORTS หรือ
// (2) อยู่ใน portfolio/buy_list.md จาก >=2 แหล่งอัตโนมัติ วิธีเดียวกับ scripts/market_pulse.js
// (Yahoo chart API + CNBC quote API, ถ้าต่างกันเกิน 2% ไม่ใช้ราคานั้น) แล้วเขียนผลลง
// dashboard/watchPrices.js ให้ index.html ใช้แทน REPORTS[].price ตรงจุดที่เคย stale
//
// ห้ามแก้ dashboard/data.js (Leo คุมไฟล์นั้น)
//
// Usage: node scripts/watch_prices.js [--dry-run] [--out path]
// Exit code: 0 เสมอ — ticker ที่ดึงไม่ได้/ข้อมูล 2 แหล่งไม่ตรงกัน จะไม่มี entry ใน output
// (dashboard แสดง "ไม่มีราคาล่าสุด" เอง ไม่ throw ให้ทั้ง cron ล้ม)

'use strict';
const fs = require('fs');
const path = require('path');
const https = require('https');
const vm = require('vm');

const REPO = path.resolve(__dirname, '..');
const STALE_DAYS = 4; // ราคาเก่ากว่านี้ (ปฏิทิน) ถือว่าไม่มีราคาล่าสุด
const OPEN_MARKET_STATUSES = new Set(['REG_MKT', 'PRE_MKT']);
const BATCH_SIZE = 8; // ดึง Yahoo ทีละกี่ ticker พร้อมกัน (กัน rate limit)
const CNBC_CHUNK = 15; // CNBC รับหลาย symbol ต่อ request คั่นด้วย | — แบ่งเป็นชุดกันเกิน URL ยาวไป

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') { out.dryRun = true; continue; }
    if (a.startsWith('--')) { out[a.slice(2)] = argv[i + 1]; i++; }
  }
  return out;
}

function get(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' }, timeout: 15000 }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve({ status: res.statusCode, body: d }));
    });
    req.on('error', reject);
    req.on('timeout', () => req.destroy(new Error('timeout')));
  });
}

function round2(n) { return Math.round(n * 100) / 100; }
function pctDiff(a, b) { return Math.abs(a - b) / Math.max(Math.abs(a), 1e-9) * 100; }

function loadScriptAndRead(relPath, varName) {
  const code = fs.readFileSync(path.join(REPO, relPath), 'utf8');
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: relPath });
  try {
    const viaLexical = vm.runInContext(`typeof ${varName} !== "undefined" ? ${varName} : undefined`, sandbox);
    if (viaLexical !== undefined) return viaLexical;
  } catch (e) { /* fallback below */ }
  return sandbox.window[varName];
}

// ticker ที่ต้องดึงราคา: BUY-rated ใน REPORTS ∪ ทุกแถวตารางใน portfolio/buy_list.md
function collectTickers() {
  const tickers = new Map(); // ticker -> { reason: ['report-buy'|'buy-list'], reportDate }
  const reports = loadScriptAndRead('dashboard/data.js', 'REPORTS') || [];
  for (const r of reports) {
    const rec = String(r.recommendation || '').trim().toUpperCase();
    if (rec.startsWith('BUY') && r.ticker) {
      tickers.set(r.ticker, { reasons: ['report-buy'], reportDate: r.date || null });
    }
  }
  const buyListPath = path.join(REPO, 'portfolio', 'buy_list.md');
  if (fs.existsSync(buyListPath)) {
    const text = fs.readFileSync(buyListPath, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const m = /^\|\s*\*\*([A-Z]{1,6})\*\*\s*\|/.exec(line);
      if (m) {
        const t = m[1];
        if (!tickers.has(t)) tickers.set(t, { reasons: ['buy-list'], reportDate: null });
        else tickers.get(t).reasons.push('buy-list');
      }
    }
  }
  return tickers;
}

async function fetchYahoo(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5d&interval=1d`;
  const r = await get(url);
  const j = JSON.parse(r.body);
  const result = j && j.chart && j.chart.result && j.chart.result[0];
  if (!result) throw new Error(`yahoo ${symbol}: no result (status ${r.status})`);
  const ts = result.timestamp;
  const q = result.indicators.quote[0];
  const closes = q.close;
  const bars = [];
  for (let i = 0; i < closes.length; i++) {
    if (closes[i] == null) continue;
    bars.push({ date: new Date(ts[i] * 1000).toISOString().slice(0, 10), close: round2(closes[i]) });
  }
  if (bars.length < 2) throw new Error(`yahoo ${symbol}: not enough closes (got ${bars.length})`);
  return { bars, url };
}

async function fetchCnbcChunk(symbols) {
  const url = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${symbols.join('|')}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1`;
  const r = await get(url);
  const j = JSON.parse(r.body);
  const quotes = (j.FormattedQuoteResult && j.FormattedQuoteResult.FormattedQuote) || [];
  const out = {};
  for (const q of quotes) {
    const num = s => parseFloat(String(s).replace(/,/g, ''));
    out[q.symbol] = {
      last: round2(num(q.last)),
      previousDayClosing: round2(num(q.previous_day_closing)),
      marketStatus: q.curmktstatus,
    };
  }
  return out;
}

async function fetchCnbcAll(symbols) {
  const out = {};
  for (let i = 0; i < symbols.length; i += CNBC_CHUNK) {
    const chunk = symbols.slice(i, i + CNBC_CHUNK);
    try {
      const r = await fetchCnbcChunk(chunk);
      Object.assign(out, r);
    } catch (e) { /* chunk ล้ม — ticker ในชุดนี้จะไม่มี cnbc cross-check เลย ข้าม */ }
  }
  return out;
}

// เลือกแท่งค่าปิดที่ตรงกับ cnbcRef มากที่สุด แทนการ fix index ตาม marketOpen อย่างเดียว —
// PRE_MKT ของ CNBC (ก่อนตลาดเปิดวันถัดไป) ไม่ได้แปลว่าแท่งล่าสุดของ Yahoo (ปิดไปแล้วจริง) เป็นแท่ง
// ค้าง เหมือนตอนตลาด "กำลังเปิดอยู่จริง" (REG_MKT) — ถ้า fix ไปที่ bars[n-2] เสมอตอน PRE_MKT จะ
// เทียบกับแท่งที่เก่าไป 1 วันผิดๆ แล้วเข้าใจผิดว่า 2 แหล่งไม่ตรงกัน (บั๊กที่เจอจริงกับ RKLB ตอนทดสอบ
// — cnbc.last=55.93 last_time=2026-12-04 ตรงกับ yahoo bars[n-1] เป๊ะ แต่ของเดิมดันไปเทียบ bars[n-2])
function pickClose(bars, marketOpen, cnbcRef) {
  const n = bars.length;
  const candidates = marketOpen && n >= 2 ? [bars[n - 1], bars[n - 2]] : [bars[n - 1]];
  let best = candidates[0];
  let bestDiff = cnbcRef != null ? pctDiff(best.close, cnbcRef) : 0;
  for (const c of candidates.slice(1)) {
    const d = cnbcRef != null ? pctDiff(c.close, cnbcRef) : 0;
    if (d < bestDiff) { best = c; bestDiff = d; }
  }
  return best;
}

async function runBatched(items, size, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    const chunk = items.slice(i, i + size);
    const results = await Promise.all(chunk.map(it => fn(it).catch(e => ({ error: e.message, item: it }))));
    out.push(...results);
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const outFile = args.out || path.join(REPO, 'dashboard', 'watchPrices.js');
  const dryRun = !!args.dryRun;

  const tickerMap = collectTickers();
  const tickers = [...tickerMap.keys()].sort();
  console.log(`เช็ก ${tickers.length} ticker: ${tickers.join(', ')}`);

  const cnbc = await fetchCnbcAll(tickers);

  const results = await runBatched(tickers, BATCH_SIZE, async (symbol) => {
    const yahoo = await fetchYahoo(symbol);
    const cq = cnbc[symbol];
    const marketOpen = cq ? OPEN_MARKET_STATUSES.has(cq.marketStatus) : false;
    if (!cq) {
      // ไม่มี cnbc cross-check เลย — ไม่เชื่อแหล่งเดียว ข้าม ticker นี้ (เกณฑ์ >=2 แหล่ง)
      return { symbol, skipped: true, reason: 'no cnbc quote' };
    }
    const cnbcRef = marketOpen ? cq.previousDayClosing : cq.last;
    const pick = pickClose(yahoo.bars, marketOpen, cnbcRef);
    if (!cnbcRef || !pick) return { symbol, skipped: true, reason: 'missing close value' };
    const diff = pctDiff(pick.close, cnbcRef);
    if (diff > 2) return { symbol, skipped: true, reason: `2 แหล่งต่างกัน ${diff.toFixed(2)}%` };
    return {
      symbol,
      close: pick.close,
      date: pick.date,
      sources: [
        { name: 'yahoo-chart-api', close: pick.close, date: pick.date },
        { name: 'cnbc-quote-api', close: cnbcRef, marketStatus: cq.marketStatus },
      ],
    };
  });

  const watchPrices = {};
  const skipped = [];
  for (const r of results) {
    if (r.error) { skipped.push(`${r.item}: ${r.error}`); continue; }
    if (r.skipped) { skipped.push(`${r.symbol}: ${r.reason}`); continue; }
    watchPrices[r.symbol] = { close: r.close, date: r.date, sources: r.sources };
  }

  const generatedAt = new Date().toISOString();
  const body = `// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = ${JSON.stringify(watchPrices, null, 2)};
const WATCH_PRICES_META = { generatedAt: ${JSON.stringify(generatedAt)}, staleDays: ${STALE_DAYS}, skipped: ${JSON.stringify(skipped)} };
`;

  if (dryRun) {
    console.log(`[--dry-run] จะเขียน ${outFile} (${body.length} bytes) — ไม่ได้เขียนจริง`);
    console.log(`ได้ราคา: ${Object.keys(watchPrices).length}/${tickers.length} ตัว`);
    if (skipped.length) console.log(`ข้าม: ${skipped.join(' | ')}`);
    return;
  }
  fs.writeFileSync(outFile, body, 'utf8');
  console.log(`เขียน ${outFile} แล้ว — ได้ราคา ${Object.keys(watchPrices).length}/${tickers.length} ตัว`);
  if (skipped.length) console.log(`ข้าม: ${skipped.join(' | ')}`);
}

main().catch(e => { console.error('watch_prices.js error (ไม่เขียนไฟล์):', e.message); process.exitCode = 0; });
