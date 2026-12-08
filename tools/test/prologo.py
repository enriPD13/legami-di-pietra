import asyncio
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../build/test.html')));await pg.wait_for_timeout(700)
  print(await pg.evaluate("__ev(\"JSON.stringify([STAGES.find(s=>s.id==='1-1').n,STORY['1-7'].choice.opts.length,STAGES.find(s=>s.id==='2-1').gim])\")"))
  await pg.evaluate("__start(__idx('1-1'))");await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/p1.png')
  for i in range(6): await pg.mouse.click(195,700);await pg.wait_for_timeout(250)
  # boss 1-7 win -> post -> choice
  await pg.evaluate("__ev(\"S.seen={};0\")")
  await pg.evaluate("__start(__idx('1-7'))");await pg.wait_for_timeout(800)
  for i in range(6): await pg.mouse.click(195,700);await pg.wait_for_timeout(250)
  await pg.evaluate("void __finish(true)");await pg.wait_for_timeout(1200)
  for i in range(3): await pg.mouse.click(195,700);await pg.wait_for_timeout(300)
  await pg.screenshot(path='/tmp/p2.png')
  await pg.click('.chopt[data-i="0"]');await pg.wait_for_timeout(500)
  await pg.mouse.click(195,700);await pg.wait_for_timeout(1500)
  print(await pg.evaluate("__ev('JSON.stringify(S.sto)')"))
  # chapter 2 conditional line
  await pg.evaluate("__ev(\"S.seen={};0\")");await pg.evaluate("__start(__idx('2-1'))");await pg.wait_for_timeout(900)
  print(await pg.evaluate("document.querySelector('#dlg .tx p').textContent"))
  for i in range(5): await pg.mouse.click(195,700);await pg.wait_for_timeout(250)
  await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/p3.png')
  await pg.evaluate("__ev(\"S.stars['1-7']=3;S.stars['2-7']=3;0\")");await pg.evaluate("__show('lobby')");await pg.wait_for_timeout(400)
  await pg.evaluate("document.querySelector('[data-side=trama]').click()");await pg.wait_for_timeout(300)
  await pg.evaluate("document.querySelector('.tram summary').click()");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/p4.png')
  await pg.evaluate("closeModal()");await pg.evaluate("openHeroCard('brace')");await pg.wait_for_timeout(400)
  await pg.evaluate("document.querySelector('.ricordi').scrollIntoView()");await pg.wait_for_timeout(200);await pg.screenshot(path='/tmp/p5.png')
  print(e);await b.close()
asyncio.run(m())
