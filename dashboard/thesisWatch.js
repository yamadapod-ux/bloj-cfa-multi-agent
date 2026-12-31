// ─── THESIS WATCH DATA ───────────────────────────────────
// Managed by Max/Charlie · Thesis health-check for OPEN positions
// อัปเดตแบบ ad-hoc เมื่อมี portfolio review หรือ CIO ขอทบทวน thesis — ไม่ใช่ scheduled job
// อ้างอิง Bear Flip Triggers / Thesis Invalidation จาก reports/ ต้นฉบับของแต่ละ ticker
// currentPrice / MOS / Conviction / Return ดึงสดจาก PORTFOLIO.positions ตอน render — ไม่ duplicate ตัวเลขไว้ที่นี่ (Single Source of Truth)

const THESIS_WATCH_LAST_UPDATED = "2026-12-31"; // ทบทวน REGN ด้วยข้อมูลสด (แก้วันที่ Medicare negotiation + ผล fianlimab เฟส 3)

const THESIS_WATCH = [
  {
    ticker: "REGN",
    healthStatus: "WATCH",
    reportFile: "reports/REGN_2026-06-03.md",
    bearFlipTriggers: [
      { trigger: "Medicare เลือก Dupixent เข้ารายการต่อรองราคายา (IRA)", status: "NOT_FIRED", note: "แก้ข้อเท็จจริง 31 ธ.ค. 2026: ยาชีววัตถุต้องได้ใบอนุญาตครบ 11 ปี ณ วันประกาศรายชื่อ (KFF) · Dupixent ได้ใบอนุญาต 28 มี.ค. 2017 (openFDA BLA761055) จึงเข้ารายชื่อได้เร็วสุดรอบที่ประกาศภายใน 1 ก.พ. 2029 และราคาใหม่มีผลปี 2031 → ไม่ใช่ความเสี่ยงระยะสั้นอย่างที่เคยจดไว้" },
      { trigger: "Eylea revenue ลดลง >50% YoY 2 ไตรมาส", status: "NOT_FIRED", note: "Q3 2026 ในสหรัฐ: EYLEA เดิม −41% แต่ EYLEA HD +62% ทำให้ทั้งกลุ่ม −1% (SEC 8-K 30 ต.ค. 2026)" },
      { trigger: "Dupixent COPD penetration <5% ที่ 6 เดือน", status: "NOT_FIRED", note: "ยอดขาย Dupixent ทั่วโลก Q3 ~$6.5B (+35%) · บริษัทไม่เปิดเผยตัวเลขเฉพาะ COPD จึงวัดตรงๆ ไม่ได้" },
      { trigger: "Sanofi ประกาศ strategic review หรือ profit warning", status: "NOT_FIRED", note: "ตรงข้าม: Sanofi ปรับเป้ายอดขายปี 2026 ขึ้นเป็น ~10% (30 ก.ค.) และเปลี่ยน CEO เป็น Belén Garijo แล้ว" },
      { trigger: "Fianlimab และ Linvoseltamab pipeline ล้มเหลวทั้งคู่", status: "WATCH", note: "เกิดแล้วครึ่งเดียว: fianlimab + cemiplimab พลาดเป้าหลัก PFS ในเฟส 3 มะเร็งผิวหนัง (ประกาศ 15 พ.ค. 2026, p = 0.0627) ทีมจดผิดว่าไม่มีรายงานความล้มเหลว · linvoseltamab อนุมัติแล้วและเริ่มขาย ($19M ใน Q3)" },
    ],
    thesisInvalidation: [
      { criteria: "IRA หั่นราคา Dupixent 40%+ พร้อม pipeline หลัก 2 ตัวล้มเหลว", status: "NOT_MET", note: "Dupixent ยังไม่เข้าเกณฑ์ต่อรองราคาก่อนปี 2029" },
      { criteria: "JAK inhibitors ครองส่วนแบ่งตลาด AD 40% ภายในปี 2029", status: "NOT_MET", note: "long-horizon, ยังประเมินไม่ได้ตอนนี้" },
      { criteria: "CEO Schleifer ลาออกโดยไม่มีแผนสืบทอด", status: "NOT_MET", note: "ค้น 31 ธ.ค. ไม่พบข่าวเปลี่ยน CEO" },
    ],
    verdict: "ไม่มี trigger ยิงครบ และความเสี่ยงที่เคยเรียกว่าใหญ่สุด (Medicare เลือก Dupixent) มาจากการจดวันที่ผิด เร็วสุดคือปี 2029 · แต่ MOS −4.4% ที่ $1,038.25 ใช้ตัดสินขายหรือถือไม่ได้ เพราะมูลค่า $994.20 ยังใช้ตัวเลขตัวแทนเก่าของ Quinn กับ Bear ที่หักความเสี่ยง Medicare ไว้ด้วย · Emma แนะนำให้วิเคราะห์เต็มทีมตั้งแต่ 31 ต.ค. (มูลค่าของ Emma ขึ้น 24.7%) และยังไม่ได้ทำ",
    nextCatalyst: "งบ Q4 2026 วันที่ 29 ม.ค. 2027 (CNBC) + วิเคราะห์เต็มทีมที่ค้างอยู่ · CMS ประกาศรายชื่อยารอบใหม่ภายใน 1 ก.พ. 2027 (Dupixent ไม่เข้าเกณฑ์รอบนี้)",
    lastReviewDate: "2026-12-31",
  },
  {
    ticker: "NOW",
    healthStatus: "WATCH",
    reportFile: "reports/NOW_2026-05-11.md",
    bearFlipTriggers: [
      { trigger: "Revenue growth <15% YoY 2 ไตรมาสติด", status: "NOT_FIRED", note: "Subscription revenue ยังโต +23% YoY" },
      { trigger: "IT budget freeze: hyperscaler customer ≥3 รายตัดสัญญาต่อ", status: "NOT_FIRED", note: "ไม่มีข้อมูลยืนยัน" },
      { trigger: "Microsoft Copilot Studio ชนะดีล ITSM ใหญ่แทน NOW", status: "NOT_FIRED" },
      { trigger: "SBC สูงกว่า 18% ของ revenue", status: "NOT_FIRED", note: "ไม่มีข้อมูลชัดเจน" },
      { trigger: "Gross margin หลุดต่ำกว่า 74%", status: "WATCH", note: "⚠️ Gross margin ปัจจุบัน 74.77% — ใกล้ threshold มาก ควรจับตา" },
    ],
    thesisInvalidation: [
      { criteria: "Revenue growth หลุดต่ำกว่า 10%", status: "NOT_MET", note: "ยังโต +23%" },
      { criteria: "Microsoft bundle ITSM ฟรีใน M365 Enterprise", status: "NOT_MET" },
      { criteria: "CEO Bill McDermott ลาออก", status: "NOT_MET", note: "ยังไม่ลาออก แต่เตือนเรื่อง headcount cut เพิ่มอีก ~700 ตำแหน่งก่อนสิ้นปี" },
    ],
    verdict: "ไม่มี Bear Flip ยิง (fundamentals แข็งแกร่ง) — ปัญหาหลักคือ valuation ไม่ใช่ fundamentals: ราคาทะลุ Blended FV $121.45 แล้ว (MOS -2.82%, STRONG SELL territory ครั้งแรกในพอร์ต) DECISION 2026-08-09: HOLD ไม่ trim เพราะ weight เล็ก (2.45%) + FV อาจ stale (ไม่ re-verify มา ~3 เดือน) Gross margin 74.77% ใกล้ threshold 74% ควรจับตาเพิ่ม. **DECISION 2026-11-25 (CIO-ordered stop-loss breach review, portfolio/decisions.md): HOLD ต่อ — stop-loss ($93.00) breach 5 เซสชัน (11-18→11-23) แต่ narrows ชัดจาก -5.80%→-1.42%, 0/4 Thesis Invalidation, 1/5 Bear Flip (gross margin), position de minimis (0.9-1.4% weight) — ไม่คุ้มรัน full pipeline. Mandatory re-trigger: ถ้า stopDist กลับไปต่ำกว่า -5% อีก หรือยัง breach อยู่ตอน quarterly review 2026-12-31 → ต้อง full pipeline + Charlie consult ทันที ไม่มีข้อยกเว้นซ้ำ.**",
    nextCatalyst: "ส่ง Emma/Charlie re-verify Blended FV รอบวิเคราะห์ถัดไป (ค้างมา ~3 เดือนแล้ว) + จับตา gross margin trend + ติดตาม stopDist ตาม re-trigger condition 2026-12-31",
    lastReviewDate: "2026-11-25",
  },
  {
    ticker: "CRM",
    healthStatus: "WATCH",
    reportFile: "reports/CRM_2026-05-29.md",
    bearFlipTriggers: [
      { trigger: "Revenue growth <5% YoY 2 ไตรมาสติด", status: "NOT_FIRED", note: "Q1 FY27 +13% YoY" },
      { trigger: "Agentforce ARR growth หลุดต่ำกว่า 50% YoY", status: "NOT_FIRED", note: "Agentforce ARR +205% YoY" },
      { trigger: "ROIC หลุดต่ำกว่า 5%", status: "WATCH", note: "ROIC ปัจจุบัน 6.3% < WACC — จุดอ่อนที่ทีมเฝ้าระวังอยู่แล้ว แต่ยังไม่ถึง threshold 5%" },
      { trigger: "NRR หลุดต่ำกว่า 100%", status: "NOT_FIRED", note: "ไม่มีข้อมูลยืนยันปัญหา" },
      { trigger: "Microsoft แย่งส่วนแบ่งตลาด CRM ≥3% ภายใน 12 เดือน", status: "NOT_FIRED" },
    ],
    thesisInvalidation: [
      { criteria: "Revenue YoY ติดลบ", status: "NOT_MET" },
      { criteria: "FCF หลุดต่ำกว่า $8B (จาก $14.4B)", status: "NOT_MET", note: "FCF ยังคง $14.4B" },
    ],
    verdict: "⚠️ Emma lightweight re-verify 2026-12-09 พบ FV collapse ใหญ่: ของเดิม $351.75 vs VS2-style re-run ใหม่ราว $178 (conviction 7.5→6.5) — ราคาร่วงจาก $183.38 (ตอน Emma ทำ) เหลือ $159.26 (ปิด 17 ธ.ค.) ด้วย MOS +53.95% บนหน้าเว็บยังมาจาก FV เดือน ก.ย. ห้ามใช้ตัดสินอะไร. Full pipeline escalation (ACT-0030, Atlas Stage 1 เสร็จ 11 ธ.ค.) ค้าง Stage 2 (Emma∥Quinn) มา 4 รอบ cron ติด — เลยกำหนด 11 วัน ณ 19 ธ.ค. กำลังทำต่อให้จบตามงานด่วน 2026-12-15 ข้อ 9",
    nextCatalyst: "Full pipeline (ACT-0030) สรุปผล Emma∥Quinn→Bear→Charlie→Morgan QA — กำลังทำอยู่ (งานด่วน 2026-12-15 ข้อ 9)",
    lastReviewDate: "2026-12-09",
  },
  {
    ticker: "ADSK",
    healthStatus: "WATCH",
    reportFile: "reports/ADSK_2026-06-09.md",
    bearFlipTriggers: [
      { trigger: "Revenue growth <12% YoY 2 ไตรมาสติด", status: "NOT_FIRED", note: "Q3 FY27 +17% YoY (reported), +14% cc — แต่ growth rate ลดจาก ~20%+ เดิม" },
      { trigger: "ARR growth ชะลอต่ำกว่า 10%", status: "NOT_FIRED" },
      { trigger: "คู่แข่ง AI เปิดตัว BIM/CAD ฟรี/ถูก ที่ AEC market >15% adoption", status: "NOT_FIRED" },
      { trigger: "NRR หลุดต่ำกว่า 100%", status: "NOT_FIRED", note: "NRR ยัง top-of-range 100-110% CC" },
      { trigger: "Autodesk เอง: Forma จะมาแทน Revit ระยะยาว (AU 2026) + RPO ชะลอ 20%→2-3% YoY 2 ไตรมาสติด", status: "WATCH", note: "Bear flag ใหม่ 2026-12-01 เป็นความเสี่ยง Structural (moat-erosion) — ส่วนใหญ่ของ RPO slowdown (~75-80%) ยังเป็น Temporary (planned multi-year-discount wind-down) ตาม Bear's Discount Classification" },
    ],
    thesisInvalidation: [
      { criteria: "Subscription churn พุ่ง >5% ต่อปี", status: "NOT_MET" },
      { criteria: "EU Open BIM mandate บังคับย้ายออกจาก DWG format ≥30% ของ revenue base", status: "NOT_MET" },
      { criteria: "AI tool ฟรีคุณภาพสูงถูกใช้เป็น primary workflow โดยบริษัท AEC รายใหญ่", status: "NOT_MET" },
      { criteria: "Scandal ผู้บริหาร / บัญชีผิดปกติ / hostile M&A", status: "NOT_MET" },
    ],
    verdict: "Full pipeline เสร็จ 2026-12-01 (ACT-0024, Morgan QA PASS 8.2/10): Blended FV $216.69 (Emma $215.72×40% + Quinn $242.56×30% + Bear $192.12×30%), MOS −13.97%, conviction เฉลี่ยลด 7.0→5.67/10. 0/5 Bear Flip, 0/5 Thesis Invalidation ยิง — เป็น sizing/valuation correction ไม่ใช่ thesis break. TRIM 50% EXECUTED 2026-12-02 (SOLD 1.2 ของ 2.4sh @ $247.66, realized +24.81%) ตาม Tiered Position Sizing (conviction 5.67 = Growth Half-tier) ไม่ใช่ full-tier เดิม",
    nextCatalyst: "Q4 FY2027 earnings — จับตา RPO trend (ชะลอ temporary หรือ structural ต่อ) และ Forma/Revit transition progress",
    lastReviewDate: "2026-12-02",
  },
];
