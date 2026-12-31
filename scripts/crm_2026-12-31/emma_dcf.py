# Emma CRM VS2 DCF, 2026-12-31
# Locked inputs: agent_notes/atlas/2026-12-31_CRM.md (price, WACC, TGR, cash-flow basis, bridge, shares, peers).
# Judgment calls (growth, margin, tax, RONIC, fade shape, FV5 mechanics) = Emma; carried over from
# agent_notes/emma/2026-12-20_CRM_model.py (only locked values, price and timing changed).
# Run: python -I emma_dcf.py     All money in $B, per share in $.
import copy

P = 152.95                      # close 2026-12-30 (3 sources)
SPX_ER = 0.0506 + 0.0462        # 10Y + Damodaran implied ERP (2026-12-01)

# cross-check data (Atlas data package, stockanalysis TTM Oct-2026)
TTM = dict(rev=45.309, fcf=14.443, sbc=3.836, ebitda=13.094, int_exp=1.404, tax_eff=0.2384,
           d_ur=1.129, netdebt_inc_lease=34.937)

BASE = dict(
    rev0=46.325,                         # FY27 guide midpoint
    g=[0.085, 0.080, 0.075, 0.070, 0.065],   # FY28-FY32, organic (Braze excluded)
    n_fade=5,                            # linear fade FY33-FY37 to TGR
    tgr=0.030,                           # locked
    m0=0.253, m5=0.280,                  # non-GAAP op margin - SBC: FY27 guide 34.3-9.0, +2.7pp by FY32
    tax=0.213,                           # Q4 FY27 GAAP tax guide
    ronic_x=0.25, ronic_t=0.15,          # explicit / fade + terminal
    wacc=0.0971, ke=0.1144,              # locked
    t0=31 / 365,                         # 2026-12-31 to 2027-01-31 (FY27 year end)
    stub_rev=12.215,                     # Q4 FY27 revenue guide midpoint
    q4_div=0.44 * 0.796,                 # one quarterly dividend
    nonop=11.29,                         # locked
    netdebt=31.969,                      # locked (ex lease)
    shares=0.807,                        # locked (diluted)
    kd_book=0.0475,                      # book cost of debt (467*4/39,295)
    dps=1.76, dps_g=0.08,                # dividend per share and growth
    net_share_chg=-0.014,                # diluted shares FY23 997 -> FY26 956 (pre-ASR trend)
    basis='nopat',                       # 'nopat' (locked) | 'reported'
    rep_margin=None,                     # margin on revenue when basis='reported'
    add_float=False,                     # add deferred-revenue float to NOPAT FCFF (cross-check only)
    no_reinv=False,                      # drop g/RONIC reinvestment (reconciliation step only)
    ronic_glide=False,                   # alternative: RONIC glides 25->15 across the fade years
)

# reported-FCF cross-check margins (no g/RONIC: capex and working capital already netted, M&A excluded)
REP_LEVERED = (TTM['fcf'] - TTM['sbc']) / TTM['rev']                                   # FCF - SBC
REP_UNLEVERED = (TTM['fcf'] - TTM['sbc'] + TTM['int_exp'] * (1 - TTM['tax_eff'])) / TTM['rev']


def growth_path(p):
    g = list(p['g'])
    last = g[-1]
    return g + [last + (p['tgr'] - last) * k / p['n_fade'] for k in range(1, p['n_fade'] + 1)]


