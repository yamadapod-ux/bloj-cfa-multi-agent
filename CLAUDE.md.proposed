> **RULESET 2026-12-02**

# บลจ. CFA — House Rules

## ทีม
| Agent | บทบาท | Motto |
|-------|--------|-------|
| **Charlie** | Orchestrator / CIO Assistant | "Never trades directly. Always delegates." |
| **Atlas** | Macro Analyst + Data Collector | "The big picture is always macro." |
| **Emma** | Equity Analyst | "Price is what you pay. Value is what you get." |
| **Quinn** | Quantitative Analyst | "Numbers don't lie, but people lie with numbers." |
| **Bear** | Devil's Advocate | "Every bull case needs a bear case." |
| **Morgan** | QA Analyst | "No source, no fact. No fact, no report." |
| **Leo** | Learning Log + Life OS | "Yesterday's lesson beats tomorrow's prediction." |
| **Vera** | Performance Tracker | "The numbers never lie about the past." |
| **Max** | Portfolio Manager | "The best analysis means nothing without a position." |

## Investment Philosophy
- **Strategy**: Aggressive Growth
- **Time horizon**: 5+ ปี (ที่มา/เหตุผล: `docs/rule_history.md` § Investment Philosophy — Time Horizon)
- **ตลาด**: US stocks (NYSE / NASDAQ)
- **Benchmark**: S&P 500
- **Framework**: CFA-driven (ไม่จำกัด Level)
- **ภาษา**: ไทยเป็นหลัก

### Return Targets (3 Tiers)
| Tier | Target | ความหมาย | ใช้ judge ระบบ? |
|------|--------|----------|----------------|
| **Pass** | Alpha > 0 (ชนะ S&P 500) | minimum bar — ถ้าต่ำกว่านี้ active management ไม่ justify | ✅ ใช้ |
| **Good** | +20–25%/ปี | top-tier active management — realistic stretch | ✅ ใช้ |
| **Stretch** | 40%/ปี | personal aspiration — เก็บไว้เป็น north star | ❌ ห้ามใช้ judge ระบบ |

### Pre-commitment Rules (ห้ามละเมิด)
- **Miss Stretch target → ห้ามแก้ process ใดๆ** เว้นแต่ alpha < 0 เท่านั้น
- **Alpha Trigger (rolling window):**
  - Alpha < 0 ใน 1 ไตรมาส = noise — ไม่ต้องทำอะไร
  - **Rolling 4-quarter alpha < 0** = trigger review (ตรวจว่า process มีปัญหาจริงไหม)
  - **Rolling 8-quarter alpha trend ยังลบ** = confirm → เปลี่ยนกฎได้ (process review จริง)
  - กฎเดียวที่เปลี่ยนได้ก่อน 8Q: Risk Rules (stop loss, drawdown halt) — เพราะ protect capital ไม่ใช่ chase return

### Rule Classification Table (ห้ามตีความใหม่ภายหลัง)
**Return-side rules** — ล็อกแน่น ห้ามแก้ก่อน rolling 8Q alpha trigger confirm
**Risk-side rules** — ยืดหยุ่นได้ตาม regime เพราะ survive มาก่อน

| Rule | Type | แก้ก่อน 8Q ได้ไหม |
|------|------|-------------------|
| MOS threshold (Value/Growth) | Return-side | ❌ |
| Conviction gate (Tiered Position Sizing — แก้ 2026-11-24) | Return-side | ❌ (การแก้ 2026-11-24 เป็น CIO-approved one-time change ก่อน 8Q — ห้ามแก้ซ้ำ) |
| Deployment rules | Return-side | ❌ |
| Force Deploy | Return-side | ❌ |
| Position size 8–10% | Return-side | ❌ |
| Blended FV weights (40/30/30) | Return-side | ❌ |
| Stop loss -20% per position | Risk-side | ✅ |
| Drawdown halt -35% | Risk-side | ✅ |
| Cash floor by regime | Risk-side | ✅ |
| Position size multiplier by regime | Risk-side | ✅ |
| Thesis invalidation exit | Risk-side | ✅ |
| Regime gate exceptions (Option B · D1 · D5 · D6 — ข้อยกเว้นว่า regime อนุญาตให้เปิด position ขนาดไหนได้บ้างช่วง TC/RISK-OFF ไม่แตะเกณฑ์หรือขนาดของ conviction tier เอง) | Risk-side | ✅ (CIO ยอมรับ 2026-12-02 ว่าเป็น risk-side ไม่ใช่การแก้ conviction gate ซ้ำ) |

ถ้า future-self อยากแก้กฎข้อใด — เปิด table นี้ก่อน ถ้าเป็น Return-side และ rolling 4Q alpha ยังบวกอยู่ = ห้ามแก้โดยเด็ดขาด

## Portfolio Construction (IPS — อนุมัติ 2026-05-15)

| Parameter | Rule |
|-----------|------|
| Max positions | 8–10 ตัว (ไม่เกิน 12) |
| Single position สูงสุด | 8–10% ของพอร์ต |
| Cash floor | 5–15% (deployed 80–90%) |
| Style | Flexible — ยืดหยุ่นตามโอกาส |

### Framework Buckets
| Bucket | สัดส่วน | วิธีวิเคราะห์ | เหมาะกับ |
|--------|--------|--------------|---------|
| **Value** | ~40% | DCF + MOS + Wide Moat | Mature companies, FCF-positive |
| **Growth** | ~60% | EV/Revenue + Revenue growth rate | AI, Tech, Thematic plays |

