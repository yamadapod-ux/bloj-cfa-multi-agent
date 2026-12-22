import io
p = "portfolio/watchlist.md"
content = open(p, encoding="utf-8").read()
add = """

## Scout Report § Round 116 (Energy Equipment / Marine Construction & Offshore Services — HAL, BKR, RIG, OII, NOV, DHT, FRO, AR) — 2026-12-22

**Step 0 (WP3):** `node scripts/actions.js check` — เปิดอยู่ **6 เรื่อง**, เลยกำหนด **3** (ACT-0027 Charlie เลย 14 วัน · ACT-0030 Max/CRM เลย 14 วัน · ACT-0041 Emma/SLM เลย 7 วัน). ไม่มีงานครบกำหนดวันนี้ · ไม่มี CIO item. **ข้อสำคัญ:** ACT-0030 (CRM Stage 2) ไม่มีไฟล์ .md ปิดงานจริง — มีแต่ `.py` (agent_notes/emma/2026-12-19_CRM_full_model.py, 2026-12-20_CRM_model.py, scripts/crm_2026-12-19/ + scripts/crm_2026-12-20/) ที่รันผ่านได้ผล; ส่งผล ACT-0030 ยังไม่ครบ และเพิ่ม **ACT-0047 [Charlie] due 2026-12-29** เพื่อให้ Emma หรือ Quinn เขียน formal write-up (อยู่ใน backlog ไม่กระทบงบ scout)

**Prune (Step 0):** ไม่มี de-list ใหม่ (live Pending 9 = MMS/CRI/NBIX/BYD/WGO/AN/GPI/LAD/PRDO — ทุกแถวมี target 12-27 หรือวันเดียวกัน, ไม่มีตัวใด Rule #1/#2/#3 ผ่าน; AN decisions.md 29 hits = แถวเก่า 2026-11-25 ไม่ใช่ formal verdict ที่ส่งผ่าน pipeline)

**Sector:** Energy Equipment / Marine Construction & Offshore Services — **sector gap จริง:** Oilfield Services ถูก scout ครั้งเดียวคือ R45 (2026-09-29, Materials mandate ที่ใส่ MOS ที่ potash มาให้ — ไม่ใช่ dedicated oilfield) และ tanker/Offshore ก็มีแค่ข้อสังเกตบางจุดใน R34/R102 ไม่มี dedicated round ใน 30 วันล่าสุด · R115 เลือกวันอื่น · ไม่ซ้ำ holdings / decisions.md / exclusion list

### Price (Yahoo chart API, range 2y, close 2026-12-21 — วันจันทร์ถัดไปจาก last close 12-18)
| Ticker | Close 12-21 | 52W high | % off high | Filter A (>=20%) |
|---|---|---|---|---|
| **OII** | $33.41 | $54.25 | **-38.4%** | PASS |
| **RIG** | $4.93 | $7.66 | **-35.6%** | PASS |
| **BKR** | $48.08 | $70.41 | **-31.7%** | PASS |
| **HAL** | $30.06 | $43.59 | **-31.0%** | PASS |
| **AR** | $32.76 | $45.75 | **-28.4%** | PASS |
| FRO | $48.39 | $59.75 | -19.0% | FAIL (ใกล้เส้น 1.0pp) |
| NOV | $17.64 | $21.93 | -19.6% | FAIL (ใกล้เส้น 0.4pp) |
| DHT | $22.45 | $26.91 | -16.6% | FAIL |
| ARMK | $60.52 | $62.65 | -3.4% | FAIL (Aramark — ไม่ใช่ oilfield, ใส่ไว้เพื่อ cross-check การแยก sector) |

**Source:** Yahoo Finance chart API (`query1.finance.yahoo.com/v8/finance/chart/<T>?range=2y&interval=1d`, retrieved 2026-12-22, close 12-21 = ปิดตลาดวันจันทร์แรกหลัง 12-18). ราคา 12-18 ที่ ledger/พอร์ตใช้อยู่: OII $32.54 / RIG $4.87 / BKR $47.20 / HAL $29.40 / NOV $17.64 — 12-21 มาจาก Yahoo + 2-source ที่ WebSearch ยืนยันตรงกัน: [Perplexity quote page OII](https://www.perplexity.ai/finance/OII) $33.41, [stockanalysis HAL statistics](https://stockanalysis.com/stocks/hal/statistics/) Dec 21 close $30.06, [stockanalysis BKR statistics](https://stockanalysis.com/stocks/bkr/statistics/) $48.08, [Perplexity RIG](https://www.perplexity.ai/finance/RIG) $4.93.

### SEC / fundamentals (FY / 9M'26)
| | HAL | BKR | RIG | OII | NOV | DHT | FRO | AR |
|---|---|---|---|---|---|---|---|---|
| Revenue (latest) | Q3'26 $5.7B/qtr, FY25 ~$22.9B | Q3'26 $8.025B (+14% YoY), 9M $21.35B | Q3'26 $937M (-9% YoY), 9M $2.984B | Q3'26 $784.6M (+6%), 9M $490.7M | TTM ~$1.4B (หลัง FT AI divestiture) | 9M'26 rev ดีขึ้นต่อเนื่อง (ไม่ได้ดึงเต็ม) | 9M'26 ตาม WTI (FCF โต) | TTM $5.0-5.4B (contract logistics) |
| FCF / cash | FY25 FCF $1,857M (OCF 2,926 - capex 1,254 + PP&E sale 185) · Q3'26 FCF $156M | Q3'26 FCF $769M (OCF 1,005) · 9M ~$3.2B | Q3'26 FCF $131M (OCF 174 - capex 43) · 9M $479M | Q3'26 FCF $142M (OCF 163 - capex 21.1) · 9M $159M | ไม่ได้ดึงเต็ม | ไม่ได้ดึงเต็ม | 2026 FCF ~$2.2B (presentation: regular div $2.2B + special) | ไม่ได้ดึงเต็ม |
| Equity / B-Zero | + | + | + | + | + | + | + | + |
| Shares / mkt cap (12-21) | 827.1M / $24.86B | 993.1M / $46.87B | 2,174.9M / $5.51B | 99.43M / $3.24B | ไม่ได้ดึง | ไม่ได้ดึง | 222.6M / $10.77B | ไม่ได้ดึง |

**Sources:** [BKR Q3'26 release + 10-Q](https://investors.bakerhughes.com/news/press-releases/news-details/2026/Baker-Hughes-Announces-Third-Quarter-2026-Results/default.aspx) · [HAL Q3'26](https://stockrow.com/HAL/earnings) · [RIG Q3'26 8-K](https://www.deepwater.com/news/detail?ID=30681) · [OII Q3'26 8-K](https://www.sec.gov/Archives/edgar/data/0000073756/000007375626000152/exhibit_991x8kx3qx2026.htm) · [FRO 3Q'26](https://live.euronext.com/en/products/equities/company-news/2026-11-20-fro-third-quarter-and-nine-months-2026-results) · [ARMK FY26 8-K](https://www.sec.gov/Archives/edgar/data/1584509/000158450926000152/ex991armkq4fy2026.htm) · quote/mkt cap: [BKR](https://www.perplexity.ai/finance/BKR) / [RIG](https://www.perplexity.ai/finance/RIG) / [HAL](https://www.perplexity.ai/finance/HAL) / [OII](https://www.perplexity.ai/finance/OII) / [FRO](https://www.perplexity.ai/finance/FRO) / [ARMK](https://www.perplexity.ai/finance/ARMK)

### Filter B — Cheap (FCF yield >6% or EV/EBITDA bottom-third or P/B <5Y median)
| Ticker | FCF yield | Verdict |
|---|---|---|
| HAL | FY25 FCF $1,857 / $24,860 = **7.5%** (FY26 guide $1.6B -> 6.4% ยังผ่าน) | **PASS (1/3)** |
| BKR | 9M FCF $3,211 / $46,870 = 6.8% | **PASS (1/3)** |
| RIG | 9M $479 / $5,510 = 8.7% | **PASS (1/3)** |
| OII | 9M $159 / $3,240 = 4.9% | **FAIL** |
| FRO | FCF สูงมากแต่จ่าย $2.2B/dividend ทุกปี -> payout ~100%+ | FAIL (yield-trap: FCF หัก div ไม่เหลือ) |
| NOV / DHT / AR | ไม่ได้ดึงเต็ม | ไม่สรุป |

→ **OII ตกรอบที่ B ก่อน Filter C** (FCF yield 4.9% << 6%, EV/EBITDA ~19x ไม่ใช่ bottom-third) — แม้ราคาลงลึกที่สุด (-38.4%) นี่คือ pattern "price fell but earnings fell faster" (ตลาดคาด EBITDA guide 430-480M)

### Filter C — Real business (ROIC > WACC + ไม่ใช่ secular structural decline)
- **RIG — ผ่านเชิงโครงสร้าง:** contract drilling มี backlog + idle-rate ต่ำ; แต่ 9M'26 op income ยังติดลบบน revenue ลด 9% และหนี้สูง -> borderline, ต้องรอ 2Q26 trend (เหมือน precedent R33 DOW/LYB)
- **BKR — ผ่าน:** 9M revenue +14%, Q3 adj EBITDA margin 17.6%, ROIC อยู่เหนือ WACC ชัดเจน (E&P services ที่มี backlog + high renewal)
- **HAL — ผ่าน:** ROIC อยู่เหนือ WACC ตลอด 2025-26, backlog ซอฟต์แวร์/ซ่อมใต้น้ำ + Jafurah Saudi คืนตลาด 2027
- **OII — ตกเพราะ B ก่อน** (ROIC ดี but FCF yield ต่ำ)
- **FRO — ผ่านเชิงธุรกิจ** (tanker-rate cycle 2026) แต่ capital return = 100% ของ FCF -> ไม่มี FCF เหลือ reinvestment

### Filter D — Credible valuation gap (naive FV = normalized FCF / WACC)
| Ticker | ราคา | naive FV (estimate) | price/naive FV | Verdict |
|---|---|---|---|---|
| RIG | $4.93 | ~$4-6 (9M FCF $479 x 4 ~$1.9B / 9% ~$21.6B EV - net debt) | ~1.0-1.5x | FAIL — ไม่มีช่องว่างชัดเจน |
| BKR | $48.08 | ~$60-70 (9M FCF $3.2B -> TTM ~$4.3B / 9% ~$48B EV ~$48/share + net debt) | ~1.0-1.1x | FAIL — สอดคล้องกับตลาด price-in FCF recovery |
| HAL | $30.06 | ~$45-55 (FY26 guide FCF $1.6B / 9% ~$17.8B EV ~$21.5/share + net debt) | ~0.6-0.8x (ใกล้ fast-track สุดใน sector) | FLAG — แต่ FCF guide $1.6B ต่ำกว่า FY25 $1.857B มาก -> naive FV ต้องใช้ปีที่ดีกว่า |
| OII | $33.41 | ~$20-28 | ~1.5-2x | FAIL |
| FRO | $48.39 | FCF 2026 ~$2.2B - div $2.2B ~0 -> เหลือแค่ NAV/tanker value | n/a (capital-return machine ไม่มี FCF เหลือ) | FAIL |

**หมายเหตุ:** D เป็น scout-level estimate ไม่ใช่ VS2 — ใช้เป็น *prioritization* เท่านั้น (Fast-track/learning-queue ต้องมี full analysis). ไม่มีตัวไหนผ่าน D <=0.80x แบบชัดเจน

### Final routing — Round 116
| Ticker | ผล | ตกที่ | re-screen เมื่อ |
|---|---|---|---|
| OII | FAIL | **B** (FCF yield 4.9%, ไม่ใช่ bottom-third) | FCF yield >=6% หรือ EV/EBITDA เข้า bottom-third (บริษัทชี้ FCF 2027 > 2026 — รอ guide 2027) |
| RIG | FAIL | D (~1.0-1.5x, ไม่มีช่องว่าง) + C borderline | ราคา <= ~$3.4 (0.80x naive FV ต่ำสุด) และ op income กลับเป็นบวกต่อเนื่อง |
| BKR | FAIL | D (~1.0-1.1x, ไม่มีช่องว่าง) | ราคา <= ~$40 (0.80x) หรือ FCF TTM >=$4.8B (น่าจะไม่เกิด) |
| HAL | FAIL | D (ช่วง 0.6-0.8x ขึ้นกับปีที่ใช้; ไม่ชัดพอที่จะ fast-track) — C ผ่าน, B ผ่าน 1/3 | ราคา <= ~$24 (0.80x ของ FV จาก FCF guide $1.6B) หรือ FCF TTM >=$2.2B -> จะผ่าน D ชัด |
| FRO | FAIL | D n/a (capital return 100%, ไม่มี FCF เหลือ) + B fail (yield-trap) | ไม่มีเกณฑ์ — ต้องรอจัดสรรใหม่ (FCF ไม่ถูกดูดออกด้วย dividend/special) |
| NOV / DHT / AR | NOT EVALUATED (data ไม่เพียงใน budget) | - | รอบ re-check ถ้า CIO สั่ง; NOV -19.6% อยู่ใกล้ A แล้ว |
| ARMK | FAIL | ไม่ใช่ sector (Aramark - facilities services; -3.4% ไม่ผ่าน A) | - |

**Funnel: 9 screened (1 ดูแลข้าม sector) · 0 fast-track · 0 learning-queue · 9 reject** (B 1 [OII] · D 4 [RIG/BKR/HAL/FRO] · ไม่ผ่าน A 4 [FRO/NOV/DHT/ARMK]) · ไม่เพิ่ม Pending Analysis · ไม่เพิ่ม `buy_list.md` · ไม่มี fast-track -> **ไม่สร้าง ledger item** (ไม่รัน `actions.js add`)

**ข้อสังเกตส่ง Charlie/CIO:**
1. **Oil & Gas Equipment ถูกทิ้งราคามาก** (ทั้ง 4 ผ่าน A) แต่ **FCF ตามทันทีไม่ทัน** — ทั้ง 4 เป็น "FCF-low 2026, FCF-recover 2027" ตัวเดียวที่ D อาจพลิกคือ HAL ถ้าใช้ FCF guide $1.6B (0.6-0.8x) ซึ่งเป็น candidate ที่ CIO สั่ง full pipeline ได้ถ้าต้องการ (แต่ยังไม่ผ่านเกณฑ์ scout เพราะ D ต้องชัด <=0.80x ไม่ให้พึ่งสมมติฐาน)
2. **RIG/BKR ราคาเข้าใกล้ fair-value ที่ตลาดรับไปแล้ว** — ตลาดจ่าย FCF 9M แบบ forward ไม่ต้องจ่าย premium ให้ growth มาก
3. **NOV -19.6% / FRO -19.0%** อยู่ห่างเส้น A 0.4-1.0pp — ถ้าตลาด pullback อีก 2% จะเป็น A survivor; เก็บไว้เป็น "ใกล้เส้น" ไม่ใช่ reject ถาวร
4. **ไม่มี candidate ใหม่** -> ไม่มีผลต่อ backlog ledger (ยัง 6 เปิด/3 overdue)
5. **Data gaps:** NOV/DHT/AR ไม่ได้ดึง FCF/ROIC เต็ม (budget) — ไม่ใช่ reject แต่เป็น "ไม่ได้ประเมิน"; FRO market cap/FCF ต้อง verify จาก 10-K ไม่ใช่ presentation

**Sources:** Yahoo Finance chart API (ราคา/52W ทุกตัว, 2y history) · [BKR Q3'26](https://investors.bakerhughes.com/news/press-releases/news-details/2026/Baker-Hughes-Announces-Third-Quarter-2026-Results/default.aspx) · [RIG Q3'26](https://www.deepwater.com/news/detail?ID=30681) · [OII Q3'26 8-K](https://www.sec.gov/Archives/edgar/data/0000073756/000007375626000152/exhibit_991x8kx3qx2026.htm) · [HAL Q3'26](https://stockrow.com/HAL/earnings) · [FRO 3Q'26](https://live.euronext.com/en/products/equities/company-news/2026-11-20-fro-third-quarter-and-nine-months-2026-results) · quote/market cap: Perplexity quote pages (BKR/RIG/HAL/OII/FRO/ARMK) · [stockanalysis HAL statistics](https://stockanalysis.com/stocks/hal/statistics/)

*Max — 2026-12-22 | Scout Round 116 (Energy Equipment / Marine Construction & Offshore Services — 9 screened; 0 fast-track / 0 learning-queue / 9 reject [B 1 [OII] · D 4 [RIG, BKR, HAL, FRO] · ไม่ผ่าน A 4 [FRO, NOV, DHT, ARMK]]; NOV -19.6% / FRO -19.0% ใกล้เส้น A 0.4-1.0pp · prune 0 de-listed, live 9 คงเดิม)*
"""
open(p, "w", encoding="utf-8").write(content.rstrip("\n") + add)
print("appended ok")