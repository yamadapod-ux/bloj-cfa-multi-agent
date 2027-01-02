# Replays the fund's own 2026 trades under the two proposed risk rules.  python -I test_2026.py px.json
import json,sys
sys.stdout.reconfigure(encoding='utf-8'); D=json.load(open(sys.argv[1]))
# ticker, sector, industry, first buy date, cost, proceeds incl. value at the Dec 31 close, last date held
B=[('ADBE','IT','software','2026-05-09',988.10,819.72,'2026-12-15'),('NOW','IT','software','2026-05-11',178.94,229.62,'2026-12-31'),('INTU','IT','software','2026-05-16',299.39,215.41,'2026-05-21'),('GOOGL','Comm','internet','2026-05-21',388.91,339.81,'2026-09-12'),('CRM','IT','software','2026-05-29',543.00,457.59,'2027-01-01'),('RDDT','Comm','internet','2026-05-30',527.82,464.01,'2026-09-03'),('REGN','Health','biotech','2026-06-03',361.20,581.36,'2027-01-01'),('ACN','IT','services','2026-06-05',498.85,428.03,'2026-09-11'),('ADSK','IT','software','2026-06-14',476.23,559.33,'2027-01-02'),('ALLY','Fin','bank','2026-12-10',101.84,101.65,'2027-01-01')]
base=sum(b[5]-b[4] for b in B); print(f'actual stock result {base:+.2f}')
for name,ix in (('sector',1),('industry',2)):
    for cap in (1,2,3):
        kept=[];out=[]
        for b in B:
            n=sum(1 for k in kept if k[ix]==b[ix] and k[6]>=b[3]); (out if n>=cap else kept).append(b)
        r=sum(b[5]-b[4] for b in kept); print(f'max {cap} per {name}: {r:+.2f} ({r-base:+.2f}) · skipped {[(b[0],round(b[5]-b[4])) for b in out]}')
print('\nlots still held, trailing stop on closes: sell all when price <= peak x (1-Y), once gain >= X')
# lots: ticker, buy date, entry, [(date, shares sold, price)] actual, last piece valued at Dec 31 close
L=[('ADBE','2026-05-11',247.03,[('2026-12-15',4,204.93)]),('NOW','2026-05-11',89.47,[('2026-09-01',1,147.99),('2026-12-31',1,81.63)]),('GOOGL','2026-05-21',388.91,[('2026-09-12',1,339.81)]),('CRM','2026-05-29',181.0,[('2026-12-31',3,152.53)]),('RDDT','2026-05-30',175.94,[('2026-09-01',1,147.81),('2026-09-03',2,158.1)]),('REGN','2026-06-03',602.0,[('2026-08-23',.18,834.04),('2026-12-31',.42,1026.73)]),('ACN','2026-06-05',178.16,[('2026-06-22',1.4,127.98),('2026-09-11',1.4,177.76)]),('ADSK','2026-06-14',198.43,[('2026-12-02',1.2,247.66),('2026-12-31',1.2,218.45)])]
for X in (.15,.2,.25,.3,.4,.5):
    for Y in (.1,.15,.2,.25):
        tot=0;ev=[]
        for t,d0,e,S in L:
            pk=0;hit=None
            for d,p in D[t]:
                if d<=d0 or d>'2026-12-31': continue
                pk=max(pk,p)
                if pk>=e*(1+X) and p<=pk*(1-Y): hit=(d,p);break
            if hit:
                g=sum(n*(hit[1]-p) for d,n,p in S if d>hit[0])
                if g: tot+=g; ev.append((t,hit[0][5:],hit[1].__round__(2),round(g,1)))
        print(f'X {X:.0%} Y {Y:.0%}: {tot:+7.2f} {ev}')
for t,d0,e,S in L:
    v=[(p,d) for d,p in D[t] if d0<d<='2026-12-31']; print(t,'peak gain %.0f%% on %s'%((max(v)[0]/e-1)*100,max(v)[1]))
