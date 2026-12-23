"""Quinn CRM 2026-12-19 - FCFF-after-SBC DCF, 3 scenarios, sensitivity, reverse DCF, FV5.
All inputs hard-coded below with source in agent_notes/quinn/2026-12-19_CRM_full.md (Inputs table).
Assumptions (scenario growth/margin/RONIC/TGR/probabilities) were fixed BEFORE running (see notes, 'pre-run register').
Run: python -I dcf_model.py
"""
import math, itertools, json

# ---------------- locked / sourced inputs ----------------
PRICE = 157.66                 # close 2026-12-18 (Yahoo + stockanalysis)
SH_BASIC = 796.0               # M shares, locked by Atlas
SH_DIL = 807.0                 # Q4 FY27 diluted guide (8-K ex.99.1) - sensitivity only
WACC = 0.0965                  # locked
REV_FY27 = 46.325              # $B guide midpoint 46.25-46.40
YR_OFFSET = 43 / 365.0         # valuation 2026-12-19 -> FY27 end 2027-01-31
NETDEBT_EXLEASE = 39.295 - (6.624 + 0.702)    # 31.969
NETDEBT_INCL_LEASE_VENDOR = 34.937
NONOP_GROSS = 12.226           # strategic investments carrying value
DTL = 0.21 * 4.413             # 21% x TTM gain on investments (lower-bound proxy for unrealised gain)
NONOP_NET = NONOP_GROSS - DTL
# TTM FCFF after SBC, unlevered
FCF_TTM, SBC_TTM, INT_TTM, TAX_INT = 14.443, 3.836, 1.404, 0.2384
REV_TTM = 45.309
FCFF_SBC_TTM = FCF_TTM - SBC_TTM + INT_TTM * (1 - TAX_INT)
C0 = FCFF_SBC_TTM / REV_TTM
KD = 0.0607; TAXR = 0.2384
DIV_PER_SH = 1.76

SCEN = {
    # growth FY28..FY32, cash-NOPAT margin path FY28..FY32 (end value linear), RONIC explicit/fade/terminal, TGR
    "Bear": dict(g=[.060, .050, .040, .035, .030], c_end=0.22, ronic=(0.15, 0.12, 0.11), tgr=0.020, p=0.30),
    "Base": dict(g=[.085, .080, .075, .070, .065], c_end=C0, ronic=(0.25, 0.20, 0.15), tgr=0.025, p=0.50),
    "Bull": dict(g=[.100, .100, .095, .090, .085], c_end=0.285, ronic=(0.35, 0.25, 0.20), tgr=0.030, p=0.20),
}

def path(g5, tgr, n_fade=5):
    """10-year growth path: 5 explicit + linear fade of growth to TGR in 5 years; returns list len 10 (+ g11=TGR)."""
    g = list(g5)
    last = g5[-1]
    for k in range(1, n_fade + 1):
        g.append(last + (tgr - last) * k / n_fade)
    return g

def run(sc, wacc=WACC, tgr=None, g_shift=0.0, c_override=None, ronic=None, detail=False, c0=C0):
    g5 = [x + g_shift for x in sc["g"]]
    tg = sc["tgr"] if tgr is None else tgr
    gs = path(g5, tg)
    ron = sc["ronic"] if ronic is None else ronic
    c_end = sc["c_end"] if c_override is None else c_override
    cs = []
    for t in range(1, 11):
        if c_override is not None:
            cs.append(c_override)
        elif t <= 5:
            cs.append(c0 + (c_end - c0) * t / 5)
        else:
            cs.append(c_end)
    rev = REV_FY27
    pv = 0.0
    rows = []
    fc = []
    for t in range(1, 11):
        rev = rev * (1 + gs[t - 1])
        g_next = gs[t] if t < 10 else tg
        r_t = ron[0] if t <= 5 else ron[1]
        rr = max(0.0, g_next / r_t)
        nopat = rev * cs[t - 1]
        f = nopat * (1 - rr)
        tt = t - 0.5 + YR_OFFSET
        pv += f / (1 + wacc) ** tt
        rows.append((t, gs[t - 1], rev, cs[t - 1], nopat, rr, f))
        fc.append(f)
    # terminal
    rev11 = rev * (1 + tg)
    nopat11 = rev11 * cs[-1]
    rr_T = tg / ron[2]
    f11 = nopat11 * (1 - rr_T)
    tv = f11 / (wacc - tg)
    pv_tv = tv / (1 + wacc) ** (10 - 0.5 + YR_OFFSET)
    ev = pv + pv_tv
    eq = ev + NONOP_NET - NETDEBT_EXLEASE
    ps = eq / SH_BASIC * 1000
    out = dict(ev=ev, pv_exp=pv, pv_tv=pv_tv, tvpct=pv_tv / ev, ps=ps, eq=eq, rows=rows, f11=f11, rr_T=rr_T, tv=tv, fc=fc, cs=cs, gs=gs)
    return out

