# REGN — ตรวจ blind prompt ก่อนรัน (VS2 1.7) — 2027-01-01

**Verdict: PASS** — ไม่พบรายการต้องห้าม มีข้อแนะนำให้แก้ก่อนรัน (ไม่บล็อก)

**ไม่พบ:** WACC/cost of equity ของทีม, peer list, ค่า pre-registered (TGR, RONIC, ช่วง 10 ปี, คิดลดกลางปี, bridge, ปี LOE), ป้ายประเภทธุรกิจ (ตาราง beta ให้หลายอุตสาหกรรมโดยไม่เลือก), เนื้อหารายงานเก่า, Street PT/consensus, FV หรือ PoS ของทีม

**ตัวเลขตรง package (ตรวจเกิน 10 จุด):** ราคา 1,026.73 · 10Y 5.07% · ERP 4.62% · BBB 6.23% · diluted 105.6M · หุ้น 103.45M · รายได้ Q3'26 5,115.8 · TTM revenue 16,896 / op income 4,865 · cash+securities 18,858.5 · debt 1,987 / lease 720 · CFO 4,846 / capex 1,019 / FCF 3,827 · guidance R&D, SG&A, capex, tax · ส่วนแบ่ง Sanofi 6,058.3 / 2,574.9 · วันหมดสิทธิบัตร Dupixent

**ข้อสังเกตและสิ่งที่ขาด**

- บรรทัด 68 `(26%, 27%, 29% of sales)` เป็นอัตราหลังหัก development balance ส่วน Q3'26 ที่ไม่หักแล้วคือ 2,574.9 / 6,796.1 = 37.9% (package § B เน้นข้อนี้) อาจ anchor ต่ำ — เติมอัตรา Q3'26 หรือลบวงเล็บ
- บรรทัด 100–103 (Humira, Stelara, BIO, Deloitte) ไม่อยู่ใน package ไม่ใช่ตัวเลขทีม แต่ผู้เขียน prompt เลือกเอง อาจ anchor erosion, PoS และมูลค่า pipeline (โดยเฉพาะ Deloitte: ต้นทุน 2,671 เทียบ peak sales 353–598) — ถ้า Emma ไม่ได้ใช้ชุดเดียวกัน ให้ตัดออก
- บรรทัด 53 `cash flow held back by a 1,851 increase in receivables` มีน้ำเสียงตีความ — ใช้ `9M 2026 operating cash flow includes a 1,851 increase in receivables`
- บรรทัด 88 MASH เขียน `Phase 2b starting Q4 2026` แต่ package § H จัดไว้ใน Phase 3 — ยืนยันกับ 10-Q ก่อนรัน
- ไม่อยู่ใน package จึงไม่ได้ตรวจ: 52-week range, basic 101.7M, EUR/USD, Sanofi EUR 25bn — โดย EUR/USD spot 1.054 ต่ำกว่าค่าเฉลี่ยปี 2026 (1.136) ราว 7% กระทบการแปลง EUR 25bn ควรยืนยันแหล่ง
- Libtayo FY25: prompt 1,452.2 / package 1,453 (TTM 1,903 ลงตัวกับ 1,452.2) — ไม่มีนัยสำคัญ
- ขาดเล็กน้อย: รายได้ collaboration แยก partner ปี 2026 (Sanofi 9M 6,503 / TTM 8,143 · Bayer 9M 830 / TTM 1,149) · Evkeeza US (TTM 202) · คำว่า worldwide ของส่วนแบ่ง 50/50 ยาใหม่ 4 ตัว · tariff relief ระยะ 3 ปี
- prompt ไม่ได้ขอบรรทัด CONTEXT AUDIT — ถ้าสคริปต์ที่รัน blind ไม่ได้เติมคำสั่งนี้ให้ ต้องเพิ่มก่อนรัน (QA 1.7 ต้องเห็น `CONTEXT AUDIT: NONE` ใน output)

ถ้าแก้ prompt ต้องแก้ให้เสร็จก่อนรัน เพราะ `prompt_sha256` ต้องตรงกับไฟล์ที่ใช้จริง

*Morgan — 2027-01-01 | REGN blind prompt check*
