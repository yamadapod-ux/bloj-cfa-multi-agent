# Emma CRM VS2 full DCF 2026-12-20 -- calculation input for agent_notes/emma/2026-12-20_CRM.md
# All inputs + sources listed in the notes file (Inputs table). Assumptions fixed BEFORE first run.
# Run: python -I 2026-12-20_CRM_model.py
import copy

P = 157.66                      # close 2026-12-18 (Yahoo + stockanalysis)
BASE = dict(
    rev0=46.325,                # FY27 guide midpoint $B (Q3 FY27 release)
    g=[0.085, 0.08, 0.075, 0.07, 0.065],   # FY28-FY32 explicit, organic (ex unclosed M&A)
    tgr=0.035,
    m0=0.253, m5=0.28,          # economic EBIT margin = non-GAAP 34.3% - SBC 9.0% -> 28% Y5
    tax=0.213,                  # Q4 FY27 GAAP tax guide ~21.3%
    ronic_x=0.25, ronic_t=0.15,
    wacc=0.0965,                # Atlas locked
    t0=44/365,                  # 2026-12-18 -> 2027-01-31
    nonop=11.30,                # strategic inv $12.226B - 21% x TTM gain $4.413B (proxy DTL)
    netdebt=31.969,             # ex-lease (op-lease cost inside EBIT)
    shares=0.807,               # Q4 FY27 diluted share guide
    hold_margin=False,
)
BASE['stub'] = 12.215 * 0.253 * (1 - 0.213) * (1 - 0.085 / 0.25) * (44 / 92) - 0.44 * 0.796

def run(p):
    gs = list(p['g'])
    gl = gs[-1]
    gs = gs + [gl + (p['tgr'] - gl) * k / 5 for k in range(1, 6)]
    rev, rows = p['rev0'], []
    for n in range(1, 11):
        rev *= 1 + gs[n - 1]
        m = p['m0'] if p['hold_margin'] else p['m0'] + (p['m5'] - p['m0']) * min(n, 5) / 5
        nopat = rev * m * (1 - p['tax'])
        ronic = p['ronic_x'] if n <= 5 else p['ronic_t']
        reinv = gs[n - 1] / ronic * nopat
        fcff = nopat - reinv
        t = p['t0'] + n - 0.5
        rows.append(dict(n=n, g=gs[n-1], rev=rev, m=m, ebit=rev*m, nopat=nopat, reinv=reinv, fcff=fcff, t=t,
                         pv=fcff * (1 + p['wacc']) ** -t))
    nopat11 = rows[-1]['nopat'] * (1 + p['tgr'])
    fcff11 = nopat11 * (1 - p['tgr'] / p['ronic_t'])
    tv = fcff11 / (p['wacc'] - p['tgr'])
    pv_tv = tv * (1 + p['wacc']) ** -(p['t0'] + 9.5)
    pv_stub = p['stub'] * (1 + p['wacc']) ** -(p['t0'] / 2)
    pv_exp = sum(r['pv'] for r in rows[:5]); pv_fade = sum(r['pv'] for r in rows[5:])
    ev = pv_stub + pv_exp + pv_fade + pv_tv
    eq = ev + p['nonop'] - p['netdebt']
    return dict(rows=rows, tv=tv, pv_tv=pv_tv, pv_exp=pv_exp, pv_fade=pv_fade, pv_stub=pv_stub,
                ev=ev, eq=eq, fv=eq / p['shares'], tvpct=pv_tv / ev, fcff11=fcff11)

def fv_with(**kw):
    p = copy.deepcopy(BASE); p.update(kw); return run(p)['fv']

def forward5(p, r, kd=0.0475):
    t5 = p['t0'] + 5
    pv5 = sum(row['fcff'] * (1 + p['wacc']) ** -(row['t'] - t5) for row in r['rows'][5:])
    pv5 += r['tv'] * (1 + p['wacc']) ** -((p['t0'] + 9.5) - t5)
    nd = p['netdebt'] - p['stub']
    div, cumdiv = 1.76 * p['shares'], 0.0
    for row in r['rows'][:5]:
        nd -= row['fcff'] - kd * max(nd, 0) * (1 - p['tax']) - div
        cumdiv += div; div *= 1.08
    eq5 = pv5 + p['nonop'] - nd
    return dict(ev5=pv5, nd5=nd, eq5=eq5, fv5=eq5 / p['shares'], cumdiv=cumdiv)

def solve(key, lo, hi, tf=lambda v: v):
    flo = fv_with(**{key: tf(lo)}) - P
    for _ in range(100):
        mid = (lo + hi) / 2
        f = fv_with(**{key: tf(mid)}) - P
        if f * flo <= 0: hi = mid
        else: lo, flo = mid, f
    return mid

