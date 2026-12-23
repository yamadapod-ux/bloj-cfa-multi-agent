"""Quinn CRM 2026-12-19 - risk statistics from real price history.
Usage: python -I risk_stats.py <datadir>
datadir holds: yahoo_crm.json, yahoo_gspc.json, yahoo_irx.json, fred_sp500.csv, yahoo_crm_mo.json, yahoo_gspc_mo.json
Sources (retrieved 2026-12-19):
  https://query1.finance.yahoo.com/v8/finance/chart/CRM?range=5y&interval=1d  (adjclose = dividend adjusted)
  https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=5y&interval=1d
  https://query1.finance.yahoo.com/v8/finance/chart/%5EIRX?range=5y&interval=1d  (13-week T-bill yield, %)
  https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500  (cross-check)
"""
import sys, json, math, csv, datetime as dt, statistics as st

d = sys.argv[1]

def load(fn):
    r = json.load(open(f"{d}/{fn}"))["chart"]["result"][0]
    ts = r["timestamp"]
    q = r["indicators"]["quote"][0]["close"]
    a = r["indicators"].get("adjclose", [{}])[0].get("adjclose", q)
    out = {}
    for t, c, ad in zip(ts, q, a):
        if c is None:
            continue
        day = dt.datetime.utcfromtimestamp(t + 0).date()
        out[day] = (c, ad)
    return out

crm = load("yahoo_crm.json")
spx = load("yahoo_gspc.json")
irx = load("yahoo_irx.json")

# cross-check S&P Yahoo vs FRED
fred = {}
for row in csv.DictReader(open(f"{d}/fred_sp500.csv")):
    try:
        fred[dt.date.fromisoformat(row["observation_date"])] = float(row["SP500"])
    except ValueError:
        pass
mism = 0; n = 0
for day, (c, _) in spx.items():
    if day in fred:
        n += 1
        if abs(fred[day] - c) > 0.02:
            mism += 1
print(f"S&P Yahoo vs FRED overlap days={n}, mismatches>0.02={mism}")

days = sorted(set(crm) & set(spx))
print("window", days[0], days[-1], "n prices", len(days))
print("last CRM close", crm[days[-1]][0], "last SPX", spx[days[-1]][0])

def rets(series, ds, idx=1):
    return [series[ds[i]][idx] / series[ds[i - 1]][idx] - 1 for i in range(1, len(ds))]

def rf_daily(ds):
    # use IRX yield of previous day (annual % ), simple daily = y/100/252
    out = []
    last = None
    for i in range(1, len(ds)):
        dd = ds[i]
        # nearest available IRX on/before dd
        k = dd
        for _ in range(7):
            if k in irx and irx[k][0] is not None:
                last = irx[k][0]; break
            k -= dt.timedelta(days=1)
        out.append((last or 0) / 100 / 252)
    return out

