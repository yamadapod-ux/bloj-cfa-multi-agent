#!/usr/bin/env node
// scripts/pipeline_status.js — WP7 of แผนปรับปรุงระบบ (CIO-approved 2026-11-24)
// แก้ตาม "Fix จาก Checkpoint E" ข้อ 1-5 (Opus 2026-12-06, รอบ 1 ไม่ผ่าน):
//   1. Morgan done ได้ 2 ทาง: ไฟล์ agent_notes/morgan ที่มีลายเซ็น หรือรายงานมี
//      "## Morgan QA Verification" section ที่จบด้วยลายเซ็น Morgan และผลเป็น PASS/CONDITIONAL PASS
//   2. charlie_report done ได้จาก Update Log แบบตาราง "หรือ" แบบ bullet "- **YYYY-MM-DD"
//      และไม่บังคับว่าคอลัมน์ผู้รับผิดชอบต้องมีคำว่า Charlie
//   3. findReportFile เลือกไฟล์ที่วันที่ล่าสุด ไม่ใช่ matches[0]
//   4. ลำดับ stage ที่แท้จริงตาม CLAUDE.md: atlas -> emma -> quinn -> bear -> charlie_report -> morgan
//      (Charlie compile เป็น report ก่อน Morgan ตรวจ QA ไม่ใช่หลัง)
//   5. ticker ที่ cycleDate < 2026-08-23 (ก่อนมีกฎลายเซ็น Session Interruption Protocol)
//      ให้สถานะ "legacy" ไม่ใช่ "incomplete" และไม่มี nextStage
//
// แก้ตาม "Fix จาก Checkpoint E รอบ 3" ข้อ 1-4 (Opus 2026-12-07, รอบ 3 ยังไม่ผ่าน):
//   1. Morgan FAIL ใน agent_notes/morgan ไม่ควรนับว่าเสร็จ — ต้องอ่าน Decision บรรทัดสุดท้ายในไฟล์
//      (กรณี append หลายรอบ FAIL แล้ว PASS ภายหลัง ให้ยึดรอบล่าสุด)
//   2. findReportFile ต้องรับไฟล์ที่มี suffix ต่อท้ายวันที่ (เช่น _v3, _v2_full_pipeline.md)
//      ไม่ใช่แค่ TICKER_YYYY-MM-DD.md เป๊ะ
//   3. extractDatedEntries ต้องจับวันที่ในหัวข้อทุกระดับภายในช่วง Update Log ด้วย ไม่ใช่แค่
//      ตาราง/bullet (เช่น heading "### 2026-09-11 — FULL RE-ANALYSIS" ของ ACN หรือวันที่ที่อยู่
//      ในบรรทัดหัวข้อ Update Log เองแบบ AMZN "## 🔄 Update Log — v3.5 post-Q3 (Charlie, 2026-11-22)")
//   4. ถ้ารายงานของรอบนี้มี Morgan PASS/CONDITIONAL PASS ลงวันที่ >= cycleDate แล้ว (กฎเหล็กข้อ 11
//      บังคับ append ไฟล์เดิมไม่สร้างใหม่ ทำให้บางไฟล์ไม่มีลายเซ็นปิดของ cycle ปัจจุบันแยกต่างหาก)
//      ให้ stage ก่อนหน้าที่ไม่มีลายเซ็นของ cycle นี้ได้สถานะ "done-inferred" แทน "incomplete"/"missing"
//      (งานปลายทางจบแล้ว ต้นทางย่อมจบ) · และยอมรับลายเซ็นที่ไม่มี "| TICKER" ต่อท้าย ถ้าไฟล์นั้นอยู่ใน
//      โฟลเดอร์ของ ticker นั้นอยู่แล้ว (การันตีจาก listDatedFiles ที่ filter ด้วยชื่อไฟล์)
//
// ปัญหา: full pipeline (Atlas -> Emma/Quinn -> Bear -> Charlie compile -> Morgan QA) ไม่มีไฟล์
// สถานะกลาง ถ้าชน usage limit กลางทาง คนต่อ (หรือ dispatcher อัตโนมัติ) ต้องไล่อ่านไฟล์เองทุกครั้ง
// ว่า stage ไหนเสร็จแล้ว (ตาม Session Interruption / Resume Protocol ใน CLAUDE.md ที่ให้เช็ก
// closing signature line) — script นี้ทำสิ่งนั้นแบบ deterministic แล้วเขียนผลลง
// pipeline/<TICKER>/status.json ให้ dispatcher (Charlie/Max หรือ cron) อ่านไฟล์เดียวแทน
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

