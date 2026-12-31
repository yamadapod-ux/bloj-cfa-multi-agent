VERDICT: FAIL
# Morgan — ตรวจ blind prompt (VS2 1.7) CRM — 2026-12-31
ไฟล์ที่ตรวจ: `agent_notes/charlie/2026-12-31_CRM_blind_prompt.md` · แก้ก่อนรัน (Morgan ไม่ได้แก้ไฟล์)

## 1) สิ่งต้องห้าม: ไม่พบ
- ไม่มี WACC ทีม / peer / TGR / FV / MOS / conviction / Street PT / consensus / เนื้อหา report เดิม / คำพูด CIO-ทีม · คำสั่งงานเป็นกลาง

## 2) Spot-check: ผ่าน ยกเว้นตามข้อ 3
- ราคา 152.95, 52W, หุ้น 796M: Yahoo + CNBC · DGS10 5.07 (29 ธ.ค.): FRED · ERP 4.62%: Damodaran home · industry betas 8 แถวตรงทุกช่อง (ม.ค. 2026)
- Q3/9M งบ, guidance, RPO, diluted 807/830: SEC ex-99.1 · revenue/GP รายไตรมาส และรายปี revenue/GP/NI/OCF/capex/D&A/SBC/M&A: stockanalysis
- Buyback FY26 12,596 vs stockanalysis 12,947 (ต่าง 2.8% ไม่กระทบ FCFF) · ไม่ได้ตรวจ: tax และ diluted shares รายปี, Braze EV, สัดส่วนภูมิภาค

## 3) สิ่งที่ต้องแก้
| # | ระดับ | ปัญหา | ผลต่อคำตอบ |
|---|---|---|---|
| 1 | MEDIUM (DATA_ERROR) | D&A คนละนิยาม: รายปีใช้งบกระแสเงินสด (footnote ex-99.1 ระบุว่ารวม ROU amortization) แต่ TTM 3,359 ของ vendor ตัดออก 637 · ฐานเดียวกันคือ 3,996 (สูงกว่า 19%) | system prompt ใช้ D&A ใน FCFF ตรงๆ |
| 2 | MEDIUM | ขาดดีลที่ปิดใน FY27 (Qualified 1 เม.ย., Contentful 1 ก.ย., Fin 10 ก.ย. ≈3,600) และ M&A 9M 6,223 | model อาจนับ growth นอก Informatica เป็น organic ทั้งหมด → FV สูงเกิน |
| 3 | LOW | beta: ใส่ daily 0.80 โดยไม่บอก corr 0.33 และไม่ใส่ CNBC 1.32 (ยืนยันแล้ว) | เอียงไปทาง cost of equity ต่ำ |
| 4 | LOW | ให้ Q4 non-GAAP EPS แต่ไม่ให้ GAAP · ช่อง ST investments ม.ค. 2026 ว่าง (จริง 2,238) | model อาจอ่านช่องว่างเป็น 0 |

## 4) ข้อความแก้ (ใส่ตรงตัวได้)
- บรรทัด TTM แทน "depreciation and amortization 3,359 (data-vendor definition)": `depreciation and amortization 3,996 (cash-flow statement line, same basis as the annual table: 3,631 - 2,511 + 2,876; per company footnote it includes amortization of intangible assets and amortization/impairment of right-of-use assets)`
- เพิ่มใต้ Company disclosures: `Acquisitions closed in FY2027 include Qualified (April 1, 2026), Contentful (September 1, 2026) and Fin, formerly Intercom (September 10, 2026; announced price about 3,600); revenue contributions not disclosed. Business combinations, net of cash acquired: nine months FY2027 6,223 (Q3 alone 4,719); nine months FY2026 1,032.`
- บรรทัด beta: `Daily 2-year beta 0.80 (correlation 0.33). CNBC-reported beta 1.32.`
- Q4 guidance เพิ่ม `GAAP diluted EPS $1.42-1.44` · Short-term investments 2026-01-31 = `2,238`
- ที่มา: https://www.sec.gov/Archives/edgar/data/1108524/000110852426000258/crm-q3fy27xexhibit991.htm · https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/ · https://www.salesforce.com/news/press-releases/2026/01/22/salesforce-signs-definitive-agreement-to-acquire-contentful/ (Qualified: หน้า salesforce.com ผ่าน WebSearch · ราคา Fin: ประกาศ 15 มิ.ย. 2026 ผ่าน WebSearch)

สรุประดับ: HIGH 0 / MEDIUM 2 · ให้ FAIL เพราะ input ของ blind run ต้องถูกก่อนเห็นผล แก้ทีหลังแล้วรันใหม่จะไม่ blind สำหรับคนแก้

## 5) ฝากสำหรับ Data Package / QA report หลัก
- organic ≈+9.5% (subscription) และ +8.8% (รวม) ของ Atlas หักแค่ Informatica ยังรวม Contentful/Fin/Qualified
- Net debt/EBITDA 2.67x ใช้ D&A 3,359 · ใช้ 3,996 ได้ ≈2.54x (BF4 ยังเข้า แต่ส่วนต่างบาง)
- `data/fundamentals/CRM.json` D&A รายปี = 1,200 ไม่ใช่บรรทัดงบกระแสเงินสด (3,631) — ห้ามใช้

*Morgan — 2026-12-31 | CRM blind prompt check*
