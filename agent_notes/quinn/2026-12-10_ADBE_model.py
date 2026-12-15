"""Quinn ADBE model 2026-12-10 (VS2). All inputs from Atlas Data Package agent_notes/atlas/2026-12-10_ADBE.md.
End-of-year discounting (exact identity for FV5 check). Cash-retention basis for FV5 (primary)."""
import math, json, sys

WACC = 0.1049; TAX = 0.205; REV0 = 26642.0; NETDEBT = 145.0; SH = 388.0
PRICE = 208.10; KE = (0.1084 + 0.1113) / 2; RCASH = 0.0501 * (1 - TAX)
REV27_REPORTED = 28000.0; REV27_UNDER = 27480.0   # FY27 guide mid; ex-53rd week (Atlas B)

def run(g, om, tgr, ronic_x, ronic_t, wacc=WACC, detail=False):
    """g: list of 9 underlying growth rates FY28..FY36 (FY27 fixed = guide). om: list of 10 GAAP op margins."""
    rev = [REV27_REPORTED]; und = REV27_UNDER
    gs = [REV27_UNDER / REV0 - 1]
    for x in g:
        und = und * (1 + x); rev.append(und)
        gs.append(x)
    # FY28 growth on reported FY27 base = und/28000-1 (used only for display)
    nopat = [r * m * (1 - TAX) for r, m in zip(rev, om)]
    fc = []
    for t in range(10):
        gr = gs[t]
        reinv = max(0.0, gr) / ronic_x * nopat[t]
        fc.append(nopat[t] - reinv)
    # fade if last growth > tgr+3pp
    fade = []
    last_g = gs[-1]; n_nopat = nopat[-1]
    if last_g > tgr + 0.03:
        for k in range(1, 6):
            gk = last_g + (tgr - last_g) * k / 5
            n_nopat *= (1 + gk)
            fade.append(n_nopat * (1 - gk / ronic_t))
    base_n = n_nopat
    tv_nopat = base_n * (1 + tgr)
    tv = tv_nopat * (1 - tgr / ronic_t) / (wacc - tgr)
    flows = fc + fade
    N = len(flows)
    pv = sum(f / (1 + wacc) ** (i + 1) for i, f in enumerate(flows)) + tv / (1 + wacc) ** N
    ev = pv
    fv = (ev - NETDEBT) / SH
    tvshare = tv / (1 + wacc) ** N / ev
    # FV5 (cash retention, cash earns RCASH)
    ev5 = sum(f / (1 + wacc) ** (i + 1 - 5) for i, f in enumerate(flows) if i >= 5) + tv / (1 + wacc) ** (N - 5)
    cash5 = -NETDEBT
    for i in range(5):
        cash5 = cash5 * (1 + RCASH) + fc[i]
    eq5 = ev5 + cash5
    fv5 = eq5 / SH
    # alt B: buyback at price compounding at KE from PRICE
    ev5b = ev5; shs = SH
    for i in range(5):
        shs -= fc[i] / (PRICE * (1 + KE) ** (i + 1))
    fv5b = (ev5b - NETDEBT) / shs
    out = dict(ev=ev, fv=fv, tvshare=tvshare, fv5=fv5, fv5b=fv5b, ev5=ev5, eq5=eq5, nopat1=nopat[0], fc1=fc[0], rev10=rev[-1], nopat10=nopat[-1], tv=tv, shs5b=shs)
    if detail:
        out.update(rev=rev, nopat=nopat, fc=fc, fade=fade)
    return out

def ramp(a, b, n_ramp, total=10):
    return [a + (b - a) * min(i, n_ramp) / n_ramp for i in range(total)]

SC = {
 'Bull':   dict(p=0.15, g=[.06,.08,.09,.09,.08,.07,.06,.05,.05], om=ramp(.355,.38,4), tgr=.03, rx=.50, rt=.25),
 'Base':   dict(p=0.40, g=[.035,.04,.045,.045,.04,.04,.035,.035,.035], om=ramp(.355,.36,3), tgr=.03, rx=.40, rt=.20),
 'Bear':   dict(p=0.35, g=[.0,-.02,-.02,-.01,.0,.0,.01,.01,.015], om=ramp(.355,.30,3), tgr=.015, rx=.20, rt=.08),
 'Severe': dict(p=0.10, g=[-.04,-.06,-.06,-.05,-.04,-.03,-.02,-.01,.0], om=ramp(.355,.25,4), tgr=.0, rx=.20, rt=.05),
}

def sc_run(name, **ov):
    s = dict(SC[name]); s.update(ov)
    return run(s['g'], s['om'], s['tgr'], s['rx'], s['rt'], wacc=s.get('wacc', WACC))

