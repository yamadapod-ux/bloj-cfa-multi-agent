#!/usr/bin/env node
// scripts/validate.js — WP5 of แผนปรับปรุงระบบ (CIO-approved 2026-11-24)
// Deterministic (no LLM) validator — เช็กข้อมูลค้าง/ไม่สอดคล้องกันระหว่างไฟล์ dashboard แล้ว
// สร้าง ledger item (ไม่ใช่แค่พิมพ์ออกมา) เมื่อเจอ — idempotent เหมือน check-triggers.js
// (skip ถ้ามี open item ของ ticker+check เดิมอยู่แล้ว)
//
// เช็ก 5 เรื่องตามสเปก WP5:
//   1. ticker ใน THESIS_WATCH (dashboard/thesisWatch.js) ยังมี position OPEN จริงใน portfolio.js
//   2. data.js LAST_UPDATED ไม่เก่ากว่าวันที่ล่าสุดของ REPORTS
//   3. THESIS_WATCH lastReviewDate ไม่เกิน 45 วัน
//   4. OPEN position ทุกตัวมี stopLoss (ตัวเลข)
//   5. OPEN position ที่มี blendedFV ต้องมี fvVerifiedDate อายุไม่เกิน 6 เดือน (183 วัน)
//
// Usage:
//   node scripts/validate.js [--dry-run] [--portfolio path] [--thesis path] [--data path] [--ledger path]
// Exit code: 0 = ran fine (regardless of findings), 1 = ไม่สามารถอ่าน/parse ไฟล์ข้อมูลที่ต้องใช้

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

function loadJsConst(file, constNames) {
  const code = fs.readFileSync(file, 'utf8')
    + '\n;' + constNames.map(n => `if (typeof ${n} !== 'undefined') { this.${n} = ${n}; }`).join('\n');
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: file });
  const out = {};
  for (const name of constNames) out[name] = sandbox[name];
  return out;
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') { out.dryRun = true; continue; }
    if (a.startsWith('--')) { out[a.slice(2)] = argv[i + 1]; i++; }
  }
  return out;
}

function todayStr() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function calendarDaysBetween(fromStr, toStr) {
  const from = new Date(fromStr + 'T00:00:00Z');
  const to = new Date(toStr + 'T00:00:00Z');
  return Math.round((to - from) / 86400000);
}

