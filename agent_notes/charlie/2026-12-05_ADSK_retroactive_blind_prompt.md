# ADSK (Autodesk, Inc.) — Raw data for independent FCFF DCF valuation

## Market Data (close 2026-11-27)
- Price: $251.88 (Yahoo Finance + StockAnalysis.com, both close 2026-11-27 1:00 PM EST, exact match)
- Shares outstanding: 208.00M (StockAnalysis.com)
- Market cap: $52.39B (StockAnalysis) / $52.64B (marketcaplens, slight share-count timing diff)
- 52-week range: $185.50 – $312.62

## Income Statement (USD millions unless noted)
| Period | Revenue | YoY | Gross Profit | Gross Margin | EBITDA | EBITDA Margin | Net Income | Diluted EPS |
|---|---|---|---|---|---|---|---|---|
| TTM | 8,100 | +17.6% | 7,380 | 91.1% | 2,286–2,410 | ~29–30% | 1,860 | 8.81 |
| FY2026 (ended Jan-26) | 7,206 | +17.5% | 6,653 | 92.3% | 1,906 | 26.5% | 1,124 | 5.23 |
| FY2025 | 6,131 | +11.5% | 5,638 | 92.0% | 1,510 | 24.6% | 1,112 | 5.12 |
| Q3 FY27 (ended Oct-26) | 2,160 | +17% (+14% cc) | ~1,957 (90.6% GM) | 90.6% | — | — | 563 | GAAP 2.68 / Non-GAAP 3.20 |
| 9M FY27 | 6,140 | +17.0% | — | — | — | — | — | — |

Non-GAAP operating margin Q3 FY27 = 39% (+1pp YoY); GAAP operating margin Q3 FY27 ≈ 26% (flat YoY per company release). Billings Q3 FY27 = $2,070M (+12% YoY, +13% cc).

**FY27 company guidance (raised after Q3 FY27 beat, reported 2026-11-24):** Revenue midpoint **$8,368M**; Billings midpoint **$8,625M**; Non-GAAP operating margin **39.2–39.3%**; Non-GAAP EPS **$12.70–12.76**; Free Cash Flow guide **unchanged** at $2,725–2,750M (company stated reason: MaintainX dilution + H2 transaction/financing costs — guide not raised despite revenue/EPS being raised).

