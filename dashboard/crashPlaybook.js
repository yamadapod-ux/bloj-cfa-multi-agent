// ─── CRASH RESPONSE PLAYBOOK DATA ───────────────────────────────
// Managed by Max (PM) · CIO-directed 2026-11-01 · แผนตอบสนองล่วงหน้าเมื่อตลาดย่อ/correction/crash
// เป็น sizing + priority guide เสริมเท่านั้น — ไม่แก้กฎใดใน CLAUDE.md (Return-side ล็อก, Macro Regime Gate ใช้ตามเดิม)
// cash / totalValue / cashPct ดึงสดจาก PORTFOLIO.summary ตอน render — ไม่ duplicate ไว้ที่นี่ (Single Source of Truth)
// trigger price ทั้งหมดมาจาก portfolio/watchlist.md § AI Selloff Watch + § Quality Compounder Watchlist (Oct 30 close)
//   และ § Pending Analysis (MMS/NBIX/BYD, Oct 16 close) — เป็น screen-level ไม่ใช่ team Blended FV
// อัปเดต: Max re-score คอลัมน์ T (ระยะห่างจาก trigger) ทุกครั้งที่ tier ใด activate + ทุก Portfolio Review ระหว่าง drawdown

const CRASH_PLAYBOOK_LAST_UPDATED = "2026-11-25";

