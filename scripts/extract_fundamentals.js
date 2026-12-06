#!/usr/bin/env node
// scripts/extract_fundamentals.js -- WP-T3 part 2 of system improvement plan (CIO-approved 2026-11-24)
//
// Problem: raw SEC "companyfacts" files (cf_<TICKER>.json under raw/scout/...) are several MB
// (e.g. cf_ADP.json = 5.48MB) with thousands of data points for every period ever filed --
// agents should not re-read this whole file every time they need a number (wastes tokens +
// risk of picking the wrong period).
//
// This script extracts the "latest" value of each requested concept (both annual/FY 10-K and
// latest quarterly 10-Q if available) from the raw companyfacts file and writes a compact
// data/fundamentals/<TICKER>.json file with unit/period/accession/source URL for every value
// (per Training Knowledge Ban -- every number must have a verifiable source) -- other agents
// read this file instead of the raw dump and never parse SEC JSON themselves again.
//
// Does not modify any raw file under raw/ -- read-only, only writes data/fundamentals/<TICKER>.json
//
// Usage:
//   node scripts/extract_fundamentals.js <TICKER> --raw <path/to/cf_TICKER.json> [--dry-run] [--out-dir path]
//
// Exit code: 0 = ok, 1 = raw file not found / parse failed
//
// --- Fix from Checkpoint E (2026-12-07, items 7-9) ---
// Item 7: extractConcept used to grab the first tag in the list that had ANY data and stick
//   with it, without checking whether another tag had a newer `end` date (ADP got Q1 FY2021
//   quarterly revenue from tag Revenues even though RevenueFromContractWithCustomerExcludingAssessedTax
//   already had a 2026-09-30 point) -- fixed by collecting candidates from EVERY tag in the
//   list and picking the newest `end` point separately for annual (10-K) vs quarterly (10-Q) --
//   the tag used for annual vs quarterly may differ (tagUsedAnnual / tagUsedQuarterly separately).
// Item 8: added a period-length filter (based on the XBRL fact duration itself, not a guess) --
//   annual must be 330-380 days, quarterly must be 80-100 days, to keep 6/9-month cumulative
//   10-Q figures or a 3-month Q4 hidden inside a 10-K from slipping in -- instant concepts
//   (no start date, e.g. StockholdersEquity/Cash) skip this filter since there is no duration.
// Item 9: added capex alt tags as separate concepts (not summed together):
//   PaymentsToAcquireOtherPropertyPlantAndEquipment, PaymentsToAcquireProductiveAssets,
//   PaymentsToDevelopSoftware. If OperatingIncomeLoss = DATA_NOT_AVAILABLE, also extract
//   pre-tax income + interest expense as a clearly labeled fallback. Every DATA_NOT_AVAILABLE
//   result must list triedTags so it is clear which tags were attempted.

const fs = require('fs');
const path = require('path');

