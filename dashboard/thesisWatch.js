// ─── THESIS WATCH DATA ───────────────────────────────────
// Managed by Max/Charlie · Thesis health-check for OPEN positions
// อัปเดตแบบ ad-hoc เมื่อมี portfolio review หรือ CIO ขอทบทวน thesis — ไม่ใช่ scheduled job
// อ้างอิง Bear Flip Triggers / Thesis Invalidation จาก reports/ ต้นฉบับของแต่ละ ticker
// currentPrice / MOS / Conviction / Return ดึงสดจาก PORTFOLIO.positions ตอน render — ไม่ duplicate ตัวเลขไว้ที่นี่ (Single Source of Truth)

const THESIS_WATCH_LAST_UPDATED = "2027-01-01"; // 1 ม.ค.: ผลคำนวณปิดตาของ CRM · 31 ธ.ค.: ทบทวน REGN + NOW + CRM ด้วยข้อมูลสด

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
    ticker: "CRM",
    healthStatus: "WATCH",
    reportFile: "reports/CRM_2026-05-29.md",
    bearFlipTriggers: [
      { trigger: "Revenue growth <8% YoY 2 ไตรมาสติด", status: "NOT_FIRED", note: "Q3 FY27 +13.4% YoY (ไม่รวม Informatica ≈+8.8% และยังรวมดีลเล็กอื่นที่ปิดในปีนี้)" },
      { trigger: "cRPO YoY <10% (นับแบบ nominal)", status: "WATCH", note: "Q3 +14% · บริษัท guide Q4 ≈+9% ถ้าออกตามนั้นจะติดเมื่อประกาศงบ (ปลาย ก.พ. 2027)" },
      { trigger: "ROIC ต่ำกว่า WACC", status: "NOT_FIRED", note: "ROIC 10.9% vs WACC 9.71% ส่วนต่างบาง" },
      { trigger: "Net debt/EBITDA >2.5x (รวม lease)", status: "FIRED", note: "2.67x (ใช้ D&A ตามงบกระแสเงินสด 2.54x · ไม่รวม lease 2.44x) เกินเส้นแบบบาง" },
      { trigger: "Beta ≥1.35-1.40 โดยไม่ลดหนี้", status: "NOT_FIRED", note: "beta 5 ปี 1.27" },
    ],
    thesisInvalidation: [
      { criteria: "Revenue YoY ติดลบ", status: "NOT_MET" },
      { criteria: "FCF หลุดต่ำกว่า $8B", status: "NOT_MET", note: "FCF TTM $14.4B" },
      { criteria: "Cost of debt ยืนยัน >6.35% พร้อม beta ≥1.40", status: "NOT_MET", note: "Kd 6.21% เป็นค่าสมมติ ยังไม่ verify" },
    ],
    verdict: "ทีมเสนอลด 1 จาก 3 หุ้น รอ CIO ตัดสิน · มูลค่ารวม $153.77 เท่ากับราคา $152.95 · ความมั่นใจเฉลี่ย 5.17/10 · หลักฐานก้ำกึ่ง: ราคา ≥$153.77 หรือคิดลดสิ้นปีได้ขายหมด หนี้ไม่นับค่าเช่าได้ถือ · การคำนวณซ้ำแบบปิดตา (VS2 1.7) รันแล้ว 1 ม.ค. 2027: ฐาน DCF ของ blind $219.9 สูงกว่า Emma 30.8% (ไม่ผ่าน ±10% · ต่างหลักที่วิธีคิดเงินลงทุน) ข้อเสนอไม่เปลี่ยน รอ CIO",
    nextCatalyst: "CIO ตัดสิน (ACT-0463) · งบ Q4 FY27 ปลาย ก.พ. 2027 (ยังไม่ยืนยันวันจากบริษัท)",
    lastReviewDate: "2027-01-01",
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
