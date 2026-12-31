# -*- coding: utf-8 -*-
"""Emma REGN valuation 2027-01-01 (VS2). Units: $B unless stated. Re-run: python -I emma_regn.py"""
import copy, sys
sys.stdout.reconfigure(encoding="utf-8")

# ---------- LOCKED (Atlas data package) ----------
PRICE = 1026.73
WACC = 0.0822
G = 0.025
RONIC = 0.15
SHARES = 105.6          # M diluted
BRIDGE = 16.5           # $B non-operating bridge
Y = list(range(2027, 2037))
REV2026 = 18.2          # FY26E revenue ex $1.0B Sanofi upfront (for dNWC only)

# ---------- EMMA JUDGMENT (base) ----------
BASE = dict(
    wacc=WACC, g=G, ronic=RONIC, tax=0.15, midyear=True,
    dup_pre={2027: 29.0, 2028: 32.5, 2029: 34.5, 2030: 36.0, 2031: 37.0},   # Dupixent global sales
    dup_mult=1.0,
    us_share=0.76,
    us_fac={2032: .70, 2033: .42, 2034: .30, 2035: .24, 2036: .21},          # x US 2031
    row_fac={2032: 1.03, 2033: .80, 2034: .62, 2035: .50, 2036: .44},        # x ROW 2031
    ratio_pre=.395, ratio_y1=.38, ratio_post=.36, reimb=.023,
    loe="base",
    eylea=[3.75, 3.45, 3.15, 2.80, 2.45, 2.10, 1.75, 1.45, 1.20, 1.00],
    bayer=[0.90, 0.80, 0.72, 0.65, 0.58, 0.50, 0.44, 0.38, 0.33, 0.29],
    libtayo=[2.55, 2.95, 3.25, 3.45, 3.60, 3.70, 3.70, 3.60, 3.35, 2.60],
    othmkt=[0.85, 1.15, 1.45, 1.70, 1.95, 2.10, 2.20, 2.25, 2.20, 2.10],
    othrev=[0.85, 0.86, 0.88, 0.90, 0.90, 0.85, 0.82, 0.80, 0.80, 0.80],
    eylea_mult=1.0, lib_mult=1.0,
    cogs=.18,
    cocm_oth=[.40, .40, .40, .40, .40, .35, .30, .30, .30, .30],
    sga=[3.00, 3.10, 3.20, 3.25, 3.25, 3.00, 2.70, 2.50, 2.35, 2.25],
    sga_mult=1.0, ga_corp=1.1,
    rd=[7.60, 7.95, 8.10, 8.10, 7.90, 7.30, 6.70, 6.30, 6.10, 6.00],         # incl. acquired IPR&D
    da=[0.57, 0.62, 0.66, 0.69, 0.71, 0.72, 0.72, 0.72, 0.73, 0.74],
    capex=[1.10, 1.10, 1.10, 1.05, 1.00, 0.95, 0.90, 0.85, 0.85, 0.85],
    nwc=.20,
    milestones=[0, .15, .20, .25, .30, .35, .25, .25, .20, .15],             # prob-weighted, sum 2.1 of 7.0
    mile_on=True, pipe_on=True, pos_mult=1.0, pos_override={},
    peak_mult=1.0,
)

# name, kind(own/collab50), launch, peak sales, PoS, cogs, royalty, label
PIPE = [
    ("Factor XI (cenvacibart+amrecibart)", "own", 2029, 4.0, .55, .15, .00, "Ph3"),
    ("Long-acting IL-13 (REGN20423)", "collab", 2031, 5.0, .45, .15, .00, "Ph1, Sanofi 50%"),
    ("Long-acting IL-4Ra", "collab", 2032, 8.0, .35, .15, .00, "preclin/Ph1 2027, Sanofi 50%"),
    ("IL-4 / IL-4xIL-13", "collab", 2033, 3.0, .15, .15, .00, "preclin, Sanofi 50%"),
    ("Itepekimab COPD", "collab", 2029, 2.5, .25, .15, .00, "Ph3 1/2, Sanofi 50%"),
    ("Olatorepatide (obesity)", "own", 2030, 2.5, .65, .20, .10, "Ph3, Hansoh royalty"),
    ("Trevogrumab combo", "own", 2031, 1.5, .10, .15, .00, "Ph2"),
    ("CIDEB siRNA (MASH)", "own", 2031, 2.0, .25, .15, .15, "Ph2b, Alnylam royalty"),
    ("Linvoseltamab earlier lines", "own", 2029, 1.5, .65, .15, .00, "Ph3"),
    ("Cat/birch allergy (REGN1908-09)", "own", 2029, 0.8, .60, .15, .00, "Ph3"),
    ("POTS (baloncibart)", "own", 2030, 1.0, .45, .15, .00, "Ph3 2027"),
    ("Odronextamab US", "own", 2027, 0.6, .85, .15, .00, "BLA Feb 2027"),
    ("Other late oncology", "own", 2031, 1.5, .15, .15, .00, "Ph2/3"),
]
RAMP = [.10, .25, .45, .65, .80, .92, 1.00]


def ramp(n):
    """n = years since launch (1 = launch year). Finite life: LOE after 13 years."""
    if n < 1:
        return 0.0
    if n <= 13:
        return RAMP[n - 1] if n <= len(RAMP) else 1.0
    return {14: .5, 15: .3, 16: .2}.get(n, 0.0)


def sga_rate(n):
    return .45 if n == 1 else (.32 if n == 2 else .22)


