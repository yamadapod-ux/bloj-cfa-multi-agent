# -*- coding: utf-8 -*-
"""Charlie - independent recheck of the three ADSK models (own code, not importing theirs).
Paths: Emma = table in agent_notes/emma/2026-11-30_ADSK.md; Quinn/Bear = yearly rev+NOPAT printed by their models (rounded $M)."""
import sys
sys.stdout.reconfigure(encoding="utf-8")

PRICE, ND, SH, RE, RT = 218.45, 2568.0, 210.0, 0.25, 0.20
S = 29 / 365
STUB_CF = 8368 * 0.27 * 0.79 * (1 - 0.161 / RE) * S

def dcf(g, nopat, w, tg):
    fc = [n * (1 - max(x, 0) / RE) for x, n in zip(g, nopat)]
    assert all(f <= n for f, n in zip(fc, nopat))
    t = [S + i + 0.5 for i in range(len(fc))]
    pv = STUB_CF / (1 + w) ** (S / 2) + sum(f / (1 + w) ** x for f, x in zip(fc, t))
    cf = nopat[-1] * (1 + tg) * (1 - tg / RT)
    assert cf <= nopat[-1] * (1 + tg) and tg <= 0.03
    pvtv = cf / (w - tg) / (1 + w) ** t[-1]
    return (pv + pvtv - ND) / SH, pvtv / (pv + pvtv)

def growth(rev, g1):
    return [g1] + [rev[i] / rev[i - 1] - 1 for i in range(1, len(rev))]

# Emma: FY28-FY36
er = [8368.0, 9455.8, 10496.0, 11545.6, 12584.7, 13591.5, 14542.9, 15415.4, 16186.2, 16833.7]
em = [.28, .29, .30, .31, .315, .32, .325, .33, .33]
emma, tv = dcf([er[i] / er[i - 1] - 1 for i in range(1, 10)], [r * m * .79 for r, m in zip(er[1:], em)], .1044, .03)
print("Emma  %.2f  TV/EV %.1f%%" % (emma, tv * 100))

Q = {"Bear": (8829, [9.0,8.2,7.4,6.7,5.9,5.1,4.3,3.6,2.8,2.0], [1810,1969,2127,2281,2429,2566,2692,2802,2895,2968], .1144, .025),
     "Base": (9234, [14.0,12.9,11.8,10.7,9.6,8.4,7.3,6.2,5.1,4.0], [2096,2405,2730,3069,3414,3758,4094,4413,4706,4964], .1044, .03)}
qv = {k: dcf([x / 100 for x in v[1]], v[2], v[3], v[4])[0] for k, v in Q.items()}
# Quinn Bull: linear growth 17%->6%, NOPAT margin 23.5%->30%
rev, g, n = 8100.0, [], []
for i in range(10):
    gi = .17 + (.06 - .17) * i / 9
    rev *= 1 + gi
    g.append(gi); n.append(rev * (.235 + (.30 - .235) * i / 9))
qn_bull = n
qv["Bull"] = dcf(g, qn_bull, .0994, .03)[0]
quinn = .25 * qv["Bear"] + .55 * qv["Base"] + .20 * qv["Bull"]
print("Quinn", {k: round(v, 2) for k, v in qv.items()}, "P-W %.2f" % quinn)

B = {"Bear": ([8667,9221,9753,10257,10725,11148,11519,11833,12083,12264], [1647,1762,1875,1983,2085,2180,2265,2340,2403,2453], .1194, .020),
     "Base": ([9153,10246,11362,12479,13575,14623,15598,16473,17223,17826], [1922,2186,2462,2745,3032,3315,3587,3844,4076,4278], .1044, .028),
     "Bull": ([9396,10785,12246,13757,15285,16797,18253,19611,20832,21873], [2161,2540,2953,3393,3855,4330,4807,5273,5717,6125], .0994, .030)}
bv = {}
for k, (r, n, w, tg) in B.items():
    g1 = r[0] / 8100 - 1
    bv[k] = dcf(growth(r, g1), n, w, tg)[0]
bear = .35 * bv["Bear"] + .45 * bv["Base"] + .20 * bv["Bull"]
print("Bear ", {k: round(v, 2) for k, v in bv.items()}, "P-W %.2f" % bear)

bl = .4 * emma + .3 * quinn + .3 * bear
wo = (.4 * emma + .3 * quinn) / .7
print("Blended %.2f MOS %.2f%% | ex-Bear %.2f MOS %.2f%%" % (bl, (bl / PRICE - 1) * 100, wo, (wo / PRICE - 1) * 100))

# ---- Blended sensitivity (same shift applied to all three models) ----
def run(dw=0.0, re=RE, rt=RT, tg_cap=0.03, mid=True, dg=0.0):
    def one(rev_g, nopat, w, tg):
        if dg:   # shift revenue growth every year, margins unchanged
            k = 1.0; nopat2 = []
            for x, n in zip(rev_g, nopat):
                k *= (1 + x + dg) / (1 + x); nopat2.append(n * k)
            nopat, rev_g = nopat2, [x + dg for x in rev_g]
        w += dw; tg = min(tg, tg_cap)
        stub = 8368 * .27 * .79 * (1 - .161 / re) * S
        t = [S + i + (0.5 if mid else 1.0) for i in range(len(nopat))]
        pv = stub / (1 + w) ** (S / 2 if mid else S) + sum(n * (1 - max(g, 0) / re) / (1 + w) ** x for g, n, x in zip(rev_g, nopat, t))
        pv += nopat[-1] * (1 + tg) * (1 - tg / rt) / (w - tg) / (1 + w) ** t[-1]
        return (pv - ND) / SH
    e = one([er[i] / er[i-1] - 1 for i in range(1, 10)], [r*m*.79 for r, m in zip(er[1:], em)], .1044, .03)
    qb = [.17 + (.06-.17)*i/9 for i in range(10)]
    q = (.25*one([x/100 for x in Q["Bear"][1]], Q["Bear"][2], .1144, .025) + .55*one([x/100 for x in Q["Base"][1]], Q["Base"][2], .1044, .03)
         + .20*one(qb, qn_bull, .0994, .03))
    b = sum(p * one(growth(r, r[0]/8100-1), nn, w, tg) for p, (r, nn, w, tg) in zip((.35, .45, .20), B.values()))
    return e, q, b, .4*e + .3*q + .3*b

base = run()[3]
for name, kw in [("ฐาน", {}), ("WACC -50bp", dict(dw=-.005)), ("WACC +50bp", dict(dw=.005)), ("WACC ฐาน 10.33 (Kd เก่า)", dict(dw=-.0011)),
                 ("คิดลดสิ้นปี", dict(mid=False)), ("RONIC explicit 50%", dict(re=.50)), ("RONIC explicit 15%", dict(re=.15)),
                 ("RONIC terminal 15%", dict(rt=.15)), ("RONIC terminal 25%", dict(rt=.25)), ("TGR <= 2.5%", dict(tg_cap=.025)),
                 ("growth +2pp ทุกปี", dict(dg=.02)), ("growth +4pp ทุกปี", dict(dg=.04))]:
    e, q, b, v = run(**kw)
    print("SENS %-28s E %.2f Q %.2f B %.2f Blended %.2f MOS %+.1f%% d %+.1f%%" % (name, e, q, b, v, (v/PRICE-1)*100, (v/base-1)*100))
lo, hi = 0.0, 0.15
for _ in range(40):
    m = (lo + hi) / 2
    lo, hi = (m, hi) if run(dg=m)[3] < PRICE else (lo, m)
print("SENS growth shift for Blended = price: +%.1fpp/yr" % (lo * 100))
