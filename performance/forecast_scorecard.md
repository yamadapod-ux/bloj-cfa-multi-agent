# Forecast Scorecard — WP-E E4 (ให้คะแนนทุก forecast ไม่ใช่แค่ trade)

เริ่ม 2026-12-04 · Owner: Vera (ให้คะแนน) / Hermes (infra + data pull) · อ้าง `performance/experiment_plan.md` (E0/E4)

## วิธีทำ
สำหรับทุก report ใน `dashboard/data.js` REPORTS ที่อายุ ≥6 เดือน (นับจากวันวิเคราะห์ถึงวันนี้):
1. หาวันที่ตรง 6 เดือนหลังวันวิเคราะห์ (ถ้าไม่ใช่วันตลาดเปิด ใช้วันตลาดเปิดก่อนหน้าที่ใกล้ที่สุด)
2. ดึงราคาปิดวันนั้นจาก ≥2 แหล่ง ตรงกัน (Training Knowledge Ban — ห้าม estimate)
3. คำนวณ `FV error % = (realized − blendedFV) / blendedFV` และเทียบทิศทางกับ recommendation (BUY ควรขึ้น, AVOID/HOLD-overvalued ควรลงหรือทรงตัว)
4. 12 เดือน: ยังไม่มี report ใดครบ (กองทุนเริ่ม 2026-05-09, report แรกสุด 2026-04-24 อายุแค่ ~7.3 เดือน ณ วันนี้) — เริ่มเก็บเมื่อ report แรกครบ 12 เดือน (~2027-04)
5. **H1 (เทียบ Street PT):** ยังไม่เริ่ม — ต้องมี Street PT median ที่บันทึกไว้ ณ วันวิเคราะห์ของแต่ละ report ก่อน (field นี้ยังไม่ครบทุก report เก่า ใส่เป็น backlog แยก ไม่ปนกับรอบนี้)

## รายชื่อ report ที่อายุ ≥6 เดือน ณ 2026-12-04 (20 ตัว, cutoff วันวิเคราะห์ ≤2026-06-04)
CCJ·HIMS·TMDX (04-24) · RKLB (04-29) · MRVL (05-06) · STRL·V (05-07) · LDOS (05-14) · FICO (05-15) · NVDA·INTU (05-16) · APP (05-17) · AVGO·AMD (05-18) · GEV·NOK·META (05-19) · ALAB (05-20) · FPS·CLFD (05-22)

## ผลที่ดึงแล้ว (4/20, ยืนยัน 2 แหล่งตรงกัน)

| Ticker | วันวิเคราะห์ | ราคาวิเคราะห์ | Blended FV | Rec | วันที่ 6mo mark | ราคาปิดจริง | แหล่ง (2) | FV error % | ทิศทางตรง rec ไหม |
|---|---|---|---|---|---|---|---|---|---|
| CCJ | 2026-04-24 | $52.50 | $44.00 | HOLD | 2026-10-23 (ตลาดปิด 24 เป็น Sat) | **$78.60** | stockanalysis.com/stocks/ccj/history (retrieved 2026-12-04) · finance.yahoo.com/quote/CCJ/history (retrieved 2026-12-04, close 78.60/adj 78.39) | **+78.6%** (realized สูงกว่า FV มาก) | ❌ ไม่ตรง — FV มองว่าแพง (HOLD, FV<price วิเคราะห์) แต่ราคาจริงขึ้นต่อแรง (+49.7% จากราคาวิเคราะห์) → FV เดิมอนุรักษ์เกินไปสำหรับ uranium/nuclear re-rating รอบนี้ |
| RKLB | 2026-04-29 | $25.00 | $38.00 | BUY | 2026-10-29 | **$59.10** | finance.yahoo.com/quote/RKLB (retrieved 2026-12-04, close 59.10) · cards.keenable.ai RKLB overview (retrieved 2026-12-04, stock price is $59.10 at the Oct 29, 2026 close) | **+55.5%** (realized สูงกว่า FV มาก) | ✅ ตรงทิศทาง — BUY ที่ $25 ถูกต้อง ราคาขึ้น +136% จากราคาวิเคราะห์ แต่ FV $38 อนุรักษ์เกินไป (capture upside ได้แค่ส่วนหนึ่ง) |
| MRVL | 2026-05-06 | $72.00 | $112.00 | BUY | 2026-11-06 | **$141.20** | finance.yahoo.com/quote/MRVL (retrieved 2026-12-04, close 141.20, At close: November 6) · cards.keenable.ai MRVL overview (retrieved 2026-12-04, stock price is $141.20 at the Nov 6, 2026 close) | **+26.1%** (realized สูงกว่า FV) | ✅ ตรงทิศทาง — BUY ที่ $72 ถูกต้อง ราคาขึ้น +96% จากราคาวิเคราะห์ FV $112 อนุรักษ์เกินไปเล็กน้อย |
| V | 2026-05-07 | $355.00 | $288.00 | HOLD (รอ entry $285-310) | 2026-11-06 (ตลาดปิด 7 เป็น Sat) | **$422.65** | finance.yahoo.com/quote/V (retrieved 2026-12-04, close 422.65, At close: November 6) · seekingalpha.com/symbol/V/historical-price-quotes (retrieved 2026-12-04, close 422.65 4:00PM 11/06/26) | **+46.8%** (realized สูงกว่า FV มาก) | ❌ ไม่ตรง — HOLD รอ pullback เข้า entry zone $285-310 แต่ราคาไม่ถอยเลย วิ่งขึ้นต่อจาก $355 เป็น $422.65 (+19%) → FV $288 อนุรักษ์เกินไปสำหรับ moat-compounder ในตลาดขาขึ้น เหมือน pattern เดียวกับ CCJ/RKLB/MRVL (FV ต่ำกว่าราคาจริง 6mo ทุกตัวที่ทำแล้ว 4/4) |

