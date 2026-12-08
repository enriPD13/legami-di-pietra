
/* meccaniche della board (lockTurn / Ignite / door_crash del motore originale) */
function blockIcon(r){const cv2=document.createElement('canvas'),s=r*2+16;cv2.width=cv2.height=s;const g=cv2.getContext('2d'),m=s/2;
 hexPath(g,m,m,r);const gr=g.createLinearGradient(0,m-r,0,m+r);gr.addColorStop(0,'#8a8a9a');gr.addColorStop(1,'#3a3a48');g.fillStyle=gr;g.fill();g.lineWidth=3;g.strokeStyle='#1a1a22';g.stroke();
 g.save();hexPath(g,m,m,r*.78);g.clip();g.strokeStyle='#2a2a34';g.lineWidth=2;for(let y=-r;y<r;y+=r*.4){g.beginPath();g.moveTo(m-r,m+y);g.lineTo(m+r,m+y);g.stroke()}
 for(let y=-r,k=0;y<r;y+=r*.4,k++)for(let x=-r+(k%2)*r*.35;x<r;x+=r*.7){g.beginPath();g.moveTo(m+x,m+y);g.lineTo(m+x,m+y+r*.4);g.stroke()}g.restore();
 g.fillStyle='#ffffff30';g.beginPath();g.ellipse(m-r*.3,m-r*.45,r*.3,r*.1,-.4,0,7);g.fill();return cv2}
