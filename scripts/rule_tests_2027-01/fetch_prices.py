import json,urllib.request,concurrent.futures as c,os,datetime,sys
T="""ADBE NOW INTU CRM ADSK WDAY SNPS CDNS PANW FTNT ACN IBM ORCL MSFT AAPL NVDA AVGO AMD QCOM TXN ADI MU AMAT LRCX KLAC CSCO GOOGL META NFLX DIS CMCSA T VZ TMUS AMZN HD LOW MCD SBUX NKE TJX BKNG EXPE DECK LVS MAR F GM TSLA WMT COST PG KO PEP PM MO CL KMB GIS JNJ PFE MRK LLY ABBV BMY AMGN GILD REGN VRTX BIIB MDT ABT ISRG DHR TMO UNH CVS CI HUM CNC JPM BAC WFC C GS MS BLK SCHW AXP COF SYF ALLY SLM V MA PYPL PGR ALL TRV MET CAT DE HON GE MMM BA LMT RTX UPS FDX UNP CSX EMR ETN XOM CVX COP SLB EOG NEE DUK SO D EXC LIN APD FCX NEM DOW AMT PLD SPG O RDDT ^GSPC""".split()
def g(t):
    for _ in range(3):
        try:
            u=f'https://query1.finance.yahoo.com/v8/finance/chart/{t.replace("^","%5E")}?period1=1420070400&period2=1798866000&interval=1d'
            r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=20))['chart']['result'][0]
            q=r['indicators']['quote'][0]['close']; return t,[(datetime.datetime.fromtimestamp(s,datetime.timezone.utc).strftime('%Y-%m-%d'),round(p,4)) for s,p in zip(r['timestamp'],q) if p]
        except Exception as e: err=e
    return t,None
with c.ThreadPoolExecutor(6) as x: D=dict(x.map(g,T))
json.dump(D,open(sys.argv[1],'w')); print(len(D),'missing',[k for k in D if not D[k]],'rows',len(D['ADBE']),D['ADBE'][0],D['ADBE'][-1],'NOW',D['NOW'][-1])
