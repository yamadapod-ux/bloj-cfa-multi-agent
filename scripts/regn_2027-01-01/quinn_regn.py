# -*- coding: utf-8 -*-
"""Quinn - REGN quantitative model, 2027-01-01 (price date 2026-12-31).

Run:  python -I quinn_regn.py            (deterministic; no random numbers)

Sections
  A  risk metrics from price history (Yahoo chart API, fixed window) + Ken French factors
  B  segment cash-flow model FY2027..FY2037 (Dupixent share / EYLEA / other / new wave / R&D)
  C  named-pipeline rNPV (no R&D deducted - R&D already sits in section B)
  D  exact scenario tree (LOE x erosion x Dupixent path x R&D productivity x 8 asset outcomes)
  E  year-5 forward value, sensitivities, sanity checks

All money in $ billions unless stated.  Shares in millions.
Locked inputs come from agent_notes/atlas/2027-01-01_REGN.md (package).
Everything tagged JUDGMENT is Quinn's own assumption.
"""
import json, math, os, sys, urllib.request, zipfile, io, datetime as dt, itertools
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "quinn_regn_data_20270101")

# ---------------------------------------------------------------- locked inputs
PRICE = 1026.73          # package STEP 0 (Yahoo + CNBC, close 2026-12-31)
SPX = 7265.61            # package
WACC = 0.0822            # package section F (locked)
WACC_LO, WACC_HI = 0.0677, 0.0968
G = 0.025                # locked TGR
RONIC = 0.15             # locked terminal RONIC
SHARES = 105.6           # M diluted (10-Q Q3 2026)
BRIDGE = 16.5            # package section C
TAX = 0.15               # guidance ~15%; 9M26 GAAP ETR 14.4%
RF = 0.0507              # FRED DGS10 in package
ERP = 0.0462             # Damodaran 1 Dec 2026 in package

# ---------------------------------------------------------------- A. price data
P1 = int(dt.datetime(2021, 11, 30, tzinfo=dt.timezone.utc).timestamp())
P2 = int(dt.datetime(2027, 1, 1, 12, tzinfo=dt.timezone.utc).timestamp())
TICKERS = ["REGN", "idx_GSPC", "idx_SP500TR", "idx_IRX", "XBI", "IBB",
           "AMGN", "GILD", "VRTX", "ABBV", "BIIB", "BMY"]


def _get(url, path):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        blob = r.read()
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(blob)


def load_px(name):
    path = os.path.join(DATA, "px", name + ".json")
    if not os.path.exists(path):
        sym = name.replace("idx_", "%5E")
        _get("https://query1.finance.yahoo.com/v8/finance/chart/%s?period1=%d&period2=%d&interval=1d&events=div%%2Csplit"
             % (sym, P1, P2), path)
    with open(path, encoding="utf-8") as f:
        r = json.load(f)["chart"]["result"][0]
    q = r["indicators"]["quote"][0]["close"]
    adj = r["indicators"].get("adjclose", [{}])[0].get("adjclose") or q
    out = {}
    for t, c, a in zip(r["timestamp"], q, adj):
        v = a if a is not None else c
        if v is None:
            continue
        d = dt.datetime.fromtimestamp(t, dt.timezone.utc).date()
        if d <= dt.date(2026, 12, 31):
            out[d] = float(v)
    return out


def load_ff(zipname, ncol):
    path = os.path.join(DATA, "ff_zip", zipname)
    if not os.path.exists(path):
        _get("https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/ftp/" + zipname, path)
    z = zipfile.ZipFile(path)
    txt = z.read(z.namelist()[0]).decode("latin-1")
    out = {}
    for line in txt.splitlines():
        p = [s.strip() for s in line.split(",")]
        if len(p) >= ncol + 1 and len(p[0]) == 6 and p[0].isdigit():
            out[(int(p[0][:4]), int(p[0][4:]))] = [float(x) / 100 for x in p[1:ncol + 1]]
    return out


PX = {n: load_px(n) for n in TICKERS}


def period_last(series, keyf):
    d = {}
    for day in sorted(series):
        d[keyf(day)] = (day, series[day])
    return d


def rets(names, freq, start):
    """aligned simple returns; freq D/W/M; returns (keys, dict name->array)"""
    keyf = {"D": lambda d: d, "W": lambda d: d.isocalendar()[:2], "M": lambda d: (d.year, d.month)}[freq]
    levels = {n: period_last(PX[n], keyf) for n in names}
    keys = sorted(set.intersection(*[set(v) for v in levels.values()]))
    rk, out = [], {n: [] for n in names}
    for a, b in zip(keys[:-1], keys[1:]):
        if levels[names[0]][b][0] <= start:
            continue
        rk.append(b)
        for n in names:
            out[n].append(levels[n][b][1] / levels[n][a][1] - 1)
    return rk, {n: np.array(v) for n, v in out.items()}


def ols(y, X):
    X = np.column_stack([np.ones(len(y))] + list(X))
    b = np.linalg.lstsq(X, y, rcond=None)[0]
    e = y - X @ b
    dof = len(y) - X.shape[1]
    s2 = e @ e / dof
    se = np.sqrt(np.diag(s2 * np.linalg.inv(X.T @ X)))
    r2 = 1 - (e @ e) / ((y - y.mean()) @ (y - y.mean()))
    return b, se, r2, dof, e


def p_two_sided(t, dof):
    from scipy.stats import t as tdist
    return float(2 * tdist.sf(abs(t), dof))


def adf(x, maxlag=10):
    """ADF with constant, lag chosen by AIC on a common sample. returns (tstat, lag)"""
    x = np.asarray(x, float)
    dx = np.diff(x)
    best = None
    for p in range(maxlag + 1):
        y = dx[maxlag:]
        cols = [x[maxlag:-1]] + [dx[maxlag - i:-i] for i in range(1, p + 1)]
        b, se, r2, dof, e = ols(y, cols)
        aic = len(y) * math.log(e @ e / len(y)) + 2 * (p + 2)
        if best is None or aic < best[0]:
            best = (aic, b[1] / se[1], p)
    return best[1], best[2]


