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
// แก้ 2026-12-31 (Opus · CIO อนุมัติ): ตัดสินว่าแท่งไหนของ Yahoo "ปิดแล้ว" จากช่วงเวลาซื้อขาย
// ของ Yahoo เอง (meta.currentTradingPeriod.regular แยกต่อ symbol) แทน CNBC curmktstatus — CNBC ค้าง
// REG_MKT ของ .SPX/.VIX ไว้ทั้งคืนหลังตลาดปิด (เจอ 31 ธ.ค. 10:30 น. ไทย = 22:30 ET) สคริปต์เดิมเลยถือว่า
// ตลาดยังเปิดแล้วหยิบค่าปิดของวันก่อนหน้า ไฟล์จึงช้าไป 1 วันทุกครั้งที่รันช่วงกลางวันเวลาไทย · CNBC เหลือ
// หน้าที่แหล่งที่ 2 ไว้เทียบตัวเลข โดยจับคู่วันจาก last_time (ดู crossCheck)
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

// คืน bars เรียงเก่า->ใหม่ (close + date ของแต่ละแท่งที่มีข้อมูลจริง) พร้อมช่วงเวลาซื้อขายปัจจุบันของ Yahoo
// (meta.currentTradingPeriod.regular) ให้ selectClose() ตัดสินว่าแท่งไหนปิดแล้วจริง — ไม่ fix ว่าแท่งสุดท้าย
// คือค่าปิดเสมอ เพราะระหว่างตลาดเปิดมันไม่ใช่ (แก้ Opus ตรวจ 2026-12-02 ข้อ 2)
async function fetchYahoo(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5d&interval=1d`;
  const r = await get(url);
  const j = JSON.parse(r.body);
  const result = j && j.chart && j.chart.result && j.chart.result[0];
  if (!result) throw new Error(`yahoo ${symbol}: no result (status ${r.status})`);
  const meta = result.meta || {};
  const tz = meta.exchangeTimezoneName || 'America/New_York';
  const ts = result.timestamp;
  const q = result.indicators.quote[0];
  const closes = q.close;
  const bars = [];
  for (let i = 0; i < closes.length; i++) {
    if (closes[i] == null) continue;
    bars.push({ date: tradingDate(ts[i], tz), close: round2(closes[i]) });
  }
  if (bars.length < 3) throw new Error(`yahoo ${symbol}: not enough closes (need >=3, got ${bars.length})`);
  const reg = meta.currentTradingPeriod && meta.currentTradingPeriod.regular;
  const regular = reg && Number.isFinite(reg.start) && Number.isFinite(reg.end) ? { start: reg.start, end: reg.end } : null;
  return { symbol, bars, url, tz, regular };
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

// วันที่ซื้อขาย (YYYY-MM-DD) ตามเขตเวลาของตลาดนั้น (Yahoo meta.exchangeTimezoneName: ^GSPC = New York,
// ^VIX = Chicago)
function tradingDate(sec, tz) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(sec * 1000));
}

// เลือกค่าปิดที่สมบูรณ์ล่าสุดของ symbol หนึ่ง จากช่วงเวลาซื้อขายของ Yahoo เอง (แก้ 2026-12-31 — เดิมใช้
// CNBC curmktstatus ซึ่งค้าง REG_MKT หลังตลาดปิด): แท่งนับว่า "ปิดแล้ว" เมื่อเป็นของวันก่อน session
// ปัจจุบัน หรือเป็นของ session ปัจจุบันที่ถึงเวลาปิดแล้ว · ตัดทิ้งแท่งของ session ที่ยังไม่จบ (ระหว่างวัน
// หรือช่วงเช้ามืดของ ^VIX ที่ Yahoo นับ session 03:00–16:15 ET) และแท่งที่ใหม่กว่า session ที่ Yahoo บอก
function selectClose(y, nowSec) {
  if (!y.regular) return { error: `yahoo ${y.symbol}: ไม่มี meta.currentTradingPeriod.regular — บอกไม่ได้ว่าแท่งล่าสุดปิดแล้วหรือยัง` };
  const sessionDate = tradingDate(y.regular.start, y.tz);
  const sessionEnded = nowSec >= y.regular.end;
  const complete = y.bars.filter(b => b.date < sessionDate || (b.date === sessionDate && sessionEnded));
  const excludedBarDates = y.bars.filter(b => !complete.includes(b)).map(b => b.date);
  const n = complete.length;
  if (n < 2) return { error: `yahoo ${y.symbol}: ค่าปิดที่สมบูรณ์ไม่พอ (ต้องการ >=2 แท่ง, ได้ ${n})` };
  const last = complete[n - 1];
  const prev = complete[n - 2];
  return {
    close: last.close,
    date: last.date,
    pctChangeDay: round2((last.close / prev.close - 1) * 100),
    sessionInProgress: nowSec >= y.regular.start && nowSec < y.regular.end,
    session: {
      date: sessionDate,
      start: new Date(y.regular.start * 1000).toISOString(),
      end: new Date(y.regular.end * 1000).toISOString(),
      ended: sessionEnded,
      excludedBarDates,
    },
    bars: y.bars,
  };
}

// เทียบค่าปิดที่เลือกกับ CNBC ให้ถูกวัน — CNBC last คือราคาของวันตาม last_time ส่วน previous_day_closing
// คือค่าปิดของวันซื้อขายก่อนหน้านั้น:
//  - CNBC อยู่วันเดียวกับค่าปิดที่เลือก -> เทียบกับ last
//  - CNBC ขึ้นวันใหม่แล้ว (session ใหม่เริ่ม) -> เทียบกับ previous_day_closing และวันก่อนหน้าของ CNBC ต้องเป็น
//    วันที่เลือก (ดูจากแท่งของ Yahoo เอง ถ้า Yahoo ยังไม่มีแท่งของวันนั้นค่อยถอยแบบนับวันทำการ)
//  - CNBC ค้างอยู่วันที่เก่ากว่า -> ยืนยัน 2 แหล่งไม่ได้
function crossCheck(sel, q, label) {
  const cnbcDate = parseDateFromCnbcTime(q.time);
  if (!cnbcDate) return { ok: false, note: `${label}: อ่านวันที่จาก cnbc last_time ไม่ได้ (${q.time})` };
  let ref;
  let refField;
  if (sel.date === cnbcDate) {
    ref = q.last;
    refField = 'last';
  } else if (sel.date < cnbcDate) {
    const i = sel.bars.findIndex(b => b.date === cnbcDate);
    const cnbcPrevDate = i > 0 ? sel.bars[i - 1].date : prevBusinessDayIso(cnbcDate);
    if (cnbcPrevDate !== sel.date) {
      return { ok: false, note: `${label}: วันที่ 2 แหล่งไม่ตรงกัน — yahoo ค่าปิดวันที่ ${sel.date}, cnbc last_time=${q.time} (ค่าปิดก่อนหน้าของ cnbc น่าจะเป็นวันที่ ${cnbcPrevDate})` };
    }
    ref = q.previousDayClosing;
    refField = 'previousDayClosing';
  } else {
    return { ok: false, note: `${label}: cnbc ยังค้างที่วันที่ ${cnbcDate} เก่ากว่าค่าปิดของ yahoo (${sel.date}) — ยืนยัน 2 แหล่งไม่ได้` };
  }
  if (!Number.isFinite(ref)) return { ok: false, note: `${label}: cnbc ${refField} ไม่มีค่า` };
  const diffPct = pctDiff(sel.close, ref);
  if (diffPct > 2) {
    return { ok: false, note: `${label}: 2 แหล่งต่างกันเกิน 2% — yahoo ${sel.close} (${sel.date}) vs cnbc ${refField} ${ref} (${diffPct.toFixed(2)}%)` };
  }
  return { ok: true, ref, refField, cnbcDate, diffPct: round2(diffPct) };
}

function closeBasisText(sel) {
  if (sel.session.excludedBarDates.length) {
    return `แท่งของ ${sel.session.excludedBarDates.join(', ')} ยังไม่ปิดตอนดึงข้อมูล (ตามช่วงเวลาซื้อขายของ Yahoo) — ใช้ค่าปิดที่สมบูรณ์ล่าสุดแทนราคาระหว่างวัน`;
  }
  return 'ค่าปิดล่าสุด (ตามช่วงเวลาซื้อขายของ Yahoo ไม่มีแท่งที่ยังไม่ปิด)';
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
  const now = new Date();
  const nowIso = now.toISOString();
  const nowSec = Math.floor(now.getTime() / 1000);

  let yahooSpx, yahooVix, cnbc;
  const errors = [];
  try { yahooSpx = await fetchYahoo('^GSPC'); } catch (e) { errors.push(`yahoo-spx: ${e.message}`); }
  try { yahooVix = await fetchYahoo('^VIX'); } catch (e) { errors.push(`yahoo-vix: ${e.message}`); }
  try { cnbc = await fetchCnbc(); } catch (e) { errors.push(`cnbc: ${e.message}`); }

  const payload = buildPayload({ yahooSpx, yahooVix, cnbc, errors, referenceHighPrev, nowIso, nowSec });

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
    console.log(`  S&P 500: ${payload.sp500.close} (${payload.sp500.date}, ${payload.sp500.pctChangeDay >= 0 ? '+' : ''}${payload.sp500.pctChangeDay}% ในวัน) referenceHigh=${payload.sp500.referenceHigh.value} (${payload.sp500.referenceHigh.date}) marketOpen=${payload.marketOpen}`);
    console.log(`  VIX: ${payload.vix.close} (${payload.vix.date})`);
  } else {
    console.log(`  errors: ${JSON.stringify(payload.errors || payload.note)}`);
  }
}

// ตัดสินผลจากข้อมูลที่ดึงมาแล้ว — ไม่ยิง network ไม่เขียนไฟล์ (แยกออกมา 2026-12-31 ให้ทดสอบกรณีขอบได้)
function buildPayload({ yahooSpx, yahooVix, cnbc, errors = [], referenceHighPrev, nowIso, nowSec }) {
  if (!yahooSpx || !yahooVix || !cnbc || !cnbc.spx || !cnbc.vix) {
    return { status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, errors, note: 'WebSearch/API ไม่สำเร็จ — ห้ามใช้ knowledge cutoff แทน (Training Knowledge Ban)', referenceHighCarryForward: referenceHighPrev };
  }
  const spxSel = selectClose(yahooSpx, nowSec);
  const vixSel = selectClose(yahooVix, nowSec);
  // marketOpen = session ปกติของ S&P 500 กำลังเปิดอยู่ตอนดึงข้อมูล ตามช่วงเวลาของ Yahoo (ไม่ใช่ CNBC curmktstatus)
  const marketOpen = spxSel.error ? null : spxSel.sessionInProgress;
  if (spxSel.error || vixSel.error) {
    return {
      status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, marketOpen,
      note: [spxSel.error, vixSel.error].filter(Boolean).join(' | '),
      referenceHighCarryForward: referenceHighPrev,
    };
  }
  const spxCheck = crossCheck(spxSel, cnbc.spx, 'S&P 500');
  const vixCheck = crossCheck(vixSel, cnbc.vix, 'VIX');
  if (!spxCheck.ok || !vixCheck.ok) {
    return {
      status: 'DATA_NOT_AVAILABLE', generatedAt: nowIso, marketOpen,
      note: [spxCheck.note, vixCheck.note].filter(Boolean).join(' | '),
      raw: {
        spx: { yahoo: { close: spxSel.close, date: spxSel.date, session: spxSel.session }, cnbc: cnbc.spx },
        vix: { yahoo: { close: vixSel.close, date: vixSel.date, session: vixSel.session }, cnbc: cnbc.vix },
      },
      referenceHighCarryForward: referenceHighPrev,
    };
  }
  return buildOkPayload({ spxSel, vixSel, spxCheck, vixCheck, cnbc, referenceHighPrev, nowIso, marketOpen });
}

function buildOkPayload({ spxSel, vixSel, spxCheck, vixCheck, cnbc, referenceHighPrev, nowIso, marketOpen }) {
  // S&P reference high เขยิบขึ้นเองเมื่อมีค่าปิดที่สูงกว่า (ตามสเปก CR-1 ข้อ 1)
  let referenceHigh = referenceHighPrev;
  if (spxSel.close > referenceHigh.value) {
    referenceHigh = { value: spxSel.close, date: spxSel.date, source: 'market_pulse.js (new high observed)', basis: 'ค่าปิด (closing high)' };
  }
  // CNBC yrHi เป็นอีกมุมตรวจสอบ ใช้ค่าที่สูงกว่าระหว่าง 2 แหล่งเสมอ (conservative ด้าน belowHighPct) —
  // แต่ yrhiprice คือจุดสูงสุดระหว่างวัน 52 สัปดาห์ ไม่ใช่ค่าปิดสูงสุด ต้องติด basis ให้ชัดว่าใช้แบบไหน
  // (แก้ Opus ตรวจ 2026-12-02 ข้อ 5 — เดิมคงไว้ได้เพราะเตือนเร็วขึ้นเล็กน้อย)
  if (cnbc.spx.yrHi && cnbc.spx.yrHi > referenceHigh.value) {
    referenceHigh = { value: cnbc.spx.yrHi, date: cnbc.spx.yrHiDate, source: 'cnbc .SPX yrhiprice', basis: 'จุดสูงสุดระหว่างวัน 52 สัปดาห์ (intraday high) ไม่ใช่ค่าปิดสูงสุด' };
  }
  return {
    status: 'OK',
    generatedAt: nowIso,
    marketOpen,
    sp500: {
      close: spxSel.close,
      date: spxSel.date,
      pctChangeDay: spxSel.pctChangeDay,
      referenceHigh,
      closeBasis: closeBasisText(spxSel),
      yahooSession: spxSel.session,
      sources: [
        { name: 'yahoo-chart-api', url: 'https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=5d&interval=1d', close: spxSel.close, date: spxSel.date },
        { name: 'cnbc-quote-api', url: 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX', close: spxCheck.ref, comparedField: spxCheck.refField, lastTime: cnbc.spx.time, previousDayClosing: cnbc.spx.previousDayClosing, marketStatus: cnbc.spx.marketStatus },
      ],
    },
    vix: {
      close: vixSel.close,
      date: vixSel.date,
      pctChangeDay: vixSel.pctChangeDay,
      closeBasis: closeBasisText(vixSel),
      yahooSession: vixSel.session,
      sources: [
        { name: 'yahoo-chart-api', url: 'https://query1.finance.yahoo.com/v8/finance/chart/%5EVIX?range=5d&interval=1d', close: vixSel.close, date: vixSel.date },
        { name: 'cnbc-quote-api', url: 'https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.VIX', close: vixCheck.ref, comparedField: vixCheck.refField, lastTime: cnbc.vix.time, marketStatus: cnbc.vix.marketStatus },
      ],
    },
  };
}

if (require.main === module) main();

module.exports = { buildPayload, selectClose, crossCheck, tradingDate };