function shuffle2(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function applyGim(type,n){const cand=shuffle2(CELLS.filter(([c,r])=>{const g=grid[c][r];return g&&g.t==='n'&&!g.lk&&!g.bn&&!g.pend}));
 if(type==='block')n=Math.max(0,Math.min(n,8-CELLS.filter(([c,r])=>grid[c][r]&&grid[c][r].t==='x').length));
 cand.slice(0,n).forEach(([c,r])=>{const g=grid[c][r];if(type==='lock')g.lk=3;if(type==='burn')g.bn=4;if(type==='block'){g.t='x';g.hp=2;delete g.el}
  parts.push(...[...Array(8)].map(()=>({x:cx(c),y:cy(c,r),vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,l:1,col:type==='burn'?'#ff8a2a':type==='lock'?'#ff2a8a':'#9aa3b5',s:3})))});
 if(n)float(240,470,chInfo(stage.ch).gn||'',type==='burn'?'#ffb07a':'#fff',0)}
/* canvas */
const cv=$('cv'),ctx0=cv.getContext('2d'),W=480;let H=860,DYT=69,ctx=ctx0;
/* contesto "muto": serve a far avanzare le animazioni senza disegnare, quando l'iPhone salta fotogrammi */
const CSTUB=new Proxy({},{get:(o,k)=>k in o?o[k]:k==='measureText'?()=>({width:0}):typeof k==='string'&&k.startsWith('create')?()=>({addColorStop(){}}):()=>{},set:(o,k,v)=>{o[k]=v;return true}});
/* altezza logica adattata allo schermo: la board resta in basso con un margine minimo,
   tutto lo spazio in più va alla scena in alto (DYT = spostamento verso il basso della scena) */
const BOARD_BOT=791;
function fit(){const st=$('stage'),vw=Math.min(innerWidth,520),sec=$('v-battle'),cs=getComputedStyle(sec),vh=(window.visualViewport?visualViewport.height:innerHeight)-parseFloat(cs.paddingTop||0)-parseFloat(cs.paddingBottom||0);
 H=Math.round(Math.max(860,Math.min(1060,480*vh/vw)));DYT=H-BOARD_BOT;st.style.aspectRatio=`480/${H}`;st.style.setProperty('--h',H);
 const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;ctx0.setTransform(d,0,0,d,0,0)}
fit();addEventListener('resize',()=>{if(document.body.classList.contains('inbattle'))fit()});
const COLS=7,DX=R*1.5,DY=Math.sqrt(3)*R,OX=(W-(DX*(COLS-1)))/2,OY=462;
/* board originale: 7 colonne, pari da 5 gemme e dispari da 4 (32 in tutto) */
const rowsOf=c=>c%2?4:5;
const CELLS=[];for(let c=0;c<COLS;c++)for(let r=0;r<rowsOf(c);r++)CELLS.push([c,r]);
const cx=c=>OX+c*DX,cy=(c,r)=>OY+r*DY+(c%2?DY/2:0);
const BLOCK_ICON=blockIcon(R-3);
let grid=[],chain=[],drag=false,parts=[],texts=[],fx=[],shake=0,flash=0,t=0,busy=true,running=false;
let team,foes=[],wave,combo=-1,PERM,railPos=0,rail=null,bag=[],stage=null,stageIdx=0,moves=0,target=0;
const HIMG={};HEROES.forEach(h=>{HIMG[h.id]=new Image();HIMG[h.id].src=A[h.chibi]});
/* squadra in battaglia: 4 posizioni fisse (retro sx/dx, fronte sx/dx), lo stesso colore può ripetersi */
const POS=[[62,302],[188,302],[118,350],[226,350]];let TEAM=[],guard=0,GT={},BS={};
const hasPs=id=>TEAM.filter(u=>u.ps===id).length;
function say(u,s){u.say={s,l:1}}
/* generazione fedele all'originale (initBlockData/fillBoard/createBlock): 12 sequenze da 20 gemme;
   A-D = colori rimescolati a ogni battaglia, 4 = blocco abilità, 5 = arcobaleno */
const RAILS=['AB4CDABCAD5DCACACACA','CDBD4C5BD4BDCADCCDAC','AAA5BCA4ACCDCAAACADA','BBCDCCACD4BCCAACCADC','CCAB4CAACCB5CAACCADC','DDAB5A4CABBBCADACACA','AACDCA5CCAADCABACACA','BBCBA4BAC5B4CADACACA','CCA4DCDD4DDCCDDCCCCC','DDD55A4ABCD4CABACACA','ABAA4AA4CDACCADACCDA','CDA4BABC4ABCCADACACA'];
const START=[[12,9,4,6,1,0],[10,8,7,6,1,0],[10,8,6,5,2,1],[10,9,6,5,2,0],[8,8,6,6,3,1]];
const BAG={sword:5,potion:3,arrow:3,bomb:5};
const COMBO_BONUS=[.1,.2,.25,.3,.35,.4,.42,.44,.46,.48];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function drawSkill(){if(!bag.length){for(const k in BAG)for(let i=0;i<BAG[k];i++)bag.push(k);shuffle(bag)}return bag.pop()}
function fromCode(ch){if(ch==='4')return{t:'s',k:drawSkill(),sup:0,y:0,s:1};if(ch==='5')return{t:'r',y:0,s:1};return{t:'n',el:PERM['ABCD'.indexOf(ch)],y:0,s:1}}
function pickRail(){let sk=0,rb=0;CELLS.forEach(([c,r])=>{const g=grid[c][r];if(g.s>0){if(g.t==='s')sk++;if(g.t==='r')rb++}});
 const cnt=x=>[...x].filter(ch=>ch==='4').length,cr=x=>[...x].filter(ch=>ch==='5').length;
 let pool=RAILS.filter(x=>sk===0?cnt(x)===2:sk<=2?cnt(x)===1:cnt(x)===0);if(rb>=2)pool=pool.filter(x=>cr(x)===0);if(!pool.length)pool=RAILS;
 rail=pool[Math.random()*pool.length|0];railPos=0}
function newGem(){if(railPos>19)railPos=0;const g=fromCode(rail[railPos++]);const b=TEAM.find(u=>u.ps==='bias');if(b&&g.t==='n'&&Math.random()<.2)g.el=b.h.ps.el;return g}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SLOTS={1:[[372,1,348]],2:[[322,.86,350],[420,.86,338]],3:[[300,.74,352],[372,.74,332],[444,.74,352]]};
const BG=new Image();BG.src='img/bg_battle.jpg';
function loadWave(){const w=stage.waves[wave],big=w.some(f=>EN[f.k].boss);let mi=0;
 foes=w.map((f,i)=>{const d=EN[f.k],b=d.boss,p=big?(b?[398,1,344]:[[322,.66,358],[456,.62,360]][mi++]):SLOTS[w.length][i];const s=p[1];
  return{...f,...d,max:f.hp,turns:f.cd,x:p[0],y:p[2],s,h:(b?232:d.elite?185:150)*s,hit:0,atkA:0,in:0,dead:0,ph:Math.random()*7}});
 target=foes.findIndex(f=>f.boss);if(target<0)target=0;
 const boss=foes.find(f=>f.boss);if(boss){const sp=$('splash');sp.innerHTML=`<div>${boss.ill?`<img src="img/ill_${boss.ill}.jpg" alt=""${tintCSS(boss)}>`:`<img src="img/spr_${boss.img}.webp" alt="" style="background:radial-gradient(#fff3,#0000 70%);object-fit:contain">`}<b>${esc(boss.n)}</b><div class="note">Boss · debole a ${EL[boss.weak].n}</div></div>`;sp.classList.add('on');setTimeout(()=>sp.classList.remove('on'),2200)}}
const alive=()=>foes.filter(f=>!f.dead);
function curTarget(){if(foes[target]&&!foes[target].dead)return foes[target];const a=foes.findIndex(f=>!f.dead);target=a;return foes[a]}
function startStage(i){stageIdx=i;revived=false;stage=STAGES[i];show('battle');fit();$('ttl').textContent=chInfo(stage.ch).n;PERM=shuffle(ELS.slice());bag=[];
 const p=START[Math.random()*START.length|0],codes=[];'ABCD45'.split('').forEach((ch,k)=>{for(let q=0;q<p[k];q++)codes.push(ch)});shuffle(codes);
 grid=[...Array(COLS)].map(()=>[]);CELLS.forEach(([c,r],k)=>{grid[c][r]={...fromCode(codes[k]),y:cy(c,r)-420-r*24}});
 TEAM=S.team.map((id,i)=>{const h=HERO[id],s=stats(h);return{h,id,el:h.el,sk:h.sk,ps:h.ps&&h.ps.id,atk:s.atk,hp:s.hp,cd:h.sk.cd,pos:POS[i],img:HIMG[id],lunge:0,hit:0,fc:0,say:null}});
 {const b=1+.1*hasPs('atkbuf');TEAM.forEach(u=>u.atk=Math.round(u.atk*b))}guard=0;
 TEAM.forEach(u=>{const g=gearStats(u.h);u.crit=g.crit;u.cx=1.5;u.ab=g.ab.filter(a=>a.t==='a').map(a=>({...a,c:a.cd}));u.pf={};g.ab.filter(a=>a.t==='p').forEach(a=>u.pf[a.fx]=(u.pf[a.fx]||0)+(a.v||1));if(u.pf.deadly)u.cx=u.pf.deadly;u.cd=Math.max(0,u.cd-g.rapid)});
 GT={...teamGear(S.team),guard:1,regen:0,evade:0,revive:0,used:0};TEAM.forEach(u=>{if(u.pf.guard)GT.guard*=1-u.pf.guard;if(u.pf.regen)GT.regen+=u.pf.regen;if(u.pf.evade)GT.evade+=u.pf.evade;if(u.pf.revive)GT.revive=Math.max(GT.revive,u.pf.revive)});
 const mx=TEAM.reduce((a,u)=>a+u.hp,0);team={hp:mx,max:mx};wave=0;moves=0;BS={combo:0,chain:0,skill:0,weak:0,hp:100};supReset();combo=-1;chain=[];parts=[];texts=[];fx=[];loadWave();
 $('over').classList.remove('on');busy=false;if(stage.gim&&stage.gim.start)applyGim(...stage.gim.start);ensureMove();float(240,200,'Ondata 1 / '+stage.waves.length,'#fff',1);if(!running){running=true;lastTs=0;fAcc=0;requestAnimationFrame(loop)}
 const quip=()=>{const u=TEAM[Math.random()*4|0];if(u.h.q)say(u,u.h.q[Math.random()*u.h.q.length|0])};const st=STORY[stage.id];if(st&&st.pre&&!S.seen[stage.id+'p']){busy=true;playDialog(st.pre).then(()=>{S.seen[stage.id+'p']=1;save();busy=false;quip()})}else setTimeout(quip,600)}
const DIRS={even:{N:[0,-1],S:[0,1],NE:[1,-1],SE:[1,0],NW:[-1,-1],SW:[-1,0]},odd:{N:[0,-1],S:[0,1],NE:[1,0],SE:[1,1],NW:[-1,0],SW:[-1,1]}};
const inB=(c,r)=>c>=0&&c<COLS&&r>=0&&r<rowsOf(c);
const step=(c,r,d)=>{const o=DIRS[c%2?'odd':'even'][d];return[c+o[0],r+o[1]]};
function nb(c,r){return Object.keys(DIRS.even).map(d=>step(c,r,d)).filter(p=>inB(...p))}
function pick(x,y){for(const[c,r]of CELLS){if(Math.hypot(x-cx(c),y-cy(c,r))<R*.78)return[c,r]}return null}
function pos(ev){const b=cv.getBoundingClientRect();return[(ev.clientX-b.left)*W/b.width,(ev.clientY-b.top)*H/b.height-DYT]}
const G=p=>grid[p[0]][p[1]],same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function chainColor(ch){let col=null;for(const p of ch){const g=G(p);if(g.t==='r')col=null;else if(g.t==='n')col=g.el}return col}
function canAdd(p){const L=chain[chain.length-1];if(!nb(...L).some(q=>same(q,p)))return false;if(chain.some(q=>same(q,p)))return false;const g=G(p),lg=G(L);if(g.t==='x'||g.lk>0)return false;
 if(g.t==='s'){const sk=chain.map(G).filter(q=>q.t==='s');return!sk.length||sk.every(q=>q.k===g.k)}if(g.t==='r'||lg.t==='r')return true;const col=chainColor(chain);return col===null||col===g.el}
cv.addEventListener('pointerdown',ev=>{if(busy)return;const[x,y]=pos(ev);
 if(y<400){const fi=foes.findIndex(f=>!f.dead&&Math.abs(x-f.x)<f.h*.35&&y>f.y-f.h&&y<f.y+10);if(fi>=0){target=fi;burst(foes[fi].x,foes[fi].y-foes[fi].h/2,'#fff',10,3);return}
  const h=TEAM.find(h=>Math.abs(x-h.pos[0])<38&&y>h.pos[1]-105&&y<h.pos[1]+8);if(h){if(h.cd>0)float(h.pos[0],h.pos[1]-110,'Pronta tra '+h.cd,'#fff');else useSkill(h)}return}
 const p=pick(x,y);if(p){const g0=G(p);if(g0.t==='x'||g0.lk>0){burst(cx(p[0]),cy(...p),'#fff',6,2);return}drag=true;chain=[p];cv.setPointerCapture(ev.pointerId)}});
cv.addEventListener('pointermove',ev=>{if(!drag)return;const p=pick(...pos(ev));if(!p)return;const L=chain[chain.length-1];if(same(p,L))return;
 if(chain.length>1&&same(chain[chain.length-2],p)){chain.pop();return}if(canAdd(p))chain.push(p)});
const validChain=ch=>ch.length>=3&&ch.some(p=>G(p).t==='n');
function hasMove(){const save=chain;let ok=false;const rec=()=>{if(ok)return;if(validChain(chain)){ok=true;return}if(chain.length>=3)return;const L=chain[chain.length-1];for(const q of nb(...L)){if(canAdd(q)){chain.push(q);rec();chain.pop()}}};
 for(const[c,r]of CELLS){const g=grid[c][r];if(!g||g.t==='x'||g.lk>0)continue;chain=[[c,r]];rec();if(ok)break}chain=save;return ok}
function ensureMove(){if(hasMove())return;let n=0;CELLS.forEach(([c,r])=>{const g=grid[c][r];if(g&&g.lk>0){g.lk=0;n++}});
 if(!hasMove()){const cols=[...new Set(CELLS.map(([c,r])=>grid[c][r]).filter(g=>g&&g.t==='n').map(g=>g.el))];for(let k=0;k<20&&!hasMove();k++)CELLS.forEach(([c,r])=>{const g=grid[c][r];if(g&&g.t==='n')g.el=cols[Math.random()*cols.length|0]})}
 float(240,470,'Rimescolamento!','#fff',1)}

cv.addEventListener('pointerup',()=>{if(!drag)return;drag=false;if(validChain(chain))resolve(chain.slice());chain=[]});
cv.addEventListener('pointercancel',()=>{drag=false;chain=[]});
$('retire').onclick=()=>{if(busy&&!$('over').classList.contains('on'))return;finish(0,true)};
function burst(x,y,col,n=14,sp=5){for(let i=0;i<n;i++){const a=Math.random()*7,v=Math.random()*sp+1;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:1,col,s:Math.random()*4+2})}}
function float(x,y,s,col,big){texts.push({x,y,s,col,l:1,big})}
function hitFoe(f,dmg,el,big){f.hit=1;f.hp=Math.max(0,f.hp-dmg);burst(f.x,f.y-f.h*.5,EL[el].c,20,7);float(f.x+(Math.random()-.5)*40,f.y-f.h*.6,String(dmg),EL[el].l,big);if(f.hp<=0&&!f.dead){f.dead=.01;burst(f.x,f.y-f.h*.4,f.col,40,9)}}
/* danno originale (Unit::getDamage): ATK x blocchi x (1 + bonus combo) - DIF; classe debole x1.5 */
function dmgVs(f,base,el){let d=Math.max(0,Math.round(base)-(f.def||0));if(f.weak===el)d=Math.round(d*1.5);return d}
/* abilità attive delle carte (useSkill_*) */
async function useSkill(h){busy=true;h.cd=h.sk.cd;BS.skill++;supEv('skill');h.lunge=1;float(h.pos[0]+30,h.pos[1]-120,h.sk.n,'#ffe27a',1);await sleep(250);
 if(h.sk.id==='exec'){for(const f of alive()){fx.push({t:'slash',x:f.x,y:f.y-f.h*.5,l:1});hitFoe(f,dmgVs(f,h.atk*4,h.el),h.el,1)}shake=12}
 if(h.sk.id==='heal'){const v=Math.round(team.max*.2);team.hp=Math.min(team.max,team.hp+v);float(150,360,'+'+v,'#8dffb0',1);TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,'#8dffb0',8,3))}
 if(h.sk.id==='paint'){const by={};CELLS.forEach(p=>{const g=G(p);if(g.t==='n'&&g.el!=='light')(by[g.el]=by[g.el]||[]).push(p)});const top=Object.values(by).sort((a,b)=>b.length-a.length)[0]||[];
  shuffle(top).slice(0,5).forEach(p=>{G(p).el='light';burst(cx(p[0]),cy(...p),EL.light.c,12,4)})}
 if(h.sk.id==='arrows'){shuffle(CELLS.filter(p=>G(p).t==='n')).slice(0,3).forEach(p=>{Object.assign(G(p),{t:'s',k:'arrow',sup:0});burst(cx(p[0]),cy(...p),EL.earth.c,14,4)})}
 if(h.sk.id==='guard'){guard=2;TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,'#fff3b0',10,3));float(150,360,'Danni dimezzati','#fff3b0',1)}
 if(h.sk.id==='legion'){const f=curTarget();if(f){fx.push({t:'slash',x:f.x,y:f.y-f.h*.5,l:1});hitFoe(f,dmgVs(f,h.atk*6,h.el),h.el,1);shake=12}}
 if(h.sk.id==='tide'){shuffle(CELLS.filter(p=>G(p).t==='n'&&G(p).el!=='water')).slice(0,6).forEach(p=>{G(p).el='water';burst(cx(p[0]),cy(...p),EL.water.c,12,4)})}
 if(h.sk.id==='charm'){alive().forEach(f=>{f.turns+=2;float(f.x,f.y-f.h-20,'+2','#ffd0f6',1)})}
 if(h.sk.id==='volley'){for(let k=0;k<5;k++){const a=alive();if(!a.length)break;const f=a[Math.random()*a.length|0];fx.push({t:'arrow',x0:h.pos[0],y0:h.pos[1]-50,x1:f.x,y1:f.y-f.h*.5,col:EL[h.el].c,l:1});hitFoe(f,dmgVs(f,h.atk*1.5,h.el),h.el);await sleep(120)}}
 if(h.sk.id==='aura'){const f=curTarget();if(f){const c=Math.round(team.max*.1);team.hp=Math.max(1,team.hp-c);float(150,360,'-'+c,'#ffb07a');fx.push({t:'slash',x:f.x,y:f.y-f.h*.5,l:1});hitFoe(f,dmgVs(f,h.atk*8,h.el),h.el,1);shake=16}}
 if(h.sk.id==='smoke'){for(const f of alive()){fx.push({t:'slash',x:f.x,y:f.y-f.h*.5,l:1});hitFoe(f,dmgVs(f,h.atk*3,h.el),h.el,1)}const v=Math.round(team.max*.1);team.hp=Math.min(team.max,team.hp+v);float(150,360,'+'+v,'#8dffb0',1)}
 if(h.sk.id==='hack'){CELLS.forEach(p=>{const g=G(p);if(g.lk||g.bn||g.t==='x'){g.lk=0;g.bn=0;if(g.t==='x'){g.t='n';g.el=ELS[Math.random()*4|0];delete g.hp}burst(cx(p[0]),cy(...p),'#ff6ad5',10,3)}});shuffle(CELLS.filter(p=>G(p).t==='n')).slice(0,2).forEach(p=>Object.assign(G(p),{t:'s',k:SKS[Math.random()*4|0],sup:0}))}
 if(h.sk.id==='barrage'){for(let k=0;k<3;k++){for(const f of alive())hitFoe(f,dmgVs(f,h.atk*2,h.el),h.el);shake=8;await sleep(220)}}
 if(Math.random()<.5)say(h,h.sk.n+'!');
 await sleep(500);await supAfterMove();checkWave()}
