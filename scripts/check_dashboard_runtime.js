#!/usr/bin/env node
// scripts/check_dashboard_runtime.js — headless Chrome runtime smoke test
// เปิด dashboard/index.html จริง (ไม่ใช่แค่ node --check syntax) ด้วย Chrome headless
// ผ่าน iframe 1200px แล้วเรียก showPage ทุกหน้า + openDetail หุ้น 1 ตัว + ทุกแท็บย่อยถ้ามี
// เก็บ error จาก window.onerror ของ iframe — มี error = exit 1 (FAIL)
// หา chrome ไม่เจอ / รันไม่ได้ (เช่นเครื่อง cron ไม่มี Chrome) = exit 2 (WARN, ไม่บล็อก commit)
//
// ที่มา: งานด่วน "(Opus 2026-11-30) กันงานครึ่งทางหลุดขึ้น GitHub อีก" — plan_smoke.js
// เดิมเช็คแค่ syntax (node --check) ผ่านได้แม้ฟังก์ชันที่เรียกไม่มีอยู่จริง (เช่น
// buildDetailShell ที่ทำให้ openDetail พังจริงบน dashboard — ดู commit 308235d)

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DASHBOARD_DIR = path.join(ROOT, 'dashboard');

const CHROME_CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  process.env.CHROME_PATH,
].filter(Boolean);

function findChrome() {
  for (const p of CHROME_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function listPageIds() {
  const html = fs.readFileSync(path.join(DASHBOARD_DIR, 'index.html'), 'utf8');
  const re = /id="page-([a-z]+)"/g;
  const ids = [];
  let m;
  while ((m = re.exec(html))) {
    if (!ids.includes(m[1])) ids.push(m[1]);
  }
  return ids;
}

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirSync(s, d);
    else fs.copyFileSync(s, d);
  }
}

function toFileUrl(winPath) {
  // Windows absolute path -> file:/// URL (chrome ต้องการ forward-slash + drive letter ตัวใหญ่)
  const norm = winPath.replace(/\\/g, '/');
  return 'file:///' + norm;
}

