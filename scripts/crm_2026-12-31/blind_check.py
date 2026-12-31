# CRM VS2 1.7: check the blind result's arithmetic and bridge it to Emma's base (2027-01-01).
# No assumption is changed. Emma inputs come from emma_dcf.BASE; blind inputs are copied from
# agent_notes/charlie/2026-12-31_CRM_blind_result.md. Run from the repo root:
#   python -X utf8 scripts/crm_2026-12-31/blind_check.py
import contextlib
import copy
import io
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import emma_dcf as em  # noqa: E402

P_LOCK, P_DEC31 = 152.95, 152.53
QUINN, BEAR, BLENDED = 151.49, 136.90, 153.77


def dcf(c):
    """Generic 10-year FCFF DCF. Money in $B."""
    rev, pv, t = c['rev0'], 0.0, 0.0
    for n, (g, m) in enumerate(zip(c['g'], c['m']), 1):
        rev *= 1 + g
        nopat = rev * m * (1 - c['tax'])
        if c['reinv'] == 'ronic':          # growth is charged at g / RONIC
            ronic = c['ronic_x'] if n <= 5 else c['ronic_t']
            fcff = nopat * (1 - g / ronic)
        elif c['reinv'] == 'capex_da':     # blind: capex 1.5% - D&A 1.4% of revenue, no working capital
            fcff = nopat - (0.015 - 0.014) * rev
        elif c['reinv'] == 'capex_da_fade':  # test only: blind years FY28-32, g / RONIC in the slowing years FY33-37
            fcff = nopat - (0.015 - 0.014) * rev if n <= 5 else nopat * (1 - g / c['ronic_t'])
        t = c['t0'] + n - 0.5
        pv += fcff * (1 + c['wacc']) ** -t
    tv = nopat * (1 + c['tgr']) * (1 - c['tgr'] / c['ronic_t']) / (c['wacc'] - c['tgr'])
    pv_tv = tv * (1 + c['wacc']) ** -t
    ev = c['stub'] + pv + pv_tv
    return (ev + c['nonop'] - c['netdebt']) / c['shares'], pv_tv / ev


def emma_cfg():
    b = copy.deepcopy(em.BASE)
    g = em.growth_path(b)
    m = [b['m0'] + (b['m5'] - b['m0']) * min(n, 5) / 5 for n in range(1, 11)]
    stub = em.run(b)['stub']
    return dict(rev0=b['rev0'], g=g, m=m, tax=b['tax'], wacc=b['wacc'], tgr=b['tgr'], t0=b['t0'],
                reinv='ronic', ronic_x=b['ronic_x'], ronic_t=b['ronic_t'], stub=stub,
                nonop=b['nonop'], netdebt=b['netdebt'], shares=b['shares'])


BLIND = dict(
    rev0=46.325,
    g=[0.10, 0.085, 0.08, 0.075, 0.07, 0.06, 0.05, 0.0425, 0.035, 0.03],
    m=[0.255, 0.265, 0.275, 0.285, 0.2925, 0.30, 0.30, 0.30, 0.30, 0.30],
    tax=0.22, wacc=0.098, tgr=0.03, t0=1 / 12,
    reinv='capex_da', ronic_x=None, ronic_t=0.15,
    stub=4.874,
    nonop=12.226 * 0.9, netdebt=39.295 - 6.624 - 0.702, shares=0.807,
)

# (label, keys copied from BLIND) - reinvestment is applied last
STEPS = [
    ('WACC 9.71% -> 9.80% (and first-period timing 1/12y)', ['wacc', 't0']),
    ('Tax 21.3% -> 22%', ['tax']),
    ('EBIT margin path (FY28 25.5% -> 30% from FY33)', ['m']),
    ('Growth path (FY28 10% instead of 8.5%)', ['g']),
    ('Q4 FY27 stub from FCF guidance ($4.87B)', ['stub']),
    ('Bridge (strategic investments x90%)', ['nonop', 'netdebt']),
    ('Reinvestment: g/RONIC -> capex minus D&A only', ['reinv']),
]


