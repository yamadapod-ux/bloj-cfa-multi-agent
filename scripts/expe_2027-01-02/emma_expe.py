# -*- coding: utf-8 -*-
"""Emma EXPE light valuation 2027-01-02. $M unless stated. Inputs locked in
agent_notes/atlas/2027-01-02_EXPE.md. Run: python -I emma_expe.py"""
import sys
from statistics import median
sys.stdout.reconfigure(encoding="utf-8")

PRICE, W, G, SH, TAX, ND = 225.03, .0992, .03, 122.3, .21, 1157.0
REV26 = 16400.0
Q4_EBIT = 855 - 224 - 120          # Q4 adj. EBITDA midpoint - D&A - SBC (Q3-26 run rate)
EBIT26 = 2377 + Q4_EBIT
M26 = EBIT26 / REV26
REV27 = 17158.0
G27 = REV27 / REV26 - 1
KE = .0521 + 1.248 * .0468
KD_AT = .055 * (1 - TAX)
SPX = .0989
TTM_EBITDA, EPS_F = 2797 + 900, 24.43

def path(g28, m):
    return dict(g=[G27] + g28, m=m)

BASE_P = path([.07, .065, .06, .055, .05, .045, .04, .04, .035], [.18] + [.185] * 9)
BULL_P = path([.09, .085, .08, .075, .065, .055, .05, .045, .04], [.185, .195, .205, .215] + [.22] * 6)
BEAR_P = dict(g=[.025, .03, .03, .03, .03, .025, .025, .025, .025, .025], m=[.17, .163, .157] + [.155] * 7)

def dcf(p=BASE_P, w=W, g=G, rx=.30, rt=.20, nd=ND, mid=True, capex=False, sh=SH):
    rev, rows = REV26, []
    for n in range(10):
        gr, m = p["g"][n], p["m"][n]
        rev *= 1 + gr
        nopat = rev * m * (1 - TAX)
        reinv = rev * (810 - 900) / 16226 if capex else nopat * max(gr, 0) / rx
        f = nopat - reinv
        t = n + (0.5 if mid else 1.0)
        rows.append(dict(y=27 + n, g=gr, rev=rev, m=m, nopat=nopat, reinv=reinv, f=f, t=t,
                         pv=f * (1 + w) ** -t))
    nn = rows[-1]["nopat"] * (1 + g)
    fn = nn * (1 - max(g, 0) / rt)
    assert fn <= nn + 1e-9
    tv = fn / (w - g)
    pvtv = tv * (1 + w) ** -rows[-1]["t"]
    ev = sum(r["pv"] for r in rows) + pvtv
    return dict(rows=rows, nn=nn, fn=fn, tv=tv, pvtv=pvtv, ev=ev, eq=ev - nd,
                fv=(ev - nd) / sh, tvp=pvtv / ev, w=w, nd=nd)

# --- multiples (rule fixed before computing: median of all 4 locked peers; no exclusion,
#     median already neutralises ABNB (high) and TRIP (low); BKNG+TCOM only shown as alternative)
PE = dict(BKNG=12.4, ABNB=28.9, TCOM=11.8, TRIP=13.7)
EVE = dict(BKNG=10.3, ABNB=29.1, TCOM=11.8, TRIP=7.0)
def mult(names=tuple(PE), nd=ND):
    pe = median([PE[n] for n in names]); eve = median([EVE[n] for n in names])
    a = pe * EPS_F
    b = (eve * TTM_EBITDA - nd) / SH
    return dict(pe=pe, eve=eve, fv_pe=a, fv_eve=b, fv=(a + b) / 2)

def wdcf(tvp):
    return 1.0 if tvp <= .70 else (.75 if tvp <= .85 else .60)

def final(r, m=None):
    m = m or mult(nd=r["nd"])
    k = wdcf(r["tvp"])
    return k * r["fv"] + (1 - k) * m["fv"]

def mos(v):
    return (v - PRICE) / v * 100

B = dcf()
M = mult()
FV = final(B)
print(f"Q4-26 EBIT est {Q4_EBIT} | FY26 EBIT {EBIT26} margin {M26*100:.1f}% | FY25 margin {1871/14733*100:.1f}% | FY27 g {G27*100:.2f}% | Ke {KE*100:.2f}%")
print("hist EBIT margin FY22-25:", [round(a / b * 100, 1) for a, b in ((1085, 11667), (1033, 12839), (1319, 13691), (1871, 14733))],
      f"rev CAGR FY22-25 {((14733/11667)**(1/3)-1)*100:.1f}% | FY26 g {(REV26/14733-1)*100:.1f}%")
