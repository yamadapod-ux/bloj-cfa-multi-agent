# QA Report — DECK 2026-12-19 (Full VS2 Re-Analysis, ACT-0027)
**Reviewed by:** Morgan (QA Analyst)
**Status:** ❌ **FAIL (แก้เล็กน้อย — ไม่มี HIGH, MEDIUM 5 รายการ > เกณฑ์ 2)** · Decision ตาม qa.md = FAIL → ส่งกลับ Charlie · คาดว่า re-check รอบสองสั้น เพราะไม่มีข้อไหนเปลี่ยนคำแนะนำ **WAIT**
**ขอบเขตที่ตรวจ:** Update Log 2026-12-19 ใน `reports/DECK_2026-09-25_v2_full_pipeline.md` + Atlas (DECK + regime) + Emma + Quinn + Bear + CLAUDE.md (RULESET 2026-12-02) + `.claude/agents/qa.md` · อ่านไฟล์จริงบนดิสก์ทั้งหมด

---

## 📊 Data Quality Score: 8.0/10

| มิติ | คะแนน | หมายเหตุ |
|------|-------|---------|
| Source Quality (Tier) | 8/10 | ราคา/งบ/ratio = Tier 1–2 (Yahoo, StockAnalysis, press release, SEC R-pages) · Q3 guide + consensus + Morningstar FV + Sustainalytics = secondary/search summary (Tier 2B) แต่ถูก flag ครบ · **Update Log เองไม่มี URL inline** (ดู M3) |
| Data Freshness | 9/10 | ราคา/S&P ปิด 12/18 (≤3 วัน) · งบ Q2 FY27 (22 ต.ค.) = quarter ล่าสุด · Damodaran unlevered beta ม.ค. 2026 (stale, Atlas flag แล้ว → MEDIUM-level แต่ไม่ได้ใช้ตัดสิน) |
| DCF Assumptions | 8/10 | WACC 9.57% (7–13% ✓) · TGR 2.2% (≤3% ✓ ไม่ต้องใช้ conditional ceiling) · rev growth 3.8–5.4% vs 2Y CAGR 13.0% ✓ · discount ≥ Rf+3% (7.98%) ✓ · เลขคณิตคำนวณซ้ำถูกทุกตัว |
| Cross-agent Consistency | 7/10 | Quinn ใช้ shares 134.5M + lease method A ไม่ตรง lock/WACC (M2) · Atlas median ROIC ผิดแพร่ต่อ Emma/Quinn (Bear จับ, Charlie แก้ใน Update Log แล้ว แต่ notes ยังไม่มี erratum) |
| Atlas Integration | 8/10 | Regime TC สะท้อนใน sizing/Guard ถูก · rate sensitivity มีใน Emma/Quinn/Bear (WACC +50bp) · ref high S&P ใน regime record ใช้ค่า superseded (L3) |
| **Overall** | **8.0/10** | ≥6 ✓ — คะแนนไม่ใช่เหตุที่ FAIL แต่ FAIL เพราะ MEDIUM > 2 |

---

## ✅ Step 0 / 0.5 — Independent Verification (ทำก่อนอ่าน report)