def risk_metrics():
    out = {}
    end = dt.date(2026, 12, 31)
    irx = PX["idx_IRX"]
    for yrs in (1, 3, 5):
        start = dt.date(2026 - yrs, 12, 31)
        for name in ("REGN", "idx_SP500TR", "XBI"):
            k, r = rets([name], "D", start)
            x = r[name]
            rf = np.mean([irx[d] for d in irx if start < d <= end]) / 100
            ex = x - rf / 252
            vol = x.std(ddof=1) * math.sqrt(252)
            sharpe = ex.mean() * 252 / vol
            dd = math.sqrt(np.mean(np.minimum(ex, 0) ** 2)) * math.sqrt(252)
            px = [PX[name][d] for d in sorted(PX[name]) if d >= max(d0 for d0 in PX[name] if d0 <= start)]
            peak, mdd = px[0], 0.0
            for v in px:
                peak = max(peak, v)
                mdd = max(mdd, (peak - v) / peak)
            q = float(np.quantile(x, 0.05))
            out[(name, yrs)] = dict(cagr=(px[-1] / px[0]) ** (1 / yrs) - 1, vol=vol, sharpe=sharpe,
                                    sortino=ex.mean() * 252 / dd, mdd=mdd, var_hist=-q,
                                    var_par=-(x.mean() - 1.645 * x.std(ddof=1)),
                                    cvar=-float(x[x <= q].mean()), rf=rf, n=len(x))
    # betas
    betas = {}
    for label, freq, start in (("daily 1y", "D", dt.date(2025, 12, 31)), ("daily 2y", "D", dt.date(2024, 12, 31)),
                               ("weekly 2y", "W", dt.date(2024, 12, 31)), ("monthly 3y", "M", dt.date(2023, 12, 31)),
                               ("monthly 5y", "M", dt.date(2021, 12, 31))):
        for mkt in ("idx_GSPC",):
            k, r = rets(["REGN", mkt], freq, start)
            b, se, r2, dof, e = ols(r["REGN"], [r[mkt]])
            betas[label] = dict(beta=b[1], se=se[1], r2=r2, n=len(k), blume=0.67 * b[1] + 0.33,
                                t1=(b[1] - 1) / se[1], p1=p_two_sided((b[1] - 1) / se[1], dof),
                                t0=b[1] / se[1], p0=p_two_sided(b[1] / se[1], dof),
                                corr=float(np.corrcoef(r["REGN"], r[mkt])[0, 1]))
    out["betas"] = betas
    # monthly 5y performance vs S&P total return
    k, r = rets(["REGN", "idx_SP500TR"], "M", dt.date(2021, 12, 31))
    rfm = np.array([np.mean([v for d, v in irx.items() if (d.year, d.month) == kk]) / 100 / 12 for kk in k])
    y, m = r["REGN"] - rfm, r["idx_SP500TR"] - rfm
    b, se, r2, dof, e = ols(y, [m])
    act = r["REGN"] - r["idx_SP500TR"]
    out["perf"] = dict(n=len(k), alpha_ann=b[0] * 12, alpha_t=b[0] / se[0], alpha_p=p_two_sided(b[0] / se[0], dof),
                       beta=b[1], r2=r2,
                       ir=act.mean() / act.std(ddof=1) * math.sqrt(12),
                       te=act.std(ddof=1) * math.sqrt(12),
                       act_mean_ann=act.mean() * 12,
                       act_t=act.mean() / (act.std(ddof=1) / math.sqrt(len(act))),
                       act_p=p_two_sided(act.mean() / (act.std(ddof=1) / math.sqrt(len(act))), len(act) - 1),
                       treynor=y.mean() * 12 / b[1], treynor_blume=y.mean() * 12 / (0.67 * b[1] + 0.33))
    # correlation matrix
    names = ["REGN", "idx_GSPC", "XBI", "IBB", "AMGN", "GILD", "VRTX", "ABBV", "BIIB", "BMY"]
    for label, freq, start in (("m5y", "M", dt.date(2021, 12, 31)), ("d1y", "D", dt.date(2025, 12, 31))):
        k, r = rets(names, freq, start)
        M = np.corrcoef(np.array([r[n] for n in names]))
        out["corr_" + label] = {n: float(M[0, i]) for i, n in enumerate(names)}
        out["vol_" + label] = {n: float(r[n].std(ddof=1) * math.sqrt(252 if freq == "D" else 12)) for n in names}
        if label == "m5y":
            peers = names[4:]
            out["avg_pair_peer"] = float(np.mean([M[i, j] for i in range(4, 10) for j in range(i + 1, 10)]))
    # time-series diagnostics
    k, r = rets(["REGN"], "D", dt.date(2021, 12, 31))
    x = r["REGN"]
    ac1 = float(np.corrcoef(x[:-1], x[1:])[0, 1])
    lp = [math.log(PX["REGN"][d]) for d in sorted(PX["REGN"]) if d >= dt.date(2021, 12, 31)]
    out["ts"] = dict(ac1=ac1, ac1_se=1 / math.sqrt(len(x)), adf_px=adf(lp), adf_ret=adf(x))
    # Carhart 4-factor, monthly, to last factor month
    f3 = load_ff("F-F_Research_Data_Factors_CSV.zip", 4)
    mom = load_ff("F-F_Momentum_Factor_CSV.zip", 1)
    k, r = rets(["REGN"], "M", dt.date(2021, 12, 31))
    idx = [i for i, kk in enumerate(k) if kk in f3 and kk in mom]
    y = np.array([r["REGN"][i] - f3[k[i]][3] for i in idx])
    F = [np.array([f3[k[i]][j] for i in idx]) for j in range(3)] + [np.array([mom[k[i]][0] for i in idx])]
    b, se, r2, dof, e = ols(y, F)
    out["ff4"] = dict(n=len(idx), last=k[idx[-1]], b=b, se=se, r2=r2,
                      adj_r2=1 - (1 - r2) * (len(y) - 1) / dof,
                      p=[p_two_sided(b[i] / se[i], dof) for i in range(len(b))])
    b1, se1, r21, dof1, e1 = ols(y, F[:1])
    out["capm_ff"] = dict(beta=b1[1], r2=r21)
    return out


# ---------------------------------------------------------------- B. operating model
YEARS = list(range(2027, 2038))          # t = 1..11 ; 2037 = terminal base year
NY = len(YEARS)

# Dupixent global net sales before loss of exclusivity ($B).  Anchors: Q3'26 6.54 (US 5.06 / ROW 1.48),
# FY25 17.8, Sanofi target >EUR25B by 2030, analyst consensus EUR24.2B (Jul-2026).  JUDGMENT paths.
DUPI = {
    "bear": [27.2, 28.8, 29.6, 30.0, 30.3, 30.6, 30.9, 31.2, 31.5, 31.8, 32.1],
    "base": [28.3, 31.4, 33.6, 35.2, 36.3, 37.2, 38.0, 38.7, 39.4, 40.2, 41.0],
    "bull": [29.5, 34.0, 37.5, 40.0, 42.0, 43.5, 44.8, 46.0, 47.0, 48.0, 49.0],
}
US_SHARE = 0.77                          # Q3'26 5,064 / 6,540 (8-K ex99.1)
TAKE_US = 2.5749 / (5.0641 + 0.84 * 1.4764)     # calibrated to Q3'26 Sanofi profit share
TAKE_ROW = 0.84 * TAKE_US                        # 42% vs 50% contractual split
IRA_CUT = 0.07                           # JUDGMENT: US net price effect from 2031 (Part D gross $2.49B 2024)
LOE = {"early": (2031.5, 2033.0), "base": (2032.0, 2033.0), "late": (2034.0, 2034.0)}
ERO_US = {  # share of pre-LOE sales kept in years 1..5 after biosimilar entry
    "vmild": [.92, .82, .73, .66, .60], "mild": [.85, .68, .55, .47, .42], "base": [.68, .42, .28, .22, .18],
    "severe": [.55, .28, .16, .12, .10], "vsevere": [.45, .20, .10, .08, .07]}
ERO_ROW = {
    "vmild": [.95, .88, .82, .77, .73], "mild": [.90, .80, .72, .66, .62], "base": [.80, .63, .52, .46, .42],
    "severe": [.68, .45, .35, .30, .27], "vsevere": [.55, .32, .24, .20, .18]}


def remaining(year, start, prof):
    tot = 0.0
    for m in range(12):
        tau = year + (m + 0.5) / 12 - start
        if tau < 0:
            tot += 1.0
        else:
            k = int(tau)
            tot += prof[k] if k < 5 else prof[4] * 0.95 ** (k - 4)
    return tot / 12


