#!/usr/bin/env node
// scripts/check-triggers.js — WP3 of แผนปรับปรุงระบบ (CIO-approved 2026-11-24)
// Deterministic (no LLM) checker for 2 trigger types that news-pulse used to ask an LLM to
// eyeball by reading prose: (1) stop-loss breach on any OPEN position (2) VIX regime-tier
// change vs the ledger's last known tier. Adds a ledger item via scripts/actions.js when a
// NEW condition is found (idempotent — skips if an open item for the same ticker+type, or
// same VIX tier flip, already exists). Read-only otherwise.
//
// Usage:
//   node scripts/check-triggers.js [--dry-run] [--portfolio path] [--macro path] [--ledger path]
//
// Exit code: 0 = ran fine (regardless of whether triggers fired), 1 = could not read/parse
// a required data file (fail loud, don't silently skip).

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

function loadJsConst(file, constNames) {
  // dashboard/*.js files are plain `const NAME = {...}` / `[...]` scripts meant for a
  // <script> tag — run them in a throwaway VM sandbox and pull the named consts back out.
  // `const X = ...` does not attach X as a property of the context object in Node's vm
  // module (only `var`/bare assignment do) — explicitly copy the bindings onto `this`
  // (== the context object for a non-strict top-level script) after the file's own code.
  const code = fs.readFileSync(file, 'utf8')
    + '\n;' + constNames.map(n => `if (typeof ${n} !== 'undefined') { this.${n} = ${n}; }`).join('\n');
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: file });
  const out = {};
  for (const name of constNames) out[name] = sandbox[name];
  return out;
}

function round1(n) { return Math.round(n * 10) / 10; }

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') { out.dryRun = true; continue; }
    if (a.startsWith('--')) { out[a.slice(2)] = argv[i + 1]; i++; }
  }
  return out;
}

// นับวันทำการ (จ-ศ, ไม่หักวันหยุดราชการ/ตลาด — ยอมรับความคลาดเคลื่อนเล็กน้อยตามสเปก CR-1 ข้อ 2)
function businessDaysBetween(fromStr, toStr) {
  const from = new Date(fromStr + 'T00:00:00Z');
  const to = new Date(toStr + 'T00:00:00Z');
  let count = 0;
  const d = new Date(from);
  while (d < to) {
    d.setUTCDate(d.getUTCDate() + 1);
    const dow = d.getUTCDay();
    if (dow !== 0 && dow !== 6) count++;
  }
  return count;
}

// นับวันตามปฏิทิน (ไม่หักเสาร์-อาทิตย์) — ใช้เช็ค staleness ของ market_pulse.json เอง (T8/T8b)
function calendarDaysBetween(fromStr, toStr) {
  const from = new Date(fromStr + 'T00:00:00Z');
  const to = new Date(toStr + 'T00:00:00Z');
  return Math.round((to - from) / 86400000);
}