| ตัวเลข | ใน Report | Morgan หาได้ | ต่างกัน | แหล่งที่ใช้ | ผล |
|--------|----------|-------------|--------|-----------|-----|
| ราคา DECK ปิด 18 ธ.ค. 2026 | $75.70 | **$75.70** (+1.72%, 4:00 PM EST) | 0.0% | WebFetch https://stockanalysis.com/stocks/deck/ **และ** https://finance.yahoo.com/quote/DECK/ (2 แหล่ง) | ✅ |
| 52W range | $71.44–$122.29 (−38.1%) | $71.44–$122.29 · 75.70/122.29−1 = −38.1% | 0.0% | Yahoo + SA | ✅ |
| Market cap | $10.10B | $10.104B · 75.70×133.48M = $10,104.6M | 0.0% | Yahoo | ✅ |
| S&P 500 ปิด 12/18 | 7,301.33 | **7,301.33** (+104.73, +1.5%) · 12/17 close 7,196.60 ตรง Atlas | 0.0% | WebFetch https://wtop.com/news/2026/12/how-major-us-stock-indexes-fared-friday-12-18-2026/ + Max positions.md (Yahoo/CoinCodex) | ✅ |
| Q2 FY27 revenue | $1,481M (+3.5%) | $1.481B +3.5% (cc +2.8%) | 0% | Press release https://finviz.com/news/406824/... | ✅ |
| Q2 FY27 EPS diluted | $2.31 (ex-refund 2.03) | $2.31 incl. $0.28 refund → ex 2.03 | 0% | เดียวกัน | ✅ |
| TTM revenue | $5,578M | 1,958+1,119+1,020+1,481 = 5,578 | 0% | คำนวณซ้ำ | ✅ |
| FY27 guide | $5.700–5.725B · EPS $7.80–7.95 · refund $87.9M+$4.7M interest (ถึง 8 ต.ค.) · GM 58.5% · SG&A 35.5% · OM 23% · tax 23% · buyback $1.0B · refund EPS $0.52 | ตรงทุกตัว (HOKA HSD / UGG LSD ✓; HOKA $677.2M +6.8%, UGG $786.4M +3.5%; diluted wtd shares 135.3M; cash $1.210B; lease 80.2+459.3 = 539.5) | 0% | เดียวกัน | ✅ |
| Q3 FY27 EPS guide | $3.52–3.60 (ex-refund 3.28–3.36) | $3.52–3.60 vs consensus $3.70 ✓ | 0% | https://www.tikr.com/blog/deckers-sinks-5-on-sales-outlook-cut-as-it-keeps-full-price-discipline-amid-rival-discounting (secondary) | ✅ (EPS) · ⚠️ revenue "LSD" ยังไม่ยืนยัน primary |
| USTR Section 301 Vietnam | "ประกาศ **3 ธ.ค.** · up to 35% · 20% ถ้ามีข้อตกลง · hearing 25 ม.ค. 2027" | **USTR press release ลงวันที่ 25 พ.ย. 2026** · up to 35% net of existing 301 · "would consider 20%" ถ้า Agreement on Reciprocal Trade · comments/appear 5 ม.ค. 2027 · hearing 25 ม.ค. 2027 · ไม่มี effective date · USTR ระบุ "textiles, apparel, **and footwear**" เป็นภาคที่ practices ของเวียดนามเสียหายเป็นพิเศษ แต่ไม่ได้ระบุว่า footwear อยู่ในรายการ exempt | วันที่ผิด (L1) · อัตรา/hearing ถูก | WebFetch https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-makes-determinations-and-proposes-actions-14-section-301-investigations-relating-structural · https://www.vietnam-briefing.com/news/vietnam-us-trade-talks-tariff-update.html/ · https://english.vov.vn/en/economy/us-proposes-up-to-35-tariff-on-vietnamese-goods-possible-cut-to-20-post1353317.vov | ⚠️ L1 |
| วันงบ Q3 FY27 | 27–28 ม.ค. 2027 (ยังไม่ยืนยัน) | ยังไม่มี press release ประกาศวัน (ปีก่อนประกาศ 20 ม.ค. → call พฤหัสฯ 29 ม.ค. 2026) · StockAnalysis แสดง **"Est." 28 ม.ค. 2027** · 28 ม.ค. 2027 = พฤหัสฯ ✓ | — | WebSearch + https://stockanalysis.com/stocks/deck/ | ✅ report flag "ยังไม่ยืนยัน" ถูกต้อง ซื่อสัตย์ |

**สรุป Step 0/0.5: ผ่านทั้งหมด — ไม่มี HIGH ด้าน price/financial data**

---

## ✅ รายการที่คำนวณซ้ำแล้ว "ถูก" (ทำจริงด้วยมือ ไม่ได้เชื่อไฟล์)