def main():
    emma = emma_cfg()
    fv_e, _ = dcf(emma)
    fv_b, tvpct_b = dcf(BLIND)
    print(f'Emma base recomputed  ${fv_e:.2f}  (submitted 168.13)')
    print(f'Blind base recomputed ${fv_b:.2f}  PV(TV)/EV {tvpct_b:.1%}  (submitted 219.9 / 49.6%)')
    print(f'Blind vs Emma {fv_b / fv_e - 1:+.1%}   pass band {0.9 * fv_e:.1f} - {1.1 * fv_e:.1f}')

    print('\nBlind sensitivity lines, recomputed')
    for label, ch, sub in [
        ('WACC 9.13%', dict(wacc=0.0913), 245.0), ('WACC 10.47%', dict(wacc=0.1047), 199.2),
        ('TGR 2.0%', dict(tgr=0.02), 212.0), ('terminal RONIC = WACC', dict(ronic_t=0.098), 203.7),
        ('flat margin 24.4%', dict(m=[0.244] * 10), 179.8),
        ('reinvest g/15% every year', dict(reinv='ronic', ronic_x=0.15), 170.0),
        ('shares 830M', dict(shares=0.830), 213.8),
        ('strategic 100%', dict(nonop=12.226), 221.4), ('strategic 0%', dict(nonop=0.0), 206.3)]:
        v = dcf({**BLIND, **ch})[0]
        print(f'  {label:28s} ${v:6.1f}  submitted {sub}')

    print('\nBridge Emma -> blind (cumulative)')
    cur, prev = dict(emma), fv_e
    for label, keys in STEPS:
        for k in keys:
            cur[k] = BLIND[k]
        if 'reinv' in keys:
            cur['ronic_x'] = BLIND['ronic_x']
        v = dcf(cur)[0]
        print(f'  {label:50s} {v - prev:+7.2f}  -> ${v:.2f}')
        prev = v

    print('\nOne change at a time (from Emma base)')
    for label, keys in STEPS:
        c = dict(emma)
        for k in keys:
            c[k] = BLIND[k]
        print(f'  {label:50s} {dcf(c)[0] - fv_e:+7.2f}')

    print('\nReinvestment rule only')
    print(f'  Emma inputs, blind reinvestment : ${dcf({**emma, "reinv": "capex_da"})[0]:.2f}')
    for rx in (0.25, 0.15):
        print(f'  blind inputs, g/RONIC {rx:.0%} then 15%: ${dcf({**BLIND, "reinv": "ronic", "ronic_x": rx})[0]:.2f}')

    print(f'  blind inputs, g/RONIC only FY33-37 : ${dcf({**BLIND, "reinv": "capex_da_fade"})[0]:.2f}')
    f37 = 84958 * 0.30 * (1 - 0.22) - (0.015 - 0.014) * 84958
    f38 = 84958 * 0.30 * (1 - 0.22) * 1.03 * (1 - 0.03 / 0.15)
    print(f'  blind terminal step FY37 {f37 / 1000:.2f}B -> FY38 {f38 / 1000:.2f}B = {f38 / f37 - 1:+.1%}')

    print('\nMOS = (FV - P) / FV')
    for label, v in [('Blended 40/30/30 (official, unchanged)', BLENDED), ('Emma base', fv_e), ('Blind base', fv_b)]:
        print(f'  {label:40s} ${v:7.2f}  @152.95 {(v - P_LOCK) / v:+.2%}   @152.53 {(v - P_DEC31) / v:+.2%}')
    sub = 0.4 * fv_b + 0.3 * QUINN + 0.3 * BEAR
    nobear = (0.4 * fv_b + 0.3 * QUINN) / 0.7
    print('\nWhat-if only (not used): blind in place of Emma')
    print(f'  Blended ${sub:.2f}  MOS {(sub - P_LOCK) / sub:+.1%}   without Bear ${nobear:.2f}  MOS {(nobear - P_LOCK) / nobear:+.1%}')

    # how thin the margin is: items that pull Emma down, applied without the items that pull it up
    lower = {k: BLIND[k] for label, keys in STEPS if label.startswith(('WACC', 'Tax', 'Bridge')) for k in keys}
    down = dcf({**emma, **lower})[0] - fv_e
    v = BLENDED + 0.4 * down
    print(f'  downward items only (WACC, tax, strategic) {down:+.2f} on Emma: Blended ${v:.2f}  MOS {(v - P_LOCK) / v:+.1%}')
    with contextlib.redirect_stdout(io.StringIO()):
        import bear_conv as bc
    w = 0.098
    v = (0.4 * bc.emma_v('mid', wacc=w) + 0.3 * bc.quinn_pw(wacc=w)
         + 0.3 * sum(x[0] * bc.value(x, 'mid', wacc=w)[1] for x in bc.B.values()))
    print(f'  blind WACC 9.80% for all three analysts : Blended ${v:.2f}  MOS {(v - P_LOCK) / v:+.1%}')


if __name__ == '__main__':
    main()
