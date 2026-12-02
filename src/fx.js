/* ---- effetti grafici: apertura buste in stile GCC Pocket, scoperta del bottino, fusione delle carte ----
   Apertura busta: 1) carosello 3D di buste che ruota, scegli quella che vuoi; 2) la busta scelta viene al centro;
   3) scorri il dito lungo la linea luminosa per tagliarla; 4) le carte escono dalla busta e si girano una alla volta
   (rarità sotto la carta, effetti più ricchi per le rare); 5) «Risultati apertura» con le 5 carte distribuite. */
const PKN=10;
function packArts(P){const l=CARDS.filter(c=>c.pack.includes(P.id)&&c.img&&(c.t==='hero'||c.t==='boss'||c.r>=4)&&cardOk(c)).sort((a,b)=>b.r-a.r);
 const out=[];l.forEach(c=>{if(out.length<3&&!out.includes(c.img))out.push(c.img)});if(!out.length)out.push('img/'+P.img);return out}
function bpk(P,art,o={}){return`<div class="bpk${o.cls?' '+o.cls:''}" style="--c1:${P.c1};--c2:${P.c2}"${o.attr||''}><div class="bpk-top"><span></span></div><div class="bpk-body"><span class="bpk-logo">Legami di Pietra</span><span class="bpk-art" style="background-image:url(${art})"></span><b class="bpk-n">${esc(P.n.replace(/^Busta (della |dei |degli |delle )?/,''))}</b><span class="bpk-sheen"></span></div><div class="bpk-bot"></div></div>`}
let carRAF=0;
function openPack(i){const c=ensureC();if(c.pst<H12)return;const P=PACKS[i],arts=packArts(P),ov=$('pkov');
 ov.innerHTML=`<div class="carw"><p class="carh">Scegli una di queste buste</p><div class="car3d"><div class="ring">${Array.from({length:PKN},(_,k)=>bpk(P,arts[k%arts.length],{attr:` data-k="${k}"`})).join('')}</div></div><p class="hint">Trascina per far girare le buste · tocca quella che vuoi</p><button type="button" class="btn2 pkx" id="pkx">Annulla</button></div>`;
 ov.classList.add('on');ov.onclick=null;
 const ring=ov.querySelector('.ring'),items=[...ring.children],step=360/PKN,R=Math.round(150/(2*Math.tan(Math.PI/PKN))+46);
 let ang=0,vel=.35,drag=null,moved=0,target=null,t0=performance.now();
 const draw=()=>{if(!ring.isConnected||!ring.getClientRects().length){cancelAnimationFrame(carRAF);return}
  if(target!==null){const d=target-ang;ang+=d*.12;if(Math.abs(d)<.3){ang=target;choose()}}else if(!drag){ang+=vel;vel+=(.35-vel)*.02}
  ring.style.transform=`translateZ(${-R}px) rotateY(${-ang}deg)`;
  items.forEach((el,k)=>{let a=((k*step-ang)%360+540)%360-180;const f=Math.cos(a*Math.PI/180);el.style.transform=`rotateY(${k*step}deg) translateZ(${R}px)`;el.style.filter=`brightness(${.45+.55*Math.max(0,f)})`;el.style.zIndex=Math.round(f*100)+100});
  carRAF=requestAnimationFrame(draw)};
 cancelAnimationFrame(carRAF);draw();
 const w=ov.querySelector('.car3d');
 w.addEventListener('pointerdown',e=>{if(target!==null)return;drag={x:e.clientX,a:ang,t:performance.now()};moved=0;w.setPointerCapture(e.pointerId)});
 w.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));const na=drag.a-dx*.45;vel=(na-ang)*.6;ang=na});
 w.addEventListener('pointerup',e=>{if(!drag)return;const was=drag;drag=null;if(moved>8)return;
  const el=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.closest&&x.closest('.bpk[data-k]'));const pk=el&&el.closest('.bpk[data-k]');if(!pk)return;
  const k=+pk.dataset.k;let d=((k*step-ang)%360+540)%360-180;target=ang+d;sel=k});
 let sel=0;
 const choose=()=>{if(target===null)return;target=null;cancelAnimationFrame(carRAF);pickPack(i,arts[sel%arts.length])};
 $('pkx').onclick=e=>{e.stopPropagation();cancelAnimationFrame(carRAF);ov.classList.remove('on');ov.innerHTML=''}}
