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

## ✅ รอบ 2 (2026-12-05) — Backlog 7 ตัวสุดท้าย เสร็จครบ (12/12)
ดึงราคา scout-date จาก `portfolio/watchlist.md` § Round 38/41/44b/48 โดยตรง (ไม่ประเมินย้อนกลับจาก % off high) — ใช้จุดกึ่งกลางของช่วง 2-source ที่บันทึกไว้ตอน scout เป็น scout price

| Ticker | Scout date (round) | Scout price (midpoint ของช่วง 2-source เดิม) | ราคาวันนี้ (2026-12-03 close) | Return | Source วันนี้ (2 แหล่ง) |
|---|---|---|---|---|---|
| AVGO | 2026-09-27 (R38) | $355.21 (ช่วง $352.81–357.61, CNBC/WSJ/public.com) | $344.08 | **-3.13%** | Yahoo Finance + stockanalysis.com (exact match) |
| WDC | 2026-09-27 (R38) | $468.38 (ช่วง $463.06–473.69, Robinhood/CNN) | $329.78 | **-29.59%** | financialcontent.com + ycharts.com (exact match) |
| MPWR | 2026-09-27 (R38) | $1,305.63 (ช่วง $1,275.70–1,335.55, public.com/StockTitan) | $1,458.09 | **+11.68%** | marketbeat.com + stockanalysis.com + Yahoo Finance (exact match) |
| ISRG | 2026-09-28 (R41) | $405.18 (stockanalysis.com close, cross-check Robinhood $406.39) | $419.00 | **+3.41%** | fool.com + marketbeat.com (~exact, $419.00/$419.02) |
| BKNG | 2026-09-29 (R44b) | $163.95 (4-source exact match: Yahoo/stockanalysis/TradingView/Macrotrends) | $147.92 | **-9.78%** | fool.com + marketbeat.com (exact match) |
| PEP | 2026-09-29 (R48) | $128.57 (ช่วง $128.50–128.63, CNBC/Morningstar) | $139.51 | **+8.51%** | stockanalysis.com + chartexchange.com (exact match) |
| KMB | 2026-09-29 (R48) | $97.83 (ช่วง $97.22–98.43, Morningstar/Trading212 — conservative primary) | $109.56 | **+12.00%** | macrotrends.net + coincodex.com (exact match) |

**Equal-weight average return (n=7 รอบนี้): -0.99%**

**Screen-only basket เต็ม 12/12 — Equal-weight average return: -4.94%** (รวม 5 ตัวรอบ Pilot 1 + 7 ตัวรอบนี้ — sum ของ return ทั้ง 12 ตัว / 12)

สังเกต: WDC เป็น outlier ลบหนักสุด (-29.59%) หลังราคาร่วงจาก AI-storage hype เดือน ก.ย. กลับมาระดับที่สมเหตุสมผลกว่า (ยังอยู่เหนือราคา scout เดิมมากเพราะ scout เองเกิดช่วงราคาพุ่งขึ้นหนักจาก AI-storage supercycle ไม่ใช่ beaten-down แท้ — Filter E/disagreement-safeguard เคย flag เคสนี้ไว้แล้วตอน scout) ส่วน MPWR/PEP/KMB/ISRG ทั้งหมดเป็นบวก สนับสนุนว่า screen-only basket ไม่ได้ "แย่ทุกตัว" เพียงแค่ mix ถ่วงลบจาก outlier ไม่กี่ตัว (LKQ/ALNY/WDC)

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

## 📊 เทียบรอบเต็ม: Pipeline-approved (n=5) vs Screen-only (n=12)
| ตะกร้า | Equal-weight return | n |
|---|---|---|
| **Pipeline-approved** (deployed จริงผ่าน full pipeline) | **+14.59%** (conservative floor, ไม่รวม realized trim gains) | 5 |
| **Screen-only** (ผ่าน Filter A-C แต่ไม่ fast-track) | **-4.94%** | 12 |
| **Gap** | **+19.53pp** สนับสนุนทิศทาง H4 (pipeline ชนะ screen-only) | — |

