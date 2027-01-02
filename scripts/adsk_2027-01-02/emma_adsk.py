# -*- coding: utf-8 -*-
"""Emma ADSK re-valuation 2027-01-02 (VS2 1.3, ledger ACT-0470). $M unless stated.
Locked inputs: agent_notes/atlas/2027-01-02_ADSK.md. Revenue and EBIT margin: unchanged from
agent_notes/emma/2026-11-30_ADSK.md. Run: python -I emma_adsk.py"""
import sys
sys.stdout.reconfigure(encoding="utf-8")

PRICE = 218.45
S = 29 / 365                                   # FY27 days left after 2027-01-02
REV = {27: 8368.0, 28: 9455.8, 29: 10496.0, 30: 11545.6, 31: 12584.7,
       32: 13591.5, 33: 14542.9, 34: 15415.4, 35: 16186.2, 36: 16833.7}
MAR = {27: .27, 28: .28, 29: .29, 30: .30, 31: .31, 32: .315, 33: .32, 34: .325, 35: .33, 36: .33}
GR = {27: .161}
for y in range(28, 37):
    GR[y] = REV[y] / REV[y - 1] - 1
YRS = range(28, 37)
KE = (.1059 + .1151) / 2                       # average of the two locked Ke
KD_AT = .0423
DIL = (215 / 218) ** (1 / 3) - 1               # diluted shares FY23 218M -> FY26 215M (SEC XBRL)
SPX_ER = .0989

BASE = dict(wacc=.1044, g=.03, rx=.25, rt=.20, tax=.21, nd=2568.0, sh=210.0, mid=True,
            method="ronic", dm=0.0, dm_tv=None, dg=0.0, stub="locked", fy37=False, precash=0.0)


def old(wacc=.0987, g=.03, nd=2802.0, sh=208.0, rt=None, detail=False):
    """2026-11-30 model: 10 full years FY27-FY36, year-end discounting, D&A 3%, capex 0.8%."""
    rows = []
    for n, y in enumerate(range(27, 37), 1):
        nopat = REV[y] * MAR[y] * .79
        f = nopat + REV[y] * .03 - REV[y] * .008
        rows.append((y, nopat, f, f / (1 + wacc) ** n))
    nopat, f = rows[-1][1], rows[-1][2]
    nxt = f * (1 + g) if rt is None else nopat * (1 + g) * (1 - g / rt)
    tv = nxt / (wacc - g)
    pvtv = tv / (1 + wacc) ** 10
    ev = sum(r[3] for r in rows) + pvtv
    fv = (ev - nd) / sh
    return dict(fv=fv, ev=ev, pvtv=pvtv, tvpct=pvtv / ev, rows=rows) if detail else fv


def model(**kw):
    p = dict(BASE)
    p.update(kw)
    w, g = p["wacc"], p["g"]
    rows = []
    rev = REV[27]
    years = list(YRS) + ([37] if p["fy37"] else [])
    for y in years:
        gr = (GR[y] + p["dg"]) if y <= 36 else .03
        rev *= 1 + gr
        m = MAR.get(y, MAR[36]) + p["dm"]
        ebit = rev * m
        nopat = ebit * (1 - p["tax"])
        if p["method"] == "ronic":
            reinv = max(gr, 0) / p["rx"] * nopat
        elif p["method"] == "capex":
            reinv = rev * (.008 - .03)            # negative = D&A above capex
        else:                                    # "none": no acquisitions needed
            reinv = 0.0
        t = S + 0.5 + (y - 28) if p["mid"] else S + (y - 27)
        f = nopat - reinv
        rows.append(dict(y=y, g=gr, rev=rev, m=m, ebit=ebit, nopat=nopat, reinv=reinv, fcff=f,
                         t=t, df=(1 + w) ** -t, pv=f * (1 + w) ** -t))
    n27 = REV[27] * (MAR[27] + p["dm"]) * (1 - p["tax"])
    if p["stub"] == "locked":
        stub = n27 * (1 - GR[27] / p["rx"] if p["method"] == "ronic" else
                      (1 + (.03 - .008) * REV[27] / n27 if p["method"] == "capex" else 1)) * S
    elif p["stub"] == "oldfcff":
        stub = (n27 + REV[27] * .022) * S
    else:
        stub = 0.0
    tstub = 0.040 if p["mid"] else S
    pvstub = stub * (1 + w) ** -tstub
    last = rows[-1]
    mtv = (MAR[36] + p["dm_tv"]) if p["dm_tv"] is not None else last["m"]
    nopat_next = last["rev"] * mtv * (1 - p["tax"]) * (1 + g)
    fnext = nopat_next * (1 - g / p["rt"])
    assert fnext <= nopat_next + 1e-9
    tv = fnext / (w - g)
    pvtv = tv * last["df"]
    pvexp = sum(r["pv"] for r in rows)
    ev = pvstub + pvexp + pvtv + p["precash"]
    eq = ev - p["nd"]
    return dict(p=p, rows=rows, stub=stub, pvstub=pvstub, pvexp=pvexp, tv=tv, pvtv=pvtv,
                nopat_next=nopat_next, fnext=fnext, ev=ev, eq=eq, fv=eq / p["sh"], tvpct=pvtv / ev)


