# Quinn -- CRM quant model, 2026-12-31. Run: python -I quinn_model.py
# All locked inputs from agent_notes/atlas/2026-12-31_CRM.md ($ in billions unless noted)
import os
import json, datetime, math
import numpy as np
np.random.seed(20261231)
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "")

PRICE, STOP, ASOF = 152.95, 144.80, "2026-12-30"
WACC, KE, RF, ERP, TGR = 0.0971, 0.1144, 0.0506, 0.0462, 0.030
KD_AT, TAX = 0.0473, 0.230            # tax: FY27 GAAP guide 23.0% (ex-99.1)
REV0 = 46.325                         # FY27 guide mid
INV, NETDEBT, SH = 11.289, 31.969, 0.807
DPS, DY, NETBB = 1.76, 0.0115, 0.014  # 3Y diluted count FY23->FY26 = -1.39%/yr
NOPAT0 = REV0 * (0.343 - 0.090) * (1 - TAX)

def lin(a, b, n=5):  # n steps after a, ending at b
    return [a + (b - a) * k / n for k in range(1, n + 1)]

def scen(g5, m5, s5, roic, roic_t, gfade=None):
    g = g5 + (gfade if gfade else lin(g5[-1], TGR * 100))
    return dict(g=[x / 100 for x in g], m=[x / 100 for x in m5 + [m5[-1]] * 5],
                s=[x / 100 for x in s5 + [s5[-1]] * 5], roic=roic, roic_t=roic_t)

SC = {
 "Disruption": scen([5,2,0,-1,-1], [33,31,30,29,29],        [9,9,8.5,8,8],     0.12, None),
 "Bear":       scen([7,5.5,4.5,4,3.5], [34,33.5,33,33,33],  [9,9,9,9,9],       0.15, 0.11),
 "Base":       scen([9,8.5,8,7.5,7], [34.8,35.3,35.8,36,36],[8.8,8.6,8.4,8.2,8],0.25, 0.15),
 "Bull":       scen([10.5,11,11,10.5,10], [35.5,36.5,37.5,38,38.5],[8.7,8.4,8,7.8,7.5],0.35,0.20),
}
PROB = {"Disruption": 0.10, "Bear": 0.25, "Base": 0.45, "Bull": 0.20}

def project(sc, W=WACC, tgr=TGR, tax=TAX, extra_cost=0.0, roic=None, roic_t=None):
    g = list(sc["g"])
    if tgr != TGR:  # fade must end at the tested TGR
        g = g[:5] + lin(g[4], tgr)
    rx = sc["roic"] if roic is None else roic
    rt = roic_t if roic_t is not None else sc["roic_t"]
    if rt is None: rt = W            # disruption: terminal RONIC = WACC
    ron = [rx] * 5 + lin(rx, rt)
    rev, out = REV0, []
    for t in range(10):
        rev *= 1 + g[t]
        nopat = rev * (sc["m"][t] - sc["s"][t] - extra_cost) * (1 - tax)
        reinv = nopat * max(g[t], 0) / ron[t]
        out.append(dict(rev=rev, g=g[t], nopat=nopat, reinv=reinv, fcff=nopat - reinv, ron=ron[t]))
    tv = out[-1]["nopat"] * (1 + tgr) * (1 - tgr / rt) / (W - tgr)
    return out, tv

def value(sc, W=WACC, midyear=False, stub=0.0, inv=INV, nd=NETDEBT, sh=SH, **kw):
    out, tv = project(sc, W=W, **kw)
    h = 0.5 if midyear else 0.0
    pv = sum(o["fcff"] / (1 + W) ** (t + 1 - h) for t, o in enumerate(out))
    pvtv = tv / (1 + W) ** (10 - h)
    ev = pv + pvtv + stub
    return dict(ev=ev, pvtv=pvtv, eq=ev + inv - nd, fv=(ev + inv - nd) / sh, out=out, tv=tv)

def pw(W=WACC, **kw):
    return sum(PROB[k] * value(v, W=W, **kw)["fv"] for k, v in SC.items())

