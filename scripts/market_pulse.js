#!/usr/bin/env node
// scripts/market_pulse.js — CR-1 งานด่วน (Opus 2026-12-02 · CIO ขอ) แผนปรับปรุงระบบ บลจ. CFA
// ดึงค่าปิดล่าสุดของ VIX กับ S&P 500 จาก >=2 แหล่งอัตโนมัติ (ไม่ให้ LLM พิมพ์ตัวเลขเอง) แล้วเขียนลง
// data/market_pulse.json ให้ scripts/check-triggers.js Check 3 อ่านต่อ (deterministic, ไม่ใช้ LLM)
//
// แหล่งที่ 1: Yahoo Finance chart API (query1.finance.yahoo.com/v8/finance/chart/^GSPC, ^VIX)
// แหล่งที่ 2: CNBC quote API (quote.cnbc.com .../restQuote .SPX|.VIX) — มี previous_day_closing +
//   yrhiprice/yrhidate ให้ cross-check 52W high ด้วย (Nasdaq API ไม่รับ symbol ของ index เช่น SPX/VIX
//   โดยตรง — ทดสอบแล้ว 2026-12-02 คืน "Symbol not exists" ส่วน stooq.com ติด anti-bot JS challenge)
//
// ถ้า 2 แหล่งต่างกันเกิน 2% หรือดึงไม่ได้ -> เขียน status: "DATA_NOT_AVAILABLE" ไม่ตัดสินอะไร
// (ตามกฎเหล็ก Training Knowledge Ban + ข้อบังคับของ CR-1 ข้อ 1)
//
// Usage: node scripts/market_pulse.js [--dry-run] [--out path] [--prev path]
// Exit code: 0 เสมอ (ความล้มเหลวของ network ถูกบันทึกเป็น DATA_NOT_AVAILABLE ไม่ throw)

const fs = require('fs');
const path = require('path');
const https = require('https');

const DEFAULT_REFERENCE_HIGH = { value: 7818.93, date: '2026-10-06', source: 'agent_notes/atlas/2026-11-21_regime.md' };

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

