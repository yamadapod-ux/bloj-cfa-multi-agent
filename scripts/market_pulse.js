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

const DEFAULT_REFERENCE_HIGH = {
  value: 7818.93,
  date: '2026-10-06',
  source: 'agent_notes/atlas/2026-11-21_regime.md',
  basis: 'ค่าปิด (closing high)',
};

// CNBC curmktstatus ที่แปลว่า "ตลาดยังเปิดอยู่ ณ เวลาที่ดึงข้อมูล" (แท่งล่าสุดของ Yahoo ยังไม่ใช่ค่าปิด)
const OPEN_MARKET_STATUSES = new Set(['REG_MKT', 'PRE_MKT']);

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

// คืน bars เรียงเก่า->ใหม่ (close + date ของแต่ละแท่งที่มีข้อมูลจริง) ให้ main() เลือกเองว่าจะใช้แท่งไหน
// เป็น "ค่าปิด" ตามสถานะตลาด (ไม่ fix ว่าแท่งสุดท้ายคือค่าปิดเสมอ เพราะระหว่างตลาดเปิดมันไม่ใช่ — แก้ Opus
// ตรวจ 2026-12-02 ข้อ 2)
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
  if (bars.length < 3) throw new Error(`yahoo ${symbol}: not enough closes (need >=3, got ${bars.length})`);
  return { bars, url };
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

