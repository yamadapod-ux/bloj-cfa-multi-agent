// ─── NEWS DATA ───────────────────────────────────────────
// Managed by Atlas · อัปเดตอัตโนมัติทุกวัน 08:00
// Category "AI" — เพิ่มมือได้ ไม่ต้องรอ script (Claude/Anthropic updates)
// ห้ามแก้ category อื่น — ใช้ atlas-news-scan script เท่านั้น
// WP-T2 (2026-12-03): เก็บแค่ข่าว 30 วันล่าสุด — เก่ากว่านั้นอยู่ใน
// dashboard/news_archive/YYYY-MM.js (โหลดแบบ dynamic script ตอนกด "ดูข่าวเก่ากว่านี้")
// รัน scripts/split_news.js เป็นระยะเพื่อย้ายข่าวเก่าออกจากไฟล์นี้ต่อไป

const NEWS_LAST_UPDATED = "2027-01-01 10:15";

const NEWS_ARCHIVED_MONTHS = ["2026-05","2026-06","2026-07","2026-08","2026-09","2026-10"];

const NEWS = [
  {
    "date": "2026-12-31",
    "category": "MACRO",
    "headline": "🔴 ปิดปี 2026: S&P 500 -0.9% เหลือ 7,265.61 (ลง 4 วันติด) · น้ำมัน WTI +5.9% หลังมีรายงานว่า Trump พิจารณาโจมตีอิหร่านอีก · US10Y 5.20%",
    "summary": "วันเทรดสุดท้ายของปี S&P 500 ลง 0.9% แต่ทั้งปียังบวก 6.1% ตาม AP · WTI ปิด $80.87 (+5.9%) จากรายงานเรื่องการโจมตีอิหร่านรอบใหม่ · US10Y +12bp เป็น 5.20% และ 2Y +13bp เป็น 4.98% ตลาดคาดเฟดขึ้นดอกเบี้ยมากขึ้น · ผลต่อพอร์ต: อัตราคิดลดสูงขึ้นกดมูลค่าหุ้น growth ส่วนพอร์ตถือเงินสดราว 87%",
    "impact": "NEGATIVE",
    "tickers": [],
    "url": "https://pro.thestreet.com/stock-market-today/2026-12-31"
  },
  {
    "date": "2026-12-31",
    "category": "MACRO",
    "headline": "สหรัฐประกาศภาษีนำเข้าทองแดงกลั่น 15% — ทองแดงพุ่งเกือบ 10%",
    "summary": "TheStreet รายงานว่าภาษี 15% บนทองแดงกลั่นนำเข้าประกาศช่วงค่ำวันที่ 30 ธ.ค. · ฟิวเจอร์สทองแดงขึ้นเกือบ 10% ราว $6.02/ปอนด์ และ FCX +12.5% · เป็นต้นทุนที่สูงขึ้นของอุตสาหกรรมและ data center · ไม่มีผลตรงกับหุ้นที่พอร์ตถืออยู่",
    "impact": "MIXED",
    "tickers": [],
    "url": "https://pro.thestreet.com/stock-market-today/2026-12-31"
  },
  {
    "date": "2026-12-29",
    "category": "REGULATORY",
    "headline": "🔴 Alphabet (GOOGL, Big 10 watchlist only) — hacker breached Google's systems and stole code from two Gemini AI models; GOOGL -1.59%, the biggest drag on the Dow, as the S&P 500 posted its first 50/200-day death cross since April 2025",
    "summary": "Reuters/AP/NataPulse (2026-12-29): a hacker stole copies of code from two of Google's widely available Gemini AI models, the biggest single drag on the Dow (GOOGL -1.59%). The same session produced the S&P 500's first 50/200-day death cross since April 2025 (index -0.34% to 7,393.40), a 10Y yield at 5.04%, and continued AI-de-rating breadth: NVDA -1.28%, AVGO -1.57%, META -1.03%, MSFT -0.53%, TSLA -0.44%, with JPM -0.07% and LLY +0.34% holding near flat. The Gemini breach is a Big 10 watchlist item only -- Alphabet is not an OPEN position and not in the buy_list -- so this is logged for the watchlist and the AI-software narrative, not as a position event. Sources: Reuters via thestate.com (2026-12-29, 'a hacker stole copies of code from two of its widely available Gemini AI models'), NataPulse (2026-12-29, 'Alphabet led losses among megacaps after a hacker breached Google's systems and stole copies of code from its Gemini models'), Investopedia (2026-12-29, GOOGL -1.6%).",
    "impact": "NEGATIVE",
    "tickers": ["GOOGL"],
    "url": "https://www.reuters.com/technology/"
  },
  {
    "date": "2026-12-20",
    "category": "REGULATORY",
    "headline": "🔴 US Senate unanimously passes chip export-control crackdown package aimed squarely at Nvidia -- heads to House Monday",
    "summary": "The US Senate passed, by unanimous consent early Sunday Dec 20, a combined export-control package incorporating the AI Overwatch Act, the Chip Security Act, and the MATCH Act -- after the annual defense bill that was meant to carry these provisions failed to pass. The bill gives Congress direct power over advanced chip exports, imposes new chip-tracking requirements to combat smuggling, and would pressure US allies (including the Netherlands re: ASML's DUV immersion lithography tools) to restrict chipmaking-equipment sales to China. Senate Democratic leader Chuck Schumer framed it explicitly against Nvidia: 'When the House passes this bill tomorrow, it throws up a giant stop sign telling [CEO] Jensen Huang and Nvidia: stop putting your profits over American security.' The legislation follows weeks of Congressional hearings into alleged Nvidia chip-smuggling to China and CEO Jensen Huang's personal conduct, and clears the HIGH-IMPACT 'major regulatory action' bar well past the >15% PT-change or >4% move thresholds used for other categories -- this is a legislative crackdown specifically targeting the company's core export business model, with a House vote expected as early as this week. Big 10 watchlist only, no OPEN position.",
    "impact": "NEGATIVE",
    "tickers": ["NVDA"],
    "url": "https://www.fidelity.com/news/article/company-news/202612201455RTRSNEWSCOMBINED_KBN3XP0JR-OUSBS_1"
  },
  {
    "date": "2026-12-17",
    "category": "REGULATORY",
    "headline": "🟢 Nvidia jumps ~10-11% (+$300B market value) as Senate Lutnick hearing produces 'no smoking gun' -- broad chip-led rally, S&P 500 +3.19% to 7,196.60",
    "summary": "Commerce Secretary Howard Lutnick testified before the Senate Banking Committee Dec 17 regarding the Nvidia governance/export-control scandal; investors concluded the hearing produced no new damaging disclosure ('no smoking gun' per CNN), and NVDA surged ~10-11% (Bloomberg: +11.36% intraday; MarketWatch: biggest gain since Jensen Huang's reinstatement) adding roughly $300B in market value -- clears the >4% idiosyncratic-move HIGH-IMPACT threshold on real news, not drift. Separately the same day, MarketWatch/The Information reported Anthropic is in talks for ~$17B in financing (via Apollo Global, Goldman Sachs, Blackstone) to buy Nvidia chips, tied to Nvidia's August $500B initiative with Wall Street asset managers -- reinforcing AI-hardware demand sentiment. Led a broad rally: S&P 500 +3.19% to 7,196.60 (second-best day of 2026, multiple sources: Dow Jones Newswires/Morningstar + AP/Yahoo Finance + ceoeconomy.com + Nexqual, all converge), Nasdaq +4.14% to 24,420.18, VIX fell -14.3% to ~20.3. Big 10 watchlist only, no OPEN position.",
    "impact": "POSITIVE",
    "tickers": ["NVDA"],
    "url": "https://www.cnn.com/2026/12/17/investing/dow-nvidia-lutnick-stocks"
  },
  {
    "date": "2026-12-16",
    "category": "LEGAL",
    "headline": "🔴 ServiceNow (OPEN position) hit with securities class action over cRPO growth disclosures tied to the October selloff",
    "summary": "Multiple law firms (Hagens Berman among them, per GlobeNewswire Dec 16) publicized a securities class action filed against ServiceNow (NOW, OPEN position) and certain executives, alleging investors were misled about current remaining performance obligations (cRPO) growth -- specifically the effect of customers pulling contract renewals forward -- ahead of the sharp cRPO sequential-growth-slowdown surprise that erased roughly $42 billion in market value in October. The claims have not been established in court. This lands the same week as a second KeyBanc price-target cut (to $70 from $80, maintaining Underweight) and a positive BT/UK sovereign-cloud partnership announcement -- but the legal/regulatory action is the HIGH-IMPACT item: a major new source of legal and reputational uncertainty layered on top of the already-depressed share price ($75.91 close, extending the OPEN position's stop-loss breach held per ACT-0014 through 2026-12-31).",
    "impact": "NEGATIVE",
    "tickers": ["NOW"],
    "url": "https://www.globenewswire.com/news-release/2026/12/16/3423158/32716/en/servicenow-now-faces-securities-class-action-amid-surprise-crpo-sequential-growth-slowdown-42-billion-market-value-erased-hagens-berman.html"
  },
  {
    "date": "2026-12-15",
    "category": "ANALYST",
    "headline": "🔴 ServiceNow (OPEN position) hit with deepest PT cut yet — Baird slashes target $185→$120 (-35.1%), stock closes at $77.27",
    "summary": "Robert W. Baird analyst Rob Oliver cut his price target on ServiceNow (NOW, OPEN position) from $185.00 to $120.00 (-35.14%, well past the >15% HIGH-IMPACT threshold) on Dec 15, while maintaining an Outperform rating — the new target still implies ~53.7% upside from the Dec 14 close of $77.99, underscoring how far the Street consensus (mean ~$149.85-150.33, 'Moderate Buy', 29 Buy/2 Hold/2 Sell of 33 analysts) now sits above the depressed share price. This follows Canaccord Genuity's own cut from $145 to $105 just one day earlier (Dec 14) and KeyBanc's Dec 4 cut to $80 (Underweight) already logged in this book. NOW closed Dec 15 at $77.27 (-0.92%, confirmed 2-source: hptresearch.substack.com + keenable.ai), extending its stop-loss breach (ACT-0014, held through the 2026-12-31 scheduled review). Residual position remains tiny (1sh, <1% weight) so capital risk is minimal, but the magnitude and pace of PT cuts (four sell-side cuts in six weeks) is now one of the most bearish Street reappraisals logged against any OPEN position in this book.",
    "impact": "NEGATIVE",
    "tickers": ["NOW"],
    "url": "https://www.marketbeat.com/instant-alerts/analyst-servicenow-nyse-now-stock-price-target-cut-by-robert-w-baird-2026-12-15"
  },
  {
    "date": "2026-12-11",
    "category": "MANAGEMENT",
    "headline": "🟡 JPMorgan Chase loses President/COO Daniel Pinto — No. 2 executive and presumptive Dimon-successor candidate departs amid unresolved CEO succession",
    "summary": "JPMorgan Chase confirmed Dec 11 the departure of longtime President and Chief Operating Officer Daniel Pinto, the bank's No. 2 executive, who had been viewed by many as a leading candidate in the long-running, still-unspecified search for Jamie Dimon's eventual CEO successor (reported exit package ~$115M per Simply Wall St/Yahoo Finance coverage). The move adds a fresh layer of uncertainty to JPMorgan's succession timeline just as the stock has fallen ~11% in the past month alongside a broader bank-sector selloff (eight of the ten largest US banks down >=20% from highs) driven by AI-credit-exposure worries, a Fed rate hike, and rising costs (2027 expense guide $116-117B vs ~$114B consensus). Big 10 watchlist only, no OPEN position — but a material C-suite departure at a mega-cap bank with an already-unresolved CEO succession question meets the management-change HIGH-IMPACT bar.",
    "impact": "NEGATIVE",
    "tickers": ["JPM"],
    "url": "https://finance.yahoo.com/markets/stocks/articles/jpmorgan-chase-jpm-loses-daniel-182415492.html"
  },
  {
    "date": "2026-12-14",
    "category": "PRODUCT",
    "headline": "🟢 Tesla jumps ~5% as FSD Supervised subscriptions go live in China — real catalyst, not market drift",
    "summary": "Tesla shares climbed about 5% in Monday (Dec 14) morning trading after Tesla's China website began listing the country among markets eligible for monthly Full Self-Driving (FSD) Supervised subscriptions — a concrete product/market-access catalyst distinct from the broader tape, clearing the >4% HIGH-IMPACT idiosyncratic-move threshold. The move comes as Tesla works to rebuild investor confidence after the Tesla-SpaceX merger talks ended Dec 7 (stock -10.36% that day on valuation disagreement) and a subsequent 18%-in-a-week slide. Stifel still cut its PT to $426 from $491 the same day (within the <15% routine band) but kept a Buy rating. Separately, Dec 15 brought EU member states' approval of Tesla's Assisted Driving bloc-wide (qualified majority, Level 2 supervised system, no rollout date yet), +3.51% that day — noted here as context, not independently re-counted as HIGH-IMPACT. Big 10 watchlist only, no OPEN position.",
    "impact": "POSITIVE",
    "tickers": ["TSLA"],
    "url": "https://finance.yahoo.com/markets/stocks/articles/tesla-stock-jumps-major-fsd-165235093.html"
  },
  {
    "date": "2026-12-10",
    "category": "REGULATORY",
    "headline": "🔴 Nvidia's delayed 10-Q actually FILED Dec 9, confirming material internal-control weaknesses — stock falls -5.46% to lowest since Nov 20, part of a $1.9T market-wide wipeout",
    "summary": "Nvidia filed its Form 10-Q (for the quarter ended Oct 25) with the SEC on Dec 9, less than an hour before the extended deadline — confirmed via CNBC, Axios, and InsiderFinance (91-document package including CEO/CFO certifications, CEO Jensen Huang's certification dated Dec 9). The filing follows and confirms the material weaknesses first disclosed via the Dec 4 late-filing notice (Form 12b-25): management failed to set an appropriate tone at the top, and senior management failed to report required Code of Conduct relationships. The market reaction materialized Dec 10: NVDA fell -5.46% to $125.57, its lowest close since Nov 20, as part of a broader ~$1.9 trillion single-day S&P 500 market-cap wipeout that also featured Nscale (an AI-infrastructure neocloud) pausing construction of its $45B Anthropic data-center project (Monarch Compute Campus, financing not yet secured) and a still-elevated November CPI print (3.7% YoY, in-line but unwelcome a day after the Fed's rate hike). S&P 500 fell -2.91% to 7,046.57, VIX jumped +26.53% to 26.23. Big 10 watchlist only, no OPEN position.",
    "impact": "NEGATIVE",
    "tickers": ["NVDA"],
    "url": "https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html"
  },
  {
    "date": "2026-12-09",
    "category": "EARNINGS",
    "headline": "🔴 Adobe beats Q4 FY26 but FY27 revenue guide misses Street by ~$1B — stock falls -5.66% regular session, another -6 to -8% after-hours",
    "summary": "Adobe reported Q4 FY26 results Dec 9 after close (first earnings report under new CEO Anil Chakravarthy, effective Dec 1, succeeding Shantanu Narayen who moves to Executive Chair): revenue $6.87B (+11% YoY) beat the $6.83B consensus, non-GAAP EPS $6.38 beat $6.33, record operating cash flow $2.80B. However FY27 guidance badly disappointed: revenue guided to $27.90-28.10B vs the $29.0-29.05B Street consensus (~$1B miss), ending ARR growth guided to slow sharply to ~3% from FY26's 9.5%, and Creativity (Creative Cloud) subscription revenue guided roughly FLAT for the year — the most consequential line in the release since Creativity is the company's core profit engine. Stock fell -5.66% in the regular session (ahead of the print, to $208.10, part of broader pre-earnings AI-disruption anxiety) then another -6 to -8% after-hours to approximately $192-196 (Investing.com, GuruFocus, Morningstar, Yahoo Finance, Wall Street Observer all converge on this range). Shares are down nearly 40% year-to-date. This fires Re-Analysis Trigger #1 (earnings-driven) on the OPEN position — Emma lightweight FV re-verify required (ACT-0042, owner Max, due 2026-12-12) before trusting the current MOS, which is now computed against a Blended FV that crossed the 90-day staleness threshold the same day.",
    "impact": "NEGATIVE",
    "tickers": ["ADBE"],
    "url": "https://stockanalysis.com/news/adbe-q4-fy2026-earnings-weak-outlook"
  },
  {
    "date": "2026-12-09",
    "category": "COMPETITIVE",
    "headline": "🔴 Salesforce falls -4.70% on AI-pricing-pressure report — customer renegotiated annual bill 57% lower by threatening to build in-house",
    "summary": "CRM fell -4.70% to $174.77 (fiscal.ai + tickeron.com, exact match) after The Information reported that a US industrial company got its annual Salesforce bill cut from $7 million to $3 million (about 57% off) simply by threatening to build its own software in-house — directly validating the AI-pricing-pressure risk around Salesforce's seat-based licensing model that Bear has repeatedly flagged, landing one week after CRM's light Q4 FY27 guidance (cRPO growth decelerating to ~9-10% from ~11%, Dec 4 Re-Analysis Trigger #1 fire). Separately, Emma's already-dispatched lightweight FV re-verify (ACT-0030, agent_notes/emma/2026-12-09_CRM.md) landed this week: the like-for-like (v1) methodology moves FV only modestly to $351.75, but an indicative VS2-style recompute (not yet the official team-blended FV) lands around $178, implying MOS near -3% versus the +47-49% the stale team FV currently shows. Emma recommends escalating to a Full Pipeline re-analysis (Atlas lock WACC/bridge → Quinn/Bear rerun → Morgan QA) given the large v1-vs-VS2 divergence, a Bear Flip trigger (net debt/EBITDA including lease now 2.67x vs the 2.5x threshold), and the Street-PT-divergence trigger firing (analyst consensus ~$251 vs internal FV, >25% gap). This is left as an open Charlie/Max consultation item, not auto-decided by this review.",
    "impact": "NEGATIVE",
    "tickers": ["CRM"],
    "url": "https://tickeron.com/blogs/salesforce-crm-drops-5-2-on-ai-pricing-fears-is-servicenow-now-the-better-bet-59567/"
  },
  {
    "date": "2026-12-07",
    "category": "M&A",
    "headline": "🔴🔴 Tesla and SpaceX formally ABANDON $3.5T merger talks — valuation disagreement, special committees dissolved",
    "summary": "Tesla and SpaceX jointly announced Dec 7 that they have terminated merger discussions after the two companies' special committees could not agree on terms, 'including among other things, with respect to valuation' (per SEC filings from both companies, confirmed by NYT/Fortune/BBC/NBC/Investopedia). The deal, first reported in talks since October 2026, would have combined Tesla (~$1.6T market cap) and SpaceX (~$1.7T) into the largest corporate merger in history. Both special committees have been dissolved with no formal process remaining to revive talks, though Kalshi prediction-market odds still assign ~40% chance of a deal by end-2027. TSLA fell as much as -11% intraday, closing -10.36% to $368.12 (Benzinga/swingfolio.com) — its worst session since July 23. Big 10 watchlist only, no OPEN position — no portfolio action, but a major de-escalation of what had been the single biggest Musk-empire catalyst on the watchlist.",
    "impact": "NEGATIVE",
    "tickers": ["TSLA"],
    "url": "https://www.nytimes.com/2026/12/07/business/tesla-spacex-merger-talks-musk.html"
  },
  {
    "date": "2026-12-07",
    "category": "ANALYST",
    "headline": "🔴 UBS and Citi slash NVDA price targets >20% (UBS $220→$170, Citi $240→$190) on internal-controls/export-control fallout",
    "summary": "Following Nvidia's delayed 10-Q and disclosed material weaknesses (logged 2026-12-04/05), UBS cut its NVDA price target to $170 from $220 (-22.7%, clears >15% HIGH-IMPACT threshold) while keeping its Buy rating, citing risk of losing key talent if Jensen Huang no longer runs the company. Citi separately cut its target to $190 from $240 (-20.8%, also clears threshold), trimming 2028 EPS estimates ~10% on expectations of stricter US export controls to Southeast Asia following new Commerce Dept restrictions (Singapore/Thailand/Malaysia), while maintaining its Buy rating. NVDA fell ~7% intraday Dec 7 on the combination of the PT cuts and the unresolved 10-Q saga (company has until Dec 9 to file). Big 10 watchlist only, no OPEN position — no portfolio action; continuation of an already-tracked saga but the magnitude of both PT cuts independently clears the >15% HIGH-IMPACT bar for the first time this week.",
    "impact": "NEGATIVE",
    "tickers": ["NVDA"],
    "url": "https://finance.yahoo.com/markets/stocks/articles/nvidia-retains-buy-rating-ubs-191500999.html"
  },
  {
    "date": "2026-12-04",
    "category": "REGULATORY",
    "headline": "🔴🔴 Nvidia delays Q3 FY27 10-Q past SEC deadline, discloses material weaknesses in internal controls tied to Huang conduct + export-control review",
    "summary": "Nvidia failed to file its Form 10-Q for the quarter ended Oct 25, 2026 by the Dec 4 SEC deadline, filing a Form 12b-25 notification of late filing instead (confirmed via SEC EDGAR, Semafor, Reuters, CNBC). The company disclosed material weaknesses in its internal control over financial reporting (ICFR): 'NVIDIA did not design and maintain an effective control environment as senior management failed to set an appropriate tone at the top,' and senior management failed to report required relationships under its Code of Conduct. As a result, NVIDIA withdrew reliance on its prior ICFR effectiveness conclusions for FY2026 (10-K) and the two FY27 quarters already filed (Apr 26 and Jul 26, 2026), and on PwC's related ICFR opinion. The filing also disclosed the company is re-evaluating certain controlled-product shipments in Taiwan for export-control compliance, and that the investigation into CEO Jensen Huang (ongoing since Nov 8) is reviewing whether export control rules were violated, plus a previously-ignored whistleblower report re: former EVP Ajay Puri and a Super Micro executive relationship. CFO Colette Kress had told a UBS conference just days earlier that the 10-Q was 'almost completed.' Shares fell -7.81% to -8% intraday (to ~$138.81), the stock's 3rd-worst session of 2026, dragging the broader AI/chip complex and the Nasdaq (-2.37%) with it — part of why the S&P 500 fell -1.47% to 7,297.07 this session. Nvidia said it intends to file within the 5-day extension period. Big 10 watchlist only, no OPEN position — no portfolio action, but a material escalation of the governance/accounting risk already being tracked on this name.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://www.semafor.com/article/12/04/2026/nvidia-likely-to-delay-quarterly-filing-in-midst-of-ceo-jensen-huangs-dc-testimony"
  },
  {
    "date": "2026-12-04",
    "category": "ANALYST",
    "headline": "🔴 ServiceNow (OPEN position) downgraded further by KeyBanc, PT cut $110→$80 (-27.3%), as stop-loss breach deepens",
    "summary": "KeyBanc analyst Jackson Ader lowered his price target on ServiceNow (NOW, OPEN position) to $80.00 from $110.00 (-27.27%, clears the >15% HIGH-IMPACT threshold) on Dec 4, maintaining an Underweight rating. The move came as the stock traded at $87.75 intraday, placing the new target ~8.8% below the then-current price — one of the more bearish Street targets on the name (consensus mean target per other trackers is ~$152-155, Moderate Buy). Shares fell -3.75% to a regular-session close of $84.46 (3-source exact match: stockanalysis.com, keenable.ai, marketbeat.com), part of a broader software-sector pullback. This deepens the OPEN position's stop-loss breach to stopDist -9.18% (from -5.65% the prior session) — held without re-triggering Max Consultation per the CIO's pre-committed ACT-0014 decision (hold through the 2026-12-31 scheduled review). Residual position remains tiny (1sh, <1% weight), so capital risk is minimal, but this is now one of the most bearish individual analyst calls logged against an OPEN position this book has held.",
    "impact": "NEGATIVE",
    "tickers": [
      "NOW"
    ],
    "url": "https://gurufocus.com/news/9240135/now-downgraded-by-keybanc-price-target-cut-to-80"
  },
  {
    "date": "2026-12-03",
    "category": "REGULATORY",
    "headline": "🔴🔴 Jensen Huang's first public Senate testimony turns hostile — bipartisan criticism, Warren weighs criminal referral, admits chips reached China",
    "summary": "Nvidia CEO Jensen Huang testified publicly for the first time before the Senate Banking Committee on Dec 3, a ~3.5-hour hearing that both Reuters and POLITICO described as a bipartisan rebuke — even Republican senators (Ricketts, Banks, Kennedy) openly criticized his credibility and leadership. Huang acknowledged under questioning that Nvidia AI chips have been smuggled into China via a complex supply chain (though he denied knowing of direct violations), and disclosed extramarital affairs with both an Nvidia employee and Alice Huang (the Singapore-based Megaspeed executive US officials suspect of ties to Chinese intelligence) that he never reported to Nvidia's board. Sen. Elizabeth Warren (set to chair the committee in January) said she will seek support to pursue a criminal referral to the DOJ, accusing Huang of having 'demonstrably lied to Congress.' The committee also voted to authorize a subpoena compelling Commerce Secretary Howard Lutnick to testify Dec 17 if he fails to appear voluntarily. NVDA shares fell as much as -3% pre-hearing, recovered to near-breakeven during the testimony, and closed down ~1% — down >9% cumulatively since Huang's Nov 23 reinstatement. This escalates materially beyond the prior day's closed-door testimony (already logged): first PUBLIC hearing, first explicit criminal-referral threat from a sitting senator, and a bipartisan (not just Democratic) credibility attack. Big 10 watchlist only, no OPEN position — no portfolio action.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://apnews.com/article/jensen-huang-nvidia-congress-e590c3898a1126c8bdd5f3ecacbaf9df"
  },
  {
    "date": "2026-12-02",
    "category": "EARNINGS",
    "headline": "🔴 Salesforce Q3 FY27 beats on revenue/EPS but Q4 guidance comes in light — shares sink ~10% after hours",
    "summary": "Salesforce (CRM, OPEN position) reported Q3 FY2027 results after market close Dec 2: non-GAAP EPS $4.14 vs $3.44 consensus (+20% surprise), revenue $11.63B vs $11.47B consensus (+13% YoY). The company raised the midpoint of full-year FY27 revenue guidance by $75M nominal / $175M constant-currency to $46.25-46.40B, and raised full-year non-GAAP EPS guidance to $17.31-17.33 (from $16.67-16.71). Despite the beat-and-raise, Q4 FY27 guidance disappointed: revenue guide $12.14-12.29B (growth 8-10% Y/Y) vs $12.34B street consensus, non-GAAP EPS guide $3.39-3.41 vs $3.55 street consensus, and Q4 current remaining performance obligation (cRPO) growth guided at ~9-10% in constant currency vs ~11% street expectation — management cited a ~$50M-$300M negative FX headwind. During the quarter Salesforce agreed to acquire Braze for ~$5.66B and introduced \"ChatGPTforce,\" a plugin letting OpenAI's ChatGPT leverage Salesforce sales/marketing data. Shares fell as much as ~10-11% in after-hours trading to roughly $172-173 (CNBC, ChartExchange, Yahoo Finance/Investing.com transcript all converge) as investors focused on the light outlook over the quarterly beat — the steepest single-session move logged for this OPEN position this year. Today's regular-session close ($192.25, used for this session's mark per project convention of marking to regular close not after-hours) does not yet reflect this move; it will be reflected in tomorrow's regular-session close and will fire Re-Analysis Trigger #1 (earnings-driven) at the next Portfolio Review. นัยพอร์ต: CRM เป็น OPEN position (3sh, MOS +44.41% ก่อนข่าว) — ต้องรอ Emma lightweight FV re-verify ก่อนตัดสินใจใดๆ ไม่มี trade วันนี้ (Review Mode 3 ไม่ trade).",
    "impact": "NEGATIVE",
    "tickers": [
      "CRM"
    ],
    "url": "https://cnbc.com/2026/12/02/salesforce-crm-q3-earnings-report-2027.html"
  },
  {
    "date": "2026-12-02",
    "category": "REGULATORY",
    "headline": "🔴 Nvidia CEO Jensen Huang admits under oath some chips were diverted to China during 2nd day of closed-door Congress testimony",
    "summary": "Nvidia (NVDA, Big 10 watchlist, no OPEN position) CEO Jensen Huang testified for a marathon ~11-12 hour closed-door session before the House Foreign Affairs Committee and House Select Committee on China on Dec 1, continuing into a 2nd day Dec 2 with Nvidia General Counsel Tim Teter also being interviewed. Huang's prepared opening statement denied knowingly diverting chips to China or sharing sensitive information with Alice Huang (the former Megaspeed executive central to the Nov 12 resignation scandal) — but by the end of the day Rep. Gregory Meeks (top Democrat, Foreign Affairs Committee) said \"Mr. Huang admitted under oath that he now agrees that some NVIDIA chips had been diverted to China, which was not the case when he made prior statements denying diversion.\" Committee chairman Brian Mast (R-FL) accused Huang of \"willful blindness,” saying the most frequent phrase heard was \"I do not recall\" or \"I don't know.\" Separately, Senate Banking Chairman Tim Scott sent Commerce Secretary Howard Lutnick a letter ordering preservation of all BIS 'is informed' letters issued since Jan 2025 related to Nvidia/Megaspeed/Supermicro. This is a material new admission contradicting Nvidia's prior public denials, escalating the ongoing export-control/national-security scrutiny that already triggered Huang's Nov 12 resignation and Nov 23 reinstatement. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position — ไม่มี trade action โดยตรง แต่เป็นการยกระดับความเสี่ยง regulatory/legal ของ saga ที่ติดตามมาตลอด.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://fortune.com/2026/12/02/government-warn-nvidia-jensen-huang-hearings-testimony-congress"
  },
  {
    "date": "2026-11-30",
    "category": "AI",
    "headline": "🔴 Anthropic CEO Dario Amodei's essay confirms plan to replace third-party software with in-house tools — triggers 2nd Anthropic-linked software selloff this month, hitting Adobe/Salesforce/ServiceNow directly",
    "summary": "Anthropic CEO Dario Amodei published an essay (\"We Must Pace the Frontier, Part 2\") laying out security steps the company is taking, including a 6-week delay to its next model's pretraining and fixes for over 18,000 internal security flaws. One line reignited 'AI-replaces-SaaS-seats' fears across application software: Amodei wrote that Anthropic is 'currently working to replace as many third-party dependencies as we can with internally built software, the secure construction of which has been sped up by Claude.' The essay did not name any specific vendor Anthropic plans to replace, but markets reacted immediately — six major application-software stocks lost nearly $12 billion in combined market cap same-session (BeInCrypto, citing Wall St Engine): Workday -4.9%, DocuSign -3.6%, HubSpot -3.6%, Adobe -3.3% to -3.6%, Salesforce -1.9% to -2.4%, ServiceNow -1.7% to -2.9% (figures vary slightly by intraday snapshot vs official close; closing-day moves for OPEN positions confirmed in this session's price re-mark: ADBE -3.56%, NOW -2.28%, CRM -2.35%). The iShares Expanded Tech-Software ETF (IGV), a market-cap-weighted basket, was actually UP +1.9% intraday — confirming the decline was concentrated specifically in application/seat-based software, not software broadly. This is the 2nd such Anthropic-linked selloff this month: on Nov 17, ahead of Anthropic's Nasdaq IPO debut, Salesforce fell -9.4% and ServiceNow -6.5% on the same investor worry (whether AI agents could shrink paid seat counts). Salesforce has pushed back on the replacement fear before — in August it posted a record quarter and expanded its own Anthropic partnership. Salesforce reports Q3 FY27 results Wednesday Dec 2 after market close; its subscription/seat-count figures will be the most direct real-world test yet of whether this fear is materializing. นัยพอร์ต: ADBE/NOW/CRM เป็น OPEN positions ทั้ง 3 ตัว — ได้รับผลกระทบราคาตรงในวันนี้ MOS ยังเป็นบวกมากทั้ง 3 ตัว (ADBE +38.65%, NOW +17.72%, CRM +44.03%) ไม่มี gate ไหนยิง แต่เป็น pattern ที่เกิดซ้ำเป็นครั้งที่ 2 ในเดือนนี้ ควร flag ให้ Bear/Emma พิจารณาเป็น thesis risk ที่ชัดเจนในรอบ re-verify ถัดไป ไม่ใช่แค่ price noise.",
    "impact": "NEGATIVE",
    "tickers": [
      "ADBE",
      "NOW",
      "CRM"
    ],
    "url": "https://beincrypto.com/anthropic-essay-software-stocks-12-billion-slide/"
  },
  {
    "date": "2026-11-29",
    "category": "M&A",
    "headline": "🔴 Tesla/SpaceX merger talks escalate to formal stage — special committees + 3 banks engaged (FT, Nov 24), WSJ reports deal 'nearing' completion before year-end (Nov 29)",
    "summary": "Tesla and SpaceX (TSLA, Big 10 watchlist, no OPEN position) have moved merger discussions from speculation into a formal negotiating stage. The Financial Times reported (Nov 24) that both companies appointed special committees of independent directors — Tesla: Robyn Denholm, Kathleen Wilson-Thompson, Jack Hartung; SpaceX: Roelof Botha, Randy Glein — to negotiate a proposed all-stock merger valued near $3.5T combined (SpaceX ~$1.8T, Tesla ~$1.6T). Evercore advises Tesla; Goldman Sachs and Morgan Stanley advise SpaceX. The core open issue is the share-exchange ratio; investors cited believe Tesla holders would need roughly a 20%+ premium to approve. The Wall Street Journal then reported (Nov 29, citing people familiar with the matter) that the two sides are 'nearing' an agreement that could close before year-end 2026 or in early 2027 — a material escalation from the Oct 26/Nov 5 speculative-stage coverage already logged. Musk, barred from the negotiations due to conflict of interest, holds ~84-85% of SpaceX's voting power via super-voting shares vs ~20% at Tesla; a completed deal on favorable terms could hand him majority voting control of the combined entity. Tesla's SEC Q3 10-Q previously confirmed an independent committee was exploring the combination; no final agreement or terms have been announced, and shareholder approval (>50% of all outstanding Tesla shares, not just votes cast) would still be required. This would be the largest corporate merger in history if completed. นัยพอร์ต: TSLA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position — ไม่มี trade action โดยตรง แต่เป็น M&A escalation ขนาดใหญ่ที่สุดเท่าที่ทีมเคย track มา ควรติดตามต่อเพื่อประเมินผลกระทบต่อ sector/valuation ภาพกว้างถ้าเกี่ยวข้องกับ scout ในอนาคต.",
    "impact": "NEUTRAL",
    "tickers": [
      "TSLA"
    ],
    "url": "https://www.cnbc.com/2026/11/29/stock-market-today-live-updates.html"
  },
  {
    "date": "2026-11-26",
    "category": "REGULATORY",
    "headline": "🔴 Nvidia halts AI-server shipments to 4 Southeast Asian countries (Malaysia, Singapore, Thailand, Indonesia) amid new US export-control compliance scramble — FT reports",
    "summary": "The Financial Times reported (Nov 26, citing 3 people with knowledge of the matter) that Nvidia (NVDA, Big 10 watchlist, no OPEN position) told manufacturing partners — including Dell and Supermicro, which package Nvidia chips into servers — to stop shipping server orders to buyers in Malaysia, Singapore, Thailand, and Indonesia. The halt follows new US export-control rules (effective last week) that require export licenses for advanced AI chip shipments to data centers in those 5 countries, part of a Commerce Department push to shut down third-country diversion routes to China — the same rules that emerged from the Jensen Huang/Megaspeed export-control scandal (his Nov 12 resignation over an alleged affair with a suspected Chinese-intelligence-linked figure, Nov 23 board reinstatement). It is unclear whether the halt is temporary while Nvidia and its partners work through compliance requirements. Affected buyers reportedly include Singapore-based Aolani, which had planned to lease Nvidia hardware access to China's ByteDance (TikTok owner). This is a real, material business/compliance action — not just commentary or a rating-agency note — clearing the major-regulatory-action HIGH-IMPACT bar. นัยพอร์ต: NVDA ไม่มี OPEN position ในพอร์ต — ไม่มี trade action โดยตรง แต่สะท้อนว่าความเสี่ยง export-control ของ NVDA ลงลึกถึงระดับกระทบ supply chain/revenue จริงแล้ว ไม่ใช่แค่ sentiment/governance headline.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://thehindu.com/news/international/nvidia-stops-shipping-ai-servers-to-four-southeast-asian-nations/article71747898.ece/amp"
  },
  {
    "date": "2026-11-25",
    "category": "REGULATORY",
    "headline": "🔴 S&P Global Ratings places NVDA's credit rating on CreditWatch Negative, citing management and governance risk — stock falls -3.91% amid a broader Core-PCE-driven AI/chip selloff",
    "summary": "S&P Global Ratings placed Nvidia's (NVDA, Big 10 watchlist, no OPEN position) credit rating on CreditWatch Negative, citing rising management and governance risk — the agency said this signals 'a high likelihood of a rating downgrade' (per worldmoneyroadmap.com citing S&P Global data). This is the latest fallout from the Jensen Huang saga: his Nov 12 resignation, Nov 23 board reinstatement (with Trump publicly confirming he pressed the board), the Nov 25 Sen. Schumer export-control allegation, and now a formal rating-agency action flagging governance risk at the company level. The news landed the same session NVDA fell -3.91% to $149.30 (2nd straight loss after Monday's +31.5% reinstatement rally) amid a broader AI/chip selloff triggered by a hotter-than-expected Core PCE inflation print (+3.3% YoY vs 3.2% forecast), which pushed fed-funds-futures odds of a December rate hike to 98%. The S&P 500 fell as much as -3.2% intraday before recovering to close -0.25% at 7,182.78. นัยพอร์ต: NVDA ไม่มี OPEN position ในพอร์ต — ไม่มี trade action โดยตรง แต่เป็นสัญญาณว่าความเสี่ยงด้าน governance ของ NVDA ยังไม่จบ แม้ Huang จะกลับมาเป็น CEO แล้วก็ตาม.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://worldmoneyroadmap.com/en/reports/2026-11-25-evening"
  },
  {
    "date": "2026-11-24",
    "category": "EARNINGS",
    "headline": "🟢 ADSK beats Q3 FY27 on revenue and EPS, raises full-year guidance across the board — but shares fall ~-4.4% after-hours on investors wanting a bigger upgrade",
    "summary": "Autodesk (ADSK, OPEN position) reported Q3 FY27 results (quarter ended Oct 31, 2026) after market close Nov 24: revenue $2.16B (+17% YoY as reported, +14% constant-currency) beat $2.13B consensus; non-GAAP EPS $3.20 beat $3.07 consensus (+4.2%); GAAP EPS $2.68 (included an ~$105M one-time tax benefit from a change in R&D cost treatment). Billings $2.07B (+12% as reported, +13% cc). Non-GAAP operating margin 39% (+1pp YoY); free cash flow $505M (+17% YoY). Remaining Performance Obligations $7.592B (+3%), with Current RPO (cRPO) $5.302B (+10% YoY) — exactly at the pre-committed 2026-10-31 Max×Charlie consultation's ≥10% threshold for the 'HOLD, close item' branch of the decision gate (vs <8% for a full SELL, negative for a Thesis Invalidation exit). Autodesk returned $350M to shareholders via buybacks in Q3 (~1.5M shares) and raised its full-year FY27 buyback target to $1.5B (~50% of FCF). Full-year FY27 guidance raised: billings midpoint to $8.625B, revenue midpoint to ~$8.368B, non-GAAP operating margin to 39.2-39.3%, FCF maintained at $2.725-2.75B. Q4 FY27 guide: revenue $2.22-2.235B, non-GAAP EPS $3.21-3.26. Despite the clean beat-and-raise, shares fell from the regular-session close of $255.70 to ~$244.30-244.40 in after-hours trading (-4.4%), as investors had hoped for a larger guidance upgrade or faster growth trajectory. นัยพอร์ต: ADSK เป็น OPEN position (2.4sh, ~6% weight) — ผล earnings นี้ FIRES Re-Analysis Trigger #1 (earnings-driven) ต่อ FV เดิม v1 $221.79 (fvVerifiedDate 2026-09-12, อายุ 74 วัน, STALE). cRPO +10% ผ่านเกณฑ์ขั้นต่ำของ pre-committed gate (≥10% → HOLD) แต่สาขานั้นต้องการ 'VS2 MOS > 0%' ซึ่ง MOS บน FV เดิมที่ล้าสมัยอยู่ที่ -15.29% (≤0%) — ตามตัวอักษรจะเข้าเงื่อนไข TRIM 50% แต่ Max ไม่ได้ execute TRIM จาก FV ที่ค้างมา 74 วันก่อนงบจริง — ต้องให้ Emma ทำ VS2 lightweight re-verify ก่อน แล้ว Max×Charlie จึงใช้เกณฑ์ pre-committed กับ MOS จริงหลัง re-verify เป็น action item เร่งด่วนที่สุดของรอบนี้ ไม่มี trade วันนี้.",
    "impact": "MIXED",
    "tickers": [
      "ADSK"
    ],
    "url": "https://adsknews.autodesk.com/en/pressrelease/autodesk-inc-announces-fiscal-2027-third-quarter-results"
  },
  {
    "date": "2026-11-24",
    "category": "REGULATORY",
    "headline": "🔴 Senate Democratic Leader Schumer alleges Jensen Huang shipped advanced AI chips to China in violation of US export controls; Huang tells staff he is in therapy and apologizes for conduct behind his brief ouster — NVDA gives back ~1/4 of Monday's reinstatement rally",
    "summary": "Senate Democratic Leader Chuck Schumer publicly alleged that Jensen Huang shipped advanced Nvidia AI chips to China in violation of US export controls — a new, politically-charged allegation distinct from the previously-reported DOJ Megaspeed/export-diversion probe and SEC accounting inquiry. Separately, the Wall Street Journal reported that Huang, speaking at an all-hands company meeting, told staff he is in therapy and apologized for the personal conduct (the reported relationship with a suspected Chinese intelligence asset) that led to his Nov 11 ouster and Nov 22-23 board-approved reinstatement. NVDA fell -5.86% to $155.38 on Nov 24, giving back roughly a quarter of Monday's record +31.48% reinstatement-driven surge, as the broader semiconductor complex also retreated: the PHLX Semiconductor Index fell -7.88% (ADI -17.37% despite a revenue beat, on weak margin guidance; Micron -11%). The S&P 500 fell -0.50% to 7,201.09, Nasdaq -1.48%, even as the Dow rose +0.85% on healthcare/retail strength (Conference Board consumer confidence jumped to 103.3, highest since Jan 2025). นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — เป็นสัญญาณว่าความเสี่ยงด้าน political/regulatory ของ Jensen Huang/NVDA ยังไม่จบแม้กลับมาเป็น CEO แล้ว และกระทบ sentiment ของกลุ่ม AI-hardware กว้างๆ ไม่มีตำแหน่งในพอร์ตที่ขยับเกิน 4% จากข่าวนี้โดยตรง (ไม่มี AI-hardware exposure).",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://pro.thestreet.com/market-commentary/the-ai-trade-stumbles-again-but-this-time-investors-rotate"
  },
  {
    "date": "2026-11-23",
    "category": "GOVERNANCE",
    "headline": "🟢🟢🟢 NVDA board REINSTATES Jensen Huang as President/CEO/Board Director effective immediately, reversing the Nov 12 resignation — stock surges +31.5%, biggest single-day gain in company history since 2003, triggers S&P 500's best day since April 2025",
    "summary": "NVIDIA's Board of Directors voted unanimously to reinstate Jensen Huang as President, CEO and Board Director effective immediately (SEC 8-K, event date 2026-11-22, press release 2026-11-23) — reversing his Nov 12 resignation amid reports of an alleged affair with a suspected Chinese intelligence asset. The board said it reached its decision following 'a series of discussions and meetings with Mr. Huang' and 'received input from senior levels of the United States government', concluding the reinstatement 'poses no national security risk'; the independent-directors investigation into the underlying matter 'will proceed to conclusion', which Huang says he fully supports. President Trump publicly confirmed pressing the board to bring Huang back and said the market reaction likely influenced his thinking; Commerce Secretary Lutnick's office said he played no part in the board's decision. Sen. Elizabeth Warren and the California Attorney General's office both said the reinstatement does not end their respective scrutiny (Senate Democrats plan to investigate the administration's role; a House Foreign Affairs Committee hearing involving Huang remains scheduled). NVDA stock surged as much as +35% intraday before closing +31.5-31.66%, its 4th-best single day since the 1999 IPO and biggest since May 2003, adding over $1 trillion in market cap in a single session — a record for any public company (Bespoke Investments). The surge led the broadest single-day rally logged in this book's history: S&P 500 +4.73% to 7,237.17 (biggest 1-day gain since April 9, 2025), Nasdaq +6.51% to 24,089.56, Dow +1,447.98pts/+3.01% to 49,595.31 — all seven major indices/megacaps that had fallen into correction the prior week rebounded sharply in sympathy (DELL +20%, MU +15%, SNDK +10%, CRWV +22%, TSLA +11.46%, META +6.55%, GOOGL +6.34%, AMZN +3.47%, AAPL +1.90%, MSFT +1.65%). นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — แต่เป็นสาเหตุเดียวที่ทำให้ตลาดกว้างเด้งกลับรุนแรงที่สุดในประวัติศาสตร์การบันทึกของพอร์ตนี้ ทั้ง 5 OPEN position ขึ้นตามแรงบวกของตลาดกว้าง แต่ไม่มีตัวไหนขยับเกิน 4% จากปัจจัยเฉพาะตัวของตัวเอง (ไม่มี AI-hardware exposure โดยตรง).",
    "impact": "POSITIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
  },
  {
    "date": "2026-11-23",
    "category": "ANALYST",
    "headline": "🔴 CRM Citigroup cuts price target to $198 from $263 (-24.7%, clears >15% HIGH-IMPACT threshold), maintains Neutral",
    "summary": "Citigroup reduced its price target on Salesforce (CRM, OPEN position) to $198.00 from $263.00 in a research note issued Monday 2026-11-23 (Benzinga), maintaining a Neutral rating. The new target implies ~7.45% upside from the stock's prevailing price at the time of the note. Salesforce last reported quarterly earnings Wednesday 2026-08-26: EPS $5.90 vs $3.27 consensus (note: this EPS figure as captured in the source appears to reflect a different accounting basis than the team's own $3.88-equivalent historical tracking and should be reconciled at next FV re-verify), revenue $11.35B vs $11.33B estimate (+10.8% YoY). CRM closed the day of the PT cut up +2.75% to $185.59 (part of the broad market-wide rally on NVDA's Jensen Huang reinstatement, not driven by this cut). นัยพอร์ต: CRM เป็น OPEN position (weight ~5.5%) — การหั่น PT ของ Citi ครั้งนี้ยังไม่ทำให้ Street median เปลี่ยนพอจะ trigger Re-Analysis Trigger #5 (Street median ~$287 vs Blended FV $345.77 = -17.0%, ยังไม่ถึง 25% threshold เมื่อรวม Citi เข้าไปเฉลี่ย) แต่เป็นสัญญาณ bearish เดี่ยวที่ขัดกับทิศทางราคาวันนั้น ควร flag ไว้สำหรับรอบ FV re-verify ถัดไป ไม่มี Bear Flip/Thesis Invalidation ใหม่จากข่าวนี้ ไม่มี action วันนี้.",
    "impact": "NEGATIVE",
    "tickers": [
      "CRM"
    ],
    "url": "https://marketbeat.com/instant-alerts/analyst-salesforce-nyse-crm-price-target-cut-to-19800-by-analysts-at-citigroup-2026-11-23"
  },
  {
    "date": "2026-11-20",
    "category": "REGULATORY",
    "headline": "🔴 Reuters exclusive: SEC enforcement staff probing potential accounting issues at NVDA, adding to Jensen Huang scandal fallout — stock falls -14.01% as S&P 500 enters technical correction",
    "summary": "Reuters reported exclusively (two people briefed on the matter, speaking on condition of anonymity) that US SEC enforcement staff are scrutinizing potential accounting issues at NVIDIA — the first report to specify the accounting focus of the SEC probe (WSJ had reported an SEC investigation on Nov 17 without confirming its focus). This adds to Nvidia's mounting legal woes: ousted CEO Jensen Huang's extramarital relationships (including with Alice Huang, suspected by US authorities of being a Chinese intelligence asset, which China denies), the DOJ's ongoing investigation into whether Megaspeed (the Singapore-based company Alice Huang led, historically a large Nvidia customer) diverted restricted AI chips to China in violation of export controls, and a separate DOJ antitrust review of Nvidia's $12.9B Hugging Face acquisition. Reuters could not determine when the SEC opened its accounting inquiry or precisely what issues it covers; investigations do not imply wrongdoing and many close without enforcement action. NVDA fell -14.01% to $125.53 on the news, its 7th consecutive losing session, and was the single largest drag on a historically bad market day: the S&P 500 fell -3.70% to 6,910.39 (its 7th straight losing session, longest since Feb 2020), closing in technical correction (>10% below the Oct 6 record high). The Nasdaq fell -5.28% to 22,617.73, turning negative for the year; the Dow fell -1.93%; VIX spiked to ~38.86 (+36.74%). The damage was concentrated in mega-cap AI/tech — the equal-weight S&P (RSP) fell only -1.98% vs -3.64% for the cap-weighted SPY. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — แต่เป็นสัญญาณว่าความเสี่ยงเชิง regulatory/governance ของทั้งกลุ่ม AI-complex ยังลุกลามต่อเนื่องและกำลังลากตลาดกว้างเข้าสู่ correction ไม่มีตำแหน่งในพอร์ตที่ขยับเกิน 4% จากข่าวนี้โดยตรง (ไม่มี AI-hardware exposure).",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://www.reuters.com/business/exclusive-us-secs-nvidia-probe-is-examining-potential-accounting-issues-sources-say"
  },
  {
    "date": "2026-11-19",
    "category": "EARNINGS",
    "headline": "🟢 WMT beats on Q3 FY2027 earnings before market open — EPS $0.65 vs $0.64 est, revenue $188.84B vs $187.17B est, raises FY guidance",
    "summary": "Walmart reported Q3 FY2027 results before market open on 2026-11-19: adjusted EPS of $0.65 beat the $0.64 consensus estimate, and revenue of $188.84B beat the $187.17B consensus (+5.2% YoY). Walmart-only US comp sales ex-gas rose +2.9% and Sam's Club US comp sales ex-gas rose +4.9% (beating the +4.63% estimate). High-margin segments outgrew the core business: global eCommerce +23% YoY, global advertising +25% YoY, membership fee revenue +17% YoY. The company raised full-year adjusted EPS guidance to $2.84-$2.89 (from $2.80-$2.87). This landed the same session as a broad market selloff (S&P -2.02%) driven by Anthropic's IPO debut failing to lift AI-trade sentiment — Walmart's own stock reaction was muted/mixed relative to the earnings beat given the macro backdrop. นัยพอร์ต: WMT เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — งบที่ดีเกินคาดทั้ง EPS/Revenue พร้อมปรับเพิ่ม guidance เป็นสัญญาณบวกต่อผู้บริโภคสหรัฐฯ และธุรกิจ high-margin (advertising/membership) ที่กำลังโตเร็วกว่าธุรกิจค้าปลีกหลัก ไม่กระทบ OPEN position ใดโดยตรง.",
    "impact": "POSITIVE",
    "tickers": [
      "WMT"
    ],
    "url": "https://stock.walmart.com/"
  },
  {
    "date": "2026-11-17",
    "category": "EARNINGS",
    "headline": "🟢🟢 NVDA beats on Q3 FY2027 earnings after close — revenue $115.8B (+103% YoY), Q4 guide above consensus, $150B buyback announced; board confirms no Jensen Huang reinstatement",
    "summary": "Nvidia reported Q3 FY2027 results after the close on 2026-11-17: revenue $115.8B (+103% YoY), beating Wall Street's top- and bottom-line expectations, with a Q4 outlook above consensus. The company announced a new $150 billion stock buyback authorization. On the earnings call — interim CEO Colette Kress's first as the public face of the company since Jensen Huang's resignation (confirmed 2026-11-12) — the board confirmed it will NOT reinstate Huang as CEO, closing off the 'potential return' scenario that shareholders Altimeter/Atreides had publicly lobbied for on 2026-11-15. Shares, which had fallen sharply in the regular session (part of a broad pre-earnings software/tech de-risking day, S&P -1.03% to 7,340.53, Dow -850pts) rose roughly +4.2% in after-hours trading on the beat. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — ผลประกอบการดีเกินคาด + buyback ใหญ่ + บอร์ดยืนยันทิศทาง CEO ชัดเจนเป็นสัญญาณบวกสำคัญต่อทั้ง AI-infra complex หลังความวุ่นวายเรื่อง governance ต่อเนื่องมาหลายสัปดาห์ แต่ไม่กระทบ OPEN position ใดโดยตรง.",
    "impact": "POSITIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2026"
  },
  {
    "date": "2026-11-17",
    "category": "MARKET",
    "headline": "🔴🔴 Broad pre-NVDA-earnings software-sector rout: CRM -9.45%, NOW -6.55% (stop-loss breached), ADBE -4.25%, Intuit -7.17%",
    "summary": "Ahead of Nvidia's after-close Q3 earnings and Anthropic's IPO, investors broadly de-risked software and AI-adjacent names on 2026-11-17 — the S&P 500 fell -1.03% to 7,340.53 (its 4th straight losing session, lowest close since late July) and the Dow dropped ~850 points (-1.64%). Software took the sharpest hit within the tape: Salesforce (CRM, OPEN position) fell -9.41/-9.45% to $194.52 on a confluence of AI-monetization skepticism, sector-wide SaaS rotation, and balance-sheet concerns tied to recent M&A (incl. the $5.7B Braze deal); ServiceNow (NOW, OPEN position) fell -6.55/-6.83% to $92.87, closing BELOW its $93.00 stop loss for the first time in this position's history; Adobe (ADBE, OPEN position) fell -4.25% to $235.55; Intuit (not held) fell -7.17%. Each of CRM/NOW/ADBE clears the >4% single-day-move-on-real-news HIGH-IMPACT threshold. REGN was the lone OPEN-position gainer (+0.56%), decoupled from the software-specific selloff. นัยพอร์ต: NOW's stop-loss breach is flagged separately in dataIntegrityLog/positions.md as a REVIEW THESIS event (not AUTO-SELL) per Max Exit Rules — no trade action this Review Mode session; recommend immediate Max×Charlie consultation given the breach stacks on top of the already-overdue (4 days) full-pipeline escalation deadline for NOW.",
    "impact": "NEGATIVE",
    "tickers": [
      "CRM",
      "NOW",
      "ADBE"
    ],
    "url": "https://beststocks.com/stocks/crm/what-changed"
  },
  {
    "date": "2026-11-16",
    "category": "ANALYST",
    "headline": "🔴🔴🔴 NVDA hit with 10+ analyst price-target slashes (several >50%) plus downgrades, and a new Commerce Dept export-license rule, ahead of Nov 17 earnings",
    "summary": "Ahead of Nvidia's Q3 FY2027 earnings (due after close Tuesday Nov 17, call 5pm ET), a wave of sell-side analysts slashed price targets well beyond the >15% HIGH-IMPACT threshold, several cutting by half or more: Baird $500→$200 (-60%, downgrade to Neutral from Outperform), Evercore $465→$186 (-60%, downgrade to In Line from Outperform), HSBC $365→$170 (-53%, downgrade to Hold from Buy), Bernstein $400→$200 (-50%), Stifel $315→$205 (-35%), JPMorgan $320→$215 (-33%), Citi $285→$225 (-21%), Mizuho $250→$220 (-12%); William Blair, Melius Research, KeyBanc and Oppenheimer also downgraded shares (to Market Perform/Hold/Sector Weight/Perform respectively). Cited reasons: Jensen Huang's Nov 12 resignation as CEO leaving leadership succession unresolved (board confirmed it is not considering reinstating Huang), the China/Megaspeed export-control investigation, and execution-risk/'brain drain' concerns. Separately, the Commerce Department issued an interim final rule (Nov 16) requiring U.S. export licenses for advanced AI chip shipments to data centers in Singapore, Malaysia, Thailand, Indonesia and Brazil, citing diversion risk via third countries — directly targeting the Nvidia-Megaspeed (Singapore) channel under DOJ scrutiny. NVDA fell -4.12% to $156.14 (Investing.com), its lowest close since July 2025, as the broader AI trade sold off a third straight session (S&P 500 -1.92% to 7,416.59, Nasdaq -2.49%, implied vol at a 52-week high ~63%). WSJ separately reported Nvidia is in line to receive a U.S. government 'AI national champion' designation (alongside Amazon, Microsoft, OpenAI, Anthropic) that would offer priority export review — a potential offsetting positive. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — การตัด PT พร้อมกันหลายสำนัก (หลายรายเกิน -50%) ร่วมกับกฎ export-control ใหม่ที่เจาะจง Singapore/Megaspeed เป็นการยกระดับ regulatory + sentiment risk ของทั้ง AI-infra/semis complex ก่อนงบ Nov 17 ซึ่งตลาดมองเป็นจุดชี้วัดสำคัญของ AI trade ทั้งกลุ่ม.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://www.newsquawk.com/headlines/earnings-primer-nvidia-nvda-earnings-due-17th-november-at-2120gmt1620est-earnings-call-at-2200gmt1700est"
  },
  {
    "date": "2026-11-15",
    "category": "GOVERNANCE",
    "headline": "🔴🔴🔴 Treasury Secretary Bessent calls for 'dramatic shakeup' at Nvidia, urges outside CEO; questions illicit chip-export sales amid DOJ Megaspeed probe",
    "summary": "Treasury Secretary Scott Bessent said on Fox News (2026-11-15) that Nvidia's board should look outside the company for its next CEO following Jensen Huang's resignation (confirmed 2026-11-12), calling for a 'dramatic shakeup.' Bessent questioned whether Nvidia pursued potentially illicit AI-chip export sales — pointing to a surge in reported Singapore revenue even as China sales fell — to boost earnings, and suggested other executives beyond Huang should face scrutiny ('If this were a bank... the OCC would be in there right now, and a lot of the executives would be removed'). He gave Nvidia's board a 10-day deadline to demonstrate export-control compliance. This escalation is directly tied to the circumstances of Huang's resignation: Huang stepped down after revelations of a relationship with Alice Huang, a former executive at Singapore-based Megaspeed whom U.S. intelligence officials suspect of working for Chinese intelligence; the Justice Department is separately investigating whether Megaspeed diverted restricted Nvidia AI chips to China in violation of U.S. export controls. Separately, two major Nvidia shareholders — Altimeter Capital's Brad Gerstner and Atreides Management's Gavin Baker (combined ~$2.13B NVDA stake) — publicly urged the board via an open letter to run a 'slow, measured, and deliberate' CEO search that keeps open 'the potential return of Jensen Huang,' rather than rushing a permanent replacement for interim CEO Colette Kress. The Financial Times reported Nvidia's board has floated Arm CEO Rene Haas as a possible successor, while President Trump has publicly floated former Apple CEO Tim Cook. Yorkville Ives separately cut its NVDA price target -25% to $225 from $300 (maintains Buy) on 2026-11-13, citing the resignation fallout. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — แต่การที่ cabinet-level official อย่าง Treasury Secretary เข้ามาตั้งคำถามเรื่อง export-control compliance + DOJ investigation ที่ยังดำเนินอยู่ ยกระดับ governance/regulatory risk ของทั้ง AI-infra/semis complex จาก 'key-person risk' ไปเป็น 'potential national-security-adjacent regulatory risk' ที่กว้างกว่าตัวบริษัทเดียว ควรติดตามต่อก่อน Nvidia Q3 earnings (confirmed Tue Nov 17).",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://www.cnbc.com/2026/11/15/bessent-nvidia-ceo-lutnick-megaspeed.html"
  },
  {
    "date": "2026-11-13",
    "category": "ANALYST",
    "headline": "🟢 ADSK Loop Capital upgrades Autodesk to Buy from Hold, PT $265→$310 (+16.98%, exceeds >15% threshold)",
    "summary": "Loop Capital upgraded Autodesk (ADSK, OPEN position) to Buy from Hold on 2026-11-13, raising its price target to $310 from $265 (+16.98%, clears the >15% HIGH-IMPACT analyst-PT-change threshold), citing improving fundamentals and an increasingly favorable setup heading into the Q3 FY27 earnings print due 2026-11-24. Consensus remains Moderate Buy (27 Buy, 5 Hold per MarketBeat) with an average target near $319.97-$320. Separately, Jefferies raised its ADSK PT to $325 from $300 (+8.3%, under threshold) same day ahead of earnings. Stock closed +1.90% to $264.42 (Nov 13, 2-source: fiscal.ai + Perplexity Finance exact match). นัยพอร์ต: ADSK เป็น OPEN position (2.4sh, weight ~6.1%) ที่ยังอยู่ใน pre-committed HOLD-WATCH time-box (gate: Q3 FY27 print Nov 24, hard deadline 2026-12-05) — Street PT ที่สูงขึ้นต่อเนื่อง (เฉลี่ยตอนนี้ ~$320) vs internal Blended FV $221.79 ยิ่งขยาย Re-Analysis Trigger #5 (Street PT divergence) ที่ fire อยู่แล้ว ไม่มี Bear Flip/Thesis Invalidation ใหม่จากข่าวนี้ ไม่มี action ก่อนถึง earnings gate.",
    "impact": "POSITIVE",
    "tickers": [
      "ADSK"
    ],
    "url": "https://www.marketbeat.com/instant-alerts/analyst-autodesk-nasdaq-adsk-upgraded-to-buy-at-loop-capital-2026-11-13/"
  },
  {
    "date": "2026-11-13",
    "category": "ANALYST",
    "headline": "🔴 NVDA Bernstein slashes PT 50% to $200 from $400, moves to Market-Perform amid CEO-transition chaos",
    "summary": "Bernstein cut its NVDA price target to $200 from $400 (-50%, far exceeds the >15% HIGH-IMPACT threshold) and downgraded to Market-Perform on 2026-11-13, as the fallout from Jensen Huang's resignation (confirmed 11-12) continued — Reuters reported a second Nvidia employee relationship involving Huang, and interim CEO Colette Kress faces her first test at the Q3 earnings report now confirmed for Tuesday Nov 17 (2pm PT call); the release did not reaffirm prior guidance. NVDA fell a further -2.27% to ~$162 intraday Nov 13, part of a broader chip-sector giveback this session (AMD -8.75%, DELL -7.18% on an unrelated Shanghai-datacenter H800-chip report, PHLX Semiconductor Index -3.43%) that unwound most of the post-resignation relief bounce. Huang is now scheduled to testify in a closed-door Congressional hearing Dec 1. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — เป็นสัญญาณว่า sentiment risk ของทั้ง AI-infra/semis complex ยังสูงต่อเนื่องแม้ resignation จะ realized แล้ว ไม่กระทบ OPEN positions โดยตรง แต่ Nov 17 earnings เป็น catalyst ต่อไปที่ต้องติดตาม.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://finance.yahoo.com/markets/stocks/articles/nvidia-stocks-fall-2-27-172108730.html"
  },
  {
    "date": "2026-11-12",
    "category": "GOVERNANCE",
    "headline": "🔴🔴🔴 NVDA Jensen Huang RESIGNS as Nvidia President/CEO/Board member effective immediately; Colette Kress named interim CEO; stock closes -4.3%",
    "summary": "Confirmed via SEC 8-K filed 2026-11-12 (Item 5.02) and NVIDIA's official newsroom press release (2-source official, nvidianews.nvidia.com + globenewswire.com): Nvidia's Board of Directors accepted Jensen Huang's resignation as President, CEO, and Board member, effective immediately, on 2026-11-11. CFO Colette M. Kress was appointed Interim CEO (continuing as CFO) while the Board searches for a permanent successor (internal and external candidates); Harvey C. Jones (former Synopsys CEO, Nvidia director since 1993) was named the company's first-ever independent Board Chair. This is the realized outcome of the escalation chain reported 11-08 (board opens investigation) → 11-10 (outside counsel + House summons) → 11-11 (WSJ: board preparing to oust) — now an actual, confirmed management change, not speculation. NVDA opened down as much as -14% intraday on the news before closing -4.3% (CNBC), as analysts pointed to the company's continuing chip sales and industry lead cushioning the move; shares had already fallen ~27% from October's record high on AI-valuation worries even before this resignation. The broader market fell alongside NVDA (S&P 500 -0.35% to 7,592.40, Nasdaq -0.39%), with NVDA cited as the principal single-stock drag this session. A securities class-action investigation (Hagens Berman) was also announced same-day referencing the resignation. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง — เป็น confirmed key-person/governance risk ที่ realized เต็มรูปแบบแล้ว (ไม่ใช่แค่ข่าวลือ/การสอบสวนอีกต่อไป) ไม่กระทบ OPEN positions โดยตรงแต่สะท้อน sentiment risk ของทั้ง AI-infra complex ที่ยังสูง.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
  },
  {
    "date": "2026-11-11",
    "category": "GOVERNANCE",
    "headline": "🔴🔴🔴 NVDA WSJ: Nvidia board preparing to OUST CEO Jensen Huang over two extramarital affairs incl. suspected Chinese spy; shares -8% after-hours",
    "summary": "Major escalation reported after-hours 2026-11-11: The Wall Street Journal reported Nvidia's board is preparing to remove founder/CEO Jensen Huang after learning of two extramarital affairs, including the previously-reported relationship with a woman U.S. intelligence believes was gathering information for Beijing. This moves the story from 'board opens investigation' (11-08) and 'retains outside counsel + House summons' (11-10) to the board actively considering CEO removal — the most severe escalation yet. NVDA shares, which had risen +2.87-3.91% during Wednesday's regular session (173.73, on CoreWeave-earnings-driven AI-trade relief) reportedly fell as much as -8% in after-hours trading on the WSJ report. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง แต่เป็น key-person/governance risk ระดับสูงสุดต่อทั้ง AI-infra complex (ADSK/CRM/NOW ทางอ้อมถ้า sentiment สั่นคลอนต่อ) — จาก 'สอบสวน' เป็น 'เตรียมปลด' เป็น escalation ที่ชัดเจน ไม่ใช่แค่ follow-up ข่าวเดิม.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://www.globalbankingandfinance.com/nvidia-preparing-oust-ceo-jensen-huang-wsj-reports/"
  },
  {
    "date": "2026-11-11",
    "category": "CLINICAL",
    "headline": "🟢🟢 REGN Regeneron's CIDEBsiRNA trial (highlighted at AASLD) normalizes liver fat up to 80% in MASLD patients; stock +4.73% to $959.41",
    "summary": "First-in-human Phase 1/2 results (announced 2026-11-08, highlighted 2026-11-11 at the AASLD Liver Meeting, published simultaneously in NEJM) showed a single dose of CIDEBsiRNA — Regeneron's first-in-class, liver-targeted siRNA developed with Alnylam, mimicking protective CIDEB gene mutations discovered by the Regeneron Genetics Center — produced dose-dependent liver fat reductions of 58-80% at week 36 (vs 2.9% for placebo), normalized liver fat in 62% of recipients, and improved ALT/AST liver-injury markers, with effects sustained through 36 weeks supporting potential twice-yearly dosing. Phase 2a/2b/Phase 3 trials are now recruiting. REGN shares jumped +4.73% to $959.41 (Nov 11 close, 3-source convergence: fiscal.ai + financialcontent.com + barchart realtime, all $959.41) on the data, a single-day move clearing the >4% HIGH-IMPACT threshold on real clinical-trial news. นัยพอร์ต: REGN เป็น OPEN position (0.42sh, weight ~3.9%) — ไม่ใช่ Dupixent/approved-product news แต่เป็น early-stage pipeline optionality (MASH/MASLD, a large unmet-need market) ที่ยังไม่อยู่ใน DCF ปัจจุบัน (fvVerifiedDate 2026-10-31, Blended FV $994.20) — MOS แคบลงเหลือ +3.50% จากราคาที่วิ่งขึ้น ไม่มี Bear Flip/Thesis Invalidation fired จากเรื่องนี้ ยังเป็น early-phase data ไม่ confirm monetization timeline.",
    "impact": "POSITIVE",
    "tickers": [
      "REGN"
    ],
    "url": "https://investor.regeneron.com/news-releases/news-release-details/cideb-sirna-normalizes-liver-fat-and-improves-liver-injury"
  },
  {
    "date": "2026-11-10",
    "category": "GOVERNANCE",
    "headline": "🔴🔴 NVDA Nvidia retains former federal prosecutor + Wachtell Lipton to formally investigate CEO Jensen Huang; three House committees summon Huang to closed-door hearing",
    "summary": "Escalation of the 2026-11-08 governance event: Nvidia's independent board members announced 2026-11-10 they have retained former acting U.S. Attorney (SDNY) Joon H. Kim and his firm Wachtell, Lipton, Rosen & Katz to conduct a formal, independent investigation into CEO Jensen Huang's admitted affair with a woman (Alice Huang, a Megaspeed executive) whom U.S. intelligence agencies believe was passing information to Beijing. Separately, three U.S. House committees summoned Huang to a closed-door session next week to answer questions about the allegations and Nvidia's chip sales to Chinese customers (including Megaspeed, reportedly under a separate Commerce Department probe). NVDA stock fell a further -5.54% to -6% intraday on 2026-11-10 (on top of Monday's -4.27%), erasing nearly $500B of market value in two days; shares have now fallen ~31% since the Oct 6 record high. President Trump publicly defended Huang (\"had absolutely no idea... I really believe him\") and said the FBI is also involved. Nvidia's board maintains it has \"no reason to believe\" national security or company secrets were compromised and continues to express confidence in Huang. นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง แต่เป็นการยกระดับที่มีนัยสำคัญมาก (จ้างทนาย/อัยการสอบสวนทางการ + ถูกเรียกไปสภา) จากที่เคยเป็นแค่ \"board opens investigation\" เมื่อ 11-08 — risk ต่อ sentiment ของทั้ง AI-infra/semis complex (ADSK/CRM/NOW ทางอ้อมถ้า AI-capex sentiment สั่นคลอนต่อ) ยังไม่มี Bear Flip/Thesis Invalidation fired บน OPEN position ใดๆ จากเรื่องนี้.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://www.cnbc.com/2026/11/10/nvidia-wachtell-lipton-huang-affair.html"
  },
  {
    "date": "2026-11-09",
    "category": "TECH",
    "headline": "🟢 ADBE Adobe announces multi-year AI strategic alliance with Disney, named Official AI Innovation Partner",
    "summary": "Announced 2026-11-09 at Adobe MAX (Miami Beach). Adobe becomes Disney's \"Official AI Innovation Partner\" under a multi-year deal giving Disney teams early access to Firefly, Firefly Foundry, Premiere and Photoshop plus dedicated Adobe engineering/research resources, covering Walt Disney Imagineering, Walt Disney Studios' StudioLAB and ESPN Edge. In exchange Adobe gets marketing activations and presence across five Disney units (Walt Disney World, Disneyland, Disney Cruise Line, ESPN Edge, StudioLAB). No financial terms, contract length, or exclusivity disclosed. นัยพอร์ต: ADBE เป็น OPEN position ใหญ่สุดในพอร์ต (4sh, weight ~9.2%) — positive reference-customer/moat-reinforcing catalyst for the Wide Moat Creative Software thesis (similar precedent to the 2026-10-16 NVIDIA partnership), but deal has no disclosed financial terms so no FV impact modeled. Same day: a Citi Sell rating (already logged 11-04) continues to weigh; stock -2.90% to $237.70 on the day, in line with the broader market pullback, not a reaction to the Disney news specifically. Does not change Bear Flip/Thesis Invalidation status.",
    "impact": "POSITIVE",
    "tickers": [
      "ADBE"
    ],
    "url": "https://news.adobe.com/news/2026/11/adobe-and-the-walt-disney-company-alliance"
  },
  {
    "date": "2026-11-08",
    "category": "GOVERNANCE",
    "headline": "🔴 NVDA Nvidia board opens investigation into CEO Jensen Huang over reported relationship with suspected Chinese intelligence target",
    "summary": "Nvidia's board announced 2026-11-08 (Sunday) it is opening an independent investigation, overseen by a committee of independent directors with outside counsel, after reports (NYT) that Huang had been intimate with a business executive whom U.S. intelligence determined was gathering information for Beijing. Huang sent an internal apology email acknowledging the affair and said he was unfaithful to his wife. The board said it has \"no reason to believe\" national security or Nvidia secrets were compromised but will examine all available information; it reiterated confidence in Huang and his leadership team. NVDA fell further Monday 11-09 amid a broader chip-sector pullback (Reuters/Swingfolio cite the stock near $178.67, -4.27%, though the move is mixed with a late-week AI-capex-rout narrative, not cleanly attributable to this story alone). นัยพอร์ต: NVDA เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position โดยตรง แต่เป็น governance/key-person risk event ระดับสูงสุดของ AI-infra complex ที่อาจกระทบ sentiment ของทั้ง sector (รวม ADSK/CRM/NOW ทางอ้อมถ้า AI-capex sentiment สั่นคลอนต่อ).",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://apnews.com/article/nvidia-jensen-huang-investigation-chinese-spy-68839e7ca6ba2b121529f7e475e501d6"
  },
  {
    "date": "2026-11-07",
    "category": "EARNINGS",
    "headline": "🟡 BRK.B Berkshire Hathaway Q3 2026 net earnings fall to $22.1B (from $30.8B YoY); operating earnings also down",
    "summary": "Berkshire Hathaway reported Q3 2026 results 2026-11-07 (press release)/11-09 (per MarketBeat earnings-date record): net earnings attributable to shareholders $22.112B vs $30.796B in Q3 2025 (operating earnings $12.705B vs $13.485B YoY), driven mainly by smaller investment gains ($9.407B vs $17.311B YoY) rather than a core operating deterioration. No specific consensus EPS figure corroborated across sources within the search-attempt cap, so beat/miss magnitude is not confirmed — flagged for context only. นัยพอร์ต: BRK.B เป็น Big 10 watchlist เท่านั้น ไม่มี OPEN position — ไม่กระทบ portfolio โดยตรง.",
    "impact": "NEUTRAL",
    "tickers": [
      "BRK.B"
    ],
    "url": "https://berkshirehathaway.com/news/nov0726.pdf"
  },
  {
    "date": "2026-11-05",
    "category": "MACRO",
    "headline": "🔴🔴 S&P 500 -4.36% in worst day since April 2025 as AI-capex selloff erases the election rally; Nasdaq -5.52% into correction, NVDA -9.26%, VIX jumps to 28.18",
    "summary": "The S&P 500 fell 334.89 points (-4.36%) to 7,353.73 on 2026-11-05, its worst day since April 2025, a day after its best session in about 18 months. The Dow lost 1,833.06 points (-3.44%) to 51,523.06 and the Nasdaq Composite lost 1,421.52 points (-5.52%) to 24,315.00, entering correction territory. Investors sold AI-linked stocks on fears that Democratic midterm wins could bring data-center moratoriums and slow the AI buildout, alongside bubble concerns and borrowing costs for data-center construction. That reverses the 11-04 read, when a slower buildout was treated as good for hyperscaler margins. Nvidia fell 9.26% and was the heaviest drag on the index; the Magnificent Seven lost more than $1 trillion in market value and XLK fell 8.04% (CNBC). AMD fell 14%. VIX gained 11.57 points to 28.18, its biggest point gain since April 2025. The 10-year Treasury yield eased to 4.83% from 4.90%. นัยพอร์ต: พอร์ตลงเพียง -0.40% เพราะถือเงินสด 73% (alpha +4.49% ส่วนใหญ่มาจากเงินสด) ไม่มี OPEN position ถูก stop · VIX อยู่ใน TC band และ Crash Playbook Tier 2 (25-30) → ตาม Atlas regime TC 2026-11-03 ยังห้ามเปิด position ใหม่.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA",
      "MSFT",
      "META",
      "AMZN",
      "GOOGL",
      "JPM"
    ],
    "url": "https://finance.yahoo.com/markets/stocks/articles/ai-data-center-concerns-trigger-205202808.html"
  },
  {
    "date": "2026-11-05",
    "category": "TECH",
    "headline": "🟠 NOW ServiceNow -5.93% to $102.36 in software selling; new layoffs reported, stop distance narrows to 10%",
    "summary": "ServiceNow fell 5.93% to $102.36 on 2026-11-05 (low $101.80) during the market-wide rout. MarketBeat cites slower backlog growth flagged on the Q3 call, costs rising faster than AI adoption, and software fears that AI labs could build competing applications. Salesforce Ben reports further layoffs after Q3: the number is unconfirmed and partly based on Reddit posts, while the company says only that it is making \"necessary changes to how we are structured\". นัยพอร์ต: NOW เป็น OPEN position (1sh, weight ~1%) · MOS กว้างขึ้นเป็น +7.11% จากราคาที่ลง (FV $110.20 ไม่เปลี่ยน) · ระยะถึง stop $93 เหลือ 10.06% แคบสุดในพอร์ต · layoffs ไม่อยู่ในรายการ Thesis Invalidation · ยังคงต้องทำ full pipeline ภายใน 2026-11-14.",
    "impact": "NEGATIVE",
    "tickers": [
      "NOW"
    ],
    "url": "https://www.marketbeat.com/instant-alerts/price-servicenow-nyse-now-shares-down-6-should-you-sell-2026-11-05/"
  },
  {
    "date": "2026-11-05",
    "category": "TECH",
    "headline": "🔴 TSLA Tesla -10.77% as Democratic sweep clouds SpaceX merger prospects and AI build-out",
    "summary": "Tesla fell 10.77% to $343.69 on 2026-11-05 after a 3.3% drop the previous day, with SpaceX also sliding below its $135 IPO price per some reports. Coverage ties the move to concern that Democratic gains could bring tougher scrutiny of Musk companies and slow data-center buildouts; analyst Dan Ives said a SpaceX/Tesla merger now faces a much tougher regulatory path to a 2027 deal. นัยพอร์ต: TSLA อยู่ใน Big 10 watchlist เท่านั้น ไม่กระทบ 5 positions โดยตรง.",
    "impact": "NEGATIVE",
    "tickers": [
      "TSLA"
    ],
    "url": "https://www.bloomberg.com/news/articles/2026-11-05/tesla-shares-tumble-again-in-deepening-post-election-slump"
  },
  {
    "date": "2026-11-04",
    "category": "ANALYST",
    "headline": "🟠 ADBE Citi downgrades Adobe to Sell, cuts PT $250→$207 (-17.2%) on FY27 estimate risk",
    "summary": "Citi analyst Tyler Radke cut Adobe to Sell from Neutral on 2026-11-04 with a $207 price target, down from $250. Citi sees downside to FY27 growth estimates tied to changes in the Creative business under incoming CEO Anil Chakravarthy (starts 12-01) and rising AI and small-business competition, and lowered net new ARR estimates by $470M for FY27 and $500M for FY28. Shares rose on the day of the downgrade; the next catalyst is the FQ4 report on 12-09 with FY27 guidance. นัยพอร์ต: ADBE เป็น OPEN position ใหญ่สุด (4sh, weight ~9.5%) · Street median $260 ต่ำกว่า Blended FV $369 ถึง -29.5% → Re-Analysis Trigger #5 fires · แนะนำ Emma lightweight re-verify ก่อน 12-09 · ยังไม่ fire Bear Flip หรือ Thesis Invalidation และยังไม่เสนอขาย.",
    "impact": "NEGATIVE",
    "tickers": [
      "ADBE"
    ],
    "url": "https://www.tipranks.com/news/the-fly/citi-downgrades-adobe-to-sell-on-2027-estimate-risk-thefly-news"
  },
  {
    "date": "2026-11-04",
    "category": "MACRO",
    "headline": "🟢🟢 Historic midterm-election rally — S&P +1.58%, Dow +3.03% (best post-midterm day since 1982); AMZN/MSFT surge +6-7% to record highs on AI-capex-slowdown read",
    "summary": "Democrats won majorities in both the House and Senate in the 2026 US midterm elections, and markets staged their best single session in roughly 18 months on 2026-11-04: the S&P 500 rose 119.70 points (+1.58-1.6%) to 7,688.62 (5-source convergence: Yahoo Finance, Quartz, TipRanks, The New York Times, WTTW — all independently report the same close), the Dow Jones Industrial Average surged 1,569.40 points (+3.03%) to 53,356.12 — its best day since April 2025 and its largest post-midterm single-day move since 1982 per CFRA Research data cited by CNN/CNBC — and the Nasdaq Composite gained 1.44% to 25,736.51, its biggest post-midterm one-day gain since 2018. Mega-cap cloud/hyperscaler names led: Amazon (AMZN) shares jumped roughly 6-7% (some intraday prints as high as +8.3%) and Microsoft (MSFT) rose roughly 6-7% to a fresh record high above $557, with Amazon and Microsoft adding a combined ~$445B in market value in a single morning per Crypto Briefing; Alphabet (GOOGL) rose a more modest ~3.1-3.2%. The rally's stated rationale (Bloomberg, citing Dakota Wealth Management's Robert Pavlik; Benzinga, citing analyst Dan Ives) is that a Democratic Congress could create political headwinds for further AI data-center buildout, and investors are betting that a slower capex pace would actually improve near-term margins and cash flow for companies like Amazon, Microsoft, Meta and Alphabet that have recently turned cash-flow-negative from heavy AI infrastructure spending (Alphabet reported FCF of -$9B last week, missing the +$2.7B consensus). Voters separately approved roughly 40 state/local ballot measures aimed at blocking or limiting AI data-center infrastructure projects (NYT). Nvidia (NVDA) rose a smaller +2.3% (under the >15%/>4% HIGH-IMPACT idiosyncratic-move threshold on its own, but part of the same broad rally). นัยพอร์ต: ทั้ง AMZN และ MSFT เป็น Big 10 fixed watchlist เท่านั้น (ไม่มี OPEN position) — ไม่กระทบ 5 positions ของพอร์ตโดยตรง แต่เป็น macro event สำคัญที่ Atlas ควรนำไปใช้ประกอบการ re-call Macro Regime ครั้งถัดไป (ซึ่งค้างมา 41 วันแล้ว) โดยเฉพาะมุมมองต่อ VIX/Fed stance ภายใต้ Congress แบบ divided/Democratic-controlled. ADSK (OPEN position) เองก็มี +7.04% day การเคลื่อนไหวครั้งนี้ แต่ประเมินว่าเป็นการไหลตามตลาด tech ที่ rally แรงวันนี้ (enterprise design software ไม่ใช่ตัวหลักของธีม AI-capex-slowdown) ไม่ใช่ catalyst เฉพาะตัว — ไม่เข้าเกณฑ์ HIGH-IMPACT แยก (เหมือน precedent 2026-10-07) ดู dataIntegrityLog ของ portfolio.js สำหรับรายละเอียด MOS impact.",
    "impact": "MIXED",
    "tickers": [
      "AMZN",
      "MSFT",
      "GOOGL"
    ],
    "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212456789.html"
  },
  {
    "date": "2026-11-03",
    "category": "M&A",
    "headline": "🟢 CRM Salesforce signs definitive agreement to acquire Cresta (voice-AI), ~$2.7B per unconfirmed reporting",
    "summary": "Salesforce announced on 2026-11-03 it has signed a definitive agreement to acquire Cresta, a voice-first operating system for customer experience whose voice agents resolve complex customer calls end-to-end for brands including Marriott, Comcast and Alaska Airlines. Salesforce did not disclose financial terms; The Information reported the price at approximately $2.7B (unverified by other outlets). The deal is expected to close in Q1 of Salesforce's fiscal year 2028, subject to customary closing conditions and regulatory approval. Cresta will be combined with Salesforce's Service Cloud to link voice conversations, customer history and outcomes on one platform. This is CRM's 10th acquisition agreement of 2026, following Braze (~$5.66B, announced 10-20), Listen Labs ($2B), Fin/Intercom ($3.6B, closed 09-10), and Rune Technologies (announced late October) — continuing a rapid AI-agent-focused shopping spree. CRM shares fell -1.76% to $222.20 on the day. นัยพอร์ต: CRM เป็น OPEN position (3sh, weight ~6.4%) — M&A event บน OPEN position เข้าเกณฑ์ HIGH-IMPACT ตามนิยาม (ไม่ใช่ earnings/8-K แต่เป็น M&A บน ticker ที่ถือ) — deal เล็กเกินกว่าจะกระทบ Blended FV $345.77 อย่างมีนัยสำคัญ (ไม่มีการเปลี่ยน FY27 guidance) สอดคล้องกับการประเมิน Braze/Listen Labs/Fin ก่อนหน้า ไม่มี FV change ตอนนี้.",
    "impact": "NEUTRAL",
    "tickers": [
      "CRM"
    ],
    "url": "https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-cresta"
  },
  {
    "date": "2026-11-02",
    "category": "ANALYST",
    "headline": "🟠 REGN Regeneron — multiple analysts raise price targets >15% post-Q3 beat (Leerink +19.4%, Truist +25.9%, Cantor +23.3%, Canaccord +27.4%)",
    "summary": "Following Regeneron's Q3 2026 earnings beat (EPS $20.07 vs ~$16.1-16.4 est, reported 10-30), a wave of analysts raised price targets sharply on 2026-11-02: Leerink Partners $835→$997 (+19.4%), Truist Securities $780→$982 (+25.9%), Cantor Fitzgerald $795→$980 (+23.3%), Canaccord Genuity $922→$1175 (+27.4%) — all exceeding the >15% HIGH-IMPACT threshold individually. Other firms also raised targets below the threshold: BMO $920→$1050 (+14.1%), Guggenheim $1030→$1100 (+6.8%), Wells Fargo to $925, Evercore ISI to $1075. The Street consensus PT range is now roughly $925-1175, well above REGN's internal Blended FV of $994.20. นัยพอร์ต: REGN เป็น OPEN position (0.42sh, weight ~3.9%) — Street PT ขยับขึ้นเร็วกว่า internal FV ทำให้ MOS บีบแคบลงต่อเนื่อง (+3.31%→+2.27% วันถัดมา) แม้ราคายังไม่ทะลุ FV — ยืนยัน recommendation เดิมที่ให้ ESCALATE TO FULL PIPELINE โดยเร็ว เพื่อ re-verify ว่า FV $994.20 ยัง conservative เกินไปหรือไม่เมื่อเทียบกับมุมมอง Street ที่ปรับขึ้นเร็ว.",
    "impact": "POSITIVE",
    "tickers": [
      "REGN"
    ],
    "url": "https://www.marketscreener.com/quote/stock/REGENERON-PHARMACEUTICALS-10649/consensus/"
  },
  {
    "date": "2026-11-02",
    "category": "EARNINGS",
    "headline": "🟡 AAPL Apple Q4 FY2026 beats EPS/revenue but weak Dec-quarter margin & services guide — shares fall on the call",
    "summary": "Apple reported fiscal Q4 2026 results after the close on 2026-11-02 (John Ternus's first earnings call as CEO, succeeding Tim Cook Sept 1): EPS $2.10 beat the $1.99 consensus by $0.11; revenue $114.48B beat the $113.39-113.40B consensus (+12% YoY), a fiscal-year revenue and EPS record. iPhone revenue $57.58B beat ($56.54B est, +17% YoY) and Mac revenue $10.79B beat ($9.61B est, +24% YoY), but iPad revenue $6.23B missed ($6.70B est, -10%+ YoY, the worst-performing category) and Wearables/Home/Accessories $31.57B roughly in-line. Gross margin was 47.9% (beat 47.5% est, boosted ~1pt by tariff refunds) but down sharply from 50.1% the prior quarter on rising memory-chip costs. Shares were little-changed in initial after-hours trading but fell as much as -4% during the earnings call after management guided December-quarter gross margin to 45-46% (below the 46.3% estimate, citing continued memory inflation) and services revenue growth of only 8-9% (well below the 10.7% Street estimate, citing FX/licensing/mobile-gaming/App Store headwinds) — even as the company guided total December-quarter revenue growth of 7-10%, above the 6.1% consensus, calling it on track to be Apple's best quarter ever. นัยพอร์ต: AAPL อยู่ใน Big 10 fixed watchlist เท่านั้น (ไม่มี OPEN position) — ไม่กระทบ 5 positions ของพอร์ตโดยตรง แต่เป็น earnings event ที่ beat ทั้ง EPS และ revenue ตามเกณฑ์ HIGH-IMPACT (earnings beat/miss) พร้อมปฏิกิริยาราคาระหว่าง call ที่ชัดเจนจาก margin/services guide ที่อ่อนกว่าคาด.",
    "impact": "MIXED",
    "tickers": [
      "AAPL"
    ],
    "url": "https://www.cnbc.com/2026/11/02/apple-aapl-q4-2026-earnings-live-updates.html"
  },
  {
    "date": "2026-11-02",
    "category": "ANALYST",
    "headline": "🔴 NVDA Nvidia — Melius Research slashes price target $420→$315 (-25%), still rates Buy",
    "summary": "On 2026-11-02, Melius Research analyst Ben Reitzes cut his NVDA price target to $315 from $420 (-25%, exceeding the >15% HIGH-IMPACT PT-change threshold) while maintaining a Buy rating. The cut lands amid a broader pullback in the stock (NVDA trading around $204-208, well off its 52-week high of $243.37) and comes alongside continued Street debate over AI-infrastructure capex sustainability and circular financing arrangements across the sector (e.g. chipmakers funding customers' equity raises, as seen in the recent Meta deal). The Street consensus target remains $319-321 (55 analysts), with a high of $515 and a low of $210 — Melius's new target sits near the low end of the range. นัยพอร์ต: NVDA อยู่ใน Big 10 fixed watchlist เท่านั้น (ไม่มี OPEN position) — ไม่กระทบ 5 positions ของพอร์ตโดยตรง แต่ PT change -25% เกินเกณฑ์ >15% HIGH-IMPACT บน Big 10 name ที่เป็น AI-capex bellwether สำคัญต่อ macro context ของพอร์ตโดยรวม.",
    "impact": "NEGATIVE",
    "tickers": [
      "NVDA"
    ],
    "url": "https://www.marketbeat.com/stocks/NASDAQ/NVDA/forecast/"
  }
];
