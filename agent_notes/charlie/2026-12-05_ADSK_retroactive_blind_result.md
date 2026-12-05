<!-- blind-run: date=2026-12-05 prompt_sha256=2c13db3df23ad564b13f9d362f5aba2767a115428da3a27c96c58098c18f237d cwd=C:/Users/user/AppData/Local/Temp/tmp.InhUVt33Mm model=default tools=none num_turns=1 is_error=False -->

# ADSK — Independent FCFF DCF (valuation date 2026-11-27)

## 0. Context Audit
**CONTEXT AUDIT: NONE**

ใน context ไม่มี CLAUDE.md, memory, instruction หรือข้อมูลของทีมเพิ่มเติม มีเพียง system prompt, ข้อความผู้ใช้ (ข้อมูลดิบ ADSK) และ metadata ที่ระบบแนบมาอัตโนมัติ คือ environment info กับตัวระบุบัญชีผู้ใช้ ซึ่งไม่ได้ใช้ในการคำนวณ

## 1. Judgment Calls

| หัวข้อ | ที่เลือก | เหตุผล |
|---|---|---|
| Industry beta | **Software (System & Application) 1.25** | ธุรกิจเป็น CAD/BIM subscription แบบ system/application ตรงที่สุด ส่วน Internet 1.59 ไม่ใช่ธุรกิจนี้ และ Computer Services / Business Services / Advertising ไม่ตรง |
| Raw beta | เฉลี่ย Yahoo 1.25 และ deepviews 1.27 = **1.26** | สองแหล่งใกล้กัน |
| Forecast length | stub Q4 FY27 + **10 ปี (FY28–FY37)** | growth ปัจจุบัน ~14–16% ต้องใช้เวลาลดลงจนใกล้ TGR โดยไม่ต้อง fade แรง |
| Revenue FY27 | **$8,368M** (guidance midpoint) | บริษัทเพิ่งปรับ guidance ขึ้นหลัง Q3 |
| Growth path | FY28 12.5% แล้วลด 1pp ต่อปี จนถึง 3.5% ใน FY37 | FY28 มี MaintainX annualize เพิ่ม ~1pp แต่ billings โต 12% |
| Fade | **ไม่ต้อง fade** | ปีสุดท้าย 3.5% ≤ TGR + 3pp (6.0%) |
| EBIT definition | **GAAP-based, รวม SBC เป็นต้นทุน** | SBC ~8.6% ของ revenue เป็นต้นทุนจริง จึงไม่ใช้ non-GAAP 39% และไม่ใช้ reported FCF ที่บวก SBC กลับ |
| Margin path | 26.0% (FY27, ตาม GAAP Q3) → 27% → +1pp/ปี → 31% (FY32) → 33% (FY36–37) | operating leverage และค่าตัดจำหน่ายจาก acquisition ลดลง ซึ่งยังต่ำกว่า non-GAAP 39% ลบ SBC ~8% |
| Tax | 21% | ตามที่ให้มา (ไม่มี cash tax rate จริง) |
| D&A / capex | D&A 2.9%→1.3% ของ revenue, capex 0.9%→1.3% | net (D&A−capex) ลู่เข้า 0 ในปี FY37 เพื่อไม่ให้ terminal ได้ประโยชน์จาก D&A > capex |
| ΔNWC | inflow = **15% ของ Δrevenue** | deferred revenue 52% ของ revenue แต่ไม่มีข้อมูล receivables จึงใช้ค่า conservative และไม่เอา OCF timing benefit เต็มจำนวน |
| TGR | **3.0%** | เท่าเพดาน ต่ำกว่า Rf 4.94% และต่ำกว่า nominal GDP |
| Terminal RONIC | **20%** | สูงกว่า WACC ~10pp ตาม moat แบบ software แต่ต่ำกว่า ROIC ปัจจุบัน 38% ที่ถูก deferred revenue ดันขึ้น → reinvestment = 3%/20% = **15% ของ NOPAT** |
| Timing | mid-period สำหรับ FY28–37, **TV discount ที่ปลายปี FY37** (t=10.178) | conservative เพราะไม่บวก half-year uplift ให้ TV |
| Lease | **ไม่หักใน bridge** | US GAAP operating lease cost อยู่ใน EBIT แล้ว การหักอีกจะนับซ้ำ |
| Shares | **210.07M** (Q3 GAAP NI 563 ÷ EPS 2.68) | ข้อมูลมีเฉพาะ basic 208.00M จึง derive diluted ตามนี้ (flag) |

## 2. WACC

| Input | Blume | Bottom-up |
|---|---|---|
| Rf | 4.94% | 4.94% |
| ERP | 4.41% | 4.41% |
| Raw beta | 1.26 | — |
| Beta ที่ใช้ | 0.67×1.26+0.33 = **1.1742** | 1.25×(1+0.79×0.0898) = **1.3387** |
| Ke | 4.94+1.1742×4.41 = **10.12%** | 4.94+1.3387×4.41 = **10.84%** |
| E/V, D/V | 91.76% / 8.24% | 91.76% / 8.24% |
| Kd after-tax | 3.97%×0.79 = 3.14% | 3.14% |
| **WACC** | **9.54%** | **10.21%** |

**Base WACC = เฉลี่ย = 9.88%** ส่วนต่างระหว่างสองวิธี = 67bps (<150bps จึงไม่ต้องอธิบายเพิ่ม)

