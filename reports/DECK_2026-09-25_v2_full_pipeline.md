# 👟 DECK — Deckers Brands — FULL 9-Agent Pipeline Run (v2, isolated subagents)
### Equity Research Report · บลจ. CFA Multi-Strategy Aggressive Growth

**Bucket: VALUE** · Re-run 2026-09-25 using isolated subagents for ALL 9 roles (Atlas/Emma/Quinn/Bear/Morgan), to compare rigor against the v1 report (2026-09-24, self-role-played Charlie/Atlas/Emma/Quinn + subagent Bear/Morgan only)


**ฉบับปัจจุบัน: Update Log 2026-12-19 (ตรวจซ้ำ 2026-12-31)** · Market cap $9.80B (CNBC, 30 ธ.ค. 2026) · Sector: Consumer Discretionary — Footwear · NYSE

---

> # ⛔ SUPERSEDED — รายงานนี้ถูกแทนที่ด้วย Update Log 2026-12-19 ด้านล่าง
> ตัวเลขใน section ที่ตามหลัง Update Log (Blended $105.45, MOS +34.2%, conviction 6.67, "HOLD/WAIT — Conviction gate FAILS ≥7.0", WACC 9.72%, peer SKX) เป็นของรอบ 2026-09-25 **ใช้ตัดสินใจไม่ได้** — เก็บไว้เป็นประวัติเท่านั้น (กฎ Conviction gate ≥7.0 ถูกแทนด้วย Tiered Position Sizing 2026-11-24)

## 🔄 Update Log

### 2026-12-19 — Full VS2 Re-Analysis (ACT-0027) · แทนที่ข้อสรุปของรอบ 2026-09-25 ทั้งหมด (เนื้อหา 09-25 ด้านล่างเก็บไว้เป็นประวัติ ตัวเลขใน section เก่าห้ามใช้ตัดสินใจ)

