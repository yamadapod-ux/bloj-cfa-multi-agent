"""Independent re-implementation of Emma's and Quinn's CRM models from their Inputs tables only."""
from math import erf, sqrt, log, exp

N = lambda x: 0.5 * (1 + erf(x / sqrt(2)))
P0, NONOP, ND, SH, REV27 = 152.95, 11.289, 31.969, 0.807, 46.325

# ---------- Emma ----------
def emma(wacc=0.0971, tgr=0.03, g=None, m=None, tax=0.213, ron=(0.25, 0.15), ron_t=0.15,
         nonop=11.29, sh=SH, stub=1.255, t0=31 / 365, detail=False):
    g = g or [8.5, 8.0, 7.5, 7.0, 6.5, 5.8, 5.1, 4.4, 3.7, 3.0]
    m = m or [25.84, 26.38, 26.92, 27.46, 28.00] + [28.00] * 5
    rev, rows = REV27, []
    for i in range(10):
        rev *= 1 + g[i] / 100
        nopat = rev * m[i] / 100 * (1 - tax)
        r = ron[0] if i < 5 else ron[1]
        rein = g[i] / 100 / r * nopat
        rows.append(dict(rev=rev, nopat=nopat, rein=rein, fcff=nopat - rein, t=t0 + i + 0.5))
    pv = [x["fcff"] * (1 + wacc) ** -x["t"] for x in rows]
    fcff_next = rows[-1]["nopat"] * (1 + tgr) * (1 - tgr / ron_t)
    tv = fcff_next / (wacc - tgr)
    pvtv = tv * (1 + wacc) ** -(t0 + 9.5)
    ev = stub + sum(pv) + pvtv
    eq = ev + nonop - ND
    out = dict(ev=ev, eq=eq, fv=eq / sh, pvexp=sum(pv[:5]), pvfade=sum(pv[5:]), pvtv=pvtv, tv=tv, rows=rows)
    return out

def emma_fv5(wacc=0.0971, tgr=0.03, buyback=True):
    d = emma(wacc=wacc, tgr=tgr)
    rows, t0 = d["rows"], 31 / 365
    ke, yld, kd, t = 0.1144, 0.0115, 0.0475, 0.213
    nd, sh, dps = ND - 1.255, SH, 1.76
    out = []
    for i in range(5):
        intr = nd * kd * (1 - t)
        new_sh = sh * (1 - 0.014) if buyback else sh
        price = P0 * (1 + ke - yld) ** (i + 0.5)
        bb = (sh - new_sh) * price
        div = dps * sh
        nd = nd - rows[i]["fcff"] + intr + div + bb
        sh, dps = new_sh, dps * 1.08
        out.append((intr, div, bb, nd, sh))
    t5 = t0 + 5
    ev5 = sum(x["fcff"] * (1 + wacc) ** -(x["t"] - t5) for x in rows[5:]) + d["tv"] * (1 + wacc) ** -((t0 + 9.5) - t5)
    fv5 = (ev5 + 11.29 - nd) / sh
    # consistency: Equity0*(1+Ke)^t - FV(dividends + buybacks) at end FY32
    fvd = sum((o[1] + o[2]) * (1 + ke) ** (t5 - (t0 + i + 0.5)) for i, o in enumerate(out))
    exp_eq = d["eq"] * (1 + ke) ** t5 - fvd
    return fv5, ev5, nd, sh, out, exp_eq, ev5 + 11.29 - nd

# ---------- Quinn ----------
SC = {
    "Disruption": (0.10, [5, 2, 0, -1, -1], [-0.2, 0.6, 1.4, 2.2, 3.0], [33, 31, 30, 29, 29], [9, 9, 8.5, 8, 8], 0.12, 0.0971),
    "Bear": (0.25, [7, 5.5, 4.5, 4, 3.5], [3.4, 3.3, 3.2, 3.1, 3.0], [34, 33.5, 33, 33, 33], [9] * 5, 0.15, 0.11),
    "Base": (0.45, [9, 8.5, 8, 7.5, 7], [6.2, 5.4, 4.6, 3.8, 3.0], [34.8, 35.3, 35.8, 36, 36], [8.8, 8.6, 8.4, 8.2, 8], 0.25, 0.15),
    "Bull": (0.20, [10.5, 11, 11, 10.5, 10], [8.6, 7.2, 5.8, 4.4, 3.0], [35.5, 36.5, 37.5, 38, 38.5], [8.7, 8.4, 8, 7.8, 7.5], 0.35, 0.20),
}

