from verify import emma, quinn_one, quinn_pw, SC, P0, ND, REV27
T0 = 31/365
B = {"Bull":(0.15,[10,10.5,10.5,10,9.5,8.2,6.9,5.6,4.3,3],[26.2,27.5,28.2,29,29.5],30,18),
     "Base":(0.45,[8,7.5,7,6.5,6,5.4,4.8,4.2,3.6,3],[25.7,26.1,26.5,26.8,27.1],20,12),
     "Bear":(0.30,[7,5.5,4.5,4,3.5,3.4,3.3,3.2,3.1,3],[25,24.5,24,24,24],15,9.71),
     "Extreme":(0.10,[4,0,-3,-3,-2,-1,0,1,2,3],[24,22,20,19,19],9.71,9.71)}

def flows(spec, tax):
    p,g,m,re_,rt = spec
    rev=REV27; out=[]
    for i in range(10):
        rev*=1+g[i]/100
        nopat=rev*m[min(i,4)]/100*(1-tax)
        r = re_/100 if i<5 else (re_+(rt-re_)*(i-4)/5)/100
        out.append((nopat, nopat*(1-max(g[i],0)/100/r)))
    return out, g, re_/100, rt/100

def value(spec, conv, wacc=0.0971, tax=0.22):
    f, g, re_, rt = flows(spec, tax)
    stubcash = 12.215*0.253*0.78*(1-g[0]/100/re_)-0.35
    tv = f[-1][0]*1.03*(1-0.03/rt)/(wacc-0.03)
    if conv=="mid":   times=[T0+i+0.5 for i in range(10)]; ttv=T0+9.5; stub=stubcash
    elif conv=="end_stub": times=[T0+i+1 for i in range(10)]; ttv=T0+10; stub=stubcash
    else:             times=[i+1 for i in range(10)]; ttv=10; stub=0
    ev = stub + sum(x[1]*(1+wacc)**-t for x,t in zip(f,times)) + tv*(1+wacc)**-ttv
    return ev, (ev+11.289-31.969)/0.807

def bear(conv): return sum(v[0]*value(v,conv)[1] for v in B.values())
for s,v in B.items():
    ev,fv=value(v,"mid"); print("Bear %-8s EV %.1f FV %.2f | end(no stub) %.2f | end+stub %.2f"%(s,ev,fv,value(v,"noq4")[1],value(v,"end_stub")[1]))
# Emma variants
def emma_v(conv, wacc=0.0971):
    d=emma(wacc=wacc); rows=d["rows"]; tv=d["tv"]
    if conv=="mid": return d["fv"]
    if conv=="end_stub": times=[T0+i+1 for i in range(10)]; ttv=T0+10; stub=1.255
    else: times=[i+1 for i in range(10)]; ttv=10; stub=0
    ev=stub+sum(r["fcff"]*(1+wacc)**-t for r,t in zip(rows,times))+tv*(1+wacc)**-ttv
    return (ev+11.29-31.969)/0.807
# Quinn variants
def quinn_v(conv, wacc=0.0971):
    if conv=="noq4": return quinn_pw(wacc=wacc)
    tot=0
    for s,(p,*_) in SC.items():
        d=quinn_one(s,wacc=wacc); rows=d["rows"]; tv=d["tv"]
        g28=SC[s][1][0]; re_=SC[s][5]; m=SC[s][3][0]; sbc=SC[s][4][0]
        stub=12.215*(m-sbc)/100*(1-0.23)*(1-max(g28,0)/100/re_)-0.35
        times=[T0+i+(0.5 if conv=="mid" else 1) for i in range(10)]; ttv=T0+(9.5 if conv=="mid" else 10)
        ev=stub+sum(r["fcff"]*(1+wacc)**-t for r,t in zip(rows,times))+tv*(1+wacc)**-ttv
        tot+=p*(ev+11.289-31.969)/0.807
    return tot
E0,Q0,B0 = 168.13, quinn_pw(), bear("mid")
print("as submitted: E %.2f Q %.2f B %.2f"%(E0,Q0,B0))
for name,conv in [("uniform mid+stub","mid"),("uniform end-year+stub","end_stub"),("uniform end-year no Q4","noq4")]:
    e,q,b=emma_v(conv),quinn_v(conv),bear(conv)
    bl=0.4*e+0.3*q+0.3*b; wo=(0.4*e+0.3*q)/0.7
    print("%-24s E %.2f Q %.2f B %.2f Blended %.2f MOS %.2f%% | no-Bear %.2f MOS %.2f%%"%(name,e,q,b,bl,(bl-P0)/bl*100,wo,(wo-P0)/wo*100))
bl=0.4*E0+0.3*Q0+0.3*B0; print("as submitted Blended %.2f MOS %.2f%% | no-Bear %.2f MOS %.2f%%"%(bl,(bl-P0)/bl*100,(0.4*E0+0.3*Q0)/0.7,((0.4*E0+0.3*Q0)/0.7-P0)/((0.4*E0+0.3*Q0)/0.7)*100))
