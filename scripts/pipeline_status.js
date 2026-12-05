#!/usr/bin/env node
// scripts/pipeline_status.js — WP7 of แผนปรับปรุงระบบ (CIO-approved 2026-11-24)
//
// ปัญหา: full pipeline (Atlas -> Emma/Quinn -> Bear -> Charlie compile -> Morgan QA) ไม่มีไฟล์
// สถานะกลาง ถ้าชน usage limit กลางทาง คนต่อ (หรือ dispatcher อัตโนมัติ) ต้องไล่อ่านไฟล์เองทุกครั้ง
// ว่า stage ไหนเสร็จแล้ว (ตาม Session Interruption / Resume Protocol ใน CLAUDE.md ที่ให้เช็ก
// closing signature line) — script นี้ทำสิ่งนั้นแบบ deterministic แล้วเขียนผลลง
// pipeline/<TICKER>/status.json ให้ dispatcher (Charlie/Max หรือ cron) อ่านไฟล์เดียวแทน
//
// Stage order ที่เช็ก: atlas -> emma -> quinn -> bear -> morgan -> charlie_report
// (charlie_report อยู่สุดท้ายเพราะ Charlie compile เป็น final report หลัง Morgan QA ตาม pipeline
//  diagram ใน CLAUDE.md: Bear -> Charlie สรุป+เขียน Report -> Morgan QA ตรวจ — ในทางปฏิบัติ Charlie
//  เขียน "provisional" ก่อน Morgan เสมอ แต่การ "compile เป็น final published version" ที่ WP7 ต้อง
//  track ว่าทำไปหรือยัง เกิด "หลัง" Morgan ตอบกลับ (ดู ADSK 2026-12-01: Morgan เขียนว่า "Leo สามารถ
//  บันทึก QA PASS นี้ได้ ... ก่อน Charlie compile เป็น final published report version") — ใช้ลำดับนี้
//  เป็นค่าเริ่มต้นได้ เพราะตรงกับของจริงในโปรเจกต์นี้ ไม่ใช่กฎการลงทุนใดๆ (infra tracking เท่านั้น)
//
// ไม่แก้ไฟล์ของ agent ใดๆ — อ่านอย่างเดียวแล้วเขียนแค่ pipeline/<TICKER>/status.json
//
// Usage:
//   node scripts/pipeline_status.js <TICKER> [--dry-run] [--root path] [--quiet]
//   node scripts/pipeline_status.js --all [--dry-run]   (สแกนทุก ticker ที่มีไฟล์ agent_notes/atlas)
//
// Exit code: 0 = ran fine, 1 = ticker ไม่พบไฟล์ atlas เลย (ยังไม่เคยเข้า pipeline)

const fs = require('fs');
const path = require('path');

const STAGE_ORDER = ['atlas', 'emma', 'quinn', 'bear', 'morgan', 'charlie_report'];
const AGENT_DIR = { atlas: 'atlas', emma: 'emma', quinn: 'quinn', bear: 'bear', morgan: 'morgan' };
const SIGNATURE_NAME = { atlas: 'Atlas', emma: 'Emma', quinn: 'Quinn', bear: 'Bear', morgan: 'Morgan' };

function parseArgs(argv) {
  const out = { dryRun: false, quiet: false, root: null, all: false, ticker: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') out.dryRun = true;
    else if (a === '--quiet') out.quiet = true;
    else if (a === '--all') out.all = true;
    else if (a === '--root') out.root = argv[++i];
    else if (!a.startsWith('--') && !out.ticker) out.ticker = a.toUpperCase();
  }
  return out;
}