def asset_year(p, a, y):
    """returns (revenue, cost) to REGN, probability weighted, for asset a in year y"""
    name, kind, launch, peak, pos, cogs, roy, _ = a
    pos = p["pos_override"].get(name, min(pos * p["pos_mult"], .95))
    n = y - launch + 1
    if n < 1 or not p["pipe_on"]:
        return 0.0, 0.0
    sales = peak * p["peak_mult"] * ramp(n)
    if kind == "own":
        rev = pos * sales
        return rev, rev * (cogs + roy + sga_rate(n))
    rev = pos * 0.5 * sales * max(0, 1 - cogs - sga_rate(n))   # 50% profit share
    return rev, 0.0


def dupixent(p):
    """per year: (global sales, REGN profit share, mfg reimbursement)"""
    pre = {y: v * p["dup_mult"] for y, v in p["dup_pre"].items()}
    us31 = pre[2031] * p["us_share"]
    row31 = pre[2031] * (1 - p["us_share"])
    out = {}
    for y in Y:
        loe = p["loe"]
        if loe == "base":
            if y <= 2031:
                sales, ratio = pre[y], p["ratio_pre"]
            else:
                sales = us31 * p["us_fac"][y] + row31 * p["row_fac"][y]
                ratio = p["ratio_y1"] if y == 2032 else p["ratio_post"]
        elif loe == "fast":      # US biosimilar mid-2031, EU 2033
            f = p.get("fast_fac") or {2031: .85, 2032: .50, 2033: .33, 2034: .26, 2035: .22, 2036: .20}
            if y <= 2030:
                sales, ratio = pre[y], p["ratio_pre"]
            else:
                sales = us31 * f[y] + row31 * (1.0 if y == 2031 else p["row_fac"][y])
                ratio = {2031: .39, 2032: .37}.get(y, p["ratio_post"])
        elif loe == "slow":      # US biosimilar 2034, EU 2033
            u = {2032: 1.02, 2033: 1.03, 2034: 1.03 * .70, 2035: 1.03 * .42, 2036: 1.03 * .30}
            if y <= 2031:
                sales, ratio = pre[y], p["ratio_pre"]
            else:
                sales = us31 * u[y] + row31 * p["row_fac"][y]
                ratio = p["ratio_pre"] if y <= 2033 else (p["ratio_y1"] if y == 2034 else p["ratio_post"])
        else:                    # "none": no biosimilar at all (diagnostic only)
            if y <= 2031:
                sales, ratio = pre[y], p["ratio_pre"]
            else:
                sales = us31 * 1.02 ** (y - 2031) + row31 * 1.03 ** (y - 2031)
                ratio = p["ratio_pre"]
        out[y] = (sales, sales * ratio, sales * p["reimb"])
    return out


def model(p):
    dup = dupixent(p)
    rows = []
    prev_rev = REV2026
    for i, y in enumerate(Y):
        sales, share, reimb = dup[y]
        eyl = p["eylea"][i] * p["eylea_mult"]
        bay = p["bayer"][i] * p["eylea_mult"]
        lib = p["libtayo"][i] * p["lib_mult"]
        oth = p["othmkt"][i]
        orv = p["othrev"][i]
        assets = [asset_year(p, a, y) for a in PIPE]
        mile = p["milestones"][i] if (p["mile_on"] and p["pipe_on"]) else 0.0
        rev_pipe = sum(a[0] for a in assets) + mile
        cost_pipe = sum(a[1] for a in assets)
        r_dup = share + reimb
        r_eyl = eyl + bay
        r_oth = lib + oth + orv
        rev = r_dup + r_eyl + r_oth + rev_pipe
        cogs = p["cogs"] * (eyl + lib + oth)
        cocm = reimb + p["cocm_oth"][i]
        sga = p["sga"][i] * p["sga_mult"]
        rd = p["rd"][i]
        ebit = rev - cogs - cocm - sga - cost_pipe - rd
        nopat = ebit * (1 - p["tax"])
        dnwc = p["nwc"] * (rev - prev_rev)
        reinv = p["da"][i] - p["capex"][i] - dnwc
        fcff = nopat + reinv
        rows.append(dict(y=y, dup_sales=sales, r_dup=r_dup, share=share, reimb=reimb,
                         eyl=eyl, bay=bay, lib=lib, oth=oth, orv=orv, r_eyl=r_eyl, r_oth=r_oth,
                         r_pipe=rev_pipe, mile=mile, assets=assets, rev=rev, cogs=cogs, cocm=cocm,
                         sga=sga, cost_pipe=cost_pipe, rd=rd, ebit=ebit, nopat=nopat,
                         da=p["da"][i], capex=p["capex"][i], dnwc=dnwc, reinv=reinv, fcff=fcff))
        prev_rev = rev
    w, g, t = p["wacc"], p["g"], p["tax"]
    mid = 0.5 if p["midyear"] else 0.0
    df = [1 / (1 + w) ** (k + 1 - mid) for k in range(10)]
    pv_exp = sum(r["fcff"] * d for r, d in zip(rows, df))
    last = rows[-1]
    ebit_n = last["ebit"] - last["mile"]                    # milestones not perpetuated
    rev_n = last["rev"] - last["mile"]
    nopat11 = ebit_n * (1 - t) * (1 + g)
    fcff11 = nopat11 * (1 - g / p["ronic"])
    tv = fcff11 / (w - g)
    df_tv = 1 / (1 + w) ** (10 - mid)
    pv_tv = tv * df_tv
    ev = pv_exp + pv_tv
    eq = ev + BRIDGE
    return dict(rows=rows, df=df, df_tv=df_tv, pv_exp=pv_exp, tv=tv, pv_tv=pv_tv, ev=ev, eq=eq,
                fv=eq * 1000 / SHARES, ebit_n=ebit_n, rev_n=rev_n, nopat11=nopat11, fcff11=fcff11)


