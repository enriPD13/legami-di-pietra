(()=>{
/* ===== harness di simulazione: gira nel motore vero, con i timer azzerati ===== */
const ST=window.setTimeout.bind(window);
window.setTimeout=(f,ms,...a)=>ST(f,0,...a);
window.requestAnimationFrame=()=>0;
playDialog=()=>Promise.resolve();cardReveal=()=>Promise.resolve();evoAnim=()=>Promise.resolve();toast=()=>{};
if(typeof clGain==='function')clGain=()=>Promise.resolve();
defeat=()=>finish(0);{const sd=supDo;supDo=async u=>{window.__SUPC=(window.__SUPC||0)+1;return sd(u)}}window.__NOSUPCUT=1;window.__NODRAGON=1;window.__NOV1=1;
const _fin=finish;finish=function(w,r){window.__SUPN=(window.__SUPN||0);window.__R={sup:window.__SUPC||0,win:w,moves,hp:team.hp/team.max,wave,obj:typeof starObj==='function'?starObj():null};return _fin(w,r)};
const idle=()=>new Promise(res=>{const k=()=>{if(window.__R||!busy)res();else ST(k,0)};k()});
const tick=()=>new Promise(r=>ST(r,0));
/* stima del danno di una catena */
function est(ch){const g=ch.map(G);let col=null,n=0,sk=0,pot=0;for(const q of g){if(q.t==='n'){col=q.el;n++}else if(q.t==='r')n++;else{sk++;if(q.k==='potion')pot++}}
 if(!col)return-1;const f=curTarget();const hs=TEAM.filter(u=>u.el===col);let a=hs.reduce((s,u)=>s+u.atk,0);if(f&&f.weak===col)a*=1.5;
 const avg=TEAM.reduce((s,u)=>s+u.atk,0)/4;return a*n+sk*avg*5+(pot&&team.hp<team.max*.55?team.max*.2*pot:0)+n*avg*.3}
function allChains(maxL){const out=[];const rec=()=>{if(validChain(chain))out.push(chain.slice());if(chain.length>=maxL)return;const L=chain[chain.length-1];for(const q of nb(...L)){if(canAdd(q)){chain.push(q);rec();chain.pop()}}};
 for(const[c,r]of CELLS){const g=grid[c][r];if(!g||g.t==='x'||g.lk>0)continue;chain=[[c,r]];rec()}chain=[];return out}
function pickGood(){const all=allChains(7);let best=null,bs=-1;for(const c of all){const s=est(c);if(s>bs){bs=s;best=c}}return best}
function pickCasual(){const all=allChains(5);if(!all.length)return null;let best=null,bs=-1;for(let k=0;k<3;k++){const c=all[Math.random()*all.length|0];const s=est(c);if(s>bs){bs=s;best=c}}return best}
function wantSkill(u,good){if(u.cd>0)return false;if(!good)return true;const id=u.sk.id;
 if(id==='heal')return team.hp<team.max*.6;if(id==='guard')return alive().some(f=>f.turns<=1);if(id==='aura')return team.hp>team.max*.3;return true}
async function fight(i,good){window.__R=null;window.__SUPC=0;stageIdx=i;startStage(i);await idle();let guardN=0;
 while(!window.__R&&guardN++<400){
  const u=TEAM.find(u=>wantSkill(u,good));if(u){await useSkill(u);await idle();continue}
  const c=good?pickGood():pickCasual();if(!c){await tick();continue}
  await resolve(c);await idle()}
 await tick();return window.__R||{win:0,moves,hp:0,stuck:1}}
/* ===== giocatore automatico: squadra, equipaggiamento, negozio, buste, evoluzioni ===== */
const pw=h=>{const st=S.heroes[h.id],c=CURVES[hkey(h)],m=EVM[hev(h)]*VER[hver(h)].b;return(c.atk[st.lv-1]*4+c.hp[st.lv-1]/8)*m+(h.ps?20:0)};
function autoTeam(){const own=HEROES.filter(owned).sort((a,b)=>pw(b)-pw(a));const nt=own.slice(0,4).map(h=>h.id);S.team.forEach(id=>{if(!nt.includes(id))S.heroes[id].eq=S.heroes[id].eq.map(()=>null)});S.team=nt}
function autoEquip(){for(const id of S.team){const h=HERO[id],st=S.heroes[id];for(let k=0;k<8;k++){const cu=st.eq[k]&&invItem(st.eq[k]);let best=null,bv=cu?itemVal(cu,h):-1;
  for(const x of S.inv){if(equippedBy(x.u))continue;const it=invItem(x.u);if(slotOf(it)!==k)continue;if(it.cls&&it.cls!==h.cls&&k===0)continue;const v=itemVal(it,h);if(v>bv){bv=v;best=x.u}}
  if(best!=null)equipOn(h,best)}}}
function autoFuse(){let did=1;while(did){did=0;for(const id of [...new Set(S.inv.map(x=>x.id))]){if(ITEM[id].g<2&&maxCh()>2)continue;if(canEvolveItem(id)&&S.gold-itemEvoCost(id).g>=0){doEvolveItem(id);did=1}}}}
function autoBuy(reserve){const list=shopList().map(id=>ITEM[id]);let tries=0;
 while(tries++<20){let best=null,bv=0;
  for(const it of list){if(it.price>S.gold-reserve)continue;const k=slotOf(it);for(const id of S.team){const h=HERO[id];if(it.cls&&it.cls!==h.cls&&k===0)continue;const cu=S.heroes[id].eq[k]&&invItem(S.heroes[id].eq[k]);
    const gain=itemVal({...it,s:0},h)-(cu?itemVal(cu,h):0);if(gain>0&&gain/it.price>bv){bv=gain/it.price;best=it}}}
  if(!best)break;S.gold-=best.price;S.inv.push({u:S.uid++,id:best.id});autoEquip()}}
function autoEvolve(){for(const h of HEROES.filter(owned))while(canEvolve(h))doEvolve(h)}
function openPacks(){const c=ensureC();let n=0;while(c.hg>=12){c.hg-=12;n++}n+=window.__freePacks||0;window.__freePacks=0;
 for(let k=0;k<n;k++){const P=PACKS[Math.min(2,Math.floor((maxCh()-1)/4))];const r=rollPack(P.id);r.cards.forEach(card=>card&&grant(card));c.opened++}
 return n}
let simDay=0,battles=0;const PERDAY=window.__perDay||14;
async function newDay(){simDay++;window.__freePacks=(window.__freePacks||0)+2;const c=ensureC();c.hg+=4;addDia(DIA_GAIN.daily);
 if(typeof dayRw==='function'){const d=dS();d.streak++;const n=d.streak,i=(n-1)%7,w=Math.floor((n-1)/7);for(const rw of dayRw(i,w))await giveRw(rw);if(n%7===0)for(const rw of weekRw(w))await giveRw(rw)}}
async function step(){battles++;if(battles%PERDAY===0)await newDay();openPacks();autoEvolve();autoFuse();autoTeam();autoEquip();autoBuy(window.__reserve||0);autoEquip();
 if(typeof dia==='function'&&dia()>=DIA_COST.obsidian+60&&window.__obs){spendDia(DIA_COST.obsidian);const it=giveItem(rollGrade([[3,70],[4,25],[5,5]]));autoEquip()}}
function snap(){const t=S.team.map(id=>{const h=HERO[id],s=stats(h);return{id,lv:S.heroes[id].lv,ev:hev(h),atk:s.atk,hp:s.hp}});return{team:t,atk:Math.round(t.reduce((a,x)=>a+x.atk,0)/4),hp:t.reduce((a,x)=>a+x.hp,0),gold:S.gold,dia:S.dia,inv:S.inv.length}}
window.__campaign=async(o={})=>{const good=o.good!==false,log=[];S.seen=S.seen||{};STAGES.forEach(s=>{S.seen[s.id+'p']=1;S.seen[s.id+'o']=1});
 const last=o.to!=null?o.to:STAGES.length-1;
 window.__snaps=window.__snaps||{};for(let i=o.from||0;i<=last;i++){const s=STAGES[i];let att=0,wins=0,farm=0,res=null,mv=[],hp=[];await step();autoTeam();autoEquip();const pre=snap();window.__snaps[i]=JSON.stringify(S);
  while(att<(o.maxAtt||14)){if(att)await step();att++;res=await fight(i,good);if(res.win){wins++;mv.push(res.moves);hp.push(res.hp);break}
   if(att%2===0&&i>0){for(let k=0;k<2;k++){await step();const r2=await fight(i-1,good);farm++}}}
  log.push({sup:res&&res.sup,id:s.id,boss:s.boss,att,farm,win:wins,mv:mv[0],hp:hp.length?Math.round(hp[0]*100):null,stars:S.stars[s.id]||0,pre,battles,day:simDay});
  console.log('LV '+s.id+' tent.'+att+' vinto:'+wins+' mosse:'+mv[0]+' supreme:'+(res&&res.sup));
  if(!wins&&o.stopOnFail)break}
 return log};
/* prova ripetuta di un livello con uno stato dato */
window.__trial=async(i,n,good,snap)=>{const out=[];const keep=snap||JSON.stringify(S);for(let k=0;k<n;k++){S=JSON.parse(keep);migrate();const r=await fight(i,good);out.push({win:r.win,moves:r.moves,hp:Math.round(r.hp*100)/100})}S=JSON.parse(keep);migrate();return out};
window.__scale=(i,a,b)=>{const st=STAGES[i];if(!st.base)st.base=JSON.stringify(st.waves);const w=JSON.parse(st.base);w.flat().forEach(f=>{f.hp=Math.max(100,Math.round(f.hp*a/50)*50);f.atk=Math.max(10,Math.round(f.atk*b/10)*10)});st.waves=w};
})();