def fv(**kw):
    return model(**kw)["fv"]


def mos(v):
    return (v - PRICE) / v * 100


def up(v):
    return (v / PRICE - 1) * 100


def solve(fn, lo, hi, target=PRICE):
    flo, fhi = fn(lo) - target, fn(hi) - target
    if flo * fhi > 0:
        return None
    for _ in range(100):
        m = (lo + hi) / 2
        fm = fn(m) - target
        if fm * flo > 0:
            lo, flo = m, fm
        else:
            hi = m
    return (lo + hi) / 2


B = model()
FV = B["fv"]

# ---------- bridge ----------
print("=== BRIDGE (cumulative) ===")
def step2():
    return model(wacc=.0987, nd=2802, sh=208, method="capex", stub="oldfcff")
steps = [
    ("0 ทำซ้ำโมเดล 30 พ.ย.", old()),
    ("1 ช่วงท้าย RONIC 20% (สิ้นปี, WACC 9.87%)", old(rt=.20)),
    ("2 คิดลดกลางปี + วันตีมูลค่า 2027-01-02", step2()["fv"]),
    ("3 หักเงินลงทุน 10 ปี (RONIC 25%)", fv(wacc=.0987, nd=2802, sh=208)),
    ("4 WACC 10.44%", fv(nd=2802, sh=208)),
    ("5 net debt 2,568 + หุ้น 210.0M", FV),
]
prev = None
print("| ขั้น | FV | เปลี่ยนจากขั้นก่อน | MOS (FV−P)/FV | FV/P−1 |\n|---|---|---|---|---|")
for n, v in steps:
    d = "—" if prev is None else f"{v - prev:+.2f} ({(v / prev - 1) * 100:+.1f}%)"
    print(f"| {n} | ${v:.2f} | {d} | {mos(v):+.1f}% | {up(v):+.1f}% |")
    prev = v
o = old(detail=True)
print(f"old: EV {o['ev']:.1f} PV(TV) {o['pvtv']:.1f} TV% {o['tvpct']*100:.1f} | FY36 FCFF/NOPAT {o['rows'][-1][2]/o['rows'][-1][1]*100:.1f}%")

# ---------- table ----------
print("\n=== DCF TABLE ===")
print("| FY | รายได้ | g | EBIT margin | EBIT | NOPAT | เงินลงทุน | FCFF | FCFF/NOPAT | t | DF | PV |")
print("|" + "---|" * 12)
n27 = REV[27] * MAR[27] * .79
print(f"| FY27 stub 29 วัน | {REV[27]*S:,.1f} | 16.1% | 27.0% | {REV[27]*.27*S:,.1f} | {n27*S:,.1f} | {n27*S-B['stub']:,.1f} | {B['stub']:,.1f} | {B['stub']/(n27*S)*100:.0f}% | 0.040 | {1.1044**-.04:.4f} | {B['pvstub']:,.1f} |")
for r in B["rows"]:
    assert r["fcff"] <= r["nopat"]
    print(f"| FY{r['y']} | {r['rev']:,.1f} | {r['g']*100:.1f}% | {r['m']*100:.1f}% | {r['ebit']:,.1f} | {r['nopat']:,.1f} | {r['reinv']:,.1f} | {r['fcff']:,.1f} | {r['fcff']/r['nopat']*100:.0f}% | {r['t']:.3f} | {r['df']:.4f} | {r['pv']:,.1f} |")
