# QA Report Round 2 — DECK 2026-12-31
**Reviewed by:** Morgan (QA Analyst)
**Status:** PASS (ตามเกณฑ์ qa.md: HIGH 0 · MEDIUM 1 ≤ 2 · Score ≥ 6) — ให้แก้ N1 ก่อน Leo บันทึก/push
**ขอบเขต:** `reports/DECK_2026-09-25_v2_full_pipeline.md` บรรทัด 1–155 (ส่วนปัจจุบัน) + ตรวจป้าย superseded ใต้เส้น · รอบ 1 · errata Charlie · Bear (ทั้งไฟล์) · Emma/Quinn (ยืนยันว่า Business Deep Dive และ matrix 5×5 มีจริง) · Atlas regime 12-31

คำแนะนำ WAIT ไม่เปลี่ยน · ไม่มีการซื้อขาย · 1.7 Blind Re-derivation ไม่บังคับ (ไม่ใช่ BUY)

## Data Quality Score: 8.5/10
| มิติ | คะแนน | หมายเหตุ |
|---|---|---|
| Source Quality | 8 | ตาราง Sources เป็น URL เต็มแล้ว · S&P 12/30 ยังไม่มี URL ที่ตรง (N5) |
| Data Freshness | 8.5 | ราคา 12/30 = ล่าสุด · Kalshi ในตาราง catalyst ล้าสมัย (N1) |
| DCF Assumptions | 8.5 | WACC 9.57% · TGR 2.2% (ไม่ได้รันใหม่) |
| Cross-agent Consistency | 8.5 | Quinn ปรับเป็น $99.15 เปิดเผยแล้ว |
| Atlas Integration | 8 | TC ตรงกับ record 12-31 ยกเว้น N1 |

## Step 0 — ตรวจราคาอิสระ
| ตัวเลข | Report | Morgan | ผล | แหล่ง |
|---|---|---|---|---|
| DECK close 30 ธ.ค. | $73.45 | $73.45 (29 ธ.ค. $74.19) | ตรง 0.0% | https://query1.finance.yahoo.com/v8/finance/chart/DECK?range=1mo&interval=1d · https://stockanalysis.com/stocks/deck/history/ · https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=DECK%7C.SPX&output=json |
| S&P 500 close 30 ธ.ค. | 7,331.44 | 7,331.44 | ตรง | https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=1mo&interval=1d · CNBC URL ข้างบน |
| 52W | $71.44–$122.29 | ตรง | ตรง | CNBC URL ข้างบน |
| USTR | 25 พ.ย. · ≤35% · 20% ภายใต้ ART · hearing 25 ม.ค. · comments 5 ม.ค. · footwear ในภาคที่ระบุ | ตรง | ตรง | https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-makes-determinations-and-proposes-actions-14-section-301-investigations-relating-structural |
| FOMC ม.ค. | 26–27 | 26–27 (Fed ระบุว่า tentative จนยืนยันในการประชุมก่อนหน้า) | ตรง | https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm |
| วันงบ Q3 | ยังไม่ยืนยันจาก IR | StockAnalysis: 28 ม.ค. (estimated) | flag ถูก | https://stockanalysis.com/stocks/deck/ |
| USTR final เวียดนาม | ยังไม่มี | WebSearch ไม่พบ final determination | Guard ยังล็อก | WebSearch |

Step 0.5: งบยังเป็น Q2 FY27 ชุดเดียวกับรอบ 1 (ตรวจกับ press release แล้วเมื่อ 19 ธ.ค. ตรง) รอบนี้ไม่ได้ดึงซ้ำ · cash พอร์ต 86.5% ไม่ได้ตรวจซ้ำรอบนี้

**ข้อสังเกตราคา (ไม่ใช่ error ของรายงาน):** StockAnalysis แสดง overnight **$82.28 (+12.02%) ณ 31 ธ.ค. 1:52 AM EST** · เป็นแหล่งเดียว ไม่พบข่าวรองรับ และ Yahoo intraday ไม่คืนข้อมูล จึง **ตรวจไม่ได้** (อาจเป็น print บางของ overnight session) · Charlie/Max ควรเช็คราคาหลังตลาดเปิด 31 ธ.ค. · ถ้าจริง MOS = (100.94−82.28)/100.94 = +18.5% ยังผ่าน 15% และ Guard ยังล็อก คำแนะนำไม่เปลี่ยน