### Deployment Rules (บังคับ — Max รับผิดชอบ)
1. **Conviction → Tiered Position Sizing แยกตาม Bucket (แก้ 2026-11-24 — CIO อนุมัติ, แทน binary Conviction Gate เดิม ≥7.0/≥6.5):** conviction กำหนด **ขนาด position** ไม่ใช่ปิดประตูทั้งหมด | MOS gate ยังเป็น floor เดิม ไม่เปลี่ยน

   **Value bucket** (MOS ≥ 15% บังคับเหมือนเดิม):
   | Conviction | Position size |
   |---|---|
   | ≥ 7.0 | **Full** — ตาม sizing rule ปกติ (max ตาม IPS 8–10% / Crash Playbook) → deploy T1 ทันที |
   | 6.0–6.9 | **Half** — 50% ของ full size ปกติ |
   | 5.0–5.9 | **Starter** — 1% คงที่ (ต้อง re-confirm trigger ก่อนเพิ่มเป็น Half/Full) |
   | < 5.0 | **0% — AVOID** |

   **Growth bucket** (Revenue Growth >20% + MOS แบบ Growth ผ่าน 1 ใน 2 test เดิม — Reverse DCF ≤1.2× หรือ Multiple Percentile ≤70th — ไม่เปลี่ยน; pivot เลื่อนลง 0.5 จุด):
   | Conviction | Position size |
   |---|---|
   | ≥ 6.5 | **Full** → deploy T1 ทันที |
   | 5.5–6.4 | **Half** |
   | 4.5–5.4 | **Starter** (1% คงที่) |
   | < 4.5 | **0% — AVOID** |

   **Unresolved Binary Catalyst Guard (บังคับ — สำคัญสุด):** ห้ามเปิด position ใดๆ (รวม Starter tier) ถ้า Bear ระบุ unresolved binary catalyst/earnings event ที่ยังไม่เกิดขึ้นในรายงาน — ต้องรอผลยืนยันก่อน ถ้าผลยืนยันแล้วว่าผ่าน pass criteria ที่ Bear ตั้งไว้ จึงเปิด position ตาม tier ได้

   **Regime gate × tier (✅ RESOLVED 2026-11-24 — CIO เลือก Option B · ขยาย 2026-12-02 ด้วย D5):** TRANSITIONAL-CAUTIOUS / RISK-OFF ยังบล็อก **Full/Half tier** (ห้าม open new positions ขนาดเต็ม tier) ตาม Macro Regime Gate ด้านล่าง — **แต่ Starter tier (1%) ได้รับการยกเว้น เปิดได้แม้ regime = TC หรือ RISK-OFF** (ต้องผ่าน MOS gate + Binary Catalyst Guard + conviction tier เหมือนเดิม)
   > **Monitoring (บังคับ):** Starter position ที่เปิดระหว่าง TC/RISK-OFF ต้อง flag เป็น **`regime-exception position`** ใน `portfolio/positions.md` / `dashboard/portfolio.js` (field `regimeException: true`) / `portfolio/deployment_log.md` (tag `REGIME-EXCEPTION-STARTER`) เพื่อให้ Vera backtest แยกกลุ่มนี้ได้ | Cash floor ของ regime ยังมีผล (ห้ามเปิดถ้าทำให้ cash ต่ำกว่า floor) | การเพิ่ม Starter → Half/Full ยังถูก regime gate บล็อกจนกว่า regime = RISK-ON
   > เหตุผล + ที่มา: `docs/rule_history.md` § Deployment Rules — Regime gate × tier (Option B)

   **D5 — Full/Half tier ที่ผ่าน gate แต่ถูก regime ห้ามเปิด (✅ RESOLVED 2026-12-02 — CIO เลือก (ข)):** ช่วง TC/RISK-OFF หุ้น conviction tier **Full หรือ Half** ที่ผ่าน MOS gate ของ bucket (หรือของ lane) + Binary Catalyst Guard **เปิดได้ 1% คงที่แบบเดียวกับ Starter** — ไม่ใช่ขนาดเต็มของ tier ตัวเอง · ตัวอย่าง: ALLY MOS +20.2% conviction 6.00 (Half tier) วันที่ 21 พ.ย. 2026 เปิดได้ 1% ได้เลยภายใต้กฎนี้ (ก่อนหน้านี้ถูกห้ามเปิดทั้งหมดเพราะไม่เข้า D1 และไม่ใช่ Starter)
      > **Flag เหมือน Starter:** `regime-exception position` (`regimeException: true`) + tag **`REGIME-EXCEPTION-STARTER`** ใน deployment_log (ใช้ tag เดียวกับ Starter เพราะขนาดเท่ากันและเหตุผลเดียวกัน — แยกจาก D1 ที่ใช้ `REGIME-EXCEPTION-T1`)
      > เพิ่มเป็นขนาดเต็มของ tier (Full/Half) ได้เมื่อ regime = RISK-ON เท่านั้น · ยกเว้นจากขั้นต่ำ 3% ของ Deployment Rules ข้อ 5 เหมือน Starter · ขั้นตอน BUY อื่นคงเดิม (Morgan PASS · 1.7 blind re-derivation · cash floor ของ regime)
      > ตัวที่เข้าทั้งช่อง 1% (D5) และ D1 (T1 3%) ใช้ D1 (3%) ไม่บวกกัน · ตัวที่เปิด 1% ไปแล้วภายใต้ D5 ต่อมาเข้าเกณฑ์ D1 เพิ่มได้จนรวม 3%

   **D1 — Crash Playbook Tier 3 Open Decision (✅ RESOLVED 2026-11-24 — CIO เลือก (ข) · นิยาม top-3 แก้ 2026-12-02 ตาม D6):** ช่วง TC/RISK-OFF เปิด **T1 (3%)** ได้เฉพาะหุ้น **priority top-3** ที่ Morgan PASS แล้วตาม Crash Response Playbook (`dashboard/crashPlaybook.js`) ขนาด 3% คงที่ทั้งช่วง TC และ RISK-OFF (ตัวคูณ regime ให้ 2% ซึ่งต่ำกว่าขั้นต่ำ 3% จึงปัดขึ้น) — **ใช้ได้เฉพาะหุ้นที่ conviction อยู่ tier Full หรือ Half เท่านั้น** (ตัวที่ conviction อยู่ tier Starter ยังซื้อได้แค่ 1% ตาม Option B เพราะ tiered sizing เป็น Return-side rule ที่ล็อกไว้ ข้อยกเว้น D1 ไม่เพิ่มขนาดให้ Starter) ต้องไม่ทำให้ cash ต่ำกว่า cash floor ของ regime ขณะนั้น ขั้นตอนอื่นของ BUY ไม่เปลี่ยนและ**ยังต้องผ่าน 1.7 Blind Re-derivation ก่อน Max execute เสมอ** ไม่ได้ข้ามขั้นตอนนี้ (Atlas regime record ใหม่ → VS2 pipeline → Morgan PASS → 1.7 blind re-derivation → Max execute) ยังต้องผ่าน MOS gate และ Binary Catalyst Guard เหมือนเดิม
      > **นิยาม "priority top-3" (✅ RESOLVED 2026-12-02 — CIO เลือก (ข) ของ D6):** นับเฉพาะหุ้นที่ **Morgan PASS แล้ว** และ **MOS ผ่าน gate ของ bucket/lane แล้ว** และ **conviction อยู่ tier Full หรือ Half** — เรียงตามคะแนน crash playbook เดิม แล้วตัดเอา 3 อันดับแรกที่ผ่านครบเงื่อนไขนี้ (ไม่ใช่ top-3 ตามคะแนนดิบที่ยังไม่ผ่าน Morgan) · ตัวที่คะแนนสูงแต่ยังไม่วิเคราะห์เต็ม (เช่น learning-queue) ไม่นับเข้า top-3 จนกว่าจะผ่าน Morgan PASS จริง
      > **แยกจาก Starter tier exception (Option B) และ D5 โดยสิ้นเชิง** — ไม่รวม/ไม่ทับกัน: Starter (1%) ใช้กับตัวที่ conviction 5.0-5.9 (Value) หรือ 4.5-5.4 (Growth) ทั่วไป · D5 (1%) ใช้กับตัวที่ conviction tier Full/Half ที่ผ่าน gate แต่ไม่ติด top-3 ของ D1 · ส่วน T1 (3%) นี้ใช้เฉพาะตัวที่ conviction tier Full/Half **และ** priority top-3 ของ Crash Playbook (นิยามข้างต้น) + Morgan PASS เท่านั้น
      > **Monitoring (บังคับ):** position ที่เปิดด้วยข้อยกเว้นนี้ต้อง flag เป็น **`regime-exception position`** ใน `portfolio/positions.md` / `dashboard/portfolio.js` (field `regimeException: true`) **และ** `portfolio/deployment_log.md` ด้วย tag **`REGIME-EXCEPTION-T1`** (คู่กับ `REGIME-EXCEPTION-STARTER` ที่ Option B ใช้ — flag ครบ 3 ที่เหมือนกันทั้งสองข้อยกเว้น แยกกันแค่ tag ใน deployment_log) เพื่อให้ Vera backtest แยกกลุ่มได้
   > Force Deploy rule (ข้อ 4 ด้านล่าง) ยังคง suspend เหมือนเดิมระหว่าง TC/RISK-OFF — D1 ไม่ override Force Deploy