const CRASH_PLAYBOOK = {
  asOf: "2026-11-25 (priority 6 ชื่อหลัก re-price ซ้ำด้วยราคาปิด Nov 25 — ที่เหลือยังเป็น Oct 30 close, ดู priorityNote)",
  regimeRecord: "TRANSITIONAL-CAUTIOUS (judgment override, ไม่มี majority 3/4) — agent_notes/atlas/2026-12-10_regime.md (VIX 20.73 ณ วันนั้น, หลังผล FOMC 9-10 ธ.ค.)",
  regimeWarning: "ยังไม่มี re-call ใหม่หลัง 2026-12-10 — ถ้าไม่มี record ใหม่กว่านี้ Max ถือว่ายัง TRANSITIONAL-CAUTIOUS ตาม CLAUDE.md (ไม่ต้อง re-call ถ้าไม่มี trigger ใหม่ตาม Atlas Regime Recording Rule)",
  referenceHighNote: "Reference high ที่ใช้ตัดสิน severity tier (closing high, >=3 sources, งานด่วน 2026-12-15 ข้อ 2 แก้ความสับสันเดิมที่ใช้ 7,844.52 ซึ่งเป็นจุดสูงสุดระหว่างวัน): $7,818.93 (6 ต.ค. 2026 close) — WSJ, CNBC, AP News ตรงกัน 3 แหล่ง. market_pulse.js ยังใช้ค่า intraday (CNBC yrhiprice) ภายในตัวเองต่อได้ตามที่ Opus อนุญาต 2026-12-02 (มีไว้ปลุกระบบเร็วขึ้นเท่านั้น ไม่ใช่ตัวตัดสิน tier จริง)",
  readyToDeploy: 0,
  readyNote: "ACT-0040 (2026-12-10, post-FOMC): ALLY D5 1% DEPLOYED (`REGIME-EXCEPTION-STARTER`, see portfolio.js) — ราคาแตะ ≤$38.68 (close $36.90) และ Binary Catalyst Guard คลี่คลาย (Bear PASS หลัง FOMC). D5-D6 เขียนจริงใน CLAUDE.md ไปแล้วตั้งแต่ `c5d43da` (7 ธ.ค.) — Half tier ขนาดเต็มยังเปิดไม่ได้ (regime ยัง TRANSITIONAL-CAUTIOUS) แต่ D5 1% ไม่ติดเงื่อนไขนี้แล้ว ส่วน D1 (T1 3%) ยังไม่เปิดได้เพราะ Crash Playbook severity tier ยังไม่ fire เลย (S&P −7.48% จาก reference high, ยังไม่ถึง Tier 1 ที่ −10%) — `readyToDeploy` เหลือ 0 (ไม่มีชื่ออื่นผ่านครบตามเงื่อนไขนี้ตอนนี้) · `status` ต่อชื่ออื่น — `screen-only` = ยังไม่มี full VS2 report ที่ trigger นี้, `ต้อง re-verify` = มี full VS2 แล้วแต่เก่า/gate ยังไม่ผ่าน/รอ 1.7 blind",

  // ── C. Severity tiers ─────────────────────────────────────────
  // tier = สัญญาณที่รุนแรงที่สุดในบรรดา (S&P drawdown จาก closing high, VIX, HY spread) — ไม่ใช่ index อย่างเดียว
  severityTiers: [
    {
      tier: 1,
      name: "ย่อปกติ (Pullback)",
      health: "INTACT",
      signal: "S&P 500 −10% ถึง −15% จาก closing high (Atlas บันทึก reference high + 2 sources) · VIX 20–25 · HY < 400bps",
      expectedRegime: "RISK-ON น่าจะคงอยู่ — แต่ปัจจุบัน Fed เป็น RISK-OFF แล้ว ถ้า VIX >20 ด้วย majority จะหลุด → Atlas re-call ก่อนทุก deploy",
      deployBudget: "ใช้ได้ ≤ 20% ของ cash ที่ deploy ได้ (เหนือ floor) · ชื่อใหม่ไม่เกิน 2 ตัว",
      actions: [
        "Deploy T1 (4% ของพอร์ต) เฉพาะชื่อที่ผ่าน conviction gate + MOS gate แล้วจริงจาก full VS2 pipeline + Morgan PASS + 1.7 blind — ห้ามซื้อที่ screen trigger",
        "Charlie ส่ง pipeline ชื่อ priority อันดับ 1–3 ที่แตะ early-warning (Quality: Trigger @WACC−1pp · AI: stress trigger ระยะ ≤10%) — เตรียมไว้ก่อน Tier 2",
        "ห้าม T2/T3 add ใน tier นี้ — รอ price confirm + FV re-verify",
      ],
    },
    {
      tier: 2,
      name: "Correction",
      health: "WATCH",
      signal: "S&P 500 −15% ถึง −25% · หรือ VIX 25–30 · หรือ HY 400–600bps",
      expectedRegime: "มีโอกาสสูงที่จะเป็น TC (VIX + HY + Fed ไม่ใช่ RISK-ON) → Full/Half BUY ยังห้าม (Macro Regime Gate) แต่เปิด T1 (3%) ได้เฉพาะ priority top-3 ที่ Morgan PASS แล้ว (CIO decision D1 2026-11-24)",
      deployBudget: "ถ้ายัง RISK-ON: สะสม ≤ 50% ของ cash ที่ deploy ได้ · ชื่อใหม่สะสมไม่เกิน 4 ตัว · ถ้า TC: T1 (3%) เฉพาะ priority top-3 Morgan-PASS เท่านั้น (ไม่ต่ำกว่า cash floor)",
      actions: [
        "RISK-ON: deploy T1 ตาม Priority Ranking (คะแนนสูงก่อน) — 1 ชื่อต่อ session, เว้นอย่างน้อย 2 session ระหว่างชื่อที่อยู่ factor เดียวกัน (AI-megacap)",
        "T2 (+3%) ได้เฉพาะชื่อจาก Tier 1 ที่ re-verify FV หลังราคาลงแล้ว MOS ยังผ่าน (FV ไม่ได้ลงตามราคา)",
        "TC: เปลี่ยนเป็นโหมดเตรียม — รัน full pipeline ชื่อ priority 1–5 ให้ Morgan PASS; ไม่ต้องรอ RISK-ON ก่อนเปิด T1 สำหรับ priority top-3 ที่ PASS แล้ว (CIO decision D1 2026-11-24) แต่ยังต้องผ่าน 1.7 Blind Re-derivation ก่อน Max execute เสมอ ที่เหลือ (priority 4-5) ค้างไว้พร้อม execute ทันทีที่ Atlas re-call RISK-ON",
        "Force Deploy (cash >30% >2 สัปดาห์ + RISK-ON + มี candidate ผ่าน gate) = บังคับ ≥1 position ตามเดิม — playbook ไม่ override",
      ],
    },
    {
      tier: 3,
      name: "Crash",
      health: "FIRING",
      signal: "S&P 500 ลง > −25% · หรือ VIX > 30 · หรือ HY > 600bps (ระดับ RISK-OFF ใน Macro Regime Gate)",
      expectedRegime: "เกือบแน่นอนว่าเป็น TC หรือ RISK-OFF → Full/Half BUY ยังห้าม (cash floor 25% / 35%, multiplier 0.75x / 0.5x) แต่เปิด T1 (3%) ได้เฉพาะ priority top-3 Morgan-PASS (CIO decision D1 2026-11-24)",
      deployBudget: "ระหว่าง TC/RISK-OFF: T1 (3%) เฉพาะ priority top-3 ที่ Morgan PASS แล้ว (flag REGIME-EXCEPTION-T1) · add ได้เฉพาะ position เดิมที่ผ่าน gate (ดู guardrail ข้อ 4) ไม่ต่ำกว่า floor ของ regime · หลัง Atlas re-call RISK-ON: deploy ได้ถึง 100% ของ cash เหนือ floor 10% แบ่ง 3 จังหวะ",
      actions: [
        "ระหว่าง crash: ไม่ต้องรอ RISK-ON ก่อนเปิด T1 (3%) สำหรับ priority top-3 ที่ Morgan PASS แล้ว (CIO decision D1 2026-11-24) แต่ยังต้องผ่าน 1.7 Blind Re-derivation ก่อน Max execute เสมอ · Pipeline ชื่อ priority 1–8 ให้ Morgan PASS ครบ + re-compute trigger ด้วย Rf/ERP ใหม่ (FV เปลี่ยนตาม WACC)",
        "วันที่ Atlas re-call RISK-ON: จังหวะ 1 = 40% ของ budget (T1 ชื่อ top-3 ที่ MOS ยังผ่าน — priority top-3 ที่เปิดด้วย D1 ไปแล้วนับรวมในสัดส่วนนี้) · จังหวะ 2 = 30% หลัง ≥10 trading days · จังหวะ 3 = 30% หลัง FV re-verify รอบถัดไป",
        "Drawdown halt −35% ของพอร์ต (Risk Rule 1) มาก่อนทุกอย่าง — ถ้าโดน หยุด trade ทั้งหมด",
        "D1 ตัดสินแล้ว (CIO 2026-11-24, เลือก (ข)) — ดู Deployment Rules ข้อ 1 ใน CLAUDE.md และ Resolved Decision ด้านล่าง",
      ],
    },
  ],

  // ── B. Position sizing ────────────────────────────────────────
  regimeFloors: [
    { regime: "RISK-ON", floorPct: 10, multiplier: 1.0, newPositions: "ได้", note: "Force Deploy active" },
    { regime: "TRANSITIONAL-CAUTIOUS", floorPct: 25, multiplier: 0.75, newPositions: "ห้าม", note: "รักษา position เดิมได้" },
    { regime: "RISK-OFF", floorPct: 35, multiplier: 0.5, newPositions: "ห้าม", note: "Force Deploy suspend" },
  ],
  sizing: [
    { item: "Full position target", rule: "8–10% ของพอร์ต × regime multiplier · ห้ามเกิน 10%", source: "IPS + Deployment Rule 5" },
    { item: "T1 (เข้าครั้งแรก)", rule: "4% ของพอร์ต (ครึ่งหนึ่งของ 8%) · ต่ำสุด 3% ตาม minimum rule", source: "Deployment Rule 5 (min 3% เมื่อ conv ≥6.5)" },
    { item: "T2 (add)", rule: "+3% เมื่อ FV re-verify หลังราคาลงแล้ว MOS ยังผ่าน gate", source: "Max Consultation Rule (tranche add ต้อง consult)" },
    { item: "T3 (add)", rule: "+2–3% จนถึง cap 10%", source: "IPS single position ≤10%" },
    { item: "AI/Infra lane", rule: "T1 ≤ 4% · T2/T3 ได้เฉพาะเมื่อ milestone ที่ระบุตอน T1 เกิดจริง · MOS ≥25%", source: "Business-Type Lane: AI/Infra" },
    { item: "Thesis-valid, no MOS", rule: "½ ของขนาดปกติ (4–5%) · บันทึก 'thesis-valid entry, no MOS' ใน trade-log", source: "Deployment Rule 3" },
    { item: "Factor cap: AI-megacap", rule: "รวมไม่เกิน 2 ชื่อ / ≤15% ของพอร์ต — META/GOOGL/MSFT/AMZN/NVDA มี factor AI-capex เดียวกัน", source: "Max assessment #5 (AI Selloff Watch)" },
    { item: "Factor cap: Software", rule: "ไม่เพิ่มชื่อ software ใหม่ — พอร์ตมี ADBE/NOW/CRM/ADSK อยู่แล้ว", source: "Concentration judgment (ไม่ใช่กฎใหม่)" },
    { item: "จำนวน position", rule: "เปิดอยู่ 5 → เพิ่มได้สูงสุด 5 (รวม ≤10, เพดาน 12)", source: "IPS max positions" },
  ],
  tierBudgetPct: { 1: 20, 2: 50, 3: 100 }, // % สะสมของ cash เหนือ floor ที่ใช้ได้ (คำนวณสดตอน render)

  // ── A. Priority ranking ───────────────────────────────────────
  // Score = R + 2×M + G + T + D (สูงสุด 18) — moat ถ่วง 2 เท่าตามโจทย์ CIO
  // R Readiness: 3 team VS2 FV สด · 2 มี team/lightweight FV แต่เก่าหรือ learning-queue · 1 screen-level เท่านั้น · 0 ต้อง re-classify ก่อน
  // M Moat: 3 Wide · 2 Narrow+ · 1 ยังไม่ยืนยัน
  // G Gate passability: 3 Growth gate (conv ≥6.5) ไม่มี lane เพิ่ม · 2 Value gate (conv ≥7.0, MOS ≥15%) หรือ lane ยังไม่จัด · 1 lane AI/Infra (MOS ≥25%) หรือ conviction เดิมห่าง gate ≥1 จุด · 0 มี methodology blocker
  // T ระยะถึง trigger (official): 3 ≤10% · 2 10–20% · 1 20–35% · 0 >35%
  // D Diversification vs พอร์ต (software-heavy + REGN): 3 sector ใหม่ non-AI · 2 healthcare · 1 AI-megacap factor
  priority: [
    { ticker: "MMS",  group: "Pending (learning-queue)", price: "$61.47*", trigger: "Entry $55–61 · Stop $48", drop: "≈0%",     R: 2, M: 2, G: 2, T: 3, D: 3, blocker: "E 1/3 (ROIC spread +2–2.7pp, federal overhang) · Tier 1.5 target 2026-11-20 หลัง FY26 Q4 (Nov 19)", fit: "Fed shock / AI" , status: "screen-only"},
    { ticker: "NBIX", group: "Pending (learning-queue)", price: "$135.77*", trigger: "Entry $122–135 · Stop $108", drop: "≈0–10%", R: 2, M: 2, G: 3, T: 3, D: 2, blocker: "D-V1 'methods disagree' · IRA Medicare 2027–29 ยังไม่ quantify · Q3 print Nov 2 → Tier 1.5 2026-11-03", fit: "AI / Credit (net cash)" , status: "screen-only"},
    { ticker: "PAYX", group: "Quality Compounder", price: "$118.84 (Nov 25 close, stockanalysis.com)", trigger: "$78.84 (early-warn $100.39)", drop: "≈−44.3% (จาก −46.0% Nov 24 close, ไกลขึ้น — รีบาวด์ต่อ)", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "Screen FV เดียว ไม่มี 40/30/30 · SMB employment / Paycor integration", fit: "AI / War" , status: "screen-only"},
    { ticker: "ORLY", group: "Quality Compounder", price: "$94.67–97.31 (Nov 25 close, แหล่งต่างกัน ~3% — ใช้ stockanalysis.com $94.67)",  trigger: "$59.63 (early-warn $78.39)", drop: "≈−57.9% (จาก −60.1% Nov 24 close, ไกลขึ้นนิดเดียว)", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "Leases ไม่อยู่ใน screen → FV สูงเกินจริง · ROIC 72→54%", fit: "Recession-defensive" , status: "screen-only"},
    { ticker: "GOOGL", group: "AI Megacap", price: "$270.60–271.24 (Nov 25 close, stockanalysis.com/Yahoo ตรงกัน ~$270.6-270.9)", trigger: "$230 stress (base $267.47)", drop: "≈−21.6% (จาก −20.0% Nov 24 close) — ใกล้ base trigger $267.47 มากที่สุดที่เคยบันทึก (~1.2% เหนือ base) แต่ยังไม่หลุด", R: 1, M: 3, G: 2, T: 1, D: 1, blocker: "Exit 2026-09-12 ด้วย Thesis Invalidation (capex >$100B/yr) — re-entry ต้องมี thesis ใหม่ + FY27 capex guide · AI/Infra lane ยังไม่จัด (blocker นี้คุมอยู่แล้ว ไม่ขึ้นกับระยะ trigger)", fit: "AI selloff" , status: "screen-only"},
    { ticker: "META", group: "AI Megacap", price: "$577.01–602.00 (Nov 25, แหล่งต่างกันมาก — ใช้ stockanalysis.com $577.01 ระหว่างตลาดเปิด)", trigger: "$501 stress (base ผ่านแล้ว)", drop: "≈−25.9% ถึง −23.0% (จาก −17.7% Nov 24 close, ไกลขึ้น)", R: 1, M: 3, G: 2, T: 2, D: 1, blocker: "Capex/Rev 43% → น่าจะเข้า AI/Infra lane (MOS ≥25%, T1 ≤4%) · FCF ติดลบ", fit: "AI selloff" , status: "screen-only"},
    { ticker: "RMD",  group: "Quality Compounder", price: "$229.94", trigger: "$161.14 (early-warn $197.74)", drop: "−29.9%", R: 1, M: 3, G: 2, T: 1, D: 2, blocker: "GLP-1 bear thesis · 5Y ROIC ~22% ขอบ 20%", fit: "AI / Recession" , status: "screen-only"},
    { ticker: "BYD",  group: "Pending (learning-queue)", price: "$70.04*", trigger: "Entry $63–70 · Stop $56", drop: "≈0–10%", R: 2, M: 1, G: 2, T: 3, D: 3, blocker: "Moat ยังไม่ยืนยัน (E1 ❓) · D 0.87×/1.06× ขึ้นกับ FCF basis · leverage → แพ้ใน credit event", fit: "AI / Fed shock (ไม่ใช่ war/credit)" , status: "screen-only"},
    { ticker: "AMZN", group: "AI Megacap (Value gate)", price: "$243.66 (Nov 25 close, stockanalysis.com)", trigger: "$171.25 (zone $161–171)", drop: "≈−49.1% (จาก −47.3% Nov 24 close, ไกลขึ้นเล็กน้อย)", R: 2, M: 3, G: 1, T: 0, D: 1, blocker: "Conviction ล่าสุด 5.67 vs gate 7.0 · v3.5 re-analysis ปิดแล้ว (AVOID/NO BUY, commit 591fa6d) — ไม่เกี่ยวกับ crash playbook ranking", fit: "AI selloff" , status: "screen-only"},
    { ticker: "MSFT", group: "AI Megacap (Value gate)", price: "$487.86 (Nov 25 close, stockanalysis.com; barchart ~$489.3 ใกล้เคียง)", trigger: "$383 proxy (stress $300)", drop: "≈−30.6% (จาก −29.5% Nov 24 close, ไกลขึ้นเล็กน้อย)",   R: 1, M: 3, G: 2, T: 1, D: 1, blocker: "ไม่มี team Blended FV — proxy 0.85× screen DCF · rev +17.9% <20% → Growth gate ปิด", fit: "AI selloff" , status: "screen-only"},
    { ticker: "ROL",  group: "Quality Compounder", price: "$34.66",  trigger: "$18.59 (early-warn $23.52)", drop: "−46.4%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "Q2 miss + law-firm investigation (E3 overhang)", fit: "Recession-defensive" , status: "screen-only"},
    { ticker: "KNSL", group: "Quality Compounder", price: "$365.71", trigger: "$182.70 (early-warn $213.63)", drop: "−50.0%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "E&S cycle softening · RI model simplified", fit: "Fed shock (float ได้ประโยชน์)" , status: "screen-only"},
    { ticker: "ITW",  group: "Quality Compounder", price: "$278.55", trigger: "$138.20 (early-warn $175.30)", drop: "−50.4%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "โตช้า 3.6–4.9%", fit: "Fed shock (duration สั้น)" , status: "screen-only"},
    { ticker: "MNST", group: "Quality Compounder", price: "$47.34",  trigger: "$24.23 (early-warn $30.75)", drop: "−48.8%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "EV/Rev 95th pctile", fit: "Credit event (net cash $3.4B)" , status: "screen-only"},
    { ticker: "GWW",  group: "Quality Compounder", price: "$1,359.17", trigger: "$626.17 (early-warn $768.53)", drop: "−53.9%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "EV/Rev 95th pctile", fit: "Crash only" , status: "screen-only"},
    { ticker: "FAST", group: "Quality Compounder", price: "$51.91",  trigger: "$23.87 (early-warn $29.98)", drop: "−54.0%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "EV/Rev 95th pctile", fit: "Crash only" , status: "screen-only"},
    { ticker: "SHW",  group: "Quality Compounder", price: "$332.61", trigger: "$141.60 (early-warn $181.59)", drop: "−57.4%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "Net debt $11.5B → แพ้ใน credit event", fit: "Crash only" , status: "screen-only"},
    { ticker: "MSI",  group: "Quality Compounder", price: "$491.53", trigger: "$202.82 (early-warn $265.31)", drop: "−58.7%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "ROIC ลงเหลือ 22% (M&A)", fit: "War (public-safety demand)" , status: "screen-only"},
    { ticker: "RACE", group: "Quality Compounder", price: "$395.99", trigger: "$155.23 (early-warn $192.21)", drop: "−60.8%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "20-F ไม่มี TTM · captive-finance debt", fit: "Crash only" , status: "screen-only"},
    { ticker: "CTAS", group: "Quality Compounder", price: "$219.82", trigger: "$79.52 (early-warn $98.78)", drop: "−63.8%", R: 1, M: 3, G: 2, T: 0, D: 3, blocker: "Implied k 3.3× · long-duration → แพ้ Fed shock", fit: "Crash only" , status: "screen-only"},
    { ticker: "TT",   group: "Quality Compounder", price: "$410.00", trigger: "$213.20 (early-warn $260.26)", drop: "−48.0%", R: 1, M: 3, G: 2, T: 0, D: 2, blocker: "บางส่วนผูก DC cooling (AI capex)", fit: "Crash only" , status: "screen-only"},
    { ticker: "IDXX", group: "Quality Compounder", price: "$551.21", trigger: "$185.74 (early-warn $215.63)", drop: "−66.3%", R: 1, M: 3, G: 2, T: 0, D: 2, blocker: "WACC 10.6% (β 1.54) · long-duration", fit: "Crash only" , status: "screen-only"},
    { ticker: "WST",  group: "Quality Compounder", price: "$412.62", trigger: "$116.12 (early-warn $138.05)", drop: "−71.9%", R: 1, M: 3, G: 2, T: 0, D: 2, blocker: "ROIC 35→18% ขาลง · P/FV 3.0×", fit: "Crash only" , status: "screen-only"},
    { ticker: "NVDA", group: "AI Megacap", price: "$204.64", trigger: "ยังไม่มี — ต้องรัน VS2 แบบ Cyclical (mid-cycle) ก่อน", drop: "n/a",   R: 0, M: 3, G: 0, T: 0, D: 1, blocker: "Screen 'ผ่าน' ด้วยเหตุผลผิด (hypergrowth extrapolation) · team FV $149 (2026-05-16) เก่า 5 เดือน", fit: "AI selloff (หลัง re-classify)", status: "screen-only" },
    { ticker: "ALLY", group: "OPEN POSITION — D5 1% (2026-12-10, ACT-0040)", price: "$45.51 (Blended FV) vs ราคาเข้า $36.90", trigger: "เข้าแล้ว — ดู portfolio.js", drop: "n/a — MOS +18.9% ที่ราคาเข้า", R: 3, M: 2, G: 2, T: 3, D: 3, blocker: "D5 1% deployed แล้ว — เติมเป็น Half tier เต็ม (หรือ D1 3%) ได้เมื่อ Atlas ประกาศ RISK-ON หรือ Crash Playbook Tier 1 (−10%) fire จริง (ปัจจุบัน S&P −7.48% ยังไม่ถึง)", fit: "D1/D6 top-3 candidate — Morgan CONDITIONAL PASS รอบ 3 + 1.7 Blind PASS (−4.79%)", status: "OPEN (regime-exception, REGIME-EXCEPTION-STARTER)" },
    { ticker: "DECK", group: "Full VS2 (2026-12-19, Morgan PASS 2026-12-31)", price: "$73.45 (30 ธ.ค. 2026)", trigger: "Blended FV $100.94, เข้าได้ที่ ≤ $85.80 (Emma $111.12 / Quinn $99.15 / Bear $89.14)", drop: "n/a", R: 2, M: 2, G: 2, T: 1, D: 2, blocker: "รอ 2 เหตุการณ์ที่ยังไม่รู้ผล: งบ Q3 FY27 (27–28 ม.ค. 2027) และคำตัดสินภาษีเวียดนามของ USTR (ไม่เกิน 11 มี.ค. 2027)", fit: "Half tier (6.17) ผ่าน MOS แล้ว นับเข้า top-3 ได้เมื่อ 2 เหตุการณ์คลี่คลาย", status: "รอเหตุการณ์" },
    { ticker: "LVS",  group: "Full VS2 (2026-09-20)", price: "$39.50 ตอนวิเคราะห์", trigger: "entry $38.00–$41.00, Blended FV $47.58", drop: "n/a", R: 2, M: 1, G: 2, T: 1, D: 2, blocker: "รายงานอายุ >60 วัน (2026-09-20) + มีงบ Q ใหม่ตั้งแต่นั้น — ต้อง full VS2 ใหม่ · conviction เดิมไม่ผ่าน gate (0% ตอนนั้น)", fit: "D1 candidate หลังงานด่วน D5-D6 เขียนกฎจริง", status: "ต้อง re-verify" },
  ],
  priorityNote: "* MMS/NBIX/BYD ราคา Oct 16 (เก่ากว่า 7 วัน) — ต้อง re-verify ≥2 sources ก่อนใช้ตาม Scout→Analysis SLA. ราคาอื่นที่เหลือ Oct 30 close. ห้ามซื้อที่ trigger โดยตรง: ชื่อที่แตะ early-warning → Charlie ส่ง full VS2 pipeline ตามลำดับคะแนน (ต้นทุน ~200–255K token/ชื่อ จึงต้องเรียงลำดับ) **งานด่วน CIO 2026-11-24 — re-check ด้วยราคาปัจจุบัน (2026-11-24/25):** เช็ค 6 ชื่อ non-learning-queue ที่ปราศจาก hard blocker (AMZN/MSFT/GOOGL/META/PAYX/ORLY) — **ผลคือทุกตัวห่างจาก trigger มากขึ้น ไม่ใช่ใกล้ขึ้น** เพราะตลาดรีบาวด์แรง (S&P +4.73%/+6.51% วันที่ 23 พ.ย. จาก Jensen Huang reinstated) หลังแตะ Tier 3 ช่วงสั้นๆ (VIX 35.89, 20 พ.ย.) — AMZN ไกลขึ้นมากสุด (−28.7%→−48.0%), PAYX/ORLY ไกลขึ้นชัด (−29.7%→−46.5%, −32.3%→−59.3%), GOOGL/META/MSFT ใกล้เคียงเดิม. **ไม่มีชื่อไหนควร dispatch full pipeline ใหม่ตอนนี้** — momentum วิ่งผิดทาง (ตลาดฟื้นเร็วกว่าที่จะรอ trigger). แนะนำ: ปิด AMZN v3.5 re-analysis ที่ค้างอยู่แล้ว (ACT-0004, Charlie blend เสร็จแค่ขั้นเดียว) แทนการเริ่มชื่อใหม่ — คุ้มกว่าในแง่ token เพราะ Bear/Emma/Quinn เสร็จไปแล้ว ไม่ใช่เริ่มจาก 0. MMS/NBIX/BYD (คะแนนสูงสุด 11-12) เป็น learning-queue — ติด blocker ด้าน data/classification ไม่ใช่ราคา จึงไม่ใช่ target ของงานด่วนนี้ **re-check รอบ 2 (CIO 2026-11-25, 'ตลาดร่วงต่อ') — ราคาปิดล่าสุดจริง Nov 24 close (ยืนยัน ≥2 sources ต่อตัว, Nov 25 session ยังไม่ปิด ณ เวลาเช็ค):** AMZN $252.29 / MSFT $496.13 / GOOGL $276.08 / META $589.82 / PAYX $115.08 / ORLY $95.43 — เทียบกับ Nov 24 intraday ที่เช็ครอบก่อน การเปลี่ยนแปลงราคาทั้งหมด <1.1% (noise ระดับวัน) **ไม่มีตัวไหนแตะ early-warning** (ทุกตัวยังห่าง early-warning ≥14.6%, ห่าง trigger หลัก ≥17.7%) ORLY/GOOGL ไกลขึ้นนิดเดียว, PAYX/MSFT/META/AMZN ใกล้ขึ้นนิดเดียว — ทั้งหมดอยู่ในช่วง noise ไม่ใช่ trend มีนัยสำคัญ. Nov 25 premarket เห็น VIX futures-implied ขึ้นเป็น 28.24 (+6.08%) และ Nasdaq futures −1.31% ซึ่งบอกว่าแรงขายกลับมา แต่ยังไม่มี close ยืนยัน — **ยังไม่ dispatch pipeline ใหม่ตอนนี้ (non-blocker เหมือนรอบก่อน)**; ถ้า Nov 25 ปิดลงแรงจริงต้อง re-check รอบถัดไปด้วยราคาปิด Nov 25 **re-check รอบ 3 (Hermes autopilot 2026-11-26, ราคาปิด Nov 25 จริง):** AMZN $243.66 / MSFT $487.86 / GOOGL $270.60–271.24 (แหล่งไม่ตรงกานเล็กน้อย) / META $577.01–602.00 (แหล่งต่างกี้มาก เพราะบาง feed ยังเป็น intraday ตอนดึง) / PAYX $118.84 / ORLY $94.67–97.31 — **ไม่มีตัวไหนแตะ early-warning** AMZN/MSFT/PAYX/ORLY ไกลขึ้นจาก Nov 24 (ตลาดรีบาวด์ต่อ) ยกเว้น **GOOGL เข้าใกล้ base trigger $267.47 มากที่สุดที่เคยบันทึก (~1.2% เหนือ base)** และ META ไกลขึ้นแต่ข้อมูลแหล่งต่างกานมากจนไม่ชัวร์ทิศทาง — ทั้งสองยังไม่หลุด trigger และ GOOGL มี hard blocker (Thesis Invalidation exit 2026-09-12) คุมอยู่แล้วไม่ขึ้นกับระยะ trigger จึง**ยังไม่ dispatch full pipeline ใหม่** งานด่วนนี้ปิดแล้ว ถ้า CIO ต้องการเช็กซ้ำให้สั่งใหม่เป็นงานด่วนรอบถัดไป",

  // ── D. Scenarios (AI vs non-AI) ───────────────────────────────
  scenarios: [
    {
      name: "AI-capex unwind (baseline ของ watchlist เดิม)",
      health: "WATCH",
      signals: "Hyperscaler หั่น capex guide · NVDA guide miss · AI-lab funding/IPO ล้ม · Nasdaq แย่กว่า S&P ≥5pp ใน 1 เดือน",
      hits: "AI megacaps + AI-power/E&C trade (VST/PWR/MTZ ฯลฯ) — software ในพอร์ตเคย decouple (Oct 22, Oct 30)",
      response: "ใช้ Priority Ranking ตามเดิม · AI megacap ทีละชื่อ ไม่เกิน factor cap · contagion victim ต้องผ่าน A–E ใหม่ (Part B พบว่า non-AI utilities ลงไม่ถึง 20% — contagion ไม่ได้เกิดจริง)",
    },
    {
      name: "Fed hawkish shock",
      health: "FIRING",
      signals: "10Y UST ปิด > 5.00% ติดกัน 10 trading days หรือปิด > 5.25% วันใดก็ได้ (ตอนนี้ 4.93–5.00%) · Fed funds futures price hike ≥2 ครั้งใน 12M · 2Y ขึ้นเร็วกว่า 10Y (curve flatten เข้า 0)",
      hits: "ทุก FV ลดลงพร้อมราคา (Rf เป็น input WACC) — long-duration/high P-FV โดนหนักสุด: IDXX, WST, CTAS, GWW, FAST และ software ในพอร์ต",
      response: "ห้ามใช้ trigger เดิม — Atlas รัน Macro Scenario Stress Test #1/#5 แล้ว re-compute trigger ด้วย Rf ใหม่ก่อน (−1pp WACC = FV +15–45% ทิศกลับกันก็จริง) · เลื่อน priority ไปชื่อ duration สั้น/เงินสดแรง: MMS, ITW, BYD, KNSL (float ได้ดอกเบี้ยสูงขึ้น) · cash yield ของพอร์ตเพิ่มตาม Cash Yield Rule = รอได้ถูกลง",
    },
    {
      name: "War / geopolitical escalation",
      health: "FIRING",
      signals: "น้ำมัน > $110 ยืน ≥5 วัน (Oct 23 แตะ >$100 จาก US-Iran) · VIX กระโดด > 30 ใน ≤3 วันโดย HY ยัง < 450bps · shipping/insurance spike",
      hits: "Consumer discretionary + ต้นทุนพลังงาน/ขนส่ง: RACE, BYD, ORLY (บางส่วน), airlines · ไม่ใช่ AI-megacap เป็นหลัก",
      response: "Shock ที่ credit ไม่ตาม = Tier ตาม VIX แต่รอ Atlas re-call ก่อน (VIX spike อาจหลุด majority สั้นๆ) · priority: ชื่อที่รายได้ไม่ผูกพลังงาน/การเดินทาง (PAYX, MSI, NBIX, MMS) · ไม่ใช้ข่าวสงครามเป็น catalyst ซื้อชื่อ defense/energy นอก pipeline",
    },
    {
      name: "Credit event (non-AI)",
      health: "FIRING",
      signals: "HY spread > 500bps และขยายต่อเนื่อง 2 สัปดาห์ (> 600 = RISK-OFF) · private credit/BDC redemption gate · regional bank stress · leveraged-loan default ข่าวใหญ่",
      hits: "บริษัทหนี้สูง/refinance ใกล้: BYD, SHW (net debt $11.5B), utilities ที่ leverage สูง · financials",
      response: "B-Zero มาก่อน: priority ชื่อ net cash / ND/EBITDA ต่ำ (MNST, NBIX, IDXX, PAYX) · ตัด BYD/SHW ออกจากลำดับจนกว่า spread กลับ < 400 · regime มักเป็น RISK-OFF เร็ว → โหมดเตรียมตาม Tier 3",
    },
  ],

  // ── Guardrails (สิ่งที่ playbook นี้ไม่ทำ) ─────────────────────
  guardrails: [
    "ไม่แก้ Return-side rule ใด (MOS 15%/Growth reverse-DCF 1.2×, conviction 6.5/7.0, 40/30/30, position 8–10%) — trigger/ranking เป็น screen-level ใช้จัดลำดับงานเท่านั้น",
    "ทุก BUY ต้องผ่าน: Atlas regime record ใหม่ → full VS2 pipeline → Morgan QA PASS → VS2 1.7 Blind Re-derivation (trigger ก) → Max execute",
    "Tranche add (T2/T3) และ BUY นอก pipeline ต้องผ่าน Max Consultation Rule (Max × Charlie) ก่อน — BUY จาก fresh pipeline นับว่า consult แล้ว",
    "Add position เดิมระหว่าง TC: CLAUDE.md เขียน 'รักษา positions ที่มีอยู่ได้' ไม่ได้ระบุ add ชัด → ครั้งแรกที่จะใช้ต้อง Max×Charlie consult + flag CIO · RISK-OFF: ไม่ add",
    "Stop loss −20% / drawdown halt −35% / thesis invalidation exit ทำงานตามปกติระหว่าง crash — ไม่เลื่อนเพราะ 'ราคาถูกลง'",
  ],
  openDecision: null,
  resolvedDecisions: [
    {
      id: "D1",
      date: "2026-11-24",
      question: "Tier 3 แปลว่า 'ซื้อตอนฟื้น' เพราะ TC/RISK-OFF ห้าม open ใหม่ — (ก) คงเดิม หรือ (ข) เปิด T1 ได้เฉพาะ priority top-3 ที่ Morgan PASS แล้ว",
      decision: "(ข) — เปิด T1 (3%) ได้เฉพาะหุ้น priority top-3 ที่ Morgan PASS แล้ว และอยู่ conviction tier Full/Half เท่านั้น (Starter tier ยังคง 1% ตาม Option B ไม่ใช้ช่องนี้) ขนาด 3% คงที่ทั้งช่วง TC และ RISK-OFF (ตัวคูณ regime ให้ 2% ต่ำกว่าขั้นต่ำ จึงปัดขึ้นเป็น 3%) ไม่ต่ำกว่า cash floor ของ regime ขั้นตอนอื่นของ BUY ไม่เปลี่ยนและยังต้องผ่าน VS2 1.7 Blind Re-derivation ก่อน Max execute เสมอ ไม่ข้ามขั้นตอนนี้ (Atlas regime record ใหม่ → VS2 pipeline → Morgan PASS → 1.7 blind → Max execute รวม MOS gate + Binary Catalyst Guard)",
      monitoringTag: "REGIME-EXCEPTION-T1",
      note: "แยกจาก Starter tier exception (Option B, REGIME-EXCEPTION-STARTER) และ D5 โดยสิ้นเชิง ไม่รวม/ไม่ทับกัน — ใช้ได้เฉพาะ conviction tier Full/Half เท่านั้น (Starter ยังคง 1% ตาม Option B) ยังต้องผ่าน 1.7 Blind Re-derivation ก่อน Max execute เสมอ ไม่ข้ามขั้นตอนนี้ — flag `regime-exception position` ใน positions.md/portfolio.js เหมือน Option B ด้วย ดู CLAUDE.md § Deployment Rules ข้อ 1 (RULE-ID: DEPLOY-1-REGIME-TIER)",
    },
    {
      id: "D6",
      date: "2026-12-02",
      question: "นิยาม 'priority top-3' ของ D1 คือตามคะแนน crash playbook ดิบ หรือตัดเอาเฉพาะที่ผ่าน Morgan PASS + MOS gate + conviction tier Full/Half ก่อนนับ 3 อันดับ",
      decision: "(ข) — นับเฉพาะหุ้นที่ Morgan PASS แล้ว และ MOS ผ่าน gate ของ bucket/lane แล้ว และ conviction อยู่ tier Full หรือ Half แล้วเรียงตามคะแนน crash playbook เดิม ตัดเอา 3 อันดับแรกที่ผ่านครบเงื่อนไขนี้ (ไม่ใช่ top-3 ตามคะแนนดิบที่ยังไม่ผ่าน Morgan) ตัวที่คะแนนสูงแต่ยังไม่วิเคราะห์เต็ม (เช่น learning-queue) ไม่นับเข้า top-3 จนกว่าจะผ่าน Morgan PASS จริง",
      monitoringTag: "REGIME-EXCEPTION-T1",
      note: "ใช้ร่วมกับ D1 เป็นนิยามเดียวกัน ไม่ใช่ข้อยกเว้นแยก — ดู CLAUDE.md § Deployment Rules ข้อ 1 ย่อหน้า D1 (RULE-ID: DEPLOY-1-REGIME-TIER)",
    },
    {
      id: "D5",
      date: "2026-12-02",
      question: "ตลาดร่วงหนัก 16–20 พ.ย. แต่ไม่ได้ซื้ออะไรเลย เพราะหุ้น conviction tier Full/Half ที่ผ่าน MOS gate แล้วแต่ไม่ติด priority top-3 ของ D1 ยังถูก regime gate ห้ามเปิดทั้งหมด — (ก) คงเดิม หรือ (ข) เปิดได้ 1% คงที่แบบเดียวกับ Starter",
      decision: "(ข) — ช่วง TC/RISK-OFF หุ้น conviction tier Full หรือ Half ที่ผ่าน MOS gate ของ bucket (หรือของ lane) + Binary Catalyst Guard เปิดได้ 1% คงที่แบบเดียวกับ Starter (ไม่ใช่ขนาดเต็มของ tier ตัวเอง) ตัวอย่าง: ALLY MOS +20.2% conviction 6.00 (Half tier) วันที่ 21 พ.ย. 2026 เปิดได้ 1% ได้เลยภายใต้กฎนี้ (ก่อนหน้านี้ถูกห้ามเปิดทั้งหมดเพราะไม่เข้า D1 และไม่ใช่ Starter) เพิ่มเป็นขนาดของ tier ได้เมื่อ regime = RISK-ON เท่านั้น ยกเว้นจากขั้นต่ำ 3% ของ Deployment Rules ข้อ 5 เหมือน Starter ขั้นตอน BUY อื่นคงเดิม (Morgan PASS · 1.7 blind · cash floor ของ regime)",
      monitoringTag: "REGIME-EXCEPTION-STARTER",
      note: "แยกจาก Starter tier exception (Option B) และ D1 โดยสิ้นเชิง ไม่รวม/ไม่ทับกัน — ตัวที่เข้าทั้งช่อง 1% (D5) และ D1 (T1 3%) ใช้ D1 (3%) ไม่บวกกัน ตัวที่เปิด 1% ไปแล้วภายใต้ D5 ต่อมาเข้าเกณฑ์ D1 เพิ่มได้จนรวม 3% — flag `regime-exception position` (`regimeException: true`) + tag `REGIME-EXCEPTION-STARTER` ใน deployment_log (ใช้ tag เดียวกับ Starter เพราะขนาดเท่ากันและเหตุผลเดียวกัน) ดู CLAUDE.md § Deployment Rules ข้อ 1 (RULE-ID: DEPLOY-1-REGIME-TIER)",
    },
  ],
};