function listDatedFiles(dir, ticker) {
  // ไฟล์ของ agent แต่ละคนชื่อ YYYY-MM-DD_TICKER*.md (ดู Output Files table ใน CLAUDE.md)
  if (!fs.existsSync(dir)) return [];
  const re = new RegExp(`^(\\d{4}-\\d{2}-\\d{2})_${ticker}([_.].*)?\\.md$`, 'i');
  return fs.readdirSync(dir)
    .map(f => { const m = f.match(re); return m ? { file: f, date: m[1] } : null; })
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function hasClosingSignature(content, agentName, ticker) {
  // Session Interruption / Resume Protocol: ไฟล์สมบูรณ์ต้องจบด้วย closing signature line
  // รูปแบบ `*AgentName — YYYY-MM-DD ... | TICKER ...*` — เช็กแค่ไม่กี่บรรทัดสุดท้ายที่ไม่ว่าง
  const lines = content.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  const tail = lines.slice(-6).join(' ');
  const re = new RegExp(`\\*\\s*${agentName}\\s*[—-].*${ticker}`, 'i');
  return re.test(tail);
}

function findReportFile(repoRoot, ticker) {
  const dir = path.join(repoRoot, 'reports');
  if (!fs.existsSync(dir)) return null;
  const re = new RegExp(`^${ticker}_\\d{4}-\\d{2}-\\d{2}\\.md$`, 'i');
  const matches = fs.readdirSync(dir).filter(f => re.test(f));
  return matches.length ? path.join(dir, matches[0]) : null;
}

function reportHasCharlieEntrySince(reportPath, cycleDate) {
  if (!reportPath || !fs.existsSync(reportPath)) return false;
  const content = fs.readFileSync(reportPath, 'utf8');
  const logSection = content.split('## 🔄 Update Log')[1];
  if (!logSection) return false;
  // ตัดที่ heading `##` ถัดไปเพื่อไม่อ่านเลยตาราง Update Log
  const table = logSection.split(/\n##\s/)[0];
  const rows = table.split('\n').filter(l => l.trim().startsWith('|') && !l.includes('---'));
  for (const row of rows) {
    const cells = row.split('|').map(c => c.trim());
    // cells[0] = '', [1] = วันที่, ... , last meaningful cell = ผู้รับผิดชอบ
    const dateCell = cells[1];
    const ownerCell = cells[cells.length - 2] || '';
    if (!dateCell || !/^\d{4}-\d{2}-\d{2}$/.test(dateCell)) continue;
    if (dateCell >= cycleDate && /charlie/i.test(ownerCell)) return true;
  }
  return false;
}

function computeStatus(repoRoot, ticker) {
  const atlasFiles = listDatedFiles(path.join(repoRoot, 'agent_notes', 'atlas'), ticker);
  if (atlasFiles.length === 0) {
    return { ticker, found: false };
  }
  const cycleDate = atlasFiles[atlasFiles.length - 1].date; // ไฟล์ atlas ล่าสุด = จุดเริ่ม cycle ปัจจุบัน
  const stages = {};
  let nextStage = null;
  let brokenAt = null;

  for (const stage of ['atlas', 'emma', 'quinn', 'bear', 'morgan']) {
    const dir = path.join(repoRoot, 'agent_notes', AGENT_DIR[stage]);
    const files = listDatedFiles(dir, ticker).filter(f => f.date >= cycleDate);
    if (files.length === 0) {
      stages[stage] = { status: 'missing', file: null };
      if (!brokenAt && !nextStage) nextStage = stage;
      continue;
    }
    // ไฟล์ของ 1 stage ใน cycle เดียวกันอาจมีมากกว่า 1 ไฟล์ (เช่น Atlas แยก macro brief
    // กับ `_data.md` companion ที่ไม่มี closing signature ของตัวเอง) — ถือว่า stage "done"
    // ถ้ามีไฟล์ใดไฟล์หนึ่งที่จบด้วย closing signature ที่ถูกต้อง ไม่ใช่แค่ไฟล์ที่ชื่อมาหลังสุด
    let complete = false;
    let signedFile = null;
    for (const f of files) {
      const fp = path.join(dir, f.file);
      const content = fs.readFileSync(fp, 'utf8');
      if (hasClosingSignature(content, SIGNATURE_NAME[stage], ticker)) { complete = true; signedFile = f; break; }
    }
    const latest = signedFile || files[files.length - 1];
    const fullPath = path.join(dir, latest.file);
    stages[stage] = {
      status: complete ? 'done' : 'incomplete',
      file: path.relative(repoRoot, fullPath).replace(/\\/g, '/'),
      date: latest.date,
      allFiles: files.map(f => f.file),
    };
    if (!complete && !brokenAt) { brokenAt = stage; nextStage = stage; }
  }

  // charlie_report: เช็กแค่ถ้า stage ก่อนหน้าทั้งหมด (atlas..morgan) done ครบ ไม่งั้นยังไม่ถึงตา Charlie
  const priorDone = ['atlas', 'emma', 'quinn', 'bear', 'morgan'].every(s => stages[s] && stages[s].status === 'done');
  const reportPath = findReportFile(repoRoot, ticker);
  const charlieDone = priorDone && reportHasCharlieEntrySince(reportPath, cycleDate);
  stages.charlie_report = {
    status: !priorDone ? 'blocked' : (charlieDone ? 'done' : 'missing'),
    file: reportPath ? path.relative(repoRoot, reportPath).replace(/\\/g, '/') : null,
  };
  if (priorDone && !charlieDone && !nextStage) nextStage = 'charlie_report';

  if (!nextStage && stages.charlie_report.status === 'done') nextStage = null; // complete

  return {
    ticker,
    found: true,
    cycleDate,
    stages,
    nextStage,
    complete: nextStage === null,
  };
}

function writeStatus(repoRoot, result, dryRun) {
  const dir = path.join(repoRoot, 'pipeline', result.ticker);
  const file = path.join(dir, 'status.json');
  const payload = { ...result, computedAt: new Date().toISOString() };
  const text = JSON.stringify(payload, null, 2) + '\n';
  if (dryRun) return { file: path.relative(repoRoot, file).replace(/\\/g, '/'), written: false, payload };
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const prev = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  // idempotent: ไม่เขียนทับถ้าเนื้อหา (ไม่รวม computedAt) เหมือนเดิม เพื่อไม่ให้ git diff มี noise ทุกรัน
  if (prev) {
    try {
      const prevObj = JSON.parse(prev);
      delete prevObj.computedAt;
      const curObj = { ...payload };
      delete curObj.computedAt;
      if (JSON.stringify(prevObj) === JSON.stringify(curObj)) {
        return { file: path.relative(repoRoot, file).replace(/\\/g, '/'), written: false, payload, unchanged: true };
      }
    } catch (e) { /* ไฟล์เดิม parse ไม่ได้ ก็เขียนทับ */ }
  }
  fs.writeFileSync(file, text);
  return { file: path.relative(repoRoot, file).replace(/\\/g, '/'), written: true, payload };
}

function allTickers(repoRoot) {
  const dir = path.join(repoRoot, 'agent_notes', 'atlas');
  if (!fs.existsSync(dir)) return [];
  const re = /^\d{4}-\d{2}-\d{2}_([A-Z]{1,6})(?:[_.].*)?\.md$/;
  const set = new Set();
  for (const f of fs.readdirSync(dir)) {
    const m = f.match(re);
    if (m && !/^regime$/i.test(m[1])) set.add(m[1].toUpperCase());
  }
  return [...set].sort();
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const repoRoot = args.root ? path.resolve(args.root) : path.resolve(__dirname, '..');

  const tickers = args.all ? allTickers(repoRoot) : (args.ticker ? [args.ticker] : null);
  if (!tickers || tickers.length === 0) {
    console.error('Usage: node scripts/pipeline_status.js <TICKER> [--dry-run] | --all [--dry-run]');
    process.exit(1);
  }

  let anyNotFound = false;
  for (const ticker of tickers) {
    const result = computeStatus(repoRoot, ticker);
    if (!result.found) {
      anyNotFound = true;
      if (!args.quiet) console.log(`[skip] ${ticker} — ไม่มีไฟล์ agent_notes/atlas เลย (ยังไม่เคยเข้า pipeline)`);
      continue;
    }
    const w = writeStatus(repoRoot, result, args.dryRun);
    if (!args.quiet) {
      const stageLines = STAGE_ORDER.map(s => `${s}=${result.stages[s].status}`).join(' ');
      const verdict = result.complete ? 'COMPLETE' : `next=${result.nextStage}`;
      const wrote = args.dryRun ? '[dry-run, not written]' : (w.unchanged ? '[unchanged]' : '[written]');
      console.log(`${ticker} cycle=${result.cycleDate} ${stageLines} -> ${verdict} ${wrote} (${w.file})`);
    }
  }
  process.exit(anyNotFound && tickers.length === 1 ? 1 : 0);
}

if (require.main === module) main();

module.exports = { computeStatus, writeStatus, listDatedFiles, hasClosingSignature, STAGE_ORDER };