const DEFAULT_CONCEPTS = [
  { key: 'Revenues', tags: ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax'], label: 'Revenue' },
  { key: 'OperatingIncomeLoss', tags: ['OperatingIncomeLoss'], label: 'Operating Income (EBIT)' },
  { key: 'NetIncomeLoss', tags: ['NetIncomeLoss'], label: 'Net Income' },
  { key: 'Capex', tags: ['PaymentsToAcquirePropertyPlantAndEquipment', 'PaymentsForCapitalImprovements'], label: 'Capex (main PP&E)' },
  { key: 'CapexOtherPPE', tags: ['PaymentsToAcquireOtherPropertyPlantAndEquipment'], label: 'Capex -- Other PP&E (separate line, not summed with main Capex)' },
  { key: 'CapexProductiveAssets', tags: ['PaymentsToAcquireProductiveAssets'], label: 'Capex -- Productive Assets (separate line, not summed with main Capex)' },
  { key: 'CapexSoftwareDev', tags: ['PaymentsToDevelopSoftware'], label: 'Capex -- Software Development (separate line, not summed with main Capex)' },
  { key: 'DepreciationDepletionAndAmortization', tags: ['DepreciationDepletionAndAmortization', 'DepreciationAmortizationAndAccretionNet'], label: 'D&A' },
  { key: 'CashAndCashEquivalentsAtCarryingValue', tags: ['CashAndCashEquivalentsAtCarryingValue'], label: 'Cash & Equivalents', isInstant: true },
  { key: 'LongTermDebtNoncurrent', tags: ['LongTermDebtNoncurrent', 'LongTermDebt'], label: 'Long-Term Debt', isInstant: true },
  { key: 'StockholdersEquity', tags: ['StockholdersEquity'], label: 'Stockholders Equity', isInstant: true },
  { key: 'CommonStockSharesOutstanding', tags: ['CommonStockSharesOutstanding', 'EntityCommonStockSharesOutstanding'], label: 'Shares Outstanding (dei)', taxonomy: 'dei', isInstant: true },
];

const EBIT_FALLBACK_CONCEPTS = [
  {
    key: 'PretaxIncomeFallback',
    tags: [
      'IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest',
      'IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments',
    ],
    label: 'Pre-tax Income (fallback when no Operating Income -- not exactly EBIT, interest is mixed in)',
  },
  {
    key: 'InterestExpenseFallback',
    tags: ['InterestExpense', 'InterestExpenseDebt'],
    label: 'Interest Expense (fallback when no Operating Income -- add back to pre-tax income yourself to approximate EBIT)',
  },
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

function durationDays(pt) {
  if (!pt.start || !pt.end) return null;
  const s = new Date(pt.start);
  const e = new Date(pt.end);
  if (isNaN(s.getTime()) || isNaN(e.getTime())) return null;
  return Math.round((e - s) / 86400000);
}

function passesPeriodFilter(pt, periodType, isInstant) {
  const days = durationDays(pt);
  if (days == null) return true;
  if (isInstant) return true;
  if (periodType === 'annual') return days >= 330 && days <= 380;
  if (periodType === 'quarterly') return days >= 80 && days <= 100;
  return true;
}

function collectLatest(ns, tags, formPrefix, periodType, isInstant) {
  const candidates = [];
  for (const t of tags) {
    const node = ns[t];
    if (!node || !node.units) continue;
    for (const unit of Object.keys(node.units)) {
      const points = node.units[unit];
      for (const p of points) {
        if (!(p.form || '').startsWith(formPrefix)) continue;
        if (!passesPeriodFilter(p, periodType, isInstant)) continue;
        candidates.push({ tag: t, unit, label: node.label || t, point: p });
      }
    }
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => (a.point.end || '').localeCompare(b.point.end || ''));
  return candidates[candidates.length - 1];
}

function extractConcept(facts, taxonomy, tags, isInstant) {
  const ns = facts[taxonomy];
  if (!ns) return { status: 'DATA_NOT_AVAILABLE', triedTags: tags };
  const annualCand = collectLatest(ns, tags, '10-K', 'annual', isInstant);
  const quarterlyCand = collectLatest(ns, tags, '10-Q', 'quarterly', isInstant);
  if (!annualCand && !quarterlyCand) return { status: 'DATA_NOT_AVAILABLE', triedTags: tags };
  return { annualCand, quarterlyCand, triedTags: tags };
}

function buildEntry(cik, label, result) {
  if (result.status === 'DATA_NOT_AVAILABLE') {
    return { label, status: 'DATA_NOT_AVAILABLE', triedTags: result.triedTags };
  }
  const entry = { label, triedTags: result.triedTags };
  if (result.annualCand) {
    entry.tagUsedAnnual = result.annualCand.tag;
    entry.unit = result.annualCand.unit;
    entry.annual = {
      value: result.annualCand.point.val,
      periodEnd: result.annualCand.point.end,
      periodStart: result.annualCand.point.start || null,
      fiscalYear: result.annualCand.point.fy,
      fiscalPeriod: result.annualCand.point.fp,
      form: result.annualCand.point.form,
      filed: result.annualCand.point.filed,
      accn: result.annualCand.point.accn,
      sourceUrl: edgarIndexUrl(cik, result.annualCand.point.accn),
    };
  }
  if (result.quarterlyCand) {
    entry.tagUsedQuarterly = result.quarterlyCand.tag;
    entry.unit = entry.unit || result.quarterlyCand.unit;
    entry.quarterly = {
      value: result.quarterlyCand.point.val,
      periodEnd: result.quarterlyCand.point.end,
      periodStart: result.quarterlyCand.point.start || null,
      fiscalYear: result.quarterlyCand.point.fy,
      fiscalPeriod: result.quarterlyCand.point.fp,
      form: result.quarterlyCand.point.form,
      filed: result.quarterlyCand.point.filed,
      accn: result.quarterlyCand.point.accn,
      sourceUrl: edgarIndexUrl(cik, result.quarterlyCand.point.accn),
    };
  }
  return entry;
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
    const result = extractConcept(facts, taxonomy, c.tags, !!c.isInstant);
    extracted[c.key] = buildEntry(cik, c.label, result);
  }

  if (extracted.OperatingIncomeLoss && extracted.OperatingIncomeLoss.status === 'DATA_NOT_AVAILABLE') {
    for (const c of EBIT_FALLBACK_CONCEPTS) {
      const result = extractConcept(facts, 'us-gaap', c.tags, false);
      extracted[c.key] = buildEntry(cik, c.label, result);
    }
  }

  const out = {
    ticker: args.ticker,
    cik,
    entityName,
    extractedDate: new Date().toISOString().slice(0, 10),
    sourceRawFile: path.relative(process.cwd(), args.raw).replace(/\\/g, '/'),
    sourceNote: 'SEC EDGAR companyfacts API (data.sec.gov/api/xbrl/companyfacts) -- extracted once per filing per WP-T3 part 2. Tag selected by newest end date per form/period (not the first tag found) and filtered by period length (annual 330-380 days, quarterly 80-100 days) per Fix from Checkpoint E items 7-9.',
    concepts: extracted,
  };

  const outDir = args.outDir || path.join(process.cwd(), 'data', 'fundamentals');
  const outPath = path.join(outDir, `${args.ticker}.json`);
  const json = JSON.stringify(out, null, 2);

  if (args.dryRun) {
    console.log(`[dry-run] จะเขียน ${outPath} (${json.length} bytes, ${Object.keys(extracted).length} concepts)`);
    for (const [key, e] of Object.entries(extracted)) {
      let status;
      if (e.status) status = e.status + ` (tried: ${(e.triedTags || []).join(', ')})`;
      else {
        const parts = [];
        if (e.annual) parts.push(`annual=${e.annual.value} (${e.annual.periodEnd}, tag=${e.tagUsedAnnual})`);
        if (e.quarterly) parts.push(`quarterly=${e.quarterly.value} (${e.quarterly.periodEnd}, tag=${e.tagUsedQuarterly})`);
        status = parts.length ? parts.join(' | ') : 'ไม่มีข้อมูล';
      }
      console.log(`  - ${key}: ${status}`);
    }
    return 0;
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, json + '\n', 'utf8');
  console.log(`[ok] เขียน ${outPath} (${json.length} bytes, เดิม raw ${fs.statSync(args.raw).size} bytes -- ย่อ ${(100 - json.length / fs.statSync(args.raw).size * 100).toFixed(1)}%)`);
  return 0;
}

if (require.main === module) {
  process.exit(run(process.argv.slice(2)));
}
module.exports = { run, extractConcept, edgarIndexUrl, durationDays, passesPeriodFilter, collectLatest };
