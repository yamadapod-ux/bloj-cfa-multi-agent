import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # run: python <this file>
import contextlib, io
class _S(io.StringIO):
    def reconfigure(self,**k): pass
with contextlib.redirect_stdout(_S()):
    import emma_regn as E
P=1026.73; IT={"Itepekimab COPD":0.0}
W=[.0677,.0750,.0822,.0895,.0968]; G=[.015,.020,.025,.0275,.030]
print("WACC\\TGR", *[f"{g*100:.2f}%" for g in G])
for w in W:
    print(f"{w*100:.2f}%", *[f"{E.fv_of(wacc=w,g=g,pos_override=IT)['fv']:.0f}" for g in G])
for tag,v in (("blend",1408.4),("exBear",1483.1),("emma",1437.6),("quinn",1543.8),("bear",1234.0)):
    r=(v/P)**0.2-1; print(tag, f"price CAGR {r*100:.2f}% + div {3.76/P*100:.2f}% = {(r+3.76/P)*100:.2f}%")
print("pos value", 0.42*P, "cost", 0.42*602, "gain", 0.42*(P-602), f"{(P/602-1)*100:.2f}%", "half", 0.21*P)
