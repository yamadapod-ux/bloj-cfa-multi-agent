# Emma -- ADBE VS2 Full Pipeline Tier 2 DCF (2026-12-10, post Q4 FY26 / FY27 guide)
# Run: python -I emma_dcf.py
# Inputs: Atlas Data Package agent_notes/atlas/2026-12-10_ADBE.md + 8-K Ex 99.1 Q4 FY26
# (https://www.sec.gov/Archives/edgar/data/0000796343/000079634326000177/adbeex991q426.htm)
# Emma assumptions are flagged in comments.

PRICE = 208.10            # regular close 2026-12-09 (Yahoo + StockAnalysis)
SHARES = 388.0            # M, Q4 FY26 weighted diluted (8-K) -- Atlas locked
NET_DEBT = 145.0          # $M = 6,092 debt - 5,947 cash+STI (Atlas locked; lease in FCF)
WACC = 0.1049             # Atlas locked base (Blume 10.36% / bottom-up 10.63%)
KE = (0.1084 + 0.1113) / 2  # cost of equity (Atlas F), for VS2 1.4 consistency check
TAX = 0.205               # FY27 GAAP tax guide (Atlas locked)
TGR = 0.025               # Emma base (changed from 3.0% in 11-08 -- set before running; see notes)
RONIC_T = 0.25            # terminal RONIC (unchanged from 11-08)
REV_FY26 = 26642.0        # 8-K FY26
EXTRA_WEEK = 520.0        # 53rd week in Q1 FY27 (call transcript)
FY27_GUIDE = 28000.0      # guide midpoint $27.9-28.1B
DEF_REV_PCT = 7452.0 / REV_FY26   # total deferred revenue / revenue = 28.0%

# underlying (52-week) growth FY27..FY36; FY27 = (28,000-520)/26,642-1 = 3.14%
G27 = (FY27_GUIDE - EXTRA_WEEK) / REV_FY26 - 1
BASE_G = [G27, 0.030, 0.035, 0.035, 0.035, 0.0325, 0.030, 0.030, 0.030, 0.030]
BASE_M = [0.355] + [0.350] * 9          # FY27 GAAP op margin guide 35.5%, then 35% (GM -1pt AI inference)
CAPEX0, CAPEX_T = 0.0086, 0.012         # FY26 230/26,642 -> normalized 1.2% by FY31 (11-08 basis)
DA0, DA_T = 810.0 / REV_FY26, 0.020     # FY26 D&A ~810 (TTM Q3 766 - Q4FY25 184 + Q4FY26 228) -> 2.0%
MA = 0.020                              # tuck-in M&A % rev (11-08 basis; FY26 ~1,856 incl. Semrush)


def ramp(a, b, i, n=5):
    return b if i >= n - 1 else a + (b - a) * i / (n - 1)


def model(g=None, m=None, wacc=WACC, tgr=TGR, tax=TAX, ronic=RONIC_T, ma=MA, def_rev=False,
          shares=SHARES, bridge=NET_DEBT, fade_years=0, extra_week=EXTRA_WEEK, full=False):
    g = list(BASE_G if g is None else g)
    m = list(BASE_M if m is None else m)
    n = len(g)
    if fade_years:
        last = g[-1]
        for k in range(1, fade_years + 1):
            g.append(last + (tgr - last) * k / (fade_years + 1))
            m.append(m[-1])
    rows, pv = [], 0.0
    base = REV_FY26
    prev_rep = REV_FY26
    for i, gi in enumerate(g):
        base = base * (1 + gi)                      # 52-week underlying revenue
        rev = base + (extra_week if i == 0 else 0)  # reported (53rd week only FY27)
        ebit = rev * m[i]
        nopat = ebit * (1 - tax)
        if i < n:
            capex = rev * ramp(CAPEX0, CAPEX_T, i)
            da = rev * ramp(DA0, DA_T, i)
            acq = rev * ma
            reinv = capex - da + acq
        else:
            capex = da = acq = 0.0
            reinv = nopat * gi / ronic
        dnwc = -(rev - prev_rep) * DEF_REV_PCT if def_rev else 0.0
        fcff = nopat - reinv - dnwc
        df = (1 + wacc) ** (i + 1)
        pv += fcff / df
        rows.append(dict(yr=2027 + i, g=gi, rev=rev, m=m[i], ebit=ebit, nopat=nopat, capex=capex,
                         da=da, acq=acq, reinv=reinv, fcff=fcff, pv=fcff / df, base=base))
        prev_rep = rev
    N = len(g)
    nopat_next = rows[-1]['base'] * m[-1] * (1 - tax) * (1 + tgr)
    rr = tgr / ronic
    fcff_next = nopat_next * (1 - rr)
    tv = fcff_next / (wacc - tgr)
    pv_tv = tv / (1 + wacc) ** N
    ev = pv + pv_tv
    fv = (ev - bridge) / shares
    out = dict(ev=ev, pv_exp=pv, pv_tv=pv_tv, tv=tv, tv_share=pv_tv / ev, fv=fv, rows=rows,
               rr=rr, fcff_next=fcff_next, nopat_next=nopat_next)
    return out if full else fv


