# Rule History — ที่มา / เหตุผล / Precedent / Calibration (ย้ายจาก CLAUDE.md ตาม WP-T1)

> ไฟล์นี้เก็บย่อหน้า "ที่มา" เหตุผลประกอบ ประวัติ calibration และ precedent ของกฎที่**ยังอยู่ใน CLAUDE.md** (กฎเองไม่เปลี่ยนความหมาย — มีแต่ย่อหน้าประกอบ/ตัวอย่างยาวๆ ที่ย้ายมาที่นี่เพื่อลดความยาว CLAUDE.md ตามเป้า ~300 บรรทัด) ส่วนกฎที่ย้ายไปอยู่ไฟล์ของ agent แล้ว (ไม่ได้อยู่ใน CLAUDE.md อีกต่อไป) เก็บ "ที่มา" ของตัวเองไว้คู่กับกฎในไฟล์ agent นั้น ไม่ย้ายซ้ำมาที่นี่ (ยอมรับการลดสโคปข้อนี้ตาม Fix จาก Checkpoint T1 ข้อ 5)

## § Investment Philosophy — Time Horizon
- **Time horizon**: 5+ ปี (แก้ไข 2026-10-06 — CIO override หลัง Funnel Diagnostic ยืนยัน horizon mismatch ระหว่าง CLAUDE.md เดิม (3-5 ปี) กับความต้องการจริงของ CIO, ดู `agent_notes/charlie/2026-10-06_funnel_diagnostic.md` commit `c6d95c1`. ผลกระทบ: Emma ควรสร้าง explicit FCF projection แบบ 7-10yr+ เป็นค่าเริ่มต้นแทนที่จะจำกัดแค่ 5 ปี เมื่อ business case รองรับ — WACC/TGR methodology แยกคุยต่อในหัวข้อ Terminal Growth Rate ด้านล่าง)

สรุป: แก้ไข 2026-10-06 — CIO override หลัง Funnel Diagnostic ยืนยัน horizon mismatch ระหว่าง CLAUDE.md เดิม (3-5 ปี) กับความต้องการจริงของ CIO ดู `agent_notes/charlie/2026-10-06_funnel_diagnostic.md` commit `c6d95c1`. ผลกระทบ: Emma ควรสร้าง explicit FCF projection แบบ 7-10yr+ เป็นค่าเริ่มต้นแทนที่จะจำกัดแค่ 5 ปี เมื่อ business case รองรับ — WACC/TGR methodology แยกคุยต่อในหัวข้อ Terminal Growth Rate

## § Deployment Rules — Regime gate × tier (Option B) เหตุผล + ที่มา
   > *เหตุผล: ขนาด 1% เล็กมากพอที่จะไม่ขัดเจตนา capital-preservation ของ regime gate แต่ให้ข้อมูลจริงมาทดสอบกฎ tiered sizing ใหม่ได้เร็วขึ้น*
   > *ที่มา: research 2026-11-24 (SSGA CQ framework, Ensemble Capital, Tema ETFs) + backtest SLM/DECK — สถาบันจริงใช้ conviction เป็นตัวกำหนดขนาด position (Kelly modifier + tier cap) ไม่ใช่ binary gate · DECK (conv 6.67, MOS+34%) +3.8% ใน 2 เดือนที่ระบบเดิมได้ 0% · SLM (conv 6.17, MOS+18.9%) -25.5% หลัง Q3 miss ที่ Bear ตั้ง trigger ไว้ล่วงหน้า → จึงเพิ่ม Binary Catalyst Guard*

สรุป: Option B (1% exception ระหว่าง TC/RISK-OFF) อิง research สถาบัน 2026-11-24 — ใช้ conviction กำหนดขนาด position ไม่ใช่ binary gate · backtest DECK/SLM สนับสนุน · นำไปสู่ Binary Catalyst Guard เพิ่มด้วย

