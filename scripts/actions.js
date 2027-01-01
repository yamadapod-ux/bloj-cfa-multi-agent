#!/usr/bin/env node
// scripts/actions.js — Action Ledger CLI (WP1 of แผนปรับปรุงระบบ, CIO-approved 2026-11-24)
// ห้ามแก้ portfolio/actions.json ด้วยมือ — ใช้ CLI นี้เท่านั้น
// Usage:
//   node scripts/actions.js add --type <type> --title "..." --owner <owner> [--ticker T] [--due YYYY-MM-DD] [--evidence "..."] [--default-on-timeout "..."] [--dry-run] [--file path]
//   node scripts/actions.js close --id ACT-0001 [--note "..."] [--hold-until YYYY-MM-DD] [--dry-run] [--file path]
//   node scripts/actions.js note --id ACT-0001 --note "..." [--dry-run] [--file path]
//   node scripts/actions.js check [--owner X] [--json] [--file path]
//   node scripts/actions.js escalate [--dry-run] [--file path]
//   node scripts/actions.js digest [--json] [--file path]  (WP4: สรุปเรื่องรอ CIO + level2 ส่งผ่าน D4 — เงียบถ้าไม่มีอะไรค้าง)

const fs = require('fs');
const path = require('path');

const VALID_TYPES = ['stop_loss', 'consultation', 'regime_recall', 'qa_reanalysis', 'fv_stale', 'open_decision', 'intervention', 'checkpoint', 'market_crash', 'other'];
const VALID_STATUS = ['open', 'done', 'dropped'];

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      if (key === 'dry-run' || key === 'json') { out[key] = true; continue; }
      out[key] = argv[i + 1];
      i++;
    } else {
      out._.push(a);
    }
  }
  return out;
}

