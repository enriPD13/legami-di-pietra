import asyncio,json,sys
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page()
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto('file:///home/claude/repo/build/test.html');await pg.wait_for_timeout(600)
  await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
  await pg.evaluate("s=>__ev(s)",open('/home/claude/sim/sim.js').read())
  log=await pg.evaluate("o=>__campaign(o)",json.loads(sys.argv[1]))
  snaps=await pg.evaluate("window.__snaps")
  json.dump({'log':log,'snaps':snaps},open(sys.argv[2],'w'));print('err',e[:3],len(snaps))
  await b.close()
asyncio.run(m())