// CNBC last_time มาได้ 2 รูปแบบที่สังเกตพบ: ISO เต็ม ("2026-12-01T16:50:35.000-0500") หรือ MM/DD/YY
// ("12/06/26") — เช็ค ISO ก่อน (ชัดเจนไม่กำกวม) แล้วค่อย fallback ไป MM/DD/YY
function parseDateFromCnbcTime(lastTime) {
  if (!lastTime || typeof lastTime !== 'string') return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(lastTime);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const m = /(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(lastTime);
  if (!m) return null;
  let [, mm, dd, yy] = m;
  if (yy.length === 2) yy = `20${yy}`;
  return `${yy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
}

function prevBusinessDayIso(dateStr) {
  const d = new Date(dateStr + 'T00:00:00Z');
  do { d.setUTCDate(d.getUTCDate() - 1); } while (d.getUTCDay() === 0 || d.getUTCDay() === 6);
  return d.toISOString().slice(0, 10);
}

function round2(n) { return Math.round(n * 100) / 100; }

function pctDiff(a, b) { return Math.abs(a - b) / Math.max(Math.abs(a), 1e-9) * 100; }

// เลือกว่าแท่งไหนของ Yahoo คือ "ค่าปิด" ตามสถานะตลาด:
//  - ตลาดปิดแล้ว -> แท่งสุดท้าย (bars[n-1]) คือค่าปิดวันนี้ เทียบกับแท่งก่อนหน้าสำหรับ % เปลี่ยนในวัน
//  - ตลาดยังเปิดอยู่ -> แท่งสุดท้ายยังเป็นราคาระหว่างวัน ใช้แท่งก่อนหน้า (bars[n-2]) เป็นค่าปิดที่สมบูรณ์
//    ล่าสุดแทน เทียบกับแท่งก่อนนั้นอีกขั้น (bars[n-3]) สำหรับ % เปลี่ยนในวันของค่าปิดนั้น
function pickClose(bars, marketOpen) {
  const n = bars.length;
  if (marketOpen) {
    if (n < 3) return null;
    return { close: bars[n - 2].close, date: bars[n - 2].date, pctChangeDay: round2((bars[n - 2].close / bars[n - 3].close - 1) * 100) };
  }
  if (n < 2) return null;
  return { close: bars[n - 1].close, date: bars[n - 1].date, pctChangeDay: round2((bars[n - 1].close / bars[n - 2].close - 1) * 100) };
}

function loadPrevReferenceHigh(prevFile) {
  try {
    const prev = JSON.parse(fs.readFileSync(prevFile, 'utf8'));
    if (prev && prev.sp500 && prev.sp500.referenceHigh && typeof prev.sp500.referenceHigh.value === 'number') {
      return prev.sp500.referenceHigh;
    }
    // รอบก่อนอาจเป็น DATA_NOT_AVAILABLE ที่ carry-forward referenceHigh ไว้คนละ key (ไม่มี sp500 เลย) —
    // แก้ Opus ตรวจ 2026-12-02 ข้อ 5: ห้ามทำ referenceHigh หายไปตอน DATA_NOT_AVAILABLE
    if (prev && prev.referenceHighCarryForward && typeof prev.referenceHighCarryForward.value === 'number') {
      return prev.referenceHighCarryForward;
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
    payload = { status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, errors, note: 'WebSearch/API ไม่สำเร็จ — ห้ามใช้ knowledge cutoff แทน (Training Knowledge Ban)', referenceHighCarryForward: referenceHighPrev };
  } else {
    const marketOpen = OPEN_MARKET_STATUSES.has(cnbc.spx.marketStatus) || OPEN_MARKET_STATUSES.has(cnbc.vix.marketStatus);
    const spxPick = pickClose(yahooSpx.bars, marketOpen);
    const vixPick = pickClose(yahooVix.bars, marketOpen);
    if (!spxPick || !vixPick) {
      payload = { status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, note: 'yahoo ไม่มีแท่งพอให้เลือกค่าปิดที่สมบูรณ์ (ต้องการ >=3 แท่งตอนตลาดเปิด, >=2 ตอนตลาดปิด)', marketOpen, referenceHighCarryForward: referenceHighPrev };
    } else if (marketOpen) {
      // ตลาดยังเปิดอยู่ตอนดึงข้อมูล (แก้ Opus ตรวจ 2026-12-02 ข้อ 2) — ต้องเช็ควันที่ของ 2 แหล่งให้ตรงกัน
      // ก่อนเชื่อแท่งปิดที่เลือก (เทียบกับ cnbc previousDayClosing แทน last ที่ยังเป็นราคาระหว่างวัน)
      const cnbcTradingDate = parseDateFromCnbcTime(cnbc.spx.time);
      const expectedPrevClose = cnbcTradingDate ? prevBusinessDayIso(cnbcTradingDate) : null;
      const spxCrossDiff = pctDiff(spxPick.close, cnbc.spx.previousDayClosing);
      const vixCrossDiff = pctDiff(vixPick.close, cnbc.vix.previousDayClosing);
      if (!expectedPrevClose || expectedPrevClose !== spxPick.date) {
        payload = {
          status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, marketOpen: true,
          note: `ตลาดยังเปิดอยู่ (curmktstatus=${cnbc.spx.marketStatus}) และวันที่ของ 2 แหล่งไม่ตรงกัน — yahoo prev-close date=${spxPick.date}, cnbc last_time=${cnbc.spx.time} (คาดวันปิดก่อนหน้า=${expectedPrevClose})`,
          raw: { yahooSpxDate: spxPick.date, cnbcLastTime: cnbc.spx.time, expectedPrevClose },
          referenceHighCarryForward: referenceHighPrev,
        };
      } else if (spxCrossDiff > 2 || vixCrossDiff > 2) {
        payload = {
          status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, marketOpen: true,
          note: `ตลาดยังเปิดอยู่ — 2 แหล่งต่างกันเกิน 2% เทียบ previousDayClosing — spxDiffPct=${spxCrossDiff.toFixed(2)}, vixDiffPct=${vixCrossDiff.toFixed(2)}`,
          raw: { spxPick, vixPick, cnbc },
          referenceHighCarryForward: referenceHighPrev,
        };
      } else {
        payload = buildOkPayload({ spxPick, vixPick, cnbc, referenceHighPrev, nowIso, marketOpen: true });
      }
    } else {
      const spxDiffPct = pctDiff(spxPick.close, cnbc.spx.last);
      const vixDiffPct = pctDiff(vixPick.close, cnbc.vix.last);
      if (spxDiffPct > 2 || vixDiffPct > 2) {
        payload = {
          status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, marketOpen: false,
          note: `2 แหล่งต่างกันเกิน 2% — spxDiffPct=${spxDiffPct.toFixed(2)}, vixDiffPct=${vixDiffPct.toFixed(2)}`,
          raw: { spxPick, vixPick, cnbc },
          referenceHighCarryForward: referenceHighPrev,
        };
      } else {
        payload = buildOkPayload({ spxPick, vixPick, cnbc, referenceHighPrev, nowIso, marketOpen: false });
      }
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
    console.log(`  S&P 500: ${payload.sp500.close} (${payload.sp500.pctChangeDay >= 0 ? '+' : ''}${payload.sp500.pctChangeDay}% ในวัน) referenceHigh=${payload.sp500.referenceHigh.value} (${payload.sp500.referenceHigh.date}) marketOpen=${payload.marketOpen}`);
    console.log(`  VIX: ${payload.vix.close}`);
  } else {
    console.log(`  errors: ${JSON.stringify(payload.errors || payload.note)}`);
  }
}

function buildOkPayload({ spxPick, vixPick, cnbc, referenceHighPrev, nowIso, marketOpen }) {
  // S&P reference high เขยิบขึ้นเองเมื่อมีค่าปิดที่สูงกว่า (ตามสเปก CR-1 ข้อ 1)
  let referenceHigh = referenceHighPrev;
  if (spxPick.close > referenceHigh.value) {
    referenceHigh = { value: spxPick.close, date: spxPick.date, source: 'market_pulse.js (new high observed)', basis: 'ค่าปิด (closing high)' };
  }
  // CNBC yrHi เป็นอีกมุมตรวจสอบ ใช้ค่าที่สูงกว่าระหว่าง 2 แหล่งเสมอ (conservative ด้าน belowHighPct) —
  // แต่ yrhiprice คือจุดสูงสุดระหว่างวัน 52 สัปดาห์ ไม่ใช่ค่าปิดสูงสุด ต้องติด basis ให้ชัดว่าใช้แบบไหน
  // (แก้ Opus ตรวจ 2026-12-02 ข้อ 5 — เดิมคงไว้ได้เพราะเตือนเร็วขึ้นเล็กน้อย)
  if (cnbc.spx.yrHi && cnbc.spx.yrHi > referenceHigh.value) {
    referenceHigh = { value: cnbc.spx.yrHi, date: cnbc.spx.yrHiDate, source: 'cnbc .SPX yrhiprice', basis: 'จุดสูงสุดระหว่างวัน 52 สัปดาห์ (intraday high) ไม่ใช่ค่าปิดสูงสุด' };
  }
  const sourceCloseSpx = marketOpen ? cnbc.spx.previousDayClosing : cnbc.spx.last;
  const sourceCloseVix = marketOpen ? cnbc.vix.previousDayClosing : cnbc.vix.last;
  return {
    status: 'OK',
    generatedAt: nowIso,
    marketOpen,
    sp500: {
      close: spxPick.close,
      date: spxPick.date,
      pctChangeDay: spxPick.pctChangeDay,
      referenceHigh,
      closeBasis: marketOpen ? 'ตลาดยังเปิดอยู่ตอนดึงข้อมูล — ใช้ค่าปิดที่สมบูรณ์แท่งก่อนหน้าแทนราคาระหว่างวัน' : 'ค่าปิดล่าสุด (ตลาดปิดแล้วตอนดึงข้อมูล)',
      sources: [
        { name: 'yahoo-chart-api', url: 'https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=5d&interval=1d', close: spxPick.close, date: spxPick.date },
        { name: 'cnbc-quote-api', url: 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX', close: sourceCloseSpx, previousDayClosing: cnbc.spx.previousDayClosing, marketStatus: cnbc.spx.marketStatus },
      ],
    },
    vix: {
      close: vixPick.close,
      date: vixPick.date,
      pctChangeDay: vixPick.pctChangeDay,
      sources: [
        { name: 'yahoo-chart-api', url: 'https://query1.finance.yahoo.com/v8/finance/chart/%5EVIX?range=5d&interval=1d', close: vixPick.close, date: vixPick.date },
        { name: 'cnbc-quote-api', url: 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.VIX', close: sourceCloseVix, marketStatus: cnbc.vix.marketStatus },
      ],
    },
  };
}

main();
