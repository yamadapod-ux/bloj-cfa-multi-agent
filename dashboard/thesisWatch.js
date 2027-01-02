// ─── THESIS WATCH DATA ───────────────────────────────────
// Managed by Max/Charlie · Thesis health-check for OPEN positions
// อัปเดตแบบ ad-hoc เมื่อมี portfolio review หรือ CIO ขอทบทวน thesis — ไม่ใช่ scheduled job
// อ้างอิง Bear Flip Triggers / Thesis Invalidation จาก reports/ ต้นฉบับของแต่ละ ticker
// currentPrice / MOS / Conviction / Return ดึงสดจาก PORTFOLIO.positions ตอน render — ไม่ duplicate ตัวเลขไว้ที่นี่ (Single Source of Truth)

const THESIS_WATCH_LAST_UPDATED = "2027-01-02"; // 2 ม.ค.: ADSK ตีมูลค่าใหม่แล้วขายหมด (เอาออก) · 1 ม.ค.: ขาย REGN หมดแล้ว (เอาออก) · CRM เหลือ 2 หุ้น + ผลคำนวณปิดตา · เพิ่ม ALLY ที่ตกหล่น · 31 ธ.ค.: ทบทวน REGN + NOW + CRM ด้วยข้อมูลสด

const THESIS_WATCH = [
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
    verdict: "ขายแล้ว 1 จาก 3 หุ้น ที่ $152.53 (1 ม.ค. 2027) ถือต่อ 2 หุ้น · มูลค่ารวม $153.77 เท่ากับราคา $152.95 · ความมั่นใจเฉลี่ย 5.17/10 · หลักฐานก้ำกึ่ง: ราคา ≥$153.77 หรือคิดลดสิ้นปีได้ขายหมด หนี้ไม่นับค่าเช่าได้ถือ · การคำนวณซ้ำแบบปิดตา (VS2 1.7) รันแล้ว 1 ม.ค. 2027: ฐาน DCF ของ blind $219.9 สูงกว่า Emma 30.8% (ไม่ผ่าน ±10% · ต่างหลักที่วิธีคิดเงินลงทุน) ข้อเสนอไม่เปลี่ยน",
    nextCatalyst: "งบ Q4 FY27 ปลาย ก.พ. 2027 (ยังไม่ยืนยันวันจากบริษัท)",
    lastReviewDate: "2027-01-01",
  },
  {
    ticker: "ALLY",
    healthStatus: "INTACT",
    reportFile: "reports/ALLY_2026-11-21.md",
    bearFlipTriggers: [
      { trigger: "หนี้เสียสินเชื่อรถ (retail auto NCO) >2.2% 2 ไตรมาสติด", status: "NOT_FIRED", note: "Q3 2026 = 1.89%" },
      { trigger: "เงินกองทุน CET1 ต่ำกว่า 9% จนหยุดซื้อหุ้นคืน", status: "NOT_FIRED", note: "Q3 2026 = 10.2%" },
    ],
    thesisInvalidation: [
      { criteria: "ROE ต่ำกว่า 7.8% ต่อเนื่องถึง Q4 2027", status: "NOT_MET", note: "ROE 12 เดือนล่าสุด 9.90% (ณ 21 พ.ย. 2026)" },
    ],
    verdict: "ซื้อ 1% ของพอร์ตเมื่อ 10 ธ.ค. 2026 ที่ $36.90 หลังผลประชุม Fed ผ่านเกณฑ์ที่ Bear ตั้งไว้ครบ 4 ข้อ · มูลค่ารวม $45.51 · ตัวเลขในรายการนี้มาจากงบ Q3 2026 จะเช็คใหม่ทั้งหมดหลังงบ Q4",
    nextCatalyst: "งบ Q4 2026 วันที่ 22 ม.ค. 2027 แล้วทีมประเมินมูลค่าใหม่ 23 ม.ค.",
    lastReviewDate: "2026-12-10",
  },
];
