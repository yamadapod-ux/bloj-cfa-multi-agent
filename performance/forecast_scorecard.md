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

## ผลที่ดึงแล้ว (pilot — 1/20, ยืนยัน 2 แหล่งตรงกัน)

| Ticker | วันวิเคราะห์ | ราคาวิเคราะห์ | Blended FV | Rec | วันที่ 6mo mark | ราคาปิดจริง | แหล่ง (2) | FV error % | ทิศทางตรง rec ไหม |
|---|---|---|---|---|---|---|---|---|---|
| CCJ | 2026-04-24 | $52.50 | $44.00 | HOLD | 2026-10-23 (ตลาดปิด 24 เป็น Sat) | **$78.60** | stockanalysis.com/stocks/ccj/history (retrieved 2026-12-04) · finance.yahoo.com/quote/CCJ/history (retrieved 2026-12-04, close 78.60/adj 78.39) | **+78.6%** (realized สูงกว่า FV มาก) | ❌ ไม่ตรง — FV มองว่าแพง (HOLD, FV<price วิเคราะห์) แต่ราคาจริงขึ้นต่อแรง (+49.7% จากราคาวิเคราะห์) → FV เดิมอนุรักษ์เกินไปสำหรับ uranium/nuclear re-rating รอบนี้ |

## เหตุผลที่ทำแค่ 1/20 รอบนี้ (ไม่ใช่ขี้เกียจ — ความเสี่ยงด้านคุณภาพข้อมูล)
ลองดึง HIMS พร้อมกันในรอบเดียว — แหล่งที่เจอ (investing.com 2 ลิงก์ต่างกัน, marketbeat) ให้ตัวเลขขัดกันเองและมีแถวที่ดูเหมือนข้อมูลผิดสัญลักษณ์ (ราคา $270-296 ปนอยู่ซึ่งไม่สมเหตุสมผลกับ HIMS ที่เทรดช่วง $13-16) — **ไม่บันทึกตัวเลขที่ไม่แน่ใจ** ตามกฎ "No source, no fact" แทนการเดาหรือเฉลี่ยเอาเอง ต้องหาแหล่งที่สะอาดกว่านี้ก่อน (เช่น ยืนยันด้วย stockanalysis.com หรือ Yahoo Finance history ตรงๆ แบบ CCJ) — เหลือ 19 ตัวเป็น backlog รอบถัดไป ทำทีละชุดเล็กเพื่อคุณภาพ ไม่รีบทำทีเดียวหมด

## Backlog รอบถัดไป
- ดึงราคาปิดจริง 19 ตัวที่เหลือ (HIMS·TMDX·RKLB·MRVL·STRL·V·LDOS·FICO·NVDA·INTU·APP·AVGO·AMD·GEV·NOK·META·ALAB·FPS·CLFD) ทีละชุด 5-8 ตัว/รอบ ยืนยัน 2 แหล่งตรงกันทุกตัว
- เก็บ Street PT median ของแต่ละ report ณ วันวิเคราะห์ย้อนหลัง (จาก agent_notes/emma หรือ agent_notes/atlas ของแต่ละ ticker) เพื่อเริ่มทดสอบ H1 จริง
- เมื่อมี ≥10 ตัว ให้ Vera สรุปเป็นตารางเดียวใน `performance/ai_autonomy_YYYY-MM.md` (E7) ตามสเปก
- เริ่มเก็บ 12 เดือน เมื่อ CCJ/HIMS/TMDX ครบ 12 เดือน (~2027-04-24)
