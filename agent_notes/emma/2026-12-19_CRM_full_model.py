# Emma CRM VS2 full model 2026-12-19 (calculation input for notes file)
import copy

BASE = dict(
    rev0=46.325,            # FY27 guide midpoint $B (Q3 release)
    g=[0.09, 0.09, 0.085, 0.08, 0.075],  # FY28-FY32 explicit
    tgr=0.04,
    m0=0.253, m5=0.28,      # economic EBIT margin (non-GAAP 34.3% - SBC 9.0%) -> 28%
    tax=0.205,
    ronic_x=0.25, ronic_t=0.15,
    wacc=0.0965,
    stub=1.22,              # Q4 FY27 FCFF less Dec dividend, $B
    t0=0.12,                # Dec 18 2026 -> Jan 31 2027
    nonop=13.15,            # after-tax strategic investments $B
    netdebt=31.969,         # ex-lease (lease cost inside EBIT)
    shares=0.806,           # B diluted
    hold_margin=False,
)

def run(p, detail=False):
    g = list(p['g'])
    gl = g[-1]
    fade = [gl + (p['tgr'] - gl) * k / 5 for k in range(1, 6)]
    gs = g + fade
    rev = p['rev0']
    rows = []
    for n in range(1, 11):
        rev *= 1 + gs[n - 1]
        if p['hold_margin']:
            m = p['m0']
        else:
            m = p['m0'] + (p['m5'] - p['m0']) * min(n, 5) / 5
        ebit = rev * m
        nopat = ebit * (1 - p['tax'])
        ronic = p['ronic_x'] if n <= 5 else p['ronic_t']
        reinv = gs[n - 1] / ronic * nopat
        fcff = nopat - reinv
        t = p['t0'] + n - 0.5
        df = (1 + p['wacc']) ** -t
        rows.append(dict(n=n, g=gs[n - 1], rev=rev, m=m, ebit=ebit, nopat=nopat, reinv=reinv, fcff=fcff, t=t, pv=fcff * df))
    nopat11 = rows[-1]['nopat'] * (1 + p['tgr'])
    fcff11 = nopat11 * (1 - p['tgr'] / p['ronic_t'])
    tv = fcff11 / (p['wacc'] - p['tgr'])
    t_tv = p['t0'] + 10 - 0.5
    pv_tv = tv * (1 + p['wacc']) ** -t_tv
    pv_stub = p['stub'] * (1 + p['wacc']) ** -0.06
    pv_exp = sum(r['pv'] for r in rows[:5])
    pv_fade = sum(r['pv'] for r in rows[5:])
    ev = pv_stub + pv_exp + pv_fade + pv_tv
    eq = ev + p['nonop'] - p['netdebt']
    fv = eq / p['shares']
    out = dict(rows=rows, tv=tv, pv_tv=pv_tv, pv_exp=pv_exp, pv_fade=pv_fade, pv_stub=pv_stub, ev=ev, eq=eq, fv=fv, tvpct=pv_tv / ev, fcff11=fcff11)
    return out

def fv_with(**kw):
    p = copy.deepcopy(BASE)
    p.update(kw)
    return run(p)['fv']

def forward5(p, r):
    # Equity at t=5 (approx. end FY31 + 0.12): PV at t5 of flows Y6.. + TV
    t5 = p['t0'] + 5
    pv5 = 0
    for row in r['rows'][5:]:
        pv5 += row['fcff'] * (1 + p['wacc']) ** -(row['t'] - t5)
    pv5 += r['tv'] * (1 + p['wacc']) ** -((p['t0'] + 9.5) - t5)
    ev5 = pv5
    nd = p['netdebt'] - p['stub']
    div = 1.40
    cumdiv = 0
    for row in r['rows'][:5]:
        interest_at = 0.0494 * max(nd, 0) * (1 - p['tax'])
        nd = nd - (row['fcff'] - interest_at - div)
        cumdiv += div
        div *= 1.08
    eq5 = ev5 + p['nonop'] - nd
    return dict(ev5=ev5, nd5=nd, eq5=eq5, fv5=eq5 / p['shares'], cumdiv=cumdiv)

