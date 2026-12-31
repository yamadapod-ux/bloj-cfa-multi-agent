# bear_regn.py - Bear challenge model, REGN, 2027-01-01. Standard library only.
# Run:  python -I bear_regn.py
# Units: $bn unless noted; per share in USD. Index 0..9 = FY2027..FY2036.
# Locked inputs: agent_notes/atlas/2027-01-01_REGN.md
# Operating lines Bear does not challenge are taken from Emma's note. The rest is Bear judgment.
# "EXPECT" comments are hand-computed values. This script had NOT been executed when they were written
# (the Bear session had no code-execution tool). Run it and compare before relying on the note.
import itertools

PRICE, WACC, G, RONIC, TAX = 1026.73, 0.0822, 0.025, 0.15, 0.15
SHARES, BRIDGE, REV26, NWC = 0.1056, 16.5, 17.60, 0.20
EMMA_FV, QUINN_FV = (1035.0, 1001.0), (1101.62, 1065.01)   # (mid-year, year-end)

OTHER    = [8.90, 9.21, 9.45, 9.50, 9.48, 9.25, 8.91, 8.48, 7.88, 6.79]  # EYLEA+Bayer+Libtayo+other
COGS     = [1.29, 1.36, 1.41, 1.43, 1.44, 1.42, 1.38, 1.31, 1.21, 1.03]
COCM     = [0.40, 0.40, 0.40, 0.40, 0.40, 0.35, 0.30, 0.30, 0.30, 0.30]  # net of reimbursement
SGA      = [3.00, 3.10, 3.20, 3.25, 3.25, 3.00, 2.70, 2.50, 2.35, 2.25]
RD_EMMA  = [7.60, 7.95, 8.10, 8.10, 7.90, 7.30, 6.70, 6.30, 6.10, 6.00]
RD_BEAR  = [7.60, 7.95, 8.10, 8.10, 7.90, 7.00, 6.10, 5.50, 5.10, 4.70]  # ~30% of revenue after LOE
CAPEX_DA = [0.53, 0.48, 0.44, 0.36, 0.29, 0.23, 0.18, 0.13, 0.12, 0.11]  # capex minus D&A
PIPE_REV  = [0.05, 0.28, 0.81, 1.74, 3.09, 4.68, 6.10, 7.42, 8.37, 8.84]  # Emma, incl. milestones
PIPE_COST = [0.03, 0.06, 0.30, 0.70, 1.12, 1.63, 2.11, 2.50, 2.79, 2.92]
PIPE_NET  = [r - c for r, c in zip(PIPE_REV, PIPE_COST)]
MS36 = 0.15                                                               # FY36 milestones, not in TV

# Dupixent global sales before loss of exclusivity, FY27..FY31, and probability
CURVES = {"sanofi": ([27.5, 28.5, 29.0, 28.7, 27.5], 0.25),
          "mid":    ([28.3, 31.0, 32.3, 32.8, 32.0], 0.45),
          "emma":   ([29.0, 32.5, 34.5, 36.0, 37.0], 0.20),
          "bull":   ([29.5, 33.0, 36.5, 40.0, 42.0], 0.10)}
US = 0.774
# (US remaining yr1..5, ex-US remaining yr1..5, probability)
EROS = {"shallow": ([.80, .60, .45, .37, .32], [1.05, .88, .72, .60, .52], 0.20),
        "base":    ([.65, .40, .24, .19, .16], [1.03, .80, .62, .50, .44], 0.55),
        "deep":    ([.55, .26, .15, .12, .11], [1.00, .72, .52, .40, .34], 0.25)}
LOE  = {"early": 0.20, "base": 0.55, "late": 0.25}
PROD = {0.35: 0.30, 0.60: 0.45, 1.00: 0.15, 1.35: 0.10}                   # x Emma's pipeline


def gprof(depth):
    us, ex, _ = EROS[depth]
    return [US * u + (1 - US) * e for u, e in zip(us, ex)]


