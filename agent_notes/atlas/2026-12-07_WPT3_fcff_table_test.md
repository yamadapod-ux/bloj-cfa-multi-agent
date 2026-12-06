# WP-T3 ส่วน 2 — ทดลองใช้งานจริง: FCFF input table จาก data/fundamentals/ (ข้อ 11 ของ Fix จาก Checkpoint E)

วันที่: 2026-12-07 · ผู้ทำ: Hermes (Autopilot cron) · ticker ทดลอง: **ADP** (ไฟล์เดียวกับที่ WP-T3 ส่วน 2 ใช้ทดสอบมาตั้งแต่แรก — commit `0b44aa2`, แก้ไขแล้วด้วย Fix ข้อ 7-9)

## เกณฑ์ "ผ่านเมื่อ" ของข้อ 11
> ทำขั้นที่ใช้งานจริง 1 ขั้น เช่นตาราง input ของ FCFF (revenue, EBIT หรือกำไรก่อนภาษี, capex, D&A, cash, debt, shares) ที่ทุกช่องดึงจาก JSON พร้อม URL ไม่ใช่แค่ถามตอบ 2 ตัวเลข

## ตาราง FCFF Input — ADP, งวด Annual (FY2026, ปิดงบ 2026-06-30)
ดึงทุกช่องจาก `data/fundamentals/ADP.json` อย่างเดียว ไม่เปิดไฟล์ดิบ `raw/scout/.../cf_ADP.json` เลย

| Input | Value (USD) | Tag ที่ใช้ | Period | Source URL |
|---|---|---|---|---|
| Revenue | $21,947,400,000 | `RevenueFromContractWithCustomerExcludingAssessedTax` | FY2026 (2025-07-01 → 2026-06-30), 10-K filed 2026-08-05 | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/ |
| Operating Income (EBIT) | DATA_NOT_AVAILABLE (tag `OperatingIncomeLoss` ไม่ถูกใช้โดย ADP) | — | — | — (triedTags: OperatingIncomeLoss) |
| EBIT ประมาณ (fallback) = Pre-tax Income + Interest Expense | $5,730,300,000 + $459,300,000 = **$6,189,600,000** | `IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest` + `InterestExpense` | FY2026 เดียวกัน | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/ (ทั้งสองค่า) |
| Capex (PP&E หลัก) | DATA_NOT_AVAILABLE (tag หลักไม่ถูกใช้) | — | — | — (triedTags: PaymentsToAcquirePropertyPlantAndEquipment, PaymentsForCapitalImprovements) |
| Capex — Other PP&E (รายการแยก ที่ ADP ใช้จริง) | $196,600,000 | `PaymentsToAcquireOtherPropertyPlantAndEquipment` | FY2026 เดียวกัน | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/ |
| D&A | $585,900,000 | `DepreciationDepletionAndAmortization` | FY2026 เดียวกัน | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/ |
| Cash & Equivalents | $4,230,100,000 | `CashAndCashEquivalentsAtCarryingValue` | ณ 2026-06-30 (instant) | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/ |
| Long-Term Debt | $4,964,100,000 | `LongTermDebtNoncurrent` | ณ 2026-06-30 (instant) | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/ |
| Shares Outstanding | 397,262,737 | `EntityCommonStockSharesOutstanding` | ณ 2026-07-31 (cover page) | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/ |

**ข้อสังเกตตรงไปตรงมา (ไม่ปรุงแต่ง):**
- ADP ไม่ tag `OperatingIncomeLoss` และไม่ tag capex หลัก (`PaymentsToAcquirePropertyPlantAndEquipment`) เลย — เป็นข้อเท็จจริงของวิธีที่ ADP ยื่น XBRL เอง ไม่ใช่บั๊กของ script (ยืนยันแล้วจาก Checkpoint E รอบ 1 ที่ Hermes เคยจดผิดว่าเป็นบั๊ก) — fallback 2 ชุด (EBIT fallback, CapexOtherPPE) ทำงานถูกต้องตามที่ Fix ข้อ 9 ออกแบบไว้
- EBIT fallback ($6.19B) ไม่เท่ากับ EBIT จริง 100% เพราะ pre-tax income มีรายการ non-operating อื่นปนอยู่ (เช่น interest income, equity in earnings of affiliates) ไม่ใช่แค่ interest expense ตัวเดียว — Emma/Quinn ต้องตัดสินใจเองว่าจะใช้ตัวเลขนี้ตรงๆ หรือปรับเพิ่ม ตามที่ระบุไว้ใน `atlas.md.proposed`
- Revenue งวด annual (FY2026, 10-K) ถูกต้อง ไม่ใช่ข้อมูลเก่าปี 2020/2021 แบบที่ Checkpoint E รอบ 1 เจอ — ยืนยันว่า Fix ข้อ 7 (เลือก tag ที่ `end` ใหม่สุด) ทำงานถูก

## ต้นทุน token "ก่อน" — ยังไม่มี baseline ที่วัดจริง (เหมือนที่ WP-T3 ส่วน 1 เคยจดไว้ตรงๆ)
ไม่มี token count จริงของ pipeline ก่อนมี `data/fundamentals/` ให้เทียบ เพราะ:
1. Atlas/Emma/Quinn ในโปรเจกต์นี้รันเป็น subagent ภายใน session เดียวกับ orchestrator ไม่ใช่ `claude -p` แยกโปรเซสที่บันทึก token ได้ (ข้อจำกัดเชิงโครงสร้างเดียวกับที่ WP-E E6 เจอและจดไว้แล้วใน `performance/experiment_plan.md`)
2. ไม่มี session ไหนที่เคยอ่านไฟล์ `cf_ADP.json` (5.48MB) ทั้งไฟล์มาก่อนในลักษณะเดียวกันเพื่อเทียบ

**สิ่งที่วัดได้จริงแทน (ตัวเทียบที่เป็นรูปธรรม ไม่ใช่การประเมิน):**
- ไฟล์ดิบ `cf_ADP.json` = 5,483,275 bytes
- ไฟล์กระชับ `data/fundamentals/ADP.json` = 12,230 bytes (ย่อ 99.8%)
- ตาราง FCFF input ข้างบนทั้งตาราง (9 แถว, ครบ URL) อ่านจากไฟล์กระชับไฟล์เดียว ไม่ต้องเปิดไฟล์ดิบเลยสักครั้ง — ถ้า agent ใดต้องอ่านไฟล์ดิบทั้งไฟล์เพื่อหาตัวเลขเดียวกันนี้ (เช่นที่เคยเกิดก่อน WP-T3) จะเสีย token ตามสัดส่วนขนาดไฟล์ที่ต่างกัน ~450 เท่า — เป็น order-of-magnitude savings ที่คาดได้แม้ไม่มี token count คู่กันแบบ apples-to-apples จริง

สรุปตรงไปตรงมา: ไม่ capture baseline token แบบวัดจริงได้ในรอบนี้เหมือนเดิม แต่ขนาดไฟล์ (99.8% ย่อ) เป็นหลักฐานเชิงปริมาณที่ใช้แทนได้บางส่วน

---
*Hermes (Autopilot) — 2026-12-07 | WP-T3 ส่วน 2 ข้อ 11 ทดสอบ*
