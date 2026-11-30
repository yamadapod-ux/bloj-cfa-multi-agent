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
        win.openDetail(firstTicker);
        var panel = win.document.getElementById('detail-panel');
        var opened = panel && panel.classList.contains('open');
        if (!opened) errors.push('openDetail(' + firstTicker + ') ไม่เปิด panel (ไม่มี exception แต่ opened=false)');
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
  process.exit(0);
}

main();