if __name__ == '__main__':
    r = run(BASE)
    print('Year g rev margin EBIT NOPAT reinv FCFF t PV')
    for x in r['rows']:
        print(f"{x['n']:2d} {x['g']*100:5.2f} {x['rev']:7.2f} {x['m']*100:5.2f} {x['ebit']:6.2f} {x['nopat']:6.2f} {x['reinv']:5.2f} {x['fcff']:6.2f} {x['t']:5.2f} {x['pv']:6.2f}")
    for k in ['pv_stub', 'pv_exp', 'pv_fade', 'tv', 'pv_tv', 'ev', 'eq', 'fv', 'tvpct', 'fcff11']:
        print(k, round(r[k], 3))
    P = 157.66
    fv = r['fv']
    print('MOS (FV-P)/FV', round((fv - P) / fv * 100, 2), 'FV/P-1', round((fv / P - 1) * 100, 2))
    f5 = forward5(BASE, r)
    print('FV5', {k: round(v, 3) for k, v in f5.items()})
    print('exp return/yr', round(((f5['fv5'] / P) ** 0.2 - 1) * 100, 2))
    ke = (0.1038 + 0.1207) / 2
    print('Equity0*(1+Ke)^5 - FV(divs) approx', round(r['eq'] * (1 + ke) ** 5 - f5['cumdiv'] * 1.25, 2), 'vs eq5', round(f5['eq5'], 2))
    nopat0 = BASE['rev0'] * BASE['m0'] * (1 - BASE['tax'])
    print('No-growth floor', round((nopat0 / BASE['wacc'] + BASE['nonop'] - BASE['netdebt']) / BASE['shares'], 2))
    sens = {
        'WACC -50bp': dict(wacc=0.0915), 'WACC +50bp': dict(wacc=0.1015),
        'WACC +47bp (Rf+50 stress)': dict(wacc=0.1012),
        'WACC Blume 9.00': dict(wacc=0.0900), 'WACC bottom-up 10.29': dict(wacc=0.1029),
        'TGR 3.0': dict(tgr=0.03), 'TGR 3.5': dict(tgr=0.035), 'TGR 4.5': dict(tgr=0.045),
        'Margin hold 25.3': dict(hold_margin=True), 'Margin to 30': dict(m5=0.30), 'Margin to 26.5': dict(m5=0.265),
        'Growth low 7/7/6.5/6/5.5': dict(g=[0.07, 0.07, 0.065, 0.06, 0.055]),
        'Growth high (North Star 10.8%x3, 9, 8)': dict(g=[0.108, 0.108, 0.108, 0.09, 0.08]),
        'Growth 12-09 path 10/10/9/9/8': dict(g=[0.10, 0.10, 0.09, 0.09, 0.08]),
        'RONIC_T = WACC': dict(ronic_t=0.0965), 'RONIC_T 20%': dict(ronic_t=0.20), 'RONIC_T 25%': dict(ronic_t=0.25),
        'RONIC_X 15%': dict(ronic_x=0.15), 'RONIC_X 40%': dict(ronic_x=0.40),
        'Tax 23.84%': dict(tax=0.2384),
        'No strategic inv': dict(nonop=0.0),
        'Anthropic @ 10-Q carrying (no IPO mark) 10.51': dict(nonop=10.51),
        'Anthropic @ full mkt no haircut': dict(nonop=13.15 + 1.17),
        'Net debt incl lease 34.937': dict(netdebt=34.937),
        'Shares 796 basic': dict(shares=0.796), 'Shares 823 Q3 wtd diluted': dict(shares=0.823),
    }
    print('--- sensitivity')
    for k, v in sens.items():
        x = fv_with(**v)
        print(f"{k:60s} {x:7.2f} {(x/fv-1)*100:6.1f}%")
    # market-implied: solve each var for FV = P
    def solve(key, lo, hi, transform=lambda v: v):
        for _ in range(80):
            mid = (lo + hi) / 2
            f = fv_with(**{key: transform(mid)})
            if (f - P) * (fv_with(**{key: transform(lo)}) - P) <= 0:
                hi = mid
            else:
                lo = mid
        return mid
    print('--- market implied (FV=P)')
    print('TGR', round(solve('tgr', -0.02, 0.06) * 100, 2))
    print('WACC', round(solve('wacc', 0.07, 0.16) * 100, 2))
    print('m5', round(solve('m5', 0.10, 0.40) * 100, 2))
    print('g uniform shift', round(solve('g', -0.10, 0.20, lambda s: [x + s for x in BASE['g']]) * 100, 2))
    print('ronic_t', round(solve('ronic_t', 0.05, 0.40) * 100, 2))