if __name__ == '__main__':
    pw = 0; pw5 = 0; pw5b = 0
    print('Scenario | p | EV | FV | TV% | FV5 | FV5b')
    for k, s in SC.items():
        r = sc_run(k)
        print(k, s['p'], round(r['ev']), round(r['fv'], 2), round(r['tvshare'], 3), round(r['fv5'], 2), round(r['fv5b'], 2))
        pw += s['p'] * r['fv']; pw5 += s['p'] * r['fv5']; pw5b += s['p'] * r['fv5b']
    print('PW FV', round(pw, 2), 'MOS', round(pw / PRICE - 1, 4), 'MOS(FV-P)/FV', round((pw - PRICE) / pw, 4))
    print('PW FV5', round(pw5, 2), 'ret/yr', round((pw5 / PRICE) ** .2 - 1, 4), '| alt B', round(pw5b, 2), round((pw5b / PRICE) ** .2 - 1, 4))
    b = sc_run('Base')
    # consistency check on Base
    eq0 = b['ev'] - NETDEBT
    print('Base Equity0', round(eq0), 'x(1+Ke)^5', round(eq0 * (1 + KE) ** 5), 'Equity5', round(b['eq5']), 'ratio', round(b['eq5'] / (eq0 * (1 + KE) ** 5), 3))
    rr = run(SC['Base']['g'], SC['Base']['om'], .03, .4, .2, detail=True)
    print('Base detail rev', [round(x) for x in rr['rev']]); print('nopat', [round(x) for x in rr['nopat']]); print('fcff', [round(x) for x in rr['fc']])
    # no-growth floor
    nopat_fy26 = 9428 * (1 - TAX); print('no-growth EV FY26 NOPAT', round(nopat_fy26 / WACC), 'FV/sh', round((nopat_fy26 / WACC - NETDEBT) / SH, 2))
    n27 = 28000 * .355 * (1 - TAX); print('no-growth EV FY27 NOPAT', round(n27 / WACC), 'FV/sh', round((n27 / WACC - NETDEBT) / SH, 2))
    print('FCF-SBC 8116 / WACC FV/sh', round((8116 / WACC - NETDEBT) / SH, 2))
    # Reverse DCF 1: constant growth FY28-36 (base margin, tgr 3, rx .4, rt .2)
    def f_g(x): return run([x] * 9, SC['Base']['om'], .03, .4, .2)['fv'] - PRICE
    lo, hi = -0.15, 0.15
    for _ in range(80):
        mid = (lo + hi) / 2
        if f_g(mid) > 0: hi = mid
        else: lo = mid
    print('Reverse DCF constant growth FY28-36 =', round(mid, 4), '(Base margin 35.5->36%)')
    # Reverse DCF 2: implied long-run GAAP op margin with base growth
    def f_m(x): return run(SC['Base']['g'], [x] * 10, .03, .4, .2)['fv'] - PRICE
    lo, hi = .10, .5
    for _ in range(80):
        mid = (lo + hi) / 2
        if f_m(mid) > 0: hi = mid
        else: lo = mid
    print('Reverse DCF const margin (base growth) =', round(mid, 4))
    # Reverse 3: implied WACC (IRR) at base cash flows
    def f_w(w): return run(SC['Base']['g'], SC['Base']['om'], .03, .4, .2, wacc=w)['fv'] - PRICE
    lo, hi = .06, .30
    for _ in range(80):
        mid = (lo + hi) / 2
        if f_w(mid) > 0: lo = mid
        else: hi = mid
    print('Implied discount rate on Base CFs', round(mid, 4))
    # Reverse 4: growth needed with margin ramp to 30% (bear margin)
    def f_g2(x): return run([x] * 9, SC['Bear']['om'], .03, .4, .2)['fv'] - PRICE
    lo, hi = -0.15, 0.30
    for _ in range(80):
        mid = (lo + hi) / 2
        if f_g2(mid) > 0: hi = mid
        else: lo = mid
    print('Reverse DCF growth if margin falls to 30% =', round(mid, 4))
    # Sensitivity 1: growth shift x WACC
    ws = [.09, .0975, .1049, .1125, .12]; sh = [-.04, -.02, 0, .02, .04]
    print('SENS1 growth-shift (rows) x WACC (cols)')
    for s_ in sh:
        g = [x + s_ for x in SC['Base']['g']]
        row = [run(g, SC['Base']['om'], .03, .4, .2, wacc=w)['fv'] for w in ws]
        print(f"{s_:+.2f} avg g={sum(g)/9:.3f}", [round(v, 1) for v in row])
    # Sensitivity 2: terminal margin x TGR  (base growth)
    ms = [.28, .32, .36, .40, .44]; ts = [.015, .0225, .03, .0375, .045]
    print('SENS2 margin (rows) x TGR (cols)')
    for m_ in ms:
        row = [run(SC['Base']['g'], ramp(.355, m_, 3), t_, .4, .2)['fv'] for t_ in ts]
        print(m_, [round(v, 1) for v in row])
    # mid-year effect, and WACC 9.2 / 10.7 (external) base
    for w in (.092, .107):
        print('Base FV at WACC', w, round(run(SC['Base']['g'], SC['Base']['om'], .03, .4, .2, wacc=w)['fv'], 2))
    print('Base mid-year approx x(1+W)^0.5:', round((b['ev'] * (1 + WACC) ** .5 - NETDEBT) / SH, 2))
    # tax / SBC-neutral cross-check: non-GAAP-OM 45% (SBC add-back) FV for reference
    nx = run(SC['Base']['g'], ramp(.45, .45, 1), .03, .4, .2)
    print('Base growth w/ 45% non-GAAP margin (SBC ignored; NOT used):', round(nx['fv'], 2))
    # Market-implied gap table (single variable closing, others Base)
    def solve(fn, lo, hi, inc):
        for _ in range(80):
            mid = (lo + hi) / 2
            v = fn(mid) - PRICE
            if (v > 0) == inc: hi = mid
            else: lo = mid
        return mid
    print('gap-close TGR', round(solve(lambda x: run(SC['Base']['g'], SC['Base']['om'], x, .4, .2)['fv'], -.05, .06, True), 4))
    print('gap-close terminal RONIC', round(solve(lambda x: run(SC['Base']['g'], SC['Base']['om'], .03, .4, x)['fv'], .0501, 1.0, True), 4))
