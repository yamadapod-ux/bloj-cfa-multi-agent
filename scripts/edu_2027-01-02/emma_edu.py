# -*- coding: utf-8 -*-
"""Emma EDU light valuation 2027-01-02. $M unless stated; per ADS. Inputs locked in
agent_notes/atlas/2027-01-02_EDU.md. Run: python -I emma_edu.py
Margin/consensus second source: CMBI 16 Dec 2026 https://pdf.dfcfw.com/pdf/H3_AP202612161832766100_1.pdf
FY20-22 history: https://data.sec.gov/api/xbrl/companyconcept/CIK0001372920/us-gaap/OperatingIncomeLoss.json (and Revenues.json)"""
import sys
sys.stdout.reconfigure(encoding="utf-8")

PRICE, W, G, SH, TAX = 44.59, .0935, .03, 156.9, .27
REV26, REV27, REV28, EBIT26 = 5661.3, 6567.0, 7147.0, 643.3
Q1_REV, Q1_EBIT = 1874.5, 374.7
CASH, DEFREV, DIV, NCI_MKT, NCI_BOOK = 5619, 2121, 157, 1555, 360
BRIDGE = CASH - DEFREV - DIV - NCI_MKT
BR_FULL = CASH - DIV - NCI_MKT
BR_HALF = CASH / 2 - DIV - NCI_MKT
SPX = .0989
T = [.04] + [n - .09 for n in range(1, 10)]          # FY27 (Q2-Q4), FY28 ... FY36

def path(g29, m, g27=REV27 / REV26 - 1, g28=REV28 / REV27 - 1):
    return dict(g=[g27, g28] + g29, m=m)

BASE_G = [.08, .07, .065, .06, .055, .05, .045, .04]
BASE_M = [.11, .117] + [.125] * 8
BASE = path(BASE_G, BASE_M)
BULL = path([.105, .095, .085, .075, .065, .055, .045, .04], [.117, .124, .129, .135, .14, .145] + [.15] * 4,
            g28=7588 / REV27 - 1)
BEAR = path([.05, .045, .04, .035, .03, .03, .03, .025], [.104] + [.10] * 9, g27=6454 / REV26 - 1, g28=.06)

def dcf(p=BASE, w=W, g=G, rx=.25, rt=.15, br=BRIDGE, mid=True, capex=False):
    rev, rows = REV26, []
    for n in range(10):
        gr, m = p["g"][n], p["m"][n]
        rev *= 1 + gr
        ebit, r_flow = rev * m, rev
        if n == 0:                                   # only Q2-Q4 of FY27
            ebit, r_flow = ebit - Q1_EBIT, rev - Q1_REV
        nopat = ebit * (1 - TAX) if ebit > 0 else ebit
        if capex:
            reinv = r_flow * (246.9 - 171.7) / REV26
        else:
            reinv = max(nopat, 0) * max(gr, 0) / rx
        f = nopat - reinv
        t = T[n] if mid else T[n] + (0.41 if n == 0 else 0.5)   # year-end: FY27 ends 2027-05-31
        rows.append(dict(y=27 + n, g=gr, rev=rev, m=m, ebit=ebit, nopat=nopat, reinv=reinv, f=f, t=t,
                         pv=f * (1 + w) ** -t))
    nn = rev * p["m"][-1] * (1 - TAX) * (1 + g)
    fn = nn * (1 - max(g, 0) / rt)
    assert fn <= nn + 1e-9
    tv = fn / (w - g)
    pvtv = tv * (1 + w) ** -rows[-1]["t"]
    ev = sum(r["pv"] for r in rows) + pvtv
    return dict(rows=rows, nn=nn, fn=fn, tv=tv, pvtv=pvtv, ev=ev, br=br, eq=ev + br,
                fv=(ev + br) / SH, tvp=pvtv / ev, w=w)