async function resolve(ch){try{await resolveMove(ch)}catch(e){console.error(e);try{CELLS.forEach(([c,r])=>{const g=grid[c][r];if(g){g.pend=0;g.act=0}});collapse();await settle();ensureMove()}catch(e2){}busy=false}}
async function resolveMove(ch){busy=true;moves++;BS.chain=Math.max(BS.chain,ch.length);const gim0=gimCount(),rb0=ch.some(p=>G(p).t==='r');const counts={};let heal=0,maxCombo=0;combo=-1;
 const firstCol=ch.map(p=>G(p)).find(g=>g.t==='n').el,add=el=>{counts[el]=(counts[el]||0)+1};
 let last=null;
 for(const p of ch){const g=G(p);
  if(g.t==='n'){last=g.el;add(g.el);g.s=0;burst(cx(p[0]),cy(...p),EL[g.el].c,10,4)}
  else if(g.t==='r'){add(last||firstCol);g.s=0;burst(cx(p[0]),cy(...p),'#fff',12,4)}
  else g.pend=1;
  await sleep(40)}
 combo=0;
 {const near=new Map();ch.forEach(p=>nb(...p).forEach(q=>near.set(q+'',q)));near.forEach(q=>{const g=G(q);if(g.s<=0)return;if(g.lk>0){g.lk=0;burst(cx(q[0]),cy(...q),'#ff8ad0',10,3)}if(g.t==='x'){g.hp--;burst(cx(q[0]),cy(...q),'#9aa3b5',10,3);if(g.hp<=0)g.s=0}})}
 /* prima cadono le gemme, poi i blocchi in attesa si attivano da dove sono atterrati; ogni ondata = +1 combo */
 while(true){await sleep(80);collapse();await settle();
  const pend=CELLS.filter(([c,r])=>grid[c][r].pend);if(!pend.length)break;
  combo++;maxCombo=Math.max(maxCombo,combo);float(240,470,'Combo '+combo,'#ffe27a',1);
  for(const p of pend){const g=G(p);g.pend=0;g.act=1;const[c,r]=p,x=cx(c),y=cy(c,r),e=EL[SK[g.k].el];
   burst(x,y,e.c,18,6);float(x,y-10,SK[g.k].n+(g.sup?' Super':''),'#fff');let tg=[];
   if(g.k==='sword'){const d1=[],d2=[];for(let k=0;k<COLS;k++){const r1=r-(c>>1)+(k>>1),r2=(c>>1)+r+(c&1)-(k>>1)-(k&1);if(k!==c){if(inB(k,r1))d1.push([k,r1]);if(inB(k,r2))d2.push([k,r2])}}
    const lines=g.sup?[d1,d2]:[d1.length>=d2.length?d1:d2];lines.forEach(L=>tg.push(...L));fx.push({t:'beam',pts:lines.filter(L=>L.length).map(L=>{const all=[...L,p].sort((u,v)=>u[0]-v[0]),a=all[0],b=all[all.length-1];return[[cx(a[0]),cy(...a)],[cx(b[0]),cy(...b)]]}),col:e.c,l:1})}
   if(g.k==='bomb'){if(g.sup){CELLS.forEach(q=>{if(Math.abs(q[0]-c)<=1&&!same(q,p))tg.push(q)});fx.push({t:'cols',x,col:e.c,l:1})}else{tg=nb(c,r);fx.push({t:'ring',x,y,rad:R*2.4,col:e.c,l:1})}shake=Math.max(shake,g.sup?14:9)}
   if(g.k==='arrow'){tg=shuffle(CELLS.filter(([i,j])=>{const q=grid[i][j];return q.s>0&&!q.act&&!same([i,j],p)})).slice(0,g.sup?12:6);tg.forEach(q=>fx.push({t:'arrow',x0:x,y0:y,x1:cx(q[0]),y1:cy(...q),col:e.c,l:1}))}
   if(g.k==='potion'){heal+=Math.round(team.max*(g.sup?.4:.2));for(let i=0;i<14;i++)parts.push({x,y,vx:(Math.random()-.5)*3,vy:-Math.random()*5-2,l:1,col:'#8dffb0',s:4})}
   await sleep(170);
   for(const q of tg){const hh=G(q);if(hh.s<=0||hh.act)continue;if(hh.t==='x'){hh.hp--;burst(cx(q[0]),cy(...q),'#9aa3b5',10,3);if(hh.hp<=0)hh.s=0;continue}hh.lk=0;
    if(hh.t==='n'){add(hh.el);hh.s=0;burst(cx(q[0]),cy(...q),EL[hh.el].c,8,4)}
    else if(hh.t==='r'){add(firstCol);hh.s=0;burst(cx(q[0]),cy(...q),'#fff',8,4)}
    else if(!hh.pend){hh.pend=1;burst(cx(q[0]),cy(...q),'#ffe27a',10,3)}}
   g.s=0;g.act=0;await sleep(230)}}
 BS.combo=Math.max(BS.combo,maxCombo);const supers=(maxCombo>=3?1:0)+(maxCombo>=5?1:0);
 for(let i=0;i<supers;i++){await sleep(200);const cands=CELLS.filter(([c,r])=>grid[c][r].t!=='s'),q=cands[Math.random()*cands.length|0];Object.assign(G(q),{t:'s',k:SKS[Math.random()*4|0],sup:1});G(q).y=cy(...q);burst(cx(q[0]),cy(...q),'#ffe27a',30,6);float(cx(q[0]),cy(...q)-20,'Blocco Super!','#ffe27a',1)}
 const bonus=maxCombo>0?COMBO_BONUS[Math.min(maxCombo,10)-1]:0;
 /* ordine d'attacco = formazione: retro sinistra, retro destra, fronte sinistra, fronte destra;
    le gemme di un colore senza personaggi in squadra non fanno danni */
 const order=TEAM.filter(u=>counts[u.el]);ELS.forEach(el=>{if(counts[el]&&!TEAM.some(u=>u.el===el))float(150,330,EL[el].n+': nessuno attacca','#bbb')});
 {for(const u of order){const el=u.el,n=counts[el];const f=curTarget();if(!f)break;u.lunge=1;await sleep(200);
   let a=u.atk*supAtkM();if(u.ps==='lowhp'&&team.hp<team.max*.3)a*=1.5;if(u.ps==='firstcrit'&&!u.fc){a*=2;u.fc=1;float(f.x,f.y-f.h-40,'Colpo critico!','#ffe27a')}else if(supCritOn()||u.crit&&Math.random()*100<u.crit){a*=u.cx;float(f.x,f.y-f.h-40,'Critico!','#ffe27a')}if(u.pf.execute&&f.hp<f.max*.3)a*=1+u.pf.execute;const fd=u.pf.pierce?{...f,def:0}:f;
   const d=dmgVs(fd,a*n*(1+bonus),el);if(u.pf.vamp)heal+=Math.round(d*u.pf.vamp);hitFoe(f,d,el,n>=6||f.weak===el);if(f.weak===el){BS.weak++;supEv('weak');float(f.x,f.y-f.h-20,'Debolezza!','#fff')}
   if(u.ps==='multi'&&!f.dead){await sleep(140);hitFoe(f,dmgVs(fd,a*n*(1+bonus)*.4,el),el)}
   if(hasPs('stun')&&!f.dead&&Math.random()<.15){f.turns++;float(f.x,f.y-f.h-40,'Rallentato','#ffd0f6')}
   shake=Math.max(shake,n>5?12:6);await sleep(170)}}
 if(heal){heal=Math.round(heal*(1+GT.cure/100));team.hp=Math.min(team.max,team.hp+heal);float(150,360,'+'+heal,'#8dffb0',1)}
 TEAM.forEach(h=>{if(h.cd>0)h.cd--});
 for(const u of TEAM)for(const a of u.ab){if(--a.c>0)continue;a.c=a.cd;const f=curTarget();if(!f&&['volley','nova','slow'].includes(a.fx))continue;float(u.pos[0],u.pos[1]-125,a.n,'#ffe27a',1);u.lunge=1;await sleep(260);
  if(a.fx==='volley')alive().forEach(q=>hitFoe(q,dmgVs(q,u.atk*a.v,u.el),u.el));
  else if(a.fx==='nova')hitFoe(f,dmgVs(f,u.atk*a.v,u.el),u.el,1);
  else if(a.fx==='slow')alive().forEach(q=>{q.turns++;float(q.x,q.y-q.h-30,'Rallentato','#ffd0f6')});
  else if(a.fx==='heal'){const v=Math.round(team.max*a.v);team.hp=Math.min(team.max,team.hp+v);float(150,360,'+'+v,'#8dffb0',1)}
  else if(a.fx==='ward'){guard+=a.v;float(150,340,'Barriera','#9af0ff',1)}
  else if(a.fx==='haste')u.cd=0;
  await sleep(240)}
 if(GT.regen&&team.hp<team.max){const v=Math.round(team.max*GT.regen);team.hp=Math.min(team.max,team.hp+v);float(150,395,'+'+v+' disciplina','#8dffb0')}
 if(hasPs('regen')&&team.hp<team.max){const v=Math.round(team.max*.03*hasPs('regen'));team.hp=Math.min(team.max,team.hp+v);float(150,380,'+'+v+' rigenerazione','#8dffb0')}
 for(let k=0;k<hasPs('clean');k++){const c=CELLS.find(([a,b])=>{const g=grid[a][b];return g&&(g.lk>0||g.bn>0||g.t==='x')});if(c){const g=G(c);g.lk=0;g.bn=0;if(g.t==='x'){g.t='n';g.el=ELS[Math.random()*4|0];delete g.hp}burst(cx(c[0]),cy(...c),'#ff6ad5',12,3)}}
 {let boom=0;CELLS.forEach(([c,r])=>{const g=grid[c][r];if(g.lk>0)g.lk--;if(g.bn>0){g.bn--;if(g.bn===0){boom++;burst(cx(c),cy(c,r),'#ff8a2a',24,6)}}});if(boom){const d=Math.round(team.max*.08*boom);team.hp=Math.max(0,team.hp-d);flash=1;shake=12;float(200,320,'-'+d+' esplosione','#ffb07a',1);if(team.hp<=0){await sleep(600);defeat();return}}}
 supEv('move',{counts,len:ch.length,rb:rb0,combo:maxCombo});{const gd=gim0-gimCount();if(gd>0)supEv('clean',{n:gd})}
 await supAfterMove();await supTick();
 await sleep(300);checkWave(true)}