| รายการ | ผลคำนวณ Morgan | ตรง report? |
|---|---|---|
| Blended FV 0.40×111.12 + 0.30×102.25 + 0.30×89.14 | 44.448 + 30.675 + 26.742 = **101.865 → $101.87** | ✅ |
| Weight 40/30/30 | ตรง CLAUDE.md § Blended FV (RULE-ID BLENDED-FV-WEIGHTS) และ Rule Classification Table (Return-side ล็อก) | ✅ |
| MOS สูตรบ้าน (FV−P)/FV: Blended | (101.865−75.70)/101.865 = **25.69% → +25.7%** | ✅ |
| MOS Emma / Bear | 35.42/111.12 = **31.9%** · 13.44/89.14 = **15.1%** | ✅ |
| Quinn "discount-to-FV" | 26.55/102.25 = **26.0%** (upside FV/P−1 = 35.1%) | ✅ (ดู L3 เรื่องการปนสูตร) |
| Conviction เฉลี่ย | (6.0+6.0+6.5)/3 = **6.167 → 6.17** | ✅ |
| Tier (Value bucket) | 6.0–6.9 = **Half** (MOS ≥15% ✓) | ✅ ตาม CLAUDE.md Deployment Rules ข้อ 1 |
| Bear P-W | 23.832 + 34.6115 + 22.395 + 8.304 = **89.1425 → $89.14** | ✅ |
| Quinn P-W | 5.735 + 18.3825 + 42.98 + 35.1575 = **102.255 → $102.25** | ✅ |
| Emma bridge | ΣPV 6,852.2–6,852.4 (บวก PV ตาราง D ได้ 6,852.2) + PV(TV) 7,309.4 = EV **14,161.7–14,161.8** · +1,210 −539.52 = **14,832.2–14,832.3** · ÷133.48 = **$111.12** | ✅ |
| PV(TV)/EV | 7,309.4/14,161.7 = **51.6%** (≤70% → VS2 ชั้น 2 ไม่ trigger) | ✅ |
| TV Emma | 1,379.4×(1−8.8%) = 1,258.0 · /(9.57%−2.2%) = 17,069 · ×DF 0.4282 = 7,309 · DF t=0.28/1.28 ตรง exp(−t·ln1.0957) | ✅ |
| Emma FCFF FY28 | 1,021.1 −102.4 +84.3 −15.5 −30.6 = 956.9 | ✅ |
| No-growth value Emma | 965.4/0.0957 + 670.48 = 10,758 ÷133.48 = **$80.60** | ✅ |
| Bear no-growth @ H2 run-rate | 5,712.5×(20.7%+0.462%)×0.77 = 930.9 → /0.0957 +670.5 = 10,397 → **$77.9** | ✅ |
| Peer medians ทุกตัว (P/E 14.68, Fwd 13.03, EV/EBITDA 9.57, ROE 21.4, OM 18.2, GM 57.6) | ตรงทั้งหมด **ยกเว้น ROIC** (ดูด้านล่าง) | ✅ |
| **Median ROIC peer** | เรียง 10.51 / 17.23 / 23.55 / 33.38 → (17.23+23.55)/2 = **20.39%** · Atlas 28.47% = เฉลี่ย 2 ค่าบนสุด **ผิดจริง** · DECK vs median = 66.50−20.39 = **+46.1pp** (ไม่ใช่ +38.0pp) | ✅ Update Log แก้ถูก |
| Discount vs peer | 10.00/14.68 = −31.9% · 9.66/13.03 = −25.9% · 6.79/9.57 = −29.0% | ✅ |
| Emma peer composite | 106.43 / 95.84 / 101.38 → **101.22** · close-peer 73.67 / 89.35 → **81.51** | ✅ |
| HOKA H2 math (Bear) | H1 FY26 = 703.5/1.077 + 677.2/1.068 = 1,287.3 · H1 FY27 = 1,380.7 (+7.26%) · H2 FY26 = 1,300.0 · Emma FY27 2,794.3 → H2 1,413.6 = **+8.74%** · guide HSD 7–9% → H2 **+6.75% ถึง +10.7%** | ✅ ("+6.7%–+10.7%" ปัดได้) |
| H2 margin (Bear) | H1 ex-refund OI = 155.30+389.41−46.0 = 498.7 · H2 = 1,226.0−498.7 = 727.3 · /3,211.5 = 22.6% · H2 FY26 771.1/3,077 = 25.1% → **−2.4pp** · rev H2 +4.4% | ✅ |
| P1 | 1,958×1.01 = 1,977.6 ≈ **$1,978M** | ✅ |
| P4 | EPS ex-refund 3.28–3.36 ×~133M ÷0.77 − ~$12M interest ≈ OI 554–568 ÷ ~1,997 = **27.7–28.4%** → 28.0% = "ตาม guide" (Update Log เขียนถูก) | ✅ |
| Q3 refund cross-check | 87.9−46.0 = 41.9 ≈ $0.24 × ~133M ÷ 0.77 = 41.5 ✓ (รองรับ Q3 guide ที่มาจาก secondary) | ✅ |
| Blended sensitivities | Quinn adj = 102.25×0.962×1.008 = **99.15** · Blended **100.94** (−0.93 ✓) · Emma 105.3 → Blended **98.6 → MOS +23.2%** ✓ · tariff 35% **≈90.7 (+16.5%)** ✓ · WACC +50bp **96.05** ✓ · 80/20 DCF/close-peer **99.50** ✓ · Bear prob 25/45/20/10 **94.76→103.55** ✓ · 10/30/40/20 **82.52→99.88** ✓ · Bear scenario pair **80.34** / **98.97 (+30.7%)** ✓ | ✅ |
| FV₅ return | Emma (164.89/75.70)^0.2−1 = 16.9% ✓ · Quinn 16.6% ✓ · Bear 89.14×(1.09835)^5 = 142.5 → 13.5% ✓ · S&P 4.98+4.62 = 9.60% ✓ | ✅ |
| Regime / sizing | TC ✓ (mechanical 3/4 RISK-ON + judgment override ระบุชัด — CLAUDE.md อนุญาต "majority + judgment") · cash 86.48% (positions.md) vs floor 25% ✓ · D5 = 1% คงที่ + tag `REGIME-EXCEPTION-STARTER` + `regimeException:true` ✓ · RISK-ON Half = 50% ของ full 8–10% = 4–5% ✓ ≥3% · D1 ใช้ไม่ได้ (playbook readyNote ยืนยัน: severity tier ยังไม่ fire, S&P ยัง −7% ไม่ถึง −10%) ✓ | ✅ |
| Binary Catalyst Guard → WAIT | CLAUDE.md: "ห้ามเปิดทุก tier รวม Starter" ถ้า Bear ระบุ unresolved binary → D5 ไม่ข้าม Guard (precedent ALLY ACT-0040: deploy 10 ธ.ค. หลังผ่าน FOMC — ตรงกับ crashPlaybook readyNote) | ✅ ข้อสรุป WAIT ถูกกฎ |
| Earnings-gap history (Bear) | ≥10%: Q3FY26 +13–15, Q2FY26 −10~−12.6, Q1FY26 +11.35, FQ4FY25 −19.9 = 4/7 ✓ | ✅ (ตัวเลขจาก secondary links ของ Bear — ไม่ได้ fetch ซ้ำทุกตัว) |
| 1.7 Blind Re-derivation | recommendation = WAIT (ไม่ใช่ BUY) → **ไม่บังคับรอบนี้** · Update Log ระบุถูกว่าต้องทำก่อน execute หลังปลด Guard | ✅ N/A |
| Max Consultation Rule | ไม่มี trade → ไม่ trigger ✓ | ✅ |

---

## ❌ Issues Found

### MEDIUM (5 รายการ → เกินเกณฑ์ 2 → FAIL)