const STAGE_ORDER = ['atlas', 'emma', 'quinn', 'bear', 'charlie_report', 'morgan'];
const AGENT_DIR = { atlas: 'atlas', emma: 'emma', quinn: 'quinn', bear: 'bear', morgan: 'morgan' };
const SIGNATURE_NAME = { atlas: 'Atlas', emma: 'Emma', quinn: 'Quinn', bear: 'Bear', morgan: 'Morgan' };
const LEGACY_CUTOFF = '2026-08-23'; // ก่อนวันนี้ยังไม่มีกฎ closing signature (Session Interruption Protocol)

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

// Fix รอบ 3 ข้อ 4 (ส่วนแรก): หาลายเซ็นปิดไฟล์ "ทุกจุด" ในไฟล์ (ไม่ใช่แค่ท้ายไฟล์) แล้วคืนวันที่ล่าสุด
// รองรับทั้ง "| TICKER" ต่อท้าย และไม่มี (ไฟล์อยู่ในโฟลเดอร์ของ ticker นั้นอยู่แล้ว การันตีจาก caller)
function extractSignatureDates(content, agentName) {
  const re = new RegExp(`\\*\\s*${agentName}\\s*[—-]\\s*(\\d{4}-\\d{2}-\\d{2})`, 'gi');
  const dates = [];
  let m;
  while ((m = re.exec(content)) !== null) dates.push(m[1]);
  return dates;
}

function hasClosingSignature(content, agentName, ticker) {
  // Session Interruption / Resume Protocol: ไฟล์สมบูรณ์ต้องจบด้วย closing signature line
  // รูปแบบ `*AgentName — YYYY-MM-DD ... | TICKER ...*` — เช็กแค่ไม่กี่บรรทัดสุดท้ายที่ไม่ว่าง
  // Fix รอบ 3 ข้อ 4: ยอมรับลายเซ็นที่ไม่มี "| TICKER" ต่อท้ายด้วย ถ้าไฟล์นั้นเป็นไฟล์ของ ticker นี้อยู่แล้ว
  const lines = content.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  const tail = lines.slice(-6).join(' ');
  const reWithTicker = new RegExp(`\\*\\s*${agentName}\\s*[—-].*${ticker}`, 'i');
  const reBare = new RegExp(`\\*\\s*${agentName}\\s*[—-]\\s*\\d{4}-\\d{2}-\\d{2}`, 'i');
  return reWithTicker.test(tail) || reBare.test(tail);
}

function findReportFile(repoRoot, ticker) {
  // Fix #3 (รอบ 1): เลือกไฟล์ที่วันที่ (ในชื่อไฟล์) ล่าสุด ไม่ใช่ matches[0] จาก readdirSync
  // Fix รอบ 3 ข้อ 2: รับไฟล์ที่มี suffix ต่อท้ายวันที่ด้วย (เช่น _v3.md, _v2_full_pipeline.md)
  // ไม่ใช่แค่ TICKER_YYYY-MM-DD.md เป๊ะ — ไม่งั้น AMZN_2026-10-07_v3.md ถูกข้าม แล้วไปอ่านไฟล์เก่ากว่า
  const dir = path.join(repoRoot, 'reports');
  if (!fs.existsSync(dir)) return null;
  const re = new RegExp(`^${ticker}_(\\d{4}-\\d{2}-\\d{2})(?:_.*)?\\.md$`, 'i');
  const matches = fs.readdirSync(dir)
    .map(f => { const m = f.match(re); return m ? { file: f, date: m[1] } : null; })
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date) || a.file.localeCompare(b.file));
  if (!matches.length) return null;
  const latest = matches[matches.length - 1];
  return { path: path.join(dir, latest.file), date: latest.date };
}