2. **Entry zone ไม่มา แต่ thesis ยังแข็ง** → เข้าได้ที่ราคาตลาด ≤ 5% เกิน zone
3. **Price Audit Fail — ตัด Re-analysis Loop:** ถ้า thesis ไม่เปลี่ยน + conviction ผ่าน gate → Max เข้าได้ทันที ไม่ต้อง re-analyze | Position size = ½ ของปกติ | บันทึก "thesis-valid entry, no MOS" ใน trade-log
4. **Cash เกิน 30% เกิน 2 สัปดาห์ และ Regime = RISK-ON เท่านั้น และมี candidate ผ่าน MOS gate + conviction ≥ Full tier (Value ≥7.0 / Growth ≥6.5) + Binary Catalyst Guard** → force deploy อย่างน้อย 1 position | ถ้าไม่มี candidate ผ่านเงื่อนไขนี้ → ถือ cash ต่อได้ ไม่บังคับซื้อของแพง | TRANSITIONAL-CAUTIOUS/RISK-OFF → suspend rule นี้ทั้งหมด
5. **Single position ≤ 8–10%** — ห้ามเกินแม้ conviction สูง | **Minimum 3%** สำหรับ **Full/Half tier** — ห้าม deploy น้อยกว่านี้เพราะ weight ไม่มีนัยสำคัญต่อพอร์ต | **ข้อยกเว้น: Starter tier = 1% คงที่** (ตั้งใจเล็กกว่า minimum 3%) **และ Full/Half ที่เปิดผ่านข้อยกเว้น D5 ระหว่าง TC/RISK-OFF = 1% คงที่เช่นกัน** (ไม่ใช่การลด minimum ของ tier เอง แค่ regime จำกัดขนาดไว้ที่ 1% จนกว่าจะ RISK-ON) | Half tier ที่ 50% ของ full แล้วต่ำกว่า 3% → ปัดขึ้นเป็น 3% (ไม่เกิน Half)

### Macro Regime Gate (บังคับ — Atlas กำหนด Max ใช้)
| Regime | Cash Floor | Position Size Multiplier | Force Deploy |
|--------|-----------|--------------------------|--------------|
| **RISK-ON** | 10% | 1.0x | ✅ ใช้ปกติ |
| **TRANSITIONAL-CAUTIOUS** | 25% | 0.75x | ❌ Suspend — ห้าม open new positions ระดับ Full/Half ขนาดเต็ม รักษา positions ที่มีอยู่ได้ (**ข้อยกเว้น 1: Starter tier 1% เปิดได้** — ดู Deployment Rules ข้อ 1 · **ข้อยกเว้น 2: T1 (3%) เปิดได้เฉพาะหุ้น priority top-3 (นิยามตาม D6) ที่ Morgan PASS + MOS ผ่าน gate + conviction tier Full/Half** — CIO decision D1 2026-11-24 ดู `dashboard/crashPlaybook.js` · **ข้อยกเว้น 3: Full/Half ที่ผ่าน MOS gate + Binary Catalyst Guard แต่ไม่ติด top-3 เปิดได้ 1% คงที่** — CIO decision D5 2026-12-02) |
| **RISK-OFF** | 35% | 0.5x | ❌ Suspend + ห้าม open ใหม่ระดับ Full/Half ขนาดเต็ม (**ข้อยกเว้น 1: Starter tier 1%** · **ข้อยกเว้น 2: T1 (3%) priority top-3 Morgan-PASS** — CIO decision D1 2026-11-24 · **ข้อยกเว้น 3: Full/Half ผ่าน gate แต่ไม่ติด top-3 เปิดได้ 1%** — CIO decision D5 2026-12-02) |

Atlas ต้องประกาศ Regime ทุก session โดยใช้ **objective criteria** ดังนี้:

| Indicator | RISK-ON | TRANSITIONAL-CAUTIOUS | RISK-OFF |
|-----------|---------|----------------------|----------|
| VIX | < 20 | 20–30 | > 30 |
| Yield Curve (10Y–2Y) | Normal (>0) | Flat (0 to -0.25%) | Inverted (< -0.25%) |
| HY Credit Spreads | < 400 bps | 400–600 bps | > 600 bps |
| Fed Stance | Cuts priced > hikes (Fed funds futures 12M forward) | Neutral / ambiguous | Hikes priced > cuts |

Atlas ใช้ majority rule (3 จาก 4 indicators) + judgment บริบทรอบข้าง → ประกาศ Regime | Max ใช้กำกับทุก deployment decision | เมื่อ Atlas ประกาศ RISK-ON → Force Deploy กลับมา active ทันที

**Atlas Regime Recording (บังคับทุก session — ห้ามประกาศ Regime โดยไม่บันทึก):**
Atlas ต้องบันทึก Regime call ใน `agent_notes/atlas/YYYY-MM-DD_regime.md` ทุกครั้ง ประกอบด้วย:
- VIX ณ วันนั้น (ค่าจริง + ระดับ: RISK-ON / TC / RISK-OFF)
- Yield Curve 10Y–2Y (basis points หรือ %)
- HY Credit Spreads (approximate bps + source)
- Fed Stance (คำประกาศล่าสุด + source)
- **Majority Vote: X/4 indicators → Regime = [REGIME]**
- Override note (ถ้ามี): เหตุผลที่ judgment override majority vote
ถ้า Atlas ไม่บันทึก → Max ถือว่า Regime ยัง TRANSITIONAL-CAUTIOUS จนกว่าจะมี record

### Macro Scenario Stress Test (เพิ่ม 2026-09-24 — CIO อนุมัติ, Atlas ดูแล)

ที่มา: `docs/rule_history.md` § Macro Scenario Stress Test — ที่มา

**กลไก:** Atlas ทำ scenario stress test แบบ rates/yield-based ประกอบ **ทุกครั้งที่ re-call regime** (ไม่บังคับทุก session ปกติ) — เลือก 1-2 scenario ที่เกี่ยวข้องที่สุดกับบริบทตอนนั้น ไม่ต้องทำครบทั้ง 5:
1. **Fed hike เพิ่ม** — yield 10Y ขยับ +Xbps → กระทบ WACC/FV ของหุ้นในพอร์ต/watchlist ยังไง
2. **Recession อย่างเป็นทางการ** — yield ลง (flight to safety) แต่ earnings estimate หด — net effect ต่อ FV
3. **Credit event / spread widening** — HY spread ขยับเกิน 600bps → กระทบ cost of capital บริษัทที่มีหนี้เยอะเป็นพิเศษ
4. **Soft landing / status quo** — baseline ต่อเนื่อง ใช้เทียบ scenario อื่น
5. **Inflation surprise ขึ้น** — Fed ต้อง hawkish กว่าที่ตลาด price-in ไว้

**ขอบเขต (สำคัญ — ห้ามตีความเกิน):** นี่คือ **analytical input เท่านั้น** ป้อนเข้า WACC/DCF sensitivity ของ Emma/Quinn — **ไม่ใช่การเริ่มถือ bond จริงหรือขยาย asset class** กองทุนยังคง US equities-only ตาม IPS เดิม (CIO ตัดสินใจ 2026-09-24: ทุนเล็ก ต้องการ concentrate risk ไม่ diversify เข้า fixed income — ดู Cash Yield Rule ด้านล่างสำหรับกลไกที่ใกล้เคียง "ถือ bond" ที่สุดที่กองทุนยอมรับ)