Sources: SEC 10-Q (Q3 FY27, filed https://www.sec.gov/Archives/edgar/data/769397/000076939726000071/adsk-20261031.htm), SEC 10-K FY26 (https://sec.gov/Archives/edgar/data/769397/000076939726000015/adsk-20260131.htm), company Q3 FY27 press release (https://investors.autodesk.com/node/36326/pdf), StockAnalysis.com, fool.com, morningstar.com (TTM cross-check).

## Balance Sheet (as of Oct 31, 2026; SEC 10-Q)
| Field | Value |
|---|---|
| Cash & equivalents | $1,677M |
| Marketable securities (ST + LT) | $36M + $188M = $224M |
| Short-term debt (commercial paper, wtd-avg rate 4.30%) | $993M |
| Current portion LT notes payable | $499M |
| LT notes payable, net | $2,977M |
| Total debt (excl. leases) | $4,469M |
| Operating lease liabilities (current + LT) | $53M + $181M = $234M |
| Total debt incl. leases | $4,703M |
| Total assets | $14,539M |
| Total stockholders' equity | $3,819M |
| Goodwill + Intangibles | $7,445M + $957M = $8,402M |

No equity-method investments or excess-cash positions were separately identified as material non-operating assets ("purchases of strategic investments" 9M FY27 = $14M, de minimis). A rabbi-trust mutual-fund asset of $148M is offset by an almost-equal deferred-compensation liability of $150M (net ≈ $0) — not treated as a separable non-operating asset.

Source: SEC 10-Q balance sheet + notes, https://www.sec.gov/Archives/edgar/data/769397/000076939726000071/adsk-20261031.htm

## Cash Flow (9M FY27 ended Oct-26; SEC 10-Q)
| Field | Value |
|---|---|
| Operating Cash Flow (9M FY27) | $1,986M (+35.8% YoY vs $1,463M 9M FY26) |
| Capital Expenditure (9M FY27) | $44M (vs $26M prior 9M, +69.2% YoY) |
| Reported Free Cash Flow (TTM, third-party calc) | $2,910M (FCF margin ~36% of TTM revenue) |
| Stock-based compensation (9M FY27) | $525M (vs $607M prior 9M, −13.5% YoY) |
| D&A (9M FY27) | $190M |
| Deferred revenue (current + long-term, as of Oct-26) | $4,009M + $222M = $4,231M (= 52.2% of TTM revenue) |
| Share buybacks (9M FY27) | $1,251M (vs $1,071M prior 9M) |

Q3 FY27 standalone free cash flow = $505M (+17% YoY). Note: reported "Free Cash Flow" margin is materially higher than an operating-income/NOPAT-based FCFF margin would be, because (a) SBC is added back in the operating-cash-flow calculation and (b) Autodesk bills most subscriptions annually upfront, so deferred revenue (52.2% of TTM revenue) creates a large positive working-capital timing benefit in reported OCF that does not repeat indefinitely at a growing rate. Decide for yourself how to define your FCFF starting point and whether/how to normalize for this.

Sources: SEC 10-Q cash flow statement (https://investors.autodesk.com/static-files/8bf3b590-30ca-4862-94e2-29ad90ed6b64), fool.com, company press release.

## Key Ratios (2026-11-27)
- P/E (TTM): 28.61–28.67
- Forward P/E: 17.31–18.49
- EV/EBITDA: 22.60
- EV/Revenue: 6.74–6.98
- ROE: 55.48%
- ROIC: 38.48–38.50% (StockAnalysis methodology, invested capital = debt + equity − cash)
- Debt/Equity (market, total debt incl. leases ÷ market cap): $4,703M / $52,391M = **8.98%**
- Net Debt/EBITDA: ~1.16–1.22x
- Net debt (total debt incl. leases − cash − marketable securities) = $4,703M − $1,677M − $224M = **$2,802M**

## Quant Inputs (raw — do NOT use any pre-computed WACC or peer-list, choose your own methodology)
- Raw beta (5Y monthly, regression) — source 1: Yahoo Finance = **1.25**
- Raw beta (5Y monthly, independent vendor/methodology) — source 2: deepviews.dev = **1.27**
- Rf (10-year US Treasury yield, close 2026-11-27): **4.94%** (US Treasury daily yield curve, home.treasury.gov; cross-check ycharts.com)
- ERP (Damodaran implied ERP, published 2026-11-01, trailing 12m adjusted payout): **4.41%**
- Tax rate for relevering / Kd after-tax: 21% (US statutory / Damodaran convention)
- Pretax cost of debt (weighted-avg senior notes coupon 3.88% on $3,500M notional + commercial paper 4.30% on $993M): **3.97% pretax** (→ 3.14% after-tax at 21%)
- Market D/E for relevering = total debt incl. leases ÷ market cap = $4,703M / $52,391M = **8.98%** (D/V ≈ 8.24%)

### Damodaran industry betas (US dataset, vintage Jan 2026) — choose the one(s) you think fit best; do not just average all of them
| Industry | Unlevered beta (cash-corrected) |
|---|---|
| Software (System & Application) | 1.25 |
| Software (Internet) | 1.59 |
| Computer Services | 0.96 |
| Business & Consumer Services | 0.81 |
| Advertising | 1.01 |

Source: NYU Stern (Damodaran), "Betas by Sector (US)", data as of January 2026, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/Betas.html

## Business description (for context, not for valuation shortcut)
Autodesk is a design/engineering software company selling subscription access to CAD/BIM tools (AutoCAD, Revit, Inventor, Fusion 360) to architects, engineers, construction firms and manufacturers. Revenue is ~96.5% recurring subscription (upfront-billed annual/multi-year contracts). Revenue mix by product family (FY2026, SEC 10-K): AEC (architecture/engineering/construction) $3,583M (49.7%), AutoCAD + LT $1,787M (24.8%), Manufacturing $1,379M (19.1%), Media & Entertainment $332M (4.6%), Other $125M (1.7%). Geographic mix (FY2026): United States 35.6%, EMEA 38.8%, Asia Pacific 17.1%, Other Americas 8.5%. The company closed an acquisition (MaintainX, maintenance-management software) mid-2026 for ~$3.0–3.6B cash-net, which added goodwill/intangibles to the balance sheet and contributed ~$33M revenue in its first quarter of consolidation (Q3 FY27). No further classification, lane, peer-group, or valuation-methodology guidance beyond what is stated above should be assumed — decide these yourself from the raw numbers.

## Task
Produce an independent FCFF DCF fair value per share for ADSK as of 2026-11-27, following the system prompt instructions exactly (choose your own WACC methodology, forecast length, margin/growth path, terminal assumptions). Do not use the price ($251.88) to reverse-engineer or sanity-check your assumptions mid-calculation — only use it, if at all, in a final cross-check comment.