def no_growth_value(c=C0, wacc=WACC):
    f = REV_FY27 * c
    ev = f / wacc * (1 + wacc) ** 0.5 / (1 + wacc) ** YR_OFFSET   # flat perpetuity, mid-year, no growth, no reinvestment
    return (ev + NONOP_NET - NETDEBT_EXLEASE) / SH_BASIC * 1000, ev

def fv5(sc, wacc=WACC):
    """Forward value at end of year 5 (FY32 end). Equity5 = PV_5(FCFF yr6+ incl fade+TV) + nonop - netdebt5; shares constant (SBC expensed => no net dilution; no buyback)."""
    r = run(sc, wacc)
    fc = r["fc"]
    pv5 = 0.0
    for t in range(6, 11):
        pv5 += fc[t - 1] / (1 + wacc) ** (t - 5 - 0.5)
    pv5 += r["tv"] / (1 + wacc) ** (10 - 5 - 0.5)
    # net debt roll: FCFF after SBC less after-tax interest on net debt less dividends
    nd = NETDEBT_EXLEASE
    for t in range(1, 6):
        interest_at = nd * KD * (1 - TAXR)
        nd = nd - fc[t - 1] + interest_at + DIV_PER_SH * SH_BASIC / 1000
    eq5 = pv5 + NONOP_NET - nd
    return eq5 / SH_BASIC * 1000, pv5, nd

def solve(fn, lo, hi, target=PRICE, it=200):
    flo, fhi = fn(lo) - target, fn(hi) - target
    if flo * fhi > 0:
        return None
    for _ in range(it):
        mid = (lo + hi) / 2
        fm = fn(mid) - target
        if flo * fm <= 0:
            hi, fhi = mid, fm
        else:
            lo, flo = mid, fm
    return (lo + hi) / 2