**ตีความอย่างระมัดระวัง (ยังไม่สรุป H4 เป็นทางการ):** gap แคบลงจาก pilot แรก (+25.06pp @ n=5/5) เป็น +19.53pp หลัง screen-only เต็ม n=12 — ทิศทางยังสนับสนุน H4 (pipeline เพิ่มมูลค่าเทียบ screen-only แบบไม่เลือก) แต่ไม่ชัดเท่า pilot แรก เพราะ 4/7 ตัวที่เพิ่มมา (MPWR/ISRG/PEP/KMB) เป็นบวกทั้งหมด ดึง screen-only basket ขึ้น ขณะที่ WDC ตัวเดียวลบหนัก -29.59% ถ่วงกลับลง — **ยังไม่ประกาศชัยชนะ:** sample ทั้งสองฝั่งยังเล็ก (n=5 vs n=12), ไม่มี S&P 500 benchmark ช่วงเดียวกันมาเทียบว่า "ชนะตลาดด้วยไหม" หรือแค่ "ชนะตะกร้าที่แย่กว่า", pipeline-approved basket มี REGN ตัวเดียวดึง equal-weight ขึ้นสูงมาก (+66.35%, ตัดออกเฉลี่ยเหลือ -1.86%), ถ้ารวม realized trim gains เข้า pipeline-approved basket gap จะกว้างกว่านี้อีก

## ✅ S&P 500 Entry-Date-Matched Benchmark (2026-12-05) — ขาที่ 3 เสร็จครบ

ราคาปิด S&P 500 ของทุก entry date ยืนยัน ≥2 แหล่งอิสระทุกจุด (FRED/Yahoo Finance/portfolio-terminal/AP News/historyofmarket.com/statmuse/exa.ai — ไม่มีจุดไหนใช้แหล่งเดียว) เทียบกับราคาปิดวันนี้ **2026-12-03: 7,405.98** (5 แหล่งตรงกันเป๊ะ: davemanuel.com + portfolio-terminal + Yahoo Finance + CNBC + ceoeconomy.com)

| Date (entry/scout) | S&P 500 close | Source (≥2) | หมายเหตุวันหยุด |
|---|---|---|---|
| 2026-05-09 (ADBE) | 7,398.93 | historyofmarket.com + statmuse (May 8 close, ใช้เป็น ref ของ May 9 ตาม CLAUDE.md inception value) | 05-09=Sat, ใช้ปิดวันศุกร์ก่อนหน้า |
| 2026-05-11 (NOW) | 7,412.84 | portfolio-terminal.com + CNBC + statmuse (3 แหล่งตรงกัน) | — |
| 2026-05-29 (CRM) | 7,580.06 | historyofmarket.com + statmuse (Yahoo-sourced) — **ต่างจาก agent_notes/atlas/2026-05-30_regime.md ที่บันทึก 7,591.42 ไว้เดิม (+0.15%)** ไม่ได้แก้ atlas note เดิม แต่ใช้ค่าที่ยืนยันใหม่นี้สำหรับ benchmark นี้ | flag ความคลาดเคลื่อนไว้ตรงๆ |
| 2026-06-03 (REGN) | 7,553.68 | FRED (SP500 series) ตรงกับ agent_notes/atlas/2026-06-05_ACN.md เดิม | — |
| 2026-06-14 (ADSK) | 7,431.46 | Yahoo Finance + FRED (June 12 close) | 06-14=Sun, ใช้ปิดวันศุกร์ 06-12 |
| 2026-09-07 (LKQ) | 7,718.60 | AP News + Yahoo Finance (Sept 4 close) | 09-07=Labor Day, ใช้ปิดวันศุกร์ 09-04 |
| 2026-09-23 (NVR/BSX) | 7,706.03 | FRED + Yahoo Finance + AP News (3 แหล่งตรงกัน) | — |
| 2026-09-27 (AVGO/WDC/MPWR) | 7,743.41 | Yahoo Finance + AP News + FRED (Sept 25 close) | 09-27=Sun, ใช้ปิดวันศุกร์ 09-25 |
| 2026-09-28 (ISRG) | 7,683.69 | exa.ai + AP News + WSJ + FRED | — |
| 2026-09-29 (BKNG/PEP/KMB) | 7,670.84 | portfolio-terminal.com + FRED + edgeconsultancykw.com | — |
| 2026-09-30 (PYPL) | 7,651.54 | Yahoo Finance + FRED + AP News | — |
| 2026-10-01 (ALNY) | 7,666.45 | portfolio-terminal.com + FRED | — |

**S&P 500 return matched ต่อ ticker (equal-weight average ภายในแต่ละตะกร้า):**

**Screen-only (n=12):** LKQ -4.05% · NVR -3.89% · BSX -3.89% · PYPL -3.21% · ALNY -3.40% · AVGO -4.36% · WDC -4.36% · MPWR -4.36% · ISRG -3.61% · BKNG -3.45% · PEP -3.45% · KMB -3.45% → **เฉลี่ย -3.79%**