def dupi(c, loe, g):
    """REGN Dupixent profit share FY27..36, terminal-base value, post-2036 excess."""
    c31 = c[4]
    ps = [0.395 * x for x in c] + [0.0] * 5
    extra = 0.0
    if loe == "base":                       # US 2032 / EU 2033
        ps[5] = 0.38 * g[0] * c31
        for i in range(6, 10):
            ps[i] = 0.36 * g[i - 5] * c31
        resid = ps[9]
    elif loe == "early":                    # US mid-2031
        ps[4] = 0.38 * (1 + g[0]) / 2 * c31
        for i in range(5, 9):
            ps[i] = 0.36 * (g[i - 5] + g[i - 4]) / 2 * c31
        ps[9] = 0.36 * g[4] * c31
        resid = ps[9]
    else:                                   # late, 2034+
        ref = 0.93 * c31
        ps[5] = 0.395 * 0.95 * c31
        ps[6] = 0.395 * ref
        ps[7] = 0.38 * g[0] * ref
        ps[8] = 0.36 * g[1] * ref
        ps[9] = 0.36 * g[2] * ref
        resid = 0.36 * g[4] * ref           # TV must not capitalise a still-eroding year
        extra = 0.36 * (g[3] - g[4]) * ref  # 2037 excess over residual
    return ps, resid, extra


def model(ps, resid, extra, m, rd, wacc=WACC):
    ebit = [ps[i] + OTHER[i] - COGS[i] - COCM[i] - SGA[i] - rd[i] + m * PIPE_NET[i] for i in range(10)]
    rev = [ps[i] + OTHER[i] + m * PIPE_REV[i] for i in range(10)]
    prev = [REV26] + rev[:-1]
    fcff = [ebit[i] * (1 - TAX) - CAPEX_DA[i] - NWC * (rev[i] - prev[i]) for i in range(10)]
    tv_base = ebit[9] - m * MS36 - ps[9] + resid
    tv = tv_base * (1 - TAX) * (1 + G) * (1 - G / RONIC) / (wacc - G)
    x = extra * (1 - TAX)
    pv_exp = sum(fcff[i] * (1 + wacc) ** -(i + 0.5) for i in range(10))
    pv_tv = tv * (1 + wacc) ** -9.5
    ev = pv_exp + pv_tv + x * (1 + wacc) ** -10.5
    return {"ev": ev, "pv_exp": pv_exp, "pv_tv": pv_tv, "tv": tv, "x": x,
            "ebit": ebit, "rev": rev, "fcff": fcff}


def fv(ev):
    return (ev + BRIDGE) / SHARES


def fv_end(ev, wacc=WACC):
    return (ev / (1 + wacc) ** 0.5 + BRIDGE) / SHARES


def mos(v):
    return (v - PRICE) / v


def blend(e, q, b):
    return 0.4 * e + 0.3 * q + 0.3 * b


def mix(curves, loes, depths):
    """Probability mix of Dupixent streams. curves=[(list,p)], loes=[(name,p)], depths=[(g,p)]."""
    ps, resid, extra = [0.0] * 10, 0.0, 0.0
    for (c, pc), (l, pl), (g, pg) in itertools.product(curves, loes, depths):
        p = pc * pl * pg
        s, r, x = dupi(c, l, g)
        ps = [a + p * b for a, b in zip(ps, s)]
        resid += p * r
        extra += p * x
    return ps, resid, extra


ALL_C = list(CURVES.values())
ALL_L = list(LOE.items())
ALL_D = [(gprof(d), EROS[d][2]) for d in EROS]
EM = sum(k * v for k, v in PROD.items())                                  # EXPECT 0.66


def expected(curve=None, loe=None, depth=None, prod=None, rd=RD_BEAR, wacc=WACC):
    cs = [(CURVES[curve][0], 1.0)] if curve else ALL_C
    ls = [(loe, 1.0)] if loe else ALL_L
    ds = [(gprof(depth), 1.0)] if depth else ALL_D
    s, r, x = mix(cs, ls, ds)
    return model(s, r, x, prod if prod else EM, rd, wacc)


def row(name, vals):
    print("%-10s " % name + " ".join("%6.2f" % v for v in vals))


