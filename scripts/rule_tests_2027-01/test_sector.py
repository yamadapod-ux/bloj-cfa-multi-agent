# How much calmer is a book with at most N stocks per sector?  python -I test_sector.py px.json
import json,sys,numpy as np
sys.stdout.reconfigure(encoding='utf-8'); D=json.load(open(sys.argv[1])); rng=np.random.default_rng(7)
G=dict(software='ADBE NOW INTU CRM ADSK WDAY SNPS CDNS PANW FTNT ORCL MSFT',semis='NVDA AVGO AMD QCOM TXN ADI MU AMAT LRCX KLAC',comm='GOOGL META NFLX DIS CMCSA T VZ TMUS',cons='AMZN HD LOW MCD SBUX NKE TJX BKNG EXPE DECK LVS MAR',staples='WMT COST PG KO PEP PM MO CL KMB GIS',health='JNJ PFE MRK LLY ABBV BMY AMGN GILD REGN VRTX BIIB MDT ABT UNH CVS CI HUM CNC',fin='JPM BAC WFC C GS MS BLK SCHW AXP COF SYF ALLY SLM V MA PGR ALL',ind='CAT DE HON GE MMM BA LMT RTX UPS FDX UNP CSX EMR ETN',energy='XOM CVX COP SLB EOG',util='NEE DUK SO D EXC'); G={k:v.split() for k,v in G.items()}
N=[t for v in G.values() for t in v]; S=[k for k,v in G.items() for _ in v]; days=[a for a,_ in D['ADBE']]; M=np.full((len(N),len(days)),np.nan); ix={d:i for i,d in enumerate(days)}
for r,t in enumerate(N):
    for d,p in D[t]:
        if d in ix: M[r,ix[d]]=p
ok=~np.isnan(M).any(1); M=M[ok]; S=np.array(S)[ok]; R=M[:,5::5]/M[:,:-5:5][:,:M[:,5::5].shape[1]]-1; K=np.corrcoef(R); same=S[:,None]==S[None,:]; off=~np.eye(len(S),dtype=bool)
sw=S=='software'; print('weekly correlation: within software %.2f · within any group %.2f · across groups %.2f'%(K[np.ix_(sw,sw)][off[np.ix_(sw,sw)]].mean(),K[same&off].mean(),K[~same].mean()))
st=range(0,M.shape[1]-252,21); out={}
def pick(kind):
    if kind=='5 software + 5 others': a=rng.choice(np.nonzero(sw)[0],5,False); b=rng.choice(np.nonzero(~sw)[0],5,False); return np.r_[a,b]
    cap=int(kind[4]) if kind!='no limit' else 99; c={};o=[]
    for i in rng.permutation(len(S)):
        if c.get(S[i],0)<cap: o.append(i); c[S[i]]=c.get(S[i],0)+1
        if len(o)==10: return np.array(o)
for kind in ('5 software + 5 others','no limit','max 3 per group','max 2 per group','max 1 per group'):
    r=[];dd=[]
    for s in st:
        for _ in range(40):
            i=pick(kind); w=(M[i,s:s+253]/M[i,s][:,None]).mean(0); r.append(w[-1]-1); dd.append((w/np.maximum.accumulate(w)).min()-1)
    r=np.array(r);dd=np.array(dd); print(f'{kind:22s} mean {r.mean():6.1%} · worst 5% {np.percentile(r,5):6.1%} · losing years {(r<0).mean():5.1%} · typical fall from peak {np.median(dd):6.1%} · bad fall {np.percentile(dd,5):6.1%}')