## เหตุผลที่ยังไม่ครบ 20/20 (ไม่ใช่ขี้เกียจ — ความเสี่ยงด้านคุณภาพข้อมูล)
ลองดึง HIMS พร้อมกันในรอบก่อน — แหล่งที่เจอ (investing.com 2 ลิงก์ต่างกัน, marketbeat) ให้ตัวเลขขัดกันเองและมีแถวที่ดูเหมือนข้อมูลผิดสัญลักษณ์ (ราคา $270-296 ปนอยู่ซึ่งไม่สมเหตุสมผลกับ HIMS ที่เทรดช่วง $13-16) — **ไม่บันทึกตัวเลขที่ไม่แน่ใจ** ตามกฎ No source, no fact แทนการเดาหรือเฉลี่ยเอาเอง · รอบนี้ลอง TMDX (mark 10-24, Sat)/STRL/LDOS/FICO (mark 11-07/11-14/11-15) ด้วย แต่ search results ที่ได้ไม่มี 2 แหล่งที่ยืนยันราคาปิดตรงวันตลาดที่ใกล้ mark ที่สุด (มีแค่วันอื่นที่ไม่ตรง หรือมีแค่ 1 แหล่ง) → ไม่บันทึก รอรอบถัดไปใช้ web_extract ดึง history table ตรงๆ จาก stockanalysis.com/Yahoo แทนการค้นแบบ keyword (แบบที่ CCJ ทำสำเร็จ) — เหลือ 16 ตัวเป็น backlog

## Backlog รอบถัดไป
- ดึงราคาปิดจริง 16 ตัวที่เหลือ (HIMS·TMDX·STRL·LDOS·FICO·NVDA·INTU·APP·AVGO·AMD·GEV·NOK·META·ALAB·FPS·CLFD) ทีละชุด — ใช้ web_extract ดึง history table ตรงจาก stockanalysis.com/Yahoo แทน web_search keyword (แม่นกว่า ยืนยัน 2 แหล่งง่ายกว่า) ยืนยัน 2 แหล่งตรงกันทุกตัว
- **สังเกตเบื้องต้น (ยังเร็วไปจะสรุป, n=4):** ทั้ง 4 ตัวที่ทำแล้ว realized price 6mo สูงกว่า Blended FV ทุกตัว (ทิศทางเดียวกันหมด, +26% ถึง +78.6%) — อาจเป็นสัญญาณว่าทีมอนุรักษ์ FV เกินไปในตลาดขาขึ้นช่วงนี้ หรือ FV ปกติ (conservative margin of safety by design) ไม่ควรสรุปจนกว่า n≥10 ตามสเปก E7
- เก็บ Street PT median ของแต่ละ report ณ วันวิเคราะห์ย้อนหลัง (จาก agent_notes/emma หรือ agent_notes/atlas ของแต่ละ ticker) เพื่อเริ่มทดสอบ H1 จริง
- เมื่อมี ≥10 ตัว ให้ Vera สรุปเป็นตารางเดียวใน `performance/ai_autonomy_YYYY-MM.md` (E7) ตามสเปก
- เริ่มเก็บ 12 เดือน เมื่อ CCJ/HIMS/TMDX ครบ 12 เดือน (~2027-04-24)