| # | Issue | Reject Type | Location | ค่าที่ผิด → ค่าที่ถูก | ต้องแก้อะไร |
|---|-------|-------------|----------|---------------------|------------|
| **M1** | **VS2 ข้อ 1.4 FV ปีที่ 5 ไม่ครบ:** (ก) Update Log แสดง FV₅ แค่ Emma/Quinn — **ไม่มี Bear FV₅ ($142.5, +13.5%/ปี มีใน Bear notes) และไม่มี Blended FV₅/ผลตอบแทนคาดต่อปีรวม** (ข) FV₅ ของ Quinn และ Bear = FV₀×(1+ke)⁵ **ตามโครงสร้าง** (Quinn §4 ยอมรับเองว่า "ไม่ใช่การ re-run โมเดลปีที่ 5") → consistency check เป็น tautology ไม่ใช่ "FV₅ จากโมเดลเดียวกัน" ตามกฎ มีแต่ Emma ที่ re-run จริง (−6.2% ✓) | RULE_VIOLATION | Update Log § สรุปผล บรรทัด "FV₅ (VS2 1.4)" · Quinn §4 · Bear E5 | ขาด → **Blended FV₅ = 0.40×164.89 + 0.30×163.4 + 0.30×142.5 = $157.7 → (157.7/75.70)^(1/5)−1 = +15.8%/ปี** vs S&P ≈9.6%/ปี (Rf 4.98% + Damodaran ERP 4.62%, ใส่ URL) | เพิ่ม Bear FV₅ + Blended FV₅ + return ใน Update Log · และ **ระบุ explicit** ว่า FV₅ ของ Quinn/Bear เป็น FV₀ roll-forward (ไม่ใช่โมเดลแยก) หรือให้ Quinn/Bear ทำ roll-forward ของโมเดลจริง |
| **M2** | **Quinn FV $102.25 ไม่สอดคล้องกับ lock และ Charlie ทราบว่าสูงเกิน แต่ยังใช้ใน Blended ทางการ:** shares 134.5M (assumption) ≠ lock 133.48M (Emma/Bear ใช้ 133.48M) + lease method A (EBIT หลัง lease cost, ไม่หัก lease) แต่ discount ด้วย WACC 9.57% ที่ Atlas สร้างโดยนับ lease เป็น D 5.07% → VS2 ชั้น 1 ("lease ไม่หาย/ไม่ซ้ำ, net debt + share count ชุดเดียว") ไม่ครบ Bear ชี้ถูก (ตรวจเลขแล้ว: 102.25×0.962×1.008 = 99.15) — Quinn เปิดเผยตัวเลขเหล่านี้ใน §1/§9/§10 จึงไม่ใช่การซ่อน แต่ไม่มีใคร re-run | RULE_VIOLATION | Quinn §1 "Share count/Lease" · Update Log ข้อ 3 (Charlie "Blended ทางการยังใช้ $102.25") | Blended $101.87 / MOS +25.7% → **ถ้าใช้ Quinn ที่แก้แล้ว $99.15: Blended = 44.448 + 29.745 + 26.742 = $100.94, MOS = (100.94−75.70)/100.94 = +25.0%** (conviction/tier/คำแนะนำ **ไม่เปลี่ยน**) | ให้ Quinn re-run ด้วย shares 133.48M (หรือทุกคนใช้ diluted ชุดเดียว) + lease treatment เดียวกับ WACC (method B หรือ method A+CoE 9.835%) แล้วอัปเดต Blended/MOS/dashboard ให้ตรงกันทุกที่ — หรือ Charlie ตัดสินใช้ $99.15 เป็นตัวทางการพร้อมเหตุผล |
| **M3** | **Update Log ไม่มี URL inline ให้ตัวเลขที่ใช้ตัดสินใจ:** ราคา ("Yahoo + StockAnalysis"), S&P ("Yahoo + WTOP/AP"), peer table ("stockanalysis.com statistics pages"), tariff ("Vietnam Briefing / VOV — URL ใน Bear notes"), Q2/guide, Damodaran ERP, Sustainalytics, Zacks, Morningstar — ชี้ไปที่ไฟล์ notes เท่านั้น (URL ครบอยู่ใน Atlas/Emma/Bear ✓ และ Morgan ตรวจแล้วว่าราคาผ่าน 2 แหล่งจริง จึง **ไม่ใช่ DATA_ERROR auto-fail ข้อ 14**) แต่ report ที่ CIO อ่านต้องตรวจย้อนได้เอง | SOURCE_MISSING | Update Log ทั้ง section | — | เพิ่มตาราง "Sources" ท้าย Update Log (≥ราคา 2 URL, S&P 2 URL, Q2 press release, USTR press release, peer stats URLs, Damodaran, Q3 guide ระบุ "secondary: TIKR/Zacks ยังไม่ยืนยัน primary") |
| **M4** | **Report body ไม่ self-contained + การ superseded ไม่ชัดพอ:** (ก) มีแค่หัวข้อ "📌 ข้อมูลหลัก" ที่ติดป้าย superseded — หัวข้อที่ตามมา (🎯 คำแนะนำ "HOLD/WAIT — Conviction gate FAILS ≥7.0", Blended **$105.45**, MOS **+34.2%**, Conviction **6.67**, Score Dashboard, Valuation Detail, 🏁 Conclusion "conviction (6.67) fails ≥7.0") **ไม่มีป้าย** และอ้างกฎ "Conviction gate ≥7.0" ที่ถูกแทนด้วย Tiered Sizing แล้ว — คนอ่านที่เลื่อนข้าม Update Log จะเห็นคำแนะนำ/เหตุผลที่ผิดกฎปัจจุบัน; (ข) Update Log ขาดองค์ประกอบ format บังคับ: Entry Zone + Stop Loss (Fix #1 รูปแบบ `$XX (-X% จาก entry)`) ที่ buy_list ต้องใช้, Conviction Bar `█`, Key Verdict `> ###`, Catalyst Timeline `──●──`, `[CFA Lx]` footnote บนหัวข้อ, Sensitivity Matrix 5×5 (มีแต่ใน notes), และ **Business Deep Dive ฉบับใหม่ (4.1–4.5 ของ Emma) ไม่อยู่ในรายงาน** — BD ที่อยู่ใน report คือฉบับ 09-25 ที่ขาด Competitor Profiles/Customer Concentration/Geography | FORMAT | `reports/DECK_...md` บรรทัด 91–277 (ทุก H2 หลัง Update Log) + Update Log | — | (ก) ใส่ banner `> ⛔ SUPERSEDED — ทุก section ใต้เส้นนี้ถึงจบไฟล์เป็นประวัติรอบ 09-25 ห้ามใช้ตัดสินใจ` ก่อน `## 📌 ข้อมูลหลัก` **และ** ต่อท้ายหัวข้อ H2 ที่มีตัวเลขคำแนะนำ (🎯, 📊, 🏁) หรือพับทั้งก้อนเป็น `<details>` (ข) เพิ่ม/ลิงก์องค์ประกอบ format ที่ขาด — อย่างน้อย Entry Zone + Stop Loss + BD ใหม่ + 5×5 matrix + CFA footnote |
| **M5** | **Binary Catalyst Guard ที่ประกาศขัดกันเอง:** Update Log (และ Bear) จัด **USTR Section 301 Vietnam เป็น "Binary #2"** ใน Catalysts Calendar และเป็นเหตุผลของ Guard แต่ **pass criteria ปลด Guard มีแค่ P1–P5 ของงบ Q3** และ Bear เขียนว่า "ไม่ต้องรอ tariff final ถ้า management ให้ exposure ≤150bp **หรือไม่มีทั้งคู่ก็เปิดได้แต่ flag เป็น open risk" — แต่ USTR final (≤11 มี.ค. 2027) ยัง unresolved หลัง Q3 และ CLAUDE.md Guard = "ห้ามเปิดทุก tier ถ้า Bear ระบุ unresolved binary event" (ไม่มีข้อยกเว้นตามขนาด/ตาม flag). ตามที่เขียน มีช่องให้เปิด 1% ระหว่างที่ binary ที่ Bear เองตั้งชื่อยังค้าง | RULE_VIOLATION (ความไม่สอดคล้องของเงื่อนไขปลด Guard) | Update Log § Guard + § Catalysts Calendar · Bear § Guard "ผลการตัดสินหลังงบ" | — | ให้ Bear/Charlie เลือกอย่างใดอย่างหนึ่งแล้วเขียนชัด: (i) ปลด Guard ต้องผ่านทั้ง P1–P5 **และ** USTR final (หรือผลที่ชัดเจน) — เร็วสุด ~11 มี.ค.; หรือ (ii) Bear **re-classify** USTR หลัง hearing/หลัง Q3 ว่าไม่ใช่ binary ที่ blocking พร้อมเหตุผลเชิงตัวเลข (เช่น management exposure ≤150bp ถูกยืนยันแล้ว) และลบป้าย "Binary #2" ออกจาก calendar |

### LOW (แก้พร้อมรอบนี้ ไม่นับเกณฑ์ FAIL)

| # | Issue | Reject Type | Location | ค่าที่ผิด → ค่าที่ถูก |
|---|-------|-------------|----------|----------------------|
| L1 | **วันที่ USTR ผิด + ถ้อยคำ 20%:** report/Bear: "USTR ประกาศ **3 ธ.ค.**" → press release ทางการลงวันที่ **25 พ.ย. 2026** (VOV: preliminary determination 25 พ.ย. เวลาเวียดนาม; Bear เองก็อ้าง VOV 25 พ.ย. ในไฟล์เดียวกัน = ขัดกันเอง). และ "ลดเหลือ 20% ถ้ามีข้อตกลง" → USTR เขียนว่า "**would consider** a 20 percent rate" ถ้ามี Agreement on Reciprocal Trade (ไม่ใช่การรับรอง) · ตัวเลข 35% / hearing 25 ม.ค. / comments 5 ม.ค. / final 11 มี.ค.(VOV) ถูก · **footwear ไม่ได้ถูกยกเว้นโดยชัดเจน** (USTR ระบุ footwear เป็นภาคที่ practices เสียหายเป็นพิเศษ; รายการ 2,121 exempt HS ยังไม่ทราบว่ารวมรองเท้าไหม) | DATA_ERROR | Update Log ข้อ 2 + Catalysts Calendar | 3 ธ.ค. → **25 พ.ย. 2026** · "ลดเหลือ 20%" → "USTR จะพิจารณา 20% ถ้ามี ART" |
| L2 | Street PT "ห่าง Blended **6.7%**" — 6.67 คือ **ดอลลาร์** (101.87−95.20) ไม่ใช่ % → ถูก = **6.5% (vs FV) / 7.0% (vs PT)** · ไม่ trigger #5 (<25%) เหมือนเดิม | DATA_ERROR | Update Log สรุปผล บรรทัด Street | 6.7% → 6.5% |
| L3 | บรรทัด MOS ปนสูตร: "Emma +31.9% · **Quinn +35.1%** (discount-to-FV 26.0%) · Bear +15.1%" — Emma/Bear ใช้สูตรบ้าน (FV−P)/FV แต่ Quinn +35.1% คือ upside FV/P−1 · สูตรบ้านของ Quinn = **+26.0%** (และ Quinn ใช้ตัวเลข 35.1% trigger Market-Implied check — conservative ไม่เสียหาย) | SANITY_FAIL (เบา) | Update Log + Quinn §0/§7 | +35.1% → **+26.0%** |
| L4 | **Atlas regime record ใช้ reference high S&P 7,844.52 (intraday)** ทั้งที่ `dashboard/crashPlaybook.js` (งานด่วน 12-15 ข้อ 2, SSoT) เปลี่ยนเป็น **closing high $7,818.93 (6 ต.ค.)** → drawdown ถูก = 7,301.33/7,818.93−1 = **−6.62%** (ไม่ใช่ −6.92%) · ไม่เปลี่ยน tier/regime (ทั้งคู่ >−10%) แต่เป็นหนึ่งในเหตุผล override ของ Atlas | DATA_ERROR (เบา) | `agent_notes/atlas/2026-12-19_regime.md` บรรทัด 8, DECK.md บรรทัด 21 | −6.92% → −6.62% |
| L5 | **Median ROIC ผิดยังค้างในไฟล์ต้นทาง:** Atlas §G "28.5%" · Emma peer table "28.5% / +38.0pp", §C/1.6 #6, Quinn §1/§9 "peer 28.5%" — Update Log แก้ถูกแล้ว (20.4% / +46.1pp) แต่ notes ไม่มี erratum → Leo/dashboard อาจดึงเลขผิด | DATA_ERROR | Atlas DP §G, Emma §Peer, Quinn §1 | 28.5% → 20.4% · +38.0pp → +46.1pp · เพิ่ม erratum บรรทัดเดียวในไฟล์ Atlas/Emma/Quinn (ผู้เขียนเดิม append) และ **ห้ามฝังเลขเก่าใน data.js** |
| L6 | Atlas Business-Type: เกณฑ์ตัวเลข cyclicality (EBIT peak→trough ≥30% / CV margin ≥0.3) = **PENDING ไม่ได้คำนวณ** — ตัดสินแค่ GICS + FCF บวก 3 ปี (มี URL) · ผลไม่น่าเปลี่ยน (DCF FCFF เหมาะ) แต่ VS2 ต้องการตัวเลขก่อน Emma เริ่ม | RULE_VIOLATION (เบา, TRIAL) | Atlas DP § Business-Type | ให้ Atlas/Emma คำนวณ 10Y EBIT (หรืออย่างน้อยระบุว่าตัวเลขใช้ไม่ได้เพราะอะไร) แล้วบันทึก |
| L7 | ตัวเลขภายใน Emma ไม่ตรงกัน: close-peer composite **$81.47** (§1 บรรทัด 16) vs **$81.51** (§G/§H) · peer-median **$101.24** (§1) vs **$101.22** (§G) — Update Log ใช้ 81.51 ถูกแล้ว | SANITY_FAIL (เบา) | Emma §1 | 81.47→81.51 · 101.24→101.22 |
| L8 | Emma conviction table ใช้ "Morningstar FV $115 (วันที่ไม่ยืนยัน) = external corroboration" — Charlie flag แล้ว (ข้อ 4) แต่ห้ามให้ตัวเลขนี้ไหลเข้า thesisBullets/dashboard | SOURCE_MISSING (เบา) | Emma § Conviction | ลบ/ติดป้าย "ไม่ยืนยัน" |

---

## 📋 Source Verification (spot-check URL — ทำจริง)

| URL / Source | Tier | สถานะ | หมายเหตุ |
|---|---|---|---|
| https://stockanalysis.com/stocks/deck/ | 2 | ✅ WebFetch | $75.70 / $10.10B / 52W 71.44–122.29 · next earnings "Est." 28 ม.ค. 2027 |
| https://finance.yahoo.com/quote/DECK/ | 2 | ✅ WebFetch | $75.70 close 12/18 4:00 PM EST, AH $75.75, mcap $10.104B |
| https://wtop.com/news/2026/12/how-major-us-stock-indexes-fared-friday-12-18-2026/ | 2 | ✅ WebFetch | S&P 7,301.33 (+104.73) |
| https://finviz.com/news/406824/deckers-brands-reports-second-quarter-fiscal-year-2027-financial-results | 1 (IR press release) | ✅ WebFetch | Q2 + FY27 guide + refund + cash/lease ตรงทุกตัว · **ไม่มี Q3 outlook ในเนื้อหาที่ดึงได้** |
| https://ustr.gov/.../2026/november/ustr-makes-determinations-and-proposes-actions-14-section-301-investigations-relating-structural | 1 (USTR) | ✅ WebFetch | วันที่ 25 พ.ย. 2026 (L1) · 35% / "would consider 20%" / comments 5 ม.ค. / hearing 25 ม.ค. |
| https://www.vietnam-briefing.com/news/vietnam-us-trade-talks-tariff-update.html/ | 3→2B (ข่าว) | ✅ WebFetch | 35% / comments 5 ม.ค. / hearing 25 ม.ค. / ไม่มี effective date · ระบุว่า 20% **ไม่ใช่อัตราที่เสนอ** (USTR จะพิจารณา) |
| https://english.vov.vn/en/economy/us-proposes-up-to-35-tariff-on-vietnamese-goods-possible-cut-to-20-post1353317.vov | 3→2B | ✅ WebFetch | preliminary 25 พ.ย. · final เร็วสุด ก.พ. ช้าสุด 11 มี.ค. 2027 · exempt 2,121 HS8 |
| https://www.tikr.com/blog/deckers-sinks-5-on-sales-outlook-cut-as-it-keeps-full-price-discipline-amid-rival-discounting | 2B | ✅ WebFetch | Q3 EPS guide 3.52–3.60 vs consensus 3.70 · FY27 guide vs consensus 5.88B · "lose share below $120" · fwd P/E ~10x ≈ 5Y low |
| https://www.barchart.com/story/news/3434732/... (Q1 FY27 HOKA $703.5M +7.7% — ใช้ใน Bear E3) | 2B | ❌ WebFetch ได้หน้าว่าง | **ตรวจไม่ได้** · ตัวเลข H1 +7.26% พึ่ง Q1 HOKA นี้ (secondary) — Bear flag ว่า search summary; ผลของ P2 (≥+6.0%) ไม่เปลี่ยนมากถ้า Q1 ต่างเล็กน้อย |
| ir.deckers.com (วันงบ Q3) | 1 | ⚠️ ไม่มีประกาศ | WebSearch ไม่พบ press release ประกาศวัน Q3 FY27 (ปีก่อนประกาศ ~20 ม.ค.) · report flag ถูก |
| SEC 10-K FY26 R79/R80/R7/R63/R65/R77/R44 (Emma segment/lease/shares/AR) | 1 | ⚠️ ไม่ได้ fetch ซ้ำ | ใช้ผลที่ Bear ยืนยันว่า R79 ตรง (HOKA 2,587/UGG 2,739) + Atlas FY26 sum 5,472 ✓ — Morgan ไม่ได้อ่าน R-page เอง |
| Zacks (Q3 guide revenue "low-single-digit"), Morningstar FV $115, Sustainalytics 14.2, ON +17.2%/Americas +12.4%, earnings-gap history ของ Bear, Piper/Williams/Stifel, Section 301 forced-labor 12.5% | 2B | ⚠️ ไม่ได้ตรวจเอง | ทุกตัวถูก flag เป็น search-summary ในไฟล์ต้นทาง · **ไม่มีตัวใดเป็น input ตรงของ Blended FV** (Q3 revenue "LSD" ใช้แค่ threshold P1) |

---

## 🔎 ข้อสังเกตเชิงระบบ / ความเสี่ยงที่ไม่ใช่ error (ไม่นับเป็น issue)

1. **Conviction ใกล้ขอบ tier:** Emma 6.0 / Quinn 6.0 = ขอบล่าง Half tier พอดี; เฉลี่ย 6.17 ต้องมีสมมติฐานว่า Bear conviction (6.5 = "มั่นใจว่า downside จริง") นับรวมแบบ direction-agnostic ตามธรรมเนียม. ถ้านับเป็นสเกล BUY-conviction แบบกลับทิศ (10−6.5 = 3.5) เฉลี่ยจะเป็น **5.17 = Starter** — ไม่กระทบวันนี้ (TC: Half/Starter ต่างก็ได้ 1%) แต่ **กระทบขนาดตอน RISK-ON (4–5% vs 1%)** → ควร re-score สดหลัง Q3 และตัดสินนิยามสเกล Bear ให้ชัด (ข้อสังเกต circularity จาก Morgan 09-25 ยังเปิด — Charlie บันทึกไว้แล้ว ซื่อสัตย์)
2. **Q3 revenue guide ("LSD") มาจาก secondary เท่านั้น แต่ P1 (≥+1.0%) พึ่งมัน.** และมีนัยที่ทีมไม่ได้ทดสอบ: H2 guide +4.4% + Q3 LSD (+1–3%) ⇒ **Q4 ต้องโตราว +8–9%** (Q3 +1% → Q4 = 3,199−1,978 = 1,221 ≈ +9.1% vs 1,119) — back-end loaded; ควรเป็น item ใน Bear Flip (FY guide low-end cut) และตรวจกับ transcript ตอนงบออก (Morgan คำนวณเอง ไม่ใช่ข้อมูลจากแหล่ง)
3. **P4 = 28.0% อยู่กลาง guide range (27.7–28.4%)** — "ผ่าน" ≈ ตาม guide, ไม่ใช่ beat; ถ้างบออก in-line แต่ OM = 27.8% จะ fail P4 ทั้งที่ "ตาม guide" (ทางเลือก EPS ≥$3.28 ผ่อนกว่า) — ควรชี้ในข้อกำหนดว่า criterion ไหนเป็นตัวชี้ขาดถ้าสองทางขัดกัน
4. **Morgan PASS วันนี้จะ stale หลัง Q3** — qa.md/Update Log ใช้ "Morgan PASS (ไฟล์นี้)" เป็นเงื่อนไขเปิด position; หลัง Q3 Emma ต้อง re-verify/re-score → ต้องมี **Morgan รอบใหม่** ก่อน 1.7 blind (และต้อง Morgan PASS ปัจจุบันเท่านั้นถึงจะนับเป็น D1 top-3) — แนะนำเขียนในรายงานว่า "PASS นี้หมดอายุเมื่อ Q3 ออก"
5. **Quinn mid-year vs Emma end-year discounting** (Quinn t=0.25/1.0/… จาก 30 ก.ย.; Emma t=0.28/1.28/… จาก 19 ธ.ค.) — ต่าง convention ทำให้ Quinn สูงกว่าเล็กน้อยโดยไม่ใช่เพราะ operating assumption; gap Emma–Quinn 8% (<25%) จึงไม่บังคับ reconciliation แต่ควรบันทึกใน Behind the Scenes
6. **ช่องว่างข้อมูลที่ทีมรายงานตรงไปตรงมา (ไม่ประมาณ):** customer names, market share, peer revenue growth, channel checks holiday, short interest ธ.ค., อัตราภาษีรองเท้ารวมทุกชั้น, FOMC ม.ค. — ผ่านกฎ DATA NOT AVAILABLE ✓ ไม่พบการใช้ training knowledge ที่ไม่มี URL ในตัวเลขตัดสินใจ
7. **ระบบ (qa.md):** Fix #2 ใน qa.md ยังเขียน "`Bear weight 25%` (IPS 2026-05-15)" ขัดกับ CLAUDE.md ที่ล็อก Bear 30% — ควรให้ Charlie/CIO แก้ qa.md (drift แบบเดียวกับที่ qa.md § 3.5C เตือนไว้) · Morgan ไม่ได้ลงโทษ Charlie เรื่องนี้
8. **ทิศ Bear→Update Log ซื่อสัตย์ดี:** Charlie รับ pass criteria เข้มกว่าของ Bear, เปิดเผย challenge ทั้งหมด (E1–E8/Q1–Q6) พร้อมผล Blended ทางเลือก, ไม่ลด weight Bear (30% ตามกฎ) — Bear challenge response quality ผ่านตาม Step 5B

---

## 📝 QA Summary

**ผลหลัก:** ข้อมูลหลักที่ใช้ตัดสินใจ (ราคา $75.70, S&P 7,301.33, Q2 FY27 revenue/EPS/guide/refund/cash/lease) **ผ่านการตรวจอิสระทั้งหมด** · เลขคณิตของ Blended FV, MOS, conviction, tier, Emma bridge/PV(TV), Bear และ Quinn P-W, ตัวเลข sensitivity ทุกตัวใน Update Log **คำนวณซ้ำแล้วถูก** · weights 40/30/30, regime TC, Binary Catalyst Guard → **WAIT**, D5 1% ใน TC / Half ≈4–5% ใน RISK-ON, D1 ไม่ใช้ ล้วนถูกต้องตาม CLAUDE.md RULESET 2026-12-02 · ไม่มี HIGH.

**ทำไม FAIL:** MEDIUM 5 รายการ (> 2) — 2 ข้อเป็น VS2 RULE_VIOLATION ของสาระ (M1 FV₅/Blended FV₅ ไม่ครบ, M2 Quinn ไม่สอดคล้อง lock ทำให้ Blended ทางการสูงเกิน $0.93) + 1 ข้อ Guard ที่ขัดกันเอง (M5) + SOURCE_MISSING (M3) + FORMAT/superseded (M4). Reject type กระจาย (RULE_VIOLATION ×2 · SOURCE_MISSING · FORMAT · RULE_VIOLATION-guard) ไม่ใช่ FORMAT ล้วน → ไม่เข้าข่าย gaming.

**ตัวเลขที่ถูกต้องหลังแก้ (ถ้า Charlie/Quinn ปรับตาม M2):** Blended **$100.94**, MOS **+25.0%**, Conviction 6.17 (Half tier) เท่าเดิม, คำแนะนำ **WAIT** เท่าเดิม · Blended FV₅ **$157.7 → +15.8%/ปี** (M1)

**เงื่อนไขหลัง re-submit (ขอบเขต re-check รอบสอง):** M1–M5 + L1/L2/L3 ใน Update Log; L4–L8 ให้ผู้เขียนเดิม append erratum. ไม่ต้องรัน pipeline ใหม่ ยกเว้น Quinn re-run (M2) ซึ่งเป็น lightweight.

**⚠️ ห้าม Leo บันทึก/push data.js จนกว่า Morgan PASS รอบสอง** · ห้ามฝัง median ROIC 28.5% / +38.0pp ใน dashboard

---
*Morgan — 2026-12-19 | DECK QA*