def analyse(ds, label):
    rc = rets(crm, ds); rm = rets(spx, ds); rf = rf_daily(ds)
    n = len(rc)
    ex_c = [a - b for a, b in zip(rc, rf)]
    ex_m = [a - b for a, b in zip(rm, rf)]
    mean_c = st.mean(rc) * 252
    vol_c = st.stdev(rc) * math.sqrt(252)
    vol_m = st.stdev(rm) * math.sqrt(252)
    rfa = st.mean(rf) * 252
    sharpe = st.mean(ex_c) / st.stdev(ex_c) * math.sqrt(252)
    sharpe_m = st.mean(ex_m) / st.stdev(ex_m) * math.sqrt(252)
    # Sortino: downside deviation vs 0 excess (target = rf)
    dd2 = [min(0, x) ** 2 for x in ex_c]
    dsd = math.sqrt(sum(dd2) / n) * math.sqrt(252)
    sortino = st.mean(ex_c) * 252 / dsd
    dd2m = [min(0, x) ** 2 for x in ex_m]
    dsdm = math.sqrt(sum(dd2m) / n) * math.sqrt(252)
    sortino_m = st.mean(ex_m) * 252 / dsdm
    # beta/alpha via OLS on excess returns
    mx = st.mean(ex_m); my = st.mean(ex_c)
    sxy = sum((a - mx) * (b - my) for a, b in zip(ex_m, ex_c)) / (n - 1)
    sxx = st.variance(ex_m)
    beta = sxy / sxx
    alpha_d = my - beta * mx
    resid = [b - (alpha_d + beta * a) for a, b in zip(ex_m, ex_c)]
    sse = sum(r * r for r in resid)
    sst = sum((b - my) ** 2 for b in ex_c)
    r2 = 1 - sse / sst
    se_beta = math.sqrt(sse / (n - 2) / (sxx * (n - 1)))
    corr = sxy / (st.stdev(ex_m) * st.stdev(ex_c))
    # price-return CAGR & total return
    p0 = crm[ds[0]][1]; p1 = crm[ds[-1]][1]
    yrs = (ds[-1] - ds[0]).days / 365.25
    cagr = (p1 / p0) ** (1 / yrs) - 1
    s0 = spx[ds[0]][1]; s1 = spx[ds[-1]][1]
    cagr_m = (s1 / s0) ** (1 / yrs) - 1
    # max drawdown
    def mdd(series):
        peak = -1; best = 0; pk = tr = None; cur_pk = None
        for dd_ in ds:
            v = series[dd_][1]
            if v > peak:
                peak = v; cur_pk = dd_
            dd = v / peak - 1
            if dd < best:
                best = dd; pk = cur_pk; tr = dd_
        return best, pk, tr
    m_c = mdd(crm); m_m = mdd(spx)
    cur_dd = crm[ds[-1]][1] / max(crm[x][1] for x in ds) - 1
    # VaR
    srt = sorted(rc)
    k = int(0.05 * n)
    var_h = srt[k]
    cvar_h = st.mean(srt[:k])
    sd = st.stdev(rc); mu = st.mean(rc)
    var_p = mu - 1.645 * sd
    # skew/kurt
    m3 = sum((x - mu) ** 3 for x in rc) / n / (sd ** 3)
    m4 = sum((x - mu) ** 4 for x in rc) / n / (sd ** 4) - 3
    treynor = (mean_c - rfa) / beta
    jensen = (mean_c - rfa) - beta * (st.mean(rm) * 252 - rfa)
    te = st.stdev([a - b for a, b in zip(rc, rm)]) * math.sqrt(252)
    ir = (mean_c - st.mean(rm) * 252) / te
    print(f"\n=== {label}: {ds[0]} -> {ds[-1]} (n={n} daily returns, {yrs:.2f}y) ===")
    print(f"Rf (avg 13w T-bill, IRX) = {rfa*100:.2f}%")
    print(f"CRM  CAGR(adj) {cagr*100:.2f}% | arithmetic ann. mean {mean_c*100:.2f}% | vol {vol_c*100:.2f}% | skew {m3:.2f} exkurt {m4:.2f}")
    print(f"SPX  CAGR {cagr_m*100:.2f}% | vol {vol_m*100:.2f}%")
    print(f"Sharpe CRM {sharpe:.3f} | SPX {sharpe_m:.3f}")
    print(f"Sortino CRM {sortino:.3f} (DD {dsd*100:.2f}%) | SPX {sortino_m:.3f}")
    print(f"Beta {beta:.3f} (se {se_beta:.3f}) | R2 {r2:.3f} | corr {corr:.3f} | Jensen alpha ann {jensen*100:.2f}% | Treynor {treynor:.3f} | TE {te*100:.2f}% | IR {ir:.3f}")
    print(f"VaR95 1d hist {var_h*100:.2f}% | param {var_p*100:.2f}% | CVaR95 hist {cvar_h*100:.2f}%  -> on $157.66: VaR ${-var_h*157.66:.2f}")
    print(f"MaxDD CRM {m_c[0]*100:.2f}% ({m_c[1]} -> {m_c[2]}) | SPX {m_m[0]*100:.2f}% ({m_m[1]} -> {m_m[2]}) | CRM current DD from window peak {cur_dd*100:.2f}%")
    return dict(beta=beta, vol=vol_c, sharpe=sharpe, sortino=sortino)

full = days
analyse(full, "5Y daily")
y3 = [x for x in days if x >= dt.date(2023, 12, 18)]
analyse(y3, "3Y daily")
y1 = [x for x in days if x >= dt.date(2025, 12, 18)]
analyse(y1, "1Y daily")
ytd = [x for x in days if x >= dt.date(2025, 12, 31)]
analyse(ytd, "YTD 2026 (from 2025-12-31 close)")

# monthly beta (5Y and 10Y) from monthly series
def monthly(fn):
    r = json.load(open(f"{d}/{fn}"))["chart"]["result"][0]
    ts = r["timestamp"]; a = r["indicators"]["adjclose"][0]["adjclose"]
    out = {}
    for t, v in zip(ts, a):
        if v is None: continue
        day = dt.datetime.utcfromtimestamp(t).date()
        out[(day.year, day.month)] = v
    return out
mc = monthly("yahoo_crm_mo.json"); ms = monthly("yahoo_gspc_mo.json")
keys = sorted(set(mc) & set(ms))
# drop last partial month duplicate (Dec 2026 is current month, price as of Dec 18) -> keep, flagged
def mbeta(keys_):
    rc = [mc[keys_[i]] / mc[keys_[i - 1]] - 1 for i in range(1, len(keys_))]
    rm = [ms[keys_[i]] / ms[keys_[i - 1]] - 1 for i in range(1, len(keys_))]
    mx = st.mean(rm); my = st.mean(rc); n = len(rc)
    b = sum((a - mx) * (c - my) for a, c in zip(rm, rc)) / sum((a - mx) ** 2 for a in rm)
    corr = sum((a - mx) * (c - my) for a, c in zip(rm, rc)) / math.sqrt(sum((a - mx) ** 2 for a in rm) * sum((c - my) ** 2 for c in rc))
    return b, corr ** 2, n
for nm in (60, 120):
    kk = keys[-(nm + 1):]
    b, r2, n = mbeta(kk)
    print(f"Monthly beta last {n} months ({kk[0]}..{kk[-1]}): {b:.3f}, R2 {r2:.3f}")
# exclude partial current month
kk = [k for k in keys if k != (2026, 12)]
kk = kk[-61:]
b, r2, n = mbeta(kk)
print(f"Monthly beta 60M ending Nov-2026 (complete months): {b:.3f}, R2 {r2:.3f}, n={n}")