**Pipeline-approved (n=5):** ADBE +0.10% · NOW -0.09% · CRM -2.30% · REGN -1.96% · ADSK -0.34% → **เฉลี่ย -0.92%**

## 📊 สรุป 3 ขาเทียบกัน (H4 — เป็นทางการ)

| ตะกร้า | Stock return (equal-weight) | S&P 500 matched benchmark | Alpha vs S&P 500 |
|---|---|---|---|
| **Pipeline-approved** (n=5) | **+14.59%** (conservative floor, ไม่รวม realized trim gains) | -0.92% | **+15.51pp** |
| **Screen-only** (n=12) | **-4.94%** | -3.79% | **-1.15pp** |
| **Gap ระหว่าง 2 ตะกร้า (stock return)** | — | — | **+19.53pp** |

**สรุป H4 (เป็นทางการ, n เล็กทั้งคู่ ต้องอ่านอย่างระมัดระวัง):**
- **สนับสนุน H4 ชัดเจนกว่าที่คิดไว้ก่อนมี benchmark:** pipeline-approved basket ไม่ได้แค่ "ชนะตะกร้า screen-only" (+19.53pp) แต่ยัง **ชนะตลาดเองด้วยส่วนต่างมาก** (+15.51pp เทียบ S&P 500 ช่วงเดียวกัน) — ไม่ใช่แค่ "ชนะตะกร้าที่แย่กว่า" ตามที่ตั้งข้อสังเกตไว้ก่อนมี benchmark
- **Screen-only basket เกือบ track ตลาดเฉยๆ** (-4.94% vs benchmark -3.79% = -1.15pp, ใกล้ 0 มากกว่าที่คิด) — ตีความได้ว่า scout filter A-C (ที่ยังไม่ fast-track) คัดหุ้นที่ "ไม่ดีไม่แย่กว่าตลาดทั่วไปมาก" ไม่ใช่หุ้นแย่สุดๆ — ความแตกต่างจริงอยู่ที่ว่า full pipeline (fast-track + deploy) เพิ่มมูลค่าเกินตลาดได้มาก ไม่ใช่แค่กรองหุ้นแย่ออก
- **ข้อจำกัดที่ต้องจดตรงๆ:** n=5 กับ n=12 ยังเล็กทั้งคู่ · pipeline-approved return เป็น conservative floor (ไม่รวม realized trim gains ที่จะทำให้ alpha สูงกว่านี้อีก) · REGN ตัวเดียวดึง pipeline basket ขึ้นสูงมาก (ตัดออกเฉลี่ยเหลือ -1.86% แต่ก็ยังชนะ screen-only -4.94% แม้ตัด REGN) · ไม่ได้ควบคุม sector/time-period เต็มรูป (แค่ entry-date-matched เท่านั้น ไม่ได้สุ่ม)
- CRM entry S&P 500 ใช้ 7,580.06 ที่ยืนยันใหม่ (ต่างจาก atlas note เดิม 7,591.42 +0.15%) — ความต่างเล็กมาก ไม่กระทบทิศทางสรุป

## หมายเหตุสำคัญ (ตรงไปตรงมา)
- ค่าเฉลี่ย -4.94% ของ screen-only basket (n=12 เต็ม) ยังเป็นลบ แต่ไม่ลบรุนแรงเท่า pilot แรก (n=5, -10.47%) — เป็น survivorship-biased mix (ธุรกิจ cyclical/structural-risk ที่ Filter D/E จงใจกรอง ไม่ใช่ random sample ของตลาด) — ไม่ควรตีความว่า "scout filter ห่วย" จากตัวเลขนี้อย่างเดียว ต้องรอเทียบกับ S&P 500 ช่วงเดียวกันก่อนด้วย
- WDC (-29.59%) เป็นเคสที่ scout เองเจอตอนราคาอยู่กลางคลื่น AI-storage hype (ไม่ใช่ beaten-down แท้จริง) — ตรงกับที่ Round 38 flag ไว้แล้วว่า B-V1 methods disagree sharply (valuation-multiple methods พูด "แพง" ขณะ Street-PT-gap พูด "ถูก") → outcome จริงยืนยันว่า disagreement safeguard (routing ไป learning-queue ไม่ fast-track) ทำงานถูกทาง สำหรับเคสนี้

---
*Hermes — 2026-12-05 (Autopilot) | WP-E E5: backlog screen-only 7 ตัวสุดท้ายเสร็จครบ (12/12) — screen-only avg -4.94% (n=12), gap vs pipeline-approved แคบลงเป็น +19.53pp — เหลือ S&P 500 entry-date-matched benchmark ก่อนสรุป H4 เป็นทางการ*
