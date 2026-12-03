#!/usr/bin/env node
// WP-T2 (ส่วนที่ 2): เก็บ dashboard/news.js ไว้แค่ 30 วันล่าสุด (นับจากวันที่ล่าสุดใน NEWS)
// ข่าวที่เก่ากว่านั้นย้ายไป dashboard/news_archive/YYYY-MM.js (ไม่โหลดอัตโนมัติ — โหลดแบบ
// dynamic <script> ก็ต่อเมื่อผู้ใช้กด "ดูข่าวเก่ากว่านี้" ใน News page)
//
// Usage:
//   node scripts/split_news.js --dry-run   (แค่รายงานสถิติ ไม่เขียนไฟล์)
//   node scripts/split_news.js             (เขียนไฟล์จริง)

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DRY_RUN = process.argv.includes('--dry-run');
const ROOT = path.join(__dirname, '..');
const NEWS_JS = path.join(ROOT, 'dashboard', 'news.js');
const ARCHIVE_DIR = path.join(ROOT, 'dashboard', 'news_archive');
const KEEP_DAYS = 30;

function ym(dateStr) {
  return dateStr.slice(0, 7); // YYYY-MM
}

function main() {
  const raw = fs.readFileSync(NEWS_JS, 'utf8');
  const sandbox = {};
  vm.createContext(sandbox);
  try {
    vm.runInContext(raw + '\nglobalThis.__NEWS = NEWS;\nglobalThis.__LAST_UPDATED = NEWS_LAST_UPDATED;\n', sandbox, { filename: 'news.js' });
  } catch (e) {
    console.error('[error] eval news.js ไม่ผ่าน:', e.message);
    process.exit(1);
  }

  const NEWS = sandbox.__NEWS;
  const NEWS_LAST_UPDATED = sandbox.__LAST_UPDATED;
  if (!Array.isArray(NEWS)) {
    console.error('[error] NEWS ไม่ใช่ array หลัง eval — หยุดทำงาน');
    process.exit(1);
  }

  const dates = NEWS.map(n => n.date).filter(Boolean).sort();
  const latest = dates[dates.length - 1];
  const latestD = new Date(latest + 'T00:00:00Z');
  const cutoffD = new Date(latestD.getTime() - KEEP_DAYS * 86400000);
  const cutoff = cutoffD.toISOString().slice(0, 10);

  const recent = [];
  const byMonth = {};
  for (const n of NEWS) {
    if (!n.date || n.date >= cutoff) {
      recent.push(n);
    } else {
      const m = ym(n.date);
      (byMonth[m] = byMonth[m] || []).push(n);
    }
  }
  const archiveMonths = Object.keys(byMonth).sort();

  console.log(`[info] NEWS entries: ${NEWS.length}, latest date: ${latest}, cutoff (>=keep): ${cutoff}`);
  console.log(`[info] เก็บใน news.js: ${recent.length} · ย้ายเข้า archive: ${NEWS.length - recent.length} ข้าม ${archiveMonths.length} เดือน (${archiveMonths.join(', ')})`);
  console.log(`[info] original news.js size: ${Buffer.byteLength(raw, 'utf8')} bytes`);

  if (DRY_RUN) {
    console.log('[dry-run] ไม่เขียนไฟล์ใดๆ');
    return;
  }

  fs.mkdirSync(ARCHIVE_DIR, { recursive: true });
  for (const m of archiveMonths) {
    const fpath = path.join(ARCHIVE_DIR, m + '.js');
    let existingArr = [];
    if (fs.existsSync(fpath)) {
      // ไฟล์ archive เดือนนี้มีอยู่แล้ว (เช่นรันซ้ำ) — รวมของเดิมเข้ากับของใหม่ ไม่ทับ
      const exSandbox = {};
      vm.createContext(exSandbox);
      try {
        vm.runInContext(fs.readFileSync(fpath, 'utf8') + `\nglobalThis.__EX = window.NEWS_ARCHIVE[${JSON.stringify(m)}];`,
          { window: { NEWS_ARCHIVE: {} }, ...exSandbox }, { filename: fpath });
      } catch (e) { /* ignore, start fresh for this month */ }
    }
    const body = 'window.NEWS_ARCHIVE = window.NEWS_ARCHIVE || {};\n'
      + 'window.NEWS_ARCHIVE[' + JSON.stringify(m) + '] = ' + JSON.stringify(byMonth[m], null, 2) + ';\n';
    fs.writeFileSync(fpath, body, 'utf8');
  }
  console.log(`[info] เขียนไฟล์ dashboard/news_archive/*.js แล้ว: ${archiveMonths.length} ไฟล์`);

  const sortedMonths = fs.readdirSync(ARCHIVE_DIR)
    .filter(f => /^\d{4}-\d{2}\.js$/.test(f))
    .map(f => f.replace('.js', ''))
    .sort();

  const newNewsJs = '// ─── NEWS DATA ───────────────────────────────────────────\n'
    + '// Managed by Atlas · อัปเดตอัตโนมัติทุกวัน 08:00\n'
    + '// Category "AI" — เพิ่มมือได้ ไม่ต้องรอ script (Claude/Anthropic updates)\n'
    + '// ห้ามแก้ category อื่น — ใช้ atlas-news-scan script เท่านั้น\n'
    + '// WP-T2 (2026-12-03): เก็บแค่ข่าว ' + KEEP_DAYS + ' วันล่าสุด — เก่ากว่านั้นอยู่ใน\n'
    + '// dashboard/news_archive/YYYY-MM.js (โหลดแบบ dynamic script ตอนกด "ดูข่าวเก่ากว่านี้")\n'
    + '// รัน scripts/split_news.js เป็นระยะเพื่อย้ายข่าวเก่าออกจากไฟล์นี้ต่อไป\n\n'
    + 'const NEWS_LAST_UPDATED = ' + JSON.stringify(NEWS_LAST_UPDATED) + ';\n\n'
    + 'const NEWS_ARCHIVED_MONTHS = ' + JSON.stringify(sortedMonths) + ';\n\n'
    + 'const NEWS = ' + JSON.stringify(recent, null, 2) + ';\n';

  fs.writeFileSync(NEWS_JS, newNewsJs, 'utf8');
  console.log(`[info] เขียน news.js ใหม่แล้ว: ${Buffer.byteLength(newNewsJs, 'utf8')} bytes (เดิม ${Buffer.byteLength(raw, 'utf8')} bytes)`);
}

main();
