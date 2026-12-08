"""Monta il gioco: unisce i sorgenti di src/ in docs/index.html (la versione giocabile).
Uso:  python tools/build.py          -> docs/index.html
      python tools/build.py --test   -> build/test.html con gli agganci per i test automatici"""
import json,os,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=lambda f:open(os.path.join(ROOT,'src',f),encoding='utf-8').read()
import glob,re
ART=sorted(int(re.search(r'item_(\d+)\.jpg',f).group(1)) for f in glob.glob(os.path.join(ROOT,'docs','img','item_*.jpg')) if int(re.search(r'item_(\d+)\.jpg',f).group(1))>=1000)
import subprocess,datetime
from zoneinfo import ZoneInfo
NC=int(subprocess.run(['git','-C',ROOT,'rev-list','--count','HEAD'],capture_output=True,text=True).stdout.strip() or 0)+1
NOW=datetime.datetime.now(ZoneInfo('Europe/Rome'))
VER='1.%d'%NC;BUILD=NOW.strftime('%Y%m%d%H%M%S');VDATE=NOW.strftime('%d/%m/%Y %H:%M')
html=S('head.html').replace('/*@STYLE*/',S('style.css'),1).replace('__VER__',VER).replace('__BUILD__',BUILD).replace('__VDATE__',VDATE)+S('game.js').replace('/*@STORY*/',S('story.js'),1).replace('/*ITEM_ART_IDS*/','const ITEM_ART_IDS=%s;'%ART,1)+'\n'+S('cards.js')+'\n'+S('evo.js')+'\n'+S('diamonds.js')+'\n'+S('gems.js')+S('icons.js')+'\n'+S('gear.js')+'\n'+S('balance.js')+'\n'+S('fx.js')+'\n'+S('daily.js')+'\n'+S('energy.js')+'\n'+S('variant.js')+'\n'+S('supreme.js')+'\n'+S('dragon.js')+'\n'+S('guest.js')+'\n'+S('hell.js')+'\n'+S('scelte.js')+'\n'+S('battle.js')+'\n</script>\n</body>\n</html>\n'
html=html.replace('/*ASSETS*/{}',json.dumps(json.loads(S('assets.json')))).replace('/*CURVES*/{}',json.dumps(json.loads(S('curves.json'))))
if '--test' in sys.argv:
    hooks="""window.__NODAILY=1;window.__NODRAGON=1;window.__NOENERGY=1;window.__ev=s=>eval(s);show('home');window.__daily=()=>{openDaily()};window.__dayOff=n=>{dayOff=n};window.__dState=()=>({...dState(),d:S.daily});
window.__g=()=>({grid,foes,team,wave,busy,moves,stage,S});window.__start=startStage;window.__boss=()=>{wave=1;loadWave()};window.__finish=finish;window.__idx=id=>STAGES.findIndex(s=>s.id===id);window.__skill=i=>useSkill(TEAM[i]);window.__defeat=()=>defeat();window.__equip=(h,u)=>equipOn(HERO[h],u);window.__show=v=>show(v);window.__close=()=>closeModal();window.__save=()=>save();window.__card=id=>CARD[id];window.__H12=()=>H12;window.__play=ch=>resolve(ch.map(p=>[p[0],p[1]]));
window.__best=()=>{let best=[],bs=-1;const sc=c=>c.length+(c.some(p=>G(p).t==='s')?10:0)+(c.some(p=>G(p).t==='r')?3:0);
const rec=()=>{if(validChain(chain)&&sc(chain)>bs){bs=sc(chain);best=chain.slice()}if(chain.length>=6)return;const L=chain[chain.length-1];for(const q of nb(...L)){if(canAdd(q)){chain.push(q);rec();chain.pop()}}};
for(const[c,r]of CELLS){const g=grid[c][r];if(!g||g.t==='x'||g.lk>0)continue;chain=[[c,r]];rec()}chain=[];return best.map(p=>[p[0],p[1],G(p).t,G(p).k||G(p).el])};
}"""
    assert "show('home');\n}" in html
    os.makedirs(os.path.join(ROOT,'build'),exist_ok=True)
    out=os.path.join(ROOT,'build','test.html');open(out,'w',encoding='utf-8').write(html.replace("show('home');\n}",hooks).replace('src="img/','src="../docs/img/').replace("'img/","'../docs/img/").replace('url(img/','url(../docs/img/').replace('"img/','"../docs/img/'))
else:
    out=os.path.join(ROOT,'docs','index.html');open(out,'w',encoding='utf-8').write(html)
print('scritto',out,len(html)//1024,'KB')