def fv_of(**kw):
    p = copy.deepcopy(BASE)
    p.update(kw)
    return model(p)


def solve(fn, lo, hi, target=PRICE, it=100):
    flo, fhi = fn(lo) - target, fn(hi) - target
    if flo * fhi > 0:
        return None
    for _ in range(it):
        m = (lo + hi) / 2
        fm = fn(m) - target
        if fm * flo > 0:
            lo, flo = m, fm
        else:
            hi = m
    return (lo + hi) / 2


B = model(BASE)
YE = fv_of(midyear=False)
FV = B["fv"]

print("=== HEADLINE ===")
print(f"FV mid-year {FV:,.2f} | year-end {YE['fv']:,.2f} | price {PRICE}")
print(f"MOS=(FV-P)/FV mid {(FV-PRICE)/FV*100:.1f}% | year-end {(YE['fv']-PRICE)/YE['fv']*100:.1f}% | upside (FV/P-1) {(FV/PRICE-1)*100:.1f}%")
print(f"PV explicit {B['pv_exp']:.2f} | TV {B['tv']:.2f} | PV(TV) {B['pv_tv']:.2f} | EV {B['ev']:.2f} | TV/EV {B['pv_tv']/B['ev']*100:.1f}%")
print(f"Bridge {BRIDGE} | equity {B['eq']:.2f} | shares {SHARES}M")
print(f"Terminal: EBIT_norm {B['ebit_n']:.2f} rev_norm {B['rev_n']:.2f} margin {B['ebit_n']/B['rev_n']*100:.1f}% NOPAT11 {B['nopat11']:.2f} FCFF11 {B['fcff11']:.2f}")
mk = market_ev = PRICE * SHARES / 1000 - BRIDGE
print(f"Market-implied EV {mk:.2f}")

print("\n=== TABLE revenue ($B) ===")
hdr = "| $B | " + " | ".join(f"FY{y-2000}" for y in Y) + " |"
sep = "|---|" + "---|" * 10
def line(name, key, fmt="{:.2f}", src=None):
    print(f"| {name} | " + " | ".join(fmt.format((src or B['rows'])[i][key]) for i in range(10)) + " |")
print(hdr); print(sep)
line("Dupixent global sales (Sanofi)", "dup_sales", "{:.1f}")
line("Dupixent: REGN share of profit", "share")
line("Dupixent: mfg reimbursement", "reimb")
line("EYLEA/EYLEA HD US", "eyl")
line("Bayer collab (ex-US)", "bay")
line("Libtayo", "lib")
line("Other marketed", "oth")
line("Other revenue (royalty etc.)", "orv")
line("Pipeline PoS-weighted (incl. milestones)", "r_pipe")
line("**Total revenue**", "rev")
print("\n=== TABLE P&L / FCFF ($B) ===")
print(hdr); print(sep)
line("Revenue", "rev")
line("COGS (own products 18%)", "cogs")
line("COCM", "cocm")
line("SG&A (ex pipeline)", "sga")
line("Pipeline COGS+SG&A+royalty", "cost_pipe")
line("R&D + acquired IPR&D", "rd")
line("EBIT", "ebit")
print("| EBIT margin | " + " | ".join(f"{r['ebit']/r['rev']*100:.0f}%" for r in B['rows']) + " |")
line("NOPAT (t=15%)", "nopat")
line("D&A", "da")
line("Capex", "capex")
line("dNWC (20% of dRev)", "dnwc")
line("**FCFF**", "fcff")
print("| Discount factor (mid-year) | " + " | ".join(f"{d:.3f}" for d in B['df']) + " |")
print("| PV FCFF | " + " | ".join(f"{r['fcff']*d:.2f}" for r, d in zip(B['rows'], B['df'])) + " |")
print(f"final-year revenue growth FY36 {(B['rows'][-1]['rev']/B['rows'][-2]['rev']-1)*100:.1f}% (fade trigger > {(G+.03)*100:.1f}%)")
for r in B['rows']:
    assert r['nopat'] > 0

# ---------- segments ----------
def seg_values(m, p):
    t = p["tax"]; w = p["wacc"]; g = p["g"]; ro = p["ronic"]
    names = ["Dupixent (ผ่าน Sanofi)", "EYLEA (US + Bayer)", "ยาอื่นที่ขายแล้ว (Libtayo+อื่น+royalty)",
             "Pipeline (PoS, ก่อนหัก R&D)", "Corporate: R&D + IPR&D", "Corporate: G&A + COCM อื่น", "Reinvestment (capex-D&A, dNWC) ช่วง explicit"]
    ser = {n: [] for n in names}
    for r in m["rows"]:
        own = r["eyl"] + r["lib"] + r["oth"]
        sell = r["sga"] - p["ga_corp"]
        s_eyl = sell * r["eyl"] / own
        s_oth = sell - s_eyl
        ser[names[0]].append(r["share"] * (1 - t))
        ser[names[1]].append((r["eyl"] * (1 - p["cogs"]) + r["bay"] - s_eyl) * (1 - t))
        ser[names[2]].append(((r["lib"] + r["oth"]) * (1 - p["cogs"]) + r["orv"] - s_oth) * (1 - t))
        ser[names[3]].append((r["r_pipe"] - r["cost_pipe"]) * (1 - t))
        ser[names[4]].append(-r["rd"] * (1 - t))
        ser[names[5]].append(-(p["cocm_oth"][r["y"] - 2027] + p["ga_corp"]) * (1 - t))
        ser[names[6]].append(r["reinv"])
    fac = (1 + g) * (1 - g / ro) / (w - g) * m["df_tv"]
    out = []
    for n in names:
        pv = sum(v * d for v, d in zip(ser[n], m["df"]))
        base_t = ser[n][-1]
        if n == names[3]:
            base_t -= m["rows"][-1]["mile"] * (1 - t)
        if n == names[6]:
            base_t = 0.0
        out.append((n, pv, base_t * fac, ser[n]))
    return out