def quinn_one(s, wacc=0.0971, tgr=0.03, tax=0.23, mid=False, nonop=NONOP, sh=SH, ron_override=None):
    p, g1, g2, m, sbc, re_, rt = SC[s]
    if ron_override:
        re_, rt = ron_override
    g = g1 + g2
    rev, rows = REV27, []
    for i in range(10):
        rev *= 1 + g[i] / 100
        mm = m[min(i, 4)]
        ss = sbc[min(i, 4)]
        nopat = rev * (mm - ss) / 100 * (1 - tax)
        r = re_ if i < 5 else re_ + (rt - re_) * (i - 4) / 5
        fcff = nopat * (1 - max(g[i], 0) / 100 / r)
        rows.append(dict(rev=rev, nopat=nopat, fcff=fcff))
    shift = 0.5 if mid else 0.0
    pv = sum(x["fcff"] * (1 + wacc) ** -(i + 1 - shift) for i, x in enumerate(rows))
    tv = rows[-1]["nopat"] * (1 + tgr) * (1 - tgr / rt) / (wacc - tgr)
    pvtv = tv * (1 + wacc) ** -(10 - shift)
    ev = pv + pvtv
    return dict(ev=ev, fv=(ev + nonop - ND) / sh, rows=rows, tv=tv, tvshare=pvtv / ev)

def quinn_pw(**kw):
    return sum(SC[s][0] * quinn_one(s, **kw)["fv"] for s in SC)

def quinn_fv5(s, wacc=0.0971, buyback=True):
    d = quinn_one(s, wacc=wacc)
    rows = d["rows"]
    nd, sh, paid = ND, SH, []
    for i in range(5):
        intr = nd * 0.0473
        new_sh = sh * (1 - 0.014) if buyback else sh
        price = P0 * (1 + 0.1144 - 0.0115) ** (i + 1)
        bb = (sh - new_sh) * price
        div = 1.76 * sh
        nd = nd - rows[i]["fcff"] + intr + div + bb
        sh = new_sh
        paid.append(div + bb)
    ev5 = sum(x["fcff"] * (1 + wacc) ** -(j + 1) for j, x in enumerate(rows[5:])) + d["tv"] * (1 + wacc) ** -5
    eq5 = ev5 + NONOP - nd
    fv5 = eq5 / sh
    exp_eq = (d["fv"] * SH) * (1 + 0.1144) ** 5 - sum(c * (1.1144) ** (5 - i - 1) for i, c in enumerate(paid))
    irr = (fv5 / P0) ** 0.2 - 1
    return dict(fv5=fv5, nd=nd, sh=sh, ev5=ev5, irr=irr, paid=sum(paid), fcffcum=sum(x["fcff"] for x in rows[:5]), diff=eq5 / exp_eq - 1)

def touch(S0, B, T, sig, mu, monitor_daily=True):
    b = B * exp(-0.5826 * sig * sqrt(1 / 252)) if monitor_daily else B
    a, nu = log(b / S0), mu - sig * sig / 2
    s = sig * sqrt(T)
    return N((a - nu * T) / s) + exp(2 * nu * a / sig ** 2) * N((a + nu * T) / s)