mos = lambda v: (v - PRICE) / v * 100
B = dcf()
FV = B["fv"]
print(f"bridge base {BRIDGE} full {BR_FULL} half {BR_HALF:.0f} | per ADS cash bridge ${BRIDGE/SH:.2f}")
print("FY | rev | g | margin | EBIT(flow) | NOPAT | reinvest | FCFF | t | PV")
for r in B["rows"]:
    assert r["f"] <= r["nopat"] + 1e-9
    print(f"| FY{r['y']} | {r['rev']:,.0f} | {r['g']*100:.1f}% | {r['m']*100:.1f}% | {r['ebit']:,.0f} | {r['nopat']:,.0f} | {r['reinv']:,.0f} | {r['f']:,.0f} | {r['t']:.2f} | {r['pv']:,.0f} |")
print(f"Q2-Q4 FY27 margin {B['rows'][0]['ebit']/(B['rows'][0]['rev']-Q1_REV)*100:.1f}% vs FY26 same quarters {(EBIT26-310.8)/(REV26-1523)*100:.1f}%")
print(f"10y CAGR {((B['rows'][-1]['rev']/REV26)**.1-1)*100:.2f}% | NOPAT_next {B['nn']:,.0f} FCFF_next {B['fn']:,.0f} TV {B['tv']:,.0f} PV(TV) {B['pvtv']:,.0f} PVexp {B['ev']-B['pvtv']:,.0f} EV {B['ev']:,.0f} eq {B['eq']:,.0f}")

print("\n=== SCENARIOS ===")
SC = {"bull": (BULL, {}), "base": (BASE, {}), "bear": (BEAR, dict(g=.025, rx=.15))}
for n, (p, kw) in SC.items():
    r = dcf(p, **kw)
    print(f"{n}: FV ${r['fv']:.2f} MOS {mos(r['fv']):+.1f}% TV {r['tvp']*100:.1f}% EV {r['ev']:,.0f} FY36 rev {r['rows'][-1]['rev']:,.0f}")
print(f"bear with RONIC explicit 25%: ${dcf(BEAR, g=.025)['fv']:.2f}")
print(f"price for MOS15 ${FV*.85:.2f}")

def M(m):            # flat margin all years
    return dict(g=BASE["g"], m=[m] * 10)
halfg = dict(g=BASE["g"][:2] + [x / 2 for x in BASE_G], m=BASE_M)
cons = path([8382 / 7588 - 1, .09, .08, .07, .06, .05, .045, .04], [.117, .124] + [.129] * 8, g28=7588 / REV27 - 1)
def crash():
    # replay of FY22: revenue -27%, EBIT margin -31.6% in FY28, then FY23-25 style recovery
    g = [REV27 / REV26 - 1, 3105.2 / 4276.5 - 1, 2997.8 / 3105.2 - 1, .10, .10, .08, .06, .05, .04, .03]
    m = [.11, -982.5 / 3105.2, .063, .081] + [.087] * 6
    return dict(g=g, m=m)

rows = [
    ("WACC 8.35%", dcf(w=W - .01)), ("WACC 10.35%", dcf(w=W + .01)), ("WACC 11.35% (+2.0, บังคับ)", dcf(w=W + .02)),
    ("เงินสดเต็ม (bridge 3,907)", dcf(br=BR_FULL)), ("เงินสดครึ่ง (bridge 1,097)", dcf(br=BR_HALF)),
    ("NCI ตามบัญชี 360", dcf(br=BRIDGE + NCI_MKT - NCI_BOOK)),
    ("RONIC 15% ทั้งสองช่วง", dcf(rx=.15)), ("g ปลายทาง 2%", dcf(g=.02)),
    ("margin ค้าง 11.4%", dcf(M(.114))), ("margin 10% ทุกปี", dcf(M(.10))),
    ("ไม่มีผลประกันสังคม (+1.0 จุดทุกปี)", dcf(dict(g=BASE["g"], m=[x + .01 for x in BASE_M]))),
    ("ตาม consensus รายได้และ margin FY28-29", dcf(cons)),
    ("รายได้โตครึ่งเดียวหลัง FY28", dcf(halfg)),
    ("คิดลดสิ้นปี (บังคับ)", dcf(mid=False)), ("capex - D&A แทน g/RONIC (บังคับ)", dcf(capex=True)),
    ("กฎจีนซ้ำแบบ FY22, WACC 9.35%", dcf(crash())),
    ("กฎจีนซ้ำแบบ FY22, WACC 11.35%", dcf(crash(), w=W + .02)),
]
print("\n=== SENSITIVITY ===")
for n, r in rows:
    f = r["fv"]
    flag = []
    if (mos(f) >= 15) != (mos(FV) >= 15): flag.append("ข้าม15%")
    if (mos(f) >= 0) != (mos(FV) >= 0): flag.append("ข้าม0%")
    if abs(f / FV - 1) > .15: flag.append("กระทบ>15%")
    print(f"| {n} | ${f:.1f} | {(f/FV-1)*100:+.1f}% | {mos(f):+.1f}% | TV {r['tvp']*100:.0f}% | {', '.join(flag) or '-'} |")