function pickPack(i,art){const P=PACKS[i],ov=$('pkov');
 ov.innerHTML=`<div class="cutw">${bpk(P,art,{cls:'big in'})}<p class="hint cuth">Scorri lungo la linea luminosa per aprire la busta</p><div class="row2"><button type="button" class="btn2" id="pkback">↩ Cambia busta</button></div></div>`;
 const pk=ov.querySelector('.bpk'),top=pk.querySelector('.bpk-top'),line=top.querySelector('span');
 $('pkback').onclick=()=>openPack(i);
 let st=null,done=false;
 const cut=()=>{if(done)return;done=true;line.style.setProperty('--p',1);
  /* solo ora la busta viene consumata e le carte estratte */
  const c=ensureC();if(c.pst<H12){ov.classList.remove('on');return}c.pst-=H12;c.pts+=5;c.opened++;const res=rollPack(P.id);
  if(c.firstFree){c.firstFree=0;res.cards[4]=CARDS.find(x=>x.id==='p:lumen')}
  const got=res.cards.map(card=>({card,...grant(card)}));c.dm.opened=(c.dm.opened||0)+1;mission('open1');if(c.dm.opened>=2)mission('open2');save();
  pk.classList.add('cut');ov.querySelector('.cuth').textContent=res.rare?'✦ Busta rara! ✦':'';ov.querySelector('.row2').remove();
  burstFx(ov,pk.getBoundingClientRect(),res.rare?'#ffe27a':'#ffffff',26,.15);
  setTimeout(()=>{pk.classList.add('drop');const stack=document.createElement('div');stack.className='rise';stack.innerHTML=Array.from({length:5},(_,j)=>`<div class="cback" style="--j:${j}"></div>`).join('');ov.querySelector('.cutw').appendChild(stack)},550);
  setTimeout(()=>cardReveal(got,{pack:1}).then(()=>packResults(got)),1500)};
 pk.addEventListener('pointerdown',e=>{const r=pk.getBoundingClientRect();st={x0:r.left,w:r.width,max:0};pk.setPointerCapture(e.pointerId)});
 pk.addEventListener('pointermove',e=>{if(!st||done)return;const p=Math.max(0,Math.min(1,(e.clientX-st.x0)/st.w));st.max=Math.max(st.max,p);line.style.setProperty('--p',st.max);if(st.max>.8)cut()});
 pk.addEventListener('pointerup',()=>{if(!done&&st&&st.max<.8){line.style.setProperty('--p',0);pk.classList.add('nudge');setTimeout(()=>pk.classList.remove('nudge'),500)}st=null})}
