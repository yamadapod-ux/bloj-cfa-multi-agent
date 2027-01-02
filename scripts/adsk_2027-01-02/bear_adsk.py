# -*- coding: utf-8 -*-
"""Bear - ADSK re-value 2027-01-02 (ledger ACT-0470), VS2 1.3.
Inputs: agent_notes/atlas/2027-01-02_ADSK.md (locked), agent_notes/bear/2026-12-01_ADSK.md (drivers).
D&A path 3.12% -> 3.0% is not stated in the 12-01 note; it is Quinn's 11-30 path and it
reproduces the 12-01 Bear output (EV / PV_FCFF / PV_TV) of all three scenarios."""
import sys
sys.stdout.reconfigure(encoding="utf-8")

PRICE, REV_TTM, TAX = 218.45, 8100.0, 0.21
BASE_WACC_OLD, BASE_WACC = 0.0987, 0.1044
SPREAD = {"Bear": 0.015, "Base": 0.0, "Bull": -0.005}
PROB = {"Bear": 0.35, "Base": 0.45, "Bull": 0.20}
#            g_Y1  g_Y10  m_Y1  m_Y10  capex_Y10 g_terminal
SC = {"Bear": (0.07, 0.015, 0.19, 0.20, 0.016, 0.020),
      "Base": (0.13, 0.035, 0.21, 0.24, 0.013, 0.028),
      "Bull": (0.16, 0.050, 0.23, 0.28, 0.011, 0.033)}
STUB = 29 / 365
STUB_CF = 8368 * 0.27 * 0.79 * (1 - 0.161 / 0.25) * STUB
KD_AT = 0.0535 * (1 - TAX)
KE_BASE = (0.1059 + 0.1151) / 2
NET_BUYBACK = ((795 + 852 + 1402) + (187 + 256 + 289) - (130 + 121 + 137)) / 3   # SEC XBRL FY24-26
DILUTION = (215 / 218) ** (1 / 3) - 1                                           # diluted FY23->FY26
EMMA, QUINN, EMMA5, QUINN5 = 152.25, 156.18, 248.44, 233.64                      # notes 2027-01-02


def lin(a, b, n=10):
    return [a + (b - a) * i / (n - 1) for i in range(n)]


def value(name, base_wacc=BASE_WACC, *, term="ronic", timing="mid", reinvest="ronic",
          re=0.25, rt=0.20, nd=2568.0, sh=210.0, dg=0.0, cap_g=True, spread=None):
    g0, g10, m0, m10, cx10, tg = SC[name]
    wacc = base_wacc + (SPREAD[name] if spread is None else spread)
    if cap_g:
        tg = min(tg, 0.03)
    g10n = g10 + dg
    if dg > 0:
        g10n = min(g10n, 0.06)          # keep inside the no-fade limit
    gs, ms = lin(g0 + dg, g10n), lin(m0, m10)
    cx, da = lin(0.0084, cx10), lin(0.0312, 0.03)
    rev, revs = REV_TTM, []
    for g in gs:
        rev *= 1 + g
        revs.append(rev)
    nopat = [r * m for r, m in zip(revs, ms)]
    if reinvest == "capex":
        fcff = [n + r * (d - c) for n, r, d, c in zip(nopat, revs, da, cx)]
    else:
        fcff = [n * (1 - max(g, 0) / re) for n, g in zip(nopat, gs)]
    if timing == "old":
        t, pv_stub = [i + 1 for i in range(10)], 0.0
    elif timing == "mid":
        t = [STUB + i + 0.5 for i in range(10)]
        pv_stub = STUB_CF / (1 + wacc) ** (STUB / 2)
    else:                                # end-year, stub kept
        t = [STUB + i + 1.0 for i in range(10)]
        pv_stub = STUB_CF / (1 + wacc) ** STUB
    cf_tv = fcff[-1] * (1 + tg) if term == "old" else nopat[-1] * (1 + tg) * (1 - tg / rt)
    tv = cf_tv / (wacc - tg)
    pv_f = pv_stub + sum(f / (1 + wacc) ** x for f, x in zip(fcff, t))
    pv_tv = tv / (1 + wacc) ** t[-1]
    ev = pv_f + pv_tv
    return dict(fv=(ev - nd) / sh, ev=ev, pv_f=pv_f, pv_tv=pv_tv, tv=tv, cf_tv=cf_tv,
                nopat11=nopat[-1] * (1 + tg), nopat=nopat, fcff=fcff, revs=revs, g=gs,
                tg=tg, wacc=wacc)