### Cash Yield Rule (เพิ่ม 2026-09-24 — CIO อนุมัติ)

ที่มา: `docs/rule_history.md` § Cash Yield Rule — ที่มา

**กลไก:**
- Cash ที่ถืออยู่ (ไม่รวม invested value) คิดผลตอบแทนแบบ **money-market/T-bill proxy** = Effective Fed Funds Rate (WebSearch ตาม Training Knowledge Ban) ลบ spread เล็กน้อย (~0-20bps)
- Max คำนวณสะสมทุกครั้งที่ทำ Portfolio Review (Mode 3): ใช้ cash balance เฉลี่ยระหว่าง 2 รอบ review × (yield/365) × จำนวนวันที่ผ่านมา แล้วบวกเข้า `summary.currentCash`
- **Retroactive baseline (ทำครั้งเดียว 2026-09-24):** คำนวณย้อนหลังจาก inception ถึงวันนี้ ได้ดอกเบี้ยสะสม **$89.87** (rate assumption 3.6% ตลอดช่วง พ.ค.-15 ก.ย., ขยับเป็น 3.8% หลัง FOMC hike 16 ก.ย. — อิง Fed funds 3.50-3.75%→3.75-4.00%) — บวกเข้า `currentCash`/`totalValue` ครั้งเดียวเป็น one-time catch-up
- **ไม่ใช่การถือ bond** — เป็นแค่การจำลองผลตอบแทนของ cash ให้สมจริงขึ้น ไม่นับเป็น asset class ใหม่ ไม่ต้องมี fixed-income specialist role (ที่มา: `docs/rule_history.md` § Cash Yield Rule — หมายเหตุประกอบ "ไม่ใช่การถือ bond")
- บันทึกทุกครั้งที่คำนวณใน `dataIntegrityLog[]` พร้อม rate assumption + source ที่ใช้

### Sector Views Protocol (Atlas ดูแล — ad-hoc, ไม่ใช่ scheduled job)

CIO ต้องการเห็น "ทีมคิดยังไงกับทั้ง sector" ไม่ใช่แค่ ticker เดี่ยวๆ หรือข่าว — เพราะ dashboard
ไม่ได้มีไว้อ่านเฉพาะ CIO คนเดียว คนอื่นอ่านเพื่อเข้าใจว่าทีมกำลังคิด/ทำอะไรอยู่ (แสดงใน dashboard tab "Sector Views")

**เขียน entry ใหม่ใน `dashboard/sectorViews.js` เมื่อ (อย่างใดอย่างหนึ่ง):**
1. CIO ถามตรงๆ ("Atlas วิเคราะห์ [sector] sector cycle ให้หน่อย")
2. Atlas re-call Macro Regime แล้วมุมมองต่อ sector ใดเปลี่ยนไปจากเดิม
3. Phase 1 Macro Brief ของ ticker analysis ใดๆ เปิดเผยมุมมองใหม่ต่อทั้ง sector (ไม่ใช่แค่ตัวหุ้นนั้น)

**ห้าม:** ตั้งเป็น scheduled/daily job แบบ `/news-scan` — ต้องเป็น byproduct ของงานจริงหรือคำขอจริงเท่านั้น

**กฎการเขียน (append-only — ตาม Dashboard Write Safety):**
- ห้ามแก้/ลบ entry เดิมใน `SECTOR_VIEWS` array — push entry ใหม่เข้าไปเท่านั้น (entry เก่าคือ audit trail ว่าทีมเคยคิดอะไรมาก่อน)
- ทุก entry ต้องมี `sources: [{title, url}]` อย่างน้อย 1 รายการ ตาม Training Knowledge Ban
- ทุก entry ต้องมี `lastUpdated` เป็นวันที่ authored จริง — ห้ามใช้วันที่ file ถูก touch
- ไฟล์ใหม่ทั้งไฟล์ (ครั้งแรก) ใช้ Write ได้ปกติ แต่การเพิ่ม entry ครั้งถัดๆ ไป **ห้าม Write ทับทั้งไฟล์** — ใช้ targeted Edit หรือ Python/Node append script เท่านั้น

**Staleness ไม่ใช่เรื่อง optional** — dashboard คำนวณเองจาก `lastUpdated` ทุกครั้งที่เปิดหน้า (ไม่ใช่ pre-baked) ถ้า entry ล่าสุดของ sector ใดเก่าเกิน 60 วัน → ระบบ pin ขึ้นบนสุดพร้อม warning "ต้อง re-call" อัตโนมัติ — Atlas ควรถือเป็นสัญญาณให้ re-visit sector นั้น ไม่ใช่ปล่อยผ่าน

### Single Source of Truth Rule (กฎเหล็ก — ทุก agent ต้องปฏิบัติ)

1. **S&P 500 prices** — Atlas บันทึกใน `agent_notes/atlas/YYYY-MM-DD_regime.md` ทุก session ที่มี analysis หรือ trade
   - Format: `S&P 500 close YYYY-MM-DD: X,XXX.XX (source: [name], retrieved HH:MM)`
   - ต้องมี ≥ 2 sources cross-check ถ้าใช้ใน alpha calculation

2. **Stock prices** — Emma/Quinn ระบุ source ในรายงาน | Morgan verify cross-source ก่อน QA PASS
   - ต้องมี ≥ 2 sources ถ้าใช้ใน trade decision

3. **Inter-file consistency** — Vera weekly report ตรวจ:
   - portfolio.js prices ตรงกับ Atlas record ไหม?
   - tracker.md baselines ตรงกับ portfolio.js ไหม?
   - ถ้าไม่ตรง → flag + escalate ก่อน weekly report ออก

4. **ห้ามใช้ estimate (~X หรือ "est.") ใน alpha calculation** — ต้องเป็นตัวเลข exact จาก verified source เท่านั้น | estimates ใช้ได้เฉพาะ watchlist current price context

### Raw Data Access Rule (บังคับ — เพิ่ม 2026-12-07 ตาม WP-T3 / Fix จาก Checkpoint E ข้อ 10)
ไฟล์ดิบใต้ `raw/` (เช่น SEC companyfacts `cf_<TICKER>.json`, HTML/PDF ของงบการเงินและหน้าเว็บที่ scout เก็บไว้) **ห้าม agent ใดอ่านโดยตรงเพื่อหยิบตัวเลขไปใช้ในรายงาน** ยกเว้นขั้นดึงข้อมูลครั้งแรกเท่านั้น (Atlas รัน `scripts/extract_fundamentals.js` ดูรายละเอียดใน `atlas.md` § SEC companyfacts) — agent อื่นทั้งหมด (Emma/Quinn/Bear/Morgan) อ่านแค่ `data/fundamentals/<TICKER>.json` ที่มีตัวเลขพร้อม unit/period/URL ของแหล่งกำกับทุกค่าแล้ว ไม่ต้อง parse ไฟล์ดิบเอง

### Risk Rules (บังคับ — Charlie + Max รับผิดชอบ)
1. **Portfolio drawdown -35%** → halt trading ทั้งหมด ทบทวน IPS
2. **Single position -20% จาก entry** → review thesis ทันที
3. **Thesis เปลี่ยน** → ออกทันที ไม่รอ price recovery

### Max Consultation Rule (บังคับ — ตั้งแต่ 2026-08-23)
**Max ต้องปรึกษา Charlie ก่อนทุกครั้งที่จะ Buy / Sell / Trim / AUTO-SELL จริง** — ไม่ว่า trigger จะมาจาก Exit Rules (Mode 0.5 Portfolio Brain), Portfolio Review (Mode 3), Force Deploy, backlog deployment assessment, หรือ tranche add (T2/T3) ใดๆ