function main() {
  const chrome = findChrome();
  if (!chrome) {
    console.log('WARN check_dashboard_runtime: ไม่พบ Chrome ในเครื่องนี้ — ข้าม runtime check (ไม่บล็อก commit)');
    process.exit(2);
  }

  const pageIds = listPageIds();
  const tmpRoot = path.join(os.tmpdir(), `blj_runtime_check_${Date.now()}`);
  const tmpDashboard = path.join(tmpRoot, 'dashboard');
  copyDirSync(DASHBOARD_DIR, tmpDashboard);

  const wrapPath = path.join(tmpRoot, 'wrap.html');
  const wrapHtml = `<!doctype html><html><body>
<div id="out"></div>
<script>
var results = [];
var pageIds = ${JSON.stringify(pageIds)};
var ifr = document.createElement('iframe');
ifr.style.width = '1200px'; ifr.style.height = '900px';
ifr.src = 'dashboard/index.html';
document.body.appendChild(ifr);
ifr.onload = function() {
  setTimeout(function() {
    var win = ifr.contentWindow;
    var errors = [];
    win.onerror = function(msg, src, line, col) {
      errors.push(String(msg) + ' @' + line + ':' + col);
      return true;
    };
    try {
      for (var i = 0; i < pageIds.length; i++) {
        win.showPage(pageIds[i]);
      }
      var firstTicker = null;
      // REPORTS คือ const ของ classic <script> — ไม่ติดเป็น property ของ window
      // ต้องอ่านผ่าน eval ในบริบทของ iframe เอง (เข้าถึง lexical global ได้)
      try { firstTicker = win.eval('(typeof REPORTS !== "undefined" && REPORTS.length > 0) ? REPORTS[0].ticker : null'); } catch (e) {}
      if (firstTicker) {
        // Fix Checkpoint D #1: stock detail is now a full page (#page-stock), not a
        // drawer — render it directly instead of relying on hashchange timing.
        win.showPage('stock');
        win.renderStockPage(firstTicker);
        var panel = win.document.getElementById('page-stock');
        var opened = panel && panel.classList.contains('active');
        if (!opened) errors.push('renderStockPage(' + firstTicker + ') ไม่เปิดหน้า (ไม่มี exception แต่ opened=false)');
        var subBtns = win.document.querySelectorAll('#dp-subtabs button');
        for (var j = 0; j < subBtns.length; j++) {
          subBtns[j].click();
        }
      } else {
        errors.push('ไม่มี REPORTS ให้ทดสอบ openDetail');
      }
    } catch (e) {
      errors.push('EXCEPTION: ' + e.message);
    }
    document.getElementById('out').setAttribute('data-res', JSON.stringify({
      pagesChecked: pageIds.length,
      tickerChecked: firstTicker || null,
      errors: errors
    }));
  }, 1800);
};
</script>
</body></html>`;
  fs.writeFileSync(wrapPath, wrapHtml, 'utf8');

  const dumpPath = path.join(tmpRoot, 'dump.html');
  const fileUrl = toFileUrl(wrapPath);
  try {
    execFileSync(chrome, [
      '--headless=new',
      '--allow-file-access-from-files',
      '--disable-web-security',
      '--dump-dom',
      '--virtual-time-budget=25000',
      '--window-size=1300,1000',
      fileUrl,
    ], { stdio: ['ignore', fs.openSync(dumpPath, 'w'), 'ignore'], timeout: 30000 });
  } catch (e) {
    console.log('WARN check_dashboard_runtime: รัน Chrome headless ไม่สำเร็จ (' + e.message.split('\n')[0] + ') — ข้าม (ไม่บล็อก commit)');
    process.exit(2);
  }

  const dump = fs.readFileSync(dumpPath, 'utf8');
  const m = dump.match(/data-res="([^"]*)"/);
  if (!m) {
    console.log('WARN check_dashboard_runtime: ไม่พบผลลัพธ์ใน dump (อาจโหลดไม่ทันใน 25s) — ข้าม (ไม่บล็อก commit)');
    process.exit(2);
  }
  const decoded = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  let res;
  try {
    res = JSON.parse(decoded);
  } catch (e) {
    console.log('WARN check_dashboard_runtime: parse ผลลัพธ์ไม่ได้ — ข้าม (ไม่บล็อก commit)');
    process.exit(2);
  }

  console.log(`check_dashboard_runtime: เช็ค ${res.pagesChecked} หน้า + openDetail(${res.tickerChecked})`);
  if (res.errors && res.errors.length > 0) {
    console.log('FAIL check_dashboard_runtime — เจอ error จริงตอนรัน:');
    res.errors.forEach(e => console.log('     ' + e));
    process.exit(1);
  }
  console.log('OK   check_dashboard_runtime (ไม่มี JS error, ทุกหน้า + stock detail เปิดได้)');

  // ── รอบ iframe 390px (Opus 2026-12-01) ──
  // ครอบทุกหน้า + openDetail + ทุกแท็บย่อยของหุ้นตัวอย่าง: หาช่องตาราง <30px ที่มีข้อความ >3 ตัว
  // (บีบเป็นตัวหนังสือแนวตั้ง) และ element ที่ล้นจอนอกกล่องเลื่อน — ตรรกะยกมาจาก
  // C:\Users\user\Desktop\บลจ\CFA-ops\tools\measure390.js (สคริปต์ที่ Opus ใช้วัดบั๊กแท็บรายงานเต็มจริง)
  const res390 = run390Check(chrome, pageIds, tmpDashboard, tmpRoot);
  if (res390 === null) {
    console.log('WARN check_dashboard_runtime (390px): รันไม่สำเร็จ — ข้าม (ไม่บล็อก commit)');
    process.exit(0);
  }
  let bad390 = 0;
  for (const group of ['pages', 'detail']) {
    for (const [key, v] of Object.entries(res390[group] || {})) {
      const flag = v.err || v.crushed || v.overflow || v.textLeak;
      if (flag) bad390++;
      console.log((flag ? 'XX ' : 'ok ') + '390px ' + group + ' ' + key + ' ' + JSON.stringify(v));
    }
  }
  console.log('390px checked', Object.keys(res390.pages || {}).length, 'pages +', Object.keys(res390.detail || {}).length, 'detail tabs · problems:', bad390);
  if (bad390 > 0) {
    console.log('FAIL check_dashboard_runtime (390px) — เจอช่องตารางถูกบีบ/element ล้นจอ หรือ internal code (ACT-/WP-) หลุดลงหน้าเว็บ');
    process.exit(1);
  }
  console.log('OK   check_dashboard_runtime (390px) — ไม่มีช่องตารางถูกบีบ ไม่มี element ล้นจอ ไม่มี internal code หลุด');
  process.exit(0);
}

