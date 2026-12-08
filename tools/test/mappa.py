import asyncio
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../build/test.html')));await pg.wait_for_timeout(700)
  q="__ev('JSON.stringify([selCh,STAGES[selStage].id,document.getElementById(\"ttl\").textContent])')"
  await pg.evaluate("__ev(\"S.seen=S.seen||{};for(const k in STORY)S.seen[k+'p']=S.seen[k+'o']=1;for(let c=1;c<=5;c++)for(let j=1;j<=7;j++)S.stars[c+'-'+j]=3;delete S.stars['5-7'];0\")")
  await pg.evaluate("__show('map')");print('fresh map',await pg.evaluate(q))
  await pg.evaluate("__start(__idx('2-3'))");await pg.wait_for_timeout(500)
  await pg.evaluate("void __finish(true)");await pg.wait_for_timeout(1500)
  await pg.evaluate("__show('map')");print('after 2-3',await pg.evaluate(q))
  await pg.evaluate("__ev(\"for(let c=1;c<=11;c++)for(let j=1;j<=7;j++)S.stars[c+'-'+j]=3;0\")")
  await pg.evaluate("__start(__idx('ev-grifo'))");await pg.wait_for_timeout(500)
  await pg.evaluate("void __finish(true)");await pg.wait_for_timeout(1500)
  await pg.evaluate("__show('map')");print('after grifo',await pg.evaluate(q))
  await pg.evaluate("__ev('hellBuild();stage=null;0')");await pg.evaluate("__show('map')");print('all done',await pg.evaluate(q))
  print(e);await b.close()
asyncio.run(m())