if __name__ == '__main__':
    r = run(BASE); fv = r['fv']
    print('stub', round(BASE['stub'], 3))
    print('Yr  g%   rev   m%   EBIT  NOPAT reinv FCFF  t    PV')
    for x in r['rows']:
        print(f"{x['n']:2d} {x['g']*100:5.2f} {x['rev']:6.2f} {x['m']*100:5.2f} {x['ebit']:6.2f} {x['nopat']:6.2f} {x['reinv']:5.2f} {x['fcff']:6.2f} {x['t']:5.2f} {x['pv']:6.2f}")
    for k in ['pv_stub', 'pv_exp', 'pv_fade', 'fcff11', 'tv', 'pv_tv', 'ev', 'eq', 'fv', 'tvpct']:
        print(k, round(r[k], 3))
    print('MOS (FV-P)/FV %', round((fv - P) / fv * 100, 2), '| FV/P-1 %', round((fv / P - 1) * 100, 2))
    f5 = forward5(BASE, r)
    print('FV5', {k: round(v, 3) for k, v in f5.items()})
    print('exp return/yr % (DCF only)', round(((f5['fv5'] / P) ** 0.2 - 1) * 100, 2))
    ke = (0.1038 + 0.1207) / 2
    divfv = sum(1.76 * 0.807 * 1.08 ** i * (1 + ke) ** (4 - i) for i in range(5))
    print('consistency eq0*(1+Ke)^5 - FV(div)', round(r['eq'] * (1 + ke) ** 5 - divfv, 2), 'vs eq5', round(f5['eq5'], 2))
    nopat0 = BASE['rev0'] * BASE['m0'] * (1 - BASE['tax'])
    print('NOPAT0', round(nopat0, 3), 'No-growth floor/sh', round((nopat0 / BASE['wacc'] + BASE['nonop'] - BASE['netdebt']) / BASE['shares'], 2))
    sens = [
        ('WACC Blume 9.00%', dict(wacc=0.0900)), ('WACC bottom-up 10.29%', dict(wacc=0.1029)),
        ('WACC -50bp 9.15%', dict(wacc=0.0915)), ('WACC +50bp 10.15%', dict(wacc=0.1015)),
        ('WACC +47bp Rf stress 10.12%', dict(wacc=0.1012)),
        ('TGR 3.0%', dict(tgr=0.03)), ('TGR 4.0% (12-09 value)', dict(tgr=0.04)),
        ('Margin hold 25.3%', dict(hold_margin=True)), ('Margin to 30%', dict(m5=0.30)), ('Margin to 26.5%', dict(m5=0.265)),
        ('Growth low 7/6.5/6/5.5/5', dict(g=[0.07, 0.065, 0.06, 0.055, 0.05])),
        ('Growth consensus-ish 9.1/9/8.5/8/7.5', dict(g=[0.091, 0.09, 0.085, 0.08, 0.075])),
        ('Growth North Star 10.8x3/9/8', dict(g=[0.108, 0.108, 0.108, 0.09, 0.08])),
        ('RONIC_T = WACC', dict(ronic_t=0.0965)), ('RONIC_T 20%', dict(ronic_t=0.20)),
        ('RONIC_X 15%', dict(ronic_x=0.15)), ('RONIC_X 40%', dict(ronic_x=0.40)),
        ('Tax 23.0% (FY27 GAAP guide)', dict(tax=0.23)),
        ('Nonop: no tax haircut 12.226', dict(nonop=12.226)),
        ('Nonop: Anthropic marked to ANT mkt (after DLOM+tax) 17.0', dict(nonop=17.0)),
        ('Nonop: none', dict(nonop=0.0)),
        ('Net debt incl lease (10-Q 2.408) 34.377', dict(netdebt=34.377)),
        ('Net debt + Braze cash 5.66', dict(netdebt=31.969 + 5.66)),
        ('Shares 796 basic', dict(shares=0.796)), ('Shares 830 FY27 wtd guide', dict(shares=0.830)),
    ]
    print('--- sensitivity')
    for k, v in sens:
        x = fv_with(**v); print(f"{k:58s} {x:7.2f} {(x/fv-1)*100:6.1f}%")
    print('--- market implied (FV = P)')
    print('TGR', round(solve('tgr', -0.03, 0.08) * 100, 2))
    print('WACC', round(solve('wacc', 0.06, 0.20) * 100, 2))
    print('m5', round(solve('m5', 0.05, 0.45) * 100, 2))
    print('g shift (pp)', round(solve('g', -0.15, 0.20, lambda s: [x + s for x in BASE['g']]) * 100, 2))
    print('ronic_t', round(solve('ronic_t', 0.04, 0.60) * 100, 2))