def forward5(sc, W=WACC, buyback=True):
    v = value(sc, W=W); out, tv = v["out"], v["tv"]
    pv5 = sum(out[t]["fcff"] / (1 + W) ** (t - 4) for t in range(5, 10)) + tv / (1 + W) ** 5
    nd, sh, dist = NETDEBT, SH, []
    for t in range(1, 6):
        shn = SH * (1 - NETBB) ** t if buyback else SH
        bb = (sh - shn) * PRICE * (1 + KE - DY) ** t
        div = DPS * shn
        nd = nd - (out[t - 1]["fcff"] - KD_AT * nd) + div + bb
        dist.append(div + bb); sh = shn
    eq5 = pv5 + INV - nd
    check = v["eq"] * (1 + KE) ** 5 - sum(d * (1 + KE) ** (5 - t) for t, d in enumerate(dist, 1))
    return dict(pv5=pv5, nd5=nd, sh5=sh, eq5=eq5, fv5=eq5 / sh, check=check, gap=eq5 / check - 1,
                dist=sum(dist), fcff5=sum(o["fcff"] for o in out[:5]))

print("NOPAT FY27 basis", round(NOPAT0, 3), "no-growth FV", round((NOPAT0 / WACC + INV - NETDEBT) / SH, 2))
res = {}
for k, sc in SC.items():
    v = value(sc); f = forward5(sc); res[k] = (v, f)
    print(f"{k:10s} p={PROB[k]:.2f} EV {v['ev']:.1f} eq {v['eq']:.1f} FV {v['fv']:.2f} MOS {(v['fv']-PRICE)/v['fv']:+.1%} TV% {v['pvtv']/v['ev']:.1%}"
          f" | FV5 {f['fv5']:.2f} CAGR {((f['fv5']/PRICE)**0.2-1) if f['fv5']>0 else float('nan'):+.2%} ND5 {f['nd5']:.1f} sumFCFF5 {f['fcff5']:.1f} dist {f['dist']:.1f} sh5 {f['sh5']*1000:.1f} chk_gap {f['gap']:+.1%}")
    print("     rev", [round(o['rev'],1) for o in v['out']]); print("     nopat", [round(o['nopat'],2) for o in v['out']])
    print("     fcff", [round(o['fcff'],2) for o in v['out']], "tv", round(v['tv'],1))
PWFV = sum(PROB[k] * res[k][0]["fv"] for k in SC)
PWFV5 = sum(PROB[k] * res[k][1]["fv5"] for k in SC)
def irr(p0, dps, fv5):
    lo, hi = -0.5, 0.6
    for _ in range(80):
        mid = (lo + hi) / 2
        npv = -p0 + sum(dps / (1 + mid) ** t for t in range(1, 6)) + fv5 / (1 + mid) ** 5
        lo, hi = (mid, hi) if npv > 0 else (lo, mid)
    return mid
print(f"P-W FV {PWFV:.2f} MOS {(PWFV-PRICE)/PWFV:+.2%} upside {PWFV/PRICE-1:+.2%}")
print(f"P-W FV5 {PWFV5:.2f} price CAGR {(PWFV5/PRICE)**0.2-1:+.2%} total(IRR incl div) {irr(PRICE,DPS,PWFV5):+.2%} vs S&P implied {RF+ERP:.2%} vs Ke {KE:.2%}")
for k in SC:
    print("  IRR", k, f"{irr(PRICE, DPS, res[k][1]['fv5']):+.2%}")
sdev = math.sqrt(sum(PROB[k] * (res[k][0]["fv"] - PWFV) ** 2 for k in SC))
print("dispersion of scenario FV sd", round(sdev, 1), "P(FV<price)", sum(PROB[k] for k in SC if res[k][0]["fv"] < PRICE))
print("FV5 no-buyback P-W", round(sum(PROB[k] * forward5(v, buyback=False)["fv5"] for k, v in SC.items()), 2))