## ผลรอบ 1: M1–M5 / L1–L8
| ข้อ | สถานะ | หลักฐาน (บรรทัดในรายงาน) |
|---|---|---|
| M1 FV₅ | แก้แล้ว | 54: Bear $142.5, Blended $156.3, +15.6%/ปี, เปิดเผยว่า Quinn/Bear เป็น roll-forward |
| M2 Quinn lock | แก้แล้ว (ทางเลือกใช้ $99.15 พร้อมเหตุผล; Quinn ไม่ได้ re-run) | 47, 48, 50, 70 |
| M3 URL | แก้แล้ว (เหลือ N5) | 28, 133–149 |
| M4 superseded + format | แก้แล้วตามขั้นต่ำ (เหลือ N8) | banner 8–9, 155 · H2 ทุกอันใต้ 155 มีป้าย (157–339) · Verdict 19 · Conviction Bar 33–40 · Timeline 93–101 · Entry/Stop 75–77 · CFA 80–81 · BD/5×5 เป็นบทย่อ + ชี้ไป notes (15, 79–81) |
| M5 Guard | แก้แล้ว | 20, 58–64, 105, 107 · ต้องทั้ง Q3 P1–P5 และ P6 · ไม่พบช่องเปิดก่อน |
| L1 USTR | แก้แล้ว | 69, 104 |
| L2 Street | แก้แล้ว 5.7% | 55 |
| L3 สูตร MOS | แก้แล้ว | 53 |
| L4 drawdown | แก้ผ่าน errata E6 + Atlas 12-31 ใช้ 7,818.93 (ไฟล์ 12-19 ไม่ได้แก้) | errata E6 |
| L5 median ROIC | แก้แล้วในรายงาน 20.39% / +46.1pp · notes เดิมยังมีเลขเก่า รวมถึง Emma/Quinn | 68, 118, E1 |
| L6 cyclicality | **ยังไม่แก้** — E8 รับทราบว่ายังไม่คำนวณ ไม่ได้บอกเหตุผล | E8 |
| L7 composite | แก้ผ่าน E5 · รายงานใช้ $81.51 | 119, E5 |
| L8 Morningstar $115 | แก้แล้ว (ห้ามใส่ dashboard) | 68, 71, E7 |

## คำนวณซ้ำ
| รายการ | Morgan | Report | ผล |
|---|---|---|---|
| Blended 0.40×111.12 + 0.30×99.15 + 0.30×89.14 | 44.448+29.745+26.742 = 100.935 | $100.94 | ตรง |
| Quinn adj 102.25×0.962×1.008 | 99.15 | 99.15 | ตรง |
| MOS @75.70 / @73.45 | 25.0% / 27.2% | 25.0 / 27.2 | ตรง |
| MOS รายคน @75.70 (Emma/Quinn/Quinn เดิม/Bear) | 31.9/23.7/26.0/15.1 | ตรง | ตรง |
| FV₅ Quinn 99.15×1.09835⁵ | 158.49 | 158.5 | ตรง |
| FV₅ Bear 89.14×1.09835⁵ | 142.49 | 142.5 | ตรง |
| Blended FV₅ | 156.25 | 156.3 | ตรง |
| ผลตอบแทน/ปี Emma/Quinn/Bear/Blended (ฐาน 75.70) | 16.9/15.9/13.5/15.6 | ตรง | ตรง (ที่ 73.45 Blended = 16.3%) |
| Entry MOS 15% | 100.935×0.85 = 85.80 | ≤$85.80 | ตรง |
| Conviction | 18.5/3 = 6.17 = Half | 6.17 Half | ตรง |
| ภาษี 35% บนฐานใหม่ | 90.7−0.93 = 89.8 → MOS 15.7% @75.70, 18.2% @73.45 | 89.8 / 15.7% | ตรง ผ่าน 15% (ดู N6) |
| Bear-adjusted | 0.4×105.3+29.745+26.742 = 98.61 → 23.2% | 98.62 / 23.2% | ตรง |
| WACC +50bp | 96.05−0.93 = 95.1 | 95.1 | ตรง |
| Street 95.20/100.94−1 | −5.7% | 5.7% | ตรง |

เลขฐานเก่า $101.87/$102.25 ในส่วนปัจจุบัน (46, 48, 50, 52, 54, 69) ติดป้ายว่าเป็นค่าที่ส่ง/ฐานเดิมทุกจุด ไม่มีจุดใดใช้เป็นค่าทางการ

