import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.on('console',lambda x:x.type=='error' and e.append(x.text))
        await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../build/test.html')));await pg.wait_for_timeout(800)
        # simula un inventario ricco e una squadra
        await pg.evaluate("""()=>{const S=__g().S;S.inv=[];S.uid=S.uid||1000;[1750,1804,1655,2160,2158,1559,1356,1752,2053,2051,1760,1105,1110,1150,1107,1104,1356,1358,1405,1460,1407].forEach(id=>S.inv.push({u:S.uid++,id,s:id%3===0?1:0}));
          const add=(h,ids)=>ids.forEach(id=>__equip(h,S.inv.find(x=>x.id===id).u));add('brace',[1750,1804,1655,2160,2158,1559,1356]);add(S.team[1],[1105,1110,1107]);__save();__show("squad")}""")
        await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/sq1.png',full_page=False)
        await pg.evaluate("window.scrollTo(0,700)");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/sq2.png')
        await pg.click('.gsl.full >> nth=0');await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/sq3.png')
        await pg.evaluate("__close()");await pg.click('.garr.r');await pg.wait_for_timeout(300)
        for t in ['eroe','form','pers']:
            await pg.click(f'.gtabs [data-t={t}]');await pg.wait_for_timeout(300)
        await pg.screenshot(path='/tmp/sq4.png',full_page=True)
        # battaglia con l'equipaggiamento
        await pg.evaluate("__start(__idx('1-3'))");await pg.wait_for_timeout(1200)
        for i in range(8):
            await pg.evaluate("(()=>{try{__play(__best())}catch(x){}})()");await pg.wait_for_timeout(2600)
            for _ in range(20):
                if not await pg.evaluate("!!document.querySelector('.dlg.on,#dlg.on')"):break
                await pg.mouse.click(195,700);await pg.wait_for_timeout(120)
            if await pg.evaluate("document.getElementById('over').classList.contains('on')"):print('fine battaglia');break
        await pg.screenshot(path='/tmp/sq5.png');print('err',e[:6]);await b.close()
asyncio.run(m())