# other marketed lines, FY2027..FY2037 ($B). JUDGMENT anchored on Q3'26 run-rates (8-K ex99.1)
EYLEA_HD = [3.00, 3.20, 3.30, 3.30, 3.20, 2.80, 2.30, 1.90, 1.60, 1.40, 1.25]
EYLEA_2 = [1.05, .75, .58, .47, .40, .35, .30, .26, .23, .20, .18]
BAYER = [.72, .62, .55, .50, .45, .40, .36, .32, .29, .26, .24]
LIBTAYO = [2.65, 3.10, 3.45, 3.70, 3.85, 3.90, 3.90, 3.80, 3.50, 2.30, 1.60]   # US composition patent 2035
OTHER_PROD = [.75, .85, .90, .95, .95, .95, .90, .86, .82, .78, .74]   # Praluent US, Evkeeza, Lynozyfic, other
NEW_APPROVED = [.15, .35, .55, .75, .95, 1.10, 1.20, 1.25, 1.25, 1.25, 1.25]  # Livsayis + Pasatru
OTHER_REV = [1.10, 1.12, 1.15, 1.17, 1.19, 1.21, 1.23, 1.25, 1.27, 1.29, 1.31]
MFG_NET = -0.20          # reimbursement revenue less collaboration manufacturing cost (Q3 x4)
MFG_REV = 0.82           # reimbursement revenue (only for revenue total / NWC)
COGS = 0.17              # GAAP COGS / product sales (Q3'26 = 17.8% incl. amortisation)
NEW_APPROVED_MARGIN = 0.70
RD = [7.50, 7.90, 8.10, 8.20, 8.10]                  # GAAP R&D $B, FY27..FY31
RD_PCT = [.32, .32, .31, .29, .27]                   # FY32..FY36 R&D / revenue glide after Dupixent LOE
RD_TERM_PCT = 0.25       # Damodaran Jan-2026 pharma R&D/sales 20.9%; REGN structurally higher
# from 2032 the intensity is applied to the average of scenario revenue and base-case revenue
# (management reacts to erosion only partly)
IPRD = [.25] * 5 + [.15] * 5 + [.10]
SGA = [2.95, 3.10, 3.20, 3.30, 3.35, 3.10, 2.90, 2.80, 2.75, 2.75, 2.60]
CAPEX = [1.10, 1.15, 1.15, 1.10, 1.05, 1.00, .95, .90, .90, .90]   # FY26 guide 1.05-1.10
DA = [.60, .67, .74, .80, .85, .85, .85, .85, .87, .88]
NWC_RATE = 0.30
# unnamed next-wave products funded by R&D already charged in this model
NW_PEAK = {"low": 2.0, "base": 5.0, "high": 9.0}
NW_RAMP = [0, 0, 0, 0, .05, .12, .25, .40, .55, .70, .85]
NW_MARGIN = 0.65


def marketed_revenue(traj, loe, ero):
    us0, row0 = LOE[loe] if isinstance(loe, str) else loe
    rows = []
    for i, yr in enumerate(YEARS):
        g = DUPI[traj][i]
        us = g * US_SHARE * (1 - (IRA_CUT if yr >= 2031 else 0))
        row = g * (1 - US_SHARE)
        ru, rr = remaining(yr, us0, ERO_US[ero]), remaining(yr, row0, ERO_ROW[ero])
        # profit margin compresses as sales erode (fixed selling and manufacturing cost)
        share = us * ru * TAKE_US * (1 - 0.15 * (1 - ru)) + row * rr * TAKE_ROW * (1 - 0.15 * (1 - rr))
        prod = EYLEA_HD[i] + EYLEA_2[i] + LIBTAYO[i] + OTHER_PROD[i]
        rows.append(dict(year=yr, dupi=us * ru + row * rr, share=share, prod=prod, bayer=BAYER[i],
                         newap=NEW_APPROVED[i], oth=OTHER_REV[i]))
    return rows


def _mrev(x):
    return x["share"] + x["prod"] + x["bayer"] + x["newap"] + x["oth"]


def cashflows(traj="base", loe="base", ero="base", nw="base", nw_peak=None, rd_scale=1.0, tax=TAX,
              ebit_adj=None):
    """returns dict with FCFF[1..11] (index 0..10), NOPAT_11 and detail rows"""
    base_rows = marketed_revenue("base", "base", "base")
    rows = marketed_revenue(traj, loe, ero)
    peak = NW_PEAK[nw] if nw_peak is None else nw_peak
    fcff, prev_rev = [], None
    q3_runrate_rev = 20.46           # 5.1158 x 4
    prev_rev = None
    for i, x in enumerate(rows):
        n = peak * NW_RAMP[i]
        rev = _mrev(x) + MFG_REV + n
        contrib = (x["share"] + x["bayer"] + x["prod"] * (1 - COGS) + x["newap"] * NEW_APPROVED_MARGIN
                   + x["oth"] + MFG_NET + n * NW_MARGIN)
        if i < 5:
            rd = RD[i] * rd_scale
        elif i < 10:
            base_rev = _mrev(base_rows[i]) + MFG_REV + NW_PEAK["base"] * NW_RAMP[i]
            rd = RD_PCT[i - 5] * 0.5 * (rev + base_rev) * rd_scale
        else:
            rd = RD_TERM_PCT * rev * rd_scale
        ebit = contrib - rd - IPRD[i] - SGA[i] - (ebit_adj[i] if ebit_adj else 0.0)
        nopat = ebit * (1 - tax)
        x.update(newwave=n, revenue=rev, rd=rd, sga=SGA[i], ebit=ebit, nopat=nopat)
        if i < 10:
            dnwc = NWC_RATE * (rev - (prev_rev if prev_rev is not None else q3_runrate_rev))
            f = nopat - (CAPEX[i] - DA[i]) - dnwc
            x.update(dnwc=dnwc)
        else:
            f = nopat * (1 - G / RONIC)
        x["fcff"] = f
        prev_rev = rev
        fcff.append(f)
    return dict(fcff=np.array(fcff), rows=rows)


# ---------------------------------------------------------------- C. named pipeline
# name: (global peak sales, REGN pre-tax margin on those sales, launch, ramp yrs, loe, probability, label)
ASSETS = {
    "nextgen": (9.0, 0.40, 2032, 6, 2045, 0.60, "long-acting IL-13 / IL-4Ra / IL-4xIL-13 (50/50 with Sanofi)"),
    "fxi": (2.5, 0.62, 2030, 6, 2042, 0.55, "Factor XI antibodies"),
    "itepe": (2.0, 0.40, 2030, 5, 2040, 0.25, "itepekimab COPD"),
    "linvo": (1.0, 0.65, 2029, 5, 2041, 0.60, "linvoseltamab earlier lines (incremental)"),
    "odro": (0.6, 0.65, 2027, 5, 2039, 0.80, "odronextamab US"),
    "obesity": (2.0, 0.45, 2032, 6, 2044, 0.20, "olatorepatide / trevogrumab"),
    "mash": (2.0, 0.50, 2032, 6, 2044, 0.25, "CIDEB siRNA (MASH)"),
    "allergy": (0.8, 0.62, 2029, 5, 2041, 0.55, "cat / birch allergy antibodies"),
}
NAMES = list(ASSETS)
NEXTGEN_INCREMENTAL = 0.75     # part of its sales that is not taken from still-branded Dupixent
MILESTONE_GIVEN_SUCCESS = 7.0 * 0.55     # Sanofi up to $7B; JUDGMENT 55% collected if programme works
PIPE_YEARS = list(range(2027, 2051))