print("\n=== SEGMENT SOTP (reconciles to EV) ===")
print("| Segment | PV FY27-36 | PV TV share | รวม | $/หุ้น |")
print("|---|---|---|---|---|")
tot = 0
segs = seg_values(B, BASE)
for n, a, b, ser in segs:
    tot += a + b
    print(f"| {n} | {a:.1f} | {b:.1f} | {a+b:.1f} | {(a+b)*1000/SHARES:,.0f} |")
print(f"| **EV (รวม)** | {sum(s[1] for s in segs):.1f} | {sum(s[2] for s in segs):.1f} | **{tot:.1f}** | {tot*1000/SHARES:,.0f} |")
print(f"| Bridge (non-op) | | | +{BRIDGE} | {BRIDGE*1000/SHARES:,.0f} |")
print(f"| **Equity / FV ต่อหุ้น** | | | **{tot+BRIDGE:.1f}** | **{(tot+BRIDGE)*1000/SHARES:,.0f}** |")
assert abs(tot - B["ev"]) < 1e-6
print("segment after-tax series min (ex corporate):", [round(min(s[3]), 2) for s in segs[:4]])

# ---------- pipeline per asset ----------
def finite_rnpv(p, a):
    t = p["tax"]; w = p["wacc"]; mid = 0.5 if p["midyear"] else 0
    v = 0.0
    for y in range(2027, 2060):
        rev, cost = asset_year(p, a, y)
        v += (rev - cost) * (1 - t) / (1 + w) ** (y - 2026 - mid)
    return v

print("\n=== PIPELINE per asset ===")
print("| สินทรัพย์ | สถานะ | ปีเปิดตัว | ยอดขาย peak (ก่อน PoS) | PoS | รายได้ REGN FY36 (PoS) | ก) PV FY27-36 | ข) PV ส่วน TV | ก+ข ($/หุ้น) | rNPV อายุจำกัด (ถึง LOE) $B |")
print("|---|---|---|---|---|---|---|---|---|---|")
t = BASE["tax"]; fac = (1 + G) * (1 - G / RONIC) / (WACC - G) * B["df_tv"]
s_a = s_b = s_f = 0
for j, a in enumerate(PIPE):
    ser = [(r["assets"][j][0] - r["assets"][j][1]) * (1 - t) for r in B["rows"]]
    pa = sum(v * d for v, d in zip(ser, B["df"])); pb = ser[-1] * fac; fr = finite_rnpv(BASE, a)
    s_a += pa; s_b += pb; s_f += fr
    print(f"| {a[0]} | {a[7]} | {a[2]} | {a[3]:.1f} | {a[4]*100:.0f}% | {B['rows'][-1]['assets'][j][0]:.2f} | {pa:.2f} | {pb:.2f} | {pa+pb:.1f} ({(pa+pb)*1000/SHARES:,.0f}) | {fr:.1f} |")
mser = [r["mile"] * (1 - t) for r in B["rows"]]
mp = sum(v * d for v, d in zip(mser, B["df"])); s_a += mp; s_f += mp
print(f"| Sanofi milestones (ถ่วง 30% ของ $7B) | - | 2028+ | - | - | {B['rows'][-1]['mile']:.2f} | {mp:.2f} | 0.00 | {mp:.1f} ({mp*1000/SHARES:,.0f}) | {mp:.1f} |")
print(f"| **รวม** | | | | | | {s_a:.1f} | {s_b:.1f} | **{s_a+s_b:.1f}** ({(s_a+s_b)*1000/SHARES:,.0f}) | **{s_f:.1f}** |")
print(f"pipeline unapproved / EV: explicit+TV {(s_a+s_b)/B['ev']*100:.1f}% ; finite-life {s_f/B['ev']*100:.1f}%")
pk = sum(a[3]*a[4] for a in PIPE if a[1]=="own"); pc = sum(a[3]*a[4]*.5*(1-.15-.22) for a in PIPE if a[1]=="collab")
print(f"PoS-weighted peak: own sales {pk:.1f} + collab profit share {pc:.1f} = {pk+pc:.1f}")

# ---------- R&D productivity cross-check (Deloitte 2025) ----------
cum = 40.0
print(f"R&D 2025-2030 ~ FY25 5.85 + FY26 6.67 + FY27-30 {sum(BASE['rd'][:4]):.2f} = {5.85+6.67+sum(BASE['rd'][:4]):.1f}B -> /2.671 x 0.598 = new peak sales {(5.85+6.67+sum(BASE['rd'][:4]))/2.671*0.598:.1f}B")
rdn = BASE['rd'][-1]
print(f"Terminal R&D {rdn}B/yr -> new peak sales per R&D year {rdn/2.671*0.598:.2f}B x 12-13 yrs = {rdn/2.671*0.598*12:.0f}-{rdn/2.671*0.598*13:.0f}B vs terminal rev {B['rev_n']:.1f}B; R&D/rev {rdn/B['rev_n']*100:.0f}%")

