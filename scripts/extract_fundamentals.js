#!/usr/bin/env node
// scripts/extract_fundamentals.js — WP-T3 ส่วน 2 ของแผนปรับปรุงระบบ (CIO-approved 2026-11-24)
//
// ปัญหา: ไฟล์ดิบ SEC "companyfacts" (cf_<TICKER>.json ใน raw/scout/...) มีขนาดหลาย MB
// (เช่น cf_ADP.json = 5.48MB) และมีค่าตัวเลขหลายพันจุดทุก period ที่เคย filed มา — agent
// ไม่ควรอ่านไฟล์นี้ทั้งไฟล์ซ้ำทุกครั้งที่ต้องใช้ตัวเลข (เสีย token มาก + เสี่ยงหยิบ period ผิด)
//
// Script นี้ดึงตัวเลข "ล่าสุด" ของ concept ที่กำหนด (ทั้งงวดปี/FY 10-K และงวดไตรมาสล่าสุด 10-Q
// ถ้ามี) จากไฟล์ companyfacts ดิบ แล้วเขียนไฟล์กระชับ data/fundamentals/<TICKER>.json ที่มี
// หน่วย/งวด/accession/URL ของแหล่งกำกับทุกค่า (ตาม Training Knowledge Ban — ทุกตัวเลขต้องมี
// source ที่ตรวจสอบได้) — agent อื่นอ่านไฟล์นี้แทนไฟล์ดิบ ไม่ต้อง parse SEC JSON เองอีก
//
// ไม่แก้ไฟล์ดิบใดๆ ใน raw/ — อ่านอย่างเดียว แล้วเขียนแค่ data/fundamentals/<TICKER>.json
//
// Usage:
//   node scripts/extract_fundamentals.js <TICKER> --raw <path/to/cf_TICKER.json> [--dry-run] [--out-dir path]
//
// Exit code: 0 = ok, 1 = raw file ไม่พบ/parse ไม่ได้

const fs = require('fs');
const path = require('path');

// Concept ที่ดึงเป็นค่าเริ่มต้น — ครอบคลุมสิ่งที่ VS2 (CLAUDE.md) ต้องใช้บ่อยสุด:
// revenue, operating income (ใช้คำนวณ NOPAT), capex, D&A, cash, debt, equity, shares
const DEFAULT_CONCEPTS = [
  { tag: 'Revenues', altTags: ['RevenueFromContractWithCustomerExcludingAssessedTax'], label: 'Revenue' },
  { tag: 'OperatingIncomeLoss', label: 'Operating Income (EBIT)' },
  { tag: 'NetIncomeLoss', label: 'Net Income' },
  { tag: 'PaymentsToAcquirePropertyPlantAndEquipment', altTags: ['PaymentsForCapitalImprovements'], label: 'Capex' },
  { tag: 'DepreciationDepletionAndAmortization', altTags: ['DepreciationAmortizationAndAccretionNet'], label: 'D&A' },
  { tag: 'CashAndCashEquivalentsAtCarryingValue', label: 'Cash & Equivalents' },
  { tag: 'LongTermDebtNoncurrent', altTags: ['LongTermDebt'], label: 'Long-Term Debt' },
  { tag: 'StockholdersEquity', label: "Stockholders' Equity" },
  { tag: 'CommonStockSharesOutstanding', altTags: ['EntityCommonStockSharesOutstanding'], label: 'Shares Outstanding (dei)', taxonomy: 'dei' },
];

function parseArgs(argv) {
  const out = { dryRun: false, outDir: null, raw: null, ticker: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') out.dryRun = true;
    else if (a === '--raw') out.raw = argv[++i];
    else if (a === '--out-dir') out.outDir = argv[++i];
    else if (!a.startsWith('--') && !out.ticker) out.ticker = a.toUpperCase();
  }
  return out;
}

function edgarIndexUrl(cik, accn) {
  const accnNoDash = accn.replace(/-/g, '');
  const cikNum = String(cik).replace(/^0+/, '');
  return `https://www.sec.gov/Archives/edgar/data/${cikNum}/${accnNoDash}/`;
}

