<!-- blind-run: date=2026-12-02 prompt_sha256=8359af2cd2f4c27136592535dac386e59ab98b9b1126fb228e1380b713857bf2 cwd=C:/Users/user/AppData/Local/Temp/tmp.XSwbpl8FLc model=default tools=none num_turns=1 is_error=False -->

# Emma (Blind): Residual Income Valuation, ALLY (Ally Financial)
As-of data date: 2026-11-20

## 0. Context Audit
**CONTEXT AUDIT: NONE**
Context ของฉันมีเพียง system prompt, ข้อความของผู้ใช้ (ข้อมูลดิบ ALLY) และ metadata ของ environment (อีเมลผู้ใช้ สำหรับระบุตัวตนเท่านั้น, ข้อมูล OS/โฟลเดอร์) ไม่มี CLAUDE.md, memory, instruction หรือข้อมูลของทีมอื่น

## 1. Judgment Calls

| รายการ | ที่เลือก | เหตุผล |
|---|---|---|
| Industry unlevered beta | **Consumer Finance 0.41** | ธุรกิจหลักคือสินเชื่อรถยนต์รายย่อย ความเสี่ยงหลักคือ credit cycle ของผู้บริโภค ไม่ใช่ commercial banking แบบ regional ถ้าเลือก Banks (Regional) 0.29 จะได้ bottom-up CoE ≈ 8.53% และค่าเฉลี่ย ≈ 9.15% |
| D/E สำหรับ relever | 2.308 (corporate debt ÷ market cap ตามที่ให้มา) | ไม่นับ deposits เพราะเป็น operating liability ของธนาคาร (flag: วิธีนี้เป็นการประมาณ) |
| Base CoE | ค่าเฉลี่ย 2 วิธี = **9.90%** | 2 วิธีห่างกันเพียง ~25 bps |
| Explicit forecast | **5 ปี** | ครอบคลุมช่วง ROE ที่ยังสูงกว่า CoE ก่อน fade |
| ROE Y1 = 11.5% | | ROE TTM 9.90% ต่ำเพราะรวมไตรมาสอ่อนช่วงต้น แต่ NI 9M-2026 annualized ≈ $1,412M (≈10.9% ของ BV) และ Q3 annualized ≈ 12% core ROTCE 13.1% เป็นฐาน tangible ที่สูงกว่า ROE บน book จึงใช้ 11.5% ซึ่งต่ำกว่า run-rate Q3 |
| ROE path | 11.5 → 11.5 → 11.0 → 10.5 → 10.0% | fade เป็นเส้นตรงเข้าหา CoE โดยถือว่า competitive advantage ของสินเชื่อรถยนต์ถูกกดทับตามเวลา (ประวัติ ROE ผันผวนมาก ตั้งแต่ ~5% ใน FY24–25 ถึงสูงมากใน FY21) |
| Terminal ROE | **9.90% = CoE** | ไม่มีกำไรส่วนเกินถาวรหลังปีที่ 5 (ไม่มี source ที่พิสูจน์ moat ถาวร) จึงได้ terminal RI = 0 |
| Payout (dividends + buybacks) | **50% ของ NI** | Dividend ที่ประกาศอยู่ที่ $1.40/ปี (~28%) แต่ CET1 10.2% สูงกว่าขั้นต่ำ 7.1% และมี buyback จึงใช้ 50% ผลของ buyback ที่ราคาต่ำกว่า book ต่อ BVPS ไม่ได้ model แยก (clean surplus, share count คงที่) |
| Non-operating items | **$0** | Ally Ventures ไม่มีขนาดที่ยืนยันได้ จึงไม่ใส่ตัวเลข (ดู flags) |

## 2. Cost of Equity

| Input | วิธี 1: Blume | วิธี 2: Bottom-up |
|---|---|---|
| Rf (10Y UST) | 4.92% | 4.92% |
| ERP (Damodaran implied) | 4.41% | 4.41% |
| Raw beta | 1.15 | n/a |
| Beta ที่ใช้ | 0.67×1.15 + 0.33 = **1.1005** | 0.41 × (1 + 0.79 × 2.308) = 0.41 × 2.82332 = **1.1576** |
| Beta × ERP | 4.853% | 5.105% |
| **CoE** | **9.773%** | **10.025%** |