# ---------- near-term calibration ----------
r27 = B['rows'][0]
eps27 = (r27['ebit'] + BRIDGE * 0.0507) * 0.85 * 1000 / 103.0
print(f"FY27E revenue {r27['rev']:.1f} EBIT {r27['ebit']:.2f} GAAP EPS ~{eps27:.1f} non-GAAP(+SBC 1.0) ~{eps27 + 1.0*0.85*1000/103.0:.1f}")
ev27 = B['ev']/r27['ebit']; print(f"Implied at FV: EV/EBIT FY27 {ev27:.1f}x | price-implied EV/EBIT FY27 {mk/r27['ebit']:.1f}x | P/E GAAP FY27 at price {PRICE/eps27:.1f}x")

# ---------- multiples cross-check ----------
print("\n=== MULTIPLES cross-check ($/share) ===")
ttm_rev, ttm_ebitda, eps_cons = 16.896, 4.865 + 0.513, 72.0
for nm, v in [("EV/Sales median 7.38x TTM", (7.38*ttm_rev+BRIDGE)*1000/SHARES),
              ("EV/EBITDA median 16.21x TTM", (16.205*ttm_ebitda+BRIDGE)*1000/SHARES),
              ("Fwd P/E median 19.52x x FY27E cons EPS 72", 19.52*eps_cons),
              ("BMY EV/Sales 2.89x (cliff analog)", (2.89*ttm_rev+BRIDGE)*1000/SHARES),
              ("BMY fwd P/E 8.59x (cliff analog)", 8.59*eps_cons)]:
    print(f"{nm}: {v:,.0f} (vs DCF {FV:,.0f}: {(v/FV-1)*100:+.0f}%)")
NL = fv_of(loe="none")
print(f"DCF with NO biosimilar ever (diagnostic): {NL['fv']:,.0f} -> cliff value {NL['fv']-FV:,.0f}/share")

# ---------- no-growth floor ----------
for nm, nop in [("TTM EBIT 4.865", 4.865*.85), ("Q3'26 EBIT x4", 2.0482*4*.85)]:
    v = (nop/WACC + BRIDGE)*1000/SHARES
    print(f"no-growth floor {nm}: {v:,.0f}/share")

# ---------- sensitivity (VS2 1.6) ----------
def rdl(v):  # helper: replace R&D path from FY32
    x = BASE["rd"][:5] + v
    return x
sens = [
    ("1 WACC 8.22% (avg)", "WACC 6.77% (Blume beta)", dict(wacc=.0677)),
    ("1 WACC 8.22% (avg)", "WACC 9.68% (bottom-up beta)", dict(wacc=.0968)),
    ("2 กลางปี (locked)", "สิ้นปี", dict(midyear=False)),
    ("3 LOE US 2032 / EU 2033", "เร็ว: US กลางปี 2031", dict(loe="fast")),
    ("3 LOE US 2032 / EU 2033", "ช้า: US 2034", dict(loe="slow")),
    ("4 ความลึกกัดเซาะ US เหลือ 70/42/30/24/21%", "ลึก (Humira-/Stelara+): 60/28/18/15/13% ; ROW 97/70/48/38/33%",
        dict(us_fac={2032:.60,2033:.28,2034:.18,2035:.15,2036:.13}, row_fac={2032:.97,2033:.70,2034:.48,2035:.38,2036:.33})),
    ("4 ความลึกกัดเซาะ", "ตื้น: 85/65/52/45/40% ; ROW 105/90/78/68/62%",
        dict(us_fac={2032:.85,2033:.65,2034:.52,2035:.45,2036:.40}, row_fac={2032:1.05,2033:.90,2034:.78,2035:.68,2036:.62})),
    ("5 Dupixent 2031 = $37B", "-12% (~$32.6B, ใกล้กรอบ Sanofi €25B)", dict(dup_mult=.88)),
    ("5 Dupixent 2031 = $37B", "+10% ($40.7B)", dict(dup_mult=1.10)),
    ("6 ส่วนแบ่งกำไร 39.5% pre-LOE / 36% post", "36% / 32%", dict(ratio_pre=.36, ratio_y1=.34, ratio_post=.32)),
    ("7 PoS pipeline ตามตาราง", "PoS x0.5", dict(pos_mult=.5)),
    ("7 PoS pipeline ตามตาราง", "PoS x1.25 (เพดาน 95%)", dict(pos_mult=1.25)),
    ("7 peak sales pipeline", "-30%", dict(peak_mult=.7)),
    ("8 R&D ลดหลัง LOE เหลือ $6.0B (FY36)", "ไม่ลด: คง $7.9B ถึง terminal", dict(rd=BASE["rd"][:5]+[7.9]*5)),
    ("8 R&D", "ลดเร็ว: 6.5/5.5/5.0/4.8/4.8", dict(rd=BASE["rd"][:5]+[6.5,5.5,5.0,4.8,4.8])),
    ("9 pipeline นับตามตาราง", "pipeline = 0 แต่คง R&D (เลขขอบล่าง ผิดกติกา R&D)", dict(pipe_on=False)),
    ("9 pipeline นับตามตาราง", "runoff: pipeline = 0 + R&D ลดเหลือ 6.0/4.5/3.5/3.0/2.8/2.6 (FY31-36)",
        dict(pipe_on=False, rd=BASE["rd"][:4]+[6.0,4.5,3.5,3.0,2.8,2.6])),
    ("10 TGR 2.5% (locked)", "2.0%", dict(g=.02)),
    ("10 TGR 2.5% (locked)", "3.0%", dict(g=.03)),
    ("11 RONIC 15% (locked)", "= WACC 8.22% (ไม่มีมูลค่าจากการโต)", dict(ronic=WACC)),
    ("11 RONIC 15% (locked)", "25%", dict(ronic=.25)),
    ("12 ภาษี 15%", "18%", dict(tax=.18)),
    ("13 SG&A ตามตาราง", "+15%", dict(sga_mult=1.15)),
    ("14 EYLEA ตามตาราง", "-25%", dict(eylea_mult=.75)),
    ("15 Libtayo ตามตาราง", "-25% (PD-1xVEGF)", dict(lib_mult=.75)),
    ("16 milestones 30% ของ $7B", "0", dict(mile_on=False)),
    ("17 Itepekimab PoS 25%", "0%", dict(pos_override={"Itepekimab COPD":0.0})),
]
print("\n=== SENSITIVITY ===")
print("| Judgment call (ค่าที่ใช้) | ทางเลือก | FV | Δ% FV |")
print("|---|---|---|---|")
for a, b, kw in sens:
    v = fv_of(**kw)["fv"]
    print(f"| {a} | {b} | {v:,.0f} | {(v/FV-1)*100:+.1f}% |")