async function settle(){for(let k=0;k<40;k++){if(!CELLS.some(([c,r])=>Math.abs(grid[c][r].y-cy(c,r))>.5))break;await sleep(30)}await sleep(120)}
function collapse(){pickRail();for(let c=0;c<COLS;c++){const keep=grid[c].filter(g=>g.s>0),miss=rowsOf(c)-keep.length;const add=[...Array(miss)].map((_,i)=>({...newGem(),y:OY-70-(miss-i)*DY}));grid[c]=[...add,...keep];grid[c].forEach(g=>g.s=1)}}
async function checkWave(enemyTurn){if(!alive().length){await sleep(700);wave++;TEAM.forEach(u=>u.fc=0);if(wave>=stage.waves.length){finish(1);return}loadWave();float(240,200,'Ondata '+(wave+1)+' / '+stage.waves.length,'#fff',1);ensureMove();busy=false;return}
 if(!enemyTurn){ensureMove();busy=false;return}
 for(const f of alive()){f.turns--;if(f.turns<=0){f.atkA=1;await sleep(280);if(Math.random()<GT.dodge/100+GT.evade){float(200,300,'Schivato!','#9af0ff',1);f.turns=f.cd;await sleep(300);continue}let da=f.atk*Math.pow(.9,hasPs('def'))*(1-GT.def/100)*GT.guard;if(guard>0){da/=2;guard--}da=Math.round(da);team.hp=Math.max(0,team.hp-da);if(team.hp<=0&&SUPS.und>0)team.hp=1;supEv('hit');flash=1;shake=10;TEAM.forEach(h=>h.hit=1);float(200,300,'-'+da,'#ff7a7a',1);f.turns=f.cd;if(stage.gim&&stage.gim.atk)applyGim(...stage.gim.atk);TEAM.forEach(u=>{if(u.pf.thorns&&!f.dead)hitFoe(f,dmgVs(f,u.atk*u.pf.thorns,u.el),u.el)});await sleep(350);if(team.hp<=0&&GT.revive&&!GT.used){GT.used=1;team.hp=Math.round(team.max*GT.revive);float(200,280,'Rinascita!','#ffe27a',1);await sleep(400)}if(team.hp<=0){await sleep(400);defeat();return}}}
 if(!alive().length){checkWave(false);return}
 ensureMove();busy=false}