// เวลาไทย (Asia/Bangkok) เสมอ — เหมือน scripts/actions.js formatDateBangkok (บั๊ก toISOString()
// UTC เดิมแก้แล้วที่นั่น ไม่ต้องแก้ซ้ำที่นี่ แต่ไม่ import ข้าม module เพราะ actions.js ไม่ export)
function todayStr() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function actionsAdd(ledgerFile, { type, title, owner, ticker, due, evidence, defaultOnTimeout }, dryRun) {
  const scriptPath = path.join(__dirname, 'actions.js');
  const args = ['add', '--type', type, '--title', title, '--owner', owner, '--file', ledgerFile];
  if (ticker) args.push('--ticker', ticker);
  if (due) args.push('--due', due);
  if (evidence) args.push('--evidence', evidence);
  if (defaultOnTimeout) args.push('--default-on-timeout', defaultOnTimeout);
  if (dryRun) args.push('--dry-run');
  const result = execFileSync('node', [scriptPath, ...args], { encoding: 'utf8' });
  return result.trim();
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.join(__dirname, '..');
  const portfolioFile = args.portfolio || path.join(root, 'dashboard', 'portfolio.js');
  const macroFile = args.macro || path.join(root, 'dashboard', 'macroRegime.js');
  const ledgerFile = args.ledger || path.join(root, 'portfolio', 'actions.json');
  const marketFile = args.market || path.join(root, 'data', 'market_pulse.json');
  const dryRun = !!args.dryRun;

  let PORTFOLIO, MACRO_REGIME_HISTORY;
  try {
    ({ PORTFOLIO } = loadJsConst(portfolioFile, ['PORTFOLIO']));
    ({ MACRO_REGIME_HISTORY } = loadJsConst(macroFile, ['MACRO_REGIME_HISTORY']));
  } catch (e) {
    console.error(`ERROR: ไม่สามารถอ่าน/parse ไฟล์ข้อมูลได้: ${e.message}`);
    process.exit(1);
  }
  if (!PORTFOLIO || !Array.isArray(PORTFOLIO.positions)) {
    console.error('ERROR: ไม่พบ PORTFOLIO.positions');
    process.exit(1);
  }
  if (!Array.isArray(MACRO_REGIME_HISTORY) || MACRO_REGIME_HISTORY.length === 0) {
    console.error('ERROR: ไม่พบ MACRO_REGIME_HISTORY');
    process.exit(1);
  }

  let ledger;
  try {
    ledger = JSON.parse(fs.readFileSync(ledgerFile, 'utf8'));
  } catch (e) {
    console.error(`ERROR: ไม่สามารถอ่าน ledger ได้: ${e.message}`);
    process.exit(1);
  }
  const openItems = ledger.items.filter(i => i.status === 'open');

  const actions = [];

  // --- Check 1: stop-loss breach on any OPEN position ---
  for (const p of PORTFOLIO.positions) {
    if (!p.status || !String(p.status).startsWith('OPEN')) continue;
    if (typeof p.stopDistancePct !== 'number') continue;
    if (p.stopDistancePct <= 0) {
      // (เพิ่ม 2026-11-27, งานด่วนตามไฟล์แผนบรรทัด 39) ก่อนเช็ค open item ว่าง ให้เช็คก่อนว่ามี
      // decision record (ปิดแล้วก็ได้ — เช่น Max ตัดสิน HOLD) ของ ticker เดียวกัน type stop_loss ที่
      // ยังไม่หมดอายุ (hold_until >= วันนี้) หรือไม่ ถ้ามี ให้ skip ไม่สร้างเรื่องใหม่ซ้ำทุกวัน —
      // แก้ช่องโหว่ที่ NOW (Max HOLD ถึง 2026-12-31, ACT-0014) จะถูกเปิดเรื่องใหม่ทุกวันเพราะ
      // ACT-0014 ถูกปิด (status=done) แล้ว openItems filter ไม่เจอมันอีก
      const heldUntil = ledger.items
        .filter(i => i.type === 'stop_loss' && i.ticker === p.ticker && i.hold_until)
        .map(i => i.hold_until)
        .sort()
        .pop(); // ใช้ hold_until ล่าสุด (มากสุด) ถ้ามีหลาย record
      if (heldUntil && heldUntil >= todayStr()) {
        console.log(`[skip] ${p.ticker} stop-loss breach — มี decision record hold_until=${heldUntil} ยังไม่หมดอายุ`);
        continue;
      }
      const already = openItems.some(i => i.type === 'stop_loss' && i.ticker === p.ticker);
      if (already) {
        console.log(`[skip] ${p.ticker} stop-loss breach — ledger item เปิดอยู่แล้ว`);
        continue;
      }
      const title = `${p.ticker} stop-loss breach (stopDist ${p.stopDistancePct.toFixed(2)}%, priceUpdated ${p.priceUpdated || '?'}) — ต้องมี decision record`;
      const out = actionsAdd(ledgerFile, {
        type: 'stop_loss', title, owner: 'Max', ticker: p.ticker,
        evidence: `dashboard/portfolio.js positions[ticker=${p.ticker}] stopDistancePct=${p.stopDistancePct}, currentPrice=${p.currentPrice}, stopLoss=${p.stopLoss}`,
        defaultOnTimeout: 'escalate อย่างเดียว ไม่บังคับเทรด (CIO decision 2026-11-24)',
      }, dryRun);
      console.log(`[fire] stop-loss: ${p.ticker} — ${out}`);
      actions.push({ type: 'stop_loss', ticker: p.ticker });
    }
  }

  // --- Check 2: VIX regime tier change vs last ledger-recorded tier ---
  const latestRegime = MACRO_REGIME_HISTORY[MACRO_REGIME_HISTORY.length - 1];
  const vixIndicator = latestRegime && latestRegime.indicators && latestRegime.indicators.vix;
  const vixClass = vixIndicator && vixIndicator.classification;
  if (vixClass) {
    // Use a note on the most recent OPEN regime_recall-type item (if any) as the "last known
    // tier" marker; if none exists or the tier differs, that itself is the new-condition signal
    // this check exists to catch (a fresh Atlas re-call becoming due because the VIX band moved).
    const lastVixNote = ledger.items
      .filter(i => i.type === 'regime_recall')
      .flatMap(i => i.history || [])
      .filter(h => h.detail && h.detail.startsWith('vix_tier:'))
      .sort((a, b) => (a.date < b.date ? -1 : 1))
      .pop();
    const lastTier = lastVixNote ? lastVixNote.detail.replace('vix_tier:', '') : null;
    if (lastTier !== vixClass) {
      const already = openItems.some(i => i.type === 'regime_recall' && i.title.includes('VIX tier เปลี่ยน'));
      if (already) {
        console.log(`[skip] VIX tier เปลี่ยนเป็น ${vixClass} — ledger item regime_recall เปิดอยู่แล้ว`);
      } else {
        const title = `VIX tier เปลี่ยนเป็น ${vixClass} (vix=${vixIndicator.value}, record ${latestRegime.date || '?'}) — Atlas ต้อง re-call regime`;
        const out = actionsAdd(ledgerFile, {
          type: 'regime_recall', title, owner: 'Atlas',
          evidence: `dashboard/macroRegime.js MACRO_REGIME_HISTORY[-1].indicators.vix = ${JSON.stringify(vixIndicator)}`,
        }, dryRun);
        console.log(`[fire] vix_tier_change: ${vixClass} — ${out}`);
        if (!dryRun) {
          // record the tier we just reacted to so this doesn't re-fire every run
          const addedId = /เพิ่ม (ACT-\d+)/.exec(out);
          if (addedId) {
            execFileSync('node', [path.join(__dirname, 'actions.js'), 'note', '--id', addedId[1], '--note', `vix_tier:${vixClass}`, '--file', ledgerFile], { encoding: 'utf8' });
          }
        }
        actions.push({ type: 'regime_recall', vix: vixClass });
      }
    } else {
      console.log(`[ok] VIX tier ${vixClass} ไม่เปลี่ยนจากครั้งก่อน — ไม่ fire`);
    }
  } else {
    console.log('[warn] ไม่พบ vix.classification ใน MACRO_REGIME_HISTORY entry ล่าสุด — ข้าม check VIX');
  }

  // --- Check 3: market-wide crash pulse (CR-1 งานด่วน, Opus 2026-12-02) ---
  // deterministic — อ่านจาก data/market_pulse.json (เขียนโดย scripts/market_pulse.js, ไม่ใช้ LLM)
  let marketPulse = null;
  try { marketPulse = JSON.parse(fs.readFileSync(marketFile, 'utf8')); } catch (e) { /* ยังไม่มีไฟล์ หรืออ่านไม่ได้ */ }
  if (!marketPulse) {
    console.log(`[warn] ไม่พบ ${marketFile} — ข้าม check 3 (ยังไม่เคยรัน market_pulse.js)`);
  } else if (marketPulse.status === 'DATA_NOT_AVAILABLE') {
    console.log(`[warn] market_pulse.json status=DATA_NOT_AVAILABLE — ข้าม check 3 (${marketPulse.note || ''})`);
  } else {
    const today = marketPulse.sp500.date || todayStr();
    const todayReal = todayStr();
    const staleDays = calendarDaysBetween(today, todayReal);
    if (staleDays > 4) {
      // (แก้ Opus ตรวจ 2026-12-02 ข้อ 4, T8/T8b) ข้อมูลเก่าเกิน 4 วันปฏิทิน ห้ามใช้ตัดสิน fire/ไม่ fire
      // (แก้งานด่วน 2026-12-15 ข้อ 1) เดิมพิมพ์แค่ [warn] ทำให้ไม่มีใครเห็นว่า market_pulse.js ไม่ได้ถูกรันมา
      // 12 รอบติด (15-18 ธ.ค.) — เปลี่ยนเป็น add ledger item (ไม่สร้างซ้ำถ้ามี item เปิดอยู่แล้ว)
      console.log(`[warn] market_pulse ข้อมูลเก่า (${today}, ห่างจากวันนี้ ${todayReal} อยู่ ${staleDays} วัน) — ข้าม check 3`);
      const alreadyStale = openItems.some(i => i.type === 'other' && i.title.includes('market_pulse.json ข้อมูลเก่า'));
      if (alreadyStale) {
        console.log('[skip] market_pulse stale — ledger item เปิดอยู่แล้ว');
      } else {
        const title = `market_pulse.json ข้อมูลเก่า (${today}, ห่างจากวันนี้ ${staleDays} วัน) — check 3 ถูกข้ามทุกรอบ ต้องตรวจว่า market_pulse.js ถูกต่อเข้า cron จริงหรือไม่`;
        const outC = actionsAdd(ledgerFile, {
          type: 'other', title, owner: 'Atlas',
          evidence: `${marketFile}: sp500.date=${today}, staleDays=${staleDays} (threshold 4 วัน)`,
        }, dryRun);
        console.log(`[fire] market_pulse_stale: ${outC}`);
        actions.push({ type: 'market_pulse_stale', staleDays });
      }
    } else {
    const vixClose = marketPulse.vix.close;
    const spxClose = marketPulse.sp500.close;
    const refHigh = marketPulse.sp500.referenceHigh.value;
    const belowHighPct = round1((1 - spxClose / refHigh) * 100);
    const dayChangePct = marketPulse.sp500.pctChangeDay;
    const fired = vixClose > 30 || belowHighPct >= 10 || dayChangePct <= -3;
    if (!fired) {
      console.log(`[ok] market pulse ปกติ — VIX ${vixClose}, S&P ${spxClose} (ต่ำกว่าจุดสูงสุด ${belowHighPct}%, ${dayChangePct >= 0 ? '+' : ''}${dayChangePct}% ในวัน) — ไม่ fire`);
    } else {
      const dueSameDay = todayReal;
      const lastAny = ledger.items
        .filter(i => i.type === 'market_crash')
        .sort((a, b) => (a.created < b.created ? -1 : 1))
        .pop();
      let shouldFire = true;
      let reason = 'ยังไม่มี market_crash item — fire ใหม่';
      if (lastAny) {
        const lastPulseNote = (lastAny.history || [])
          .filter(h => h.detail && h.detail.startsWith('pulse:'))
          .sort((a, b) => (a.date < b.date ? -1 : 1))
          .pop();
        if (lastPulseNote) {
          const prev = JSON.parse(lastPulseNote.detail.slice('pulse:'.length));
          if (prev.date && prev.date === today) {
            // (แก้ Opus ตรวจ 2026-12-02 ข้อ 3) วันตลาดเดียวกับครั้งก่อน — ไม่ยิงซ้ำไม่ว่า VIX จะสูงแค่ไหน
            shouldFire = false;
            reason = `วันตลาดเดียวกับครั้งก่อน (${today}) — ไม่ยิงซ้ำ`;
          } else {
            const bdSince = businessDaysBetween(lastPulseNote.date, todayReal);
            // (แก้ Opus ตรวจ 2026-12-02 ข้อ 3, T7b) "ลึกขึ้น" ด้าน VIX ต้องเป็นการ "ข้าม" 40 ครั้งใหม่
            // (ครั้งก่อน <=40, ครั้งนี้ >40) ไม่ใช่แค่ยัง >40 อยู่ ไม่อย่างนั้น VIX ที่ค้างเหนือ 40 หลายวัน
            // จะยิงซ้ำทุกรอบที่รัน
            const vixCrossedHigher = vixClose > 40 && !(prev.vix > 40);
            const deeper = vixCrossedHigher || belowHighPct >= prev.belowHighPct + 5;
            if (bdSince < 3 && !deeper) {
              shouldFire = false;
              reason = `เพิ่งยิงเมื่อ ${lastPulseNote.date} (${bdSince} วันทำการก่อน) และยังไม่ลึกขึ้น — ไม่ fire ซ้ำ`;
            } else if (deeper) {
              reason = `ลึกขึ้นอีกขั้น (VIX ${vixClose} vs เดิม ${prev.vix}, ต่ำกว่าสูงสุด ${belowHighPct}% vs เดิม ${prev.belowHighPct}%) — fire ใหม่แม้ไม่ถึง 3 วันทำการ`;
            } else {
              reason = `ผ่าน 3 วันทำการแล้ว (${bdSince} วัน) นับจาก ${lastPulseNote.date} — fire ใหม่`;
            }
          }
        }
      }
      if (!shouldFire) {
        console.log(`[skip] market crash pulse — ${reason}`);
      } else {
        const title = `Market crash pulse: VIX ${vixClose}, S&P ${spxClose} ต่ำกว่าจุดสูงสุด ${belowHighPct}%, ${dayChangePct >= 0 ? '+' : ''}${dayChangePct}% ในวัน (${today}) — ${reason}`;
        const outA = actionsAdd(ledgerFile, {
          type: 'market_crash', title, owner: 'Atlas', due: dueSameDay,
          evidence: `data/market_pulse.json: vix=${vixClose}, sp500=${spxClose}, referenceHigh=${refHigh} (${marketPulse.sp500.referenceHigh.date}), belowHighPct=${belowHighPct}, dayChangePct=${dayChangePct}`,
        }, dryRun);
        console.log(`[fire] market_crash: ${outA}`);
        if (!dryRun) {
          const addedId = /เพิ่ม (ACT-\d+)/.exec(outA);
          if (addedId) {
            execFileSync('node', [path.join(__dirname, 'actions.js'), 'note', '--id', addedId[1],
              '--note', `pulse:${JSON.stringify({ vix: vixClose, belowHighPct, dayChangePct, date: today })}`, '--file', ledgerFile], { encoding: 'utf8' });
          }
        }
        const outB = actionsAdd(ledgerFile, {
          type: 'other', owner: 'Charlie', due: dueSameDay,
          title: `Charlie: จัดลำดับหุ้นที่แตะราคาเป้าส่ง pipeline ก่อน (market crash pulse ${today}, VIX ${vixClose})`,
          evidence: `ดู portfolio/watchlist.md, portfolio/buy_list.md, dashboard/crashPlaybook.js — ตัวที่แตะราคาเป้าจากผลวิเคราะห์เต็ม`,
        }, dryRun);
        console.log(`[fire] charlie_prioritize: ${outB}`);
        actions.push({ type: 'market_crash', vix: vixClose, belowHighPct, dayChangePct });
      }
    }
    }
  }

  console.log(`\n=== check-triggers.js เสร็จ — fired ${actions.length} เรื่องใหม่ ===`);
}

main();
