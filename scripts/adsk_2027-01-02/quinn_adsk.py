# -*- coding: utf-8 -*-
"""Quinn - ADSK re-value 2027-01-02 (ledger ACT-0470), VS2 1.3.
Inputs: agent_notes/atlas/2027-01-02_ADSK.md (locked), agent_notes/quinn/2026-11-30_ADSK.md (drivers).
Share/buyback history: SEC XBRL companyconcept API, CIK0000769397 (10-K FY2023-FY2026)."""
import sys
sys.stdout.reconfigure(encoding="utf-8")

PRICE, REV_TTM, TAX = 218.45, 8100.0, 0.21
W = {"Bear": 1.0, "Base": 0.0, "Bull": -0.5}          # WACC spread (pp)
PROB = {"Bear": 0.25, "Base": 0.55, "Bull": 0.20}
#            g_Y1  g_Y10 m_Y1   m_Y10  capex_Y10 g_terminal_old
SC = {"Bear": (0.09, 0.02, 0.205, 0.215, 0.014, 0.025),
      "Base": (0.14, 0.04, 0.227, 0.260, 0.012, 0.030),
      "Bull": (0.17, 0.06, 0.235, 0.300, 0.011, 0.035)}
STUB = 29 / 365                                        # FY27 remainder
STUB_CF = 8368 * 0.27 * 0.79 * (1 - 0.161 / 0.25) * STUB
KD_AT = 0.0535 * (1 - TAX)
KE_BASE = (0.1059 + 0.1151) / 2
NET_BUYBACK = ((795+852+1402) + (187+256+289) - (130+121+137)) / 3   # $M/yr FY24-26
DILUTION = (215 / 218) ** (1/3) - 1                    # diluted shares FY23->FY26

def lin(a, b, n=10):
    return [a + (b - a) * i / (n - 1) for i in range(n)]

def paths(g0, g10, m0, m10, cx10):
    gs, ms = lin(g0, g10), lin(m0, m10)
    cx, da = lin(0.0084, cx10), lin(0.0312, 0.03)
    rev, revs = REV_TTM, []
    for g in gs:
        rev *= 1 + g
        revs.append(rev)
    return gs, revs, [r*m for r, m in zip(revs, ms)], [r*(d-c) for r, d, c in zip(revs, da, cx)]

def value(name, wacc, *, term="ronic", rt=0.20, mid=True, reinvest="ronic", re=0.25,
          nd=2568.0, sh=210.0, drivers=None, gterm=None, gy1=None):
    g0, g10, m0, m10, cx10, gold = drivers or SC[name]
    tg = gold if gterm is None else gterm
    gs, revs, nopat, da_cx = paths(g0, g10, m0, m10, cx10)
    if reinvest == "capex":        # NOPAT + D&A - capex
        fcff = [n + x for n, x in zip(nopat, da_cx)]
    else:                          # method (ก): NOPAT x (1 - g/RONIC)
        gg = list(gs)
        if gy1 is not None:
            gg[0] = gy1
        fcff = [n * (1 - max(g, 0) / re) for n, g in zip(nopat, gg)]
    # new date = mid-year + stub (end-year alternative keeps the stub)
    if mid == "old":               # 2026-11-30 timing: Y1 = 1 full year, no stub
        t = [i + 1 for i in range(10)]
        pv_stub = 0.0
    else:
        t = [STUB + i + (0.5 if mid else 1.0) for i in range(10)]
        pv_stub = STUB_CF / (1 + wacc) ** (STUB / 2 if mid else STUB)
    pv_f = pv_stub + sum(f / (1+wacc)**x for f, x in zip(fcff, t))
    if term == "old":
        cf_tv = fcff[-1] * (1 + tg)
    else:
        cf_tv = nopat[-1] * (1 + tg) * (1 - tg / rt)
    tv = cf_tv / (wacc - tg)
    pv_tv = tv / (1+wacc)**t[-1]
    ev = pv_f + pv_tv
    return dict(fv=(ev - nd) / sh, ev=ev, pv_f=pv_f, pv_tv=pv_tv, tv=tv, fcff=fcff, nopat=nopat,
                revs=revs, g=gs, tg=tg, cf_tv=cf_tv, nopat11=nopat[-1]*(1+tg), wacc=wacc, t=t)

def pw(base_wacc, **kw):
    out = {}
    for n in SC:
        k = dict(kw)
        if k.pop("cap_g", True):
            k.setdefault("gterm", min(SC[n][5], 0.03))
        out[n] = value(n, base_wacc + W[n] / 100, **k)
    return sum(PROB[n] * out[n]["fv"] for n in out), out

mos = lambda v: v / PRICE - 1