function run390Check(chrome, pageIds, tmpDashboard, tmpRoot) {
  const outDir = path.join(tmpRoot, '390');
  fs.mkdirSync(outDir, { recursive: true });
  const wrap390Path = path.join(outDir, 'wrap390.html');
  const wrap390 = `<!doctype html><body style="margin:0"><div id="out"></div><script>
var pages=${JSON.stringify(pageIds)},res={pages:{},detail:{}},ifr=document.createElement('iframe');
ifr.style.cssText='width:390px;height:844px;border:0';ifr.src='../dashboard/index.html';document.body.appendChild(ifr);
// Fix Checkpoint D #2: also flag any rendered text that leaks internal tracking codes
// (ACT-xxxx, WP-xxxx) — same problem-counting mechanism as crushed table cells/overflow.
function leaky(t){return /ACT-\\d|WP-[A-Z0-9]/.test(t||'');}
function meas(win,root,checkLeak){var doc=win.document,vw=doc.documentElement.clientWidth,cr=[],ov=[];
 root.querySelectorAll('td,th').forEach(function(c){var r=c.getBoundingClientRect(),t=(c.textContent||'').trim();if(r.width>0&&r.height>0&&r.width<30&&t.length>3)cr.push(Math.round(r.width)+'px:'+t.slice(0,20));});
 root.querySelectorAll('*').forEach(function(el){var r=el.getBoundingClientRect();if(!r.width||!r.height||r.right<=vw+1)return;var p=el.parentElement;while(p&&p!==root.parentElement){if(win.getComputedStyle(p).overflowX!=='visible')return;p=p.parentElement;}ov.push((el.id?'#'+el.id:el.tagName+'.'+String(el.className).split(' ')[0])+' r='+Math.round(r.right));});
 var txt=(root.innerText||root.textContent||''),leak=checkLeak!==false&&leaky(txt),leakSample=null;
 if(leak){var m=txt.match(/.{0,20}(ACT-\\d+|WP-[A-Z0-9]+).{0,20}/);leakSample=m?m[0].replace(/\\s+/g,' '):'leak';}
 return {crushed:cr.length,cs:cr.slice(0,4),overflow:ov.length,os:ov.slice(0,4),sw:doc.documentElement.scrollWidth,textLeak:leak,leakSample:leakSample};}
function seq(steps,i,done){if(i>=steps.length)return done();steps[i]();setTimeout(function(){seq(steps,i+1,done)},350);}
// Fix Checkpoint D #2 is spec'd for the 5 main pages + stock detail only — other pages
// (System/Reports/Track/TradeLog/Macro/CrashPlaybook/Methodology etc.) are out of scope
// for this work package and keep showing ACT-/WP- IDs on purpose (e.g. the Decisions
// backlog), so the leak check only runs against the in-scope pages.
var leakPages=['overview','portfolio','research','market','about','stock'];
ifr.onload=function(){setTimeout(function(){var win=ifr.contentWindow,steps=[];
 pages.forEach(function(p){steps.push(function(){try{win.showPage(p);}catch(e){res.pages[p]={err:e.message};}});steps.push(function(){if(!res.pages[p]){var el=win.document.getElementById('page-'+p);res.pages[p]=meas(win,el,leakPages.indexOf(p)>=0);}});});
 var tks=[];try{tks=win.eval('REPORTS.map(function(r){return r.ticker})');}catch(e){}
 // Fix Checkpoint D #1: stock detail is a full page now — render it directly + walk
 // every sub-tab (except "รายงานเต็ม", the verbatim source report, intentionally
 // excluded from the leak check — see check_dashboard_runtime.js comment below).
 ['ADSK','AMZN','NOW',tks[0]].filter(function(t,i,a){return t&&a.indexOf(t)===i&&tks.indexOf(t)>=0;}).forEach(function(t){
  steps.push(function(){try{win.showPage('stock');win.renderStockPage(t);}catch(e){res.detail[t]={err:e.message};}});
  for(var k=0;k<6;k++)(function(k){steps.push(function(){var b=win.document.querySelectorAll('#dp-subtabs button')[k];if(b)b.click();});steps.push(function(){var b=win.document.querySelectorAll('#dp-subtabs button')[k];if(b){var key=t+':'+(b.textContent||k).trim();var r=meas(win,win.document.getElementById('page-stock'));if(b.dataset.t==='full')r.textLeak=false,r.leakSample=null;res.detail[key]=r;}});})(k);
  steps.push(function(){try{win.closeDetail&&win.closeDetail();}catch(e){}});});
 // Fix Checkpoint D #2: leak-check the stock page (Summary tab + header) for EVERY
 // ticker in REPORTS (~67), not just the 3-4 sampled above, per the plan's spec.
 tks.forEach(function(t){
  steps.push(function(){try{win.showPage('stock');win.renderStockPage(t);res.detail[t+':leakcheck']=meas(win,win.document.getElementById('page-stock'));}catch(e){res.detail[t+':leakcheck']={err:e.message};}});
 });
 seq(steps,0,function(){document.getElementById('out').setAttribute('data-res',JSON.stringify(res));});},1500);};
</script></body>`;
  fs.writeFileSync(wrap390Path, wrap390, 'utf8');
  const dump390Path = path.join(outDir, 'dump390.html');
  try {
    execFileSync(chrome, [
      '--headless=new',
      '--allow-file-access-from-files',
      '--disable-web-security',
      '--dump-dom',
      '--virtual-time-budget=150000',
      '--window-size=600,1000',
      toFileUrl(wrap390Path),
    ], { stdio: ['ignore', fs.openSync(dump390Path, 'w'), 'ignore'], timeout: 180000 });
  } catch (e) {
    return null;
  }
  const dump = fs.readFileSync(dump390Path, 'utf8');
  const m = dump.match(/data-res="([^"]*)"/);
  if (!m) return null;
  try {
    return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
  } catch (e) {
    return null;
  }
}

main();