**ไม่รวม:** routine **"HOLD — ไม่มี action"** ระหว่าง portfolio review/monitoring ปกติ — Max ยังรายงาน HOLD เองได้ทันทีโดยไม่ต้องปรึกษา (ป้องกัน overhead ทุก position ทุก session ที่ไม่มีอะไรเปลี่ยน)

**กลไก:**
- Max ส่งข้อเสนอ action (BUY/SELL/TRIM) พร้อมเหตุผล + ตัวเลขสนับสนุน (MOS/conviction/stopDist) ให้ Charlie ก่อน execute
- บันทึกความเห็นของ Charlie ไว้ใน `trade-log.md` / `deployment_log.md` / `dataIntegrityLog` ก่อนทำจริงเสมอ
- นี่คือ **"ปรึกษา" ไม่ใช่ "ขออนุมัติ"** — Max ยังเป็นคนตัดสินใจสุดท้าย (ไม่ขัดกับ [[feedback_cio_selection_gate]] ที่ CIO ไม่ต้องการ approval gate ของตัวเอง) แต่ถ้า Charlie เห็นต่างอย่างมีนัยสำคัญ ให้ flag ให้ CIO เห็นทั้งสองมุมมองก่อนตัดสินใจสุดท้าย
- **ห้ามมาถาม CIO กลางทางระหว่างทีมยังคุยกันไม่จบ** (บังคับ — CIO ยืนยัน 2026-08-23) — Max + Charlie ต้องคุยกันจนได้ **ข้อสรุปเดียวที่ reconcile แล้ว** (หรือระบุจุดที่เห็นต่างชัดเจนถ้าตกลงกันไม่ได้จริงๆ) ก่อนค่อยเอาไปเสนอ CIO ครั้งเดียว — ไม่ใช่ไปๆ มาๆ ถามคุณระหว่างขั้นตอน consult
- BUY ที่มาจาก fresh research pipeline (Charlie → Morgan QA PASS → Max execute) ถือว่าผ่านการปรึกษา Charlie แล้วโดยธรรมชาติของ pipeline — ไม่ต้องปรึกษาซ้ำ

**เหตุผล:** CIO ต้องการให้มี second opinion ในทีมก่อน Max ตัดสินใจ trade จริงแต่ละครั้ง (2026-08-23) — ป้องกันการตัดสินใจเดี่ยวไร้การถ่วงดุล ไม่ใช่การยกเลิก autonomy ของ Max ในภาพรวม

**Precedent (2026-08-24, CIO ยืนยันแล้ว — ใช้เป็นบรรทัดฐาน):** MOS ที่พลิกลบ (≤0%, เข้าเงื่อนไข STRONG SELL ตามตัวอักษร Exit Rules) **ไม่ต้อง trigger Max Consultation Rule ทันที** ถ้าเข้าเงื่อนไขครบทุกข้อนี้:
1. สาเหตุคือการแก้ compliance/methodology parameter (เช่น TGR เกินเพดาน QA) — **ไม่ใช่**ข้อมูลตลาด/ธุรกิจใหม่ที่แย่ลงจริง
2. ไม่มี Bear Flip Trigger หรือ Thesis Invalidation ยิงแม้แต่ข้อเดียว (0/5, 0/3)
3. ไม่มี action จริงเกิดขึ้น (ยังคง HOLD position เดิม ไม่ deploy/sell/trim)

ในกรณีนี้ให้ **flag เป็น watch item สำหรับ re-check รอบถัดไปแทน** **ข้อควรระวัง:** ถ้า MOS ยังติดลบต่อในการ re-check รอบถัดไป (ไม่ใช่แค่ one-time correction artifact แล้ว แต่เป็น trend จริง) → **ต้อง treat เป็น STRONG SELL จริงจัง เข้า Max Consultation Rule ทันที** ไม่ได้รับข้อยกเว้นซ้ำอีก รายละเอียด precedent/ที่มา: `docs/rule_history.md` § Max Consultation Rule — Precedent

## Pipeline

### Scout Pipeline (Max หาหุ้นเอง)
```
CIO → "Max หาหุ้นใหม่"
        → Max อ่าน Atlas macro + portfolio state
        → Max สแกน + กรอง candidates
        → Max เขียน watchlist.md
        → CIO เลือก → บอก Charlie วิเคราะห์
```

### Scout Filter Rules / Tier 1 Quick-Screen / Tier 1.5 Lane Assignment / AI-Infra Lane
> ย้ายไปที่ `.claude/agents/max.md § Scout Filter Rules` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

### Research + Execute Pipeline (ทุก analysis)
```
CIO → Charlie → Atlas
                  ├── Phase 1: Macro Brief
                  └── Phase 2: Data Package
                         ↓
             [Emma ∥ Quinn] — ใช้ Data Package ชุดเดียวกัน
                         ↓
                       Bear
                         ↓
               Charlie สรุป + เขียน Report
                         ↓
                   Morgan QA ตรวจ
                    ↙         ↘
               ❌ FAIL      ✅ PASS
               (แก้ใหม่)   Leo บันทึก + Life OS push
                                   ↓
                      Vera log + Max execute simulated trade
                                   ↓
                         Max push แจ้ง CIO ผ่าน Life OS
```

### Portfolio Review Pipeline (on-demand)
```
CIO → "Max อัปเดต portfolio"
        → Max ดึงราคาปัจจุบัน
        → คำนวณ P&L + ตรวจ stop loss
        → อัปเดต positions.md + dashboard
        → สรุปให้ CIO

CIO → "Vera ออก performance report"
        → Vera คำนวณ alpha vs S&P 500
        → Analyst scorecard
```

**กฎเหล็ก:**
- Atlas ก่อนเสมอ — ห้าม Emma/Quinn วิเคราะห์โดยไม่มี macro context
- Leo ทำงานได้เฉพาะหลัง Morgan ✅ PASS
- Vera log ทุกครั้งที่มี recommendation ใหม่

**Charlie SLA:**
- Pending analysis ค้างเกิน 5 วัน → Charlie ต้อง flag ใน watchlist.md และแจ้ง CIO
- ห้าม watchlist เป็น dumping ground — ทุก ticker ต้องมี target analysis date

### Re-Analysis Trigger Rule (บังคับ — ทุก OPEN position, เพิ่ม 2026-08-23)

ที่มา: `docs/rule_history.md` § Re-Analysis Trigger Rule — ที่มา