function actionsAdd(ledgerFile, { type, title, owner, ticker, due, evidence, defaultOnTimeout }, dryRun) {
  const scriptPath = path.join(__dirname, 'actions.js');
  const args = ['add', '--type', type, '--title', title, '--owner', owner, '--file', ledgerFile];
  if (ticker) args.push('--ticker', ticker);
  if (due) args.push('--due', due);
  if (evidence) args.push('--evidence', evidence);
  if (defaultOnTimeout) args.push('--default-on-timeout', defaultOnTimeout);
  if (dryRun) args.push('--dry-run');
  const result = execFileSync('node', [scriptPath, ...args], { encoding: 'utf8' });
  return result.trim();
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.join(__dirname, '..');
  const portfolioFile = args.portfolio || path.join(root, 'dashboard', 'portfolio.js');
  const thesisFile = args.thesis || path.join(root, 'dashboard', 'thesisWatch.js');
  const dataFile = args.data || path.join(root, 'dashboard', 'data.js');
  const ledgerFile = args.ledger || path.join(root, 'portfolio', 'actions.json');
  const dryRun = !!args.dryRun;
  const today = todayStr();

  let PORTFOLIO, THESIS_WATCH, REPORTS, LAST_UPDATED;
  try {
    ({ PORTFOLIO } = loadJsConst(portfolioFile, ['PORTFOLIO']));
    ({ THESIS_WATCH } = loadJsConst(thesisFile, ['THESIS_WATCH']));
    ({ REPORTS, LAST_UPDATED } = loadJsConst(dataFile, ['REPORTS', 'LAST_UPDATED']));
  } catch (e) {
    console.error(`ERROR: ไม่สามารถอ่าน/parse ไฟล์ข้อมูลได้: ${e.message}`);
    process.exit(1);
  }
  if (!PORTFOLIO || !Array.isArray(PORTFOLIO.positions)) {
    console.error('ERROR: ไม่พบ PORTFOLIO.positions'); process.exit(1);
  }
  if (!Array.isArray(THESIS_WATCH)) { console.error('ERROR: ไม่พบ THESIS_WATCH'); process.exit(1); }
  if (!Array.isArray(REPORTS)) { console.error('ERROR: ไม่พบ REPORTS'); process.exit(1); }
  if (!LAST_UPDATED) { console.error('ERROR: ไม่พบ LAST_UPDATED'); process.exit(1); }

  let ledger;
  try {
    ledger = JSON.parse(fs.readFileSync(ledgerFile, 'utf8'));
  } catch (e) {
    console.error(`ERROR: ไม่สามารถอ่าน ledger ได้: ${e.message}`); process.exit(1);
  }
  const openItems = ledger.items.filter(i => i.status === 'open');
  const findings = [];

  function alreadyOpen(type, ticker, titleSubstr) {
    return openItems.some(i => i.type === type && i.ticker === ticker && (!titleSubstr || i.title.includes(titleSubstr)));
  }

  // เหมือน alreadyOpen แต่ไม่ล็อก type — ใช้กันการสร้างซ้ำกับ item เก่าที่คลุมหลาย ticker ไว้ใน
  // title เดียว (เช่น ACT-0007 "thesisWatch 5 ตัว (REGN/NOW/CRM/ADBE/ADSK) lastReviewDate ค้าง",
  // ticker=null) ซึ่ง validate.js รุ่นแรกจะมองไม่เห็นเพราะเช็ค i.ticker === ticker ตรงๆ
  function alreadyOpenAnywhere(ticker, titleSubstr) {
    return openItems.some(i => i.title.includes(titleSubstr) && (i.ticker === ticker || (!i.ticker && i.title.includes(ticker))));
  }

  const openPositions = PORTFOLIO.positions.filter(p => p.status && String(p.status).startsWith('OPEN'));
  const openTickers = new Set(openPositions.map(p => p.ticker));

  // --- Check 1: thesisWatch ticker ยังถืออยู่จริง ---
  for (const t of THESIS_WATCH) {
    if (!t.ticker) continue;
    if (!openTickers.has(t.ticker)) {
      if (alreadyOpen('other', t.ticker, 'thesisWatch')) {
        console.log(`[skip] ${t.ticker} thesisWatch orphan — ledger item เปิดอยู่แล้ว`);
        continue;
      }
      const title = `${t.ticker} อยู่ใน THESIS_WATCH แต่ไม่พบ position สถานะ OPEN ใน portfolio.js (thesisWatch) — ถอดออกหรือตรวจสอบ roster`;
      const out = actionsAdd(ledgerFile, {
        type: 'other', title, owner: 'Max', ticker: t.ticker,
        evidence: `dashboard/thesisWatch.js ticker=${t.ticker} vs dashboard/portfolio.js PORTFOLIO.positions (ไม่มี status OPEN*)`,
      }, dryRun);
      console.log(`[fire] thesisWatch_orphan: ${t.ticker} — ${out}`);
      findings.push({ check: 'thesisWatch_orphan', ticker: t.ticker });
    }
  }

  // --- Check 2: data.js LAST_UPDATED ไม่เก่ากว่าวันที่ล่าสุดของ REPORTS ---
  const reportDates = REPORTS.map(r => r.date).filter(Boolean).sort();
  const latestReportDate = reportDates.length ? reportDates[reportDates.length - 1] : null;
  if (latestReportDate && LAST_UPDATED < latestReportDate) {
    // บั๊กเดิม: เช็ค substring 'LAST_UPDATED เก่ากว่า' แต่ title จริงมีวันที่แทรกอยู่กลาง
    // ('LAST_UPDATED (2026-11-25) เก่ากว่า...') ทำให้ไม่ match ไม่เคย dedupe ได้ — สร้างซ้ำทุกรอบที่รัน
    // (พบ 2026-12-05: ACT-0032..0035 ซ้ำกัน 4 รายการ) แก้โดยใช้ substring ที่ไม่มีค่าตัวแปรปนอยู่
    if (alreadyOpen('other', null, 'เก่ากว่าวันที่ล่าสุดของ REPORTS')) {
      console.log(`[skip] data.js LAST_UPDATED เก่ากว่า REPORTS ล่าสุด — ledger item เปิดอยู่แล้ว`);
    } else {
      const title = `dashboard/data.js LAST_UPDATED (${LAST_UPDATED}) เก่ากว่าวันที่ล่าสุดของ REPORTS (${latestReportDate}) — Leo ต้องแก้`;
      const out = actionsAdd(ledgerFile, {
        type: 'other', title, owner: 'Leo',
        evidence: `dashboard/data.js LAST_UPDATED=${LAST_UPDATED}, max(REPORTS[].date)=${latestReportDate}`,
      }, dryRun);
      console.log(`[fire] last_updated_stale: ${out}`);
      findings.push({ check: 'last_updated_stale' });
    }
  } else {
    console.log(`[ok] data.js LAST_UPDATED (${LAST_UPDATED}) ไม่เก่ากว่า REPORTS ล่าสุด (${latestReportDate || 'n/a'})`);
  }

  // --- Check 3: THESIS_WATCH lastReviewDate ไม่เกิน 45 วัน ---
  for (const t of THESIS_WATCH) {
    if (!t.ticker || !t.lastReviewDate) continue;
    const age = calendarDaysBetween(t.lastReviewDate, today);
    if (age > 45) {
      if (alreadyOpenAnywhere(t.ticker, 'lastReviewDate')) {
        console.log(`[skip] ${t.ticker} thesisWatch lastReviewDate ค้าง (${age}d) — ledger item เปิดอยู่แล้ว (ตัวเอง หรือ item รวมหลาย ticker)`);
        continue;
      }
      const title = `${t.ticker} thesisWatch lastReviewDate ค้าง ${t.lastReviewDate} (${age} วัน > 45) — ต้อง review ใหม่`;
      const out = actionsAdd(ledgerFile, {
        type: 'qa_reanalysis', title, owner: 'Morgan', ticker: t.ticker,
        evidence: `dashboard/thesisWatch.js THESIS_WATCH[ticker=${t.ticker}].lastReviewDate=${t.lastReviewDate}, อายุ ${age} วัน (วันนี้ ${today})`,
      }, dryRun);
      console.log(`[fire] thesis_review_stale: ${t.ticker} (${age}d) — ${out}`);
      findings.push({ check: 'thesis_review_stale', ticker: t.ticker, age });
    } else {
      console.log(`[ok] ${t.ticker} thesisWatch lastReviewDate ${t.lastReviewDate} (${age}d) ยังไม่เกิน 45 วัน`);
    }
  }

  // --- Check 4: OPEN position ทุกตัวมี stop-loss ---
  for (const p of openPositions) {
    if (typeof p.stopLoss !== 'number') {
      if (alreadyOpen('other', p.ticker, 'ไม่มี stop-loss')) {
        console.log(`[skip] ${p.ticker} ไม่มี stop-loss — ledger item เปิดอยู่แล้ว`);
        continue;
      }
      const title = `${p.ticker} (OPEN position) ไม่มี stop-loss หรือ trigger ใน portfolio.js — ผิด IPS`;
      const out = actionsAdd(ledgerFile, {
        type: 'other', title, owner: 'Max', ticker: p.ticker,
        evidence: `dashboard/portfolio.js PORTFOLIO.positions[ticker=${p.ticker}].stopLoss=${JSON.stringify(p.stopLoss)}`,
      }, dryRun);
      console.log(`[fire] missing_stop_loss: ${p.ticker} — ${out}`);
      findings.push({ check: 'missing_stop_loss', ticker: p.ticker });
    }
  }

  // --- Check 5: FV อายุไม่เกิน 6 เดือน (183 วัน) สำหรับ position ที่มี blendedFV ---
  for (const p of openPositions) {
    if (typeof p.blendedFV !== 'number') continue;
    if (!p.fvVerifiedDate) continue; // ไม่มีวันที่กำกับ — ข้าม (ตามสเปก "ถ้าข้อมูลมีวันที่ให้เช็ก")
    const age = calendarDaysBetween(p.fvVerifiedDate, today);
    if (age > 183) {
      if (alreadyOpen('fv_stale', p.ticker, 'fvVerifiedDate')) {
        console.log(`[skip] ${p.ticker} FV เก่าเกิน 6 เดือน (${age}d) — ledger item เปิดอยู่แล้ว`);
        continue;
      }
      const title = `${p.ticker} FV (fvVerifiedDate ${p.fvVerifiedDate}, ${age} วัน > 6 เดือน) ใช้คำนวณ MOS อยู่ — ต้อง re-verify`;
      const out = actionsAdd(ledgerFile, {
        type: 'fv_stale', title, owner: 'Charlie', ticker: p.ticker,
        evidence: `dashboard/portfolio.js PORTFOLIO.positions[ticker=${p.ticker}].fvVerifiedDate=${p.fvVerifiedDate}, blendedFV=${p.blendedFV}, อายุ ${age} วัน (วันนี้ ${today})`,
      }, dryRun);
      console.log(`[fire] fv_stale_6mo: ${p.ticker} (${age}d) — ${out}`);
      findings.push({ check: 'fv_stale_6mo', ticker: p.ticker, age });
    } else {
      console.log(`[ok] ${p.ticker} FV อายุ ${age}d (fvVerifiedDate ${p.fvVerifiedDate}) ยังไม่เกิน 6 เดือน`);
    }
  }

  console.log(`\n=== validate.js เสร็จ — เจอ ${findings.length} เรื่องใหม่ ===`);
}

main();