print(f"Terminal: NOPAT_next {B['nopat_next']:,.1f} | FCFF_next {B['fnext']:,.1f} ({B['fnext']/B['nopat_next']*100:.0f}% of NOPAT) | TV {B['tv']:,.1f} | PV(TV) {B['pvtv']:,.1f}")
print(f"PV stub {B['pvstub']:,.1f} + PV explicit {B['pvexp']:,.1f} + PV(TV) = EV {B['ev']:,.1f} | TV% {B['tvpct']*100:.1f}%")
print(f"Equity {B['eq']:,.1f} / 210.0 = FV ${FV:.2f} | MOS {mos(FV):+.1f}% | FV/P-1 {up(FV):+.1f}% | price for MOS 15% ${FV*.85:.2f}")
print(f"implied EV/Rev TTM {B['ev']/8097:.2f}x | EV/EBIT TTM {B['ev']/2122:.1f}x | market EV/EBIT TTM {(PRICE*210+2568)/2122:.1f}x")

# ---------- sensitivity ----------
print("\n=== SENSITIVITY 1.6 ===")
cap_all = fv(method="capex")
S_ = [
    ("1a WACC −50bps (9.94%)", fv(wacc=.0994)),
    ("1b WACC +50bps (10.94%)", fv(wacc=.1094)),
    ("1c Kd 3.97% (WACC 10.33%)", fv(wacc=.1033)),
    ("1d WACC Blume อย่างเดียว 10.02%", fv(wacc=.1002)),
    ("1e WACC bottom-up 10.86%", fv(wacc=.1086)),
    ("2 นับเงินสด 1 พ.ย.–2 ม.ค. เพิ่ม (63/92 ของ FCF Q4 โดยประมาณ, 63 วัน)", fv(precash=B["stub"] / S * 63 / 365)),
    ("3 คิดลดสิ้นปี (บังคับ)", fv(mid=False)),
    ("4 ตัด stub ออก", fv(stub="none")),
    ("5 explicit เพิ่ม FY37 (g 3%, margin 33%)", fv(fy37=True)),
    ("6 เงินลงทุนแบบ capex/D&A (บังคับ)", cap_all),
    ("7 ไม่พึ่งการซื้อกิจการ (ช่วง explicit ไม่หัก)", fv(method="none")),
    ("8a RONIC explicit 50%", fv(rx=.50)),
    ("8b RONIC explicit 15%", fv(rx=.15)),
    ("9a RONIC terminal 15%", fv(rt=.15)),
    ("9b RONIC terminal 25%", fv(rt=.25)),
    ("10 TGR 2.5%", fv(g=.025)),
    ("11a net debt 2,802 (รวมหนี้เช่า)", fv(nd=2802)),
    ("11b หุ้น basic 208.0M", fv(sh=208)),
    ("11c ภาษี 18%", fv(tax=.18)),
    ("x1 EBIT margin −2pp ทุกปี", fv(dm=-.02)),
    ("x2 EBIT margin +2pp ทุกปี", fv(dm=.02)),
    ("x3 growth FY28–36 −2pp", fv(dg=-.02)),
    ("x4 growth FY28–36 +2pp", fv(dg=.02)),
]
print("| จุด | FV | Δ% | MOS (FV−P)/FV | พลิกเครื่องหมาย? |\n|---|---|---|---|---|")
for n, v in S_:
    print(f"| {n} | ${v:.2f} | {(v/FV-1)*100:+.1f}% | {mos(v):+.1f}% | {'ใช่' if v >= PRICE else 'ไม่'} |")
