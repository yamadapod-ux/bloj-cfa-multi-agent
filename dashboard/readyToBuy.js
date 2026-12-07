// ─── READY-TO-BUY LIST (WP-CR CR-3 summary) ─────────────────────────────
// งานด่วน (Opus 2026-12-07 · CIO สั่ง): การ์ด "Closest to Buy Zone" เดิมอ่านแค่ REPORTS
// rating=BUY ซึ่งไม่มีตัวไหนเป็นตัวที่ซื้อได้จริง (ALLY/DECK/LVS ผ่าน gate แต่ rec ไม่ใช่ "BUY"
// เพราะยังไม่ผ่าน conviction gate เต็ม — การ์ดจึงต้องดึงจากรายชื่อ "พร้อมซื้อทันที" ของ
// portfolio/buy_list.md (WP-CR CR-3) โดยตรงด้วย ไม่ใช่แค่กรอง REPORTS.recommendation
//
// ไฟล์นี้เป็น "ฉบับย่อที่ generate ขึ้นเพื่อแสดงผล" ของ portfolio/buy_list.md § พร้อมซื้อทันที
// (ตาราง markdown ไม่ใช่โครงสร้างข้อมูลที่ parse ในเบราว์เซอร์ได้ปลอดภัย — ตาม WP-DB2 rlDisplayPrice
// comment เดิม) — ไม่ใช่ raw data แก้มือ ไม่ต้องตาม Dashboard Write Safety ของ data.js/portfolio.js
// (คนละไฟล์ คนละ array) แต่ควรแก้คู่กับ buy_list.md เสมอเมื่อ section นั้นเปลี่ยน
// ที่มา: portfolio/buy_list.md § 🟢 พร้อมซื้อทันที (WP-CR CR-3, เพิ่ม 2026-12-02)
const READY_TO_BUY_LAST_UPDATED = "2026-12-02";
const READY_TO_BUY = [
  {
    ticker: "ALLY",
    bucket: "Value",
    convictionTier: "Half", // gate >=7.0 Full / 6.0-6.9 Half
    conviction: 6.00,
    entryPriceMax: 38.68, // ขอบบน entry zone, MOS >=15% บน Blended FV $45.51
    blendedFV: 45.51,
    approvedDate: "2026-12-02",
    expiryDate: "2027-01-01",
    expiryNote: "+30 วัน หรือเมื่อมีงบ Q4-26 ใหม่ (คาด ม.ค. 2027) หรือ Bear Flip Trigger ยิง แล้วแต่อะไรถึงก่อน",
    morganStatus: "CONDITIONAL PASS รอบ 3 (2026-12-02)",
    blindStatus: "PASS — Blind RI FV $45.12 vs Emma RI FV $47.39 = -4.79% (เกณฑ์ <=10%)",
    binaryCatalyst: "Retail NCO >2.2% สองไตรมาสติด / CET1 <9% — ยังไม่ resolve แต่ไม่ใช่ unresolved binary event ที่กำลังจะเกิด จึงไม่ติด Binary Catalyst Guard",
    sourceReport: "reports/ALLY_2026-11-21.md",
    morganReportFile: "agent_notes/morgan/2026-12-02_ALLY_qa.md",
  },
];