def pw(base_wacc=BASE_WACC, prob=PROB, **kw):
    out = {n: value(n, base_wacc, **kw) for n in SC}
    return sum(prob[n] * out[n]["fv"] for n in SC), out


def mos(v):
    return (v / PRICE - 1) * 100


def row(label, v, o, ref=None):
    extra = "" if ref is None else " delta %+6.1f%%" % ((v / ref - 1) * 100)
    print("%-36s Bear %7.2f Base %7.2f Bull %7.2f PW %7.2f MOS %+6.1f%%%s" %
          (label, o["Bear"]["fv"], o["Base"]["fv"], o["Bull"]["fv"], v, mos(v), extra))


OLD = dict(term="old", timing="old", reinvest="capex", nd=2802.0, sh=208.0, cap_g=False)
S1 = dict(OLD, term="ronic", cap_g=True)
S2 = dict(S1, timing="mid")
S3 = dict(S2, reinvest="ronic")
S5 = dict(S3, nd=2568.0, sh=210.0)

print("== สะพาน 5 ขั้น (สะสม) MOS = (FV-P)/P ที่ราคา $%.2f" % PRICE)
for label, w, k in (("0 ทำซ้ำ 2026-12-01", BASE_WACC_OLD, OLD),
                    ("1 ช่วงท้าย RONIC 20%, g<=3%", BASE_WACC_OLD, S1),
                    ("2 กลางปี + วันตีมูลค่าใหม่", BASE_WACC_OLD, S2),
                    ("3 เงินลงทุน RONIC 25%", BASE_WACC_OLD, S3),
                    ("4 WACC 10.44%", BASE_WACC, S3),
                    ("5 net debt 2,568 + หุ้น 210.0M", BASE_WACC, S5)):
    row(label, *pw(w, **k))
v0 = pw(BASE_WACC_OLD, **OLD)[0]
print("ขั้น 0 = %.2f เทียบรายงานเดิม 192.12 (ต่าง %+.2f%%)" % (v0, (v0 / 192.12 - 1) * 100))
row("ขั้น 1 แยก: ไม่ cap g ของ bull", *pw(BASE_WACC_OLD, **dict(S1, cap_g=False)))

V, O = pw(**S5)
print("\n== Scenario ใหม่ + ตรวจ terminal")
for n, r in O.items():
    print("%-4s WACC %.2f%% g %.1f%% FV %.2f MOS %+.1f%% EV %.0f PV_FCFF %.0f PV_TV %.0f TV/EV %.1f%%" %
          (n, r["wacc"] * 100, r["tg"] * 100, r["fv"], mos(r["fv"]), r["ev"], r["pv_f"], r["pv_tv"],
           r["pv_tv"] / r["ev"] * 100))
    assert r["tg"] <= 0.03 and r["cf_tv"] <= r["nopat11"]
    assert all(f <= p + 1e-9 for f, p in zip(r["fcff"], r["nopat"]))
    print("     CF_TV %.0f / NOPAT11 %.0f = %.1f%% ; g ปีสุดท้าย %.1f%%" %
          (r["cf_tv"], r["nopat11"], r["cf_tv"] / r["nopat11"] * 100, r["g"][-1] * 100))
    print("     rev  ", " ".join("%.0f" % x for x in r["revs"]))
    print("     NOPAT", " ".join("%.0f" % x for x in r["nopat"]))
    print("     FCFF ", " ".join("%.0f" % x for x in r["fcff"]))
    print("     FY28 เทียบ guide FY27 %+.1f%% ; CAGR FY27-37 %.1f%%" %
          ((r["revs"][0] / 8368 - 1) * 100, ((r["revs"][-1] / 8368) ** 0.1 - 1) * 100))
print("P-W EV %.2f MOS %+.2f%% ; ราคาที่ MOS 15%% = %.2f" % (V, mos(V), V / 1.15))
print("no-growth (NOPAT TTM 2,122x0.79) = %.2f" % ((2122 * 0.79 / BASE_WACC - 2568) / 210))

