# -*- coding: utf-8 -*-
"""Market-implied gap table + MOS on the fund formula (FV-price)/FV."""
import sys, io, contextlib
sys.stdout.reconfigure(encoding="utf-8")
src = open("scripts/adsk_2027-01-02/check.py", encoding="utf-8").read()
src = src.replace("sys.stdout.reconfigure(encoding=\"utf-8\")", "")
src = src.replace("tg_cap=0.03, mid=True, dg=0.0):", "tg_cap=0.03, mid=True, dg=0.0, tg_set=None, mult=1.0):")
src = src.replace("w += dw; tg = min(tg, tg_cap)", "w += dw; tg = min(tg, tg_cap) if tg_set is None else tg_set; nopat = [x * mult for x in nopat]")
with contextlib.redirect_stdout(io.StringIO()):
    exec(src)

def solve(f, lo, hi):
    up = f(hi) > f(lo)
    for _ in range(60):
        m = (lo + hi) / 2
        if (f(m) < PRICE) == up: lo = m
        else: hi = m
    return lo

print("WACC breakeven %.2f%%" % ((0.1044 + solve(lambda d: run(dw=d)[3], -0.04, 0.0)) * 100))
print("TGR breakeven (RONIC_T 20%%) %.2f%%" % (solve(lambda g: run(tg_set=g)[3], 0.03, 0.085) * 100))
print("NOPAT multiple breakeven %.2fx" % solve(lambda k: run(mult=k)[3], 1.0, 2.5))
print("growth shift breakeven +%.1fpp" % (solve(lambda d: run(dg=d)[3], 0.0, 0.15) * 100))
for v in [216.69, 187.61, 200.49, 161.46, 146.32, 146.04, 152.25, 156.18, 127.61, 153.93, 183.89, 138.35, 161.04, 126.03, 149.42, 140.40, 159.06, 134.70, 142.49, 183.51]:
    print("MOS %.2f -> %+.1f%%" % (v, (v - PRICE) / v * 100))
print("price for MOS 15%%: %.2f" % (146.04 * 0.85))
