"""Quinn CRM 2026-12-19 - relative valuation, own-history percentile, leverage matrix, alpha t-test.
Inputs: Atlas update 2026-12-19 (stockanalysis statistics, close 2026-12-18) + stockanalysis ratios page (fetched 2026-12-19) + 8-K ex.99.1.
Run: python -I peers_leverage.py <datadir>   (datadir = folder with yahoo_crm.json/yahoo_gspc.json/yahoo_irx.json for alpha t-test)
"""
import sys, json, math, statistics as st, datetime as dt

PRICE = 157.66; SH = 796.0; MCAP = 125.497
NOW = dict(fpe=17.58, evebitda=25.95, evs=5.44, pfcf=17.37)
WDAY = dict(fpe=13.10, evebitda=23.19, evs=3.80, pfcf=13.08)
SAP = dict(fpe=23.33, evebitda=16.59, evs=5.16, pfcf=23.55)
ADBE = dict(fpe=7.32, evebitda=7.88, evs=3.02, pfcf=7.54)
peers = [NOW, WDAY, SAP, ADBE]
crm = dict(fpe=10.31, evebitda=12.25, evs=3.54, pfcf=8.69)
print("== Peer medians & CRM discount ==")
med = {k: st.median([p[k] for p in peers]) for k in crm}
for k in crm:
    print(f"{k}: CRM {crm[k]} vs median {med[k]:.2f} -> {(crm[k]/med[k]-1)*100:.1f}% ; min {min(p[k] for p in peers)} max {max(p[k] for p in peers)}")
# implied prices at peer median (consistent with Atlas bridge: EV incl lease net debt 34.937)
ND_INCL = 34.937; EBITDA = 13.094; REV = 45.309; FCF = 14.443
EPS_FWD = PRICE / crm["fpe"]
print(f"Fwd EPS implied = {EPS_FWD:.2f} (non-GAAP, SBC NOT deducted)")
imp = {}
imp["fwdPE"] = EPS_FWD * med["fpe"]
imp["EV/EBITDA"] = (med["evebitda"] * EBITDA - ND_INCL) / SH * 1000
imp["EV/Sales"] = (med["evs"] * REV - ND_INCL) / SH * 1000
imp["P/FCF"] = med["pfcf"] * FCF / SH * 1000
for k, v in imp.items():
    print(f"implied @peer median {k}: ${v:.2f} ({(v/PRICE-1)*100:+.1f}% vs price)")
print("avg of 4:", round(sum(imp.values()) / 4, 2), " (non-SBC-adjusted; peer-median includes AI-disruption derating; ADBE low outlier)")
# excluding ADBE
med3 = {k: st.median([p[k] for p in [NOW, WDAY, SAP]]) for k in crm}
print("median ex-ADBE:", {k: round(v, 2) for k, v in med3.items()})
imp3 = {"fwdPE": EPS_FWD * med3["fpe"], "EV/EBITDA": (med3["evebitda"] * EBITDA - ND_INCL) / SH * 1000, "EV/Sales": (med3["evs"] * REV - ND_INCL) / SH * 1000, "P/FCF": med3["pfcf"] * FCF / SH * 1000}
print("implied ex-ADBE:", {k: round(v, 1) for k, v in imp3.items()})

print("\n== CRM own history (stockanalysis ratios, fiscal-year-end snapshots FY22..FY26 + current) ==")
hist = {
    "PE": [158.69, 800.28, 65.79, 52.77, 26.68], "PS": [8.65, 5.31, 7.81, 8.63, 4.79],
    "P/FCF": [43.37, 26.37, 28.65, 26.30, 13.81], "EV/Sales": [8.84, 5.40, 7.86, 8.61, 4.80],
    "EV/EBITDA": [60.87, 29.98, 27.52, 29.29, 15.88], "EV/FCF": [44.31, 26.80, 28.85, 26.25, 13.83],
}
cur = {"PE": 14.15, "PS": 2.77, "P/FCF": 8.69, "EV/Sales": 3.54, "EV/EBITDA": 12.25, "EV/FCF": 11.11}
for k in hist:
    arr = sorted(hist[k] + [cur[k]])
    rank = arr.index(cur[k])
    print(f"{k}: current {cur[k]} rank {rank+1}/6 (percentile of 6 snapshots = {rank/5*100:.0f}th), FY-end median {st.median(hist[k]):.2f}, discount to median {(cur[k]/st.median(hist[k])-1)*100:.1f}%, FY26 {hist[k][-1]}")