def asset_cf(name, loe="base", peak_scale=1.0, tax=TAX):
    """after-tax cash flow by year if the asset succeeds"""
    peak, mar, launch, ramp, loe_y, pos, _ = ASSETS[name]
    us0 = (LOE[loe] if isinstance(loe, str) else loe)[0]
    out = []
    for yr in PIPE_YEARS:
        s = 0.0
        if yr >= launch:
            s = peak * peak_scale * min(1.0, (yr - launch + 1) / ramp)
        if yr >= loe_y:
            k = yr - loe_y
            s *= [0.6, 0.4, 0.3, 0.25][k] if k < 4 else 0.25 * 0.9 ** (k - 3)
        e = s * mar
        if name == "nextgen":
            e *= NEXTGEN_INCREMENTAL
            if yr + 0.5 < us0:          # before Dupixent LOE most sales are switches from Dupixent
                e *= 0.4
            if 2029 <= yr <= 2036:
                e += MILESTONE_GIVEN_SUCCESS / 8
        out.append(e * (1 - tax))
    return np.array(out)


# ---------------------------------------------------------------- valuation maths
def pv_block(fcff, r, mid=True):
    off = 0.5 if mid else 0.0
    pv = sum(fcff[t - 1] / (1 + r) ** (t - off) for t in range(1, 11))
    tv = fcff[10] / (r - G)
    pvtv = tv / (1 + r) ** (10 - off)
    return pv, pvtv, tv


def pv_asset(cf, r, mid=True):
    off = 0.5 if mid else 0.0
    return sum(c / (1 + r) ** (i + 1 - off) for i, c in enumerate(cf))


# year-5 mechanics (package + VS2 1.4)
DIL_PA = (SHARES / 114.0) ** (1 / 3) - 1          # 114M three years ago -> 105.6M
SHARES5 = SHARES * (1 + DIL_PA) ** 5
BUYBACK = (2.235 + 2.603 + 3.439) / 3             # 3-year average (package section D)
DPS_A = 0.94 * 4                                  # $ per share per year
CASH_YIELD = 0.175 * 4 / 18.86                    # non-GAAP other income Q3'26 x4 / cash+securities


def cash5(flows5, buyback=BUYBACK):
    c = BRIDGE
    sh = SHARES
    divs = 0.0
    for t in range(5):
        sh_next = sh * (1 + DIL_PA) if buyback > 0 else sh
        div = DPS_A * (sh + sh_next) / 2 / 1000
        c = c * (1 + CASH_YIELD * (1 - TAX)) + flows5[t] - buyback - div
        divs += div
        sh = sh_next
    return c, divs


def v5_block(fcff, r, mid=True):
    off = 0.5 if mid else 0.0
    pv = sum(fcff[t - 1] / (1 + r) ** (t - 5 - off) for t in range(6, 11))
    tv = fcff[10] / (r - G)
    return pv + tv / (1 + r) ** (5 - off)


def v5_asset(cf, r, mid=True):
    off = 0.5 if mid else 0.0
    return sum(c / (1 + r) ** (i + 1 - 5 - off) for i, c in enumerate(cf) if i >= 5)


# ---------------------------------------------------------------- D. scenario tree
P_LOE = {"early": 0.20, "base": 0.55, "late": 0.25}
P_ERO = {"mild": 0.25, "base": 0.50, "severe": 0.25}
P_TRAJ = {"bear": 0.25, "base": 0.50, "bull": 0.25}
P_NW = {"low": 0.30, "base": 0.45, "high": 0.25}
POS_MULT = {"low": 0.75, "base": 1.00, "high": 1.30}   # probability-weighted mean = 1.0


def tree(r=WACC, mid=True, p_loe=P_LOE, p_ero=P_ERO, p_traj=P_TRAJ, p_nw=P_NW, pipe=True,
         nw_peaks=None, rd_scale=1.0, tax=TAX, ebit_adj=None):
    """exact enumeration. returns arrays prob, v0 ($/sh), v5 ($/sh), labels, v5nobb"""
    probs, v0, v5, v5n, lab = [], [], [], [], []
    masks = np.array(list(itertools.product([0, 1], repeat=len(NAMES))), float)
    cache_asset = {}
    for loe, pl in p_loe.items():
        if pl == 0:
            continue
        cfs = np.array([asset_cf(n, loe, tax=tax) for n in NAMES])      # 8 x years
        a0 = np.array([pv_asset(c, r, mid) for c in cfs])
        a5 = np.array([v5_asset(c, r, mid) for c in cfs])
        for ero, pe in p_ero.items():
            for traj, pt in p_traj.items():
                for nw, pn in p_nw.items():
                    if pe * pt * pn == 0:
                        continue
                    cf = cashflows(traj, loe, ero, nw, tax=tax, rd_scale=rd_scale, ebit_adj=ebit_adj,
                                   nw_peak=None if nw_peaks is None else nw_peaks[nw])
                    pv, pvtv, tv = pv_block(cf["fcff"], r, mid)
                    base0 = pv + pvtv + BRIDGE
                    base5 = v5_block(cf["fcff"], r, mid)
                    pos = np.array([min(0.95, ASSETS[n][5] * POS_MULT[nw]) for n in NAMES])
                    if not pipe:
                        pos = pos * 0
                    pm = np.prod(np.where(masks == 1, pos, 1 - pos), axis=1)
                    val0 = base0 + masks @ a0
                    f5 = cf["fcff"][:5][None, :] + masks @ cfs[:, :5]
                    c5 = np.full(len(masks), BRIDGE)
                    sh = SHARES
                    for t in range(5):
                        shn = sh * (1 + DIL_PA)
                        c5 = c5 * (1 + CASH_YIELD * (1 - TAX)) + f5[:, t] - BUYBACK - DPS_A * (sh + shn) / 2 / 1000
                        sh = shn
                    cn = np.full(len(masks), BRIDGE)
                    for t in range(5):
                        cn = cn * (1 + CASH_YIELD * (1 - TAX)) + f5[:, t] - DPS_A * SHARES / 1000
                    eq5 = base5 + masks @ a5
                    w = pl * pe * pt * pn * pm
                    keep = w > 0
                    probs.append(w[keep])
                    v0.append(val0[keep] / SHARES * 1000)
                    v5.append(((eq5 + c5) / SHARES5 * 1000)[keep])
                    v5n.append(((eq5 + cn) / SHARES * 1000)[keep])
                    lab.extend([(loe, ero, traj, nw)] * int(keep.sum()))
    return (np.concatenate(probs), np.concatenate(v0), np.concatenate(v5), np.concatenate(v5n), lab)


def ev(t, col=1):
    return float(np.dot(t[0], t[col]) / t[0].sum())


def pct(t, q, col=1):
    o = np.argsort(t[col])
    c = np.cumsum(t[0][o]) / t[0].sum()
    return float(t[col][o][min(np.searchsorted(c, q), len(o) - 1)])