combo = fv(method="none", rt=.25, wacc=.0994)
print(f"combo favourable (no reinvest explicit + RONIC_T 25% + WACC 9.94%): {combo:.2f}")
print(f"combo 2 (method none + rt .25 + wacc .1002 + dm +2pp): {fv(method='none', rt=.25, wacc=.1002, dm=.02):.2f}")
print("\nWACC x margin shift grid")
ws = [.0944, .0994, .1044, .1094, .1144]
print("| margin FY36 \\ WACC | " + " | ".join(f"{w*100:.2f}%" for w in ws) + " |\n|" + "---|" * 6)
for d in [-.04, -.02, 0, .02, .04]:
    print(f"| {33+d*100:.0f}% | " + " | ".join(f"${fv(wacc=w, dm=d):.1f}" for w in ws) + " |")

# ---------- market implied ----------
print("\n=== MARKET-IMPLIED (solve one at a time) ===")
x = solve(lambda v: fv(wacc=v), .05, .20); print("WACC", None if x is None else f"{x*100:.2f}%")
x = solve(lambda v: fv(g=v), 0, .095); print("TGR", None if x is None else f"{x*100:.2f}%")
x = solve(lambda v: fv(dm=v), 0, .5); print("margin all years +pp", None if x is None else f"{x*100:.2f} -> FY36 {33+x*100:.1f}%")
x = solve(lambda v: fv(dm_tv=v), 0, .8); print("terminal-only margin", None if x is None else f"{(0.33+x)*100:.1f}%")
x = solve(lambda v: fv(rt=v), .105, 50); print("terminal RONIC", "ไม่ถึง (even 5000%)" if x is None else f"{x*100:.1f}%", f"| FV at RONIC_T 1000% {fv(rt=10):.2f}")
x = solve(lambda v: fv(rx=v), .16, 100); print("explicit RONIC", "ไม่ถึง" if x is None else f"{x*100:.1f}%", f"| FV at no reinvest {fv(method='none'):.2f}")
dg = solve(lambda v: fv(dg=v), 0, .30)
base_a = sum(GR[y] for y in YRS) / 9
base_10 = sum(GR.values()) / 10
imp = model(dg=dg)
cg_b = (REV[36] / REV[27]) ** (1 / 9) - 1
cg_i = (imp["rows"][-1]["rev"] / REV[27]) ** (1 / 9) - 1
print(f"growth shift +{dg*100:.2f}pp: FY28 {(GR[28]+dg)*100:.1f}% FY36 {(GR[36]+dg)*100:.1f}% FY36 rev {imp['rows'][-1]['rev']:,.0f} vs {REV[36]:,.0f}")
print(f"avg FY28-36 {base_a*100:.2f}% -> {(base_a+dg)*100:.2f}% ratio {(base_a+dg)/base_a:.3f}x | CAGR {cg_b*100:.2f}% -> {cg_i*100:.2f}% ratio {cg_i/cg_b:.3f}x")
print(f"10y incl FY27 (old definition): {base_10*100:.2f}% -> {(base_10+dg*.9)*100:.2f}% ratio {(base_10+dg*.9)/base_10:.3f}x")
print(f"terminal growth in that case still {3.0}% ; TV% {imp['tvpct']*100:.1f}%")
print(f"FV at growth ratio 1.2x (shift {0.2*base_a*100:.2f}pp): {fv(dg=.2*base_a):.2f}")

# ---------- relative ----------
print("\n=== RELATIVE (peer multiples, Atlas) ===")
def evps(ev):
    return (ev - 2568) / 210
ebitda = 48240 / 20.28
for n, v in [("EV/Sales median 8.44", evps(8.44 * 8100)), ("EV/Sales ADBE+PTC 5.71", evps((2.98 + 8.44) / 2 * 8100)),
             ("EV/Sales ADBE 2.98", evps(2.98 * 8100)), ("EV/Sales PTC 8.44", evps(8.44 * 8100)),
             ("EV/Sales BSY 7.41", evps(7.41 * 8100)), ("EV/EBITDA median 24.55", evps(24.55 * ebitda)),
             ("EV/EBITDA ADBE+PTC", evps((7.77 + 22.10) / 2 * ebitda)), ("Fwd P/E median 21.85", PRICE * 21.85 / 16.04)]:
    print(f"{n}: ${v:.2f} | vs DCF {(v/FV-1)*100:+.1f}%")