combo = {"bear-combo: LOE เร็ว + กัดเซาะลึก + PoS x0.5": dict(loe="fast", pos_mult=.5),
         "bull-combo: LOE ช้า + PoS x1.25 + Dupixent +10%": dict(loe="slow", pos_mult=1.25, dup_mult=1.10)}
for k, kw in combo.items():
    if "bear" in k:   # fix: fast-LOE path has its own factor table, so deep erosion must be passed as fast_fac
        kw = dict(kw, fast_fac={2031:.73,2032:.33,2033:.20,2034:.16,2035:.14,2036:.12},
                  row_fac={2032:.97,2033:.70,2034:.48,2035:.38,2036:.33})
    v = fv_of(**kw)["fv"]
    print(f"{k}: {v:,.0f} ({(v/FV-1)*100:+.0f}%)")

# ---------- market implied ----------
print("\n=== MARKET-IMPLIED (ทีละตัวแปร) ===")
ig = solve(lambda g: fv_of(g=g)["fv"], -0.05, 0.075)
iw = solve(lambda w: fv_of(wacc=w)["fv"], 0.05, 0.14)
need_ev = PRICE*SHARES/1000 - BRIDGE
need_pvtv = need_ev - B["pv_exp"]
need_ebit = need_pvtv*(WACC-G)/B["df_tv"]/((1-BASE["tax"])*(1+G)*(1-G/RONIC))
print(f"TGR implied: {ig*100 if ig is not None else None}")
print(f"WACC implied: {iw*100:.2f}%")
print(f"Terminal EBIT margin implied: {need_ebit/B['rev_n']*100:.1f}% (base {B['ebit_n']/B['rev_n']*100:.1f}%), terminal EBIT {need_ebit:.2f} vs {B['ebit_n']:.2f}")

def growth_tilt(d):
    p = copy.deepcopy(BASE); m = model(p); rows = m["rows"]
    prev = REV2026; fc = []
    for k, r in enumerate(rows):
        f = (1+d)**(k+1)
        rev = r["rev"]*f
        var = (r["cogs"] + r["reimb"] + r["cost_pipe"])*f
        ebit = rev - var - p["cocm_oth"][k] - r["sga"] - r["rd"]
        dn = p["nwc"]*(rev-prev); prev = rev
        fc.append((ebit*(1-p["tax"]) + r["da"] - r["capex"] - dn, ebit, rev, r["mile"]*f))
    pv = sum(x[0]*dd for x, dd in zip(fc, m["df"]))
    en = fc[-1][1]-fc[-1][3]
    tv = en*(1-p["tax"])*(1+G)*(1-G/RONIC)/(WACC-G)
    ev = pv + tv*m["df_tv"]
    return (ev+BRIDGE)*1000/SHARES, fc
dd = solve(lambda d: growth_tilt(d)[0], -0.2, 0.2)
base_cagr = (B['rows'][-1]['rev']/REV2026)**0.1-1
imp_rev36 = growth_tilt(dd)[1][-1][2]
print(f"Revenue CAGR FY26-36: base {base_cagr*100:.2f}% implied {((imp_rev36/REV2026)**0.1-1)*100:.2f}% (tilt {dd*100:.2f}%/yr, FY36 rev {imp_rev36:.1f} vs {B['rows'][-1]['rev']:.1f})")
def one(key, lo, hi):
    return solve(lambda x: fv_of(**{key: x})["fv"], lo, hi)
dm = one("dup_mult", 0.3, 2.0); print(f"Dupixent path multiplier implied {dm:.3f} -> 2031 global {37.0*dm:.1f}B")
pm = one("pos_mult", 0.0, 3.0); print(f"Pipeline PoS multiplier implied {pm}")
def usk(k):
    return fv_of(us_fac={y: v*k for y, v in BASE['us_fac'].items()})["fv"]
kk = solve(usk, 0.0, 2.5); print(f"US residual multiplier implied {kk} -> 2036 US residual {None if kk is None else 0.21*kk*100:.0f}% of 2031" if kk is not None else "US residual: cannot close")
def rdk(x):
    return fv_of(rd=[v*x for v in BASE['rd']])["fv"]
