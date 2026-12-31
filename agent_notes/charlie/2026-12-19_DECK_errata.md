# Charlie — Errata ของ DECK Full VS2 (2026-12-19) ตาม Morgan QA Round 1

ไฟล์ Atlas/Emma/Quinn/Bear ไม่ถูกแก้ (ไฟล์ของ agent อื่น) — ตัวเลขด้านล่างเป็น erratum ที่ downstream ต้องใช้แทน
| # | ที่ | ค่าเดิม | ค่าที่ถูก |
|---|---|---|---|
| E1 | Atlas §G peer median ROIC (ถูกอ้างใน Emma §C/1.6#6/peer table, Quinn §1/§9) | 28.5%, DECK +38.0pp | **20.39%**, DECK **+46.1pp** (median ของ 10.51/17.23/23.55/33.38) |
| E2 | Quinn bridge | lease method A, shares 134.5M | ใช้ lock: หัก lease $539.52M + shares 133.48M → **Quinn ≈ $99.15** (Charlie ใช้ค่านี้ใน Blended ทางการ; $102.25 = ค่าที่ Quinn ส่ง) |
| E3 | USTR Section 301 Vietnam (Bear/Update Log ร่างแรก) | ประกาศ 3 ธ.ค. | **25 พ.ย. 2026** (USTR press release; comments 5 ม.ค., hearing 25 ม.ค. 2027; up to 35%; "would consider 20%" ไม่ใช่การรับประกัน; footwear อยู่ในภาคที่ถูกพิจารณา) |
| E4 | Quinn MOS | +35.1% (คือ upside FV/P−1) | สูตรบ้าน (FV−P)/FV = 26.0% (as-submitted) / 23.7% (adjusted $99.15) |
| E5 | Emma | close-peer $81.47 / peer median $101.24 (ส่วนบน) | $81.51 / $101.22 (ตาราง G) |
| E6 | Atlas regime reference high | 7,844.52 → drawdown −6.92% | crashPlaybook ใช้ closing high 7,818.93 → −6.62% (ไม่เปลี่ยน tier) |
| E7 | Morningstar FV $115 (Emma) | ใช้เป็น corroboration | วันที่ไม่ยืนยัน — **ห้ามใส่ใน data.js/thesisBullets/dashboard** |
| E8 | Atlas cyclicality test | PENDING | ยังไม่คำนวณ (ไม่เปลี่ยนวิธีหลัก) |

## เพิ่ม 2026-12-31 (หลัง Morgan QA Round 2 = PASS)
| # | ที่ | สิ่งที่แก้ |
|---|---|---|
| E9 | รายงาน — ตัวเลขฐานเก่า | ESG-adj FV $101.87 → **$100.94** · Blended FV₅ $157.7 → **$156.3 (+15.6%/ปี)** เพราะ Quinn ต้องใช้ฐาน $99.15 · ภาษี 35% → Blended ≈ **$87–90** |
| E10 | Kalshi | ~70% hike (19 ธ.ค.) → **≈89% ณ 31 ธ.ค.** · baseline 18 ธ.ค. ที่ถูกคือ ≈84% (`agent_notes/atlas/2026-12-31_regime.md`) |
| E11 | Cyclicality test (E8/L6) | ยังไม่คำนวณ เพราะต้องใช้ EBIT 10 ปีซึ่งไม่อยู่ใน Data Package รอบนี้ · ทำในรอบ re-verify หลังงบ Q3 · ไม่กระทบวิธีหลัก (DCF FCFF) หรือคำแนะนำ WAIT |

*Charlie — 2026-12-31 | DECK Errata (update)*