# ---------------- bridge ----------------
OLD = dict(term="old", mid="old", reinvest="capex", nd=2802.0, sh=208.0, cap_g=False)
steps = [("0 ทำซ้ำมูลค่าเดิม", 0.0987, OLD)]
k1 = dict(OLD, term="ronic", cap_g=True)
steps.append(("1 ช่วงท้าย RONIC 20% + g<=3%", 0.0987, k1))
k2 = dict(k1, mid=True)
steps.append(("2 กลางปี + วันตีมูลค่าใหม่", 0.0987, k2))
k3 = dict(k2, reinvest="ronic")
steps.append(("3 หักเงินลงทุน 10 ปี RONIC 25%", 0.0987, k3))
steps.append(("4 WACC 10.44%", 0.1044, k3))
k5 = dict(k3, nd=2568.0, sh=210.0)
steps.append(("5 net debt 2,568 + หุ้น 210.0M", 0.1044, k5))

print("== สะพาน (สะสม) MOS เทียบ $%.2f" % PRICE)
print("%-36s %8s %8s %8s %8s %8s %8s" % ("ขั้น", "Bear", "Base", "Bull", "P-W EV", "MOS", "delta"))
prev = None
for lab, w, k in steps:
    v, o = pw(w, **k)
    print("%-36s %8.2f %8.2f %8.2f %8.2f %7.1f%% %8s" % (lab, o["Bear"]["fv"], o["Base"]["fv"], o["Bull"]["fv"], v, mos(v)*100,
          "-" if prev is None else "%+.2f" % (v-prev)))
    prev = v
v0, o0 = pw(0.0987, **OLD)
print("เดิมรายงาน 126.41 / 242.56 / 387.73 ; P-W ตรวจ = %.4f ; MOS เทียบ $251.88 = %.2f%%" %
      (.25*126.41+.55*242.56+.20*387.73, (v0/251.88-1)*100))
v_ng, _ = pw(0.0987, **dict(OLD, term="ronic", gterm=None, cap_g=False))
print("ขั้น 1 แยก: RONIC 20%% อย่างเดียว (bull g 3.5%%) = %.2f ; เพิ่ม cap g 3.0%% = %.2f" % (v_ng, pw(0.0987, **k1)[0]))

NEW = k5
V, O = pw(0.1044, **NEW)

print("\n== Scenario ใหม่")
for n, r in O.items():
    print("%-5s WACC %.2f%% g %.1f%% FV %.2f MOS %+.1f%% EV %.0f PV_FCFF %.0f PV_TV %.0f TV%% %.1f" %
          (n, r["wacc"]*100, r["tg"]*100, r["fv"], mos(r["fv"])*100, r["ev"], r["pv_f"], r["pv_tv"], r["pv_tv"]/r["ev"]*100))
print("P-W EV %.2f MOS %+.2f%%" % (V, mos(V)*100))
print("stub FCFF $%.1fM" % STUB_CF)

print("\n== เส้นทางรายปี (Y1=FY28 ... Y10=FY37)")
for n, r in O.items():
    print(n, "rev ", " ".join("%.0f" % x for x in r["revs"]))
    print(n, "g%  ", " ".join("%.1f" % (x*100) for x in r["g"]))
    print(n, "NOPAT", " ".join("%.0f" % x for x in r["nopat"]))
    print(n, "FCFF", " ".join("%.0f" % x for x in r["fcff"]))
    print(n, "FY28/FY27 guide implied growth %.1f%%" % ((r["revs"][0]/8368-1)*100))

print("\n== ตรวจ cash flow ช่วงท้าย")
for n, r in O.items():
    print("%-5s CF_TV %.0f <= NOPAT11 %.0f : %s ; CF/NOPAT %.1f%% ; g<=3%%: %s ; max FCFF/NOPAT explicit %.1f%% ; last growth %.1f%% (fade ถ้า > g+3pp: %s)" %
          (n, r["cf_tv"], r["nopat11"], r["cf_tv"] <= r["nopat11"], r["cf_tv"]/r["nopat11"]*100, r["tg"] <= 0.03,
           max(f/p for f, p in zip(r["fcff"], r["nopat"]))*100, r["g"][-1]*100, r["g"][-1] > r["tg"]+0.03+1e-9))
    print("      เดิม: FCFF10*(1+g)/NOPAT11 = %.1f%%" % (o0[n]["cf_tv"]/o0[n]["nopat11"]*100))

ng = (1655/0.1044 - 2568) / 210
print("no-growth (NOPAT TTM 1,655 / WACC) = %.2f ; NOPAT 1,676 = %.2f" % (ng, (1676/0.1044-2568)/210))

# ---------------- matrix ----------------
print("\n== Matrix: Base FV ; แถว = growth ปีแรกของทั้งเส้นทาง, คอลัมน์ = WACC")
ws = [0.0944, 0.0994, 0.1044, 0.1094, 0.1144]
print("g_Y1/g_Y10 " + " ".join("%8.2f%%" % (w*100) for w in ws))
for g0 in (0.18, 0.16, 0.14, 0.12, 0.10):
    g10 = min(0.06, max(0.02, g0 - 0.10))
    d = (g0, g10) + SC["Base"][2:]
    row = [value("Base", w, drivers=d, gterm=0.03, **{k: v for k, v in NEW.items() if k != "cap_g"})["fv"] for w in ws]
    print("%3.0f%%/%2.0f%%   " % (g0*100, g10*100) + " ".join("%8.2f%s" % (x, "+" if x > PRICE else "-") for x in row))