rk = solve(rdk, 0.5, 1.6); print(f"R&D multiplier implied {rk:.3f} -> FY27 R&D {7.6*rk:.2f}, terminal {6.0*rk:.2f}")
print(f"with year-end, price needs WACC {solve(lambda w: fv_of(wacc=w, midyear=False)['fv'], .05, .14)*100:.2f}%")

# ---------- forward value year 5 (VS2 1.4) ----------
ke = (WACC - .025*.0530)/.975
d_sh = 1 - (105.6/114.0)**(1/3)
def year5(p, dil=d_sh, buyback=2.759):
    m = model(p); w = p["wacc"]; mid = 0.5 if p["midyear"] else 0
    pv5 = sum(m["rows"][k]["fcff"]/(1+w)**(k-4-mid) for k in range(5, 10)) + m["tv"]/(1+w)**(5-mid)
    nc = BRIDGE; dist = []; intr = []; S = []
    for k in range(5):
        s = SHARES*(1-dil)**(k+1); S.append(s)
        i = nc*.0507*(1-p["tax"]); div = 3.76*s/1000
        nc = nc + m["rows"][k]["fcff"] + i - buyback - div
        dist.append(buyback+div); intr.append(i)
    eq5 = pv5 + nc
    return dict(pv5=pv5, nc5=nc, eq5=eq5, s5=S[-1], fv5=eq5*1000/S[-1], dist=dist, intr=intr, m=m)
F = year5(BASE)
roll = B["eq"]*(1+ke)**5 - sum(d*(1+ke)**(5-(k+1)+0.5) for k, d in enumerate(F["dist"]))
print("\n=== FORWARD 5Y ===")
print(f"ke {ke*100:.2f}% | net dilution {-d_sh*100:.2f}%/yr | S5 {F['s5']:.1f}M")
print(f"PV5(FCFF FY32-36 + TV) {F['pv5']:.1f} | net cash FY31 {F['nc5']:.1f} (FCFF sum {sum(B['rows'][k]['fcff'] for k in range(5)):.1f}, interest {sum(F['intr']):.1f}, buyback+div {sum(F['dist']):.1f})")
print(f"Equity5 {F['eq5']:.1f} | FV5/share {F['fv5']:,.0f}")
print(f"Expected return/yr (FV5/price)^(1/5)-1 = {((F['fv5']/PRICE)**0.2-1)*100:.2f}% (+div yield {3.76/PRICE*100:.2f}%)")
print(f"Consistency: Equity0*(1+ke)^5 - FV(dist) = {roll:.1f} vs Equity5 {F['eq5']:.1f} gap {(F['eq5']/roll-1)*100:+.1f}%")
# decomposition of gap
cash_drag = BRIDGE*((1+ke)**5-(1+.0507*.85)**5)
print(f"cash-drag estimate on opening net cash {cash_drag:.1f}")
FYE = year5(dict(copy.deepcopy(BASE), midyear=False))
print(f"year-end FV5 {FYE['fv5']:,.0f}")
for lbl, kw in [("LOE fast", dict(loe="fast")), ("LOE slow", dict(loe="slow")), ("PoS x0.5", dict(pos_mult=.5)),
                ("WACC 6.77", dict(wacc=.0677)), ("WACC 9.68", dict(wacc=.0968))]:
    p = copy.deepcopy(BASE); p.update(kw); f = year5(p)
    print(f"FV5 {lbl}: {f['fv5']:,.0f} -> {((f['fv5']/PRICE)**0.2-1)*100:.1f}%/yr")
f = year5(BASE, dil=0.015); print(f"FV5 dilution -1.5%/yr: {f['fv5']:,.0f} -> {((f['fv5']/PRICE)**0.2-1)*100:.1f}%/yr")
f = year5(BASE, buyback=4.0); print(f"FV5 buyback 4.0B/yr: {f['fv5']:,.0f}")

# ---------- extra stress tests (added after first run; base assumptions unchanged) ----------
print("\n=== EXTRA STRESS (added after first run, base unchanged) ===")
def fv_tv_scale(k):
    return (B["pv_exp"] + B["pv_tv"]*k + BRIDGE)*1000/SHARES
for lbl, v in [
    ("near-term: R&D +0.9B FY27-31 (calibrate to cons EPS ~72)", fv_of(rd=[x+0.9 for x in BASE["rd"][:5]]+BASE["rd"][5:])["fv"]),
    ("terminal NOPAT -15% (replacement gap after FY36)", fv_tv_scale(0.85)),
    ("terminal NOPAT -30%", fv_tv_scale(0.70)),
    ("no terminal replacement value (pipeline = finite-life rNPV only, R&D still paid)",
        (B["ev"] - (s_a + s_b - s_f) + BRIDGE)*1000/SHARES),
]:
    print(f"| {lbl} | {v:,.0f} | {(v/FV-1)*100:+.1f}% |")
p27 = copy.deepcopy(BASE); p27["rd"] = [x+0.9 for x in BASE["rd"][:5]]+BASE["rd"][5:]
r = model(p27)["rows"][0]
print(f"FY27 EPS if R&D +0.9: GAAP {(r['ebit']+BRIDGE*0.0507)*0.85*1000/103.0:.1f} nonGAAP ~{(r['ebit']+BRIDGE*0.0507)*0.85*1000/103.0+1.0*0.85*1000/103.0:.1f}")
print(f"rNPV finite-life named pipeline {s_f:.2f}B = {s_f/B['ev']*100:.1f}% of EV; terminal replacement value {s_a+s_b-s_f:.2f}B")