function extractDatedEntries(section) {
  // Fix รอบ 3 ข้อ 3: จับวันที่ "ทุกที่" ในช่วง Update Log ไม่ใช่แค่แถวตาราง/bullet ที่ขึ้นต้นตรงเป๊ะ —
  // ครอบคลุมหัวข้อทุกระดับ (เช่น "### 2026-09-11 — FULL RE-ANALYSIS" ของ ACN) และวันที่ที่อยู่ใน
  // บรรทัดหัวข้อ Update Log เองแบบ AMZN "## 🔄 Update Log — v3.5 post-Q3 (Charlie, 2026-11-22)"
  // (บรรทัดนั้นอยู่ในส่วนที่ parts[1] ของ reportHasCharlieEntrySince เก็บไว้แล้ว เพราะ split เกิดที่
  // string "## 🔄 Update Log" พอดี ส่วนที่เหลือของบรรทัดเดียวกัน " — v3.5 ... 2026-11-22)" ติดมาด้วย)
  const re = /(\d{4}-\d{2}-\d{2})/g;
  const dates = [];
  let m;
  while ((m = re.exec(section)) !== null) dates.push(m[1]);
  return dates;
}

function reportHasCharlieEntrySince(reportPath, cycleDate) {
  if (!reportPath || !fs.existsSync(reportPath)) return false;
  const content = fs.readFileSync(reportPath, 'utf8');
  const parts = content.split('## 🔄 Update Log');
  if (parts.length < 2) return false;
  const logSection = parts[1];
  // ตัดที่ heading `##` ถัดไปเพื่อไม่อ่านเลยตาราง/รายการ Update Log
  const section = logSection.split(/\n##\s/)[0];
  const dates = extractDatedEntries(section);
  return dates.some(d => d >= cycleDate);
}

function morganSectionVerdict(content, ticker, cycleDate, reportDate) {
  // Fix #1 (รอบ 1): Morgan ถือว่าเสร็จได้ 2 ทาง — (a) ไฟล์ agent_notes/morgan มีลายเซ็น (เช็กที่เดิม)
  // (b) รายงานมี "## Morgan QA Verification" section ที่มี "Decision" เป็น PASS/CONDITIONAL PASS
  //     (ไม่ใช่ FAIL) — ถ้ามีลายเซ็น "Morgan — YYYY-MM-DD" แยกต่อหาก (เช่น MTZ รอบ 3) ใช้วันที่นั้น
  //     เช็กกับ cycleDate; ถ้าไม่มีลายเซ็นแยก (เช่น HUBB/NVT/MYRG รอบ 2 ที่ embed อยู่ใน report
  //     เดียวกับที่ Charlie compile ไปเลย) ใช้วันที่ของตัวรายงานเอง (reportDate) แทน
  const idx = content.indexOf('Morgan QA Verification');
  if (idx === -1) return false;
  const rest = content.slice(idx);
  // ตัดที่ heading ระดับ 2 (## ) ถัดไปเท่านั้น — ไม่ตัดที่ sub-heading ระดับ 3+ (### ...) ที่อยู่ภายใน
  // section เดียวกัน (เช่น "### Morgan QA — Full Pipeline Re-Analysis ... [ROUND 1]" ใน GOOGL)
  const nextHeadingIdx = rest.slice(1).search(/\n## (?!#)/);
  const section = nextHeadingIdx === -1 ? rest : rest.slice(0, nextHeadingIdx + 1);
  const tailOfFile = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean).slice(-6).join(' ');
  const dateMatch = (section.match(/\*\s*Morgan\s*[—-]\s*(\d{4}-\d{2}-\d{2})/i) || tailOfFile.match(/\*\s*Morgan\s*[—-]\s*(\d{4}-\d{2}-\d{2})/i));
  const sigDate = dateMatch ? dateMatch[1] : null;
  // Fix รอบ 3 (เสริมของข้อ 3): ถ้าไม่มีลายเซ็น "Morgan —" แยกต่างหาก (เช่น section ลงท้ายด้วย
  // ลายเซ็นของ Charlie ที่ปิดงานรอบนั้นแทน อย่างที่ AMZN v3.5 ทำ: "*Charlie — ... / 2026-11-25
  // (final close-out, ... Morgan QA PASS)*") ให้ใช้วันที่ล่าสุดที่เจอใน section เป็น fallback
  // ก่อนจะ fallback ไปที่วันที่ไฟล์รายงานเอง (ซึ่งมักเป็นวันที่ตั้งต้นของ cycle ไม่ใช่วันปิดงานจริง)
  const sectionDates = extractDatedEntries(section);
  const latestSectionDate = sectionDates.length ? sectionDates.sort().slice(-1)[0] : null;
  // เอาวันที่ "ล่าสุด" ของทุกตัวที่หาได้ (ไม่ใช่ลำดับความสำคัญแบบ sigDate ก่อนแล้วค่อย fallback) —
  // sigDate/reportDate/latestSectionDate บางอันอาจเป็นวันที่เก่ากว่าของจริง (เช่น NFLX ที่ reportDate
  // ตรงกับ cycleDate แต่ section มีวันที่ regime re-call เก่ากว่าปนอยู่ด้วย — ใช้ max กัน false negative)
  const candidates = [sigDate, reportDate, latestSectionDate].filter(Boolean);
  const effectiveDate = candidates.length ? candidates.sort().slice(-1)[0] : null;
  if (effectiveDate && effectiveDate < cycleDate) return false;
  // Guard เพิ่ม: บางรายงานเขียน checklist ของ Charlie เองไว้ล่วงหน้าเป็น self-check รอ Morgan จริง
  // (เช่น ACN "**Status: PASS (pending Morgan review)**") — มีคำว่า "PASS" แต่ไม่ใช่ Morgan ตัดสินจริง
  // ต้องตรวจก่อน Decision/PASS matching อื่นๆ เพราะคำว่า "pending" ชัดเจนว่ายังไม่เสร็จ
  if (/pending\s+(morgan\s+)?review/i.test(section)) return false;
  // Decision line ตามรูปแบบ "**Decision (รอบ N): CONDITIONAL PASS**" หรือ "**Decision: PASS**" ฯลฯ
  const decisionLine = (section.match(/\*\*Decision[^*]*\*\*/i) || [''])[0];
  const scope = decisionLine || section;
  const failMatch = /\bFAIL\b/.test(scope) && !/CONDITIONAL\s+PASS/i.test(scope);
  const passMatch = /\bPASS\b/.test(scope);
  if (failMatch && !passMatch) return false;
  return passMatch;
}

// Fix รอบ 3 ข้อ 1: อ่าน agent_notes/morgan verdict จากไฟล์เอง — ถ้ามี "**Decision...**" หลายจุด
// (กรณี append รอบใหม่ทับรอบเก่า เช่น FAIL แล้วแก้ใหม่เป็น PASS ภายหลัง) ให้ยึด "บรรทัดสุดท้าย" ในไฟล์
// ถ้าไม่มี Decision line ให้ fallback ว่าเสร็จ (เดิมมีแค่เช็กลายเซ็น ไม่เช็กผล — คง backward compatible
// กับไฟล์เก่าที่ไม่ได้เขียน Decision line แบบนี้ไว้)
function morganNotesVerdict(content) {
  const decisionMatches = [...content.matchAll(/\*\*Decision[^*]*\*\*/gi)];
  if (!decisionMatches.length) return true; // ไม่มี Decision line ระบุไว้ — ถือว่าผ่าน (backward compat)
  const lastDecision = decisionMatches[decisionMatches.length - 1][0];
  const failMatch = /\bFAIL\b/i.test(lastDecision) && !/CONDITIONAL\s+PASS/i.test(lastDecision);
  const passMatch = /\bPASS\b/i.test(lastDecision);
  if (failMatch && !passMatch) return false;
  return passMatch || !failMatch; // ไม่มีคำชัดเจนทั้งคู่ -> ไม่ตัดสิทธิ์ (backward compat)
}

function computeStatus(repoRoot, ticker) {
  const atlasFiles = listDatedFiles(path.join(repoRoot, 'agent_notes', 'atlas'), ticker);
  if (atlasFiles.length === 0) {
    return { ticker, found: false };
  }
  let cycleDate = atlasFiles[atlasFiles.length - 1].date; // ไฟล์ atlas ล่าสุด = จุดเริ่ม cycle ปัจจุบัน
  // Fix รอบ 3 ข้อ 4: ถ้าไฟล์ atlas ล่าสุดถูก append ด้วยลายเซ็นใหม่กว่าวันที่ในชื่อไฟล์ (กฎเหล็กข้อ 11
  // บังคับ append ไฟล์เดิม ไม่สร้างไฟล์ใหม่) ให้ใช้วันที่ลายเซ็นล่าสุดเป็น cycleDate แทน
  try {
    const latestAtlasContent = fs.readFileSync(
      path.join(repoRoot, 'agent_notes', 'atlas', atlasFiles[atlasFiles.length - 1].file), 'utf8');
    const sigDates = extractSignatureDates(latestAtlasContent, SIGNATURE_NAME.atlas);
    for (const d of sigDates) if (d > cycleDate) cycleDate = d;
  } catch (e) { /* ignore read errors, keep filename-based cycleDate */ }

  const isLegacy = cycleDate < LEGACY_CUTOFF;
  const stages = {};
  let nextStage = null;

  for (const stage of ['atlas', 'emma', 'quinn', 'bear']) {
    const dir = path.join(repoRoot, 'agent_notes', AGENT_DIR[stage]);
    const files = listDatedFiles(dir, ticker).filter(f => f.date >= cycleDate || stage === 'atlas');
    if (files.length === 0) {
      stages[stage] = { status: isLegacy ? 'legacy' : 'missing', file: null };
      if (!isLegacy && !nextStage) nextStage = stage;
      continue;
    }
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
      status: complete ? 'done' : (isLegacy ? 'legacy' : 'incomplete'),
      file: path.relative(repoRoot, fullPath).replace(/\\/g, '/'),
      date: latest.date,
      allFiles: files.map(f => f.file),
    };
    if (!complete && !isLegacy && !nextStage) nextStage = stage;
  }

  const priorToReportDone = ['atlas', 'emma', 'quinn', 'bear']
    .every(s => stages[s] && (stages[s].status === 'done' || stages[s].status === 'legacy'));

  // charlie_report (Fix #4 รอบ 1: อยู่ก่อน morgan ตามลำดับจริงใน CLAUDE.md)
  const reportInfo = findReportFile(repoRoot, ticker);
  const reportPath = reportInfo ? reportInfo.path : null;
  const reportOwnDateOk = reportInfo ? reportInfo.date >= cycleDate : false; // วิเคราะห์ครั้งแรก
  const reportLogOk = reportPath ? reportHasCharlieEntrySince(reportPath, cycleDate) : false;
  const reportExistsSinceCycle = reportOwnDateOk || reportLogOk;

  // Fix รอบ 3 ข้อ 1+4: ตรวจ Morgan verdict "ล่วงหน้า" (ไม่รอ priorToReportDone) เพื่อใช้ตัดสิน
  // done-inferred ของ stage ก่อนหน้า ถ้าปลายทาง (Morgan) ผ่านแล้วจริง ไม่ว่า atlas/emma/quinn/bear
  // จะมีลายเซ็นของ cycle นี้แยกต่างหากหรือไม่ (append-only rule ทำให้บางไฟล์ไม่มีลายเซ็นใหม่)
  let morganVerdictEarly = false;
  if (reportExistsSinceCycle) {
    const morganDir = path.join(repoRoot, 'agent_notes', AGENT_DIR.morgan);
    const morganFilesEarly = listDatedFiles(morganDir, ticker).filter(f => f.date >= cycleDate);
    for (const f of morganFilesEarly) {
      const content = fs.readFileSync(path.join(morganDir, f.file), 'utf8');
      if (hasClosingSignature(content, SIGNATURE_NAME.morgan, ticker) && morganNotesVerdict(content)) {
        morganVerdictEarly = true; break;
      }
    }
    if (!morganVerdictEarly && reportPath) {
      const reportContent = fs.readFileSync(reportPath, 'utf8');
      morganVerdictEarly = morganSectionVerdict(reportContent, ticker, cycleDate, reportInfo ? reportInfo.date : null);
    }
  }

  // ถ้า Morgan ผ่านแล้วจริง (early check) แต่ atlas/emma/quinn/bear ยังเป็น incomplete/missing
  // (ไม่มีลายเซ็นของ cycle นี้แยก เพราะไฟล์ถูก append ไม่สร้างใหม่) ให้เปลี่ยนเป็น done-inferred
  if (morganVerdictEarly) {
    for (const stage of ['atlas', 'emma', 'quinn', 'bear']) {
      if (stages[stage] && (stages[stage].status === 'incomplete' || stages[stage].status === 'missing')) {
        stages[stage].status = 'done-inferred';
      }
    }
  }
  const priorToReportDoneAdj = ['atlas', 'emma', 'quinn', 'bear']
    .every(s => stages[s] && ['done', 'legacy', 'done-inferred'].includes(stages[s].status));

  const charlieDone = priorToReportDoneAdj && reportExistsSinceCycle;
  stages.charlie_report = {
    status: !priorToReportDoneAdj ? 'blocked' : (charlieDone ? 'done' : (isLegacy && reportInfo ? 'legacy' : 'missing')),
    file: reportPath ? path.relative(repoRoot, reportPath).replace(/\\/g, '/') : null,
  };
  if (priorToReportDoneAdj && stages.charlie_report.status === 'missing' && !nextStage) {
    nextStage = nextStage || 'charlie_report';
  }

  // morgan (หลัง charlie_report ตามลำดับจริง)
  const priorToMorganDone = priorToReportDoneAdj &&
    (stages.charlie_report.status === 'done' || stages.charlie_report.status === 'legacy');
  let morganDone = false;
  if (priorToMorganDone) {
    morganDone = morganVerdictEarly; // ใช้ผลที่ตรวจไปแล้วข้างบน (ครอบทั้ง agent_notes/morgan + report section)
  }
  stages.morgan = {
    status: !priorToMorganDone ? 'blocked' : (morganDone ? 'done' : (isLegacy ? 'legacy' : 'missing')),
    file: null,
  };
  if (priorToMorganDone && stages.morgan.status === 'missing' && !nextStage) nextStage = 'morgan';

  const allDoneOrLegacy = STAGE_ORDER.every(s => stages[s] && ['done', 'legacy', 'done-inferred'].includes(stages[s].status));
  if (allDoneOrLegacy) nextStage = null;

  return {
    ticker,
    found: true,
    cycleDate,
    legacy: isLegacy,
    stages,
    nextStage,
    complete: allDoneOrLegacy,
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
      const verdict = result.complete ? (result.legacy ? 'COMPLETE(legacy)' : 'COMPLETE') : `next=${result.nextStage}`;
      const wrote = args.dryRun ? '[dry-run, not written]' : (w.unchanged ? '[unchanged]' : '[written]');
      console.log(`${ticker} cycle=${result.cycleDate} ${stageLines} -> ${verdict} ${wrote} (${w.file})`);
    }
  }
  process.exit(anyNotFound && tickers.length === 1 ? 1 : 0);
}

if (require.main === module) main();

module.exports = { computeStatus, writeStatus, listDatedFiles, hasClosingSignature, STAGE_ORDER, morganNotesVerdict, extractDatedEntries, findReportFile };