## § Max Consultation Rule — Precedent (2026-08-24, CIO ยืนยันแล้ว — ใช้เป็นบรรทัดฐาน)
ในกรณีนี้ให้ **flag เป็น watch item สำหรับ re-check รอบถัดไปแทน** — เหตุผล: การ full re-analysis pipeline ที่นำไปสู่การค้นพบนี้ (Atlas→Emma/Quinn/Bear→Morgan) ก็คือ "ทีมปรึกษากันจนได้ข้อสรุป" อยู่แล้วโดย spirit เข้มกว่า consultation เดี่ยวๆ ของ Max×Charlie — ไม่จำเป็นต้องทำซ้ำ **ข้อควรระวัง:** ถ้า MOS ยังติดลบต่อในการ re-check รอบถัดไป (ไม่ใช่แค่ one-time correction artifact แล้ว แต่เป็น trend จริง) → **ต้อง treat เป็น STRONG SELL จริงจัง เข้า Max Consultation Rule ทันที** ไม่ได้รับข้อยกเว้นซ้ำอีก (ตัวอย่างเคสแรก: NOW TGR correction 2026-08-24 — ดู [[project_reanalysis_trigger_rule]])

## § Macro Scenario Stress Test — ที่มา
**ที่มา:** CIO ถามว่าถ้าเกิดเหตุการณ์ X แล้ว S&P 500/หุ้นจะเหลือเท่าไหร่ ระบบเดิมมีแค่ Quinn's Sensitivity Matrix (per-ticker) กับ Bear Flip Triggers (qualitative) แต่ไม่มีใครทำ macro-level scenario ว่า "ถ้าเกิดเหตุการณ์ X, yield/S&P จะขยับไปทางไหน" — ช่องว่างนี้กระทบ WACC/DCF ของทุกหุ้นเพราะ risk-free rate เป็น input หลัก

## § Cash Yield Rule — ที่มา
**ที่มา:** เดิม cash ที่ไม่ deploy นับเป็น 0% return เฉยๆ ทั้งที่ brokerage account จริงมี sweep เข้า money-market ได้ดอกเบี้ย — จำลองย้อนหลังพบว่าตั้งแต่ inception (2026-05-09) cash เฉลี่ย 60-73% ของพอร์ตไม่เคยได้ผลตอบแทนเลย เสีย opportunity cost ที่คำนวณได้จริง

## § Cash Yield Rule — หมายเหตุประกอบ "ไม่ใช่การถือ bond"
- **ไม่ใช่การถือ bond** — เป็นแค่การจำลองผลตอบแทนของ cash ให้สมจริงขึ้น ไม่นับเป็น asset class ใหม่ ไม่ต้องมี fixed-income specialist role (ดู discussion 2026-09-24: CIO ปฏิเสธถือ bond จริงเพราะทุนน้อย ต้องการ concentrate risk)

## § Re-Analysis Trigger Rule — ที่มา
**ที่มา:** NOW consultation (2026-08-23) เจอว่า Blended FV $121.45 ไม่เคย re-verify มา ~3 เดือน (คำนวณจาก data 2026-05-20) ระหว่างที่ MOS แกว่งบวก/ลบ 3 รอบใน 3 เดือน — ไม่มีใครรู้แน่ชัดว่า MOS ติดลบเพราะราคาแพงจริงหรือเพราะ FV ล้าสมัย เพราะไม่มีกฎบังคับว่า "เมื่อไหร่ต้อง re-verify FV" กฎนี้ปิดช่องว่างนั้น