print("\n== WACC x TGR (P-W FV) ==")
Ws = [0.0903, 0.0937, 0.0971, 0.1006, 0.1040]; Gs = [0.020, 0.025, 0.030, 0.035, 0.040]
print("W\\g", Gs)
for W in [0.0864] + Ws:
    print(f"{W:.4f}", [round(pw(W=W, tgr=g), 1) for g in Gs])
print("== WACC x TGR (Base FV) ==")
for W in [0.0864] + Ws:
    print(f"{W:.4f}", [round(value(SC['Base'], W=W, tgr=g)['fv'], 1) for g in Gs])
print("W=8.64 by scenario", {k: round(value(v, W=0.0864)['fv'], 1) for k, v in SC.items()})

def gm(gc, M):
    b = SC["Base"]
    g = [gc] * 5 + lin(gc, TGR)
    m = [0.343 + (M - 0.343) * t / 5 for t in range(1, 6)] + [M] * 5
    return dict(g=g, m=m, s=b["s"], roic=b["roic"], roic_t=b["roic_t"])
print("\n== growth (FY28-32 CAGR) x non-GAAP margin FY32+ (Base structure) ==")
Mg = [0.32, 0.34, 0.36, 0.38, 0.40]
print("g\\M", Mg)
for gc in [0.04, 0.06, 0.08, 0.10, 0.12]:
    print(gc, [round(value(gm(gc, M))["fv"], 1) for M in Mg])

def solve(f, lo, hi, target=PRICE):
    flo = f(lo) - target
    for _ in range(100):
        mid = (lo + hi) / 2; fm = f(mid) - target
        if (fm > 0) == (flo > 0): lo, flo = mid, fm
        else: hi = mid
    return mid
print("\n== market-implied at", PRICE)
ig = solve(lambda g: value(gm(g, 0.36))["fv"], -0.05, 0.25)
print("implied flat g FY28-32 (margin 36, RONIC base)", round(ig, 4), "FY37 rev", round(value(gm(ig, 0.36))['out'][-1]['rev'], 1))
for M in [0.343, 0.33]:
    print("  implied g at margin", M, round(solve(lambda g: value(gm(g, M))["fv"], -0.05, 0.25), 4))
def basem(M):
    b = dict(SC["Base"]); b["m"] = [0.343 + (M - 0.343) * t / 5 for t in range(1, 6)] + [M] * 5; return b
print("implied FY32 non-GAAP margin w/ base growth", round(solve(lambda M: value(basem(M))["fv"], 0.15, 0.6), 4))
print("implied WACC base", round(solve(lambda W: -value(SC["Base"], W=W)["fv"], 0.06, 0.2, -PRICE), 4), "P-W", round(solve(lambda W: -pw(W=W), 0.06, 0.2, -PRICE), 4))
for g in [0.0, 0.02, 0.04]:
    s = gm(g, 0.343); s["s"] = [0.09] * 10
    print("  flat-margin value at g", g, round(value(s)["fv"], 1))
dn = (PROB["Disruption"] * res["Disruption"][0]["fv"] + PROB["Bear"] * res["Bear"][0]["fv"]) / 0.35
up = (PROB["Base"] * res["Base"][0]["fv"] + PROB["Bull"] * res["Bull"][0]["fv"]) / 0.65
print("downside-mix FV", round(dn, 1), "upside-mix FV", round(up, 1), "market-implied downside weight", round((up - PRICE) / (up - dn), 3))