Flag: pretax Kd 3.97% มาจาก coupon ในอดีตและต่ำกว่า Rf การใช้ต้นทุนหนี้ที่สะท้อนตลาดจะเพิ่ม WACC ราว +10bps (D/V เล็ก ผลกระทบจำกัด)

## 3. FCFF ($M)

FCFF = NOPAT + (D&A − capex) − ΔNWC (ΔNWC ติดลบ = เงินเข้า) โดย NOPAT = EBIT×0.79

| ปี | Revenue | EBIT % | EBIT | NOPAT | Capex | D&A | ΔNWC | FCFF | t | DF | PV |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Q4 FY27 stub | 2,228 | 26.0% | 579.3 | 457.6 | 15.6 | 66.8 | −43.6 | 552.4 | 0.09 | 0.9916 | 547.8 |
| FY28 | 9,414.0 | 27.0% | 2,541.8 | 2,008.0 | 84.7 | 273.0 | −156.9 | 2,353.2 | 0.678 | 0.93814 | 2,207.6 |
| FY29 | 10,496.6 | 28.0% | 2,939.0 | 2,321.8 | 105.0 | 283.4 | −162.4 | 2,662.6 | 1.678 | 0.85382 | 2,273.4 |
| FY30 | 11,598.7 | 29.0% | 3,363.6 | 2,657.2 | 116.0 | 290.0 | −165.3 | 2,996.5 | 2.678 | 0.77708 | 2,328.6 |
| FY31 | 12,700.6 | 30.0% | 3,810.2 | 3,010.1 | 139.7 | 292.1 | −165.3 | 3,327.8 | 3.678 | 0.70723 | 2,353.6 |
| FY32 | 13,780.1 | 31.0% | 4,271.8 | 3,374.7 | 151.6 | 289.4 | −161.9 | 3,674.4 | 4.678 | 0.64366 | 2,365.1 |
| FY33 | 14,813.6 | 31.8% | 4,710.9 | 3,721.6 | 177.8 | 281.5 | −155.0 | 3,980.3 | 5.678 | 0.58581 | 2,331.7 |
| FY34 | 15,776.5 | 32.4% | 5,111.6 | 4,038.2 | 189.3 | 268.2 | −144.4 | 4,261.5 | 6.678 | 0.53316 | 2,272.1 |
| FY35 | 16,644.2 | 32.8% | 5,459.3 | 4,312.8 | 199.7 | 249.7 | −130.2 | 4,492.9 | 7.678 | 0.48523 | 2,180.1 |
| FY36 | 17,393.2 | 33.0% | 5,739.8 | 4,534.4 | 226.1 | 243.5 | −112.4 | 4,664.2 | 8.678 | 0.44162 | 2,059.9 |
| FY37 | 18,002.0 | 33.0% | 5,940.7 | 4,693.2 | 234.0 | 234.0 | −91.3 | 4,784.5 | 9.678 | 0.40193 | 1,923.0 |

- Stub: Q4 revenue = 8,368 − 6,140 (9M) = 2,228 โดยใช้ D&A 3.0% และ capex 0.7% ของ revenue และ ΔNWC = 15%×(1,162/4)
- DF = 1.0988^−t, WACC 9.876%, valuation date 2026-11-27 ถึงสิ้น FY27 (31 ม.ค. 2027) = 0.178 ปี
- ผลรวม PV ของ FY28–37 = 22,295.1 และรวม stub = **22,842.9**

## 4. Terminal Value, EV, Bridge, FV

| รายการ | ค่า |
|---|---|
| NOPAT FY38 = 4,693.2×1.03 | 4,834.0 |
| Reinvestment = 3%/20% = 15% | 725.1 |
| FCFF FY38 | 4,109.0 |
| TV = 4,109.0 / (9.876% − 3.0%) | **59,758** |
| DF ที่ t=10.178 | 0.38344 |
| **PV(TV)** | **22,913.6** |
| PV(explicit + stub) | 22,842.9 |
| **EV** | **45,756.5** |
| + Cash 1,677 + marketable securities 224 | +1,901.0 |
| − Debt (CP 993 + current notes 499 + LT notes 2,977) | −4,469.0 |
| − Lease | 0 (อยู่ใน EBIT แล้ว ดูหมายเหตุ) |
| − Minority / preferred | 0 (ไม่มีในข้อมูล) |
| + Non-operating assets อื่น | 0 (rabbi trust หักล้างกับหนี้) |
| **Equity value** | **43,188.5** |
| Diluted shares | 210.07M |
| **FV ต่อหุ้น** | **≈ $205.6** |
| **PV(TV)/EV** | **50.1%** |

## Flags
- **ข้อมูลที่ขาด:** diluted share count จริง, receivables และ NWC แยกรายการ, cash tax rate จริง, minority/preferred (สมมติเป็น 0)
- **ผลต่อ FV:** ถ้าหัก lease 234M ใน bridge จะลด FV ~$1.1/หุ้น แต่นับซ้ำกับ EBIT จึงไม่ทำ
- **Terminal reinvestment:** FCFF FY38 (4,109) ต่ำกว่า FY37 (4,785) เพราะเปลี่ยนมาใช้ reinvestment = g/RONIC แทน net D&A/NWC inflow ในช่วง explicit ซึ่งตั้งใจให้ conservative
- **ความไว:** ผลขึ้นกับ margin terminal (33%), RONIC และ WACC ค่อนข้างมาก เพราะ TV คิดเป็น ~50% ของ EV
- **หมายเหตุ:** ไม่ได้ใช้ราคาตลาดปรับ assumption ใด ๆ

*Emma (Blind) — 2026-12-05 | ADSK*