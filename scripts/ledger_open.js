#!/usr/bin/env node
// helper: list open ledger items (read-only)
const d = require(process.argv[2] || "portfolio/actions.json");
const open = d.items.filter((i) => i.status === "open");
console.log("total open:", open.length, "| next_seq:", d.next_seq);
open.forEach((i) => {
  console.log(
    `${i.id} | L${i.escalation_level} | ${i.type} | ${i.ticker || "-"} | owner=${i.owner} | due=${i.due || "-"} | ovd=${i.overdueDays || 0} | ${i.title.slice(0, 140)}`
  );
});
console.log("\n--- non-open (done/dropped) count:", d.items.filter((i) => i.status !== "open").length);