- **Base CoE** = (9.773% + 10.025%) / 2 = 9.899% → ใช้ **9.90%**
- ส่วนต่าง 2 วิธี ≈ 25 bps (< 150 bps) ไม่ต้องอธิบายเพิ่ม

## 3. Residual Income รายปี (ต่อหุ้น, USD)
BVPS₀ = $43.24 · CoE = 9.90% · NI_t = ROE_t × BV_{t-1} · RI_t = (ROE_t − 9.90%) × BV_{t-1} · BV_t = BV_{t-1} + NI_t × (1 − 50%)

| ปี | BV ต้นปี | ROE | Net Income | RI | Discount factor (1.099⁻ᵗ) | PV(RI) | BV ปลายปี |
|---|---|---|---|---|---|---|---|
| 1 | 43.240 | 11.5% | 4.973 | 0.692 | 0.90992 | 0.630 | 45.726 |
| 2 | 45.726 | 11.5% | 5.259 | 0.732 | 0.82795 | 0.606 | 48.356 |
| 3 | 48.356 | 11.0% | 5.319 | 0.532 | 0.75337 | 0.401 | 51.015 |
| 4 | 51.015 | 10.5% | 5.357 | 0.306 | 0.68550 | 0.210 | 53.693 |
| 5 | 53.693 | 10.0% | 5.369 | 0.054 | 0.62375 | 0.033 | 56.378 |
| **รวม** | | | | | | **1.879** | |

## 4. Terminal และ Fair Value

| รายการ | ค่า |
|---|---|
| Terminal ROE | 9.90% (= CoE) |
| Terminal RI (ปี 6+) | 0 |
| PV(terminal) | $0.00 |
| BVPS₀ | $43.24 |
| + Σ PV(RI) ปี 1–5 | $1.88 |
| + PV(terminal) | $0.00 |
| ± Non-operating items | $0 (ไม่ได้ verify) |
| **FV ต่อหุ้น** | **≈ $45.12** |
| **Implied P/B** (FV ÷ BVPS₀) | **≈ 1.04x** |

FV เกือบทั้งหมด (~96%) มาจาก BVPS₀ ส่วน RI เพิ่มเพียง ~$1.88 ผลจึงอ่อนไหวต่อคุณภาพของ book value และ CoE มากกว่า ROE path

Cross-check (ข้อมูลเท่านั้น ไม่ได้ใช้ปรับ assumption): P/B ตลาดที่ให้มาคือ 0.84x เทียบกับ implied 1.04x

### Flags / Data gaps
1. **BVPS share count:** $43.24 ใช้ 300.54M หุ้น แต่หน้าปก 10-Q ระบุ 300.018M (12,994 ÷ 300.018 ≈ $43.31) ต่างกัน ~0.2% ใช้ $43.24 ตามที่ให้มา
2. **Common equity ลด $521M QoQ:** ส่วนที่ ~$220M อาจเป็น AOCI/fair-value ที่ยังไม่ได้ verify ถ้าเป็นผลชั่วคราวและกลับรายการ BV จริงอาจสูงกว่านี้
3. **Consensus EPS 2026 $5.00:** EPS 9M = $3.41 ซึ่งหมายถึง Q4 ≈ $1.59 สูงกว่า Q3 ($1.30) มาก จึงไม่ชัดว่าตัวเลขนี้เป็นปีใด ไม่ได้ใช้เป็น anchor ของ ROE path (NI Y1 ในโมเดล $4.97 มาจาก ROE assumption ข้างต้น)
4. **Ally Ventures:** ไม่ทราบขนาดเทียบเกณฑ์ ≥5% ของ market cap ใส่ $0 เป็น unresolved data gap ถ้ามีมูลค่าจริงที่ไม่อยู่ใน book จะเป็นส่วนบวก
5. **D/E:** นับเฉพาะ corporate debt (ไม่รวม deposits) และใช้ market cap เป็นตัวหาร ผลต่อ beta ค่อนข้างมากเพราะ D/E สูง (2.3)
6. **ไม่ได้ทำ sensitivity table** ตามขอบเขตงาน แต่ตัวแปรที่กระทบมากที่สุดคือ CoE, industry beta (Consumer Finance vs Regional Banks), terminal ROE และ payout

*Emma (Blind) — 2026-12-02 | ALLY*