/* fine livello: stelle, oro, EXP con le curve originali, oggetto trovato */
function recruitCheck(){const h=HEROES.find(x=>!x.start&&joinStage(x)===stage.id);if(!h)return null;const st=S.heroes[h.id];
 const cc=ensureC().cards;if(st.own){cc['h:'+h.id]=(cc['h:'+h.id]||0)+1;return{h,dup:1}}if(chStars(h.ch)>=h.need){st.own=1;{const av=Math.round(S.team.reduce((a,id)=>a+S.heroes[id].lv,0)/S.team.length);if(st.lv<av){st.lv=Math.max(1,av);st.exp=0}const ae=Math.round(S.team.reduce((a,id)=>a+(S.heroes[id].ev||0),0)/S.team.length);if((st.ev||0)<ae)st.ev=ae}cc['h:'+h.id]=(cc['h:'+h.id]||0)+1;return{h,join:1}}return{h,wait:1}}
function finish(win,retired){busy=true;const st=STORY[stage.id];
 const after=()=>{const rc=win?recruitCheck():null;save();if(rc&&(rc.join||rc.wait))playDialog(rc.join?RSTORY[rc.h.id].join:RSTORY[rc.h.id].wait).then(()=>finishShow(win,retired,rc));else finishShow(win,retired,rc)};
 const chk=()=>win&&st&&st.choice&&typeof askChoice==='function'&&!stoS().done[stage.id]?askChoice(stage.id,st.choice).then(after):after();
 if(win&&st&&st.post&&!S.seen[stage.id+'o']){setTimeout(()=>playDialog(st.post).then(()=>{S.seen[stage.id+'o']=1;save();chk()}),600);return}chk()}