print("\n== judgment-call sensitivities (P-W FV)")
def pwk(**kw): return pw(**kw)
q4_stub = NOPAT0 / 4 * (1 - 0.09 / 0.25)
cases = {
 "base lock": pwk(), "mid-year discount": pwk(midyear=True), "Q4 FY27 stub FCFF": pwk(stub=q4_stub),
 "mid-year + stub": pwk(midyear=True, stub=q4_stub),
 "restructuring 0.9% deducted": pwk(extra_cost=0.009), "tax 23.84%": pwk(tax=0.2384),
 "no strategic investments": pwk(inv=0.0), "lease also deducted (-2.968)": pwk(nd=NETDEBT + 2.968),
 "Braze cash paid, no rev": pwk(nd=NETDEBT + 5.66), "shares 830 (FY avg)": pwk(sh=0.830),
}
for k, v in cases.items(): print(f"  {k:32s} {v:7.2f} {v/PWFV-1:+.1%}  MOS {(v-PRICE)/v:+.1%}")
print("RONIC sens (Base FV) explicit", {r: round(value(SC['Base'], roic=r)['fv'], 1) for r in [0.12, 0.15, 0.20, 0.25, 0.35, 0.50, 10.0]})
print("RONIC sens (Base FV) terminal", {r: round(value(SC['Base'], roic_t=r)['fv'], 1) for r in [0.0971, 0.12, 0.15, 0.20, 0.30]})
for d in [("P-W alt weights 15/30/40/15", [0.15,0.30,0.40,0.15]), ("equal 25x4", [0.25]*4), ("0/30/50/20", [0,0.3,0.5,0.2]), ("10/20/45/25", [0.1,0.2,0.45,0.25])]:
    v = sum(p * res[k][0]["fv"] for p, k in zip(d[1], SC))
    print("  weights", d[0], round(v, 2), f"MOS {(v-PRICE)/v:+.1%}")
# reported-FCF cross-check only (FCF 31.9% - SBC 8.5% = 23.4% of revenue, base growth path, TV Gordon)
def fcf_x(sc, m=0.234):
    rev, pv = REV0, 0
    for t in range(10):
        rev *= 1 + sc["g"][t]; pv += rev * m / (1 + WACC) ** (t + 1)
    ev = pv + rev * m * (1 + TGR) / (WACC - TGR) / (1 + WACC) ** 10
    return (ev + INV - NETDEBT) / SH
print("reported (FCF-SBC) cross-check base", round(fcf_x(SC["Base"]), 1), "P-W", round(sum(PROB[k] * fcf_x(v) for k, v in SC.items()), 1))

print("\n== peer cross-check")
evs = 4.625 * 45.309; print("EV/Sales:", round((evs - 34.937) / SH / 1, 1), "with inv", round((evs - 34.937 + INV) / SH, 1))
eve = 20.52 * 13.094; print("EV/EBITDA:", round((eve - 34.937) / SH, 1), "with inv", round((eve - 34.937 + INV) / SH, 1))
print("FwdPE x FY28E EPS 16.10:", round(15.49 * 16.10, 1), " P/FCF:", round(15.57 * 14.443 / SH, 1), " (FCF-SBC):", round(15.57 * 10.607 / SH, 1))
for lab, vals in [("EV/Sales ex-NOW", [3.90, 5.35, 2.97]), ("EV/EBITDA ex-NOW", [23.83, 17.21, 7.76]), ("FwdPE ex-NOW", [13.29, 24.37, 7.15])]:
    md = float(np.median(vals))
    out = (md * 45.309 - 34.937 + INV) / SH if "Sales" in lab else ((md * 13.094 - 34.937 + INV) / SH if "EBITDA" in lab else md * 16.10)
    print(" ", lab, md, round(out, 1))
print("CRM DCF P-W implied EV/Sales TTM", round((PWFV * SH + 34.937 - INV) / 45.309, 2), "implied fwd P/E", round(PWFV / 16.10, 1))

# ================= price statistics & barrier =================
def load(f):
    d = json.load(open(BASE + f)); r = d['chart']['result'][0]
    q = r['indicators']['quote'][0]; adj = r['indicators'].get('adjclose', [{}])[0].get('adjclose', q['close'])
    return {datetime.datetime.fromtimestamp(t, datetime.timezone.utc).strftime('%Y-%m-%d'): (c, a)
            for t, c, a in zip(r['timestamp'], q['close'], adj) if c is not None and a is not None}