**สาเหตุที่ update:** รายงาน 09-25 อายุ >75 วัน ผ่านงบ Q2 FY27 (22 ต.ค.) ไปแล้ว + FV stale (Re-Analysis Trigger #1/#2) + `portfolio/buy_list.md` ถูกบล็อกด้วยกฎเก่า (Conviction gate <7.0) · pipeline รอบนี้: Atlas → Emma ∥ Quinn → Bear → Charlie (isolated subagents ทุก role) · ไฟล์: `agent_notes/{atlas/2026-12-19_DECK,atlas/2026-12-19_regime,emma/2026-12-19_DECK_full,quinn/2026-12-19_DECK_full,bear/2026-12-19_DECK_full}.md`

**ราคา:** $75.70 (ปิด 18 ธ.ค. 2026 — Yahoo + StockAnalysis ตรงกัน 0.0%) · 52W $71.44–$122.29 (−38.1% จาก high) · **S&P 500 close 2026-12-18: 7,301.33** (Yahoo + WTOP/AP) · **Regime: TRANSITIONAL-CAUTIOUS** (Atlas: สูตร mechanical = RISK-ON 3/4 แต่ judgment override เป็น TC — CIO สั่งคงไว้ รอ Atlas re-call; ห้ามใช้ RISK-ON ในรายงานนี้)

> ### WAIT — ยังไม่ซื้อ DECK
> ราคาถูกพอแล้ว (MOS +27.2% ที่ $73.45) และ conviction 6.17 ผ่าน Half tier แต่ยังมี 2 เหตุการณ์ใหญ่ที่ไม่รู้ผล กฎ Binary Catalyst Guard จึงห้ามเปิดทุกขนาด

> ⚡ **TL;DR — อ่าน 30 วินาที**
> - **Verdict:** WAIT · Blended FV **$100.94** · Entry ≤ **$85.80** · Stop −20% จาก entry
> - **ทำไม:** ธุรกิจแข็งแรง (ROIC 66.5%, net cash) และถูกกว่า peer แต่งบ Q3 FY27 (27–28 ม.ค.) กับคำตัดสินภาษีเวียดนามของ USTR (ไม่เกิน 11 มี.ค. 2027) ยังไม่ออก
> - **Downside:** ภาษี 35% ไม่มีข้อยกเว้น → FV ≈ $89.8 · งบ Q3 แย่ → ราคาน่าลงไป ~$61–67 (คิดจากฐาน $75.70)

#### 🔁 ตรวจซ้ำ 2026-12-31 (ก่อนส่ง Morgan รอบ 2 — ไม่ได้รันโมเดลใหม่)
- **ราคา $73.45** (ปิด 30 ธ.ค. — [Yahoo](https://query1.finance.yahoo.com/v8/finance/chart/DECK?range=1mo&interval=1d) + [CNBC](https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=DECK) ตรงกัน) ลง 3.0% จากวันวิเคราะห์ · MOS = (100.94−73.45)/100.94 = **+27.2%** · S&P 500 ปิด 30 ธ.ค. 7,331.44 ([Yahoo](https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=1mo&interval=1d) + [CNBC](https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=.SPX))
- **Regime:** TC คงเดิม (Atlas re-call 31 ธ.ค. `agent_notes/atlas/2026-12-31_regime.md`)
- **Guard ยังล็อกทั้ง 2 ข้อ:** งบ Q3 ยังไม่ออก (CNBC ประมาณ 27 ม.ค.) · USTR ยังไม่มีคำตัดสินสุดท้ายของเวียดนาม
- ค้นข่าว DECK หลัง 19 ธ.ค. ไม่พบข้อมูลบริษัทหรือภาษีใหม่ที่กระทบสมมติฐาน → ข้อสรุป **ไม่เปลี่ยน**

#### 💪 Conviction
```
Emma   ██████░░░░  6.0/10  — ราคาต่ำกว่ามูลค่าแบบไม่โตเลย ($80.60) แต่กำไรหลักไม่โตและ guide รายได้ถูกลด ~3%
Quinn  ██████░░░░  6.0/10  — ทุกช่องใน matrix สูงกว่าราคา แต่ต้องเดิมพันว่า margin ไม่หดถาวร
Bear   ██████▌░░░  6.5/10  — มั่นใจว่า downside จริง (ไม่ใช่คะแนนซื้อ)
──────────────────────────────────────────
Avg    ██████░░░░  6.17/10  (gap สูงสุด 0.5)
```

#### สรุปผล (Blended FV — กฎล็อก 40/30/30)
| Analyst | Fair Value | Conviction | วิธี |
|---|---|---|---|
| Emma | **$111.12** | 6.0 | FCFF DCF segment bottom-up 5+5 ปี, WACC 9.57% (Atlas lock), TGR 2.2%, terminal RONIC 25%, DCF 100% (VS2 ชั้น 2: PV(TV)/EV 51.6% ≤70%) |
| Quinn | **$99.15** (ปรับตาม lock; Quinn ส่ง $102.25) | 6.0 | P-W EV 4 scenario (Severe 10% $57.35 / Bear 25% $73.53 / Base 40% $107.45 / Bull 25% $140.63) |
| Bear | **$89.14** | 6.5 (ความมั่นใจว่า downside จริง) | P-W อิสระ 4 scenario (A 20% $119.16 / B 35% $98.89 / C 30% $74.65 / D 15% $55.36), lease เป็น debt, shares 133.48M |
| **Blended (ทางการ)** | **$100.94** | **เฉลี่ย 6.17** | 0.40×111.12 + 0.30×99.15 + 0.30×89.14 = 44.448 + 29.745 + 26.742 = **100.935** (ถ้าใช้ Quinn ตามที่ส่ง $102.25 → $101.87) |

**เหตุผลที่ใช้ Quinn $99.15:** Quinn ใช้ shares 134.5M (ล็อก Atlas = 133.48M) และไม่หัก lease $539.5M ใน bridge ทั้งที่ WACC ล็อกนับ lease เป็น debt (inconsistent, VS2 ใช้ locked bridge/shares) — Bear ปรับ ≈ −3.8% และ +0.8% = $99.15 (ประมาณจาก Quinn P-W; Quinn ไม่ได้ re-run โมเดล — เปิดเผยแล้ว ผลต่อ Blended 0.9%)

**MOS (สูตรบ้าน (FV−P)/FV) = (100.94−75.70)/100.94 = +25.0%** — ผ่าน Value gate ≥15% ✅ · ถ้ารับ challenge ที่เหลือของ Bear (Emma margin FY28+ ≈ −0.9pp, terminal RONIC 25→20%) Blended ≈ **$98.62 → MOS +23.2%** (ยังผ่าน) · MOS ต่ำสุดใน sensitivity ของ Bear = tariff 35% ไม่มี mitigation → Blended ≈ $87–90 บนฐาน $100.94 (MOS 13.0–15.7% ที่ $75.70 · 15.6–18.2% ที่ $73.45; Bear คำนวณ ≈ $90.7 บนฐาน $101.87) เฉียดเกณฑ์ 15% → **MOS ไม่ใช่ตัวตัดสิน**
- MOS สูตรบ้านรายคน: Emma +31.9% · Quinn 23.7% (ที่ปรับ; as-submitted 26.0%) · Bear +15.1%
- FV₅ (VS2 1.4): Emma $164.89 (+16.9%/ปี, re-run โมเดล) · Quinn $158.5 (+15.9%/ปี จากค่าที่ปรับ $99.15; ค่าที่ส่ง $102.25 จะได้ $163.4) · Bear $142.5 (+13.5%/ปี) — Quinn/Bear = FV₀×(1+ke 9.835%)⁵ **ไม่ได้ re-run โมเดลปีที่ 5** (limitation เปิดเผย) · **Blended FV₅ = 0.40×164.89 + 0.30×158.5 + 0.30×142.5 = $156.3 → (156.3/75.70)^(1/5)−1 = +15.6%/ปี** vs S&P 500 expected ≈ 9.6%/ปี (Rf 4.98% + Damodaran ERP 4.62%) → ผ่าน Pass (alpha>0), ต่ำกว่า Good target 20–25%
- Street: Hold (29 analysts), avg PT $95.20 → ห่าง Blended 5.7% (95.20/100.94−1; ไม่เข้า Re-Analysis Trigger #5 ≥25%)
- Conviction **6.17** → **Value bucket Half tier (6.0–6.9)** ผ่านเกณฑ์ขั้นต่ำ ≥5.0 — **กฎ Conviction gate เก่า (<7.0 = บล็อก) ที่ buy_list เคยอ้างไม่มีผลแล้ว** (Tiered Position Sizing แก้ 2026-11-24)

#### คำตัดสิน Unresolved Binary Catalyst Guard (Bear) — **ใช่ — 2 blocking binaries → ห้ามเปิด position ทุก tier (รวม Starter และ D5 1%) จนทั้งสองคลี่คลาย**
**Binary #1:** Q3 FY27 earnings **27–28 ม.ค. 2027 (ยังไม่ยืนยันจาก ir.deckers.com — StockAnalysis 28 ม.ค., bullstory 27 ม.ค.; ปีก่อนประกาศพฤหัสฯ 29 ม.ค. 2026)** + USTR Section 301 Vietnam hearing 25 ม.ค. 2027 · เหตุผล: ทีม (Emma/Quinn) เรียก Q3 ว่าจุดตัดสิน; 4 ใน 7 งบล่าสุด gap ≥10% (−19.9%, +11%, −12.6%, +15%); consensus Q3 EPS $3.65–3.70 สูงกว่าขอบบน guide $3.60 · **Pass criteria (ต้องผ่านครบ 5 ข้อ):** P1 Q3 net sales ≥ $1,978M (+1.0% YoY) · P2 HOKA ≥ +6.0% YoY (Bear เข้มกว่า Emma +5% เพราะ guide ปีเต็มแปลว่า H2 ต้อง +6.7%–+10.7%) · P3 UGG ≥ 0% · P4 op margin ex-refund ≥ 28.0% (Emma เสนอ — คือ "ตาม guide" ไม่ใช่ beat; guide ฝัง −3pp YoY จาก 31.4% แล้ว) หรือ ex-refund EPS ≥ $3.28 · P5 FY27 guide low end revenue ≥ $5,700M และ ex-refund EPS ≥ $7.28 · ไม่ผ่าน ≥2 ข้อ หรือ P4 < 26.5% → Bear Flip fired → full re-analysis
**Binary #2 (Ruling M5 ของ Bear หลัง Morgan Round 1 — blocking):** USTR Section 301 Vietnam final determination (≤ 11 มี.ค. 2027; USTR ประกาศ 25 พ.ย. 2026, hearing 25 ม.ค.) · **P6** ผ่านเมื่อ USTR final ตีพิมพ์ (หรือข้อตกลง US–Vietnam ตีพิมพ์พร้อม schedule ที่ใช้กับรองเท้า) และ incremental ต่อรองเท้า ≤ +7.5pp หรือ exemption · **คำพูด management ใน call ไม่นับเป็น resolution** · exposure ตามประมาณการ Bear = 190–360bp op margin (35%) / 60–80bp (20%) > เกณฑ์ 150bp → ไม่ใช่ open risk เล็กๆ · ฉบับแรกของ Bear ที่ยอมให้เปิดโดยไม่รอ tariff final ถูกยกเลิก (ขัด CLAUDE.md)
**Charlie ยอมรับคำตัดสินของ Bear** และใช้ pass criteria ของ Bear (เข้มกว่า Emma) เป็นตัวชี้ขาด — precedent ALLY (Binary Catalyst Guard บล็อก D5 ก่อน FOMC 12/8 แล้วปลดหลังผ่าน 12/10) ยืนยันว่า D5 ไม่ข้าม Guard

#### คำแนะนำ: **WAIT — ไม่ซื้อวันนี้ (MOS ผ่าน, conviction ผ่าน tier Half, ถูกบล็อกโดย Binary Catalyst Guard เท่านั้น)**
- หลัง **Q3 ผ่าน P1–P5 และ P6 (USTR final) คลี่คลายผ่าน** (เร็วสุด ≈ ก.พ.; ช้าสุด ≤ 11 มี.ค. 2027) + Morgan PASS (ไฟล์นี้) + 1.7 Blind Re-derivation + cash floor TC 25% (ปัจจุบัน cash 86.5% → ผ่านสบาย) → เปิดได้ภายใต้ regime ณ ตอนนั้น: **TC/RISK-OFF → D5 1% คงที่** (Half tier ผ่าน MOS gate; flag `regimeException:true` + tag `REGIME-EXCEPTION-STARTER`; ยกเว้นขั้นต่ำ 3%) · **RISK-ON → Half = 50% ของ full (≈4–5% ของพอร์ต ไม่ต่ำกว่า 3%)** · D1 (3%) ใช้ไม่ได้ เว้นแต่ Crash Playbook top-3 + Tier 1 fire · ต้นทุนการรอ ≈ ซื้อแพงขึ้น ~$8–11/หุ้น ถ้า Q3 gap +10–15% (Blended MOS ที่ ~$84–85 ≈ 16–17% บนฐาน $100.94; ถ้าเกิน $85.80 = MOS <15% ไม่ผ่านเอง) — Bear ยอมรับต้นทุนการรอ · Morgan PASS จะ stale หลัง Q3/USTR → ต้อง QA ใหม่ก่อน 1.7 blind re-derivation
- **ห้าม execute ซื้อ** — ส่งให้ CIO ตัดสินใจ · ไม่ใช่ Max Consultation Rule trigger (ไม่มี trade) · Max ต้องตรวจ Re-Analysis Trigger ใหม่หลังงบ (fvVerifiedDate = 2026-12-19)

#### ข้อผิดพลาด/ข้อสังเกตที่ Bear พบในไฟล์ทีม (Charlie ตรวจแล้ว)
1. **Atlas §G — median ROIC ของ peer ผิด (erratum ใน `agent_notes/charlie/2026-12-19_DECK_errata.md` — ห้ามฝังเลขเก่าใน data.js; Morningstar FV $115 ห้ามใส่ dashboard):** 28.47% = เฉลี่ย 2 ค่าบนสุด (CROX 23.55, ONON 33.38) · ค่าที่ถูก = เฉลี่ย 2 ค่ากลางของ {10.51, 17.23, 23.55, 33.38} = **(17.23+23.55)/2 = 20.39%** (Charlie คำนวณซ้ำตรง) → "DECK vs median" ROIC ต้องเป็น **+46.1pp** (ไม่ใช่ +38.0pp) และเหตุผลที่ Emma ใช้ peer median ROIC รองรับ terminal RONIC 25% อ่อนลง (RONIC 20% → Blended −$0.6; = WACC → −$3.8 จากฐาน)
2. **ทั้งทีมพลาดข่าวภาษีใหม่:** USTR ประกาศ **25 พ.ย. 2026** (press release; ประกาศทางการ Notice of Determination and Proposed Action ลง 3 ธ.ค. — หน้า USTR มีทั้งสองรายการ) ว่าเวียดนาม actionable ภายใต้ Section 301 (excess capacity; textiles/apparel/footwear อยู่ในภาคที่พิจารณา) — เสนอสูงสุด 35% (USTR "would consider" 20% ถ้ามี Agreement on Reciprocal Trade — ไม่รับประกัน) · hearing 25 ม.ค. 2027 · final ≤ 11 มี.ค. 2027 (Vietnam Briefing / VOV — URL ใน Bear notes) → Blended ≈ $98.6 (20%) / ≈ $90.7 (35% ไม่มี mitigation) — คำนวณบนฐาน $101.87 ของ Bear ฐานทางการใหม่ต่ำกว่า ≈$0.9
3. **Quinn:** ไม่หัก lease ใน bridge แต่ใช้ WACC ที่นับ lease เป็น debt (FV สูงเกิน ~3.8%) + หุ้น 134.5M แทนค่าล็อก 133.48M → **Charlie ใช้ $99.15 ใน Blended ทางการ** (ผล ≈ −$0.93; ไม่เปลี่ยนคำตัดสิน)
4. **Emma:** margin FY28+ ใช้ค่าเฉลี่ยทั้งปี FY27 (21.5–21.8%) ทั้งที่ guide บอก H2 margin หด −2.4pp YoY (≈ −0.9pp เทียบ Emma, ≈ −$4.3 บน Emma FV) · FV₅ สมมติ buyback ~$450M/ปี vs guide $1.0B/ปี · อ้าง Morningstar FV $115 ที่วันที่ไม่ยืนยันเป็น corroboration · ข้อความ "ON +17.2% โตแซง" ต้องมีบริบท (ON Americas +12.4%)
5. ไม่เป็นสาระ: diluted shares Q2 = 135.3M (ไม่ใช่ 135.6M ใน Atlas — Emma flag แล้ว) · cash 30 ก.ย. vs shares ณ filing ≈ −$0.2/หุ้น · Q3 guide (EPS $3.52–3.60) ยังมาจาก Zacks secondary — Pass criteria P4 ต้องตรวจกับ press release จริงตอนงบออก
6. **ข้อมูลที่หาไม่ได้ (ไม่ประมาณ):** analyst action หลัง 12/16 · holiday sell-through/channel checks HOKA-UGG · short interest ธ.ค. 2026 · อัตราภาษีรองเท้าเวียดนามรวมทุกชั้น (official) · customer names · market share · วันงบ Q3 ที่บริษัทยืนยันเอง (วัน FOMC ยืนยันแล้ว 31 ธ.ค.: 26–27 ม.ค. 2027)

#### Entry Zone / Stop Loss / Entry mechanics
- **Entry zone (Value MOS ≥15% บน Blended $100.94): ราคา ≤ $85.80** (100.94×0.85) · ปัจจุบัน $73.45 (30 ธ.ค.) อยู่ในโซน · ถ้า Q3 gap ขึ้นเกิน ~$85.80 → MOS <15% ไม่ผ่าน (กฎ entry zone +5% ข้อ 2 ไม่ข้าม MOS gate)
- **Stop loss: −20% จาก entry** (Risk Rule 2; เช่น entry $76 → $60.80) · Thesis Invalidation ดูด้านล่าง

#### 📐 Sensitivity / Business summary (ย่อ — ฉบับเต็มใน analyst notes)
- Emma WACC×TGR grid (WACC 8.57–10.57% × TGR 1.2–3.2%): FV $94.1–$139.8 ทุก cell > $75.70 · Quinn WACC×HOKA g: $91.3–$137.5 · ตัวแปรที่เปราะจริง = **operating margin** (ต้องหด ~7pp ถาวรเหลือ ~14.5% ถึงจะเท่าราคา) [CFA L2: Equity Valuation — Sensitivity / Reverse DCF *(ยังไม่เรียน — หาสมมติฐานที่ราคาตลาดซ่อนอยู่)*]
- ธุรกิจ: UGG ($2.74B, seg margin 38.2%) + HOKA ($2.59B, 35.2% ↓จาก 39.8% ใน 2 ปี) · wholesale 58.6%/DTC 41.4% · asset-light (capex 1.4%) · Narrow moat (Morningstar, วันที่ไม่ยืนยัน) · Porter: Rivalry High (ON/NKE/promo) [CFA L2: Industry Analysis — Porter's Five Forces]
- Reverse DCF: ราคา ≈ "growth 0% + margin −3pp" ($76.94 ของ Emma) = bear ที่ plausible ไม่ใช่ extreme

#### 🌱 ESG Scorecard
| Dimension | Emma | Bear (challenge) | หมายเหตุ |
|---|---|---|---|
| Environmental | 7 | 6.5 | วัตถุดิบสัตว์ (sheepskin) traceability; Scope 3 = DATA NOT AVAILABLE |
| Social | 6 | **5.0** | Forced-labor Section 301 12.5% เก็บจริงตั้งแต่ 24 ก.ค. 2026 กับสินค้าเวียดนาม — ความเสี่ยงแรงงาน supply chain กลายเป็น COGS แล้ว ไม่ใช่แค่ reputational |
| Governance | 7 | 6.0 | buyback YTD avg $98.77 สูงกว่า FV ของ Bear ($89.14) และใกล้ Quinn ($99.15); LT target HOKA ถูกตัดภายใน 5 เดือน; AR concentration ลูกค้ารายเดียว 18.5% (↑จาก 13.6%); ไม่มี insider buy |
| **Overall** | **6.7/10** | **5.8/10** | Sustainalytics 14.2 Low Risk (search summary, snapshot ไม่ระบุวัน) |
**ESG-adjusted FV = $100.94 (เท่า Blended — ไม่หักซ้ำ)** — ผลกระทบ ESG เข้า Bear scenario D/ความน่าจะเป็นและ tariff overlay แล้ว (S risk ≈ −0.7% ถึง −11% ของ Blended แล้วแต่ผล USTR) · ไม่ใช่ greenwashing — กระทบผ่าน margin

#### 📅 Catalysts Calendar (วันที่ทั้งหมดอนาคต — ตรวจก่อนใช้)
```
5 ม.ค. 2027      ──●── 📝 ปิดรับความเห็น USTR Section 301 เวียดนาม     [LOW]
25 ม.ค. 2027     ──●── 🏛️ USTR hearing                                  [MEDIUM]
27 ม.ค. 2027     ──●── 🏦 ผลประชุม FOMC                                 [MEDIUM]
27–28 ม.ค. 2027  ──●── 📊 งบ Q3 FY27 — Binary #1                        [HIGH]
≤ 11 มี.ค. 2027  ──●── 🏛️ USTR ตัดสินภาษีเวียดนาม — Binary #2          [HIGH]
ปลาย พ.ค. 2027   ──●── 📊 Q4 FY27 + FY28 guidance                       [HIGH]
```
| วันที่ | Event | หมายเหตุ |
|---|---|---|
| **25 ม.ค. 2027** | USTR hearing Section 301 Vietnam (excess capacity, เสนอสูงสุด 35%; "would consider" 20% ไม่รับประกัน; ประกาศ 25 พ.ย. 2026) | ขั้นตอนของ Binary #2 |
| **27–28 ม.ค. 2027** | **Q3 FY27 earnings** (ยังไม่ยืนยันจาก IR; ไตรมาส holiday ≈36% ของยอดปี) | **Binary #1 — Unresolved Binary Catalyst Guard** |
| **26–27 ม.ค. 2027** | FOMC (ยืนยันจากปฏิทิน Fed; Kalshi คิดโอกาสขึ้นดอกเบี้ย ≈89% ณ 31 ธ.ค.; baseline 18 ธ.ค. ที่ถูกคือ ≈84% ไม่ใช่ ~70%) | ผลต่อ Rf/WACC (+50bp → Blended ≈ $95.1 บนฐาน $100.94) |
| **ก.พ.–≤ 11 มี.ค. 2027** | USTR final decision Section 301 Vietnam | **Binary #2 — blocking (P6)** |
| ปลาย พ.ค. 2027 (คาด) | Q4 FY27 + **FY28 guidance** | Thesis Invalidation checkpoint |

#### 🏢 Peer Comparison (stockanalysis.com statistics pages, ดึง 2026-12-19; แก้ median ROIC)
| Ticker | P/E | Fwd P/E | EV/EBITDA | ROE | ROIC | Op margin | Gross margin | Beta |
|---|---|---|---|---|---|---|---|---|
| **DECK** | 10.00 | 9.66 | 6.79 | 44.27% | 66.50% | 23.59% | 58.92% | 1.09 |
| NKE | 16.63 | 26.78 | 10.58 | 19.19% | 17.23% | 8.89% | 43.55% | 1.03 |
| ONON | 17.73 | 15.14 | 12.63 | 23.68% | 33.38% | 15.31% | 66.76% | 2.08 |
| BIRK | 12.72 | 10.92 | 8.19 | 12.59% | 10.51% | 24.78% | 57.31% | 1.17 |
| CROX | 10.85 | 9.11 | 8.56 | 49.06% | 23.55% | 21.10% | 57.86% | 1.46 |
| **Median (4)** | 14.68 | 13.03 | 9.57 | 21.4% | **20.4% (แก้จาก 28.5%)** | 18.2% | 57.6% | |
DECK ถูกกว่า peer median ทุกตัวคูณ (P/E −31.9%, fwd −25.9%, EV/EBITDA −29.0%) แต่เทียบ close-peer CROX/BIRK (fwd P/E 9.11/10.92) ไม่ได้ถูกผิดปกติ → close-peer cross-check $81.51 (Emma) · peer set = NKE/ONON/BIRK/CROX (SKX ตัดออก — delisted ก.ย. 2025) · revenue growth ของ peers บางตัว DATA NOT AVAILABLE

#### ⚖️ Anti-Convergence Risk Check
- **Conviction:** Emma 6.0 / Quinn 6.0 / Bear 6.5 → spread **0.5**, max gap 0.5 (<3.0 ไม่มี genuine-disagreement flag) · ไม่มีใคร ≥8 → Anti-Convergence Protocol (unanimity สูง) **ไม่ trigger**
- **FV spread:** $89.14 / $99.15 / $111.12 → max/min = 24.7% — มาจากวิธีที่ต่างกันจริง (DCF 100% / P-W / P-W stress) ไม่ใช่ anchoring; blind spot ร่วมที่ Bear พบ (ไม่ใช่ dissent สร้างขึ้น): (1) anchor บน guide margin เฉลี่ยทั้งปี (2) median ROIC ผิดที่ทุกคนใช้ต่อ (3) ไม่มีใครเห็น Section 301 excess-capacity (press release 25 พ.ย.) · หมายเหตุสเกล: Bear conviction = ความมั่นใจว่า downside จริง (ไม่ใช่ BUY conviction) — เฉลี่ย 6.17 ตามธรรมเนียมเดิม (ข้อสังเกต circularity ของ Morgan Round 3 รอบ 09-25 ยังเปิดอยู่)

#### What Would Change Our Mind (Bear + Charlie)
**Bull Flip:** Q3 ผ่าน P1–P5 ครบ · Q3 ex-refund OM ≥29.5% และ HOKA ≥+9% (A น้ำหนัก ≥35% → Bear FV ≈ $98.97) · USTR final incremental ≤ +7.5pp หรือข้อตกลง 20% รวม/exempt รองเท้า · FY28 guide revenue ≥+4% และ ex-refund OM ≥21.0% · insider ซื้อ ≥$1M หรือ buyback ≥$250M/ไตรมาสที่ราคา <$85
**Bear Flip:** Q3 ex-refund OM <26.5% · FY27 guide low end revenue <$5,650M หรือ ex-refund EPS <$7.10 · HOKA Q3 <+3% หรือ UGG ≤−3% · USTR ≥+20pp โดยไม่มี mitigation ≥50% · inventory (31 ธ.ค.) เกิน sales growth ≥10pp
**Thesis Invalidation:** FY28 guide (คาด ปลาย พ.ค. 2027) ex-refund OM <19.0% หรือ revenue guide ลด YoY · หรือ Q3 FY27 OM <26.5% **และ** Q4 FY27 ex-refund OM <12.0% (2 ไตรมาสติด)
**Bear/Bull คู่ (Fix #4):** Q3 แย่ → Bear FV $80.34, ราคาน่า gap −12% ถึง −20% (~$61–67 จากฐาน $75.70) | Q3 ดี → Bear FV $98.97 (+30.7% จาก $75.70), ราคา gap +10–15% (~$83–87 จากฐาน $75.70) · USTR 35% ไม่มี exemption → Blended ≈ $89.8 | ข้อตกลง 20%/exempt → Blended ≈ $98–101 (ฐาน $100.94) · Extreme Bear (~3%): UGG ล่ม + HOKA เสีย shelf + tariff 35% + recession → FV ≈ $37.4 (−50.6%) แต่ไม่มีความเสี่ยงล้มละลาย (net cash $670M, ไม่มี borrowings)

**Judgment-call (VS2 1.6):** ไม่มี call ใดกระทบ Blended >15% (ใหญ่สุด: WACC +50bp ≈ −5.7%, tariff 35% ไม่มี mitigation ≈ −11%) · ไม่มีการเปลี่ยนค่า pre-registered (Emma ใช้ 5+5 ปีตามที่ Atlas ล็อก แทน "8 ปี" ที่ Charlie สั่งตอนแรก — ตัดสินก่อนเห็น FV; ผลต่าง −1.2%, บันทึกแล้วใน Emma notes)

#### 📚 Sources (หลัก — รายการเต็มใน analyst notes)
| ข้อมูล | URL |
|---|---|
| ราคา DECK $75.70, mcap, shares | https://finance.yahoo.com/quote/DECK/ ; https://stockanalysis.com/stocks/deck/ |
| S&P 500 7,301.33 | https://finance.yahoo.com/quote/%5EGSPC/history/ ; https://wtop.com/news/2026/12/how-major-us-stock-indexes-fared-friday-12-18-2026/ |
| Q2 FY27 results/guide/refund | https://finviz.com/news/406824/deckers-brands-reports-second-quarter-fiscal-year-2027-financial-results |
| Segment FY24–26 (10-K) | https://www.sec.gov/Archives/edgar/data/910521/000162828026037664/R79.htm ; https://www.sec.gov/Archives/edgar/data/910521/000162828026037664/R80.htm |
| Peers / ratios / forecast / Street | https://stockanalysis.com/stocks/deck/statistics/ ; https://stockanalysis.com/stocks/deck/forecast/ ; https://stockanalysis.com/stocks/nke/statistics/ ; https://stockanalysis.com/stocks/onon/statistics/ ; https://stockanalysis.com/stocks/birk/statistics/ ; https://stockanalysis.com/stocks/crox/statistics/ |
| WACC inputs (Rf, ERP) | https://finance.yahoo.com/quote/%5ETNX/ ; https://fred.stlouisfed.org/series/DGS10 ; https://pages.stern.nyu.edu/~adamodar/New_Home_Page/home.htm |
| Regime (VIX/HY/curve/Fed) | https://fred.stlouisfed.org/series/BAMLH0A0HYM2 ; https://fred.stlouisfed.org/series/T10Y2Y ; https://news.kalshi.com/p/fed-interest-rate-odds-january-hike-chances-surge-to-70-after-december-increase |
| FOMC calendar | https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm |
| USTR Section 301 Vietnam | https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-makes-determinations-and-proposes-actions-14-section-301-investigations-relating-structural ; https://ustr.gov/trade-topics/enforcement/section-301-investigations/section-301-structural-excess-capacity-and-production-manufacturing-sectors ; https://www.vietnam-briefing.com/news/vietnam-us-trade-talks-tariff-update.html/ ; https://english.vov.vn/en/economy/us-proposes-up-to-35-tariff-on-vietnamese-goods-possible-cut-to-20-post1353317.vov |
| Q3 date / consensus / Q2 reaction | https://bullstory.io/en/stocks/deck/earnings/2027-q3 ; https://www.tikr.com/blog/deckers-sinks-5-on-sales-outlook-cut-as-it-keeps-full-price-discipline-amid-rival-discounting |
| Earnings-gap history | https://finviz.com/news/293945/deck-stock-jumps-13-on-q3-earnings-beat-raised-fy26-guidance ; https://247wallst.com/investing/2025/10/23/deckers-outdoor-stock-plummets-after-earnings/ ; https://www.businesswire.com/news/home/20260129217686/en/ |
| ON Q3'26 | https://fashionunited.com/news/business/on-reports-record-revenue-in-third-quarter/2026111075660 |
| ESG 14.2 | https://sustainalytics.com/esg-rating/deckers-outdoor-corp/1008205579 (search summary) |
Quinn price history: Yahoo chart API (https://query1.finance.yahoo.com/v8/finance/chart/DECK?range=2y&interval=1d)

**Morgan QA:** Round 1 = FAIL (soft, 0 HIGH / 5 MED, 8.0/10) → แก้ M1–M5/L1–L5 แล้ว (ดู errata) → **Round 2 = PASS** 31 ธ.ค. (0 HIGH / 1 MED / 8 LOW, 8.5/10; แก้ N1–N7 และ N9 แล้ว ส่วน N8 คือ peer growth/moat และผลตอบแทนถือ 3 ปี เติมรอบหลังงบ Q3) · `agent_notes/morgan/2026-12-31_DECK_qa_round2.md` · PASS นี้ใช้กับคำแนะนำ WAIT เท่านั้น และหมดอายุเมื่องบ Q3 หรือผล USTR ออก

---

> ### ⛔ ใต้เส้นนี้คือรายงานรอบ 2026-09-25 เก็บเป็นประวัติเท่านั้น — ห้ามใช้ตัวเลขหรือคำแนะนำไปตัดสินใจ

## 📌 ข้อมูลหลัก (⚠️ รอบ 2026-09-25 — superseded โดย Update Log 2026-12-19 ด้านบน)

| Field | Value |
|-------|-------|
| Ticker | DECK (NYSE) |
| Date | 2026-09-25 |
| Price | **$78.59–80.15** (cross-checked Yahoo/Robinhood/TradingView/WSJ) |
| 52-Week Range | $77.37–$122.29 (-35% from high) |

## 🎯 คำแนะนำ (⚠️ รอบ 2026-09-25 — superseded)

| Field | Value |
|-------|-------|
| Recommendation | **HOLD/WAIT — MOS gate PASSES, Conviction gate FAILS** |
| Blended FV | **$105.45** (Emma $134.63×0.40 + Quinn $98×0.30 + Bear $74×0.30 — Emma's FV corrected from $130 after Morgan Round 3 found the stated 60/40 DCF/peer-relative blend didn't reconcile: $145.71×0.60+$118×0.40=$134.63, not $130) |
| MOS at $78.59 | **+34.2%** (≥15% gate ✅) |
| Conviction | **6.67/10 — FAILS Value bucket gate (≥7.0)** ❌ |
| Regime | RISK-ON 3/4 (per 2026-09-25 re-call) — not the binding constraint, conviction is |

## 📊 Score Dashboard (v2, full model detail) (⚠️ รอบ 2026-09-25 — superseded)

| Analyst | Fair Value | Conviction | Method |
|---|---|---|---|
| Emma (8-yr FCFF DCF, WACC 9.72%, terminal g 2.2%) | **$134.63** (corrected — DCF $145.71×0.60 + peer-relative $118×0.40 = $134.63; original report stated $130 which did not reconcile with its own 60/40 blend, caught by Morgan Round 3) | 6/10 | Full model: PV explicit FCF $7.54B + PV terminal $11.05B ($23.21B TV) = EV $18.59B + net cash $1.6B = $20.20B ÷ 138.6M shares |
| Quinn (3-scenario P-W EV: bear 25%/base 45%/bull 30%) | $98 | 7/10 | Bear $65.10 / Base $96.50 / Bull $127.50; Kelly +64% discrete; confirmed beta 1.15 |
| Bear (independent, reweighted scenarios + TV stress test) | **$74** | 7/10 | Found NEW Piper Sandler downgrade (Underweight, PT $85, "cracks in HOKA TAM"), On Running share gains vs HOKA in run-specialty (+112% vs +41%) |
| **Charlie Blended (40/30/30, corrected per CLAUDE.md)** | **$105.45** | **6.67 (avg)** | **HOLD/WAIT — conviction gate fails** |

---

## 💰 Valuation Detail — Emma's DCF (full model, not just a number) (⚠️ รอบ 2026-09-25 — superseded)

**Growth glide:** FY27 revenue growth 7.6% declining to 3.5% by FY34 (HOKA maturing toward UGG's mid-single-digit steady state)
**FCF margin:** 19.2% → 20.5% by FY34 (modest operating leverage)
**Terminal growth:** 2.2% (within CFA 1-3% band)

| | FY27 | FY28 | FY29 | FY30 | FY31 | FY32 | FY33 | FY34 |
|---|---|---|---|---|---|---|---|---|
| Revenue ($B) | 5.888 | 6.288 | 6.678 | 7.052 | 7.405 | 7.738 | 8.047 | 8.329 |
| FCF ($B) | 1.130 | 1.226 | 1.322 | 1.410 | 1.496 | 1.579 | 1.650 | 1.707 |
| PV @9.72% | 1.030 | 1.019 | 1.001 | 0.973 | 0.941 | 0.905 | 0.862 | 0.813 |

Sum PV explicit FCF = $7.54B | Terminal value = $23.21B (PV $11.05B, **59% of EV** — flagged by Emma herself as a key risk) | EV = $18.59B | Equity value = $20.20B ÷ 138.6M shares = **$145.71/share pure DCF**

## 📊 Quinn's Sensitivity Matrix (WACC × HOKA long-term growth) — real 5×5, not illustrative (⚠️ รอบ 2026-09-25 — superseded)

| WACC \ HOKA LT g | 2% | 5% | 8% | 11% | 14% |
|---|---|---|---|---|---|
| 8.50% | $49.72 | $76.21 | $156.20 | N/A | N/A |
| 9.00% | $46.00 | $67.96 | $125.57 | N/A | N/A |
| **9.72% (base)** | $41.53 | $58.80 | **$97.92** | $272.02 | N/A |
| 10.50% | $37.58 | $51.30 | $79.06 | $164.86 | N/A |
| 11.50% | $33.49 | $44.10 | $63.41 | $109.54 | $365.55 |

Highly convex — HOKA's growth durability is the dominant value driver, not the discount rate.

## 🏰 Moat Analysis (⚠️ รอบ 2026-09-25 — superseded)
**Narrow Moat** — confirmed via Morningstar (morningstar.com/company-reports/1484112): brand-intangible-asset based, UGG (~50% sales) + HOKA (~47%). Not Wide: HOKA faces fast-follower risk from On/Nike/Brooks; switching costs low; no network effects.

## 🏢 Business Deep Dive (⚠️ รอบ 2026-09-25 — superseded)
| Segment | FY26 Net Sales | Op Margin |
|---|---|---|
| HOKA | $2.587B (47%) | 35.2% |
| UGG | $2.739B (50%) | **38.2% (highest margin)** |
| Other/Teva | ~$146M (3%) | 11.2% |

UGG actually generates more operating-income dollars than HOKA despite the "HOKA growth story" narrative. Porter's Five Forces: Moderate new-entrant threat, Low-Moderate supplier power (tariff risk flagged), Moderate-High buyer power (wholesale accounts), Moderate substitute threat, **High and intensifying rivalry** (On Running accelerating past HOKA in run-specialty channel — direct evidence of competitive erosion).

## 🐻 Bear's Independent Findings (NEW vs v1 report) (⚠️ รอบ 2026-09-25 — superseded)
- **Piper Sandler downgraded to Underweight, PT $85** (from Neutral $100) — new since v1, explicitly cites "cracks in the HOKA TAM," calls promotional activity "unhealthy"
- **On Running run-specialty channel share: +112% vs HOKA's +41%** (H1 2026) — ⚠️ **QA CORRECTION (2026-09-25, Morgan Round 2):** this specific figure could not be corroborated by 2+ independent sources on re-verification. Directionally consistent commentary exists (Hoka losing run-specialty share to Nike/Topo/On is a documented trend), but the precise +112%/+41% split is unsourced beyond Bear's original search. Treat as **directionally credible, numerically unverified** — do not cite the exact percentages externally without a named source.
- **Terminal value stress test:** cutting terminal growth 2.2%→1.5% alone drops Emma's DCF to ~$139; combined with WACC bump to 10.5% + front-loaded growth correction → DCF compresses to ~$120-128, confirming Emma's own 59%-in-TV red flag is real
- Argued Quinn's 45% base-case weight is too generous given corroborating negative evidence — reweighted implicitly toward bear

## 📐 Terminal Value Sensitivity Disclosure (added 2026-09-25, Morgan QA Round 2 requirement) (⚠️ รอบ 2026-09-25 — superseded)
Emma's TV = 59% of DCF EV, above the 50% red-flag threshold. Per Morgan's audit, terminal growth 2.2% is individually defensible (Damodaran rule of thumb: stable growth ≤ risk-free-rate/nominal-GDP proxy ~5%), but the flag's *magnitude* needed explicit quantification:

| Terminal growth | DCF Fair Value | Δ vs base |
|---|---|---|
| 1.5% | ~$139 | -4.8% |
| 2.2% (base) | $145.71 | — |
| 3.0% | ~$156 | +7.1% |

A 70bp haircut moves fair value ~5% — meaningful but not violent. Combined with a WACC bump to 10.5% (justified by market-punishment evidence, per Bear), DCF compresses further to ~$120-128. This sensitivity is disclosed here explicitly per Morgan's Round 2 finding that a red flag without a quantified range "lacks teeth."

## ⚠️ QA Correction Note (2026-09-25, Round 2) (⚠️ รอบ 2026-09-25 — superseded)
Quinn's original "forward-looking Sharpe ratio" calculation used **WACC (9.72%) as a proxy for expected return** — a conceptual error caught by Morgan's deep QA pass (WACC is a discount rate for valuation, not an expected-return input for a risk-adjusted-return ratio). **Corrected calculation** uses Quinn's own probability-weighted expected return (24.6%, from the P-W EV scenario blend) as the return input instead:

**Corrected forward Sharpe = (24.6% − 5.17%) / 41.1% = 0.473** (vs the erroneous 0.11 originally reported)

This is a materially healthier risk-adjusted profile than originally stated — it does not change the Blended FV, MOS, or Conviction scores (those never used the flawed Sharpe figure), but it corrects a standalone risk-metric that had understated DECK's risk-adjusted attractiveness. The trailing/realized Sharpe (-0.85, using actual 52-week return) is unaffected and remains a valid, separate metric — it correctly measures backward-looking realized risk-adjusted return, which was genuinely poor.


## 🌱 ESG Scorecard (⚠️ รอบ 2026-09-25 — superseded)
| Dimension | Score/Rating | Detail |
|---|---|---|
| **Sustainalytics Overall ESG Risk Score** | **12.24 — Low Risk** (source: Saxo Bank/Sustainalytics data feed) | Historically a Sustainalytics "Top-Rated ESG Company" (per 2023 annual report disclosure) |
| Environmental | 3.2 | Low environmental risk exposure — footwear/apparel manufacturer, not resource-extractive |
| Social | 5.77 | Moderate — supply-chain labor practices (Vietnam/Asia contract manufacturing) is the main watch area, consistent with the tariff/sourcing risk already flagged by Bear |
| Governance | Low (component of overall 12.24 score) | No major governance red flags found in this session's research |

**Interpretation:** DECK's ESG profile is a mild positive, not a factor materially affecting the investment thesis either way — Low Risk (12.24) sits comfortably below the "Medium Risk" threshold (20-30 on Sustainalytics' scale). No ESG-driven adjustment to Blended FV is warranted (unlike WPM's precedent where ESG-adjusted FV differed meaningfully from raw FV due to concentration/counterparty risk).

## 📅 Catalysts Calendar (⚠️ รอบ 2026-09-25 — superseded)
| Date | Event | Relevance |
|---|---|---|
| **Oct 22, 2026** | **Q2 FY2027 earnings** (confirmed, ir.deckers.com/Quartr) | Primary near-term catalyst — market will be watching for (a) HOKA revenue growth trajectory (re-acceleration vs continued deceleration is the core thesis question), (b) operating margin trend (recovery toward 22%+ vs continued buyback-masking pattern), (c) any update on Vietnam tariff resolution |
| **Oct 28, 2026** | **FOMC meeting** | CME FedWatch shows 67.5% probability of a hike to 400-425bps — per this session's Macro Scenario Stress Test, a confirmed hike would push Rf higher, mechanically compressing DCF fair value further via WACC |
| **Ongoing** | On Running (ONON) and Nike quarterly prints | Indirect catalyst — continued market-share commentary from competitors in run-specialty channel would corroborate or contradict Bear's structural-deceleration thesis |

## 🏢 Peer Comparison (verified live, 2026-09-25) (⚠️ รอบ 2026-09-25 — superseded)
| Metric | DECK | NKE | SKX | Edge |
|---|---|---|---|---|
| P/E (fwd) | **10.7x** | 21.0x | 14.4x | DECK (cheapest) |
| EV/EBITDA | **7.08-7.3x** | 11.3-11.4x | 9.6x | DECK (cheapest) |
| ROE (TTM) | **42.6%** | 22.1% | n/a (lower, not best-in-class) | DECK (highest) |
| Operating margin | ~20% (normalizing) | lower | ~10% (about half of DECK's) | DECK |
| FCF yield | ~10.3% | lower | n/a | DECK |
| 52-week change | -32.1% | mixed | mixed | — |

**Source note:** Investing.com head-to-head comparison (NKE vs DECK) + Yahoo Finance key statistics, cross-checked same day. DECK screens as "a growth stock masquerading as a value stock" per Investing.com's own framing — cheapest multiple in the peer set on every metric that matters (P/E, EV/EBITDA) while also posting the highest ROE (42.6%, nearly double NKE's 22.1%) and superior operating margin (~20% vs SKX's ~10%). This corroborates Emma's peer-relative cross-check ($107-153 implied by peer multiples) and reinforces that DECK's cheapness is not explained away by inferior business quality — the conviction gate failure is about forward-looking growth-durability risk (Bear's thesis), not present-day quality or valuation.

## ⚖️ Anti-Convergence Risk Check (⚠️ รอบ 2026-09-25 — superseded)
Per house protocol, flag when analyst conviction scores converge too tightly (risk of groupthink/anchoring) or diverge too widely (risk of unresolved fundamental disagreement) without explanation.

- **Conviction spread:** Emma 6 / Quinn 7 / Bear 7 → range 1.0 point, max gap 1.0 (Emma vs Quinn/Bear)
- **Threshold check:** Does NOT trigger the Anti-Convergence flag (house threshold is typically a >3.0-point gap for "genuine disagreement requiring reconciliation," per precedent cases like SHOP's Emma 7.0/Quinn 4.5/Bear 6.5 gap of 2.5, or ETN's Quinn 4.5 vs team average gap). DECK's 1.0-point spread is tight but not suspiciously uniform — no single analyst is a lone outlier, and Bear (structurally the "adversarial" role) actually converged with Quinn near the top of the range rather than being the low outlier, which is itself informative: even the devil's-advocate role found real fundamental problems (buyback-masked EPS, fresh downgrade, competitive share loss) independent of methodology, not just playing contrarian for its own sake.
- **Fair value spread is wider than conviction spread** ($130 Emma / $98 Quinn / $74 Bear — a genuine 43% range top-to-bottom) — this is the more informative divergence: it reflects real methodological differences (DCF vs P-W-EV vs stress-tested-bear-case) rather than psychological anchoring, and is explicitly reconciled via the weighted blend rather than averaged away.
- **Conclusion: no groupthink risk flagged.** The team converged on a shared HOLD/WAIT conclusion via three independently-reasoned but methodologically distinct paths, which is closer to genuine triangulation than convergence-by-anchoring.


1. HOKA growth re-accelerates above mid-teens for 2 consecutive quarters WITH margin expansion (not buyback-driven EPS)
2. FY27 operating margin guided back to 22%+ on genuine operating leverage
3. Tariff resolution removes the unhedged Vietnam-sourcing cost headwind

---

## ⚠️ Morgan Round 3 Correction Note (2026-09-25, fresh audit of on-disk file, not verbal summary) (⚠️ รอบ 2026-09-25 — superseded)
Round 3 QA (the first pass to read the actual file content per the new house rule, rather than a verbal summary) found the weight-correction purge was clean (no stale 40/35/25 or $104.80 leftovers) and Sharpe/MOS math confirmed correct — but caught a genuine, previously-missed **HIGH** issue: **Emma's stated $130 fair value did not reconcile with her own documented 60/40 DCF/peer-relative blend.** $145.71×0.60 + $118×0.40 = **$134.63**, not $130 — a $4.63 (3.4%) silent discrepancy in the highest-weighted (40%) input to the entire Blended FV. Corrected: Emma FV $130→$134.63, Blended FV $103.60→**$105.45**, MOS +31.8%→**+34.2%**. Conviction (6.67) and final recommendation (HOLD/WAIT) unaffected.

Round 3 also flagged two MEDIUM design/documentation issues, left as open notes rather than corrected (not calculation errors, just limitations to disclose):
- **Conviction-averaging circularity:** Bear's conviction score (7/10 — high confidence in a *bearish* thesis) is averaged into the same 6.67 gate score used to judge bull-thesis conviction. A confident Bear mechanically pulls the average down and helps fail the gate — the average measures cross-agent self-confidence direction-agnostically, not bull-conviction specifically. This is a real design question for the house rules (not something this report can unilaterally fix), flagged for CIO/Charlie review.
- **Peer Comparison "DECK highest ROE"** claim never included SKX's actual ROE figure, making "highest" an unsupported superlative among the three-way peer set — noted for correction if this report is revisited.

This is now the **second real QA-fail-and-fix cycle** in this DECK rerun (Round 2 caught the Sharpe/WACC conflation; Round 3 caught the Emma-blend reconciliation gap) — direct evidence that repeated, deepening audit passes surface distinct real errors each time, not diminishing returns on the first pass alone.

## ⚠️ Weight Correction Note (2026-09-25, discovered before Morgan Round 2) (⚠️ รอบ 2026-09-25 — superseded)
This report initially blended Emma/Quinn/Bear at **40/35/25**, sourced from the `blj-cfa-research` skill mirror. Before dispatching the deeper Morgan QA pass, a direct re-check of `CLAUDE.md` (the actual source of truth, per the skill's own "always verify live" warning) found the **CLAUDE.md Return-side Rule Classification Table explicitly locks the weight at 40/30/30** ("Blended FV weights (40/30/30) | Return-side | ❌ [cannot change before rolling 8Q alpha trigger]"). **The skill mirror was stale/wrong.** Corrected: Blended FV = $130×0.40 + $98×0.30 + $74×0.30 = **$103.60** (was $104.80). MOS = +31.8% (was +25.0%). Conviction average is unchanged (6.67, still fails the 7.0 gate) since weights don't affect conviction averaging. **Final recommendation is unaffected** (still HOLD/WAIT on the conviction gate), but this was a genuine calculation error that would have propagated into `decisions.md`/`dashboard/data.js` if not caught here. The skill has been corrected to flag this explicitly for all future analyses.



**Round 1 (standard pass):** PASS conditional — 0 HIGH, 1 MEDIUM (recommendation gating), Data Quality 9/10

**Round 2 (deep pass, requested by CIO specifically to test cross-agent consistency and QA-fail-loop mechanics):** Initial verdict **FAIL** — 2 HIGH, 3 MEDIUM issues found:
- **HIGH #1 (real):** Quinn's "forward-looking Sharpe ratio" used WACC as an expected-return proxy — a conceptual/methodological error. **Fixed:** corrected Sharpe = 0.473 using Quinn's own P-W expected return (24.6%) instead of WACC. See correction note above.
- **HIGH #2 (stale-input artifact):** Morgan's audit was run against a verbal summary of the report, not the on-disk file — which had already been corrected earlier in the session to explicitly state HOLD/WAIT. Not a live defect once traced back to the actual file.
- **MEDIUM #1 (real):** Bear's "+112% vs +41%" channel-share stat not corroborated by 2+ sources — caveated above.
- **MEDIUM #2 (real):** Terminal-growth sensitivity not quantified despite 59%-of-EV flag — table added above.
- **MEDIUM #3 (minor):** Beta "independent confirmation" traceability gap — both Atlas and Quinn's beta (1.15) independently verified via Yahoo Finance AND StockAnalysis.com, genuinely consistent, just under-documented which subagent pulled from which source.

**Round 2 status after fixes: Data Quality Score improves from an audited 7/10 to an estimated 8.5/10** (2 genuine issues fixed with corrections shown transparently, 1 stale-input false positive resolved, 1 minor traceability gap noted for future reports). This is the first genuine QA-fail-and-fix loop in this rerun — mirrors the DXCM/ICE precedent pattern in the team's history where Morgan Round 1 catches something real and Round 2 confirms the fix.


---

## ⚙️ Behind the Scenes — v1 vs v2 Comparison (what changed and why) (⚠️ รอบ 2026-09-25 — superseded)

| Aspect | v1 (2026-09-24) | v2 (2026-09-25, full pipeline) |
|---|---|---|
| Execution model | Charlie/Atlas/Emma/Quinn self-role-played (same context); Bear/Morgan isolated subagents | **ALL 5 remaining roles (Atlas/Emma/Quinn/Bear/Morgan) as isolated subagents**, fresh context each |
| Emma's DCF | Stated FV $110, no shown model | **Full 8-year FCFF model shown**, explicit WACC build, sensitivity table, Porter's 5F, Morningstar moat citation |
| Quinn's analysis | Stated FV $118, no shown model | **3-scenario P-W EV with stated probabilities, real 5×5 sensitivity matrix, Kelly criterion calc, verified beta independently** |
| Bear's findings | Found op-income decline, margin cut, BMO downgrade, short interest rise | **Found NEW Piper Sandler downgrade (Underweight $85) and On Running share-gain data not in v1** — deeper research surfaced additional real evidence |
| Blended FV | $103.30 | $103.60 (40/30/30 weighting, corrected — see Weight Correction Note) |
| Conviction | ~6.0 (average, informal) | 6.67 (average of 6/7/7, each independently justified) |
| Final gate outcome | HOLD/WAIT (after correction) | HOLD/WAIT (same conclusion, reached with much deeper evidence) |
| Time/resource cost | ~15 min, 1 Bear + 1 Morgan subagent call | **~25 min, 5 subagent calls (Atlas, Emma, Quinn parallel, Bear, Morgan) — noticeably more token/time cost, matching user's experience that the old CLI team "always ran out of tokens"** |

**Key takeaway:** The full 9-agent-equivalent pipeline (5 isolated subagents here, since Charlie orchestrates and doesn't need isolation) reached the **same final recommendation** (HOLD/WAIT, conviction-gated) as the faster v1 run, but surfaced genuinely new evidence (Piper Sandler downgrade, On Running channel-share data) and produced auditable, checkable models (DCF table, sensitivity matrix, Kelly calc) instead of bare assertions. This is the real difference: not a different conclusion, but far more rigor, evidence depth, and auditability — at roughly 1.5-2x the time/resource cost.

---

## 🏁 Conclusion (⚠️ รอบ 2026-09-25 — superseded)
DECK remains a **HOLD/WAIT** — MOS clears easily (+34.2%) but conviction (6.67) fails the Value bucket gate (≥7.0), consistent with the recurring dual-gate-failure pattern (WPM/PGR/DXCM/ABBV). The full-rigor run did not change the verdict, but substantially increased confidence in it: Bear surfaced concrete new competitive-erosion evidence (On Running's channel share gains, a fresh Underweight rating) that make the "HOKA deceleration is structural" case stronger than the v1 report could show, and Emma/Quinn's explicit models make the 59%-terminal-value-dependency risk and the convex sensitivity to HOKA's growth rate auditable facts rather than assertions.

**Status: HOLD/WAIT — logged to watchlist, not deployed. Same conclusion as v1, materially more rigorous evidence base.**