def run(p):
    gs = growth_path(p)
    n_exp = len(p['g'])
    N = len(gs)
    rev, rows = p['rev0'], []
    for n in range(1, N + 1):
        g = gs[n - 1]
        rev *= 1 + g
        m = p['m0'] + (p['m5'] - p['m0']) * min(n, n_exp) / n_exp
        nopat = rev * m * (1 - p['tax'])
        if n <= n_exp:
            ronic = p['ronic_x']
        elif p['ronic_glide']:
            ronic = p['ronic_x'] + (p['ronic_t'] - p['ronic_x']) * (n - n_exp) / p['n_fade']
        else:
            ronic = p['ronic_t']
        if p['basis'] == 'reported':
            reinv, fcff = 0.0, rev * p['rep_margin']
        else:
            reinv = 0.0 if p['no_reinv'] else g / ronic * nopat
            fcff = nopat - reinv
            if p['add_float']:
                fcff += TTM['d_ur'] * g / 0.09      # float scales with growth; TTM +1.129 at ~9% organic
        t = p['t0'] + n - 0.5
        rows.append(dict(n=n, fy=27 + n, g=g, rev=rev, m=m, ebit=rev * m, nopat=nopat, reinv=reinv,
                         fcff=fcff, t=t, pv=fcff * (1 + p['wacc']) ** -t))
    g_t = p['tgr']
    last = rows[-1]
    if p['basis'] == 'reported':
        fcff_next = last['fcff'] * (1 + g_t)
    else:
        nopat_next = last['nopat'] * (1 + g_t)
        fcff_next = nopat_next if p['no_reinv'] else nopat_next * (1 - g_t / p['ronic_t'])
        if p['add_float']:
            fcff_next += TTM['d_ur'] * g_t / 0.09 * 1.0
    tv = fcff_next / (p['wacc'] - g_t)
    pv_tv = tv * (1 + p['wacc']) ** -(p['t0'] + N - 0.5)

    # stub: Q4 FY27 FCFF (balance sheet is 31 Oct, so the whole quarter is added) less one dividend
    if p['basis'] == 'reported':
        q4 = p['stub_rev'] * p['rep_margin']
    else:
        q4n = p['stub_rev'] * p['m0'] * (1 - p['tax'])
        q4 = q4n if p['no_reinv'] else q4n * (1 - p['g'][0] / p['ronic_x'])
    stub = q4 - p['q4_div']

    pv_exp = sum(r['pv'] for r in rows[:n_exp])
    pv_fade = sum(r['pv'] for r in rows[n_exp:])
    ev = stub + pv_exp + pv_fade + pv_tv
    eq = ev + p['nonop'] - p['netdebt']
    return dict(rows=rows, stub=stub, q4=q4, fcff_next=fcff_next, tv=tv, pv_tv=pv_tv, pv_exp=pv_exp,
                pv_fade=pv_fade, ev=ev, eq=eq, fv=eq / p['shares'], tvpct=pv_tv / ev, n_exp=n_exp)


def forward5(p, r):
    """FV per share at end of FY32 from the same cash flows."""
    t5 = p['t0'] + 5
    N = len(r['rows'])
    pv5 = sum(x['fcff'] * (1 + p['wacc']) ** -(x['t'] - t5) for x in r['rows'][5:])
    pv5 += r['tv'] * (1 + p['wacc']) ** -((p['t0'] + N - 0.5) - t5)
    nd = p['netdebt'] - r['stub']
    sh = p['shares']
    dy = p['dps'] / P
    path, dist_fv, cum_div, cum_bb = [], 0.0, 0.0, 0.0
    for n, row in enumerate(r['rows'][:5], 1):
        div = p['dps'] * (1 + p['dps_g']) ** (n - 1) * sh
        new_sh = sh * (1 + p['net_share_chg'])
        price_n = P * (1 + p['ke'] - dy) ** (n - 0.5)          # buyback price path
        bb = (sh - new_sh) * price_n
        interest = p['kd_book'] * (1 - p['tax']) * max(nd, 0)
        nd = nd - (row['fcff'] - interest - div - bb)
        dist_fv += (div + bb) * (1 + p['ke']) ** (t5 - row['t'])
        cum_div += div
        cum_bb += bb
        sh = new_sh
        path.append((27 + n, row['fcff'], interest, div, bb, nd, sh))
    eq5 = pv5 + p['nonop'] - nd
    check = r['eq'] * (1 + p['ke']) ** t5 - dist_fv
    return dict(ev5=pv5, nd5=nd, sh5=sh, eq5=eq5, fv5=eq5 / sh, path=path, cum_div=cum_div,
                cum_bb=cum_bb, check_eq5=check)


def val(**kw):
    p = copy.deepcopy(BASE)
    p.update(kw)
    r = run(p)
    return p, r


def fv(**kw):
    return val(**kw)[1]['fv']


def both(**kw):
    p, r = val(**kw)
    return r['fv'], forward5(p, r)['fv5']


def solve(fn, lo, hi, target=P):
    flo = fn(lo) - target
    fhi = fn(hi) - target
    if flo * fhi > 0:
        return None
    for _ in range(100):
        mid = (lo + hi) / 2
        f = fn(mid) - target
        if f * flo <= 0:
            hi = mid
        else:
            lo, flo = mid, f
    return (lo + hi) / 2


def cagr5(x):
    return (x / P) ** 0.2 - 1