d = (0.18, 0.08) + SC["Base"][2:]
print("18%/8% ไม่ cap, WACC 10.44:", round(value("Base", .1044, drivers=d, gterm=.03, **{k: v for k, v in NEW.items() if k != "cap_g"})["fv"], 2))

# ---------------- sensitivity ----------------
print("\n== Sensitivity ทีละจุด (P-W EV)")
rows = [("คิดลดสิ้นปี", 0.1044, dict(NEW, mid=False)),
        ("วิธี capex/D&A (explicit)", 0.1044, dict(NEW, reinvest="capex")),
        ("RONIC explicit 50%", 0.1044, dict(NEW, re=0.50)),
        ("RONIC explicit 15%", 0.1044, dict(NEW, re=0.15)),
        ("RONIC terminal 15%", 0.1044, dict(NEW, rt=0.15)),
        ("RONIC terminal 25%", 0.1044, dict(NEW, rt=0.25)),
        ("เสริม: WACC 10.33% (Kd เก่า)", 0.1033, NEW),
        ("เสริม: WACC 10.02% (วิธี A)", 0.1002, NEW),
        ("เสริม: WACC 10.86% (วิธี B)", 0.1086, NEW)]
for lab, w, k in rows:
    v, o = pw(w, **k)
    print("%-32s Bear %7.2f Base %7.2f Bull %7.2f PW %7.2f MOS %+6.1f%% dPW %+6.1f%% %s" %
          (lab, o["Bear"]["fv"], o["Base"]["fv"], o["Bull"]["fv"], v, mos(v)*100, (v/V-1)*100,
           "พลิก" if (v > PRICE) != (V > PRICE) else ""))
# Y1 reinvestment g = growth implied vs FY27 guide
vals = {n: value(n, .1044 + W[n]/100, gy1=O[n]["revs"][0]/8368-1, gterm=min(SC[n][5], .03),
                 **{k: v for k, v in NEW.items() if k != "cap_g"})["fv"] for n in SC}
v = sum(PROB[n]*vals[n] for n in SC)
print("เสริม: g ปีแรกในสูตรลงทุน = เทียบ guide FY27  PW %.2f MOS %+.1f%% %s" % (v, mos(v)*100, vals))
lo, hi = 0.08, 0.13
for _ in range(60):
    m = (lo+hi)/2
    lo, hi = (m, hi) if pw(m, **NEW)[0] > PRICE else (lo, m)
print("WACC ฐานที่ทำให้ P-W EV = ราคา: %.2f%%" % (m*100))
lo, hi = 0.10, 0.60
if (pw(.1044, **dict(NEW, re=lo))[0] - PRICE) * (pw(.1044, **dict(NEW, re=hi))[0] - PRICE) < 0:
    for _ in range(60):
        m = (lo+hi)/2
        lo, hi = (m, hi) if pw(.1044, **dict(NEW, re=m))[0] < PRICE else (lo, m)
    print("RONIC explicit คุ้มทุน: %.1f%%" % (m*100))
else:
    print("RONIC explicit คุ้มทุน: ไม่มีในช่วง 10-60%")

# ---------------- year-5 ----------------
def fv5(r, name, buyback, dil):
    w, tg = r["wacc"], r["tg"]
    pv = sum(r["fcff"][i] / (1+w)**(i - 5 + 0.5) for i in range(5, 10)) + r["tv"] / (1+w)**4.5
    nd = 2568.0 - STUB_CF
    for i in range(5):
        nd = nd * (1 + KD_AT) - r["fcff"][i] + buyback
    eq = pv - nd
    sh = 210.0 * (1 + dil)**5
    ke = KE_BASE + W[name]/100
    T = 5 + STUB
    eq0 = r["fv"] * 210
    bb_fv = sum(buyback * (1+ke)**(T - (STUB+i+0.5)) for i in range(5))
    chk = eq0 * (1+ke)**T - bb_fv
    return eq/sh, pv, nd, eq, sh, eq/chk - 1

print("\n== FV ปีที่ 5 (สิ้น FY32) ; buyback สุทธิ $%.0fM/ปี ; หุ้น %.2f%%/ปี" % (NET_BUYBACK, DILUTION*100))
for lab, bb, dl in (("ฐาน", NET_BUYBACK, DILUTION), ("ทางเลือก: ไม่ซื้อคืน หุ้นคงที่", 0.0, 0.0)):
    tot = 0
    for n, r in O.items():
        f, pv, nd, eq, sh, gap = fv5(r, n, bb, dl)
        tot += PROB[n]*f
        print("  %-5s PV %.0f net debt5 %.0f Equity5 %.0f หุ้น %.1f FV5 %.2f ต่างจาก Equity0x(1+Ke)^T %+.1f%%" % (n, pv, nd, eq, sh, f, gap*100))
    print("%s: P-W FV5 %.2f ; ผลตอบแทน/ปี (^1/5) %.2f%% ; (^1/5.08) %.2f%% ; S&P คาด 9.89%%" %
          (lab, tot, ((tot/PRICE)**0.2-1)*100, ((tot/PRICE)**(1/(5+STUB))-1)*100))