function burstFx(root,r,col,n=20,dur=.1){for(let k=0;k<n;k++){const s=document.createElement('i');s.className='bfx';s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height*dur}px;--a:${Math.random()*360}deg;--d:${60+Math.random()*120}px;background:${col}`;root.appendChild(s);setTimeout(()=>s.remove(),900)}}
/* rivelazione carta per carta: dorso → giro 3D → rarità sotto la carta; tocca o scorri per la successiva */
function cardReveal(list,o={}){return new Promise(res=>{const ov=$('pkov');let k=0,busy=false;ov.classList.add('on');ov.onclick=null;
 const show=()=>{if(k>=list.length){ov.onclick=null;if(!o.pack){ov.classList.remove('on');ov.innerHTML=''}res();return}
  const g=list[k],r=g.card.r,left=list.length-k-1,hi=r>=4,top=r>=5;busy=true;
  ov.innerHTML=`<div class="crv${hi?' hi':''}${top?' top':''}">${o.title?`<h2 class="crt">${esc(o.title)}</h2>`:''}${o.pack?`<p class="crt2">Tocca la carta per passare alla successiva</p>`:''}
   <div class="crs">${hi?'<div class="crays"></div>':''}${Array.from({length:Math.min(left,4)},(_,j)=>`<div class="cback ghost" style="--j:${j+1}"></div>`).join('')}
    <div class="crc${o.chest&&k===0?' fall':''}"><div class="crf">${cardFace(g.card,{isNew:g.isNew})}</div><div class="cback crb"></div></div></div>
   <div class="crr r${r}"><span>${RAR[r].s}</span><b>${esc(RAR[r].n)}</b></div>
   <p class="hint">${esc(g.card.n)}${g.note?' · '+esc(g.note):''}${list.length>1?`<br>${k+1} / ${list.length}`:'<br><small>Tocca per continuare</small>'}</p>${list.length>1?'<button type="button" class="linkb crskip" id="crskip">Salta ›</button>':''}</div>`;
  const cc=ov.querySelector('.crc');setTimeout(()=>{cc.classList.add('flip');if(hi)burstFx(ov,cc.getBoundingClientRect(),top?'#ffe27a':'#c89bff',top?34:18,.5)},o.chest&&k===0?700:hi?650:250);
  setTimeout(()=>busy=false,hi?1300:700);
  if($('crskip'))$('crskip').onclick=e=>{e.stopPropagation();k=list.length;show()};k++};
 const next=()=>{if(busy)return;const cc=ov.querySelector('.crc');if(cc){cc.classList.add('away');busy=true;setTimeout(show,260)}else show()};
 let sx=null;ov.onpointerdown=e=>{sx=e.clientX};ov.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)next();sx=null};
 ov.onclick=e=>{if(e.target.closest('button'))return;next()};show()})}
function packResults(got){const ov=$('pkov');ov.onpointerdown=ov.onpointerup=null;const offs=offersFor(got.map(g=>g.card)),evs=[...new Set(got.filter(g=>g.card.t==='hero').map(g=>g.card.hero))].filter(id=>canEvolve(HERO[id]));
 ov.innerHTML=`<div class="sum"><h2>Risultati apertura</h2><div class="sumg">${got.map((g,k)=>`<div class="deal" style="--k:${k}">${cardFace(g.card,{isNew:g.isNew})}</div>`).join('')}</div><p class="note">+5 Punti Busta · totale ${ensureC().pts}${got.filter(g=>g.isNew).length?` · +${got.filter(g=>g.isNew).length} Livello Collezione`:''}</p>${offersHTML(offs,'p')}${evs.length?`<p class="note evnote">Puoi evolvere: ${evs.map(id=>esc(HERO[id].name)).join(', ')} (Carte → tocca la carta → Evolvi)</p>`:''}<button type="button" class="btn" id="pkok">OK</button></div>`;
 ov.onclick=null;bindOffers(ov,offs,'p');$('pkok').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';renderBuste()}}
/* ---- evoluzione in stile Marvel Snap: carta inclinata, fascia obliqua con il nome del grado, fulmini,
   lampo bianco, carta nuova con bordo al neon, distintivo «Grado aumentato» e pulsante «Ottimo!» ---- */
const GRADEC=['#b9b9c8','#4fd16a','#4a9bff','#b06aff','#ff9a2a','#ff4a5a','#ffffff'];
function bolts(n=5){let out='';for(let b=0;b<n;b++){const sx=Math.random()<.5?-10:110,sy=10+Math.random()*80;let x=sx,y=sy,pts=`${x},${y}`;for(let k=0;k<7;k++){x+=(50-sx)/7+(Math.random()-.5)*14;y+=(Math.random()-.5)*16;pts+=` ${x.toFixed(1)},${y.toFixed(1)}`}
 out+=`<polyline points="${pts}" style="--d:${(b*.13).toFixed(2)}s"/>`}return`<svg class="evbolt" viewBox="0 0 100 100" preserveAspectRatio="none">${out}</svg>`}
function evoAnim(html,title,sub,o={}){return new Promise(res=>{const el=document.createElement('div');el.className='snp';const g=Math.min(6,o.grade||0),col=GRADEC[g];
 const big=String(title).replace(/!$/,'').toUpperCase();
 el.style.setProperty('--gc',col);
 el.innerHTML=`<div class="snbg"></div><div class="snparts">${Array.from({length:26},(_,i)=>`<i style="--x:${(Math.random()*100).toFixed(1)}%;--y:${(Math.random()*100).toFixed(1)}%;--t:${(1+Math.random()*1.6).toFixed(2)}s;--dl:${(Math.random()*1.2).toFixed(2)}s"></i>`).join('')}</div>
  <div class="snlab">${esc(big)}!</div>
  <div class="snstage"><div class="sncard">${o.from?`<div class="snold">${o.from}</div>`:''}<div class="snnew">${html}</div><div class="snwhite"></div></div>${bolts(6)}</div>
  <div class="snban"><span>${esc(big)}!</span></div>
  <div class="snfoot"><div class="snhex"></div><div class="snbadge"><small>${o.item?'Stelle aumentate':o.from?'Grado aumentato':'Ottenuto'}</small><b>${esc(big)}!</b></div><p class="snsub">${esc(sub)}${o.n?` · ${o.n} copie fuse`:''}</p><button type="button" class="snok">Ottimo!</button></div>`;
 document.body.appendChild(el);
 const at=(ms,c)=>setTimeout(()=>el.classList.add(c),ms);
 requestAnimationFrame(()=>el.classList.add('a1'));at(380,'a2');at(1350,'a3');at(1750,'a4');at(2300,'a5');
 const end=()=>{if(!el.isConnected)return;el.classList.add('out');setTimeout(()=>{el.remove();if(o.cl)clGain(o.cl).then(res);else res()},250)};
 el.querySelector('.snok').onclick=e=>{e.stopPropagation();end()};setTimeout(()=>{el.onclick=end},2400)})}
/* ---- Livello Collezione: ogni evoluzione e ogni carta nuova fanno salire il livello; lungo il percorso ci sono premi ---- */
const CLP_H=[0,1,2,4,6,8,10],CLP_I=[0,1,2,4],CL_STEP=5;
const clS=()=>{if(!S.cl)S.cl={xp:0,got:0};return S.cl};
function clPts(n){clS().xp+=n}
function clReward(m){const r=m%8,t=Math.floor((m-1)/8);
 const g1=Math.round(goldRef()*2/50)*50,g2=Math.round(goldRef()*3/50)*50;
 return r===1?{k:'gold',v:g1,t:`${g1.toLocaleString('it-IT')} oro`,ic:'gold'}:r===2?{k:'hg',v:2,t:'2 Clessidre busta',ic:'hg'}:r===3?{k:'card',v:[3,4],t:'Carta misteriosa',ic:'card'}:r===4?{k:'dia',v:15+5*t,t:`${15+5*t} Diamanti`,ic:'dia'}
 :r===5?{k:'gold',v:g2,t:`${g2.toLocaleString('it-IT')} oro`,ic:'gold'}:r===6?{k:'whg',v:3,t:'3 Clessidre Scelta',ic:'whg'}:r===7?{k:'card',v:[5,6],t:'Carta misteriosa rara',ic:'card2'}:{k:'item',v:Math.min(5,3+t),t:`Equipaggiamento ${GQ[Math.min(5,3+t)].n.toLowerCase()}`,ic:'item'}}
async function clClaim(m){const c=clS(),rw=clReward(m),cs=ensureC();if(c.got>=m)return;c.got=m;
 if(rw.k==='gold'){S.gold+=rw.v;setGold();toast('+'+rw.t)}else if(rw.k==='hg'){cs.hg+=rw.v;toast('+'+rw.t)}else if(rw.k==='whg'){cs.whg+=rw.v;toast('+'+rw.t)}else if(rw.k==='dia'){addDia(rw.v);setGold();toast('+'+rw.t)}
 else if(rw.k==='card'){let pool=CARDS.filter(x=>x.r>=rw.v[0]&&x.r<=rw.v[1]&&cardOk(x)&&x.t!=='item');const nw=pool.filter(x=>!cs.cards[x.id]);if(nw.length)pool=nw;const card=pool[Math.random()*pool.length|0];save();if(card){const gr=grant(card);save();await cardReveal([{card,isNew:gr.isNew,note:gr.note}],{title:'Carta misteriosa',chest:1})}}
 else if(rw.k==='item'){const it=giveItem(rw.v);save();await cardReveal([{card:CARD['i:'+it.id],isNew:S.inv.filter(x=>x.id===it.id).length===1,note:GSLOT[slotOf(it)].n}],{title:'Equipaggiamento',chest:1})}
 save()}
const clLevel=()=>clS().xp,clReady=()=>Math.max(0,Math.floor(clLevel()/CL_STEP)-clS().got);
function clTrack(anim=0){const lv=clLevel(),got=clS().got,cur=Math.floor(lv/CL_STEP),from=Math.max(1,got-1),to=Math.max(cur+6,from+8),ms=[];for(let m=from;m<=to;m++)ms.push(m);
 return`<div class="clw"><div class="clh"><b>Livello Collezione</b><button type="button" class="clx" id="clx" aria-label="Chiudi">✕</button></div>
 <div class="clpath" id="clpath"><div class="clin"><div class="clline"><i style="height:${Math.min(100,Math.max(0,(lv/CL_STEP-from+.5)/(to-from+1)*100))}%"></i></div>
 ${ms.slice().reverse().map(m=>{const rw=clReward(m),st=m<=got?'done':m*CL_STEP<=lv?'ready':'lock';return`<div class="clrow ${m%2?'l':'r'} ${st}"><span class="cldot"></span><button type="button" class="clnode" data-m="${m}"${st!=='ready'?' disabled':''}><span class="clic" style="background-image:url(img/rw_${rw.ic}.jpg)"></span><b>${esc(rw.t)}</b><small>Liv. ${m*CL_STEP}${st==='done'?' · ✔':st==='lock'?' · 🔒':' · riscatta!'}</small></button></div>`}).join('')}</div></div>
 <div class="clfoot"><div class="clhex"><span id="cllv">${lv-anim}</span></div>${clReady()?`<button type="button" class="btn" id="clall">Riscatta tutto (${clReady()})</button>`:'<p class="note">Evolvi carte e oggetti o trova carte nuove per salire di livello.</p>'}</div></div>`}
function openCL(anim=0){return new Promise(res=>{const ov=$('pkov');ov.innerHTML=clTrack(anim);ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 const p=$('clpath');const rs=[...ov.querySelectorAll('.clrow.ready')],ls=[...ov.querySelectorAll('.clrow.lock')],rd=rs.length?rs[rs.length-1]:ls[ls.length-1];if(rd)p.scrollTop=Math.max(0,rd.offsetTop-p.clientHeight*.55);
 const close=()=>{ov.classList.remove('on');ov.innerHTML='';if($('v-team').classList.contains('on'))renderTeam();res()};
 $('clx').onclick=close;
 ov.querySelectorAll('.clnode:not([disabled])').forEach(b=>b.onclick=async()=>{await clClaimUpTo(+b.dataset.m);openCL().then(res)});
 if($('clall'))$('clall').onclick=async()=>{await clClaimUpTo(Math.floor(clLevel()/CL_STEP));openCL().then(res)};
 if(anim){const orb=document.createElement('div');orb.className='clorb';orb.textContent='+'+anim;ov.appendChild(orb);
  setTimeout(()=>{let v=clLevel()-anim;const t=setInterval(()=>{v++;if($('cllv'))$('cllv').textContent=v;if(v>=clLevel())clearInterval(t)},Math.max(40,500/anim))},900)}})}
async function clClaimUpTo(m){for(let k=clS().got+1;k<=m;k++)await clClaim(k);$('pkov').classList.add('on')}
function clGain(n){if(!n)return Promise.resolve();clPts(n);save();return openCL(n)}
function clBanner(){const lv=clLevel(),nx=(Math.floor(lv/CL_STEP)+1)*CL_STEP,r=clReady();return`<button type="button" class="clban" id="clban"><span class="clhex sm"><span>${lv}</span></span><span><b>Livello Collezione</b><small>${r?`${r} premi da riscattare!`:`Prossimo premio al livello ${nx}: ${esc(clReward(Math.floor(lv/CL_STEP)+1).t)}`}</small></span><i>›</i>${r?'<em class="cldot2"></em>':''}</button>`}
{const _rt=renderTeam;renderTeam=function(){_rt();$('team').insertAdjacentHTML('afterbegin',clBanner());$('clban').onclick=()=>openCL()}}