print("\n== Sensitivity ทีละจุด")
rows = [("WACC -50bp", BASE_WACC - 0.005, {}), ("WACC +50bp", BASE_WACC + 0.005, {}),
        ("growth -2pp ทุกปี", BASE_WACC, dict(dg=-0.02)), ("growth +2pp ทุกปี", BASE_WACC, dict(dg=0.02)),
        ("คิดลดสิ้นปี", BASE_WACC, dict(timing="end")), ("capex/D&A แทน g/RONIC", BASE_WACC, dict(reinvest="capex")),
        ("RONIC explicit 15%", BASE_WACC, dict(re=0.15)), ("RONIC explicit 50%", BASE_WACC, dict(re=0.50)),
        ("RONIC terminal 15%", BASE_WACC, dict(rt=0.15)), ("RONIC terminal 25%", BASE_WACC, dict(rt=0.25))]
for label, w, k in rows:
    v, o = pw(w, **dict(S5, **k))
    row(label, v, o, V)
    print("%36s Blended (Emma/Quinn คงเดิม) %.2f" % ("", 0.4 * EMMA + 0.3 * QUINN + 0.3 * v))
low = value("Bear", re=0.15)["fv"]
print("RONIC 15%% เฉพาะ scenario Bear: PW %.2f" % (V + PROB["Bear"] * (low - O["Bear"]["fv"])))

print("\n== ผลของส่วนเพิ่มเชิงโครงสร้างของ Bear")
quinn_w = {"Bear": 0.25, "Base": 0.55, "Bull": 0.20}
print("ใช้น้ำหนัก 25/55/20: %.2f" % pw(prob=quinn_w, **S5)[0])
nop = value("Bear", spread=0.0)["fv"]
print("scenario Bear ไม่บวก WACC 150bp: Bear %.2f ; PW %.2f" % (nop, V + PROB["Bear"] * (nop - O["Bear"]["fv"])))
print("ทั้งสองอย่าง: %.2f" % (0.25 * nop + 0.55 * O["Base"]["fv"] + 0.20 * O["Bull"]["fv"]))


def fv5(name, r, buyback, dil):
    w = r["wacc"]
    pv = sum(r["fcff"][i] / (1 + w) ** (i - 5 + 0.5) for i in range(5, 10)) + r["tv"] / (1 + w) ** 4.5
    nd = 2568.0 - STUB_CF
    for i in range(5):
        nd = nd * (1 + KD_AT) - r["fcff"][i] + buyback
    eq = pv - nd
    shares = 210.0 * (1 + dil) ** 5
    ke = KE_BASE + SPREAD[name]
    bb = sum(buyback * (1 + ke) ** (4.5 - i) for i in range(5))
    chk = r["fv"] * 210 * (1 + ke) ** (5 + STUB) - bb
    return eq / shares, nd, eq, shares, eq / chk - 1


print("\n== FV ปีที่ 5 (สิ้น FY32) ; ซื้อคืนสุทธิ %.0f/ปี ; หุ้น %.2f%%/ปี" % (NET_BUYBACK, DILUTION * 100))
for label, bb, dil in (("ฐาน", NET_BUYBACK, DILUTION), ("ไม่ซื้อคืน หุ้นคงที่", 0.0, 0.0)):
    total = 0.0
    for n, r in O.items():
        f, nd, eq, shares, gap = fv5(n, r, bb, dil)
        total += PROB[n] * f
        print("  %-4s net debt5 %.0f Equity5 %.0f หุ้น %.1f FV5 %.2f consistency %+.1f%%" % (n, nd, eq, shares, f, gap * 100))
    print("%s: P-W FV5 %.2f ; ผลตอบแทน %.2f%%/ปี (S&P คาด 9.89%%)" % (label, total, ((total / PRICE) ** 0.2 - 1) * 100))
    if bb:
        b5 = 0.4 * EMMA5 + 0.3 * QUINN5 + 0.3 * total
        print("  Blended FV5 (เบื้องต้น) %.2f = %.2f%%/ปี" % (b5, ((b5 / PRICE) ** 0.2 - 1) * 100))

b = 0.4 * EMMA + 0.3 * QUINN + 0.3 * V
print("\nBlended FV (เบื้องต้น) %.2f MOS %+.2f%%" % (b, mos(b)))
cap = [pw(**dict(S5, reinvest="capex"))[0]]
b2 = 0.4 * 189.35 + 0.3 * 199.24 + 0.3 * cap[0]
print("Blended ถ้าทั้ง 3 คนใช้ capex/D&A %.2f MOS %+.1f%%" % (b2, mos(b2)))
