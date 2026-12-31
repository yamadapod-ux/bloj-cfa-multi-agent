import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # run: python <this file>
import contextlib, io
class _S(io.StringIO):
    def reconfigure(self,**k): pass
with contextlib.redirect_stdout(_S()):
    import bear_regn as B
need=(1026.73-0.4*1019.1-0.3*1093.9)/0.3
slope=(B.fv(B.expected(prod=1.0)["ev"])-B.B_MID)/(1.0-B.EM)
f=B.EM+(need-B.B_MID)/slope
chk=B.fv(B.expected(prod=f)["ev"])
print(f"need {need:.1f} factor {f:.3f} check FV {chk:.1f}")
for k in (0.77,):
    v=B.fv(B.expected(prod=k)["ev"]); bl=0.4*1019.1+0.3*1093.9+0.3*v
    print(f"factor {k}: bear {v:.1f} blended {bl:.1f} MOS {(bl-1026.73)/bl*100:.2f}%")