## ประเด็นใหม่
| # | ระดับ | Reject Type | บรรทัด | ปัญหา | ค่าที่ถูก |
|---|---|---|---|---|---|
| N1 | MEDIUM | DATA_ERROR | 106 | "Kalshi ~70% hike ณ 19 ธ.ค." — Atlas 12-31 ระบุเองว่า 70% ผิด และรายงานอ้าง record นั้นที่บรรทัด 29 | "Kalshi ≈89% ณ 31 ธ.ค. (25bp 0.87 + >25bp 0.02); baseline 18 ธ.ค. ที่ถูก ≈84% — `agent_notes/atlas/2026-12-31_regime.md`" (Morgan อ้างตาม Atlas ไม่ได้ query Kalshi เอง) |
| N2 | LOW | DATA_ERROR | 89 | "buyback avg $98.77 > FV ของ Bear/Quinn" เป็นเท็จสำหรับ Quinn ($99.15) | "> FV ของ Bear $89.14 และใกล้ FV ของ Quinn $99.15" |
| N3 | LOW | FORMAT | 76 | "ปัจจุบัน $75.70 อยู่ในโซน" | "ปัจจุบัน $73.45 (30 ธ.ค.) อยู่ในโซน" |
| N4 | LOW | FORMAT | 25, 129 | ช่วงราคาหลังงบ ($61–67, $83–87, +30.7%) คิดจาก $75.70 โดยไม่บอกฐาน | เติม "(ฐาน $75.70)" |
| N5 | LOW | SOURCE_MISSING | 28 | S&P 7,331.44 อ้าง "2 แหล่งเดียวกัน" แต่ URL เป็นของ DECK | ใส่ URL ^GSPC (Yahoo) และ CNBC symbols=.SPX |
| N6 | LOW | SANITY_FAIL | 52, 129 | ภาษี 35% แสดงจุดเดียว $89.8 · Bear ให้ช่วง $88–91 บนฐานเดิม (≈$87–90 ฐานใหม่) ขอบล่าง MOS 13% @75.70, 15.6% @73.45 · กรณีบวกเพิ่มเต็ม 300–360bp ต่ำกว่านี้อีก | เติมช่วง ≈$87–90 |
| N7 | LOW | SOURCE_MISSING | 31 | "ไม่พบรายการใหม่" เกินจริง: มีบทความ CNBC 20–23 ธ.ค. และ 247WallSt 30 ธ.ค. (UBS Buy, PT $140→$137 ไม่ระบุวันปรับ) | "ไม่พบข้อมูลบริษัท/ภาษีใหม่ที่กระทบสมมติฐาน" · https://247wallst.com/investing/2026/12/30/deckers-outdoor-is-down-nearly-30-in-2026-2027-could-bring-80-returns-according-to-this-ubs-analyst/ |
| N8 | LOW | FORMAT | 1–4, 11–149 | หัวรายงานยังเป็น 09-25 · ส่วนปัจจุบันไม่มี Market Cap/Sector · peer table ไม่มี Rev Growth/Moat · หัวข้อส่วนใหญ่ไม่มี [CFA Lx] · ผลตอบแทน WAIT ให้แบบ 5 ปี ไม่มี "ถือ 3 ปี" (Fix #6) | เติมเมื่อแก้รอบถัดไป (หลังงบ Q3) |
| N9 | LOW | FORMAT | 151 | สถานะ QA ยังเป็น "Round 2 รอ" | ใส่ PASS + path ไฟล์นี้ |

## Morgan QA Verification (CLAUDE.md protocol)
- Data Integrity: ราคา ≥2 แหล่ง PASS · market cap ($10.10B/$75.70 ≈ 133.4M หุ้น) PASS · MOS PASS · ratios อยู่ในช่วง PASS · อายุข้อมูล PASS ยกเว้น N1
- Rule Compliance: WAIT สอดคล้อง Binary Catalyst Guard PASS · tier Half PASS · TC + D5 1% PASS · Stop −20% PASS · VS2 (ชั้น 1, 1.4, 1.5, 1.6) PASS โดยมีข้อจำกัดที่เปิดเผย (FV₅ roll-forward, L6)
- Source Annotation: PASS ยกเว้น N5

## หมายเหตุถึง Leo / Charlie
- PASS นี้ครอบคลุมคำแนะนำ WAIT เท่านั้น และหมดอายุเมื่องบ Q3 หรือผล USTR ออก ต้อง QA ใหม่ก่อน 1.7 blind re-derivation
- data.js: ใช้ Blended $100.94 · Emma $111.12 / Quinn $99.15 / Bear $89.14 · median ROIC 20.39% · ห้ามใช้ 28.5% หรือ Morningstar $115 · Structured Data Block ของ Emma ยังอิงราคา $75.70 ต้องปรับ

---
*Morgan — 2026-12-31 | DECK QA Round 2*
