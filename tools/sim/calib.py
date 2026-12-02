"""Calibra i moltiplicatori vita/attacco dei nemici per ogni livello.
Uso: python calib.py snap.json out.json idx_from idx_to [rounds]
Per ogni livello: carica lo stato del giocatore 'attento' al momento di affrontarlo,
gioca N prove col bot attento e N col bot casuale, e regola:
 - vita nemica (a) per avvicinare le mosse mediane del bot attento a T
 - attacco nemico (b) per avvicinare il danno subito alla quota obiettivo"""
import asyncio,json,sys,statistics as stt
from playwright.async_api import async_playwright
SNAP=json.load(open(sys.argv[1]))['snaps'];OUT=sys.argv[2];A=int(sys.argv[3]);B=int(sys.argv[4]);R=int(sys.argv[5]) if len(sys.argv)>5 else 3
N=12
import os
FIXA=os.environ.get('FIXA')
def target(st):
  c=int(st['id'].split('-')[0])
  base=.3 if c==1 else .4 if c==2 else .45
  if st['boss']:return .85 if c>1 else .6
  return base+.1 if st['s']==4 else base
async def m():
 res={}
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page()
  await pg.goto('file:///home/claude/repo/build/test.html');await pg.wait_for_timeout(600)
  await pg.evaluate("s=>__ev(s)",open('/home/claude/sim/sim.js').read())
  for i in [int(x) for x in sys.argv[6].split(',')] if len(sys.argv)>6 else range(A,B+1):
   sn=SNAP.get(str(i))
   if not sn:continue
   info=await pg.evaluate(f"__ev(`(()=>{{const s=STAGES[{i}];return{{id:s.id,boss:s.boss||0,s:+s.id.split('-')[1]-1,T:s.T,i:{i}}}}})()`)")
   a,bm=1.0,1.0;hist=[]
   for r in range(R):
    await pg.evaluate(f"__ev('__scale({i},{a},{bm})')")
    g=await pg.evaluate("([i,n,s])=>__trial(i,n,true,s)",[i,N,sn])
    wins=[x for x in g if x['win']];wr=len(wins)/len(g)
    mv=stt.median([x['moves'] for x in wins]) if wins else 99
    dm=stt.mean([(1-x['hp']) if x['win'] else 1.15 for x in g])
    hist.append((round(a,2),round(bm,2),wr,mv,round(dm,2)))
    tg=target(info)
    if not FIXA:
     if wins: a=max(.3,min(4,a*(info['T']/mv)**.85))
     else: a*=.75
    bm=max(.3,min(3,bm*(tg/max(.05,dm))**.8))
   await pg.evaluate(f"__ev('__scale({i},{a},{bm})')")
   g=await pg.evaluate("([i,n,s])=>__trial(i,n,true,s)",[i,N,sn]);c=await pg.evaluate("([i,n,s])=>__trial(i,n,false,s)",[i,N,sn])
   def summ(x):
    w=[y for y in x if y['win']];return{'wr':len(w)/len(x),'mv':stt.median([y['moves'] for y in w]) if w else None,'hp':round(stt.mean([y['hp'] for y in w]),2) if w else None}
   res[info['id']]={'a':round(a,3),'b':round(bm,3),'T':info['T'],'good':summ(g),'cas':summ(c),'hist':hist}
   print(info['id'],res[info['id']]['a'],res[info['id']]['b'],'T%.1f'%info['T'],'good',summ(g),'cas',summ(c),flush=True)
   json.dump(res,open(OUT,'w'))
  await b.close()
asyncio.run(m())
