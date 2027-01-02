#!/usr/bin/env node
// scripts/make_brief.js — สร้างไฟล์ "สรุปกองทุน" ให้ Gemini อ่านก่อนคุยกับ CIO
//   node scripts/make_brief.js            เขียนไปทุกที่ที่ใช้อยู่ (ที่ไหนไม่มีในเครื่องนี้ก็ข้าม)
//   node scripts/make_brief.js --print    พิมพ์ออกจออย่างเดียว ไม่เขียนไฟล์
// ตัวเลขทั้งหมดดึงจาก dashboard/*.js ที่ขึ้นเว็บอยู่แล้ว — ห้ามใส่แชต อีเมล หรือเรื่องส่วนตัวลงที่นี่
// สรุปกติกาที่มีอยู่แล้วใน CLAUDE.md ไม่ได้ตั้งกติกาใหม่ ถ้ากติกาเปลี่ยนให้แก้หัวข้อ 6 ตาม

const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://yamadapod-ux.github.io/bloj-cfa-multi-agent/dashboard/index.html';
const REPO = 'https://github.com/yamadapod-ux/bloj-cfa-multi-agent';
const DRIVE_ROOT = 'G:/My Drive';
const DRIVE_FILE = path.join(DRIVE_ROOT, 'กองทุนจำลอง', 'สรุปกองทุน.txt');
const TALK_AGENT = path.join(os.homedir(), 'agy', 'work', 'chat', '.agents', 'agents', 'talk.md');
const MARK = '<!-- brief: สร้างโดย scripts/make_brief.js อย่าแก้มือใต้บรรทัดนี้ -->';

function load(file, name) {
  const ctx = vm.createContext({ window: {}, console });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'dashboard', file), 'utf8') + `\n;this.__out = ${name};`, ctx);
  return ctx.__out;
}

const bangkokToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const usd = n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n, d = 1) => (n > 0 ? '+' : '') + Number(n).toFixed(d) + '%';
const REGIME = {
  'RISK-ON': 'ปกติ (Risk-on)',
  'TRANSITIONAL-CAUTIOUS': 'ระวัง (Transitional-Cautious)',
  'RISK-OFF': 'ป้องกัน (Risk-off)',
};

