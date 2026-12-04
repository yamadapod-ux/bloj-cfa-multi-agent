# WP-E E5 — ตะกร้า Screen-Only เทียบ Pipeline-Approved (H4)

*เริ่ม 2026-12-04 · Owner: Vera (scorecard) / Hermes (data pull) · ดู `performance/experiment_plan.md` § H4 และ CLAUDE.md § Tier 1.5 Lane Assignment*

## สมมติฐาน (H4, จาก experiment_plan.md)
> หุ้นที่ pipeline เต็มอนุมัติ ชนะตะกร้า screen-only (A–C ผ่านแต่ไม่ fast-track) ที่ 6/12 เดือน — ผลตอบแทนถ่วงน้ำหนักเท่ากันของตะกร้า pipeline-approved > ตะกร้า screen-only ที่ 6/12 เดือน

## วิธีทำ (methodology — ล็อกก่อนเห็นผลครบ ตามหลัก VS2 §1.5)
1. **ตะกร้า Screen-only** = candidate ที่ผ่าน Filter A+B(-Zero)+C ของ scout แต่ไม่ได้ fast-track (ส่วนใหญ่คือ `agent_notes/charlie/learning_queue_YYYY-MM.md`, ไม่รวมตัวที่ escalate ไป full pipeline แล้วจริง เช่น LKQ ซึ่งนับเป็น pipeline-tested แยกไว้ด้านล่าง)
2. **ตะกร้า Pipeline-approved** = ticker ที่ full pipeline ให้ recommendation BUY และ Max deploy จริง (ไม่ใช่แค่ fast-track ผ่าน gate — ต้อง deploy จริงด้วย) — ปัจจุบันคือ 5 OPEN positions (ADBE/NOW/CRM/REGN/ADSK)
3. ผลตอบแทนถ่วงน้ำหนักเท่ากัน (equal-weight, ไม่ weight ตาม position size จริง) นับจากวันที่ scout/deploy ถึงวันปัจจุบัน
4. ราคาทุกตัวยืนยัน ≥2 sources ตาม Training Knowledge Ban

## ⏳ รอบ Pilot 1 (2026-12-04) — Screen-only basket เท่านั้น (5/12 ตัวในคิว)

| Ticker | Scout date | Scout price | ราคาวันนี้ (2026-12-03 close) | Return | Source (2 แหล่ง) |
|---|---|---|---|---|---|
| LKQ | 2026-09-07 | $25.54 | $19.22 | **-24.75%** | Yahoo Finance + keenable.ai (exact match) |
| NVR | 2026-09-23 | $6,273.48 | $5,646.67 | **-9.99%** | fiscal.ai $5,646.67 + massive.com $5,646.67 (exact match) |
| BSX | 2026-09-23 | $43.72 | $44.10 | **+0.87%** | keenable.ai close $44.10 (Yahoo snippet $45.25 ดูเหมือน stale/intraday cache, ไม่ใช้) |
| PYPL | 2026-09-30 | $52.70 | $58.03 | **+10.12%** | Yahoo Finance + exa.ai (exact match) |
| ALNY | 2026-10-01 | ~$247.78 (−50% จาก 52W high $495.55 ตามที่ Scout Round 54 ระบุ) | $176.94 | **-28.59%** | fiscal.ai (intraday $176.98 ใกล้เคียง) + startribune/cloudquote.io (close $176.94, exact match) |

**Equal-weight average return (n=5): -10.47%**

ทุก ticker นี้ไม่ได้ deploy จริง (LKQ escalate ไป full pipeline แล้วจบที่ HOLD/WATCH ไม่ BUY; NVR/BSX/PYPL/ALNY อยู่ learning-queue ไม่ escalate) — ใช้เป็น counterfactual ว่าถ้า Max ซื้อทุกตัวที่ผ่าน A-C แบบไม่เลือก จะได้ผลตอบแทนเท่าไหร่

## ⏳ Backlog (7 ตัวที่เหลือในคิว screen-only, ต้องหา scout-date price จาก `portfolio/watchlist.md` รายรอบ)
AVGO (Round 38, 2026-09-27) · WDC (Round 38) · MPWR (Round 38) · ISRG (Round 41, 2026-09-28) · BKNG (Round 44b, 2026-09-29) · PEP (Round 48, 2026-09-29) · KMB (Round 48, 2026-09-29)

เหตุผลที่ยังไม่ทำรอบนี้: `learning_queue_2026-09.md`/`-10.md` ไม่ได้ระบุราคา ณ วัน scout ตรงๆ สำหรับ 7 ตัวนี้ (ระบุแค่ % off 52W high หรือ gap เทียบ Street PT) — ต้องย้อนไปอ่าน `portfolio/watchlist.md` § Scout Report Round 38/41/44b/48 แบบละเอียดเพื่อดึงราคาจริง ไม่ใช่ประเมินจาก % ย้อนกลับ (คลาดเคลื่อนได้)

## ⏳ Pipeline-approved basket — ยังไม่ทำรอบนี้
ต้องดึง entry date + entry price ของ 5 OPEN positions (ADBE/NOW/CRM/REGN/ADSK) จาก entry เก่าสุดใน `portfolio/positions.md` (ไฟล์ 3,665 บรรทัด, entry เปิด position อยู่ไกลจากท้ายไฟล์ที่อ่านง่าย) — ทำรอบถัดไป

## หมายเหตุสำคัญ (ตรงไปตรงมา)
- **Sample size n=5 เล็กเกินจะสรุป H4 ได้** — ไม่มีจุดเทียบ (pipeline-approved basket) ในรอบนี้เลย รอบนี้เป็นแค่การเก็บข้อมูลครึ่งแรก
- ค่าเฉลี่ย -10.47% ของ screen-only basket นี้ "แย่" ก็จริง แต่เป็น survivorship-biased mix (ธุรกิจ cyclical/structural-risk ที่ Filter D/E จงใจกรอง ไม่ใช่ random sample ของตลาด) — ไม่ควรตีความว่า "scout filter ห่วย" จากตัวเลขนี้อย่างเดียว ต้องรอเทียบกับ pipeline-approved basket และ S&P 500 ช่วงเดียวกันก่อน
- รอบถัดไป: (1) backlog 7 ตัว (2) pipeline-approved basket 5 ตัว (3) S&P 500 return ช่วงเดียวกันเป็น third benchmark แล้วค่อยเขียนสรุป เทียบ H4 เป็นทางการ

---
*Hermes — 2026-12-04 | WP-E E5 pilot (5/12 screen-only ticker, pipeline-approved basket pending) — ตาม pattern เดียวกับ E4 (ทำทีละชุด เพื่อคุณภาพข้อมูล)*