// ใช้เวลาไทย (Asia/Bangkok) เสมอ ไม่ใช้ toISOString() ตรงๆ (เป็น UTC — เที่ยงคืนถึง 7 โมงเช้าไทยจะได้วันที่ของเมื่อวาน)
function formatDateBangkok(date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

function todayStr() {
  return formatDateBangkok(new Date());
}

function daysBetween(a, b) {
  const da = new Date(a + 'T00:00:00Z');
  const db = new Date(b + 'T00:00:00Z');
  return Math.round((db - da) / 86400000);
}

function loadLedger(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  validateSchema(data); // throws on invalid
  return data;
}

function validateSchema(data) {
  if (typeof data !== 'object' || data === null) throw new Error('SCHEMA: root must be object');
  if (data.schema_version !== 1) throw new Error('SCHEMA: schema_version must be 1');
  if (typeof data.sla_days !== 'object') throw new Error('SCHEMA: sla_days missing');
  if (typeof data.next_seq !== 'number') throw new Error('SCHEMA: next_seq must be number');
  if (!Array.isArray(data.items)) throw new Error('SCHEMA: items must be array');
  for (const it of data.items) {
    const req = ['id', 'type', 'title', 'owner', 'created', 'status', 'escalation_level', 'history'];
    for (const k of req) {
      if (!(k in it)) throw new Error(`SCHEMA: item ${it.id || '?'} missing field '${k}'`);
    }
    if (!VALID_TYPES.includes(it.type)) throw new Error(`SCHEMA: item ${it.id} invalid type '${it.type}'`);
    if (!VALID_STATUS.includes(it.status)) throw new Error(`SCHEMA: item ${it.id} invalid status '${it.status}'`);
    if (![0, 1, 2].includes(it.escalation_level)) throw new Error(`SCHEMA: item ${it.id} invalid escalation_level`);
    if (!Array.isArray(it.history)) throw new Error(`SCHEMA: item ${it.id} history must be array`);
  }
}

function saveLedger(file, data, dryRun) {
  validateSchema(data);
  const text = JSON.stringify(data, null, 2) + '\n';
  if (dryRun) {
    console.log(`[--dry-run] จะเขียนไฟล์ ${file} (${text.length} bytes) — ไม่ได้เขียนจริง`);
    return;
  }
  fs.writeFileSync(file, text, 'utf8');
}

// dashboard/actionsData.js — generated projection of the ledger for the file:// dashboard.
// WP-DB1: dashboard cannot use fetch() (opened via file://), so it needs a plain <script> data
// file in the same style as dashboard/portfolio.js, dashboard/news.js etc.
// Location is derived relative to the ledger file (../dashboard/actionsData.js from the
// ledger's parent dir) so tests can point --file at a throwaway fixture dir without touching
// the real dashboard/actionsData.js.
function dashboardOutputPath(file) {
  return path.join(path.dirname(file), '..', 'dashboard', 'actionsData.js');
}

function buildActionsData(data) {
  const today = todayStr();
  const items = data.items.map(it => {
    const due = effectiveDue(it, data.sla_days);
    const daysUntilDue = due ? daysBetween(today, due) : null; // negative = overdue
    return {
      id: it.id,
      type: it.type,
      ticker: it.ticker,
      title: it.title,
      owner: it.owner,
      created: it.created,
      due,
      daysUntilDue,
      status: it.status,
      escalation_level: it.escalation_level,
      default_on_timeout: it.default_on_timeout,
      evidence: it.evidence,
    };
  });
  return { generatedAt: new Date().toISOString(), items };
}

function writeActionsData(file, data) {
  const outPath = dashboardOutputPath(file);
  const outDir = path.dirname(outPath);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const payload = buildActionsData(data);
  const text = '// =================================================================\n'
    + '// dashboard/actionsData.js — AUTO-GENERATED by scripts/actions.js (WP-DB1)\n'
    + '// Regenerated every time the Action Ledger changes (add/close/note/escalate, non-dry-run)\n'
    + '// and on every `check` — DO NOT EDIT BY HAND, your changes will be overwritten.\n'
    + '// Source of truth: portfolio/actions.json — see scripts/actions.js\n'
    + '// =================================================================\n\n'
    + `const ACTIONS_DATA = ${JSON.stringify(payload, null, 2)};\n`;
  fs.writeFileSync(outPath, text, 'utf8');
}

// WP-DB1 Checkpoint-A-fix #4: dashboard/planProgress.js used to be hand-maintained and went
// stale (Checkpoint A showed "pending" after it was done, WP-E showed "not started" after E0-E3
// shipped). Generate it here instead, in the same place/cadence as actionsData.js, so it can
// never drift from the ledger again. Entries that pre-date ledger tracking (closed before WP1
// existed) are hardcoded as done below — everything from WP3 onward (and all 5 checkpoints) is
// looked up live from portfolio/actions.json by matching on title substrings.
// Corrected 2027-01-01: WP-T1/T2/T3, WP-DB2, WP-E E4-E7 and WP9 never had a ledger item, so their
// typed status stayed 'pending' after they shipped. Edit the row here when one of them changes.
const PLAN_SEQUENCE = [
  { id: 'WP-D1', label: 'WP-D1 — ใส่คำตัดสิน D1 ลงกฎ', staticStatus: 'done', staticNote: 'commit 5cbdf6d' },
  { id: 'WP-D1-fix', label: 'WP-D1-fix — ผลตรวจจาก Opus', staticStatus: 'done', staticNote: 'commit 4c844db, Opus ตรวจผ่าน' },
  { id: 'WP1', label: 'WP1 — Ledger + CLI', staticStatus: 'done', staticNote: 'commit 4568438' },
  { id: 'WP2', label: 'WP2 — ใส่งานค้างลง ledger', staticStatus: 'done', staticNote: 'commit f48b4da' },
  { id: 'WP-DB1', label: 'WP-DB1 — หน้าแรกแบบศูนย์สั่งการ', staticStatus: 'done', staticNote: 'commit bc224b4 + fixes' },
  { id: 'WP-E-E0-E3', label: 'WP-E ส่วน E0–E3 — วัดผลการทดลอง', staticStatus: 'done', staticNote: 'commit 263b101, 2b1f30b' },
  { id: 'CheckpointA', label: 'Checkpoint A (หลัง WP-E E0–E3, ก่อน WP3)', match: 'Checkpoint A' },
  { id: 'WP3', label: 'WP3 — ต่อเข้ากับ cron ของ Hermes', match: 'WP3' },
  { id: 'CheckpointB', label: 'Checkpoint B (หลัง WP3, ก่อน WP-T1)', match: 'Checkpoint B' },
  { id: 'WP-T1', label: 'WP-T1 — ย่อ CLAUDE.md', staticStatus: 'done', staticNote: 'commit c5d43da, CIO อนุมัติ 2026-12-07' },
  { id: 'WP-T2', label: 'WP-T2 — แยกเนื้อหายาวออกจากไฟล์ dashboard', staticStatus: 'done', staticNote: 'commit 58f363b, df8748b' },
  { id: 'WP4', label: 'WP4 — Digest ของ CIO', match: 'WP4' },
  { id: 'WP-DB2', label: 'WP-DB2 — ปรับหน้าตาทั้ง dashboard', staticStatus: 'done', staticNote: 'commit a1238ed, Opus ตรวจผ่าน (Checkpoint D)' },
  { id: 'CheckpointD', label: 'Checkpoint D (หลัง WP-DB2, ก่อน WP-E E4–E7)', match: 'Checkpoint D' },
  { id: 'WP-E-E4-E7', label: 'WP-E ส่วน E4–E7', staticStatus: 'in_progress', staticNote: 'E4, E5 เสร็จ · E6 ปิดเท่าที่มีข้อมูล · เหลือ E7 (ตารางคะแนนของ Vera)' },
  { id: 'WP5', label: 'WP5 — Validation script', match: 'WP5' },
  { id: 'WP6', label: 'WP6 — LAST_UPDATED คำนวณเอง', match: 'WP6' },
  { id: 'WP7', label: 'WP7 — Pipeline แบบมี checkpoint', match: 'WP7' },
  { id: 'WP-T3', label: 'WP-T3 — แยกข้อมูลดิบออกจากข้อมูล agent ใช้', staticStatus: 'done', staticNote: 'commit 0b44aa2, 80240aa, Opus ตรวจผ่าน (Checkpoint E)' },
  { id: 'CheckpointE', label: 'Checkpoint E (หลัง WP7 + WP-T3, ก่อน WP8)', match: 'Checkpoint E' },
  { id: 'WP8', label: 'WP8 — วัดต้นทุนของการไม่ลงมือ', match: 'WP8' },
  { id: 'CheckpointC', label: 'Checkpoint C (ก่อน commit WP9)', match: 'Checkpoint C' },
  { id: 'WP9', label: 'WP9 — รวบกฎให้อยู่ที่เดียว', staticStatus: 'done', staticNote: 'commit bd3b479, CIO อนุมัติ 2026-12-09' },
];

function buildPlanProgress(data) {
  return PLAN_SEQUENCE.map(wp => {
    if (wp.staticStatus) {
      return { id: wp.id, label: wp.label, status: wp.staticStatus, note: wp.staticNote || null };
    }
    const item = data.items.find(i => i.title.includes(wp.match));
    if (!item) return { id: wp.id, label: wp.label, status: 'pending', note: 'ยังไม่มี ledger item' };
    const status = item.status === 'done' ? 'done' : item.status === 'dropped' ? 'done' : 'in_progress';
    return { id: wp.id, label: wp.label, status, note: `${item.id} (${item.status})${item.due ? ` due ${item.due}` : ''}` };
  });
}

function writePlanProgress(file, data) {
  const outPath = path.join(path.dirname(dashboardOutputPath(file)), 'planProgress.js');
  const rows = buildPlanProgress(data);
  const text = '// =================================================================\n'
    + '// dashboard/planProgress.js — AUTO-GENERATED by scripts/actions.js (Checkpoint A fix #4)\n'
    + '// Regenerated every time the Action Ledger changes — DO NOT EDIT BY HAND.\n'
    + '// Rows with no ledger item of their own are typed in PLAN_SEQUENCE in scripts/actions.js (edit them\n'
    + '// there when the status changes); the rest are looked up live from portfolio/actions.json.\n'
    + '// =================================================================\n\n'
    + `const PLAN_PROGRESS = ${JSON.stringify(rows, null, 2)};\n`;
  fs.writeFileSync(outPath, text, 'utf8');
}

function effectiveDue(item, slaDays) {
  if (item.due) return item.due;
  const sla = slaDays[item.type] != null ? slaDays[item.type] : slaDays.other;
  const d = new Date(item.created + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + sla);
  return formatDateBangkok(d);
}

function cmdAdd(args, file) {
  if (!args.type || !args.title || !args.owner) {
    console.error('ERROR: add ต้องมี --type --title --owner');
    process.exit(2);
  }
  if (!VALID_TYPES.includes(args.type)) {
    console.error(`ERROR: type ต้องเป็นหนึ่งใน ${VALID_TYPES.join(', ')}`);
    process.exit(2);
  }
  const data = loadLedger(file);
  const id = `ACT-${String(data.next_seq).padStart(4, '0')}`;
  const created = args.created || todayStr();
  const item = {
    id,
    type: args.type,
    ticker: args.ticker || null,
    title: args.title,
    owner: args.owner,
    created,
    due: args.due || null,
    status: 'open',
    escalation_level: 0,
    default_on_timeout: args['default-on-timeout'] || null,
    evidence: args.evidence || null,
    history: [{ date: created, action: 'created', by: args.by || 'Hermes', detail: args.title }],
  };
  data.items.push(item);
  data.next_seq += 1;
  saveLedger(file, data, args['dry-run']);
  if (!args['dry-run']) { writeActionsData(file, data); writePlanProgress(file, data); }
  console.log(`${args['dry-run'] ? '[dry-run] ' : ''}เพิ่ม ${id} (${args.type}, owner=${args.owner}) due=${effectiveDue(item, data.sla_days)}`);
}

function cmdClose(args, file) {
  if (!args.id) { console.error('ERROR: close ต้องมี --id'); process.exit(2); }
  const data = loadLedger(file);
  const item = data.items.find(i => i.id === args.id);
  if (!item) { console.error(`ERROR: ไม่พบ ${args.id}`); process.exit(2); }
  item.status = args.status === 'dropped' ? 'dropped' : 'done';
  // (เพิ่ม 2026-11-27, งานด่วนตามไฟล์แผนบรรทัด 39) --hold-until YYYY-MM-DD: บันทึกวันหมดอายุของ
  // การตัดสินใจนี้ (เช่น Max HOLD position จนถึงวันทบทวน) ไว้ที่ item.hold_until — ใช้คู่กับ
  // scripts/check-triggers.js กัน stop_loss ticker เดียวกันถูกสร้างเป็น ledger item ใหม่ซ้ำทุกวัน
  // ตราบใดที่ decision record ยังไม่หมดอายุ รันซ้ำกับ item ที่ปิดไปแล้วได้ (แค่ตั้ง/แก้ hold_until)
  if (args['hold-until']) item.hold_until = args['hold-until'];
  const holdSuffix = args['hold-until'] ? ` [hold_until=${args['hold-until']}]` : '';
  item.history.push({ date: todayStr(), action: item.status, by: args.by || 'Hermes', detail: (args.note || '') + holdSuffix });
  saveLedger(file, data, args['dry-run']);
  if (!args['dry-run']) { writeActionsData(file, data); writePlanProgress(file, data); }
  console.log(`${args['dry-run'] ? '[dry-run] ' : ''}ปิด ${args.id} -> ${item.status}${item.hold_until ? ` (hold_until=${item.hold_until})` : ''}`);
}

function cmdReopen(args, file) {
  if (!args.id) { console.error('ERROR: reopen ต้องมี --id'); process.exit(2); }
  const data = loadLedger(file);
  const item = data.items.find(i => i.id === args.id);
  if (!item) { console.error(`ERROR: ไม่พบ ${args.id}`); process.exit(2); }
  const prevStatus = item.status;
  item.status = 'open';
  item.history.push({ date: todayStr(), action: 'reopened', by: args.by || 'Hermes', detail: `${args.note || ''} (was: ${prevStatus})` });
  saveLedger(file, data, args['dry-run']);
  console.log(`${args['dry-run'] ? '[dry-run] ' : ''}เปิด ${args.id} กลับ (เดิม ${prevStatus})`);
}

function cmdNote(args, file) {
  if (!args.id || !args.note) { console.error('ERROR: note ต้องมี --id --note'); process.exit(2); }
  const data = loadLedger(file);
  const item = data.items.find(i => i.id === args.id);
  if (!item) { console.error(`ERROR: ไม่พบ ${args.id}`); process.exit(2); }
  item.history.push({ date: todayStr(), action: 'note', by: args.by || 'Hermes', detail: args.note });
  saveLedger(file, data, args['dry-run']);
  if (!args['dry-run']) { writeActionsData(file, data); writePlanProgress(file, data); }
  console.log(`${args['dry-run'] ? '[dry-run] ' : ''}เพิ่ม note ให้ ${args.id}`);
}

function cmdCheck(args, file) {
  let data;
  try {
    data = loadLedger(file);
  } catch (e) {
    console.error('SCHEMA INVALID:', e.message);
    process.exit(1);
  }
  writeActionsData(file, data); // keep dashboard/actionsData.js in sync even on read-only check
  writePlanProgress(file, data);
  const today = todayStr();
  const open = data.items.filter(i => i.status === 'open');
  const rows = open.map(i => {
    const due = effectiveDue(i, data.sla_days);
    const overdueDays = daysBetween(due, today);
    return { ...i, due, overdueDays };
  });
  const overdue = rows.filter(r => r.overdueDays > 0).sort((a, b) => b.overdueDays - a.overdueDays);
  const dueToday = rows.filter(r => r.overdueDays === 0);
  const cioItems = rows.filter(r => r.owner === 'CIO');
  if (args.owner) {
    const filtered = rows.filter(r => r.owner === args.owner);
    if (args.json) { console.log(JSON.stringify(filtered, null, 2)); return; }
    console.log(`=== Owner: ${args.owner} (${filtered.length} เรื่อง) ===`);
    filtered.forEach(r => console.log(`  ${r.id} [L${r.escalation_level}] ${r.title} — due ${r.due}${r.overdueDays > 0 ? ` (เลยกำหนด ${r.overdueDays} วัน)` : ''}`));
    return;
  }
  if (args.json) {
    console.log(JSON.stringify({ overdue, dueToday, cioItems, totalOpen: open.length }, null, 2));
    return;
  }
  console.log(`=== Action Ledger check (${today}) — เปิดอยู่ ${open.length} เรื่อง ===`);
  console.log(`\n--- เลยกำหนด (${overdue.length}) ---`);
  overdue.forEach(r => console.log(`  ${r.id} [L${r.escalation_level}] owner=${r.owner} "${r.title}" — เลย ${r.overdueDays} วัน (due ${r.due})`));
  console.log(`\n--- ครบกำหนดวันนี้ (${dueToday.length}) ---`);
  dueToday.forEach(r => console.log(`  ${r.id} owner=${r.owner} "${r.title}"`));
  console.log(`\n--- ของ CIO (${cioItems.length}) ---`);
  cioItems.forEach(r => console.log(`  ${r.id} [L${r.escalation_level}] "${r.title}" — due ${r.due}`));
}

function cmdEscalate(args, file) {
  const data = loadLedger(file);
  const today = todayStr();
  let changed = 0;
  const log = [];
  for (const item of data.items) {
    if (item.status !== 'open') continue;
    const due = effectiveDue(item, data.sla_days);
    const overdueDays = daysBetween(due, today);
    let newLevel = item.escalation_level;
    if (overdueDays > 2 && item.escalation_level < 2) newLevel = 2;
    else if (overdueDays > 0 && item.escalation_level < 1) newLevel = 1;
    if (newLevel !== item.escalation_level) {
      log.push(`${item.id}: level ${item.escalation_level} -> ${newLevel} (เลยกำหนด ${overdueDays} วัน)`);
      item.escalation_level = newLevel;
      item.history.push({ date: today, action: 'escalated', by: 'escalate-cli', detail: `level -> ${newLevel}, overdue ${overdueDays}d` });
      changed++;
    }
  }
  if (changed === 0) {
    console.log('ไม่มี item ที่ต้อง escalate');
    return;
  }
  log.forEach(l => console.log((args['dry-run'] ? '[dry-run] ' : '') + l));
  saveLedger(file, data, args['dry-run']);
  if (!args['dry-run']) { writeActionsData(file, data); writePlanProgress(file, data); }
  console.log(`${args['dry-run'] ? '[dry-run] จะ' : ''}เลื่อนระดับ ${changed} เรื่อง`);
}

// cmdDigest — WP4: สรุปเรื่องที่รอ CIO (type=open_decision หรือ owner=CIO) + level 2
// ส่งผ่าน D4 (ช่องทางที่ Hermes คุยกับ CIO อยู่แล้ว) วันละครั้ง — ถ้าไม่มีอะไรค้างไม่พิมพ์อะไร (empty output = ไม่ต้องส่ง)
function cmdDigest(args, file) {
  const data = loadLedger(file);
  const today = todayStr();
  const open = data.items.filter(i => i.status === 'open');
  const rows = open.map(i => {
    const due = effectiveDue(i, data.sla_days);
    const overdueDays = daysBetween(due, today);
    return { ...i, due, overdueDays };
  });
  const seen = new Set();
  const decisionRows = rows.filter(r => r.type === 'open_decision' || r.owner === 'CIO');
  decisionRows.forEach(r => seen.add(r.id));
  const level2Only = rows.filter(r => r.escalation_level === 2 && !seen.has(r.id));

  if (decisionRows.length === 0 && level2Only.length === 0) {
    if (args.json) console.log(JSON.stringify({ empty: true, date: today }));
    // ไม่มีอะไรค้าง — ไม่พิมพ์ข้อความ (ตามสเปก WP4: "ถ้าไม่มีอะไรค้างไม่ต้องส่ง")
    return;
  }

  const lines = [];
  lines.push(`📋 Digest ${today} — เรื่องรอ CIO / level 2`);
  if (decisionRows.length) {
    lines.push('');
    lines.push(`Open Decision ที่รอ CIO (${decisionRows.length}):`);
    decisionRows.forEach(r => {
      const defOn = r.default_on_timeout ? ` · default ถ้าเลยกำหนด: ${r.default_on_timeout}` : '';
      lines.push(`  - ${r.id} [L${r.escalation_level}] "${r.title}" — due ${r.due}${r.overdueDays > 0 ? ` (เลย ${r.overdueDays} วัน)` : ''}${defOn}`);
    });
  }
  if (level2Only.length) {
    lines.push('');
    lines.push(`Level 2 — เลยกำหนดเกิน 2 วัน (${level2Only.length}):`);
    level2Only.forEach(r => {
      lines.push(`  - ${r.id} owner=${r.owner} "${r.title}" — เลย ${r.overdueDays} วัน (due ${r.due})`);
    });
  }
  const text = lines.join('\n');
  if (args.json) {
    console.log(JSON.stringify({ empty: false, date: today, decisionRows, level2Only, text }, null, 2));
    return;
  }
  console.log(text);
}

function main() {
  const argv = process.argv.slice(2);
  const cmd = argv[0];
  const args = parseArgs(argv.slice(1));
  const file = args.file || path.join(__dirname, '..', 'portfolio', 'actions.json');
  switch (cmd) {
    case 'add': return cmdAdd(args, file);
    case 'close': return cmdClose(args, file);
    case 'reopen': return cmdReopen(args, file);
    case 'note': return cmdNote(args, file);
    case 'check': return cmdCheck(args, file);
    case 'escalate': return cmdEscalate(args, file);
    case 'digest': return cmdDigest(args, file);
    default:
      console.error('Usage: node scripts/actions.js <add|close|note|check|escalate|digest> [options]');
      process.exit(2);
  }
}

main();