print("=== 1. Bear probability-weighted base ===")
ps, resid, extra = mix(ALL_C, ALL_L, ALL_D)
base = model(ps, resid, extra, EM, RD_BEAR)
row("DupiShare", ps)          # EXPECT 11.20 12.20 12.77 13.09 12.56 9.62 7.22 5.08 3.74 3.03
row("Revenue", base["rev"])   # EXPECT 20.14 21.59 22.76 23.74 24.08 21.96 20.15 18.46 17.14 15.66
row("EBIT", base["ebit"])     # EXPECT 7.83 8.74 9.45 10.09 10.35 9.11 8.28 7.20 6.34 5.45
row("FCFF", base["fcff"])     # EXPECT 5.61 6.66 7.36 8.02 8.44 7.94 7.22 6.33 5.53 4.82
print("PV explicit %.2f  PV TV %.2f  EV %.2f" % (base["pv_exp"], base["pv_tv"], base["ev"]))  # 47.42 30.36 77.82
B_MID, B_END = fv(base["ev"]), fv_end(base["ev"])
print("Bear FV mid %.2f (MOS %.1f%%)  year-end %.2f (MOS %.1f%%)"
      % (B_MID, 100 * mos(B_MID), B_END, 100 * mos(B_END)))           # 893.16 -15.0 | 864.62 -18.7

print("\n=== 2. Blended (40/30/30) ===")
for label, k, b in (("mid-year", 0, B_MID), ("year-end", 1, B_END)):
    bl = blend(EMMA_FV[k], QUINN_FV[k], b)
    ex = (0.4 * EMMA_FV[k] + 0.3 * QUINN_FV[k]) / 0.7
    print("%s: blended %.2f MOS %.2f%% | ex-Bear %.2f MOS %.2f%%"
          % (label, bl, 100 * mos(bl), ex, 100 * mos(ex)))            # 1012.43 -1.41 / 1063.55 +3.46
                                                                      # 979.29 -4.84 / 1028.43 +0.17
# itepekimab removed: Emma's own sensitivity row 27 gives 1,019; Quinn's "fail" effect is -8
e_fix, q_fix = 1019.0, QUINN_FV[0] - 8
bl = blend(e_fix, q_fix, B_MID)
ex = (0.4 * e_fix + 0.3 * q_fix) / 0.7
print("Itepekimab fix: blended %.2f MOS %.2f%% | ex-Bear %.2f MOS %.2f%%"
      % (bl, 100 * mos(bl), ex, 100 * mos(ex)))                        # 1003.63 -2.30 | 1050.98 +2.31
NEED = (PRICE - 0.4 * EMMA_FV[0] - 0.3 * QUINN_FV[0]) / 0.3
print("Bear FV needed for blended MOS = 0: %.1f" % NEED)               # 940.8
slope = (fv(expected(prod=1.0)["ev"]) - B_MID) / (1.0 - EM)
print("Pipeline factor that gives blended MOS = 0: %.3f" % (EM + (NEED - B_MID) / slope))  # 0.768

print("\n=== 3. Bridge Emma -> Bear (per share) ===")
EMMA_C = [29.0, 32.5, 34.5, 36.0, 37.0]
GE = [28.8 / 37, 18.9 / 37, 13.9 / 37, 11.2 / 37, 9.8 / 37]
EC = [sum(c[i] * p for c, p in ALL_C) for i in range(5)]
row("Dupi exp", EC)           # EXPECT 28.36 30.88 32.34 33.14 32.88
steps = [
    ("Emma inputs in this framework", model(*dupi(EMMA_C, "base", GE), 1.0, RD_EMMA)),     # 1033.7
    ("Dupixent pre-LOE curve", model(*dupi(EC, "base", GE), 1.0, RD_EMMA)),                # -65.3
    ("LOE weights 20/55/25", model(*mix([(EC, 1.0)], ALL_L, [(GE, 1.0)]), 1.0, RD_EMMA)),  # +10.0
    ("Erosion depth", model(*mix([(EC, 1.0)], ALL_L, ALL_D), 1.0, RD_EMMA)),               # -25.8
    ("R&D scaled after LOE", model(*mix([(EC, 1.0)], ALL_L, ALL_D), 1.0, RD_BEAR)),        # +90.8
    ("Pipeline and replacement x0.66", model(*mix([(EC, 1.0)], ALL_L, ALL_D), EM, RD_BEAR)),  # -150.2
]
prev_v = None
for name, res in steps:
    v = fv(res["ev"])
    print("%-32s FV %8.1f  delta %s" % (name, v, "" if prev_v is None else "%+.1f" % (v - prev_v)))
    prev_v = v

