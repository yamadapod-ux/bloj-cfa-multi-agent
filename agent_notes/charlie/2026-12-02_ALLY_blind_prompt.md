# ALLY (Ally Financial) — Raw data for independent Residual Income valuation

## Market Data (close 2026-11-20)
- Price: $36.32 (Yahoo Finance + stockanalysis.com, both 2026-11-20 4:00 PM EST)
- Shares outstanding: 300,017,687 (SEC 10-Q cover page, as of 2026-10-29)
- Market cap: $10.897B
- Dividend: $0.30/qtr paid in 2026; $0.35/qtr approved for Q4-26

## Income Statement (USD millions, common-attributable)
| Period | Revenue | Net income (common) | EPS | DPS |
|---|---|---|---|---|
| TTM (Q4-25..Q3-26) | 7,996 | 1,359 | 4.37 | 1.20 paid |
| Q3 2026 | 2,076 | 401 | 1.30 | 0.30 |
| Q2 2026 | 2,125 | 367 | 1.18 | 0.30 |
| Q1 2026 | 1,903 | 291 | 0.93 | 0.30 |
| Q4 2025 | 1,892 | 300 | 0.96 | 0.30 |
| Q3 2025 | 1,978 | 371 | 1.18 | 0.30 |
| FY2025 | 7,374 | 742 | 2.37 | 1.20 |
| FY2024 | 6,751 | 558 | 1.80 | 1.20 |
| FY2023 | 7,106 | 847 | 2.77 | 1.20 |
| FY2022 | 7,943 | 1,604 | 5.04 | 1.20 |
| FY2021 | 8,671 | 3,003 | 8.23 | 0.88 |
Consensus EPS 2026 (forward): $5.00 (range $4.83–5.15). Source: stockanalysis.com forecast page.

## Balance Sheet (Q3 2026, 2026-09-30, USD millions)
- Total assets: 203,285
- Total deposits: 155,804
- Total debt (corporate, ex-deposits): 25,146
- Total liabilities: 188,315
- Shareholders' equity (total): 14,970
- Preferred equity: 1,976
- Common equity: 12,994
- Tangible book value (common): 12,804
- Book value per share (BVPS₀): **$43.24** (12,994M / 300.54M shares; Atlas cross-check OK)
- Adjusted tangible BVPS: $41.00
Note: common equity fell $521M QoQ (13,515 → 12,994) despite NI +$401M — buybacks $178M + dividends ~$92-124M explain part; remainder (~$220M) likely AOCI/fair-value movement, not independently verified.

## Key Ratios (2026-11-20)
- ROE (TTM): 9.90%
- Core ROTCE (Q3 2026): 13.1% (+80 bps YoY)
- ROA: 0.69%
- CET1: 10.2% (requirement 7.1%)
- P/E TTM: 8.32; Forward P/E: 6.21
- P/B: 0.84
- Payout ratio: 28.63%
- Debt/Equity (corporate debt only): 1.68

## Quant Inputs (raw — do NOT use any pre-computed Cost of Equity, choose your own methodology)
- Raw beta (5Y monthly, regression): 1.15 (Yahoo Finance, stockanalysis.com — both agree)
- Other third-party beta estimates (informational only, not required): valueinvesting.io adjusted beta 0.89; AlphaSpread 0.82; Infront 1-year beta 1.74 (not comparable horizon)
- Rf (10Y UST yield, 2026-11-20): 4.92% (US Treasury daily yield curve)
- ERP (Damodaran implied ERP, published 2026-11-01): 4.41%
- Tax rate for relevering: 21% (US statutory)
- Market D/E for relevering = corporate debt / market cap = 25,146 / 10,897 = **2.308**

### Damodaran industry unlevered betas (dataset Jan 2026) — choose the one you think fits best
| Industry | Unlevered beta |
|---|---|
| Financial Svcs (Non-bank & Insurance) | 0.32 (cash-corrected 0.33) |
| Banks (Regional) | 0.29 |
| Banks (Money Center) | 0.37 |
| Consumer Finance | 0.41 |
| Insurance (General) | 0.28 |

## Business description (for context, not for valuation shortcut)
Ally Financial is a deposit-funded auto lender and digital bank: originates retail auto loans through ~21,400 dealers, funds via $155.8B of online deposits (cost ~3.12%), plus a small insurance segment and dealer/corporate finance. No meaningful off-balance-sheet non-operating assets have been separately verified (an "Ally Ventures" investment stake may exist but size vs. ≥5% of market cap is NOT verified — treat as $0 / not material unless you want to flag it as an unresolved data gap, do not invent a number).

## Task
Produce an independent Residual Income fair value per share for ALLY as of 2026-11-20, following the system prompt instructions exactly. Do not use the price ($36.32) to reverse-engineer or sanity-check your assumptions mid-calculation — only use it, if at all, in a final cross-check comment.