function finishShow(win,retired,rc){busy=true;const box=$('overIn');let bOffs=[],drop=null,dropNew=false,cp=null;
 if(!win){box.innerHTML=`<h2>${retired?'Ritirata':'Sconfitta'}</h2><p class="note">${retired?'La squadra torna alla mappa.':'La squadra è stata sopraffatta. Prova a equipaggiarla meglio o a livellare.'}</p><div class="row2"><button class="btn2" type="button" id="toMap">Mappa</button><button class="btn" type="button" id="again">Riprova</button></div>`}
 else{BS.hp=Math.round(team.hp/team.max*100);const okM=moves<=stage.par,okO=!stage.obj||OBJ[stage.obj[0]].ok(BS,stage.obj[1]),st=1+(okM?1:0)+(okO?1:0),prev=S.stars[stage.id]||0,first=!prev;mission('win');if(first)ensureC().hg+=1;S.stars[stage.id]=Math.max(prev,st);
  const gold=first?stage.gold:Math.round(stage.gold/2);S.gold+=gold;const dr=diaRewards(prev,st);if(rc&&rc.join){addDia(DIA_GAIN.recruit);dr.n+=DIA_GAIN.recruit;dr.why.push('nuova recluta')}const ups=[...new Set(S.team)].map(id=>[HERO[id],gainExp(HERO[id],first?stage.exp:Math.round(stage.exp/2))]).filter(x=>x[1]);
  if(Math.random()<(stage.boss?1:.6)){/* oggetti del mondo della tappa: set base, set raro dai boss (12% nelle altre tappe) */const w=Math.min(11,Math.max(1,(stage.dw||stage.ch)|0)),rr=stage.boss||Math.random()<.12?1:0,pool=ITEMS.filter(i=>i.w===w&&i.rare===rr);drop=pool[Math.random()*pool.length|0];dropNew=!S.inv.some(x=>x.id===drop.id);S.inv.push({u:S.uid++,id:drop.id})}
  if(first||Math.random()<.2){const hid=S.team[Math.random()*S.team.length|0],cc=ensureC().cards;cc['h:'+hid]=(cc['h:'+hid]||0)+1;cp=HERO[hid]}
  save();setGold();const nx=STAGES[stageIdx+1],nextI=nx&&(stage.world?nx.ch===stage.ch:!nx.world)?stageIdx+1:-1;
  bOffs=drop?itemOffers(drop.id):[];
  box.innerHTML=`<h2>Vittoria</h2><div class="bigstars">${[0,1,2].map(i=>`<span class="${i<st?'':'off'}">★</span>`).join('')}</div><ul class="rew stars3"><li class="ok">★ Vittoria<b>✔</b></li><li class="${okM?'ok':'no'}">★ Entro ${stage.par} mosse<b>${okM?'✔':'✖'} ${moves}</b></li>${stage.obj?`<li class="${okO?'ok':'no'}">★ ${esc(objText(stage))}<b>${okO?'✔':'✖'}</b></li>`:''}</ul><ul class="rew"><li>Oro<b>+${gold}${first?'':' (ripetizione)'}</b></li>${first?'<li>Clessidra busta<b>+1 ⏳</b></li>':''}${dr.n?`<li>Diamanti<b>+${dr.n} 💎 (${dr.why.join(', ')})</b></li>`:''}<li>EXP alla squadra<b>+${first?stage.exp:Math.round(stage.exp/2)}${first?'':' (ripetizione)'}</b></li>${cp?`<li>Copia per l'evoluzione<b>${esc(cp.name)} +1</b></li>`:''}${rc&&rc.join?`<li>Nuova recluta<b>${esc(rc.h.name)}!</b></li>`:''}${rc&&rc.wait?`<li>${esc(rc.h.name)}<b>serve ${rc.h.need}★ in ${rc.h.ch}-1…${rc.h.ch}-6 (hai ${chStars(rc.h.ch)})</b></li>`:''}${rc&&rc.dup?`<li>Copia di ${esc(rc.h.name)}<b>+1</b></li>`:''}${ups.map(([h,n])=>`<li>${h.name}<b>Livello ${S.heroes[h.id].lv}!</b></li>`).join('')}${drop?`<li>Trovato<b>${esc(drop.n)}</b></li>`:''}${stage.boss&&first&&CHAPTERS[stage.ch+1]?`<li>Sbloccato<b>Capitolo ${stage.ch+1}: ${esc(CHAPTERS[stage.ch+1].n)}</b></li><li>Bottega<b>nuovi oggetti</b></li>`:''}${stage.boss&&first&&!CHAPTERS[stage.ch+1]?`<li>Pietre Spirituali<b>3 su 3</b></li>`:''}</ul>${offersHTML(bOffs,'b')}<div class="row2"><button class="btn2" type="button" id="toMap">Mappa</button>${nextI>0?'<button class="btn" type="button" id="next">Livello successivo</button>':'<button class="btn" type="button" id="again">Rigioca</button>'}</div>`}
 bindOffers(box,bOffs,'b');const loot=[];if(win&&cp&&CARD['h:'+cp.id])loot.push({card:CARD['h:'+cp.id],isNew:false,note:'+1 copia per l\'evoluzione'});if(win&&drop&&CARD['i:'+drop.id])loot.push({card:CARD['i:'+drop.id],isNew:dropNew,note:(drop.atk?'Attacco +'+drop.atk:'Vita +'+drop.hp)+' · '+GSLOT[slotOf(drop)].n});
 if(win&&rc&&(rc.dup||rc.join)&&CARD['h:'+rc.h.id])loot.push({card:CARD['h:'+rc.h.id],isNew:!!rc.join,note:rc.join?'Si unisce alla squadra!':'Copia per l\'evoluzione'});
 if(loot.length)cardReveal(loot,{title:'Bottino del livello',chest:1}).then(()=>$('over').classList.add('on'));else $('over').classList.add('on');$('toMap').onclick=()=>show('map');if($('again'))$('again').onclick=()=>startStage(stageIdx);if($('next'))$('next').onclick=()=>startStage(stageIdx+1)}
/* disegno */
const WBG={};['roma','egitto','neon','heroes','orbit','anime','grecia','sengoku'].forEach(k=>{WBG[k]=new Image();WBG[k].src='img/bg_'+k+'.jpg'});
function scene(){const wb=WBG[chInfo(stage.ch).bg];const SZ=Math.max(W,430+DYT);if(wb&&wb.complete&&wb.naturalWidth){ctx.drawImage(wb,(W-SZ)/2,430-SZ,SZ,SZ)}else if(BG.complete&&BG.naturalWidth){const bh=SZ*BG.naturalHeight/BG.naturalWidth;ctx.drawImage(BG,(W-SZ)/2,Math.min(-DYT,430-bh+(bh-430-DYT)*.5),SZ,bh)}else{ctx.fillStyle='#1d2a3a';ctx.fillRect(0,-DYT,W,430+DYT)}
 const tn=!(wb&&wb.naturalWidth)&&chInfo(stage.ch).tint;if(tn){ctx.save();ctx.globalCompositeOperation='color';ctx.globalAlpha=tn[1];ctx.fillStyle=tn[0];ctx.fillRect(0,-DYT,W,430+DYT);ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=tn[1]*.8;ctx.fillRect(0,-DYT,W,430+DYT);ctx.restore()}
 const v=ctx.createLinearGradient(0,-DYT,0,120-DYT);v.addColorStop(0,'#0008');v.addColorStop(1,'#0000');ctx.fillStyle=v;ctx.fillRect(0,-DYT,W,120);
 for(let i=0;i<9;i++){ctx.fillStyle=`rgba(160,255,230,${.35+.3*Math.sin(t/25+i*2)})`;ctx.beginPath();ctx.arc((i*61+t*.3)%W,180+70*Math.sin(i+t/80),2,0,7);ctx.fill()}}
function sprite(f,x,y,k){const im=spriteOf(f);if(!im)return;const br=Math.sin(t/14+f.ph)*.025,h=f.h*f.in,w=h*(im.naturalWidth||im.width)/(im.naturalHeight||im.height);
 ctx.save();ctx.globalAlpha=k;ctx.fillStyle='#0007';ctx.beginPath();ctx.ellipse(x,y,w*.42,10*f.s,0,0,7);ctx.fill();
 ctx.translate(x,y);ctx.scale(1-br,(1+br)*k+(1-k)*.2);ctx.drawImage(im,-w/2,-h,w,h);if(f.hit>0){ctx.globalAlpha=k*Math.min(.75,f.hit*.9);ctx.globalCompositeOperation='lighter';ctx.drawImage(im,-w/2,-h,w,h)}ctx.restore()}
function bar(x,y,w,h,v,col,lbl){ctx.fillStyle='#000a';ctx.beginPath();ctx.roundRect(x-2,y-2,w+4,h+4,6);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x,y,Math.max(0,w*v),h,4);ctx.fill();ctx.fillStyle='#ffffff55';ctx.fillRect(x+2,y+1,Math.max(0,w*v-4),h/3);
 if(lbl){ctx.font='800 13px Nunito';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(lbl,x+w/2,y+h-2)}}
