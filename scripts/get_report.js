// scripts/get_report.js — ดึงข้อมูลของ ticker เดียวจาก dashboard/data.js และ dashboard/news.js
// โดยไม่ต้องให้ agent อ่านทั้งไฟล์ (WP-T2) — read-only, ไม่แก้ไฟล์ใดๆ
// Usage: node scripts/get_report.js TICKER [--news] [--dry-run]
//   --news      แสดงข่าวที่พูดถึง ticker นี้ด้วย (ค้นใน news.js + news_archive/*.js)
//   --dry-run   ไม่มีผลต่างจากการรันปกติ (ไม่มีการเขียนไฟล์อยู่แล้ว) — รับไว้ให้ตรงกติกาข้อ 5
"use strict";
const fs = require("fs");
const path = require("path");

const REPO = path.resolve(__dirname, "..");

function loadScriptAndRead(relPath, varName) {
  // dashboard/*.js ใช้ top-level `const X = ...` (lexical, ไม่ผูกกับ global object)
  // หรือ `window.X = ...` — รันในบริบทเดียวกันแล้วอ่านค่าด้วย runInContext รอบที่สอง
  // เพราะ lexical binding ของ const/let ยังอยู่ใน scope ของ context นั้นข้ามการรันหลายครั้งได้
  const vm = require("vm");
  const code = fs.readFileSync(path.join(REPO, relPath), "utf8");
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: relPath });
  try {
    const viaLexical = vm.runInContext(
      `typeof ${varName} !== "undefined" ? ${varName} : undefined`,
      sandbox
    );
    if (viaLexical !== undefined) return viaLexical;
  } catch (e) {
    /* ignore, fallback ด้านล่าง */
  }
  return sandbox.window[varName];
}

function getReportEntries(ticker) {
  const reports = loadScriptAndRead("dashboard/data.js", "REPORTS") || [];
  return reports.filter(
    (r) => String(r.ticker || "").toUpperCase() === ticker.toUpperCase()
  );
}

function getFullContent(ticker) {
  const file = path.join(REPO, "dashboard", "reports", `${ticker.toUpperCase()}.js`);
  if (!fs.existsSync(file)) return null;
  const content =
    loadScriptAndRead(
      path.join("dashboard", "reports", `${ticker.toUpperCase()}.js`),
      "REPORT_CONTENT"
    ) || {};
  return content[ticker.toUpperCase()] || null;
}

function getNewsMentions(ticker, includeArchive) {
  const files = ["dashboard/news.js"];
  if (includeArchive) {
    const archiveDir = path.join(REPO, "dashboard", "news_archive");
    if (fs.existsSync(archiveDir)) {
      for (const f of fs.readdirSync(archiveDir)) {
        if (f.endsWith(".js")) files.push(path.join("dashboard", "news_archive", f));
      }
    }
  }
  const upper = ticker.toUpperCase();
  const hits = [];
  for (const relFile of files) {
    const fullPath = path.join(REPO, relFile);
    if (!fs.existsSync(fullPath)) continue;
    const list = loadScriptAndRead(relFile, "NEWS") || [];
    for (const item of list) {
      const blob = JSON.stringify(item).toUpperCase();
      // คำว่า ticker ต้องเป็นคำเดี่ยว (ล้อมด้วยขอบที่ไม่ใช่ตัวอักษร) กัน false positive เช่น "ACN" ไปแมตช์ "ACNA"
      const re = new RegExp("(^|[^A-Z0-9])" + upper + "([^A-Z0-9]|$)");
      if (re.test(blob)) hits.push({ file: relFile, ...item });
    }
  }
  return hits;
}

function main() {
  const args = process.argv.slice(2).filter((a) => a !== "--dry-run");
  const wantNews = args.includes("--news");
  const ticker = args.find((a) => !a.startsWith("--"));
  if (!ticker) {
    console.error("Usage: node scripts/get_report.js TICKER [--news] [--dry-run]");
    process.exit(1);
  }

  const entries = getReportEntries(ticker);
  if (entries.length === 0) {
    console.log(JSON.stringify({ ticker: ticker.toUpperCase(), found: false, reports: [] }, null, 2));
    if (wantNews) {
      const news = getNewsMentions(ticker, true);
      console.log("\n--- NEWS (" + news.length + " hits) ---");
      console.log(JSON.stringify(news, null, 2));
    }
    return;
  }

  const out = entries.map((r) => {
    const copy = Object.assign({}, r);
    // fullContent ไม่อยู่ใน data.js แล้ว (WP-T2) — ดึงจาก dashboard/reports/<TICKER>.js แยก ถ้ามี
    const full = getFullContent(ticker);
    copy._fullContentAvailable = !!full;
    copy._fullContentFile = `dashboard/reports/${ticker.toUpperCase()}.js`;
    return copy;
  });

  console.log(JSON.stringify({ ticker: ticker.toUpperCase(), found: true, reports: out }, null, 2));

  if (wantNews) {
    const news = getNewsMentions(ticker, true);
    console.log("\n--- NEWS (" + news.length + " hits, newest first not guaranteed) ---");
    console.log(JSON.stringify(news, null, 2));
  }
}

if (require.main === module) {
  main();
}

module.exports = { getReportEntries, getFullContent, getNewsMentions };