def prob_below(t, x, col=1):
    return float(t[0][t[col] < x].sum() / t[0].sum())


def main():
    global G
    P = lambda *a: print(*a)
    # ---- A
    m = risk_metrics()
    P("=== A. RISK METRICS (to 2026-12-31) ===")
    for (name, yrs) in [(n, y) for y in (1, 3, 5) for n in ("REGN", "idx_SP500TR", "XBI")]:
        d = m[(name, yrs)]
        P("%-12s %dy n=%d CAGR %+.1f%% vol %.1f%% Sharpe %.2f Sortino %.2f MDD %.1f%% VaR95h %.2f%% VaR95p %.2f%% CVaR95 %.2f%% rf %.2f%%"
          % (name, yrs, d["n"], d["cagr"] * 100, d["vol"] * 100, d["sharpe"], d["sortino"], d["mdd"] * 100,
             d["var_hist"] * 100, d["var_par"] * 100, d["cvar"] * 100, d["rf"] * 100))
    for k, d in m["betas"].items():
        P("beta %-11s n=%4d raw %.3f se %.3f Blume %.3f corr %.3f R2 %.3f  H0:b=1 t=%.2f p=%.2g  H0:b=0 t=%.2f p=%.2g"
          % (k, d["n"], d["beta"], d["se"], d["blume"], d["corr"], d["r2"], d["t1"], d["p1"], d["t0"], d["p0"]))
    pf = m["perf"]
    P("5y monthly vs SPXTR n=%d alpha %.2f%% (t %.2f p %.2f) beta %.3f R2 %.3f IR %.2f TE %.1f%% active %.2f%% (t %.2f p %.2f) Treynor raw %.2f Blume %.3f"
      % (pf["n"], pf["alpha_ann"] * 100, pf["alpha_t"], pf["alpha_p"], pf["beta"], pf["r2"], pf["ir"], pf["te"] * 100,
         pf["act_mean_ann"] * 100, pf["act_t"], pf["act_p"], pf["treynor"], pf["treynor_blume"]))
    for k in ("m5y", "d1y"):
        P("corr REGN " + k, {n: round(v, 2) for n, v in m["corr_" + k].items()})
        P("vol " + k, {n: round(v * 100, 1) for n, v in m["vol_" + k].items()})
    P("avg pairwise corr among 6 peers m5y %.2f" % m["avg_pair_peer"])
    ts = m["ts"]
    P("AC1 daily %.3f (se %.3f)  ADF logprice t=%.2f lag %d ; ADF returns t=%.2f lag %d"
      % (ts["ac1"], ts["ac1_se"], ts["adf_px"][0], ts["adf_px"][1], ts["adf_ret"][0], ts["adf_ret"][1]))
    f = m["ff4"]
    P("Carhart n=%d last %s R2 %.3f adjR2 %.3f ; CAPM(FF mkt) beta %.3f R2 %.3f" %
      (f["n"], f["last"], f["r2"], f["adj_r2"], m["capm_ff"]["beta"], m["capm_ff"]["r2"]))
    for i, nm in enumerate(["alpha(m)", "Mkt-RF", "SMB", "HML", "MOM"]):
        P("   %-9s %.4f se %.4f t %.2f p %.3f" % (nm, f["b"][i], f["se"][i], f["b"][i] / f["se"][i], f["p"][i]))

    # peers cross-check (package table G)
    peers = {"fpe": (19.52, 12.76), "evebitda": (16.21, 15.59), "evsales": (7.38, 5.21), "evfcf": (27.92, 23.0)}
    EV_SA, NETCASH = 87.0, BRIDGE
    P("\n=== peer multiple cross-check (not part of FV) ===")
    P("fwd P/E implied $%.0f" % (PRICE * peers["fpe"][0] / peers["fpe"][1]))
    for k in ("evebitda", "evsales", "evfcf"):
        med, own = peers[k]
        P("%s implied $%.0f" % (k, (EV_SA / own * med + NETCASH) / SHARES * 1000))

    # ---- base path detail
    P("\n=== B. BASE PATH (traj/loe/erosion/next-wave all base) ===")
    cf = cashflows()
    P("year  dupi  share  prod  bayer newap oth  newwv  revenue  rd   ebit  margin  fcff")
    for x in cf["rows"]:
        P("%d %5.1f %6.2f %5.2f %5.2f %5.2f %4.2f %5.2f %7.2f %5.2f %5.2f %5.1f%% %5.2f" %
          (x["year"], x["dupi"], x["share"], x["prod"], x["bayer"], x["newap"], x["oth"], x["newwave"],
           x["revenue"], x["rd"], x["ebit"], x["ebit"] / x["revenue"] * 100, x["fcff"]))
    pv, pvtv, tv = pv_block(cf["fcff"], WACC)
    P("PV explicit %.2f  TV %.2f PV(TV) %.2f  TV share of marketed EV %.0f%%" % (pv, tv, pvtv, pvtv / (pv + pvtv) * 100))
    e27 = cf["rows"][0]
    interest = 0.70
    sbc_amort = 1.006 + 0.19
    ni = (e27["ebit"] + sbc_amort + interest) * (1 - TAX)
    P("FY27 check: revenue %.1f (consensus 18.3-20.4) ; model non-GAAP-like EPS $%.1f (consensus ~70-73)"
      % (e27["revenue"], ni / 106.0 * 1000))
    cr = cashflows()["rows"]
    # calibration Q3'26
    q3 = 1.8053 + 2.5749 + 0.2115 + 0.2044 + 0.0097 + 0.310 - 0.3217 - 0.2519 - 1.7947 - 0.0215 - 0.6778
    P("Q3'26 EBIT rebuild %.3f vs reported 2.048 ; take_us %.4f take_row %.4f" % (q3, TAKE_US, TAKE_ROW))

    P("\n=== C. NAMED PIPELINE (LOE base) ===")
    tot = 0.0
    for n in NAMES:
        v = pv_asset(asset_cf(n), WACC)
        pos = ASSETS[n][5]
        tot += v * pos
        P("%-8s peak %.1f margin %.2f launch %d PoS %.2f  NPV|success $%.0f/sh  rNPV $%.0f/sh"
          % (n, ASSETS[n][0], ASSETS[n][1], ASSETS[n][2], pos, v / SHARES * 1000, v * pos / SHARES * 1000))
    P("total rNPV %.2f B = $%.0f/sh ; milestones|success PV %.2f B" %
      (tot, tot / SHARES * 1000,
       pv_asset(np.array([MILESTONE_GIVEN_SUCCESS / 8 * (1 - TAX) if 2029 <= y <= 2036 else 0 for y in PIPE_YEARS]), WACC)))

    # ---- D
    t = tree()
    FV = ev(t)
    FV5 = ev(t, 2)
    P("\n=== D. SCENARIO TREE  branches=%d prob=%.6f ===" % (len(t[0]), t[0].sum()))
    P("FV (P-W EV, mid-year) $%.2f ; MOS %.1f%%" % (FV, (FV - PRICE) / FV * 100))
    te = tree(mid=False)
    P("FV end-year $%.2f ; MOS %.1f%%" % (ev(te), (ev(te) - PRICE) / ev(te) * 100))
    for q in (0.05, 0.10, 0.25, 0.50, 0.75, 0.90, 0.95):
        P("  P%02d  $%.0f" % (int(q * 100), pct(t, q)))
    sd = math.sqrt(np.dot(t[0], (t[1] - FV) ** 2))
    skew = float(np.dot(t[0], (t[1] - FV) ** 3) / sd ** 3)
    P("sd $%.0f skew %.2f min $%.0f max $%.0f" % (sd, skew, t[1].min(), t[1].max()))
    for lbl, x in (("price", PRICE), ("0.85x price", 0.85 * PRICE), ("0.70x", 0.7 * PRICE),
                   ("price/0.85 (MOS>=15%)", PRICE / 0.85), ("stop 482", 482.0), ("cost 602", 602.0)):
        P("  P(V < %s = $%.0f) = %.1f%%" % (lbl, x, prob_below(t, x) * 100))
    below = t[1] < PRICE
    P("E[V | V<price] $%.0f ; E[V | V>=price] $%.0f" %
      (np.dot(t[0][below], t[1][below]) / t[0][below].sum(), np.dot(t[0][~below], t[1][~below]) / t[0][~below].sum()))
    # waterfall
    marketed = 0.0
    for loe, pl in P_LOE.items():
        for ero, pe in P_ERO.items():
            for traj, pt in P_TRAJ.items():
                for nw, pn in P_NW.items():
                    a, b, c = pv_block(cashflows(traj, loe, ero, nw)["fcff"], WACC)
                    marketed += pl * pe * pt * pn * (a + b)
    nopipe = ev(tree(pipe=False))
    nonw = ev(tree(nw_peaks={"low": 0, "base": 0, "high": 0}))
    P("waterfall $/sh: operating (marketed+next-wave, after all R&D) %.0f ; named pipeline %.0f ; bridge %.0f"
      % (marketed / SHARES * 1000, FV - nopipe, BRIDGE / SHARES * 1000))
    P("   of which unnamed next-wave = %.0f/sh" % (FV - nonw))
    ev_pw = FV * SHARES / 1000 - BRIDGE
    # TV share probability weighted
    tvs = 0.0
    for loe, pl in P_LOE.items():
        for ero, pe in P_ERO.items():
            for traj, pt in P_TRAJ.items():
                for nw, pn in P_NW.items():
                    a, b, c = pv_block(cashflows(traj, loe, ero, nw)["fcff"], WACC)
                    tvs += pl * pe * pt * pn * b
    P("P-W PV(TV) %.1f B ; EV %.1f B ; TV/EV %.0f%%" % (tvs, ev_pw, tvs / ev_pw * 100))

    P("\n--- conditional FV (other dimensions at tree probabilities) ---")
    for dim, probs, key in ((0, P_LOE, "loe"), (1, P_ERO, "erosion"), (2, P_TRAJ, "dupixent path"), (3, P_NW, "R&D productivity")):
        labs = np.array([l[dim] for l in t[4]])
        for s in probs:
            sel = labs == s
            P("  %-17s %-6s p=%.2f  FV $%.0f   P(V<price) %.0f%%" % (key, s, probs[s],
              np.dot(t[0][sel], t[1][sel]) / t[0][sel].sum(), t[0][sel & below].sum() / t[0][sel].sum() * 100))
    for n in NAMES:
        v = pv_asset(asset_cf(n), WACC) / SHARES * 1000
        pos = ASSETS[n][5]
        P("  asset %-8s success %+.0f  fail %+.0f (vs FV)" % (n, v * (1 - pos), -v * pos))

    # probability-weighted present value by line item ($/share), explicit years plus terminal
    keys = ["dupixent", "eylea", "libtayo", "other", "nextwave", "rd", "sga_iprd", "tax", "reinvest"]
    acc = {k: 0.0 for k in keys}
    disc = np.array([1 / (1 + WACC) ** (t - 0.5) for t in range(1, 11)])
    for loe, pl in P_LOE.items():
        for ero, pe in P_ERO.items():
            for traj, pt in P_TRAJ.items():
                for nw, pn in P_NW.items():
                    c = cashflows(traj, loe, ero, nw)
                    lines = {k: [] for k in keys}
                    for i, x in enumerate(c["rows"]):
                        eylea = EYLEA_HD[i] * (1 - COGS) + EYLEA_2[i] * (1 - COGS) + x["bayer"]
                        lib = LIBTAYO[i] * (1 - COGS)
                        oth = (OTHER_PROD[i] * (1 - COGS) + x["newap"] * NEW_APPROVED_MARGIN + x["oth"] + MFG_NET)
                        lines["dupixent"].append(x["share"])
                        lines["eylea"].append(eylea)
                        lines["libtayo"].append(lib)
                        lines["other"].append(oth)
                        lines["nextwave"].append(x["newwave"] * NW_MARGIN)
                        lines["rd"].append(-x["rd"])
                        lines["sga_iprd"].append(-x["sga"] - IPRD[i])
                        lines["tax"].append(-x["ebit"] * TAX)
                        lines["reinvest"].append(x["fcff"] - x["nopat"])
                    for k in keys:
                        arr = np.array(lines[k])
                        # terminal cash flow = NOPAT_11 x (1 - g/RONIC): scale every line, reinvest line holds 0
                        term = 0.0 if k == "reinvest" else arr[10] * (1 - G / RONIC)
                        val = arr[:10] @ disc + term / (WACC - G) / (1 + WACC) ** 9.5
                        acc[k] += pl * pe * pt * pn * val
    P("P-W PV by line ($/share): " + ", ".join("%s %.0f" % (k, acc[k] / SHARES * 1000) for k in keys))
    P("   sum of lines %.0f/sh (equals operating block)" % (sum(acc.values()) / SHARES * 1000))

    # ---- E year 5
    P("\n=== E. YEAR 5 (end-2031) ===")
    ke = (WACC - 0.025 * 0.0623 * (1 - TAX)) / 0.975
    P("shares5 %.1f M (dilution %.2f%%/yr) ; buyback %.2f B/yr ; cash yield %.2f%% ; Ke %.2f%%"
      % (SHARES5, DIL_PA * 100, BUYBACK, CASH_YIELD * 100, ke * 100))
    P("FV5 $%.2f ; price CAGR to FV5 %.2f%% ; + dividend yield %.2f%% = %.2f%%"
      % (FV5, ((FV5 / PRICE) ** 0.2 - 1) * 100, DPS_A / PRICE * 100,
         (((FV5 / PRICE) ** 0.2 - 1) + DPS_A / PRICE) * 100))
    for q in (0.10, 0.25, 0.50, 0.75, 0.90):
        P("  FV5 P%02d $%.0f  (%.1f%%/yr)" % (int(q * 100), pct(t, q, 2), ((max(pct(t, q, 2), 1) / PRICE) ** .2 - 1) * 100))
    P("  P(FV5 < price) %.1f%%" % (prob_below(t, PRICE, 2) * 100))
    spx_er = 0.0496 + 0.0462
    P("  S&P500 implied expected return (Damodaran 1-Dec-26: 4.96+4.62) %.2f%% -> P(annual return of value < that) %.1f%%"
      % (spx_er * 100, prob_below(t, PRICE * (1 + spx_er - DPS_A / PRICE) ** 5, 2) * 100))
    P("FV5 without any buyback (shares flat) $%.2f" % ev(t, 3))
    P("FV5 end-year convention $%.2f" % ev(te, 2))
    eq0, eq5 = FV * SHARES / 1000, FV5 * SHARES5 / 1000
    dist = sum((BUYBACK + DPS_A * SHARES * (1 + DIL_PA) ** (i + .5) / 1000) * (1 + ke) ** (4.5 - i) for i in range(5))
    P("consistency: Equity0 %.1f ; Equity0*(1+Ke)^5 - FV(distributions) = %.1f ; model Equity5 %.1f ; gap %.1f%%"
      % (eq0, eq0 * (1 + ke) ** 5 - dist, eq5, (eq5 / (eq0 * (1 + ke) ** 5 - dist) - 1) * 100))

    # ---- sensitivities
    P("\n=== SENSITIVITIES ===")
    for w in (WACC_LO, WACC, WACC_HI):
        a, b = tree(r=w), tree(r=w, mid=False)
        row = ["WACC %.2f%%: mid $%.0f (MOS %.0f%%) end $%.0f ; FV5 $%.0f ; P(V<P) %.0f%%" %
               (w * 100, ev(a), (ev(a) - PRICE) / ev(a) * 100, ev(b), ev(a, 2), prob_below(a, PRICE) * 100)]
        for loe in ("early", "base", "late"):
            c = tree(r=w, p_loe={loe: 1.0})
            d = tree(r=w, mid=False, p_loe={loe: 1.0})
            row.append("   LOE %-5s mid $%.0f end $%.0f FV5 $%.0f P(V<P) %.0f%%" % (loe, ev(c), ev(d), ev(c, 2), prob_below(c, PRICE) * 100))
        P("\n".join(row))

    P("\n--- 5x5: US biosimilar entry x erosion depth (FV/share, mid-year, WACC 8.22%) ---")
    us_list = [2031.5, 2032.0, 2033.0, 2034.0, 2035.0]
    eros = ["vmild", "mild", "base", "severe", "vsevere"]
    P("US\\ero " + " ".join("%8s" % e for e in eros))
    for us in us_list:
        eu = 2033.0 if us <= 2033 else 2034.0
        key = "x%.1f" % us
        LOE[key] = (us, eu)
        vals = [ev(tree(p_loe={key: 1.0}, p_ero={e: 1.0})) for e in eros]
        P("%6.1f " % us + " ".join("%8.0f" % v for v in vals))
    for us in us_list:
        LOE.pop("x%.1f" % us)

    P("\n--- WACC x TGR (tree FV, mid-year) ---")
    g0 = G
    for w in (0.0677, 0.0750, 0.0822, 0.0900, 0.0968):
        line = []
        for gg in (0.015, 0.020, 0.025, 0.030):
            G = gg
            line.append(ev(tree(r=w)))
        G = g0
        P("  %.2f%% " % (w * 100) + " ".join("%7.0f" % v for v in line))

    P("\n--- one-at-a-time judgment calls (tree FV) ---")

    def alt(label, **patch):
        saved = {k: globals()[k] for k in patch}
        globals().update(patch)
        v = ev(tree())
        globals().update(saved)
        P("  %-52s $%.0f  (%+.1f%%)" % (label, v, (v / FV - 1) * 100))

    for label, kw in (("LOE probs equal thirds", dict(p_loe={"early": 1 / 3, "base": 1 / 3, "late": 1 / 3})),
                      ("erosion probs 10/40/50 (harsher)", dict(p_ero={"mild": .10, "base": .40, "severe": .50})),
                      ("erosion probs 50/40/10 (softer)", dict(p_ero={"mild": .50, "base": .40, "severe": .10})),
                      ("Dupixent path 50/40/10 bear-heavy", dict(p_traj={"bear": .50, "base": .40, "bull": .10})),
                      ("Dupixent path 10/40/50 bull-heavy", dict(p_traj={"bear": .10, "base": .40, "bull": .50})),
                      ("next-wave peaks all zero (R&D unchanged)", dict(nw_peaks={"low": 0, "base": 0, "high": 0})),
                      ("R&D +10% with same output", dict(rd_scale=1.10)),
                      ("R&D -15% with same output", dict(rd_scale=0.85)),
                      ("tax 18%", dict(tax=0.18)),
                      ("near-term EBIT cut to consensus, fading (FY27-31)",
                       dict(ebit_adj=[1.25, 1.25, 1.0, 0.75, 0.5] + [0] * 6)),
                      ("EBIT -1.25B every year FY27-31", dict(ebit_adj=[1.25] * 5 + [0] * 6)),
                      ("EBIT -1.25B every year incl. terminal", dict(ebit_adj=[1.25] * 11))):
        v = ev(tree(**kw))
        P("  %-52s $%.0f  (%+.1f%%)" % (label, v, (v / FV - 1) * 100))
    alt("IRA cut 15% instead of 7%", IRA_CUT=0.15)
    alt("IRA cut 0%", IRA_CUT=0.0)
    alt("terminal R&D 20% of revenue", RD_TERM_PCT=0.20)
    alt("terminal R&D 30% of revenue", RD_TERM_PCT=0.30)
    alt("R&D glide flat at 32% of revenue through terminal", RD_PCT=[.32] * 5, RD_TERM_PCT=0.32)
    alt("next-gen incremental 100% (no cannibalisation)", NEXTGEN_INCREMENTAL=1.0)
    alt("next-gen incremental 50%", NEXTGEN_INCREMENTAL=0.5)
    nx = ASSETS["nextgen"]
    for pos_ in (0.30, 0.80):
        ASSETS["nextgen"] = nx[:5] + (pos_,) + nx[6:]
        v = ev(tree())
        P("  %-52s $%.0f  (%+.1f%%)" % ("next-gen PoS %.0f%% (base 60%%)" % (pos_ * 100), v, (v / FV - 1) * 100))
    ASSETS["nextgen"] = nx
    saved = dict(ASSETS)
    for label, mult in (("named pipeline PoS x0.5", 0.5), ("named pipeline peaks x0.5", None)):
        for n in NAMES:
            a = list(saved[n])
            if mult is None:
                a[0] *= 0.5
            else:
                a[5] *= mult
            ASSETS[n] = tuple(a)
        v = ev(tree())
        P("  %-52s $%.0f  (%+.1f%%)" % (label, v, (v / FV - 1) * 100))
        ASSETS.update(saved)

    # terminal without the locked growth: cash flow declines 2% a year, no reinvestment credit
    def fv_decline(gd):
        tot = 0.0
        for loe, pl in P_LOE.items():
            for ero, pe in P_ERO.items():
                for traj, pt in P_TRAJ.items():
                    for nw, pn in P_NW.items():
                        c = cashflows(traj, loe, ero, nw)
                        pv, _, _ = pv_block(c["fcff"], WACC)
                        tv = c["rows"][10]["nopat"] / (WACC - gd)
                        tot += pl * pe * pt * pn * (pv + tv / (1 + WACC) ** 9.5)
        pipe_val = sum(pl * sum(pv_asset(asset_cf(n, loe), WACC) * ASSETS[n][5] for n in NAMES)
                       for loe, pl in P_LOE.items())
        return (tot + pipe_val + BRIDGE) / SHARES * 1000
    P("  %-52s $%.0f" % ("terminal NOPAT declines 2%/yr (stress, not locked)", fv_decline(-0.02)))
    P("  %-52s $%.0f" % ("terminal NOPAT flat forever (g=0)", fv_decline(0.0)))
    P("\noption-implied 30-day move: IV 37.69%% -> +/-%.1f%% = +/-$%.0f ; realised 30d c-c 19.21%% -> +/-%.1f%%"
      % (37.69 * math.sqrt(30 / 365), PRICE * .3769 * math.sqrt(30 / 365), 19.21 * math.sqrt(30 / 365)))

    # reverse: what has to be true for FV = price
    P("\n--- market-implied ---")
    lo, hi = 0.0, 40.0
    for _ in range(40):
        md = (lo + hi) / 2
        v = ev(tree(nw_peaks={"low": md, "base": md, "high": md}))
        lo, hi = (md, hi) if v < PRICE else (lo, md)
    P("unnamed next-wave peak sales needed for FV=price: $%.1f B (tree mean used: $%.1f B)"
      % (lo, sum(NW_PEAK[k] * P_NW[k] for k in P_NW)))
    lo, hi = 0.03, 0.15
    for _ in range(40):
        md = (lo + hi) / 2
        v = ev(tree(r=md))
        lo, hi = (md, hi) if v > PRICE else (lo, md)
    P("discount rate that makes FV=price: %.2f%%" % (lo * 100))

    # ---- named scenarios for the note
    P("\n--- illustrative scenarios (pipeline at expected value) ---")
    for label, tr, lo_, er, nw in (("deep bear", "bear", "early", "severe", "low"),
                                   ("bear", "bear", "base", "base", "low"),
                                   ("base", "base", "base", "base", "base"),
                                   ("bull", "bull", "late", "mild", "base"),
                                   ("deep bull", "bull", "late", "mild", "high")):
        a = tree(p_loe={lo_: 1}, p_ero={er: 1}, p_traj={tr: 1}, p_nw={nw: 1})
        pr = P_LOE[lo_] * P_ERO[er] * P_TRAJ[tr] * P_NW[nw]
        P("  %-10s %s/%s/%s/%s  FV $%.0f  FV5 $%.0f  joint p %.3f" % (label, tr, lo_, er, nw, ev(a), ev(a, 2), pr))
    # no-growth value
    noplat = (4.865 * (1 - TAX))
    P("no-growth value: TTM NOPAT %.2f / WACC + bridge = $%.0f/sh ; using Q3 run-rate EBIT 8.19 -> $%.0f/sh"
      % (noplat, (noplat / WACC + BRIDGE) / SHARES * 1000, (8.19 * (1 - TAX) / WACC + BRIDGE) / SHARES * 1000))