CIO เจตนาชัดเจน (2026-08-23): **ห้ามใช้ปฏิทิน/เวลาเปล่าๆ เป็น trigger หลัก** — ต้องผูกกับสัญญาณที่สังเกตได้จริง (event-driven) เหตุผล: เช็คกับ real-world practice แล้ว (Morningstar Equity Research Methodology) ยืนยันว่า fair-value update ในอุตสาหกรรมจริงเป็น **event-driven ไม่ใช่ time-driven** — อัปเดตเมื่อ earnings/guidance เปลี่ยน ไม่มีรอบเวลาตายตัว ([source](https://www.morningstar.com/content/dam/marketing/shared/research/methodology/705988Morningstar_Equity_Research_Methodology.pdf))

## § Re-Analysis Trigger Rule — Field Integrity ตัวอย่างที่มา (NOW)
**⚠️ Field Integrity (บังคับ — ป้องกันกฎนี้ตาบอดซ้ำแบบเดียวกับปัญหาเดิม):** `fvVerifiedDate` **ต้องแยกขาดจาก** `priceUpdated` เด็ดขาด — `priceUpdated` อัปเดตทุกครั้งที่เช็คราคา (routine review) แต่ `fvVerifiedDate` **อัปเดตเฉพาะตอน Emma/ทีม re-run DCF จริงเท่านั้น** ห้าม Max แตะ field นี้ตอนแค่ WebSearch ราคาใหม่ — ถ้าปนกันสองอันนี้ trigger #2/#3/#4 จะอ่านค่า "สด" ตลอดแม้ FV จะเก่าจริงก็ตาม (นี่คือสาเหตุที่ NOW's FV $121.45 เก่าไป 3 เดือนโดยไม่มีใครรู้ตัว ก่อนจะเพิ่ม field นี้แยกออกมาวันนี้ 2026-08-24 — พบว่า NOW ผ่าน trigger #2 อยู่แล้วตอนนี้ทันทีที่เพิ่ม field: `fvVerifiedDate` 2026-05-20 = อายุ 96 วัน + MOS -5.79% ≤ 0%)

## § Session Interruption / Resume Protocol — ที่มา
**ที่มา:** VEEV re-analysis (2026-08-20/21) ถูกตัดกลางคันเพราะ session limit — resume สำเร็จเพราะ CIO สั่ง manual ให้ Charlie เช็คไฟล์เดิมก่อนเริ่มต่อ แต่นั่นไม่ใช่กฎบังคับ ถ้าไม่มีใครสั่งแบบนี้ทุกครั้งเสี่ยงเสีย token ซ้ำ (เริ่มใหม่ทั้ง pipeline) หรือแย่กว่านั้นคือสร้าง entry ซ้อนใน dashboard/decisions/deployment_log — กฎนี้ทำให้ resume ปลอดภัยโดยไม่ต้องพึ่งว่า CIO/Charlie จะจำสั่งเองทุกครั้ง

## § ทบทวนกติกาทดลองที่ครบกำหนด 2026-12-31 (CIO อนุมัติ 2027-01-01)
เหตุผลและหลักฐานเต็ม: `agent_notes/charlie/2027-01-01_trial_review.md` · ไฟล์ที่เปลี่ยน: `.claude/agents/` 9 ไฟล์ + `.claude/commands/scout.md`
- **หาหุ้น:** สแกนทั้งตลาดด้วย `scripts/market_scan.js` แทนการหมุนทีละ sector · Filter D/E เปลี่ยนจากตัดออกเป็นจัดอันดับ · ตีมูลค่าเบาสัปดาห์ละ 1 ตัวก่อนส่งทีมเต็ม เพราะ 47 รอบ 412 ตัวตั้งแต่ 2026-09-06 ผ่านครบ 3 ตัว ซื้อ 0
- **ตีมูลค่า (VS2 1.3):** คิดลดกลางปีทั้งสามคน · การโตต้องมีเงินลงทุนรองรับ · กระแสเงินสดช่วงท้ายห้ามเกินกำไรหลังภาษี เพราะ CRM ใช้คนละวิธี และ ADSK 2026-11-30 โตตลอดไปโดยไม่ลงทุน
- **สถานะทดลอง:** VS2 1.5 / 1.6 / 1.7, เกณฑ์ประเภทธุรกิจ และ Market-Implied Check ใช้ถาวร · VS2 ชั้น 2, เลน AI/Infra, B-V1, D-V1 ต่อถึง 2027-06-30
- **ไม่ได้แตะ `CLAUDE.md`:** ป้าย `RULESET 2026-12-02` ยังเหมือนเดิม การแยกผลก่อน/หลังชุดนี้ให้ใช้วันที่ตัดสิน 2027-01-01