if __name__ == "__main__":
    e = emma()
    print("EMMA FV %.2f MOS %.2f%% EV %.2f pvexp %.2f fade %.2f pvtv %.2f TV %.2f TVshare %.1f%%" % (
        e["fv"], (e["fv"] - P0) / e["fv"] * 100, e["ev"], e["pvexp"], e["pvfade"], e["pvtv"], e["tv"], e["pvtv"] / e["ev"] * 100))
    print("  rows rev", [round(r["rev"], 2) for r in e["rows"]])
    print("  rows fcff", [round(r["fcff"], 2) for r in e["rows"]])
    f5, ev5, nd5, sh5, path, exp_eq, eq5 = emma_fv5()
    print("EMMA FV5 %.2f EV5 %.2f ND5 %.2f sh5 %.4f; fixed-share FV5 %.2f; ret %.2f%%; consistency eq5 %.2f vs %.2f = %.1f%%" % (
        f5, ev5, nd5, sh5, emma_fv5(buyback=False)[0], ((f5 / P0) ** 0.2 - 1) * 100, eq5, exp_eq, (eq5 / exp_eq - 1) * 100))
    for lab, kw in [("WACC 9.03", dict(wacc=0.0903)), ("WACC 10.40", dict(wacc=0.104)), ("WACC 8.64", dict(wacc=0.0864)),
                    ("WACC 9.80", dict(wacc=0.098)), ("TGR 2.0", dict(tgr=0.02)), ("TGR 2.5", dict(tgr=0.025)),
                    ("Term RONIC=WACC", dict(ron_t=0.0971, ron=(0.25, 0.0971))), ("tax 23", dict(tax=0.23)),
                    ("no strategic", dict(nonop=0)), ("shares 830", dict(sh=0.830)),
                    ("margin flat 25.3", dict(m=[25.3] * 10)),
                    ("no amort addback", dict(m=[25.84 - 4.4, 26.38 - 4.4, 26.92 - 4.4, 27.46 - 4.4, 28.0 - 4.4] + [28.0 - 4.4] * 5)),
                    ("growth AI seat 6->3.5", dict(g=[6.0, 5.5, 5.0, 4.5, 3.5, 3.4, 3.3, 3.2, 3.1, 3.0]))]:
        r = emma(**kw)
        print("  %-24s FV %.2f  MOS %.1f%%" % (lab, r["fv"], (r["fv"] - P0) / r["fv"] * 100))
    for s, d in SC.items():
        r = quinn_one(s)
        f = quinn_fv5(s)
        print("QUINN %-10s EV %.1f FV %.2f TVsh %.0f%% FV5 %.2f IRR %.1f%% ND5 %.1f paid %.1f fcff %.1f consist %.1f%%" % (
            s, r["ev"], r["fv"], r["tvshare"] * 100, f["fv5"], f["irr"] * 100, f["nd"], f["paid"], f["fcffcum"], f["diff"] * 100))
    pw = quinn_pw()
    fv5 = sum(SC[s][0] * quinn_fv5(s)["fv5"] for s in SC)
    irr = (fv5 / P0) ** 0.2 - 1
    print("QUINN P-W FV %.2f MOS %.2f%% FV5 %.2f price CAGR %.2f%% +div %.2f%%" % (
        pw, (pw - P0) / pw * 100, fv5, irr * 100, irr * 100 + 1.76 / P0 * 100 * 0.86))
    for lab, kw in [("WACC 9.03", dict(wacc=0.0903)), ("WACC 10.40", dict(wacc=0.104)), ("WACC 8.64", dict(wacc=0.0864)),
                    ("mid-year", dict(mid=True)), ("TGR 2.0", dict(tgr=0.02)), ("no strategic", dict(nonop=0))]:
        v = quinn_pw(**kw)
        print("  %-12s P-W %.2f  (%.1f%%)" % (lab, v, (v / pw - 1) * 100))
    for sig, mu in [(0.351, 0.1144 - 0.0115), (0.422, 0.1144 - 0.0115), (0.488, 0.0506 - 0.0115)]:
        print("touch 144.80 sig %.3f mu %.4f: 3M close %.0f%% intraday %.0f%% | 6M close %.0f%% intraday %.0f%% | P(12M<P0) %.0f%%" % (
            sig, mu, touch(P0, 144.8, 0.25, sig, mu) * 100, touch(P0, 144.8, 0.25, sig, mu, False) * 100,
            touch(P0, 144.8, 0.5, sig, mu) * 100, touch(P0, 144.8, 0.5, sig, mu, False) * 100,
            N((-(mu - sig * sig / 2)) / sig) * 100))