print("\n=== 4. Conditional FV (other dimensions at expectation) ===")
for kw in ([{"curve": c} for c in CURVES] + [{"loe": l} for l in LOE]
           + [{"depth": d} for d in EROS] + [{"prod": m} for m in PROD]):
    v = fv(expected(**kw)["ev"])
    print("%-22s FV %7.1f  blended %7.1f" % (kw, v, blend(EMMA_FV[0], QUINN_FV[0], v)))
# FV:      curve 807/883/957/1028  loe 853/882/949  depth 1012/883/821  prod 756/867/1043/1198
# blended: curve 987/1009/1031/1053  loe 1001/1009/1029  depth 1048/1009/991  prod 971/1004/1057/1104

print("\n=== 5. Distribution over 144 branches ===")
branches = []
for (cn, (c, pc)), (l, pl), (d, (_, _, pd)), (m, pm) in itertools.product(
        CURVES.items(), LOE.items(), EROS.items(), PROD.items()):
    v = fv(model(*dupi(c, l, gprof(d)), m, RD_BEAR)["ev"])
    branches.append((v, pc * pl * pd * pm))
branches.sort()
print("check sum p %.4f  E[V] %.2f" % (sum(p for _, p in branches), sum(v * p for v, p in branches)))
print("P(V<price) %.1f%%  P(V<873) %.1f%%  P(V>=1208) %.1f%%" % (                       # 78.9 52.9 5.0
    100 * sum(p for v, p in branches if v < PRICE),
    100 * sum(p for v, p in branches if v < 873),
    100 * sum(p for v, p in branches if v >= 1208)))
print("min %.1f  max %.1f" % (branches[0][0], branches[-1][0]))                         # 571.7 1532.8
for q in (0.05, 0.10, 0.25, 0.50, 0.75, 0.90, 0.95):   # EXPECT 651 708 764 859 997 1146 1206
    cum = 0.0
    for v, p in branches:
        cum += p
        if cum >= q:
            print("P%02d %.0f" % (int(q * 100), v))
            break


def point(c, l, d, m):
    return fv(model(*dupi(CURVES[c][0], l, gprof(d)), m, RD_BEAR)["ev"])


print("\n=== 6. Paired scenarios ===")
for name, a in (("Bear", ("sanofi", "base", "base", 0.60)),           # 761.9
                ("Bull pair", ("emma", "late", "base", 1.00)),        # 1159.9
                ("Extreme bear", ("sanofi", "early", "deep", 0.35)),  # 571.7
                ("Extreme bull", ("bull", "late", "shallow", 1.35))): # 1532.8
    v = point(*a)
    print("%-13s %7.1f  vs price %+.1f%%" % (name, v, 100 * (v / PRICE - 1)))


def year5(res, wacc=WACC, dil=0.0252, out=3.14, rate=0.0507 * (1 - TAX)):
    ev5 = (sum(res["fcff"][i] * (1 + wacc) ** -(i + 1 - 5 - 0.5) for i in range(5, 10))
           + res["tv"] * (1 + wacc) ** -4.5 + res["x"] * (1 + wacc) ** -5.5)
    nc = BRIDGE
    for i in range(5):
        nc = nc * (1 + rate) + (res["fcff"][i] - out) * (1 + rate) ** 0.5
    sh = SHARES * (1 - dil) ** 5
    return ev5, nc, sh, (ev5 + nc) / sh, (ev5 / (1 + wacc) ** 0.5 + nc) / sh


print("\n=== 7. Year-5 value (end FY2031) ===")
ev5, nc5, sh5, v5, v5e = year5(base)
print("EV5 %.2f  net cash5 %.2f  shares5 %.1fm" % (ev5, nc5, sh5 * 1000))              # 71.94 42.75 92.9
print("FV5 mid %.1f  year-end %.1f  price CAGR %.2f%%" % (v5, v5e, 100 * ((v5 / PRICE) ** 0.2 - 1)))  # 1233.9 1203.9 3.74
print("FV5 if net share count falls only 1.5%%/yr: %.1f" % year5(base, dil=0.015)[3])  # 1171.3
ke = 0.0829
implied = (base["ev"] + BRIDGE) * (1 + ke) ** 5 - sum(3.14 * (1 + ke) ** (5 - t + 0.5) for t in range(1, 6))
print("consistency: model equity5 %.1f vs implied %.1f (%.1f%%)"
      % (ev5 + nc5, implied, 100 * ((ev5 + nc5) / implied - 1)))                       # about -5.3

