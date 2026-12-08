#!/usr/bin/env node
// WP9 — Fix จาก Checkpoint C ข้อ 3: หลักฐานตรวจแบบ script (git grep + ขนาดไฟล์ + RULE-ID resolution)
// Read-only script. --dry-run เป็น no-op (ไม่มีการเขียนไฟล์อยู่แล้ว) ใส่ไว้ตามกติกาข้อ 5.
'use strict';
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const dryRun = process.argv.includes('--dry-run');

function readText(p) {
  return fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
}

let failures = 0;

// --- (a) CLAUDE.md.proposed ต้องสั้นลง: <=400 บรรทัด และไบต์ลดลง >=10% จาก CLAUDE.md ---
const claudePath = path.join(repoRoot, 'CLAUDE.md');
const proposedPath = path.join(repoRoot, 'CLAUDE.md.proposed');
const claudeBytes = fs.statSync(claudePath).size;
const proposedBytes = fs.statSync(proposedPath).size;
const claudeLines = readText(claudePath).split('\n').length;
const proposedLines = readText(proposedPath).split('\n').length;
const pctReduction = (1 - proposedBytes / claudeBytes) * 100;

console.log('--- (a) ขนาดไฟล์ ---');
console.log(`CLAUDE.md: ${claudeLines} บรรทัด, ${claudeBytes} bytes`);
console.log(`CLAUDE.md.proposed: ${proposedLines} บรรทัด, ${proposedBytes} bytes`);
console.log(`ลดลง: ${pctReduction.toFixed(2)}%`);
if (proposedLines > 400) {
  failures += 1;
  console.log(`FAIL: ${proposedLines} บรรทัด > 400`);
}
if (pctReduction < 10) {
  failures += 1;
  console.log(`FAIL: ลดลงแค่ ${pctReduction.toFixed(2)}% < 10%`);
}

// --- (b) grep 3 ประโยคเฉพาะของข้อยกเว้น regime — ต้องเจอใน CLAUDE.md.proposed เท่านั้น
//          (ยกเว้น dashboard/crashPlaybook.js ที่ได้รับการยกเว้นไว้ตามข้อ 3) ---
const sentences = [
  'Starter tier (1%) ได้รับการยกเว้น',
  'เปิดได้ 1% คงที่แบบเดียวกับ Starter',
  'นับเฉพาะหุ้นที่ **Morgan PASS แล้ว**',
];

function listFilesRecursive(dir, exts) {
  const full = path.join(repoRoot, dir);
  if (!fs.existsSync(full)) return [];
  const out = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFilesRecursive(rel, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(rel);
    }
  }
  return out;
}

const scanFiles = [
  'CLAUDE.md',
  'CLAUDE.md.proposed',
  ...listFilesRecursive('.claude', ['.md', '.md.proposed']),
  ...listFilesRecursive('dashboard', ['.js']),
].filter((f) => fs.existsSync(path.join(repoRoot, f)))
  // ใช้ normalized forward-slash เสมอ (Windows คืน backslash จาก path.join)
  .map((f) => f.split(path.sep).join('/'));

// ไฟล์ที่มี .proposed คู่กัน = ดู .proposed เป็นตัวแทน "สถานะสุดท้ายหลังอนุมัติ" แทนไฟล์จริงเดิม
// (ไฟล์จริงเดิมยังมีเนื้อหาเก่าที่ซ้ำอยู่โดยเจตนา จนกว่า CIO จะอนุมัติเขียนจริง — ไม่ใช่บั๊กที่ต้องนับ)
const proposedOf = new Set(scanFiles.filter((f) => f.endsWith('.proposed')));
const effectiveFiles = scanFiles.filter((f) => {
  if (f.endsWith('.proposed')) return true;
  return !proposedOf.has(f + '.proposed');
});

// excludes ตามที่สั่ง: portfolio/, agent_notes/, reports/, session_logs/ (ไม่อยู่ใน scanFiles อยู่แล้ว
// เพราะ scanFiles จำกัดเฉพาะ CLAUDE.md* / .claude/** / dashboard/*.js)
const exempt = { 'dashboard/crashPlaybook.js': true };

console.log('\n--- (b) ประโยคข้อยกเว้น regime (ต้องเจอใน CLAUDE.md.proposed แห่งเดียว) ---');
for (const sentence of sentences) {
  const foundIn = [];
  for (const rel of effectiveFiles) {
    const text = readText(path.join(repoRoot, rel));
    if (text.includes(sentence)) foundIn.push(rel);
  }
  const unexpected = foundIn.filter((f) => f !== 'CLAUDE.md.proposed' && !exempt[f]);
  const inProposed = foundIn.includes('CLAUDE.md.proposed');
  console.log(`"${sentence.slice(0, 40)}..." → พบใน: ${foundIn.join(', ') || '(ไม่พบที่ไหน)'}`);
  if (!inProposed) {
    failures += 1;
    console.log('  FAIL: ไม่พบใน CLAUDE.md.proposed');
  }
  if (unexpected.length > 0) {
    failures += 1;
    console.log(`  FAIL: พบซ้ำที่ไม่ได้รับการยกเว้น: ${unexpected.join(', ')}`);
  }
}

// --- (c) RULE-ID ที่ถูกอ้างในไฟล์ agent ต้องมีอยู่ใน CLAUDE.md.proposed จริง ---
const claudeProposedText = readText(proposedPath);
const definedIds = new Set(
  Array.from(claudeProposedText.matchAll(/\[RULE-ID:\s*([A-Z0-9-]+)\]/g)).map((m) => m[1])
);

console.log('\n--- (c) RULE-ID ที่ถูกอ้าง ---');
console.log(`นิยามอยู่ใน CLAUDE.md.proposed: ${[...definedIds].sort().join(', ')}`);

const agentFiles = listFilesRecursive('.claude/agents', ['.md.proposed']);
const refRe = /RULE-ID:\s*([A-Z0-9-]+)/g;
let unresolved = 0;
for (const rel of agentFiles) {
  const text = readText(path.join(repoRoot, rel));
  let m;
  const re = new RegExp(refRe);
  while ((m = re.exec(text)) !== null) {
    const id = m[1];
    if (!definedIds.has(id)) {
      unresolved += 1;
      const line = text.slice(0, m.index).split('\n').length;
      console.log(`  FAIL: ${rel}:${line} อ้าง RULE-ID: ${id} ที่ไม่มีนิยามใน CLAUDE.md.proposed`);
    }
  }
}
if (unresolved === 0) console.log('PASS: ไม่มี RULE-ID ที่ชี้ไปหาไม่เจอ');
failures += unresolved;

console.log(`\n${dryRun ? '[--dry-run] ' : ''}=== สรุป: ${failures === 0 ? 'PASS' : `FAIL (${failures} ข้อ)`} ===`);
process.exit(failures === 0 ? 0 : 1);