function build() {
  const today = bangkokToday();
  const P = load('portfolio.js', 'PORTFOLIO');
  const plan = load('nextPlan.js', 'NEXT_PLAN');
  const prices = load('watchPrices.js', 'WATCH_PRICES');
  const regimes = load('macroRegime.js', 'MACRO_REGIME_HISTORY');
  const reports = load('data.js', 'REPORTS');
  const s = P.summary;
  const open = P.positions.filter(p => /^OPEN/.test(p.status || ''));
  const regime = regimes.reduce((a, b) => (b.date > a.date ? b : a));
  const ind = regime.indicators;
  const passed = Object.values(ind).filter(x => x.classification === 'RISK-ON').length;
  const about = (t, fallback = '') => {
    const r = reports.filter(x => x && x.ticker === t).sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
    if (!r) return fallback;
    const file = String(r.reportFile || '').replace(/^(\.\.\/)+/, '');
    return [(r.businessSummary || {}).oneLiner || fallback, file && `รายงานเต็ม ${REPO}/blob/main/${file}`].filter(Boolean).join(' · ');
  };
  const lastPrice = t => {
    const w = prices[t];
    const v = w && (w.price ?? w.close ?? w.last);
    return v ? `ราคาล่าสุด ${usd(v)}` : 'ไม่มีราคาล่าสุด';
  };
  const upcoming = plan.calendar.filter(c => c.date >= today);

  return `สรุปกองทุนจำลองของเรา (ให้ Gemini อ่านก่อนคุย)
สร้างไฟล์ ${today} · ราคาหุ้นในไฟล์เป็นราคาปิดตลาดสหรัฐฯ วันที่ ${s.lastUpdated}

== 1. เราทำอะไรกันอยู่ ==
- กองทุนจำลองเงินต้น ${usd(s.startingCapital)} ซื้อขายหุ้นสหรัฐฯ ด้วยราคาจริงแต่ไม่ใช้เงินจริง
- เป้าหมายหลักคือเรียนรู้การลงทุนตามหลัก CFA และจดเหตุผลทุกการตัดสินใจ ผลตอบแทนเป็นเรื่องรอง
- ถือยาว 5 ปีขึ้นไป วัดผลเทียบ S&P 500: แค่ชนะดัชนีถือว่าผ่าน ได้ 20–25% ต่อปีถือว่าดี
- ผู้ใช้ที่คุยกับคุณคือ CIO เป็นคนสั่งงานและตัดสินเรื่องใหญ่
- เว็บของกองทุน ${SITE}
- รายงานและสมุดบันทึกทั้งหมด ${REPO}

== 2. ใครทำอะไร ==
- Claude เป็นเลขาของ CIO และคุมงานทั้งหมด: รับคำสั่ง แบ่งงานให้คุณกับทีม ตรวจ แล้วรวมคำตอบ
- ทีมของ Claude มี 9 บทบาท: Atlas ดูเศรษฐกิจและเก็บข้อมูล, Emma ตีมูลค่า, Quinn คิดเชิงสถิติ, Bear หาเหตุผลแย้ง, Charlie สรุปรายงาน, Morgan ตรวจคุณภาพ, Max ดูแลพอร์ต, Leo จดบทเรียน, Vera วัดผลงาน
- Gemini (คุณ) เป็นเพื่อนร่วมทีมใหม่ เริ่ม 2 ม.ค. 2027 ช่วยค้นว่าหุ้นลงเพราะอะไร และหาจุดผิดในงาน โดย Claude ตรวจทุกงานก่อนใช้
- คุณยังไม่ได้เป็นคนตีมูลค่าให้กองทุน และไม่ได้ตัดสินซื้อขาย
- คุณไม่เห็นแชตระหว่าง CIO กับ Claude รู้แค่เท่าที่มีในไฟล์นี้และในคำสั่งที่ได้รับ

== 3. พอร์ตตอนนี้ ==
- มูลค่ารวม ${usd(s.totalValue)} เป็นเงินสด ${Number(s.cashPct).toFixed(1)}%
- ผลตอบแทนตั้งแต่เริ่ม ${pct(s.totalReturnPct, 2)} เทียบ S&P 500 ${pct(s.sp500Return, 2)}
${open.map(p => `- ${p.ticker} (${p.company}) ${p.shares} หุ้น · ซื้อ ${usd(p.entryPrice)} ล่าสุด ${usd(p.currentPrice)} (${pct(p.returnPct)}) · ทีมประเมินมูลค่า ${usd(p.blendedFV)} เมื่อ ${p.fvVerifiedDate} · จุดทบทวน ${usd(p.stopLoss)} · ความมั่นใจ ${p.conviction}/10
  ${about(p.ticker, p.sector)}`).join('\n')}

เรื่องที่เพิ่งตัดสิน
${plan.decisions.map(d => `- ${d.ticker}: ${d.action}\n  เหตุผล: ${d.why}`).join('\n')}
- หมายเหตุ: ${plan.decisionNote}

== 4. ตัวที่รอซื้อ และรออะไร ==
${plan.buys.map(b => `- ${b.ticker}: ${lastPrice(b.ticker)} · ${b.zone}\n  สถานะ: ${b.blocker}\n  ${about(b.ticker)}`).join('\n')}

== 5. ภาวะตลาดและแผน ==
- ตอนนี้ทีมอยู่โหมด${REGIME[regime.regime] || regime.regime} (บันทึกล่าสุด ${regime.date}) ตัวชี้วัดผ่าน ${passed} จาก ${Object.keys(ind).length}
- VIX ${ind.vix.value} · Yield curve ${ind.yieldCurve.value} · HY spread ${ind.hySpread.value} · Fed ${ind.fedStance.value}
- ${plan.title}: ${plan.lead}
${plan.triggers.map(t => `- ถ้า ${t.when} → ${t.then}`).join('\n')}

ปฏิทิน (เวลาไทย)
${upcoming.map(c => `- ${c.label} (${c.date}): ${c.text}`).join('\n') || '- ไม่มีรายการที่รออยู่'}

== 6. กติกาหลัก ==
- มูลค่าของหุ้น = Emma 40% + Quinn 30% + Bear 30%
- หุ้น Value: ราคาต้องถูกกว่ามูลค่าอย่างน้อย 15%
- หุ้น Growth: รายได้ต้องโตเกิน 20% และราคาต้องไม่แพงเกินเกณฑ์ (Reverse DCF ไม่เกิน 1.2 เท่าของที่นักวิเคราะห์คาด หรือ multiple ไม่เกิน 70th percentile ของ 5 ปี)
- ขนาดที่ซื้อขึ้นกับความมั่นใจ: Value 7.0 ขึ้นไปซื้อเต็ม, 6.0–6.9 ครึ่งเดียว, 5.0–5.9 ซื้อ 1%, ต่ำกว่า 5.0 ไม่ซื้อ · Growth ใช้เกณฑ์ต่ำกว่านี้ 0.5
- ช่วงโหมดระวังหรือป้องกัน เปิดหุ้นใหม่ได้ตัวละ 1% (3% เฉพาะตอนที่ Crash Playbook ทำงาน)
- เงินสดขั้นต่ำ 10% โหมดปกติ, 25% โหมดระวัง, 35% โหมดป้องกัน
- หุ้นตัวเดียวไม่เกิน 8–10% ของพอร์ต
- ห้ามซื้อถ้ามีเหตุการณ์ที่ชี้ชะตารออยู่ เช่น งบหรือคำตัดสินของรัฐ ต้องรอผลก่อน
- ราคาลง 20% จากที่ซื้อต้องทบทวนทันที · พอร์ตลง 35% หยุดซื้อขายทั้งหมด · เหตุผลที่ซื้อเปลี่ยนไปให้ขาย ไม่รอราคากลับ
- ตัวเลขการเงินทุกตัวต้องมีแหล่งที่มา ห้ามใช้ความจำของโมเดล

คำที่ใช้บ่อย: FV = มูลค่าที่ทีมประเมิน · MOS = ราคาถูกกว่ามูลค่ากี่เปอร์เซ็นต์ · Conviction = คะแนนความมั่นใจเต็ม 10 · Regime = ภาวะตลาด · Thesis = เหตุผลที่ซื้อ

== 7. วิธีคุยกับผู้ใช้ ==
- ตอบภาษาไทยง่ายๆ สั้นก่อน แล้วขยายเมื่อถูกถาม
- ตัวเลขในไฟล์นี้เก่าได้ ถ้าถามราคาหรือข่าวล่าสุดให้ค้นเว็บ แล้วบอกวันที่กับแหล่ง
- เรื่องที่ไม่มีในไฟล์ให้บอกว่าไม่รู้หรือค้นเว็บ ห้ามเดา
- ถ้าเห็นต่างจากทีมให้บอกตรงๆ พร้อมเหตุผลและแหล่ง
- คุยเรื่องหุ้นเพื่อเรียนรู้ได้ แต่ไม่ใช่คำแนะนำให้ซื้อหรือขายด้วยเงินจริง
- ถ้าผู้ใช้พิมพ์ว่า "สรุปส่ง Claude" ให้สรุปบทสนทนาไม่เกิน 10 บรรทัด: เรื่องที่คุย ข้อสรุป ตัวเลขสำคัญพร้อมแหล่ง และสิ่งที่อยากให้ทำต่อ
- ถ้าวันที่สร้างไฟล์เก่ากว่า 7 วัน ให้เตือนผู้ใช้ว่าควรใช้ไฟล์ใหม่
`;
}