da, capex = None, 61.0

# ---------- forward 5y ----------
print("\n=== FV5 (end FY32, t = 5.079) ===")
def forward(dil=DIL, **kw):
    r = model(**kw)
    w = r["p"]["wacc"]
    t5 = S + 5
    ev5 = sum(x["fcff"] * (1 + w) ** -(x["t"] - t5) for x in r["rows"] if x["y"] > 32)
    ev5 += r["tv"] * (1 + w) ** -(r["rows"][-1]["t"] - t5)
    nd, sh = r["p"]["nd"] - r["stub"], r["p"]["sh"]
    path, dist, cum = [], 0.0, 0.0
    for n, row in enumerate([x for x in r["rows"] if x["y"] <= 32], 1):
        new = sh * (1 + dil)
        price = PRICE * (1 + KE) ** (n - 0.5)
        bb = (sh - new) * price
        it = KD_AT * max(nd, 0) - .0 if nd > 0 else .0
        nd = nd - row["fcff"] + it + bb
        dist += bb * (1 + KE) ** (t5 - row["t"])
        cum += bb
        sh = new
        path.append((row["y"], row["fcff"], it, bb, nd, sh))
    eq5 = ev5 - nd
    chk = r["eq"] * (1 + KE) ** t5 - dist
    return dict(ev5=ev5, nd5=nd, sh5=sh, eq5=eq5, fv5=eq5 / sh, path=path, cum=cum, chk=chk)
F = forward()
print("| FY | FCFF | ดอกเบี้ยหลังภาษี | ซื้อหุ้นคืนสุทธิ | net debt ปลายปี | หุ้น (M) |\n|---|---|---|---|---|---|")
for y, f, i, bb, nd, sh in F["path"]:
    print(f"| FY{y} | {f:,.1f} | {i:,.1f} | {bb:,.1f} | {nd:,.1f} | {sh:.1f} |")
ann = (F["fv5"] / PRICE) ** (1 / 5) - 1
print(f"dilution/yr {DIL*100:.2f}% | EV5 {F['ev5']:,.1f} ND5 {F['nd5']:,.1f} eq5 {F['eq5']:,.1f} sh5 {F['sh5']:.1f} FV5 ${F['fv5']:.2f}")
print(f"exp return/yr {ann*100:.2f}% (1/5) | {((F['fv5']/PRICE)**(1/(S+5))-1)*100:.2f}% (1/5.079) | S&P {SPX_ER*100:.2f}% | Ke {KE*100:.2f}%")
print(f"check eq5 = eq0*(1+ke)^t - distributions = {F['chk']:,.1f} | diff {(F['eq5']/F['chk']-1)*100:+.1f}%")
for n, k in [("flat shares", dict(dil=0.0)), ("RONIC rx 50%", dict(rx=.5)), ("method none", dict(method="none")), ("capex", dict(method="capex"))]:
    f = forward(**k)
    print(f"  FV5 {n}: {f['fv5']:.2f} ret {((f['fv5']/PRICE)**.2-1)*100:.2f}%")

# ---------- revenue history (SEC XBRL companyconcept, 10-K) ----------
print("\n=== REVENUE HISTORY vs GAP-CLOSING GROWTH ===")
H = {2017: 2031.0, 2019: 2569.8, 2021: 3790.0, 2023: 5005.0, 2025: 6131.0, 2026: 7206.0}
for a in (2017, 2019, 2021, 2023, 2025):
    c = (H[2026] / H[a]) ** (1 / (2026 - a)) - 1
    d = c - base_a
    r = model(dg=d)
    print(f"CAGR FY{a-2000}-FY26 {c*100:.1f}% -> if FY28-36 average = this: FV ${r['fv']:.2f} MOS {mos(r['fv']):+.1f}% TV% {r['tvpct']*100:.1f}")
