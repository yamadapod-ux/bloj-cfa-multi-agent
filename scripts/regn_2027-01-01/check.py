# Independent re-computation with the locked inputs; feed each analyst's yearly FCFF table (FY2027..FY2036) + terminal-year FCFF
R, G, BRIDGE, SH, PRICE = 0.0822, 0.025, 16500.0, 105.6, 1026.73
def value(fcff, fcff11, r=R, g=G, mid=True, bridge=BRIDGE, shares=SH):
    assert len(fcff) == 10
    off = 0.5 if mid else 0.0
    pv = sum(f / (1 + r) ** (i + 1 - off) for i, f in enumerate(fcff))
    tv = fcff11 / (r - g)
    pvtv = tv / (1 + r) ** (10 - off)
    return (pv + pvtv + bridge) / shares, pv, pvtv
def year5_operating_pv(fcff, fcff11, r=R, g=G, mid=True):
    off = 0.5 if mid else 0.0
    return sum(f / (1 + r) ** (i - 4 - off) for i, f in enumerate(fcff) if i >= 5) + fcff11 / (r - g) / (1 + r) ** (5 - off)
def mos(fv, p=PRICE): return (fv - p) / fv
def blend(e, q, b): return 0.4 * e + 0.3 * q + 0.3 * b, (4 * e + 3 * q) / 7
