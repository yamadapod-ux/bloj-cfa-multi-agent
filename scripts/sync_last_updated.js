#!/usr/bin/env node
// scripts/sync_last_updated.js — WP6 of แผนปรับปรุงระบบ (CIO-approved 2026-11-24)
// เลิกพิมพ์มือ LAST_UPDATED (dashboard/data.js) และ MACRO_LAST_UPDATED (dashboard/macroRegime.js)
// — คำนวณจากวันที่ล่าสุดของข้อมูลจริงในไฟล์นั้นเองแทน (ตามสเปก WP6 ในแผนปรับปรุง)
// ไม่ใช้ LLM, deterministic, idempotent (ไม่เขียนไฟล์ถ้าค่าที่คำนวณได้เท่ากับค่าเดิมอยู่แล้ว)
// WP5's validate.js check 2 ("data.js LAST_UPDATED ไม่เก่ากว่า REPORTS ล่าสุด") ยังเป็น backstop
// เผื่อ field ไม่มีวันที่กำกับ (สเปก: "ถ้าข้อมูลไม่มีวันที่กำกับ ให้ daily update เขียนค่าด้วย
// script แล้วให้ WP5 เป็นคนเช็ก") — สองตัวนี้ทำงานคู่กัน ไม่ทับซ้อน
//
// Usage:
//   node scripts/sync_last_updated.js [--dry-run] [--data path] [--macro path]
// Exit code: 0 = ok, 1 = ไม่สามารถอ่าน/parse ไฟล์ที่ต้องใช้

const fs = require('fs');
const path = require('path');
const vm = require('vm');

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

// แทนค่า const <NAME> = "..."; บรรทัดแรกที่เจอเท่านั้น (ไฟล์เหล่านี้มี const นี้ประกาศครั้งเดียว)
function replaceConstString(src, constName, newValue) {
  const re = new RegExp(`(const\\s+${constName}\\s*=\\s*)"([^"]*)"(\\s*;)`);
  if (!re.test(src)) return null;
  return src.replace(re, (m, pre, old, post) => `${pre}${JSON.stringify(newValue)}${post}`);
}

function syncOne(label, file, listConstName, dateExtractor, outConstName, dryRun) {
  let data;
  try {
    data = loadJsConst(file, [listConstName, outConstName]);
  } catch (e) {
    console.error(`ERROR: ไม่สามารถอ่าน/parse ${file}: ${e.message}`);
    return { ok: false };
  }
  const list = data[listConstName];
  const current = data[outConstName];
  if (!Array.isArray(list)) {
    console.error(`ERROR: ไม่พบ ${listConstName} เป็น array ใน ${file}`);
    return { ok: false };
  }
  const dates = list.map(dateExtractor).filter(Boolean).sort();
  const latest = dates.length ? dates[dates.length - 1] : null;
  if (!latest) {
    console.log(`[skip] ${label}: ไม่มีวันที่ใน ${listConstName} ให้คำนวณ — ${outConstName} คงเดิม (${current})`);
    return { ok: true, changed: false };
  }
  if (latest === current) {
    console.log(`[ok] ${label}: ${outConstName} (${current}) ตรงกับวันที่ล่าสุดของข้อมูลอยู่แล้ว`);
    return { ok: true, changed: false };
  }
  console.log(`[fire] ${label}: ${outConstName} ${current} -> ${latest} (จากวันที่ล่าสุดของ ${listConstName})`);
  if (dryRun) return { ok: true, changed: true, from: current, to: latest };
  const src = fs.readFileSync(file, 'utf8');
  const next = replaceConstString(src, outConstName, latest);
  if (next === null) {
    console.error(`ERROR: หา "const ${outConstName} = \\"...\\";" ใน ${file} ไม่เจอ — ไม่ได้แก้ไฟล์`);
    return { ok: false };
  }
  fs.writeFileSync(file, next);
  return { ok: true, changed: true, from: current, to: latest };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.join(__dirname, '..');
  const dataFile = args.data || path.join(root, 'dashboard', 'data.js');
  const macroFile = args.macro || path.join(root, 'dashboard', 'macroRegime.js');
  const dryRun = !!args.dryRun;

  const r1 = syncOne('data.js', dataFile, 'REPORTS', r => r.date, 'LAST_UPDATED', dryRun);
  const r2 = syncOne('macroRegime.js', macroFile, 'MACRO_REGIME_HISTORY', r => r.date, 'MACRO_LAST_UPDATED', dryRun);

  if (!r1.ok || !r2.ok) process.exit(1);
  const anyChanged = r1.changed || r2.changed;
  console.log(`\n=== sync_last_updated.js เสร็จ${dryRun ? ' (dry-run, ไม่เขียนไฟล์)' : ''} — เปลี่ยน ${[r1, r2].filter(r => r.changed).length} ไฟล์ ===`);
  process.exit(0);
}

main();
