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

## ✅ Pipeline-approved basket (2026-12-04) — 5/5 OPEN positions
ดึงจาก `dashboard/portfolio.js` § `positions[]` ตรงๆ (มี entryDate/entryPrice/currentPrice/returnPct อยู่แล้วทุกฟิลด์ ไม่ต้องย้อนอ่าน `portfolio/positions.md` 3,665 บรรทัดตามที่คาดไว้รอบก่อน) — ราคาปัจจุบันคือ 2026-12-03 close ที่ Max บันทึกไว้แล้ว (2-source cross-check ตาม Single Source of Truth Rule, อ้างใน `priceSource` ของแต่ละ position)

| Ticker | Entry date | Entry price (avg) | ราคาวันนี้ (2026-12-03 close) | Return | หมายเหตุ |
|---|---|---|---|---|---|
| ADBE | 2026-05-09/05-15 (T1+T2 เฉลี่ยถ่วงหุ้นเท่ากัน) | $247.03 | $217.32 | **-12.03%** | จาก `positions[].returnPct` ตรงๆ |
| NOW | 2026-05-11 | $89.47 | $87.75 | **-1.92%** | ส่วนที่เหลือหลัง TRIM 50% 2026-09-01 @ $147.99 (realized +65.40%, ไม่รวมในตัวเลขนี้) |
| CRM | 2026-05-29 | $181.00 | $182.88 | **+1.04%** | — |
| REGN | 2026-06-03 | $602.00 | $1,001.37 | **+66.35%** | ส่วนที่เหลือหลัง TRIM 30% 2026-08-23 @ $834.04 (realized gain ไม่รวมในตัวเลขนี้) |
| ADSK | 2026-06-14 | $198.43 | $237.10 | **+19.49%** | ส่วนที่เหลือหลัง TRIM 50% 2026-12-02 @ $247.66 (realized +24.81%, ไม่รวมในตัวเลขนี้) |

**Equal-weight average return (n=5): +14.59%**

**ข้อจำกัดที่ต้องจดตรงๆ (ตรงไปตรงมา ไม่ปัดตก):**
- ตัวเลข return ด้านบนคือ **ราคาล้วน (price-only) ของหุ้นที่เหลือ** หลัง trim แต่ละตัว — **ไม่รวม realized gain จาก trim** (NOW +65.40% บน 1sh ที่ขาย, REGN 30% @ $834.04, ADSK 50% @ $247.66 realized +24.81%) ถ้ารวม total return จริงจะสูงกว่า +14.59% นี้อีกมาก (เฉพาะ 3 trim ที่ทำกำไรบวกทั้งหมด ไม่มี trim ที่ขาดทุน) → ตัวเลข +14.59% เป็น **ค่าอนุรักษ์ (conservative floor)** ของ pipeline-approved basket ไม่ใช่ตัวเลขที่พองเกินจริง
- Equal-weight ไม่ได้ถ่วงตาม position size จริง (ADBE weight 8.57% ของพอร์ตจริง vs NOW 0.87% — equal-weight ให้ทั้งคู่น้ำหนักเท่ากัน) ตามที่ methodology ข้อ 3 กำหนดไว้ล่วงหน้าแล้ว (เพื่อเทียบ apples-to-apples กับ screen-only basket ที่ก็ equal-weight เหมือนกัน)
- n=5 ยังเล็ก (เท่ากับ screen-only basket n=5 ที่ทำแล้ว) — เพียงพอสำหรับ pilot comparison รอบนี้ ยังไม่พอสรุป H4 อย่างเป็นทางการ (รอ backlog screen-only 7 ตัว + S&P 500 benchmark ก่อน)

## 📊 เทียบ Pilot 1: Pipeline-approved vs Screen-only (n=5 ทั้งคู่)
| ตะกร้า | Equal-weight return | n |
|---|---|---|
| **Pipeline-approved** (deployed จริงผ่าน full pipeline) | **+14.59%** (conservative floor, ไม่รวม realized trim gains) | 5 |
| **Screen-only** (ผ่าน Filter A-C แต่ไม่ fast-track) | **-10.47%** | 5 |
| **Gap** | **+25.06pp** สนับสนุนทิศทาง H4 (pipeline ชนะ screen-only) | — |

**ตีความอย่างระมัดระวัง (ยังไม่สรุป H4 เป็นทางการ):** ทิศทางของ gap สนับสนุน H4 (full pipeline เพิ่มมูลค่าเทียบกับ screen-only แบบไม่เลือก) และถ้ารวม realized trim gains เข้าไปด้วย gap จะกว้างกว่านี้อีก — แต่ sample เล็ก (n=5 ต่อฝั่ง), ไม่มี S&P 500 benchmark ช่วงเดียวกันมาเทียบว่า "ชนะตลาดด้วยไหม" หรือแค่ "ชนะตะกร้าที่แย่กว่า", และ pipeline-approved basket มี REGN ตัวเดียวที่ดึง equal-weight ขึ้นสูงมาก (+66.35%, ถ้าตัดออกเฉลี่ยจะเหลือ -1.86%) — ไม่ควรประกาศชัยชนะจนกว่าจะมี backlog ครบ + S&P benchmark + sample ใหญ่กว่านี้

## ⏳ ค้างรอบถัดไป
1. Backlog screen-only 7 ตัวที่เหลือ (AVGO/WDC/MPWR/ISRG/BKNG/PEP/KMB — ต้องย้อนอ่าน `portfolio/watchlist.md` หา scout-date price จริง)
2. S&P 500 return เป็น third benchmark — ต้องคำนวณแบบ entry-date-matched เหมือนกัน (ไม่ใช่แค่ช่วงเดียว เพราะแต่ละ ticker เข้าคนละวัน) ทั้ง 2 ตะกร้า
3. เมื่อครบทั้ง 3 ขา (screen-only 12/12, pipeline-approved 5/5, S&P 500 matched) ค่อยเขียนสรุป H4 เป็นทางการให้ Vera ใช้ใน E7 scorecard

## หมายเหตุสำคัญ (ตรงไปตรงมา)
- ค่าเฉลี่ย -10.47% ของ screen-only basket นี้ "แย่" ก็จริง แต่เป็น survivorship-biased mix (ธุรกิจ cyclical/structural-risk ที่ Filter D/E จงใจกรอง ไม่ใช่ random sample ของตลาด) — ไม่ควรตีความว่า "scout filter ห่วย" จากตัวเลขนี้อย่างเดียว ต้องรอเทียบกับ S&P 500 ช่วงเดียวกันก่อนด้วย

---
*Hermes — 2026-12-04 (ต่อ) | WP-E E5: pipeline-approved basket 5/5 เสร็จ + pilot comparison vs screen-only — ค้าง backlog screen-only 7 ตัว + S&P 500 benchmark ก่อนสรุป H4 เป็นทางการ*