cr = dcf(crash())
print(f"crash EV {cr['ev']:,.0f}; zero operating value -> bridge only ${BRIDGE/SH:.2f}; bridge at book NCI ${(BRIDGE+NCI_MKT-NCI_BOOK)/SH:.2f}")

def solve(fn, lo, hi):
    a = fn(lo) - PRICE
    if a * (fn(hi) - PRICE) > 0:
        return None
    for _ in range(80):
        x = (lo + hi) / 2
        v = fn(x) - PRICE
        if v * a > 0: lo, a = x, v
        else: hi = x
    return (lo + hi) / 2
fmt = lambda z: "n/a" if z is None else f"{z*100:.2f}%"
print(f"\n=== REVERSE DCF @ {PRICE} ===")
print("flat 10y growth (all years, FY27+):", fmt(solve(lambda v: dcf(dict(g=[v] * 10, m=BASE_M))["fv"], -.25, .20)))
print("growth FY29+ (FY27-28 locked):", fmt(solve(lambda v: dcf(dict(g=BASE["g"][:2] + [v] * 8, m=BASE_M))["fv"], -.25, .20)))
print("margin FY28+ (FY27 11.0% held):", fmt(solve(lambda v: dcf(dict(g=BASE["g"], m=[.11] + [v] * 9))["fv"], .0, .30)))
print("WACC:", fmt(solve(lambda v: dcf(w=v)["fv"], .06, .30)))
print("TGR:", fmt(solve(lambda v: dcf(g=v)["fv"], -.15, .07)))

print("\n=== CROSS-CHECK (peers) ===")
ebitda = 707 + 172
tal_m = 2682 / 559
print(f"TAL fwd P/E 9.5 x 4.26 = ${9.5*4.26:.1f} | median TAL,GOTU {(9.5+37.8)/2:.2f}x = ${(9.5+37.8)/2*4.26:.1f} | TAL EV/EBITDA {tal_m:.1f}x = ${(tal_m*ebitda+BRIDGE)/SH:.1f} (EDU EBITDA TTM~{ebitda}) | EDU market EV {PRICE*SH-BRIDGE:,.0f} = {(PRICE*SH-BRIDGE)/ebitda:.1f}x | TAL full-cash basis ${(tal_m*ebitda+BR_FULL)/SH:.1f}")

print("\n=== YEAR 5 (FCFF retained as cash, no interest, shares flat: SBC already in EBIT) ===")
for n, (p, kw) in SC.items():
    r = dcf(p, **kw)
    ev5 = sum(x["f"] * (1 + W) ** -(x["t"] - 5) for x in r["rows"] if x["t"] > 5) + r["tv"] * (1 + W) ** -(r["rows"][-1]["t"] - 5)
    cash = sum(x["f"] for x in r["rows"] if x["t"] <= 5)
    eq5 = ev5 + r["br"] + cash
    fv5 = eq5 / SH
    print(f"{n}: EV5 {ev5:,.0f} cum FCFF {cash:,.0f} FV5 ${fv5:.2f} ret {((fv5/PRICE)**.2-1)*100:.1f}%/yr (S&P {SPX*100:.2f}%) | vs Eq0x(1+Ke)^5 {(eq5/(r['eq']*(1+W)**5)-1)*100:+.1f}%")