print("\n=== GRID 1: WACC x erosion depth (FV/share) ===")
DEEP = dict(us_fac={2032:.60,2033:.28,2034:.18,2035:.15,2036:.13}, row_fac={2032:.97,2033:.70,2034:.48,2035:.38,2036:.33})
SHAL = dict(us_fac={2032:.85,2033:.65,2034:.52,2035:.45,2036:.40}, row_fac={2032:1.05,2033:.90,2034:.78,2035:.68,2036:.62})
print("| WACC \\ erosion | ลึก | ฐาน | ตื้น |"); print("|---|---|---|---|")
for w in [.0750, .0822, .0900]:
    print(f"| {w*100:.2f}% | {fv_of(wacc=w, **DEEP)['fv']:,.0f} | {fv_of(wacc=w)['fv']:,.0f} | {fv_of(wacc=w, **SHAL)['fv']:,.0f} |")
print("\n=== GRID 2: LOE timing x pipeline PoS (FV/share) ===")
print("| LOE \\ PoS | x0.5 | x1.0 | x1.25 |"); print("|---|---|---|---|")
for k, lbl in [("fast", "เร็ว (US กลางปี 31)"), ("base", "ฐาน (US 32)"), ("slow", "ช้า (US 34)")]:
    print(f"| {lbl} | {fv_of(loe=k, pos_mult=.5)['fv']:,.0f} | {fv_of(loe=k)['fv']:,.0f} | {fv_of(loe=k, pos_mult=1.25)['fv']:,.0f} |")

# ---------- context numbers for the note ----------
print("\n=== CONTEXT ===")
for lbl, kw in [("deep+PoS x0.5", dict(pos_mult=.5, **DEEP)), ("shallow+PoS x1.25", dict(pos_mult=1.25, **SHAL)),
                ("LOE fast", dict(loe="fast")), ("LOE slow", dict(loe="slow"))]:
    m = fv_of(**kw); r36 = m["rows"][-1]["rev"]
    print(f"{lbl}: FY36 rev {r36:.1f} CAGR FY26-36 {((r36/REV2026)**0.1-1)*100:.1f}% terminal margin {m['ebit_n']/m['rev_n']*100:.1f}%")
for k in (0, -1):
    r = B["rows"][k]
    print(f"FY{r['y']}: Dupixent share {r['share']:.2f} | EBIT {r['ebit']:.2f} | EBIT ex-Dupixent {r['ebit']-r['share']:.2f}")
print(f"Dupixent segment PV / gross positive segments = {sum(segs[0][1:3])/sum(sum(s[1:3]) for s in segs[:4])*100:.0f}%")
print(f"price for MOS 15% = {0.85*FV:,.0f}; price for MOS 0% = {FV:,.0f}; FV needed for MOS 15% at market = {PRICE/0.85:,.0f}")
dd5 = (year5(BASE)['fv5']/PRICE)**0.2-1
print(f"FV5 price needed for S&P 9.58%/yr incl div: {year5(BASE)['fv5']/(1+0.0958-3.76/PRICE)**5:,.0f}")
def sc(q, b, mo, v, r): return .2*q + .1*b + .1*mo + .35*v + .25*r
print(f"conviction scorecard {sc(7,9,8,4,4):.2f} | valuation 5: {sc(7,9,8,5,4):.2f} | risk 5: {sc(7,9,8,4,5):.2f} | both 5: {sc(7,9,8,5,5):.2f}")

# primary source seen after first run: first $1B Sanofi milestone is at Phase 3 start (investor call 2026-10-01)
v = fv_of(milestones=[0, .85, .10, .15, .20, .20, .20, .20, .10, .10])["fv"]
print(f"\nmilestones front-loaded (same 2.1B total, $1B Ph3-start ~2028): {v:,.0f} ({(v/FV-1)*100:+.1f}%)")

print("\n=== finite-life rNPV per share ===")
for a in PIPE:
    fr = finite_rnpv(BASE, a); print(f"{a[0]}: {fr:.2f}B = {fr*1000/SHARES:,.0f}/sh ({fr/B['ev']*100:.1f}% EV)")
print(f"milestones {mp:.2f}B = {mp*1000/SHARES:,.0f}/sh ; total named {s_f:.2f}B = {s_f*1000/SHARES:,.0f}/sh ; replacement {(s_a+s_b-s_f)*1000/SHARES:,.0f}/sh")

# BIO/QLS 2011-2020 base rates by stage (Ph1 7.9%, Ph2 15.1%, Ph3 52.4%, filed 90.6%); itepekimab kept at lock-consistent 25%
BIO = {"Factor XI (cenvacibart+amrecibart)": .524, "Long-acting IL-13 (REGN20423)": .079, "Long-acting IL-4Ra": .079,
       "IL-4 / IL-4xIL-13": .079, "Itepekimab COPD": .25, "Olatorepatide (obesity)": .524, "Trevogrumab combo": .151,
       "CIDEB siRNA (MASH)": .151, "Linvoseltamab earlier lines": .524, "Cat/birch allergy (REGN1908-09)": .524,
       "POTS (baloncibart)": .151, "Odronextamab US": .85, "Other late oncology": .151}
v = fv_of(pos_override=BIO)["fv"]
print(f"\nPoS = BIO base rates by stage (no validated-target uplift): {v:,.0f} ({(v/FV-1)*100:+.1f}%)")