crm, spx = load('crm_2y.json'), load('spx_2y.json')
days = sorted(d for d in crm if d in spx and d <= ASOF)
a = np.array([crm[d][1] for d in days]); lr = np.diff(np.log(a))

def N(x): return 0.5 * (1 + math.erf(x / math.sqrt(2)))
def p_touch(sig, mu, T, S0=PRICE, H=STOP, daily=False):
    if daily: H = H * math.exp(-0.5826 * sig * math.sqrt(1 / 252))   # Broadie-Glasserman-Kou
    b = math.log(H / S0); nu = mu - DY - sig ** 2 / 2
    return N((b - nu * T) / (sig * math.sqrt(T))) + math.exp(2 * nu * b / sig ** 2) * N((b + nu * T) / (sig * math.sqrt(T)))
def p_below(sig, mu, T=1.0, K=PRICE, S0=PRICE):
    nu = mu - DY - sig ** 2 / 2
    return N((math.log(K / S0) - nu * T) / (sig * math.sqrt(T)))
print("\n== barrier: P(touch 144.80) from 152.95 ; [continuous / daily-close]")
for sig in [0.351, 0.422, 0.488]:
    for lab, mu in [("rf", RF), ("Ke", KE)]:
        print(f" sig {sig:.3f} mu {lab}: 3M {p_touch(sig,mu,.25):.1%}/{p_touch(sig,mu,.25,daily=True):.1%}  6M {p_touch(sig,mu,.5):.1%}/{p_touch(sig,mu,.5,daily=True):.1%}  P(S12M<152.95) {p_below(sig,mu):.1%}")
print(" from 150.70 (12-31 intraday) sig .422 Ke daily:", round(p_touch(.422, KE, .25, S0=150.70, daily=True), 3), round(p_touch(.422, KE, .5, S0=150.70, daily=True), 3))
def boot(x, mu, days_=252, n=100000, blk=10):
    var = x.var(ddof=1); tgt = (mu - DY) / 252 - var / 2
    z = x - x.mean() + tgt; L = len(z)
    nb = days_ // blk + 1
    st = np.random.randint(0, L, size=(n, nb))
    idx = ((st[:, :, None] + np.arange(blk)[None, None, :]) % L).reshape(n, -1)[:, :days_]
    path = np.cumsum(z[idx], axis=1)
    b = math.log(STOP / PRICE); mn = np.minimum.accumulate(path, axis=1)
    return (mn[:, 62] <= b).mean(), (mn[:, 125] <= b).mean(), (path[:, 251] < 0).mean(), (path[:, 62] < b).mean()
for lab, x in [("2Y blocks", lr), ("1Y blocks", lr[-251:])]:
    for ml, mu in [("rf", RF), ("Ke", KE)]:
        r3, r6, r12, end3 = boot(x, mu)
        print(f" bootstrap {lab} mu {ml}: touch3M {r3:.1%} touch6M {r6:.1%} P(12M<152.95) {r12:.1%} P(3M end<stop) {end3:.1%}")

# ---- extra checks (information only; locked WACC unchanged) ----
print("\n== WACC uncertainty from beta (information only)")
def wacc_from_beta(b): return 0.742 * (RF + b * ERP) + 0.258 * KD_AT
for lab, b in [("beta 5Y 95%CI low", 0.66), ("beta 5Y 95%CI high", 1.88), ("Blume of 2Y daily 0.80", 0.67 * 0.80 + 0.33)]:
    W = wacc_from_beta(b); print(f"  {lab}: WACC {W:.2%}  P-W FV {pw(W=W):.1f}")
print("  Rf +12bp (12-31 intraday 10Y 5.18): P-W FV", round(pw(W=WACC + 0.0012), 1))
print("  fwd Jensen vs Ke 11.44 / CAPM(1.27) / CAPM(0.80):", [f"{irr(PRICE,DPS,PWFV5)-x:+.2%}" for x in [KE, RF+1.27*ERP, RF+0.80*ERP]])
adj_peak = np.maximum.accumulate(a); print("2Y MDD adj close", round(float(((a-adj_peak)/adj_peak).min()), 4))

