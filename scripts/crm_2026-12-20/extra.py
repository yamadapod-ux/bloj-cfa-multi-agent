import math, dcf_model as m
S=m.SCEN
f={k:m.run(v)['ps'] for k,v in S.items()}
print(f)
for p in [(.30,.50,.20),(.40,.45,.15),(.25,.50,.25),(.35,.50,.15),(.5,.4,.1)]:
    v=p[0]*f['Bear']+p[1]*f['Base']+p[2]*f['Bull']; print(p,round(v,2),round((v-157.66)/v*100,1))
pw=sum(S[k]['p']*f[k] for k in S)
print('pw',pw,'dil807',pw*796/807,'MOS',(pw-157.66)/pw, pw/157.66-1)
print({k:(f[k]/157.66-1) for k in f})
pw5=sum(S[k]['p']*m.fv5(S[k])[0] for k in S); print(pw5,(pw5/157.66)**.2-1)
for k in S: print(k,m.fv5(S[k]))
print('SP500 exp ret',0.0492+0.0462)
print('sd',math.sqrt(sum(S[k]['p']*(f[k]-pw)**2 for k in S)))
cB=(0.343-0.09)*(1-0.205)
fb={k:m.run(dict(S[k],c_end=S[k]['c_end']*cB/m.C0),c0=cB)['ps'] for k in S}; print(fb, sum(S[k]['p']*fb[k] for k in S))
print(m.NONOP_NET, m.DTL, m.FCFF_SBC_TTM)