def extras():
    """remaining figures quoted in the note"""
    global NW_PEAK
    P = print
    base = ev(tree())
    P("\n=== F. EXTRA FIGURES QUOTED IN THE NOTE ===")
    # Dupixent path anchored on Sanofi's 2030 target (EUR 25B at the FX implied by Q3'26 USD 6.5405B / EUR 5.69B)
    tgt = 25 * 6.5405 / 5.69
    DUPI["target"] = [26.8, 27.8, 28.4, round(tgt, 1)] + [round(tgt * 1.01 ** k, 1) for k in range(1, 8)]
    t = tree(p_traj={"target": 1.0})
    P("Dupixent = Sanofi target (2030 $%.1fB): FV $%.0f MOS %.1f%% P(V<P) %.0f%%"
      % (tgt, ev(t), (ev(t) - PRICE) / ev(t) * 100, prob_below(t, PRICE) * 100))
    k = 32.0 / DUPI["base"][3]
    DUPI["mid"] = [round(v * (1 - (1 - k) * min(1, i / 3)), 2) for i, v in enumerate(DUPI["base"])]
    t = tree(p_traj={"bear": 0.25, "mid": 0.50, "bull": 0.25})
    P("base path lowered to 2030 $32B: FV $%.0f (%+.1f%%)" % (ev(t), (ev(t) / base - 1) * 100))
    DUPI.pop("target"); DUPI.pop("mid")
    # R&D productivity at the industry ex-GLP-1 level
    k = 353 / 598
    saved = dict(ASSETS)
    for n, a in saved.items():
        ASSETS[n] = (a[0] * k,) + a[1:]
    t = tree(nw_peaks={x: v * k for x, v in NW_PEAK.items()})
    P("all new-product peaks x%.2f (ex-GLP-1 productivity): FV $%.0f P(V<P) %.0f%%" % (k, ev(t), prob_below(t, PRICE) * 100))
    ASSETS.update(saved)
    rd = 5.85 + 6.67 + sum(RD) 
    named = sum(a[5] * a[0] * a[1] / 0.65 * (NEXTGEN_INCREMENTAL if n == "nextgen" else 1) for n, a in ASSETS.items())
    nw = sum(NW_PEAK[x] * P_NW[x] for x in P_NW)
    P("R&D FY25-31 $%.1fB ; risk-adj new peak named %.1f + unnamed %.1f ; per R&D $ %.3f (Deloitte %.3f ; ex-GLP-1 %.3f)"
      % (rd, named, nw, (named + nw) / rd, 598 / 2671, 353 / 2671))
    P("position 0.42 sh: at price $%.0f ; at FV $%.0f ; 1d VaR95 $%.1f CVaR $%.1f (1y historical)"
      % (0.42 * PRICE, 0.42 * base, 0.42 * PRICE * 0.0274, 0.42 * PRICE * 0.0421))
    us22 = 12160 / (1 - 0.347)
    P("Humira US vs 2022: 2023 %.0f%% 2024 %.0f%% 2025 %.0f%%"
      % (12160 / us22 * 100, 3062 / (1 - 0.571) / us22 * 100, 3062 / us22 * 100))
    q1_26, q1_25, q3_26, q3_25 = 468 + 473, 307 + 736, 1098.5, 1111.2
    q2_26, q2_25 = 3048.5 - q1_26 - q3_26, 3301.5 - q1_25 - q3_25
    P("US EYLEA+HD YoY: Q1 %.0f%% Q2 %.0f%% Q3 %.0f%%"
      % ((q1_26 / q1_25 - 1) * 100, (q2_26 / q2_25 - 1) * 100, (q3_26 / q3_25 - 1) * 100))
    P("forward EPS implied by package fwd P/E: $%.1f" % (PRICE / 12.76))
    # history of judgment changes made after the first run (needs quinn_regn_v1.py next to this file)
    v1 = os.path.join(HERE, "quinn_regn_v1.py")
    if os.path.exists(v1):
        import importlib.util
        spec = importlib.util.spec_from_file_location("quinn_v1", v1)
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        a0 = m.ev(m.tree())
        m.ERO_US.update({x: ERO_US[x] for x in ("base", "severe", "vsevere")})
        m._BASE_REV = None
        a1 = m.ev(m.tree())
        n = m.ASSETS["nextgen"]
        m.ASSETS["nextgen"] = (n[0], n[1] * 0.75) + n[2:5] + (0.60,) + n[6:]
        a2 = m.ev(m.tree())
        P("first run FV $%.2f ; erosion %+.0f ; next-gen %+.0f ; R&D glide %+.0f ; final $%.2f"
          % (a0, a1 - a0, a2 - a1, base - a2, base))


if __name__ == "__main__":
    main()
    extras()