// เลือกจุดข้อมูลล่าสุดของ concept หนึ่งตัว แยกเป็น "ล่าสุดของ 10-K" และ "ล่าสุดของ 10-Q"
// (duration concept เช่น Revenues มี start/end — เอาตัวที่ end ล่าสุดในแต่ละประเภท form)
function latestByForm(points, formPrefix) {
  const matches = points.filter(p => (p.form || '').startsWith(formPrefix));
  if (!matches.length) return null;
  matches.sort((a, b) => (a.end || '').localeCompare(b.end || ''));
  return matches[matches.length - 1];
}

function extractConcept(facts, taxonomy, tag, altTags) {
  const ns = facts[taxonomy];
  if (!ns) return null;
  const tags = [tag, ...(altTags || [])];
  for (const t of tags) {
    const node = ns[t];
    if (!node || !node.units) continue;
    for (const unit of Object.keys(node.units)) {
      const points = node.units[unit];
      const fy = latestByForm(points, '10-K');
      const fq = latestByForm(points, '10-Q');
      if (!fy && !fq) continue;
      return { tagUsed: t, unit, label: node.label || t, annual: fy, quarterly: fq };
    }
  }
  return null;
}

function run(argv) {
  const args = parseArgs(argv);
  if (!args.ticker) { console.error('ต้องระบุ TICKER'); return 1; }
  if (!args.raw || !fs.existsSync(args.raw)) {
    console.error(`[error] ไม่พบ raw file: ${args.raw}`);
    return 1;
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(args.raw, 'utf8'));
  } catch (e) {
    console.error(`[error] parse ไม่ได้: ${e.message}`);
    return 1;
  }
  const cik = data.cik;
  const entityName = data.entityName;
  const facts = data.facts || {};

  const extracted = {};
  for (const c of DEFAULT_CONCEPTS) {
    const taxonomy = c.taxonomy || 'us-gaap';
    const result = extractConcept(facts, taxonomy, c.tag, c.altTags);
    if (!result) { extracted[c.tag] = { label: c.label, status: 'DATA_NOT_AVAILABLE' }; continue; }
    const entry = { label: result.label, unit: result.unit, tagUsed: result.tagUsed };
    for (const [periodKey, pt] of [['annual', result.annual], ['quarterly', result.quarterly]]) {
      if (!pt) continue;
      entry[periodKey] = {
        value: pt.val,
        periodEnd: pt.end,
        periodStart: pt.start || null,
        fiscalYear: pt.fy,
        fiscalPeriod: pt.fp,
        form: pt.form,
        filed: pt.filed,
        accn: pt.accn,
        sourceUrl: edgarIndexUrl(cik, pt.accn),
      };
    }
    extracted[c.tag] = entry;
  }

  const out = {
    ticker: args.ticker,
    cik,
    entityName,
    extractedDate: new Date().toISOString().slice(0, 10),
    sourceRawFile: path.relative(process.cwd(), args.raw).replace(/\\/g, '/'),
    sourceNote: 'SEC EDGAR companyfacts API (data.sec.gov/api/xbrl/companyfacts) — ดึงครั้งเดียวต่อฉบับงบ ตาม WP-T3 ส่วน 2',
    concepts: extracted,
  };

  const outDir = args.outDir || path.join(process.cwd(), 'data', 'fundamentals');
  const outPath = path.join(outDir, `${args.ticker}.json`);
  const json = JSON.stringify(out, null, 2);

  if (args.dryRun) {
    console.log(`[dry-run] จะเขียน ${outPath} (${json.length} bytes, ${Object.keys(extracted).length} concepts)`);
    for (const [tag, e] of Object.entries(extracted)) {
      const status = e.status || (e.annual ? `annual=${e.annual.value} (${e.annual.periodEnd})` : 'ไม่มี annual');
      console.log(`  - ${tag}: ${status}`);
    }
    return 0;
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, json + '\n', 'utf8');
  console.log(`[ok] เขียน ${outPath} (${json.length} bytes, เดิม raw ${fs.statSync(args.raw).size} bytes — ย่อ ${(100 - json.length / fs.statSync(args.raw).size * 100).toFixed(1)}%)`);
  return 0;
}

if (require.main === module) {
  process.exit(run(process.argv.slice(2)));
}
module.exports = { run, extractConcept, edgarIndexUrl };
