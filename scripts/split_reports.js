#!/usr/bin/env node
// WP-T2: ย้าย fullContent ของแต่ละรายงานออกจาก dashboard/data.js ไปเป็นไฟล์แยก
// dashboard/reports/<TICKER>.js — โหลดแบบ dynamic <script> ตอนกดเปิดรายงานเท่านั้น
//
// Usage:
//   node scripts/split_reports.js --dry-run   (แค่รายงานสถิติ ไม่เขียนไฟล์)
//   node scripts/split_reports.js             (เขียนไฟล์จริง)

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DRY_RUN = process.argv.includes('--dry-run');
const ROOT = path.join(__dirname, '..');
const DATA_JS = path.join(ROOT, 'dashboard', 'data.js');
const REPORTS_DIR = path.join(ROOT, 'dashboard', 'reports');

function safeTickerFile(ticker) {
  return String(ticker).replace(/[^A-Za-z0-9_.\-]/g, '_');
}

function main() {
  const raw = fs.readFileSync(DATA_JS, 'utf8');
  const marker = '\nconst SUMMARY';
  const idx = raw.indexOf(marker);
  if (idx === -1) {
    console.error('[error] ไม่เจอ "const SUMMARY" marker ใน data.js — หยุดทำงาน ไม่แก้ไฟล์');
    process.exit(1);
  }
  const headerSrc = raw.slice(0, idx);
  const tailSrc = raw.slice(idx); // ตั้งแต่ "\nconst SUMMARY" ถึงจบไฟล์ — คงไว้ตรงตัว

  const sandbox = {};
  vm.createContext(sandbox);
  const execSrc = headerSrc + '\nglobalThis.__REPORTS = REPORTS;\nglobalThis.__LAST_UPDATED = LAST_UPDATED;\n';
  try {
    vm.runInContext(execSrc, sandbox, { filename: 'data.js (header+REPORTS)' });
  } catch (e) {
    console.error('[error] eval header ไม่ผ่าน:', e.message);
    process.exit(1);
  }

  const REPORTS = sandbox.__REPORTS;
  const LAST_UPDATED = sandbox.__LAST_UPDATED;
  if (!Array.isArray(REPORTS)) {
    console.error('[error] REPORTS ไม่ใช่ array หลัง eval — หยุดทำงาน');
    process.exit(1);
  }

  let withContent = 0;
  let totalContentBytes = 0;
  const tickers = new Set();
  const dup = [];

  const strippedReports = REPORTS.map(r => {
    const clone = Object.assign({}, r);
    if (tickers.has(r.ticker)) dup.push(r.ticker);
    tickers.add(r.ticker);
    if (typeof clone.fullContent === 'string' && clone.fullContent.length > 0) {
      withContent++;
      totalContentBytes += Buffer.byteLength(clone.fullContent, 'utf8');
      delete clone.fullContent;
    }
    return clone;
  });

  console.log(`[info] REPORTS entries: ${REPORTS.length} (unique tickers: ${tickers.size}, ซ้ำ: ${dup.length}${dup.length ? ' -> ' + dup.join(',') : ''})`);
  console.log(`[info] entries with fullContent: ${withContent}, total fullContent bytes: ${totalContentBytes}`);
  console.log(`[info] original data.js size: ${Buffer.byteLength(raw, 'utf8')} bytes`);

  if (DRY_RUN) {
    console.log('[dry-run] ไม่เขียนไฟล์ใดๆ');
    return;
  }

  if (dup.length) {
    console.error('[error] พบ ticker ซ้ำใน REPORTS — ต้องแก้ data.js ก่อน ไม่ทำ split (เสี่ยงไฟล์ชื่อชนกัน)');
    process.exit(1);
  }

  fs.mkdirSync(REPORTS_DIR, { recursive: true });
  let written = 0;
  for (const r of REPORTS) {
    if (typeof r.fullContent !== 'string' || r.fullContent.length === 0) continue;
    const fname = safeTickerFile(r.ticker) + '.js';
    const fpath = path.join(REPORTS_DIR, fname);
    const body = 'window.REPORT_CONTENT = window.REPORT_CONTENT || {};\n'
      + 'window.REPORT_CONTENT[' + JSON.stringify(r.ticker) + '] = ' + JSON.stringify(r.fullContent) + ';\n';
    fs.writeFileSync(fpath, body, 'utf8');
    written++;
  }
  console.log(`[info] เขียนไฟล์ dashboard/reports/*.js แล้ว: ${written} ไฟล์`);

  const newHeader = '// dashboard/data.js — Leo อัปเดตไฟล์นี้หลังทุก analysis\r\n'
    + '// DO NOT edit manually — managed by Leo agent\r\n'
    + '// WP-T2 (2026-12-03): fullContent ของแต่ละรายงานถูกย้ายไป dashboard/reports/<TICKER>.js แล้ว\r\n'
    + '// โหลดแบบ dynamic <script> ตอนกดเปิดรายงาน (ดู loadFullReport() ใน index.html) — ห้ามเพิ่ม fullContent กลับเข้าไฟล์นี้\r\n\r\n'
    + 'const LAST_UPDATED = ' + JSON.stringify(LAST_UPDATED) + ';\r\n\r\n'
    + 'const REPORTS = ' + JSON.stringify(strippedReports, null, 2) + ';\r\n\r\n';

  const newDataJs = newHeader + tailSrc.replace(/^\n/, '');

  fs.writeFileSync(DATA_JS, newDataJs, 'utf8');
  console.log(`[info] เขียน data.js ใหม่แล้ว: ${Buffer.byteLength(newDataJs, 'utf8')} bytes (เดิม ${Buffer.byteLength(raw, 'utf8')} bytes)`);
}

main();
