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
 const draw=()=>{if(!ring.isConnected){cancelAnimationFrame(carRAF);return}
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
 ov.innerHTML=`<div class="sum"><h2>Risultati apertura</h2><div class="sumg">${got.map((g,k)=>`<div class="deal" style="--k:${k}">${cardFace(g.card,{isNew:g.isNew})}</div>`).join('')}</div><p class="note">+5 Punti Busta · totale ${ensureC().pts}</p>${offersHTML(offs,'p')}${evs.length?`<p class="note evnote">Puoi evolvere: ${evs.map(id=>esc(HERO[id].name)).join(', ')} (Carte → tocca la carta → Evolvi)</p>`:''}<button type="button" class="btn" id="pkok">OK</button></div>`;
 ov.onclick=null;bindOffers(ov,offs,'p');$('pkok').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';renderBuste()}}
/* ---- fusione: le copie volano nella carta, carica di energia, lampo e nuova cornice ---- */
const GRADEC=['#b9b9c8','#4fd16a','#4a9bff','#b06aff','#ff9a2a','#ff4a5a','#ffffff'];
function evoAnim(html,title,sub,o={}){return new Promise(res=>{const el=document.createElement('div');el.className='evov2';const n=Math.min(8,o.n||0),col=GRADEC[Math.min(6,o.grade||0)];
 el.style.setProperty('--gc',col);
 el.innerHTML=`<div class="evbg"></div><div class="evring"></div><div class="evwave"></div><div class="evrays"></div>
  <div class="evc">${o.from?`<div class="evold">${o.from}</div>`:''}<div class="evnew">${html}</div></div>
  ${Array.from({length:n},(_,k)=>`<div class="evcp" style="--a:${k*360/n}deg;--k:${k}">${o.item?'<div class="cback sm"></div>':'<div class="cback sm"></div>'}</div>`).join('')}
  <div class="evtxt"><b>${esc(title)}</b><span>${esc(sub)}</span>${o.from?`<em>${n} copie fuse</em>`:''}</div>
  ${Array.from({length:30},(_,i)=>`<i class="spk" style="--a:${i*12}deg;--d:${120+Math.random()*110}px;--t:${.6+Math.random()*.5}s"></i>`).join('')}`;
 document.body.appendChild(el);const T=o.from?1:0;
 requestAnimationFrame(()=>el.classList.add('s1'));
 if(T){setTimeout(()=>el.classList.add('s2'),450);setTimeout(()=>el.classList.add('s3'),450+n*110+500)}
 const tb=T?450+n*110+1500:500;setTimeout(()=>el.classList.add('s4'),tb);
 const end=()=>{el.remove();res()};setTimeout(()=>el.onclick=end,tb+600);setTimeout(()=>{if(el.isConnected)end()},tb+4500)})}