# ---- reconciliation helper: DCF without the reinvestment charge / with higher RONIC (information only)
for lab, kw in [("no reinvestment charge (RONIC->inf)", dict(roic=10.0, roic_t=10.0)), ("RONIC 50% flat", dict(roic=0.50, roic_t=0.50))]:
    v = pw(**kw); print(f"  P-W {lab}: {v:.1f}; + mid-year {pw(midyear=True, **kw):.1f}")
b = value(SC["Base"]); o = b["out"][0]
print("  FY28 base: rev %.2f NOPAT %.2f (%.1f%%) reinvest %.2f FCFF %.2f (%.1f%% of rev) vs FCF-SBC 23.4%%" % (o["rev"], o["nopat"], 100*o["nopat"]/o["rev"], o["reinv"], o["fcff"], 100*o["fcff"]/o["rev"]))

# next-review threshold: 10Y 5.50% (+44bp on Rf) with locked weights and spreads
W550 = 0.742 * (KE + 0.0044) + 0.258 * (KD_AT + 0.0044 * (1 - 0.2384))
print(f"10Y=5.50%: WACC {W550:.2%} P-W FV {pw(W=W550):.1f}")


# ================= price statistics (beta, vol, VaR/CVaR, MDD, tests, momentum) =================
def price_stats():
    import json, datetime, math, sys, random
    import numpy as np
    BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "")
    ASOF = "2026-12-30"
    def load(f):
        d = json.load(open(BASE+f))
        r = d['chart']['result'][0]
        ts = r['timestamp']; q = r['indicators']['quote'][0]
        adj = r['indicators'].get('adjclose',[{}])[0].get('adjclose', q['close'])
        out = {}
        for t,c,a,lo in zip(ts, q['close'], adj, q['low']):
            dt = datetime.datetime.fromtimestamp(t, datetime.timezone.utc).strftime('%Y-%m-%d')
            if c is None or a is None: continue
            out[dt] = (c, a, lo)
        return out
    crm = load('crm_2y.json'); spx = load('spx_2y.json')
    days = sorted(d for d in crm if d in spx and d <= ASOF)
    px  = np.array([crm[d][0] for d in days]); adj = np.array([crm[d][1] for d in days]); low = np.array([crm[d][2] for d in days])
    mx  = np.array([spx[d][0] for d in days])
    r = adj[1:]/adj[:-1]-1; m = mx[1:]/mx[:-1]-1
    lr = np.log(adj[1:]/adj[:-1])
    rd = days[1:]
    RF = 0.0506
    rf_d = RF/252
    print("obs", len(r), days[0], days[-1], "last px", px[-1])

    def stats(mask, label):
        x = r[mask]; y = m[mask]; n=len(x)
        mu = x.mean(); sd = x.std(ddof=1)
        ann_vol = sd*math.sqrt(252)
        ex = x - rf_d
        sharpe = ex.mean()/x.std(ddof=1)*math.sqrt(252)
        dd = math.sqrt(np.mean(np.minimum(ex,0)**2))
        sortino = ex.mean()*252/(dd*math.sqrt(252))
        cov = np.cov(x,y,ddof=1)
        beta = cov[0,1]/cov[1,1]; alpha_d = mu - beta*y.mean()
        res = x - (alpha_d + beta*y)
        s_e = math.sqrt(np.sum(res**2)/(n-2))
        se_beta = s_e/math.sqrt(np.sum((y-y.mean())**2))
        corr = np.corrcoef(x,y)[0,1]
        tot = np.prod(1+x)-1; mtot = np.prod(1+y)-1
        ann_ret = (1+tot)**(252/n)-1; mann = (1+mtot)**(252/n)-1
        treynor = (ann_ret - RF)/beta
        jensen = ann_ret - (RF + beta*(mann-RF))
        t_mean = mu/(sd/math.sqrt(n))
        diff = x-y
        t_diff = diff.mean()/(diff.std(ddof=1)/math.sqrt(n))
        t_beta1 = (beta-1)/se_beta
        print(f"--- {label} n={n}")
        print(f" total CRM {tot:.4f} SPX {mtot:.4f} ann {ann_ret:.4f} vs {mann:.4f}")
        print(f" vol {ann_vol:.4f} spx vol {y.std(ddof=1)*math.sqrt(252):.4f} Sharpe {sharpe:.3f} Sortino {sortino:.3f} dd {dd*math.sqrt(252):.4f}")
        print(f" beta {beta:.3f} se {se_beta:.3f} corr {corr:.3f} R2 {corr**2:.3f} t(beta=1) {t_beta1:.2f} Treynor {treynor:.4f} Jensen {jensen:.4f}")
        print(f" t(mean=0) {t_mean:.2f}  t(mean CRM-SPX=0) {t_diff:.2f}")
        return dict(beta=beta, vol=ann_vol)

    def norm_p(t):
        return math.erfc(abs(t)/math.sqrt(2))
    m1 = np.array([d > "2025-12-30" for d in rd])
    stats(m1, "1Y daily")
    stats(np.ones(len(r),bool), "2Y daily")
    stats(np.array([d[:4]=="2025" for d in rd]), "CY2025 daily")
    stats(np.array([d[:4]=="2026" for d in rd]), "CY2026 daily")
    # upside / downside beta 2Y
    for lab,mask in [("down-mkt", m<0),("up-mkt", m>0)]:
        cov=np.cov(r[mask],m[mask]); print(lab,"beta",round(cov[0,1]/cov[1,1],3), mask.sum())
    # weekly returns 2Y
    wk = {}
    for d,a,b in zip(days, adj, mx):
        iso = datetime.date.fromisoformat(d).isocalendar()[:2]
        wk[iso]=(a,b)
    keys = sorted(wk)
    wa = np.array([wk[k][0] for k in keys]); wb=np.array([wk[k][1] for k in keys])
    wr = wa[1:]/wa[:-1]-1; wm = wb[1:]/wb[:-1]-1
    for n_ in [len(wr), 104, 52]:
        x=wr[-n_:]; y=wm[-n_:]; cov=np.cov(x,y); print("weekly n",len(x),"beta",round(cov[0,1]/cov[1,1],3),"corr",round(np.corrcoef(x,y)[0,1],3), "vol", round(x.std(ddof=1)*math.sqrt(52),3))
    # monthly
    def monthly(f1,f2):
        a=load(f1); b=load(f2)
        k=sorted(set(a)&set(b))
        pa=np.array([a[d][1] for d in k]); pb=np.array([b[d][0] for d in k])
        return k, pa, pb
    k,pa,pb = monthly('crm_m61.json','spx_m61.json')
    print("monthly keys", k[0], k[-1], len(k))
    ra = pa[1:]/pa[:-1]-1; rb = pb[1:]/pb[:-1]-1
    for n_ in [len(ra),60,36,24]:
        x=ra[-n_:]; y=rb[-n_:]; cov=np.cov(x,y)
        beta=cov[0,1]/cov[1,1]; corr=np.corrcoef(x,y)[0,1]
        res = x - (x.mean()-beta*y.mean()+beta*y); se = math.sqrt(np.sum(res**2)/(len(x)-2))/math.sqrt(np.sum((y-y.mean())**2))
        print("monthly n",len(x),"beta",round(beta,3),"se",round(se,3),"corr",round(corr,3),"vol",round(x.std(ddof=1)*math.sqrt(12),3),"spxvol",round(y.std(ddof=1)*math.sqrt(12),3),
              "Sharpe", round((x.mean()-RF/12)/x.std(ddof=1)*math.sqrt(12),3))
    # 5Y monthly total return / max drawdown (adj, month-end closes) incl 12-30
    pa2 = np.append(pa, adj[-1]); peak=np.maximum.accumulate(pa2); mdd = ((pa2-peak)/peak).min()
    print("5Y monthly MDD", round(mdd,4), "5Y CAGR (Nov21->Dec30'26)", round((adj[-1]/pa[0])**(1/((datetime.date(2026,12,30)-datetime.date(2021,11,30)).days/365.25))-1,4))
    # daily MDD 2Y
    peak=np.maximum.accumulate(px); dd_=(px-peak)/peak; i=int(np.argmin(dd_)); j=int(np.argmax(px[:i+1]))
    print("2Y daily MDD", round(dd_.min(),4), "peak", days[j], round(px[j],2), "trough", days[i], round(px[i],2), "current DD from 2Y high", round(dd_[-1],4), "high", round(px.max(),2))
    print("52w low close", round(px[-252:].min(),2), days[-252:][int(np.argmin(px[-252:]))], "52w low intraday", round(low[-252:].min(),2))
    # VaR / CVaR
    for lab, x in [("1Y", r[m1]), ("2Y", r)]:
        for a in [0.95,0.99]:
            q = np.quantile(x, 1-a); cv = x[x<=q].mean()
            z = {0.95:1.6449,0.99:2.3263}[a]
            print(f"{lab} hist VaR{int(a*100)} {q:.4f} CVaR {cv:.4f} param VaR {x.mean()-z*x.std(ddof=1):.4f}")
        for h in [21,63]:
            rh = np.array([np.prod(1+x[i:i+h])-1 for i in range(len(x)-h+1)])
            q=np.quantile(rh,0.05); print(f"{lab} overlapping {h}d VaR95 {q:.4f} CVaR {rh[rh<=q].mean():.4f} worst {rh.min():.4f}")
    # moments / JB
    x=r; n=len(x); s=((x-x.mean())**3).mean()/x.std()**3; kurt=((x-x.mean())**4).mean()/x.std()**4
    jb = n/6*(s**2+(kurt-3)**2/4)
    print("2Y skew",round(s,3),"kurt",round(kurt,3),"JB",round(jb,1))
    ac = np.corrcoef(r[1:], r[:-1])[0,1]; print("lag1 autocorr", round(ac,3), "t", round(ac*math.sqrt(len(r)),2))
    # ADF (lag 5, constant)
    def adf(y, p=5):
        dy=np.diff(y); T=len(dy)
        X=[]; Y=[]
        for t in range(p,T):
            X.append([1.0, y[t]] + [dy[t-i] for i in range(1,p+1)]); Y.append(dy[t])
        X=np.array(X); Y=np.array(Y)
        b=np.linalg.lstsq(X,Y,rcond=None)[0]; res=Y-X@b
        s2=(res@res)/(len(Y)-X.shape[1]); cov=s2*np.linalg.inv(X.T@X)
        return b[1]/math.sqrt(cov[1,1])
    print("ADF log price", round(adf(np.log(adj)),3), "ADF returns", round(adf(r),3), "(5% crit ~ -2.87)")
    # momentum 12-1
    def px_on(d):
        ks=[k for k in days if k<=d]; return crm[ks[-1]][1], ks[-1]
    a12,_=px_on("2025-12-30"); a1,d1=px_on("2026-11-30")
    print("mom 12-1", round(a1/a12-1,4), d1, "1Y price ret", round(adj[-1]/a12-1,4))
    # Since 09-11 and since entry
    p911 = crm[[k for k in days if k<="2026-09-11"][-1]][0]; s911=spx[[k for k in days if k<="2026-09-11"][-1]][0]
    print("since 09-11 CRM", round(px[-1]/p911-1,4), p911, "SPX", round(mx[-1]/s911-1,4))
    # Q3 FY27 event window
    print("Dec window:")
    for d in [k for k in days if k>="2026-11-25"]:
        i=days.index(d); print("  ",d, round(crm[d][0],2), round(crm[d][2],2), f"{crm[d][0]/crm[days[i-1]][0]-1:+.4f}", f"spx {spx[d][0]/spx[days[i-1]][0]-1:+.4f}")

print('\n== price statistics')
price_stats()