if __name__ == '__main__':
    p, r = val()
    base_fv = r['fv']
    print('=== BASE (NOPAT basis, locked WACC 9.71 / TGR 3.0)')
    print('FY   g%    rev    m%    EBIT  NOPAT  reinv  FCFF    t     PV')
    for x in r['rows']:
        print(f"{x['fy']} {x['g']*100:5.2f} {x['rev']:6.2f} {x['m']*100:5.2f} {x['ebit']:6.2f} {x['nopat']:6.2f} "
              f"{x['reinv']:6.2f} {x['fcff']:6.2f} {x['t']:5.2f} {x['pv']:6.2f}")
    for k in ['q4', 'stub', 'pv_exp', 'pv_fade', 'fcff_next', 'tv', 'pv_tv', 'ev', 'eq', 'fv', 'tvpct']:
        print(f"{k:10s} {r[k]:9.3f}")
    mos = (base_fv - P) / base_fv
    print(f"MOS (FV-P)/FV {mos*100:6.2f}%   FV/P-1 {(base_fv/P-1)*100:6.2f}%   price for MOS 15% {base_fv*0.85:6.2f}")
    print(f"MOS at intraday 150.70: {(base_fv-150.70)/base_fv*100:6.2f}%")

    f5 = forward5(p, r)
    print('=== FV5 (end FY32)')
    print('FY  FCFF  int_at  div  buyback  netdebt  shares')
    for fy, fc, it, dv, bb, nd, sh in f5['path']:
        print(f"{fy} {fc:6.2f} {it:5.2f} {dv:5.2f} {bb:5.2f} {nd:7.2f} {sh*1000:6.1f}")
    for k in ['ev5', 'nd5', 'sh5', 'eq5', 'fv5', 'cum_div', 'cum_bb', 'check_eq5']:
        print(f"{k:10s} {f5[k]:9.3f}")
    print(f"consistency gap eq5 vs eq0*(1+Ke)^t - distributions: {(f5['eq5']/f5['check_eq5']-1)*100:6.2f}%")
    dy = p['dps'] / P
    print(f"exp return/yr (price only) {cagr5(f5['fv5'])*100:5.2f}%  + dividend yield {dy*100:4.2f}% = "
          f"{(cagr5(f5['fv5'])+dy)*100:5.2f}%   S&P500 expected {SPX_ER*100:5.2f}%")
    p_flat, r_flat = val(net_share_chg=0.0)
    f5_flat = forward5(p_flat, r_flat)
    print(f"FV5 flat share count: {f5_flat['fv5']:.2f} (ret {cagr5(f5_flat['fv5'])*100:.2f}%)")

    nopat0 = BASE['rev0'] * BASE['m0'] * (1 - BASE['tax'])
    floor = (nopat0 / BASE['wacc'] + BASE['nonop'] - BASE['netdebt']) / BASE['shares']
    print(f"no-growth floor: NOPAT0 {nopat0:.3f} -> {floor:.2f}/sh")
    nopat28 = r['rows'][0]['nopat']
    core_int = (0.467 * 4) * (1 - BASE['tax'])
    core_eps = (nopat28 - core_int) / BASE['shares']
    print(f"core NTM EPS (FY28 NOPAT - debt interest after tax) {core_eps:.2f} -> core P/E {P/core_eps:.1f}x")
    print(f"NTM EV/EBIT (FY28 EBIT, EV ex lease, strategic inv netted) "
          f"{(P*0.807 + BASE['netdebt'] - BASE['nonop'])/r['rows'][0]['ebit']:.2f}x")

    print(f"=== reported cross-check margins: levered FCF-SBC {REP_LEVERED*100:.2f}%  "
          f"unlevered (+after-tax interest) {REP_UNLEVERED*100:.2f}%")
    sens = [
        ('1a CF basis: reported FCF-SBC + after-tax interest', dict(basis='reported', rep_margin=REP_UNLEVERED)),
        ('1b CF basis: reported FCF-SBC (no interest add-back)', dict(basis='reported', rep_margin=REP_LEVERED)),
        ('1c NOPAT + deferred-revenue float', dict(add_float=True)),
        ('2a WACC 9.03 (Blume)', dict(wacc=0.0903, ke=0.1052)),
        ('2b WACC 10.40 (bottom-up)', dict(wacc=0.1040, ke=0.1236)),
        ('2c WACC 8.64 (external median)', dict(wacc=0.0864)),
        ('2d WACC 9.80 (intraday Rf 5.18)', dict(wacc=0.0980, ke=0.1156)),
        ('3a TGR 2.0', dict(tgr=0.020)),
        ('3b TGR 2.5', dict(tgr=0.025)),
        ('4a terminal RONIC = WACC 9.71 (fade+TV)', dict(ronic_t=0.0971)),
        ('4b terminal RONIC 12', dict(ronic_t=0.12)),
        ('4c terminal RONIC 20', dict(ronic_t=0.20)),
        ('4d explicit RONIC 15', dict(ronic_x=0.15)),
        ('4f RONIC glides 25->15 in fade (no step at FY33)', dict(ronic_glide=True)),
        ('4e explicit RONIC 40', dict(ronic_x=0.40)),
        ('5a margin flat 25.3', dict(m5=0.253)),
        ('5b margin to 30', dict(m5=0.300)),
        ('5c margin to 32', dict(m5=0.320)),
        ('5d no amortisation add-back (20.9 -> 23.6)', dict(m0=0.209, m5=0.236)),
        ('6a growth low 7/6.5/6/5.5/5', dict(g=[0.07, 0.065, 0.06, 0.055, 0.05])),
        ('6b growth 6/5/4.5/4/3.5 (AI seat erosion)', dict(g=[0.06, 0.05, 0.045, 0.04, 0.035])),
        ('6c growth high 9.1/9/8.5/8/7.5', dict(g=[0.091, 0.09, 0.085, 0.08, 0.075])),
        ('6d growth 10.8/10.8/10.8/9/8 (FY30 63B)', dict(g=[0.108, 0.108, 0.108, 0.09, 0.08])),
        ('7  tax 23.0 (FY27 full-year guide)', dict(tax=0.23)),
        ('8a strategic investments excluded', dict(nonop=0.0)),
        ('8b strategic investments, no tax haircut 12.226', dict(nonop=12.226)),
        ('9  Braze cash 5.66 deducted, no revenue', dict(netdebt=31.969 + 5.66)),
        ('10a shares 797', dict(shares=0.797)),
        ('10b shares 830', dict(shares=0.830)),
        ('11 net debt incl lease 34.377', dict(netdebt=34.377)),
        ('12 stub only 31 days of Q4, no dividend', dict(stub_rev=12.215 * 31 / 92, q4_div=0.0)),
    ]
    print('=== SENSITIVITY (one at a time)')
    base5 = f5['fv5']
    for k, v in sens:
        a, b = both(**v)
        print(f"{k:54s} FV {a:7.2f} {(a/base_fv-1)*100:7.1f}%  MOS {(a-P)/a*100:7.1f}%  FV5 {b:7.2f}  "
              f"ret {cagr5(b)*100:6.2f}%")

    print('=== 3x3 WACC x TGR')
    for w in [0.0903, 0.0971, 0.1040]:
        print(w, [round(fv(wacc=w, tgr=t), 1) for t in [0.02, 0.025, 0.03]])
    print('=== growth shift x terminal margin')
    for s in [-0.02, 0.0, 0.02]:
        print(s, [round(fv(g=[x + s for x in BASE['g']], m5=m), 1) for m in [0.253, 0.28, 0.30]])

    print('=== REVERSE DCF (value that makes FV = 152.95)')
    sol = {
        'WACC': solve(lambda v: fv(wacc=v), 0.06, 0.20),
        'TGR': solve(lambda v: fv(tgr=v), -0.02, 0.06),
        'terminal margin m5': solve(lambda v: fv(m5=v), 0.10, 0.60),
        'growth shift (all explicit yrs)': solve(lambda s: fv(g=[x + s for x in BASE['g']]), -0.08, 0.15),
        'terminal RONIC': solve(lambda v: fv(ronic_t=v), 0.05, 5.0),
        'explicit RONIC': solve(lambda v: fv(ronic_x=v), 0.08, 5.0),
    }
    for k, v in sol.items():
        print(f"  {k:34s} {'n/a (no solution in range)' if v is None else round(v*100, 2)}")
    s = solve(lambda s: fv(basis='reported', rep_margin=REP_UNLEVERED, g=[x + s for x in BASE['g']]), -0.20, 0.15)
    print('  reported basis: growth shift that gives price', None if s is None else round(s * 100, 2))
    fl = solve(lambda v: fv(basis='reported', rep_margin=v), 0.02, 0.60)
    print('  reported basis: FCF margin that gives price (growth unchanged)', None if fl is None else round(fl * 100, 2))

    print('=== RECONCILIATION NOPAT -> reported (unlevered), step by step')
    a = base_fv
    b = fv(no_reinv=True)
    c = fv(basis='reported', rep_margin=REP_UNLEVERED)
    print(f"  NOPAT base {a:.2f}")
    print(f"  drop g/RONIC reinvestment (+{b-a:.2f}) -> {b:.2f}")
    print(f"  swap NOPAT margin for reported cash margin ({c-b:+.2f}) -> {c:.2f}")
    d = fv(add_float=True)
    print(f"  of which deferred-revenue float alone on the NOPAT base: {d-a:+.2f}")

    print('=== GROWTH-ADJUSTED MULTIPLES (multiple / TTM revenue growth %)')
    peers = {'CRM': (10.0, 3.46, 12.4), 'NOW': (17.69, 5.54, 21.8), 'WDAY': (13.29, 3.90, 13.0),
             'SAP': (24.37, 5.35, 7.9), 'ADBE': (7.15, 2.97, 12.1)}
    pe_g = {k: v[0] / v[2] for k, v in peers.items()}
    evs_g = {k: v[1] / v[2] for k, v in peers.items()}
    for name, d in [('FwdPE/g', pe_g), ('EV/Sales/g', evs_g)]:
        others = sorted(d[k] for k in d if k != 'CRM')
        med = (others[1] + others[2]) / 2
        print(f"  {name:11s} " + ' '.join(f"{k} {v:.3f}" for k, v in d.items()) +
              f" | median {med:.3f} | CRM vs median {(d['CRM']/med-1)*100:+.0f}%")

    print('=== BRIDGE from 2026-12-20 model value to today (cumulative)')
    steps = [('12-20 parameters', dict(wacc=0.0965, tgr=0.035, nonop=11.30, t0=44 / 365,
                                       stub_rev=12.215 * 44 / 92)),
             ('TGR 3.5 -> 3.0 (locked)', dict(tgr=0.030)),
             ('WACC 9.65 -> 9.71 (locked)', dict(wacc=0.0971)),
             ('strategic inv 11.30 -> 11.29 (locked)', dict(nonop=11.29)),
             ('valuation date 18 Dec -> 31 Dec', dict(t0=31 / 365)),
             ('stub: full Q4 FCFF (balance sheet 31 Oct)', dict(stub_rev=12.215))]
    acc = {}
    for k, v in steps:
        acc.update(v)
        print(f"  {k:45s} {fv(**acc):7.2f}")

    print('=== BLENDED thresholds (40/30/30), Emma DCF =', round(base_fv, 2))
    for label, target in [('blended MOS = 0', P), ('blended MOS = 15%', P / 0.85)]:
        need = (target - 0.4 * base_fv) / 0.3 / 2
        print(f"  {label:18s}: average of Quinn and Bear FV = {need:.2f}")
    print('  price at which Emma MOS = 15%:', round(base_fv * 0.85, 2), '| stop 144.80 is',
          round((144.80 / P - 1) * 100, 1), '% from price')

    print('=== PEER MULTIPLES (Atlas locked peers) implied price')
    nd_l = TTM['netdebt_inc_lease']
    eps_fwd = 150.70 / 9.86
    fwd_pe_med, evebitda_med, evs_med, pfcf_med = 15.49, 20.52, 4.63, 15.57
    def eq_from_ev(ev):
        return (ev - nd_l + 11.29) / 0.807
    rows = [
        ('Fwd P/E median 15.49', fwd_pe_med * eps_fwd),
        ('EV/EBITDA median 20.52', eq_from_ev(evebitda_med * TTM['ebitda'])),
        ('EV/Sales median 4.63', eq_from_ev(evs_med * TTM['rev'])),
        ('P/FCF median 15.57', (pfcf_med * TTM['fcf'] + 11.29) / 0.807),
        ('ADBE Fwd P/E 7.15', 7.15 * eps_fwd),
        ('ADBE EV/EBITDA 7.76', eq_from_ev(7.76 * TTM['ebitda'])),
        ('ADBE EV/Sales 2.97', eq_from_ev(2.97 * TTM['rev'])),
        ('ADBE P/FCF 7.41', (7.41 * TTM['fcf'] + 11.29) / 0.807),
    ]
    print('  CRM forward EPS implied by Atlas fwd P/E:', round(eps_fwd, 2))
    for k, v in rows:
        print(f"  {k:28s} {v:7.2f}  vs DCF {(v/base_fv-1)*100:+6.1f}%  vs price {(v/P-1)*100:+6.1f}%")
    print('  Rule of 40: reported', round((0.124 + TTM['fcf'] / TTM['rev']) * 100, 1),
          ' SBC-adjusted', round((0.124 + REP_LEVERED) * 100, 1))
    print('  net debt/EBITDA incl lease', round(nd_l / TTM['ebitda'], 2), ' ex lease', round(31.969 / TTM['ebitda'], 2))
    print('  implied EV/NOPAT(FY27)', round((P * 0.807 + 31.969 - 11.29) / nopat0, 2))