print("NOTE n=6 annual snapshots only -> percentile is crude; forward P/E & EV/Revenue 5y daily history NOT AVAILABLE")

print("\n== Leverage matrix (Bear Flip #4: Net debt/EBITDA > 2.5x) ==")
cash = 7.326; debt = 39.295
lease_vendor = 0.600 + 2.368; lease_8k = 0.537 + 1.871
nds = {
    "ex-lease (8-K debt - cash)": debt - cash,
    "incl-lease (8-K lease 2.408)": debt + lease_8k - cash,
    "incl-lease (stockanalysis lease 2.968)": debt + lease_vendor - cash,
}
ebitdas = {
    "EBITDA vendor 13.094 (Yahoo=stockanalysis)": 13.094,
    "EBITDA computed 9.735 GAAP EBIT + 4.219 D&A(CF) = 13.954": 9.735 + 4.219,
    "EBITDA vendor - SBC (13.094-3.836)": 13.094 - 3.836,
}
print("D&A TTM = 1.587+0.741+0.966+0.925 =", 1.587 + 0.741 + 0.966 + 0.925)
for nk, nv in nds.items():
    for ek, ev in ebitdas.items():
        print(f"  ND {nk}: {nv:.3f}B / {ek}: {nv/ev:.2f}x")
braze = 5.66
print("Pro-forma + Braze $5.66B cash (no EBITDA added, conservative):")
for nk, nv in nds.items():
    print(f"  {nk}: {(nv+braze):.3f} / 13.094 = {(nv+braze)/13.094:.2f}x")
print("Interest: Q3 FY27 interest expense 0.467B -> annualised 1.868B ; effective rate on 39.295B debt = %.2f%%" % (0.467 * 4 / 39.295 * 100))
print("Interest cover (Q3 GAAP EBIT 2.657 / int 0.467) = %.2fx ; (Q3 non-GAAP EBIT 4.229/0.467) = %.2fx" % (2.657 / 0.467, 4.229 / 0.467))
print("FCFF_SBC TTM 11.676 / annualised interest 1.868 = %.2fx" % (11.676 / 1.868))
print("Net debt ex-lease / FCFF_SBC TTM = %.2f yrs" % ((debt - cash) / 11.676))

# alpha t-test
d = sys.argv[1] if len(sys.argv) > 1 else None
if d:
    def load(fn):
        r = json.load(open(f"{d}/{fn}"))["chart"]["result"][0]
        out = {}
        for t, a in zip(r["timestamp"], r["indicators"]["adjclose"][0]["adjclose"] if "adjclose" in r["indicators"] else r["indicators"]["quote"][0]["close"]):
            if a is not None:
                out[dt.datetime.fromtimestamp(t, dt.timezone.utc).date()] = a
        return out
    c = load("yahoo_crm.json"); m = load("yahoo_gspc.json")
    ds = sorted(set(c) & set(m))
    rc = [c[ds[i]] / c[ds[i-1]] - 1 for i in range(1, len(ds))]
    rm = [m[ds[i]] / m[ds[i-1]] - 1 for i in range(1, len(ds))]
    n = len(rc)
    mx = st.mean(rm); my = st.mean(rc)
    sxx = sum((x - mx) ** 2 for x in rm); sxy = sum((x - mx) * (y - my) for x, y in zip(rm, rc))
    b = sxy / sxx; a = my - b * mx
    res = [y - a - b * x for x, y in zip(rm, rc)]
    s2 = sum(r * r for r in res) / (n - 2)
    se_a = math.sqrt(s2 * (1 / n + mx ** 2 / sxx)); se_b = math.sqrt(s2 / sxx)
    print(f"\nAlpha t-test (raw returns, 5Y daily, n={n}): alpha_daily {a:.6f} (ann {a*252*100:.2f}%) se {se_a:.6f} t={a/se_a:.2f} ; beta {b:.3f} se {se_b:.3f} 95% CI [{b-1.96*se_b:.3f},{b+1.96*se_b:.3f}] H0 beta=1 t={(b-1)/se_b:.2f}")
    # 3Y vs 5Y vol
    for nm, ds2 in (("5Y", ds), ("3Y", [x for x in ds if x >= dt.date(2023, 12, 18)])):
        r2 = [c[ds2[i]] / c[ds2[i-1]] - 1 for i in range(1, len(ds2))]
        print(nm, "vol ann", st.stdev(r2) * math.sqrt(252))
    # Dec 2026 drawdown stats
    last = c[ds[-1]]
    print("CRM adj close last:", last)