function draw(){t++;ctx.save();ctx.translate(0,DYT);if(shake>0){ctx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.85;if(shake<.5)shake=0}
 scene();
 const tf=curTarget();
 foes.slice().sort((a,b)=>a.y-b.y).forEach(f=>{f.hit=Math.max(0,f.hit-.06);if(f.dead>0&&f.dead<1)f.dead+=.05;f.in=Math.min(1,f.in+.04);const ea=f.atkA;f.atkA=Math.max(0,ea-.05);if(f.dead>=1)return;
  const k=f.dead>0?1-f.dead:1,x=f.x-Math.sin(ea*Math.PI)*80;
  if(f===tf&&!f.dead&&alive().length>1){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(t/40);ctx.strokeStyle='#ff5a6a';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.beginPath();ctx.ellipse(0,0,f.h*.36,12,0,0,7);ctx.stroke();ctx.restore()}
  sprite(f,x,f.y,k);
  if(!f.dead){const top=f.y-f.h-4,bw=Math.min(128,Math.max(74,f.h*.75));ctx.font=`700 ${f.boss?16:13}px Cinzel`;ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#000c';ctx.strokeText(f.n,f.x,top-20);ctx.fillStyle='#fff';ctx.fillText(f.n,f.x,top-20);
   bar(f.x-bw/2+10,top-14,bw-10,10,f.hp/f.max,'#ff5a6a');ctx.fillStyle='#000a';ctx.beginPath();ctx.arc(f.x-bw/2-6,top-9,13,0,7);ctx.fill();ctx.strokeStyle='#ffd34d';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffd34d';ctx.font='900 14px Nunito';ctx.fillText(f.turns,f.x-bw/2-6,top-4);
   if(f.weak){ctx.fillStyle=EL[f.weak].c;ctx.beginPath();for(let q=0;q<6;q++){const a=Math.PI/3*q;ctx.lineTo(Math.min(W-9,f.x+bw/2+12)+7*Math.cos(a),top-9+7*Math.sin(a))}ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke()}}});
 TEAM.map((h,i)=>i).sort((a,b)=>TEAM[a].pos[1]-TEAM[b].pos[1]).forEach(i=>{const h=TEAM[i],[x,y]=h.pos;h.lunge=Math.max(0,h.lunge-.06);h.hit=Math.max(0,h.hit-.05);const L=Math.sin(h.lunge*Math.PI);
  ctx.fillStyle='#0007';ctx.beginPath();ctx.ellipse(x+L*60,y+2,30,7,0,0,7);ctx.fill();supRing(h,x+L*60,y);
  if(h.img.complete&&h.img.naturalWidth){const s=Math.min(100/h.img.naturalHeight,150/h.img.naturalWidth)*(HSZ[h.id]||1),br=1+Math.sin(t/14+i)*.02;ctx.save();ctx.translate(x+L*60+(h.hit?Math.sin(t)*4:0),y);ctx.scale(s*(1/br),s*br);ctx.drawImage(h.img,-h.img.naturalWidth/2,-h.img.naturalHeight);if(h.hit>0){ctx.globalAlpha=Math.min(.8,h.hit);ctx.globalCompositeOperation='lighter';ctx.drawImage(h.img,-h.img.naturalWidth/2,-h.img.naturalHeight)}ctx.restore()}
  if(h.ab&&h.ab.length){const q=h.ab.reduce((m,v)=>v.c<m.c?v:m),rd=q.c<=1;ctx.save();ctx.beginPath();ctx.arc(x-30,y-98,10,0,7);ctx.fillStyle=rd?'#ffe27a':'#000b';ctx.fill();ctx.strokeStyle='#ffe27a';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=rd?'#2a1a05':'#ffe27a';ctx.font='900 11px Nunito';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(rd?'⚡':q.c,x-30,y-97);ctx.restore()}
  const bx=x+30,by=y-98,ready=h.cd===0;ctx.beginPath();ctx.arc(bx,by,12,0,7);ctx.fillStyle=ready?`hsl(45 100% ${60+10*Math.sin(t/6)}%)`:'#000b';ctx.fill();ctx.strokeStyle=ready?'#fff':EL[h.el].c;ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle=ready?'#3a2400':'#fff';ctx.font='900 13px Nunito';ctx.textAlign='center';ctx.fillText(ready?'!':h.cd,bx,by+5);
  if(h.say){h.say.l-=.006;if(h.say.l<=0)h.say=null;else{ctx.save();ctx.globalAlpha=Math.min(1,h.say.l*4);ctx.font='800 13px Nunito';const lines=[];let ln='';h.say.s.split(' ').forEach(w=>{if(ctx.measureText(ln+' '+w).width>170&&ln){lines.push(ln);ln=w}else ln=ln?ln+' '+w:w});lines.push(ln);
   const bw=Math.max(...lines.map(l=>ctx.measureText(l).width))+18,bh=lines.length*16+10,bx2=Math.max(6,Math.min(W-bw-6,x-bw/2)),by2=y-118-bh;ctx.fillStyle='#fff';ctx.strokeStyle='#1a1030';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(bx2,by2,bw,bh,10);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x-6,by2+bh);ctx.lineTo(x,by2+bh+8);ctx.lineTo(x+6,by2+bh);ctx.fill();
   ctx.fillStyle='#1a1030';ctx.textAlign='left';lines.forEach((l,k)=>ctx.fillText(l,bx2+9,by2+19+k*16));ctx.restore()}}});
 bar(16,380,448,16,team.hp/team.max,'#5be07a',`${team.hp} / ${team.max}`);
 ctx.font='700 14px Cinzel';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.lineWidth=4;ctx.strokeStyle='#000b';ctx.strokeText(`${stage.id} · Ondata ${Math.min(wave+1,stage.waves.length)} / ${stage.waves.length} · Mosse ${moves}/${stage.par}`,16,28-DYT);ctx.fillText(`${stage.id} · Ondata ${Math.min(wave+1,stage.waves.length)} / ${stage.waves.length} · Mosse ${moves}/${stage.par}`,16,28-DYT);
 const bg=ctx.createLinearGradient(0,410,0,H-DYT);bg.addColorStop(0,'#1d1440e8');bg.addColorStop(1,'#0e0a1cf5');ctx.fillStyle=bg;ctx.fillRect(0,408,W,H-408);ctx.fillStyle='#e8b85a';ctx.fillRect(0,406,W,3);
 for(const[c,r]of CELLS){ctx.fillStyle='#ffffff0d';hexPath(ctx,cx(c),cy(c,r),R-2);ctx.fill()}
 for(const[c,r]of CELLS){const g=grid[c][r];if(!g)continue;const ty=cy(c,r);g.y+=(ty-g.y)*.25+(g.y<ty?2:0);if(g.y>ty)g.y=ty;
  const sel=chain.some(q=>q[0]===c&&q[1]===r),sc=g.s*(sel?1.15+Math.sin(t/4)*.04:1);if(sc<=0)continue;const im=g.t==='x'?BLOCK_ICON:iconOf(g);
  ctx.save();ctx.translate(cx(c),g.y);ctx.scale(sc,sc);if(g.t==='s'&&g.sup){ctx.globalAlpha=.5+.3*Math.sin(t/6);ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.arc(0,0,R*1.05,0,7);ctx.fill();ctx.globalAlpha=1}
  if(g.pend){ctx.globalAlpha=.6+.4*Math.sin(t/3);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,R*.95,0,7);ctx.stroke();ctx.globalAlpha=1}if(g.t==='r')ctx.rotate(Math.sin(t/20)*.15);ctx.drawImage(im,-im.width/2,-im.height/2);
  if(g.t==='x'){for(let k=0;k<2;k++){ctx.fillStyle=k<g.hp?'#ffe27a':'#0006';ctx.beginPath();ctx.arc(-7+k*14,R*.62,4.5,0,7);ctx.fill()}}
  if(g.lk>0){ctx.fillStyle='#1a0a2acc';hexPath(ctx,0,0,R-6);ctx.fill();ctx.strokeStyle='#ff6ad5';ctx.lineWidth=4;[[-1,1],[1,1]].forEach(([a])=>{ctx.beginPath();ctx.moveTo(-R*.6*a,-R*.6);ctx.lineTo(R*.6*a,R*.6);ctx.stroke()});for(let k=-2;k<=2;k++){ctx.strokeStyle='#ffd0f0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(k*R*.22,k*R*.22,4,0,7);ctx.stroke();ctx.beginPath();ctx.arc(k*R*.22,-k*R*.22,4,0,7);ctx.stroke()}
   ctx.fillStyle='#000c';ctx.beginPath();ctx.arc(R*.5,-R*.5,11,0,7);ctx.fill();ctx.fillStyle='#ff8ad0';ctx.font='900 14px Nunito';ctx.textAlign='center';ctx.fillText(g.lk,R*.5,-R*.5+5)}
  if(g.bn>0){const fl=Math.sin(t/4+c)*3;ctx.fillStyle='#ff6a1aaa';ctx.beginPath();ctx.moveTo(-R*.55,R*.3);ctx.quadraticCurveTo(-R*.6,-R*.4-fl,-R*.15,-R*.85);ctx.quadraticCurveTo(-R*.05,-R*.35,R*.1,-R*.55-fl);ctx.quadraticCurveTo(R*.6,-R*.2,R*.55,R*.3);ctx.closePath();ctx.fill();
   ctx.fillStyle='#ffd34daa';ctx.beginPath();ctx.ellipse(0,-R*.05,R*.25,R*.4+fl,0,0,7);ctx.fill();
   ctx.fillStyle='#000c';ctx.beginPath();ctx.arc(R*.5,-R*.5,11,0,7);ctx.fill();ctx.fillStyle=g.bn<=1?'#ff4a4a':'#ffb07a';ctx.font='900 14px Nunito';ctx.textAlign='center';ctx.fillText(g.bn,R*.5,-R*.5+5)}
  ctx.restore()}
 if(chain.length>1){const col=chainColor(chain),c0=col?EL[col].c:'#ffffff';ctx.lineCap=ctx.lineJoin='round';[[16,c0+'66'],[7,'#fff']].forEach(([lw,cl])=>{ctx.strokeStyle=cl;ctx.lineWidth=lw;ctx.beginPath();chain.forEach(([c,r])=>ctx.lineTo(cx(c),cy(c,r)));ctx.stroke()})}
 fx=fx.filter(f=>(f.l-=.04)>0);fx.forEach(f=>{ctx.globalAlpha=f.l;ctx.lineCap='round';
  if(f.t==='beam')f.pts.forEach(([a,b])=>{[[22,f.col],[8,'#fff']].forEach(([lw,cl])=>{ctx.strokeStyle=cl;ctx.lineWidth=lw*f.l;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()})});
  if(f.t==='cols'){ctx.fillStyle=f.col;ctx.globalAlpha=f.l*.45;ctx.fillRect(f.x-DX*1.5,412,DX*3,H-DYT-412)}
  if(f.t==='ring'){ctx.strokeStyle=f.col;ctx.lineWidth=14*f.l;ctx.beginPath();ctx.arc(f.x,f.y,f.rad*(1.2-f.l*.6),0,7);ctx.stroke()}
  if(f.t==='slash'){ctx.strokeStyle='#ffe2b0';ctx.lineWidth=10*f.l;ctx.beginPath();ctx.moveTo(f.x-60,f.y-60);ctx.lineTo(f.x+60,f.y+40);ctx.stroke()}
  if(f.t==='arrow'){const k=1-f.l,px=f.x0+(f.x1-f.x0)*Math.min(1,k*2),py=f.y0+(f.y1-f.y0)*Math.min(1,k*2);ctx.strokeStyle=f.col;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(px-(f.x1-f.x0)*.15,py-(f.y1-f.y0)*.15);ctx.lineTo(px,py);ctx.stroke()}});ctx.globalAlpha=1;
 parts=parts.filter(p=>(p.l-=.025)>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.15;ctx.globalAlpha=p.l;ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.s*p.l,0,7);ctx.fill()});ctx.globalAlpha=1;
 texts=texts.filter(x=>(x.l-=.015)>0);texts.forEach(x=>{x.y-=.8;ctx.globalAlpha=Math.min(1,x.l*2);ctx.font=`900 ${x.big?34:24}px Nunito`;ctx.textAlign='center';ctx.lineWidth=6;ctx.strokeStyle='#1a1030';ctx.strokeText(x.s,x.x,x.y);ctx.fillStyle=x.col;ctx.fillText(x.s,x.x,x.y)});ctx.globalAlpha=1;
 if(flash>0){ctx.fillStyle=`rgba(255,40,60,${flash*.35})`;ctx.fillRect(0,-DYT,W,H);flash-=.05}
 ctx.restore()}
/* animazioni a tempo reale (passo da 1/60 s): a 30 fps o con fotogrammi persi il gioco non va al rallentatore,
   a 120 Hz non va al doppio. I passi recuperati girano senza disegnare. */
let lastTs=0,fAcc=0;const FSTEP=1000/60;
function loop(ts){if(!document.getElementById('v-battle').classList.contains('on')){running=false;return}
 if(!lastTs)lastTs=ts-FSTEP;fAcc+=Math.min(250,ts-lastTs);lastTs=ts;let n=Math.floor(fAcc/FSTEP);fAcc-=n*FSTEP;if(n>6){n=6;fAcc=0}
 if(n>0){ctx=CSTUB;try{for(let i=1;i<n;i++)draw()}finally{ctx=ctx0}draw()}
 requestAnimationFrame(loop)}
show('home');
}
