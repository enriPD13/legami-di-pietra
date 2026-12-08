import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        e=[];pg.on('pageerror',lambda x:e.append(str(x)))
        await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../build/test.html')));await pg.wait_for_timeout(800)
        await pg.evaluate("()=>{const c=ensureC();c.pst=2*__H12();c.firstFree=0;__save();__show('summon')}")
        await pg.wait_for_timeout(500);await pg.click('#openPk');await pg.wait_for_timeout(900)
        await pg.screenshot(path='/tmp/f1.png')
        await pg.mouse.click(195,430);await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/f2.png')
        bx=await pg.evaluate("(()=>{const r=document.querySelector('.bpk.big').getBoundingClientRect();return [r.left,r.top,r.width]})()")
        y=bx[1]+20
        await pg.mouse.move(bx[0]+5,y);await pg.mouse.down()
        for i in range(1,11):await pg.mouse.move(bx[0]+5+bx[2]*i/10*0.5,y);await pg.wait_for_timeout(20)
        await pg.screenshot(path='/tmp/f3.png')
        for i in range(5,11):await pg.mouse.move(bx[0]+bx[2]*i/10,y);await pg.wait_for_timeout(20)
        await pg.mouse.up();await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/f4.png')
        await pg.wait_for_timeout(1400);await pg.screenshot(path='/tmp/f5.png')
        for k in range(7):
            await pg.wait_for_timeout(1400);await pg.mouse.click(195,500)
        await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/f6.png')
        await pg.wait_for_selector('#pkok');await pg.evaluate("document.getElementById('pkok').click()")
        # fusione
        await pg.evaluate("()=>{evoAnim(cardFace(__card('i:1750')),'Lucente!','Brace · effetto',{from:cardFace(__card('i:1750')),n:5,grade:1})}")
        await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/f7.png')
        await pg.wait_for_timeout(1300);await pg.screenshot(path='/tmp/f8.png')
        await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/f9.png')
        print('err',e);await b.close()
asyncio.run(m())