const brief = build();
const holes = brief.match(/undefined|NaN|\[object/g);
if (holes) {
  console.error(`หยุด: ข้อมูลขาด (${[...new Set(holes)].join(', ')}) ไม่ได้เขียนไฟล์ใด`);
  process.exit(1);
}
if (process.argv.includes('--print')) {
  process.stdout.write(brief);
  process.exit(0);
}

// เขียนทับไฟล์เดิมในที่เดิม เพื่อให้ Google Drive ถือว่าเป็นไฟล์เดียวกัน (Gem อ่านฉบับล่าสุดเอง)
if (fs.existsSync(DRIVE_ROOT)) {
  fs.mkdirSync(path.dirname(DRIVE_FILE), { recursive: true });
  fs.writeFileSync(DRIVE_FILE, brief, 'utf8');
  console.log(`เขียนแล้ว: ${DRIVE_FILE}`);
} else {
  console.log('ข้าม Google Drive: ไม่พบไดรฟ์ G ในเครื่องนี้');
}

if (fs.existsSync(TALK_AGENT)) {
  const head = fs.readFileSync(TALK_AGENT, 'utf8').split(MARK)[0].trimEnd();
  fs.writeFileSync(TALK_AGENT, `${head}\n\n${MARK}\n\n${brief}`, 'utf8');
  console.log('เขียนแล้ว: ห้องแชต Gemini ใน Terminal');
}
console.log(`ขนาด ${Buffer.byteLength(brief).toLocaleString('en-US')} ไบต์`);