if __name__ == "__main__":
    print(f"FCFF_SBC TTM = {FCF_TTM} - {SBC_TTM} + {INT_TTM}*(1-{TAX_INT}) = {FCFF_SBC_TTM:.3f}B ; margin on TTM rev {C0*100:.2f}%")
    print(f"NONOP_NET = {NONOP_GROSS} - DTL {DTL:.3f} = {NONOP_NET:.3f}B = ${NONOP_NET/SH_BASIC*1000:.2f}/sh ; NetDebt ex-lease {NETDEBT_EXLEASE:.3f}B = ${NETDEBT_EXLEASE/SH_BASIC*1000:.2f}/sh")
    res = {}
    for k, sc in SCEN.items():
        r = run(sc)
        res[k] = r
        cagr = (r["rows"][4][2] / REV_FY27) ** 0.2 - 1
        print(f"\n== {k}: p={sc['p']}  FV=${r['ps']:.2f}  EV={r['ev']:.1f}B  PVexp={r['pv_exp']:.1f} PVTV={r['pv_tv']:.1f}  TV%={r['tvpct']*100:.1f}%  5y rev CAGR={cagr*100:.2f}%")
        print(" yr  g      rev    c      NOPATc   RR    FCFF")
        for row in r["rows"]:
            print(" %2d %5.2f%% %7.2f %5.2f%% %7.2f %5.1f%% %7.2f" % (row[0], row[1]*100, row[2], row[3]*100, row[4], row[5]*100, row[6]))
        print(f" terminal: FCFF11={r['f11']:.2f}  RR_T={r['rr_T']*100:.1f}%  TV={r['tv']:.1f}B")
        ng, nev = no_growth_value(sc["c_end"] if k != "Base" else C0)
        print(f" no-growth floor (c={sc['c_end']*100:.1f}%): ${ng:.2f}  (EV {nev:.1f}B)  -> FV {'>' if r['ps']>ng else '<'} floor")
        f5, pv5, nd5 = fv5(sc)
        print(f" FV5 (end FY32) = ${f5:.2f}  (PV5 {pv5:.1f}B, netdebt5 {nd5:.1f}B)")
    pw = sum(SCEN[k]["p"] * res[k]["ps"] for k in SCEN)
    print(f"\nP-W EV = ${pw:.2f}  | MOS (FV-P)/FV = {(pw-PRICE)/pw*100:.1f}% | FV/P-1 = {(pw/PRICE-1)*100:.1f}%")
    pw5 = sum(SCEN[k]["p"] * fv5(SCEN[k])[0] for k in SCEN)
    print(f"P-W FV5 = ${pw5:.2f} -> implied annual return = {((pw5/PRICE)**0.2-1)*100:.2f}%/yr (ex-dividends in price; divs paid inside net debt roll)")
    ke_b = 0.0492 + (0.67*1.27+0.33)*0.0462; ke_u = 0.0492 + 1.548*0.0462
    ke = (ke_b+ke_u)/2
    eq0 = pw*SH_BASIC/1000
    print(f"Consistency: Ke avg {ke*100:.2f}%  Equity0*(1+Ke)^5 = {eq0*(1+ke)**5:.1f}B  vs PW Equity5 = {pw5*SH_BASIC/1000:.1f}B + cumdiv {DIV_PER_SH*SH_BASIC/1000*5:.1f}B")

    # sensitivity base: WACC x TGR
    print("\nSens Base: WACC x TGR")
    waccs = [0.0900, 0.0933, 0.0965, 0.0997, 0.1029]
    tgrs = [0.020, 0.0225, 0.025, 0.0275, 0.030]
    print("WACC\\TGR " + " ".join(f"{t*100:6.2f}%" for t in tgrs))
    for w in waccs:
        print(f"{w*100:5.2f}%   " + " ".join(f"{run(SCEN['Base'], wacc=w, tgr=t)['ps']:7.1f}" for t in tgrs))
    print("\nSens P-W EV: WACC x TGR-shift (all scenarios TGR shifted so base=col)")
    for w in waccs:
        row = []
        for t in tgrs:
            d = t - 0.025
            v = sum(SCEN[k]["p"] * run(SCEN[k], wacc=w, tgr=SCEN[k]["tgr"] + d)["ps"] for k in SCEN)
            row.append(v)
        print(f"{w*100:5.2f}%   " + " ".join(f"{v:7.1f}" for v in row))
    # matrix 2: growth shift x cash margin (flat from yr1)
    print("\nSens Base: growth shift (pp on each explicit yr) x flat cash margin")
    gsh = [-0.03, -0.015, 0.0, 0.015, 0.03]
    cms = [0.218, 0.238, C0, 0.278, 0.298]
    print("gshift\\c  " + " ".join(f"{c*100:6.1f}%" for c in cms))
    for gsft in gsh:
        print(f"{gsft*100:+5.1f}pp   " + " ".join(f"{run(SCEN['Base'], g_shift=gsft, c_override=c)['ps']:7.1f}" for c in cms))
    # RONIC sensitivity (base)
    print("\nBase: RONIC (explicit/fade/terminal) variants")
    for rn in [(0.109, 0.109, 0.109), (0.15, 0.12, 0.11), (0.25, 0.20, 0.15), (0.35, 0.25, 0.20), (0.60, 0.40, 0.30), (0.25, 0.20, WACC)]:
        print(rn, f"${run(SCEN['Base'], ronic=rn)['ps']:.2f}")
    # reverse DCF (base other things equal)
    print("\nReverse DCF @ $157.66 (Base, one variable at a time)")
    b = SCEN["Base"]
    gshift = solve(lambda x: run(b, g_shift=x)["ps"], -0.12, 0.05)
    print("growth shift (all explicit yrs):", None if gshift is None else f"{gshift*100:+.2f}pp", end="")
    if gshift is not None:
        rr_ = run(b, g_shift=gshift)
        cagr_ = (rr_["rows"][4][2] / REV_FY27) ** 0.2 - 1
        print(f" CAGR={cagr_*100:.2f}% (yr1 g {rr_['gs'][0]*100:.2f}%)")
    cm = solve(lambda x: run(b, c_override=x)["ps"], 0.05, 0.40)
    print("flat cash margin:", None if cm is None else f"{cm*100:.2f}%")
    wm = solve(lambda x: run(b, wacc=x)["ps"], 0.07, 0.20)
    print("WACC:", None if wm is None else f"{wm*100:.2f}%")
    tm = solve(lambda x: run(b, tgr=x)["ps"], -0.05, 0.03)
    print("TGR:", None if tm is None else f"{tm*100:.2f}%")
    # market-implied: what P-W EV needs
    # price-implied 'no growth' check
    ng, nev = no_growth_value(C0)
    print(f"No-growth value (c={C0*100:.1f}%): ${ng:.2f}; price premium over no-growth = {(PRICE/ng-1)*100:.1f}%")
    # implied: at price, EV market (ex-lease)
    ev_mkt = PRICE * SH_BASIC / 1000 + NETDEBT_EXLEASE - NONOP_NET
    print(f"Market-implied operating EV (price*sh + ND exlease - nonop net) = {ev_mkt:.1f}B ; /FCFF_SBC_TTM = {ev_mkt/FCFF_SBC_TTM:.2f}x ; FCFF yield = {FCFF_SBC_TTM/ev_mkt*100:.2f}%")
    # share-count & lease sensitivities (Base)
    base = run(b)
    print(f"\nBase FV ${base['ps']:.2f}; diluted 807M -> ${base['eq']/SH_DIL*1000:.2f}; netdebt incl lease(vendor 34.937) -> ${(base['ev']+NONOP_NET-NETDEBT_INCL_LEASE_VENDOR)/SH_BASIC*1000:.2f}; no non-op assets -> ${(base['ev']-NETDEBT_EXLEASE)/SH_BASIC*1000:.2f}; no DTL -> ${(base['ev']+NONOP_GROSS-NETDEBT_EXLEASE)/SH_BASIC*1000:.2f}")
    # NOPAT-basis cross-check (Basis B) : c = (34.3%-9.0%)*(1-20.5%) = 20.11%
    cB = (0.343 - 0.09) * (1 - 0.205)
    print(f"\nBasis B (accounting NOPAT = (34.3%-9.0% SBC)*(1-20.5%) = {cB*100:.2f}% margin):")
    for k, sc in SCEN.items():
        sc2 = dict(sc)
        # scale: margin path shift by same relative change as basis A path
        c_end_B = sc["c_end"] * cB / C0
        r = run(sc2, c_override=None, c0=cB) if False else None
    for k, sc in SCEN.items():
        sc2 = dict(sc); sc2["c_end"] = sc["c_end"] * cB / C0
        r = run(sc2, c0=cB)
        print(f"  {k}: ${r['ps']:.2f}")
    pwB = sum(SCEN[k]["p"] * run(dict(SCEN[k], c_end=SCEN[k]["c_end"] * cB / C0), c0=cB)["ps"] for k in SCEN)
    print(f"  P-W basis B = ${pwB:.2f}")