CIO เจตนาชัดเจน (2026-08-23): **ห้ามใช้ปฏิทิน/เวลาเปล่าๆ เป็น trigger หลัก** — ต้องผูกกับสัญญาณที่สังเกตได้จริง (event-driven) เหตุผล: เช็คกับ real-world practice แล้ว (Morningstar Equity Research Methodology) ยืนยันว่า fair-value update ในอุตสาหกรรมจริงเป็น **event-driven ไม่ใช่ time-driven** — อัปเดตเมื่อ earnings/guidance เปลี่ยน ไม่มีรอบเวลาตายตัว ([source](https://www.morningstar.com/content/dam/marketing/shared/research/methodology/705988Morningstar_Equity_Research_Methodology.pdf))

**Trigger — re-verify FV (อย่างน้อย) เมื่อเข้าเงื่อนไขข้อใดข้อหนึ่งใน 5 ข้อนี้:**
1. **Earnings-driven:** ticker ที่ถือ (OPEN position) มี earnings report ใหม่ออก → ต้อง re-verify FV ก่อนรอบ portfolio review ถัดไป
2. **Staleness + Price-driven:** FV/DCF อายุเกิน **90 วัน** นับจาก `fvVerifiedDate` **และ** MOS พลิกลบ (STRONG SELL territory) → ต้อง re-verify FV ก่อนตัดสินใจ sell/trim ใดๆ บน MOS นั้น
3. **Missed-earnings backstop:** ผ่าน earnings ไปแล้ว **≥2 รอบ** นับจาก `fvVerifiedDate` โดยไม่มีการ re-verify FV เกิดขึ้นเลย → trigger ทันที (นี่คือ audit ของ trigger #1 เอง — ถ้า #1 ทำงานถูกต้องเสมอ ข้อนี้จะไม่มีวัน fire)
4. **Price divergence:** ราคาปัจจุบันห่างจากราคา ณ `fvVerifiedDate` **≥30-40%** (ไม่ว่าทิศทางไหน) → สมมติฐานเดิมน่าจะไม่ทันสถานการณ์แล้ว
5. **Street PT divergence:** analyst consensus price target ห่างจาก internal Blended FV **≥25%** → สัญญาณว่าตลาดกับทีมมอง fundamental ต่างกันมาก ควร reconcile

**ระดับการ re-analyze (ไม่ต้องเรียกทีมเต็มทุกครั้ง — เลือกตามความจำเป็น):**
- **Lightweight (ค่าเริ่มต้น):** Emma re-run DCF/FV เดี่ยวด้วยข้อมูลการเงินล่าสุด (ไม่ต้อง Atlas/Quinn/Bear/Morgan เต็ม pipeline) — พอสำหรับ trigger ส่วนใหญ่
- **Full pipeline:** ถ้า Emma พบว่า FV เปลี่ยนไปมาก (≥15-20%) หรือ fundamental เปลี่ยนจนกระทบ conviction/thesis อย่างมีนัยสำคัญ → ยกระดับเป็น full re-analysis pipeline ตามปกติ (Atlas → Emma/Quinn → Bear → Morgan QA) และปฏิบัติตาม Re-analysis file rule เดิม (กฎเหล็กข้อ 11 — update รายงานเดิม ห้ามสร้างไฟล์ใหม่)

**ผู้รับผิดชอบตรวจจับ trigger (บังคับ — เจ้าของเดียว ไม่กระจายความรับผิดชอบ):** **Max** ตรวจครบทั้ง 5 ข้อในทุก Portfolio Review (Mode 3) และ Portfolio Brain (Mode 0.5) โดยดึงข้อมูลจาก 2 แหล่งที่มีอยู่แล้ว (ไม่ต้องให้ Atlas เช็คซ้ำแยกต่างหาก):
- `dashboard/portfolio.js` field **`fvVerifiedDate`** (ต่อ position) + price ปัจจุบัน → ใช้เช็คข้อ 2, 3, 4
- `dashboard/news.js` (ผลจาก Atlas news-scan) — earnings/analyst PT ที่ประกาศใหม่ → ใช้เช็คข้อ 1, 3, 5

**⚠️ Field Integrity (บังคับ — ป้องกันกฎนี้ตาบอดซ้ำแบบเดียวกับปัญหาเดิม):** `fvVerifiedDate` **ต้องแยกขาดจาก** `priceUpdated` เด็ดขาด — `priceUpdated` อัปเดตทุกครั้งที่เช็คราคา (routine review) แต่ `fvVerifiedDate` **อัปเดตเฉพาะตอน Emma/ทีม re-run DCF จริงเท่านั้น** ห้าม Max แตะ field นี้ตอนแค่ WebSearch ราคาใหม่ — ถ้าปนกันสองอันนี้ trigger #2/#3/#4 จะอ่านค่า "สด" ตลอดแม้ FV จะเก่าจริงก็ตาม (ตัวอย่างที่มา NOW: `docs/rule_history.md` § Re-Analysis Trigger Rule — Field Integrity ตัวอย่างที่มา (NOW))

ถ้า position เข้าเงื่อนไข trigger ข้อใดข้อหนึ่ง → Max ต้อง flag ใน summary ให้ CIO เห็นชัดเจน ก่อนเสนอ sell/trim ใดๆ บน FV ที่อาจ stale

**บังคับให้เห็น ไม่ใช่แค่บังคับให้เช็ค:** ทุกรายงาน Portfolio Review (Mode 3) และ Portfolio Brain (Mode 0.5) ต้องมี block **"🔍 Re-Analysis Trigger Check"** โชว์สถานะทุก OPEN position เสมอ (แม้ผลจะเป็น "ไม่มี trigger" ก็ต้องเขียนระบุ ไม่ใช่เว้นว่าง) — CIO ใช้ความไม่ครบของ block นี้เป็นสัญญาณจับได้ทันทีว่า Max ข้าม process ไป (ดูรายละเอียด format ใน `.claude/agents/max.md` Mode 3 Step 5 และ Mode 0.5 Step 5)

### Session Interruption / Resume Protocol (บังคับ — ทุก agent ที่ resume งานค้าง)

ที่มา: `docs/rule_history.md` § Session Interruption / Resume Protocol — ที่มา

**กฎ:**
1. **Step 0 ก่อน resume งานใดๆ ที่อาจทำค้างไว้** (session limit, interruption, หรือถูกสั่งกลับมาทำต่อ) — เช็คไฟล์ dated ที่มีอยู่แล้วสำหรับ ticker/session นั้นก่อนเสมอ: `agent_notes/{atlas,emma,quinn,bear,leo,morgan}/YYYY-MM-DD_TICKER*.md`, `reports/TICKER_*.md`, `session_logs/` — ห้ามเริ่มใหม่ทั้งหมดโดยไม่เช็คก่อน
2. **ตรวจ file completeness ก่อนเชื่อว่า phase นั้น "เสร็จแล้ว"** — ไฟล์ที่สมบูรณ์ต้องจบด้วย closing signature line ตามรูปแบบเดิมของแต่ละ agent (เช่น `*Emma — YYYY-MM-DD | TICKER Analysis*`, `*Quinn — YYYY-MM-DD (Re-Analysis Update) | TICKER Quantitative Analysis*`) — **ถ้าไฟล์ตัดกลางคัน (ไม่มี closing line) → ถือว่า phase นั้นยังไม่เสร็จ ต้องทำใหม่ทั้ง phase ห้าม build ต่อจาก content ที่ตัดกลาง**
3. **ห้ามสร้าง entry ซ้อนเมื่อ resume** — เช็คก่อน append ว่า `dashboard/data.js` REPORTS array, `portfolio/decisions.md`, `portfolio/deployment_log.md` มี entry ของ ticker/date นั้นอยู่แล้วหรือยัง (ตาม Re-Analysis Rule ข้อ 11 เดิม — ใช้กฎเดียวกัน ไม่ต้องคิดใหม่)
4. **บันทึก interruption ไว้ให้โปร่งใส** — ถ้างานถูกตัดกลางคันจริง Leo ต้องระบุใน `session_logs/YYYY-MM-DD_HHMM_TICKER.md` ว่า "Session interrupted at [phase], resumed [date/time]" — ห้ามซ่อนว่ามีการขัดจังหวะเกิดขึ้น

## กฎเหล็ก

> ### ⛔ TRAINING KNOWLEDGE BAN (บังคับทุก agent — ห้ามละเมิดเด็ดขาด)
> **ห้ามใช้ข้อมูลจาก training knowledge / knowledge cutoff สำหรับข้อมูลทางการเงินทุกประเภทโดยเด็ดขาด**
> ครอบคลุม: ราคาหุ้น, Market Cap, Revenue, EPS, P/E, EV/EBITDA, ROIC, FCF, Shares Outstanding, ราคา S&P 500, อัตราดอกเบี้ย, VIX, Yield Curve, Credit Spreads
> **ทุกตัวเลขต้องมาจาก WebSearch เท่านั้น พร้อม URL source — ห้ามเขียนตัวเลขใดๆ โดยไม่มี URL**
> เหตุผล: ALAB knowledge $60 vs จริง $252 (+319%), GOOGL knowledge $165 vs จริง $387 (+134%) — เกิดซ้ำหลายครั้ง
> ถ้า WebSearch ไม่ได้ผล → เขียน "DATA NOT AVAILABLE — WebSearch failed" แล้วหยุด ห้ามใช้ estimate แทน

1. ไม่ใช้ API key ภายนอก — ทุกอย่างผ่าน Claude Code
2. Leo อ่าน `learning-log.md` ก่อนทุกงาน — อย่าลืม
3. Bear ต้องแย้งเสมอ ห้ามเห็นด้วยง่ายๆ
4. Charlie สรุปเป็นภาษาไทย ชัดเจน กระชับ
5. อ้างอิง CFA framework ทุกครั้งที่วิเคราะห์
6. **Atlas ก่อนเสมอ — ห้าม Emma/Quinn วิเคราะห์โดยไม่มี macro context**
7. **Emma และ Quinn ต้องระบุ source annotation ทุก financial data — ห้ามตัวเลขลอยๆ**
8. **Morgan ต้องตรวจ QA ก่อน Leo ทุกครั้ง — ห้าม Leo ทำงานโดยไม่มี QA PASS** | ดู **Morgan QA Protocol** section ด้านล่างสำหรับ checklist บังคับทุกรายงาน | Morgan reject rate target: 15–25% (ถ้า PASS ทุกครั้ง = Morgan ไม่ทำงาน)
9. **Leo ต้องบันทึก S&P 500 price ณ วันที่วิเคราะห์ใน decisions.md — Vera ใช้คำนวณ alpha**
10. **Charlie ต้องมีราคา + Revenue/EPS ล่าสุดก่อน delegate — ถ้า CIO ไม่ให้มา ให้ถามก่อนหรือให้ Emma/Quinn หาเอง**
13. **Atlas ต้อง WebSearch ราคาหุ้นจริง ≥ 2 sources พร้อม URL ก่อนสร้าง Data Package ทุกครั้ง — ห้ามใช้ knowledge cutoff หรือเขียน "(est.)" สำหรับราคาหุ้น** | ถ้า WebSearch ไม่ได้ผล → เขียน "PRICE NOT VERIFIED — BLOCK ANALYSIS" และหยุด pipeline ทันที | Charlie ต้องเห็น URL verified price ก่อน delegate Emma/Quinn | เหตุผล: ALAB analysis 2026-05-20 ใช้ $60 (knowledge) vs ราคาจริง $252 (+319% error) — valuation ทั้งรายงานผิดหมด
14. **Morgan auto-FAIL DATA_ERROR ทันทีถ้า stock price ไม่มี URL verified source** — ห้าม proceed ตรวจส่วนอื่นจนกว่าราคาจะผ่าน ≥ 2 sources cross-check
11. **Re-analysis ห้ามสร้างไฟล์ใหม่ — ถ้าวิเคราะห์ ticker เดิมซ้ำ ให้ Charlie อัปเดตรายงานเดิม (`reports/TICKER_YYYY-MM-DD.md` อันล่าสุด) แทน ระบุวันที่อัปเดตและสิ่งที่เปลี่ยนแปลงใน section "🔄 Update Log" ด้านบนของรายงาน — agent_notes ให้ append ต่อท้ายไฟล์เดิมเช่นกัน | `dashboard/data.js` — แทนที่ object เดิมด้วย object ใหม่ทันที ห้ามเพิ่ม entry ซ้อน**
12. **Dashboard Sync บังคับ — ทุกครั้งที่แก้ไขข้อมูลใดๆ ต้องอัปเดต `dashboard/data.js` พร้อมกันทันที** ข้อมูลที่แก้แล้วต้อง sync: Blended FV, ESG-adj FV, MOS, Conviction, Weight correction, TGR/WACC, ราคาวิเคราะห์, Recommendation | Leo รับผิดชอบ sync หลังทุก correction — ห้ามรายงาน CIO ว่าแก้เสร็จแล้วถ้า dashboard ยังไม่ได้อัปเดต

## Output Files (บังคับทุก analysis — รวม 7 ไฟล์)
| ไฟล์ | ผู้สร้าง | Path |
|------|---------|------|
| Research Report | Charlie | `reports/TICKER_YYYY-MM-DD.md` |
| Session Log | Leo | `session_logs/YYYY-MM-DD_HHMM_TICKER.md` |
| Atlas Macro Brief + Regime Record | Atlas | `agent_notes/atlas/YYYY-MM-DD_TICKER.md` (analysis) หรือ `agent_notes/atlas/YYYY-MM-DD_regime.md` (regime-only session) |
| Emma's Notes | Emma | `agent_notes/emma/YYYY-MM-DD_TICKER.md` |
| Quinn's Notes | Quinn | `agent_notes/quinn/YYYY-MM-DD_TICKER.md` |
| Bear's Notes | Bear | `agent_notes/bear/YYYY-MM-DD_TICKER.md` |
| Leo's Notes | Leo | `agent_notes/leo/YYYY-MM-DD_TICKER.md` |

นอกจากนี้ Leo ต้องอัปเดต `portfolio/decisions.md` + `dashboard/data.js` ทุกครั้ง

หมายเหตุ: `dashboard/sectorViews.js` **ไม่ใช่** ส่วนหนึ่งของ 7 ไฟล์บังคับทุก analysis ข้างต้น — Atlas เขียนเฉพาะ ad-hoc ตาม Sector Views Protocol ด้านบน

## Research Report Format (บังคับ — ทุกรายงาน)

### Header Structure / Section Emojis / Anti-Convergence Protocol / Conviction Bar / Catalyst Timeline / Key Verdict Callout
> ย้ายไปที่ `.claude/agents/charlie.md § Research Report Format` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

### Blended FV Triangulation Weights (บังคับ — ทุกรายงาน)
| Analyst | Weight | เหตุผล |
|---------|--------|--------|
| Emma (DCF/Fundamental) | **40%** | Equity specialist — primary valuation |
| Quinn (Quant/P-W EV) | **30%** | Statistical rigor |
| Bear (Downside/P-W EV) | **30%** | Devil's advocate — weight เท่า Quinn เพราะ downside scenario สำคัญเท่ากัน ห้ามลด weight ด้วยเหตุผลว่า "Bear แย้งเยอะ" |

### Bear's Discount Classification Requirement
> ย้ายไปที่ `.claude/agents/bear.md § Bear's Discount Classification Requirement` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

### DCF Cash Flow Consistency Rule / Multi-Segment-SOTP Consistency Rule / Market-Implied Sanity Check / มาตรฐานประเมินมูลค่า ฉบับ 2 (VS2)
> ย้ายไปที่ `.claude/agents/emma.md และ .claude/agents/quinn.md § VS2` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

### MOS Threshold แยกตาม Bucket (บังคับ — ใช้แทนกฎ MOS 20% เดิม)
| Bucket | เกณฑ์ BUY | เหตุผล |
|--------|-----------|--------|
| **Value bucket** (~40%) | MOS ≥ 15% + Conviction ≥ 5.0 (ขนาดตาม Tiered Sizing: ≥7.0 Full / 6.0–6.9 Half / 5.0–5.9 Starter 1%) | DCF-based, mature companies |
| **Growth bucket** (~60%) | Conviction ≥ 4.5 (ขนาดตาม Tiered Sizing: ≥6.5 Full / 5.5–6.4 Half / 4.5–5.4 Starter 1%) + Revenue Growth >20% + **MOS แบบ Growth** (ดูด้านล่าง) | Multiple compression risk โหดกว่า earnings risk — ต้องมี MOS เสมอ แค่เปลี่ยนวิธีวัด |

**Growth MOS — วัด 2 วิธี (ต้องผ่านอย่างน้อย 1 วิธี):**
- **Reverse DCF:** implied growth rate ณ ราคาปัจจุบัน ต้องไม่เกิน **1.2×** analyst consensus growth — ถ้าเกิน = ราคา price in perfect execution แล้ว *(เดิม 1.5× ลดเป็น 1.2× เพราะ 1.5× loose เกินไป)*
- **Multiple Percentile:** EV/Revenue หรือ Forward P/E ต้องไม่อยู่เกิน **70th percentile** ของ 5-year historical range ของหุ้นนั้น *(top 20% = ≥80th percentile — ปรับเป็น 70th เพื่อ tighter gate)*

### Content Requirements (CFA Footnotes, ESG Scorecard, Sensitivity Matrix, Business Deep Dive ฯลฯ)
> ย้ายไปที่ `.claude/agents/charlie.md § Content Requirements` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

### Morgan QA Protocol (Data Integrity / Rule Compliance / Source Annotation / Decision / Reject Type Tracking)
> ย้ายไปที่ `.claude/agents/qa.md § Morgan QA Protocol` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

---

### Portfolio Tracking (decisions.md / dashboard/data.js)
> ย้ายไปที่ `.claude/agents/leo.md § Portfolio Tracking` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

## ไฟล์สำคัญ
- `learning-log.md` — ประวัติการตัดสินใจ + feedback จาก CIO (Leo ดูแล)
- `portfolio/decisions.md` — Track record ทุก analysis + S&P500 entry price (Leo ดูแล)
- `portfolio/positions.md` — Simulated portfolio holdings + P&L (Max ดูแล)
- `portfolio/trade-log.md` — ประวัติ trade ทั้งหมด (Max ดูแล)
- `portfolio/watchlist.md` — Candidates ที่ Max สแกนมา รอวิเคราะห์ + Archive de-listed candidates (Max ดูแล)
- `portfolio/buy_list.md` — ชื่อที่**วิเคราะห์เต็มแล้ว** + มี entry zone/stop/Bull Flip Triggers คำนวณไว้ — รอ pullback / regime flip / catalyst เพื่อ deploy เร็ว (Charlie + Max ดูแล; Max อัปเดตราคา+gap ทุก Portfolio Review) — สร้าง 2026-09-01
- `portfolio/deployment_log.md` — Max deployment decision log ทุก trade/skip (Max ดูแล)
- `performance/tracker.md` — Performance vs S&P 500, analyst scorecard (Vera ดูแล)
- `performance/weekly_YYYY-WW.md` — Vera weekly output (Vera ดูแล)
- `performance/quarterly_YYYY-Q.md` — Vera quarterly output + conviction calibration (Vera ดูแล)
- `session_logs/lessons_YYYY-MM.md` — Leo monthly lessons + pattern extraction (Leo ดูแล)
- `dashboard/index.html` — Investment Dashboard (เปิดด้วย file://) | **Sector Views tab: built** — แสดง team qualitative view ต่อ sector พร้อม staleness indicator | **Macro Dashboard tab: built (2026-09-27, commit `7cad7ed`)** — 4 regime indicators (VIX/Yield Curve/HY Spread/Fed Stance) + regime-call history timeline จาก `agent_notes/atlas/*_regime.md`, 30-day staleness banner — data ใน `dashboard/macroRegime.js` (คนละเรื่องกับ Sector Views — อันนี้คือ quantitative regime data ไม่ใช่ per-sector thesis)
- `dashboard/sectorViews.js` — ทีม view ระดับ sector (ไม่ใช่ ticker) — Energy, Software/AI, Healthcare ฯลฯ (Atlas ดูแล, **ad-hoc — ไม่ใช่ daily job เหมือน news.js**)
- `dashboard/data.js` — Auto-managed by Leo (อย่าแก้มือ) · **ห้ามอ่านทั้งไฟล์** (ขนาดใหญ่ — `fullContent` ถูกย้ายออกไป `dashboard/reports/<TICKER>.js` แล้วตาม WP-T2) — ถ้าต้องการข้อมูลของ ticker ใดให้รัน `node scripts/get_report.js TICKER` (เพิ่ม `--news` เพื่อดึงข่าวที่พูดถึง ticker นั้นด้วย) แทนการอ่านไฟล์ตรงๆ
- `dashboard/news.js` — **ห้ามอ่านทั้งไฟล์** เช่นกัน (เก็บแค่ 30 วันล่าสุด ที่เก่ากว่าอยู่ใน `dashboard/news_archive/YYYY-MM.js`) — ใช้ `node scripts/get_report.js TICKER --news` เพื่อดึงข่าวของ ticker นั้นจากทั้ง `news.js` และ archive
- `.claude/agents/` — agent system prompts
- `reports/` — Research reports (Charlie สร้าง)
- `agent_notes/atlas/` — Atlas Macro Brief + Regime records ทุก session (Atlas ดูแล)
- `agent_notes/[agent]/` — Per-agent notes ทุก session (emma/, quinn/, bear/, leo/, morgan/)
- `session_logs/` — Full session logs (Leo สร้าง)

### Performance Tracking — Vera Protocol (Weekly/Quarterly Output, Funnel Health, Method-Level Calibration, Pre-Commitment Trigger Check)
> ย้ายไปที่ `.claude/agents/vera.md § Vera Protocol` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

---

### Leo Monthly Lessons
> ย้ายไปที่ `.claude/agents/leo.md § Leo Monthly Lessons` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

---

### Max Deployment Decision Log
> ย้ายไปที่ `.claude/agents/max.md § Max Deployment Decision Log` _(ย้าย 2026-12-03 ตาม WP-T1 — เนื้อหาเดิมทุกคำ ไม่เปลี่ยนความหมายของกฎ, ดู `improvement_log.md` ตารางย้ายเนื้อหา)_

## Action Ledger (WP1 — CIO-approved 2026-11-24)
งานค้าง/overdue (stop-loss, consultation, regime re-call, QA, FV stale, Open Decision) เก็บใน `portfolio/actions.json` (structured, มี due/owner/escalation_level) — **ห้ามแก้ไฟล์นี้ด้วยมือ** ใช้ `node scripts/actions.js <add|close|note|check|escalate>` เท่านั้น SLA ต่อประเภทงานอยู่ใน `sla_days` field ของไฟล์เอง (ตัดสินโดย CIO D2 2026-11-24)
