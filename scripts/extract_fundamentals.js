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
//
// --- Fix 2027-01-01 (ACT-0464) ---
// 1. An old period is never shown as current. A value older than the company's newest filing of
//    that form moves to staleAnnual / staleQuarterly and is listed in `warnings`
//    (CRM showed D&A for the quarter ended 2012-04-30; REGN showed a 2012 share count).
// 2. Cash-flow lines in a 10-Q are cumulative from Q2 on, so the 80-100 day filter only ever found
//    Q1. The standalone quarter is now derived (this year-to-date minus the previous one) and
//    marked derived. `ttm` = last fiscal year + year-to-date - same period a year earlier.
// 3. When two tags report the same period, the larger one is used and the other is listed in
//    alternates (contract revenue alone misses rent, interest and leasing). A gap above 1% is a
//    warning, because the larger can be wrong too (RSG: gross of intercompany sales).
// 4. Diluted weighted-average shares added: companies with share classes stop reporting the cover count.

const fs = require('fs');
const path = require('path');

const DEFAULT_CONCEPTS = [
  { key: 'Revenues', tags: ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax'], label: 'Revenue' },
  { key: 'OperatingIncomeLoss', tags: ['OperatingIncomeLoss'], label: 'Operating Income (EBIT)' },
  { key: 'NetIncomeLoss', tags: ['NetIncomeLoss'], label: 'Net Income' },
  { key: 'Capex', tags: ['PaymentsToAcquirePropertyPlantAndEquipment', 'PaymentsForCapitalImprovements'], label: 'Capex (main PP&E)' },
  { key: 'CapexOtherPPE', tags: ['PaymentsToAcquireOtherPropertyPlantAndEquipment'], label: 'Capex -- Other PP&E (separate line, not summed with main Capex)', altCapex: true },
  { key: 'CapexProductiveAssets', tags: ['PaymentsToAcquireProductiveAssets'], label: 'Capex -- Productive Assets (separate line, not summed with main Capex)', altCapex: true },
  { key: 'CapexSoftwareDev', tags: ['PaymentsToDevelopSoftware'], label: 'Capex -- Software Development (separate line, not summed with main Capex)', altCapex: true },
  { key: 'DepreciationDepletionAndAmortization', tags: ['DepreciationDepletionAndAmortization', 'DepreciationAmortizationAndAccretionNet', 'DepreciationAndAmortization'], label: 'D&A' },
  { key: 'OperatingCashFlow', tags: ['NetCashProvidedByUsedInOperatingActivities', 'NetCashProvidedByUsedInOperatingActivitiesContinuingOperations'], label: 'Operating Cash Flow' },
  { key: 'ShareBasedCompensation', tags: ['ShareBasedCompensation', 'AllocatedShareBasedCompensationExpense'], label: 'Share-Based Compensation', quietTie: true },
  { key: 'CashAndCashEquivalentsAtCarryingValue', tags: ['CashAndCashEquivalentsAtCarryingValue'], label: 'Cash & Equivalents', isInstant: true },
  { key: 'LongTermDebtNoncurrent', tags: ['LongTermDebtNoncurrent', 'LongTermDebt'], label: 'Long-Term Debt', isInstant: true, quietTie: true },
  { key: 'StockholdersEquity', tags: ['StockholdersEquity'], label: 'Stockholders Equity', isInstant: true },
  { key: 'CommonStockSharesOutstanding', tags: ['CommonStockSharesOutstanding', 'EntityCommonStockSharesOutstanding'], label: 'Shares Outstanding (dei)', taxonomy: 'dei', isInstant: true },
  { key: 'SharesDilutedWeighted', tags: ['WeightedAverageNumberOfDilutedSharesOutstanding', 'WeightedAverageNumberOfShareOutstandingBasicAndDiluted'], label: 'Diluted Shares (weighted average of the period)', noTtm: true },
];

const STALE_TOLERANCE_DAYS = 10; // 52/53-week calendars can shift a period end by a few days
const RAW_AGE_WARN_DAYS = 140; // a newer 10-Q should exist by then
const REFERENCE_TAGS = ['NetIncomeLoss', 'ProfitLoss', 'Assets', 'StockholdersEquity'];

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

// days from a to b (ISO dates)
function dayDiff(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

// newest period end the company has filed on this form, read from tags every company reports
function latestReportedEnd(facts, formPrefix) {
  const ns = facts['us-gaap'] || {};
  let best = null;
  for (const t of REFERENCE_TAGS) {
    for (const points of Object.values((ns[t] && ns[t].units) || {})) {
      for (const p of points) {
        if (!(p.form || '').startsWith(formPrefix) || !p.end || (p.filed && p.end > p.filed)) continue;
        if (!best || p.end > best) best = p.end;
      }
    }
  }
  return best;
}

// The last 10-K/10-Q this raw file contains. Anything filed after it is missing from the output.
function newestFiling(facts) {
  let best = null;
  for (const tag of Object.values(facts['us-gaap'] || {})) {
    for (const points of Object.values(tag.units || {})) {
      for (const p of points) {
        if (!/^10-[KQ]/.test(p.form || '') || !p.filed) continue;
        if (!best || p.filed > best.filed) best = { form: p.form, filed: p.filed, accn: p.accn };
      }
    }
  }
  return best;
}

// candidates: one per tag, same period. Larger wins; the rest are kept as alternates.
function breakTie(candidates, valueOf) {
  if (!candidates.length) return null;
  const comparable = candidates.every(c => c.unit === candidates[0].unit && valueOf(c) >= 0);
  const best = comparable ? candidates.reduce((m, c) => (valueOf(c) > valueOf(m) ? c : m)) : candidates[0];
  const alternates = candidates.filter(c => c !== best && valueOf(c) !== valueOf(best)).map(c => ({ tag: c.tag, value: valueOf(c) }));
  return alternates.length ? { ...best, alternates } : best;
}

function newestFiled(points) {
  return points.reduce((m, p) => (!m || (p.filed || '') >= (m.filed || '') ? p : m), null);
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
  const newest = candidates.reduce((m, c) => ((c.point.end || '') > m ? c.point.end : m), '');
  const perTag = new Map();
  for (const c of candidates) {
    if (c.point.end !== newest) continue;
    const cur = perTag.get(c.tag);
    if (!cur || (c.point.filed || '') >= (cur.point.filed || '')) perTag.set(c.tag, c);
  }
  return breakTie([...perTag.values()], c => c.point.val);
}

// From the newest 10-Q of one tag: the standalone quarter and the trailing twelve months.
function fromYearToDate(ns, tag, latestQuarter) {
  const units = (ns[tag] && ns[tag].units) || {};
  for (const unit of Object.keys(units)) {
    const pts = units[unit].filter(p => p.start && p.end && /^10-[KQ]/.test(p.form || ''));
    const inLatest = pts.filter(p => p.form.startsWith('10-Q') && p.end === latestQuarter && durationDays(p) >= 80 && durationDays(p) <= 290);
    if (!inLatest.length) continue;
    const longest = Math.max(...inLatest.map(durationDays));
    const ytd = newestFiled(inLatest.filter(p => durationDays(p) === longest));
    const previousYtd = newestFiled(pts.filter(p => Math.abs(dayDiff(p.start, ytd.start)) <= 3 && dayDiff(p.end, ytd.end) >= 80 && dayDiff(p.end, ytd.end) <= 100));
    const priorYear = newestFiled(pts.filter(p => Math.abs(durationDays(p) - longest) <= 10 && Math.abs(dayDiff(p.end, ytd.end) - 365) <= 12));
    const fiscalYear = newestFiled(pts.filter(p => durationDays(p) >= 330 && durationDays(p) <= 380 && Math.abs(dayDiff(p.end, ytd.start) - 1) <= 10));
    return { tag, unit, ytd, previousYtd, priorYear, fiscalYear };
  }
  return null;
}

function extractConcept(facts, taxonomy, concept, latest) {
  const { tags, isInstant, noTtm } = concept;
  const ns = facts[taxonomy];
  const result = { triedTags: tags };
  if (!ns) return { ...result, status: 'DATA_NOT_AVAILABLE' };
  const annual = collectLatest(ns, tags, '10-K', 'annual', isInstant);
  const quarterly = collectLatest(ns, tags, '10-Q', 'quarterly', isInstant);
  const isStale = (cand, ref) => !!(cand && ref && dayDiff(cand.point.end, ref) > STALE_TOLERANCE_DAYS);
  result[isStale(annual, latest.annual) ? 'staleAnnualCand' : 'annualCand'] = annual;
  result[isStale(quarterly, latest.quarterly) ? 'staleQuarterlyCand' : 'quarterlyCand'] = quarterly;

  if (!isInstant && !noTtm) {
    const annualIsNewest = latest.annual && (!latest.quarterly || latest.annual >= latest.quarterly);
    const flows = latest.quarterly ? tags.map(t => fromYearToDate(ns, t, latest.quarterly)).filter(Boolean) : [];
    if (!result.quarterlyCand) {
      const derived = breakTie(flows.filter(f => f.previousYtd), f => f.ytd.val - f.previousYtd.val);
      if (derived) {
        const { ytd, previousYtd } = derived;
        result.quarterlyCand = {
          tag: derived.tag, unit: derived.unit, alternates: derived.alternates,
          point: { ...ytd, val: ytd.val - previousYtd.val, start: previousYtd.end },
          derived: `year-to-date ${ytd.val} (${ytd.start} to ${ytd.end}) minus ${previousYtd.val} (to ${previousYtd.end})`,
        };
        delete result.staleQuarterlyCand;
      }
    }
    if (annualIsNewest) {
      if (result.annualCand) result.ttm = { value: result.annualCand.point.val, periodEnd: result.annualCand.point.end, basis: 'fiscal year just reported' };
    } else {
      const complete = flows.filter(f => f.priorYear && f.fiscalYear);
      const ttmOf = f => f.fiscalYear.val + f.ytd.val - f.priorYear.val;
      const sameTag = result.quarterlyCand && complete.find(f => f.tag === result.quarterlyCand.tag);
      const f = sameTag || breakTie(complete, ttmOf);
      if (f) {
        result.ttm = {
          value: ttmOf(f), periodEnd: f.ytd.end, tag: f.tag,
          fiscalYear: f.fiscalYear.val, yearToDate: f.ytd.val, yearToDatePriorYear: f.priorYear.val,
          basis: `fiscal year to ${f.fiscalYear.end} + year-to-date - same period a year earlier (both in the newest 10-Q)`,
        };
      }
    }
  }
  if (!result.annualCand && !result.quarterlyCand) result.status = (annual || quarterly) ? 'STALE' : 'DATA_NOT_AVAILABLE';
  return result;
}

function describePoint(cik, cand) {
  const p = cand.point;
  return {
    value: p.val,
    periodEnd: p.end,
    periodStart: p.start || null,
    fiscalYear: p.fy,
    fiscalPeriod: p.fp,
    form: p.form,
    filed: p.filed,
    accn: p.accn,
    sourceUrl: edgarIndexUrl(cik, p.accn),
    ...(cand.derived ? { derived: cand.derived } : {}),
    ...(cand.alternates ? { alternates: cand.alternates } : {}),
  };
}

function buildEntry(cik, label, result) {
  const entry = { label, ...(result.status ? { status: result.status } : {}), triedTags: result.triedTags };
  const old = cand => ({ value: cand.point.val, periodEnd: cand.point.end, tag: cand.tag, note: 'OLD PERIOD -- do not use as current' });
  if (result.annualCand) {
    entry.tagUsedAnnual = result.annualCand.tag;
    entry.unit = result.annualCand.unit;
    entry.annual = describePoint(cik, result.annualCand);
  }
  if (result.quarterlyCand) {
    entry.tagUsedQuarterly = result.quarterlyCand.tag;
    entry.unit = entry.unit || result.quarterlyCand.unit;
    entry.quarterly = describePoint(cik, result.quarterlyCand);
  }
  if (result.ttm) entry.ttm = result.ttm;
  if (result.staleAnnualCand) entry.staleAnnual = old(result.staleAnnualCand);
  if (result.staleQuarterlyCand) entry.staleQuarterly = old(result.staleQuarterlyCand);
  return entry;
}

function warningsFor(key, concept, entry, latest) {
  const out = [];
  // an unused alternative capex tag is normal; extractAll warns when no capex line is current
  if (!concept.altCapex) for (const [field, ref] of [['staleAnnual', latest.annual], ['staleQuarterly', latest.quarterly]]) {
    if (entry[field]) out.push(`${key}: ${field} -- tag ${entry[field].tag} was last used for ${entry[field].periodEnd}, the company has since filed ${ref}. Find this number in the newest filing.`);
  }
  if (!concept.quietTie) {
    for (const field of ['annual', 'quarterly']) {
      const e = entry[field];
      const far = ((e && e.alternates) || []).filter(x => Math.abs(x.value - e.value) > 0.01 * Math.abs(e.value));
      if (far.length) out.push(`${key}: ${field} -- two tags disagree for ${e.periodEnd}: used ${e.value}, other ${far.map(x => `${x.tag} ${x.value}`).join(', ')}. Check the statement.`);
    }
  }
  return out;
}

// companyfacts JSON in, { concepts, latestPeriods, warnings } out. No file access, so it can be tested.
function extractAll(data, today) {
  const facts = data.facts || {};
  const latest = { annual: latestReportedEnd(facts, '10-K'), quarterly: latestReportedEnd(facts, '10-Q') };
  const concepts = {};
  const warnings = [];
  const add = c => {
    concepts[c.key] = buildEntry(data.cik, c.label, extractConcept(facts, c.taxonomy || 'us-gaap', c, latest));
    warnings.push(...warningsFor(c.key, c, concepts[c.key], latest));
  };
  DEFAULT_CONCEPTS.forEach(add);
  if (!concepts.OperatingIncomeLoss.annual && !concepts.OperatingIncomeLoss.quarterly) EBIT_FALLBACK_CONCEPTS.forEach(add);
  const current = key => concepts[key].annual || concepts[key].quarterly;
  if (!['Capex', 'CapexOtherPPE', 'CapexProductiveAssets', 'CapexSoftwareDev'].some(current)) warnings.push('Capex: no tag has a current value. Find it in the cash flow statement of the newest filing.');
  const newest = [latest.annual, latest.quarterly].filter(Boolean).sort().pop();
  if (!newest) warnings.unshift('No 10-K or 10-Q period found in this file (foreign filer or IFRS?). Nothing here is usable as current.');
  else if (dayDiff(newest, today) > RAW_AGE_WARN_DAYS) warnings.unshift(`The raw file ends at ${newest}, ${dayDiff(newest, today)} days ago. Check for a newer filing before using it.`);
  return { concepts, latestPeriods: latest, newestFiling: newestFiling(facts), warnings };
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
  const today = new Date().toISOString().slice(0, 10);
  // Agents reuse a JSON until a filing newer than extractedDate exists, so it must be the date
  // the raw file was downloaded. Re-running on an old raw file must not make old data look new.
  const rawDate = fs.statSync(args.raw).mtime.toISOString().slice(0, 10);
  const { concepts: extracted, latestPeriods, newestFiling: lastFiling, warnings } = extractAll(data, today);

  const out = {
    ticker: args.ticker,
    cik,
    entityName,
    extractedDate: rawDate < today ? rawDate : today,
    generatedDate: today,
    newestFiling: lastFiling,
    sourceRawFile: path.relative(process.cwd(), args.raw).replace(/\\/g, '/'),
    sourceNote: 'SEC EDGAR companyfacts API (data.sec.gov/api/xbrl/companyfacts) -- extracted once per filing per WP-T3 part 2. Tag selected by newest end date per form/period (not the first tag found) and filtered by period length (annual 330-380 days, quarterly 80-100 days) per Fix from Checkpoint E items 7-9. Since 2027-01-01: `extractedDate` is the day the raw file was downloaded; read `warnings` first; stale* fields are old periods, never current; `ttm` and `derived` values are computed from the filings named in the same entry.',
    latestPeriods,
    warnings,
    concepts: extracted,
  };

  const outDir = args.outDir || path.join(process.cwd(), 'data', 'fundamentals');
  const outPath = path.join(outDir, `${args.ticker}.json`);
  const json = JSON.stringify(out, null, 2);

  for (const w of warnings) console.log(`[warn] ${w}`);

  if (args.dryRun) {
    console.log(`[dry-run] จะเขียน ${outPath} (${json.length} bytes, ${Object.keys(extracted).length} concepts)`);
    for (const [key, e] of Object.entries(extracted)) {
      let status;
      if (e.status) status = e.status + ` (tried: ${(e.triedTags || []).join(', ')})`;
      else {
        const parts = [];
        if (e.annual) parts.push(`annual=${e.annual.value} (${e.annual.periodEnd}, tag=${e.tagUsedAnnual})`);
        if (e.quarterly) parts.push(`quarterly=${e.quarterly.value} (${e.quarterly.periodEnd}, tag=${e.tagUsedQuarterly}${e.quarterly.derived ? ', derived' : ''})`);
        if (e.ttm) parts.push(`ttm=${e.ttm.value} (${e.ttm.periodEnd})`);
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
module.exports = { run, extractAll, extractConcept, edgarIndexUrl, durationDays, passesPeriodFilter, collectLatest };
