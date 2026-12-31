import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # run: python <this file>
import contextlib, io, copy
P=1026.73
class _S(io.StringIO):
    def reconfigure(self,**k): pass
with contextlib.redirect_stdout(_S()):
    import emma_regn as E
    import quinn_regn as Q
mos=lambda v:(v-P)/v*100
def emma(**kw):
    p=copy.deepcopy(E.BASE); p.update(kw)
    q=copy.deepcopy(p); q["midyear"]=False
    return E.fv_of(**kw)["fv"], E.model(q)["fv"], E.year5(p)["fv5"]
IT={"Itepekimab COPD":0.0}
e0=emma(); e1=emma(pos_override=IT)
def quinn(itep=True, peak=1.0, allergy=True):
    saved=copy.deepcopy(Q.ASSETS)
    if not itep: a=Q.ASSETS["itepe"]; Q.ASSETS["itepe"]=a[:5]+(0.0,)+a[6:]
    if not allergy: a=Q.ASSETS["allergy"]; Q.ASSETS["allergy"]=a[:5]+(0.0,)+a[6:]
    for n in Q.ASSETS: a=Q.ASSETS[n]; Q.ASSETS[n]=(a[0]*peak,)+a[1:]
    nw={k:v*peak for k,v in Q.NW_PEAK.items()}
    t=Q.tree(nw_peaks=nw); te=Q.tree(mid=False, nw_peaks=nw)
    Q.ASSETS.clear(); Q.ASSETS.update(saved)
    return Q.ev(t), Q.ev(te), Q.ev(t,2), Q.prob_below(t,P)*100
q0=quinn(); q1=quinn(itep=False)
BEAR=(893.16, 864.62, 1234.0)
def blend(e,q,b): return .4*e+.3*q+.3*b, (4*e+3*q)/7
def row(tag,e,q):
    for i,n in enumerate(("mid","end","fv5")):
        w,x=blend(e[i],q[i],BEAR[i])
        print(f"{tag:18} {n}: E {e[i]:8.1f} Q {q[i]:8.1f} B {BEAR[i]:7.1f} | 40/30/30 {w:7.1f} (MOS {mos(w):+.2f}%) | exBear {x:7.1f} (MOS {mos(x):+.2f}%)")
row("as submitted",e0,q0); row("itepekimab=0",e1,q1); print("Quinn P(V<P) as submitted/fixed %.1f/%.1f"%(q0[3],q1[3]))
print("--- sensitivities on top of itepekimab=0 (mid) ---")
al=emma(pos_override={**IT,"Cat/birch allergy (REGN1908-09)":0.0}); qa=quinn(itep=False,allergy=False); row("allergy asset=0",al,qa)
for k in (0.85,0.70):
    m=emma(pos_override=IT,peak_mult=k); qm=quinn(itep=False,peak=k); row(f"pipeline peak x{k}",m,qm)