print(f"Q3 segment rev share B2B {1708/4938*100:.0f}% B2C {3065/4938*100:.0f}%")
print("\nFY | rev | g | margin | NOPAT | reinvest | FCFF | PV")
for r in B["rows"]:
    assert r["f"] <= r["nopat"]
    print(f"| FY{r['y']} | {r['rev']:,.0f} | {r['g']*100:.1f}% | {r['m']*100:.1f}% | {r['nopat']:,.0f} | {r['reinv']:,.0f} | {r['f']:,.0f} | {r['pv']:,.0f} |")
print(f"NOPAT_next {B['nn']:,.0f} FCFF_next {B['fn']:,.0f} TV {B['tv']:,.0f} PV(TV) {B['pvtv']:,.0f} PVexp {B['ev']-B['pvtv']:,.0f} EV {B['ev']:,.0f} equity {B['eq']:,.0f}")

print("\n=== SCENARIOS ===")
sc = {"bull": dcf(BULL_P), "base": B, "bear": dcf(BEAR_P, g=.025, rt=.15)}
for n, r in sc.items():
    f = final(r)
    print(f"{n}: DCF ${r['fv']:.2f} (MOS {mos(r['fv']):+.1f}%) TV {r['tvp']*100:.1f}% wDCF {wdcf(r['tvp'])} final ${f:.2f} MOS {mos(f):+.1f}% FY36 rev {r['rows'][-1]['rev']:,.0f}")
print(f"multiples: P/E med {M['pe']:.2f} -> ${M['fv_pe']:.2f} | EV/EBITDA med {M['eve']:.2f} -> ${M['fv_eve']:.2f} | avg ${M['fv']:.2f} | gap vs DCF {(M['fv']/B['fv']-1)*100:+.1f}%")
m2 = mult(("BKNG", "TCOM"))
print(f"alt BKNG+TCOM: P/E ${m2['fv_pe']:.2f} EV/EBITDA ${m2['fv_eve']:.2f} avg ${m2['fv']:.2f}")
print(f"EXPE own: fwd P/E {PRICE/EPS_F:.1f}, market EV {PRICE*SH+ND:,.0f}, EV/EBITDA {(PRICE*SH+ND)/TTM_EBITDA:.1f}, EV/EBIT TTM {(PRICE*SH+ND)/2797:.1f}, fwd EPS x sh {EPS_F*SH:,.0f} vs TTM GAAP NI 2114")
print(f"base final ${FV:.2f} MOS {mos(FV):+.1f}% TV {B['tvp']*100:.1f}% | price for MOS15 ${FV*.85:.2f} | upside {(FV/PRICE-1)*100:+.1f}%")

# --- reverse DCF
def solve(fn, lo, hi):
    a = fn(lo) - PRICE
    if a * (fn(hi) - PRICE) > 0:
        return None
    for _ in range(80):
        m = (lo + hi) / 2
        v = fn(m) - PRICE
        if v * a > 0:
            lo, a = m, v
        else:
            hi = m
    return (lo + hi) / 2
flatg = lambda x: dict(g=[x] * 10, m=BASE_P["m"])
flatm = lambda x: dict(g=BASE_P["g"], m=[x] * 10)
base_cagr = (B["rows"][-1]["rev"] / REV26) ** .1 - 1
print(f"\n=== REVERSE DCF (price {PRICE}) === base 10y CAGR {base_cagr*100:.2f}%")
for label, fin in (("DCF only", False), ("layer2 final", True)):
    val = (lambda r: final(r)) if fin else (lambda r: r["fv"])
    x = solve(lambda v: val(dcf(flatg(v))), -.20, .15)
    y = solve(lambda v: val(dcf(flatm(v))), .05, .35)
    print(f"{label}: 10y growth {'n/a' if x is None else f'{x*100:.2f}%'} | flat margin {'n/a' if y is None else f'{y*100:.2f}%'}")
    for nm, fn, lo, hi in (("WACC", lambda v: val(dcf(w=v)), .06, .25), ("TGR", lambda v: val(dcf(g=v)), -.10, .08)):
        z = solve(fn, lo, hi)
        print(f"   {nm}: {'n/a' if z is None else f'{z*100:.2f}%'}")

