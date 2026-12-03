#!/usr/bin/env node
// Checkpoint T1 Fix — item 4: find "CLAUDE.md § ..." / "CLAUDE.md ข้อ ..." references in
// agent .proposed files and commands .proposed files that point at a heading/section which
// no longer exists in CLAUDE.md.proposed (i.e. was moved out by WP-T1 and the ref was never updated).
// Read-only — no --dry-run needed.
'use strict';
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const claudeProposedPath = path.join(repoRoot, 'CLAUDE.md.proposed');

function readText(p) {
  return fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
}

function listProposed(dir) {
  const full = path.join(repoRoot, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full)
    .filter((f) => f.endsWith('.md.proposed'))
    .map((f) => path.join(dir, f));
}

const claudeText = readText(claudeProposedPath);
const claudeHeadings = claudeText
  .split('\n')
  .filter((l) => /^#{1,6}\s+/.test(l))
  .map((l) => l.replace(/^#{1,6}\s+/, '').trim());

// Flatten merged pointer headings ("A / B / C (...)") into individual candidate names,
// stripping trailing "(...)" annotations, so each real section name is its own candidate.
const headingCandidates = [];
for (const h of claudeHeadings) {
  const noParens = h.replace(/\([^)]*\)/g, '').trim();
  for (const part of noParens.split('/')) {
    const p = part.trim();
    if (p.length >= 3) headingCandidates.push(p);
  }
}
// Longest first so "Deployment Rules" (full) is preferred over any accidental short overlap.
headingCandidates.sort((a, b) => b.length - a.length);

// Matches "CLAUDE.md §" or "CLAUDE.md ข้อ" — then looks at the text window that follows.
const REF_RE = /CLAUDE\.md\s*(§|ข้อ)\s*/gu;

const targets = [
  ...listProposed('.claude/agents'),
  ...listProposed('.claude/commands'),
];

let broken = 0;
const report = [];

for (const rel of targets) {
  const full = path.join(repoRoot, rel);
  const text = readText(full);
  let m;
  const re = new RegExp(REF_RE);
  while ((m = re.exec(text)) !== null) {
    const kind = m[1];
    const windowRaw = text.slice(re.lastIndex, re.lastIndex + 120);
    const window = windowRaw.replace(/[`*]/g, '');
    let ok = false;
    let shown = window.slice(0, 40).trim();
    if (kind === 'ข้อ') {
      const numMatch = window.match(/^[0-9]+(\.[0-9]+)?/);
      if (numMatch) {
        ok = claudeText.includes('**' + numMatch[0]);
        shown = 'ข้อ ' + numMatch[0];
      } else {
        ok = headingCandidates.some((c) => window.startsWith(c));
      }
    } else {
      ok = headingCandidates.some((c) => window.startsWith(c));
    }
    if (!ok) {
      broken += 1;
      const line = text.slice(0, m.index).split('\n').length;
      report.push(`${rel}:${line}  CLAUDE.md ${kind} ${shown}`);
    }
  }
}

if (broken === 0) {
  console.log('PASS: 0 broken refs');
} else {
  console.log(`FAIL: ${broken} broken refs`);
  for (const line of report) console.log('  ' + line);
}
process.exit(broken === 0 ? 0 : 1);