async function fetchYahoo(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5d&interval=1d`;
  const r = await get(url);
  const j = JSON.parse(r.body);
  const result = j && j.chart && j.chart.result && j.chart.result[0];
  if (!result) throw new Error(`yahoo ${symbol}: no result (status ${r.status})`);
  const ts = result.timestamp;
  const q = result.indicators.quote[0];
  const closes = q.close;
  const idx = [];
  for (let i = 0; i < closes.length; i++) if (closes[i] != null) idx.push(i);
  if (idx.length < 2) throw new Error(`yahoo ${symbol}: not enough closes`);
  const last = idx[idx.length - 1];
  const prev = idx[idx.length - 2];
  const close = closes[last];
  const prevClose = closes[prev];
  const date = new Date(ts[last] * 1000).toISOString().slice(0, 10);
  return { close: round2(close), prevClose: round2(prevClose), date, pctChangeDay: round2((close / prevClose - 1) * 100), url };
}

async function fetchCnbc() {
  const url = 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX|.VIX&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1';
  const r = await get(url);
  const j = JSON.parse(r.body);
  const quotes = j.FormattedQuoteResult.FormattedQuote;
  const out = {};
  for (const q of quotes) {
    const num = s => parseFloat(String(s).replace(/,/g, ''));
    out[q.symbol] = {
      last: round2(num(q.last)),
      previousDayClosing: round2(num(q.previous_day_closing)),
      yrHi: round2(num(q.yrhiprice)),
      yrHiDate: mdyToIso(q.yrhidate),
      changePct: parseFloat(String(q.change_pct).replace('%', '')),
      marketStatus: q.curmktstatus,
      time: q.last_time,
    };
  }
  return { spx: out['.SPX'], vix: out['.VIX'], url };
}

// CNBC ส่งวันที่แบบ MM/DD/YY (เช่น "10/06/26") — แปลงเป็น YYYY-MM-DD ให้ตรงกับที่ระบบอื่นใช้ทั้งหมด
function mdyToIso(mdY) {
  if (!mdY || typeof mdY !== 'string') return mdY;
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{2})$/.exec(mdY.trim());
  if (!m) return mdY;
  const [, mm, dd, yy] = m;
  return `20${yy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
}

function round2(n) { return Math.round(n * 100) / 100; }

function pctDiff(a, b) { return Math.abs(a - b) / Math.max(Math.abs(a), 1e-9) * 100; }

function loadPrevReferenceHigh(prevFile) {
  try {
    const prev = JSON.parse(fs.readFileSync(prevFile, 'utf8'));
    if (prev && prev.sp500 && prev.sp500.referenceHigh && typeof prev.sp500.referenceHigh.value === 'number') {
      return prev.sp500.referenceHigh;
    }
  } catch (e) { /* no prior file yet, or unreadable — use default */ }
  return DEFAULT_REFERENCE_HIGH;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.join(__dirname, '..');
  const outFile = args.out || path.join(root, 'data', 'market_pulse.json');
  const prevFile = args.prev || outFile;
  const dryRun = !!args.dryRun;

  const referenceHighPrev = loadPrevReferenceHigh(prevFile);
  const nowIso = new Date().toISOString();

  let yahooSpx, yahooVix, cnbc, errors = [];
  try { yahooSpx = await fetchYahoo('^GSPC'); } catch (e) { errors.push(`yahoo-spx: ${e.message}`); }
  try { yahooVix = await fetchYahoo('^VIX'); } catch (e) { errors.push(`yahoo-vix: ${e.message}`); }
  try { cnbc = await fetchCnbc(); } catch (e) { errors.push(`cnbc: ${e.message}`); }

  let payload;
  if (!yahooSpx || !yahooVix || !cnbc || !cnbc.spx || !cnbc.vix) {
    payload = { status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, errors, note: 'WebSearch/API ไม่สำเร็จ — ห้ามใช้ knowledge cutoff แทน (Training Knowledge Ban)' };
  } else {
    const spxDiffPct = pctDiff(yahooSpx.close, cnbc.spx.last);
    const vixDiffPct = pctDiff(yahooVix.close, cnbc.vix.last);
    if (spxDiffPct > 2 || vixDiffPct > 2) {
      payload = {
        status: 'DATA_NOT_AVAILABLE',
        generatedAt: nowIso,
        note: `2 แหล่งต่างกันเกิน 2% — spxDiffPct=${spxDiffPct.toFixed(2)}, vixDiffPct=${vixDiffPct.toFixed(2)}`,
        raw: { yahooSpx, yahooVix, cnbc },
      };
    } else {
      // S&P reference high เขยิบขึ้นเองเมื่อมีค่าปิดที่สูงกว่า (ตามสเปก CR-1 ข้อ 1)
      let referenceHigh = referenceHighPrev;
      if (yahooSpx.close > referenceHigh.value) {
        referenceHigh = { value: yahooSpx.close, date: yahooSpx.date, source: 'market_pulse.js (new high observed)' };
      }
      // CNBC yrHi เป็นอีกมุมตรวจสอบ ใช้ค่าที่สูงกว่าระหว่าง 2 แหล่งเสมอ (conservative ด้าน belowHighPct)
      if (cnbc.spx.yrHi && cnbc.spx.yrHi > referenceHigh.value) {
        referenceHigh = { value: cnbc.spx.yrHi, date: cnbc.spx.yrHiDate, source: 'cnbc .SPX yrhiprice' };
      }
      payload = {
        status: 'OK',
        generatedAt: nowIso,
        sp500: {
          close: yahooSpx.close,
          date: yahooSpx.date,
          pctChangeDay: yahooSpx.pctChangeDay,
          referenceHigh,
          sources: [
            { name: 'yahoo-chart-api', url: 'https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=5d&interval=1d', close: yahooSpx.close, date: yahooSpx.date },
            { name: 'cnbc-quote-api', url: 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX', close: cnbc.spx.last, previousDayClosing: cnbc.spx.previousDayClosing },
          ],
        },
        vix: {
          close: yahooVix.close,
          date: yahooVix.date,
          pctChangeDay: yahooVix.pctChangeDay,
          sources: [
            { name: 'yahoo-chart-api', url: 'https://query1.finance.yahoo.com/v8/finance/chart/%5EVIX?range=5d&interval=1d', close: yahooVix.close, date: yahooVix.date },
            { name: 'cnbc-quote-api', url: 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.VIX', close: cnbc.vix.last },
          ],
        },
      };
    }
  }

  const text = JSON.stringify(payload, null, 2) + '\n';
  if (dryRun) {
    console.log(`[--dry-run] จะเขียน ${outFile} (${text.length} bytes) — ไม่ได้เขียนจริง`);
    console.log(text);
    return;
  }
  const dir = path.dirname(outFile);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(outFile, text, 'utf8');
  console.log(`เขียน ${outFile} แล้ว — status=${payload.status}`);
  if (payload.status === 'OK') {
    console.log(`  S&P 500: ${payload.sp500.close} (${payload.sp500.pctChangeDay >= 0 ? '+' : ''}${payload.sp500.pctChangeDay}% ในวัน) referenceHigh=${payload.sp500.referenceHigh.value} (${payload.sp500.referenceHigh.date})`);
    console.log(`  VIX: ${payload.vix.close}`);
  } else {
    console.log(`  errors: ${JSON.stringify(payload.errors || payload.note)}`);
  }
}

main();