# --- sensitivity
flat_m26 = dict(g=BASE_P["g"], m=[M26] * 10)
ai = dict(g=[.02] * 10, m=[M26 - .01, M26 - .02] + [M26 - .03] * 8)
rows = [
    ("WACC 8.92%", dcf(w=W - .01), None), ("WACC 10.92%", dcf(w=W + .01), None),
    ("RONIC explicit 15%", dcf(rx=.15), None), ("RONIC explicit 25%", dcf(rx=.25), None),
    ("RONIC terminal 15%", dcf(rt=.15), None), ("RONIC terminal 25%", dcf(rt=.25), None),
    ("เงินสดครึ่งเดียว (หัก 3,941)", dcf(nd=3941), None),
    ("คิดลดสิ้นปี", dcf(mid=False), None),
    ("capex - D&A แทน g/RONIC (explicit)", dcf(capex=True), None),
    ("g ปลายทาง 2.5%", dcf(g=.025), None),
    (f"margin ค้างที่ FY26 {M26*100:.1f}%", dcf(flat_m26), None),
    ("margin กลับไป FY25 12.7% (FY28+)", dcf(dict(g=BASE_P["g"], m=[M26 - .025] + [.127] * 9)), None),
    ("AI agent: โต 2%, margin -3pp, g 2%", dcf(ai, g=.02), None),
    ("(AI case แต่ g 3%)", dcf(ai), None),
    ("หนี้เช่า 226 เข้า bridge", dcf(nd=ND + 226), None),
    ("peer เฉพาะ BKNG+TCOM", B, m2),
]
print("\n=== SENSITIVITY (final = layer 2 weighted) ===")
print("| จุด | DCF | TV% | final | delta% | MOS final | flag |")
def side(v):
    return (mos(v) >= 15, mos(v) >= 0)
for n, r, m in rows:
    f = final(r, m)
    flag = []
    for lab, v, b in (("final", f, FV), ("DCF", r["fv"], B["fv"])):
        if side(v)[0] != side(b)[0]: flag.append(f"{lab} ข้าม 15%")
        if side(v)[1] != side(b)[1]: flag.append(f"{lab} ข้าม 0%")
    if abs(f / FV - 1) > .15: flag.append("กระทบ>15%")
    print(f"| {n} | ${r['fv']:.0f} | {r['tvp']*100:.1f}% | ${f:.0f} | {(f/FV-1)*100:+.1f}% | {mos(f):+.1f}% | {', '.join(flag) or '-'} |")
print(f"AI case detail DCF ${dcf(ai, g=.02)['fv']:.2f}")

# --- year 5
def fwd(p=BASE_P, g=G, rt=.20):
    r = dcf(p, g=g, rt=rt)
    ev5 = sum(x["f"] * (1 + W) ** -(x["t"] - 5) for x in r["rows"][5:]) + r["tv"] * (1 + W) ** -(r["rows"][-1]["t"] - 5)
    sh, nd, dist = SH, ND, 0.0
    for n, x in enumerate(r["rows"][:5], 1):
        price = PRICE * (1 + KE) ** (n - .5)
        bb = x["f"] - KD_AT * max(nd, 0)          # all FCFF after interest -> buyback; net debt flat
        sbc = 442 * x["rev"] / 16226              # SBC shares issued (cost already in EBIT)
        sh += (sbc - bb) / price
        dist += bb * (1 + KE) ** (5 - x["t"])
    eq5 = ev5 - nd
    chk = r["eq"] * (1 + KE) ** 5 - dist
    fv5 = eq5 / sh
    fin5 = fv5 * final(r) / r["fv"]
    return fv5, fin5, sh, eq5, chk
print("\n=== YEAR 5 ===")
for n, args in (("bull", (BULL_P,)), ("base", ()), ("bear", (BEAR_P, .025, .15))):
    fv5, fin5, sh, eq5, chk = fwd(*args)
    print(f"{n}: FV5 DCF ${fv5:.2f} final ${fin5:.2f} | shares {sh:.1f} ({((sh/SH)**.2-1)*100:+.1f}%/yr) | eq5 {eq5:,.0f} vs check {chk:,.0f} ({(eq5/chk-1)*100:+.1f}%) | ret DCF {((fv5/PRICE)**.2-1)*100:.1f}% final {((fin5/PRICE)**.2-1)*100:.1f}% vs S&P {SPX*100:.2f}%")
print(f"hist diluted shares FY22->FY25 {((131.9/161.8)**(1/3)-1)*100:.1f}%/yr")

print("\n=== QUALITY (TTM) ===")
nopat = 2797 * (1 - TAX)
print(f"EBIT margin {2797/16226*100:.1f}% | NOPAT {nopat:,.0f} | NOPAT/market EV {nopat/(PRICE*SH+ND)*100:.1f}% | ROE {2114/1652*100:.0f}% | debt/equity {5460/1652:.1f}x | CFO-capex {4556-810:,} ({(4556-810)/(PRICE*SH)*100:.1f}% of mcap) | SBC/rev {442/16226*100:.1f}% | buyback/mcap {2054/(PRICE*SH)*100:.1f}%")
