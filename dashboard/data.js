// dashboard/data.js — Leo อัปเดตไฟล์นี้หลังทุก analysis
// DO NOT edit manually — managed by Leo agent
// WP-T2 (2026-12-03): fullContent ของแต่ละรายงานถูกย้ายไป dashboard/reports/<TICKER>.js แล้ว
// โหลดแบบ dynamic <script> ตอนกดเปิดรายงาน (ดู loadFullReport() ใน index.html) — ห้ามเพิ่ม fullContent กลับเข้าไฟล์นี้
// WP6 (2026-12-05): ห้ามพิมพ์ LAST_UPDATED มือแล้ว — รัน `node scripts/sync_last_updated.js`
// (คำนวณจาก max(REPORTS[].date) อัตโนมัติ) หลังเพิ่ม/แก้ REPORTS แทน

const LAST_UPDATED = "2026-12-01";

const REPORTS = [
  {
    "ticker": "LKQ",
    "company": "LKQ Corporation",
    "date": "2026-09-08",
    "version": "v1 (Full pipeline, escalated from 2026-09-07 learning-queue lightweight; Morgan QA CONDITIONAL PASS 7.5/10 - cleared)",
    "sector": "Consumer Discretionary / Auto Aftermarket - Recycled & Alternative Collision Parts + European Mechanical Parts Distribution",
    "bucket": "VALUE",
    "price": 25.54,
    "recommendation": "HOLD / WATCH - negative bias - NO DEPLOY",
    "blendedFV": 32.13,
    "esgAdjFV": 30.78,
    "mos": "+20.5% (headline) / ~+1% Bear assumption-corrected",
    "mosPct": 20.5,
    "mosPctEsgAdj": 4.4,
    "conviction": 6.33,
    "convictionEmma": 6.5,
    "convictionQuinn": 5.5,
    "convictionBear": 7,
    "convictionAvg": 6.33,
    "targetBull": 59.68,
    "targetBase": 37.5,
    "stopLoss": 20.5,
    "pwEV": 35.78,
    "pwEvBear": 17.5,
    "beta": 0.84,
    "sharpe1Y": 0.3,
    "forwardSharpe": 0.3,
    "maxDrawdown": "-43.0% (52W high $37.13 -> low $21.17)",
    "kelly": "Point-estimate MOS +20.5% but return distribution left-skewed (goodwill impairment binary + ERP slippage + dividend-cut tail + 3.6x leverage amplifies loss). Reward/Risk ~1.27 < 2:1 required for a levered turnaround. Quinn/Bear: size conservatively vs point-estimate MOS -> disciplined output = WATCH, no deploy.",
    "moat": "NARROW leaning VERY-NARROW (Emma: Narrow / Bear: None-to-Very-Narrow). Primary source = scale cost advantage: largest NA salvage procurement + dismantling + logistics-density network, vertical integration into salvage/recycling that GPC/AAP lack structurally. BUT narrowing (AI auction-pricing erodes informational edge -200-300bps salvage GM), deployed in a structurally SHRINKING market (repairable claims -9.7% 2025), and is share-defense not pricing power (Emma concedes). Reported ROIC 6.4% ~ WACC; through-cycle above-WACC only at FY2022-23 COVID peak. Durability < 10 years.",
    "esgRating": "Medium",
    "esgScore": 5.2,
    "macroRegime": "RISK-ON (fragile - Fed dissent, FOMC 2026-09-16 ~56% hike priced)",
    "morganQA": "CONDITIONAL PASS (Data Quality 7.5/10, 0 HIGH / 2 MEDIUM / 2 LOW - all cleared post-revision). Reject-type: SANITY_FAIL (cross-file Blended FV mismatch - interim $30.78 vs final $32.13, both fail conviction gate so recommendation unchanged; cleared) + FORMAT (missing structured competitor/segment fields; cleared). Price $25.54 = 2026-09-04 close (Mon 09-07 Labor Day, no US trading) - Morgan independent cross-check $24.73 (09-02) / ~$24.88 spot -> delta 2.6% <= 5% PASS. Market cap 253.4M x $25.54 = $6,472M ~ $6.46B PASS. Blended FV 40/30/30 canonical (report caught + rejected stale base-prompt 40/35/25). Reconciliation table present (Emma/Quinn gap 1.4% aligned; Bear gap >50% documented: normalized margin -75 to -175bps + WACC +50bps + no terminal multiple re-rating). SBC 0.26% << 10% -> DCF Cash-Flow Consistency trigger N/A.",
    "sp500Reference": 7718.6,
    "sp500ReferenceNote": "7,718.60 (2026-09-04 close - CNBC + TheStreet, 2 sources per Single Source of Truth Rule; via agent_notes/atlas/2026-09-08_LKQ_data.md section F)",
    "revenueGrowthYoY": 1.3,
    "revenueGrowthNote": "Revenue growth +1.25% TTM / flat 5 years ($12.79B FY22 -> $13.69B TTM) -> VALUE bucket (< 20% Growth threshold). Framework: 2-stage NOPAT-based FCFF DCF + EV/EBITDA relative valuation. Core question the whole thesis pivots on: operating margin fell 11.27% (FY22) -> 7.23% (TTM), 4 straight years -> normalized 8.5% (Emma: ~70% temporary - COVID-peak unwind + Germany ERP) vs 7.5% (Bear: structural - repairable claims -9.7%, total-loss frequency 23.1% record, appraisals <$2,000 collapsed 41.5%->25.5%, ADAS calibration 28.3%). NA organic inflected +0.5% Q2'26 (first since 2023) but n=1.",
    "entryZone": "$19-22 - ONLY when >=2 Bull Flip Triggers fire (NOT a price-only trigger). At current $25.54 forward 3yr return to Blended FV $32.13 = ~+7.95% price CAGR + 4.7% div = ~12.7% total annual (Sharpe 0.21-0.39, weak; Reward/Risk 1.27). If Bear right (Blended ~$26) -> ~+5% total annual = loses to S&P 500. NOT added to buy_list.md (per Bear objection - a narrow entry zone implies green-light on pullback without thesis confirmation). Tracked as WATCH item in decisions.md against Bull Flip Triggers.",
    "positionSize": "N/A - NO DEPLOY. Value single-gate FAIL: MOS +20.5% PASSES (>=15%) but Conviction 6.33 FAILS (< 7.0 Value gate) - Emma 6.5 / Quinn 5.5 / Bear 7.0 (in bear thesis). MOS is fragile: falls to ~+1% if normalized margin -75bps (7.5%) AND WACC +50bps (8.75%), both of which Bear challenges with verified evidence. Regime RISK-ON + Force Deploy ACTIVE + cash 65.58% > floor - but LKQ fails conviction gate -> IPS Deployment Rule #4 (hold cash, do not force a name that fails the gate). Same single-gate-FAIL pattern as APTV / TOST / GCT.",
    "keyThesis": "Levered deep-value auto-recycler at book value / EV-EBITDA 7.6x (bottom of 5Y range, -32% vs GPC/DORM), safe 4.7% dividend (38-49% of FCF). Bull: operating margin decline ~70% temporary (COVID-peak scrap/PGM unwind + self-inflicted Germany ERP botch, recovery ~YE2026) -> normalized 8.5% -> FV $37-41. Bear: margin decline is STRUCTURAL - ADAS makes cars crash less and total-loss more often, so LKQ repairable-claims market is permanently shrinking; alt-parts share gains are margin-DILUTIVE (won on price into a shrinking pie); WACC 8.0% too low for a 75%-TV levered bond-proxy into a Fed hike -> FV $18-29. FV pivots entirely on one unanswered question (normalized op margin 8.5% vs 6.75%) and NA organic inflection is n=1. Team unanimous HOLD/WATCH: wait 2 clean quarters (gross margin >=38.5% + NA organic positive), not 1 quarter of hope.",
    "topRisk": "Structural margin impairment (Bear structural FV $18, -30%): repairable claim volume -9.7% in 2025 with no gross-margin inflection through the 4-year decline (40.8% -> 38.3%); AI salvage-pricing compresses the core cost advantage -200-300bps; alt-parts push >40% utilization is share-defense on price, not pricing power. Amplifiers: Net Debt/EBITDA 3.6x + FCF cut to $625-775M = slow deleveraging; Goodwill $5,369M (Europe ~$2.1B) vs tangible equity ~$38M -> Bear sees 35-45% Europe impairment probability in 18 months + a Moody's Baa3->Ba1 review (refi +75-150bps); dividend coverage tightening; TV = 75-76% of EV so a +75bps WACC judgment flips the verdict. Levered bond-proxy (4.7% yield vs ~5% risk-free) into FOMC 2026-09-16 = negative carry for 5+ months to the real catalyst (FY print ~late Feb 2027).",
    "reportFile": "reports/LKQ_2026-09-08.md",
    "businessSummary": {
      "oneLiner": "ผู้รีไซเคิลรถซากและจัดจำหน่ายอะไหล่ทดแทนรายใหญ่สุดในอเมริกาเหนือ + ผู้ค้าส่งอะไหล่ซ่อมบำรุงรายใหญ่ในยุโรป",
      "analogy": "เหมือนร้านมือสองยักษ์ของชิ้นส่วนรถยนต์ - ซื้อรถที่ประกันตีทิ้งมาถอดอะไหล่ขายต่อให้อู่ในราคาถูกกว่าของใหม่ 20-50%",
      "moneyFlow": [
        "รถชนหนักจนประกันตีเป็น total loss -> LKQ ประมูลซื้อซากมาจากลานประมูล",
        "ถอดชิ้นส่วนที่ยังใช้ได้ (กันชน ไฟหน้า เครื่องยนต์) + นำเข้าอะไหล่เทียบจากเอเชีย -> ขายให้อู่ซ่อมสีตัวถังทั่วสหรัฐฯ",
        "ยุโรป (46% ของรายได้): ค้าส่งอะไหล่กลไก (เบรก คลัตช์ กรอง) ให้อู่ทั่วไปใน ~20 ประเทศ",
        "กำไร = ส่วนต่างราคาซื้อซาก vs ราคาขายชิ้นส่วน (เครือข่ายลานใหญ่ = ประมูลได้เปรียบ) + ขายเศษเหล็ก/โลหะมีค่า"
      ],
      "whyDifferent": "เครือข่ายลานรับซากรถ + โรงถอด + โลจิสติกส์หนาแน่นที่สุดในอเมริกาเหนือ (cost advantage จาก scale) - vertical integration เข้า salvage/recycling ที่ GPC/AAP ไม่มี แต่ moat แคบลงจาก AI salvage-pricing + ADAS ที่ลดจำนวนการชน",
      "simpleRisk": "รถใหม่ปลอดภัยขึ้น (ADAS) ชนน้อยลง + ชนแล้วตีทิ้งมากขึ้น -> ตลาดอะไหล่ซ่อมที่ LKQ ขายกำลังหดตัวเชิงโครงสร้าง"
    },
    "thesisBullets": [
      {
        "title": "Margin decline ~70% temporary (Emma)",
        "why": "Op margin 11.3%->7.2% in 4yr: 2 bridges (peak-down -280bps permanent / trough-up +127bps recoverable) -> normalized 8.5% per Emma - Bear counters 7.5%"
      },
      {
        "title": "Germany ERP = self-inflicted transitory",
        "why": "Q2'26 -$140M rev / -$50M EBITDA; mgmt timeline back to ~100% run-rate by YE2026; Europe ex-ERP still double-digit EBITDA"
      },
      {
        "title": "NA re-inflected (n=1)",
        "why": "Q2'26 organic +0.5% first time since 2023 + alt-parts utilization >40% record - but Bear: share gain won on pricing = margin-dilutive"
      },
      {
        "title": "Deep discount + safe 4.7% yield",
        "why": "Trades at book value, EV/EBITDA 7.6x (bottom 5Y, -32% vs GPC/DORM); dividend payout 38-49% of FCF = safe"
      },
      {
        "title": "Conviction fails the gate",
        "why": "MOS +20.5% passes but conviction 6.33 < 7.0: FV band wide (Bull $55/Bear $16), TV 76% of EV, ROIC~WACC, mgmt execution damaged, Europe 46% rev + activist, MOS collapses to +1% if Bear right"
      }
    ],
    "bearRisks": [
      {
        "title": "Normalized margin 8.25-8.5% has never actually happened",
        "why": "Margin fell 4 straight years with no gross-margin-line inflection (40.8%->38.3%). 'Two independent bridges converge' = narrative fallacy (one author, one anchor = FY22 COVID peak)"
      },
      {
        "title": "Alt-parts share gain = margin-dilutive",
        "why": "Q2 call itself frames share gains as won via aggressive alt-parts pricing into a shrinking pie -> what Emma counts as accretive is actually dilutive"
      },
      {
        "title": "WACC 8.0-8.25% too low by 50-75bps",
        "why": "TV = 75-76% of EV = long-duration bond-proxy into a Fed hike at pre-hike Rf. Bear WACC 8.75% (beta 1.15, distress +0.75%, execution +0.50%)"
      },
      {
        "title": "Goodwill impairment tail",
        "why": "Goodwill $5,369M (Europe ~$2.1B) vs tangible equity ~$38M; Bear: ~35-45% of a Europe charge within 18 months + Moody's Baa3->Ba1 review. LKQ just impaired Specialty $52M FY2025 = precedent"
      },
      {
        "title": "Governance = causal mechanism of value destruction",
        "why": "2 activists (Penner serious), guidance cut twice in 6 months, ERP failure, decade-long unfinished Europe integration, Uni-Select value destruction, goodwill 83% of equity, leverage rising vs target"
      }
    ],
    "esgBreakdown": {
      "e": 6.5,
      "s": 5.5,
      "g": 3.5,
      "overall": 5.2
    },
    "esgBreakdownNote": "Medium Risk. E 6.5/10 - core business is a genuine circular-economy/sustainability thesis (rare in auto) but recycled parts = the shrinking segment + salvage-yard soil/groundwater/PFAS liabilities + EV transition = threat. S 5.5/10 - supply-chain labour, insurer-dependency (DRP parts spec) = policy single-point-of-failure. G 3.5/10 - Bear-reconciled DOWN from Emma 4: governance is the causal mechanism that took ROIC from 11%->6% (2x activist, 2 guidance cuts/6mo, ERP failure, decade-long unfinished integration, goodwill 83% equity, leverage vs target). ESG valuation impact ~-4% -> Blended FV $32.13 -> ESG-adj $30.78.",
    "customerConcentration": {
      "noSingleCustomerOver10pct": "No single customer >10% (10-K FY2025) - tens of thousands of body shops",
      "insurerDependency": "Depends on insurers allowing alternative-parts spec (State Farm/Progressive/GEICO/Allstate via DRP) - a regulatory/policy single-point-of-failure",
      "top2Combined": "N/A - fragmented distribution"
    },
    "geographyRevenue": {
      "unitedStates": "~50-52%",
      "europe": "~46% (Germany + UK largest) - EUR/GBP FX translation risk + German recession + activist divestiture push",
      "canada": "~5-7% (from Uni-Select 2023)",
      "other": "~1-2% (Asia = sourcing not sales)",
      "chinaExposure": "Low - Asia = parts sourcing (importing aftermarket parts) not a revenue market"
    },
    "revenueSegments": [
      {
        "name": "Europe",
        "pct": 46,
        "detail": "Mechanical parts wholesale ~20 countries; EBITDA margin FY25 ~9.25% -> H1'26 7.6% (ERP); activist pressure to divest"
      },
      {
        "name": "North America",
        "pct": 41,
        "detail": "Collision + recycled parts; EBITDA margin 14.4%; organic inflected +0.5% Q2'26; alt-parts utilization >40% record"
      },
      {
        "name": "Specialty",
        "pct": 13,
        "detail": "RV/truck/performance accessories; EBITDA margin 6.55%; secular downshift; $52M goodwill impairment FY2025"
      }
    ],
    "competitorData": [
      {
        "ticker": "LKQ",
        "company": "LKQ Corp",
        "revenueGrowth": 1.3,
        "operatingMargin": 7.2,
        "marketCap": 6460
      },
      {
        "ticker": "GPC",
        "company": "Genuine Parts",
        "revenueGrowth": 5.5,
        "operatingMargin": 7,
        "marketCap": "N/A"
      },
      {
        "ticker": "DORM",
        "company": "Dorman Products",
        "revenueGrowth": 5,
        "operatingMargin": 15,
        "marketCap": "N/A"
      },
      {
        "ticker": "ORLY",
        "company": "O'Reilly Automotive",
        "revenueGrowth": 8,
        "operatingMargin": 20.2,
        "marketCap": "N/A"
      },
      {
        "ticker": "AZO",
        "company": "AutoZone",
        "revenueGrowth": 5,
        "operatingMargin": 19.1,
        "marketCap": "N/A"
      },
      {
        "ticker": "AAP",
        "company": "Advance Auto Parts",
        "revenueGrowth": 0,
        "operatingMargin": 2,
        "marketCap": "N/A"
      }
    ],
    "competitorDataNote": "Rev growth + op margin from agent_notes/atlas/2026-09-08_LKQ_data.md section G (URLs per row). Peer marketCap = N/A (not 2-source verified this session; Training Knowledge Ban - no market-cap estimates). LKQ op margin 7.2% / ROIC 6.4% = lowest among healthy peers (GPC ROIC 7.5% / DORM 13.3% / ORLY ~23% / AZO ~28%); AAP ROIC ~0% = channel-wide secular-pressure signal, not a competitive threat.",
    "bullFlipTriggers": [
      "Consolidated gross margin >= 38.5% for 2 consecutive quarters (from 38.34% TTM)",
      "Consolidated operating margin >= 8.5% for 2 consecutive quarters",
      "NA organic parts & services positive for 3 straight quarters + NA segment EBITDA margin flat-to-up",
      "Germany ERP back to >= 95% revenue run-rate + Europe EBITDA margin >= 9.5%",
      "Net Debt/EBITDA < 2.3-2.5x AND 10Y UST < 4.25%",
      "CCC repairable-claims volume flat-to-positive YoY for 2 quarters"
    ],
    "bearFlipTriggers": [
      "NA organic revenue negative for >= 2 consecutive quarters post-Q2'26",
      "Consolidated gross margin drops < 37.5% within 2 quarters",
      "FY2026 FCF < $625M guide low AND net leverage > 3.0x - or a goodwill impairment charge on Europe",
      "Dividend cut or 'under review' language",
      "Consensus FY2027 EPS revised < $2.60 (from $3.09)",
      "Moody's/S&P downgrade to Ba1/BB+ or negative outlook"
    ],
    "thesisInvalidation": "Normalized operating margin proven <= 7.0% (Bridge B +127bps fails to materialize in 4 quarters) -> value case breaks, FV -> low-$20s | OR operating margin >= 8.5% + gross margin >= 38.5% for 2 consecutive quarters -> Bear structural thesis dies, FV -> $37-40 BUY | Regulatory action restricting non-OEM crash parts | Forced sale of Europe < 6x EBITDA",
    "unitEconomics": null,
    "fvVerifiedDate": "2026-09-08",
    "priceUpdated": "2026-09-08"
  },
  {
    "ticker": "APTV",
    "company": "Aptiv PLC",
    "date": "2026-09-06",
    "version": "v1 (Morgan QA CONDITIONAL PASS — Data Quality 8.5/10)",
    "sector": "Consumer Discretionary / Auto Technology (Auto Suppliers)",
    "bucket": "VALUE",
    "price": 47.95,
    "recommendation": "HOLD / WAIT FOR PULLBACK — NO DEPLOY",
    "blendedFV": 45.09,
    "esgAdjFV": 43.29,
    "mos": "-9.7% (ESG-adj)",
    "mosPct": -6,
    "mosPctEsgAdj": -9.7,
    "conviction": 5.5,
    "convictionEmma": 5,
    "convictionQuinn": 4.5,
    "convictionBear": 7,
    "convictionAvg": 5.5,
    "targetBull": 62.55,
    "targetBase": 46.75,
    "stopLoss": 30.4,
    "pwEV": 54.38,
    "pwEvBear": 30.6,
    "beta": 1.33,
    "sharpe1Y": -0.45,
    "forwardSharpe": -0.06,
    "maxDrawdown": "-51.4% (3Y, TradingKey) / -46% 52W unadj / ~-39% spin-adj",
    "kelly": "Scenario-annualized basis NEGATIVE (μ_excess ≈ -2.2%/yr, รวม leveraged bear tail). Point-estimate quarter-Kelly ~6% แต่ inflated จาก fat bull tail (+71%) + binary framing → ไม่มี clean Kelly-justified position → disciplined output = WAIT",
    "moat": "NARROW (durability MODERATE) — Engineered Components Group (connectors/HV interconnect) NARROW จาก engineering spec-in + multi-year design cycles + qualification barriers (APTV #1-2 globally vehicle connectors); Intelligent Systems NARROW (early) — crowded field (Mobileye/NVIDIA/Bosch/Continental/ZF/Qualcomm) + OEM in-sourcing software เพิ่มขึ้น. Bear challenge: zonal architecture ตัด connector 20+ ตัว/คัน — RemainCo เก็บ connector ไว้/spin harness ออก = SDV transition เป็น mixed-to-negative content event สำหรับ product mix ที่เหลือ ไม่ใช่ pure tailwind",
    "esgRating": "Medium",
    "esgScore": 6,
    "macroRegime": "RISK-ON",
    "morganQA": "CONDITIONAL PASS (Data Quality 8.5/10, reject type: none — no hard FAIL). Data Integrity 12/12 · Rule Compliance 12/12 · Source Annotation 6/6. Price $47.95 verified ≥2 sources (Yahoo Finance + stockanalysis.com, Sept 4 close). Market cap 207.63M × $47.95 = $9,956M ✓. Blended FV $49.00×0.40 + $54.38×0.30 + $30.60×0.30 = $45.09 ✓. MOS -6.0% ✓. ESG-adj $45.09 × 0.96 = $43.29 ✓. Stop $30.40 = $38.00 × 0.80 ✓. Weight 40/30/30 canonical (fabricated 40/35/25 explicitly rejected — Error #8/#9 prevention, 4th consecutive catch). SBC 0.68% < 10% → DCF Cash Flow Consistency SBC-trigger N/A. Emma-Quinn DCF divergence 20.7% < 25% → no mandatory reconciliation table. Carhart alpha DATA NOT AVAILABLE (post-spin ~5mo history) — flagged, not fabricated. Post-spin RemainCo basis used throughout (pre-spin TTM $20,518M explicitly NOT used for forward valuation). C1 (ROIC framing) fixed: '≈ 9-11% ≈ WACC' + Emma/Quinn NOPAT gap explanation. C2 (Blended FV canonical 3-row table) fixed. C3 (CFA footnotes Behind the Scenes + Conclusion) fixed. C4 (customer/geography pre-spin basis) unavoidable — flagged 3 จุด, รอ first RemainCo 10-K ~ก.พ. 2027.",
    "sp500Reference": 7718.6,
    "sp500ReferenceNote": "7,718.60 (2026-09-04 close — FRED + TradingEconomics ✅ 2 sources cross-check per Single Source of Truth Rule; retrieved via Atlas Data Package §I 2026-09-06)",
    "revenueGrowthYoY": 2,
    "revenueGrowthNote": "Revenue growth +2% adj (RemainCo post-spin 2026E guide) — below 20% Growth bucket threshold → classified Value bucket. Framework: FCFF DCF (NOPAT-based, 2-stage) + EV/EBITDA + P/E relative valuation triangulation. Post-spin RemainCo basis (EDS wiring-harness → Versigent PLC spun 2026-04-01)",
    "entryZone": "$36-$40 (mid $38) — future watch only, no deploy at current price. ที่ $38 → MOS vs Blended FV $45.09 = +18.7% (clears 15% Value gate ที่ ≤ $39.21). ต้องมีหลักฐาน China stabilization 2 ไตรมาสสะอาดก่อน deploy (negative-momentum falling knife, Zacks Rank #5 Strong Sell, estimates ยังถูกหั่น). Forward 3yr return จาก entry mid $38 → Blended FV $45.09 = +18.7% total / +5.9% CAGR — ต่ำกว่า Good tier (+20-25%/ปี) อย่างมากแม้ที่ entry zone. ที่ราคาปัจจุบัน $47.95 forward return ติดลบ (FV < price)",
    "positionSize": "N/A — ไม่ deploy. Value dual-gate FAIL (MOS -6.0% raw / -9.7% ESG-adj << +15% required + Conviction 5.5 < 7.0 Value gate). Regime RISK-ON 3/4 + cash 65.58% > 30% + Force Deploy ACTIVE — แต่ APTV ไม่ผ่าน conviction gate → IPS Deployment Rule #4: ถือ cash ต่อได้ ไม่บังคับซื้อของที่ไม่ผ่าน gate",
    "keyThesis": "หุ้น de-rate จริง (-46% จาก 52W high, -39% spin-adj) แต่ความถูกสมเหตุสมผลเป็นส่วนใหญ่ — Blended FV $45.09 < ราคา $47.95. China ~28% ของรายได้ถูกประกาศเป็น 'structural headwind' อย่างเป็นทางการ (management ยืนยันเอง ไม่ใช่ cyclical down-cycle ที่ mean-revert); normalized ROIC ~9-11% ≈ WACC 10% = ไม่ compound intrinsic value; margin กำลัง roll over จริง ณ ปัจจุบัน (Q3 2026 guide adj EBITDA 17.7% vs Q2 18.7%, EPS $1.30 -20% QoQ); net debt 2.1x + buyback ~100% FCF = ไม่มี deleveraging buffer; equity = levered call บน trough EBITDA (-49% ถ้า EBITDA -15%). Dual-gate FAIL (MOS -6.0% + Conviction 5.5). ไม่ใช่ hard AVOID (FCF-positive, ROIC คร่อม WACC ไม่ต่ำกว่าชัดเจนแบบ CNC/QCOM value trap, ไม่มี fraud/short-seller) — HOLD/WAIT. Bear โต้แย้งว่าแม้แต่ 'buy at $40' ก็ generous ไป (fair value low-to-mid $30s). First genuine VALUE-FIRST scout candidate ที่ scout price ถูกต้องจริง (ต่างจาก ZETA/CNC ที่ scout price ผิด) → valid test case แรกของ VALUE-FIRST screen: screen คัด beaten-down ถูก, gate คัด business ที่ไม่ผ่านถูก",
    "topRisk": "China structural deterioration ต่อเนื่อง 3-5 ปี (Bear FV $22, -54%) — leverage amplification: net debt $4.92B ≈ 49% ของ market cap → EBITDA -15% + multiple 6.4x→5.0x = equity -49%. China ~28% ของรายได้ถูกบีบ 2 ช่องทางพร้อมกัน (content ที่ขายให้ Western/luxury OEM ที่ export เข้าจีนหดถาวร + domestic China OEM price war กด supplier pricing) — pivot ไป local OEM (BYD/Geely = ~2/3 ของ China revenue) = content-per-vehicle ต่ำกว่า + supplier margin ต่ำกว่า. Management ปฏิเสธที่จะบอกว่าถึง bottom แล้ว, guide cut รอบต่อไปเป็นไปได้",
    "reportFile": "../reports/APTV_2026-09-06.md",
    "businessSummary": {
      "oneLiner": "Aptiv ขายระบบไฟฟ้าและ 'สมอง' ของรถยนต์ให้ค่ายรถ — คอนเนคเตอร์, สายไฟแรงสูงสำหรับ EV, เซ็นเซอร์ ADAS, ชิปประมวลผลกลาง และซอฟต์แวร์ หลัง spin ธุรกิจ wiring-harness (EDS→Versigent) ออกไปเมื่อ เม.ย. 2026",
      "analogy": "เหมือนคนวางระบบสายไฟ + ระบบประสาทของบ้าน แต่เป็นบ้านที่วิ่งได้ — ยิ่งบ้าน (รถ) ใช้ไฟฟ้าและอัตโนมัติมากเท่าไหร่ ก็ยิ่งต้องจ้าง Aptiv มากขึ้นต่อคัน",
      "moneyFlow": [
        "ถูกออกแบบเข้าไปในแพลตฟอร์มรถของค่ายรถ 2-3 ปีก่อนผลิตจริง แล้วเก็บรายได้ทุกคันที่ผลิตตลอดอายุแพลตฟอร์ม ~5-7 ปี",
        "รายได้ = ยอดผลิตรถทั่วโลก × มูลค่าชิ้นส่วน Aptiv ต่อคัน (content per vehicle)",
        "Content ต่อคันเพิ่มขึ้นเมื่อรถใช้ไฟฟ้ามากขึ้น (EV ต้องการสายไฟ/คอนเนคเตอร์แรงสูงมากกว่า ICE 2-3 เท่า) และซอฟต์แวร์มากขึ้น",
        "ขยายออกนอกยานยนต์ — คอนเนคเตอร์สำหรับอุตสาหกรรม, อากาศยาน/กลาโหม, หุ่นยนต์/โดรน (เป้า ~$300M, +12% YoY)",
        "คืนกระแสเงินสดอิสระเกือบ 100% ให้ผู้ถือหุ้นผ่านการซื้อหุ้นคืน ลดจำนวนหุ้น ~3%/ปี"
      ],
      "whyDifferent": "RemainCo หลัง spin มี adj EBITDA margin 18.4% สูงกว่า peer (8-11%) เพราะตัดธุรกิจ harness margin ต่ำออก + mix ซอฟต์แวร์/ไฟฟ้าแรงสูง แต่ ROIC normalized ~10% เท่ากับต้นทุนเงินทุน — ไม่ได้สร้างมูลค่าส่วนเกินมากนัก",
      "simpleRisk": "จีน (~28% ของรายได้) ถูกประกาศเป็น 'structural headwind' อย่างเป็นทางการ — ไม่ใช่ down-cycle ที่จะฟื้นเอง; หั่น guide ไปแล้ว $300M และอาจหั่นอีก"
    },
    "thesisBullets": [
      {
        "title": "Valuation de-rate มาที่ trough จริง",
        "why": "fwd P/E 8.4x, EV/EBITDA 6.4x, normalized FCF yield ~8.5% — ต่ำสุดในรอบหลายปี; buyback ~100% FCF ทำให้ EPS โต ~8%/ปีแม้รายได้แบน"
      },
      {
        "title": "RemainCo margin structure เป็นของจริง",
        "why": "Q2 2026 adj EBITDA 18.7% actual, มา verified แล้ว ไม่ใช่แค่ guide; mix ไฟฟ้าแรงสูง + ซอฟต์แวร์ >40% ของ bookings ปี 2025"
      },
      {
        "title": "Content-per-vehicle thesis ยัง intact เชิงโครงสร้าง (แต่ยืดเวลา)",
        "why": "zonal/SDV architecture + high-voltage เป็น secular; EV ช้าทำให้เป็น mid-single-digit tailwind ไม่ใช่ double-digit; non-auto +12% YoY กระจายความเสี่ยง"
      }
    ],
    "bearRisks": [
      {
        "title": "จีนเป็น structural ไม่ใช่ cyclical",
        "why": "~28% รายได้ โดนบีบ 2 ทางพร้อมกัน (luxury OEM export หด + price war กด supplier margin); pivot ไป local OEM = content ต่อคันต่ำลง + margin ต่ำลง; guide cut รอบต่อไปเป็นไปได้"
      },
      {
        "title": "DCF บอกว่า fairly valued ถึง slightly rich",
        "why": "ที่ WACC 10% / terminal g 2% / rev CAGR 3% ตาม Atlas → base FV ~$47, P-W EV ~$45 ≈ ราคาปัจจุบัน; normalized ROIC ~10% ≈ WACC → สร้างมูลค่าส่วนเกินน้อยมาก; terminal value = 69% ของ EV และไวต่อ WACC-g spread มาก; buyback 100% FCF ที่ leverage 2.1x จำกัด flexibility"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 6,
      "g": 6,
      "overall": 6
    },
    "esgBreakdownNote": "Medium Risk. Environmental 6/10 (manufacturing footprint Mexico/China/E.Europe/Morocco; EV materials sourcing; product net-positive — enables electrification). Social 6/10 (auto supply-chain labour; post-spin RemainCo less labour-exposed หลังตัด EDS harness assembly; conflict minerals; ADAS functional safety). Governance 6/10 — Capital-allocation flag: ~100% FCF → buyback ขณะ carry 2.1x net leverage เข้า downturn = favours equity optics over balance-sheet resilience; Jersey incorporation / Ireland tax domicile; post-spin governance transition. Total ESG valuation impact -4% → Blended FV raw $45.09 → ESG-adj $43.29. ESG discount modest เพราะ China risk ส่วนใหญ่อยู่ใน DCF scenarios แล้ว (double-counting avoided) — incremental discount เป็น capital-allocation governance เป็นหลัก",
    "customerConcentration": {
      "ford": "~11% of net sales (H1 2025, pre-spin) — largest single customer, < 20% ✅",
      "gm": "declined ~14% (2022) to <10% (2025) — OEM in-sourcing / mix shift",
      "vw_stellantis": "each ~8-11% historically — tariff-exposed OEMs (USMCA/Section 232 auto-parts)",
      "top10": "~55% of net sales (H1 2025, pre-spin)",
      "note": "MODERATE concentration, no single customer >20% → no red flag. RemainCo post-spin likely more diversified (EDS was NA-OEM-harness heavy). Exact RemainCo table pending first RemainCo 10-K (~Feb 2027) — Morgan C4 unavoidable flag"
    },
    "geographyRevenue": {
      "us": "36% (2025, pre-spin) — relative strength, Q2 2026 NA +10% YoY",
      "emea": "32% (2025, pre-spin) — weak, Q2 2026 Europe -8% on luxury OEM volume",
      "apac": "29% (2025, pre-spin) incl China; Q2 2026 APAC +6%, China +5%",
      "china": "~25-28% of total — named 'structural headwind', primary driver of $300M FY2026 guide cut; >20% threshold flag = negative anchor หลักของ thesis",
      "note": "Pre-spin splits; RemainCo mix to be confirmed on first RemainCo 10-K (EDS skewed EMEA/APAC) — Morgan C4 unavoidable flag"
    },
    "revenueSegments": [
      {
        "label": "Engineered Components Group (connectors, HV, ex-harness)",
        "value": 55
      },
      {
        "label": "Intelligent Systems (ADAS, compute, software)",
        "value": 45
      }
    ],
    "competitorData": [
      {
        "ticker": "APTV",
        "company": "Aptiv (RemainCo, subject)",
        "revenueGrowth": 2,
        "operatingMargin": 12.9,
        "marketCap": 9960,
        "strengths": "RemainCo adj EBITDA margin 18.4% (vs peers 8-11%); #1-2 globally vehicle connectors; >40% ของ 2025 bookings ผูกกับ software-enabled/HV electrification; fwd P/E 8.4x = ถูกสุดในกลุ่ม",
        "weaknesses": "China ~28% structural headwind; normalized ROIC ~9-11% ≈ WACC (ไม่ compound); net debt 2.1x + buyback 100% FCF (ไม่มี buffer); zonal architecture cannibalizes connector count",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "BWA",
        "company": "BorgWarner",
        "revenueGrowth": 2.2,
        "operatingMargin": 10.8,
        "marketCap": null,
        "strengths": "propulsion diversification (ICE + EV), ROIC 12.9% สูงกว่า APTV normalized",
        "weaknesses": "P/E 34.5x distorted จาก depressed earnings; EV/EBITDA 7.55x = premium ต่อ APTV",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "VC",
        "company": "Visteon",
        "revenueGrowth": -1.1,
        "operatingMargin": 7.5,
        "marketCap": null,
        "strengths": "cockpit electronics / digital clusters focus, ROIC 11.2%",
        "weaknesses": "revenue หด -1.1%; EV/EBITDA 6.38x ≈ APTV แต่ margin ต่ำกว่ามาก",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "LEA",
        "company": "Lear",
        "revenueGrowth": 3.5,
        "operatingMargin": 5,
        "marketCap": null,
        "strengths": "cheapest clean comp (P/E 12.6x), seating scale + E-Systems, ROIC 11.2%",
        "weaknesses": "op margin ~5% ต่ำ (commodity seating); EV/EBITDA 5.33x = ต่ำสุดในกลุ่ม",
        "threatLevel": "LOW-MEDIUM"
      },
      {
        "ticker": "MGA",
        "company": "Magna International",
        "revenueGrowth": 2.6,
        "operatingMargin": 5,
        "marketCap": null,
        "strengths": "scale moat (full-vehicle contract manufacturing + broad content), ROIC 8.7%",
        "weaknesses": "P/E 24.0x rich vs margin ~5%; capital-intensive, low-return",
        "threatLevel": "LOW-MEDIUM"
      }
    ],
    "bullFlipTriggers": [
      "ราคาเข้า $36-40 → MOS ≥ 15% mechanically clears Value gate vs Blended FV $45",
      "China revenue โต YoY เป็นบวก 2 ไตรมาสติดกัน + management ถอนภาษา 'structural headwind' อย่างเป็นทางการ → shift probability weight Bear→Base, lift normalized margin กลับไป ~18%",
      "RemainCo adj EBITDA margin ≥ 18.5% ต่อเนื่อง 2 ไตรมาส (ไม่ใช่ seasonal print เดียว) + stranded costs confirmed eliminated → พิสูจน์ว่า Q3 17.7% เป็น trough ไม่ใช่ new normal",
      "Intelligent Systems กลับมาโต ≥ 5% YoY → หลักฐานว่า 'brain' offset การหดของ connector count จาก zonal architecture",
      "Non-automotive revenue run-rate > $500M + sustained >15% growth → พิสูจน์ diversification-from-auto-cycle optionality",
      "Fed pivot to cuts, 10Y → ~4% → lift DCF terminal value ~$4-8/share + ease auto-affordability ceiling"
    ],
    "bearFlipTriggers": [
      "FY guide cut ครั้งที่ 3 หรือ Q4 miss vs 17.7%→recovery framework — kill 'H2 is noise' normalization",
      "RemainCo adj EBITDA margin ต่ำกว่า 17.0% ในไตรมาสใด — confirm China local-OEM mix drag เชิงโครงสร้าง ไม่ใช่ FX/timing",
      "Net leverage > 2.4x หรือ rating-agency negative outlook หรือ buyback ต่อที่ ~100% FCF ขณะ EBITDA falling — capital-allocation risk crystallizing",
      "Bookings ต่ำกว่า ~$4B/ไตรมาส (จาก ~$5B) หรือเสีย flagship Intelligent Systems / connector platform ให้คู่แข่ง",
      "US 2027 light-vehicle production forecast หั่นต่ำกว่า ~9.5M units — removes modest volume backstop"
    ],
    "thesisInvalidation": "Normalized RemainCo adj EBITDA ต่ำกว่า ~$1.95B (margin <16%) → Bear case ($22) becomes base; 'cheap' thesis ตาย | Buyback funded ด้วย incremental debt ที่ leverage ปัจจุบัน | China revenue หด >10% ในปีเดียว → structural impairment เร็วกว่าที่ model — re-base terminal value ลงอีก leg",
    "unitEconomics": null,
    "fvVerifiedDate": "2026-09-06",
    "priceUpdated": "2026-09-06"
  },
  {
    "ticker": "CNC",
    "company": "Centene Corporation",
    "date": "2026-09-04",
    "version": "v1 (Morgan QA CONDITIONAL PASS — Data Quality 8.8/10)",
    "sector": "Healthcare / Managed Care (Medicaid + ACA Marketplace + Medicare)",
    "bucket": "VALUE",
    "price": 68.02,
    "recommendation": "AVOID / HOLD-WATCH — NO DEPLOY",
    "blendedFV": 44.53,
    "esgAdjFV": 41.64,
    "mos": "-38.8% (ESG-adj)",
    "mosPct": -34.5,
    "mosPctEsgAdj": -38.8,
    "conviction": 6,
    "convictionEmma": 7,
    "convictionQuinn": 4,
    "convictionBear": 7,
    "convictionAvg": 6,
    "targetBull": 61.1,
    "targetBase": 45.15,
    "stopLoss": 28.8,
    "pwEV": 43.73,
    "pwEvBear": 38.09,
    "beta": 1.11,
    "sharpe1Y": -0.652,
    "forwardSharpe": -0.652,
    "maxDrawdown": "-59.28% (52W $69.36 -> $28.24, observed)",
    "kelly": "0% ทุกfraction (Full/Half/Quarter -9.38/-4.69/-2.35 — negative edge). Kelly พลิกบวกที่ราคา ~$41-47 (Blended FV area)",
    "moat": "NARROW — regulatory/scale barrier ระดับสัญญารัฐ (license, NCQA accreditation, เงินกองทุนสำรอง) แต่ไม่มี pricing power จริงเพราะผู้ซื้อ (รัฐบาล) มีอำนาจต่อรองสูงมาก (Porter's Buyer Power = High) — ROIC ต่ำกว่า WACC แม้ normalize แล้วยืนยัน",
    "esgRating": "Medium",
    "esgScore": 5.3,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "morganQA": "CONDITIONAL PASS (Data Quality 8.8/10, 0 HIGH / 2 MEDIUM / 2 LOW). Independent re-derivation: price $68.02 (Yahoo Finance, 0% diff), Q2 2026 revenue $53,600M (0.04% diff), Q2 Adj EPS $2.51 (0%), FY2026 guidance >$4.80 (0%), Bear's $0.50/share one-time-item finding independently confirmed against company's own guidance language (near-primary-source, not manufactured pessimism), Blended FV/ESG-adj/MOS/Stop Loss/Forward CAGR all re-derived independently and match. Market cap sanity 493.995M x $68.02 = $33.60B ✓. 40/30/30 weight verified live against CLAUDE.md — no drift. 2 MEDIUM issues both fixed in report before Leo embed: (1) Emma's structured data block still had pre-Bear-adjustment ESG (g:4, overall:5.7) — Leo overrides to reconciled g:3, overall:5.3 (9th instance of 'ESG structured-block staleness' pattern); (2) Gordon-growth g=3.5-4.0% exceeds standard TGR ceiling 1-3% — carve-out per Insurer Valuation Framework (3rd instance after OSCR/ACGL/PGR), confirmed conservative bias not aggressive (higher g understates overvaluation, doesn't overstate it).",
    "sp500Reference": 7747.71,
    "sp500ReferenceNote": "7,747.71 (2026-09-03 close, +81.11/+1.06% — source: Yahoo Finance ^GSPC quote, retrieved 2026-09-04, timestamped Sept 3 4:49:08 PM EDT). Single-source for exact print per Atlas note — direction/magnitude corroborated qualitatively but recommend 2nd explicit cross-check before hard alpha calc per Single Source of Truth Rule",
    "revenueGrowthYoY": 12.9,
    "revenueGrowthNote": "Revenue TTM +12.9% — below 20% Growth bucket threshold → classified Value bucket. Framework: Justified P/B (Residual Income) + Normalized Forward P/E (Insurer Valuation Framework, not standard DCF) per OSCR/ACGL/PGR precedent",
    "entryZone": "$34–$38 (mid $36) — future watch only, no deploy at current price/regime. Price ต้องลงมาที่ ~$36.21 (ESG-adj FV/1.15) ถึง $38.72 (raw FV/1.15) เพื่อ MOS >=15%. Forward 3yr return estimate from entry mid $36 to ESG-adj FV $41.64 ~ 5.0% CAGR (~15.7% total) — ต่ำสำหรับ aggressive-growth mandate แม้ที่ entry zone",
    "positionSize": "N/A — ไม่ deploy ที่ราคาปัจจุบันหรือ regime ปัจจุบัน. MOS FAIL รุนแรง (-38.8% ESG-adj vs >=15% required) + Regime TRANSITIONAL-CAUTIOUS Force Deploy suspended (ห้าม open new position ไม่ว่าผล MOS จะเป็นอย่างไร)",
    "keyThesis": "Scout data ผิดพลาดร้ายแรง 2nd instance ติดกัน (scout อ้าง $43.68 'beaten-down 33.8%' vs ราคาจริง $68.02, +55.7% error — CNC ห่างจาก 52W high แค่ -1.9% เท่านั้น, ไม่ผ่าน Scout Filter A). Emma ($47.50), Quinn ($47.02), Bear ($38.09) เห็นตรงกันว่า MOS ติดลบลึกทุกมุมมอง — headline 'cheap' forward P/E (11.8-14.6x) เป็นภาพลวงตาจาก one-time CMS reconciliation item ($180-340M) ที่ปนใน guidance, normalized multiple จริงใกล้เคียง sector median. ROIC (~4-8%) ยังต่ำกว่า WACC (~8.1-8.3%) แม้ normalize แล้ว. AVOID — ราคา price-in recovery ที่สะอาดและยั่งยืนเกินกว่าหลักฐานปัจจุบันรองรับ",
    "topRisk": "Regulatory/Actuarial risk (สูงสุด) — ACA risk-adjustment mis-modeling mechanism ที่ทำให้เกิดวิกฤต 2025 ($1.8B impact, guidance withdrawal) ยังทำงานอยู่เหมือนเดิม (corrective repricing ซ้อน PTC subsidy cliff = adverse-selection loop เดียวกัน) ซ้อนกับ Medicaid redetermination รอบใหม่ 6 เดือนเริ่ม ธ.ค. 2026 — สอง headwinds compounding ไม่ diversify กัน",
    "reportFile": "../reports/CNC_2026-09-04.md",
    "businessSummary": {
      "oneLiner": "Centene เป็นบริษัทประกันสุขภาพ Medicaid managed-care รายใหญ่สุดในสหรัฐฯ รับเบี้ยประกันรายเดือนจากรัฐบาลและ CMS เพื่อบริหารจ่ายค่ารักษาพยาบาลแทนสมาชิกกลุ่มรายได้น้อย ผู้สูงอายุ และ ACA Marketplace",
      "analogy": "เหมือนพ่อค้าคนกลางที่รัฐจ้างให้บริหารประกันสุขภาพแทน — รัฐจ่ายเบี้ยรายหัวคงที่ต่อเดือน แล้ว Centene ต้องบริหารให้ค่ารักษาที่จ่ายจริงต่ำกว่าเงินที่ได้รับ",
      "moneyFlow": [
        "รัฐ/CMS จ่ายเบี้ยประกันรายเดือนคงที่ต่อสมาชิก (capitated PMPM rate) ตามสัญญาที่ชนะประมูล",
        "Centene จ่ายค่ารักษาพยาบาลจริงแทนสมาชิก (medical costs, วัดเป็น Health Benefits Ratio ~87-90%)",
        "กำไรมาจากส่วนต่างเบี้ยที่ได้รับ ลบค่ารักษา ลบค่าบริหารจัดการ (~8-9%)",
        "ต่อสัญญากับรัฐทุก 3-5 ปีผ่านการประมูล RFP — ชนะ/รักษาสัญญาเดิม = รายได้ต่อเนื่อง"
      ],
      "whyDifferent": "Moat เป็น regulatory/scale barrier ระดับสัญญารัฐ (license, NCQA accreditation, เงินกองทุนสำรองตามกฎหมาย) ไม่ใช่ switching cost ผู้บริโภคทั่วไป — ทำให้ผู้เล่นใหม่เข้ายาก แต่ผู้ซื้อ (รัฐบาล) มีอำนาจต่อรองสูงมากเช่นกัน จึงไม่มี pricing power ที่แท้จริง",
      "simpleRisk": "พึ่งพาสัญญารัฐบาลและกฎเกณฑ์ที่เปลี่ยนได้ตลอด — ถ้าประเมิน risk pool ผิดเหมือนวิกฤตปี 2025 (ACA guidance withdrawal, impact $1.8B) อาจขาดทุนหนักซ้ำได้อีก"
    },
    "thesisBullets": [
      {
        "title": "Recovery จริงแต่มีส่วน one-time ปน",
        "why": "HBR ดีขึ้นจาก 93.0% เป็น 89.6% YoY และ guidance EPS ขึ้น 41% เป็น >$4.80 แต่ ~$0.36-0.50/หุ้นมาจาก one-time CMS reconciliation $180-340M ไม่ใช่ recurring improvement ล้วนๆ (Bear finding, Morgan independently verified: บริษัทเองระบุ $0.50/share ไม่คาดว่าจะเกิดซ้ำปี 2027)"
      },
      {
        "title": "หุ้น re-rate สะท้อน recovery ไปมากแล้ว",
        "why": "ราคาวิ่งจาก 52W low $28.24 มา $68.02 (ใกล้ 52W high $69.36, -1.9%) — โมเดล Justified P/B และ normalized P/E ทั้งคู่ชี้ว่าตลาด price in perpetual growth ~8.4% หรือ premium ~40% เหนือ justified multiple ซึ่งสูงเกินไปเมื่อเทียบกับ headwinds ที่ยังไม่คลี่คลาย"
      },
      {
        "title": "2 structural headwinds ยังไม่ priced เต็ม",
        "why": "ACA enhanced PTC subsidy หมดอายุตั้งแต่ ม.ค. 2026 (adverse selection risk ต่อ Marketplace book) และรอบ redetermination ใหม่ทุก 6 เดือนเริ่ม ธ.ค. 2026 — ทั้งคู่กระทบ risk-pool/HBR dynamic แบบเดียวกับที่ทำให้เกิดวิกฤตปี 2025"
      },
      {
        "title": "Normalized ROIC ต่ำกว่า WACC",
        "why": "ROIC ที่ normalize แล้ว (~4-8%) ยังต่ำกว่า WACC ประมาณ (~8.1-8.3%) แม้ตัด one-time loss ปี 2025 ออกแล้ว — คุณภาพธุรกิจต่ำกว่าที่ headline P/E ถูกๆ ทำให้ดูเหมือน"
      },
      {
        "title": "ประวัติ Governance ควรมี discount",
        "why": "วิกฤต guidance withdrawal 2025 (ผิดประมาณการ ~38% ของ guidance เดิม) บวกประวัติ settlement PBM overbilling $1B+ ข้ามกว่า 15 รัฐ (2021-2024, NH settlement $21.1M <12 เดือน, GA/FL ยัง holdout) สนับสนุนให้คง governance discount ไว้ ไม่ควรมองข้ามว่า clean slate แล้ว"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 5,
      "g": 3,
      "overall": 5.3
    },
    "esgBreakdownNote": "RECONCILED (Bear-adjusted, ไม่ใช่ Emma raw): Environmental 8/10 (service business, carbon/waste footprint ต่ำ). Social 5/10 (ให้บริการประชากรเปราะบาง; behavioral health cost พุ่งสะท้อน access/prior-auth tension). Governance 3/10 — Bear ปรับลงจาก Emma's 4/10 (วิกฤต guidance withdrawal 2025 actuarial miss ~38% + PBM overbilling settlements $1B+ ข้าม 20+ รัฐ 2021-2024, NH settlement <12 เดือน ก.ย. 2025, GA/FL ยัง holdout litigation ที่ยังไม่จบ). Overall 5.3/10 (Medium Risk). ESG valuation impact รวม ~-6.5% ใช้ปรับ Blended FV raw $44.53 -> ESG-adj $41.64. **หมายเหตุ Leo: Emma's structured data block ท้ายไฟล์ agent_notes ยังมีค่า pre-Bear-adjustment (g:4, overall:5.7) — override เป็นค่า reconciled นี้ตาม Morgan flag (9th instance ของ ESG structured-block staleness pattern)**",
    "customerConcentration": {
      "california": "~11% (FY2020 10-K, stale — ต้อง re-verify จาก FY2025 10-K)",
      "newYork": "~11% (FY2020 10-K, stale)",
      "texas": "~10% (FY2020, ลดลงจาก 40% ปี 2012 — diversification ต่อเนื่อง)",
      "note": "ไม่มีรัฐใด >20% ในข้อมูลใดที่พบตั้งแต่ 2016 — แต่ข้อมูลเก่า 5-6 ปี ควร re-verify ก่อนใช้ sizing ความเสี่ยงจริงจัง — treat เป็น Medium risk ชั่วคราว"
    },
    "geographyRevenue": {
      "unitedStates": "100% (fully domestic — ไม่มี international/FX exposure)",
      "medicaidSegment": "~75.8% ของ revenue (ใหญ่สุด, กำลังหดตัว — membership 13.0M→12.1M, 2025→Q2 2026, industry-wide dynamic)",
      "marketplaceSegment": "~21.6% ของ revenue (3.5M members, Q2 2026) — หดตัวจาก ACA PTC cliff",
      "otherSegment": "~2.6% ของ revenue — includes Medicare (980K MA members, เล็กสุดเทียบ peer) + specialty services (PBM Envolve, behavioral health, dental/vision)"
    },
    "revenueSegments": [
      {
        "label": "Medicaid",
        "value": 75.8
      },
      {
        "label": "Marketplace/ACA",
        "value": 21.6
      },
      {
        "label": "Other (Medicare + Specialty)",
        "value": 2.6
      }
    ],
    "competitorData": [
      {
        "ticker": "CNC",
        "company": "Centene (subject)",
        "revenueGrowth": 12.9,
        "operatingMargin": 1.86,
        "marketCap": 33600
      },
      {
        "ticker": "ELV",
        "company": "Elevance Health",
        "revenueGrowth": 6.3,
        "operatingMargin": null,
        "marketCap": 89950
      },
      {
        "ticker": "MOH",
        "company": "Molina Healthcare",
        "revenueGrowth": 1.8,
        "operatingMargin": null,
        "marketCap": 10570
      },
      {
        "ticker": "HUM",
        "company": "Humana",
        "revenueGrowth": 18.3,
        "operatingMargin": null,
        "marketCap": 48820
      },
      {
        "ticker": "UNH",
        "company": "UnitedHealth Group",
        "revenueGrowth": 11.9,
        "operatingMargin": null,
        "marketCap": 359880
      },
      {
        "ticker": "CI",
        "company": "Cigna",
        "revenueGrowth": 11.2,
        "operatingMargin": null,
        "marketCap": 75640
      }
    ],
    "bullFlipTriggers": [
      "Consolidated HBR sustains <=90% ต่อเนื่อง 4 ไตรมาส (Q3 2026 – Q2 2027) — พิสูจน์ margin recovery แบบ structural ไม่ใช่ settlement-driven",
      "FY2027 initial guidance (~ม.ค./ก.พ. 2027) แสดง normalized adjusted EPS >=$4.80 บน clean basis (ไม่มี one-time item ปน)",
      "Congress ต่อ enhanced ACA PTC subsidy ในรูปแบบใดก็ตามก่อนรอบ open-enrollment ถัดไป",
      "ราคาลงมาที่ <=$47 (Blended FV zone) — MOS >=15% Value gate ผ่าน",
      "Medicaid membership attrition ผ่านรอบ redetermination ธ.ค. 2026 เป็นต้นไป น้อยกว่าที่ตลาดกลัว"
    ],
    "bearFlipTriggers": [
      "actuarial/risk-adjustment guidance miss ใหม่ใน FY2026/2027 (ซ้ำรอย 2025)",
      "Consolidated HBR พลิกกลับขึ้นเหนือ 92% ไตรมาสใดไตรมาสหนึ่ง",
      "Marketplace membership หดตัวเร่งขึ้นกว่าปัจจุบัน (5.9M→3.5M YoY, -41% แล้ว) — adverse-selection spiral",
      "PBM settlement/judgment ใหม่เกิน $100M รัฐใดรัฐหนึ่ง (GA/FL holdout resolve หรือ claim ใหม่)",
      "Insider selling (CFO Koster ขาย ~104K หุ้น ส.ค. 2026 ที่ $65-67 — noted ยังไม่ alarming) ขยายเป็น pattern กว้างขึ้น"
    ],
    "thesisInvalidation": "FY2026 full-year results แสดง ex-one-time recurring EPS ต่ำกว่า Bear-corrected estimate ($4.11-$4.30) อย่างมีนัยสำคัญ = actuarial miss ใหม่ ยืนยันว่า ACA risk-adjustment ไม่ใช่ 2025 one-off แต่เป็น structural feature ของโมเดลธุรกิจ → ต้อง re-classify เป็น 'structural value trap' ไม่ใช่ 'recovery ที่ over-run ราคา'",
    "unitEconomics": null,
    "fvVerifiedDate": "2026-09-04",
    "priceUpdated": "2026-09-04"
  },
  {
    "ticker": "OSCR",
    "company": "Oscar Health, Inc.",
    "date": "2026-09-01",
    "version": "v1 (Morgan QA CONDITIONAL PASS — Data Quality 8.0/10)",
    "sector": "US Health Insurance — pure-play ACA individual marketplace (98% net premium) + +Oscar B2B platform licensing + Oscar Medical Group",
    "bucket": "GROWTH",
    "price": 29.96,
    "recommendation": "AVOID / HOLD-WAIT FOR PULLBACK — NO DEPLOY",
    "blendedFV": 21.1,
    "esgAdjFV": 19.2,
    "mos": "-29.6%",
    "mosPct": -29.6,
    "mosPctEsgAdj": -35.9,
    "conviction": 4.83,
    "convictionEmma": 5,
    "convictionQuinn": 4.5,
    "convictionBear": 5,
    "convictionAvg": 4.83,
    "targetBull": 42,
    "targetBase": 22,
    "stopLoss": 14,
    "pwEV": 21.43,
    "pwEvBear": 19.5,
    "beta": 2.38,
    "sharpe1Y": 0.2,
    "forwardSharpe": 0.2,
    "maxDrawdown": "-68.1% (52W $33.55 -> $10.69); IPO-era directional ~-94%; forward-stress est. -55% to -75% (cliff scenario FV $7.29 = -75.7%; beta 2.38 + binary = gap risk เกิน -20% stop)",
    "kelly": "0% ทุก fraction (f* -4.42 / -2.21 / -1.11 — negative edge). Kelly พลิกบวกที่ราคา ~$21 (P-W EV) หรือเมื่อ ACA subsidy binary resolve toward extension",
    "moat": "NARROW-fragile · durability 5–10 ปี, contingent (Emma Narrow-fragile / Quinn implicit Narrow / Bear Narrow-capped). Moat sources: tech platform (partial — admin-cost advantage แต่ MLR 80% floor caps benefit), cost advantage (partial), switching cost ~0 (ACA re-shop ทุก open enrollment), network effect ไม่มี, efficient scale ไม่มี (CNC #1, Blues, MOH, Aetna แข่งในตลาดเดียวกัน). Paired moat FV: Bull $32–38 / Bear $9–13",
    "esgRating": "Medium-High",
    "esgScore": 4.8,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "morganQA": "CONDITIONAL PASS (Data Quality 8.0/10, 0 HIGH / 3 MEDIUM / 4 LOW, reject type FORMAT). Price gate PASS ($29.96 × 2 sources, Δ 0%). Market cap sanity 308.33M × $29.96 = $9,235M ✓. **Atlas Q2 2026 data correction verified** — scout package 'Q2 rev +29% / membership +28% / >2.0M' ผิด; Atlas corrected จาก 10-Q oscr-20260630: Q2 revenue $4.88B (+70% YoY), membership 2,963,002 (~2.96M, +46% YoY), Q2 net income $362M. TTM ($15,319M / +42.8% / EPS $1.91) ถูกต้อง = valuation basis. Blended FV 40/30/30 canonical verified — Charlie ปฏิเสธ fabricated 'IPS 2026-05-15 → 40/35/25' (Error #8/#9 prevention instance ต่อเนื่อง ADI→GCT→MELI→CHYM→ZETA→OSCR). SBC 0.49% rev → DCF Cash Flow Consistency Rule ไม่ยิง; ทั้ง 3 analysts NOPAT-based FCFF, strip premium-float ΔNWC, treat risk-adj payable $4.94B non-operating, ไม่ extrapolate reported OCF/FCF $4,380M. Growth MOS Gate: Emma PASS 2/2 vs Quinn FAIL 2/2 → Bear reconciled FAIL 0/2 (Emma PASS = methodology artifact — generous WACC + non-informative EV/Revenue metric สำหรับ premium-pass-through insurer; NET 2026-08-10 precedent). Emma-Quinn single-FV gap +2.3% << 25% → reconciliation table ไม่บังคับ. 3 MEDIUM = ESG structured-block (Leo embed reconciled {e:8,s:4.5,g:3,overall:4.8}) + competitorData array (Leo build) + Q2 corrected figures embed. ไม่มีข้อไหนเปลี่ยน verdict.",
    "sp500Reference": 7688.39,
    "sp500ReferenceNote": "7,688.39 (2026-08-31 close — reuse agent_notes/atlas/2026-09-01_regime.md § Single Source of Truth [same session as ZETA]; Yahoo Finance -0.30% + TradingEconomics 7,688.30 cross-check; prior close 7,711.76 Aug 28; Sept 1 close ยังไม่มี ณ analysis time)",
    "revenueGrowthYoY": 42.8,
    "revenueGrowthNote": "Revenue TTM +42.8% ($15,319M) — แต่ growth ไม่ structural: subsidy-era one-time membership surge (2026 special pricing year). Q2 2026 (Atlas-corrected): revenue $4.88B (+70% YoY), membership 2,963,002 (~2.96M, +46% YoY), net income $362M. Rev history: FY22 $3,964M → FY23 $5,863M (+48%) → FY24 $9,178M (+57%) → FY25 $11,701M (+28%). 2026 enrollment แล้ว -21% ถึง -26% (market-wide); analyst คาด 2027 -10% ถึง -20% เพิ่ม",
    "entryZone": "$16–19 (mid $17.50) — ต้องได้ MOS ≥ 15% vs Blended FV $21.10 AND Bull Flip Trigger ยืนยัน (multi-yr ePTC extension signed / CARE Act ผ่านชัดเจน + stock ยังไม่ re-rate / 2027 open-enrollment membership decline ≤ 5%). จาก entry mid $17.50 → Blended FV $21.10 = +6.44% CAGR ≈ +20.6% total 3 ปี (สมเหตุสมผลที่ entry zone แต่ยังต่ำกว่า S&P Good target + binary tail risk)",
    "positionSize": "0% — FAIL Growth conviction gate (avg 4.83 < 6.5) + FAIL Growth MOS Gate 0/2 (Bear-reconciled: Method 1 Reverse DCF implied heroic near-term execution; Method 2 P/B 4.5x ~90th pctile + fwd P/E 19.2x top of managed-care range) + absolute MOS -29.6% + **Regime TRANSITIONAL-CAUTIOUS → Force Deploy SUSPENDED, ห้าม open new position ทั้งหมด** (Atlas judgment override — US strikes on Iran 8/31, Fed 25bp hike priced Sept FOMC). Beta 2.38 + regulatory binary + thin volatile margin = profile ที่ regime TC penalize หนักที่สุด",
    "keyThesis": "Oscar Health = full-stack tech-enabled health insurer, pure-play ACA individual marketplace (98% net premium), ~100% revenue พึ่ง federal subsidy framework. **Execution outlier จริง** — เจอ 'market reset' ก่อนคู่แข่งตั้งแต่ 2025 (FY2025 op loss -$396M), re-priced aggressive สำหรับ 2026, กำลังเก็บ benefit ของ favorable pricing year ขณะที่ CNC/MOH/ELV เพิ่งโดน cost shock (net loss TTM). Q2 2026 MLR 79.2% (vs 91.1% YoY), swung to GAAP profit, raised FY2026 earnings-from-ops guide $500-700M, gaining ACA share 6.3% → 9.2% ใน 2 ปี. Positive outlier ใน sub-sector ที่กำลังแย่. **แต่** ที่ราคา $29.96 (fwd P/E ~19x, P/B 4.5x = 2-3 เท่าของ insurer ปกติ) ราคา price-in benign subsidy outcome + beat-management-target execution โดยไม่มี margin of safety — ในขณะที่ **enhanced premium tax credits หมดอายุจริงแล้ว 1 ม.ค. 2026** (Senate S.3385 failed ธ.ค. 2025; House ผ่านร่าง 3 ปี ม.ค. 2026 stalled Senate; CARE Act 2-yr compromise unvoted; 'do nothing' default = bearish; midterm พ.ย. 2026 = forcing catalyst). Triple-gate fail: Conviction 4.83 < 6.5 + Growth MOS Gate FAIL 0/2 + MOS -29.6% (เหมือน CHYM 2026-08-31). **8th consecutive 'priced-for-perfection' NO-DEPLOY** (MU/CRCL/ADI/MELI/GCT/CHYM/ZETA→OSCR) — เพิ่ม dimension = explicit legislative binary. **ไม่ใช่ hard AVOID** — GAAP-profitable + net cash (float) + raised guide + genuine share gains = downside floor จริง. 'Great execution, wrong price, unresolved legislative binary, wrong macro window.' **ถ้า regime flip กลับ RISK-ON — ยังไม่ใช่ BUY** (ทุก gate เป็น regime-independent)",
    "topRisk": "ACA subsidy legislation binary (UNRESOLVED) — enhanced PTCs หมดอายุ 1 ม.ค. 2026, Senate ไม่ต่อ, CARE Act stalled, 'do nothing' default = bearish. Single largest driver ของ thesis. Scenario tree: (a) no clean extension / cliff ~37% → FV $7-14 (2027 rev -25-30%, MLR 84-86%, operating deleverage บน pure-play ACA); (b) CARE Act 2-yr w/ guardrails ~41% → FV $23-28; (c) clean multi-yr extension ~17% → FV $40-48. Bear P-W EV $19.50 (MOS -34.9%). Sensitivity Matrix (2027 rev Δ × normalized op margin): 4/25 cells (16%) justify $29.96 — ต้องการ flat-or-growing 2027 revenue AND op margin ≥ 5.5% (peak) AND multiple ≥ 13x พร้อมกัน. เพิ่มความเสี่ยง: P&L cyclicality (op margin -4% → +0.6% → -3.4% → +4.1% ใน 4 ปี; MLR 6M 2026 75% ต่ำกว่า 80% floor = favorable peak + rebate risk); Florida 57.8% membership concentration; premium-to-surplus 7.4x (thin capitalization); risk-adj payable $4.94B = 54% ของ liabilities; beta 2.38 + regime TC; dual-class governance (Kushner/Schlosser ~75% voting) + political-conflict optics",
    "reportFile": "../reports/OSCR_2026-09-01.md",
    "businessSummary": {
      "oneLiner": "ประกันสุขภาพรายบุคคลผ่าน ACA marketplace — full-stack tech-enabled insurer ที่รายได้ ~100% พึ่ง federal subsidy framework; กำไร = premium − claims (MLR)",
      "analogy": "เหมือน neo-insurer (tech-first) ที่ขายประกัน Obamacare ให้คนที่ไม่มีประกันจากนายจ้าง — รัฐบาลจ่าย subsidy ตรงให้ Oscar; ถ้า subsidy หด ลูกค้าหาย",
      "moneyFlow": [
        "Premium รายเดือนจาก >2.0M สมาชิก ACA marketplace (98% ของ revenue) — รัฐบาลกลางจ่าย APTC ตรงให้ Oscar แทนสมาชิกส่วนใหญ่",
        "กำไร = premium ที่เก็บ − ค่ารักษา (claims); MLR = claims/premium; ถ้า MLR < 80% ต้องคืนเงิน (rebate) ตามกฎ ACA",
        "Risk-adjustment transfers ผ่าน CMS — Oscar จ่ายออก (payable $4.94B) เพราะ risk pool ค่อนข้างสุขภาพดี",
        "+Oscar (B2B) — license เทคโนโลยี (claims platform, Campaign Builder) ให้ payor/provider รายอื่น (~2%, margin สูงกว่า, ไม่แบก insurance risk)",
        "Oscar Medical Group — telehealth / virtual primary care ลด claims cost",
        "เงินสด + investments $10.2B — float หนุน policyholder reserves + risk-adj payable (ไม่ใช่ excess cash); investment income จาก rate สูง"
      ],
      "whyDifferent": "tech-driven admin-cost advantage → gaining ACA share (6.3% → 9.2% ใน 2 ปี); เจอ market-reset ก่อนคู่แข่ง (2025) → favorable pricing year ขณะ CNC/MOH/ELV โดน cost shock; ICHRA early-mover (employer-funded individual coverage = structural offset ต่อ subsidy cliff); +Oscar B2B optionality — แต่ทั้งหมดยัง contingent",
      "simpleRisk": "รายได้ ~100% พึ่ง ACA marketplace + federal subsidy — enhanced premium tax credits หมดอายุจริงแล้ว 1 ม.ค. 2026, Congress ยัง stalled, 2026 enrollment แล้ว -21-26%. Pure-play (ไม่มี Medicaid/MA buffer). P&L ผันผวนสุดขั้ว (op margin -4% ถึง +4% ใน 4 ปี), MLR 6M 2026 75% = favorable peak จะ normalize ขึ้น, P/B 4.5x แพงมากสำหรับ insterr, Florida 57.8% ของสมาชิก, beta 2.38"
    },
    "thesisBullets": [
      {
        "title": "ACA subsidy binary — UNRESOLVED, 'do nothing' default = bearish",
        "why": "enhanced premium tax credits หมดอายุจริงแล้ว 1 ม.ค. 2026 (ไม่ใช่ความเสี่ยงอนาคต). Senate S.3385 failed ธ.ค. 2025; House ผ่านร่าง 3 ปี 230–196 (8 ม.ค. 2026) แต่สมาชิกยอมรับ 'likely to fail Senate'; CARE Act 2-yr compromise (income cap 700% FPL + $25 min premium) unvoted/unsigned. Government shutdown 43 วัน จบโดยไม่ต่อ. Midterm พ.ย. 2026 = political forcing catalyst. Scenario: cliff ~37% → FV $7-14 / CARE Act ~41% → $23-28 / clean ext ~17% → $40-48"
      },
      {
        "title": "ราคา price-in benign outcome — P/B 4.5x, fwd P/E 19x",
        "why": "insurer ปกติ trade 1-2x P/B; OSCR 4.5x = premium 125-200% vs sub-sector median. Through-cycle ROE 16-18% → justified P/B 1.2-2.1x (Gordon). Favorable-year ROE 26.8% = leverage artifact (premium-to-surplus 7.4x = thin capitalization). Justified normalized P/E ~11-13x (base). Beta 2.38 → Ke ~16.5% = mechanical reason ที่ต้อง trade low multiple. 4/25 sensitivity cells justify ราคา"
      },
      {
        "title": "TTM = favorable-MLR peak, cherry-picked",
        "why": "MLR 6M 2026 = 75.0% (ต่ำกว่า ACA 80% floor → rebate risk + H2 catch-up); FY2026 guide MLR 81.5-82.5% = normalize กลับขึ้น. Op margin 4 ปีล่าสุด: -4.02% → +0.62% → -3.39% → +4.11% = extreme cyclicality — management ไม่เคยพิสูจน์ว่า hit through-cycle target 5% ได้"
      },
      {
        "title": "Pure-play ACA — เปราะบาง, concentrated, leveraged",
        "why": "98% net premium = ACA individual; zero Medicaid/MA diversification → operating-deleverage tail หนักกว่า diversified peers เมื่อ enrollment หด. Florida = 57.8% ของสมาชิก (single-state single-point-of-failure); top-3 states 86%. Equity เพียง $2.05B หนุน revenue $15.3B; risk-adj payable $4.94B = 54% ของ liabilities"
      },
      {
        "title": "Regime TC + beta 2.38 = worst-case profile + Street 'Hold'",
        "why": "Regime TRANSITIONAL-CAUTIOUS (Force Deploy suspended); Fed 25bp hike priced Sept FOMC; beta 2.38 (สูงสุดในกลุ่ม peer) + thin volatile margin + regulatory-binary = profile ที่ regime TC penalize หนักสุด. Street rating 'Hold' (ไม่ใช่ Buy), avg PT $30.57 — ทุก PT ถูกยกขึ้นหลังหุ้นวิ่ง (herding to price). Kelly 0% ทุก fraction, Forward Sharpe 0.20 < S&P 0.30. 8th consecutive priced-for-perfection NO-DEPLOY"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 4.5,
      "g": 3,
      "overall": 4.8
    },
    "esgBreakdownNote": "Reconciled จาก report §🌱 (Emma / Bear → Reconciled): Environmental 8 / 8 → 8 (health insurer, direct footprint ต่ำ, immaterial). Social 5 / 4-5 → 4.5 (positive: mission = affordability/access; negative: claims-denial / prior-auth scrutiny post-UNH environment, member-complaint history, narrow networks, aggressive membership growth ในตลาด subsidized = 'growth at what cost' + adverse-selection; impact -3%). Governance 3 / 3 → 3 (dual-class — Class B 20 votes/share, Thrive Capital [Josh Kushner] + co-founder Schlosser ~75% voting; political-conflict optics — Kushner family ties ↔ federal healthcare policy ที่ขับ ~100% revenue; CMS risk-adj methodology risk [$4.94B payable]; data privacy/cyber ของ 2.0M members' health data [Emma พลาด, Bear จับ]; offset: Bertolini ex-Aetna CEO = governance positive, board refreshed 2026; impact -5% ถึง -6%). Overall 4.95 / ~3.5 → 4.8/10 (MEDIUM-HIGH RISK). Total valuation overlay -9% (Emma -8% / Bear -10%) → ESG-adj Blended FV $19.20 → MOS -35.9%. ESG = legitimate materiality — governance discount (political-entanglement + dual-class) เป็นเหตุผลจริงที่ investors เรียก multiple discount",
    "customerConcentration": {
      "note": "ไม่มี single commercial customer — DTC insurer, revenue = premium จาก 2.96M individual members (Q2 2026). **De facto single point of failure: ~100% dependency ต่อ ACA marketplace + federal subsidy framework** (APTC pass-through + risk-adjustment via CMS; enhanced PTC หมดอายุ 1 ม.ค. 2026). ⚠️ flag > 20% — treat 'ACA policy' = single customer. State-level: Florida 1,179,934 (57.8%) / Texas 358,910 (17.6%) / Georgia 218,746 (10.7%) / other ~17 states ~13.9% (SEC 10-K FY2025). ไม่มี Medicaid/MA diversification (ต่างจาก CNC/ELV/MOH)"
    },
    "geographyRevenue": {
      "unitedStates": "100% — pure US ACA individual marketplace; ไม่มี geopolitical/FX/China exposure (relative positive ใน regime TC)",
      "international": "0%",
      "china": "0% — แต่ intra-US state concentration HIGH: Florida = 57.8% ของสมาชิก = single-state single-point-of-failure (rate review, market-exit rules, state exchange decisions)"
    },
    "revenueSegments": [
      {
        "label": "Net premium — ACA individual marketplace + small-group",
        "value": 98
      },
      {
        "label": "+Oscar B2B platform licensing + Oscar Medical Group",
        "value": 2
      }
    ],
    "revenueSegmentsNote": "TTM: Net Premium $15,041M (98% ของ revenue $15,319M) / +Oscar B2B + Oscar Medical Group ~2%. +Oscar B2B = higher-margin, ไม่แบก insurance risk — แต่ยัง unproven scale (ไม่ใช่ reportable segment). MLR (medical loss ratio) เป็น P&L driver หลัก — 6M 2026 = 75.0%, FY2026 guide 81.5-82.5%",
    "competitorData": [
      {
        "ticker": "OSCR",
        "company": "Oscar Health (subject)",
        "revenueGrowth": 42.8,
        "operatingMargin": 4.11,
        "marketCap": 9240
      },
      {
        "ticker": "CNC",
        "company": "Centene (Ambetter — #1 ACA individual)",
        "revenueGrowth": 12.9,
        "operatingMargin": 1.86,
        "marketCap": 31784,
        "strengths": "scale มหาศาล (~$160B revenue), diversified (Medicaid + MA + ACA), historically P/E 10-12x, ACA leadership via Ambetter",
        "weaknesses": "TTM net margin -2.83% (loss) — MLR blowout; slow-moving; ACA leadership = exposure ไม่ใช่ moat ตอนนี้",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "MOH",
        "company": "Molina Healthcare",
        "revenueGrowth": 1.8,
        "operatingMargin": 0.7,
        "marketCap": 10376,
        "strengths": "~$40B revenue, government-focused, long profit track record, disciplined underwriting",
        "weaknesses": "net margin -0.02% (near breakeven) — เพิ่งโดน cost shock; growth +1.8% เท่านั้น",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "ELV",
        "company": "Elevance Health",
        "revenueGrowth": 6.3,
        "operatingMargin": 3.79,
        "marketCap": 85130,
        "strengths": "large diversified managed care ($199B revenue), net margin +2.47%, P/E 10-14x, brand (Blues licensee)",
        "weaknesses": "Health Benefits op margin 5.0% → 3.6% YoY (จุดชนวน sector selloff); slow growth +6.3% — OSCR normalized op margin จะ 'ใกล้ ELV' ไม่ dominant",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "ALHC",
        "company": "Alignment Healthcare (Medicare Advantage insurtech)",
        "revenueGrowth": 37.2,
        "operatingMargin": 1.22,
        "marketCap": 2780,
        "strengths": "closest growth comp (+37.2%), insurtech model, recently profitable (net margin +0.89%)",
        "weaknesses": "Medicare Advantage (ต่าง sub-market จาก OSCR's ACA); op margin 1.22% thin; small ($2.78B); ไม่ได้ premium P/B แบบ OSCR",
        "threatLevel": "LOW-MEDIUM"
      }
    ],
    "bullFlipTriggers": [
      "Multi-year (≥3yr) clean ePTC extension signed into law — ไม่มี $25 min premium, ไม่มี aggressive FPL cap → base case shift, FV → $28-32",
      "2027 open-enrollment actuals (ธ.ค. 2026 – ม.ค. 2027): Oscar membership decline ≤ 5% YoY (vs -15-25% feared) → ICHRA + share gains offset cliff เป็นจริง",
      "ราคา ≤ $18-20 — MOS ≥ 15% บน Blended FV + Kelly turns positive + downside-protected",
      "Sept 16 Investor Day: FY2027 guide op margin ≥ 5.0% AND H2 2026 MLR ≤ 82% → through-cycle margin structural, justify 13x",
      "+Oscar B2B disclosed เป็น reportable segment ที่ ≥ $500M revenue run-rate + ≥ 20% operating margin → real software moat, re-rate justified"
    ],
    "bearFlipTriggers": [
      "ไม่มี ePTC legislation ผ่านเป็นกฎหมายภายใน Nov 1, 2026 (เริ่ม 2027 open enrollment) → full-cliff probability → FV → $12-15",
      "H2 2026 MLR prints > 86% (CNC/ELV-style cost shock) → re-pricing discipline ล้มเหลว → FV → $13-16",
      "2027 membership guidance (Sept 16 Investor Day หรือ Q3 call) implies ≥ 15% enrollment decline → revenue deleverage → FV → $14",
      "MLR rebate accrual หรือ risk-adjustment payable dispute/restatement ตัด FY2026 net income > 15%",
      "Florida regulatory action — mandated rate cut / market-conduct action (57.8% membership exposure)"
    ],
    "thesisInvalidation": "Oscar posts a GAAP operating loss ในไตรมาสใดๆ ของ FY2026-2027 แม้เป็น favorable 2026 pricing year → premise 'MLR discipline เป็น structural' ผิด → กลับสู่ pre-2025 volatility, P/B 4.5x invalidated ทั้งหมด → FV → book ~$7 → re-analysis required. OR (upside invalidation): clean permanent ePTC extension + Oscar sustains > 5% op margin 4+ ไตรมาสติดต่อกัน → bear thesis (policy-binary + not-structural-growth) ผิดทางบวก → re-rate $35+ → re-analysis required",
    "unitEconomics": {
      "ruleOf40": "N/A — insurer ไม่ใช้ Rule of 40 (SaaS metric). Insurer-relevant: MLR 6M 2026 75.0% / FY guide 81.5-82.5%; SG&A ratio ต่ำกว่า legacy Blues (tech advantage); combined ratio ~96-100% through-cycle",
      "nrr": "N/A — ACA re-shop ทุก open enrollment, switching cost ~0",
      "ltvCac": "N/A",
      "cacPayback": "N/A",
      "sbcPctRevenue": "0.49% (SBC TTM $75.2M) — LOW, DCF Cash Flow Consistency Rule ไม่ยิง",
      "note": "Membership 2,963,002 Q2 2026 (~2.96M, +46% YoY, Atlas-corrected); ACA share 6.3% → 9.2% ใน 2 ปี (gaining, แต่ total-market pie หด -21-26%). Premium-to-surplus 7.4x (vs normal insurer 3-5x = thin capitalization); equity multiplier 5.46x; through-cycle ROE 16-18% (favorable-year 26.8% = artifact). risk-adjustment payable $4.94B = 54% ของ total liabilities. ความเสี่ยง = policy binary + P&L cyclicality + valuation — ไม่ใช่ accounting fraud"
    },
    "fvVerifiedDate": "2026-09-01",
    "priceUpdated": "2026-09-01"
  },
  {
    "ticker": "ZETA",
    "company": "Zeta Global Holdings Corp.",
    "date": "2026-09-01",
    "version": "v1 (Morgan QA CONDITIONAL PASS — Data Quality 8.0/10)",
    "sector": "US Adtech / Martech — data + AI + omnichannel activation platform สำหรับ enterprise CMO",
    "bucket": "GROWTH",
    "price": 30.88,
    "recommendation": "AVOID / HOLD-WAIT FOR PULLBACK — NO DEPLOY",
    "blendedFV": 19.16,
    "esgAdjFV": 17.53,
    "mos": "-38.0%",
    "mosPct": -38,
    "mosPctEsgAdj": -43.2,
    "conviction": 5.5,
    "convictionEmma": 4.5,
    "convictionQuinn": 5,
    "convictionBear": 7,
    "convictionAvg": 5.5,
    "targetBull": 37,
    "targetBase": 19,
    "stopLoss": 14.8,
    "pwEV": 19.58,
    "pwEvBear": 13.5,
    "beta": 1.39,
    "sharpe1Y": -0.32,
    "forwardSharpe": -0.32,
    "maxDrawdown": "-62% historical peak-to-trough ($38.20→$14.37); -34% single-event (Culper day, Nov 2024); est. -40% ถึง -55% forward 12M stress",
    "kelly": "0% ทุก fraction (Full / Half / Quarter). Forward E[R] 12M ≈ -12.8%, ≈ 25pp ต่ำกว่า CAPM hurdle; Forward Sharpe -0.32; Treynor -12.6%. Kelly พลิกบวกที่ราคา ~$19–20",
    "moat": "NARROW · durability ~7–10 ปี (Emma NARROW / Bear NARROW-capped / Quinn implicit NARROW). data network effect (partial — opt-in base จริง ~110M ไม่ใช่ 240M+ ตาม marketing material) + switching cost (real ไม่ absolute — NRR ~120%, super-scaled tenure 56 เดือน) — แต่ gross margin 59.5% ต่ำกว่า TTD ~16 จุด = ไม่มี structural cost edge; M&A-assisted growth = moat 'ซื้อมา' ไม่ใช่ compound organically",
    "esgRating": "Medium-High",
    "esgScore": 4,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "morganQA": "CONDITIONAL PASS (Data Quality 8.0/10, 0 HIGH / 3 MEDIUM / 4 LOW, reject type FORMAT). Price gate PASS ($30.88 Stockanalysis + $30.92 Yahoo + Morgan independent live $30.54, Δ < 5%). Market cap sanity 250.4M × $30.88 = $7,732M ✓. Blended FV 40/30/30 canonical verified — Charlie ปฏิเสธ fabricated 'IPS 2026-05-15 → 40/35/25' ใน base-prompt (Error #8/#9 prevention instance ต่อเนื่อง: ADI→GCT→MELI→CHYM→ZETA). DCF Cash Flow Consistency Rule: SBC 12.4% > 10% → ยิง; ทั้ง 3 analysts NOPAT-based FCFF; Emma single FV $21.50 vs Quinn $21.71 gap +1.0% << 25% → reconciliation table ไม่บังคับ (Emma flag methodology band ภายใน framework ตัวเอง ~40% — disclosed). M-1 (Competitor Profiles subsection) + M-3 (CFA footnotes 5 headings) → Charlie แก้แล้ว. M-2 (Emma esgBreakdown block stale {e:8,s:4,g:3,overall:4.3}) + L-1 (competitorData array) → Leo embed reconciled {e:7.5,s:3.5,g:2.75,overall:4.0} + build competitorData. ไม่มีข้อไหนเปลี่ยน verdict.",
    "sp500Reference": 7688.39,
    "sp500ReferenceNote": "7,688.39 (2026-08-31 close — last completed session; agent_notes/atlas/2026-09-01_regime.md § Single Source of Truth; Yahoo Finance -23.37/-0.30% + TradingEconomics 7,688.30 cross-check; prior close 7,711.76 Aug 28. Sept 1 close ยังไม่มี ณ analysis time)",
    "revenueGrowthYoY": 35,
    "revenueGrowthNote": "+35% total YoY (TTM) / +25% organic (ex-M&A ex-political candidate revenue). ~10pp ของ total growth มาจาก M&A (LiveIntent/Marigold). FY2026 guide +39% total / +25% organic ex-political",
    "entryZone": "$17–20 (mid $18.50) — ต้องได้ MOS ≥ 15% vs Blended FV $19.16 AND Bull Flip Trigger ยืนยัน (Davoodi settle ≤ $75M / GAAP op margin > 10% 2Q / Regime กลับ RISK-ON). จาก entry mid $18.50 → Blended FV $19.16 = CAGR +1.2%/ปี (ต่ำกว่า risk-free — ต้องรอราคา ≤ $16.30 หรือ bull-flip)",
    "positionSize": "0% — FAIL Growth conviction gate (avg 5.5 < 6.5) + FAIL Growth MOS Gate (Method 1 Reverse DCF implied CAGR ~1.3–1.5× consensus > 1.2×; Method 2 EV/Rev percentile split-fail Emma 85th / Quinn 55–65th) + absolute MOS -38.0% + **Regime TRANSITIONAL-CAUTIOUS → Force Deploy SUSPENDED, ห้าม open new position ทั้งหมด** (Atlas judgment override — US-Iran strike / oil spike / Fed hike priced Sept FOMC)",
    "keyThesis": "ZETA = enterprise marketing platform (proprietary Identity Graph + AI/agentic layer + omnichannel activation) — ธุรกิจ execute ได้จริง (20 ไตรมาสติด beat-and-raise, organic +25%, NRR ~120%, adj EBITDA margin 20.7% +170bps, Q2'26 GAAP-positive ไตรมาสแรก). แต่ราคา $30.88 (YTD +52%, ห่าง 52W high 0.5%, EV/Revenue 4.9x = premium สูงสุดในกลุ่ม independent adtech/martech) price in ทศวรรษของการโต ≥ 17% + operating margin 18–21% ที่ ZETA ไม่เคยทำได้ (GAAP op margin TTM 3.4%, gross margin ลดจาก 63% → 59.5%). SBC TTM $194.5M = 12.4% ของรายได้ (+19% YoY) → GAAP breakeven — owner FCF จริง ~$30M ไม่ใช่ reported $224M (overstate 6–7×). Q2'26 GAAP EPS $0.03 พลาด consensus ~$0.20. Davoodi v. Zeta class action — MTD DENIED 8 ก.ค. 2026 → discovery active; บริษัทถอนคำว่า 'opted-in' ออกจาก filings เอง. Growth MOS Gate FAIL + Conviction 5.5 < 6.5 + Regime TC. 7th consecutive 'priced-for-perfection' NO-DEPLOY (MU/CRCL/ADI/MELI/GCT/CHYM→ZETA). ไม่ใช่ hard AVOID — net cash + FCF+ + execution track record จริง = 'great business, wrong price, wrong macro window'. Scout Round 26 price ($23.50 '2.8x P/S discount') STALE — ราคาจริง $30.88 near-ATH, thesis เปลี่ยนทั้งหมด",
    "topRisk": "Quality of earnings + valuation-priced-for-perfection — SBC $194.5M (12.4% rev, +19% YoY H1) >> Operating Income $53.4M >> Net Income -$2.17M; owner FCF จริง ~$30M ไม่ใช่ reported $224M. Reverse DCF ที่ $30.88 = implied 10-yr revenue CAGR 17.6–19.5% + terminal EBIT margin 18% ที่ ZETA ไม่เคยแตะ. Sensitivity Matrix (10-yr Rev CAGR × Terminal EBIT margin): 7/25 cells (28%) เท่านั้นที่ justify $30.88 — ต้องการ margin ≥ 18% (peak) AND CAGR ≥ 17% sustained 10 ปี พร้อมกัน. Bear P-W EV $13.50 (MOS -56.3%). Davoodi discovery: settlement estimate $125–175M + moat-impairment tail (opt-in base จริง ~110M vs claimed '240M+'). Severe scenario (systemic data-sourcing problem + settlement > $200M) → $6–7",
    "reportFile": "../reports/ZETA_2026-09-01.md",
    "businessSummary": {
      "oneLiner": "Enterprise marketing platform — รวม proprietary consumer Identity Graph + AI + omnichannel activation (email/CTV/social/search/display) ขายให้ CMO องค์กรเป็นสัญญารายปี + media pass-through",
      "analogy": "เหมือน Adobe/Salesforce Marketing Cloud แต่เน้น first-party identity data + ซื้อ media inventory มา activate เอง (เก็บ margin บางๆ บนยอดที่ไหลผ่าน — revenue โตเร็วแต่ gross margin เจือจาง)",
      "moneyFlow": [
        "Subscription / platform fees — CMO องค์กรจ่ายค่าเข้าใช้ Zeta Marketing Platform เป็นสัญญารายปี (data + AI + campaign orchestration)",
        "Media & data pass-through — ZETA ซื้อ ad inventory/data แล้ว activate เก็บ margin บางๆ บนยอดที่ไหลผ่าน — ทำให้ headline growth สูงแต่ gross margin เจือจาง (59.5%)",
        "Identity Graph licensing — ขายการเข้าถึง/enrichment ของ consumer identity data (~110M opt-in email + device/behavioral signals)",
        "Outcome/usage-based pricing — บางสัญญาผูกกับ consumption (56% ของ CMO shift ไป consumption pricing)",
        "M&A roll-up — LiveIntent 2024 (~$250M), Marigold — เพิ่ม scale + headline growth"
      ],
      "whyDifferent": "ต่างจาก pure DSP (TTD) — มี first-party Identity Graph + AI/agentic layer + OpenAI/Snowflake/Palantir partnerships; NRR ~120%, super-scaled tenure 56 เดือน = switching cost จริง — แต่ opt-in base จริง ~110M ไม่ใช่ 240M+ ที่โฆษณา",
      "simpleRisk": "ราคา near-ATH price in ความสมบูรณ์แบบ (7/25 cells) — SBC 12.4% รายได้ทำให้ GAAP breakeven แม้ adj EBITDA 'กำไร'; owner FCF จริง ~$30M; Davoodi class action เข้า discovery (opt-in scope misrepresent); gross margin ลด 63%→59.5% = mix shift ไป lower-margin pass-through; Regime TRANSITIONAL-CAUTIOUS"
    },
    "thesisBullets": [
      {
        "title": "ราคา price in ความสมบูรณ์แบบ",
        "why": "Reverse DCF ที่ $30.88 = implied 10-yr revenue CAGR 17.6–19.5% + terminal EBIT margin 18% ที่ ZETA ไม่เคยแตะ (GAAP op margin TTM 3.4%). Sensitivity 7/25 cells (28%) justify — ต้อง margin ≥ 18% AND CAGR ≥ 17% sustained พร้อมกัน"
      },
      {
        "title": "Quality of earnings — SBC wedge",
        "why": "SBC TTM $194.5M = 12.4% ของรายได้ (+19% YoY) >> Operating Income $53.4M >> Net Income -$2.17M. Q2'26 GAAP EPS $0.03 พลาด consensus ~$0.20. owner FCF จริง ~$30M ไม่ใช่ reported $224M (overstate 6–7×). 'Rule of 64' = company metric ใช้ M&A-inflated 44% growth ไม่ใช่ organic 25%"
      },
      {
        "title": "Davoodi v. Zeta — MTD DENIED, discovery active",
        "why": "8 ก.ค. 2026 Judge Ho ปฏิเสธ motion to dismiss (29 หน้า) → discovery. Allegation ที่ survived = misrepresent scope ของ opt-in consent เบื้องหลัง '240M+' (จริง ~110M); บริษัทถอนคำว่า 'opted-in' ออกจาก filings เอง. Settlement estimate $125–175M + moat-impairment tail"
      },
      {
        "title": "M&A-boosted headline + goodwill 57% equity",
        "why": "~10pp ของ +35% total growth มาจาก M&A (LiveIntent/Marigold). goodwill $524.7M = 57% ของ equity. 2027 organic comps (ex-M&A ex-political) เสี่ยง decel → 18–20% → Growth-bucket gate pressure"
      },
      {
        "title": "Asymmetry แย่ — near-ATH, Street upside ~0–13%",
        "why": "YTD +52%, ห่าง 52W high 0.5%. Street avg 12M PT ~+6% เหนือราคา (BofA $34 / Citi $35 = ปลายบน fair range); Freedom Broker downgrade Buy→Hold (5 ส.ค.). Regime TRANSITIONAL-CAUTIOUS + Fed hike priced Sept = multiple compression ต่อ high-P/E growth"
      }
    ],
    "esgBreakdown": {
      "e": 7.5,
      "s": 3.5,
      "g": 2.75,
      "overall": 4
    },
    "esgBreakdownNote": "Reconciled จาก report §ESG (Emma / Bear → Reconciled): Environmental 8 / 7 → 7.5 (asset-light; compute/data-center energy indirect เท่านั้น). Social 4 / 3 → 3.5 (consumer-consent litigation = data-ethics issue ที่ core asset ตั้งอยู่บน consent basis ที่กำลังถูกฟ้อง; privacy-regulatory TAM risk). Governance 3 / 2.5 → 2.75 (dual-class controlled company — Steinberg > 50% voting; active securities class action Davoodi v. Zeta [MTD DENIED → discovery, C-suite defendants]; aggressive non-GAAP 'Rule of 64'; goodwill $524.7M = 57% ของ equity; SBC 12.4% rev + rising). Overall 4.3 / 3.5 → 4.0/10 (MEDIUM–HIGH RISK). Valuation impact reconciled -8.5% (Emma -6% / Bear -11%) → ESG-adj Blended FV $17.53 → MOS -43.2%. Emma structured-data block ยัง stale {e:8,s:4,g:3,overall:4.3} — Leo embed จาก reconciled report ตาม Morgan M-2 (ESG structured-block staleness ซ้ำต่อจาก TLS/CRCL/ADI/MELI/GCT/CHYM — instance ที่ 7)",
    "customerConcentration": {
      "note": "ไม่มี single customer > 10% flag ใน 10-Q (Emma notes). ZETA report scaled (>$100K/yr) + super-scaled (>$1M/yr) customer counts เท่านั้น; largest vertical ~22% ของ revenue = diversified ไม่ใช่ single-account risk. Supplier concentration: พึ่ง walled-garden inventory (Meta/Google) + third-party data source ที่ถูก privacy regulation กดดัน"
    },
    "geographyRevenue": {
      "unitedStates": "~90%+ — US-centric enterprise martech (Atlas Section K estimate — ไม่มี exact breakdown ใน filing)",
      "international": "~<10%",
      "china": "~0% — ไม่มี exposure"
    },
    "revenueSegments": [
      {
        "label": "Subscription / platform fees + Identity Graph licensing (est.)",
        "value": 58
      },
      {
        "label": "Media & data pass-through (est.)",
        "value": 42
      }
    ],
    "revenueSegmentsNote": "ZETA ไม่ disclose software-vs-media split ชัดเจนใน filing — ตัวเลข est. จาก gross margin trajectory (59.5% TTM, ลดจาก 63% = mix shift ไป pass-through) + Emma peer work. Political candidate revenue ~$15M (~1% ของ revenue, 2026 midterm) — immaterial ต่อตัวเลขแต่เป็น 2027 comp headwind เล็กน้อย",
    "competitorData": [
      {
        "ticker": "ZETA",
        "company": "Zeta Global (subject)",
        "revenueGrowth": 35,
        "operatingMargin": 3.4,
        "marketCap": 7750
      },
      {
        "ticker": "TTD",
        "company": "The Trade Desk",
        "revenueGrowth": 11.6,
        "operatingMargin": 19.6,
        "marketCap": 6220,
        "strengths": "independent DSP ที่ใหญ่สุด, buy-side transparency, CTV programmatic leadership, GAAP op margin 19.6% + gross margin ~80% (สูงกว่า ZETA ~20pp)",
        "weaknesses": "growth ชะลอเหลือ +11.6%, 'shrinking addressable market' narrative, ไม่มี first-party identity asset ระดับ ZETA; market cap เคย ~$140B → ~$6.2B = template ของ multiple compression",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "CRTO",
        "company": "Criteo",
        "revenueGrowth": -4.2,
        "operatingMargin": 9.3,
        "marketCap": 865,
        "strengths": "retail media network pivot, commerce media heritage, GAAP op margin 9.3% (positive)",
        "weaknesses": "revenue หด -4.2%, cookie-deprecation legacy exposure, brand เก่า — cautionary tale ของ adtech ที่ไม่ปรับตัว",
        "threatLevel": "LOW-MEDIUM"
      },
      {
        "ticker": "BRZE",
        "company": "Braze",
        "revenueGrowth": 27,
        "operatingMargin": -15.3,
        "marketCap": 3840,
        "strengths": "customer engagement / lifecycle messaging ชั้นนำ, developer-friendly, NRR สูง, growth +27% — direct comp ที่ CDP/engagement budget ของ CMO เดียวกัน",
        "weaknesses": "GAAP operating margin -15.3% (เผาเงินหนัก), scope แคบกว่า (messaging ไม่ใช่ full-stack data+media)",
        "threatLevel": "MEDIUM-HIGH"
      },
      {
        "ticker": "APP",
        "company": "AppLovin",
        "revenueGrowth": 60.6,
        "operatingMargin": 77.4,
        "marketCap": 104450,
        "strengths": "mobile ad monetization + AI engine (AXON), GAAP op margin 77.4% + growth +60.6% = best-in-class ทั้งสองมิติ — พิสูจน์ว่า AI-driven adtech ทำ margin 70%+ ได้",
        "weaknesses": "concentrated ใน mobile gaming/app-install, ไม่เล่นใน enterprise CMO / omnichannel space — different arena (แต่ยกมาตรฐานที่ตลาดคาดหวัง)",
        "threatLevel": "LOW"
      }
    ],
    "bullFlipTriggers": [
      "ราคา ≤ $19–20 — MOS ≥ 15% บน Blended FV + downside-protected",
      "Davoodi settle ≤ $75M + discovery ไม่เจอ knowing-misrepresentation docs + ไม่มี FTC/regulator action",
      "GAAP operating margin > 10% TTM 2 ไตรมาสติด + organic growth ยังคง ≥ 25%",
      "SBC < 9% ของ revenue + share count flat YoY (dilution หยุด)",
      "Gross margin re-expand ≥ 62% + Regime กลับ RISK-ON"
    ],
    "bearFlipTriggers": [
      "Discovery เปิดเผย knowing-misrepresentation docs / settlement > $200M / FTC enforcement action",
      "Organic revenue growth < 20% (ไตรมาสใดๆ)",
      "Guidance cut หรือ revenue miss > 5%",
      "Gross margin < 57%",
      "Goodwill impairment หรือ debt-funded M&A > $300M / NRR < 105%"
    ],
    "thesisInvalidation": "Bull thesis invalid ถ้า ZETA ไม่สามารถ sustain ≥ 20% organic growth + ≥ 15% GAAP operating margin ภายใน 8 ไตรมาส. Bear thesis invalid ถ้า Davoodi dismissed หรือ settled < $50M โดยไม่มี admission AND GAAP op margin ทะลุ 12%+ sustained → re-analysis required",
    "unitEconomics": {
      "ruleOf40": "~64 ('Rule of 64' company metric: rev growth +44% M&A-inflated + adj EBITDA margin 20.7%) / ~46 ถ้าใช้ organic +25% + adj EBITDA margin 20.7% / ~39 ถ้าใช้ organic +25% + FCF margin 14.3%",
      "nrr": "~120% (super-scaled cohort)",
      "ltvCac": "N/A — ไม่ disclose",
      "cacPayback": "N/A",
      "sbcPctRevenue": "12.4% (SBC TTM $194.5M, +19% YoY H1) — HIGH, DCF Cash Flow Consistency Rule ยิง; net dilution ~1.5–2%/yr",
      "note": "20 ไตรมาสติด beat-and-raise; super-scaled customer tenure 56 เดือน; Gross Margin TTM 59.5% (ลดจาก 63% — mix shift ไป pass-through); GAAP Operating Margin 3.4% (vs TTD 19.6%); Net Income TTM -$2.17M (SBC wedge); FCF TTM $224M reported แต่ owner FCF ≈ $30M หลังหัก SBC. ความเสี่ยง = valuation + regime + litigation-overhang — ไม่ใช่ broken business"
    },
    "fvVerifiedDate": "2026-09-01",
    "priceUpdated": "2026-09-01"
  },
  {
    "ticker": "CHYM",
    "company": "Chime Financial, Inc.",
    "date": "2026-08-31",
    "version": "v1 (Morgan QA CONDITIONAL PASS — Data Quality 8/10)",
    "sector": "US Consumer Fintech / Neobank (interchange-fee-based digital banking for underbanked / paycheck-to-paycheck)",
    "bucket": "GROWTH",
    "price": 33.2,
    "recommendation": "AVOID / HOLD-WAIT — NO DEPLOY",
    "blendedFV": 22.3,
    "esgAdjFV": 21.07,
    "mos": "-32.8%",
    "mosPct": -32.8,
    "mosPctEsgAdj": -36.5,
    "conviction": 4.83,
    "convictionEmma": 4,
    "convictionQuinn": 4.5,
    "convictionBear": 6,
    "convictionAvg": 4.83,
    "targetBull": 38,
    "targetBase": 22,
    "stopLoss": 15.6,
    "pwEV": 24.47,
    "pwEvBear": 19.85,
    "beta": 1.7,
    "sharpe1Y": 0.15,
    "forwardSharpe": 0.15,
    "maxDrawdown": "-64.7% (since IPO; -53.5% ex IPO-day spike)",
    "kelly": "Negative ทุก fraction (Full / Half / Quarter) → allocation 0%. E[3yr return] −26.3% (Quinn) = negative edge. Kelly พลิกบวกที่ราคา ~$24–25 หรือต่ำกว่า",
    "moat": "NARROW (weak) — Emma NARROW ~7–10 ปี / Bear NONE (ยอม 'weak Narrow') → reconciled NARROW-weak, durability ~5–7 ปี. แหล่งหลัก = cost advantage (branchless serve underbanked) + brand — แต่ no pricing power พิสูจน์แล้ว (ARPAM +6% ขณะ revenue +27%), ไม่มี bank charter (ARPU ~1/3 SoFi), 64–70% รายได้บน Durbin regulatory arbitrage ที่มี pending adverse court case",
    "esgRating": "Medium-High",
    "esgScore": 5,
    "macroRegime": "RISK-ON",
    "morganQA": "CONDITIONAL PASS (Data Quality 8/10, 0 HIGH / 3 MEDIUM / 3 LOW, reject type SANITY_FAIL + soft RULE_VIOLATION). Price gate PASS ($33.20 Stockanalysis + $33.77 Yahoo + Morgan independent $33.36, Δ < 5%). Financial spot-check 5/5 PASS. Market cap sanity 378.6M × $33.20 = $12,570M ✓. Blended FV 40/30/30 canonical verified — report เปิดโปง fabricated 'IPS 2026-05-15 → 40/35/25' ใน Charlie base-prompt (Error #8/#9 prevention instance ต่อเนื่อง). DCF Cash Flow Consistency Rule: SBC 11.5% > 10% → ยิง; ทั้ง 3 NOPAT-based FCFF; Emma DCF base $21 vs Quinn base $26 gap +23.8% < 25% → reconciliation table ไม่บังคับ. 3 MEDIUM แก้ก่อน Leo embed: (1) Emma esgBreakdown block raw (e8/s5/g4/5.5) → embed reconciled {e:8,s:4.5,g:3.5,overall:5.0}; (2) ESG table Bear column → Bear notes §7 (E8/S4/G3); (3) Stop Loss $15.50 −20.5% → $15.60 −20.0% เป๊ะ. ไม่มีข้อไหนเปลี่ยน verdict.",
    "sp500Reference": 7711.76,
    "sp500ReferenceNote": "7,711.76 (2026-08-28 close — reuse agent_notes/atlas/2026-08-31_CHYM.md §A; ไม่มี trading session ใหม่ระหว่าง 2026-08-28 → 2026-08-31)",
    "revenueGrowthYoY": 26.4,
    "entryZone": "$18–21 (mid $19.50) — ต้องได้ MOS ≥ 15% vs Blended FV $22.30 AND Bull Flip Trigger ยืนยัน (Reg II resolution / GAAP-margin proof 2Q / member re-accel). จาก entry mid $19.50 → Blended FV $22.30 = CAGR +4.6%/ปี (modest — ต้องมี bull-flip เสริม)",
    "positionSize": "0% — FAIL Growth conviction gate (avg 4.83 < 6.5) + FAIL Growth MOS Gate 0/2 (Reverse DCF 1.24–1.42× consensus > 1.2×; EV/Rev + Fwd P/E ~90th pctile > 70th). Value cross-check ก็ FAIL ทั้ง 2 เงื่อน (MOS −32.8% << 15%; Conviction < 7.0). Regime RISK-ON 3/4 (Fed-hawkish overlay), 1.0x, Force Deploy active แต่ไม่มี candidate ผ่าน gate → ไม่ force",
    "keyThesis": "CHYM = neobank consumer-facing รายใหญ่สุดของสหรัฐฯ ที่พึ่ง interchange fees (~64–70% ของรายได้) ผ่าน partner banks (Bancorp + Stride) บน Durbin exemption. Q2'26 = GAAP-profitable quarter แรก, FCF TTM +$312M, net cash +$980M, member +20% — ธุรกิจจริง. แต่ที่ $33.20 เทรด ~50x forward P/E บน fundamental ที่แย่ที่สุดในกลุ่ม peer (revenue growth +26.4% ต่ำสุด + operating margin 15.2% ต่ำสุด vs SOFI/DAVE/NU/HOOD). Growth MOS Gate FAIL 0/2 + Conviction 4.83 < 6.5 + MOS −32.8% + Kelly 0%. Street mean 12M PT ~$33 ≈ spot = upside ~0% แม้จาก Street. Interchange แขวนบน Reg II 8th Circuit litigation ที่ผลลัพธ์สองทิศทาง. 6th consecutive 'priced-for-perfection' NO-DEPLOY (MU/CRCL/ADI/MELI/GCT→CHYM). ไม่ใช่ hard AVOID — net cash + FCF+ + NOL shield = downside floor จริง. Watchlist — Bull Flip ที่ ≤$24 + regulatory/margin proof",
    "topRisk": "Interchange regulatory binary (สองทิศทาง) — ~64–70% ของรายได้ = debit interchange บน Durbin exemption. Reg II ถูก ND District Court vacated ทั้งฉบับ (ส.ค. 2025, stay), 8th Circuit fully briefed ตั้งแต่ มี.ค. 2026, รอคำพิพากษา ไม่มีวันที่. ถ้า affirm vacatur → ธนาคารใหญ่เก็บ interchange ไม่ถูก cap → gap compression → CHYM เสีย relative advantage บนรายได้ส่วนใหญ่. Bear P-W EV $19.85 (MOS −40%). Sensitivity: 6/25 cells (24%) justify $33.20 — ต้องการ Revenue CAGR ≥ 20% AND terminal op margin ≥ 30% พร้อมกัน (best-in-cohort — CHYM ปัจจุบัน worst-in-cohort ทั้งสองมิติ)",
    "reportFile": "../reports/CHYM_2026-08-31.md",
    "businessSummary": {
      "oneLiner": "ธนาคารดิจิทัลไม่มีสาขา สำหรับคน underbanked / หาเช้ากินค่ำ — รายได้หลักมาจากค่าธรรมเนียม interchange ทุกครั้งที่ลูกค้ารูดบัตร debit",
      "analogy": "เหมือนแอพธนาคารที่ไม่มีสาขา ไม่คิดค่าธรรมเนียม overdraft — แต่เงินที่ได้มาจริงคือส่วนแบ่งค่าธรรมเนียมทุกครั้งที่ลูกค้ารูดบัตร (interchange ~1.5% ของยอด) แบ่งกับ partner bank",
      "moneyFlow": [
        "Interchange (~64–70% ของรายได้) — ทุกครั้ง member รูดบัตร debit ร้านค้าจ่าย interchange fee → Chime แบ่งกับ partner bank (Bancorp/Stride); partner bank <$10B assets → Durbin exemption → ไม่ถูก Reg II cap",
        "SpotMe (fee-free overdraft ถึง ~$200) — ขอ 'tip' แบบสมัครใจ (headline/regulatory tail risk)",
        "MyPay (earned-wage access), Credit Builder (secured card), ChimePlus (premium subscription)",
        "Platform / lending revenue (Instant Loans unsecured, +48% YoY) — ARPAM expansion vector แต่เพิ่ม credit risk",
        "เงินสดเหลือ ($1.16B liquid) เก็บ T-bills → other income เล็กน้อย; ไม่จ่ายปันผล"
      ],
      "whyDifferent": "largest US consumer neobank member base (10.4M primary-account) + brand ที่แข็งที่สุดในกลุ่ม underbanked/Gen-Z + branchless cost advantage — แต่ interchange-only model มี hard ARPU ceiling ที่ SoFi/NU (มี charter) ไม่มี",
      "simpleRisk": "64–70% ของรายได้แขวนบนช่องกฎหมาย (Durbin exemption) ที่มีคดีศาลค้างอยู่ (Reg II 8th Circuit) — ถ้าศาลตัดสินลบ Reg II ทั้งฉบับ ธนาคารใหญ่ก็เก็บ interchange ไม่ถูก cap เช่นกัน → Chime เสียความได้เปรียบ; + ไม่มี pricing power (ARPAM +6% ขณะ revenue +27%) + SBC 11.5% ของรายได้ ทำให้ GAAP net loss −$18.2M + credit-loss line โตเร็วกว่ารายได้"
    },
    "thesisBullets": [
      {
        "title": "Worst-in-cohort fundamentals @ premium multiple",
        "why": "revenue growth +26.4% (ต่ำสุด) + operating margin 15.2% (ต่ำสุด) vs SOFI (+40.9%/17.3%), DAVE (+48.6%/36.0%), NU (+44.3%/52.0%), HOOD (+38.3%/46.0%) — แต่เทรด forward P/E ~50x (สูงสุด, ~2x peer median). ตลาดไม่ได้ apply discount ที่ fundamental สมควรได้"
      },
      {
        "title": "Interchange concentration + regulatory binary สองทิศทาง",
        "why": "~64–70% ของรายได้ = debit interchange บน Durbin exemption. Reg II vacated ทั้งฉบับ (ส.ค. 2025, stay), 8th Circuit รอคำพิพากษา. affirm → gap exempt/non-exempt แคบลง → CHYM เสีย relative advantage. 'deregulation ดีต่อ fintech' เป็นสัญชาตญาณผิดในกรณีนี้"
      },
      {
        "title": "ไม่มี pricing power + ไม่มี bank charter",
        "why": "ARPAM +6% ขณะ revenue +27% = growth ทั้งหมดมาจาก member adds ไม่ใช่ monetization. ไม่มี charter (ต่างจาก SOFI) → ARPU ~1/3 SoFi, พึ่ง partner bank 2 ราย (Bancorp + Stride ~46% ของ receivables)"
      },
      {
        "title": "SBC wedge + credit-loss line โตเร็ว",
        "why": "SBC TTM $283.6M = 11.5% ของรายได้ → GAAP net loss −$18.2M ทั้งที่ op margin +15%. Q2'26 transaction & risk losses $103.3M (+16% QoQ vs revenue +4% QoQ); mix shift → Instant Loans unsecured ช่วง near-prime credit normalize"
      },
      {
        "title": "ราคา near-ATH, Street mean PT ≈ spot",
        "why": "+25% จาก IPO, −2.8% จาก 52W high — ไม่ใช่ pullback. Street consensus 12M PT mean ~$33.15 ≈ spot = Street เองก็เห็น upside ~0%; 'Buy' upgrades $38–45 = IPO-syndicate outliers (MS/Goldman = underwriters)"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 4.5,
      "g": 3.5,
      "overall": 5
    },
    "esgBreakdownNote": "Reconciled จาก report §ESG (Emma / Bear → Reconciled): Environmental 8 / 8 → 8.0 (digital-only, carbon footprint ต่ำ, immaterial). Social 5 / 4 → 4.5 (financial-inclusion positive แต่ monetize vulnerable paycheck-to-paycheck demographic; SpotMe tip + MyPay EWA fee criticism; CFPB $3.25M penalty + ≥$1.3M redress พ.ค. 2024; predatory-lending optics บน Instant Loans). Governance 4 / 3 → 3.5 (dual-class — co-founders Britt/King คุม voting power ~65–74% ด้วย economic stake เล็กกว่า; SBC $1,082M FY2025 spike; adjusted-metrics reliance; partner-bank concentration governance). Overall 5.5 / 5.0 → 5.0/10 (MEDIUM–HIGH RISK). Total ESG valuation impact reconciled ≈ −5.5% (Emma −5% / Bear −6%) → ESG-adj Blended FV $21.07 → MOS −36.5%. Emma structured-data block ยัง stale (e8/s5/g4/overall5.5) — Leo embed จาก reconciled report ตาม Morgan Issue #1 (ESG structured-block staleness ซ้ำต่อจาก TLS/CRCL/ADI/MELI/GCT)",
    "customerConcentration": {
      "note": "Members: ไม่มี member เดียว >1% ของรายได้ — fragmented (10.4M primary-account members). Partner-bank concentration: The Bancorp + Stride Bank ≈ 46% ของ receivables (10-Q; ~27% / 19%) — single point of failure ต่อ business model (ไม่มี charter สำรอง). ⚠️ flag > 20%. Card networks: Visa/Mastercard — interchange schedule dependency"
    },
    "geographyRevenue": {
      "unitedStates": "~100% — domestic-only neobank",
      "international": "~0%",
      "china": "~0% — ไม่มี exposure. Geopolitical Risk LOW (domestic) — แต่ Regulatory Risk HIGH: 100% ของ business แขวนบน US interchange/consumer-finance regulation (Durbin exemption, Reg II, CFPB, EWA classification)"
    },
    "revenueSegments": [
      {
        "label": "Payments (debit interchange + MyPay / out-of-network ATM fees)",
        "value": 64
      },
      {
        "label": "Platform / lending (Instant Loans, ChimePlus, other)",
        "value": 36
      }
    ],
    "revenueSegmentsNote": "Q2'26 10-Q: Payments revenue $430.0M (64%) / Platform-related $239.7M (36%) / total $669.8M. Interchange จริง ~60–65% ของ total (payments revenue ไม่ได้เป็น interchange 100% — มี MyPay fee, out-of-network ATM). Bear Data Integrity #2: Atlas '70% interchange' overstate เล็กน้อย",
    "competitorData": [
      {
        "ticker": "CHYM",
        "company": "Chime Financial (subject)",
        "revenueGrowth": 26.4,
        "operatingMargin": 15.2,
        "marketCap": 12570
      },
      {
        "ticker": "SOFI",
        "company": "SoFi Technologies",
        "revenueGrowth": 40.9,
        "operatingMargin": 17.3,
        "marketCap": 23310,
        "strengths": "มี bank charter → ARPU ~3x CHYM, NIM capture, lending + investing + wealth cross-sell; growth +40.9% เร็วกว่า CHYM; เป็น proof point ว่า charter model ชนะ interchange-only",
        "weaknesses": "op margin 17.3% ยังไม่สูง; beta ~2.17; rate-sensitive; แข่งตรงกับ CHYM ใน underbanked segment",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "DAVE",
        "company": "Dave Inc.",
        "revenueGrowth": 48.6,
        "operatingMargin": 36,
        "marketCap": 4260,
        "strengths": "growth +48.6% เร็วสุดในกลุ่ม, op margin 36% สูงกว่า CHYM 2x; ExtraCash + fee model ที่มี pricing power มากกว่า; Fwd P/E ~15x ถูกกว่า CHYM 3x",
        "weaknesses": "scale เล็กกว่ามาก ($4.3B market cap); micro-float; ExtraCash tip model มี regulatory tail เช่นกัน",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "NU",
        "company": "Nu Holdings",
        "revenueGrowth": 44.3,
        "operatingMargin": 52,
        "marketCap": 65500,
        "strengths": "op margin 52% (best-in-cohort), bank charter, monopoly-ish Brazil position, 100M+ ลูกค้า, credit underwriting ชั้นเยี่ยม; proof ว่า neobank operating leverage เป็น non-linear (op margin ~0% 2021 → 52% 2024)",
        "weaknesses": "LatAm/EM concentration; ไม่มี e-commerce/logistics; credit-cycle exposure; ไม่ได้แข่งใน US",
        "threatLevel": "LOW"
      },
      {
        "ticker": "HOOD",
        "company": "Robinhood Markets",
        "revenueGrowth": 38.3,
        "operatingMargin": 46,
        "marketCap": 75300,
        "strengths": "op margin 46%, growth +38.3%, crypto + options + Gold subscription monetization หลากหลาย; brand แข็งใน retail; net cash มาก",
        "weaknesses": "revenue ผูกกับ trading volume / crypto cycle; Fwd P/E ~40x+ ก็แพง; ไม่ใช่ pure neobank (brokerage-first)",
        "threatLevel": "MEDIUM"
      }
    ],
    "bullFlipTriggers": [
      "ราคา ≤ $24 — MOS บวก vs Blended FV + Kelly กลับเป็นบวก",
      "GAAP profitability พิสูจน์: 2 ไตรมาสติดกัน GAAP operating margin > 12% AND GAAP net income บวก (ไม่ใช่แค่ adjusted)",
      "Platform revenue > 35% YoY 2 ไตรมาสติด AND Instant Loans charge-off < 4% ผ่านไตรมาสที่ unemployment ขึ้น",
      "Fed 2023 debit-cap proposal (−30%) finalized → gap exempt/non-exempt กว้างขึ้น → interchange tailwind",
      "ARPAM growth re-accelerate > 12% YoY — proof ว่ามี monetization lever (ไม่ใช่ member-adds only)"
    ],
    "bearFlipTriggers": [
      "8th Circuit affirms ND vacatur ของ Reg II → interchange take-rate compression −15% → FV ~$13–15",
      "Transaction & risk losses > 18% ของ revenue 2 ไตรมาสติด (ปัจจุบัน ~15%)",
      "Bancorp หรือ Stride ได้ BaaS consent order / exit / renegotiate adverse",
      "Active member growth < 12% YoY หรือ management หั่น guidance",
      "Purchase volume growth < 10% YoY หรือ guide take-rate ลงอีก"
    ],
    "thesisInvalidation": "Bear ผิดถ้า ภายใน 4 ไตรมาส: GAAP op margin > 20% AND revenue growth > 22% AND Platform > 45% ของรายได้ (charge-offs contained) พร้อมกัน → CHYM เป็น top-quartile ทั้ง growth+margin → ~50x justified → FV > $35. Holder ผิดถ้า: Durbin exemption ถูก legislate ยกเลิก / ขยาย cap สู่ partner banks / partner-bank disruption / direct-deposit member count YoY ติดลบ 2 ไตรมาส. Data invalidation: credit-loss reserves ไม่พอ (allowance ~$70M vs receivables ~$115M = ~61% coverage) → restatement / surprise provisioning",
    "unitEconomics": {
      "ruleOf40": "~39% (Rev growth +26.4% + FCF margin 12.7%) — Borderline Fail (43% ถ้าใช้ adj EBITDA margin)",
      "nrr": "N/A — ไม่ disclose (implied cohort ~120%+)",
      "ltvCac": "~9.0x (Emma est., S-1/shareholder letter)",
      "cacPayback": "15–18 เดือน",
      "sbcPctRevenue": "11.5% (SBC TTM $283.6M) — HIGH, DCF Cash Flow Consistency Rule ยิง; net dilution ~1.5%/yr post-IPO",
      "note": "Active members 10.4M (+20% YoY); ARPAM $260 (+6% YoY) = ceiling ต่ำ ~1/3 charter peer; Gross Margin TTM 88.7%; Operating Margin GAAP 15.2% (worst-in-cohort vs peer median ~35%); Net Income TTM −$18.2M (SBC wedge). ความเสี่ยง = structural economics + regulatory binary + credit cycle — ไม่ใช่ accounting fraud"
    },
    "fvVerifiedDate": "2026-08-31",
    "priceUpdated": "2026-08-31"
  },
  {
    "ticker": "GCT",
    "company": "GigaCloud Technology Inc.",
    "date": "2026-08-30",
    "version": "v1 (Morgan QA CONDITIONAL PASS — Data Quality 7.5/10)",
    "sector": "B2B Cross-Border E-Commerce Marketplace + 3PL Hybrid (large-parcel merchandise — furniture / home appliances / fitness)",
    "bucket": "Growth",
    "price": 52.95,
    "recommendation": "HOLD / WAIT — NO DEPLOY",
    "blendedFV": 57.02,
    "esgAdjFV": 53.03,
    "targetBull": 92,
    "targetBase": 61,
    "stopLoss": 37,
    "convictionEmma": 6,
    "convictionQuinn": 6.5,
    "convictionBear": 6,
    "convictionAvg": 6.17,
    "mosPct": 7.7,
    "mosPctEsgAdj": 0.2,
    "pwEV": 66.58,
    "pwEvBear": 43.5,
    "beta": 1.64,
    "sharpe1Y": 0.14,
    "forwardSharpe": 0.14,
    "maxDrawdown": -55,
    "kelly": "Full +38% / Half +19% / Quarter +9.5% — POSITIVE ทุก fraction (first positive-Kelly name ตั้งแต่ spring BUYs AMD/MRVL). Quarter-Kelly เกิน IPS ceiling -> size capped by IPS ไม่ใช่ math. Bear counter: ถ้า true Bear probability >= 45% (Bear โต้ว่าควร) -> Kelly ~= 0",
    "moat": "NARROW (durability — Emma 7–10 ปี / Bear 5–7 ปี -> reconciled ~6–8 ปี). แหล่งหลัก = cost advantage จาก cross-border large-parcel logistics (US + Germany warehouses, ocean-freight contracts, drayage, last-mile network); de minimis repeal = tailwind จริง (warehoused-in-US model ได้เปรียบ vs Shein/Temu direct-parcel). Bear qualifier: เป็น 'rented moat' — warehouses = operating leases ($506.89M ASC 842), freight = spot/contract, one logistics vendor 17.4% = single point of failure. Network effects REAL แต่ EARLY/SHALLOW (12,823 buyers เล็กมาก, take rate 2.5% -> seller ไม่ locked-in). thin margins (GM 24% / op 11.7%) = limited pricing power; un-audited operational KPIs -> confidence ใน network-effect metrics จำกัด",
    "esgRating": "High Risk",
    "esgScore": 4.2,
    "macroRegime": "RISK-ON",
    "morganQA": "CONDITIONAL PASS (Data Quality 7.5/10, 0 HIGH · 3 MEDIUM · 4 LOW, reject type FORMAT + SOURCE_MISSING-adjacent). Independent price + financial verify ผ่านทั้งหมด (delta 0–2.5%; Yahoo $49.86 outlier quarantined, 3 clean sources ~$51–53 ยืนยัน). Blended FV weight 40/30/30 canonical verified — report + Bear ปฏิเสธ fabricated 'IPS 2026-05-15 -> 40/35/25' ที่ฝังใน task instruction (Error #8/#9 prevention — instance ที่ 2 ต่อจาก ADI). 3 MEDIUM = finalization/data-propagation defect (Competitor Profiles subsection หาย -> Charlie เพิ่ม; Emma structured block ESG e5/s5/g3/o4.3 stale -> Leo embed reconciled 4.75/4.75/3/4.2; class-action placeholder -> Charlie แทน verified text) — ไม่มีข้อไหนเปลี่ยน verdict หรือตัวเลข recommendation. DCF Cash-Flow Consistency: SBC 0.84% << 10% -> ไม่ยิง; Emma $60 vs Quinn $66.58 = +11% < 25% -> reconciliation table ไม่บังคับ (basis ระบุครบ).",
    "sp500Reference": 7711.76,
    "sp500ReferenceNote": "7,711.76 (2026-08-28 close — reuse agent_notes/atlas/2026-08-29_regime.md, Yahoo ^GSPC + WTOP exact match)",
    "revenueGrowthYoY": 22.86,
    "entryZone": "$44–48 (mid $46) — MOS >= 15–20% vs Blended FV + governance/micro-cap cushion; เข้าได้เมื่อ price pullback ถึง zone โดย thesis ไม่แย่ลง หรือ post-Q3 2026 earnings ที่ OCF/NI conversion + AR trend + GM ยืน -> conviction lift >= 6.5",
    "positionSize": "0% — Growth bucket conviction-gate failure: Revenue Growth +22.86% (borderline) PASS · Growth MOS Gate PASS 2/2 (cleanest ในรอบหลายเดือน) · Conviction 6.17 < 6.5 FAIL. Value cross-check ก็ FAIL (MOS +7.7% < 15% + Conviction < 7.0). Force Deploy active (RISK-ON) แต่ไม่มี candidate ผ่าน gate -> ไม่ force",
    "keyThesis": "GCT = 29%-ROE, net-cash ($10.34/sh), FCF-generative B2B marketplace + 3PL hybrid สำหรับสินค้าชิ้นใหญ่ (เฟอร์นิเจอร์) — compound revenue ~20%+ ในตลาดที่ flat (share gainer ในอุตสาหกรรมที่หดตัว), de minimis repeal = structural tailwind, Europe = growth engine ใหม่ (GMV +66%). P/E 12.5x, EV/EBITDA 8.8x, deep discount ~60–73% ต่อ peer median — Growth MOS Gate PASS ทั้ง 2 test (robust), Quinn P-W EV +25.7%, Kelly positive, 19/25 sensitivity cells. แต่ NO DEPLOY — conviction 6.17 < 6.5 gate เพราะ un-audited operational KPIs (GMV/buyers/sellers/take rate = self-reported, short-seller 2 ราย ตั้งคำถาม, class action SETTLED ไม่ใช่ dismissed, KPMG Huazhen auditor -> HFCAA tail) + governance 3/10 (dual-class 74.8% voting, CEO ขาย $26.5M/6mo ขณะ buyback $120M) + revenue lumpiness รุนแรง (SD YoY ~24pp, Q3 guide -5.9% QoQ) + Section 232 furniture tariff 25% ปัจจุบัน, step-up 30% เลื่อนเป็น 2027-01-01. 'first cheap-price, questionable-governance name' — mirror image ของ MU/CRCL/ADI/MELI. Precedent = TOST (2026-06-17). Watchlist ที่มี upside optionality จริง — ไม่ใช่ AVOID (net cash + FCF+ + 29% ROE = downside floor จริง ต่างจาก pre-profit small-cap TLS/EVLV)",
    "topRisk": "KPI-integrity / model risk (Existential — binary) — GMV / active buyers / 3P sellers / take rate ที่ขับ DCF ทั้งหมด = un-audited self-reported KPIs; short-seller 2 ราย (Culper 2023-09, Grizzly 2024-05) ตั้งคำถามเรื่อง 'authenticity of marketplace revenues'; class action settled $2.75M (ไม่ใช่ dismissed) ครอบคลุมข้อกล่าวหานี้ -> ยังไม่ถูกศาล clear; auditor KPMG Huazhen (China-based) -> HFCAA/PCAOB delisting tail. ถ้า KPIs overstate -> growth model โมฆะทั้งหมด (Thesis Invalidation), floor = net cash $10.34/sh + distressed 1P inventory ($12–18/sh). Bear P-W EV $43.50 (-17.8%); 3/3 sensitivity challenges (revenue decel / WC drain [H1'26 OCF/NI 33%] / margin compression) ทำ Blended MOS พลิกลบทั้งหมด",
    "reportFile": "../reports/GCT_2026-08-30.md",
    "businessSummary": {
      "oneLiner": "ตลาดกลาง B2B + บริษัทขนส่งข้ามพรมแดน ที่เชื่อมโรงงานสินค้าชิ้นใหญ่ในเอเชีย (ส่วนใหญ่จีน) กับผู้ค้าปลีก B2B ใน US/ยุโรป — เฟอร์นิเจอร์เป็นหลัก",
      "analogy": "Alibaba.com + บริษัทขนส่งทางเรือ + โกดังสินค้า รวมกัน สำหรับของชิ้นใหญ่ (โซฟา เตียง ตู้ อุปกรณ์ฟิตเนส) ที่ขายส่งข้ามทวีป",
      "moneyFlow": [
        "ขา 3P (service revenue ~32% ของ revenue) — เก็บค่าคอมมิชชั่น 1–5% ของ GMV + ค่าบริการโลจิสติกส์ (ขนส่งทางเรือ, ลากตู้, เก็บของในโกดัง, แพ็ก, ส่งถึงบ้านผู้ซื้อปลายทาง)",
        "ขา 1P (product revenue ~68%) — GCT ซื้อ inventory จากโรงงานมาสต๊อกเอง ($218M) แล้วขายต่อ — ทั้งบน platform ตัวเองและผ่าน Wayfair/Walmart/Amazon/Home Depot",
        "ของแต่ละชิ้นใหญ่และแพง (>$800/ชิ้น) -> เข้า US แบบ formal customs มาตลอด ไม่เคยพึ่ง de minimis -> de minimis ถูกยกเลิก = ข้อดีต่อ GCT",
        "เงินสดเหลือเอาไปซื้อหุ้นคืน ($120M authorization ใหม่) — ไม่จ่ายปันผล, zero financial debt, net cash +$377.83M"
      ],
      "whyDifferent": "เครือข่าย warehouse + ocean-freight + last-mile สำหรับสินค้าชิ้นใหญ่ข้ามทวีป (US + Germany) — de minimis repeal ทำให้ warehoused-in-US model ได้เปรียบเพิ่มขึ้น vs Shein/Temu direct-parcel; two-sided marketplace layer (3P GMV mix 55.2% trending up = margin-accretive)",
      "simpleRisk": "ตัวเลข operational (GMV / จำนวนผู้ซื้อ / จำนวนผู้ขาย / take rate) ที่ขับ valuation ทั้งหมด = บริษัทรายงานเอง ไม่มี auditor ตรวจ + เคยโดน short-seller 2 ราย ตั้งคำถาม + class action settled (ไม่ใช่ศาลยกฟ้อง); auditor อยู่ในจีน (HFCAA delisting tail); CEO ขายหุ้น $26.5M ใน 6 เดือน ขณะบริษัทซื้อหุ้นคืน; รายได้ผันผวนรุนแรง (โต +65% แล้ว +11% แล้ว guide ติดลบ); Section 232 furniture tariff 25% ปัจจุบัน step-up 30% ปี 2027 กด gross margin บางอยู่แล้ว 24%"
    },
    "thesisBullets": [
      {
        "title": "Cheap บน cash-flow math จริง",
        "why": "P/E 12.5x, EV/EBITDA ~8.8x, deep discount ~60–73% ต่อ peer median ทุก multiple; Growth MOS Gate PASS 2/2 (Reverse DCF robust ต่อ tenor ทุก WACC combo + Multiple Percentile bottom-third 3Y range); Reverse DCF บอกตลาด price GCT ที่ ~5% perpetual FCF growth เท่านั้น บน business ที่ revenue +23% TTM"
      },
      {
        "title": "Quality metrics แข็ง",
        "why": "ROE 29% (DuPont 10.6% margin x 1.15x turnover x 2.39x leverage), ROIC ~23% > WACC 13.5%, FCF ~= net income (1.01x — clean, no SBC add-back distortion), zero financial debt, net cash 19% ของ market cap; SBC/dilution = non-issue (diluted share count ลดลง)"
      },
      {
        "title": "KPI-integrity = binary model risk",
        "why": "GMV $1.74B / active buyers 12,823 / 3P sellers 1,465 / take rate = un-audited self-reported; short-seller 2 ราย ตั้งคำถามเรื่อง 'authenticity of marketplace revenues'; class action SETTLED $2.75M (ไม่ใช่ dismissed); auditor KPMG Huazhen (China) -> HFCAA tail. ถ้า KPIs overstate -> DCF ทั้งหมดโมฆะ, ไม่ใช่ discount 5%"
      },
      {
        "title": "Revenue lumpiness รุนแรง",
        "why": "SD YoY growth ~24pp; FY23 +44% -> FY24 +65% -> FY25 +11% -> H1'26 +28% -> Q3 guide -5.9% QoQ (decel รอบ 2 ใน 18 เดือน); FY2025 growth ทั้งหมด = Germany +65.5% ขณะ US 1P product -7.9% — engine เดียว ตลาดเดียว"
      },
      {
        "title": "Governance overhang + insider distribution",
        "why": "dual-class super-voting (founder Wu ~74.8% voting), 'controlled company' exempt majority-independent-board; CEO Wu 0 ซื้อ / 48 ขาย / 618,090 หุ้น / ~$26.5M ใน 6 เดือน ขณะ buyback $120M — systematic selling program ตั้งแต่ พ.ค. 2024, ไม่มีใครใน management ซื้อเพิ่ม"
      }
    ],
    "esgBreakdown": {
      "e": 4.75,
      "s": 4.75,
      "g": 3,
      "overall": 4.2
    },
    "esgBreakdownNote": "Reconciled จาก report §ESG (Emma / Bear -> Reconciled): Environmental 5 / 4.5 -> 4.75 (ocean-freight carbon intensity — freight ขาขึ้น = emissions exposure สูงขึ้น; warehouse energy; packaging waste; IMO decarbonization levy 2027+; ไม่มี SBTi target). Social 5 / 4.5 -> 4.75 (contractor last-mile labor; furniture product-safety/recall liability — 3P seller vetting อ่อน; Culper allegation เรื่อง photoshopped marketing photos + overstated headcount — ยังไม่มี independent clearance). Governance 3 / 3 -> 3 (dual-class super-voting Wu ~74.8% voting; 'controlled company' exempt; CEO insider selling 0 ซื้อ / 48 ขาย / $26.5M ใน 6 เดือน ขณะ buyback $120M; un-audited operational KPIs; 2 short-seller reports; class action SETTLED $2.75M ไม่ใช่ dismissed; auditor KPMG Huazhen -> HFCAA/PCAOB tail; Class A มี 12 holders of record; AR Customer A 21.7%). Overall 4.3 / 4.0 -> 4.2/10 (HIGH RISK). Total ESG valuation impact ~ -7% (Emma -5% / Bear -8-10%, midpoint-Bear per ADI precedent) -> ESG-adj Blended FV $53.03 -> MOS +0.2%. Emma structured-data block ยัง stale (e5/s5/g3/o4.3 + tariff '30% live/2026-01') — Leo embed จาก reconciled report ไม่ใช่ Emma block (ESG structured-block staleness ซ้ำครั้งที่ 5+ ต่อจาก TLS/CRCL/ADI/ETN/MELI)",
    "customerConcentration": {
      "note": "Revenue: No customer > 10.0% ของ total revenues (2025/2024/2023) — fragmented buyer base (12,823 B2B resellers, avg spend $136k). AR: Customer A = 21.7% ของ total AR (2025), Customer B = 13.3% — receivables กระจุก แต่ revenue ไม่กระจุก -> credit risk เฉพาะจุด. Supplier: one logistics service provider = 17.4% ของ total purchases (single logistics-vendor dependency — ocean-freight). Related-party revenue: FY2025 10-K ไม่มี material external related-party note (post-Culper cleanup) -> <5%, ไม่ flag (short-seller counter: 'หยุด disclose != หยุดมี' — un-verifiable)"
    },
    "geographyRevenue": {
      "unitedStates": "~65.5% (~$844.6M FY2025 — product $493.9M + service ~$350.7M) — core market, product revenue หดตัว -7.9% FY2025, ฟื้น H1'26 (+17%, ส่วนหนึ่งจาก Noble House acquisition)",
      "germanyEurope": "~25.0% (~$322.0M FY2025, +72% YoY) — growth engine เดียวของ FY2025; Europe 3P seller participation +400% YoY, GMV +66%",
      "japan": "~4% (~$52M, +12%)",
      "hongKong": "~1.5% (~$19.7M, +16% — platform commission attribution / server location)",
      "otherUKCanada": "~4% (~$51M, +100%+ จากฐานต่ำ)",
      "china": "~0% revenue-side (destination market เล็กมาก) — แต่ SUPPLY-side exposure HIGH: manufacturers 80%+ อยู่ในจีน -> Section 301 (priced) + Section 232 furniture tariff (25% ปัจจุบัน, step-up 30% เลื่อนเป็น 2027-01-01) + China retaliation/export-curb tail risk. Germany ~25% = FX translation drag (strong USD) + Europe furniture demand cycle exposure"
    },
    "revenueSegments": [
      {
        "label": "1P Product Revenue (own-inventory resale, on + off platform)",
        "value": 68
      },
      {
        "label": "3P Service Revenue (platform commission + logistics fees)",
        "value": 32
      }
    ],
    "revenueSegmentsNote": "ประมาณจาก TTM Jun'26: service revenue ~$476M / total revenue $1,467M ~= 32% service (3P) / 68% product (1P). 3P GMV mix = 55.2% ของ total GMV (จาก 52% Q2'25, trending up = margin-accretive). Total 3P monetization rate ~49% (all service rev / 3P GMV) — สูงเพราะ = 3PL fees ไม่ใช่ take rate (pure platform commission take rate ~2.5%) -> ยืนยัน GCT เป็น logistics-heavy hybrid ไม่ใช่ capital-light take-rate marketplace",
    "competitorData": [
      {
        "ticker": "GCT",
        "company": "GigaCloud Technology (subject)",
        "revenueGrowth": 22.86,
        "operatingMargin": 11.66,
        "marketCap": 1890
      },
      {
        "ticker": "W",
        "company": "Wayfair",
        "revenueGrowth": 7.5,
        "operatingMargin": 2.07,
        "marketCap": 14210,
        "strengths": "scale ใหญ่สุด ($12.9B revenue), brand B2C, logistics network (CastleGate), record adj EBITDA margin + revenue reaccel Q2'26; Wayfair Professional = B2B arm แข่งตรง; เป็น demand benchmark (+7.5% TTM = ตลาดเฟอร์นิเจอร์ flat)",
        "weaknesses": "op margin 2.07%, net margin -2.5%, GAAP แทบไม่ทำกำไร, beta ~2.98, leverage สูง; margin ต่ำ = ไม่มี pricing power ที่จะบีบ GCT",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "GLBE",
        "company": "Global-e Online",
        "revenueGrowth": 31.4,
        "operatingMargin": 14.3,
        "marketCap": 6710,
        "strengths": "asset-light (EV/Rev 5.6x, GM 45%), ROIC 39.7%, growth +31.4% เร็วกว่า GCT, Shopify partnership, beta 1.01; closest structural comp (cross-border e-comm enabler)",
        "weaknesses": "D2C ไม่ใช่ B2B, ไม่มี large-parcel logistics, P/E 46x แพง, พึ่ง Shopify concentration; คนละ segment (D2C fashion/apparel vs B2B large-parcel furniture)",
        "threatLevel": "LOW"
      },
      {
        "ticker": "ETSY",
        "company": "Etsy",
        "revenueGrowth": 6.7,
        "operatingMargin": 14.31,
        "marketCap": 7670,
        "strengths": "marketplace economics แท้ (GM 71.4%, take rate ~22%), brand แข็ง (handmade/vintage), FCF $649M, ROIC 26.4%; เป็น marketplace-economics benchmark ที่แสดงว่า pure-marketplace ควร margin สูงกว่า GCT มาก",
        "weaknesses": "growth +6.7% TTM, GMS declining, negative book equity (buybacks), consumer discretionary B2C; คนละตลาด",
        "threatLevel": "LOW"
      }
    ],
    "bullFlipTriggers": [
      "Cash conversion: 2 ไตรมาสติดกัน OCF/NI > 70% AND AR growth <= revenue growth -> พิสูจน์ growth เป็น cash-real ไม่ใช่ receivables-financed",
      "Insider: CEO Wu หยุดขาย 2 ไตรมาสเต็ม หรือปรากฏ net insider buying",
      "KPI verification: จ้าง Big-4 (non-China-affiliate) auditor หรือ third-party attestation ของ GMV + active-buyer KPIs",
      "Tariff + margin: Section 232 step-up ถูก 'ยกเลิก' (ไม่ใช่แค่เลื่อน) AND GM ยืน > 26% 2 ไตรมาสทั้งที่ freight สูง",
      "ราคา <= $44–46 โดย thesis ไม่แย่ลง -> MOS >= 20–25% บน Base $60 + governance cushion กลับมา"
    ],
    "bearFlipTriggers": [
      "Revenue: ไตรมาสใด miss > 10% vs guide midpoint หรือ YoY growth < 5%",
      "Revenue quality: DSO เพิ่ม > 2 ไตรมาสติด AND AR โต > 1.5x revenue growth rate",
      "Governance event: short report ใหม่ที่น่าเชื่อถือ / SEC comment letter / investigation disclosure บน KPIs หรือ related parties",
      "Margin: GM compression > 300bps YoY ไตรมาสใดก็ตาม (tariff/freight pass-through ล้มเหลว)",
      "Inventory: 1P inventory writedown/markdown > $15M หรือ inventory โต > 1.5x revenue growth 2 ไตรมาสติด",
      "Auditor: KPMG Huazhen ลาออก / going-concern / material weakness / PCAOB HFCAA determination"
    ],
    "thesisInvalidation": "Financial restatement หรือ confirmed material overstatement ของ GMV / active-buyer / take-rate KPIs -> growth model โมฆะทั้งหมด, DCF ไม่มีความหมาย, floor = net cash $10.34/sh + distressed 1P inventory ($12–18/sh) | Class action re-opened / new fraud finding ที่ survive MTD บน conduct หลัง 2024 | China export curb / retaliation ที่ตัด supply chain > 1 ไตรมาส",
    "unitEconomics": {
      "ruleOf40": "~33.6% (Rev growth TTM +22.9% + FCF margin 10.7%) — FAIL (< 40)",
      "note": "marketplace variant — ไม่ใช่ subscription-based. NRR/LTV/CAC = N/A (ไม่ disclose churn/cohort/S&M breakout). Active buyer growth +17.1% YoY (12,823); active 3P seller growth +26.1% YoY (1,465); GMV per active buyer $136,069. SBC dilution check: SBC 0.38–0.84% ของ revenue, diluted share count ลดลง (buybacks > dilution), FCF/NI = 1.01x -> no earnings-quality red flag on SBC (rare positive). ความเสี่ยง = cyclicality + WC swings + KPI reliability ไม่ใช่ accounting aggression"
    }
  },
  {
    "ticker": "MELI",
    "company": "MercadoLibre, Inc.",
    "date": "2026-08-29",
    "version": "v1 (Morgan QA Round 2 PASS)",
    "sector": "LatAm E-commerce + Fintech (Consumer Discretionary / Financials hybrid)",
    "bucket": "Growth",
    "price": 1966.25,
    "recommendation": "HOLD / WAIT — NO DEPLOY",
    "blendedFV": 1207,
    "esgAdjFV": 1085,
    "targetBull": 2350,
    "targetBase": 1163,
    "stopLoss": 940,
    "convictionEmma": 5,
    "convictionQuinn": 5,
    "convictionBear": 6,
    "convictionAvg": 5.33,
    "mosPct": -38.6,
    "mosPctEsgAdj": -44.8,
    "pwEV": 1240,
    "pwEvBear": 1158,
    "beta": 1.31,
    "sharpe1Y": 0.24,
    "forwardSharpe": 0.24,
    "maxDrawdown": -41.3,
    "kelly": "Full −186% / Half −93% / Quarter −47% — ติดลบทุกระดับ ไม่มี long position ที่ mathematically justified ที่ $1,966.25",
    "moat": "Wide franchise / Narrow economic moat — Bear reconciled: Wide logistics moat (Mercado Envios >90% in-network, same/next-day metros, 15-20yr durability) / Marketplace network effects Medium-contested (Shopee +$6B Brazil GMV ปีเดียว) / Fintech Narrow (NU op margin 52% แข่งตรง underwriting เหนือกว่า) / Data-underwriting Unproven (NPL near lows ขณะ book +75% = ยังไม่ผ่าน full LatAm credit cycle). ROIC 14.2% ≈ WACC 13% = zero economic profit ตอนนี้ — 'Narrow economic' เป็น forward bet ไม่ใช่ current reality",
    "esgRating": "Medium-High",
    "esgScore": 5.6,
    "macroRegime": "RISK-ON",
    "morganQA": "Round 2 PASS (Data Quality 9/10, HIGH 0 / MEDIUM 0 / LOW 0 outstanding). Round 1 soft FAIL (FORMAT, 3 MEDIUM + 4 LOW) → Charlie แก้ v1.1 (ESG structured-block sync note, Peer table +EV/EBITDA/ROE/Gross Margin, CFA footnotes 16/16, credit-book reconcile definitive, Porter's New Entrants High, Sensitivity axes align Quinn) → Round 2 cleared ทั้งหมด. Blended FV weight 40/30/30 canonical verified — report จับ + ปฏิเสธ fabricated rule 'IPS 2026-05-15 → 40/35/25' ที่ฝังใน Bear system prompt + task (Error #8 prevention ครั้งที่ 2 ต่อจาก ADI). DCF Cash Flow Consistency: Emma+Quinn NOPAT-based FCFF, gap 1.6% < 25% → ไม่ต้อง reconciliation table (process win — Atlas บังคับ cash-flow basis ใน Data Package)",
    "sp500Reference": 7711.76,
    "sp500ReferenceNote": "7,711.76 (2026-08-28 close — reuse agent_notes/atlas/2026-08-29_regime.md, Yahoo Finance ^GSPC; 2nd source 7,711.48 delta 0.004%)",
    "revenueGrowthYoY": 46,
    "entryZone": "$1,050–1,300 (mid $1,175) — เข้าได้เมื่อ price pullback ≤ $1,450 หรือ 2 ไตรมาส op-margin recovery ≥ 10% + ads segment disclosure ≥ $5B run-rate (Bull-flip conditional)",
    "positionSize": "0% — Growth bucket single-gate-failure: Revenue Growth +46% PASS · Growth MOS marginal PASS (Method 2 EV/Rev 3.05x 5Y low เท่านั้น — optical) · Conviction 5.33 < 6.5 FAIL. Kelly ติดลบทุกระดับ. Force Deploy active (RISK-ON) แต่ไม่มี candidate ผ่าน gate — Force Deploy ไม่ override gate",
    "keyThesis": "MELI = wide-moat LatAm super-app (logistics >90% in-network + Mercado Pago TPV $101B/Q + Mercado Crédito $16.4B book + ads), 30 ไตรมาสติด revenue growth >30%, dominant ~35% Brazil e-commerce GMV — แต่ราคา $1,966 อยู่เหนือ FV ของทั้ง 3 analyst (Emma $1,220 / Quinn $1,240 / Bear $1,158) 38–41%. op margin ยุบเหลือ 6.7% (Q2'26, −550bps YoY = deliberate anti-Shopee investment, ไม่มี guidance); WACC ~13% (US CAPM 9.76% + blended EM country risk premium ~4pp) ≈ ROIC 14.2% = zero economic profit ตอนนี้; reported FCF $12.4B = mirage (fintech float +$7.7B, owner FCF ~$1.9B). ไม่ใช่ AVOID — margin trough ไม่ใช่ peak, EV/Rev 5Y low, secular ไม่ใช่ cyclical, credible Bull $2,250+ exists. cyclical/rate-peak analog #4 ต่อจาก MU/CRCL/ADI แต่ setup ตรงข้าม (trough)",
    "topRisk": "Valuation / no-MOS — Blended FV $1,207 (MOS −38.6%) ต่ำกว่าราคาทั้ง 3 framework; 1/25 sensitivity cells justify ราคา; Base cell $1,143 = −42%. Downside (Bear + Extreme-Bear, 38% prob) → FV $300–$620 = −68% ถึง −84% (credit book $16.4B +75% YoY NPL 7.0% = late-cycle setup + Argentina mid-terms ต.ค. 2026 + Fed-hawkish DXY). Best realistic upside (Bull 20%) = $2,250 = แค่ +14%. Asymmetry ไม่ดีที่ราคานี้. Terminal operating margin (6.7% วันนี้ → 13-15% Base assumption) เป็น invisible management choice ที่ไม่มี guidance",
    "reportFile": "../reports/MELI_2026-08-29.md",
    "businessSummary": {
      "oneLiner": "ตลาดอีคอมเมิร์ซ + ระบบชำระเงิน + ธนาคารดิจิทัล + เครือข่ายโลจิสติกส์ ที่ครองตลาดละตินอเมริกา (บราซิล เม็กซิโก อาร์เจนตินา)",
      "analogy": "Amazon + PayPal + ธนาคาร + Kerry Express รวมกันในบริษัทเดียว แต่สำหรับละตินอเมริกา",
      "moneyFlow": [
        "ผู้บริโภคซื้อของบนแอป MELI — บริษัทเก็บค่าคอมมิชชั่น + ค่าโฆษณา + ค่าส่ง ~26% ของมูลค่าสินค้า (GMV $22B/ไตรมาส)",
        "จ่ายเงินผ่าน Mercado Pago — เก็บค่าธรรมเนียมรูดบัตร ~1% ของ TPV $101B/ไตรมาส + net interest margin จาก float",
        "ปล่อยกู้ผ่าน Mercado Crédito — credit book $16.4B (+75% YoY), กินส่วนต่างดอกเบี้ยหลังหักหนี้เสีย (NIMAL 20.7%) แต่แบก credit risk (NPL 7.0%)",
        "รายได้รวมเป็นกำไร: แต่ตอนนี้ op margin แค่ 6.7% (จาก ~13-16%) เพราะจงใจอุดหนุน free shipping + credit card + PIX discounts สู้ Shopee"
      ],
      "whyDifferent": "เครือข่ายโลจิสติกส์ที่ใหญ่ที่สุดในละตินอเมริกา (>90% ส่งเอง same/next-day ในเมืองใหญ่) + ecosystem 3-in-1 (ขายของ+จ่ายเงิน+กู้เงิน) + ข้อมูลธุรกรรมที่ใช้ underwrite สินเชื่อ — คู่แข่งต้องใช้ทุนและเวลาหลายปีจึงจะ replicate ได้",
      "simpleRisk": "จงใจกดกำไรเพื่อสู้ Shopee/Amazon/Shein และไม่มีใครรู้ว่ากำไรจะฟื้นเมื่อไหร่ (ไม่มี management guidance) + พอร์ตสินเชื่อโต 75%/ปี = เสี่ยงหนี้เสีย + 100% รายได้จาก EM (ไม่มี DM diversification)"
    },
    "thesisBullets": [
      {
        "title": "Margin recovery = ทั้ง thesis",
        "why": "op margin 6.7% Q2'26 (−550bps YoY) เป็น management choice; terminal margin 10% vs 13% vs 16% ทำ FV swing $640-$2,290 และไม่มี guidance timeline"
      },
      {
        "title": "ราคาแพงเทียบมูลค่า",
        "why": "Emma DCF $1,220 / Quinn P-W EV $1,240 / Bear P-W EV $1,158 vs ราคา $1,966 = MOS −38 ถึง −41%; Blended FV $1,207 (−38.6%); reverse DCF imply ~1.24× consensus growth = stretched"
      },
      {
        "title": "EV/Revenue 5Y low เป็นภาพลวง",
        "why": "3.05x = ต่ำสุด 5 ปี (vs 5.24x FY23 / 4.13x FY24 / 3.66x FY25) เพราะ margin trough ไม่ใช่ราคาถูก; EV/EBIT 37x, EV/EBITDA 27.5x = ไม่ถูกบน earnings basis"
      },
      {
        "title": "Credit book = quasi-bank risk",
        "why": "$16.4B +75% YoY, NPL 7.0%, provisioning $1.24B/ไตรมาส; MELI กลายเป็นธนาคารแต่ยัง valued แบบ growth-tech + เสี่ยง rate-cap regulation (Brazil card cap enacted 2024)"
      },
      {
        "title": "Moat แข็งแต่ไม่สร้างมูลค่า",
        "why": "franchise Wide (logistics durable 15-20 ปี) แต่ ROIC ยุบ 63.75%→14.2% ≈ WACC 13% = zero economic profit; MELI จ่าย margin 550bps ป้องกัน Shopee และยัง lose marginal share"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 4.5,
      "g": 6.5,
      "overall": 5.6
    },
    "esgBreakdownNote": "Reconciled (Bear challenge applied): Social 5 → 4.5 (responsible-lending บน credit book +75-91%/yr ให้ underbanked ในเศรษฐกิจเงินเฟ้อสูง, NPL 7% = setup เดียวกับที่ทำให้เกิด regulatory backlash ทั่วโลก; gig-worker reclassification Brazil 'PL dos Aplicativos'; LGPD บน 88M fintech users). Governance 7 → 6.5 (complex cross-border fintech entity structure Brazil/Argentina/Mexico/Cayman; credit book $16B external banking oversight จำกัด). Overall 6.0 → 5.6 (Medium-High Risk). Valuation impact −10% → ESG-adj Blended FV $1,085. ⚠️ Emma structured-data block ค้างค่า pre-Bear {e:6,s:5,g:7,overall:6.0} — ESG structured-block staleness ซ้ำครั้งที่ 5 (TLS/CRCL/ADI/...)",
    "customerConcentration": {
      "note": "ไม่มี concentration risk — fragmented marketplace (ล้าน SMB sellers + 60M+ consumers + 88M fintech MAU + 100M+ ecosystem users), single customer <<1% revenue. Risk = platform/seller ecosystem health + regulatory ไม่ใช่ key-account loss"
    },
    "geographyRevenue": {
      "brazil": "54.4% (~$5,530M Q2'26) — single-country concentration risk (BRL/USD ~5.19, fiscal, Selic 14% easing path); Q2'26 reported +59% มี FX tailwind vs +40% FX-neutral commerce",
      "mexico": "23.0% (~$2,337M) — +38% FX-neutral, กำลัง scale",
      "argentina": "18.1% (~$1,839M) — elevated tail risk (ARS step-devaluation, ~$20B external maturities 2026, mid-term elections ต.ค. 2026); reported +20% แต่ FX-neutral GMV +38% = underlying แข็ง",
      "otherLatAm": "~4.6% (~$463M — Chile, Colombia)",
      "china": "~0% — ไม่มี China exposure; 100% LatAm/EM, zero DM diversification. Fed hawkish + strong USD = direct translation drag ทุก segment"
    },
    "revenueSegments": [
      {
        "label": "Commerce",
        "value": 57
      },
      {
        "label": "Fintech (Mercado Pago + Crédito)",
        "value": 43
      }
    ],
    "revenueSegmentsNote": "ประมาณจาก Q2'26 commerce revenue $5.8B vs total net revenues & financial income $10.17B (~57% commerce / ~43% fintech). MELI ไม่ disclose segment operating margin แยกประเทศ",
    "competitorData": [
      {
        "ticker": "MELI",
        "company": "MercadoLibre (subject)",
        "revenueGrowth": 46,
        "operatingMargin": 8.26,
        "marketCap": 99680
      },
      {
        "ticker": "SE",
        "company": "Sea Limited",
        "revenueGrowth": 43.06,
        "operatingMargin": 8.24,
        "marketCap": 73110,
        "strengths": "closest structural analog (super-app: e-comm Shopee + fintech SeaMoney + gaming Garena); Garena gaming = cash cow อุด e-comm losses; Shopee บุก Brazil สำเร็จ (GMV ~$10B ≈ 40% ของ MELI, added ~$6B ปีเดียว); asset-lighter logistics",
        "weaknesses": "Garena revenue เสี่ยง concentration (Free Fire single-title); ไม่มี logistics moat ลึกแบบ MELI; fintech (SeaMoney) เล็กกว่า Mercado Pago มาก",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "NU",
        "company": "Nu Holdings",
        "revenueGrowth": 44.33,
        "operatingMargin": 52.02,
        "marketCap": 69080,
        "strengths": "pure-play LatAm neobank, op margin 52%, 100M+ ลูกค้า, low CAC, credit underwriting ชั้นเยี่ยม — proof point ว่า mature LatAm fintech ทำ margin 50%+ ได้; แข่งตรงกับ Mercado Pago/Crédito ใน banking layer",
        "weaknesses": "ไม่มี e-commerce/logistics; Brazil concentration; NIM เสี่ยงเมื่อ credit cycle turn",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "CPNG",
        "company": "Coupang",
        "revenueGrowth": 9.92,
        "operatingMargin": -1.7,
        "marketCap": 29690,
        "strengths": "logistics execution ระดับโลก (Rocket Delivery), Korea dominance, เริ่มขยาย Taiwan",
        "weaknesses": "growth หมดแล้ว (+9.9% TTM), op margin −1.7%, ไม่มี fintech engine, ไม่ได้อยู่ LatAm; cautionary tale — e-comm-only ที่ growth หมด → P/E 82x เปราะมาก",
        "threatLevel": "LOW"
      },
      {
        "ticker": "STNE",
        "company": "StoneCo",
        "revenueGrowth": 1.6,
        "operatingMargin": 51.3,
        "marketCap": 3900,
        "strengths": "Brazil payments/fintech, op margin ~51%, mature profitability, merchant relationships ลึก — benchmark margin ของ Brazil payments",
        "weaknesses": "growth หยุด (+1.6% Q2'26), market cap หด $3.9B (จาก peak >$30B), โดน MELI + NU + PIX กินส่วนแบ่ง — เป็นเหยื่อมากกว่าเป็นภัย",
        "threatLevel": "LOW"
      }
    ],
    "bullFlipTriggers": [
      "Op margin recovery: op margin ≥ 2 ไตรมาสติดกลับเหนือ 10.0% (จาก 6.7%) AND management ออก explicit margin-trajectory guidance เป้า ≥ 13%",
      "Price: ราคาย่อ ≤ $1,450 (ใกล้ 52W low $1,495 + Base FV) → MOS เป็นบวกบน Base",
      "Advertising disclosure: MELI เปิดเผย ads เป็น segment + run-rate ≥ $5B annualized ที่ incremental margin ≥ 50% → validate structural margin lever (FV → $1,900–2,200)",
      "CRP compression confirmed: Argentina sovereign upgrade ถึง B+ ขึ้นไป AND Brazil Selic < 12% + fiscal stable → blended CRP < 2%, WACC ~12%, Base FV → ~$1,450+",
      "Competitive intensity peak passed: Shopee Brazil GMV growth ชะลอ < 20% YoY 2 ไตรมาสติด (จาก ~50%+)"
    ],
    "bearFlipTriggers": [
      "Credit deterioration: 15–90 day NPL เหนือ 9.0% (จาก 7.0%) หรือ provisions/originations แย่ลง 2 ไตรมาสติด",
      "Margin capitulation: op margin หลุดต่ำกว่า 6.0% ในไตรมาสใดก็ตาม",
      "Secular growth break: revenue growth (FX-neutral) ของ segment ใดก็ตาม decel ต่ำกว่า 20%",
      "Rate-cap enacted: Brazil หรือ Mexico ออก consumer-credit interest-rate cap applicable กับ Mercado Crédito → −10 ถึง −15% FV",
      "Argentina break: Milei coalition แพ้ mid-term ต.ค. 2026 decisively AND ARS หลุด crawling band (step-devaluation > 25%)"
    ],
    "thesisInvalidation": "Thesis ผิดทั้งหมด (re-analysis required) ถ้า: (1) ไตรมาสที่ GMV FX-neutral growth ติดลบ หรือ fintech TPV growth < 15% → premise 'secular LatAm digitization + dominant share' ตาย | (2) Credit-book stress ที่ต้อง equity raise หรือ write-down > $2B → MELI คือ lender ที่บริหารพลาด, re-underwrite ตั้งแต่ต้น | (3) MELI เสียตำแหน่ง #1 GMV ใน Brazil ให้ Shopee/Amazon 2 ไตรมาสติด → logistics moat ไม่ translate เป็น durable marketplace dominance",
    "unitEconomics": null
  },
  {
    "ticker": "ADI",
    "company": "Analog Devices, Inc.",
    "date": "2026-08-29",
    "version": "v1 (Morgan QA CONDITIONAL PASS)",
    "sector": "Semiconductors / Analog & Mixed-Signal",
    "bucket": "Value",
    "price": 361.78,
    "recommendation": "HOLD / WAIT — NO DEPLOY",
    "blendedFV": 229,
    "esgAdjFV": 218,
    "targetBull": 301,
    "targetBase": 233,
    "stopLoss": 156,
    "convictionEmma": 6.5,
    "convictionQuinn": 5,
    "convictionBear": 6,
    "convictionAvg": 5.83,
    "mosPct": -36.7,
    "mosPctEsgAdj": -39.7,
    "pwEV": 267.29,
    "pwEvBear": 195,
    "beta": 1.21,
    "sharpe1Y": 0.15,
    "forwardSharpe": 0.15,
    "maxDrawdown": -0.499,
    "kelly": "Full −174% / Half −87% / Quarter −44% — ติดลบทุกระดับ ไม่มี long position ที่ mathematically justified ที่ $361.78",
    "moat": "Wide (core) / Narrow catalog periphery — Bear reconciled: Wide ที่ high-performance/precision signal-chain core (10-20yr switching cost) / Narrow ที่ general-purpose catalog tier (TXN 300mm cost advantage) / M&A ที่สร้าง wide catalog ทำที่ราคาที่ ROIC incl-goodwill 10.5% ≈ WACC 9.7%",
    "esgRating": "Medium",
    "esgScore": 6.1,
    "macroRegime": "RISK-ON",
    "morganQA": "CONDITIONAL PASS (Data Quality 9/10, 0 HIGH · 1 MEDIUM · 2 LOW, reject type FORMAT) — MEDIUM: Emma structured-data block ESG ค้าง pre-reconciliation (g:7, overall:6.7) → Leo embed reconciled E6/S7/G5.5/Overall 6.1. LOW: EV/EBITDA percentile cosmetic (~72-78th) + Growth Test 1 synthesis observation. Blended FV weight 40/30/30 verified เป๊ะ + report จับ fabricated rule 'IPS 2026-05-15 40/35/25' ได้เอง",
    "sp500Reference": 7711.76,
    "sp500ReferenceNote": "7,711.76 (2026-08-28 close — Atlas Yahoo Finance ^GSPC; 2nd source 7,711.48 delta 0.004% — Atlas flag low-risk เพราะ 2nd source ไม่ independent เต็มที่ CNBC fetch 403'd)",
    "revenueGrowthYoY": 33.65,
    "entryZone": "$185-205 (mid $195) — MOS ≥ 15% vs Blended FV $229; พิจารณาหลัง Sept FOMC 16 ก.ย. + MOFCOM ruling ~13 ก.ย.",
    "positionSize": "0% — ไม่ผ่าน Value gate ทั้ง 2 เงื่อน (MOS −36.7% << +15% · Conviction 5.83 < 7.0). Growth cross-check ก็ FAIL (Growth MOS 0/2 · Conviction 5.83 < 6.5). Force Deploy active (RISK-ON) แต่ไม่มี candidate ผ่าน gate — Force Deploy ไม่ override gate",
    "keyThesis": "ADI = wide-moat analog FCF machine ตัวจริง (รอด FY2024 downcycle −23.4% revenue โดยยัง gross margin 60%+ และมีกำไร ต่างจาก MU FY2023 op margin −37%) แต่ราคา $361.78 ไม่เหลือ margin of safety — DCF ทั้ง 3 scenario ($153/$233/$301) + Blended FV $229 (MOS −36.7%) ต่ำกว่าราคาทั้งหมด แม้ bull case ยัง −16.7%. เทรดที่ 43x P/E / 26x EV/EBITDA (~78-80th pctile ของ 10Y ตัวเอง) บน revenue สูงกว่า prior cyclical peak +13% + margin/multiple ที่ระดับ peak. cyclical/rate-peak analog #3 ต่อจาก MU/CRCL",
    "topRisk": "Valuation / no-MOS — implied exit EV/EBITDA ใน DCF แค่ 11.6x vs current 26.3x = cyclical-peak multiple ที่ไม่ sustainable; multiple re-rate ไป median = −30% ถึง −40% โดยไม่ต้อง earnings miss. ซ้อนด้วย MOFCOM anti-dumping ruling ~13 ก.ย. 2026 ที่ระบุชื่อ ADI ตรงๆ (duty ≥25% → Bear FV ~$110) + Sept FOMC 16 ก.ย. hike coin-flip กด high-multiple cyclical โดยตรง",
    "reportFile": "../reports/ADI_2026-08-29.md",
    "businessSummary": {
      "oneLiner": "Analog Devices ออกแบบและขายชิป analog/mixed-signal และ power-management หลายหมื่นรุ่น ที่แปลงสัญญาณโลกจริง (อุณหภูมิ แรงดัน การเคลื่อนไหว) เป็นข้อมูลดิจิทัล ให้ลูกค้าอุตสาหกรรม รถยนต์ และศูนย์ข้อมูล AI",
      "analogy": "เหมือน 'ประสาทสัมผัส' ของอุปกรณ์อิเล็กทรอนิกส์ — ถ้า CPU/GPU คือสมอง ADI คือหู ตา ผิวหนัง ที่รับรู้โลกจริงแล้วส่งข้อมูลเข้าสมอง; ชิปแต่ละตัวถูกฝังเข้าไปในเครื่องจักร/รถ แล้วอยู่ยาว 10-20 ปี",
      "moneyFlow": [
        "ลูกค้า (โรงงาน ผู้ผลิตรถ ผู้ผลิต AI infra) ออกแบบชิป ADI ฝังเข้าไปในผลิตภัณฑ์ — ผ่าน design-win ที่ใช้เวลาหลายเดือน",
        "เมื่อ design-in แล้ว ADI ขายชิปนั้นซ้ำตลอดอายุผลิตภัณฑ์ (10-20 ปี) — ~75% เป็น sole-sourced เปลี่ยนยาก",
        "ผลิตแบบ fab-lite (โรงงานเก่าที่คุ้มทุนแล้ว + จ้าง TSMC) → capex แค่ 4.4% ของรายได้ → gross margin 66% GAAP / 72% adjusted",
        "กระแสเงินสดเหลือ ~$5B/ปี → คืนผู้ถือหุ้น >100% ผ่านปันผล (ขึ้น 22 ปีติด) + ซื้อหุ้นคืน"
      ],
      "whyDifferent": "Switching cost มหาศาล — ชิป ADI ราคาแค่ ~$2-3 แต่ถูก qualify เข้าระบบลูกค้าและอยู่ยาว 10-20 ปี การเปลี่ยนไปคู่แข่งต้องทดสอบทั้งระบบใหม่เพื่อประหยัด BOM เล็กน้อย → ลูกค้าไม่ทำ; บวก catalog IP หลายทศวรรษจาก Linear + Maxim ที่ไม่ต้องแข่ง leading-edge node",
      "simpleRisk": "หุ้นเทรดที่ ~43x P/E / 26x EV/EBITDA บนกำไรที่เพิ่งเด้งขึ้นแรงจาก cyclical trough — ราคาสะท้อน recovery ที่ต่อเนื่องไปเรื่อยๆ ถ้า 2027 comps เริ่มโหดหรือ Fed ขึ้นดอกเบี้ย multiple อาจหดตัวแรง"
    },
    "thesisBullets": [
      {
        "title": "No margin of safety at $362",
        "why": "DCF ทั้ง Bear/Base/Bull ($153/$233/$301) ต่ำกว่าราคาตลาดทั้งหมด; prob-weighted FV $226 = MOS -37.5%; แม้ bull case ยัง -17%; Blended FV $229 (MOS -36.7%)"
      },
      {
        "title": "Wide moat พิสูจน์แล้วจริง",
        "why": "FY2024 revenue -23.4% แต่ gross margin ยัง 60%+ และ profitable (ต่างจาก MU FY2023 op margin -37%); ROIC ex-goodwill 34-45% vs WACC 9.7%"
      },
      {
        "title": "Cyclically-peak multiple",
        "why": "EV/Revenue ~78-80th percentile ของ 10Y range; EV/EBITDA 26x vs median 22x; implied exit multiple ใน DCF แค่ 11.6x = current multiple ไม่ sustainable"
      },
      {
        "title": "China 26% ของรายได้ + MOFCOM anti-dumping ruling ~13 ก.ย. 2026",
        "why": "investigation ระบุชื่อ ADI ตรงๆ; China +34% YoY = revenue ที่เสี่ยงสุดคือที่โตเร็วสุด; duty ≥25% → Bear FV ~$110; DXY strength (Fed hawkish) compounds"
      },
      {
        "title": "2027 comp wall",
        "why": "Q3 +40% YoY / Comms +84% เป็น trough-comp math ไม่ใช่ run-rate; die-bank inventory +$83M sequentially = late-cycle behavior; ถ้า channel restocking > sell-through, 2027 decelerates sharply"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 7,
      "g": 5.5,
      "overall": 6.1
    },
    "esgBreakdownNote": "Reconciled (Bear challenge applied): Governance 7 → 5.5 (serial M&A goodwill 83% ของ equity + ROIC incl-GW ≈ WACC + buyback >100% FCF funded จาก balance sheet ซื้อที่ 43x P/E ใกล้ ATH ขณะ CEO/CFO ขายหุ้นส่วนตัว + distributor concentration disclosure ไม่ชัด). Overall 6.7 → 6.1. Valuation impact −3.5% → −5%. MSCI BBB (Average) · Sustainalytics ESG Risk 24 (Medium)",
    "customerConcentration": {
      "largestDistributor": "~25% ของ net revenues (FY2023 10-K; distributor Arrow/WPG-type ไม่ใช่ end customer — underlying demand กระจายหลายหมื่น OEM)",
      "secondDistributor": "~10% ของ net revenues (FY2023)",
      "distributorChannelTotal": "~56% ของ FY2025 revenue (FY2024 58%)",
      "note": "🚩 >20% flag แต่เป็น channel ไม่ใช่ end-customer → concentration risk ที่แท้จริงต่ำกว่าตัวเลข 25% มาก; risk จริง = channel inventory stocking/destocking amplifies cycle. FY2025 disclosure ไม่ชัด (ต้องใช้ FY2023 10-K) = disclosure demerit → ESG Governance"
    },
    "geographyRevenue": {
      "unitedStates": "29% (~$3.2B)",
      "china": "26% (~$2.9B, +34% YoY $2.14B→$2.86B) — geopolitical exposure สูงสุด, MOFCOM anti-dumping + export-control + local-substitution (SG Micro/3Peak) risk; สูงกว่า MU's 7% มาก",
      "europe": "21% (industrial-heavy)",
      "restOfAsia": "13%",
      "japan": "9% (-9% YoY, auto softness)",
      "restOfAmericas": "1% (+161% YoY, small base)"
    },
    "revenueSegments": [
      {
        "label": "Industrial",
        "value": 49
      },
      {
        "label": "Automotive",
        "value": 25
      },
      {
        "label": "Communications / AI data-center",
        "value": 16
      },
      {
        "label": "Consumer",
        "value": 10
      }
    ],
    "revenueSegmentsNote": "Q3 FY2026 end-market mix: Industrial +53% YoY (mid-cycle restock, highest margin), Auto +16% (slowest leg), Comms +84% (AI data-center content step-up), Consumer +6% (stabilizing)",
    "competitorData": [
      {
        "ticker": "ADI",
        "company": "Analog Devices (subject)",
        "revenueGrowth": 33.65,
        "operatingMargin": 35.67,
        "marketCap": 175310
      },
      {
        "ticker": "TXN",
        "company": "Texas Instruments",
        "revenueGrowth": 16.66,
        "operatingMargin": 38.03,
        "marketCap": 236200,
        "strengths": "Analog leader scale #1, in-house 300mm fab = ต้นทุน/หน่วยต่ำสุดในกลุ่ม, ROIC 25.5% / ROE 35.2% (ไม่มี goodwill drag), direct-sales relationship",
        "weaknesses": "gross margin 58.3% ต่ำกว่า ADI (65.8%), capex cycle 300mm หนัก กด FCF 2022-2026, growth +16.7% ช้ากว่า ADI",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "NXPI",
        "company": "NXP Semiconductors",
        "revenueGrowth": 8.77,
        "operatingMargin": 32.94,
        "marketCap": 56380,
        "strengths": "auto/industrial analog + MCU + connectivity leader, valuation ถูกสุดในกลุ่ม (fwd P/E 13.4x, EV/EBITDA 12.7x), ROE 27.9% — closest value alternative",
        "weaknesses": "growth +8.8% ช้าสุด (ยกเว้น ON), China exposure สูง, moat แคบกว่า, leverage สูงกว่า ADI",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "MCHP",
        "company": "Microchip Technology",
        "revenueGrowth": 20.93,
        "operatingMargin": 16.23,
        "marketCap": 39600,
        "strengths": "MCU + analog + FPGA broad portfolio, cross-sell engine, กำลังฟื้นจาก downcycle (guidance raised)",
        "weaknesses": "cyclical ลึกสุดในกลุ่ม — P/E 112x (earnings depressed), ROIC 5.9% ต่ำสุด, EBIT margin 10.6% vs ADI 35.7%, leverage สูง",
        "threatLevel": "LOW"
      },
      {
        "ticker": "ON",
        "company": "ON Semiconductor",
        "revenueGrowth": -3.14,
        "operatingMargin": 23.19,
        "marketCap": 28270,
        "strengths": "power semiconductor leader (SiC สำหรับ EV traction inverter), image sensor สำหรับ ADAS, structural EV content story",
        "weaknesses": "ยังอยู่ใน downturn (revenue -3.1%), gross margin 42.8% ต่ำสุด (commodity power discrete), ROE 8.3%, SiC demand ชะลอ, capital intensive",
        "threatLevel": "LOW"
      }
    ],
    "bullFlipTriggers": [
      "ราคา ≤ $210 โดย thesis ไม่แย่ลง → MOS ≥ ~15% vs Bear Base $220 / ~10% vs Emma Base $233",
      "China MOFCOM anti-dumping investigation ปิดคดีแบบไม่มี duty หรือ < 10% (ruling ครบกำหนด ~13 ก.ย. 2026) — ลบ ~$2.9B China revenue tail",
      "2 ไตรมาสติดที่ distributor sell-through (POS) growth ≥ shipment growth AND book-to-bill > 1.0 — พิสูจน์ว่า recovery = end-demand ไม่ใช่ channel restock",
      "Fed ให้ Sept cut หรือประกาศจบ hiking cycle AND 10Y < 4.0% — ลบ multiple-compression overhang บน 43x P/E name",
      "Normalized adj operating margin ยืน ≥ 47% เป็น 3+ ไตรมาส พร้อม TXN pricing นิ่ง — validate Emma Base margin; lift Bear Base สู่ ~$250"
    ],
    "bearFlipTriggers": [
      "China ตั้ง anti-dumping duty ≥ 25% บน ADI analog imports → ≥ $1.0-1.5B revenue เสี่ยงใน 2 ปี → Bear FV สู่ ~$110",
      "ไตรมาสใดมี QoQ revenue decline + guidance cut ก่อน FY2027 (channel double-order unwind confirmed)",
      "Sept FOMC hike AND VIX ปิด > 20 → Atlas regime → TRANSITIONAL-CAUTIOUS; historical −30% ถึง −40% สำหรับ high-P/E cyclicals",
      "Adj gross margin ลด ≥ 200 bps ใน 2 ไตรมาส (TXN 300mm pricing pressure กัด catalog tier)",
      "Goodwill impairment charge ประกาศ หรือ net-debt/EBITDA > 2.0x เพื่อ fund buyback/M&A เข้า downturn"
    ],
    "thesisInvalidation": "\"No-MOS\" thesis ผิด ถ้า: ADI compound revenue ≥ 12%/ปี ถึง FY2029 โดยไม่มีปีติดลบ + adj op margin ≥ 48% sustained + China revenue โตแม้มี probe + forward multiple ยืน ≥ 22x → Q3 trajectory เป็น structural เต็มตัว $362 ถูกจริง. | Team HOLD → AVOID/SELL ถ้า: 2027 global industrial recession + China duties ยิงพร้อมกัน → revenue สู่ระดับ FY2024 absolute (~$9.4-10.6B) + margin < 38% → FV $85-100",
    "unitEconomics": null
  },
  {
    "ticker": "MU",
    "company": "Micron Technology, Inc.",
    "date": "2026-08-27",
    "version": "v1 (rev.1 - Morgan QA Terminal Growth Rate Fix)",
    "sector": "Semiconductor - Memory (DRAM/NAND/HBM)",
    "price": 918.31,
    "recommendation": "AVOID",
    "blendedFV": 291.92,
    "esgAdjFV": null,
    "targetBull": 1408,
    "targetBase": 291.92,
    "stopLoss": 114,
    "convictionEmma": 7,
    "convictionQuinn": 4,
    "convictionBear": 7,
    "convictionAvg": 6,
    "mosPct": -68.21,
    "pwEV": 781.9,
    "pwEvBear": 80.02,
    "beta": 2.21,
    "sharpe1Y": 4.69,
    "forwardSharpe": 0.13,
    "maxDrawdown": -0.2683,
    "kelly": "Full-Kelly -27.9% / Half-Kelly -13.9% / Quarter-Kelly -7.0% -- ติดลบทุกระดับ ไม่มี position size ที่ mathematically-optimal จะเพิ่ม",
    "moat": "Narrow (core DRAM/NAND ~ commodity/None, HBM segment = narrow-to-emerging)",
    "esgRating": "Low-Medium",
    "esgScore": 6.3,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS Round 2 (rev.1, 0 HIGH, 1 MEDIUM non-blocking) -- Round 1 FAIL (RULE_VIOLATION: Terminal Growth Rate g=4-6% เกินเพดาน sanity-check 1-3% ใน Emma Base/Bull + Bear stress DCF) -> corrected to g=3% across all 3 DCFs -> Round 2 PASS",
    "sp500Reference": 7677.24,
    "bucket": "Growth",
    "revenueGrowthYoY": 166.98,
    "entryZone": "$135-150 (conditional watch, ใกล้ Emma's revised Bull DCF $135.28) หรือเมื่อ Growth MOS gate ผ่านอย่างน้อย 1 วิธี -- พิจารณาหลัง Q4 FY2026 earnings (2026-09-22)",
    "positionSize": "0% -- ไม่ผ่านทั้ง Conviction Gate (>=6.5) และ Growth MOS Gate (FAIL ทั้ง 2 วิธี: Reverse DCF + Multiple Percentile)",
    "keyThesis": "MU เป็น \"great company, priced for perfection at cycle peak\" -- ธุรกิจดีจริง (net cash $18.61B, DRAM share ไล่ทัน SK hynix 25% vs 26%, HBM sold out) แต่ราคาปัจจุบัน ($918.31, +680% ใน 1 ปี) ไม่เหลือ margin of safety รองรับความเสี่ยง cyclical ที่เป็น base-rate ของอุตสาหกรรมนี้เอง -- Reverse DCF implied growth +10.18%/ปี สวนทาง consensus 5Y EPS growth ที่คาดว่าจะหดตัว -10.4% และ EV/Revenue 11.88x อยู่ที่ ~85-95th percentile ของ 10Y range",
    "topRisk": "Cyclical reversal risk (สูงสุด) -- FY2023 revenue -49%, operating margin -36.98% เป็น historical precedent ตรงตัวของ oligopoly 3 ราย (Samsung/SK hynix/MU) ที่ไม่มี evidence ว่า industry structure เปลี่ยนพอจะป้องกัน price war รอบใหม่ -- timing ไม่แน่นอน (momentum/RISK-ON อาจพยุงราคาต่อได้อีกหลาย quarter) แต่ Sensitivity Matrix แสดงว่าราคาปัจจุบันตรงกับ \"zero-margin-of-safety, zero-downcycle-risk\" cell พอดี ไม่มี buffer เหลือสำหรับ scenario ใดๆ ที่แย่กว่าสถานะปัจจุบันคงที่ตลอดไป",
    "reportFile": "../reports/MU_2026-08-27.md",
    "businessSummary": {
      "oneLiner": "Micron ผลิตและขายชิปหน่วยความจำ DRAM, NAND flash และ HBM (High Bandwidth Memory) ให้กับผู้ผลิตคอมพิวเตอร์ สมาร์ทโฟน และชิป AI ทั่วโลก",
      "analogy": "เหมือนโรงงานผลิต 'RAM' และ 'พื้นที่เก็บข้อมูล' ที่อยู่ในอุปกรณ์อิเล็กทรอนิกส์ทุกชิ้น ตั้งแต่มือถือไปจนถึงศูนย์ข้อมูล AI -- ยิ่งดีมานด์ AI สูง ยิ่งต้องการ memory ความเร็วสูง (HBM) มากขึ้น",
      "moneyFlow": [
        "ลูกค้า (hyperscaler, ผู้ผลิต PC/มือถือ, ผู้ผลิตชิป AI) สั่งซื้อชิป DRAM/NAND/HBM",
        "MU ผลิตในโรงงาน fab ของตัวเอง (Taiwan, Singapore, Japan, US) -- ต้นทุนขึ้นกับ process-node efficiency",
        "ราคาขายผันผวนมากตามวงจร supply/demand ของตลาด memory (commodity cycle)",
        "กำไรพุ่งขึ้นมากเมื่อ demand ล้นตลาด (เช่นตอนนี้จาก AI) แต่ลดฮวบเมื่อ oversupply (เคยเกิด -49% revenue ปี FY2023)"
      ],
      "whyDifferent": "Oligopoly แค่ 3 รายหลัก (Samsung, SK hynix, Micron) เพราะ capex สร้าง fab สูงมาก ($10s พันล้าน) -- แต่ moat ยังเป็น Narrow ไม่ใช่ Wide เพราะ DRAM/NAND ส่วนใหญ่ยัง commodity แข่งราคากันได้ ยกเว้น HBM ที่เริ่มมี switching cost จริงจากการ qualify กับลูกค้า AI chip",
      "simpleRisk": "ราคาหุ้นวิ่งขึ้น +680% ใน 1 ปีสะท้อน cycle peak ที่รุนแรงที่สุดในประวัติศาสตร์บริษัท ประวัติศาสตร์บอกว่า memory cycle กลับตัวเสมอ (เคย -49% revenue มาแล้ว) ความเสี่ยงคือราคาซื้อ perfect execution ไปแล้วล่วงหน้า"
    },
    "thesisBullets": [
      {
        "title": "Cycle-peak valuation risk",
        "why": "Reverse DCF implied growth (+10.18% perpetuity) เกินกว่า consensus 5Y EPS growth ที่คาดว่าจะหดตัว (-10.4%) -- ตลาด price perfect execution ไปแล้ว"
      },
      {
        "title": "EV/Revenue ที่ ~90th percentile",
        "why": "11.88x เทียบ median 2.88x (10 ปี) -- แพงมากเทียบ history ของตัวเอง แม้ Forward P/E 6.53x จะดูหลอกตา (cyclical trap เพราะ denominator เป็น peak earnings)"
      },
      {
        "title": "HBM moat กำลังแข็งแรงขึ้นจริง",
        "why": "DRAM share ไล่ทัน SK hynix (25% vs 26% Q2'26), HBM sold out -- differentiation ที่แท้จริงเทียบ commodity DRAM/NAND เดิม แต่ยังไม่เคยผ่าน full downcycle"
      },
      {
        "title": "Balance sheet แข็งแรงพร้อมรับ downcycle",
        "why": "Net cash $18.61B รองรับการลงทุน capex ต่อเนื่องแม้ในช่วง correction ต่างจากรอบก่อนๆ ที่ leverage สูงกว่า"
      },
      {
        "title": "China/geopolitical overhang",
        "why": "China revenue -13.33% YoY จาก cybersecurity restriction + BIS wafer-fab-tool export control ใหม่ที่คาด \"significant revenue headwinds FY2026\""
      }
    ],
    "esgBreakdown": {
      "e": 5.5,
      "s": 6.5,
      "g": 7,
      "overall": 6.3
    },
    "customerConcentration": {
      "top10Customers": "~50% (3 ปีติดต่อกัน)",
      "largestSingleCustomer": "~17% (Q1 FY2026, ไต่ขึ้นจาก 16%)",
      "dataCenterEndMarket": "~50% of revenue"
    },
    "geographyRevenue": {
      "unitedStates": "52.17%",
      "taiwan": "18.65%",
      "china": "7.06% (-13.33% YoY, cybersecurity restriction risk)",
      "other": "~22.12%"
    },
    "revenueSegments": [],
    "competitorData": [
      {
        "ticker": "MU",
        "company": "Micron Technology (subject)",
        "revenueGrowth": 166.98,
        "operatingMargin": 65.67,
        "marketCap": 1040
      },
      {
        "ticker": "SKHY",
        "company": "SK hynix",
        "revenueGrowth": 145,
        "operatingMargin": 68.04,
        "marketCap": 909.43,
        "strengths": "ผู้นำ HBM market (~62-70% share) -- technological lead ชัดเจนใน AI memory segment ที่ margin สูงสุด",
        "weaknesses": "share DRAM เพิ่งลดลงจาก 39%->26% (Q2'25->Q2'26) จาก MU ไล่ทัน",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "SNDK",
        "company": "SanDisk",
        "revenueGrowth": 175.3,
        "operatingMargin": 61.58,
        "marketCap": 214.65,
        "strengths": "pure-play NAND/storage, revenue growth TTM สูงสุดในกลุ่ม, gross margin สูงมาก (84.6%)",
        "weaknesses": "ไม่มี DRAM/HBM exposure -- พลาด growth driver ที่ใหญ่ที่สุดของ cycle นี้",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "STX",
        "company": "Seagate",
        "revenueGrowth": 34.05,
        "operatingMargin": 34.65,
        "marketCap": 191.03,
        "strengths": "ผู้นำ HDD สำหรับ nearline/enterprise storage, P/E สูงสุดกลุ่ม (61.73x)",
        "weaknesses": "Op Margin ต่ำกว่ามาก (34.65% vs MU 65.67%), คนละ product category",
        "threatLevel": "LOW"
      },
      {
        "ticker": "WDC",
        "company": "Western Digital",
        "revenueGrowth": 35.7,
        "operatingMargin": 35.82,
        "marketCap": 162.94,
        "strengths": "HDD + NAND SSD combined, revenue growth Q4 FY26 +43.8%",
        "weaknesses": "Op Margin ต่ำกว่ามาก, ไม่มี HBM exposure",
        "threatLevel": "LOW"
      }
    ],
    "bullFlipTriggers": [
      "Q4 FY2026 earnings (2026-09-22) แสดง operating margin >=60% และ FY2027 revenue growth guidance >=15% (ไม่ deceleration)",
      "EV/Revenue compress สู่ <=70th percentile ของ 10Y range (~<=8x) ขณะ fundamentals ยังแข็งแรง -- ผ่าน Growth MOS Test 2",
      "DRAM market share ไต่ต่อเนื่องสู่ >=30% พร้อม HBM revenue mix >=25% ของ total revenue เปิดเผยชัดเจน",
      "Reverse DCF implied growth ลดลงเหลือ <=1.2x consensus 5Y EPS growth -- ผ่าน Growth MOS Test 1",
      "ผ่าน FY2027-2028 เต็ม 2 ปีโดยไม่เกิด revenue/margin correction -- หลักฐานแรกว่า industry structure เปลี่ยนจริง"
    ],
    "bearFlipTriggers": [
      "Q4 FY2026 หรือไตรมาสถัดไปแสดง sequential revenue deceleration หรือ op margin compression >500bps QoQ",
      "DRAM/NAND spot pricing (TrendForce) แสดง QoQ decline -- leading indicator นำ MU revenue decline 1-2 ไตรมาส",
      "Insider selling เร่งตัวเกิน scheduled 10b5-1 pattern",
      "China wafer-fab-tool export restriction ขยายเพิ่มจน consensus revenue ปรับลด >=5%",
      "MU/SK hynix/Samsung รวมกันประกาศ capex guidance เร่งตัว >30% YoY -- สัญญาณ pre-oversupply แบบคลาสสิก"
    ],
    "thesisInvalidation": "ถ้า MU รายงาน QoQ revenue decline ติดต่อกัน 2 ไตรมาส และ op margin ต่ำกว่า 40% ขณะราคายังไม่ปรับ (>$700) -> ยืนยันว่า \"priced for perfection, zero margin of safety\" call ถูกต้องและ actionable -- ต้อง full re-analysis ทันที"
  },
  {
    "ticker": "TLS",
    "company": "Telos Corporation",
    "date": "2026-08-22",
    "version": "v1",
    "sector": "Federal Cybersecurity / GovIT (Governance-Risk-Compliance software + Identity Verification)",
    "price": 4.395,
    "recommendation": "HOLD/WATCH — NO DEPLOY",
    "blendedFV": 4.09,
    "esgAdjFV": 3.89,
    "targetBull": 5.88,
    "targetBase": 4.09,
    "stopLoss": 2.72,
    "convictionEmma": 5.5,
    "convictionQuinn": 5.5,
    "convictionBear": 6.5,
    "convictionAvg": 5.83,
    "mosPct": -6.94,
    "mosPctEsgAdj": -11.49,
    "pwEV": 4.96,
    "pwEvBear": 4,
    "beta": 0.97,
    "sharpe1Y": 0.18,
    "forwardSharpe": 0.18,
    "maxDrawdown": -0.547,
    "kelly": "Full-Kelly 38.4% / Half-Kelly 19.2% — เกินเกิน IPS cap (8-10%) มหาศาล — ห้ามใช้กำหนด position size จริง (red flag ว่า scenario probability inputs underestimate ความเสี่ยง)",
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 6,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS Round 2 (Data Quality 8.3/10) — Round 1 FAIL (HIGH: DCF terminal growth เกินเพดาน 3%) → correction cascade → Round 2 PASS (0 HIGH, 2 MEDIUM data-completeness ที่ Leo แก้แล้วก่อน embed)",
    "sp500Reference": null,
    "sp500ReferenceNote": "TBD — Vera ต้อง verify (CIO Verified Data Package รอบนี้ไม่มีตัวเลข S&P 500 index level ตรงๆ ให้ ตาม pattern เดียวกับ TDG/VEEV ก่อนหน้าที่ Vera resolve ย้อนหลังภายหลัง)",
    "bucket": "Growth",
    "entryZone": "$3.20-$3.60 (mid $3.40)",
    "positionSize": "0% ตอนนี้ (NO DEPLOY — Growth bucket single-gate-failure: Conviction 5.83/10 < 6.5 gate, แม้ Revenue Growth +65.93% และ Growth MOS จะผ่านทั้งคู่); ถ้า gate ผ่านในอนาคต แนะนำ cap 3-5% (ต่ำกว่า ceiling ปกติ 8-10% เพราะ Beta underestimate idiosyncratic risk + thin-float liquidity + customer concentration binary risk)",
    "keyThesis": "TLS เป็น micro-cap ($328.5M) federal cybersecurity/GovIT contractor (Xacta GRC + Telos ID identity verification) ที่มี Revenue Growth TTM +65.93% (segment mix-shift Security Solutions 70.9%→90.8% FY24→FY25) — ผ่าน Growth bucket revenue-growth gate สบายและ Growth MOS ผ่านทางเทคนิค (soft-pass) แต่ Conviction เฉลี่ยทีม 5.83/10 ต่ำกว่าเกณฑ์ 6.5 (single-gate-failure, 3rd instance ต่อจาก VRT/SHOP) เพราะ customer concentration รุนแรง (91% federal government), revenue inflection ที่พิสูจน์ได้แค่บางส่วน (hard evidence มีแค่ 1 ไตรมาส), และยัง GAAP loss-making — HOLD/WATCH รอ Q3 2026 10-Q เปิดเผยข้อมูลเพิ่ม",
    "topRisk": "Customer/counterparty concentration 91% ของรายได้จากรัฐบาลกลางสหรัฐฯ ไม่มี single-agency breakdown เปิดเผย — government shutdown/continuing-resolution risk กระทบ contract timing โดยตรง; ร่วมกับ revenue inflection FY24→FY25 ที่หลักฐาน structural mix-shift มีแค่ 1 ไตรมาส (Telos ID +77% YoY) ยังไม่พอสรุปแน่ชัด และ Beta 0.97 underestimate idiosyncratic risk จริง (52W swing -54.7%/+120.9%)",
    "reportFile": "../reports/TLS_2026-08-22.md",
    "businessSummary": {
      "oneLiner": "Telos คือบริษัท cybersecurity/GovIT ที่ขายซอฟต์แวร์ governance-risk-compliance (Xacta) และบริการ identity verification ให้หน่วยงานรัฐบาลกลางสหรัฐฯ เป็นหลัก",
      "analogy": "เหมือนบริษัทที่ขาย 'ระบบตรวจสอบความปลอดภัยไซเบอร์แบบต่อเนื่อง' ให้หน่วยงานรัฐ คล้ายบริษัทตรวจสอบบัญชีที่รัฐต้องจ้างประจำเพื่อผ่านมาตรฐานความปลอดภัย (FedRAMP/RMF) — ลูกค้าเปลี่ยนผู้ให้บริการยากเพราะระบบฝังอยู่ใน workflow การอนุมัติของหน่วยงานแล้ว",
      "moneyFlow": [
        "หน่วยงานรัฐบาลกลางต้องผ่านมาตรฐานความปลอดภัยไซเบอร์ (RMF/ATO) อย่างต่อเนื่อง",
        "TLS ขาย Xacta (ซอฟต์แวร์ compliance) และ Telos ID (identity verification) ให้หน่วยงานเหล่านี้ผ่านสัญญาราชการ",
        "รายได้ ~91% มาจากรัฐบาลกลางสหรัฐฯ ผ่านสัญญาหลายฉบับ",
        "ธุรกิจเดิม (Secure Networks) กำลังหดตัวลง ขณะที่ Security Solutions (Xacta/Telos ID) ขยายตัวเร็วมาแทน"
      ],
      "whyDifferent": "Switching cost สูงเพราะ Xacta ถูกฝังอยู่ใน continuous authorization workflow ของหน่วยงานแล้ว แต่ TLS เป็น micro-cap ที่แข่งกับ prime contractor ขนาดใหญ่กว่ามาก (CACI/SAIC/BAH/LDOS) ที่มี relationship และ scale เหนือกว่า — moat มีจริงแต่แคบและกระจุกอยู่ที่ segment เดียว",
      "simpleRisk": "รายได้เกือบทั้งหมดพึ่งพารัฐบาลกลางสหรัฐฯ (91%) — ถ้าเกิด government shutdown หรืองบประมาณล่าช้า จะกระทบรายได้โดยตรง"
    },
    "thesisBullets": [
      {
        "title": "Security Solutions scaling จริง",
        "why": "สัดส่วนรายได้จาก Security Solutions (Xacta + Telos ID) เพิ่มจาก 70.9% เป็น 90.8% ของรายได้รวมในปีเดียว สะท้อน structural growth ไม่ใช่แค่ base effect ล้วนๆ"
      },
      {
        "title": "Secure Networks drag กำลังหมดฤทธิ์",
        "why": "segment เดิมที่หดตัวเหลือแค่ 9.2% ของรายได้ ผลกระทบต่อ growth รวมในอนาคตจะเบาลงเรื่อยๆ"
      },
      {
        "title": "EV/Revenue ดูไม่แพงเทียบ growth",
        "why": "เทรดที่ 1.47-1.51x EV/Revenue ขณะที่โต TTM +65.93% — Quinn's reverse-analysis ยืนยันตลาด price-in NTM growth เพียง -1.2% ถึง -2.0% เท่านั้น"
      },
      {
        "title": "Customer concentration เป็นความเสี่ยงหลัก",
        "why": "91% ของรายได้มาจากรัฐบาลกลางสหรัฐฯ — ไม่มี diversification และเสี่ยงต่อ shutdown/budget delay โดยตรง"
      },
      {
        "title": "Conviction ยังไม่ถึงเกณฑ์ BUY",
        "why": "DCF absolute base case แสดง overvalued (-20.1% MOS หลัง Morgan correction) + data gap 3 จุด (backlog, customer %, multiple history) ทำให้ต้องรอข้อมูลเพิ่มก่อนยกระดับเป็น BUY"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 6,
      "g": 4,
      "overall": 6
    },
    "customerConcentration": {
      "usFederalGovernment": "~91.0% (FY2025, 10-K) — no single-agency % disclosed",
      "top2Combined": null
    },
    "geographyRevenue": {
      "unitedStates": "~100% (inferred — domestic federal contractor, no international revenue found in filing excerpt)"
    },
    "revenueSegments": [
      {
        "label": "Security Solutions (Xacta + Telos ID)",
        "value": 90.8
      },
      {
        "label": "Secure Networks (legacy)",
        "value": 9.2
      }
    ],
    "revenueSegmentsNote": "FY2024→FY2025: Security Solutions 70.9%→90.8% (scaling structural), Secure Networks 29.1%→9.2% (shrinking, impairment-driven) — value ด้านบนคือ FY2025",
    "competitorData": [
      {
        "ticker": "TLS",
        "company": "Telos Corp (subject)",
        "revenueGrowth": 65.93,
        "operatingMargin": -1.96,
        "marketCap": 328.5
      },
      {
        "ticker": "CACI",
        "company": "CACI International",
        "revenueGrowth": 10.89,
        "operatingMargin": 9.86,
        "marketCap": 14310,
        "strengths": "Diversified national security IT prime, scale ใหญ่สุดในกลุ่ม, revenue growth +10.89% เป็นบวก",
        "weaknesses": "ไม่ focus เฉพาะ Xacta-style GRC niche — เป็น broad services player",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "SAIC",
        "company": "Science Applications Intl",
        "revenueGrowth": -2.9,
        "operatingMargin": 8.01,
        "marketCap": 5410,
        "strengths": "ความสัมพันธ์ยาวนานกับ DoD/civilian agencies, scale ที่ established",
        "weaknesses": "Revenue หดตัว (-2.90%), less innovation-focused เทียบ TLS's Xacta automation",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "BAH",
        "company": "Booz Allen Hamilton",
        "revenueGrowth": -7.27,
        "operatingMargin": 9.8,
        "marketCap": 9270,
        "strengths": "Premier consulting brand สำหรับ DoD cybersecurity, margin สูง (9.80%)",
        "weaknesses": "Revenue หดตัวแรงสุดในกลุ่ม (-7.27%), cost structure สูงกว่า",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "LDOS",
        "company": "Leidos Holdings",
        "revenueGrowth": 3.41,
        "operatingMargin": 11.79,
        "marketCap": 17740,
        "strengths": "ใหญ่สุด+กระจายตัวสุดในกลุ่ม, margin ดีสุด (11.79%), growth เป็นบวก (+3.41%)",
        "weaknesses": "Conglomerate ขนาดใหญ่ less specialized ในงาน continuous-ATO automation เฉพาะทางแบบ Xacta",
        "threatLevel": "MEDIUM"
      }
    ],
    "bullFlipTriggers": [
      "Segment revenue $ จริง (ไม่ใช่แค่ %) เปิดเผยใน 10-Q ถัดไป แสดง Security Solutions organic growth ≥3 ไตรมาสติดต่อกัน ที่ ≥30% YoY",
      "Customer/agency concentration breakdown แสดงว่าไม่มี single agency เกิน 40% ของ 91% federal revenue",
      "GAAP Operating Income เป็นบวก 2 ไตรมาสติดต่อกัน",
      "Contract backlog/book-to-bill ratio เปิดเผยและแสดง backlog โตเร็วกว่า revenue",
      "Sell-side upgrade เป็น Buy พร้อม PT upside >20% ที่ระบุชัดว่า revenue-inflection uncertainty ได้รับการแก้ไข"
    ],
    "bearFlipTriggers": [
      "Revenue growth ไตรมาสถัดไปชะลอเหลือ <20% YoY",
      "Goodwill/intangible impairment เพิ่มอีกในปีที่ 3 ติดต่อกัน",
      "Government shutdown/extended CR เกิดขึ้นจริง + TLS ประกาศ guidance cut ที่อ้างถึง contract delay",
      "Insider selling cluster (Form 4 หลายคนภายใน 90 วัน) — ปัจจุบัน unverified",
      "SBC % of revenue เพิ่มขึ้นต่อจาก 11.1% โดยไม่มี margin improvement ควบคู่"
    ],
    "thesisInvalidation": "ถ้า FY26 full-year revenue growth normalize ลงเหลือ single-digit หรือติดลบ และ management ยืนยันใน MD&A ว่า FY25 growth ส่วนใหญ่มาจาก non-recurring task order (ไม่ใช่ structural segment mix-shift) → thesis ผิด ต้อง re-analyze ทันทีด้วยมุมมอง AVOID เป็น default"
  },
  {
    "ticker": "SHOP",
    "company": "Shopify Inc.",
    "date": "2026-08-21",
    "version": "v1",
    "sector": "E-commerce Platform / SaaS Infrastructure",
    "price": 145.54,
    "recommendation": "HOLD/WAIT FOR PULLBACK — NO DEPLOY",
    "blendedFV": 144.44,
    "esgAdjFV": 129.99,
    "targetBull": 183.7,
    "targetBase": 144.44,
    "stopLoss": 90.4,
    "convictionEmma": 7,
    "convictionQuinn": 4.5,
    "convictionBear": 6.5,
    "convictionAvg": 6,
    "mosPct": -0.76,
    "mosPctEsgAdj": -10.68,
    "pwEV": 139.02,
    "pwEvBear": 121.1,
    "beta": 2.59,
    "sharpe1Y": 0.26,
    "maxDrawdown": -0.484,
    "moat": "Wide",
    "esgRating": "High",
    "esgScore": 4.7,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS Round 2 (Data Quality 9.0/10)",
    "sp500Reference": 7641.16,
    "sp500ReferenceNote": "2026-08-20 close (T-1) — Atlas verify ราคา 2026-08-21 close ไม่ได้ (ข้อมูลขัดแย้งกันระหว่างแหล่ง), ใช้ figure ล่าสุดที่ verified แทน พร้อม flag date mismatch เล็กน้อย สำหรับ Vera",
    "bucket": "Growth",
    "entryZone": "$108-118",
    "positionSize": "N/A ขณะนี้ (0% — Conviction gate ไม่ผ่าน 6.0<6.5); หาก confirm หลัง Q3 2026 earnings พิจารณา 5-6% (ลดจากมาตรฐาน 8-10% เพราะ team conviction แตกกระจาย)",
    "keyThesis": "SHOP คือ \"great business, priced for perfection\" — Rule of 40 50.2%, Wide Moat validated (merchant retention 92-97%), GAAP profitable + net cash + SBC ต่ำ (3.63%) — แต่ DCF ทุก WACC ที่สมเหตุสมผลชี้ overvaluation รุนแรง (WACC 12% ยังแค่ $41) และ Blended FV (ESG-adj) $129.99 ให้ MOS เพียง -10.68% — Conviction เฉลี่ยทีม 6.0/10 ไม่ผ่านเกณฑ์ Growth bucket gate (≥6.5) แม้ Revenue Growth (32.5%) และ Growth MOS (ผ่าน Multiple Percentile) จะผ่านเกณฑ์ก็ตาม — single-gate-failure pattern",
    "topRisk": "Governance red flag แท้จริง — Founder Share 40% voting lock-in ถาวร (economic stake ~2% เท่านั้น), ISS/Glass Lewis คัดค้านทางการ, ตัด M&A optionality ทั้งหมด; ร่วมกับ valuation stretched + momentum-driven (P/E TTM ~99x, +17-21% one-day pop, options market froth) และ \"agentic commerce leadership\" narrative ที่ยังไม่มี GMV/revenue validate",
    "reportFile": "../reports/SHOP_2026-08-21.md",
    "businessSummary": {
      "oneLiner": "Shopify คือแพลตฟอร์ม e-commerce ที่ให้ร้านค้ารายย่อยถึงองค์กรใหญ่สร้างหน้าร้านออนไลน์ของตัวเอง แล้วเก็บค่าธรรมเนียมจากยอดขาย (GMV) ที่ไหลผ่านระบบ",
      "analogy": "เหมือนเจ้าของห้างที่ให้ร้านค้าเช่าพื้นที่ (subscription) แต่รายได้หลักจริงๆ มาจากค่าคอมมิชชั่นทุกครั้งที่ลูกค้าจ่ายเงินผ่านเครื่องรูดบัตรของห้าง (Merchant Solutions/payments) — ยิ่งร้านค้าขายดี ห้างยิ่งรวย",
      "moneyFlow": [
        "ร้านค้าสมัครใช้ Shopify จ่ายค่าสมาชิกรายเดือน (Subscription Solutions, 23% ของรายได้)",
        "ร้านค้าขายของผ่านระบบ ลูกค้าจ่ายเงินผ่าน Shopify Payments → Shopify หักค่าธรรมเนียมจากยอดขาย (Merchant Solutions, 77% ของรายได้ — ผูกกับ GMV)",
        "ร้านค้าที่โตขึ้นอาจกู้เงินจาก Shopify Capital หรือใช้ fulfillment network → รายได้เสริมเพิ่ม",
        "ร้านค้า enterprise (Shopify Plus) จ่ายค่าสมาชิกสูงกว่ามาก และตอนนี้เป็น 34% ของ MRR แล้ว — mix กำลังเลื่อนขึ้นไปกลุ่มที่มีมูลค่าสูงกว่า"
      ],
      "whyDifferent": "Switching cost สูงมาก — ร้านค้าที่สร้างหน้าร้าน + apps + customer data บน Shopify ย้ายออกยากและเสี่ยง revenue loss ระหว่างเปลี่ยน (merchant retention 92-97% ยืนยัน) บวกกับ network effect จาก App Store ecosystem ที่ developer สร้าง apps เพราะมี merchant base ใหญ่พอ",
      "simpleRisk": "หุ้นเทรดที่ P/E เกือบ 99 เท่า — ต้องการการเติบโตต่อเนื่องระดับสูงมากไปอีกหลายปีถึงจะ justify ราคานี้ได้ ถ้า growth ชะลอแรงกว่าคาด ราคาจะปรับตัวลงแรง"
    },
    "thesisBullets": [
      {
        "title": "Rule of 40 = 50.2%",
        "why": "Revenue growth 32.5% + FCF margin 17.7% ยืนยัน momentum ที่แข็งแรงที่สุดตัวหนึ่งในกลุ่มที่ทีมเคยวิเคราะห์ เร่งขึ้นไม่ใช่ชะลอ (Q3 guide เกินคาด)"
      },
      {
        "title": "Wide Moat validated จริง",
        "why": "Merchant retention 92-97% ยืนยัน switching cost สูง, network effects จาก App Store ecosystem, market share ยังเพิ่มขึ้นต่อเนื่อง (10.1%→10.32% global, 27% ของ top-1M sites)"
      },
      {
        "title": "Growth MOS PASS ผ่าน Multiple Percentile",
        "why": "EV/Revenue ปัจจุบัน 13.87x ต่ำกว่า 10-year median (15.45x) และ 5-year average (17.19x) ของตัวเอง — ไม่ได้เทรดที่ peak-multiple สัมบูรณ์แม้ P/E headline จะดูสูงมาก"
      },
      {
        "title": "DCF absolute valuation ชี้ overvaluation รุนแรง",
        "why": "แม้ใช้ WACC ต่ำสุดที่สมเหตุสมผล (12%) DCF FV ยังแค่ $41 เทียบราคา $145.54 — ตลาด price บน relative-multiple re-rating ไม่ใช่ absolute cash-return — ความเสี่ยงถ้า sentiment เปลี่ยน"
      },
      {
        "title": "Governance red flag ที่แท้จริง",
        "why": "Founder Share ให้ Tobi Lütke 40% voting power ถาวรแม้ economic stake จะลดเหลือ ~2% — ISS/Glass Lewis คัดค้านอย่างเป็นทางการ ไม่ใช่แค่ theoretical risk — Conviction เฉลี่ยทีม 6.0/10 ไม่ผ่านเกณฑ์ Growth gate (≥6.5)"
      }
    ],
    "esgBreakdown": {
      "e": 5,
      "s": 6,
      "g": 3,
      "overall": 4.7
    },
    "customerConcentration": {
      "note": "ไม่มี concentration risk ที่มีนัยสำคัญ — SEC 10-Q ยืนยันไม่มี merchant รายใดเกิน 10% ของ revenue/receivables, merchant base กระจาย 2.9M+ ร้านค้าใน 175+ ประเทศ",
      "top2Combined": null
    },
    "geographyRevenue": {
      "unitedStates": "~44% (merchant count proxy, ไม่ใช่ % revenue จริง)",
      "europe": "~31% (merchant count proxy)",
      "asiaPacificExChina": "~16% (merchant count proxy, China ไม่แยกออกมาเดี่ยว)",
      "other": "~9% (residual, merchant count proxy)"
    },
    "revenueSegments": [
      {
        "label": "Merchant Solutions (GMV-linked: payments/capital/fulfillment)",
        "value": 77
      },
      {
        "label": "Subscription Solutions (SaaS fees + App Store)",
        "value": 23
      }
    ],
    "revenueSegmentsNote": "Merchant Solutions (77%) เป็น GMV-linked/transaction-driven, Subscription Solutions (23%) เป็นค่าสมาชิกรายเดือน+App Store share",
    "competitorData": [
      {
        "ticker": "SHOP",
        "company": "Shopify",
        "revenueGrowth": 32.5,
        "operatingMargin": 17.83,
        "marketCap": 187252
      },
      {
        "ticker": "CMRC",
        "company": "Commerce.com (BigCommerce)",
        "revenueGrowth": 2.77,
        "operatingMargin": 2.85,
        "marketCap": 186
      },
      {
        "ticker": "WIX",
        "company": "Wix.com",
        "revenueGrowth": 14.18,
        "operatingMargin": -8.45,
        "marketCap": 3450
      },
      {
        "ticker": "ETSY",
        "company": "Etsy",
        "revenueGrowth": 6.74,
        "operatingMargin": 14.31,
        "marketCap": 7450
      },
      {
        "ticker": "GDDY",
        "company": "GoDaddy",
        "revenueGrowth": 7.41,
        "operatingMargin": 25.2,
        "marketCap": 12440
      }
    ],
    "bullFlipTriggers": [
      "Post-Q3 2026 earnings: updated full-year consensus revenue growth ≥35% และ Reverse DCF implied/consensus ratio ลดเหลือ ≤1.2× (Growth MOS ผ่านทั้ง 2 วิธีสะอาด)",
      "EV/Revenue รีเซ็ตลงมา ≤12.5x ขณะที่ Rule of 40 ยังคง >45%",
      "Dollar-based NRR disclosure ปรากฏ แสดง >110%",
      "Governance reform (sunset clause สำหรับ Founder Share หรือ ISS/Glass Lewis กลับคำคัดค้าน)",
      "Agentic commerce GMV เปิดเผยเป็น material (>5% ของ total GMV) พร้อม merchant adoption ขยายตัวจริง"
    ],
    "bearFlipTriggers": [
      "Revenue growth ชะลอต่ำกว่า 25% YoY ในไตรมาสใดของปี 2026",
      "10Y Treasury ยืนเหนือ 4.85-5.0% ต่อเนื่อง >4 สัปดาห์",
      "EV/Revenue re-rate เหนือ 17.19x โดยไม่มี growth/margin acceleration รองรับ",
      "AI platform รายอื่น (Google/Amazon/Anthropic) bypass Shopify infrastructure สำเร็จและได้ merchant traction จริง",
      "Merchant/logo retention หลุดต่ำกว่า 88%/93%"
    ],
    "thesisInvalidation": "GAAP/non-GAAP EPS gap กว้างขึ้นต่อเนื่อง (recurring earnings อ่อนกว่า headline มาก) พร้อมกับ revenue growth ชะลอต่ำกว่า 20% ในเวลาเดียวกัน → thesis พังทั้งหมด ต้อง re-analysis เต็มรูปแบบทันที"
  },
  {
    "ticker": "TDG",
    "company": "TransDigm Group Incorporated",
    "date": "2026-08-18",
    "version": "v1",
    "sector": "Aerospace & Defense — OEM Parts / Sole-Source Certified Components",
    "price": 1231.62,
    "recommendation": "HOLD/WAIT FOR PULLBACK",
    "blendedFV": 1085.33,
    "esgAdjFV": 998.5,
    "targetBull": 1620.9,
    "targetBase": 1085.33,
    "stopLoss": 736,
    "convictionEmma": 6.5,
    "convictionQuinn": 6.5,
    "convictionBear": 6,
    "convictionAvg": 6.33,
    "mosPct": -11.88,
    "mosPctEsgAdj": -18.93,
    "pwEV": 1396.53,
    "pwEvBear": 1146,
    "beta": 0.91,
    "sharpe1Y": -0.27,
    "maxDrawdown": -0.232,
    "moat": "Wide",
    "esgRating": "High",
    "esgScore": 4.7,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS (Data Quality 8.5/10)",
    "sp500Reference": 7747,
    "sp500ReferenceNote": "TBD verification — no fresh WebSearch available in Leo session; using last verified team figure 7,747 (Aug 17, 2026 close, cross-check Trading Economics 7,754.01) logged same-day via ACGL session. Vera ต้อง verify Aug 18 close ก่อนใช้ alpha calc จริง",
    "bucket": "Value",
    "entryZone": "$900-940",
    "positionSize": "0% (NO DEPLOY — dual gate fail: MOS -11.88% < 15% AND Conviction 6.33 < 7.0)",
    "keyThesis": "TransDigm เป็น widest-moat industrial ที่ทีมเคย scout (Op Margin 46.72% เกือบ 2 เท่าของ HEI 23.72%, ROIC 19.40% trending ขึ้นต่อเนื่อง 3 ไตรมาส, ROIC-WACC spread +11.67pp) — Wide Moat จาก FAA/PMA sole-source certification barrier แข็งแกร่งจริง แต่ราคาปัจจุบัน $1,231.62 แพงเกินไป: Blended FV $1,085.33 ให้ MOS เพียง -11.88% (ESG-adj -18.93%) ต่ำกว่าเกณฑ์ BUY 15% ของ Value bucket ทุก sensitivity range (exit multiple ±2x ยัง FAIL ทุกจุด) และ Conviction เฉลี่ย 6.33 < 7.0 gate — ทั้งสอง Value gate ล้มเหลวพร้อมกัน แม้ Emma/Quinn/Bear ใช้ methodology ต่างกันสิ้นเชิงแต่ลงเอยที่ HOLD เดียวกัน (triangulation แข็งแรง)",
    "topRisk": "Right-to-repair legislation (repeated-game risk) — ถูกตัดจาก 2026 NDAA แต่ momentum กลับมาแรงสำหรับ 2027 NDAA (Sen. Warren+Sheehy Warrior Right to Repair Act, HASC advance มิ.ย. 2026) — ถ้าผ่านจริงกระทบ core moat (sole-source pricing power) โดยตรง FV ร่วงสู่ $430-515 (-58% ถึง -65%); root cause เดียวกันกับ governance overhang (DoD IG พบ price-gouging ซ้ำ 2019+2021); negative equity -$9.7B + Interest Coverage 2.63x < 3x safe threshold เป็นความเสี่ยงเชิงโครงสร้างเพิ่มเติมถ้า refinancing cost เพิ่ม",
    "reportFile": "../reports/TDG_2026-08-18.md",
    "businessSummary": {
      "oneLiner": "TransDigm ออกแบบและผลิตชิ้นส่วนอากาศยานที่จดสิทธิบัตร/ได้รับ certification แบบ sole-source เกือบทั้งหมด แล้วขายอะไหล่ทดแทน (aftermarket) ในราคาสูงเพราะไม่มีคู่แข่งที่ได้รับอนุญาตผลิตชิ้นส่วนเดียวกัน",
      "analogy": "เหมือนเป็นเจ้าของกุญแจดอกเดียวที่ล็อคประตูทุกหลังในเมือง — กุญแจหายต้องซื้อจากเจ้าของกุญแจเท่านั้น ไม่มีทางเลือกอื่นแม้ราคาแพงแค่ไหน",
      "moneyFlow": [
        "สายการบิน/กองทัพซื้อเครื่องบินที่มีชิ้นส่วน TransDigm ติดตั้งอยู่ (OEM sale, margin ต่ำกว่า)",
        "เมื่อเครื่องบินบินไปเรื่อยๆ ชิ้นส่วนสึกหรอ ต้องเปลี่ยนอะไหล่จาก TransDigm เท่านั้นเพราะเป็นเจ้าของ FAA/PMA certification เดียว (aftermarket sale, ~75% ของ EBITDA ทั้งหมด)",
        "TransDigm ใช้ 'value-based pricing' ตั้งราคาตามมูลค่าที่ลูกค้าได้ ไม่ใช่ตามต้นทุนผลิต ทำให้ margin สูงกว่าคู่แข่ง 2 เท่า",
        "กำไรส่วนใหญ่นำไปซื้อกิจการชิ้นส่วนอากาศยาน niche อื่นเพิ่ม (debt-funded M&A) แล้วใช้สูตรราคาเดียวกันขยายผลต่อเนื่อง"
      ],
      "whyDifferent": "คู่แข่งตามไม่ได้เพราะต้องผ่าน FAA/PMA certification ใหม่ทั้งหมด ใช้เวลา/เงินมหาศาล ขณะที่ตลาดแต่ละชิ้นส่วนมักเล็กเกินคุ้มทุนสำหรับผู้เล่นรายที่ 2 (efficient scale moat) — ลูกค้าก็เปลี่ยนอะไหล่นอกระบบ certification ไม่ได้ด้วยเหตุผลความปลอดภัย",
      "simpleRisk": "รัฐบาลสหรัฐฯ เคยสอบสวนและพบว่า TransDigm ตั้งราคาสูงเกินจริงกับกองทัพซ้ำหลายครั้ง (2019, 2021) — ถ้ามีกฎหมาย right-to-repair หรือปฏิรูปจัดซื้อจัดจ้างผ่านจริง อาจทำลาย pricing power moat ที่เป็นหัวใจธุรกิจ"
    },
    "thesisBullets": [
      {
        "title": "Textbook Efficient-Scale + Certification Moat",
        "why": "Op Margin 46.72% สูงกว่า peer ที่ดีที่สุด (HEI 23.72%) เกือบ 2 เท่า มาจาก sole-source FAA/PMA certification barrier"
      },
      {
        "title": "DCF ชี้ overvaluation ทุก scenario",
        "why": "Base -34.5%, Bull -25.9%, Bear -48.7% MOS — Reverse DCF ชี้ implied growth 6.27% เกิน sanity ceiling 3% มาก"
      },
      {
        "title": "Relative valuation กลับมองว่าถูกกว่า peer",
        "why": "Fwd P/E 26.49x/EV-EBITDA 19.41x ต่ำกว่า median กลุ่ม (-5.7%/-12.7%) แม้ margin เหนือกว่ามาก — tension ที่ต้อง reconcile"
      },
      {
        "title": "Governance overhang จาก price-gouging pattern",
        "why": "DoD IG พบ excess profit ซ้ำ 2 รอบ (2019/2021) จาก sole-source pricing ที่เป็นหัวใจ moat — เสี่ยง right-to-repair legislation"
      },
      {
        "title": "Interest Coverage ต่ำกว่าเกณฑ์ปลอดภัย",
        "why": "EBIT/Interest ≈2.63x < 3x safe threshold ท่ามกลาง negative equity -$9.7B + debt $33.5B"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 5,
      "g": 3,
      "overall": 4.7
    },
    "customerConcentration": {
      "note": "ไม่พบลูกค้ารายใดเดี่ยวเกิน 20% ทั้งในข้อมูลปัจจุบันและย้อนหลัง — ข้อมูลที่ verify ได้มีเฉพาะช่วงเก่า (FY2015-2019): 2 ลูกค้ารวมกัน ~11-13% เท่านั้น FY2025 ปัจจุบัน DATA NOT AVAILABLE (SEC EDGAR blocked 403)",
      "top2Combined": null
    },
    "geographyRevenue": {
      "unitedStates": 62.7,
      "international": 37.3,
      "note": "MEDIUM confidence — WebSearch aggregated, ไม่มี direct-fetch URL primary source (SEC EDGAR 403 blocked); international ไม่แยกย่อย China/Europe"
    },
    "revenueSegments": [
      {
        "label": "Power & Control",
        "value": 51.6
      },
      {
        "label": "Airframe",
        "value": 46.6
      },
      {
        "label": "Non-aviation",
        "value": 1.8
      }
    ],
    "revenueSegmentsNote": "MEDIUM confidence — WebSearch aggregated (SEC EDGAR 403 blocked)",
    "competitorData": [
      {
        "ticker": "TDG",
        "company": "TransDigm Group",
        "revenueGrowth": 16.62,
        "operatingMargin": 46.72,
        "marketCap": 68890
      },
      {
        "ticker": "HEI",
        "company": "HEICO Corp",
        "revenueGrowth": 18.8,
        "operatingMargin": 23.72,
        "marketCap": 51140
      },
      {
        "ticker": "PH",
        "company": "Parker-Hannifin",
        "revenueGrowth": 8.31,
        "operatingMargin": 21.55,
        "marketCap": 130740
      },
      {
        "ticker": "HON",
        "company": "Honeywell International",
        "revenueGrowth": 11.01,
        "operatingMargin": 18.73,
        "marketCap": 72500
      }
    ],
    "bullFlipTriggers": [
      "ราคาปรับลงสู่ ≤$940/share โดย thesis ไม่เปลี่ยน → MOS ≥15% ผ่าน Value gate",
      "2027 NDAA ผ่านโดยไม่มี right-to-repair provision (ยืนยันภายใน ธ.ค. 2026/ต้นปี 2027) → ตัด tail risk ใหญ่สุดออก",
      "Organic revenue growth ≥15% YoY ต่อเนื่อง 2 ไตรมาสติดต่อกัน (Q4 FY26 + Q1 FY27) → เปิดทาง reclassify เป็น Growth bucket",
      "Interest Coverage ฟื้นกลับสู่ ≥3.0x",
      "ยืนยัน M&A pipeline ยัง accretive ต่อเนื่อง 2 ไตรมาสถัดไป"
    ],
    "bearFlipTriggers": [
      "Right-to-repair provision ผ่านในรูปแบบใดก็ตาม (แม้บางส่วน) ใน NDAA หรือ standalone bill",
      "DoD IG พบ price-gouging ครั้งที่ 3 (ยืนยัน systemic pattern)",
      "Interest Coverage ร่วงต่ำกว่า 2.0x",
      "Insider selling เร่งตัวเกิน pattern ปัจจุบัน (non-10b5-1 discretionary sales ขนาดใหญ่)",
      "Organic revenue growth ชะลอต่ำกว่า 8% YoY ติดต่อกัน 2 ไตรมาส"
    ],
    "thesisInvalidation": "ถ้า right-to-repair legislation ผ่านในรูปแบบใดก็ตาม (แม้บางส่วน) หรือ DoD IG พบ price-gouging ครั้งที่ 3 → core moat thesis (sole-source pricing power) ถือว่าผิดพลาดแล้ว ต้อง re-analysis ทันที"
  },
  {
    "ticker": "NET",
    "company": "Cloudflare, Inc.",
    "date": "2026-08-10",
    "version": "v1",
    "sector": "Edge Computing / CDN / Cybersecurity",
    "price": 304.58,
    "recommendation": "HOLD/WAIT FOR PULLBACK",
    "blendedFV": 60.92,
    "esgAdjFV": 58.48,
    "targetBull": 116.36,
    "targetBase": 60.92,
    "stopLoss": 40.4,
    "convictionEmma": 5.5,
    "convictionQuinn": 3.5,
    "convictionBear": 7,
    "convictionAvg": 5.33,
    "mosPct": -80,
    "pwEV": 64.7,
    "pwEvBear": 56.12,
    "beta": 1.66,
    "sharpe1Y": 0.15,
    "forwardSharpe": 0.15,
    "maxDrawdown": -0.55,
    "moat": "Narrow",
    "esgRating": "Medium-High",
    "esgScore": 5.3,
    "macroRegime": "RISK-ON",
    "morganQA": "CONDITIONAL PASS (Round 2, Data Quality 8.7/10)",
    "sp500Reference": 7757.64,
    "bucket": "Growth",
    "revenueGrowthYoY": 33.53,
    "entryZone": "$48-53 (T1, 1.5%) / $40-47 (T2, 1.0%)",
    "positionSize": "0% (NO DEPLOY — Dual Gate Fail: Growth MOS FAIL both methods, Conviction 5.33 < 6.5)",
    "keyThesis": "Cloudflare เป็นผู้นำตลาด CDN/edge-security แท้จริง (revenue growth +33.53% TTM สูงสุดในกลุ่ม peer, FCF inflecting +65.53% YoY, net cash, CDN market share ~61%) แต่ราคา $304.58 (EV/Revenue TTM 42.9x) ไม่มี methodology ใดในทีมจะ justify ได้เลย — absolute DCF ทุก scenario รวม Bull Case ต่ำกว่าราคา 62%+, Reverse DCF reconciled เป็น FAIL หลัง Bear หา root cause (horizon mismatch + margin-trajectory reuse + anchor tenor mismatch), Sensitivity Matrix 0/25 cells ผ่าน — 2nd instance ของ Growth-bucket dual-gate-failure (หลัง CRDO 2026-07-06) รุนแรงกว่ามาก (MOS -80% vs -23.2%)",
    "topRisk": "Governance red flag ใหม่ที่ Bear verify ได้ (dual-class voting disparity — Prince+Zatlyn คุม >50% vote จาก equity <15% + active Delaware Chancery Court lawsuit ท้าทาย recapitalization plan) กด ESG governance ลง 6→4/10 + market leadership (61% share) ไม่แปลงเป็น pricing power (Op margin -14.11% แย่สุดในกลุ่ม peer ยกเว้น FSLY) + Sept 16 FOMC hawkish surprise risk ต่อ valuation ที่ตึงอยู่แล้ว",
    "reportFile": "../reports/NET_2026-08-10.md",
    "businessSummary": {
      "oneLiner": "Cloudflare เป็นเครือข่ายเดียวที่เร่งความเร็ว ป้องกันภัยไซเบอร์ และรันโค้ดของเว็บไซต์/แอปทั่วโลกได้พร้อมกัน ผ่านโครงข่ายเซิร์ฟเวอร์ edge ที่กระจายอยู่ทั่วโลก",
      "analogy": "เหมือนบริษัทรักษาความปลอดภัย + ยามจราจร + ห้องเครื่องคอมพิวเตอร์ ที่ตั้งด่านอยู่หน้าประตูเว็บไซต์ลูกค้าทุกแห่งพร้อมกันทั่วโลก — ทั้งกรองผู้บุกรุก เร่งความเร็วโหลดหน้าเว็บ และให้เช่าพื้นที่รันโปรแกรมได้ในที่เดียว",
      "moneyFlow": [
        "ลูกค้า (ตั้งแต่เว็บส่วนตัวฟรี ถึงองค์กรใหญ่) สมัครแพ็กเกจ CDN/security/Zero Trust รายเดือนหรือรายปี",
        "นักพัฒนาซอฟต์แวร์เช่าใช้แพลตฟอร์ม Workers/R2/D1 จ่ายตามปริมาณการใช้งานจริง (compute/storage/requests)",
        "ลูกค้าองค์กรใหญ่เซ็นสัญญาหลายปี bundling หลายผลิตภัณฑ์ ทำให้ยอดสัญญาต่อรายสูงขึ้นเรื่อยๆ",
        "รายได้ที่ได้ ยังไม่เพียงพอคุ้มต้นทุนดำเนินงานทั้งหมด (Operating Margin ยังติดลบ) แต่กระแสเงินสดเป็นบวกแล้วและโตเร็ว"
      ],
      "whyDifferent": "Switching cost สูงมากสำหรับนักพัฒนาที่สร้างแอปบนแพลตฟอร์ม Workers/R2/D1 — การย้ายออกต้องเขียนโค้ดใหม่ทั้งระบบ ไม่ใช่แค่เปลี่ยน DNS อย่างเดียว แต่ยังไม่มี pricing power ชัดเจนเพราะคู่แข่งเยอะและ hyperscaler (AWS/Google/Azure) ก็เข้ามาแข่งในตลาดนี้ด้วย — แม้ NET จะเป็นผู้นำตลาด CDN จริง (~61% share, verified) ก็ตาม",
      "simpleRisk": "บริษัทยังขาดทุนระดับปฏิบัติการอยู่ (Operating Margin -14.11%) ขณะที่ราคาหุ้นเทรดแพงมาก (เกือบ 43 เท่าของยอดขาย) — ถ้าการเติบโตชะลอตัวหรือ margin ไม่ดีขึ้นตามคาด ราคาหุ้นมีพื้นที่ตกได้เยอะ นอกจากนี้ยังมีความเสี่ยงด้าน governance — ผู้ก่อตั้งคุมอำนาจโหวตเกิน 50% ทั้งที่ถือหุ้นจริงไม่ถึง 15% และมีคดีความอยู่ในศาล"
    },
    "thesisBullets": [
      {
        "title": "Revenue growth ผู้นำกลุ่ม",
        "why": "+33.53% TTM สูงสุดในกลุ่ม peer 5 บริษัท (ZS/FSLY/AKAM/CRWD) — สะท้อน secular AI/edge-compute tailwind ที่ Atlas ยืนยันว่าไม่ผูกกับ Fed cycle"
      },
      {
        "title": "FCF กำลัง inflect",
        "why": "FCF TTM $348.41M โต +65.53% YoY เร็วกว่า revenue เกือบ 2 เท่า — margin expansion เริ่มเห็นผลจริงแม้ GAAP ยังขาดทุน"
      },
      {
        "title": "Balance sheet แข็งแรง",
        "why": "Net cash +$633.45M ให้ runway ยาวโดยไม่ต้องพึ่งตลาดทุนหรือหนี้เพิ่ม"
      },
      {
        "title": "DCF ทุก scenario ต่ำกว่าราคาตลาดมาก",
        "why": "แม้ Bull Case (terminal FCF margin 38%) ยังให้ FV เพียง $116.36 เทียบราคา $304.58 — เป็น red flag สำคัญที่ต้องถ่วงน้ำหนักกับ growth story"
      },
      {
        "title": "Reverse DCF reconciled เป็น FAIL",
        "why": "หลัง Bear หา root cause (horizon mismatch 10Y vs 5Y + margin-trajectory reuse) ผลลัพธ์ reconciled คือ FAIL ไม่ใช่ marginal pass ตามที่ประเมินไว้แต่แรก — Growth MOS Gate = 0-of-2"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 6,
      "g": 4,
      "overall": 5.3
    },
    "revenueSegments": [],
    "geographyRevenue": {
      "note": "DATA NOT AVAILABLE — SEC EDGAR fetch failed (403 Forbidden); ไม่มีข้อมูล US/China/Europe/Other breakdown ในเซสชันนี้ — ทีมยอมรับเป็น open gap ไม่ใช่ blocker ต่อ HOLD/WAIT recommendation"
    },
    "customerConcentration": {
      "note": "DATA NOT AVAILABLE — SEC EDGAR fetch failed (403 Forbidden); ไม่มีข้อมูล top customer % ในเซสชันนี้ — ทีมยอมรับเป็น open gap ไม่ใช่ blocker ต่อ HOLD/WAIT recommendation"
    },
    "competitorData": [
      {
        "ticker": "NET",
        "company": "Cloudflare (subject)",
        "revenueGrowth": 33.53,
        "operatingMargin": -14.11,
        "marketCap": 108.5
      },
      {
        "ticker": "ZS",
        "company": "Zscaler",
        "revenueGrowth": 24.61,
        "operatingMargin": -4.73,
        "marketCap": 28.41
      },
      {
        "ticker": "FSLY",
        "company": "Fastly",
        "revenueGrowth": 20.35,
        "operatingMargin": -11.96,
        "marketCap": 4.38
      },
      {
        "ticker": "AKAM",
        "company": "Akamai",
        "revenueGrowth": 5.87,
        "operatingMargin": 10.54,
        "marketCap": 16.97
      },
      {
        "ticker": "CRWD",
        "company": "CrowdStrike",
        "revenueGrowth": 23.17,
        "operatingMargin": -4.32,
        "marketCap": 229.49
      }
    ],
    "bullFlipTriggers": [
      "Operating margin ปรับจาก -14.11% ไปสู่ breakeven (≥0%) หรือดีกว่า ติดต่อกัน 2 ไตรมาส",
      "EV/Revenue multiple compress เหลือ ≤25x (จาก ~42.9x TTM) ขณะที่ FCF margin ยังคง ≥15%",
      "NRR/Dollar-based net expansion (เมื่อเปิดเผย) ยืนยัน ≥120% — สนับสนุน Wide-moat reclassification (Morgan's independent QA WebSearch พบ NRR=120% แล้ว แต่ยังไม่ fold เข้า conviction อย่างเป็นทางการ)",
      "Delaware Chancery Court ruling เอื้อ minority shareholders — ลด governance overhang",
      "Customer concentration data (เมื่อเปิดเผยได้) แสดง top-customer exposure <10%"
    ],
    "bearFlipTriggers": [
      "Sept 16 FOMC hawkish surprise (ไม่ cut + reaffirm median ≥3.8%) — กด WACC ขึ้น บีบ valuation ที่ตึงอยู่แล้ว",
      "Operating margin แย่ลงกว่า -14.11% ติดต่อกัน 2 ไตรมาส",
      "CDN/edge market share ลดลงจาก 61% baseline อย่างมีนัยสำคัญ — ยืนยัน hyperscaler bundling กัดกินจริง",
      "Insider selling เร่งตัวเกินอัตราปกติของ 10b5-1 plan หรือ recapitalization plan ผ่านแม้มี litigation ค้าง",
      "Revenue growth YoY ต่ำกว่า 25% ติดต่อกัน 2 ไตรมาส (จาก 33.53%) — ทำลาย pillar หลักของ bull thesis"
    ],
    "thesisInvalidation": "ถ้า EV/Revenue multiple ยังคง >35x เกิน 12 เดือน ขณะที่ Operating margin ไม่ดีขึ้นเกิน -10% — แปลว่าตลาด price-in growth-at-all-costs premium ที่ไม่มี DCF framework ใด (0/25 sensitivity cells, 2 methodologies) justify ได้เลย → ยกระดับจาก HOLD/WAIT เป็น AVOID เต็มรูปแบบ"
  },
  {
    "ticker": "ICE",
    "company": "Intercontinental Exchange, Inc.",
    "date": "2026-08-10",
    "version": "v1",
    "sector": "Financial Exchange / Market Data & Clearing",
    "price": 150.3,
    "recommendation": "HOLD/WAIT FOR PULLBACK",
    "blendedFV": 162.9,
    "esgAdjFV": 158.5,
    "targetBull": 196,
    "targetBase": 162.9,
    "stopLoss": 108,
    "convictionEmma": 7,
    "convictionQuinn": 5.5,
    "convictionBear": 6,
    "convictionAvg": 6.17,
    "mosPct": 8.38,
    "pwEV": 158.86,
    "pwEvBear": 161.8,
    "beta": 0.925,
    "sharpe1Y": 0.284,
    "forwardSharpe": -1.67,
    "maxDrawdown": -0.3568,
    "moat": "Wide",
    "esgRating": "Medium",
    "esgScore": 6.6,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS (Round 2, Data Quality 9.0/10)",
    "sp500Reference": 7757.64,
    "bucket": "Value",
    "revenueGrowthYoY": 6.95,
    "entryZone": "$130-140 (T1, 1.5%) / $115-125 (T2, 1.0%)",
    "positionSize": "0% (NO DEPLOY — Dual Gate Fail: MOS +8.38% < 15%, Conviction 6.17 < 7.0)",
    "keyThesis": "ICE เป็น sector ใหม่ในพอร์ต (Financial Exchange / Market Data & Clearing) — Wide Moat core exchange/clearing/data business, FCF Adj +28% YoY, Recurring Revenue +8% YoY แต่กำลังซื้อ MarketAxess ($5.7B, ดีลใหญ่ที่สุดในประวัติศาสตร์บริษัท) ที่ยัง unresolved (leverage พุ่งชั่วคราว 3.4x EBITDA, regulatory close ยาวถึง H1 2027) — MOS เกือบทั้งหมดขึ้นกับว่าดีลนี้จะปิดได้ราบรื่นหรือไม่ Morgan QA Round 1 พบว่าสูตร Blended FV ใช้ Emma's uncorrected DCF FV ($191.09, WACC ไม่ผ่าน sanity floor) แทนที่จะเป็น Bear-corrected FV ($166.76) — แก้แล้ว Blended FV $172.64→$162.90, MOS 14.86%→+8.38% (fail gate ชัดเจนกว่าเดิมมาก ไม่ใช่ borderline)",
    "topRisk": "Deal-completion risk เป็น core driver ของ valuation range ($130-$196 = ~50% swing) — leverage 3.4x EBITDA ชั่วคราว, regulatory timeline ยาวถึง H1 2027 (termination fee $327.4M บ่งชี้ antitrust risk material), 1Y TSR -18.34% สวนทาง analyst consensus Strong Buy + operating metrics แข็งแรง",
    "reportFile": "../reports/ICE_2026-08-10.md",
    "businessSummary": {
      "oneLiner": "ICE เป็นเจ้าของตลาดซื้อขาย (NYSE, futures energy/ags/rates), clearing house, ธุรกิจข้อมูลตลาด และซอฟต์แวร์สินเชื่อจำนอง — กำลังซื้อ MarketAxess เพื่อขยายเข้าตลาดเทรดตราสารหนี้",
      "analogy": "เหมือนเจ้าของสนามกีฬาที่เก็บค่าเข้าชมทุกนัด (transaction fee) บวกกับเก็บค่าสมาชิกรายเดือน (data subscription) และตอนนี้กำลังซื้อสนามกีฬาอีกแห่งที่เล่นกีฬาคนละประเภท (bond trading) เพื่อขยายฐานลูกค้า",
      "moneyFlow": [
        "นักลงทุน/สถาบันการเงินซื้อขาย futures, options, หุ้น ผ่าน exchange ของ ICE — จ่ายค่าธรรมเนียมทุกธุรกรรม",
        "ธุรกรรมทุกรายการต้องผ่าน clearing house ของ ICE เพื่อค้ำประกันการชำระราคา — เก็บค่าธรรมเนียม clearing เพิ่ม",
        "สถาบันการเงินสมัครสมาชิกรับข้อมูลตลาด/ดัชนี/analytics จาก ICE Data Services แบบ subscription รายเดือน — รายได้ recurring",
        "ธนาคาร/ผู้ปล่อยสินเชื่อบ้านใช้ซอฟต์แวร์ Encompass ของ ICE Mortgage Technology ประมวลผลใบสมัครสินเชื่อ — เก็บค่าบริการต่อธุรกรรม/subscription"
      ],
      "whyDifferent": "Regulatory license barrier สูงมาก (ต้องได้ designation จาก CFTC/SEC) + network effect ของสภาพคล่อง (ยิ่งมีคนเทรดมาก ยิ่งดึงดูดคนเทรดเพิ่ม) ทำให้คู่แข่งใหม่แทบเป็นไปไม่ได้ที่จะ replicate ตลาดที่มี liquidity มหาศาลอยู่แล้ว โดยเฉพาะ benchmark contract อย่าง Brent crude futures ที่แทบไม่มี substitute",
      "simpleRisk": "ดีลซื้อ MarketAxess มูลค่า $5.7B ทำให้หนี้พุ่งขึ้นชั่วคราว และต้องรอ regulatory approval ถึงต้นปี 2027 — ถ้าดีลมีปัญหาหรือล่าช้า ราคาหุ้นปัจจุบันแทบไม่มี margin of safety เหลือเลย"
    },
    "thesisBullets": [
      {
        "title": "Wide Moat Core Business",
        "why": "Regulatory license barrier + network effect ในตลาด exchange/clearing/data ทำให้คู่แข่งใหม่เข้ายาก durability >20 ปี"
      },
      {
        "title": "Recurring Revenue Growth Buffer",
        "why": "Recurring Revenue +8% YoY ($1.35B) ช่วย buffer ความผันผวนของ transaction-based revenue จาก interest rate/volume cycle"
      },
      {
        "title": "MarketAxess Deal — Double-Edged",
        "why": "EPS-accretive ทันที + synergy $100M/3yr แต่ leverage พุ่งชั่วคราวเป็น 3.4x และ regulatory approval ยาวถึง H1 2027 = overhang"
      },
      {
        "title": "MOS เปราะบาง หากดีลมีปัญหา",
        "why": "Corrected Base FV $166.76 ให้ MOS ที่ไม่ผ่าน gate ชัดเจน — Downside deal-drag scenario ($130) ยิ่งเน้นย้ำว่า margin of safety ทั้งหมดขึ้นกับ execution ของดีล"
      },
      {
        "title": "Valuation-Sentiment Disconnect",
        "why": "1Y TSR -18.34% สวนทาง operating metrics แข็งแรง (ADV +25%, OI +18%) — อาจเป็นโอกาสหรือสัญญาณเตือนที่ตลาดรู้มากกว่า"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 6.25,
      "g": 5.6,
      "overall": 6.6
    },
    "revenueSegments": [],
    "geographyRevenue": null,
    "customerConcentration": {
      "note": "DATA NOT AVAILABLE — โดยธรรมชาติธุรกิจ exchange/clearing มี customer base กระจาย (broker-dealers/clearing members จำนวนมาก) ไม่ใช่ single-customer-concentration risk แบบ industrial/tech ทั่วไป"
    },
    "competitorData": [
      {
        "ticker": "ICE",
        "company": "Intercontinental Exchange (subject)",
        "revenueGrowth": 6.95,
        "operatingMargin": 40.72,
        "marketCap": 84.38
      },
      {
        "ticker": "CME",
        "company": "CME Group",
        "revenueGrowth": 5.1,
        "operatingMargin": 65.1,
        "marketCap": 94.81
      },
      {
        "ticker": "NDAQ",
        "company": "Nasdaq Inc",
        "revenueGrowth": 7.65,
        "operatingMargin": 29.53,
        "marketCap": 52.87
      },
      {
        "ticker": "CBOE",
        "company": "Cboe Global Markets",
        "revenueGrowth": 10.61,
        "operatingMargin": 33.78,
        "marketCap": 29.93
      },
      {
        "ticker": "MKTX",
        "company": "MarketAxess (deal target)",
        "revenueGrowth": 3.93,
        "operatingMargin": 40.5,
        "marketCap": 5.78
      }
    ],
    "bullFlipTriggers": [
      "Re-run DCF ด้วย verified Rf (4.67%) + verified Beta (0.925) แล้ว MOS ยังคง ≥15% ที่ราคาปัจจุบัน",
      "Regulatory clearance (ไม่มี behavioral remedy) ประกาศก่อน H1 2027 — ลด overhang window",
      "Pro forma leverage <3.2x EBITDA ภายใน 12 เดือน (เร็วกว่าเป้า 18-24mo)",
      "MKTX segment แสดง revenue growth เร่งขึ้นสู่ ≥6-7% YoY ภายใน 2 ไตรมาสแรกหลังปิดดีล",
      "1Y Sharpe/TSR re-rate กลับสู่บวกอย่างมีนัยสำคัญ เมื่อ deal clarity เพิ่มขึ้น"
    ],
    "bearFlipTriggers": [
      "DOJ/FTC ยื่น Second Request หรือกำหนด behavioral remedy เรื่อง data licensing/pricing",
      "Net Debt/EBITDA ยังคง >3.3x เกิน 24 เดือน",
      "Credit rating agency ปรับ outlook negative หรือ downgrade หลังปิดดีล",
      "MKTX standalone revenue growth ต่ำกว่า 3.93% ต่อเนื่อง 2+ ไตรมาสหลังเป็นส่วนหนึ่งของ ICE",
      "Synergy realization ต่ำกว่า target ที่ 18-month checkpoint (เช่น <$30M cumulative จากเป้า $100M/3yr)"
    ],
    "thesisInvalidation": "ดีล MarketAxess ถูก terminate อย่างเป็นทางการ (regulatory block, shareholder vote ล้มเหลว, หรือ mutual termination) → valuation framework ทั้งหมด (deal-contingent) ใช้ไม่ได้ทันที ต้อง re-analyze standalone ใหม่ทั้งหมด"
  },
  {
    "ticker": "ETN",
    "company": "Eaton Corporation plc",
    "date": "2026-08-05",
    "version": "v1",
    "sector": "Electrical Equipment / Diversified Industrials — Data Center Infrastructure theme",
    "price": 444.8,
    "recommendation": "HOLD/WAIT FOR PULLBACK",
    "blendedFV": 308.25,
    "esgAdjFV": 293,
    "targetBull": 455.72,
    "targetBase": 308.25,
    "stopLoss": 210,
    "convictionEmma": 7.2,
    "convictionQuinn": 4.5,
    "convictionBear": 7,
    "convictionAvg": 6.23,
    "mosPct": -30.7,
    "pwEV": 443.23,
    "pwEvBear": 390.47,
    "beta": 1.18,
    "sharpe1Y": 0.367,
    "forwardSharpe": -0.292,
    "maxDrawdown": -0.3099,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 6,
    "macroRegime": "RISK-ON",
    "morganQA": "CONDITIONAL PASS",
    "sp500Reference": 7741.41,
    "bucket": "Value",
    "revenueGrowthYoY": 15.53,
    "entryZone": "$255-270 (T1, 1.5%) / $225-245 (T2, 1.0%)",
    "positionSize": "0% (NO DEPLOY — Dual Gate Fail: MOS -30.7% << 15%, Conviction 6.23 < 7.0)",
    "keyThesis": "Eaton ได้ประโยชน์จริงจาก AI data-center capex boom (backlog 307GW, ROE 18.87%) แต่ราคาวิ่งขึ้น +14.9% ใน ~1 สัปดาห์หลัง Q2 beat จนไม่เหลือ MOS ในทุก methodology — Emma DCF $145 vs Quinn multiple-based P-W EV $443 ต่างกัน 3.05x (largest divergence ทีมเคยเจอ), Bear reconcile root-cause เป็น circular-multiple assumption ไม่ใช่ error, ยัง FAIL Value gate ทั้งคู่",
    "topRisk": "ราคาไม่มี margin of safety ในทุก methodology (reverse-DCF confirms unsustainable implied perpetual growth 7.71%) + segment margin guide (24%+) vs GAAP margin จริง (17.71%) gap 630bps ไม่มี reconciliation + VRT ชนะทั้ง growth และ margin ในธุรกิจ overlap โดยตรง",
    "reportFile": "../reports/ETN_2026-08-05.md",
    "businessSummary": {
      "oneLiner": "Eaton เป็นบริษัท diversified industrial ที่ผลิตอุปกรณ์บริหารจัดการพลังงานไฟฟ้า (switchgear, circuit breakers, UPS) ให้ลูกค้าตั้งแต่อาคารพาณิชย์ไปจนถึง data center ที่กำลังบูมจาก AI capex",
      "analogy": "เหมือนบริษัทที่ขาย 'ระบบท่อน้ำไฟฟ้า' ให้ตึกและ data center — ทุกที่ที่ต้องมีไฟฟ้าเข้ามาอย่างปลอดภัยและเสถียร ต้องผ่านอุปกรณ์ของ Eaton",
      "moneyFlow": [
        "ลูกค้า (hyperscaler, utility, เจ้าของอาคาร) สั่งซื้ออุปกรณ์ไฟฟ้า (switchgear, transformer, UPS) เพื่อสร้าง/ขยายโครงสร้างพื้นฐาน",
        "Eaton ผลิตและติดตั้ง — รายได้หลักมาจาก segment Electrical (โดยเฉพาะ Electrical Americas ที่ได้ AI data center boom)",
        "รายได้เสริมจาก Aerospace, Vehicle, eMobility segments — diversify ความเสี่ยงจาก cycle เดียว",
        "กำไรมาจาก scale การผลิต + switching cost สูงเมื่ออุปกรณ์ถูกติดตั้งในโครงสร้างอาคารแล้ว (เปลี่ยนยาก/แพง)"
      ],
      "whyDifferent": "Switching cost สูงมาก — อุปกรณ์ไฟฟ้าที่ติดตั้งในอาคาร/data center แล้วเปลี่ยนยาก (ต้อง re-certify safety/electrical code, downtime cost สูง) บวกกับ scale การผลิตระดับโลกที่คู่แข่งรายเล็กสู้ไม่ได้ — แต่ margin ต่ำกว่า peer หลักบ่งชี้ว่า moat ยังไม่ถึงระดับ Wide",
      "simpleRisk": "ราคาหุ้นวิ่งขึ้นเร็วมากจนแพงเกินกว่าที่กระแสเงินสดปัจจุบันจะรองรับได้ (DCF Fair Value ต่ำกว่าราคาตลาดมาก แม้ในกรณีดีที่สุด)"
    },
    "thesisBullets": [
      {
        "title": "AI Data Center Tailwind แท้จริง",
        "why": "US data center backlog ~307GW ยืนยันจาก Q2 2026 earnings call — Electrical Americas เป็น strongest driver ของบริษัท ไม่ใช่แค่ narrative"
      },
      {
        "title": "Valuation แพงเกินกว่า DCF จะ Justify",
        "why": "Fair Value DCF Base $145 (Bull $225) vs ราคา $444.80 = MOS -49% ถึง -67% ในทุก scenario — Reverse DCF implied growth 7.71% ตลอดไปซึ่งไม่ sustainable"
      },
      {
        "title": "Margin ต่ำสุดในกลุ่ม Peer แม้ Growth สูงสุด",
        "why": "Op Margin 17.71% ต่ำกว่า EMR/HON/PH/VRT ทั้งหมด ขัดแย้งกับการเทรด premium P/E สูงสุดในกลุ่ม — ต้อง monitor margin expansion story"
      },
      {
        "title": "Moat Narrow ไม่ใช่ Wide",
        "why": "Switching cost + scale ให้ moat จริง แต่ margin profile ไม่สนับสนุน Wide Moat claim — คู่แข่งหลายรายแข่งขันได้ในสัญญาใหม่"
      },
      {
        "title": "Data Gap ต้อง Follow-up",
        "why": "ไม่มี D&A breakdown (FCF เป็น proxy ไม่ใช่ full FCFF), ไม่มี peer P/E/EV-EBITDA/ROIC เทียบตรง, ไม่มี customer concentration/geography data — ต้อง WebSearch เพิ่มก่อนตัดสินใจ deploy"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 5,
      "g": 6.5,
      "overall": 6
    },
    "revenueSegments": [],
    "geographyRevenue": {
      "note": "N/A — not available in Atlas Data Package, requires SEC 10-K follow-up"
    },
    "competitorData": [
      {
        "ticker": "ETN",
        "company": "Eaton Corp plc (subject)",
        "revenueGrowth": 15.53,
        "operatingMargin": 17.71,
        "marketCap": 172.76
      },
      {
        "ticker": "EMR",
        "company": "Emerson Electric",
        "revenueGrowth": 4.03,
        "operatingMargin": 24.52,
        "marketCap": null
      },
      {
        "ticker": "PH",
        "company": "Parker-Hannifin",
        "revenueGrowth": 6.02,
        "operatingMargin": 20.87,
        "marketCap": null
      },
      {
        "ticker": "HON",
        "company": "Honeywell International",
        "revenueGrowth": 5.07,
        "operatingMargin": 33.91,
        "marketCap": null
      },
      {
        "ticker": "VRT",
        "company": "Vertiv Holdings",
        "revenueGrowth": 26.23,
        "operatingMargin": 18.94,
        "marketCap": null
      }
    ],
    "bullFlipTriggers": [
      "Q3/Q4 2026 GAAP operating margin ไต่ขึ้นเกิน 20% ชัดเจน — ปิด gap กับ peer average",
      "Forward P/E compress <=25x ขณะที่ EPS guide ($13.40-13.60) ยังอยู่หรือถูก raise — สร้าง MOS >=15% จริง",
      "Peer P/E ถูก verify ว่า ETN premium อยู่ระดับเดียวกับ data-center-infra peers (VRT) ไม่ใช่เหนือ pure-industrial peers เท่านั้น",
      "Reverse-DCF implied perpetual growth ลดเหลือ <=4-5% (ผ่าน pullback หรือ FCF โตจริงเร็วกว่าราคา)",
      "Customer concentration data (10-K) แสดง revenue กระจายตัวดี — ลด product-liability tail risk"
    ],
    "bearFlipTriggers": [
      "GAAP Op Margin คงที่/ลดลงต่ำกว่า 17% ต่อเนื่อง 1-2 ไตรมาส ทั้งที่ guide segment margin >24% — ยืนยัน non-GAAP dressing",
      "VRT โตเร็วกว่า ETN ใน data-center segment ต่อเนื่อง 2 ไตรมาส — ยืนยัน market-share loss",
      "Fed คง hawkish hold ต่อเนื่องหลัง FOMC 2026-09-16 (ไม่ cut ตาม 54.4% ที่ตลาด price ไว้)",
      "Forward P/E ยังคง >30x ขณะที่ organic growth guide ถูกปรับลดต่ำกว่า 11% ที่ Q3 print",
      "ราคาหลุดต่ำกว่า $400 (>10%) โดยไม่มีข่าวลบ fundamental — ยืนยัน momentum-driven multiple"
    ],
    "thesisInvalidation": "ถ้า ETN miss FY26 EPS guide ($13.40-13.60) หรือ organic growth guide (11-13%) ในไตรมาสถัดไป -> thesis ผิดทันที เพราะแม้แต่ Base Case ของ Quinn (in-line กับ guide) ก็แทบไม่มี MOS อยู่แล้ว (-0.35%) — miss guide จะทำลาย base case ของทั้ง Emma และ Quinn พร้อมกัน"
  },
  {
    "ticker": "VRT",
    "company": "Vertiv Holdings Co",
    "date": "2026-08-05",
    "version": "v1",
    "sector": "Electrical Equipment / Data Center Physical Infrastructure — Thermal & Power Management",
    "price": 269.93,
    "recommendation": "HOLD/WAIT FOR PULLBACK",
    "blendedFV": 276.82,
    "esgAdjFV": 263.08,
    "targetBull": 413.14,
    "targetBase": 276.82,
    "stopLoss": 185,
    "convictionEmma": 6,
    "convictionQuinn": 6.5,
    "convictionBear": 5.5,
    "convictionAvg": 6,
    "mosPct": 2.55,
    "pwEV": 318.07,
    "pwEvBear": 264.68,
    "beta": 2.05,
    "sharpe1Y": 0.29,
    "forwardSharpe": 0.6,
    "maxDrawdown": -0.6876,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 5.7,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS (Round 2, Data Quality 8.7/10)",
    "sp500Reference": 7741.41,
    "bucket": "Growth",
    "revenueGrowthYoY": 26.23,
    "entryZone": "$225-240 (T1, 1.5%) / $195-210 (T2, 1.0%)",
    "positionSize": "0% (NO DEPLOY — Single Gate Fail: Conviction 6.00 < 6.5; Revenue Growth +26.23% PASS, Growth MOS PASS marginal)",
    "keyThesis": "Vertiv เป็น pure-play AI data-center thermal/power specialist คุณภาพสูง (ROIC 37.58%, Revenue +26.23% TTM เร่งตัว, net cash, FY26 guidance raised 2 รอบติด) ชนะ ETN ทั้ง growth และ margin ในธุรกิจ overlap โดยตรง — แต่ Emma-Quinn FV divergence 24.7% (root cause: Quinn ใช้ TTM trailing multiple เป็น forward multiple = near-circular) ทำให้ Blended FV MOS +2.55% เป็นเพียง knife-edge, conviction เฉลี่ย 6.00 ต่ำกว่า Growth-bucket gate (≥6.5) — first single-gate-failure (conviction only) ต่างจาก dual-gate-fail pattern ของ Value bucket 6 ครั้งก่อนหน้า",
    "topRisk": "Customer concentration ~45-50% (unverified, ไม่มี segment diversification เหมือน ETN) + Moat Narrow ถูกท้าทายตรงจาก Eaton (Boyd Thermal M&A) และ Schneider Electric + Growth MOS gate ผ่านได้แค่ 1/2 methods (Method 2 data gap จริง) + Beta 2.05 = high regime-flip sensitivity",
    "reportFile": "../reports/VRT_2026-08-05.md",
    "businessSummary": {
      "oneLiner": "Vertiv คือผู้ผลิตระบบระบายความร้อนและจัดการพลังงาน (thermal & power management) เฉพาะทางสำหรับ data center ที่รองรับ AI compute",
      "analogy": "เหมือนระบบแอร์และเบรกเกอร์ไฟฟ้าเฉพาะทางของโรงงาน AI ขนาดยักษ์ — ยิ่งชิป AI ร้อนแรงและกินไฟมากขึ้นเท่าไหร่ ยิ่งต้องพึ่งพา VRT มากขึ้นเท่านั้น",
      "moneyFlow": [
        "ขาย liquid cooling systems ให้ hyperscaler ติดตั้งใน AI server rack",
        "ขาย UPS/power distribution equipment รองรับ mission-critical uptime",
        "รับรายได้ recurring จาก service contract หลัง installation"
      ],
      "whyDifferent": "ต่างจาก ETN/Schneider ที่เป็น diversified conglomerate — VRT เป็น pure-play thermal/power specialist 100% ผูกกับ AI data-center capex cycle ไม่มี segment อื่นมา offset เมื่อวงจรกลับ แต่ก็หมายความว่าได้ upside เต็มเมื่อวงจรขึ้นเช่นกัน",
      "simpleRisk": "ถ้าลูกค้า hyperscaler รายใหญ่ (เชื่อว่ามี 3 รายคิดเป็น ~45-50% ของรายได้ แต่บริษัทไม่เปิดเผยตัวเลขจริง) ชะลอการลงทุน data center แม้แค่รายเดียว รายได้ VRT อาจกระทบหนักกว่าคู่แข่งที่กระจายความเสี่ยงมากกว่า"
    },
    "thesisBullets": [
      {
        "title": "AI data-center capex คือ secular tailwind แท้จริง",
        "why": "Revenue +26.23% TTM เร่งตัวเข้าใกล้ FY26 guide +30-32% organic, FCF +234% YoY, guidance raised 2 รอบติด"
      },
      {
        "title": "Pure-play thermal specialist ไม่มี diversification",
        "why": "ต่างจาก ETN ที่มี Aerospace/Vehicle/eMobility offset — VRT ผูกกับ AI capex cycle 100%, upside/downside amplified"
      },
      {
        "title": "Valuation แทบไม่มี margin of safety",
        "why": "Blended FV $276.82 vs ราคา $269.93 = MOS +2.55% เท่านั้น, knife-edge ตาม Bear's sensitivity test (-0.1% ถึง +2.6%)"
      },
      {
        "title": "Moat Narrow กำลังถูกท้าทายตรง",
        "why": "Eaton ซื้อ Boyd Thermal (Mar 2026) + Schneider Electric แข่งด้วย global scale — ทั้งคู่เจาะจงเข้า thermal management"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 6,
      "g": 5,
      "overall": 5.7
    },
    "revenueSegments": [],
    "geographyRevenue": {
      "unitedStates": "58-62% (Americas, rising)",
      "international": "EMEA 17-22% (falling), APAC 20-21% (stable)",
      "chinaExposure": "ไม่แยกจาก APAC ในข้อมูลที่หาได้ — Low-Medium risk assessed"
    },
    "customerConcentration": {
      "top3Combined": "~45-50%",
      "namedCustomers": [
        "Microsoft",
        "Meta",
        "Amazon"
      ],
      "verified": false,
      "note": "Unverified third-party analyst estimate — ไม่ใช่ company-disclosed (SEC 10-K fetch blocked 403). Flag เป็น governance/disclosure gap ใน ESG Governance score ด้วย"
    },
    "competitorData": [
      {
        "ticker": "VRT",
        "company": "Vertiv Holdings (subject)",
        "revenueGrowth": 26.23,
        "operatingMargin": 19.96,
        "marketCap": 103.92
      },
      {
        "ticker": "ETN",
        "company": "Eaton Corp plc",
        "revenueGrowth": 15.53,
        "operatingMargin": 17.71,
        "marketCap": 172.75
      },
      {
        "ticker": "MOD",
        "company": "Modine Manufacturing",
        "revenueGrowth": 29.47,
        "operatingMargin": 10.13,
        "marketCap": 10.71
      },
      {
        "ticker": "NVT",
        "company": "nVent Electric",
        "revenueGrowth": 46.19,
        "operatingMargin": 17.1,
        "marketCap": 26.26
      },
      {
        "ticker": "SBGSY",
        "company": "Schneider Electric",
        "revenueGrowth": 8.5,
        "operatingMargin": 19.25,
        "marketCap": 164.09
      },
      {
        "ticker": "LGRDY",
        "company": "Legrand SA",
        "revenueGrowth": 17.4,
        "operatingMargin": 20.8,
        "marketCap": 38.58
      }
    ],
    "bullFlipTriggers": [
      "Q3 2026 revenue พบ/เกิน guidance ไม่มี miss ซ้ำ + margin คงหรือขยาย",
      "Historical multiple percentile data พร้อมใช้ และแสดงว่า VRT ต่ำกว่า 50th percentile 5Y range",
      "บริษัทเปิดเผย customer concentration <35% (ดีกว่า estimate 45-50%)",
      "Growth-rate denominator reconcile ชัดเจนผ่าน 10-Q MD&A",
      "Fed cut เกิดขึ้นจริง Sept 2026 (RISK-ON เต็ม 4/4)"
    ],
    "bearFlipTriggers": [
      "Q3 2026 revenue miss ซ้ำ (ต่ำกว่า guidance low-end 2 ไตรมาสติด)",
      "Top-3 hyperscaler ประกาศ AI capex ชะลอ/pause",
      "Forward EV/Revenue compress ต่ำกว่า 6.5x โดยไม่มี fundamental deterioration",
      "Eaton หรือ Schneider ชนะ major hyperscaler contract ที่เปิดเผยต่อสาธารณะ",
      "Net cash พลิกเป็น net debt"
    ],
    "thesisInvalidation": "Revenue miss ต่ำกว่า guidance low-end 2 ไตรมาสติดต่อกัน พร้อมกับอย่างน้อย 1 top-3 hyperscaler ยืนยัน AI infra capex pause/deceleration — ต้อง re-analysis ใหม่ทั้งหมด"
  },
  {
    "ticker": "ABBV",
    "company": "AbbVie Inc.",
    "date": "2026-08-02",
    "version": "v1",
    "sector": "Healthcare / Pharma - Immunology-focused Diversified Large-Cap, Dividend Aristocrat",
    "price": 250.94,
    "recommendation": "HOLD/WAIT FOR PULLBACK",
    "blendedFV": 251.08,
    "esgAdjFV": 226,
    "targetBull": 322,
    "targetBase": 251.08,
    "stopLoss": 160,
    "convictionEmma": 6.5,
    "convictionQuinn": 6.8,
    "convictionBear": 7,
    "convictionAvg": 6.77,
    "mosPct": 0.06,
    "pwEV": 310.61,
    "pwEvBear": 185,
    "beta": 0.35,
    "forwardSharpe": 0.17,
    "sharpe1Y": 0.4,
    "maxDrawdown": -0.2985,
    "kelly": "Not separately computed this session - Forward Sharpe 0.17 too low + MOS ~0% implies Kelly approx 0%, consistent with NO DEPLOY decision",
    "moat": "Narrow",
    "esgRating": "Medium-High",
    "esgScore": 4.8,
    "bucket": "Value",
    "entryZone": "$205-220 (mid $212.5)",
    "positionSize": "0% (NO DEPLOY - both MOS and Conviction Value bucket gates fail simultaneously)",
    "sp500Reference": 7489.72,
    "reportFile": "../reports/ABBV_2026-08-02.md",
    "keyThesis": "AbbVie ธุรกิจคุณภาพสูง (Rinvoq+Skyrizi ทดแทน Humira ได้เกินพอ, FCF $19.98B, dividend coverage 1.63x) แต่ MOS +0.06% แทบเป็นศูนย์เมื่อ blend ตาม IPS weight ที่ถูกต้อง (Emma $256x40% + Quinn $310.61x30% + Bear $185x30% = $251.08) และ Conviction avg 6.77/10 ไม่ถึงเกณฑ์ Value bucket gate (>=7.0) - ทั้งสอง gate ล้มเหลวพร้อมกัน (5th instance ของ pattern นี้ในไตรมาสนี้)",
    "topRisk": "Rinvoq IRA Medicare negotiation risk รอบ 2027 (precedent Imbruvica -38% price cut, IPAY effective 2029) ประกอบกับ Skyrizi patent cliff 2033 ที่ไม่มี evergreening settlement รองรับ (revenue at risk >$20B/ปี ใหญ่กว่า Humira peak เดิม) และ 10Y yield spike (4.75%, multi-decade high) กด valuation ของ bond-proxy dividend pharma โดยตรง",
    "businessSummary": {
      "oneLiner": "AbbVie ผลิตและขายยาที่ต้องมีใบสั่งแพทย์ (biologics เป็นหลัก) โดยเฉพาะยากลุ่ม immunology (Skyrizi, Rinvoq) ที่ทดแทน Humira ซึ่งเคยเป็นยาขายดีที่สุดในโลก",
      "analogy": "เหมือนบริษัทที่เพิ่งเปลี่ยนสินค้าตัวหลักสำเร็จ (จาก Humira รุ่นเก่าที่โดน copy แล้ว เป็น Skyrizi+Rinvoq รุ่นใหม่ที่ยังมี patent คุ้มครองอีกหลายปี) — เหมือนร้านค้าที่เพิ่งเปลี่ยนสินค้าฮิตตัวเก่าที่โดนก็อปเป็นสินค้าฮิตตัวใหม่ได้ทันเวลาพอดี",
      "moneyFlow": [
        "ขายยาผ่าน wholesale distributor 3 รายใหญ่ (McKesson, Cardinal Health, Cencora) กระจายต่อไปยังโรงพยาบาล/ร้านขายยา",
        "รายได้หลัก ~52% มาจาก Skyrizi ($5.505B/ไตรมาส) และ Rinvoq ($2.525B/ไตรมาส) รักษาโรคภูมิคุ้มกัน (สะเก็ดเงิน, ข้ออักเสบรูมาตอยด์)",
        "Humira (สินค้าเดิม) เหลือรายได้แค่ $756M/ไตรมาส ลดลงเร็วเพราะมี biosimilar แข่ง 10 ตัวในตลาดสหรัฐฯ",
        "รายได้เสริมจาก Neuroscience (Botox therapeutic), Oncology, Aesthetics (Botox Cosmetic)",
        "Gross margin สูงมาก (71.5%) เพราะ biologic ต้นทุนผลิตเพิ่มต่ำเทียบราคาขาย — กำไรกลับไปลงทุน R&D ~14% ของรายได้"
      ],
      "whyDifferent": "Patent runway ของ Rinvoq ขยายถึง 2037 ผ่านการ settle คดีกับ generic makers — ยาวกว่าตลาดคาดเดิม (2032) มาก และมี track record พิสูจน์แล้วว่า replace มา-blockbuster ได้สำเร็จครั้งหนึ่ง",
      "simpleRisk": "รัฐบาลสหรัฐฯ (Medicare) อาจบังคับเจรจาลดราคา Rinvoq ในปี 2027 (แบบเดียวกับที่เพิ่งทำกับ Imbruvica ลด 38%) และ Skyrizi จะหมด patent คุ้มครองปี 2033 โดยไม่มีตัวช่วยขยายอายุแบบ Rinvoq"
    },
    "thesisBullets": [
      {
        "title": "Successful patent-cliff transition (แต่ยัง n=1)",
        "why": "Rinvoq+Skyrizi รวม $8.03B/ไตรมาส ทดแทน Humira ที่เหลือ $756M/ไตรมาสได้เกินพอ — ดีกว่า peer (MRK ยังไม่เริ่ม, BMY กำลังทำ) แต่ยังไม่มีหลักฐานว่าทำซ้ำได้อีกรอบ (Act 3)"
      },
      {
        "title": "MOS แทบเป็นศูนย์เมื่อ blend ตาม IPS weight ที่ถูกต้อง",
        "why": "Emma DCF $256 (MOS +2.0%) vs Quinn P-W EV $310.61 (MOS +23.8% เดี่ยว) — เมื่อรวม Bear ($185, 30% weight) ตาม IPS Blended FV เหลือ $251.08 ≈ ราคา $250.94 (MOS +0.06%)"
      },
      {
        "title": "Moat = Narrow ไม่ใช่ Wide ตาม Scout claim",
        "why": "Rinvoq 2037 patent extension มาจาก legal settlement/evergreening ที่ FTC/Congress กำลังเล็งเป้า reform — ไม่ใช่ structural moat ถาวร และ Skyrizi (patent cliff 2033) ไม่มี settlement รองรับแบบ Rinvoq"
      },
      {
        "title": "IRA Medicare Negotiation risk รอบ 2027",
        "why": "Rinvoq มีโอกาสถูกเลือกเข้า negotiation รอบถัดไป — precedent Imbruvica ถูกลดราคา 38% ทั้งที่ patent ยังไม่หมด, IPAY effective 2029"
      },
      {
        "title": "Diversification value จริงสำหรับพอร์ต",
        "why": "Beta 0.35 ต่ำสุดในพอร์ตถ้าเพิ่มเข้ามา + dividend yield 2.76% (income stream แรก) — แต่ 10Y yield spike (4.75%) กด valuation ทั้ง tech-growth และ bond-proxy dividend stock พร้อมกันได้ (ไม่ใช่ free-lunch hedge)"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 4,
      "g": 4.5,
      "overall": 4.8
    },
    "revenueSegments": [
      {
        "label": "Immunology (Skyrizi/Rinvoq/Humira)",
        "value": 51.7
      },
      {
        "label": "Neuroscience (Botox therapeutic/Vraylar)",
        "value": 19
      },
      {
        "label": "Oncology (Imbruvica/Venclexta)",
        "value": 9.7
      },
      {
        "label": "Aesthetics (Botox Cosmetic/Juvederm)",
        "value": 7.5
      },
      {
        "label": "Other/Unallocated",
        "value": 12.1
      }
    ],
    "competitorData": [
      {
        "ticker": "ABBV",
        "company": "AbbVie (subject)",
        "revenueGrowth": 10.4,
        "operatingMargin": 40,
        "marketCap": 446
      },
      {
        "ticker": "LLY",
        "company": "Eli Lilly",
        "revenueGrowth": 31.7,
        "operatingMargin": 35,
        "marketCap": 1080
      },
      {
        "ticker": "JNJ",
        "company": "Johnson & Johnson",
        "revenueGrowth": 6,
        "operatingMargin": 26,
        "marketCap": 640
      },
      {
        "ticker": "MRK",
        "company": "Merck",
        "revenueGrowth": 2.89,
        "operatingMargin": 30,
        "marketCap": 322
      }
    ],
    "geographyRevenue": {
      "unitedStates": 75.7,
      "international": 24.3,
      "chinaExposure": "-3.5% YoY (2024, part of the 24.3% International bucket) — volume-based procurement pressure, limited overall impact"
    },
    "bullFlipTriggers": [
      "ราคาปรับลง <= $220 (MOS >=15% เทียบ Base FV $256)",
      "CMS ประกาศไม่เลือก Rinvoq เข้า IRA Medicare negotiation รอบ 2027 (คาดประกาศ ~ก.พ. 2027)",
      "Skyrizi ได้ patent settlement ขยายอายุคล้าย Rinvoq (เช่น 2033->2035+)",
      "Management เปิดเผย next-gen pipeline candidate ที่มี disclosed peak-sales estimate (พิสูจน์ moat renewability เกิน n=1)",
      "10Y Treasury yield ลดต่ำกว่า 4.25% อย่างยั่งยืน (ผ่อนคลาย bond-proxy compression)"
    ],
    "bearFlipTriggers": [
      "CMS เลือก Rinvoq เข้า IRA Medicare negotiation รอบ 2027 (effective IPAY 2029)",
      "Skyrizi หรือ Rinvoq quarterly growth ชะลอต่ำกว่า 15% YoY โดยไม่มี one-off explanation",
      "10Y yield ทะลุ 5.25% อย่างยั่งยืน",
      "Net leverage ไม่คืบสู่เป้า 2.0x ภายในสิ้นปี 2026 (ยัง Debt/EBITDA >4x)",
      "Humira international erosion เร่งเร็วกว่า pattern สหรัฐฯ (เกิน -30% YoY นอกสหรัฐฯ)"
    ],
    "thesisInvalidation": "ถ้า AbbVie ถูกบังคับ (IRA negotiation หรือ FTC/Congressional legislative action) ให้ลดราคาที่มีนัยสำคัญบนทั้ง Rinvoq และ Skyrizi พร้อมกันก่อนปี 2030 - \"successful serial transition\" narrative จะยุบเหลือเหตุการณ์ครั้งเดียวที่ไม่ repeatable -> Moat downgrade เป็น None/Narrow(-), TGR 2.5% กลายเป็น optimistic เกินจริง -> FV ควรปรับสู่ Bear's Severe scenario ($120-140)"
  },
  {
    "ticker": "DXCM",
    "company": "DexCom, Inc.",
    "date": "2026-07-29",
    "version": "v1",
    "sector": "Healthcare / Medical Devices - Continuous Glucose Monitoring (CGM)",
    "price": 74.85,
    "recommendation": "HOLD/WAIT FOR PULLBACK + EARNINGS CLARITY",
    "blendedFV": 75.14,
    "esgAdjFV": 66.12,
    "targetBull": 105,
    "targetBase": 75.14,
    "stopLoss": 45,
    "convictionEmma": 6,
    "convictionQuinn": 5.5,
    "convictionBear": 7,
    "convictionAvg": 6.17,
    "mosPct": 0.4,
    "pwEV": 88.51,
    "pwEvBear": 65.96,
    "beta": 1.45,
    "forwardSharpe": 0.1,
    "sharpe1Y": -0.21,
    "maxDrawdown": -0.6095,
    "kelly": "37.2% Full / 18.6% Half / 9.3% Quarter (discount for earnings event risk - recommend T1 3-5%)",
    "moat": "Narrow+",
    "esgRating": "Medium",
    "esgScore": 5.3,
    "bucket": "Value",
    "entryZone": "$58-65 (mid $61.5), staged T1 2% / T2 2-3%",
    "positionSize": "0% now (NO DEPLOY - fails both MOS and Conviction Value gate); potential future 4-5% staged",
    "sp500Reference": 7428.78,
    "reportFile": "../reports/DXCM_2026-07-29.md",
    "keyThesis": "First Medical Devices/CGM sector in portfolio (Max Scout Round 15). CGM duopoly with Abbott (US share ~74% DXCM). Highest-quality business metrics on record (ROE 35.62%, ROIC 39.25%, FCF-positive, net cash) but Blended FV $75.14 (ESG-adj $66.12) vs price $74.85 = MOS only +0.4% after Morgan QA correction (terminal growth rate 3.5%->3.0%). Conviction avg 6.17/10 fails Value deploy gate (>=7.0). Q2 2026 earnings tomorrow (2026-07-30) carries -40.66% single-day crash precedent from same quarter 2 years ago -> HOLD/WAIT, no deploy pre-earnings.",
    "topRisk": "Q2 2026 earnings tomorrow (2026-07-30) - historical -40.66% single-day crash precedent (2024-07-26, same quarter, guidance cut); options market currently pricing only ~9% weekly implied move, potentially underpricing tail risk. Secondary risks: FDA governance-gap pattern (recall + 2-facility warning letter + theft incident), and Abbott capturing more of the Medicare Type-2 catalyst than DXCM due to cost advantage in that segment.",
    "businessSummary": {
      "oneLiner": "DexCom ผลิตและขายอุปกรณ์ตรวจน้ำตาลในเลือดแบบต่อเนื่อง (CGM) ที่แปะติดผิวหนัง ส่งข้อมูลระดับน้ำตาลไปมือถือแบบเรียลไทม์โดยไม่ต้องเจาะเลือด",
      "analogy": "เหมือน 'Fitbit สำหรับคนเป็นเบาหวาน' — เซนเซอร์ใช้แล้วทิ้งทุก 10-15 วัน (แบบมีดโกน+ใบมีด) เก็บรายได้ต่อเนื่องจากคนที่ต้องใช้ตลอดชีวิต",
      "moneyFlow": [
        "คนไข้เบาหวาน (ส่วนใหญ่ Type 1 ใช้อินซูลิน) ได้รับใบสั่งแพทย์ให้ใช้ CGM",
        "ประกัน/Medicare จ่ายเงินผ่าน distributor channel (~85% ของรายได้) หรือคนไข้จ่ายเองผ่าน direct channel/OTC Stelo (~15%)",
        "รายได้หลักมาจากเซนเซอร์ที่ต้องเปลี่ยนทุก 10-15 วัน = recurring revenue ที่มั่นคง",
        "Gross margin สูง (61.5%) เพราะ manufacturing scale + software (Dexcom Clarity) แจกฟรีเพื่อสร้าง ecosystem lock-in"
      ],
      "whyDifferent": "Switching cost สูงจาก insurance formulary lock-in + insulin pump ecosystem integration (Tandem/Insulet/Beta Bionics ผูกกับ Dexcom sensor)",
      "simpleRisk": "คู่แข่ง Abbott (FreeStyle Libre) มีส่วนแบ่งตลาดโลกสูงกว่าและราคาถูกกว่า อาจกดราคาและ margin ในตลาดเติบโตใหม่ (Type 2/international) ระยะยาว"
    },
    "thesisBullets": [
      {
        "title": "Quality สูงสุดในกลุ่มที่ทีมเคยวิเคราะห์",
        "why": "ROE 35.62% / ROIC 39.25% สูงกว่า peer median 2.6-4 เท่า พร้อม FCF-positive 2 ปีติด และ net cash position"
      },
      {
        "title": "MOS แทบไม่มี (post-QA correction)",
        "why": "Blended FV $75.14 vs ราคา $74.85 = MOS +0.4% เท่านั้น (Emma's own DCF-only MOS = -3.8% หลังแก้ terminal growth)"
      },
      {
        "title": "Medicare Type 2 expansion catalyst",
        "why": "CMS อาจขยาย coverage ครอบคลุม Type 2 non-insulin เปิดตลาดใหม่ ~12 ล้านคน — ยังเป็น binary event ที่ยังไม่ confirm"
      },
      {
        "title": "FDA Class I recall + governance gap",
        "why": "Recall ระดับร้ายแรงสุด (มี.ค. 2025) + warning letter 2 โรงงาน (San Diego + Mesa) + class action ที่ยังดำเนินอยู่ + 2026 theft incident"
      },
      {
        "title": "Earnings พรุ่งนี้ = event risk สูงสุด",
        "why": "Q2 2026 earnings 2026-07-30 — precedent -40.66% single-day crash เดียวกัน quarter เมื่อ 2 ปีก่อน ไม่ควรเข้า position ก่อนเห็นผลจริง"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 5,
      "g": 4.3,
      "overall": 5.3
    },
    "revenueSegments": [
      {
        "label": "Distributor channel",
        "value": 85
      },
      {
        "label": "Direct channel (incl. Stelo OTC)",
        "value": 15
      }
    ],
    "competitorData": [
      {
        "ticker": "DXCM",
        "company": "DexCom (subject)",
        "revenueGrowth": 16.15,
        "operatingMargin": 21.44,
        "marketCap": 28880
      },
      {
        "ticker": "ABT",
        "company": "Abbott Laboratories",
        "revenueGrowth": 8.1,
        "operatingMargin": 19.8,
        "marketCap": 227000
      },
      {
        "ticker": "MDT",
        "company": "Medtronic",
        "revenueGrowth": 8.4,
        "operatingMargin": 17.5,
        "marketCap": 112000
      },
      {
        "ticker": "PODD",
        "company": "Insulet",
        "revenueGrowth": 31.9,
        "operatingMargin": 18.2,
        "marketCap": 20000
      },
      {
        "ticker": "TNDM",
        "company": "Tandem Diabetes Care",
        "revenueGrowth": 4.5,
        "operatingMargin": -20.06,
        "marketCap": 1600
      },
      {
        "ticker": "IRTC",
        "company": "iRhythm Technologies",
        "revenueGrowth": 27.4,
        "operatingMargin": -1.29,
        "marketCap": 3900
      }
    ],
    "geographyRevenue": {
      "unitedStates": 71.5,
      "international": 28.5,
      "chinaExposure": "DATA NOT AVAILABLE (blended International bucket only)"
    },
    "bullFlipTriggers": [
      "Q2 2026 print (พรุ่งนี้) เกิน consensus - Revenue growth >14% YoY และไม่มี guidance cut",
      "CMS ประกาศ formal Medicare Type 2 proposal ภายใน 1H 2026 ตามกำหนดการ",
      "ราคาย่อสู่ <=$65 (MOS >=15% เทียบ Blended FV ใหม่ $75.14) โดยไม่มี thesis deterioration",
      "ไม่มี FDA safety incident ใหม่ 2 ไตรมาสติดต่อกัน (governance gap remediate จริง)",
      "Abbott Libre growth ไม่ reaccelerate เกิน DXCM ใน 2 ไตรมาสถัดไป"
    ],
    "bearFlipTriggers": [
      "Q2 2026 print replicate 2024-07-26 pattern - guidance cut + single-day drop >20%",
      "FDA Class I recall ครั้งที่ 2 หรือ warning letter ครั้งที่ 3 ภายใน 12 เดือน",
      "Abbott CGM growth เร่งเกิน DXCM ต่อเนื่อง 2 ไตรมาส (share loss confirmed)",
      "CMS ปฏิเสธ/เลื่อน Medicare Type 2 proposal เกินปี 2026",
      "Insider selling เปลี่ยนจาก 10b5-1 plan เป็น discretionary cluster"
    ],
    "thesisInvalidation": "ถ้า Q2 2026 (พรุ่งนี้) เปิดเผยว่า growth deceleration (16% TTM -> 11-12%) เป็นผลจาก structural share loss ให้ Abbott (ไม่ใช่ timing/comp-base effect) - thesis \"quality compounder ที่ตลาด de-rate ผิดพลาดชั่วคราว\" ผิดทั้งหมด ต้อง re-analyze ภายใต้กรอบ \"structural deceleration/moat erosion\""
  },
  {
    "ticker": "PGR",
    "company": "The Progressive Corporation",
    "date": "2026-07-22",
    "version": "v1",
    "sector": "Financials / Insurance - Personal Auto & Property P&C (Digital/Telematics-driven)",
    "price": 205.9,
    "recommendation": "HOLD/WAIT FOR PULLBACK",
    "blendedFV": 208,
    "esgAdjFV": 202,
    "targetBull": 260,
    "targetBase": 208,
    "stopLoss": 144,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 7,
    "convictionAvg": 6.67,
    "mosPct": 1,
    "pwEV": 206,
    "pwEvBear": 183,
    "beta": 0.25,
    "forwardSharpe": -0.26,
    "sharpe1Y": -0.26,
    "maxDrawdown": -0.1924,
    "kelly": "~0% (NEGATIVE edge at current price)",
    "moat": "Narrow+",
    "esgRating": "Medium",
    "esgScore": 6,
    "bucket": "Value",
    "entryZone": "$175-185 (T1, MOS >=15% at entry mid $180)",
    "positionSize": "5% (when price enters zone and conviction gate passes)",
    "reportFile": "../reports/PGR_2026-07-22.md",
    "keyThesis": "Digital/telematics-driven personal auto & property insurer - highest revenue growth in peer group (+10.49% TTM) via 20+yr Snapshot telematics data moat, ROE 34.94%, combined ratio 87.1% still profitable. BUT operating margin (16.56%) is LOWEST among named peers (ALL 21.03% / TRV 22.03% / CB 23.71% / ACGL 28.94%) despite fastest growth - underwriting discipline gap. Stock fell twice in one week (-9% June premium growth deceleration, -2.98% post-Q2-earnings margin concern) - Bear treats as confirmed signal, not noise. Blended FV $208 barely above price $205.90 = MOS +1.0%, essentially none. Conviction 6.67 < 7.0 Value gate. Both Value bucket gates fail simultaneously (pattern matches WPM 2026-07-12) -> HOLD/WAIT, no deploy.",
    "topRisk": "Underwriting margin gap vs entire peer group (lowest operating margin despite highest growth) + two confirmed negative signals in one week (growth deceleration + margin deterioration) + structural component to rising loss costs (severe weather trend + auto repair cost inflation) + Fed hawkish pivot risk to float income valuation (beta 0.25 does not capture this tail)",
    "businessSummary": {
      "oneLiner": "Progressive เป็นผู้นำ personal auto/property insurer ที่ใช้ telematics (Snapshot) เก็บพฤติกรรมขับขี่จริงมา 20+ ปี เพื่อตั้งราคาเบี้ยประกันแม่นยำกว่าคู่แข่งที่ใช้ demographic proxy",
      "analogy": "เหมือนบริษัทประกันที่ใช้ 'black box' วัดพฤติกรรมขับรถจริงแทนการเดาจากอายุ/เพศ/ที่อยู่ - ยิ่งขับดี ยิ่งจ่ายถูก และบริษัทยิ่งรู้ต้นทุนความเสี่ยงแม่นยำกว่าคู่แข่ง",
      "moneyFlow": [
        "Personal Auto Insurance (segment ใหญ่สุด): เก็บเบี้ยจากผู้ขับขี่ จ่ายเคลมเมื่อเกิดอุบัติเหตุ กำไรจากส่วนต่าง (underwriting profit) เมื่อ combined ratio <100 - Q2 2026 combined ratio 87.1-87.3",
        "Commercial Auto: ประกันรถเพื่อธุรกิจ margin สูงกว่า personal lines",
        "Property Insurance: กำลังโตผ่านการ bundle กับ auto (cross-sell) - segment ใหม่ที่กำลังขยาย",
        "Telematics (Snapshot) + Investment income (float): pricing แม่นยำกว่าคู่แข่ง + เงินเบี้ยที่เก็บก่อนจ่ายเคลมไปลงทุนได้ผลตอบแทนเพิ่ม"
      ]
    },
    "thesisBullets": [
      {
        "title": "Telematics data moat 20+ ปี",
        "why": "Snapshot เก็บข้อมูลพฤติกรรมขับขี่จริงสะสมมานาน - pricing precision ที่คู่แข่งใหม่ตามไม่ทัน, เป็น data moat ที่ลอกยากในระยะสั้น"
      },
      {
        "title": "Growth leadership ในกลุ่ม peer",
        "why": "Revenue TTM +10.49% สูงสุดในกลุ่ม ALL/TRV/CB/ACGL - policies in force +7% YoY = market share gain โดยตรง"
      },
      {
        "title": "ROE 34.94% + ROIC 28.70% extraordinary",
        "why": "แม้จะเป็น cyclical elevated level ที่ต้อง normalize ลงบ้าง ก็ยังสูงกว่า cost of equity (9.0% floor) มาก"
      }
    ],
    "esgBreakdown": {
      "e": 5,
      "s": 6,
      "g": 7,
      "overall": 6
    },
    "revenueSegments": [
      {
        "label": "Personal Auto (est. - not in verified data package)",
        "value": 82
      },
      {
        "label": "Commercial Lines (est.)",
        "value": 10
      },
      {
        "label": "Property (est.)",
        "value": 8
      }
    ],
    "competitorData": [
      {
        "ticker": "PGR",
        "company": "Progressive (subject)",
        "revenueGrowth": 10.49,
        "operatingMargin": 16.56,
        "marketCap": 119710
      },
      {
        "ticker": "ALL",
        "company": "Allstate",
        "revenueGrowth": 4.4,
        "operatingMargin": 21.03,
        "marketCap": 64800
      },
      {
        "ticker": "TRV",
        "company": "Travelers",
        "revenueGrowth": 2.38,
        "operatingMargin": 22.03,
        "marketCap": 77100
      },
      {
        "ticker": "CB",
        "company": "Chubb",
        "revenueGrowth": -4.1,
        "operatingMargin": 23.71,
        "marketCap": 137610
      },
      {
        "ticker": "ACGL",
        "company": "Arch Capital",
        "revenueGrowth": 8.83,
        "operatingMargin": 28.94,
        "marketCap": 34990
      }
    ],
    "geographyRevenue": {
      "unitedStates": 100,
      "international": 0,
      "notes": "US-only per verified data package - no international/FX exposure disclosed"
    },
    "bullFlipTriggers": [
      "Combined ratio กลับ <=86% ติดต่อกัน 2 เดือน (PGR รายงานผลรายเดือน - disclosure เร็วกว่า insurer อื่น)",
      "Net premium written growth reaccelerates >=6-7% YoY (reverse การชะลอ June +3%)",
      "ราคา pullback สู่ $175-185 -> MOS >=15% ทันที",
      "Conviction re-rate >=7.0 หลังยืนยัน 1-2 ไตรมาสว่า margin stabilize",
      "Wall Street sentiment shift - analyst upgrade พลิกจาก 15/25 Hold ปัจจุบัน"
    ],
    "bearFlipTriggers": [
      "Combined ratio เกิน 90% ต่อเนื่อง 2+ เดือน - margin erosion กลายเป็น structural",
      "Net premium written growth ชะลอต่ำกว่า 3% YoY ต่อเนื่อง - growth story แตก",
      "Policies in force growth stall <3% YoY (จาก +7% ปัจจุบัน) - market share losses",
      "Severe weather/loss cost trend เร่งตัวต่อเนื่อง 2+ ไตรมาส (adverse reserve development)",
      "Fed hikes 3 ครั้งจริงตามที่ price ไว้ (Sep/Oct/Dec 2026) - CoE เพิ่ม กด equity multiple ทั้งตลาด"
    ],
    "thesisInvalidation": "ถ้า combined ratio เกิน 92-93% ต่อเนื่อง 2 ไตรมาส พร้อมกับ premium growth deceleration ต่อเนื่อง (break ต่ำกว่า 3%) = underwriting discipline moat หายไป และ digital/telematics advantage ไม่ translate เป็น profitable growth อีกต่อไป -> re-analysis required ทั้งหมด"
  },
  {
    "ticker": "TOST",
    "company": "Toast, Inc.",
    "date": "2026-06-17",
    "version": "v1",
    "sector": "B2B Fintech / Restaurant Vertical SaaS + Payments",
    "price": 25.28,
    "recommendation": "HOLD/WAIT-to-BUY",
    "blendedFV": 34,
    "targetBull": 54,
    "targetBase": 40,
    "stopLoss": 19,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 6.33,
    "mosPct": 33.3,
    "pwEV": 41.13,
    "beta": 1.76,
    "sharpe1Y": 0.19,
    "maxDrawdown": -0.552,
    "moat": "Narrow+",
    "esgRating": "Medium",
    "esgScore": 6.2,
    "keyThesis": "Quality grower ที่ multiple re-rate ลงมาแล้ว (P/E 120x->38x) เปิด MOS +33% และ Growth MOS pass ทั้ง 2 วิธี (Reverse DCF 0.62x + Fwd P/E ~12th pct) — net cash $1.75B fortress, Rev +23.4% #2 ในกลุ่ม, POS share #2 (17%) แซง Square. แต่ Conviction 6.33 < Growth gate 6.5 + FCF quality ยังไม่ resolved -> HOLD/WAIT, NO DEPLOY จนกว่า Q2 FCF normalize",
    "topRisk": "FCF Quality #1: FCF $654M vs GAAP NI $412M = gap $242M (SBC + payments float) -> owner FCF จริงอาจ 6-7% = yield 2.7-3.1% < risk-free 4.35% = value-trap signal. + payments commoditization (GM 26% บาง, Clover/Fiserv $4B push) + restaurant cyclicality 100% exposure + Forward Sharpe 0.19",
    "entryZone": "$22-25 (52w low support $22.26)",
    "positionSize": "0% now (Conv gate fail) — re-eval post-Q2 -> 3-4% ถ้า conviction >=6.5",
    "bucket": "Growth",
    "reportFile": "../reports/TOST_2026-06-17.md",
    "businessSummary": {
      "oneLiner": "Toast เป็น vertical SaaS + payments platform เฉพาะร้านอาหาร — ครอง POS share อันดับ 2 (17%) รองจาก Clover, ขาย POS hardware ถูกเพื่อ lock-in แล้ว monetize ผ่าน payments take-rate + SaaS subscription",
      "analogy": "เหมือน Shopify แต่สำหรับร้านอาหารโดยเฉพาะ — ระบบสั่งอาหาร/จ่ายเงิน/payroll/inventory ฝังอยู่ในการดำเนินงานร้านจนเปลี่ยนยาก",
      "moneyFlow": [
        "Payments (ใหญ่สุด ~2/3 รายได้): เก็บ take-rate จากทุกธุรกรรมบัตร GPV $51.3B/ไตรมาส — แต่ margin บางเพราะ pass-through interchange ให้ Visa/MC",
        "Subscription SaaS (ARR $2.2B +26%): ค่า software รายเดือนต่อ location สำหรับ POS, KDS, online ordering, payroll, inventory = recurring gross profit margin สูง +27%",
        "Hardware (loss leader): ขาย terminal/tablet ราคาถูกเพื่อ lock-in ลูกค้า",
        "Fintech add-ons: Toast Capital (lending), payroll, marketing = high-margin attach products"
      ]
    },
    "thesisBullets": [
      {
        "title": "Multiple re-rate เสร็จแล้ว momentum ยัง compound",
        "why": "P/E 120x->38x, Fwd P/E 18.1x (~12th pct 5yr) ขณะที่ ARR +26%, locations +22%, recurring gross profit +27% ยังโต -> valuation reset = entry opportunity ไม่ใช่ thesis break"
      },
      {
        "title": "Quality grower with rare safety floor",
        "why": "Rev +23.4% (#2 ในกลุ่ม) + FCF $654M + net cash $1.75B + debt-free = asymmetric profile; Growth bucket แต่ downside protected โดย balance sheet"
      },
      {
        "title": "Switching-cost moat + share gains",
        "why": "แซง Square ขึ้นเบอร์ 2 (17% share, +22% locations); restaurant-vertical depth ที่ Clover/Square horizontal ตามยาก; ROIC normalized ~40% (operating-IC) >> WACC 11.5%"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 7,
      "g": 5,
      "overall": 6.2
    },
    "revenueSegments": [
      {
        "label": "Payments/FinTech (take-rate)",
        "value": 81
      },
      {
        "label": "Subscription SaaS (ARR)",
        "value": 12
      },
      {
        "label": "Hardware",
        "value": 6
      },
      {
        "label": "Professional services/other",
        "value": 1
      }
    ],
    "competitorData": [
      {
        "ticker": "TOST",
        "company": "Toast (subject)",
        "revenueGrowth": 23.44,
        "operatingMargin": 5.57,
        "marketCap": 14650
      },
      {
        "ticker": "FI",
        "company": "Fiserv (Clover)",
        "revenueGrowth": 2,
        "operatingMargin": 24.46,
        "marketCap": 26340
      },
      {
        "ticker": "XYZ",
        "company": "Block (Square)",
        "revenueGrowth": 2.27,
        "operatingMargin": 5.12,
        "marketCap": 45290
      },
      {
        "ticker": "FOUR",
        "company": "Shift4 Payments",
        "revenueGrowth": 25.49,
        "operatingMargin": 9.07,
        "marketCap": 3330
      },
      {
        "ticker": "LSPD",
        "company": "Lightspeed",
        "revenueGrowth": 14,
        "operatingMargin": -11.18,
        "marketCap": 1340
      }
    ],
    "geographyRevenue": {
      "unitedStates": 95,
      "international": 5,
      "chinaExposure": 0
    },
    "bullFlipTriggers": [
      "Take-rate stable 2 ไตรมาสติด แม้ Clover/Fiserv push",
      "Location net adds ทรงตัว >=+18% ท่ามกลาง restaurant closures",
      "Q2 FCF normalize พิสูจน์ margin 9-10% real (ไม่ใช่ SBC/float inflate) — critical",
      "Op margin ขยับเข้าใกล้ EBITDA target path (5.57% -> 8%+)",
      "Conviction กลับขึ้น >=6.5 หลัง FCF quality confirmed"
    ],
    "bearFlipTriggers": [
      "Take-rate compression >=15bps confirmed",
      "Location growth ตก <+12%",
      "GPV/location หดติดลบ YoY",
      "FCF margin clean ออกมา 6-7% (yield จริง < risk-free 4.35%)"
    ],
    "thesisInvalidation": "Revenue growth ตก <+12% และ op margin ไม่ขยาย = quality grower thesis ผิดทั้งหมด -> กลายเป็น commoditizing payments processor -> re-analysis required"
  },
  {
    "ticker": "NVDA",
    "company": "NVIDIA Corporation",
    "date": "2026-05-16",
    "version": "v3 (Re-Analysis)",
    "sector": "Technology / Semiconductors",
    "price": 227,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 149,
    "targetBull": 195,
    "targetBase": 165,
    "stopLoss": 128,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 7,
    "convictionAvg": 6.7,
    "mosPct": -34.4,
    "pwEV": 149,
    "beta": 1.85,
    "sharpe1Y": -0.09,
    "maxDrawdown": -0.43,
    "moat": "Wide",
    "esgRating": "Medium",
    "esgScore": 6.5,
    "keyThesis": "CUDA moat ยังแข็ง แต่ราคา $227 เกิน FV $149 ถึง 34% — thesis ถูก แต่ MOS หายไปแล้ว รอ new entry zone $165-185",
    "topRisk": "ราคาเกิน FV 34% + NVDA earnings 20 พ.ค. event risk + custom ASIC (Google TPU/Amazon Trainium) erode moat",
    "entryZone": "$165–185 (new entry)",
    "positionSize": "7% (เมื่อราคาเข้า zone)",
    "businessSummary": {
      "oneLiner": "NVIDIA ออกแบบ GPU และ CUDA platform ที่ใช้ฝึก AI model ทุกตัวในโลก — ใครอยากสร้าง AI ต้องผ่านบริษัทนี้",
      "analogy": "เหมือน Intel ยุคปฏิวัติ PC แต่เป็น AI era — ถ้าอยากสร้าง ChatGPT ต้องใช้ GPU ของ NVIDIA ในการเทรน",
      "moneyFlow": [
        "Hyperscalers (Microsoft, Google, Meta, Amazon) สั่ง GPU H100/B200 เป็น rack จาก NVIDIA ราคา $25,000–$40,000 ต่อชิป",
        "Data Center Revenue ปัจจุบัน ~88% ของรายได้ทั้งหมด และโตปีละ 93%+",
        "นักพัฒนา 4 ล้านคนทั่วโลก train model บน CUDA platform ซึ่งทำงานได้เฉพาะบน GPU ของ NVIDIA",
        "Switching cost สูงมาก → ลูกค้าไม่เปลี่ยนไป AMD/Intel → NVIDIA มี pricing power ตั้งราคาสูงได้"
      ],
      "whyDifferent": "CUDA ecosystem ที่ใช้เวลา 15 ปีสร้าง — นักพัฒนาที่จะเปลี่ยนไปคู่แข่งต้องเขียนโค้ดใหม่ทั้งหมด แทบเป็นไปไม่ได้ในระยะสั้น",
      "simpleRisk": "ถ้า Google/Amazon ทำ custom AI chip เองสำเร็จ (TPU/Trainium) อาจไม่ต้องซื้อ GPU จาก NVIDIA มากเท่าเดิม"
    },
    "thesisBullets": [
      {
        "title": "CUDA Moat 15 ปี ลอกไม่ได้",
        "why": "ระบบ software สำหรับเขียนโปรแกรม GPU ที่นักพัฒนาทั่วโลกใช้มานาน — AMD ROCm ยังตามห่างหลายปี"
      },
      {
        "title": "AI Supercycle ยังไม่จบ",
        "why": "Hyperscalers ยังเพิ่ม AI capex ต่อเนื่อง — Microsoft, Google, Meta แต่ละเจ้าลงทุน $50B+/ปี ส่วนใหญ่ไปที่ GPU"
      },
      {
        "title": "Blackwell Ramp = Revenue Step-up",
        "why": "B200 GPU ขายราคาสูงกว่า H100 ถึง 40% แต่ประหยัดไฟได้ 25% — hyperscalers ยิ่งอยากซื้อ"
      },
      {
        "title": "ROIC 78% ห่างคู่แข่งมาก",
        "why": "Return on Invested Capital สูงกว่า S&P 500 median ถึง 5-6 เท่า แสดงว่าทุกบาทที่ลงทุนในธุรกิจสร้างผลตอบแทนสูงมาก"
      },
      {
        "title": "Sovereign AI = ลูกค้าใหม่",
        "why": "รัฐบาลหลายประเทศกำลังสร้าง AI infrastructure ของตัวเอง เช่น UAE, Saudi Arabia, Japan — ตลาดใหม่ที่ยังไม่ได้ price in"
      }
    ],
    "esgBreakdown": {
      "e": 4,
      "s": 6,
      "g": 5,
      "overall": 5
    },
    "customerConcentration": {
      "microsoft": "~13% (Azure + OpenAI training)",
      "google": "~10% (Google Cloud + DeepMind)",
      "meta": "~10% (LLaMA model training)",
      "amazon": "~8% (AWS infrastructure)",
      "top4Combined": "~41%"
    },
    "geographyRevenue": {
      "unitedStates": "~55%",
      "china": "~13% (declining; H800/A800 export restricted since Oct 2023)",
      "europe": "~13%",
      "asiaPacificExChina": "~12% (Taiwan, Japan, Korea)",
      "rest": "~7%"
    },
    "revenueSegments": [
      {
        "label": "Data Center (H/B GPU)",
        "value": 88,
        "revenue": "~$30.8B (Q4 FY26 ann.)",
        "growth": "+93% YoY",
        "margin": "~78%"
      },
      {
        "label": "Gaming (GeForce)",
        "value": 8,
        "revenue": "~$2.8B",
        "growth": "+9% YoY",
        "margin": "~55%"
      },
      {
        "label": "Professional Viz",
        "value": 2,
        "revenue": "~$0.7B",
        "growth": "+19% YoY",
        "margin": "~65%"
      },
      {
        "label": "Automotive / Other",
        "value": 2,
        "revenue": "~$0.7B",
        "growth": "+33% YoY",
        "margin": "~45%"
      }
    ],
    "competitorData": [
      {
        "ticker": "NVDA",
        "revenueGrowth": 93,
        "operatingMargin": 62,
        "marketCap": 2700,
        "strengths": "CUDA moat 15 ปี, Blackwell ramp, ROIC 78%, pricing power",
        "weaknesses": "Valuation premium สูง, ขึ้นกับ hyperscaler capex",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "AMD",
        "revenueGrowth": 28,
        "operatingMargin": 5,
        "marketCap": 260,
        "strengths": "MI300X ขาย $3.5B+, EPYC server CPU winning, chiplet tech",
        "weaknesses": "ROCm software ตาม CUDA ห่างมาก, GPU software ecosystem อ่อนแอ",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "INTC",
        "revenueGrowth": -9,
        "operatingMargin": -15,
        "marketCap": 90,
        "strengths": "x86 install base ขนาดใหญ่, Gaudi3 AI accelerator",
        "weaknesses": "Gaudi3 share เล็กมาก, manufacturing ยังล้าหลัง TSMC",
        "threatLevel": "LOW"
      },
      {
        "ticker": "AMZN",
        "revenueGrowth": 10,
        "operatingMargin": 11,
        "marketCap": 2000,
        "strengths": "Trainium 2 สำหรับ AWS ลด dependency จาก NVDA, scale",
        "weaknesses": "Trainium ยังไม่ mature, ecosystem developer น้อยกว่ามาก",
        "threatLevel": "MEDIUM"
      }
    ],
    "reportFile": "../reports/NVDA_2026-04-24.md"
  },
  {
    "ticker": "CCJ",
    "company": "Cameco Corporation",
    "date": "2026-04-24",
    "sector": "Energy / Uranium",
    "price": 52.5,
    "recommendation": "HOLD",
    "blendedFV": 44,
    "targetBull": 95,
    "targetBase": 55,
    "stopLoss": 35,
    "convictionEmma": 6,
    "convictionQuinn": 6,
    "convictionBear": 7,
    "convictionAvg": 6.3,
    "pwEV": 51.75,
    "beta": 1.65,
    "sharpe1Y": 0.905,
    "maxDrawdown": -0.81,
    "moat": "Wide",
    "esgRating": "Medium-High",
    "esgScore": 5,
    "esgBreakdown": {
      "e": 3,
      "s": 6,
      "g": 6,
      "overall": 5
    },
    "keyThesis": "Uranium nuclear renaissance thesis แข็งแกร่ง AI data center demand + supply deficit แต่ราคาปัจจุบันไม่มี margin of safety รอ pullback",
    "topRisk": "Uranium price crash (เหมือนปี 2007–2016 ลง -81%) + Kazatomprom กลับมาผลิตเต็มกำลัง",
    "entryZone": "$40–45",
    "positionSize": "2–3% (ที่ entry zone)",
    "reportFile": "../reports/CCJ_2026-04-24.md"
  },
  {
    "ticker": "HIMS",
    "company": "Hims & Hers Health",
    "date": "2026-04-24",
    "sector": "Healthcare / Telehealth",
    "price": 16.5,
    "recommendation": "AVOID",
    "blendedFV": 11.4,
    "targetBull": 28,
    "targetBase": 11.5,
    "stopLoss": 7.5,
    "convictionEmma": 5,
    "convictionQuinn": 6,
    "convictionBear": 7,
    "convictionAvg": 6,
    "pwEV": 12.75,
    "beta": 2.4,
    "sharpe1Y": -0.85,
    "maxDrawdown": -0.77,
    "moat": "Narrow",
    "esgRating": "High",
    "esgScore": 4.1,
    "keyThesis": "FDA ปิด compounded semaglutide ทำให้ business model สั่นคลอน ราคาตลาด pricing in bull scenario เกินจริง Kelly=0%",
    "topRisk": "FDA enforcement escalation + GLP-1 subscriber churn + class action lawsuit จาก compounded drug safety",
    "entryZone": "$10–13",
    "positionSize": "1–2% (speculative เท่านั้น)",
    "reportFile": "../reports/HIMS_2026-04-24.md"
  },
  {
    "ticker": "TMDX",
    "company": "TransMedics Group",
    "date": "2026-04-24",
    "sector": "MedTech / Organ Transplant",
    "price": 40,
    "recommendation": "AVOID",
    "blendedFV": 22.5,
    "targetBull": 65,
    "targetBase": 25,
    "stopLoss": 15,
    "convictionEmma": 5,
    "convictionQuinn": 5,
    "convictionBear": 7,
    "convictionAvg": 5.7,
    "pwEV": 22.96,
    "beta": 1.85,
    "sharpe1Y": -0.25,
    "maxDrawdown": -0.82,
    "moat": "Narrow",
    "esgRating": "High",
    "esgScore": 4.7,
    "keyThesis": "OCS technology first-mover แต่ DOJ/SEC investigation ยังเปิดอยู่ = existential risk ราคาสูงกว่า blended FV 40%+",
    "topRisk": "DOJ/SEC investigation negative resolution → NOP suspension + XVIVO เข้าตลาด US + profitability ล่าช้า",
    "entryZone": "$15–22",
    "positionSize": "1–2% (หลัง investigation resolved เท่านั้น)",
    "reportFile": "../reports/TMDX_2026-04-24.md"
  },
  {
    "ticker": "RKLB",
    "company": "Rocket Lab USA, Inc.",
    "date": "2026-04-29",
    "sector": "Industrials / Space & Defense",
    "price": 25,
    "recommendation": "BUY",
    "blendedFV": 38,
    "targetBull": 55,
    "targetBase": 38,
    "stopLoss": 17,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 6.3,
    "pwEV": 34,
    "beta": 1.9,
    "sharpe1Y": 0.5,
    "maxDrawdown": -0.65,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 6.5,
    "esgBreakdown": {
      "e": 5,
      "s": 6,
      "g": 6,
      "overall": 5.7
    },
    "keyThesis": "Vertically integrated small launch + Neutron medium rocket + space systems — SpaceX challenger ที่มีโอกาสจริง",
    "topRisk": "Neutron delay + Launch failure risk + SpaceX competition + High burn rate",
    "entryZone": "$20-27",
    "positionSize": "3-4% (staged)",
    "reportFile": "../reports/RKLB_2026-04-29.md"
  },
  {
    "ticker": "AVGO",
    "company": "Broadcom Inc.",
    "date": "2026-05-18",
    "version": "v3 (Re-Analysis — Macro Headwinds: Yield 4.6% + Moody's + NVDA Event)",
    "previousDate": "2026-05-16",
    "previousRating": "HOLD @ $228 | FV $219",
    "sector": "Technology / Semiconductor & Infrastructure Software",
    "price": 230,
    "recommendation": "HOLD",
    "blendedFV": 208,
    "esgAdjFV": 200,
    "targetBull": 276,
    "targetBase": 230,
    "stopLoss": 190,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 8,
    "convictionAvg": 7,
    "pwEV": 229.4,
    "pwEvBear": 210.7,
    "beta": 1.2,
    "forwardSharpe": -0.09,
    "maxDrawdown": -0.35,
    "mos": -0.106,
    "kelly": "0% (NEGATIVE expected return)",
    "moat": "Wide",
    "esgRating": "Medium-High Risk",
    "esgScore": 4.3,
    "esgBreakdown": {
      "e": 5.3,
      "s": 4.3,
      "g": 3.5,
      "overall": 4.3
    },
    "entryZone": "$200–215",
    "positionSize": "5% existing HOLD; ADD <=2% if AVGO drops to entry zone (combined <=7%)",
    "sensitivityCellsJustify": "10/25 = 40%",
    "wacc": "9.3% (Emma) / 9.8% (Bear)",
    "sp500Reference": 5825,
    "keyThesis": "World-class Wide Moat semi+software hybrid — AI ASIC on track ($16.4B annualized run rate Q1 FY2026), VMware margin >60% sustained, FCF $20.7B/yr, ROIC 27%. Thesis excellent but price $230 = 10.6% above Blended FV $208. Forward Sharpe NEGATIVE = no new capital justified. Entry opportunity: if NVDA miss tomorrow (20 May) → AVGO could drop to $200-215 = T1 ADD zone.",
    "topRisk": "Three converging risks in <60 days: (1) NVDA earnings 20 May (sentiment catalyst) (2) US-China truce expiry July 12 (AVGO China ~18% revenue) (3) Moody's downgrade → yield 4.6% = WACC 9.3% = FV pressure. VMware first renewal cohort FY2027 = longer-term structural risk.",
    "ratingChangeNote": "v2 (2026-05-16) HOLD $219 FV → v3 (2026-05-18) HOLD $208 FV — same rating, but FV -$11 and Forward Sharpe turned NEGATIVE",
    "businessSummary": {
      "oneLiner": "Broadcom ออกแบบ custom AI chip ให้ Google/Meta และขาย networking chip + VMware infrastructure software — Wide Moat semi+software hybrid ที่ FCF สูงมาก",
      "analogy": "เหมือน Apple (hardware design + software ecosystem) แต่ขายให้ enterprise/hyperscaler แทนผู้บริโภค — switching cost สูงมากในทั้งสอง segment",
      "moneyFlow": [
        "Google, Meta, ByteDance จ้าง AVGO ออกแบบ custom AI chip (ASIC) สำหรับ workload เฉพาะของตัวเอง — AI revenue $16.4B run rate (Q1 FY2026)",
        "Networking chip (Tomahawk/Jericho) เชื่อม GPU cluster ใน data center — ~70% hyperscaler backend fabric share",
        "Apple จ่าย AVGO สำหรับ WiFi/BT/RF chip ใน iPhone — Apple = ~20% of total revenue (SEC disclosure)",
        "VMware subscription licenses ให้ 500,000+ enterprise customers = $15.7B FY2025, margin >60% — recurring revenue stream"
      ],
      "whyDifferent": "Unique combination: only company that can design world-class custom AI silicon AND run the VMware monopoly simultaneously. Hock Tan's capital allocation = acquire → monetize → harvest FCF at scale.",
      "simpleRisk": "ราคา $230 = priced for perfection. WACC rise + China binary (18% revenue) + Apple in-house (20% revenue) = three risks that could individually cause -10 to -20% FV drops."
    },
    "thesisBullets": [
      {
        "title": "AI ASIC On Track — $16.4B Run Rate",
        "why": "Q1 FY2026 AI revenue ~$4.1B = $16.4B annualized. On track for management guide $20-22B FY2025."
      },
      {
        "title": "VMware Margin >60% Sustained",
        "why": "Target achieved ahead of schedule. 500,000+ enterprise customers, 3x price hike intact. Pillar B confirmed."
      },
      {
        "title": "Wide Moat — Dual-Engine Defense",
        "why": "Custom ASIC IP (3-5yr relationship build) + VMware switching costs (18-24 month migration) = two independent moat sources."
      },
      {
        "title": "Capital Return Discipline",
        "why": "FCF $20.7B/yr, Dividend growing 20%+ CAGR, Net Debt/EBITDA improved to ~2.0x from 2.8x post-VMware."
      },
      {
        "title": "NVDA Miss = Entry Opportunity",
        "why": "If NVDA disappoints tomorrow (20 May) → AVGO drops -5 to -10% → $207-219 = entry zone activated. Position sizing: T1 ADD <=2%."
      }
    ],
    "bullFlipTriggers": [
      "NVDA beat tomorrow (>=44B) → AI capex confirmed → AVGO AI ASIC pipeline secure → mild bull",
      "US-China truce extended before July 12 → China binary resolved → Bear P-W EV up $10-15",
      "AVGO Q2 FY2026 AI revenue >= $4.5B/Q (run rate >=18B) → full-year $22B+ confirmed",
      "VMware ARR >= $10B with NRR >110% disclosed (June earnings) → churn risk resolved",
      "Hock Tan succession plan named + M&A framework explicit → key-person discount removed"
    ],
    "bearFlipTriggers": [
      "NVDA miss tomorrow (<$41B) → AI capex doubt → review AVGO AI segment → REDUCE potential",
      "US-China chip restrictions announced (any category) → China revenue at risk → REDUCE to 2.5%",
      "VMware churn mentioned explicitly OR ARR growth <5% (June earnings) → REDUCE",
      "AVGO price hits $265+ (>27% above Bear FV $185) → TRIM",
      "Hock Tan health event without succession → immediate re-analysis"
    ],
    "thesisInvalidation": "AI revenue FY2025 <$17B OR VMware GAAP revenue declining 2 quarters OR Alchip >25% Google TPU OR full US-China chip ban (networking + AI) OR dividend cut",
    "customerConcentration": {
      "apple": "~20% (WiFi/BT/RF chips — SEC disclosed; HIGHEST single customer risk)",
      "google": "~10-15% (TPU + networking — multi-sourcing risk: Alchip)",
      "meta": "~3-5% (MTIA ASIC ramp)",
      "byteDance": "~2-3% (AI chip — China binary risk)",
      "vmwareEnterprise": "~40-50% distributed (500,000+ customers; no single >10%)"
    },
    "geographyRevenue": {
      "unitedStates": "~42%",
      "asiaPacificExChina": "~28% (Taiwan/Korea/Japan — semiconductor supply chain)",
      "chinaHK": "~18% (BINARY RISK — US-China truce expiry July 12, 2026)",
      "europe": "~8%",
      "rest": "~4%"
    },
    "revenueSegments": [
      {
        "label": "Custom AI ASIC + Networking",
        "value": 42,
        "revenue": "~$25B TTM",
        "growth": "+45% YoY",
        "margin": "~68%"
      },
      {
        "label": "VMware Infrastructure SW",
        "value": 26,
        "revenue": "~$15.7B TTM",
        "growth": "+240% (post-acq)",
        "margin": "~62%"
      },
      {
        "label": "WiFi/BT/RF (Apple)",
        "value": 19,
        "revenue": "~$11.5B TTM",
        "growth": "-2% YoY",
        "margin": "~55%"
      },
      {
        "label": "Legacy Enterprise SW",
        "value": 13,
        "revenue": "~$7.8B TTM",
        "growth": "-5% YoY",
        "margin": "~58%"
      }
    ],
    "competitorData": [
      {
        "ticker": "AVGO",
        "revenueGrowth": 19,
        "operatingMargin": 62,
        "marketCap": 1080,
        "strengths": "Wide Moat dual-engine (ASIC+VMware), ROIC 27%, FCF $20.7B/yr, capital discipline",
        "weaknesses": "Debt $58.9B, Apple concentration 20%, China 18% binary, Hock Tan succession",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "NVDA",
        "revenueGrowth": 65,
        "operatingMargin": 62,
        "marketCap": 3700,
        "strengths": "CUDA moat, ROIC 80%+, GPU dominance, Blackwell ramp",
        "weaknesses": "ASIC competition from AVGO/MRVL, valuation stretched",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "MRVL",
        "revenueGrowth": 48,
        "operatingMargin": -3,
        "marketCap": 175,
        "strengths": "Custom ASIC co-design Amazon/Google, ethernet switch IP",
        "weaknesses": "Customer concentration 45%, ROIC 4% < WACC",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "QCOM",
        "revenueGrowth": 7,
        "operatingMargin": 26,
        "marketCap": 350,
        "strengths": "QTL licensing 70% margin, Snapdragon AI, Automotive $45B",
        "weaknesses": "Apple modem loss, China 53% revenue binary",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "TXN",
        "revenueGrowth": -2,
        "operatingMargin": 38,
        "marketCap": 160,
        "strengths": "Wide Moat analog/embedded, ROIC 28%, FCF discipline",
        "weaknesses": "Revenue declining, no AI growth story",
        "threatLevel": "LOW"
      }
    ],
    "reportFile": "../reports/AVGO_2026-05-16.md"
  },
  {
    "ticker": "AMD",
    "company": "Advanced Micro Devices, Inc.",
    "date": "2026-05-18",
    "version": "v2 (Re-Analysis — Price Audit Fail Recovery)",
    "previousDate": "2026-05-06",
    "previousRating": "BUY @ $105",
    "sector": "Technology / Semiconductors",
    "price": 455,
    "recommendation": "WAIT",
    "blendedFV": 128,
    "esgAdjFV": 122,
    "targetBull": 280,
    "targetBase": 128,
    "stopLoss": 78,
    "convictionEmma": 6,
    "convictionQuinn": 5,
    "convictionBear": 7,
    "convictionAvg": 6,
    "pwEV": 125,
    "beta": 1.75,
    "forwardSharpe": -0.53,
    "maxDrawdown": -0.57,
    "mos": -0.719,
    "kelly": "NEGATIVE (0%)",
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 5.8,
    "esgBreakdown": {
      "e": 6.3,
      "s": 5,
      "g": 6,
      "overall": 5.8
    },
    "entryZone": "$115–135",
    "positionSize": "0% now (Kelly NEGATIVE); 3-4% at entry zone $115-135 if Conviction >= 7",
    "sensitivityCellsJustify": "0/25 = 0%",
    "keyThesis": "AMD v1 thesis VALIDATED (ราคา +333%) — EPYC server CPU 32-34% share + MI300X $5B+ confirmed. BUT ราคา $455 เกิน Blended FV $128 = MOS -71.9%. Pattern: Price ran ahead of Fair Value (same as NVDA v3, AVGO v2, MRVL v2). รอ entry $115-135 หรือ MI350 catalyst + ROIC cross WACC + China protection.",
    "topRisk": "China export control (20-25% revenue, BIS expansion risk Jul 2026) + NVDA CUDA moat ceiling + ROIC 5-7% < WACC 10.5% = economic value destruction + NVDA Earnings event risk 20 May + AI capex slowdown",
    "ratingChangeNote": "v1 (2026-05-06) BUY $148 FV → v2 (2026-05-18) HOLD/WAIT $128 FV — thesis intact, price consumed MOS",
    "businessSummary": {
      "oneLiner": "AMD ออกแบบ CPU (EPYC สำหรับ server) และ GPU (Instinct MI300X/MI350 สำหรับ AI) แข่งกับ Intel และ NVIDIA",
      "analogy": "เหมือน Pepsi ที่ค่อยๆ กัดส่วนแบ่งตลาด — AMD ไม่ได้ชนะทุกด้าน แต่ได้ออร์เดอร์ใหญ่จาก hyperscalers ที่ต้องการ diversify จาก NVDA",
      "moneyFlow": [
        "Data Center — EPYC CPU 32-34% server share + MI300X AI GPU $5B+/yr FY2025 = ~50-55% revenue, growing fast",
        "Client/PC — Ryzen CPU + Radeon GPU = ~25-28% revenue, slow recovery",
        "Embedded (Xilinx FPGAs) — ~10-12%, still recovering from inventory digestion",
        "Gaming (Sony/Xbox APU semi-custom) — ~8-10%, declining as console cycle ages"
      ],
      "whyDifferent": "x86 CPU duopoly (only AMD + Intel) + TSMC chiplet technology = cost advantage over Intel monolithic; EPYC market share 32-34% gained from <5% in 2019 = structural secular winner",
      "simpleRisk": "CUDA ของ NVIDIA แข็งมาก — ROCm adoption ช้ากว่าคาด; China 20-25% revenue = binary risk (BIS export control); ราคา $455 = premium ที่ต้องการ flawless execution"
    },
    "thesisBullets": [
      {
        "title": "EPYC Server CPU — Secular Winner",
        "why": "Share เพิ่ม 5%→34% ใน 7 ปี; Intel 18A recovery ยังไม่พร้อม; EPYC Zen 5/6 performance roadmap แข็งแกร่ง"
      },
      {
        "title": "MI300X/MI350 — AI GPU Challenger",
        "why": "MI300X $5B+ FY2025 confirmed; hyperscalers diversify จาก NVDA single-source; MI350 H2 2026 = next catalyst"
      },
      {
        "title": "Fabless Model = Capital Efficiency",
        "why": "CapEx ต่ำ (2.5% of revenue); TSMC bears capacity investment; AMD focus on design excellence"
      },
      {
        "title": "Lisa Su Leadership — Best CEO in Semiconductors",
        "why": "Transformed AMD from near-bankruptcy 2015 to $735B company 2026; track record of execution"
      },
      {
        "title": "v1 Thesis VALIDATED",
        "why": "BUY @ $105 → $455 (+333%) = thesis was correct; EPYC + MI300X both materialized as predicted"
      }
    ],
    "customerConcentration": {
      "microsoft": "~15-20% est. (Azure GPU MI300X + EPYC)",
      "meta": "~10-15% est. (Meta AI infrastructure)",
      "amazon": "~8-12% est. (AWS EPYC + GPU)",
      "google": "~5-8% est. (Google Cloud)",
      "top3Combined": "~35-45% Data Center revenue (hyperscaler concentration HIGH)"
    },
    "geographyRevenue": {
      "unitedStates": "~55-60%",
      "china": "~20-25% (BINARY RISK — BIS export control + Huawei competition; US-China truce Jul 2026)",
      "europe": "~10-12%",
      "japanKoreaTaiwan": "~8-10%",
      "rest": "~3-5%"
    },
    "revenueSegments": [
      {
        "label": "Data Center (EPYC+MI300X)",
        "value": 52,
        "revenue": "~$3.7-4.0B Q1 2026",
        "growth": "+80% YoY",
        "margin": "~60%"
      },
      {
        "label": "Client (Ryzen PC)",
        "value": 26,
        "revenue": "~$1.5B/Q",
        "growth": "+8% YoY",
        "margin": "~45%"
      },
      {
        "label": "Embedded (Xilinx)",
        "value": 12,
        "revenue": "~$0.8-1.0B/Q",
        "growth": "recovering",
        "margin": "~55%"
      },
      {
        "label": "Gaming (consoles + RX)",
        "value": 10,
        "revenue": "~$0.5-0.7B/Q",
        "growth": "-15% YoY",
        "margin": "~30%"
      }
    ],
    "competitorData": [
      {
        "ticker": "AMD",
        "revenueGrowth": 28,
        "operatingMargin": 18,
        "marketCap": 735,
        "strengths": "EPYC server share 32-34%, MI300X gaining, Fabless efficiency, Lisa Su execution",
        "weaknesses": "ROCm < CUDA, ROIC 5-7% < WACC 10.5%, China binary, ราคา $455 no MOS",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "NVDA",
        "revenueGrowth": 122,
        "operatingMargin": 62,
        "marketCap": 3700,
        "strengths": "CUDA ecosystem 15yr, Blackwell B200/B300, ROIC 85%, Wide Moat",
        "weaknesses": "ราคา $455 also no MOS vs FV $149 (Charlie re-analysis 2026-05-16)",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "INTC",
        "revenueGrowth": -13,
        "operatingMargin": -8,
        "marketCap": 95,
        "strengths": "x86 legacy install base, 18A IFS recovery, Gaudi3",
        "weaknesses": "Losing server share to AMD, foundry behind TSMC, losses",
        "threatLevel": "LOW"
      },
      {
        "ticker": "QCOM",
        "revenueGrowth": 14,
        "operatingMargin": 26,
        "marketCap": 350,
        "strengths": "Mobile AI (Snapdragon), Automotive $45B pipeline, QTL licensing 70% margin",
        "weaknesses": "Apple modem risk, China 53% binary, ROIC good but AMD threat in PC",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "TSM",
        "revenueGrowth": 38,
        "operatingMargin": 45,
        "marketCap": 1000,
        "strengths": "AMD TSMC dependency = TSMC tailwind; foundry monopoly",
        "weaknesses": "Taiwan geopolitical risk",
        "threatLevel": "LOW"
      }
    ],
    "reportFile": "../reports/AMD_2026-05-06.md"
  },
  {
    "ticker": "MRVL",
    "company": "Marvell Technology, Inc.",
    "date": "2026-05-06",
    "sector": "Technology / Semiconductors",
    "price": 72,
    "recommendation": "BUY",
    "blendedFV": 112,
    "targetBull": 145,
    "targetBase": 112,
    "stopLoss": 52,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 6.3,
    "pwEV": 105,
    "beta": 1.65,
    "sharpe1Y": 0.58,
    "maxDrawdown": -0.55,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 6.2,
    "keyThesis": "Custom AI ASIC kingmaker สำหรับ hyperscalers — Amazon Trainium, Google TPU ใช้ MRVL silicon design + Ethernet switching",
    "topRisk": "Hyperscaler customer concentration ~50% revenue + goodwill impairment risk",
    "entryZone": "$65-75",
    "positionSize": "3% (2 tranches)",
    "businessSummary": {
      "oneLiner": "Marvell ออกแบบ custom AI chip ให้ Amazon และ Google โดยเฉพาะ และทำ ethernet switching chip สำหรับ AI data center — เป็นผู้รับเหมาชั้นนำด้าน chip design",
      "analogy": "เหมือนบริษัทรับเหมาก่อสร้างชั้นนำที่สร้างตาม blueprint ของลูกค้า — Amazon บอกสเปค, MRVL ออกแบบและส่ง chip ให้ผลิตที่ TSMC",
      "moneyFlow": [
        "Amazon และ Google ต้องการ custom AI chip ที่เหมาะกับ workload ตัวเองกว่า GPU สำเร็จรูป — จ้าง MRVL ออกแบบ",
        "MRVL รับ design fee + royalty ต่อชิปที่ produce — margin สูงเพราะไม่ต้องมี fab ของตัวเอง",
        "AI data center ต้องการ ethernet chip เชื่อม GPU เข้าหากัน — MRVL ขาย switch/transceiver chip ด้วย",
        "Custom chip รุ่นถัดไปต้องพัฒนาต่อกัน — ลูกค้า lock in กับ MRVL ยาวนาน switching cost สูง"
      ],
      "whyDifferent": "เป็น 1 ใน 3 บริษัทในโลก (ร่วมกับ Broadcom และ Cadence) ที่มี IP + ทีม engineer ทำ custom AI ASIC ระดับนี้ได้ — ใช้เวลา 10+ ปีสร้าง capability นี้",
      "simpleRisk": "ถ้า Amazon หรือ Google ตัดสินใจตั้งทีมออกแบบ chip เองโดยไม่ผ่าน MRVL รายได้ 45%+ จะหายไป"
    },
    "thesisBullets": [
      {
        "title": "Amazon Trainium = MRVL Revenue",
        "why": "Amazon ใช้ MRVL เป็น lead designer ของ Trainium 3 — เมื่อ AWS hyperscale ขึ้น MRVL revenue โตตาม"
      },
      {
        "title": "Google TPU Co-design",
        "why": "Google เลือก MRVL เป็น co-designer ของ TPU รุ่นใหม่ — ความสัมพันธ์ระยะยาว switching cost สูงมาก"
      },
      {
        "title": "Data Center Ethernet Switch",
        "why": "ทุก AI cluster ต้องใช้ ethernet chip เชื่อม GPU — MRVL ขาย Teralynx switch ให้ hyperscalers ทั่วโลก"
      },
      {
        "title": "MOS +56% vs Blended FV",
        "why": "ณ ราคา $72 ยังห่างจาก FV $112 อีก 56% — ถ้า AI ASIC revenue ยืนยันได้ตาม thesis ราคาจะ re-rate ขึ้น"
      },
      {
        "title": "Fabless Model = High Margin",
        "why": "ออกแบบ chip แต่ไม่มี fab ของตัวเอง — asset-light ทำให้ ROIC สูงเมื่อ revenue scale up"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 6,
      "g": 5,
      "overall": 5.7
    },
    "customerConcentration": {
      "amazon": "~25% (Trainium 2/3 co-design)",
      "google": "~20% (TPU co-design — combined top 2 = ~45%)",
      "microsoft": "~5%",
      "top2Combined": "~45% HIGH concentration risk"
    },
    "geographyRevenue": {
      "unitedStates": "~40%",
      "asiaPacificExChina": "~35% (Taiwan TSMC, Korea Samsung)",
      "china": "~10% (export restriction applies to AI chips)",
      "europe": "~10%",
      "rest": "~5%"
    },
    "revenueSegments": [
      {
        "label": "Data Center (Custom ASIC)",
        "value": 72,
        "revenue": "~$1.1B TTM",
        "growth": "+98% YoY",
        "margin": "~65%"
      },
      {
        "label": "Carrier / Networking",
        "value": 16,
        "revenue": "~$0.25B",
        "growth": "-15% YoY",
        "margin": "~55%"
      },
      {
        "label": "Enterprise / Consumer",
        "value": 12,
        "revenue": "~$0.18B",
        "growth": "-20% YoY",
        "margin": "~45%"
      }
    ],
    "competitorData": [
      {
        "ticker": "MRVL",
        "revenueGrowth": 27,
        "operatingMargin": -3,
        "marketCap": 55,
        "strengths": "Custom ASIC expertise, Amazon+Google relationships, ethernet switch IP",
        "weaknesses": "Top-2 concentration 45%, embedded/consumer segment declining",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "AVGO",
        "revenueGrowth": 51,
        "operatingMargin": 35,
        "marketCap": 1070,
        "strengths": "Google TPU v5 co-design, VMware software margin, scale",
        "weaknesses": "Debt post-VMware $36B, China 19% risk",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "NVDA",
        "revenueGrowth": 93,
        "operatingMargin": 62,
        "marketCap": 2700,
        "strengths": "CUDA ecosystem, H/B GPU demand สูงมาก, pricing power",
        "weaknesses": "Expensive — hyperscalers อยาก diversify ออก",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "INTC",
        "revenueGrowth": -9,
        "operatingMargin": -15,
        "marketCap": 90,
        "strengths": "IFS foundry สำหรับ custom chip, Gaudi3",
        "weaknesses": "Gaudi3 performance ตาม MRVL, foundry ยังไม่ proven",
        "threatLevel": "LOW"
      }
    ],
    "reportFile": "../reports/MRVL_2026-05-06.md"
  },
  {
    "ticker": "STRL",
    "company": "Sterling Infrastructure, Inc.",
    "date": "2026-05-07",
    "sector": "Industrials / Infrastructure & Construction",
    "price": 130,
    "recommendation": "HOLD",
    "blendedFV": 96,
    "targetBull": 128,
    "targetBase": 96,
    "stopLoss": 75,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 5,
    "convictionAvg": 6,
    "pwEV": 85.2,
    "beta": 1.1,
    "sharpe1Y": 0.55,
    "maxDrawdown": -0.38,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 5.4,
    "esgBreakdown": {
      "e": 4,
      "s": 6,
      "g": 6,
      "overall": 5.3
    },
    "keyThesis": "AI/Data center civil contractor — E-Infrastructure (data center site work) โตแรงจาก hyperscaler buildout + IIJA peak spending ปี 2024-2027",
    "topRisk": "DOGE/Federal spending cut + Hyperscaler capex deceleration + Fixed-price inflation risk",
    "entryZone": "$95-110",
    "positionSize": "3-4% (3 tranches)",
    "reportFile": "../reports/STRL_2026-05-07.md"
  },
  {
    "ticker": "V",
    "company": "Visa Inc.",
    "date": "2026-05-07",
    "sector": "Financial Services / Payment Networks",
    "price": 355,
    "recommendation": "HOLD",
    "blendedFV": 288,
    "targetBull": 435,
    "targetBase": 355,
    "stopLoss": 240,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 7,
    "convictionAvg": 6.7,
    "pwEV": 320,
    "beta": 0.9,
    "sharpe1Y": 0.95,
    "maxDrawdown": -0.28,
    "moat": "Wide",
    "esgRating": "Medium",
    "esgScore": 6.4,
    "entryZone": "$285–310",
    "positionSize": "4% (at entry zone)",
    "keyThesis": "World-class payment network toll road — Wide Moat (network effects x 4.3B cards x 130M merchants x 200+ countries). ROIC 50%, asset-light, no credit risk. ราคา $355 = 18% เหนือ FV $290 — รอ entry zone $285-310. DOJ antitrust lawsuit (2024) คือ idiosyncratic tail risk ที่ beta 0.90 ไม่ capture",
    "topRisk": "DOJ antitrust structural remedy (35% prob) — active federal lawsuit; ถ้า ruling ผ่าน = -20-30% on announcement day; stop loss $240; plus US interchange cap legislation risk",
    "businessSummary": {
      "oneLiner": "Visa เป็นเจ้าของระบบ rail ที่ทุกบัตรเครดิต/เดบิต Visa ใช้ส่งข้อมูลการจ่ายเงินระหว่างธนาคาร — ได้ค่าผ่านทางเล็กๆ จากทุก transaction",
      "analogy": "เหมือนเจ้าของทางด่วนที่ทุกคนต้องใช้ — ไม่ว่ารถจะของใคร ต้องจ่ายค่าผ่านทาง Visa เสมอ",
      "moneyFlow": [
        "ลูกค้าแตะบัตร Visa ที่ร้านค้า → ข้อมูล transaction วิ่งผ่านระบบ VisaNet ของ Visa",
        "Visa เก็บ ~0.1-0.2% ของ transaction value เป็น network fee จากธนาคารผู้ออกบัตร",
        "ปริมาณ transaction $15 ล้านล้านต่อปี → รายได้ Visa ~$36B แม้ margin per transaction เล็กมาก",
        "ไม่มีความเสี่ยงด้านเครดิต (ธนาคารออกบัตรรับความเสี่ยงแทน) — margin สะอาดมาก"
      ],
      "whyDifferent": "Network effect สองทาง — ร้านค้ายอมรับ Visa เพราะลูกค้ามีบัตร Visa, ลูกค้าทำบัตร Visa เพราะทุกร้านรับ — วงจรนี้ใช้เวลา 60 ปีสร้างจนคู่แข่งใหม่แทบเป็นไปไม่ได้",
      "simpleRisk": "DOJ ฟ้อง antitrust ในข้อหา debit card monopoly — ถ้าศาลสั่ง structural remedy (แยกธุรกิจ) ราคาจะร่วงหนัก"
    },
    "thesisBullets": [
      {
        "title": "Network Effect 60 ปี ลอกไม่ได้",
        "why": "4.3B บัตร + 130M ร้านค้า + 200+ ประเทศ — ใครจะสร้างเครือข่ายแบบนี้ขึ้นมาใหม่ต้องใช้เวลาและเงินมหาศาล"
      },
      {
        "title": "Asset-Light ไม่รับ Credit Risk",
        "why": "Visa ไม่ปล่อยสินเชื่อ — ถ้าลูกค้าผิดนัด ธนาคารเจ็บ ไม่ใช่ Visa → recession ไม่กระทบมากเท่า bank"
      },
      {
        "title": "ROIC 50% ระดับ World-Class",
        "why": "ทุกบาทที่ลงทุนในธุรกิจสร้างผลตอบแทน 50% — แสดงถึง moat ที่แท้จริง ไม่ต้อง reinvest เยอะเพื่อโต"
      },
      {
        "title": "ดิจิทัล Payment Shift ยังไม่จบ",
        "why": "เงินสดยังมีสัดส่วนสูงในหลายตลาด emerging เช่น อินเดีย, อินโดนีเซีย — เมื่อเปลี่ยนมาดิจิทัล Visa ได้ประโยชน์ตาม"
      },
      {
        "title": "Cross-border Transaction Margin สูง",
        "why": "เวลา travel ไปต่างประเทศ Visa เก็บ fee สูงกว่าปกติ 2-3x — ตลาดท่องเที่ยวฟื้นตัวหลัง COVID = รายได้ขึ้น"
      }
    ],
    "esgBreakdown": {
      "e": 3,
      "s": 5,
      "g": 5,
      "overall": 4.3
    },
    "customerConcentration": {
      "jpmorgan": "~15% (largest card issuer)",
      "bankOfAmerica": "~10%",
      "wellsFargo": "~8%",
      "citibank": "~7%",
      "top4Banks": "~40% (issuing bank partners — not end consumers)"
    },
    "geographyRevenue": {
      "unitedStates": "~45%",
      "europe": "~20%",
      "asiaPacific": "~18%",
      "latinAmerica": "~8%",
      "rest": "~9% (Middle East, Africa)"
    },
    "revenueSegments": [
      {
        "label": "Service Revenues",
        "value": 38,
        "revenue": "~$8.8B TTM",
        "growth": "+8% YoY",
        "margin": "~80%"
      },
      {
        "label": "Data Processing",
        "value": 36,
        "revenue": "~$8.3B",
        "growth": "+8% YoY",
        "margin": "~75%"
      },
      {
        "label": "International Transaction",
        "value": 21,
        "revenue": "~$4.9B",
        "growth": "+11% YoY",
        "margin": "~85%"
      },
      {
        "label": "Other",
        "value": 5,
        "revenue": "~$1.2B",
        "growth": "+5% YoY",
        "margin": "~60%"
      }
    ],
    "competitorData": [
      {
        "ticker": "V",
        "revenueGrowth": 10,
        "operatingMargin": 67,
        "marketCap": 680,
        "strengths": "Network effect 60 ปี, asset-light, ROIC 50%, no credit risk",
        "weaknesses": "DOJ antitrust 35% probability, debit market rule change",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "MA",
        "revenueGrowth": 12,
        "operatingMargin": 57,
        "marketCap": 520,
        "strengths": "Mastercard เกือบเท่ากัน, strong in Europe, cross-border fee สูง",
        "weaknesses": "เผชิญ DOJ risk เหมือนกัน, network ไม่ใหญ่เท่า V ใน US",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "PYPL",
        "revenueGrowth": 3,
        "operatingMargin": 15,
        "marketCap": 70,
        "strengths": "PayPal/Venmo brand ใน digital payment, Braintree B2B",
        "weaknesses": "เป็น layer บน V/MA ไม่ใช่คู่แข่งตรง margin ต่ำกว่ามาก",
        "threatLevel": "LOW"
      },
      {
        "ticker": "AMEX",
        "revenueGrowth": 9,
        "operatingMargin": 20,
        "marketCap": 200,
        "strengths": "Premium brand, closed-loop ไม่ผ่าน bank, spend-centric model",
        "weaknesses": "ยอมรับน้อยกว่า V/MA, exposure สูงกับ premium consumer",
        "threatLevel": "MEDIUM"
      }
    ],
    "reportFile": "../reports/V_2026-05-07.md"
  },
  {
    "ticker": "LDOS",
    "company": "Leidos Holdings, Inc.",
    "date": "2026-05-14",
    "sector": "Defense / Government IT Services",
    "price": 122.88,
    "recommendation": "HOLD",
    "blendedFV": 107,
    "targetBull": 168,
    "targetBase": 141,
    "stopLoss": 80,
    "convictionEmma": 6,
    "convictionQuinn": 5,
    "convictionBear": 8,
    "convictionAvg": 6.3,
    "pwEV": 107.15,
    "beta": 0.8,
    "sharpe1Y": 0.58,
    "maxDrawdown": -0.44,
    "moat": "Narrow",
    "esgRating": "Medium-High Risk",
    "esgScore": 5.3,
    "esgBreakdown": {
      "e": 4,
      "s": 6,
      "g": 6,
      "overall": 5.3
    },
    "entryZone": "$95–115",
    "positionSize": "3% (T1: $105-115, T2: $95-105)",
    "keyThesis": "Defense/GovIT Narrow Moat — 38,000+ cleared employees + mission-critical switching costs. FCF Yield 7.0%, ROIC 17.5%, P/E 11.2x (41% discount vs sector median 19x). Q1 2026 raised guidance. DOGE fear oversold. Backlog ~$38-40B = ~2.4x annual revenue. First Defense/GovIT in portfolio.",
    "topRisk": "DOGE (Dept. of Government Efficiency) budget cuts — unquantifiable Black Swan. Civil segment ($4.5B, 27% revenue) = highest exposure. If DOGE cuts Civil 20% = -$900M revenue. Bear P-W EV $93 < current price. Beta 0.80 understates DOGE idiosyncratic risk.",
    "reportFile": "../reports/LDOS_2026-05-14.md"
  },
  {
    "ticker": "QCOM",
    "company": "Qualcomm Inc.",
    "date": "2026-09-05",
    "version": "v2 (Full Re-Analysis — Tier 1 Quick-Screen -> Tier 2 Full Pipeline)",
    "previousDate": "2026-05-15",
    "previousRating": "HOLD/WAIT @ $218.00 | FV $192.00 | MOS -11.9%",
    "sector": "Semiconductor / Mobile AI / Automotive",
    "bucket": "Value",
    "price": 168.71,
    "recommendation": "AVOID",
    "blendedFV": 111.59,
    "esgAdjFV": 106.01,
    "mos": "-33.9%",
    "mosPct": -33.9,
    "mosPctEsgAdj": -37.16,
    "targetBull": 161.02,
    "targetBase": 111.59,
    "stopLoss": 73,
    "stopLossNote": "N/A — ไม่มี position เปิดอยู่ (never deployed, เดิม HOLD/WAIT). Hypothetical stop $73 (-20%) หากเข้า future watch zone mid $91",
    "convictionEmma": 6,
    "convictionQuinn": 7,
    "convictionBear": 6,
    "convictionAvg": 6.33,
    "pwEV": 111.59,
    "pwEvEmma": 97.15,
    "pwEvQuinn": 94.68,
    "pwEvBear": 103.1,
    "beta": 1.68,
    "sharpe1Y": 0.224,
    "forwardSharpe": 0.224,
    "sharpeDcfImplied": -2.05,
    "kelly": "-7.79 (continuous form, deeply negative — 0/3 scenarios produce positive return, even Bull -2.2%)",
    "wacc": "12.5% (Emma) / 12.53% (Quinn) — เพิ่มจาก 10.75% เดิม (beta 1.35->1.68, Rf 4.35%->4.78%, ทั้งคู่ market-verified 2026-09-05)",
    "maxDrawdown": -0.45,
    "moat": "Narrow",
    "moatNote": "Downgrade จาก Narrow+ (2026-05-15) — Apple modem defection เปลี่ยนจาก 'proven possible' เป็น 'confirmed happening' (QCT Handset -20% YoY)",
    "esgRating": "Low-Medium",
    "esgScore": 6.5,
    "esgBreakdown": {
      "e": 7,
      "s": 6,
      "g": 6.5,
      "overall": 6.5
    },
    "macroRegime": "RISK-ON",
    "macroRegimeNote": "3/4 indicators RISK-ON (VIX 16.34, Yield Curve +40-44bps, HY Spread 265bps); Fed Stance dissent (hikes priced, hawkish Chair Warsh) — ไม่กระทบ AVOID เพราะไม่ deploy อยู่แล้ว",
    "sp500Reference": 7718.6,
    "sp500ReferenceNote": "7,718.60 (Sept 4, 2026 close — Yahoo Finance ^GSPC -0.38% + stockanalysis.com SPY $770.19 -0.39% cross-check ≥2 sources, verified retroactively by Vera 2026-09-05, matches portfolio/decisions.md QCOM v2 row + performance/tracker.md, inter-file consistency PASS)",
    "entryZone": "$85–97 (MOS >=15% BUY gate) — MOS-turns-positive zone $97-112",
    "positionSize": "0% — AVOID, Conviction 6.33 ผ่าน gate (>=6) แต่ MOS -33.9% ล้มเหลวหนัก (ต้องการ >=15%)",
    "keyThesis": "Mobile AI Tollbooth (QTL licensing @69% margin, floor ถึงปี 2027 แม้ Apple เลิกใช้ modem) + Automotive ramp (BMW+VW LOI, exit run-rate $7B raised จาก $6B). แต่ราคาร่วง -22.6% จาก $218 ไม่ได้แปลว่า MOS ดีขึ้น — Blended FV ร่วงเร็วกว่าราคา (-41.9%) เพราะ Apple modem loss confirmed จริง (QCT Handset -20% YoY) + WACC พุ่ง 10.75%->12.5% (beta 1.35->1.68, Rf->4.78%, verified). Reclassified Growth->Value bucket (TTM Rev Growth +1.9%, ต่ำกว่าเกณฑ์ 20%). MOS -33.9% ยังคงติดลบลึก ไม่ผ่าน Value BUY gate.",
    "topRisk": "Twin binary risks: (1) Apple modem loss confirmed materializing worse than guided — QCT Handset -20% YoY; (2) China 46% revenue concentration, truce ต่ออายุถึง 10 พ.ย. 2026 แต่ Sept summit เป็น catalyst ตัดสินสำคัญ. ถ้ายิงพร้อมกัน -> FV ลงโซน $40-80. Street PT $193.10 ห่างจาก Team Blended FV -42.2% (เกิน threshold 25%, unresolved genuine disagreement)",
    "ratingChangeNote": "v1 (2026-05-15) HOLD/WAIT $192 FV @ $218 (MOS -11.9%, Growth bucket) -> v2 (2026-09-05) AVOID $111.59 FV @ $168.71 (MOS -33.9%, Value bucket) — ราคาร่วง -22.6% แต่ FV ร่วงเร็วกว่า (-41.9%), ไม่พลิกบวกอย่างที่ CIO ตั้งสมมติฐานไว้ตอนแรก",
    "reportFile": "../reports/QCOM_2026-05-15.md",
    "businessSummary": {
      "oneLiner": "Qualcomm ออกแบบชิปสมาร์ทโฟน (Snapdragon) และเก็บค่าลิขสิทธิ์สิทธิบัตร 5G จากผู้ผลิตมือถือทั่วโลก กำลังขยายไปรถยนต์และ data center",
      "analogy": "เหมือนเจ้าของสิทธิบัตรที่เก็บค่าผ่านทางจากทุกคันรถที่วิ่งบนถนน 5G ทั่วโลก ไม่ว่าจะใช้เครื่องยนต์ยี่ห้อไหน — บวกกับธุรกิจขายเครื่องยนต์ (ชิป) เอง",
      "moneyFlow": [
        "ผู้ผลิตมือถือ (Samsung, Xiaomi ฯลฯ — Apple เดิมกำลังลดลง) ซื้อชิป Snapdragon จาก QCOM ไปใส่ในโทรศัพท์ = รายได้ QCT (~87% ของรายได้)",
        "ทุกโทรศัพท์ 4G/5G ทั่วโลกต้องจ่ายค่าลิขสิทธิ์สิทธิบัตรให้ QCOM ไม่ว่าจะใช้ชิป QCOM หรือไม่ = รายได้ QTL (margin ~69% EBT)",
        "กำลังขยายไปขายชิปให้รถยนต์ (digital cockpit, ADAS) — VW LOI + BMW primary supplier ใหม่ (29 ก.ค. 2026)",
        "เพิ่งเข้าธุรกิจ data center/AI ผ่านการซื้อ Modular Inc (เสร็จสมบูรณ์ 29 ก.ค. 2026) — รายได้เริ่ม ธ.ค. 2026"
      ],
      "whyDifferent": "QTL licensing เป็น near-zero-capex cash flow ที่หลีกเลี่ยงยาก (patent-essential) แต่ QCT chip moat อ่อนลงจริง — Apple พิสูจน์แล้วว่า switching ออกจาก Snapdragon ทำได้จริงในระดับ mega-customer",
      "simpleRisk": "ลูกค้ารายใหญ่ที่สุด (Apple) กำลังเลิกใช้ชิป QCOM จริง (ยืนยันแล้ว ไม่ใช่แค่ข่าวลือ) ทำให้รายได้ handset หดตัว -20% YoY — Automotive ยังโตไม่ทันชดเชย"
    },
    "thesisBullets": [
      {
        "title": "Apple modem loss confirmed",
        "why": "Management ยืนยัน Q3 FY2026 call ว่า Apple share ต่ำกว่า 20% ที่เคยประมาณ — เป็นข้อเท็จจริงที่เกิดแล้ว ไม่ใช่ risk ที่รอเกิด"
      },
      {
        "title": "Automotive ramp ยังแข็งแกร่งจริง",
        "why": "23 ไตรมาสติดต่อกัน double-digit growth, VW LOI + BMW primary supplier ใหม่, exit run-rate $7B annualized (raised จาก $6B)"
      },
      {
        "title": "QTL licensing floor ยังอยู่",
        "why": "Apple ยังต้องจ่าย patent fee ผ่าน QTL ถึงอย่างน้อยปี 2027 แม้เลิกใช้ modem — wide moat แยกต่างหากจากธุรกิจชิป"
      },
      {
        "title": "China risk ลดลงบางส่วนแต่ยังเปราะบาง",
        "why": "China revenue ลดจาก 53%->46%, truce ขยายถึง 10 พ.ย. 2026 แต่ September summit เป็น catalyst ตัดสินสำคัญที่ยังไม่ resolve"
      },
      {
        "title": "MOS ยังติดลบแม้ราคาร่วง -22.6%",
        "why": "Blended FV ใหม่ $111.59 ลดลงมากกว่าที่ราคาลง (-41.9% vs -22.6%) เพราะ WACC สูงขึ้นจาก beta+Rf และ growth ถูกปรับลงจาก Apple loss ที่ confirmed"
      }
    ],
    "customerConcentration": {
      "apple": "≥10% (confirmed SEC 10-K FY2025, exact % not disclosed) — modem share declining to <20% of iPhone units, trending toward 0%",
      "samsung": "≥10% (confirmed SEC 10-K FY2025, exact % not disclosed)",
      "xiaomi": "≥10% (confirmed SEC 10-K FY2025, exact % not disclosed)",
      "note": "3 customers each ≥10% of consolidated revenue per 10-K FY2025 — concentration risk material, Apple already materializing negatively"
    },
    "geographyRevenue": {
      "china": "~46% (FY2025, down from 53% prior thesis and 67% three years ago) — trade truce extended to Nov 10 2026 but still elevated geopolitical exposure",
      "other": "N/A — full US/Europe/Other breakdown not available in fetched 10-K excerpt this session"
    },
    "revenueSegments": [
      {
        "label": "QCT Handset",
        "value": 52
      },
      {
        "label": "QCT IoT",
        "value": 18
      },
      {
        "label": "QCT Automotive",
        "value": 16
      },
      {
        "label": "QTL Licensing",
        "value": 13
      }
    ],
    "revenueSegmentsNote": "Q3 FY2026 segment annualized run-rate weight [Atlas Data Package Section B] — Handset YoY -20% (confirmed Apple loss), Automotive YoY +61% (record), IoT +9%, Licensing steady",
    "competitorData": [
      {
        "ticker": "QCOM",
        "company": "Qualcomm (subject)",
        "revenueGrowth": 1.9,
        "operatingMargin": 25.56,
        "marketCap": 180.2,
        "strengths": "QTL licensing 69% margin floor to 2027+, ROIC 25.56% (+64% premium vs peer median), Automotive design-win $45B pipeline + BMW/VW",
        "weaknesses": "Revenue growth laggard (+1.9% vs peer median +16.7%), Apple modem loss confirmed, China 46% revenue concentration",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "AVGO",
        "company": "Broadcom",
        "revenueGrowth": 48.7,
        "operatingMargin": 30.54,
        "marketCap": 1080,
        "strengths": "Wide Moat custom AI silicon + VMware, gross margin 75.5% highest in group, ROIC 30.54%",
        "weaknesses": "Valuation แพงมาก P/E 45.6x, leverage สูงจาก VMware",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "MRVL",
        "company": "Marvell Technology",
        "revenueGrowth": 30.6,
        "operatingMargin": 6.94,
        "marketCap": 90,
        "strengths": "Custom silicon สำหรับ hyperscaler AI accelerator, revenue growth สูง",
        "weaknesses": "ROIC ต่ำมาก 6.94% เทียบ valuation แพง P/E 74.5x — quality ไม่ตามทัน valuation",
        "threatLevel": "LOW-MEDIUM"
      },
      {
        "ticker": "TXN",
        "company": "Texas Instruments",
        "revenueGrowth": 16.7,
        "operatingMargin": 25.53,
        "marketCap": 236.2,
        "strengths": "Wide Moat analog/embedded + in-house 300mm fab, ROIC 25.53% ใกล้เคียง QCOM, end-market กระจายตัว",
        "weaknesses": "Growth ช้ากว่า AI peer group, valuation ค่อนข้างแพง P/E 38.6x",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "ON",
        "company": "ON Semiconductor",
        "revenueGrowth": -3.1,
        "operatingMargin": 15.6,
        "marketCap": 28.27,
        "strengths": "ผู้นำ power semiconductor (SiC) สำหรับ EV/automotive",
        "weaknesses": "Revenue หดตัว -3.1% จาก EV slowdown, ROE ต่ำมาก 8.31%",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "SWKS",
        "company": "Skyworks Solutions",
        "revenueGrowth": 0.1,
        "operatingMargin": 6.65,
        "marketCap": 12,
        "strengths": "RF front-end module expert, balance sheet อนุรักษ์นิยม D/E 0.12x ต่ำสุดในกลุ่ม",
        "weaknesses": "Revenue แทบไม่โต, ROE/ROIC ต่ำมาก, พึ่ง Apple เป็นลูกค้าหลักเช่นกัน (canary signal)",
        "threatLevel": "LOW"
      }
    ],
    "competitorDataNote": "operatingMargin ใช้ ROIC (%, verified via Stockanalysis.com 2026-09-05 โดย Emma) เป็น profitability proxy — GAAP operating margin ไม่ได้ fetch แยกรอบนี้ (Atlas Section G ไม่ได้ fetch, WebSearch budget หมด). marketCap: QCOM $180.2B verified today; TXN $236.2B + ON $28.27B จาก ADI analysis 2026-08-29 (~1 สัปดาห์, reliable); AVGO/MRVL/SWKS เป็นตัวเลข order-of-magnitude โดยประมาณ ไม่ได้ re-verify สดรอบนี้ — ใช้เพื่อ scatter chart เท่านั้น ไม่ใช่ input ของ valuation",
    "bullFlipTriggers": [
      "Beta (5Y monthly) mean-reverts ≤1.50 สองไตรมาสติดต่อกัน (objective WACC-durability test)",
      "BMW/VW LOI -> signed contract ≥$2B/yr disclosed volume",
      "Sept 2026 US-China summit ได้ truce extension 12+ เดือน + semiconductor carve-out ชัดเจน",
      "QCT Handset decline ชะลอเหลือ single-digit YoY 2 ไตรมาสติดต่อกัน (Apple loss lapped)",
      "ราคาลงเข้า watch zone $85-97 (MOS>=15%) หรือ FV ขยับขึ้นสู่ $130-150 จาก WACC reversion"
    ],
    "bearFlipTriggers": [
      "China truce ไม่ต่ออายุหลัง 10 พ.ย. 2026 โดยไม่ extend หรือ extend แบบไม่มี semiconductor protection",
      "QCT Handset decline เร่งตัวเกิน -20% YoY ใน Q4 FY2026 print",
      "Insider selling เร่งตัว >$50M ใน 1 ไตรมาส ยังไม่มี buying",
      "Beta ค้างที่ >=1.65 อีก 2 ไตรมาสติดต่อกัน (ยืนยัน structural re-rating)",
      "BMW/VW LOI ถอนหรือ downgrade"
    ],
    "thesisInvalidation": "Apple ยืนยัน 0% modem share พร้อมกับ China truce ล่มหลัง 10 พ.ย. 2026 ในไตรมาสเดียวกัน (twin binary ยิงพร้อมกัน -> FV ลงโซน $40-80) OR Automotive design-win pipeline ($45B) มี cancellation นัยสำคัญ หรือ BMW/VW ถอน LOI อย่างเป็นทางการ",
    "morganQA": "PASS (Data Quality 8.2/10, 0 HIGH / 2 MEDIUM transparency issues — Quinn/Bear single-analyst-construction caveat not fully surfaced, ERP/vol carried-forward not flagged consistently — ไม่ block push). Price verified independently via WebFetch $168.69 vs report $168.71/$168.72 (<0.02%). Blended FV/MOS/ESG-adj FV ทุกตัวคำนวณซ้ำถูกต้อง 100%."
  },
  {
    "ticker": "APP",
    "company": "AppLovin Corporation",
    "date": "2026-05-17",
    "sector": "Digital Advertising / AI Performance Marketing",
    "price": 501,
    "recommendation": "WAIT",
    "blendedFV": 455,
    "targetBull": 930,
    "targetBase": 460,
    "stopLoss": 330,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 7,
    "convictionAvg": 6.67,
    "pwEvQuinn": 534,
    "pwEvBear": 436,
    "beta": 1.73,
    "forwardSharpe": 0.07,
    "maxDrawdown": -0.55,
    "mos": -0.082,
    "kelly": "NEGATIVE",
    "moat": "Narrow",
    "esgRating": "Medium Risk",
    "esgScore": 5.5,
    "revenueGrowthQ1": "+59% YoY",
    "grossMargin": 0.88,
    "ebitdaMargin": 0.54,
    "roic": "119% (raw) / ~50% (adj)",
    "entryZone": "$380–430 (T1) / $330–380 (T2)",
    "positionSize": "7% max (Conv 6.67 < 7.0 IPS threshold — no auto-deploy currently; enter on catalyst + price zone)",
    "keyThesis": "AXON 2.0 AI engine = genuine competitive moat in mobile advertising. Software Platform gross margin 88% (SaaS-level economics). Revenue Q1 2026 +59% YoY ($1.84B). ROIC 119% (adj ~50%). Flywheel: 12,000+ publishers. e-Commerce DSP expansion = 3-5x TAM unlock. Blended FV $460.",
    "topRisk": "China advertiser binary (15-20% revenue) = IMMINENT July 12, 2026. Multiple compression P/E 67x → 40x = -40% if growth decelerates.",
    "esgBreakdown": {
      "e": 7,
      "s": 4,
      "g": 5.5,
      "overall": 5.5
    },
    "sp500Reference": 5800,
    "revenueSegments": [
      {
        "label": "Software Platform",
        "value": 80,
        "revenue": "$1.48B",
        "growth": "+69% YoY",
        "margin": "73%"
      },
      {
        "label": "Apps",
        "value": 20,
        "revenue": "$0.36B",
        "growth": "+17% YoY",
        "margin": "11%"
      }
    ],
    "reportFile": "../reports/APP_2026-05-17.md"
  },
  {
    "ticker": "GEV",
    "company": "GE Vernova Inc.",
    "date": "2026-05-19",
    "version": "v2 (Re-Analysis — Price Audit Fail: $440 → $1,050)",
    "previousDate": "2026-05-09",
    "previousRating": "HOLD @ $440 | FV $263",
    "sector": "Industrials / Clean Energy Infrastructure",
    "bucket": "Growth",
    "price": 1050,
    "recommendation": "HOLD (No New Entry)",
    "blendedFV": 584,
    "esgAdjFV": 555,
    "targetBull": 900,
    "targetBase": 615,
    "stopLoss": 840,
    "convictionEmma": 6,
    "convictionQuinn": 5,
    "convictionBear": 7,
    "convictionAvg": 6,
    "pwEvEmma": 693,
    "pwEvQuinn": 618,
    "pwEvBear": 508,
    "beta": 1.15,
    "forwardSharpe": 0.2,
    "maxDrawdown": -0.45,
    "mos": -0.444,
    "kelly": "NEGATIVE",
    "moat": "Narrow+",
    "esgRating": "Medium Risk",
    "esgScore": 6,
    "esgBreakdown": {
      "e": 6.5,
      "s": 5.5,
      "g": 6,
      "overall": 6
    },
    "entryZone": "$650–750",
    "positionSize": "3% x 0.75 TC = 2.25% (ถ้าราคาเข้า zone; ขณะนี้ 0% เพราะ TC Regime + MOS -44%)",
    "sensitivityCellsJustify": "16-20/25 = 64-80% at $1,050",
    "wacc": "9.5%",
    "sp500Reference": 7403,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "keyThesis": "Clean Energy infrastructure + AI/Data center power demand = secular tailwind. Q1 2026 EPS beat +36%, Revenue +16% YoY confirms thesis. Gas Power backlog $95B+. Electrification of AI data centers = GEV Grid wins. BUT ราคา $1,050 เกิน Blended FV $584 ถึง 80% = MOS -44%. Growth MOS FAIL (Reverse DCF + Multiple Percentile). รอ entry zone $650-750 หรือ Wind segment turnaround confirmed.",
    "topRisk": "ราคาขึ้น +130% จาก $440 อาจมี narrative premium; Wind segment margin ยังลบ; hyperscaler power demand concentration; Gas Power backlog ยาวแต่ execution risk; TRANSITIONAL-CAUTIOUS ระงับ deployment",
    "ratingChangeNote": "v1 (2026-05-09) HOLD $263 FV @ $440 → v2 (2026-05-19) HOLD $584 FV @ $1,050 — thesis ยิ่งแข็ง แต่ราคาวิ่งเกิน FV ไกลมากขึ้น",
    "businessSummary": {
      "oneLiner": "GE Vernova ผลิตและติดตั้ง gas turbine, wind turbine, และ grid equipment ที่ป้อนไฟให้ AI data centers และโครงสร้างพื้นฐานพลังงานสะอาดทั่วโลก",
      "analogy": "เหมือนผู้รับเหมาก่อสร้างสนามบินในยุค AI — ทุก data center ที่ Microsoft/Google/Amazon สร้าง ต้องการไฟ GEV ส่ง",
      "moneyFlow": [
        "Gas Power (HA turbine) — backlog $95B+ รับออร์เดอร์ล่วงหน้า 5-7 ปี จากรัฐบาลและ utility หลายประเทศ",
        "Wind (Onshore + Offshore) — ยังขาดทุน แต่ order book ขยายตัว; offshore คือ upside สูง ระยะยาว",
        "Electrification/Grid — transformer และ grid upgrade สำหรับ data center = fastest growing segment",
        "Services/Aftermarket — recurring revenue จาก servicing turbine ที่ติดตั้งแล้ว — margin สูง"
      ],
      "whyDifferent": "HA turbine เป็น technology ชั้นนำที่ใช้เวลา 20 ปีพัฒนา — คู่แข่ง (Siemens Energy, Mitsubishi) ยังตามหลัง; GEV เป็นหนึ่งในสองบริษัทในโลกที่ทำได้ในระดับ utility-scale",
      "simpleRisk": "ราคา $1,050 สะท้อน bull scenario มากเกินไปแล้ว; Wind margin ยังลบและต้องใช้เวลาอีก 2-3 ปี; AI capex อาจชะลอถ้า hyperscaler เปลี่ยนใจ"
    },
    "thesisBullets": [
      {
        "title": "Q1 2026 Beat Confirms Thesis",
        "why": "Revenue +16% YoY, EPS beat +36% = Gas Power recovery ไม่ใช่แค่ narrative — ตัวเลขยืนยันแล้ว"
      },
      {
        "title": "AI Power Demand = GEV Grid Wins",
        "why": "ทุก MW ที่ data center ใช้ต้องมาจาก grid — GEV transformer + grid equipment อยู่ในตำแหน่งดีที่สุด"
      },
      {
        "title": "Gas Power Backlog $95B+",
        "why": "5-7 ปีของออร์เดอร์ที่ lock in แล้ว = revenue visibility สูงผิดปกติ — downside limited ถ้า execution ดี"
      },
      {
        "title": "Wind Turnaround = Option Value",
        "why": "Wind ยังลบอยู่ แต่ถ้า offshore ramp + margin improvement เกิดขึ้น = significant upside จาก current FV"
      },
      {
        "title": "Electrification Megatrend = Secular",
        "why": "โลกต้องการไฟมากขึ้น 40-60% ภายในปี 2040 — GEV อยู่ตรงกลางของ supply chain นี้"
      }
    ],
    "customerConcentration": {
      "utilities": "~45% (Utility companies globally — no single >10%)",
      "governments": "~25% (Government energy projects — backlog-driven)",
      "hyperscalers": "~15% (Microsoft/Google/Amazon power purchase for data centers)",
      "industrials": "~15% (Industrial customers)"
    },
    "geographyRevenue": {
      "unitedStates": "~38%",
      "europe": "~28%",
      "asiaPacific": "~18%",
      "middleEastAfrica": "~10%",
      "rest": "~6%"
    },
    "revenueSegments": [
      {
        "label": "Gas Power",
        "value": 48,
        "revenue": "~$8.5B TTM",
        "growth": "+18% YoY",
        "margin": "~12%"
      },
      {
        "label": "Wind (Onshore+Offshore)",
        "value": 28,
        "revenue": "~$5.0B TTM",
        "growth": "+8% YoY",
        "margin": "~-5% (improving)"
      },
      {
        "label": "Electrification/Grid",
        "value": 16,
        "revenue": "~$2.8B TTM",
        "growth": "+25% YoY",
        "margin": "~15%"
      },
      {
        "label": "Services",
        "value": 8,
        "revenue": "~$1.4B TTM",
        "growth": "+10% YoY",
        "margin": "~22%"
      }
    ],
    "competitorData": [
      {
        "ticker": "GEV",
        "revenueGrowth": 16,
        "operatingMargin": 8,
        "marketCap": 285,
        "strengths": "HA turbine leadership, Gas Power backlog $95B+, Grid equipment for AI data centers",
        "weaknesses": "Wind margin still negative, ราคา $1,050 = MOS -44%, TC Regime blocks new entry",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "SIEGY",
        "revenueGrowth": 12,
        "operatingMargin": 6,
        "marketCap": 45,
        "strengths": "European energy transition, offshore wind scale",
        "weaknesses": "Financial difficulties in wind (Siemens Gamesa losses), German exposure",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "ETN",
        "revenueGrowth": 14,
        "operatingMargin": 19,
        "marketCap": 135,
        "strengths": "Electrical components for data centers, ROIC 18%, margin discipline",
        "weaknesses": "Less direct gas turbine exposure than GEV",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "PWR",
        "revenueGrowth": 18,
        "operatingMargin": 9,
        "marketCap": 48,
        "strengths": "Grid infrastructure services, IIJA spending beneficiary",
        "weaknesses": "Labor-intensive, margin pressure from inflation",
        "threatLevel": "LOW"
      }
    ],
    "bullFlipTriggers": [
      "ราคาลงสู่ $650-750 (MOS 10-16% vs Blended FV $615 pre-ESG) + Q2 2026 Revenue growth ยืนยัน +12%+",
      "Wind segment EBIT margin ขึ้นสู่ breakeven ภายใน Q3 2026 — SOTP FV เพิ่ม +$80-100/share",
      "Hyperscaler ประกาศ long-term PPA กับ GEV gas turbine ใหม่ > $5B — AI power demand confirmed",
      "WACC ลด 50bp (Fed cuts) → DCF FV เพิ่ม ~$40-60/share → entry zone ขยับขึ้น",
      "Macro Regime กลับสู่ RISK-ON → Force Deploy + position size multiplier 1.0x"
    ],
    "bearFlipTriggers": [
      "Q2 2026 Revenue growth < +8% — Q1 beat เป็น pull-forward ไม่ใช่ trend",
      "Wind offshore project cancel หรือ delay > 6 เดือน — offshore upside เสียไป",
      "Hyperscaler ประกาศลด AI capex — Grid demand narrative breaks",
      "Gas turbine backlog ลดลง YoY ครั้งแรก — supply/demand สมดุลแล้ว",
      "Stop Loss $840 (-20% จาก $1,050) triggered — IPS risk rule"
    ],
    "thesisInvalidation": "Revenue growth กลับลบ 2 ไตรมาสติดต่อกัน OR Wind margin ยังลบเกิน -10% หลัง FY2027 OR Gas Power backlog ลดต่ำกว่า $70B (< 5 ปี backlog) OR hyperscaler AI capex cut > 30%",
    "reportFile": "../reports/GEV_2026-05-09.md"
  },
  {
    "ticker": "NOK",
    "company": "Nokia Corporation (ADR)",
    "date": "2026-05-19",
    "version": "v2 (Re-Analysis — Price Audit Fail: $4.80 → $13.74)",
    "previousDate": "2026-05-12",
    "previousRating": "HOLD @ $4.80 | FV $8.34",
    "sector": "Technology / Telecommunications Equipment & Patent Licensing",
    "bucket": "Value",
    "price": 13.74,
    "recommendation": "HOLD (No New Entry)",
    "blendedFV": 11.55,
    "esgAdjFV": 10.97,
    "targetBull": 21.5,
    "targetBase": 15.1,
    "stopLoss": 11,
    "convictionEmma": 5,
    "convictionQuinn": 5,
    "convictionBear": 6,
    "convictionAvg": 5.3,
    "pwEvEmma": 10.24,
    "pwEvQuinn": 14.8,
    "pwEvBear": 11.65,
    "beta": 0.95,
    "forwardSharpe": 0.25,
    "maxDrawdown": -0.78,
    "mos": -0.16,
    "kelly": "3% raw / 0.75% quarter-Kelly (near-zero)",
    "moat": "Narrow",
    "esgRating": "Medium Risk",
    "esgScore": 5.65,
    "esgBreakdown": {
      "e": 7,
      "s": 4.5,
      "g": 5.5,
      "overall": 5.65
    },
    "entryZone": "$9–10",
    "positionSize": "1.5% x 0.75 TC = 1.125% (เฉพาะเมื่อราคาเข้า zone; ขณะนี้ 0% เพราะ TC Regime + MOS -16%)",
    "wacc": "8.75%",
    "sp500Reference": 7403,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "addrisk": "ADR — EUR/USD embedded; Finnish WHT 15%",
    "keyThesis": "Nokia 5G/6G equipment + Patent Licensing (Nokia Technologies) moat — Revenue recovery Q4 2025 + Q1 2026 triggered initial Bull Flip. EUR/USD 1.13 (+3.7% vs 1.09 in v1) = EPS tailwind. BUT ราคา $13.74 = 52W High; เกิน Emma FV $10.24 และ Bear FV $11.65; Blended FV $11.55 = MOS -16%. FRAND/SEP regulation = tail risk to Nokia Technologies (€1.6B revenue). รอ entry zone $9-10 + Revenue recovery ยืนยัน >= 3 ไตรมาส.",
    "topRisk": "ราคาขึ้น +186% จาก $4.80 อาจมี narrative premium; FRAND legislation (EU) อาจบังคับลด patent royalties 20-30%; Goodwill €11-12B = impairment risk ถ้า recession H2 2026; Revenue recovery ยังแค่ 2 ไตรมาส; ADR = EUR/USD risk embedded",
    "ratingChangeNote": "v1 (2026-05-12) HOLD $8.34 FV @ $4.80 → v2 (2026-05-19) HOLD $11.55 FV @ $13.74 — FV เพิ่มเพราะ EUR/USD ขึ้น + revenue recovery confirmed, แต่ราคา +186% ทำให้ MOS กลับเป็นลบ",
    "businessSummary": {
      "oneLiner": "Nokia ขาย 5G/6G equipment ให้ carrier ทั่วโลกและเก็บ patent royalty จากสมาร์ทโฟนทุกเครื่องที่ใช้เทคโนโลยี Nokia — สองขาธุรกิจที่แตกต่างกันมาก",
      "analogy": "เหมือนบริษัทก่อสร้าง 5G highway ที่ยังเก็บค่าผ่านทาง (patent royalty) จากทุกคนที่ใช้ถนนที่สร้างไว้ตั้งแต่ยุค 3G/4G",
      "moneyFlow": [
        "Mobile Networks — ขาย 5G radio equipment ให้ AT&T, Verizon, T-Mobile, India telcos — แข่งกับ Ericsson และ Huawei",
        "Nokia Technologies — เก็บ patent royalty จาก Apple, Samsung, Xiaomi ทุกเครื่องที่ใช้ Nokia SEP (Standard Essential Patent)",
        "Network Infrastructure — optical network equipment ให้ enterprise และ carrier",
        "Cloud and Network Services — managed services revenue"
      ],
      "whyDifferent": "Nokia Technologies patent portfolio = recurring revenue ที่ไม่ต้องลงทุน capex เพิ่ม — คล้าย toll road; เป็นหนึ่งใน top 3 SEP holder ในโลก (ร่วมกับ Ericsson และ Qualcomm)",
      "simpleRisk": "EU กำลัง finalize FRAND regulation ที่อาจบังคับให้ Nokia Technologies ลด royalty rates 20-30% — กระทบ Nokia Technologies revenue หลัก €1.6B; ราคา $13.74 = 52W High ไม่มี technical support ด้านบน"
    },
    "thesisBullets": [
      {
        "title": "Revenue Recovery Q4+Q1 Triggered Bull Flip",
        "why": "Revenue +5%+ สองไตรมาสติดต่อกัน = Bull Flip Trigger #1 เริ่มแล้ว — แต่ยังต้องการ Q3 เพื่อ confirm structural recovery"
      },
      {
        "title": "EUR/USD 1.13 = EPS Tailwind",
        "why": "EUR แข็งขึ้น 3.7% จาก 1.09 ในเดือน 5/12 → EPS USD เพิ่ม ~3-4% → FV เพิ่ม ~$0.50-1.00/ADR"
      },
      {
        "title": "Nokia Technologies Patent Moat",
        "why": "SEP portfolio หลายพันสิทธิบัตรที่ใช้เวลา 30+ ปีสะสม — ไม่มีคู่แข่งใหม่สร้างได้; licensing revenue recurring และ asset-light"
      },
      {
        "title": "India 5G Expansion = Pipeline",
        "why": "India 5G rollout = multi-year investment ที่ Nokia เป็น preferred vendor — geography diversification จาก US/Europe"
      },
      {
        "title": "CEO Pekka Lundmark Turnaround",
        "why": "Restructuring โปรแกรม layoff 14,000 คน ส่งผล margin ดีขึ้น; EBITDA margin 12-14% จาก single digit ในปี 2022"
      }
    ],
    "customerConcentration": {
      "attVerizon": "~20% combined (US largest carriers — critical but recoverable)",
      "india5G": "~15% (Bharti Airtel + Jio combined — growing)",
      "europeanCarriers": "~30% (fragmented — Deutsche Telekom, BT, Orange, etc.)",
      "otherAsia": "~20%",
      "nokiaTechLicensing": "~15% of total revenue (Apple, Samsung, etc. royalties)"
    },
    "geographyRevenue": {
      "europe": "~35%",
      "asiaPacific": "~30% (India growing rapidly)",
      "northAmerica": "~25%",
      "rest": "~10%"
    },
    "revenueSegments": [
      {
        "label": "Mobile Networks (5G)",
        "value": 45,
        "revenue": "~€4.8B TTM",
        "growth": "+8% YoY",
        "margin": "~8%"
      },
      {
        "label": "Network Infrastructure",
        "value": 22,
        "revenue": "~€2.3B TTM",
        "growth": "+5% YoY",
        "margin": "~10%"
      },
      {
        "label": "Nokia Technologies (Patent)",
        "value": 16,
        "revenue": "~€1.6B TTM",
        "growth": "+3% YoY",
        "margin": "~80%"
      },
      {
        "label": "Cloud & Network Services",
        "value": 17,
        "revenue": "~€1.8B TTM",
        "growth": "+4% YoY",
        "margin": "~6%"
      }
    ],
    "competitorData": [
      {
        "ticker": "NOK",
        "revenueGrowth": 5,
        "operatingMargin": 10,
        "marketCap": 77.6,
        "strengths": "Nokia Technologies SEP moat, 5G global scale, Finland HQ (NATO alignment), EUR/USD tailwind",
        "weaknesses": "FRAND tail risk, Goodwill €12B legacy, ADR complexity, revenue recovery only 2Q",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "ERIC",
        "revenueGrowth": 3,
        "operatingMargin": 8,
        "marketCap": 28,
        "strengths": "5G equipment co-leader with Nokia, strong in US carrier relationships",
        "weaknesses": "Bribery scandal legacy, weaker patent portfolio than Nokia",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "HUAWEI",
        "revenueGrowth": 8,
        "operatingMargin": 11,
        "marketCap": "Private",
        "strengths": "Lowest cost 5G equipment, China + EM market dominant",
        "weaknesses": "US ban = excluded from US/EU/AU markets; geopolitical risk",
        "threatLevel": "MEDIUM (ex-US/EU)"
      },
      {
        "ticker": "CSCO",
        "revenueGrowth": -2,
        "operatingMargin": 28,
        "marketCap": 220,
        "strengths": "Enterprise networking dominance, subscription software pivot, ROIC 30%",
        "weaknesses": "5G core competition only; not direct RAN competitor",
        "threatLevel": "LOW"
      }
    ],
    "bullFlipTriggers": [
      "ราคาลงสู่ $9-10 (MOS 5-15% vs Blended FV $11.55) + Revenue recovery ยืนยัน >= 3 ไตรมาส",
      "Nokia Technologies patent deal ใหม่ > $400M/yr — confirm patent moat growing",
      "AT&T/Verizon ประกาศ capex increase FY2026 — Mobile Networks tailwind ชัด",
      "FRAND court case ชนะ (Nokia vs Vivo/Oppo) — confirm SEP moat",
      "EUR/USD ขึ้นสู่ 1.20+ — EPS USD เพิ่ม +5-8% → FV ขึ้น $1-2/ADR"
    ],
    "bearFlipTriggers": [
      "Q2 2026 Revenue growth < +2% — Q4+Q1 = blip ไม่ใช่ recovery",
      "EU FRAND legislation passed — Nokia Technologies revenue model disrupted",
      "Goodwill impairment >= €2B — capital allocation weakness confirmed",
      "Nokia Technologies แพ้ court case > €500M — patent moat weakens",
      "Stop Loss $11.00 triggered — IPS risk rule"
    ],
    "thesisInvalidation": "EU/US FRAND law บังคับลด SEP royalty >= 30% OR Nokia ประกาศขาย Nokia Technologies OR CEO Pekka Lundmark ลาออกโดยไม่มีผู้สืบทอด OR Revenue กลับลบ 2 ไตรมาสติดต่อกัน",
    "reportFile": "../reports/NOK_2026-05-12.md"
  },
  {
    "ticker": "ADBE",
    "company": "Adobe Inc.",
    "date": "2026-09-11",
    "sector": "Technology / Creative & Marketing Software (SaaS)",
    "price": 249.35,
    "recommendation": "HOLD (Lightweight FV Re-Verify 2026-09-11 -- escalation recommended, not urgent)",
    "blendedFV": 369,
    "esgAdjFV": 302,
    "targetBull": 465,
    "targetBase": 311,
    "stopLoss": 185,
    "convictionEmma": 8,
    "convictionQuinn": 7,
    "convictionBear": 7,
    "convictionAvg": 7.5,
    "pwEV": 316,
    "beta": 1.25,
    "sharpe1Y": 0.7,
    "maxDrawdown": -0.56,
    "moat": "Wide",
    "esgRating": "Low-Medium",
    "esgScore": 7.2,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "sp500Reference": 7399,
    "keyThesis": "Q3 FY26 results confirmed 2026-09-11 (reported 09-10 after close, Emma lightweight re-verify): Revenue $6.76B (+13% YoY, beat $6.70B), Non-GAAP EPS $6.13 (+15%, beat $6.09). AI-first ARR $650M (+150%+ YoY) -- exceeded Bull Flip Trigger #1 ($500M) early. Total ARR $27.5B (+11.2%). FY26 guide raised: Revenue $26.576-26.626B, GAAP EPS $18.12-18.17. Watch item: RPO growth decelerated to +8% YoY. Surprise: CEO succession announced 09-03 -- Anil Chakravarthy becomes President & CEO effective 2026-12-01, Shantanu Narayen -> Executive Chair. Orderly (not a Bear Flip trigger) but stock sold -4.45% after-hours despite the beat. Emma FV $311.70(stale) -> $369 (barely moved despite tighter WACC/TGR methodology -- thesis robust). MOS +14.4% -> +32.4%. Conviction 7.3 -> 7.5. Emma recommends escalating to full pipeline next round (not urgent, 0 Bear Flip / 0 Thesis Invalidation fired). See reports/ADBE_2026-05-09.md Update Log 2026-09-11.",
    "topRisk": "CEO transition (Chakravarthy takes over 2026-12-01) needs a fresh Bear read next round -- market already sold off -4.45% after-hours on the news despite an earnings beat, suggesting real transition-risk pricing. RPO growth deceleration to +8% YoY needs Quinn's quant lens -- could be an early version of the same monetization-lag pattern seen in CRM's stagnant cRPO.",
    "entryZone": "$240–260 (T1) / $215–235 (T2) / $190–210 (T3)",
    "positionSize": "5% (Quarter-Kelly 7.8% → cap 5%, Wide Moat FCF-positive)",
    "businessModel": {
      "oneLiner": "Adobe ขาย subscription ซอฟต์แวร์ความคิดสร้างสรรค์ (Photoshop, Illustrator, PDF) ให้ designers และ enterprise ทั่วโลก",
      "analogy": "เหมือน Microsoft Office สำหรับ creative professionals — ถ้าอยากทำงานด้านกราฟิกหรือ content ต้องผ่าน Adobe",
      "moneyFlow": [
        "Creative Cloud: $13B ARR จาก 35M subscribers ที่จ่าย $55-80/เดือน/คน",
        "Document Cloud: $3.7B จาก Acrobat + Adobe Sign — PDF เป็น standard enterprise ทั่วโลก",
        "Experience Cloud: $4.8B จาก enterprise marketing software (Analytics, Target, Marketo)",
        "Firefly API: emerging B2B revenue จาก commercially-safe AI image generation"
      ],
      "whyDifferent": "Firefly ฝึกบน licensed content = ไม่มี IP liability vs Midjourney/SD — enterprise ต้องการ legally-safe AI; .PSD/.AI/.PDF format standards ที่ใช้ 40 ปี = switching cost สูงมาก",
      "simpleRisk": "ถ้า AI tools อย่าง Canva หรือ open-source ลด learning curve ของ design จนคนทั่วไปไม่ต้องเรียน Adobe = subscriber base หดได้"
    },
    "catalysts": [
      {
        "date": "Q2 FY2026 (Jun 2026)",
        "event": "Earnings + Firefly revenue first data point",
        "magnitude": "HIGH"
      },
      {
        "date": "Q3 FY2026 (Oct 2026)",
        "event": "Adobe MAX Conference + AI agent expansion",
        "magnitude": "HIGH"
      },
      {
        "date": "H1 2027",
        "event": "Firefly Revenue $200M thesis check",
        "magnitude": "CRITICAL"
      }
    ],
    "bullFlipTriggers": [
      "Firefly API Revenue >= $500M ใน FY2026",
      "Creative Cloud Subscriber Growth >= 8% YoY",
      "International Revenue Growth >= 15% (currency-neutral)",
      "Operating Margin Expansion >= 35% GAAP",
      "EV/EBITDA re-rate >= 18x"
    ],
    "bearFlipTriggers": [
      "Revenue Growth <= 8% สองไตรมาสติดกัน",
      "Canva/Google ชนะ Enterprise RFP >= 3 Fortune 500 ใน 12 เดือน",
      "FCF Margin <= 35%",
      "DOJ/EU เปิดสอบสวน antitrust ใหม่",
      "Shantanu Narayen ลาออกโดยไม่มี succession plan"
    ],
    "thesisInvalidation": "Firefly ไม่ generate revenue >= $200M ภายใน Q2 FY2027 หรือ Creative Cloud subscriber absolute decline สองไตรมาสติดกัน",
    "reportFile": "../reports/ADBE_2026-05-09.md"
  },
  {
    "ticker": "NOW",
    "company": "ServiceNow Inc.",
    "date": "2026-08-24",
    "version": "v2 (Full Re-Analysis + TGR Correction, Round 2 QA PASS)",
    "sector": "Enterprise Software / SaaS / Agentic AI Platform + Cybersecurity (post-Armis)",
    "price": 128.48,
    "recommendation": "HOLD — Maintain T1, No New Deployment (dashboard sync 2026-12-07: blendedFV ตรงกับ portfolio.js แล้ว — Emma lightweight re-verify 2026-10-31 เคยปรับ FV $125.65→$110.20 ไปแล้วแต่ยังไม่ sync เข้า data.js REPORTS)",
    "blendedFV": 110.20,
    "esgAdjFV": 119.37,
    "targetBull": 183.38,
    "targetBase": 125.65,
    "stopLoss": 93,
    "convictionEmma": 5.5,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 5.83,
    "mosPct": -2.2,
    "mosPctEsgAdj": -7.09,
    "pwEV": 131.87,
    "pwEvBear": 114.69,
    "beta": 0.93,
    "sharpe1Y": 0.7,
    "sharpe1YNote": "ไม่ได้ refresh ใน Full Re-Analysis รอบนี้ (2026-08-24) — ค่าจากรายงาน 2026-05-11 เดิม, นอกขอบเขต WACC/DCF/TGR-focused re-analysis รอบนี้",
    "maxDrawdown": -0.583,
    "moat": "Wide",
    "esgRating": "Medium",
    "esgScore": 6.3,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS Round 2 (Data Quality 8.6/10) — Round 1 FAIL RULE_VIOLATION (Terminal Growth Rate 3.5% เกินเพดาน 3%)",
    "sp500Reference": 7674.37,
    "sp500ReferenceNote": "7,674.37 (2026-08-21 close) — ตามที่ระบุในรายงาน Full Re-Analysis",
    "bucket": "Growth",
    "entryZone": "No new entry — T1 filled @ $89.47 (existing position, unrealized +43.6%); T2/T3 zones เดิม ($72-84 / $60-71) stale ไม่ relevant อีกต่อไป",
    "positionSize": "5% cap (existing T1 เท่านั้น — ไม่เพิ่ม, conviction gate ไม่ผ่าน 5.83 < 6.5, Quarter-Kelly 2.76% ต่ำกว่า IPS floor 3%)",
    "keyThesis": "Full Re-Analysis + TGR Correction (2026-08-24) แก้ methodology 4 ชั้น: (1) DCF NOPAT-based แทน reported-FCF ที่พองจาก SBC (2) Armis acquisition net-debt flip เข้า valuation (3) WACC verified (Beta 0.93/ERP 4.45% แทน unverified 1.10/5.5%) (4) Terminal Growth Rate ceiling correction (3.5%→3.0% ตาม Morgan QA). Blended FV $125.65, MOS พลิกลบ -2.20% เป็นครั้งแรก, Conviction 5.83/10 ต่ำกว่า Growth gate 6.5. Wide Moat + Multiple Percentile ยัง PASS แข็งแกร่ง แต่ไม่เหลือ MOS cushion ให้ Beta ผิดพลาดได้อีกแล้ว",
    "topRisk": "Beta re-rate สูงกว่า 0.93 verified — Beta ขยับเพียง 0.93→1.05 พลิก Blended MOS จาก -2.2% เป็น ~-11.6% ทันที (ไม่เหลือ MOS cushion เลยหลัง TGR correction); รองลงมาคือ Armis integration/synergy non-realization (23x ARR premium, -42% stock reaction) และ peer premium compression",
    "reportFile": "../reports/NOW_2026-05-11.md",
    "businessSummary": {
      "oneLiner": "ServiceNow คือ platform enterprise workflow automation (ITSM/HR/Customer Service) ที่กำลังขยายสู่ Agentic AI และล่าสุดเข้าซื้อ Armis เพื่อขยายสู่ cybersecurity/asset-visibility",
      "analogy": "เหมือน 'operating system' สำหรับ workflow ขององค์กรขนาดใหญ่ — ล่าสุดเพิ่มธุรกิจ cybersecurity/asset-visibility (Armis) เข้ามาด้วย ยังขายแบบ standalone ไม่ integrate เต็มกับ core platform",
      "moneyFlow": [
        "ลูกค้า Global 2000 (~1,750+ ราย) จ่าย subscription รายปีเพื่อใช้ Now Platform บริหาร IT/HR/Customer workflow (>97% ของ revenue เป็น subscription)",
        "Armis ($7.75B, ปิดดีล เม.ย. 2026) เพิ่ม cybersecurity/asset-visibility สำหรับ IT/OT/medical devices — ปัจจุบันยังขายแบบ standalone ไม่ integrate เต็มกับ core platform",
        "กำไรมาจาก operating leverage แต่ SBC (16% ของ revenue) กัดกินกำไรทางบัญชีมาก — GAAP operating margin จริง (~12-15%) ต่ำกว่าที่ narrative 'high-margin SaaS' มักบอก",
        "SBC per-share ($2.12) สูงกว่า GAAP diluted EPS ($1.60) ทั้งหมด — red flag คุณภาพกำไรชัดเจนที่ Bear ชี้ในรายงาน"
      ],
      "whyDifferent": "Switching cost สูงมาก (migration 2-4 ปี, renewal 97-98%) จาก workflow data มหาศาลของ Global 2000 — แต่การซื้อ Armis เป็นดีล cybersecurity ตัวที่ 4 ใน ~1 ปี ทำให้เกิดคำถามว่าเป็น organic platform expansion ตาม playbook เดิม หรือ capital-allocation opportunism ตามกระแส cybersecurity sector ที่ร้อนแรง — Bear ยังตัดสินไม่ได้ 100% (deal เพิ่งปิด 4 เดือน)",
      "simpleRisk": "หลัง TGR correction (3.5%→3.0% ตามเพดาน Morgan QA) Blended FV ลดลง ~7% ทำให้ MOS พลิกจากบวกเป็นลบ (-2.20%) เป็นครั้งแรก — ไม่เหลือ margin ให้ Beta หรือสมมติฐานอื่นผิดพลาดได้อีกแล้ว"
    },
    "thesisBullets": [
      {
        "title": "Wide Moat Workflow Platform ยังแข็งแกร่ง",
        "why": "Switching cost VERY HIGH (migration 2-4 ปี), renewal-proxy 97-98%, workflow data มหาศาลจาก Global 2000 ที่ competitors หาไม่ได้ — ไม่เปลี่ยนแปลงจากการ re-analysis หรือ TGR correction"
      },
      {
        "title": "Multiple Percentile Valuation ยัง PASS แข็งแกร่ง",
        "why": "EV/Revenue 9.13x ต่ำกว่า own-stock 5Y floor (10.6x) = 0th percentile — multiple-based method ไม่ขึ้นกับ TGR/WACC เลย จึงไม่ถูกกระทบจาก TGR correction"
      },
      {
        "title": "MOS พลิกลบเป็นครั้งแรก (-2.20%)",
        "why": "TGR ceiling correction (3.5%→3.0% ตาม Morgan QA Round 1 FAIL) ลด Blended FV ~7% เพราะ Terminal Value เป็น 71% ของ Enterprise Value — thesis พื้นฐานไม่เปลี่ยน แต่ margin of safety หายไปสำหรับเงินใหม่"
      },
      {
        "title": "Armis เปลี่ยนคำถามเชิง thesis-scope",
        "why": "ไม่อยู่ใน 3 pillars เดิมเลย — ดีล cybersecurity ตัวที่ 4 ใน ~1 ปี จ่าย 23x ARR (สูงกว่า multiple ตัวเอง 2.5 เท่า) ยังตัดสินไม่ได้ว่าเป็น organic expansion หรือ capital-allocation opportunism จนกว่าจะเห็น execution track record 2-3 quarters"
      },
      {
        "title": "Beta sensitivity สูงมาก ไม่เหลือ MOS cushion",
        "why": "Beta 0.93 verified (4 sources cluster 0.927-0.97) แต่ขยับเพียงเป็น 1.05 พลิก Blended MOS จาก -2.2% เป็น ~-11.6% ทันที — ตัวแปรเดียวที่ไวที่สุดต่อ thesis ทั้งหมด"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 7,
      "g": 4,
      "overall": 6.3
    },
    "customerConcentration": {
      "status": "DATA NOT AVAILABLE",
      "note": "Atlas ไม่ได้ fetch Customer Concentration รอบนี้ (scope โฟกัสที่ Armis/WACC/net-debt/TGR) — รายงาน 2026-05-11 เดิมก็ไม่มี section นี้เช่นกัน — Morgan flag เป็น MEDIUM non-blocking ทั้ง Round 1 และ Round 2"
    },
    "geographyRevenue": {
      "status": "DATA NOT AVAILABLE",
      "note": "Atlas ไม่ได้ fetch Geography Revenue Breakdown รอบนี้ (scope โฟกัสที่ Armis/WACC/net-debt/TGR) — รายงาน 2026-05-11 เดิมก็ไม่มี section นี้เช่นกัน — Morgan flag เป็น MEDIUM non-blocking ทั้ง Round 1 และ Round 2"
    },
    "revenueSegments": [
      {
        "label": "Now Platform (ITSM Core)",
        "value": 57.5
      },
      {
        "label": "HRSD / Employee Workflows",
        "value": 17.5
      },
      {
        "label": "CSM / Customer Workflows",
        "value": 12.5
      },
      {
        "label": "Creator / Citizen Development",
        "value": 7.5
      },
      {
        "label": "Other / Emerging (Security & Risk + Agentic AI)",
        "value": 5
      }
    ],
    "revenueSegmentsNote": "Now Platform/HRSD/CSM/Creator = midpoint ของ range ที่ Emma ระบุใน Business Deep Dive (เช่น 55-60% → 57.5%); Security & Risk (Armis+Veza+SecOps) และ Agentic AI ระบุเป็น 'Emerging' ไม่มีตัวเลขแยกเปิดเผย — รวมเป็น residual 5% เพื่อให้ผลรวม 100% ไม่ใช่ตัวเลข verified แยกเป็นทางการ",
    "unitEconomics": {
      "ruleOf40": "53.3% (headline FCF basis: 22.19% rev growth + 31.1% FCF margin) — Pass เกณฑ์ >=40%; แต่ถ้าใช้ NOPAT-based margin (~14%) แทน = ~36% = FAIL — metric definition มีผลมาก",
      "nrr": "N/A — ไม่มี disclosure แยก",
      "ltvCac": "N/A — ไม่มี disclosure",
      "sbcPctRevenue": "16% ของ revenue (TTM) — SBC/share $2.12 สูงกว่า GAAP diluted EPS $1.60 ทั้งหมด"
    },
    "competitorData": [],
    "competitorDataNote": "รายงานมี Sector/Peer Comparison table เต็ม (P/E, EV/EBITDA, EV/Revenue, ROE, ROIC, Rev Growth, Gross Margin — ดู fullContent § 📊 Sector / Peer Comparison) แต่ไม่มี operating margin หรือ market cap แยกสำหรับ peers (ADBE/CRM/MSFT/WDAY) ในรายงานฉบับนี้ — ไม่ fabricate ตัวเลขสำหรับ scatter chart (ตาม Training Knowledge Ban) จึงเว้นว่างไว้ ให้ดู peer table เต็มใน full report แทน",
    "bullFlipTriggers": [
      "Agentic AI Revenue >= $500M ARR ใน FY2026",
      "Organic Revenue CAGR >= 22% สองไตรมาสติดต่อกัน (ไม่รวม Armis contribution)",
      "Beta cross-source consensus ยืนยันซ้ำที่ <=0.95 ใน quarterly refresh ถัดไป (Q3/Q4 FY26) — สำคัญยิ่งกว่าเดิมหลัง TGR correction",
      "Armis cross-sell revenue ถูกเปิดเผยเป็นครั้งแรกและแสดง traction >= deal-implied run-rate",
      "NRR ขึ้นสู่ 110%+"
    ],
    "bearFlipTriggers": [
      "Organic (ex-Armis) Revenue Growth < 15% ใน 2 quarters ติดต่อกัน",
      "Beta cross-source consensus ขยับขึ้นเป็น >=1.05 พร้อมกันหลาย source — trigger ทันทีให้ re-run WACC/FV (ตัวแปรที่ thesis ไวที่สุด)",
      "Armis actual margin drag เกิน guided (Op margin dilution >100bps vs 75bps guided FY26, หรือ FCF margin dilution >250bps vs 200bps guided) หรือมี goodwill impairment disclosure",
      "ประกาศดีล cybersecurity ตัวที่ 5 ภายใน 12 เดือนหลัง Armis close — ยืนยัน serial-M&A pattern",
      "SBC >18% revenue หรือ Gross Margin <74%",
      "Blended FV MOS ยังคงติดลบต่อเนื่องณ การ re-check ครั้งถัดไป โดยไม่มี catalyst เชิงบวกชดเชย — สัญญาณให้ปรึกษาก่อนพิจารณา trim position (ไม่ใช่ auto-SELL)"
    ],
    "thesisInvalidation": "Revenue Growth < 10% ใน 1 quarter, หรือ Microsoft bundle ITSM ฟรีใน M365 Enterprise, หรือ CEO Bill McDermott ลาออก, หรือ Armis goodwill impairment >=30% ของ deal value ($2.3B+)"
  },
  {
    "ticker": "INTU",
    "company": "Intuit Inc.",
    "date": "2026-05-16",
    "sector": "Technology / Financial Software",
    "price": 445,
    "recommendation": "BUY",
    "blendedFV": 559,
    "esgAdjFV": 534,
    "targetBull": 750,
    "targetBase": 559,
    "stopLoss": 348,
    "convictionEmma": 8,
    "convictionQuinn": 7,
    "convictionBear": 7,
    "convictionAvg": 7.2,
    "pwEV": 567,
    "beta": 1.15,
    "sharpe1Y": 0.85,
    "maxDrawdown": -0.56,
    "moat": "Wide",
    "esgRating": "Low-Medium",
    "esgScore": 6.5,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "sp500Reference": 5635,
    "keyThesis": "Financial Software Operating System ของ SMB อเมริกา — QuickBooks + TurboTax Wide Moat ลงมา -35% จาก high; Blended FV $559 = MOS +25.6%; Conviction avg 7.2 ผ่าน IPS Gate; AI + Anthropic = structural tailwind",
    "topRisk": "IRS Direct File ขยายสู่ 40+ states (structural threat ต่อ TurboTax); Earnings May 20 binary event ±8%; Credit Karma flat 3 ปีติด; Bear P-W EV $494 = floor",
    "entryZone": "$430–460 (T1 Pre-Earnings 3%) / $395–430 (T2 Post-Miss 2.5%) / $450–480 (T3 On Beat 1.5%)",
    "positionSize": "7% max (Conviction 7.2 >= 7.0 IPS Gate → Deploy T1; staged สำหรับ earnings risk)",
    "businessModel": {
      "oneLiner": "Intuit ขาย accounting software (QuickBooks) ให้ SMB และ tax filing software (TurboTax) ให้ผู้บริโภค — subscription recurring revenue",
      "analogy": "เหมือนเจ้าของทั้ง 'cash register' ของธุรกิจขนาดเล็กและ 'tax accountant' ของคนอเมริกา — ทั้งคู่ใช้ข้อมูลลูกค้าเดิม",
      "moneyFlow": [
        "QuickBooks Online: $450/yr x 10.1M subscribers = core annuity",
        "QuickBooks Payroll: $75-125/employee/mo x 1.9M employers",
        "TurboTax Live: $169-419/filing x 2.5M filers — fastest growing",
        "Credit Karma: Lead gen fees $50-500/approved product x 130M members"
      ],
      "whyDifferent": "100M+ financial profiles (income, credit, tax, payroll, payments) = data moat ที่ไม่มีใครสร้างได้; QuickBooks switching cost 200-400 ชั่วโมง migration; TurboTax prior-year data lock-in 87% retention",
      "simpleRisk": "IRS Direct File กำลังขยาย — ถ้าถึง 10M returns = 25%+ TurboTax market threatened; Credit Karma เผชิญ flat revenue 3 ปีต่อเนื่อง"
    },
    "catalysts": [
      {
        "date": "2026-05-20",
        "event": "Q3 FY2026 Earnings — binary event ±8% implied move",
        "magnitude": "VERY HIGH"
      },
      {
        "date": "Aug 2026",
        "event": "Q4 FY2026 + Full Year + QuickBooks subscriber count",
        "magnitude": "HIGH"
      },
      {
        "date": "Apr 2027",
        "event": "IRS Direct File FY2027 annual count — thesis check",
        "magnitude": "HIGH"
      }
    ],
    "bullFlipTriggers": [
      "Q3 FY2026 Revenue > $8.8B AND EPS > $13.00",
      "QuickBooks Online subscriber growth > 15%",
      "IRS Direct File budget/political limitations confirmed",
      "Credit Karma mortgage volume recovery",
      "ราคาลงต่ำกว่า $400 (MOS > 35%)"
    ],
    "bearFlipTriggers": [
      "TurboTax unit decline > 5% สองปีติดกัน",
      "QuickBooks subscriber growth < 8%",
      "Credit Karma goodwill impairment $4B+",
      "AI tax prep competitor crosses 10M users",
      "IRS Direct File reaches 10M returns"
    ],
    "thesisInvalidation": "IRS Direct File handles Schedule C + investments comprehensively หรือ QuickBooks subscriber base negative YoY หรือ data breach 10M+ profiles",
    "reportFile": "../reports/INTU_2026-05-16.md"
  },
  {
    "ticker": "META",
    "company": "Meta Platforms, Inc.",
    "date": "2026-05-19",
    "sector": "Communication Services",
    "price": 611,
    "recommendation": "HOLD",
    "blendedFV": 601,
    "esgAdjFV": 570,
    "targetBull": 875,
    "targetBase": 710,
    "stopLoss": 488,
    "convictionEmma": 8,
    "convictionQuinn": 7,
    "convictionBear": 7,
    "convictionAvg": 7,
    "pwEV": 640,
    "beta": 1.25,
    "sharpe1Y": 0.003,
    "maxDrawdown": -0.77,
    "moat": "Wide",
    "esgRating": "Medium-High",
    "esgScore": 4.7,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "sp500Reference": 5800,
    "keyThesis": "Wide Moat digital advertising platform — Q1 2026 Revenue +33% YoY; AI Advantage+ monetization real; PEG 0.56x ถูกกว่า sector 60%; แต่ราคา $611 ≈ Blended FV $601 = ไม่มี MOS; FTC antitrust trial ยัง unresolved; TC Regime suspend new positions",
    "topRisk": "FTC forced divestiture Instagram/WhatsApp (10-15% prob) → FV crashes $150-200; Chinese advertiser tariff -10-15% revenue; AI capex $60B+ = FCF pressure; TC Regime = no deploy",
    "entryZone": "$540–570 (T1, MOS 6-12%) / $490–520 (T2, MOS 14-20%)",
    "positionSize": "5-6% max (IPS 8-10% x 0.75 TC multiplier; ยังไม่ deploy ณ $611 — รอ regime + entry zone)",
    "businessModel": {
      "oneLiner": "Meta ขายพื้นที่โฆษณา targeted บน Facebook, Instagram, WhatsApp, Threads — ใหญ่ที่สุดในโลก DAP 3.35B+ คน",
      "analogy": "เหมือนเจ้าของ billboard ทุกอัน บน highway ที่ทุกคนบนโลกขับผ่านทุกวัน — แต่ billboard นี้รู้จักคุณมากกว่าคุณรู้จักตัวเอง",
      "moneyFlow": [
        "Targeted ads บน Facebook/Instagram/Reels: ~97% revenue — CPM x impression volume",
        "AI Advantage+: automated ad targeting ที่เพิ่ม ROI advertiser → เพิ่มงบ → META ได้ CPM สูงขึ้น",
        "WhatsApp Business API: ธุรกิจจ่ายส่ง customer messages — scaling เร็วมากใน India/Brazil",
        "Reality Labs (Quest/Ray-Ban): ~2-3% revenue — ยังขาดทุน แต่ long-term bet"
      ],
      "whyDifferent": "Social graph 3.35B คนที่สะสมมา 15+ ปี = network effect ที่แทบเป็นไปไม่ได้จะ replicate; Advantage+ AI engine = switching cost ใหม่สำหรับ advertisers",
      "simpleRisk": "FTC กำลังฟ้องบังคับขาย Instagram/WhatsApp — ถ้าแพ้ = FV ร่วงจาก $600 → $150-200 ทันที"
    },
    "catalysts": [
      {
        "date": "Q2 2026 (Jul)",
        "event": "Q2 Revenue Growth vs 33% Q1 benchmark — critical data point",
        "magnitude": "HIGH"
      },
      {
        "date": "Q3 2026",
        "event": "FTC v. Meta Trial Progress — binary ruling/settlement",
        "magnitude": "CRITICAL"
      },
      {
        "date": "Q3 2026",
        "event": "AI Capex Update + FY2027 guide at Meta Connect",
        "magnitude": "HIGH"
      }
    ],
    "bullFlipTriggers": [
      "Q2 2026 Revenue Growth >= 25% YoY ที่ Op. Margin >= 36%",
      "FTC Case ปิด/Settlement ที่ไม่บังคับ Divestiture",
      "META ราคาย่อมาที่ <= $550",
      "Capex FY2027 Guide ไม่เพิ่มจาก $60-65B",
      "WhatsApp Business API Revenue guide >= $5B/yr"
    ],
    "bearFlipTriggers": [
      "Q2 2026 Revenue Growth < 18% YoY",
      "FTC Adverse Ruling — Ordered Divestiture",
      "AI Capex Guide > $70B FY2027",
      "Chinese Advertiser Revenue ลด > 30% QoQ",
      "Operating Margin < 32% ใน H2 2026"
    ],
    "thesisInvalidation": "FTC Forced Divestiture ของ Instagram หรือ WhatsApp หรือ Revenue Growth < 12% สองไตรมาสติดกัน",
    "reportFile": "../reports/META_2026-05-19.md"
  },
  {
    "ticker": "VEEV",
    "company": "Veeva Systems Inc.",
    "date": "2026-08-20",
    "version": "v2",
    "sector": "Healthcare Technology / Life Sciences SaaS",
    "price": 251,
    "recommendation": "HOLD/WAIT FOR PULLBACK — NO DEPLOY",
    "blendedFV": 192.66,
    "esgAdjFV": 188.81,
    "targetBull": 245,
    "targetBase": 188.81,
    "stopLoss": 160,
    "convictionEmma": 7,
    "convictionQuinn": 5.5,
    "convictionBear": 7,
    "convictionAvg": 6.5,
    "mosPct": -23.24,
    "mosPctEsgAdj": -24.78,
    "pwEV": 231.88,
    "pwEvBear": 173,
    "beta": 0.92,
    "sharpe1Y": 0.53,
    "maxDrawdown": -0.6374,
    "moat": "Wide",
    "esgRating": "Low-Medium",
    "esgScore": 7.35,
    "macroRegime": "RISK-ON",
    "morganQA": "PASS (Data Quality 8.7/10)",
    "sp500Reference": 7707.98,
    "sp500ReferenceNote": "7,707.98 (Aug 19, 2026 close — Yahoo Finance + StockAnalysis.com SPY $769.06 cross-check, verified โดย Vera 2026-08-20 session, resumed 2026-08-21)",
    "bucket": "Value",
    "entryZone": "T1 $185-200 (watch zone) / T2 $150-167 (target zone, MOS >=15%)",
    "positionSize": "0% (NO DEPLOY — MOS gate FAIL -24.78% << 15% required, แม้ Conviction 6.5 PASS gate >=6 — single-gate failure, ต่างจาก dual-gate-failure pattern เดิม)",
    "keyThesis": "Vault CRM migration win rate >80% เทียบ Salesforce พิสูจน์ moat จริงในสถานการณ์แข่งขันเต็มที่ (top-20 pharma 10-6 favoring Veeva), FCF +38.3% YoY สู่ $1,640M (margin 49.4%), Rule of 40 = 65.65% — คุณภาพธุรกิจสูงสุดตัวหนึ่งในพอร์ต แต่ราคา $251 แพงกว่าแม้แต่ Bull-case DCF ของ Emma ($245). Reclassified เป็น Value bucket (revenue growth 16.25% < 20% threshold) — Blended FV (ESG-adj) $188.81 ให้ MOS -24.78%, ล้มเหลว Value gate (>=15%) หนักมาก แม้ Conviction 6.5/10 ผ่านเกณฑ์ (>=6) สบายๆ — 'great company, priced beyond even bull-case DCF'",
    "topRisk": "Fed hawkish pivot ต่อเนื่อง (2 hikes priced Sept+Dec 2026) กดดัน premium multiple (P/E TTM 43-44.5x) โดยตรง — ถ้า WACC ดันขึ้นสู่ 11.5-12% FV ร่วงสู่ $190-207; ประกอบกับ Emma-Quinn DCF base-case divergence ที่ยังไม่ reconcile ($145 vs $261.5, 80% gap จาก FCF-conversion/deferred-revenue methodology) เพิ่ม uncertainty band ให้ negative-MOS signal",
    "reportFile": "../reports/VEEV_2026-05-11.md",
    "businessSummary": {
      "oneLiner": "Veeva ขายซอฟต์แวร์ cloud subscription เฉพาะทางให้บริษัทยา/ไบโอเทค ใช้บริหารตั้งแต่ขายยา ทดลองยา จนถึงควบคุมคุณภาพ ภายใต้กฎ FDA",
      "analogy": "เหมือน Salesforce แต่สร้างมาเฉพาะสำหรับอุตสาหกรรมยา — ลูกค้าเปลี่ยนออกยากมากเพราะต้องผ่านการตรวจสอบใหม่จาก FDA ใช้เวลา 18-24 เดือน",
      "moneyFlow": [
        "บริษัทยาซื้อ subscription รายปี (สัญญา 3-5 ปี) เพื่อใช้ Commercial Cloud (ขายยา) และ Vault platform (ทดลอง/กฎระเบียบ/คุณภาพ/ความปลอดภัย) — ~80% ของรายได้",
        "ลูกค้าซื้อ module เพิ่มเรื่อยๆ ภายใน customer base เดิม (เฉลี่ย 5-7 module ต่อลูกค้า จาก 2-3 module ในปี 2020) — cross-sell ไม่ต้องหาลูกค้าใหม่",
        "ค่า implementation/validation (ที่จำเป็นตามกฎ FDA) เป็นรายได้เสริมอีก ~20%",
        "กำลังย้ายลูกค้าเก่าจาก Salesforce-based CRM ไปแพลตฟอร์มตัวเอง (Vault CRM) — ล่าสุดชนะ competitive evaluation ไปแล้ว >80% ของ decisions"
      ],
      "whyDifferent": "Switching cost สูงที่สุดในกลุ่ม software เพราะระบบต้องผ่านการรับรอง FDA (21 CFR Part 11) — เปลี่ยนระบบต้อง re-validate ใหม่ 18-24 เดือนและเสี่ยงตรวจสอบล้มเหลว ล่าสุดพิสูจน์แล้วจริงในการแข่งขันกับ Salesforce (win rate >80%) แม้ลูกค้าเปิดให้แข่งขันเต็มที่",
      "simpleRisk": "ราคาหุ้นวิ่งขึ้นเร็วกว่าการเติบโตของธุรกิจมาก (+51% ใน 3.5 เดือน) ทำให้ตอนนี้ valuation แพงเกินกว่าที่ DCF จะ justify ได้ แม้ธุรกิจจะยังดีขึ้นจริง"
    },
    "thesisBullets": [
      {
        "title": "Vault CRM Migration สำเร็จเกินคาด",
        "why": "Win rate >80% เทียบ Salesforce ในการแข่งขัน, ชนะ top-20 pharma decisions 10-6 — พิสูจน์ switching-cost moat ในสถานการณ์จริง (self-reported stat, 4/20 ยัง pending)"
      },
      {
        "title": "FCF เร่งตัวแรง",
        "why": "FCF +38.3% YoY สู่ $1,640M, FCF margin 49.4% — Rule of 40 = 65.65% (สูงกว่าเกณฑ์ 40% เกือบเท่าตัว)"
      },
      {
        "title": "ราคาแพงกว่า fundamentals มาก",
        "why": "P/E premium +107% เหนือ sector median, EV/EBITDA premium +164%, ราคาปัจจุบันเหนือแม้กระทั่ง Bull-case DCF ($245) — MOS ติดลบ -24.78% เทียบ Blended FV (ESG-adj) $188.81"
      },
      {
        "title": "จัดกลุ่มใหม่เป็น Value bucket",
        "why": "Revenue growth TTM 16.25% ต่ำกว่าเกณฑ์ Growth bucket 20% แล้ว — ต้องใช้ MOS gate ที่เข้มงวดกว่า (>=15%) ซึ่งปัจจุบัน fail อย่างชัดเจน"
      },
      {
        "title": "S&P 500 inclusion catalyst หมดอายุแล้ว",
        "why": "Effective May 19, 2026 realized แล้ว — Bear v1's call ว่า 'priced in' ถูกยืนยัน ไม่มี forward flow-driven upside เหลืออยู่"
      }
    ],
    "esgBreakdown": {
      "e": 7.5,
      "s": 6.75,
      "g": 7.85,
      "overall": 7.35
    },
    "customerConcentration": {
      "top10Combined": "~28% (SEC 10-K FY2023 — ข้อมูลเก่าที่สุดที่หาได้ ไม่ใช่ FY2027 ปัจจุบัน, ใช้เป็น directional)",
      "singleCustomerMax": "ไม่มีลูกค้ารายเดียวเกิน 10% ของ revenue"
    },
    "geographyRevenue": {
      "unitedStates": 60.94,
      "europe": 30.09,
      "asiaPacific": 8.97,
      "note": "North America รวม 60.94% (SEC 10-K FY2026 aggregator, TradingView) — China ไม่ระบุแยก ไม่ใช่สัดส่วนที่มีนัยสำคัญ"
    },
    "revenueSegments": [
      {
        "label": "North America",
        "value": 60.94
      },
      {
        "label": "Europe",
        "value": 30.09
      },
      {
        "label": "Asia Pacific",
        "value": 8.97
      }
    ],
    "revenueSegmentsNote": "ไม่มี business-segment revenue breakdown แยกใน data package — ใช้ geography breakdown แทนตาม house rule",
    "unitEconomics": {
      "ruleOf40": "65.65% (16.25% rev growth + 49.4% FCF margin) — Pass เกณฑ์ >=40% อย่างมาก",
      "nrr": "N/A — ไม่มี disclosure",
      "ltvCac": "N/A — ไม่มี disclosure",
      "sbcPctRevenue": "13.5% (Q1 FY2027, SEC 10-Q)"
    },
    "competitorData": [
      {
        "ticker": "VEEV",
        "company": "Veeva Systems (subject)",
        "revenueGrowth": 16.25,
        "operatingMargin": 29.5,
        "marketCap": 40770
      },
      {
        "ticker": "IQV",
        "company": "IQVIA Holdings",
        "revenueGrowth": 8.17,
        "operatingMargin": 13.95,
        "marketCap": 67060
      },
      {
        "ticker": "CERT",
        "company": "Certara",
        "revenueGrowth": 11.09,
        "operatingMargin": 4.27,
        "marketCap": 1280
      },
      {
        "ticker": "DOCS",
        "company": "Doximity",
        "revenueGrowth": 11.18,
        "operatingMargin": 30.57,
        "marketCap": 4590
      },
      {
        "ticker": "HCAT",
        "company": "Health Catalyst",
        "revenueGrowth": -7.54,
        "operatingMargin": -8.05,
        "marketCap": 127
      }
    ],
    "competitorDataNote": "operatingMargin ใช้ net margin เป็น proxy (ไม่มี operating margin แยกในข้อมูลที่ verify ได้สำหรับ peers); IQV marketCap คำนวณจาก Revenue $15.9B x Net Margin 13.95% x P/E 30.22x (derived จากตัวเลข verified 2 ค่า ไม่ใช่ training-knowledge estimate)",
    "bullFlipTriggers": [
      "ราคาย่อกลับมาที่ $190-210 (MOS เข้าใกล้ 0% ถึงบวกเทียบ Bear P-W EV $173)",
      "FY2027 full-year revenue guidance ยกระดับเป็น >=18%",
      "Veeva เปิดเผยรายได้จาก AI/agentic labor product line >=$100-150M annualized",
      "4 top-20 pharma decisions ที่เหลือปิดครบในทาง Veeva พร้อม retention >=90% independently-verified",
      "Fed พลิกกลับมา dovish (ยกเลิก hikes ที่ priced) -> WACC ลดสู่ 9.5-10%"
    ],
    "bearFlipTriggers": [
      "Fed hike ทั้ง 2 ครั้ง (Sept+Dec 2026) แล้ว signal ต่อเนื่อง 2027 -> WACC ดันสู่ 11.5-12%",
      "Revenue growth หลุดต่ำกว่า 14% สำหรับ 2 ไตรมาสติดต่อกัน",
      "4 top-20 decisions ที่เหลือพลิกไป Salesforce ทั้งหมด หรือ win-rate ไตรมาสหน้า <70%",
      "Forward P/E ไม่ compress แม้ growth ชะลอ (ยังเทรดเกิน 35x)",
      "Insider selling เปลี่ยนจาก scheduled 10b5-1 เป็น opportunistic (โดยเฉพาะ Gassner)"
    ],
    "thesisInvalidation": "Revenue growth หลุดต่ำกว่า 10% full fiscal year ใดๆ, หรือ Peter Gassner ลาออกจากตำแหน่ง CEO, หรือ VEEV ถูก acquired, หรือ FDA CSA modernization ยกเลิก 21 CFR Part 11 validation requirement จริง -> re-analysis required ทันที"
  },
  {
    "ticker": "FICO",
    "company": "Fair Isaac Corporation",
    "date": "2026-05-15",
    "sector": "Financial Analytics / Credit Scoring",
    "price": 1088,
    "recommendation": "HOLD",
    "blendedFV": 1078,
    "esgAdjFV": 1007,
    "targetBull": 1900,
    "targetBase": 1350,
    "stopLoss": 720,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 8,
    "convictionAvg": 7,
    "pwEV": 1219,
    "beta": 0.95,
    "sharpe1Y": 0.45,
    "maxDrawdown": -0.49,
    "moat": "Narrow+",
    "esgRating": "Medium",
    "esgScore": 5.3,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "sp500Reference": 5620,
    "keyThesis": "Near-monopoly FICO Score (~90% US lending decisions) — ROIC 68% Best-in-Class, Gross Margin 86%; ลงมา 49% จาก ATH แต่ราคา $1,088 ≈ Blended FV $1,078 = MOS -0.9%; DOJ antitrust probe + FHFA VantageScore mandate = dual regulatory binary; รอ entry $950-1,020",
    "topRisk": "DOJ structural remedy (15% prob) = FV $350-450; FHFA VantageScore mandate ดำเนินการ = mortgage moat erodes; FCF yield 3.1% < risk-free 4.35%",
    "entryZone": "$950–1,020 (T1 2%) / $820–950 (T2 1%)",
    "positionSize": "3% max (Quarter-Kelly regulatory tail adjusted; DOJ binary ยัง unresolved)",
    "businessModel": {
      "oneLiner": "FICO เก็บ 'toll' จากทุกการตัดสินใจสินเชื่อในอเมริกา — ธนาคาร/mortgage company จ่ายค่า FICO Score ทุกครั้งที่มีการสมัครสินเชื่อ",
      "analogy": "เหมือนเจ้าของ credit bureau แต่เก็บ toll ทุกครั้งที่ใช้ score — ราคาต่อ score เพิ่มจาก $0.50 (2013) → $3.50 (2024) = 7x ใน 11 ปี",
      "moneyFlow": [
        "Scores B2B (~70% revenue): ขาย credit scores ให้ lenders ทุกครั้งที่มีสินเชื่อใหม่",
        "myFICO.com B2C: ขาย score ให้ผู้บริโภคโดยตรง",
        "FICO Platform Software (~30%): SaaS decisioning platform — กำลัง grow เร็วขึ้น"
      ],
      "whyDifferent": "de facto standard ที่ Fannie Mae/Freddie Mac กำหนดใช้ — lenders ทั้งประเทศต้องใช้ FICO; switching cost สูงจาก GSE mandate; ขึ้นราคาได้ทุกปีเพราะไม่มีทางเลือก (จนกว่า DOJ จะบังคับ)",
      "simpleRisk": "DOJ กำลังสอบสวน FICO Score pricing practices — ถ้า DOJ บังคับ price cap = revenue model หายทันที"
    },
    "catalysts": [
      {
        "date": "Q3 FY2026 (Jun 2026)",
        "event": "Software ARR > $700M? DOJ update?",
        "magnitude": "HIGH"
      },
      {
        "date": "Sep 2026",
        "event": "FHFA 2026 annual scorecard — FICO 10T vs VantageScore adoption",
        "magnitude": "HIGH"
      },
      {
        "date": "H2 2026",
        "event": "DOJ investigation update/settlement announcement",
        "magnitude": "CRITICAL"
      }
    ],
    "bullFlipTriggers": [
      "DOJ resolves with consent decree only (no price rollback)",
      "FHFA confirms FICO Score 10T as co-primary > 80% lender adoption",
      "Software ARR > $700M ใน FY2026 guidance",
      "Mortgage originations recovery > $2.5T annual",
      "Management buyback $500M+ at $1,050-1,100"
    ],
    "bearFlipTriggers": [
      "DOJ files formal complaint (federal court)",
      "FHFA announces elimination of tri-merge requirement",
      "Software ARR decelerates < 10% สองไตรมาสติดกัน",
      "Revenue guidance cut > 10% citing regulatory restrictions",
      "VantageScore > 25% new mortgage originations"
    ],
    "thesisInvalidation": "DOJ structural remedy (score licensing/divestiture) หรือ FICO loses GSE mandatory status หรือ any quarter YoY revenue DECLINE",
    "reportFile": "../reports/FICO_2026-05-15.md"
  },
  {
    "ticker": "GOOGL",
    "company": "Alphabet Inc.",
    "date": "2026-09-12",
    "version": "v4 (Full Re-Analysis — Price Corrected)",
    "sector": "Communication Services / Technology",
    "price": 339.81,
    "recommendation": "SOLD — FULL EXIT (was BUY) — position CLOSED 2026-09-12 (pre-committed Thesis Invalidation criterion fired)",
    "blendedFV": 163,
    "esgFV": 148,
    "mosPct": -52,
    "stopLoss": 310,
    "targetBull": 520,
    "targetBase": 465,
    "convictionEmma": 5.5,
    "convictionQuinn": 6.5,
    "convictionBear": 7,
    "convictionAvg": 6.3,
    "pwEV": 414,
    "beta": 1.06,
    "sharpe1Y": 0.24,
    "maxDrawdown": -0.44,
    "moat": "WIDE (unchanged, business quality intact) but thesis broken on capex/FCF discipline -- not a moat downgrade, a capital-discipline exit",
    "esgRating": "Medium-High",
    "esgScore": 5.3,
    "keyThesis": "SOLD 2026-09-12 (Max x Charlie reconciled, IPS Risk Rule 3). A Thesis Invalidation criterion the team pre-committed to in May 2026 -- CapEx > $100B/yr -- fired: FY2026 capex guidance came in at $195-205B, ~2x the threshold, with zero FY2027 taper guidance. Bear Flip Trigger #3 (capex >$85B + no taper guidance) fired independently, confirming the same signal. Full pipeline found the deepest negative MOS in the portfolio's history: Blended FV $414 -> $163 raw / $148 ESG-adj (-60.6%), MOS +19.0% -> -52.0% / -56.4%. Reverse DCF failed decisively for both Emma and Quinn independently (price above every cell in Quinn's 25-scenario sensitivity grid); Kelly 0% at every fraction. This was NOT a business-quality collapse -- Cloud grew +81.9% YoY, Search +19%, Cloud backlog $514B (SEC-verified) -- it was specifically a capex/FCF valuation thesis break, and the team's own pre-commitment discipline (set before the outcome was known, precisely to prevent post-hoc rationalization) said to exit immediately rather than wait for price recovery or defer to Street consensus ($428 PT, deeply at odds with the new FV). Position was small (1 share, 3.3% weight) so the P&L cost of the discipline was minor (-$49.10, -12.63%). See reports/GOOGL_2026-05-21.md Update Log 2026-09-11/12 for the full re-analysis.",
    "topRisk": "RESOLVED via full exit 2026-09-12. Re-scout watch: FY2027 capex guidance (expected with Q4/FY2026 earnings, ~Jan/Feb 2027) -- if management gives a credible taper path, this becomes a re-entry candidate; until then the margin-recovery timeline has zero guidance and is too speculative to pre-set a buy_list entry zone.",
    "entryZone": "$370–$400",
    "positionSize": "N/A — position closed. Realized -$49.10 (-12.63%) on the single tranche. Not added to buy_list.md pending FY2027 capex guidance clarity.",
    "spSRef": "~5,308 est.",
    "morganQA": "Round 1 FAIL (2 HIGH: Terminal Growth Rate 3.5% exceeded the 3% ceiling; Catalysts Calendar section missing) -> fixed -> Round 2 PASS, Data Quality 9.0/10, 0 HIGH/MEDIUM remaining (2 LOW non-blocking). TGR fix deepened MOS further (as Morgan predicted) rather than reversing the SELL direction.",
    "priceV3": 165.44,
    "priceError": "+134% from knowledge cutoff",
    "bullFlipTriggers": [
      "DOJ final remedy = behavioral only → FV re-rates $450–480",
      "Cloud CAGR sustains 40%+ through Q3 2026",
      "CapEx guidance revision ≤ $60B FY2026 → FCF yield improves",
      "Search revenue +20%+ in Q2 2026 (AI Overviews = tailwind confirmed)",
      "ราคาลงถึง $330 — Kelly turns positive; all 3 agents align BUY"
    ],
    "bearFlipTriggers": [
      "DOJ structural separation ruling → SELL; FV $185–233",
      "Cloud growth < 25% YoY in Q2 or Q3 2026",
      "CapEx confirmed > $85B FY2026 + no plateau guidance",
      "Search market share < 87% confirmed",
      "Apple distribution deal terminated"
    ],
    "thesisInvalidation": "DOJ forces structural separation of Chrome/Android OR Cloud growth <30% for 2 consecutive quarters",
    "reportFile": "../reports/GOOGL_2026-05-21.md",
    "competitorData": [
      {
        "ticker": "GOOGL",
        "company": "Alphabet Inc.",
        "revenueGrowth": 22,
        "operatingMargin": 36.1,
        "marketCap": 4700
      },
      {
        "ticker": "META",
        "company": "Meta Platforms",
        "revenueGrowth": 33,
        "operatingMargin": 41,
        "marketCap": 1570
      },
      {
        "ticker": "MSFT",
        "company": "Microsoft",
        "revenueGrowth": 17,
        "operatingMargin": 43,
        "marketCap": 3100
      },
      {
        "ticker": "AMZN",
        "company": "Amazon",
        "revenueGrowth": 11,
        "operatingMargin": 11,
        "marketCap": 2100
      }
    ],
    "revenueSegments": [
      {
        "label": "Google Search Ads",
        "value": 41
      },
      {
        "label": "Google Cloud (GCP)",
        "value": 18
      },
      {
        "label": "YouTube Ads",
        "value": 10
      },
      {
        "label": "Subscriptions & Platform",
        "value": 8
      },
      {
        "label": "Network & Other Bets",
        "value": 23
      }
    ]
  },
  {
    "ticker": "ALAB",
    "company": "Astera Labs, Inc.",
    "date": "2026-05-20",
    "version": "v2 (Re-analysis — Price Fix)",
    "sector": "Semiconductors / AI Connectivity",
    "price": 251.71,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 112,
    "targetBull": 180,
    "targetBase": 145,
    "stopLoss": 100,
    "convictionEmma": 6.5,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 6.2,
    "mosPct": -55.5,
    "pwEV": 112,
    "beta": 2,
    "sharpe1Y": -0.45,
    "maxDrawdown": -0.55,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 5.8,
    "keyThesis": "Pure-play CXL/PCIe connectivity for AI data centers — Q1 2026 Revenue $308.4M (+93% YoY), now profitable (GAAP NI $80.3M). FY2025 run rate ~$1.23B. BUT ราคา $251.71 เกิน Blended FV $112 ถึง 55% — thesis ถูกแต่ราคาวิ่งไปก่อนมากเกินไป",
    "topRisk": "MOS -55.5% ที่ $251.71 | Marvell/Broadcom เข้า CXL ใน 12-18M | Customer concentration MSFT+GOOGL >50% | Valuation ต้องการ perfection",
    "entryZone": "$130–160 (T1) / $110–130 (T2)",
    "positionSize": "3% max (TC regime x0.75)",
    "bullFlipTriggers": [
      "ราคาลงมา T1 zone $130-160 พร้อม thesis intact",
      "Q2 2026 revenue >$350M (+YoY) + customer diversification ปรากฏ",
      "CXL 2.0 design win ที่ hyperscaler ใหม่นอก MSFT+GOOGL",
      "Gross margin >65% sustained",
      "Marvell CXL ramp ช้ากว่าคาด"
    ],
    "bearFlipTriggers": [
      "Revenue growth ชะลอ <50% YoY ใน 2 ไตรมาสติด",
      "Marvell/Broadcom ชนะ design win ที่ Microsoft หรือ Google",
      "Customer concentration เพิ่ม (Top 2 >70%)",
      "Gross margin ลด <55%",
      "Hyperscaler capex cut >20%"
    ],
    "thesisInvalidation": "Marvell หรือ Broadcom ชนะ primary CXL slot ที่ MSFT หรือ GOOGL OR revenue growth < 30% YoY ใน 3 ไตรมาส",
    "reportFile": "../reports/ALAB_2026-05-20.md",
    "businessSummary": {
      "oneLiner": "Astera Labs ทำ connectivity chips (CXL, PCIe) ที่เชื่อม GPU/CPU/Memory ใน AI data centers — ใครสร้าง AI cluster ต้องใช้ chip ของ ALAB",
      "analogy": "เหมือน 'ท่อน้ำ' ของ AI data center — GPU ของ NVIDIA ทรงพลังแค่ไหนก็ต้องการ bandwidth pipe ที่ดีในการส่งข้อมูล ALAB คือผู้ทำ pipe นั้น",
      "moneyFlow": [
        "Hyperscalers (Microsoft, Google, Meta) ซื้อ CXL/PCIe retimers และ switches เพื่อใช้ใน AI server racks",
        "Revenue per chip ~$50-200 แต่ AI server ต้องการหลายร้อยชิ้นต่อ rack",
        "Q1 2026 Revenue $308.4M (+93% YoY) — growth ยังแรงมาก",
        "GAAP Net Income $80.3M Q1 2026 — ผ่าน profitability milestone แล้ว"
      ],
      "whyDifferent": "CXL เป็น emerging standard ที่ใช้เวลาหลายปีสร้าง design relationships กับ hyperscalers — ALAB เป็น first-mover ที่มี design wins ก่อนคู่แข่ง",
      "simpleRisk": "Marvell และ Broadcom กำลังเข้า CXL market — ถ้าชนะ design win ที่ hyperscaler ใหญ่ได้ ALAB จะเสีย market share"
    },
    "thesisBullets": [
      {
        "title": "CXL First-Mover + Design Wins",
        "why": "มี design wins ที่ Microsoft, Google, Meta ก่อนคู่แข่ง — switching cost สูงเพราะ design-in ใช้เวลา 12-18 เดือน"
      },
      {
        "title": "AI Data Center TAM ยังโต",
        "why": "Hyperscaler capex สูงต่อเนื่อง $50B+/ปีต่อราย — bandwidth demand โตเร็วกว่า compute"
      },
      {
        "title": "Profitability Milestone Q1 2026",
        "why": "GAAP NI $80.3M = บริษัทไม่ได้ pre-profit อีกต่อไป — re-rating potential สูง"
      },
      {
        "title": "Revenue Acceleration",
        "why": "Q1 2026 +93% YoY = ยังอยู่ใน hypergrowth zone; FY2025 run rate ~$1.23B"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 5,
      "g": 5,
      "overall": 5.8
    },
    "revenueSegments": [
      {
        "label": "PCIe Retimers & Switches",
        "value": 55
      },
      {
        "label": "CXL Controllers",
        "value": 30
      },
      {
        "label": "Ethernet Smart Cable (Taurus)",
        "value": 15
      }
    ],
    "competitorData": [
      {
        "ticker": "ALAB",
        "company": "Astera Labs",
        "revenueGrowth": 93,
        "operatingMargin": 22,
        "marketCap": 41.87
      },
      {
        "ticker": "MRVL",
        "company": "Marvell Tech",
        "revenueGrowth": 61,
        "operatingMargin": 25,
        "marketCap": 70
      },
      {
        "ticker": "AVGO",
        "company": "Broadcom",
        "revenueGrowth": 25,
        "operatingMargin": 45,
        "marketCap": 870
      },
      {
        "ticker": "IDCC",
        "company": "Parade Tech",
        "revenueGrowth": 15,
        "operatingMargin": 30,
        "marketCap": 5
      }
    ],
    "geographyRevenue": {
      "unitedStates": "~60% (hyperscaler HQ)",
      "asia": "~25% (TSMC supply chain)",
      "other": "~15%",
      "chinaExposure": "<5% — LOW geopolitical risk"
    }
  },
  {
    "ticker": "FPS",
    "company": "Forgent Power Solutions, Inc.",
    "date": "2026-05-22",
    "version": "v1",
    "sector": "Industrials — Electrical Distribution Equipment",
    "price": 49,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 28.65,
    "esgAdjFV": 28.08,
    "targetBull": 55,
    "targetBase": 40,
    "stopLoss": 22.92,
    "convictionEmma": 5.5,
    "convictionQuinn": 5,
    "convictionBear": 7.5,
    "convictionAvg": 6,
    "mosPct": -41.7,
    "pwEV": 38,
    "beta": 1.6,
    "sharpe1Y": -0.32,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 6.3,
    "macroRegime": "RISK-ON",
    "sp500Reference": 5650,
    "entryZone": "$25-30",
    "positionSize": "5% Growth bucket RISK-ON",
    "keyThesis": "AI Data Center Power Infrastructure pure-play. Revenue TTM $1.196B (+387%). Backlog $1.5B, BTB 2.3x. BUT MOS -41.7%. Growth MOS FAIL. FCF -$97.66M, leverage 3.73x. Entry zone $25-30.",
    "topRisk": "FCF negative, leverage 3.73x, cash runway <1Y, AI CapEx pause risk, moat fragile",
    "bucket": "Growth",
    "morganQA": "CONDITIONAL PASS",
    "revenueGrowthYoY": 103,
    "revenueTTM": 1196,
    "grossMarginTTM": 34.33,
    "fcfTTM": -97.66,
    "netDebt": 613.73,
    "netDebtToEbitda": 3.73,
    "backlog": 1500,
    "bookToBill": 2.3,
    "emmaFV": 24,
    "quinnPWEV": 38,
    "bearPWEV": 25.5,
    "kellyPosition": 0,
    "growthMOSStatus": "FAIL",
    "maxDrawdown": -49,
    "reportFile": "../reports/FPS_2026-05-22.md",
    "businessSummary": {
      "oneLiner": "FPS ออกแบบและผลิตระบบจ่ายไฟฟ้า (switchgear, transformers, UPS) สำหรับ AI Data Centers, Power Grids และ Industrial Facilities",
      "analogy": "เหมือน 'ระบบไฟฟ้า' ของ AI Data Center — GPU ของ NVIDIA ทรงพลังแค่ไหนก็ต้องการ power distribution ที่น่าเชื่อถือ FPS คือผู้ส่งพลังงานนั้น",
      "moneyFlow": [
        "AI Data Centers (~60% est.) ซื้อ switchgear, transformers, UPS สำหรับ hyperscale facility — project-based $500K–$5M ต่อ unit",
        "Power Grid/Utilities (~25% est.) ซื้อ distribution equipment สำหรับ grid modernization",
        "Industrial Facilities (~15% est.) custom power solutions + after-sales service contracts"
      ]
    },
    "thesisBullets": [
      {
        "title": "AI Data Center Power Pure-Play",
        "why": "FPS เป็น pure-play ใน power distribution สำหรับ AI Data Centers — backlog $1.5B + BTB 2.3x = demand visibility ดีมากในระยะ 12-15 เดือน"
      },
      {
        "title": "Revenue Growth 387% TTM",
        "why": "Revenue TTM $1.196B จาก $245.79M ใน FY2024 — โตเร็วมาก แต่ต้องพิสูจน์ว่า structural ไม่ใช่ cyclical pull-forward"
      },
      {
        "title": "FY2026 Guidance Raised",
        "why": "FY2026 guidance $1.35-1.39B (+82% YoY midpoint) หลัง Q3 record $378.7M — management confidence สูงและ booking momentum แข็ง"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 6,
      "g": 6,
      "overall": 6.3
    },
    "revenueSegments": [
      {
        "label": "AI Data Centers",
        "value": 60
      },
      {
        "label": "Power Grid / Utilities",
        "value": 25
      },
      {
        "label": "Industrial Facilities",
        "value": 15
      }
    ],
    "competitorData": [
      {
        "ticker": "FPS",
        "company": "Forgent Power Solutions",
        "revenueGrowth": 103,
        "operatingMargin": 8.3,
        "marketCap": 14.92
      },
      {
        "ticker": "POWL",
        "company": "Powell Industries",
        "revenueGrowth": 60,
        "operatingMargin": 14,
        "marketCap": 2.8
      },
      {
        "ticker": "ETN",
        "company": "Eaton Corp",
        "revenueGrowth": 8,
        "operatingMargin": 16.5,
        "marketCap": 135
      },
      {
        "ticker": "HUBB",
        "company": "Hubbell",
        "revenueGrowth": 8,
        "operatingMargin": 18,
        "marketCap": 18
      },
      {
        "ticker": "ESE",
        "company": "ESCO Technologies",
        "revenueGrowth": 10,
        "operatingMargin": 11.5,
        "marketCap": 3.8
      }
    ],
    "geographyRevenue": {
      "unitedStates": "~70% est. (domestic industrial + data center)",
      "international": "~30% est.",
      "chinaExposure": "<5% — LOW (tariff risk minimal vs hardware exporters)"
    },
    "bullFlipTriggers": [
      "FCF turns positive — scaling complete CapEx normalizing → FV ขึ้นสู่ $35-45",
      "Net Debt/EBITDA < 2.0x ภายใน 2 ปี — financial risk ลดชัดเจน",
      "Gross Margin ขยายสู่ 38%+ — evidence moat hardening และ pricing power",
      "Book-to-bill > 2.0x ใน FY2027 ต่อเนื่อง — demand structural ไม่ใช่ cyclical",
      "Revenue CAGR >40% ยืนใน 4 quarters ต่อเนื่อง — เปลี่ยน base case assumptions"
    ],
    "bearFlipTriggers": [
      "Revenue guidance cut หรือ FY2027 guidance < +15% — growth deceleration signal",
      "Book-to-bill < 1.0x สองไตรมาสติดกัน — demand normalization confirmed",
      "Gross Margin < 30% — competition + commodity pressure materializing",
      "Equity offering ประกาศ — dilution signal management เห็น cash crunch",
      "Hyperscaler CapEx guidance ลด >20% — primary demand driver หาย"
    ],
    "thesisInvalidation": "FY2027 revenue < $1,200M (flat vs TTM) = growth cycle จบ thesis ผิดทั้งหมด OR Net Debt/EBITDA > 5.0x = financial distress territory OR covenant breach"
  },
  {
    "ticker": "CLFD",
    "company": "Clearfield, Inc.",
    "date": "2026-05-22",
    "version": "v1",
    "sector": "Fiber Optic / Telecom Infrastructure",
    "price": 42.71,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 24.15,
    "esgAdjFV": 23.67,
    "targetBull": 40,
    "targetBase": 24.15,
    "stopLoss": 19.32,
    "convictionEmma": 6,
    "convictionQuinn": 5,
    "convictionBear": 7,
    "convictionAvg": 6,
    "mosPct": -43.4,
    "pwEV": 22.29,
    "beta": 1.9,
    "sharpe1Y": -0.5,
    "maxDrawdown": -0.49,
    "moat": "Narrow",
    "esgRating": "Low-Medium",
    "esgScore": 7.2,
    "macroRegime": "RISK-ON",
    "sp500Reference": 7433,
    "keyThesis": "BEAD $42.45B federal program tailwind + fiber recovery story แต่ราคา $42.71 เกิน Blended FV $24.15 ถึง 43.4% -- 84% Sensitivity scenarios ให้ negative return; รอ pullback สู่ $20-26",
    "topRisk": "BEAD timing delay (40% prob) + H2 FY2026 ต้องทำ +83% จาก Q2 run rate + Corning FlexNAP competition + Gross Margin 37% ต่ำกว่า peers",
    "entryZone": "$22-26 (T1) / $18-22 (T2)",
    "positionSize": "5% (Value bucket, RISK-ON 1.0x -- เมื่อ entry zone ถึง)",
    "reportFile": "../reports/CLFD_2026-05-22.md",
    "businessSummary": {
      "oneLiner": "Clearfield ผลิตและขายอุปกรณ์ fiber optic enclosures และ connectors ให้ ISPs ขนาดเล็ก-กลางใน rural/suburban US",
      "analogy": "เหมือนผู้ขายพลั่วในยุคตื่นทองของ fiber broadband -- ขายอุปกรณ์ให้คน deploy network ไม่ได้วิ่ง network เอง",
      "moneyFlow": [
        "ผลิต fiber enclosures/connectors -> ขายผ่าน distributors -> contractors -> rural ISPs",
        "BEAD funding flow: Federal -> State -> ISP award -> ISP สั่ง equipment จาก Clearfield",
        "FCF positive TTM $14.44M แม้ revenue ยังอยู่ใน down cycle = business viable"
      ]
    },
    "thesisBullets": [
      {
        "title": "BEAD Program $42.45B = Multi-Year Demand Tail",
        "why": "Federal funding ใน pipeline -> FY2027 เป็นต้นไปควรเริ่ม flow เข้า rural ISP community ที่เป็นลูกค้า CLFD หลัก"
      },
      {
        "title": "Post-Inventory Correction Recovery",
        "why": "FY2024 -44% = inventory correction รุนแรงที่สุด -> FY2026 guidance $160-170M = recovery confirmed"
      },
      {
        "title": "FCF Positive = Surviving Power",
        "why": "FCF TTM $14.44M; Net Debt ~$1.5M = ไม่จำเป็นต้อง dilute; balance sheet healthy"
      },
      {
        "title": "Pure-play US Infrastructure / No China Risk",
        "why": "Revenue ~98% US domestic; BEAD = bipartisan political support"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 8,
      "g": 6.5,
      "overall": 7.2
    },
    "revenueSegments": [
      {
        "label": "Fiber Enclosures / FieldSmart",
        "value": 65
      },
      {
        "label": "Connectors / Adapters",
        "value": 20
      },
      {
        "label": "ClosetMount / Accessories",
        "value": 15
      }
    ],
    "competitorData": [
      {
        "ticker": "CLFD",
        "company": "Clearfield, Inc.",
        "revenueGrowth": -18,
        "operatingMargin": 1,
        "marketCap": 580
      },
      {
        "ticker": "GLW",
        "company": "Corning Inc.",
        "revenueGrowth": 20,
        "operatingMargin": 15,
        "marketCap": 166000
      },
      {
        "ticker": "VIAV",
        "company": "Viavi Solutions",
        "revenueGrowth": 31,
        "operatingMargin": 4,
        "marketCap": 12240
      },
      {
        "ticker": "ADTN",
        "company": "ADTRAN Holdings",
        "revenueGrowth": 19,
        "operatingMargin": -1,
        "marketCap": 1250
      },
      {
        "ticker": "CALX",
        "company": "Calix Inc.",
        "revenueGrowth": 28,
        "operatingMargin": 4,
        "marketCap": 2530
      },
      {
        "ticker": "DGII",
        "company": "Digi International",
        "revenueGrowth": 14,
        "operatingMargin": 13,
        "marketCap": 2500
      }
    ],
    "geographyRevenue": {
      "unitedStates": "~98%",
      "international": "<2%",
      "chinaExposure": "Negligible -- no geopolitical binary risk"
    },
    "bullFlipTriggers": [
      "Q3 FY2026 Revenue >= $50M (single quarter) = H2 inflection confirmed",
      "BEAD Contract Awards >= $500M ถึง rural ISPs in CLFD territory",
      "Gross Margin Recovery >= 40% สองไตรมาสติดกัน",
      "Price Pullback สู่ $20-26 (entry zone) ขณะ thesis ยังแข็ง",
      "FY2027 Analyst Consensus Revenue upgraded >= $220M"
    ],
    "bearFlipTriggers": [
      "FY2026 Full Year Revenue < $155M (miss guidance low-end)",
      "Gross Margin < 35% สองไตรมาสติดกัน",
      "BEAD Program Funding Cut / Delay > 12 months",
      "Corning / Calix ชนะ major BEAD ISP contracts แทน CLFD",
      "Cash < $5M + no credit facility"
    ],
    "thesisInvalidation": "FY2027 Revenue < $170M (ต่ำกว่า FY2026 guidance) = recovery ไม่เกิด thesis หัก; หรือ Gross Margin < 33% sustained = structural SELL"
  },
  {
    "ticker": "CRM",
    "company": "Salesforce, Inc.",
    "date": "2026-09-11",
    "sector": "Enterprise Software / Cloud CRM",
    "price": 243,
    "recommendation": "HOLD (Full Re-Analysis 2026-09-11 — FV re-verified, thesis intact, no trim/add)",
    "blendedFV": 345.77,
    "targetBull": 400,
    "targetBase": 279,
    "stopLoss": 146,
    "convictionEmma": 7.5,
    "convictionQuinn": 6.8,
    "convictionBear": 6,
    "convictionAvg": 6.8,
    "mosPct": 29.72,
    "pwEV": 370.75,
    "beta": 1.2,
    "sharpe1Y": 0.58,
    "maxDrawdown": -0.43,
    "moat": "Wide",
    "esgRating": "Medium",
    "esgScore": 6,
    "keyThesis": "Full re-analysis 2026-09-11 (escalated from lightweight, Re-Analysis Trigger #1+#4). Blended FV $279(stale) -> $345.77 (Emma $365.13x0.40 + Quinn $370.75x0.30 + Bear $294.97x0.30, WACC ~9.8% converged independently). MOS +29.72% (Bear's own stress case alone still +21.4% -- no scenario found where MOS turns negative). Net debt swing to -$30.97B (Informatica deal + $25B ASR buyback, Atlas cross-verified real) had smaller FV impact than feared (-2.8%). ROIC 10.96% > WACC (EVA positive). BUT cRPO growth flat +14% both Q1+Q2 FY27 -- not accelerating with Agentforce ARR +205%, a genuine monetization-lag signal flagged for next review. Conviction 6.8/10 is below the 7.0 fresh-BUY gate but Bear Flip 0/5 + Thesis Invalidation 0/2 -- the gate governs new capital, not an existing position's exit. HOLD, no trim/add. See reports/CRM_2026-05-29.md Update Log 2026-09-11.",
    "topRisk": "Beta staleness post-re-leverage (trailing beta 1.20 doesn't reflect new net-debt position; Hamada re-lever ~1.40 -> WACC stress 10.61%) -- re-verify next quarter. cRPO stagnant 2 straight quarters vs Agentforce ARR +205% = revenue-quality/monetization-lag concern. Street PT divergence still ~40% pre-correction (see data correction note). Cost of debt still an assumption, not a verified bond yield, across 3 sessions running.",
    "entryZone": "170-195",
    "positionSize": "8% (T1 4%, T2 2.5%, T3 1.5%)",
    "bucket": "Value",
    "bullFlipTriggers": [
      "ROIC > 10% ใน 2 ไตรมาสติดต่อกัน (EVA กลับเป็นบวก)",
      "Agentforce ARR ถึง $2.5B+ ใน FY2027",
      "Revenue growth กลับมา 11%+ ใน 2 ไตรมาสติดต่อกัน",
      "Microsoft ไม่ได้ gain CRM market share (IDC confirm stable)",
      "Goodwill impairment ไม่เกิด + Slack/Tableau synergy improve"
    ],
    "bearFlipTriggers": [
      "Revenue growth ต่ำกว่า 5% YoY ติดต่อ 2 ไตรมาส",
      "Agentforce ARR growth rate ลดต่ำกว่า 50% YoY",
      "ROIC ลดต่ำกว่า 5%",
      "NRR ต่ำกว่า 100%",
      "Microsoft ขโมย >= 3% CRM market share ใน 12 เดือน"
    ],
    "thesisInvalidation": "Revenue YoY negative growth (RPO $72.4B ยังอยู่แต่ cancellation massive = moat ไม่มีจริง) หรือ FCF ลดต่ำกว่า $8B",
    "reportFile": "../reports/CRM_2026-05-29.md",
    "businessSummary": {
      "oneLiner": "Salesforce ขาย cloud software ให้บริษัทใช้จัดการความสัมพันธ์กับลูกค้า (CRM) — ผู้นำตลาดโลก 17-18% share",
      "analogy": "เหมือน ระบบปฏิบัติการ ของทีม sales และ customer service บริษัทใหญ่ — ถ้าเปลี่ยนต้องใช้เวลา 2-3 ปี",
      "moneyFlow": [
        "บริษัทสมัครใช้ Salesforce รายปี (subscription) ตามจำนวน users",
        "Salesforce เก็บค่าต่ออายุทุกปีโดยอัตโนมัติ (retention rate >90%)",
        "บริษัทที่ติดแล้วมักซื้อ module เพิ่ม (upsell) เช่น Marketing Cloud, Service Cloud",
        "ล่าสุด: ขาย Agentforce AI agents ที่ทำงานแทน human — per-action pricing ใหม่"
      ],
      "whyDifferent": "Data lock-in + ecosystem 7,000+ apps บน AppExchange ทำให้ enterprise เปลี่ยนไปยากมาก — switching cost 18-36 เดือน + cost หลาย$10M",
      "simpleRisk": "Microsoft กำลัง bundle CRM ฟรีใน Microsoft 365 ที่ลูกค้าจ่ายอยู่แล้ว"
    },
    "thesisBullets": [
      {
        "title": "FCF yield 9.77% มองข้ามโดยตลาด",
        "why": "Enterprise SaaS wide moat ปกติ trade ที่ FCF yield 3-5% — 9.77% แสดงว่าตลาด over-discount growth deceleration มากเกินจริง"
      },
      {
        "title": "Agentforce ARR $1.2B +205% YoY (Q1 FY27) - Accelerating",
        "why": "New AI revenue layer บน CRM base — ถ้า Agentforce reach $3-5B ใน FY2028 เท่ากับ revenue engine ใหม่เพิ่มขึ้น 8-13% จากฐาน"
      },
      {
        "title": "RPO $72.4B = 1.9x revenue — Visibility สูงมาก",
        "why": "Contractual backlog ปกป้อง downside ถ้า economy ชะลอ — ลูกค้า commit แล้วหลายปีล่วงหน้า"
      },
      {
        "title": "Forward P/E 13x = ถูกที่สุดใน enterprise SaaS",
        "why": "52% discount vs sector median 27x — discount ขนาดนี้ผิดปกติสำหรับ Wide Moat company"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 6.5,
      "g": 4.5,
      "overall": 6
    },
    "customerConcentration": {
      "note": "ไม่มีลูกค้าเดี่ยวเกิน 10% (Salesforce 10-K disclosure)",
      "base": "150,000+ องค์กรทั่วโลก กระจายดีมาก",
      "fortune500": "90%+ ใช้ผลิตภัณฑ์ Salesforce อย่างน้อย 1 อย่าง"
    },
    "geographyRevenue": {
      "americas": "~65-67%",
      "europe": "~20-22%",
      "asiaPacific": "~12-13%",
      "china": "<1% (ต่ำมาก — ไม่มีความเสี่ยง US-China)"
    },
    "competitorData": [
      {
        "ticker": "CRM",
        "company": "Salesforce",
        "revenueGrowth": 10.5,
        "operatingMargin": 15,
        "marketCap": 169.6
      },
      {
        "ticker": "MSFT",
        "company": "Microsoft",
        "revenueGrowth": 14,
        "operatingMargin": 45,
        "marketCap": 3200
      },
      {
        "ticker": "NOW",
        "company": "ServiceNow",
        "revenueGrowth": 21,
        "operatingMargin": 20,
        "marketCap": 200
      },
      {
        "ticker": "WDAY",
        "company": "Workday",
        "revenueGrowth": 16,
        "operatingMargin": 12,
        "marketCap": 65
      },
      {
        "ticker": "SAP",
        "company": "SAP SE",
        "revenueGrowth": 9,
        "operatingMargin": 18,
        "marketCap": 280
      }
    ],
    "revenueSegments": [
      {
        "label": "Americas",
        "value": 66
      },
      {
        "label": "Europe",
        "value": 21
      },
      {
        "label": "Asia Pacific",
        "value": 13
      }
    ]
  },
  {
    "ticker": "RDDT",
    "company": "Reddit, Inc.",
    "date": "2026-09-03",
    "version": "v3 Full Re-Analysis Pipeline (Atlas→Emma∥Quinn→Bear→Morgan) — escalated from 2026-09-01 lightweight per Re-Analysis Trigger Rule; original 2026-05-30",
    "sector": "Communication Services / Social Media",
    "price": 158.1,
    "priceUpdated": "2026-09-02 close $158.10 (Yahoo Finance + StockAnalysis.com, +9.31% single-day pop on S&P 500 index-inclusion flow, effective 2026-08-18)",
    "recommendation": "SELL — Exit remaining 2 shares (recommendation, pending Max×Charlie consultation before execution)",
    "blendedFV": 103.49,
    "blendedFVNote": "Full re-analysis (2026-09-03): Emma $118×40% + Quinn $100.62×30% + Bear $87×30% = $103.49. Blended FV path: $169.25 (05-30) → $159.25 (09-01 lightweight, Quinn/Bear stale) → $103.49 (09-03 full, all 3 inputs fresh). Emma↔Quinn reconciliation gap 12.5-14.3% (pure-DCF-to-DCF 8.5%) — below 25% mandatory-reconciliation threshold, DCF Cash Flow Consistency Rule confirmed working.",
    "esgAdjFV": 97.28,
    "targetBull": 174,
    "targetBase": 103.49,
    "stopLoss": 140.75,
    "convictionEmma": 6,
    "convictionQuinn": 7,
    "convictionBear": 7,
    "convictionAvg": 6.67,
    "convictionNote": "Emma 6.0 (fundamentals strong but flat vs 09-01; MOS deepened; Reverse-DCF gate now fails) / Quinn 7.0 (every quant metric negative — MOS, Kelly, Sharpe all negative) / Bear 7.0 (deepest MOS −45.0%; challenges beta-reversion assumption, still concurs EXIT). Anti-Convergence Protocol NOT formally triggered (max conviction 7.0 < 8 threshold) — soft observation logged for Vera's quarterly review (shared blind spots: EU DSA algorithmic-audit growth risk, S&P permanent-ownership benefit under-modeled).",
    "mosPct": -34.5,
    "mosPctNote": "MOS at $158.10 vs Blended FV $103.49 = −34.5% — deepest negative MOS since position opened 2026-05-30. Emma standalone −25.4%, Quinn −36.4%, Bear −45.0%. Growth MOS Gate degraded from double-pass (05-30) → single-leg-pass borderline (09-01) → single-leg-pass only (09-03): Multiple Percentile PASS (~10-15th pctile) but Reverse DCF FAILS (1.43× > 1.2× cap).",
    "pwEV": 100.62,
    "fvVerifiedDate": "2026-09-03",
    "beta": 2.03,
    "sharpe1Y": -0.335,
    "maxDrawdown": -0.441,
    "moat": "Narrow+",
    "esgRating": "Medium-High",
    "esgScore": 5.7,
    "entryZoneLow": null,
    "entryZoneHigh": null,
    "maxPositionPct": 0,
    "bucket": "Growth",
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "sp500Ref": 7666.6,
    "wacc": 13.24,
    "revenueGrowthTTM": 66.6,
    "grossMarginPct": 91.4,
    "fcfYieldPct": 3.35,
    "roic": 23.8,
    "reportFile": "../reports/RDDT_2026-05-30.md",
    "businessSummary": "Reddit เป็น social media platform 130.3M DAU (Q2 2026, +18% YoY) ใน 100,000+ niche communities รายได้หลักจาก digital advertising ~94-97% + AI data licensing ~3-6% (swing factor, Google $60M/yr deal ยัง unresolved). Business ยัง execute ได้ดีมาก (8 ไตรมาสติดที่ revenue growth >60% YoY) แต่ราคาวิ่งนำหน้า fundamental value ไปมากหลัง S&P 500 index-inclusion flow (+9.31% ในวันเดียว) — non-fundamental catalyst ที่ทำให้ MOS ติดลบลึกที่สุดนับตั้งแต่เปิด position.",
    "thesisBullets": [
      "Revenue +61.1% YoY Q2 2026 (beat consensus); 8 ไตรมาสติดที่ growth >60% YoY — fundamentals ยังแข็งแกร่งมาก",
      "แต่ราคาวิ่งนำ Blended FV มากจาก S&P 500 index-inclusion flow (non-fundamental, largely one-time)",
      "ทีมทั้ง 3 คน (Emma/Quinn/Bear) วิเคราะห์อิสระด้วย NOPAT-based FCFF methodology เดียวกัน แล้ว converge ว่า MOS −34.5% ลึกมาก",
      "0/9 Bear Flip Triggers, 0/3 Thesis Invalidation ยิง — นี่คือ valuation-driven exit ไม่ใช่ thesis-broken exit",
      "Growth MOS gate เสื่อมลงจาก double-pass → single-leg-pass เท่านั้น (Reverse DCF FAIL 1.43×)"
    ],
    "esgBreakdown": {
      "environmental": 7,
      "social": 4,
      "governance": 6,
      "overall": 5.7,
      "keyRisk": "EU DSA/VLOP designation confirmed (Aug 31, 2026, deadline ~Jan 2027, fine ceiling 6% global revenue) — ล้ำสุดคือ potential growth-rate impact จาก mandated algorithmic-audit changes ที่ยังไม่มีใคร model เต็มรูปแบบ"
    },
    "revenueSegments": [
      {
        "label": "Advertising",
        "value": 95
      },
      {
        "label": "AI Data Licensing & Other",
        "value": 5
      }
    ],
    "competitorData": [
      {
        "ticker": "RDDT",
        "company": "Reddit",
        "revenueGrowth": 66.6,
        "operatingMargin": 28.8,
        "marketCap": 30.42
      },
      {
        "ticker": "SNAP",
        "company": "Snap",
        "revenueGrowth": 12.6,
        "operatingMargin": 2,
        "marketCap": 15
      },
      {
        "ticker": "PINS",
        "company": "Pinterest",
        "revenueGrowth": 16.6,
        "operatingMargin": 12,
        "marketCap": 25
      },
      {
        "ticker": "META",
        "company": "Meta Platforms",
        "revenueGrowth": 27.7,
        "operatingMargin": 42,
        "marketCap": 1900
      },
      {
        "ticker": "GOOGL",
        "company": "Alphabet",
        "revenueGrowth": 20.1,
        "operatingMargin": 34,
        "marketCap": 2400
      }
    ],
    "geographyRevenue": [
      {
        "region": "United States",
        "pct": 77,
        "note": "Primary ARPU market (not refreshed 09-03, carried forward from FY2025 10-K)"
      },
      {
        "region": "International",
        "pct": 23,
        "note": "รวม EU sub-segment ที่มี DSA/VLOP regulatory tail risk ใหม่"
      }
    ],
    "bullFlipTriggers": [
      "Google data-licensing deal renews at ≥$100M/yr — confirms and re-prices the data moat",
      "Reverse-DCF test re-passes (price pulls back toward ~$130-140 without fundamental deterioration)",
      "ChatGPT citation share recovers materially within 1-2 quarters, repeating Sept-2025 precedent",
      "Perplexity relationship formalizes into a paid-licensing deal (adds 2nd AI-licensing revenue stream)",
      "Reddit passes EU VLOP audit with minimal disruption — becomes a positive trust/safety case study"
    ],
    "bearFlipTriggers": [
      "Google terminates the AI-licensing deal outright — removes swing-factor upside, caps Bull-case credibility",
      "Q3 2026 revenue misses the $860-870M guidance by >5%",
      "EU DSA compliance cost disclosure comes in materially above ~$20-40M/yr already modeled, or enforcement targets recommendation algorithm",
      "ChatGPT citation loss proves structural (does not repeat the Sept-2025 recovery pattern)",
      "Meta Forum DAU exceeds 50M within 18 months of May 2026 launch"
    ],
    "thesisInvalidation": [
      "Google terminates data deal AND DAU growth <10% YoY — NOT triggered (deal not terminated; DAU +18%)",
      "Revenue growth <20% YoY + EBITDA margin <25% — NOT triggered (revenue +61% YoY; op margin ~28.8%)",
      "EU enforcement action bans AI-data licensing outright — NOT triggered (VLOP designation ≠ ban; obligations not yet in effect until ~Jan 2027)"
    ],
    "keyThesis": "Full re-analysis (09-03): business fundamentals ยังแข็งแกร่ง (8Q >60% YoY growth) แต่ราคา $158.10 วิ่งนำ Blended FV $103.49 ไปไกลมากหลัง S&P 500 index-inclusion flow — MOS −34.5%, ทีมทั้ง 3 คน converge อิสระบน EXIT. 0/9 Bear Flip + 0/3 Invalidation ยิง = valuation-driven exit ไม่ใช่ thesis-broken exit.",
    "topRisk": "Beta mean-reversion assumption ยัง unproven (in-session IV/HV แสดง vol กำลังขึ้น ไม่ใช่ลดลงตามสมมติฐาน); EU DSA algorithmic-audit growth-rate risk ที่ไม่มีใคร model; Google $60M/yr deal ยัง unresolved binary. Bear P-W FV −45.0% MOS, Extreme Bear tail −71.7% ($44.68) หาก ChatGPT loss structural + Google terminates.",
    "entryZone": "N/A — SELL recommendation, no re-entry zone applicable at this valuation",
    "positionSize": "0% target (exit remaining 2 shares, ~2.8% current weight, ~$316) — pending Max×Charlie consultation"
  },
  {
    "ticker": "REGN",
    "company": "Regeneron Pharmaceuticals, Inc.",
    "date": "2026-09-11",
    "version": "v2 (Lightweight FV Re-Verify 2026-09-11 — Re-Analysis Trigger #1+#2+#4; STRONG SELL territory artifact RESOLVED)",
    "sector": "Healthcare / Pharma-Biotech",
    "price": 795,
    "recommendation": "BUY — HOLD (TRIMMED 30%) — STRONG SELL artifact resolved 2026-09-11 (dashboard sync 2026-12-07: blendedFV ตรงกับ portfolio.js แล้ว — Emma full DCF re-run 2026-10-31 เคยปรับ FV $889→$994.20 ไปแล้วแต่ยังไม่ sync เข้า data.js REPORTS)",
    "blendedFV": 994.20,
    "targetBull": 945,
    "targetBase": 737,
    "stopLoss": 482,
    "convictionEmma": 7.5,
    "convictionQuinn": 7,
    "convictionBear": 7,
    "convictionAvg": 7.5,
    "mosPct": 11.8,
    "pwEV": 787.5,
    "beta": 0.7,
    "sharpe1Y": 0.5,
    "maxDrawdown": -0.38,
    "moat": "Wide",
    "esgRating": "Medium-High",
    "esgScore": 6.4,
    "keyThesis": "STRONG SELL flag (-4.5% to -6.5% MOS, seen 2026-08-09 through 09-04) confirmed as a stale-FV artifact, not real overvaluation. Q2 2026 EPS $14.29 vs $10.53 est (+36% surprise) had never been modeled into the old FV $792 (fvVerifiedDate 2026-06-03, 93-100 days stale). Full DCF re-run (Emma NOPAT-based FCFF): Blended FV $792 -> $889 (Emma $1,061x0.40 + Quinn $880x0.30 + Bear $670x0.30). MOS -4.5% -> +11.8% team / +33.5% Emma-alone. Bear Flip 0/5, Thesis Invalidation 0/3 -- thesis fully intact. Dupixent Q2 $6B (+38% cc), 9 approved indications, 1.5M+ patients. MOS +11.8% still below 15% Value gate so no add, but no reason to sell either. HOLD 0.42sh unchanged. See reports/REGN_2026-06-03.md Update Log 2026-09-11.",
    "topRisk": "IRA Medicare Drug Negotiation (Dupixent FY2027 prob 25-30%) + Eylea biosimilar Q3 2026 negative surprise",
    "entryZone": "$575-625 (T1), $510-570 (T2), $460-510 (T3)",
    "positionSize": "T1 4-5%, Max 8%",
    "businessSummary": {
      "oneLiner": "Regeneron สร้าง Dupixent ซึ่งเป็น biologic ที่รักษา inflammatory diseases 8 indications รวมถึง COPD ที่เพิ่งได้รับอนุมัติ Sep 2024 — 37M US COPD patients = TAM ใหม่ขนาดมหึมา",
      "analogy": "เหมือน Humira ในยุคของ AbbVie แต่ Dupixent มีข้อได้เปรียบด้าน mechanism ที่ broader และ safer profile — platform drug ไม่ใช่ single-indication",
      "moneyFlow": [
        "Dupixent (~70%) — IL-4/IL-13 dual blockade biologic ร่วมกับ Sanofi (REGN รับ ~50% profit); US+Global",
        "Eylea (~18%) — VEGF inhibitor ophthalmic; declining ด้วย biosimilar แต่ Eylea HD (8mg) ช่วย offset",
        "Other Products (~7%) — Kevzara, Praluent, Pozelimab, Inmazeb",
        "Technology Licensing (~5%) — VelociGene/VelocImmune platform; milestone payments"
      ],
      "whyDifferent": "Dupixent เป็น rare 'platform drug' ที่มี 8 approved indications — COPD approval Sep 2024 เปิด TAM 37M patients ซึ่ง market ยังไม่ได้ให้มูลค่าอย่างเต็มที่ ขณะที่ P/E ต่ำสุดใน peer group"
    },
    "thesisBullets": [
      {
        "title": "Dupixent COPD = Missed Opportunity",
        "why": "37M US COPD patients; penetration <5% หลัง 1+ ปีที่ approve = 3-5 ปีของ ramp curve ยังอยู่ข้างหน้า; peak COPD contribution $4-8B/yr ยังไม่ได้ price in"
      },
      {
        "title": "P/E 14-15x ต่ำผิดปกติสำหรับ Wide Moat",
        "why": "ABBV P/E 16-17x, LLY 40-50x แต่ REGN Wide Moat + 19% growth + 85% gross margin ได้ P/E ต่ำสุดในกลุ่ม = Eylea discount over-punishes Dupixent quality"
      },
      {
        "title": "FCF Fortress + Net Cash $11-13B",
        "why": "FCF Yield ~7% + Net Cash มากกว่า Debt = buyback capacity + pipeline M&A optionality; ผู้ถือหุ้นได้ประโยชน์จาก capital return ระหว่างรอ pipeline"
      },
      {
        "title": "R&D Platform Moat (VelociGene/VelocImmune)",
        "why": "Proprietary antibody discovery platform ที่ผลิต best-in-class candidates ได้เร็ว = structural advantage ที่ยากจะลอกเลียน; moat source ที่ 2 รองจาก Dupixent"
      },
      {
        "title": "No China/Tariff Risk",
        "why": "US-based manufacturing (Tarrytown, NY) + revenue majority US = immune จาก US-China tariff headwinds ที่กระทบ portfolio names อื่นๆ"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 5.5,
      "g": 6.5,
      "overall": 6.4
    },
    "revenueSegments": [
      {
        "label": "Dupixent Collaboration",
        "value": 68,
        "revenue": "~$9.7B TTM (share)",
        "growth": "+25-30% YoY",
        "margin": "~70%"
      },
      {
        "label": "Eylea (Original + HD)",
        "value": 18,
        "revenue": "~$2.6B TTM",
        "growth": "-15% (Original) / +HD offset",
        "margin": "~75%"
      },
      {
        "label": "Other Products",
        "value": 9,
        "revenue": "~$1.3B",
        "growth": "+5-10%",
        "margin": "~65%"
      },
      {
        "label": "Tech Licensing + Other",
        "value": 5,
        "revenue": "~$0.7B",
        "growth": "+Milestones",
        "margin": "~90%"
      }
    ],
    "geographyRevenue": {
      "unitedStates": "~70%",
      "international": "~30% (via Sanofi global commercialization — Dupixent)",
      "china": "<2% (not a key market — minimal tariff risk)",
      "europe": "~15% (via Sanofi EU distribution)"
    },
    "competitorData": [
      {
        "ticker": "REGN",
        "revenueGrowth": 19,
        "operatingMargin": 32,
        "marketCap": 64,
        "strengths": "Dupixent 8 indications, COPD TAM, R&D platform moat, No China risk",
        "weaknesses": "Eylea biosimilar, Sanofi 50% dependency, Founder key-person",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "AMGN",
        "revenueGrowth": 10,
        "operatingMargin": 35,
        "marketCap": 140,
        "strengths": "Diversified biologics, Biosimilar business, Rare disease portfolio",
        "weaknesses": "Lower growth vs REGN, legacy revenue issues",
        "threatLevel": "LOW"
      },
      {
        "ticker": "ABBV",
        "revenueGrowth": 20,
        "operatingMargin": 30,
        "marketCap": 310,
        "strengths": "Skyrizi/Rinvoq (replacing Humira), P/E inline, dividend",
        "weaknesses": "Humira cliff past peak, Rinvoq regulatory risk",
        "threatLevel": "LOW"
      },
      {
        "ticker": "BMY",
        "revenueGrowth": 0,
        "operatingMargin": 20,
        "marketCap": 135,
        "strengths": "Eliquis, Opdivo oncology franchise",
        "weaknesses": "Pipeline underperformance, revenue declining",
        "threatLevel": "LOW"
      }
    ],
    "customerConcentration": {
      "sanofi": "~65-70% (Dupixent profit partner — key relationship)",
      "usMedicaid": "~10-15% (IRA risk)",
      "usMedicare": "~10-15% (IRA negotiation eligible)",
      "international": "~30% via Sanofi"
    },
    "bullFlipTriggers": [
      "Dupixent Q3 2026 Growth ≥ 30% YoY = COPD ramp confirmed, add T2",
      "IRA Exempts Dupixent from FY2027 Negotiation = largest risk removed, add T2/T3",
      "Fianlimab Phase 3 Positive (Melanoma) = $2-4B pipeline validated",
      "Eylea HD Quarterly Revenue ≥ $800M = biosimilar defense confirmed",
      "Stock ≤ $500 = MOS ≥ 50% even vs Bear DCF $560"
    ],
    "bearFlipTriggers": [
      "IRA Selects Dupixent for FY2027 Negotiation (Q4 2026) = valuation reset -20-25%, review",
      "Eylea Revenue Decline > 50% YoY for 2 consecutive quarters = transition failure",
      "Dupixent COPD Penetration < 5% at 6 months = COPD narrative collapses",
      "Sanofi Strategic Review or Profit Warning = collaboration risk",
      "Fianlimab + Linvoseltamab Both Fail = pipeline optionality gone"
    ],
    "thesisInvalidation": "IRA cuts Dupixent 40%+ AND major pipeline drugs fail → DCF FV $350-400 = thesis wrong; OR CEO Schleifer departs without succession → 30-day re-analysis required",
    "reportFile": "../reports/REGN_2026-06-03.md"
  },
  {
    "ticker": "ACN",
    "company": "Accenture PLC",
    "date": "2026-09-11",
    "version": "v2 (Full Re-Analysis 2026-09-11 — Risk Rule 3 thesis-change SELL, escalated from lightweight; Morgan QA PASS)",
    "sector": "IT Services / AI Consulting",
    "price": 177.76,
    "recommendation": "SELL — FULL EXIT (was BUY-HOLD) — position CLOSED 2026-09-11",
    "bucket": "Value",
    "blendedFV": 199.51,
    "esgAdjFV": 827,
    "targetBull": 320,
    "targetBase": 252.35,
    "stopLoss": 148,
    "convictionEmma": 4.5,
    "convictionQuinn": 5,
    "convictionBear": 6,
    "convictionAvg": 5.17,
    "mosPct": 12.2,
    "pwEV": 285,
    "beta": 0.9,
    "sharpe1Y": 0.64,
    "maxDrawdown": -0.43,
    "moat": "WIDE -> NARROW (downgraded 2026-09-11 — CEO publicly contradicted growth thesis, AI disrupting consulting model structurally per management's own admission)",
    "esgRating": "Medium-High",
    "esgScore": 6.65,
    "macroRegime": "RISK-ON 4/4",
    "sp500Ref": 7553.68,
    "wacc": 9.5,
    "roic": 27.19,
    "roe": 24.76,
    "pe": 14.54,
    "evEbitda": 8.51,
    "fcfYield": 11.42,
    "revenueGrowth": "+8% USD / +13% LC (Q2 FY26)",
    "keyThesis": "SOLD 2026-09-11 (Risk Rule 3, Max x Charlie reconciled). CEO Julie Sweet publicly admitted 'declining demand for conventional consulting' -- directly contradicts the original thesis this position was built on ('AI accelerates ACN'). Q3 FY26 bookings -6% to $19.70B (2nd straight quarterly drop), 11,000 AI-attributed layoffs, reorg into 'reinvention services' unit, analyst downgrade wave. Blended FV $252.35 -> $199.51 (-20.9%), MOS +12.2% (<15% gate), Conviction 7.17 -> 5.17 (<7.0 gate). NOT a panic exit -- Thesis Invalidation strictly 0/3, Bear Flip only 1/5, downside has real support (net cash $1.78B, FCF yield ~10%, fwd P/E 12x cheapest in 10 years, ROIC 27%). See reports/ACN_2026-06-05.md Update Log 2026-09-11 for full re-analysis.",
    "topRisk": "RESOLVED via full exit 2026-09-11. Re-entry watch: buy_list.md zone $150-170, trigger = Q4 FY26 (2026-10-01) organic revenue >=+4% LC AND bookings YoY >=flat AND FY27 guide >=+5% LC, half position size on re-entry (thesis rebuild).",
    "entryZone": "$175-192 (T1) / $155-175 (T2) / $140-155 (T3 conditional)",
    "positionSize": "N/A — position closed. Realized this tranche -$0.57 (-0.23%). ACN lifetime cumulative realized -$70.82 (TRIM 50% 2026-06-22 -$70.25 + FULL EXIT 2026-09-11 -$0.57).",
    "bullFlipTriggers": [
      "Bookings sustain $20B+ for 3 consecutive quarters",
      "AI revenue reaches $10B/year run rate",
      "EBIT margin expands to 17%+ in any quarter",
      "Hyperscaler partnership deepens (partner not compete)",
      "P/E re-rates above 18x"
    ],
    "bearFlipTriggers": [
      "Revenue growth falls below 5% for 2+ consecutive quarters",
      "Bookings drop below $18B/quarter",
      "EBIT margin falls below 14%",
      "Hyperscaler bundling at scale confirmed",
      "FCF guide cut significantly"
    ],
    "thesisInvalidation": "Bookings fall 3 consecutive quarters + Revenue below 4% simultaneously; OR ACN announces >10% workforce reduction attributed to AI",
    "reportFile": "reports/ACN_2026-06-05.md",
    "businessSummary": "Accenture PLC -- Global leader in IT Services and AI Consulting. 780,000 employees in 120+ countries. Strategy & Consulting (~25%), Technology Services (~45%), Operations/Managed Services (~30%). Wide Moat: switching costs (multi-year projects), scale (780K employees), client relationships (avg 8-12yr), 200+ alliances with hyperscalers. Revenue Q2 FY26 $18.0B +8% USD. Bookings $22.1B all-time record. FCF Guide FY26 raised to $10.8-11.5B.",
    "thesisBullets": [
      "Bookings ATH $22.1B Q2 FY26 = AI implementation demand accelerating, not declining",
      "ROIC 27.19% >> WACC 9.5% = EVA spread +17.7% = genuine Wide Moat confirmed",
      "FCF Yield 11.42% = most attractive in IT Services (fair value yield 4-6%)",
      "P/E 14.54x = 31% discount vs peer median 21x = Best quality at worst valuation",
      "ADBE/CRM pattern: AI fear drives -43% on Wide Moat = buy opportunity"
    ],
    "esgBreakdown": {
      "e": 6.5,
      "s": 6,
      "g": 7.5,
      "overall": 6.65,
      "keyRisk": "AI workforce displacement 780K employees (Social risk); Irish tax optimization (Governance ESG flag); Scope 3 travel emissions",
      "valuationImpact": "-5% ESG haircut applied"
    },
    "revenueSegments": [
      {
        "label": "Technology Services",
        "value": 45,
        "revenue": "~$8.1B/qtr",
        "growth": "+10% LC"
      },
      {
        "label": "Strategy & Consulting",
        "value": 25,
        "revenue": "~$4.5B/qtr",
        "growth": "+8% LC"
      },
      {
        "label": "Operations / Managed Services",
        "value": 30,
        "revenue": "~$5.4B/qtr",
        "growth": "+12% LC"
      }
    ],
    "competitorData": [
      {
        "ticker": "ACN",
        "company": "Accenture",
        "pe": 14.54,
        "evEbitda": 8.51,
        "roic": 27.19,
        "revenueGrowth": 8,
        "moat": "Wide"
      },
      {
        "ticker": "IBM",
        "company": "IBM Corp.",
        "pe": 22.1,
        "evEbitda": 12.3,
        "roic": 8.9,
        "revenueGrowth": 1.5,
        "moat": "Narrow"
      },
      {
        "ticker": "INFY",
        "company": "Infosys",
        "pe": 22.5,
        "evEbitda": 15.2,
        "roic": 22.1,
        "revenueGrowth": 7.6,
        "moat": "Narrow"
      },
      {
        "ticker": "TCS",
        "company": "Tata Consultancy",
        "pe": 24.8,
        "evEbitda": 18.1,
        "roic": 36.4,
        "revenueGrowth": 6.2,
        "moat": "Narrow+"
      }
    ],
    "geographyRevenue": {
      "northAmerica": "~43% (+10% LC)",
      "europe": "~33% (+7% LC)",
      "growthMarkets": "~24% (+12% LC)",
      "fxImpact": "-5pp USD headwind on USD revenue reporting"
    },
    "fvVerifiedDate": "2026-09-11"
  },
  {
    "ticker": "ADSK",
    "company": "Autodesk, Inc.",
    "date": "2026-12-01",
    "version": "v3 (Full Re-Analysis ACT-0024, Morgan QA PASS Stage 4/4, Data Quality 8.2/10 — TRIM proposed, pending Max Consultation ACT-0025)",
    "sector": "Technology / Design Software / AEC",
    "price": 251.88,
    "recommendation": "TRIM (Morgan PASS) — รอ Max Consultation ACT-0025",
    "blendedFV": 216.69,
    "targetBull": 400,
    "targetBase": 310,
    "stopLoss": 183,
    "convictionEmma": 5,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 5.67,
    "mosPct": -13.97,
    "pwEV": 264,
    "beta": 1.02,
    "sharpe1Y": 0.7,
    "maxDrawdown": -0.54,
    "moat": "Wide",
    "esgRating": "Good",
    "esgScore": 6.7,
    "keyThesis": "Full Re-Analysis Pipeline ACT-0024 (2026-11-30→12-01, VS2, Atlas→Emma∥Quinn→Bear→Charlie→Morgan QA PASS Stage 4/4) — triggered by Lightweight Re-Verify ACT-0002 finding MOS flipped from stale +4.42% to -11.95% after price moved $212.40→$251.88 post Q3 FY27 beat (RPO/FCF guide not raised). Independent re-run: Emma NOPAT-DCF FV $215.72 (conv 5.0, Growth-gate FAIL), Quinn P-W EV FV $242.56 (conv 6.0), Bear P-W EV FV $192.12 (conv 6.0, found new structural risk: Autodesk's own AU2026 guidance that \"Forma will replace Revit over time\" + consumption-pricing — moat-erosion risk distinct from RPO slowdown, which Bear classifies ~75-80% Temporary). Blended FV (40/30/30) = $216.69, MOS -13.97%, conviction avg 5.67/10. 0/5 Bear Flip + 0/5 Thesis Invalidation fired — Morgan proposes TRIM (not full SELL, not plain HOLD) because MOS confirms negative across all 3 analysts but ROIC still >>WACC. Awaiting Max Consultation Rule (ACT-0025, owner Max) before any sell/trim executes — no action taken yet.",
    "topRisk": "MOS -13.97% confirmed independently by Emma/Quinn/Bear post full re-analysis (ACT-0024) — no longer a stale-FV artifact. New structural risk flagged by Bear: Autodesk's own roadmap signals Forma (consumption-priced AI) gradually displacing Revit (per-seat subscription), a moat-erosion concern distinct from the RPO deceleration seen in Q2/Q3 FY27. Decision on trim vs hold pending Max Consultation (ACT-0025, due 2026-12-03).",
    "entryZone": "T1: $220-235 | T2: $200-218",
    "positionSize": "8% max (T1: 4%, T2: 3%, T3: 1%) — pending Max Consultation ACT-0025 re: TRIM",
    "businessSummary": {
      "oneLiner": "Autodesk ขาย subscription software สำหรับ architect, engineer, manufacturer ทั่วโลก — AutoCAD และ Revit เป็น industry standard มา 40+ ปี",
      "analogy": "Design OS สำหรับ architect และ engineer ทั่วโลก — switching ทำไม่ได้เพราะทั้งอุตสาหกรรมใช้ไฟล์รูปแบบเดียวกัน",
      "moneyFlow": [
        "Subscription rายปี $400-2000+/seat AutoCAD/Revit/Fusion",
        "Product Collections bundle เพิ่ม ARPU",
        "Autodesk Construction Cloud SaaS overlay",
        "Forma AI premium tier emerging upsell"
      ],
      "whyDifferent": "DWG = ISO 19500 standard + Revit = BIM standard ระดับโลก — switching cost คือ team recertification + workflow rebuild ทั้งองค์กร"
    },
    "thesisBullets": [
      {
        "title": "FCF Inflection Post-Subscription",
        "why": "Completed transition FY2022 เหมือน ADBE 2013-2017 — FCF margin expanding 20% → 45%+; FCF Yield 5.62% = real cash"
      },
      {
        "title": "DWG/Revit 40-Year Unbreakable Moat",
        "why": "ISO standard format + professional certification ecosystem + contractor interoperability"
      },
      {
        "title": "AI Integration Genuine",
        "why": "Forma BIM AI + Fusion Generative Design integrate AI เข้า core workflow — premium tier upsell ยังไม่ถูก price in"
      }
    ],
    "esgBreakdown": {
      "e": 6.5,
      "s": 6.5,
      "g": 7,
      "overall": 6.7,
      "notes": "Low E footprint SaaS; S: pricing accessibility concern; G: standard no dual-class"
    },
    "revenueSegments": [
      {
        "name": "AEC Architecture/Engineering/Construction",
        "pct": 50
      },
      {
        "name": "Manufacturing Fusion 360/Inventor",
        "pct": 30
      },
      {
        "name": "Media & Entertainment",
        "pct": 10
      },
      {
        "name": "AutoCAD/Other",
        "pct": 10
      }
    ],
    "competitorData": [
      {
        "name": "Adobe ADBE",
        "metric": "P/E ~25x ROIC 37% Rev +10%",
        "position": "Closest SaaS peer"
      },
      {
        "name": "PTC Inc.",
        "metric": "P/E ~35x ROIC 25% Rev +13%",
        "position": "CAD/PLM competitor"
      },
      {
        "name": "Bentley BSY",
        "metric": "P/E ~38x ROIC 20% Rev +11%",
        "position": "AEC peer"
      },
      {
        "name": "Dassault Systemes",
        "metric": "EU 3DEXPERIENCE platform",
        "position": "Enterprise direct competitor"
      }
    ],
    "geographyRevenue": [
      {
        "region": "Americas",
        "pct": 52
      },
      {
        "region": "EMEA",
        "pct": 31
      },
      {
        "region": "APAC",
        "pct": 17
      }
    ],
    "bullFlipTriggers": [
      "ARR growth >= 16% 2+ quarters",
      "Forma/Fusion AI ARR > $200M",
      "AEC construction recovery housing starts >= 1.4M/yr",
      "Rate cut >= 100bps by 2026",
      "NRR >= 113%"
    ],
    "bearFlipTriggers": [
      "Revenue growth < 12% 2 quarters",
      "ARR deceleration below 10%",
      "AI competitor 15%+ enterprise BIM adoption",
      "NRR below 100%",
      "Rate higher-for-longer FY2028"
    ],
    "thesisInvalidation": [
      "Subscription churn > 5% annual",
      "EU Open BIM mandate forces DWG migration",
      "Free AI design tool adopted by top AEC firms"
    ],
    "reportFile": "reports/ADSK_2026-06-09.md"
  },
  {
    "ticker": "MCO",
    "company": "Moody's Corporation",
    "date": "2026-06-10",
    "sector": "Financial Data Infrastructure / Credit Ratings",
    "price": 448,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 429,
    "targetBull": 540,
    "targetBase": 445,
    "stopLoss": 359,
    "convictionEmma": 7.5,
    "convictionQuinn": 7,
    "convictionBear": 6.5,
    "convictionAvg": 7,
    "mosPct": -4.2,
    "pwEV": 441,
    "beta": 0.9,
    "sharpe1Y": 0.55,
    "maxDrawdown": -0.25,
    "moat": "Wide",
    "esgRating": "Medium",
    "esgScore": 6,
    "keyThesis": "Oligopoly bond ratings (MCO+SPGI 80-85% global share) + NRSRO regulatory moat + MA Analytics recurring 47% revenue. Bond issuance Q1 2026 >$2T first time ever. MOS -4.2% at $448 = HOLD. Entry zone $390-415.",
    "topRisk": "May CPI 4.2% (3-year high) — if beat = HY spread widens = MIS revenue at risk H2 2026. Cyclicality + issuer-pays governance model.",
    "entryZone": "$390-415",
    "positionSize": "5-7% (at entry zone only)",
    "businessSummary": {
      "oneLiner": "Moody's เป็นผู้ออกใบรับรองความน่าเชื่อถือของตลาดตราสารหนี้ทั่วโลก — ใครจะออก bond ต้องผ่านเราก่อน",
      "analogy": "เหมือน credit score agency ระดับสถาบัน — เหมือน FICO แต่สำหรับ bond ของรัฐบาลและบริษัทยักษ์ใหญ่ทั่วโลก",
      "moneyFlow": [
        "บริษัท/รัฐบาลที่จะออก bond มาจ้าง Moody's ประเมิน creditworthiness และจ่าย fee $100K-$500K",
        "Moody's ออก rating (Aaa/Baa) ที่ institutional investors ต้องอ่านก่อนซื้อ bond",
        "MA Analytics: ธนาคาร/ประกันภัยทั่วโลกจ่าย subscription รายปีเพื่อใช้ระบบ credit risk",
        "ยิ่งมี bond ออก (IPO, M&A, refinancing) MCO ยิ่งได้ fee — SpaceX IPO June 12 = direct catalyst"
      ],
      "whyDifferent": "NRSRO designation จาก SEC ทำให้ institutional investor หลายประเภทต้องใช้ Moody's ตามกฎหมาย — คู่แข่งใหม่ต้องใช้เวลา 20+ ปี",
      "simpleRisk": "ถ้าเศรษฐกิจเข้าสู่ recession = บริษัทหยุดออก bond = Moody's สูญรายได้จาก ratings ทันที"
    },
    "thesisBullets": [
      {
        "title": "Bond Issuance Record Q1 2026",
        "why": "Bond issuance >$2T Q1 2026 first time ever — MCO gets fee on every deal"
      },
      {
        "title": "Oligopoly Moat 60+ years",
        "why": "MCO+SPGI control 80-85% global bond ratings — new entrant needs 20+ years"
      },
      {
        "title": "MA Analytics Recession Buffer",
        "why": "47% of revenue is recurring subscription analytics — protects against cyclical MIS downturn"
      },
      {
        "title": "SpaceX IPO June 12 Catalyst",
        "why": "Every bond/equity deal requires MCO rating — direct fee income immediately"
      },
      {
        "title": "ROIC 30% = Value Creation",
        "why": "ROIC 30% >> WACC 9.3% = EVA spread +21% — quality compounding business"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 6,
      "g": 4.5,
      "overall": 6
    },
    "revenueSegments": [
      {
        "label": "MIS (Ratings)",
        "value": 53
      },
      {
        "label": "MA (Analytics)",
        "value": 47
      }
    ],
    "competitorData": [
      {
        "ticker": "MCO",
        "company": "Moody's Corporation",
        "revenueGrowth": 15,
        "operatingMargin": 47,
        "marketCap": 82
      },
      {
        "ticker": "SPGI",
        "company": "S&P Global",
        "revenueGrowth": 13,
        "operatingMargin": 44,
        "marketCap": 140
      },
      {
        "ticker": "MSCI",
        "company": "MSCI Inc.",
        "revenueGrowth": 11,
        "operatingMargin": 55,
        "marketCap": 48
      },
      {
        "ticker": "ICE",
        "company": "Intercontinental Exchange",
        "revenueGrowth": 7,
        "operatingMargin": 32,
        "marketCap": 85
      },
      {
        "ticker": "FDS",
        "company": "FactSet Research",
        "revenueGrowth": 7,
        "operatingMargin": 35,
        "marketCap": 16
      }
    ],
    "customerConcentration": {
      "bondIssuers": "no single issuer >5% — thousands of issuers",
      "maAnalytics": ">2,000 subscribers globally",
      "concentrationRisk": "LOW"
    },
    "geographyRevenue": {
      "unitedStates": "~55%",
      "europe": "~28-30%",
      "asiaPacific": "~10-12%",
      "restOfWorld": "~5%"
    },
    "bullFlipTriggers": [
      "MCO price pullback to $390-410 (Kelly positive + 72% sensitivity cells support)",
      "May CPI <= 3.8% miss (Fed cut path -> HY spread <300 bps)",
      "MA ARR growth >15% sustained (true SaaS premium)"
    ],
    "bearFlipTriggers": [
      "May CPI >4.5% (Fed hike -> credit spread spike -> MIS revenue risk H2)",
      "Q2 2026 MIS revenue growth <5% (Q1 was one-time)",
      "HY Credit Spread widens above 500 bps (junk bond issuance halt)"
    ],
    "thesisInvalidation": "Recession + HY Spread >600 bps + MIS revenue down >20% two quarters = pure cyclical not compounder",
    "reportFile": "../reports/MCO_2026-06-10.md"
  },
  {
    "ticker": "ACGL",
    "company": "Arch Capital Group Ltd.",
    "date": "2026-08-18",
    "version": "v2 (Re-Analysis + QA Fix)",
    "sector": "Financials / Insurance (P&C + Reinsurance + Mortgage)",
    "price": 97.81,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 91.86,
    "esgAdjFV": 85.43,
    "targetBull": 120.01,
    "targetBase": 99.45,
    "stopLoss": 62,
    "convictionEmma": 5.5,
    "convictionQuinn": 4.5,
    "convictionBear": 6.5,
    "convictionAvg": 5.5,
    "mosPct": -6.08,
    "pwEV": 91.94,
    "beta": 0.29,
    "sharpe1Y": -0.55,
    "maxDrawdown": -0.23,
    "moat": "Narrow+",
    "esgRating": "Medium",
    "esgScore": 5.5,
    "keyThesis": "Q2 2026 ยืนยัน \"peak-ROE anchoring\" ที่ Bear เตือนไว้ตอน initiation (2026-06-14) จริง — Revenue -10.46% (2 ไตรมาสติดเร่งลง), ROE 21.31%→19.36%, Combined Ratio 81.7%→83.5% (แย่ทั้ง QoQ/YoY) ราคาขึ้น +6.7% พร้อม fundamentals แย่ลง = MOS พลิกจาก +15.6% เป็น -6.08% และ Conviction 6.3→5.5 ตกต่ำกว่าแม้แต่ BUY-gate ขั้นต่ำ (6.0) เป็นครั้งแรก = dual-gate-failure เต็มรูป (รอบก่อนมีแค่ MOS ผ่าน/Conviction ไม่ผ่าน)",
    "topRisk": "Insurance segment ex-cat CR 91.6% (แย่กว่า Reinsurance ex-cat 79.9% ถึง 11.7pt) + TRV ROE (26.51%) แซง ACGL (19.36%) แล้ว = quality-premium narrative เดิมต้องแก้ไข + Iran-conflict geopolitical cat loss $201M (risk category ใหม่นอก E/S/G) + Mortgage segment เพียง 5.3% ของ GPW (เล็กเกินกว่าจะเป็น structural 3rd engine) + EPS +32.66% YoY ส่วนใหญ่จาก buyback (~6.3%) ไม่ใช่ organic NI growth (+6.81%)",
    "entryZone": "71-79",
    "positionSize": "0% (NO DEPLOY — dual-gate-failure: MOS -6.08% < 15%, Conviction 5.5 < BUY-gate 6.0)",
    "bucket": "Value",
    "bullFlipTriggers": [
      "Insurance segment ex-cat CR กลับมา ≤87% ภายใน Q3/Q4 2026 (baseline ใหม่ = 91.6%) 1-2 ไตรมาสติด",
      "Q3/Q4 cat losses ต่ำกว่า $150M/ไตรมาส (สอดคล้อง NOAA below-normal 75%)",
      "Revenue growth QoQ หยุดเร่งลง — Q3 ไม่แย่กว่า Q2's -10.46%",
      "ROE ยืน ≥16% operating อย่างน้อย 1 ไตรมาส โดยไม่มี one-off/commuted transaction",
      "ราคาย่อ ≤$81 (เข้าใกล้ Bear P-W EV) = entry ที่มี real margin"
    ],
    "bearFlipTriggers": [
      "Insurance ex-cat CR แย่ลงต่อ >93-95% ใน Q3",
      "Combined ratio consolidated ทะลุ 88-90% ไตรมาสใด",
      "Revenue decline เร่งต่อ (Q3 แย่กว่า -10.46%)",
      "Cat event ใหม่ (hurricane Cat 3+ หรือ geopolitical episode คล้าย Iran conflict) เกิดซ้ำใน Q3/Q4 2026",
      "Reserve charge / adverse PYD ≥$150-200M",
      "TRV/RNR ROE gap ยังกว้างขึ้นต่อ (ยืนยัน quality erosion เชิงเปรียบเทียบ ไม่ใช่แค่ mean-reversion เดี่ยว)"
    ],
    "thesisInvalidation": "Insurance segment ex-cat CR ยืนเหนือ 95% ติดต่อกัน 2 ไตรมาส พร้อมกับ Reinsurance ex-cat เริ่มแย่ลงด้วย = soft cycle กินเข้าไปถึง engine หลัก (52.3% ของ GPW) — diversification moat จะไม่มีความหมายเพราะ Mortgage เล็กเกินไป (5.3%)",
    "reportFile": "../reports/ACGL_2026-06-14.md",
    "businessSummary": {
      "oneLiner": "Arch Capital เป็น specialty insurer ระดับโลก 3 engine (Insurance / Reinsurance / Mortgage) ที่มี underwriting discipline ดีเด่น — แต่ Q2 2026 เผยว่า Insurance engine เริ่มอ่อนแอ (ex-cat CR 91.6%) และ Mortgage เล็กเกินกว่าจะเป็น 3rd engine จริง (5.3% ของ GPW)",
      "analogy": "เหมือนบริษัทที่รับเดิมพันความเสี่ยงอย่างมีวินัย — เก็บเบี้ยมากกว่าที่ต้องจ่ายเคลม + เอา float ไปลงทุน, มี 3 ขาเสริมกัน แต่ตอนนี้พบว่าขาหนึ่ง (Insurance) กำลังสั่นและอีกขา (Mortgage) เล็กเกินกว่าจะช่วยพยุงจริง",
      "moneyFlow": [
        "Insurance segment (42.5% ของ GPW): รับประกัน specialty P&C — segment อ่อนแอสุดรอบนี้ (CR headline 98.5%, ex-cat 91.6%)",
        "Reinsurance segment (52.3% ของ GPW, engine ใหญ่สุด): ยังแข็งแกร่งมาก (CR 77.5%, ex-cat 79.9%)",
        "Mortgage Insurance segment (เพียง 5.3% ของ GPW, เดิมประมาณผิดว่า ~20%): combined ratio 22.8% กำไรสูงแต่เล็กเกินไปที่จะเป็น structural offset ระดับ scale",
        "Investment income (float): ยังเป็น tailwind ในยุค rate สูง",
        "Total return = BVPS growth + buyback — EPS TTM +32.66% YoY ส่วนใหญ่มาจาก buyback (~6.3% share reduction) ไม่ใช่ organic NI growth (+6.81%) = quality-of-earnings flag ใหม่"
      ],
      "whyDifferent": "3-engine diversification ที่จริงแล้วพึ่ง Reinsurance engine เดียวเป็นหลัก (52.3%) — Insurance segment เริ่มแสดง underlying pricing weakness (ex-cat 91.6%) และ Mortgage (5.3%) เล็กเกินกว่าจะ offset ระดับ scale ต่างจากที่เคยประเมินไว้ตอน initiation",
      "simpleRisk": "Peak-ROE anchoring ที่ Bear เตือนไว้ตอน initiation กำลังเกิดขึ้นจริง — ROE ลดลง 2 ไตรมาสติด, TRV แซง ACGL บน ROE แล้ว, ราคายังขึ้นสวนทางกับ fundamentals"
    },
    "thesisBullets": [
      {
        "title": "Bull: ยังเป็น BVPS compounder คุณภาพสูง",
        "why": "Diversification moat ทำงานตามที่ออกแบบไว้จริงบางส่วน — Reinsurance ex-cat 79.9% + Mortgage CR 22.8% offset Insurance segment ที่อ่อนแอลง; sector-wide soft cycle ไม่ใช่ ACGL-specific failure (AIG -2.4%, RNR -13.94% ก็หดตัว); P/E ยังถูกเป็นอันดับ 2 ในกลุ่ม (7.62-7.72x)"
      },
      {
        "title": "Bear: Insurance segment ex-cat CR 91.6% พิสูจน์ pricing weakness จริง",
        "why": "แย่กว่า Reinsurance ex-cat (79.9%) ถึง 11.7pt — ไม่ใช่ cat noise แต่เป็นสัญญาณ underwriting discipline erosion ใน engine รอง"
      },
      {
        "title": "TRV แซง ACGL บน ROE แล้ว (26.51% vs 19.36%)",
        "why": "Quality-premium narrative เดิม (\"cheap ทั้งที่ quality สูงกว่าเฉลี่ย\") อ่อนแอลงเป็น \"cheap และ quality mid-pack\" — risk/reward favorable น้อยกว่าเดิม"
      },
      {
        "title": "Mortgage เล็กเกินกว่าจะเป็น 3rd engine จริง (5.3% ของ GPW)",
        "why": "เดิมประมาณผิดว่า ~20% — diversification story ที่แท้จริงพึ่ง Reinsurance (52.3%) เป็นหลักตัวเดียว ทำให้ moat เปราะบางกว่าที่เคยเชื่อ"
      }
    ],
    "esgBreakdown": {
      "e": 4.5,
      "s": 7,
      "g": 5,
      "overall": 5.5
    },
    "customerConcentration": {
      "note": "B2B insurance/reinsurance — กระจายข้าม cedents/brokers หลายราย ไม่มี single-client concentration risk แบบ tech",
      "base": "Insurers (reinsurance cedents) + specialty commercial insureds + mortgage lenders ทั่วโลก",
      "fortune500": "Reinsurance buyers = insurers ทั่วโลก; mortgage = GSE/lender ecosystem"
    },
    "geographyRevenue": {
      "status": "DATA NOT AVAILABLE",
      "note": "SEC 10-Q WebFetch ล้มเหลว (403 Forbidden) รอบ 2026-08-18 — ตัวเลขประมาณเดิม (US ~60-65% / International ~30-35%) เป็น stale/unverified และไม่ถูกใช้ในรายงานฉบับนี้"
    },
    "competitorData": [
      {
        "ticker": "ACGL",
        "company": "Arch Capital",
        "revenueGrowth": 0.4,
        "operatingMargin": 28.13,
        "marketCap": 33353,
        "pe": 7.67,
        "roe": 19.36,
        "roic": null,
        "grossMargin": null,
        "strengths": "3-engine diversification, Reinsurance ex-cat 79.9% แข็งแรง, valuation ถูกอันดับ 2 ในกลุ่ม",
        "weaknesses": "Insurance ex-cat CR 91.6% ใหม่, ROE ไม่ top-quartile อีกต่อไป, Mortgage เล็กเกินกว่าจะเป็น 3rd engine (5.3%)",
        "threatLevel": "SUBJECT"
      },
      {
        "ticker": "CB",
        "company": "Chubb",
        "revenueGrowth": 7.67,
        "operatingMargin": 23.56,
        "marketCap": 131500,
        "pe": 12.06,
        "roe": 14.82,
        "roic": 11.15,
        "grossMargin": 31.13,
        "strengths": "Largest/highest-quality global P&C insurer, brand + distribution",
        "weaknesses": "P/E แพงสุดในกลุ่ม (รองจาก AIG), ROE 14.82% ต่ำกว่า ACGL/TRV/RNR",
        "threatLevel": "Medium"
      },
      {
        "ticker": "AIG",
        "company": "American International Group",
        "revenueGrowth": -2.4,
        "operatingMargin": 17.4,
        "marketCap": 39640,
        "pe": 13.93,
        "roe": 7.22,
        "roic": 7.66,
        "grossMargin": 35.09,
        "strengths": "ขนาดใหญ่ multinational, กระจายธุรกิจหลายประเทศ",
        "weaknesses": "ROE 7.22% ต่ำสุดในกลุ่มทั้งหมด (เกือบ 3 เท่าต่ำกว่า ACGL), ROIC ต่ำสุดเช่นกัน",
        "threatLevel": "Low"
      },
      {
        "ticker": "TRV",
        "company": "Travelers",
        "revenueGrowth": 2.38,
        "operatingMargin": 22.03,
        "marketCap": 76030,
        "pe": 9.76,
        "roe": 26.51,
        "roic": 20.78,
        "grossMargin": 34.73,
        "strengths": "ROE 26.51% สูงสุดในกลุ่ม (แซง ACGL แล้ว), US domestic brand แข็งแกร่ง, dividend aristocrat",
        "weaknesses": "ไม่มี reinsurance/mortgage diversification, exposure หนัก US personal/commercial cat-exposed lines",
        "threatLevel": "Medium (upgrade จาก Low — TRV ROE แซง ACGL แล้ว)"
      },
      {
        "ticker": "RNR",
        "company": "RenaissanceRe",
        "revenueGrowth": -13.94,
        "operatingMargin": 40.91,
        "marketCap": 13230,
        "pe": 5.43,
        "roe": 21.47,
        "roic": 19.41,
        "grossMargin": 45.35,
        "strengths": "Gross Margin 45.35% สูงสุดในกลุ่ม, ROE/ROIC อันดับ 2, P/E ถูกสุดในกลุ่ม (5.43x)",
        "weaknesses": "Revenue growth -13.94% แย่สุดในกลุ่ม, concentration ใน property cat ผันผวนตามฤดูเฮอริเคน",
        "threatLevel": "Medium"
      }
    ],
    "revenueSegments": [
      {
        "label": "Reinsurance",
        "value": 52.3
      },
      {
        "label": "Insurance",
        "value": 42.5
      },
      {
        "label": "Mortgage",
        "value": 5.3
      }
    ]
  },
  {
    "ticker": "CRDO",
    "company": "Credo Technology Group Holding Ltd",
    "date": "2026-07-06",
    "version": "v1",
    "sector": "Semiconductor — AI Networking / Optical Connectivity",
    "price": 241.91,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 185.86,
    "esgAdjFV": 180.3,
    "targetBull": 405.7,
    "targetBase": 226.6,
    "stopLoss": 130,
    "convictionEmma": 6,
    "convictionQuinn": 6,
    "convictionBear": 7,
    "convictionAvg": 6.3,
    "mosPct": -23.2,
    "pwEV": 189.45,
    "beta": 3.2,
    "sharpe1Y": 0.11,
    "maxDrawdown": -0.55,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 6.7,
    "macroRegime": "RISK-ON",
    "sp500Reference": 7483.24,
    "bucket": "Growth",
    "morganQA": "PASS",
    "revenueGrowthYoY": 205.68,
    "entryZone": "$150–175 (T1 $175-190 1.5% / T2 $150-165 1.0%)",
    "positionSize": "2.5% max (highest-beta name in portfolio + existential-level customer concentration)",
    "keyThesis": "AI datacenter connectivity supercycle (800G→1.6T), N-1 node cost advantage, net cash balance sheet — แต่ valuation priced-for-perfection (Reverse DCF FAIL 1.65x>1.2x) + extreme customer concentration (top10=90%, FY2025 single-customer 67%) + Beta 3.20 (สูงสุดในพอร์ต)",
    "topRisk": "Extreme customer concentration (top10=90% revenue, FY2025 single-customer 67%) + Beta 3.20 (highest in portfolio, rate-sensitivity extreme) + Reverse DCF FAIL (implied CAGR 1.65x > 1.2x threshold)",
    "entryZoneNote": "T1 $175-190 (1.5%) near Quinn P-W EV breakeven; T2 $150-165 (1.0%) deeper MOS near Bear FV zone",
    "bullFlipTriggers": [
      "Q1 FY2027 earnings: growth ชะลอไม่เกิน 90-100% YoY + op margin ≥32%",
      "SEC filing (10-Q/10-K) ยืนยัน largest customer <35% ของรายได้",
      "ราคาย่อ ≤$190 (Quinn P-W EV breakeven) หรือ ≤$175 (entry zone top)",
      "Design-win ใหม่นอกเหนือ top-2 customers ที่ confirm ผ่าน filing",
      "Fed pivot dovish (median dot <3.5%)"
    ],
    "bearFlipTriggers": [
      "Top-2 customer ลด order หรือประกาศ in-source silicon (8-K/earnings disclosure)",
      "Op margin หลุดต่ำกว่า 28% ไตรมาสใดไตรมาสหนึ่ง",
      "AEC/copper revenue YoY ติดลบจริงโดย optical ยังไม่ scale ทดแทน",
      "Fed hike ยืนยันจริง (ไม่ใช่แค่ hawkish dot-plot drift)",
      "Beta reading รอบถัดไปขยับสูงเข้าใกล้ 4.47 (Macroaxis unverified reading — ถ้า verified จะยืนยัน volatility เพิ่มขึ้นจริง)"
    ],
    "thesisInvalidation": "ถ้า hyperscaler รายใหญ่ (≥30% revenue, สอดคล้องกับ FY2025's 67% concentration) ยืนยันผ่าน filing/earnings call ว่า shift ไป in-house silicon หรือคู่แข่ง — switching-cost moat pillar พังทั้งหมด ต้อง re-analysis ทันที",
    "reportFile": "../reports/CRDO_2026-07-06.md",
    "businessSummary": {
      "oneLiner": "Credo ออกแบบและขายชิป AEC (active electrical cable) และ optical DSP transceiver ที่เชื่อมต่อเซิร์ฟเวอร์/สวิตช์ความเร็วสูงภายใน AI data center ของ hyperscaler",
      "analogy": "เหมือนคนทำ 'สายไฟเทพ' และ 'ตัวแปลงสัญญาณ' ที่ทำให้ข้อมูลวิ่งระหว่าง server นับพันตัวใน AI data center ได้เร็วและประหยัดไฟ — คล้ายสายเคเบิลไฟเบอร์ที่ทำให้เน็ตบ้านเร็วขึ้น แต่ในสเกล data center ยักษ์",
      "moneyFlow": [
        "Hyperscaler วางแผนสร้าง AI cluster ใหม่ที่ต้องการ bandwidth สูงขึ้นเรื่อยๆ (800G to 1.6T)",
        "Credo ขายชิป AEC cable + optical DSP ตรงหรือผ่าน OEM/ODM ที่ประกอบ rack ให้ hyperscaler",
        "รายได้เพิ่มเร็วมากเพราะทุก rack ใหม่ต้องการชิปเชื่อมต่อความเร็วสูงจำนวนมาก",
        "Margin สูง (68% gross margin) เพราะเป็น fabless company + กลยุทธ์ N-1 process node ที่ต้นทุนต่ำกว่าคู่แข่ง"
      ],
      "whyDifferent": "กลยุทธ์ N-1 process node ทำให้ต้นทุน/พลังงานต่ำกว่าคู่แข่งที่ใช้ bleeding-edge node (Marvell) แต่ยังคงประสิทธิภาพเพียงพอ บวกกับ switching cost จาก design-win qualification cycle 12-18 เดือน",
      "simpleRisk": "ลูกค้าไม่กี่รายคุมรายได้เกือบทั้งหมด (top 10 = ~90%, 2 รายคุม ≥10% แต่ละราย) — ถ้าเสียลูกค้าใหญ่ 1 รายไป รายได้อาจหายไปมาก"
    },
    "thesisBullets": [
      {
        "title": "AI Datacenter Supercycle",
        "why": "800G to 1.6T upgrade cycle ผลักดัน revenue +205.68% YoY จาก hyperscaler capex ที่ยังแข็งแกร่งต่อเนื่อง"
      },
      {
        "title": "N-1 Node Cost Advantage",
        "why": "ใช้ process node รองจากขอบสุด ทำให้ต้นทุน/power ต่ำกว่า Marvell แต่คุณภาพเพียงพอ = ข้อได้เปรียบเชิงเศรษฐศาสตร์ยั่งยืนระยะกลาง"
      },
      {
        "title": "Net Cash Balance Sheet",
        "why": "Cash+ST investments $1,443M vs debt $20.6M ให้ความยืดหยุ่นสูงในภาวะ rate สูง"
      },
      {
        "title": "Valuation ตึง — ความเสี่ยงหลัก",
        "why": "EV/Revenue 32.7x + Reverse DCF ต้องการ CAGR ~97% ตลอด 5 ปี = priced for near-perfect execution ไม่เหลือ MOS ชัดเจน"
      },
      {
        "title": "Extreme Customer Concentration",
        "why": "Top 10 = ~90% ของรายได้ FY2026, 2 รายคุม ≥10% ต่อราย = key-customer risk สูงมาก"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 7,
      "g": 6,
      "overall": 6.7
    },
    "revenueSegments": [],
    "geographyRevenue": {
      "unitedStates": null,
      "restOfWorld": "FY2025 reference only: ~85% (primarily Asia, likely ship-to/contract-manufacturer basis, not end-customer geography) — FY2026 breakdown DATA NOT AVAILABLE (verified, conflicting WebSearch results)"
    },
    "competitorData": [
      {
        "ticker": "CRDO",
        "company": "Credo Technology",
        "revenueGrowth": 205.68,
        "operatingMargin": 33.33,
        "marketCap": 45110
      },
      {
        "ticker": "MRVL",
        "company": "Marvell Technology",
        "revenueGrowth": 34.1,
        "operatingMargin": 15.97,
        "marketCap": 214580
      },
      {
        "ticker": "AVGO",
        "company": "Broadcom",
        "revenueGrowth": 32.3,
        "operatingMargin": 43.39,
        "marketCap": 1710000
      },
      {
        "ticker": "ALAB",
        "company": "Astera Labs",
        "revenueGrowth": 104.2,
        "operatingMargin": 22.36,
        "marketCap": 69660
      },
      {
        "ticker": "COHR",
        "company": "Coherent Corp",
        "revenueGrowth": 18,
        "operatingMargin": 9.85,
        "marketCap": 65220
      }
    ]
  },
  {
    "ticker": "WPM",
    "company": "Wheaton Precious Metals Corp.",
    "date": "2026-07-12",
    "version": "v1",
    "sector": "Materials / Precious Metals Streaming & Royalty",
    "price": 110.05,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 99.2,
    "esgAdjFV": 97,
    "targetBull": 122,
    "targetBase": 100,
    "stopLoss": 71,
    "convictionEmma": 6.5,
    "convictionQuinn": 6.5,
    "convictionBear": 6,
    "convictionAvg": 6.3,
    "mosPct": -9.9,
    "pwEV": 107.32,
    "beta": 1.19,
    "sharpe1Y": -0.17,
    "maxDrawdown": -0.336,
    "moat": "Wide",
    "esgRating": "Medium-High",
    "esgScore": 6.6,
    "macroRegime": "RISK-ON",
    "sp500Reference": 7575.39,
    "bucket": "Value",
    "morganQA": "PASS",
    "revenueGrowthYoY": 80.17,
    "keyThesis": "Precious-metals streaming (จ่ายทอง $479/oz, เงิน $6.58/oz ขายตลาด $4,120/$60.43 = margin 85.8%), debt-free, Wide Moat, ESG AAA — แต่ที่ราคา $110.05 ไม่มี margin of safety บน normalized metal prices (Blended FV $99.20, MOS -9.9%) และ Conviction 6.3 < Value gate 7.0. Return ที่ผ่านมาคือ commodity beta ไม่ใช่ genuine alpha.",
    "topRisk": "Gold/silver mean-reversion จาก record levels (Fed hawkish, real rates สูง) → Bear P-W EV $90 (-18.2%), extreme bear FV $42-65 (-41% ถึง -62%). Salobo (Vale) ~38-40% NAV single-asset/single-counterparty concentration — ไม่มี operating control.",
    "entryZone": "$85-92 (blend Emma $85-92 / Quinn $88-95 / Bear $82-88)",
    "positionSize": "5% (tail-hedge diversifier, เมื่อ entry zone มาถึง — ยังไม่ deploy, Conviction gate fail)",
    "bullFlipTriggers": [
      "ราคา ≤ $88 (เข้า entry zone — MOS กลับ +13% ขึ้นไป, Kelly กลับบวก)",
      "Gold ยืน ≥ $3,800 ต่อเนื่อง 2 ไตรมาส + central-bank buying confirm",
      "Salobo NAV concentration ลดต่ำกว่า 30% (deal ใหม่ diversify)",
      "Q2 earnings (Aug 6) GEO production beat guidance 860-940k",
      "Forward Sharpe กลับ > +0.30 (เกิดเมื่อราคา ≤ $92-95)"
    ],
    "bearFlipTriggers": [
      "Gold < $3,000 (base case พังลงมาที่ true mid-cycle)",
      "Salobo/Vale operational disruption (tailings, nationalization, ปิดเหมือง)",
      "Q2 GEO volume miss guidance",
      "DXY > 105 + real 10Y > 2.5% (Fed hawkish ยืนยัน)",
      "$4.3B deal economics เปิดเผยว่า priced บน gold ≥$4,000 assumption"
    ],
    "thesisInvalidation": "Gold ≤ $2,500 นาน 2 ไตรมาส → structural-repricing thesis ตาย, FV → $60-65, re-analysis required. หรือ Salobo disruption + gold reversion พร้อมกัน (compound) → FV → $42-50, moat durability argument พัง",
    "reportFile": "../reports/WPM_2026-07-12.md",
    "businessSummary": {
      "oneLiner": "Wheaton จ่ายเงินล่วงหน้าให้เหมืองแลกสิทธิ์ซื้อทอง/เงินในราคาคงที่ต่ำมากตลอดอายุเหมือง แล้วขายที่ราคาตลาด — margin 85%+",
      "analogy": "เหมือนเจ้าของตึกที่ปล่อยเช่าล็อกราคาถูกไว้ 20 ปี แต่ค่าเช่าตลาดพุ่งขึ้นเรื่อยๆ ส่วนต่างเข้ากระเป๋าเต็มๆ โดยไม่ต้องซ่อมตึกเอง",
      "moneyFlow": [
        "WPM จ่ายเงินก้อนล่วงหน้าให้บริษัทเหมือง แลกสิทธิ์ซื้อโลหะส่วนหนึ่งตลอดอายุเหมือง",
        "ได้ทองที่ $479/oz และเงินที่ $6.58/oz (fixed) ในขณะที่ราคาตลาด $4,120/$60",
        "ขายที่ราคาตลาด → margin ~88-89% ต่อออนซ์ ไม่มีต้นทุน opex/capex ของเหมือง",
        "ราคาโลหะขึ้น = กำไรขยายเต็ม เพราะต้นทุนคงที่ ไม่ขึ้นตาม (inflation-protected leverage)"
      ],
      "whyDifferent": "Cost advantage ถาวร (locked fixed cost ต่อ oz) + contract portfolio 20+ life-of-mine deals ที่ irreplaceable + scale ใหญ่สุด = preferred financier; miner ทั่วไปแบก cost inflation แต่ WPM ไม่แบก",
      "simpleRisk": "กำไรผูกกับราคาทอง/เงินล้วนๆ ซึ่งตอนนี้ทำ record high — ถ้าราคาโลหะ correct มูลค่าหุ้นลงตาม"
    },
    "thesisBullets": [
      {
        "title": "Wide Moat — Cost Advantage ถาวร",
        "why": "ซื้อทอง $479/oz ขาย $4,120 = margin 85.8%; ไม่มีเหมืองไหนสู้ได้เพราะแบก opex/capex/inflation แทน WPM"
      },
      {
        "title": "Debt-Free + ESG AAA",
        "why": "Net cash +$2.16B, MSCI AAA, Sustainalytics top-rated — quality สูงสุดกลุ่ม Materials"
      },
      {
        "title": "แต่ MOS ติดลบบน normalized prices",
        "why": "ราคา $110 price-in metal ค่อนไป spot/peak; base FV $100 = MOS -9.1% (ACGL peak-cycle illusion)"
      },
      {
        "title": "Salobo 40% NAV concentration",
        "why": "single-asset/single-counterparty (Vale) dependence สูง บั่นทอน diversification thesis"
      },
      {
        "title": "Cheapest EV/EBITDA + highest ROE ในกลุ่ม",
        "why": "premium quality/discount multiple แต่ทั้งกลุ่มแพงบน absolute (peak metal) — relative-cheap != absolute-cheap"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 6,
      "g": 7,
      "overall": 6.6
    },
    "customerConcentration": {
      "salobo": "~38-40% of NAV (single asset, Vale-operated) — well above 20% SEC-flag threshold",
      "antamina": "material silver stream (+70k GEO 2026, Glencore/BHP/Teck JV)",
      "penasquito": "key silver (Newmont)",
      "note": "Exact per-counterparty revenue % DATA NOT AVAILABLE (verified)"
    },
    "geographyRevenue": {
      "brazil": "~38-40% NAV proxy (Salobo, largest)",
      "peru": "material (Antamina + Constancia) — exact % N/A",
      "mexico": "material (Peñasquito) — exact % N/A",
      "canada": "ramping (Blackwater/Goose/Hemlo) — exact % N/A",
      "china": 0
    },
    "revenueSegments": [
      {
        "label": "Gold streams",
        "value": 51
      },
      {
        "label": "Silver streams",
        "value": 47
      },
      {
        "label": "Palladium/Cobalt",
        "value": 2
      }
    ],
    "competitorData": [
      {
        "ticker": "WPM",
        "company": "Wheaton Precious Metals",
        "revenueGrowth": 80.17,
        "operatingMargin": 71.59,
        "marketCap": 50070
      },
      {
        "ticker": "FNV",
        "company": "Franco-Nevada",
        "revenueGrowth": 0,
        "operatingMargin": 0,
        "marketCap": 39810
      },
      {
        "ticker": "RGLD",
        "company": "Royal Gold",
        "revenueGrowth": 0,
        "operatingMargin": 0,
        "marketCap": 16700
      }
    ]
  },
  {
    "ticker": "CRCL",
    "company": "Circle Internet Group, Inc.",
    "date": "2026-08-28",
    "version": "v1 (Morgan QA CONDITIONAL PASS)",
    "sector": "Stablecoin / Crypto-Fintech Infrastructure",
    "price": 92.26,
    "recommendation": "AVOID",
    "blendedFV": 26,
    "esgAdjFV": 23.7,
    "targetBull": 48,
    "targetBase": 26,
    "stopLoss": null,
    "convictionEmma": 7,
    "convictionQuinn": 4,
    "convictionBear": 6,
    "convictionAvg": 5.67,
    "mosPct": -71.8,
    "pwEV": 32,
    "pwEvBear": 24,
    "beta": 1.9,
    "sharpe1Y": 0.3,
    "forwardSharpe": null,
    "maxDrawdown": -0.69,
    "kelly": "0% — ไม่มี position size ที่ mathematically-optimal (P-W EV ต่ำกว่าราคา 65-74% ทุก analyst; permanent capital impairment prob ~55-65% ถ้าเข้าที่ $92)",
    "moat": "Narrow (eroding) — network moat บน USDC transaction-standard (~70% volume share) มีจริง ~5-10 ปี แต่ ~95% ของ revenue อยู่บน reserve-income layer ที่ไม่มี moat เลย (exogenous to Fed rate + ถูก compete away). Distribution moat: ไม่แข็ง (Circle เช่า distribution จาก Coinbase ที่หนุน Open USD คู่แข่ง)",
    "esgRating": "Medium-High",
    "esgScore": 5.6,
    "macroRegime": "RISK-ON",
    "morganQA": "CONDITIONAL PASS (0 HIGH, 3 MEDIUM, 3 LOW, Data Quality 7.6/10) — Leo แก้ Issue #2 (ESG structured data -> reconciled 5.6, e7/s5.5/g4.5) ก่อน embed; Issues #1/#3/#4/#5/#6 Charlie แก้ใน report แล้ว. Reject type: FORMAT-dominant + partial SANITY_FAIL (WACC guardrail) + minor SOURCE_MISSING (Street PT)",
    "sp500Reference": 7730.99,
    "bucket": "Growth",
    "revenueGrowthYoY": 37.19,
    "entryZone": "$24-34 (re-entry watch) — เฉพาะเมื่อ Bull-Flip trigger ยิง (circulation inflection + Arc traction); ideally <= $28",
    "positionSize": "0% — ไม่ผ่าน Conviction Gate (>=6.5 Growth) และ Growth MOS Gate (FAIL 0/2: Reverse DCF implied 35% >> 1.2x consensus; Fwd P/E ~70x = +52% premium peer median)",
    "keyThesis": "CRCL ออก USDC (stablecoin #2 ของโลก) แต่ ~95% ของรายได้คือดอกเบี้ยบน ~$73B reserve float ซึ่งเป็น function ของ Fed rate ที่กำลังลด ในช่วงที่ USDC circulation หด QoQ — priced for perfection at the peak of the rate cycle (MU analog 2026-08-27). ราคา $92.26 สูงกว่า Blended FV $26 ถึง 3.5 เท่า และสูงกว่า bull case ($48) เกือบ 2 เท่า, Growth MOS Gate FAIL 0/2, Conviction 5.67 < 6.5 gate",
    "topRisk": "Peak rate-cycle earnings — Reserve Return Rate -66bps YoY แล้ว + Fed cuts priced 12M fwd ทำให้ reserve income YoY อาจติดลบ ขณะที่ตลาด capitalize peak economics ที่ Fwd P/E ~70x -> multiple compression ไป 20-30x = -50% ถึง -65% โดยไม่ต้องมี earnings miss. ซ้อนด้วย distribution disintermediation จาก Open USD consortium (Coinbase co-founded, 140+ partners)",
    "reportFile": "../reports/CRCL_2026-08-28.md",
    "businessSummary": {
      "oneLiner": "Circle ออก USDC (stablecoin ผูกดอลลาร์ 1:1) แล้วเก็บ ~$73B เงินสำรองไปลงทุนใน T-bills กินดอกเบี้ย — 95% ของรายได้คือ float income",
      "analogy": "เหมือนธนาคารที่รับฝากเงิน $73B โดยไม่จ่ายดอกเบี้ยผู้ฝากเลย เอาไปซื้อพันธบัตรรัฐบาลกินส่วนต่าง แต่ต้องจ่ายค่านายหน้าก้อนใหญ่ให้ Coinbase ที่พาลูกค้ามาฝาก",
      "moneyFlow": [
        "ลูกค้าเอาดอลลาร์จริงมาแลก USDC — Circle เก็บดอลลาร์ไว้เป็นเงินสำรอง (~$73B)",
        "Circle เอาเงินสำรองไปซื้อ T-bills ระยะสั้น + ฝากธนาคาร กินดอกเบี้ย (~3.5% ต่อปี) = reserve income",
        "จ่ายส่วนแบ่งดอกเบี้ยก้อนใหญ่ (>50%) ให้ Coinbase + พันธมิตรจัดจำหน่าย -> เหลือเป็น RLDC (~42% ของ revenue)",
        "หัก opex (~$580M/ปี) -> Adj EBITDA -> กำไร; ผู้ถือ USDC ไม่ได้ดอกเบี้ยเลย"
      ],
      "whyDifferent": "USDC เป็น onchain settlement standard (transaction volume #1 ~70%) — ฝังลึกใน DeFi ยาก displace. แต่นี่เป็น product/network moat เท่านั้น ไม่ได้แปลงเป็น pricing power บน reserve economics ซึ่งเป็น commodity และขึ้นกับ Fed rate ล้วนๆ",
      "simpleRisk": "Fed ลดดอกเบี้ย = รายได้ Circle ลดทันที โดยผู้บริหารทำอะไรไม่ได้ — และ USDC หมุนเวียนกำลังลดลง"
    },
    "thesisBullets": [
      {
        "title": "ราคา price-in ความสมบูรณ์แบบ",
        "why": "DCF MOS -75%, Growth MOS fail ทั้ง 2 วิธี, ราคาปัจจุบันสูงกว่า bull case ($48) เกือบ 2 เท่า — ต้องการ circ +30%/yr + ไม่มี rate compression + WACC 9% พร้อมกัน"
      },
      {
        "title": "95% รายได้ผูก Fed rate ขาลง",
        "why": "Reserve Return Rate -66bps YoY แล้ว, Fed cuts priced 12M fwd — reserve income Q2 โตแค่ +5% ทั้งที่ circulation +25%. Management execution ชดเชยไม่ได้"
      },
      {
        "title": "Distribution moat อ่อน + ถูกโจมตี",
        "why": "Coinbase (partner หลัก) หนุน Open USD consortium (คู่แข่ง); Circle เก็บ economics ตัวเอง <50%; stablecoin tech = commodity หลัง GENIUS Act"
      },
      {
        "title": "Multiple compression risk รุนแรง",
        "why": "Fwd P/E ~70x = +52% premium vs peer median 46x บน revenue โต +7% forward + ROE ต่ำกว่า peer 45% — re-rate ไป 20-30x = -50% ถึง -65%"
      },
      {
        "title": "Q2 +7% คือ base case ใหม่ ไม่ใช่ TTM +37%",
        "why": "Consensus FY27 +23.5% ถูก Mizuho challenge ว่าสูงไป 25-30%; USDC circulation ลด QoQ + company guide ลดต่อถึงสิ้นปี"
      }
    ],
    "esgBreakdown": {
      "e": 7,
      "s": 5.5,
      "g": 4.5,
      "overall": 5.6
    },
    "customerConcentration": {
      "coinbase": "~>20% ของ economic value ถูก extract (distribution cost ~$900M+ FY2025, กด gross margin เหลือ 8.67%) + structural conflict (Coinbase หนุน Open USD คู่แข่ง)",
      "note": "Revenue-side customer concentration กระจาย (reserve income = T-bill interest ผ่าน BlackRock ไม่ใช่จาก customer) — ประเด็นคือ distribution-partner concentration"
    },
    "geographyRevenue": {
      "note": "N/A — Circle ไม่ disclose revenue by geography. Reserve income = ดอกเบี้ยบน US Treasury instruments (ถือใน US ผ่าน BlackRock/BNY)",
      "chinaExposure": "~0 direct",
      "usdcUsage": "Global — เด่นใน emerging markets (dollar access, remittance, DeFi)"
    },
    "unitEconomics": {
      "ruleOf40": "~33% (fwd rev +7% + reported FCF margin 26%) — FAIL",
      "nrr": "N/A — bearer instrument ไม่มี disclosure",
      "ltvCac": "N/A — not subscription-based",
      "sbcPctRevenue": "7.7% TTM / 20%+ FY2025",
      "note": "SaaS framework บางส่วน N/A — float unit economics: gross reserve yield ~3.5% (declining), RLDC margin 41.7-43.7%, economics ~100% exogenous to Fed rate"
    },
    "revenueSegments": [
      {
        "label": "Reserve income (float ดอกเบี้ยบน USDC reserves)",
        "value": 95
      },
      {
        "label": "Other (API fees / RWA / ARC token presale)",
        "value": 5
      }
    ],
    "competitorData": [
      {
        "ticker": "CRCL",
        "company": "Circle Internet Group (subject)",
        "revenueGrowth": 37.19,
        "operatingMargin": 7.42,
        "marketCap": 23400
      },
      {
        "ticker": "COIN",
        "company": "Coinbase Global",
        "revenueGrowth": -9.24,
        "operatingMargin": 7.38,
        "marketCap": 49250,
        "strengths": "คุม distribution + end-user; ได้ส่วนแบ่ง reserve income จาก Circle โดยตรง (asymmetric); รายได้หลากหลาย",
        "weaknesses": "Revenue -9.2% TTM; ขาดทุน TTM (ROE -7.9%); earnings ผันผวนตาม crypto cycle",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "PYPL",
        "company": "PayPal Holdings",
        "revenueGrowth": 5.69,
        "operatingMargin": 17.61,
        "marketCap": 46350,
        "strengths": "Distribution network 400M+ users / 70 ตลาด; PYUSD ฝังใน checkout; profitable จริง (ROE 24.5%); valuation ถูก (Fwd P/E 11x)",
        "weaknesses": "PYUSD supply ยังเล็กมาก; onchain/DeFi traction ต่ำ; ยังไม่ prioritize stablecoin เป็น core",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "HOOD",
        "company": "Robinhood Markets",
        "revenueGrowth": 38.27,
        "operatingMargin": 46.03,
        "marketCap": 98430,
        "strengths": "Rev +38% TTM, op margin 46%, ROE 23.6%; crypto + brokerage flywheel",
        "weaknesses": "ไม่ออก stablecoin เอง (สมาชิก consortium อื่น); business = trading-driven",
        "threatLevel": "LOW"
      },
      {
        "ticker": "USDT",
        "company": "Tether (private)",
        "revenueGrowth": null,
        "operatingMargin": null,
        "marketCap": null,
        "strengths": "Supply share ~59% (~$185B, 2.5x USDC); กำไรต่อหน่วยสูงมาก (ไม่มี Coinbase-style split); brand = the dollar ในตลาดเกิดใหม่",
        "weaknesses": "Reserve transparency ต่ำกว่า (ไม่มี full audit); US regulatory risk สูง",
        "threatLevel": "HIGH"
      },
      {
        "ticker": "OPENUSD",
        "company": "Open USD consortium (140+ บริษัท)",
        "revenueGrowth": null,
        "operatingMargin": null,
        "marketCap": null,
        "strengths": "Distribution reach รวมกันเหนือทุกคน (Visa/MC/Stripe/Coinbase/Shopify/BlackRock); แบ่ง reserve income ให้พันธมิตรมากกว่า Circle",
        "weaknesses": "ยังใหม่มาก, supply ยังไม่มีนัย; governance-by-committee ช้า; ยังไม่พิสูจน์ economics",
        "threatLevel": "HIGH"
      }
    ],
    "bullFlipTriggers": [
      "ราคา <= $34 โดย thesis ไม่แย่ลง (MOS กลับมา > 15-20% vs ESG-adj FV; ideally <= $28)",
      "USDC circulation กลับมาโต QoQ 2 ไตรมาสติด + supply share ทะลุ 26-27%",
      "Arc Mainnet post-launch: non-reserve revenue run-rate > $400M annualized ภายใน 12 เดือน",
      "Fed หยุด cut cycle — dot plot terminal >= 3.25% -> reserve yield floor สูงขึ้น",
      "Circle ได้ distribution deal ใหม่ ที่เก็บ > 60-65% ของ reserve income (ดีกว่า Coinbase)"
    ],
    "bearFlipTriggers": [
      "USDC circulation < $65B (จาก $73.3B) ก่อนสิ้นปี 2026",
      "Reserve income YoY ติดลบ ในไตรมาสใดไตรมาสหนึ่ง",
      "Open USD consortium supply > $15-20B ภายใน 12 เดือน",
      "CLARITY Act ผ่าน โดยจำกัด yield economics ของ issuer",
      "Coinbase ประกาศ default stablecoin เป็นตัวอื่น / ขึ้น revenue-share demand",
      "Fwd P/E > 55x ขณะ consensus revenue ปรับลง > 15%"
    ],
    "thesisInvalidation": "Non-reserve revenue > 30% ของ total -> business model เปลี่ยนจาก rate play เป็น infrastructure platform -> re-value ทั้งหมด | Fed pivot กลับไปขึ้นดอกเบี้ย -> reserve income model กลับมา tailwind | M&A — Circle ถูกซื้อ / ซื้อ distribution partner"
  },
  {
    "ticker": "FSLR",
    "company": "First Solar, Inc.",
    "date": "2026-09-03",
    "version": "v1 (Morgan QA PASS)",
    "sector": "Energy — Solar Module Manufacturing (Renewable Energy Equipment)",
    "price": 202.6,
    "recommendation": "HOLD",
    "blendedFV": 155.29,
    "esgAdjFV": null,
    "targetBull": 248.43,
    "targetBase": 151.09,
    "stopLoss": 104,
    "convictionEmma": 6,
    "convictionQuinn": 4,
    "convictionBear": 7,
    "convictionAvg": 5.67,
    "mosPct": -23.35,
    "pwEV": 161.66,
    "pwEvBear": 145.5,
    "beta": 1.75,
    "sharpe1Y": 0.45,
    "forwardSharpe": null,
    "maxDrawdown": -0.4298,
    "kelly": null,
    "moat": "Wide — policy-dependent (CdTe technology proprietary + tariff/AD-CVD wall + Section 45X credit; core Section 301/122 tariff mechanism under active litigation at US Court of International Trade, 25-state suit filed Aug 2026, on the same legal basis IEEPA tariffs were struck down by Supreme Court Feb 2026)",
    "esgRating": "Medium Risk",
    "esgScore": 6.8,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "morganQA": "PASS (Data Quality Score 8.5/10, 0 HIGH issues, 2 MEDIUM issues — both resolved before embed: ESG structured data reconciled to {e:8, s:5.5, g:7, overall:6.8} per Bear challenge; WACC Bear-scenario 14.5% justified by Beta 1.75, conservative direction confirmed non-blocking)",
    "sp500Reference": 7667.35,
    "bucket": "Value",
    "revenueGrowthYoY": 23.8,
    "entryZone": "$125–135 (mid $130) — target zone for MOS ≥15%",
    "positionSize": "0% — ไม่ผ่าน Value-bucket gates: MOS -23.35% (<< 15% required), Conviction 5.67 (< 6.0 required) — double-blocked also by Regime TRANSITIONAL-CAUTIOUS (Force Deploy suspended)",
    "keyThesis": "First Solar เป็นผู้ผลิตแผงโซลาร์ thin-film (CdTe) รายเดียวในกลุ่มที่ profitable จริง ได้ moat จาก tariff/AD-CVD + Section 45X credit แต่ (1) ราคาแพงเกินไปเทียบ DCF ทุก scenario ยกเว้น Bull, (2) Bear พบ active litigation risk ใหม่ต่อ core tariff moat (Section 301/122 ที่ CIT, 25-state suit), (3) backlog หดตัว 2 ไตรมาสติดจาก customer delay เนื่องจาก tariff policy uncertainty",
    "topRisk": "Active litigation risk ต่อ core tariff moat (Section 301/122, 25-state CIT suit ยื่น ส.ค. 2026) บนกลไกเดียวกับที่ศาลฎีกาเคยตีตก IEEPA tariffs มาแล้ว (ก.พ. 2026) — ถ้าแพ้คดี + backlog หดต่อ FV เหลือแค่ ~$88 (Bear case, downside -57% จากราคาปัจจุบัน)",
    "reportFile": "../reports/FSLR_2026-09-03.md",
    "businessSummary": {
      "oneLiner": "First Solar ผลิตแผงโซลาร์เซลล์ชนิด thin-film (Cadmium Telluride) สำหรับโครงการโซลาร์ระดับ utility-scale ในสหรัฐฯ เป็นหลัก โดยได้รับการปกป้องจากภาษีนำเข้าและเครดิตภาษีการผลิตในประเทศ",
      "analogy": "เหมือนโรงงานผลิตอิฐพิเศษที่รัฐบาลสร้างกำแพงภาษีกันไม่ให้อิฐจากต่างประเทศเข้ามาแข่ง แถมยังให้เงินอุดหนุนทุกก้อนที่ผลิตในประเทศ — ทำให้เป็นผู้เล่นแทบจะรายเดียวที่ยังทำกำไรได้ในตลาดที่คู่แข่งเจ๊งกันเป็นแถว",
      "moneyFlow": [
        "ลูกค้า (utility developers เช่น NextEra, Silicon Ranch) เซ็นสัญญาซื้อแผงโซลาร์ล่วงหน้าหลายปี (backlog 45.1GW ถึงปี 2030)",
        "FSLR ผลิตแผง CdTe thin-film ในโรงงานสหรัฐฯ/อินเดีย แล้วส่งมอบตามสัญญา",
        "รายได้จากการขายแผง + ได้เครดิตภาษีการผลิตในประเทศ (Section 45X) ช่วยหนุน margin",
        "กำไรถูกนำไปลงทุนขยายกำลังผลิตต่อ (capex-heavy) และสะสมเป็น net cash"
      ],
      "whyDifferent": "เทคโนโลยี CdTe ที่ไม่พึ่ง polysilicon + กำแพงภาษี tariff/AD-CVD 50%+ กันคู่แข่งจีนออกจากตลาดสหรัฐฯ เกือบสมบูรณ์ + เครดิตภาษี 45X ที่คู่แข่งจีนไม่มีสิทธิ์รับ ทำให้ FSLR เป็นผู้ผลิตกำไรได้ในตลาดที่คู่แข่ง 4 ใน 5 รายขาดทุนรวมกว่า 1.5 พันล้านดอลลาร์ใน 1H2025",
      "simpleRisk": "Backlog เริ่มหดตัว (50.1GW→47.9GW→45.1GW ใน 2 ไตรมาส) เพราะ book-to-bill ต่ำกว่า 1 และนโยบายรัฐ (IRA/ITC/tariff) ที่เป็นทั้ง moat และความเสี่ยง อาจเปลี่ยนได้ถ้ารัฐบาลเปลี่ยน"
    },
    "thesisBullets": [
      {
        "title": "Policy Moat แข็งแกร่งเป็นประวัติการณ์",
        "why": "Tariff 50% + AD/CVD สูงถึง 271-3,404% บน Vietnam/Cambodia/Malaysia/Thailand + FEOC restrictions ปิดกั้นคู่แข่งจีนจากตลาดสหรัฐฯ เกือบสมบูรณ์ ในขณะที่ Section 45X credit หนุน margin เฉพาะ FSLR"
      },
      {
        "title": "งบดุลแข็งแกร่งที่สุดในกลุ่ม",
        "why": "Net cash $1.49B, Debt/Equity 0.019x, เป็นผู้ผลิตแผงโซลาร์รายเดียวในกลุ่มที่ profitable อย่างมีนัยสำคัญ ขณะที่คู่แข่งจีน 4 ใน 5 รายขาดทุนรวม $1.54B ใน 1H2025"
      },
      {
        "title": "แต่ DCF ไม่รองรับราคาปัจจุบัน",
        "why": "Base case DCF (NOPAT-based FCFF) ให้ Fair Value ~$147 เทียบราคาตลาด $202.60 = MOS ติดลบ ~-27.5% แม้ P/E ต่ำเพียง 12.3x เพราะ beta สูง (1.75) ดันต้นทุนทุนขึ้นสูง (WACC ~13.5%)"
      },
      {
        "title": "Backlog หดตัว 2 ไตรมาสติด — สัญญาณเตือน",
        "why": "Backlog ลดจาก 50.1GW (YE2025) → 47.9GW (Q1'26) → 45.1GW (Q2'26) เพราะ book-to-bill <1 (ขาย 7.6GW แต่จองใหม่แค่ 2.8GW ใน Q2) — management บอกเป็น 'disciplined contracting' แต่ต้องติดตามว่าเป็น trend จริงหรือ one-off"
      },
      {
        "title": "Revenue guidance FY2026 บ่งชี้หดตัว YoY",
        "why": "Guidance $4.9-5.2B (midpoint $5.05B) ต่ำกว่า FY2025 actual $5.219B ประมาณ -3.2% — สวนทางกับ headline TTM growth +23.8% ที่เป็นเพียง lagging indicator"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 5.5,
      "g": 7,
      "overall": 6.8
    },
    "customerConcentration": {
      "siliconRanch": "≥10% (SEC 10-K threshold, exact % not disclosed)",
      "nextEraEnergy": "≥10% (SEC 10-K threshold, exact % not disclosed)",
      "top2Combined": "≥20% (flagged per house rule)"
    },
    "geographyRevenue": {
      "unitedStates": "96% (FY2025 net sales)",
      "internationalOther": "4% (India + other, not broken out)",
      "china": "~0% direct revenue exposure — risk is inverse (US domestic policy dependency, not China exposure)"
    },
    "unitEconomics": null,
    "revenueSegments": [
      {
        "label": "United States",
        "value": 96
      },
      {
        "label": "International (India + Other)",
        "value": 4
      }
    ],
    "competitorData": [
      {
        "ticker": "FSLR",
        "company": "First Solar (subject)",
        "revenueGrowth": 23.8,
        "operatingMargin": 33.66,
        "marketCap": 21770
      },
      {
        "ticker": "JKS",
        "company": "JinkoSolar",
        "revenueGrowth": -31,
        "operatingMargin": null,
        "marketCap": null,
        "strengths": "Global scale ผู้นำ shipment (~15% global market share), cost structure แข่งขันได้ในตลาดที่ไม่มี tariff barrier",
        "weaknesses": "ขาดทุนหนัก (ROIC -16.63%), revenue -31% YoY, ไม่มีสิทธิ์เข้าถึงตลาดสหรัฐฯ utility-scale เพราะ tariff/AD-CVD wall",
        "threatLevel": "LOW"
      },
      {
        "ticker": "CSIQ",
        "company": "Canadian Solar",
        "revenueGrowth": -29,
        "operatingMargin": null,
        "marketCap": null,
        "strengths": "Diversified geography, มี downstream project development business เสริม",
        "weaknesses": "Margin บีบแรง (Gross Margin 29.8%→13.9% YoY หลัง one-time tariff refund หมดอายุ), revenue -29% YoY Q2'26, ยังไม่ profitable จนถึง FY2027 (consensus)",
        "threatLevel": "LOW"
      },
      {
        "ticker": "ENPH",
        "company": "Enphase Energy",
        "revenueGrowth": null,
        "operatingMargin": null,
        "marketCap": null,
        "strengths": "Brand แข็งแกร่งใน residential solar/storage inverter, high-margin (43.9% non-GAAP gross margin), premium valuation (P/E 55.76x)",
        "weaknesses": "ธุรกิจกระจุกใน residential segment ที่โดน ITC/PTC phase-down กระทบโดยตรงมากกว่า utility-scale, revenue Q2'26 ต่ำกว่า Q2'25",
        "threatLevel": "LOW (คนละ segment — inverter ไม่ใช่ module)"
      }
    ],
    "bullFlipTriggers": [
      "Book-to-bill ≥1.0x เป็นเวลา 2 ไตรมาสติดต่อกัน",
      "Section 301/122 litigation (25-state CIT suit) จบด้วยผลชนะรัฐบาล หรือ Congress codify tariff mechanism เป็นกฎหมาย",
      "ราคาปรับลงมาที่ Entry Zone $125-135 (MOS ≥15% บน Blended FV basis) โดยไม่มี fundamental deterioration เพิ่ม",
      "Gross margin ยืน ≥50% ต่ออีก 2 ไตรมาส แม้ไม่นับ one-time tariff refund catch-up",
      "FY2027 guidance แสดง revenue growth YoY บวก ≥5%"
    ],
    "bearFlipTriggers": [
      "Book-to-bill <0.7x ต่ออีก 2 ไตรมาส",
      "ศาล (CIT หรือชั้นอุทธรณ์) ตีตก Section 301/122 tariff mechanism ตาม IEEPA precedent",
      "45X credit eligibility ถูกจำกัดผ่าน FEOC/PFE guidance ใหม่",
      "Gross margin หลุดต่ำกว่า 40% โดยไม่มีคำอธิบาย one-time",
      "พบ forced-labor/supply-chain labor violation ใหม่ (recurrence)"
    ],
    "thesisInvalidation": "ถ้า Section 301/122 tariff regime ถูกศาลตีตกหรือลดทอนอย่างมีนัยสำคัญ และ FSLR ไม่สามารถปรับ cost structure/pricing ให้ยัง profitable ได้โดยไม่พึ่ง policy support ภายใน 2-3 ไตรมาส → thesis \"wide-moat policy-protected profitability\" ผิดทั้งหมด ต้อง full re-analysis ด้วย margin assumption ใกล้เคียง Chinese peers (~15-20% gross margin) ซึ่งจะให้ FV ต่ำกว่า Bear-case floor ปัจจุบัน ($88) มาก"
  },
  {
    "ticker": "LVS",
    "company": "Las Vegas Sands Corp.",
    "date": "2026-09-20",
    "version": "v1",
    "sector": "Gaming/Leisure/Travel (Casino & Integrated Resorts)",
    "bucket": "Value",
    "price": 39.98,
    "recommendation": "WATCH",
    "blendedFV": 47.58,
    "mosPct": 16,
    "conviction": 6.33,
    "convictionEmma": 7,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 6.33,
    "targetBull": 54.55,
    "targetBase": 47.58,
    "stopLoss": 31.6,
    "pwEV": 47.17,
    "beta": 0.82,
    "sharpe1Y": 0.137,
    "maxDrawdown": -0.432,
    "moat": "Narrow-Wide",
    "esgRating": "Medium",
    "esgScore": 5,
    "macroRegime": "TRANSITIONAL-CAUTIOUS",
    "sp500Reference": 7650.5,
    "sp500ReferenceNote": "7,650.50 (2026-09-18 close — Yahoo Finance + TheStreet ✅ 2 sources cross-check per Single Source of Truth Rule; verified by Atlas 2026-09-20)",
    "revenueGrowthYoY": 18.1,
    "revenueGrowthNote": "Revenue TTM +18.1% YoY — เร็วสุดใน peer group (MGM +3.2% / WYNN +6.4% / MLCO +6.0%) แต่ยังจัดเป็น Value bucket (DCF/FCFF-based, mature FCF-positive business) ไม่ใช่ Growth bucket ตาม CLAUDE.md",
    "entryZone": "$38.00–$41.00 (mid $39.50) — future watch only, ไม่ deploy ที่ราคาปัจจุบัน",
    "positionSize": "0% ตอนนี้ (Conviction 6.33 < 7.0 gate + Regime TC suspends Force Deploy) — ถ้า gate ผ่านในอนาคต: 3-5% pre-multiplier × 0.75x TC ≈ 2.25-3.75%",
    "keyThesis": "LVS เทรดที่ discount ~20% เทียบ peer median ทั้ง P/E และ EV/EBITDA ทั้งที่ growth (+18.1%)/margin (23.3%)/ROIC (19.8%) สูงสุดในกลุ่ม — Wide-ish regulatory-scarcity moat (Macau 6-concession cap ถึง 2033, Singapore duopoly) แต่ MOS หัวข่าว 16.0% พึ่งพาสมมติฐานเดียว (EV/EBITDA multiple re-rate 8.21x→9.0x ที่ไม่มี catalyst ยืนยัน) — ถ้าไม่ re-rate MOS จริงเหลือ ~1.75%. Conviction เฉลี่ย 6.33/10 ไม่ถึงเกณฑ์ Value bucket gate (≥7.0) และ Regime TRANSITIONAL-CAUTIOUS ห้าม open new positions — WATCH ไม่ BUY, เก็บเข้า buy_list รอ Q3 earnings (21 ต.ค. 2026) เป็นตัวยืนยัน",
    "topRisk": "Multiple re-rating dependency (MOS ทั้งหมดพึ่งพา 8.21x→9.0x assumption ที่ไม่มี hard catalyst) | 100% geography concentration ใน Macau+Singapore, 74.8% China-linked visitor | China outbound-investment rules (ก.ค. 2026) ที่ CLSA เตือนว่าเป็น persistent sentiment risk | MBS $8B expansion มีประวัติ overrun +142% และเลื่อนมาแล้ว 1 ครั้ง (2029→2031)",
    "reportFile": "../reports/LVS_2026-09-20.md",
    "businessSummary": {
      "oneLiner": "Las Vegas Sands เป็นเจ้าของและผู้ดำเนินการ integrated resort ขนาดใหญ่ที่สุดในมาเก๊าและสิงคโปร์ ทำเงินจาก casino gaming, โรงแรม, MICE/convention, retail และ F&B",
      "analogy": "เหมือนเป็นเจ้าของ 'เมืองในเมือง' สำหรับนักท่องเที่ยว — คาสิโน + โรงแรมหรู + ห้างสรรพสินค้า + ศูนย์ประชุมรวมอยู่ในที่เดียว ดึงคนมาใช้จ่ายทุกอย่างในที่เดียวกัน",
      "moneyFlow": [
        "นักท่องเที่ยว (ส่วนใหญ่จากจีนแผ่นดินใหญ่) เดินทางมามาเก๊า/สิงคโปร์",
        "ใช้จ่ายใน casino gaming (VIP rolling + mass market) เป็นรายได้หลัก",
        "บวกรายได้เสริมจากโรงแรม, retail mall, MICE/convention, F&B ที่ cross-sell กันในระบบนิเวศเดียว",
        "กำไรถูกจำกัดคู่แข่งด้วยใบอนุญาตที่รัฐบาลควบคุม (Macau 6 ราย, Singapore 2 ราย) ทำให้ margin สูงกว่าธุรกิจทั่วไป"
      ],
      "whyDifferent": "รัฐบาลมาเก๊าและสิงคโปร์จำกัดจำนวนใบอนุญาต casino ตามกฎหมาย (Macau 6 concessions ถึง 2033, Singapore duopoly 2 ราย) — คู่แข่งใหม่เข้าตลาดแทบเป็นไปไม่ได้ ต่างจาก moat แบบ brand/switching cost ทั่วไปที่ยังพอแข่งขันได้",
      "simpleRisk": "รายได้ 100% ผูกกับมาเก๊า+สิงคโปร์และนักท่องเที่ยวจีน — ถ้าจีนคุมเข้มการเดินทางออกนอกประเทศหรือกฎระเบียบมาเก๊าเปลี่ยน จะกระทบบริษัททั้งหมดโดยตรง ไม่มีตลาดอื่นมาช่วยกระจายความเสี่ยง"
    },
    "thesisBullets": [
      {
        "title": "Wide-ish Moat จาก Regulatory Scarcity",
        "why": "Macau concession ล็อกถึง 2033 + Singapore duopoly (2 ใบอนุญาตเท่านั้น) — government-controlled barrier ที่แข็งแกร่งกว่า brand moat ทั่วไป แต่ Bear challenge ให้เป็น Narrow-to-Wide เพราะ Macau เป็น 6-operator oligopoly ที่แข่งขัน amenity arms race ต่อเนื่อง"
      },
      {
        "title": "Valuation Mismatch ชัดเจน",
        "why": "เทรดที่ discount ~20% เทียบ P/E และ EV/EBITDA ของ peer median ทั้งที่ growth/margin/ROIC สูงสุดในกลุ่มทุกตัว"
      },
      {
        "title": "Beaten-down เพราะ Cyclical ไม่ใช่ Structural (แต่ Bear ตั้งคำถาม)",
        "why": "Macau VIP hold softness + World Cup 2026 ดึง visitation ชั่วคราว, market share ยังเพิ่มขึ้นต่อเนื่อง (24.5%→26.2%) — แต่ Bear ชี้ว่า 'temporary' narrative ยังไม่ verify อิสระ อาจเป็น credit-tightening structural ก็ได้"
      },
      {
        "title": "MOS 16.0% headline แต่ fragile",
        "why": "Blended FV $47.58 vs ราคา $39.98 — MOS ผ่านเกณฑ์ 15% แบบเฉียดฉิว แต่พึ่งพา multiple re-rating assumption เดียว (8.21x→9.0x); no-rerate scenario เหลือ MOS ~1.75% เท่านั้น"
      },
      {
        "title": "China/Geography Concentration เป็นความเสี่ยงหลัก",
        "why": "100% revenue จาก Macau+Singapore, 74.8% visitor mix เป็นจีนแผ่นดินใหญ่ — ไม่มี diversification buffer ถ้า China policy เปลี่ยน"
      }
    ],
    "bearRisks": [
      {
        "title": "Multiple re-rating คือ MOS ทั้งหมด",
        "why": "ที่ multiple ปัจจุบัน 8.21x MOS แท้จริงมีแค่ +3.0% — headline 16.0%/15.24% ทั้งหมดคือการ bet ว่าตลาด re-rate กลับ 9.0x ซึ่งไม่มี hard catalyst; UBS เองใช้ blended multiple ใกล้ราคาตลาดปัจจุบัน ไม่ใช่ 9.0x+"
      },
      {
        "title": "MBS $8B expansion มีประวัติ slip",
        "why": "Budget เดิม $3.3B (2019) → $8.0B ปัจจุบัน (+142% overrun) และเลื่อนมาแล้ว 1 ครั้ง (2029→2031) — Emma's terminal value assume clean landing 2031 ซึ่งขัดกับ track record ของ project เอง"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 5,
      "g": 4,
      "overall": 5
    },
    "esgBreakdownNote": "Medium Risk (Sustainalytics 20.7). ค่านี้คือค่าที่ปรับแล้วหลัง Bear challenge (Governance 5→4 จาก insider selling ~$174.5M ใน 90 วันต้นปี 2026 รวม former CEO 1.2M หุ้น; Overall 5.3→5.0) — Morgan QA caveat: ใช้ค่านี้ไม่ใช่ Emma's raw structured-data block (g:5, overall:5.3)",
    "customerConcentration": {
      "sandsChina": "~56.5% (Macau properties, Q2 2026)",
      "marinaBaySands": "~43.5% (Singapore, Q2 2026)",
      "top2Combined": "~100% (no US operations remaining — Las Vegas properties divested 2021-2022)"
    },
    "geographyRevenue": {
      "unitedStates": 0,
      "international": 100,
      "macau": 56.5,
      "singapore": 43.5,
      "chinaExposure": "74.8% ของ Macau visitor arrivals เป็น mainland China (Q1 2026)"
    },
    "revenueSegments": [
      {
        "label": "Macau (Sands China)",
        "value": 56.5
      },
      {
        "label": "Singapore (Marina Bay Sands)",
        "value": 43.5
      },
      {
        "label": "US/Other",
        "value": 0
      }
    ],
    "competitorData": [
      {
        "ticker": "LVS",
        "company": "Las Vegas Sands",
        "revenueGrowth": 18.1,
        "operatingMargin": 23.3,
        "marketCap": 25895
      },
      {
        "ticker": "MGM",
        "company": "MGM Resorts",
        "revenueGrowth": 3.2,
        "operatingMargin": 6.5,
        "marketCap": 9510
      },
      {
        "ticker": "WYNN",
        "company": "Wynn Resorts",
        "revenueGrowth": 6.4,
        "operatingMargin": 16,
        "marketCap": 8290
      },
      {
        "ticker": "MLCO",
        "company": "Melco Resorts",
        "revenueGrowth": 6,
        "operatingMargin": 13.4,
        "marketCap": 1760
      }
    ],
    "bullFlipTriggers": [
      "EV/EBITDA multiple re-rate จริงถึง ≥9.0x บน verified market data (ไม่ใช่แค่ consensus PT) ภายใน 1-2 ไตรมาส",
      "Q3 2026 earnings (21 ต.ค.) ยืนยัน VIP hold normalize กลับสู่ค่าเฉลี่ย + Macau market share รักษา ≥26%",
      "China ออกคำชี้แจง/carve-out ยืนยันว่ากฎ outbound-investment (ก.ค. 2026) ไม่กระทบ gaming-related travel spend",
      "MBS expansion ยืนยัน completion date 2031 ไม่มี budget revision เพิ่มเติมอีก ≥2 ไตรมาสติด"
    ],
    "bearFlipTriggers": [
      "Multiple ค้างที่ ≤8.21x ผ่าน Q1 2027 (อีก 2 ไตรมาส) โดยไม่มี re-rating catalyst",
      "China capital-control action ที่กระทบ GGR จริง (ไม่ใช่แค่ sentiment)",
      "MBS expansion ประกาศเลื่อนเพิ่มเติม (เกิน 2031) หรือ cost revision เกิน $8.0B",
      "Macau market share หลุดต่ำกว่า 25% สองไตรมาสติด",
      "Insider selling เร่งขึ้นหลัง CEO transition settle แล้ว"
    ],
    "thesisInvalidation": "Macau/Singapore government เปลี่ยนจำนวน concession/license ในทางที่ทำลาย regulatory-scarcity moat หรือ ยืนยัน GGR-level impact (ไม่ใช่แค่ sentiment) จาก China capital controls ต่อ outbound gaming spend"
  },
  {
    "ticker": "DECK",
    "company": "Deckers Brands",
    "date": "2026-09-25",
    "version": "v2 (Full 5-subagent isolated pipeline rerun of 2026-09-24 v1 — Atlas/Emma/Quinn/Bear/Morgan each fresh context; Morgan ran 3 rounds, 2 real fail-and-fix cycles)",
    "sector": "Consumer Discretionary / Footwear (HOKA + UGG)",
    "bucket": "Value",
    "price": 78.59,
    "recommendation": "HOLD/WAIT",
    "blendedFV": 105.45,
    "mosPct": 34.2,
    "conviction": 6.67,
    "convictionEmma": 6,
    "convictionQuinn": 7,
    "convictionBear": 7,
    "convictionAvg": 6.67,
    "targetBull": 134.63,
    "targetBase": 105.45,
    "stopLoss": 65,
    "pwEV": 98,
    "beta": 1.15,
    "sharpe1Y": -0.85,
    "forwardSharpe": 0.473,
    "maxDrawdown": -0.35,
    "moat": "Narrow",
    "esgRating": "Low Risk",
    "esgScore": 12.24,
    "macroRegime": "RISK-ON (3/4 majority, re-called 2026-09-25)",
    "sp500Reference": null,
    "sp500ReferenceNote": "Not independently re-verified this session — see agent_notes/atlas/2026-09-25_regime.md for regime-level indicators (VIX, curve, HY OAS, Fed stance)",
    "revenueGrowthYoY": 5.7,
    "revenueGrowthNote": "Q1 FY2027 revenue +5.7% YoY ($1.02B) — Value bucket (mature FCF-positive business, DCF/FCFF-based), not Growth bucket. Operating income fell 6.04% YoY ($165.3M→$155.3M) despite revenue growth; EPS still rose (+1.1%) only via buyback-driven share count reduction (-7.4%), not operating leverage.",
    "entryZone": "N/A — HOLD/WAIT, no current deploy. Conviction gate fails despite MOS clearing easily.",
    "positionSize": "0% — Conviction 6.67 < 7.0 Value bucket gate FAILS. MOS +34.2% passes easily but dual-gate rule requires BOTH to pass for Value bucket BUY.",
    "keyThesis": "DECK screens genuinely cheap vs peers (P/E fwd 10.7x vs NKE 21.0x/SKX 14.4x; EV/EBITDA 7.08-7.3x vs NKE 11.3x/SKX 9.6x; ROE 42.6% highest in peer set) and Emma's 8-year FCFF DCF (WACC 9.72%, terminal growth 2.2%) reconciles to $134.63/share pure-DCF. But Bear (isolated subagent) surfaced real, NEW deterioration evidence not present in the 2026-09-24 v1 run: a fresh Piper Sandler downgrade to Underweight (PT $85, citing 'cracks in the HOKA TAM'), and On Running accelerating past HOKA in the run-specialty channel — corroborating that HOKA's growth deceleration may be structural competitive erosion, not just cyclical normalization. Same dual-gate-failure pattern as WPM/PGR/DXCM/ABBV/LKQ: MOS passes comfortably, Conviction (6.67) fails the 7.0 Value gate.",
    "topRisk": "HOKA growth durability — Quinn's Sensitivity Matrix shows fair value ranging from $33 (WACC 11.5%/HOKA LT growth 2%) to $365+ (WACC 8.5%/growth 14%), highly convex to HOKA's long-term growth assumption specifically, more than to the discount rate. Emma's Terminal Value = 59% of DCF EV, above the 50% red-flag threshold — a 70bp terminal-growth haircut (2.2%→1.5%) alone moves fair value ~5%. Buyback-masked EPS growth (real operating income declining -6% YoY while EPS still rose via -7.4% share count reduction) means headline earnings beats may not reflect genuine operating improvement.",
    "reportFile": "../reports/DECK_2026-09-25_v2_full_pipeline.md",
    "businessSummary": {
      "oneLiner": "Deckers Brands เป็นเจ้าของแบรนด์รองเท้า HOKA (running/performance) และ UGG (lifestyle/casual) — สองแบรนด์ที่มีอัตรากำไรสูงและ brand loyalty แข็งแกร่ง",
      "analogy": "เหมือนบริษัทที่มี 2 แบรนด์รองเท้าคนละกลุ่มลูกค้า — HOKA สำหรับนักวิ่ง/นักกีฬาที่ยอมจ่ายแพงเพื่อ performance, UGG สำหรับลูกค้าทั่วไปที่ซื้อเพราะความสบาย/แฟชั่น — กระจายความเสี่ยงระหว่าง performance-wear กับ lifestyle-wear",
      "moneyFlow": [
        "HOKA ขายผ่านทั้ง DTC (direct-to-consumer, margin สูง) และ wholesale (run-specialty stores, margin ต่ำกว่าแต่ reach กว้าง)",
        "UGG ขายตามฤดูกาล (peak ฤดูหนาว) ผ่าน DTC + department stores + wholesale",
        "กำไรหลักมาจาก brand premium pricing — ต้นทุนผลิต (Vietnam/Asia contract manufacturing) ต่ำกว่าราคาขายปลีกมาก",
        "UGG จริงๆ สร้าง operating income มากกว่า HOKA (38.2% margin vs HOKA 35.2%) แม้ narrative ตลาดจะโฟกัสที่ HOKA growth story"
      ],
      "whyDifferent": "Brand-intangible-asset moat (Narrow, confirmed Morningstar) — ไม่ใช่ cost advantage หรือ network effect แต่เป็น brand loyalty + performance credibility (HOKA ในกลุ่มนักวิ่ง) ที่ยังไม่แข็งแกร่งพอจะกัน fast-follower อย่าง On Running/Nike ที่กำลังแย่งส่วนแบ่งตลาดในช่อง run-specialty",
      "simpleRisk": "HOKA คือ growth story หลักที่ตลาดจ่ายพรีเมียมให้ — ถ้าการเติบโตชะลอตัวแบบถาวร (ไม่ใช่แค่ normalize ตามฤดูกาล) เพราะ On Running และคู่แข่งอื่นแย่งส่วนแบ่งตลาดจริง จะกระทบ valuation ทั้งบริษัทเพราะ Terminal Value ผูกกับสมมติฐานการเติบโตของ HOKA เป็นหลัก"
    },
    "thesisBullets": [
      {
        "title": "Genuinely cheap vs peers on every key multiple",
        "why": "P/E fwd 10.7x vs NKE 21.0x/SKX 14.4x; EV/EBITDA 7.08-7.3x vs NKE 11.3x/SKX 9.6x; ROE 42.6% highest in peer set — DECK is cheap despite superior, not inferior, business quality metrics"
      },
      {
        "title": "UGG under-appreciated — generates more op-income $ than HOKA",
        "why": "UGG $2.739B net sales/38.2% margin vs HOKA $2.587B/35.2% margin — market narrative over-indexes on HOKA growth story while UGG is the higher-margin, more mature cash generator"
      },
      {
        "title": "Full 8-year FCFF DCF reconciles to $134.63/share",
        "why": "WACC 9.72% (CAPM build-up, beta 1.15, Rf 5.17%), terminal growth 2.2% (within CFA 1-3% band) — Sum PV explicit FCF $7.54B + PV terminal $11.05B = $145.71/share pure-DCF, blended 60/40 with $118 peer-relative"
      },
      {
        "title": "MOS clears easily at +34.2%",
        "why": "Blended FV $105.45 vs price $78.59 — the MOS gate is not the binding constraint here"
      }
    ],
    "bearRisks": [
      {
        "title": "NEW: Piper Sandler downgrade to Underweight, PT $85",
        "why": "Cites 'cracks in the HOKA TAM', calls promotional activity 'unhealthy' — a fresh negative data point not present in the 2026-09-24 v1 analysis"
      },
      {
        "title": "On Running accelerating past HOKA in run-specialty channel",
        "why": "Directionally credible competitive-erosion evidence (specific +112%/+41% split flagged by Morgan QA as numerically unverified beyond 1 source, but the broader trend of HOKA losing run-specialty share to On/Nike/Topo is documented)"
      },
      {
        "title": "Buyback-masked EPS growth",
        "why": "Q1 FY2027: operating income -6.04% YoY ($165.3M→$155.3M) while EPS still rose +1.1% ($0.93→$0.94) purely via -7.4% share count reduction from a $338M buyback, not genuine operating leverage"
      },
      {
        "title": "Terminal Value = 59% of DCF EV — convex to HOKA growth durability",
        "why": "Quinn's 5x5 sensitivity matrix ranges $33-$365+ depending primarily on HOKA long-term growth assumption; a 70bp terminal-growth haircut alone moves fair value ~5%"
      }
    ],
    "esgBreakdown": {
      "e": 3.2,
      "s": 5.77,
      "g": 3.27,
      "overall": 12.24
    },
    "esgBreakdownNote": "Sustainalytics Overall ESG Risk Score 12.24 = Low Risk (scale runs 0-40+, Low Risk is <20). Historically a Sustainalytics 'Top-Rated ESG Company' per 2023 annual report. No FV adjustment warranted — ESG is a mild positive, not a thesis-moving factor either way for DECK.",
    "competitorData": [
      {
        "ticker": "DECK",
        "company": "Deckers Brands",
        "revenueGrowth": 5.7,
        "operatingMargin": 20,
        "marketCap": 11000
      },
      {
        "ticker": "NKE",
        "company": "Nike Inc.",
        "revenueGrowth": null,
        "operatingMargin": null,
        "marketCap": null
      },
      {
        "ticker": "SKX",
        "company": "Skechers",
        "revenueGrowth": null,
        "operatingMargin": 10,
        "marketCap": null
      }
    ],
    "bullFlipTriggers": [
      "HOKA growth re-accelerates above mid-teens for 2 consecutive quarters WITH margin expansion (not buyback-driven EPS)",
      "FY27 operating margin guided back to 22%+ on genuine operating leverage",
      "Tariff resolution removes the unhedged Vietnam-sourcing cost headwind"
    ],
    "thesisInvalidation": "HOKA revenue growth deceleration proves structural (continued share loss to On Running/Nike in run-specialty channel over 2+ quarters) rather than cyclical/seasonal normalization"
  },
  {
    "ticker": "AMZN",
    "company": "Amazon.com, Inc.",
    "date": "2026-11-25",
    "version": "v3.5 (VS2, post-Q3 2026 re-anchor of v3.4) — Re-Analysis Trigger Rule #1 (earnings-driven), full pipeline Atlas→Emma∥Quinn→Bear→Charlie blend→Morgan QA PASS. Supersedes v3.4 (2026-10-08). Single AMZN entry (no duplicate) per CLAUDE.md กฎเหล็กข้อ 11.",
    "sector": "Consumer Discretionary / Broadline Retail + Cloud (AWS) + Advertising",
    "bucket": "Value",
    "price": 252.29,
    "priceNote": "Close 2026-11-24 — Investing.com + stockanalysis.com + MarketBeat (3-source exact match). Analysis-time price $246.82 (close 2026-11-20) used to lock Blended FV weights; MOS re-verified at current price per Single Source of Truth Rule before close-out.",
    "recommendation": "AVOID / NO BUY",
    "blendedFV": 210.38,
    "mosPct": -16.6,
    "mosPctAtAnalysisPrice": -14.8,
    "conviction": 5.67,
    "convictionEmma": 5.5,
    "convictionQuinn": 5,
    "convictionBear": 6.5,
    "convictionAvg": 5.67,
    "targetBull": 489.09,
    "targetBase": 210.38,
    "stopLoss": null,
    "stopLossNote": "No OPEN position — stop loss not active; entry-zone/stop figures in report are reference-only for future watch.",
    "pwEV": 261.43,
    "beta": 1.455,
    "sharpe1Y": null,
    "forwardSharpe": null,
    "maxDrawdown": -0.561,
    "maxDrawdownNote": "Peak 2021-07-08 → trough 2022-12-28 = -56.1% (tickerleague.com / chartrow.com drawdown, retrieved 2026-10-08)",
    "moat": "—",
    "esgRating": "Medium Risk",
    "esgScore": 5.7,
    "macroRegime": "TRANSITIONAL-CAUTIOUS (2/4 no-majority default, Atlas agent_notes/atlas/2026-11-22_regime.md) — Force Deploy suspended, no new Full/Half positions",
    "sp500Reference": 6910.39,
    "sp500ReferenceNote": "S&P 500 close 2026-11-20 (−3.70% single-day) — Yahoo + Trading Economics, matches Atlas regime record 2026-11-22 and portfolio/decisions.md AMZN v3.5 row",
    "revenueGrowthYoY": 14.5,
    "revenueGrowthNote": "Consolidated revenue growth consensus still <20% (Value bucket governs) — AWS segment-level growth re-accelerated to 36.24% FY26 actual/39% Q3 but does not govern the consolidated gate per house methodology.",
    "entryZone": "$168–179 (mid $173.5) — Value MOS 15–20% on Blended FV $210.38; conviction 5.67 must also reach 7.0 for Full tier",
    "positionSize": "0% — MOS -16.6% (vs current $252.29) and Conviction 5.67 < 7.0 (Value Full-tier gate) both fail · CIO-override ticker, no trade · not an OPEN position so Max Consultation Rule does not apply",
    "forwardValue5Y": {
      "emma": 329.86,
      "quinn": 377.67,
      "bear": 193.02,
      "blended": 303.15,
      "expectedReturnToday": 4.2,
      "expectedReturnAtEntryMid": 11.8,
      "sp500ExpectedReturn": 9.33
    },
    "valuationStandard": "VS2",
    "keyThesis": "v3.5 post-Q3 2026 re-anchor of v3.4 VS2: Blended FV $201.47 → $210.38 (+4.4%). AWS FY26 actual growth 36.24%/margin 38.61% (Q3 +39% YoY) beat the v3.4 model (+$10.60 to Emma FV), tax rate confirmed 23.0%, D&A rebased to PP&E. Offsetting: FY2027 capex still has no verified consensus (mgmt only says \"meaningfully more\"; Emma/Quinn use $309B = Q3×4 run-rate, Bear uses $332.5B = median of unverified 304/310/355/395 estimates), Ads growth decelerated to +19.3% FY26 (Q3 miss +11%). Business quality intact and even strengthening (AWS re-accelerating, not decelerating), but $252.29 still implies only ~4.2%/yr to the 5-year Blended FV vs S&P expected 9.33%/yr — MOS −16.6% at current price.",
    "topRisk": "FY27 capex still unguided (range $269B–$395B across sources) keeps FCFF negative through ~2031 in Bear's model — value depends on AWS capex normalizing and returning ≥ cost of capital (Bear base case: terminal RONIC = WACC → floor case). Rate risk is now the single largest downside driver: Rf +200bps → WACC 11.52% → Bear FV $92.10 (−31.6% vs Bear base). AI-lab circularity: Anthropic/OpenAI non-operating marks (~$251B after-tax) are correlated with AWS backlog (~41% of $578B backlog tied to the same two labs) — not diversified risk. FTC monopolization bench trial begins 2027-03-29 with no stay granted.",
    "reportFile": "../reports/AMZN_2026-10-07_v3.md",
    "businessSummary": {
      "oneLiner": "Amazon มี 3 เครื่องยนต์: AWS (cloud, กำไรหลัก), Advertising (โฆษณาบนแพลตฟอร์ม, margin สูง) และ Retail (ขายของ/marketplace/Prime, margin บาง) — ตอนนี้กำลังลงทุน capex มหาศาล ($220B ปี 2026) เพื่อสร้าง data center สำหรับ AI",
      "analogy": "เหมือนห้างใหญ่ที่เจ้าของโรงไฟฟ้าให้คนทั้งเมืองเช่า (AWS) และขายป้ายโฆษณาในห้าง (Ads) — ห้างเองกำไรบาง แต่โรงไฟฟ้ากับป้ายโฆษณาทำเงินหลัก และตอนนี้กำลังสร้างโรงไฟฟ้าใหม่จนเงินสดติดลบชั่วคราว",
      "moneyFlow": [
        "AWS: ขายบริการ cloud/AI compute — รายได้ TTM ~$148B, operating margin ~39% (Q2'26)",
        "Advertising: โฆษณาบน Amazon/Prime Video — $68.6B ปี 2025, โต +26% YoY Q2'26 (ไม่เปิดเผยกำไรแยก — ทีมใช้ margin ของ META/GOOGL)",
        "Retail (NA+International): ขายสินค้า 1P + ค่าธรรมเนียม 3P seller + Prime subscription — รายได้ใหญ่สุดแต่ margin ต่ำ (ระดับ WMT/COST หลังแยก Ads)",
        "ถือหุ้น Anthropic/OpenAI มูลค่าทางบัญชี ~$220B — นับแยกเป็น non-operating asset ($17.56/หุ้นหลังภาษี)"
      ],
      "whyDifferent": "Scale + switching cost ใน AWS, Prime ecosystem และ first-party shopping data ที่ทำให้ Ads มี targeting แข็งแรง — แต่ AWS โตช้ากว่า Azure/GCP มาหลายไตรมาส (competitive risk ไม่ใช่ structural)",
      "simpleRisk": "ต้องลงทุนหนักต่อเนื่อง (capex $269B คาดปี 2027) — ถ้า AI demand ชะลอหรือราคา cloud ถูกกด ผลตอบแทนจากเงินลงทุนใหม่จะต่ำ และมูลค่าลดลงเยอะ (Bear $139)"
    },
    "thesisBullets": [
      {
        "title": "VS2 closes most of the 'outlier' gap honestly",
        "why": "Blended $201.47 vs lowest Street PT $230 (gap 12%, was 42%) — moves came from sourced fixes in both directions (WACC/Ads/non-op up; fade/RONIC/capex/net debt down)"
      },
      {
        "title": "AWS + Ads carry the value",
        "why": "Emma EV: AWS $1,378B + Ads $807B vs core retail $35B — consolidated terminal EBIT margin 22.5% is a derived result of the segment mix"
      },
      {
        "title": "Still no margin of safety",
        "why": "MOS -22.5%; 5-year Blended FV $292.84 implies ~2.4%/yr from $259.92 vs S&P expected 9.5%/yr — needs ~$161–171 for the Value gate"
      }
    ],
    "bearRisks": [
      {
        "title": "Capex returns only cost of capital",
        "why": "Bear terminal RONIC = WACC 9.72% (Temporary-classification floor) → Bear FV $139.38; Bear step-4 change alone -$37"
      },
      {
        "title": "Core retail value near zero after Ads split",
        "why": "Retail capex inherited from v3.2 falls on a WMT/COST-margin business → core retail EV $35B (Emma) / -$110B (Bear)"
      },
      {
        "title": "AWS growth laggard vs Azure/GCP",
        "why": "Competitive risk (not structural — AWS re-accelerated 5 quarters, +36.8% Q2'26); invalidation if still slowest of Big-3 by Q2 FY2027"
      }
    ],
    "esgBreakdown": {
      "e": 6,
      "s": 6,
      "g": 5,
      "overall": 5.7
    },
    "esgBreakdownNote": "Carried from v1 (2026-10-06) Emma ESG scorecard — not re-scored in v3.x / v3.4 (methodology-only runs). Medium Risk; antitrust (FTC trial Feb-2027, $20B ad-auction suit) is the governance watch item.",
    "revenueSegments": [
      {
        "label": "Retail ex-Ads (NA + International)",
        "value": 71.1,
        "revenue": "$551.2B TTM",
        "growth": "+14.4%"
      },
      {
        "label": "AWS",
        "value": 19.1,
        "revenue": "$148.4B TTM",
        "growth": "+36.8%"
      },
      {
        "label": "Advertising services",
        "value": 9.8,
        "revenue": "$76.1B TTM",
        "growth": "+26.2%"
      }
    ],
    "revenueSegmentsNote": "TTM to Q2 2026 from 10-K FY2025 + 10-Q Q2 2026 (R54/R55); growth = Q2'26 YoY",
    "competitorData": [
      {
        "ticker": "AMZN",
        "company": "Amazon",
        "revenueGrowth": 14.5,
        "operatingMargin": 12.1,
        "marketCap": 2804
      },
      {
        "ticker": "WMT",
        "company": "Walmart",
        "revenueGrowth": 4.9,
        "operatingMargin": 3.9,
        "marketCap": 858
      },
      {
        "ticker": "COST",
        "company": "Costco",
        "revenueGrowth": 7.6,
        "operatingMargin": 3.9,
        "marketCap": 418
      },
      {
        "ticker": "MSFT",
        "company": "Microsoft",
        "revenueGrowth": 19.7,
        "operatingMargin": 46.8,
        "marketCap": 3930
      },
      {
        "ticker": "GOOGL",
        "company": "Alphabet",
        "revenueGrowth": 22.2,
        "operatingMargin": 33.1,
        "marketCap": 4290
      },
      {
        "ticker": "META",
        "company": "Meta Platforms",
        "revenueGrowth": 21.7,
        "operatingMargin": 38.1,
        "marketCap": 1840
      }
    ],
    "competitorDataNote": "stockanalysis.com statistics 2026-10-07; revenue growth = 3Y forecast (peers) / FY2027 consensus (AMZN); market cap $B",
    "bullFlipTriggers": [
      "Price ≤ $179 (Value MOS ≥15% on Blended FV $210.38) with conviction re-scored ≥7.0, in RISK-ON regime",
      "Q4'26 call (~Feb 2027): FY27 capex guide ≤ $300B AND AWS Q4 YoY growth ≥40%",
      "TTM FCF turns positive by Q2'27 (Jul 2027) — model currently implies 2032",
      "AWS operating margin ≥40% for 2 consecutive quarters in 2027 while P&E D&A grows ≥30% YoY",
      "Synergy Research AWS market share holds ≥26% through Q1–Q2'27"
    ],
    "bearFlipTriggers": [
      "FY27 capex guide ≥ $350B (Q4'26 call, ~Feb 2027) without an AWS 2027 growth guide ≥40%",
      "Anthropic carrying value < $110B in a 10-Q (Q1'27, ~May 2027) or a down-round at either Anthropic/OpenAI",
      "AWS YoY growth < 30% in any 2027 quarter while capex keeps rising",
      "Net debt (Atlas definition) > $200B in the Q2'27 10-Q (Jul 2027) or a Moody's/S&P negative outlook",
      "FTC monopolization trial (begins 2027-03-29) ends with a structural remedy"
    ],
    "thesisInvalidation": "FY27 10-K (Feb 2028): AWS revenue ≥ $250B (Bear model gives $224.5B) AND AWS margin ≥38% → re-anchor AWS path upward; OR FY28 incremental ROIC on 2026-28 capex < WACC 9.552% → reclassify capex Temporary→Structural and re-analyze at terminal RONIC 7% (~$97 Bear case)"
  },
  {
    "ticker": "SLM",
    "company": "SLM Corporation (Sallie Mae)",
    "date": "2026-10-16",
    "version": "v2 (VS2) — Full pipeline; Morgan QA FAIL×2 → PASS round 3 (CoE corrected 9.11%→8.60%: bottom-up β relevered with market D/E)",
    "sector": "Financials / Consumer Finance — Private Student Lending (Sallie Mae Bank)",
    "bucket": "Value",
    "valuationType": "Banks/lender — Residual Income + P/B-ROE on cost of equity (VS2 layer 1: 1.1/1.2/1.4)",
    "price": 22.33,
    "recommendation": "WAIT",
    "recommendationDetail": "WAIT — add to buy_list (NO BUY: conviction 6.17 < 7.0 Value gate; MOS +18.9% passes)",
    "blendedFV": 26.56,
    "blendedFV5": 36.88,
    "expectedReturn5Y": 10.6,
    "mosPct": 18.9,
    "costOfEquity": 8.6,
    "conviction": 6.17,
    "convictionEmma": 6.5,
    "convictionQuinn": 7,
    "convictionBear": 5,
    "convictionAvg": 6.17,
    "fvEmma": 24.11,
    "fvQuinn": 38.29,
    "fvBear": 18.09,
    "targetBull": 48.86,
    "targetBase": 26.56,
    "stopLoss": 17.5,
    "pwEV": 38.29,
    "beta": 0.98,
    "sharpe1Y": -0.5,
    "maxDrawdown": -0.428,
    "moat": "Narrow",
    "esgRating": "Medium",
    "esgScore": 6.3,
    "macroRegime": "RISK-ON (3/4, agent_notes/atlas/2026-10-16_regime.md)",
    "sp500Reference": 7744.06,
    "sp500ReferenceNote": "S&P 500 close 2026-10-15 (Yahoo history + Yahoo recap — 2 sources, regime file)",
    "revenueGrowthYoY": 39.7,
    "revenueGrowthNote": "SA TTM revenue +39.7% driven by lumpy loan-sale gains; core NII Q2-26 −11.7% YoY; 5Y sales CAGR 6.5% → Value bucket appropriate",
    "keyThesis": "ผู้ปล่อยกู้การศึกษาเอกชนเบอร์ 1 ของสหรัฐฯ ROE ~27–30% แต่ซื้อขาย P/E 6.2x / P/B 1.89x (ถูกเมื่อเทียบ ROE) + Grad PLUS reform เป็น tailwind หลายปี + shareholder yield ~9% — MOS +18.9% ผ่าน แต่ conviction 6.17 ยังไม่ถึง 7.0 รอ Q3 print 22 ต.ค.",
    "topRisk": "Credit: Q2 NCO $113M (+20% YoY) ขณะที่ guide FY26 ต้องการ H2 ~$82–92M/ไตรมาส — precedent 2022 NCO พลาด guide หุ้นร่วง −16% วันเดียว; MOS ไวต่อ CoE (MOS 15% ที่ CoE 8.93%)",
    "entryZone": "20.50–23.00",
    "positionSize": "0% now (conviction gate fails). If conviction ≥7.0 after Q3: T1 ~7% × 1.0 RISK-ON (≤8% cap) — Blind Re-derivation 1.7 required first",
    "bullFlipTriggers": [
      "Q3-26 (Oct 22) NCO ≤ $95M and DQ 30+ ≤ 3.6%",
      "FY26 EPS guide held ≥ $3.10 + FY27 guide EPS ≥ $3.50 and originations ≥ +15%",
      "Second loan-sale partnership signed",
      "Price ≤ $23.09 (MOS ≥15%) while conviction ≥ 7.0",
      "Bank CET1 ≥ 11.5% while buybacks continue"
    ],
    "bearFlipTriggers": [
      "Q3 or Q4 NCO > $100M/quarter",
      "DQ 30+ > 4.5% of loans in repayment",
      "FY26 EPS guide < $3.00 or buyback pause",
      "NIM < 4.5% for 2 consecutive quarters",
      "H.R. 10206 (restore Grad PLUS) passes either chamber"
    ],
    "thesisInvalidation": "FY27 originations < +5% despite PLUS reform, or CET1 < 10% forcing a buyback halt, or NCO rate ≥ 2.5% of loans in repayment (2022 level) — re-analysis required",
    "reportFile": "../reports/SLM_2026-10-16.md",
    "businessSummary": {
      "oneLiner": "Sallie Mae คือธนาคารที่ปล่อยกู้การศึกษาเอกชนเบอร์ 1 ของสหรัฐฯ ให้นักศึกษา (ส่วนใหญ่มีพ่อแม่ค้ำ) แล้วกินส่วนต่างดอกเบี้ย",
      "analogy": "เหมือนธนาคารที่เชี่ยวชาญสินเชื่อเรียนต่อโดยเฉพาะ — รับฝากเงินดอกต่ำ ปล่อยกู้ค่าเทอมดอกสูง แล้วขายพอร์ตบางส่วนให้นักลงทุนเพื่อรับกำไรทันที",
      "moneyFlow": [
        "รับเงินฝาก ~$19.9B + ออก ABS",
        "ปล่อยกู้ค่าเทอม/ค่าครองชีพ yield ~10.25%",
        "ขายพอร์ตสินเชื่อบางส่วนรับ gain on sale",
        "ส่งคืนกำไร ~90% ผ่าน buyback + ปันผล"
      ],
      "whyDifferent": "ส่วนแบ่งตลาดอันดับ 1 (55%+ → 60%+ → เพิ่มต่อ) + ช่องทางผ่านมหาวิทยาลัย + ข้อมูล underwriting หลายปี + funding ถูกจาก bank charter",
      "simpleRisk": "ถ้าบัณฑิตใหม่หางานยาก หนี้เสียจะพุ่ง และถ้ารัฐกลับมาปล่อยกู้ Grad PLUS โอกาสเติบโตจะหายไป"
    },
    "thesisBullets": [
      {
        "title": "ROE >25% แต่ P/E ~6.6x",
        "why": "ตลาด price ว่า RI จะจางเร็ว (implied ω 0.65 vs ทีม 0.80) — P/B 1.89x ต่ำกว่าเส้น P/B-ROE ของ peer 16%"
      },
      {
        "title": "Grad PLUS reform",
        "why": "ศักยภาพ +$4.5–5B originations/ปีเมื่อ phase-in เต็ม; graduate originations +29% YoY ใน Q2"
      },
      {
        "title": "Shareholder yield ~9%",
        "why": "buyback 6.7% + dividend 2.3% ที่ราคาต่ำกว่า FV (ASR avg $17.15)"
      }
    ],
    "bearRisks": [
      {
        "title": "Credit test 22 ต.ค.",
        "why": "NCO Q2 $113M (+20% YoY); guide ต้องการ H2 ~$82–92M/ไตรมาส; 2022 precedent −16% วันเดียว"
      },
      {
        "title": "พึ่ง gain on sale",
        "why": "33% ของกำไรก่อนภาษี 1H26 มาจากการขายพอร์ต — ถ้า ROE recurring ต่ำลง 6pp ทั้งเส้น Blended → $24.61 (MOS 10%)"
      },
      {
        "title": "MOS ไวต่อ CoE",
        "why": "CoE 8.60% (เฉลี่ย Blume 9.24% + bottom-up 7.96%) — MOS 15% พอดีที่ 8.93%; Blume-only → MOS 11.6%"
      },
      {
        "title": "Policy reversal",
        "why": "H.R. 10206 (ก.ย. 2026) เสนอคืน Grad PLUS — ยังอยู่ใน committee"
      }
    ],
    "esgBreakdown": {
      "e": 8,
      "s": 5,
      "g": 6,
      "overall": 6.3
    },
    "esgBreakdownNote": "Emma's own assessment (scale 1–10, 10 = low risk) — no Sustainalytics/MSCI rating found this session; Bear argues S = 4",
    "customerConcentration": {
      "Retail borrowers (no single >1%)": 100
    },
    "geographyRevenue": {
      "United States": 100,
      "China": 0,
      "Europe": 0,
      "Other": 0
    },
    "competitorData": [
      {
        "ticker": "SLM",
        "company": "SLM Corporation",
        "revenueGrowth": 6.5,
        "operatingMargin": 42.4,
        "marketCap": 4.2,
        "strengths": "#1 private student lender, ROE 30%, deposit-funded",
        "weaknesses": "Credit-cycle and policy sensitive; gain-on-sale dependence",
        "threatLevel": "LOW"
      },
      {
        "ticker": "NAVI",
        "company": "Navient",
        "revenueGrowth": -2.8,
        "operatingMargin": 78.9,
        "marketCap": 0.89,
        "strengths": "Student-loan servicing/refi expertise, P/B 0.37",
        "weaknesses": "TTM loss (ROE -2%), shrinking legacy book",
        "threatLevel": "MEDIUM"
      },
      {
        "ticker": "NNI",
        "company": "Nelnet",
        "revenueGrowth": 4.9,
        "operatingMargin": 42.9,
        "marketCap": 4.58,
        "strengths": "Diversified servicing/payments/bank",
        "weaknesses": "ROE 8%; lending not its core",
        "threatLevel": "LOW"
      },
      {
        "ticker": "OMF",
        "company": "OneMain Holdings",
        "revenueGrowth": 4.8,
        "operatingMargin": 44.1,
        "marketCap": 6.54,
        "strengths": "ROE 23%, strong underwriting",
        "weaknesses": "Not in student lending",
        "threatLevel": "LOW"
      },
      {
        "ticker": "ALLY",
        "company": "Ally Financial",
        "revenueGrowth": 7.1,
        "operatingMargin": 11.3,
        "marketCap": 11.63,
        "strengths": "Large deposit franchise",
        "weaknesses": "Auto-focused, ROE 9.7%",
        "threatLevel": "LOW"
      },
      {
        "ticker": "SYF",
        "company": "Synchrony Financial",
        "revenueGrowth": 8.3,
        "operatingMargin": 28.5,
        "marketCap": 24.58,
        "strengths": "Deposit-funded consumer finance, ROE 21%",
        "weaknesses": "Card/retail-partner focus, not student lending",
        "threatLevel": "LOW"
      }
    ],
    "competitorDataNote": "finviz 2026-10-16; revenueGrowth = 5Y sales CAGR (finviz 'Sales past 5Y'); operatingMargin finviz; marketCap $B",
    "revenueSegments": [
      {
        "label": "Net interest income",
        "value": 73.7
      },
      {
        "label": "Gain on sale of loans",
        "value": 16.8
      },
      {
        "label": "Other non-interest income",
        "value": 9.6
      }
    ]
  },
  {
    "ticker": "ALLY",
    "company": "Ally Financial Inc.",
    "date": "2026-11-21",
    "sector": "Financials / Auto Lending & Online Bank",
    "price": 36.32,
    "recommendation": "WATCH — MOS passes, Conviction gate fails",
    "blendedFV": 45.51,
    "stopLoss": 30.94,
    "convictionEmma": 6,
    "convictionQuinn": 6,
    "convictionBear": 6,
    "convictionAvg": 6,
    "mosPct": 20.2,
    "keyThesis": "ผู้ให้สินเชื่อรถยนต์/ธนาคารออนไลน์ ซื้อขายที่ P/B ต่ำ ตลาด price ROE ราว 7% ขณะที่ core ROTCE Q3 = 13.1%; มูลค่าส่วนใหญ่ (Residual Income) ยึด book value ไม่พึ่ง terminal. MOS +20.2% ผ่าน Value gate แต่ conviction 6.00 < 7.0 → dual-gate ไม่ผ่าน.",
    "topRisk": "Retail NCO >2.2% สองไตรมาสติด; CET1 ต่ำกว่า 9% จนหยุด buyback",
    "entryZone": "≤ $38.68 (MOS ≥15% on Blended)",
    "positionSize": "0% — Regime TRANSITIONAL-CAUTIOUS blocks new Full/Half positions; also fails conviction gate independently",
    "sp500Reference": 6910.39,
    "sp500ReferenceNote": "6,910.39 (2026-11-20 close — agent_notes/atlas/2026-11-21_regime.md § S&P 500 Single Source of Truth; flagged single-vendor Yahoo-only for 11-20, not yet FRED-confirmed — used as regime/analysis-date reference, no open position so no hard alpha calc rides on it yet)",
    "reportFile": "reports/ALLY_2026-11-21.md"
  },
  {
    "ticker": "MTZ",
    "company": "MasTec, Inc.",
    "date": "2026-11-21",
    "sector": "Industrials / Infrastructure Construction",
    "price": 144.71,
    "recommendation": "AVOID",
    "blendedFV": 59.19,
    "stopLoss": 41.6,
    "convictionEmma": 4,
    "convictionQuinn": 5,
    "convictionBear": 6,
    "convictionAvg": 5,
    "mosPct": -59.1,
    "keyThesis": "Backlog สูงสุดเป็นประวัติการณ์ ($24.5B, +46%) และ multiple ถูกลงหลังหุ้นลง ~67% แต่ DCF ที่ mid-cycle margin 4.0% ให้ FV ไม่ถึงครึ่งราคา; organic growth ชะลอเหลือ ~14.7% (ไม่ผ่านเกณฑ์ Growth 20%) และไม่ผ่าน gate ทั้งสอง bucket. Blended FV earn-out-adjusted $59.19 (raw $61.45), MOS −59.1%.",
    "topRisk": "Margin <4% / claims ที่ยังไม่อนุมัติ >$400M / earn-out ไม่มีเพดาน",
    "entryZone": "≤ $50.30 (MOS ≥15% on earn-out-adjusted FV)",
    "positionSize": "0% — Regime TRANSITIONAL-CAUTIOUS blocks new Full/Half positions; also fails both gates independently",
    "sp500Reference": 6910.39,
    "sp500ReferenceNote": "6,910.39 (2026-11-20 close — agent_notes/atlas/2026-11-21_regime.md § S&P 500 Single Source of Truth; flagged single-vendor Yahoo-only for 11-20, not yet FRED-confirmed — used as regime/analysis-date reference, no open position so no hard alpha calc rides on it yet)",
    "reportFile": "reports/MTZ_2026-11-21.md"
  },
  {
    "ticker": "CMRE",
    "company": "Costamare Inc.",
    "date": "2026-11-21",
    "sector": "Industrials / Marine Shipping (Container Lessor)",
    "price": 12.22,
    "recommendation": "AVOID / WATCH",
    "blendedFV": 11.47,
    "stopLoss": 7.8,
    "convictionEmma": 4.5,
    "convictionQuinn": 4,
    "convictionBear": 6,
    "convictionAvg": 4.83,
    "mosPct": -6.1,
    "keyThesis": "เจ้าของ-ผู้ให้เช่าเรือคอนเทนเนอร์ ราคาต่ำกว่า book แต่ FV ขึ้นกับ long-run charter rate ตัวเดียว (Emma ใช้ 0.75×, Bear 0.67× ของอัตราปัจจุบัน — ไม่มี source ตรง); newbuild $1.8B IRR ~6.2% < WACC 7.25%. MOS −6.1%, conviction 4.83, ทั้งสองไม่ผ่าน gate.",
    "topRisk": "Charter index −25% หรือ net debt/EBITDA ≥3.5x",
    "entryZone": "≤ $9.75 (MOS ≥15% on Blended)",
    "positionSize": "0% — Regime TRANSITIONAL-CAUTIOUS blocks new Full/Half positions; also fails both gates independently",
    "sp500Reference": 6910.39,
    "sp500ReferenceNote": "6,910.39 (2026-11-20 close — agent_notes/atlas/2026-11-21_regime.md § S&P 500 Single Source of Truth; flagged single-vendor Yahoo-only for 11-20, not yet FRED-confirmed — used as regime/analysis-date reference, no open position so no hard alpha calc rides on it yet)",
    "reportFile": "reports/CMRE_2026-11-21.md"
  },
  {
    "ticker": "HUBB",
    "company": "Hubbell Incorporated",
    "date": "2026-11-21",
    "sector": "Industrials / Electrical Equipment",
    "price": 403.66,
    "recommendation": "WAIT",
    "blendedFV": 328.37,
    "stopLoss": 223.2,
    "convictionEmma": 6,
    "convictionQuinn": 5,
    "convictionBear": 6,
    "convictionAvg": 5.67,
    "mosPct": -18.7,
    "keyThesis": "ธุรกิจ grid/utility equipment ที่ cash conversion แข็ง ราคา ≈ DCF ที่ WACC 7.86% (WACC ที่ราคาตลาดสะท้อน; Method A = 7.84%) แต่ Atlas ล็อก 8.64%; open item WACC gap 160bps คือจุดเปราะหลัก. MOS −18.7%, conviction 5.67 ไม่ผ่าน gate Value (7.0).",
    "topRisk": "Refund-cleaned margin หด >100bps",
    "entryZone": "≤ $279 (MOS ≥15% on Blended)",
    "positionSize": "0% — Regime TRANSITIONAL-CAUTIOUS blocks new Full/Half positions; also fails both gates independently",
    "sp500Reference": 6910.39,
    "sp500ReferenceNote": "6,910.39 (2026-11-20 close — agent_notes/atlas/2026-11-21_regime.md § S&P 500 Single Source of Truth; flagged single-vendor Yahoo-only for 11-20, not yet FRED-confirmed — used as regime/analysis-date reference, no open position so no hard alpha calc rides on it yet)",
    "reportFile": "reports/HUBB_2026-11-21.md"
  },
  {
    "ticker": "MYRG",
    "company": "MYR Group Inc.",
    "date": "2026-11-21",
    "sector": "Industrials / Electrical Construction (Transmission & Distribution)",
    "price": 247.71,
    "recommendation": "AVOID",
    "blendedFV": 125.99,
    "stopLoss": 85.6,
    "convictionEmma": 4.5,
    "convictionQuinn": 6,
    "convictionBear": 6.5,
    "convictionAvg": 5.67,
    "mosPct": -49.1,
    "keyThesis": "ผู้รับเหมาไฟฟ้า/สายส่ง backlog แข็ง แต่ DCF ที่ mid-cycle margin ให้ FV ราวครึ่งหนึ่งของราคา (Emma: margin 5.5% → FV₅ $267 ยังได้แค่ +1.5%/ปี). Growth MOS: reverse DCF 1.60× FAIL, EV/Revenue 100th percentile FAIL — ไม่ผ่านทั้งสอง bucket gate. MOS −49.1% (negative).",
    "topRisk": "Backlog conversion ชะลอ / margin ต่ำกว่า 4%",
    "entryZone": "≤ $107 (MOS ≥15% on Blended)",
    "positionSize": "0% — Regime TRANSITIONAL-CAUTIOUS blocks new Full/Half positions; also fails both gates independently",
    "sp500Reference": 6910.39,
    "sp500ReferenceNote": "6,910.39 (2026-11-20 close — agent_notes/atlas/2026-11-21_regime.md § S&P 500 Single Source of Truth; flagged single-vendor Yahoo-only for 11-20, not yet FRED-confirmed — used as regime/analysis-date reference, no open position so no hard alpha calc rides on it yet)",
    "reportFile": "reports/MYRG_2026-11-21.md"
  },
  {
    "ticker": "NVT",
    "company": "nVent Electric plc",
    "date": "2026-11-21",
    "sector": "Industrials / Electrical Equipment (Data-Center Power & Cooling)",
    "price": 101.84,
    "recommendation": "WAIT",
    "blendedFV": 96.03,
    "stopLoss": 65.28,
    "convictionEmma": 5.5,
    "convictionQuinn": 5,
    "convictionBear": 6,
    "convictionAvg": 5.5,
    "mosPct": -5.7,
    "keyThesis": "โตเร็วจริง (organic +38–39% FY26) + net debt/EBITDA ~2.3x pro forma หลังซื้อ Maverick Power $1.75B แต่ DCF ไม่มีส่วนเผื่อ และไม่มี consensus FY28+. MOS −5.7%, conviction 5.50 ไม่ผ่าน gate Growth/Value ทั้งคู่.",
    "topRisk": "Orders ชะลอ / organic <20%",
    "entryZone": "≤ $81.60 (MOS ≥15% on Blended)",
    "positionSize": "0% — Regime TRANSITIONAL-CAUTIOUS blocks new Full/Half positions; also fails both gates independently",
    "sp500Reference": 6910.39,
    "sp500ReferenceNote": "6,910.39 (2026-11-20 close — agent_notes/atlas/2026-11-21_regime.md § S&P 500 Single Source of Truth; flagged single-vendor Yahoo-only for 11-20, not yet FRED-confirmed — used as regime/analysis-date reference, no open position so no hard alpha calc rides on it yet)",
    "reportFile": "reports/NVT_2026-11-21.md"
  }
];

const SUMMARY = {
  totalAnalyzed: REPORTS.length,
  byRating: {
    BUY: REPORTS.filter(r => r.recommendation === "BUY").length,
    HOLD: REPORTS.filter(r => r.recommendation === "HOLD" || r.recommendation === "HOLD (No New Entry)" || r.recommendation === "HOLD/WAIT").length,
    AVOID: REPORTS.filter(r => r.recommendation === "AVOID").length,
    WAIT: REPORTS.filter(r => r.recommendation === "WAIT").length,
  },
  avgConviction: (REPORTS.reduce((s, r) => s + r.convictionAvg, 0) / REPORTS.length).toFixed(1),
  watchlist: REPORTS.filter(r => ["HOLD","WAIT","HOLD (No New Entry)","HOLD/WAIT"].includes(r.recommendation) || r.entryZone),
};



