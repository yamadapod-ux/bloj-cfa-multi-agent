# Trailing stop on ~130 large US stocks, monthly entries 2016-2025.  python -I test_history.py px.json
import json,sys,numpy as np
sys.stdout.reconfigure(encoding='utf-8'); D=json.load(open(sys.argv[1])); H=int(sys.argv[2]) if len(sys.argv)>2 else 252
V=[('hold',None,None)]+[(f'{x:.0%}/{y:.0%}',x,y) for x in (.2,.3,.5) for y in (.1,.15,.2,.25,.3)]
res={v[0]:[] for v in V}; meta=[]; act=0
for t,s in D.items():
    if t[0]=='^' or not s: continue
    d=[a for a,_ in s]; p=np.array([b for _,b in s]); last=''
    for i in range(252,len(p)-H):
        if d[i][:7]==last: continue
        last=d[i][:7]; w=p[i:i+H+1]/p[i]; pk=np.maximum.accumulate(w); meta.append((d[i][:4],p[i]<=.8*p[i-252:i+1].max())); dd=w/pk
        for n,x,y in V:
            r=w[-1]
            if x is not None:
                k=np.nonzero((pk>=1+x)&(dd<=1-y))[0]
                if len(k): r=w[k[0]]*(1+.03*(H-k[0])/252)   # cash at 3% after the sale
            res[n].append(r-1)
Y=np.array([m[0] for m in meta]); C=np.array([m[1] for m in meta]); A={k:np.array(v) for k,v in res.items()}
print('entries',len(Y),'of which 20%+ below the 52-week high',C.sum(),'· horizon',H,'days')
for lab,m in (('all',np.ones(len(Y),bool)),('bought 20%+ below high',C)):
    print('\n'+lab+'  X/Y        mean   median  worst5%  losers  years better than hold')
    for n,_,_ in V:
        a=A[n][m]; yr=sum(A[n][m&(Y==y)].mean()>A['hold'][m&(Y==y)].mean() for y in np.unique(Y)); print(f'  {n:10s} {a.mean():8.1%} {np.median(a):8.1%} {np.percentile(a,5):8.1%} {(a<0).mean():7.1%}  {yr}/{len(np.unique(Y))}')
