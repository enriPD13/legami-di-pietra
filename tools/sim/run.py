import asyncio,json,sys,time
from playwright.async_api import async_playwright
async def m():
 args=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
 out=sys.argv[2] if len(sys.argv)>2 else '/tmp/camp.json'
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto('file:///home/claude/repo/build/test.html');await pg.wait_for_timeout(600)
  await pg.evaluate("localStorage.clear()")
  await pg.reload();await pg.wait_for_timeout(600)
  if args.get('pre'):await pg.evaluate("s=>__ev(s)",args['pre'])
  await pg.evaluate("s=>__ev(s)",open('/home/claude/sim/sim.js').read())
  t=time.time()
  pg.on('console',lambda m:m.text.startswith('LV ') and print(m.text,flush=True))
  log=await pg.evaluate("o=>__campaign(o)",args)
  json.dump(log,open(out,'w'))
  print('time %.0fs'%(time.time()-t),'errors',e[:3])
  for r in log:
   pr=r['pre'];print(f"S{r.get('sup')} {r['id']:>5}{'B' if r['boss'] else ' '} att{r['att']:>2} farm{r['farm']:>2} win{r['win']} mv{r['mv']} hp{r['hp']} ★{r['stars']} d{r['day']} | lv{[x['lv'] for x in pr['team']]} ev{[x['ev'] for x in pr['team']]} atk{pr['atk']} hp{pr['hp']} g{pr['gold']} {[x['id'][:4] for x in pr['team']]}")
  await b.close()
asyncio.run(m())