print("\n=== 8. Other sensitivities ===")
v = fv(expected(rd=RD_EMMA)["ev"])
print("Emma R&D path: FV %.1f  blended %.1f" % (v, blend(EMMA_FV[0], QUINN_FV[0], v)))  # 802.3 985.2
for w in (0.0677, 0.0822, 0.0968, 0.1022):
    print("WACC %.2f%%: FV %.1f" % (100 * w, fv(expected(wacc=w)["ev"])))              # 1070 893 783 751
temp = -1.0 * (1 - TAX) * sum((1 + WACC) ** -(t - 0.5) for t in (1, 2)) / SHARES
perm = -1.25 * (1 - TAX) * (sum((1 + WACC) ** -(t - 0.5) for t in range(1, 11))
                            + (1 + G) * (1 - G / RONIC) / (WACC - G) * (1 + WACC) ** -9.5) / SHARES
ira = -0.07 * US * ps[4] * (1 - TAX) * (1 + WACC) ** -4.5 / SHARES
print("EBIT -1.0bn FY27-28 only %.1f | EBIT -1.25bn forever %.1f | IRA US -7%% in 2031 %.1f"
      % (temp, perm, ira))                                                             # -14.9 -140.5 -3.8

print("\n=== 9. Named pipeline (rNPV $bn, scaled from Emma's table) ===")
DRUGS = [  # name, Emma rNPV, Emma PoS, Bear PoS, Emma peak, Bear peak
    ("Factor XI", 6.0, .55, .45, 4.0, 3.5),
    ("Olatorepatide", 3.1, .65, .55, 2.5, 1.5),
    ("Long-acting IL-4Ra", 3.0, .35, .20, 8.0, 5.0),
    ("Linvoseltamab 1L", 2.6, .65, .55, 1.5, 1.5),
    ("Long-acting IL-13", 2.6, .45, .35, 5.0, 3.0),
    ("Odronextamab US", 1.6, .85, .80, 0.6, 0.5),
    ("Cat/birch", 1.3, .60, .50, 0.8, 0.8),
    ("POTS", 1.1, .45, .30, 1.0, 1.0),
    ("CIDEB siRNA", 0.9, .25, .15, 2.0, 2.0),
    ("Itepekimab (discontinued)", 0.8, .25, .00, 2.5, 2.5),
    ("Other oncology", 0.5, .15, .15, 1.5, 1.5),
    ("IL-4 / IL-4xIL-13", 0.4, .15, .08, 3.0, 3.0),
    ("Trevogrumab", 0.3, .10, .10, 1.5, 1.5),
    ("Sanofi milestones", 1.2, .30, .20, 1.0, 1.0),
]
te = tb = 0.0
for n, e, ep, bp, ek, bk in DRUGS:
    b = e * (bp / ep) * (bk / ek)
    te += e
    tb += b
    print("%-26s Emma %4.1f ($%3.0f)  Bear %4.2f ($%3.0f)" % (n, e, e / SHARES, b, b / SHARES))
print("total Emma %.1f  Bear %.2f  ratio %.3f" % (te, tb, tb / te))                    # 25.4 15.78 0.621

print("\n=== 10. First draft design (disclosure, VS2 1.5) ===")
DC = [([27.5, 28.2, 28.5, 28.7, 27.5], 0.25), ([28.5, 31.0, 32.2, 32.5, 31.5], 0.50), (EMMA_C, 0.25)]
DL = [("early", 0.20), ("base", 0.60), ("late", 0.20)]
draft = model(*mix(DC, DL, ALL_D), 0.60, RD_EMMA)
print("draft-design Bear FV %.1f (final %.1f)" % (fv(draft["ev"]), B_MID))             # 758.3 893.2