def solve(fn, lo, hi, target=PRICE, it=100):
    flo, fhi = fn(lo) - target, fn(hi) - target
    if flo * fhi > 0:
        return None
    for _ in range(it):
        mid = (lo + hi) / 2
        fm = fn(mid) - target
        if flo * fm <= 0:
            hi = mid
        else:
            lo, flo = mid, fm
    return (lo + hi) / 2


def cagr(gs):
    c = 1.0
    for x in gs:
        c *= 1 + x
    return c ** (1 / len(gs)) - 1


SCEN = {
    'Bear': dict(g=[(27900 - 520) / REV_FY26 - 1, 0.010, 0.005, 0.005, 0.010, 0.010, 0.010, 0.010, 0.010, 0.010],
                 m=[0.350, 0.340, 0.330, 0.320, 0.310] + [0.300] * 5, tgr=0.010, ronic=WACC),
    'Base': dict(),
    'Bull': dict(g=[(28100 - 520) / REV_FY26 - 1, 0.055, 0.060, 0.060, 0.055, 0.050, 0.045, 0.040, 0.035, 0.030],
                 m=[0.355, 0.360] + [0.365] * 8, tgr=0.030, ronic=0.30),
}


def main():
    b = model(full=True)
    print(f"FY27 underlying growth {G27*100:.2f}% | reported {(FY27_GUIDE/REV_FY26-1)*100:.2f}%")
    print("=== BASE FCFF TABLE ($M) ===")
    print("FY   g      Rev    EBITm  EBIT   NOPAT  Capex  D&A   M&A   Reinv  FCFF   PV")
    for r in b['rows']:
        print(f"{r['yr']} {r['g']*100:5.2f}% {r['rev']:7.0f} {r['m']*100:5.1f}% {r['ebit']:6.0f} {r['nopat']:6.0f} "
              f"{r['capex']:5.0f} {r['da']:5.0f} {r['acq']:5.0f} {r['reinv']:6.0f} {r['fcff']:6.0f} {r['pv']:6.0f}")
    r36 = b['rows'][-1]
    print(f"FY36 explicit implied RONIC = g/(reinv/NOPAT) = {r36['g']/(r36['reinv']/r36['nopat']):.2f}")
    print(f"Terminal: NOPAT37 {b['nopat_next']:.0f} reinv rate {b['rr']*100:.1f}% FCFF37 {b['fcff_next']:.0f} TV {b['tv']:.0f}")
    print(f"PV explicit {b['pv_exp']:.0f} | PV TV {b['pv_tv']:.0f} | EV {b['ev']:.0f} | PV(TV)/EV {b['tv_share']*100:.1f}%")
    fv = b['fv']
    print(f"FV/share = {b['ev']:.0f}/388 - 0.37 = ${fv:.2f} | MOS (FV/P-1) {(fv/PRICE-1)*100:.1f}% | (FV-P)/FV {(1-PRICE/fv)*100:.1f}%")
    print(f"10y revenue CAGR (reported) {((b['rows'][-1]['rev']/REV_FY26)**0.1-1)*100:.2f}%")
    print(f"Fade check: FY36 g {BASE_G[-1]*100:.1f}% vs TGR+3pp {(TGR+0.03)*100:.1f}% -> {'REQUIRED' if BASE_G[-1] > TGR+0.03 else 'not required'}")
    # no-growth floor
    nopat26 = 9681.0 * (1 - TAX)   # FY26 GAAP EBIT ex one-offs (9,428 + 253) after tax
    nopat27 = b['rows'][0]['nopat']
    for lab, n_ in [('FY26 adj NOPAT', nopat26), ('FY27E NOPAT', nopat27)]:
        print(f"No-growth floor ({lab} {n_:.0f}): EV {n_/WACC:.0f} -> ${(n_/WACC-NET_DEBT)/SHARES:.2f}")
    print(f"Implied: EV/EBITDA FY26 (10,238) {b['ev']/10238:.1f}x | P/E FY27 non-GAAP 28.10 {fv/28.10:.1f}x | GAAP FY27 21.35 {fv/21.35:.1f}x")

    print("\n=== SCENARIOS ===")
    sres = {}
    for lab, kw in SCEN.items():
        r = model(full=True, **kw)
        sres[lab] = r
        gs = kw.get('g', BASE_G)
        print(f"  {lab:5s} FV ${r['fv']:7.2f} MOS {(r['fv']/PRICE-1)*100:+6.1f}% PV(TV)/EV {r['tv_share']*100:.0f}% 10y CAGR(underlying) {cagr(gs)*100:.2f}%")

    print("\n=== CROSS-CHECK MULTIPLES ===")
    ebitda26 = 9428 + 810
    for lab, mult in [('peer median fwd P/E 13.76 x non-GAAP 28.10', 13.76 * 28.10),
                      ('peer median 13.76 x GAAP FY27 21.35', 13.76 * 21.35),
                      ('peer min fwd P/E (CRM 11.43) x non-GAAP', 11.43 * 28.10),
                      ('peer min 11.43 x GAAP 21.35', 11.43 * 21.35),
                      ('ADBE 10Y low 7.5x x non-GAAP 28.10', 7.5 * 28.10)]:
        print(f"  {lab:45s} ${mult:.2f}")
    for lab, mult in [('EV/EBITDA peer median 21.84', 21.84), ('EV/EBITDA peer min INTU 10.69', 10.69),
                      ('EV/EBITDA CRM 13.28', 13.28)]:
        print(f"  {lab:45s} ${(mult*ebitda26-NET_DEBT)/SHARES:.2f}")
    # core P/E adjusted for share count: FY27 GAAP NI = 21.35*365
    ni27 = 21.35 * 365
    print(f"  FY27 GAAP NI implied {ni27:.0f}; per current 388M sh = {ni27/388:.2f} -> x 13.76 = ${ni27/388*13.76:.2f}, x 11.43 = ${ni27/388*11.43:.2f}")

    print("\n=== JUDGMENT-CALL SENSITIVITY (vs Emma base) ===")
    cases = [
        ("WACC 9.2% valueinvesting.io (stale)", dict(wacc=0.092)),
        ("WACC 10.7% FMP (stale)", dict(wacc=0.107)),
        ("WACC Blume 10.36%", dict(wacc=0.1036)),
        ("WACC bottom-up 10.63%", dict(wacc=0.1063)),
        ("WACC 10Y +50bp (10.96%)", dict(wacc=0.1096)),
        ("Tax 22.4% (FY26 GAAP ETR)", dict(tax=0.224)),
        ("TGR 3.0% (11-08 value)", dict(tgr=0.030)),
        ("TGR 2.0%", dict(tgr=0.020)),
        ("Terminal RONIC = WACC", dict(ronic=WACC)),
        ("Terminal RONIC 40%", dict(ronic=0.40)),
        ("Deferred revenue benefit included", dict(def_rev=True)),
        ("M&A 0% rev", dict(ma=0.0)),
        ("M&A 3.3% rev", dict(ma=0.033)),
        ("Margin 33% steady", dict(m=[0.355, 0.34] + [0.33] * 8)),
        ("Margin 36.3% (FY26 ex one-offs)", dict(m=[0.355] + [0.363] * 9)),
        ("Growth = guide 3.1% flat all years", dict(g=[G27] + [0.031] * 9)),
        ("Growth Citi-like recovery 4.5-5%", dict(g=[G27, 0.045, 0.05, 0.05, 0.045, 0.04, 0.035, 0.035, 0.03, 0.03])),
        ("Explicit 5y + 5y fade", dict(g=BASE_G[:5], m=BASE_M[:5], fade_years=5)),
        ("53rd week excluded", dict(extra_week=0.0)),
        ("Shares 389.2M (cover 9-18)", dict(shares=389.2)),
        ("Lease $451M treated as debt", dict(bridge=NET_DEBT + 451)),
    ]
    for lab, kw in cases:
        v = model(**kw)
        d = v / fv - 1
        print(f"  {lab:40s} FV ${v:7.2f} d {d*100:+6.1f}% {'FLAG>15%' if abs(d) > 0.15 else ''}")

    print("\n=== GAP-CLOSING (FV = $208.10) ===")
    t = solve(lambda x: model(tgr=x), -0.10, 0.06)
    print(f"  TGR: {t*100 if t is not None else float('nan'):.2f}%")
    mm = solve(lambda x: model(m=[x] * 10), 0.10, 0.45)
    print(f"  Flat EBIT margin: {mm*100:.2f}%")
    w = solve(lambda x: model(wacc=x), 0.06, 0.30)
    print(f"  WACC: {w*100:.2f}%")
    sc = solve(lambda s: model(g=[G27] + [x * s for x in BASE_G[1:]]), -5.0, 3.0)
    gs = [G27] + [x * sc for x in BASE_G[1:]]
    print(f"  Revenue growth FY28+ scale {sc:.3f} -> FY28+ avg {sum(gs[1:])/9*100:.2f}%, 10y CAGR {cagr(gs)*100:.2f}%")
    ron = solve(lambda x: model(ronic=x), 0.03, 1.0)
    print(f"  Terminal RONIC: {ron*100 if ron else float('nan'):.2f}%")
    # combined: RONIC = WACC + TGR needed
    ct = solve(lambda x: model(ronic=WACC, tgr=x), -0.10, 0.06)
    print(f"  RONIC=WACC, TGR closing: {ct*100 if ct is not None else float('nan'):.2f}%")

    print("\n=== VS2 1.4 FORWARD VALUE YEAR 5 (base) ===")
    rows, N, tvN = b['rows'], len(b['rows']), b['tv']

    def ev_at(t):
        v = tvN / (1 + WACC) ** (N - t)
        for i in range(t, N):
            v += rows[i]['fcff'] / (1 + WACC) ** (i + 1 - t)
        return v
    kd_at = 0.05 * (1 - TAX)
    DIL = -0.043   # FY23->FY26 weighted diluted (~455.6 -> 399) -- derived, see notes
    nd, sh, cum_bb = NET_DEBT, SHARES, 0.0
    bb_list = []
    for t in range(1, 6):
        fcff = rows[t - 1]['fcff']
        interest = max(nd, 0) * kd_at
        ev_t = ev_at(t)
        v_pre = (ev_t - (nd - fcff + interest)) / sh
        bb = -DIL * sh * v_pre
        nd = nd - fcff + interest + bb
        sh = sh * (1 + DIL)
        cum_bb += bb
        bb_list.append((t, bb))
        print(f"  yr{t} EV {ev_t:7.0f} netdebt {nd:8.0f} FCFF {fcff:5.0f} bb {bb:5.0f} shares {sh:6.1f} V/sh {(ev_t-nd)/sh:7.2f}")
    eq5 = ev_at(5) - nd
    fv5 = eq5 / sh
    eq0 = b['ev'] - NET_DEBT
    fvbb = sum(x * (1 + KE) ** (5 - t) for t, x in bb_list)
    print(f"  Equity5 {eq5:.0f} FV5 ${fv5:.2f} | exp return {((fv5/PRICE)**0.2-1)*100:.2f}%/yr")
    print(f"  Consistency: Eq0*(1+Ke)^5 = {eq0*(1+KE)**5:.0f}; Eq5 + FV(bb @Ke) = {eq5+fvbb:.0f}; gap {((eq5+fvbb)/(eq0*(1+KE)**5)-1)*100:+.1f}%")
    print(f"  Consistency @WACC: Eq0*(1+WACC)^5 = {eq0*(1+WACC)**5:.0f}; Eq5 + FV(bb @WACC) = {eq5+sum(x*(1+WACC)**(5-t) for t,x in bb_list):.0f}")
    # alt: buyback 85% of FCFF at market price growing 9.58%/yr (accretive since P < V)
    nd2, sh2, p = NET_DEBT, SHARES, PRICE
    for t in range(1, 6):
        fcff = rows[t - 1]['fcff']; interest = max(nd2, 0) * kd_at
        p *= 1.0958
        bb = 0.85 * (fcff - interest)
        nd2 = nd2 - fcff + interest + bb
        sh2 -= bb / p
    fv5b = (ev_at(5) - nd2) / sh2
    print(f"  Alt (85% FCFF bb at market +9.58%/yr): shares5 {sh2:.1f} FV5 ${fv5b:.2f} exp {((fv5b/PRICE)**0.2-1)*100:.2f}%/yr")

    # scenario FV5 (simple: value-neutral buyback => per-share ~ grows at WACC-ish); compute properly
    print("\n=== SCENARIO FV5 (value-neutral buyback, same DIL) ===")
    for lab, r in sres.items():
        rw, Nn, tv_ = r['rows'], len(r['rows']), r['tv']
        w_ = SCEN[lab].get('wacc', WACC)

        def ev_at2(t):
            v = tv_ / (1 + w_) ** (Nn - t)
            for i in range(t, Nn):
                v += rw[i]['fcff'] / (1 + w_) ** (i + 1 - t)
            return v
        nd_, sh_ = NET_DEBT, SHARES
        for t in range(1, 6):
            fcff = rw[t - 1]['fcff']; interest = max(nd_, 0) * kd_at
            v_pre = (ev_at2(t) - (nd_ - fcff + interest)) / sh_
            bb = -DIL * sh_ * v_pre
            nd_ = nd_ - fcff + interest + bb
            sh_ *= (1 + DIL)
        f5 = (ev_at2(5) - nd_) / sh_
        print(f"  {lab:5s} FV0 ${r['fv']:.2f} FV5 ${f5:.2f} exp {((f5/PRICE)**0.2-1)*100:+.2f}%/yr")


if __name__ == '__main__':
    main()
