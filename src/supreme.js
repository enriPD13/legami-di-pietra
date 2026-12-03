/* ================= MOSSA SUPREMA =================
   Si aggiunge all'abilità attiva. Ce l'hanno i personaggi di rarità Oro e Platino; gli altri la sbloccano a Evoluzione 4.
   Ogni personaggio ha un anello di carica (ai piedi della chibi) che si riempie con una condizione sua.
   Quando l'anello è pieno, alla fine della mossa parte da sola: scena a tutto schermo (si salta toccando), poi l'effetto.
   La prima volta per personaggio la scena è completa, poi è in versione rapida. */
const SUP={
 brace:{n:'Fenice Ardente',k:'el',el:'fire',need:18,c:['#ff4a1a','#ffcf3a'],p:'fire',d:'Riempi con 18 gemme rosse. Colpisce tutti (ATK ×7) e li incendia per 3 turni.'},
 aurea:{n:'Colpo Grosso',k:'skill',need:3,c:['#ffcf3a','#2a1a05'],p:'gold',d:'Riempi usando 3 abilità. Colpo al bersaglio (ATK ×6) e critici garantiti per 2 turni.'},
 silvana:{n:'Spine della Foresta',k:'el',el:'earth',need:15,c:['#3fbf5c','#c6ff7a'],p:'leaf',d:'Riempi con 15 gemme verdi. Colpisce tutti (ATK ×3) e li avvelena per 4 turni.'},
 nerea:{n:'Marea Sacra',k:'el',el:'water',need:15,c:['#2a8aff','#9af0ff'],p:'water',d:'Riempi con 15 gemme blu. Cura il 15%, poi il 6% a turno per 4 turni, e libera la board.'},
 bramante:{n:'Carica dei Mulini',k:'hit',need:4,c:['#ffd36a','#6a8aff'],p:'light',d:'Riempi subendo 4 attacchi. Colpo al bersaglio (ATK ×7) e dimezza i 3 attacchi successivi.'},
 cesare:{n:'Veni, Vidi, Vici',k:'combo',need:2,c:['#d4202a','#ffd36a'],p:'gold',d:'Riempi facendo 2 volte una Combo 2. Colpisce tutti (ATK ×3) e la squadra fa +30% danni per 3 turni.'},
 cleopatra:{n:'Sguardo della Regina',k:'rb',need:3,c:['#1a8aff','#ffd36a'],p:'water',d:'Riempi con 3 catene che usano l\'arcobaleno. Colpisce tutti (ATK ×3) e i nemici aspettano 2 turni in più.'},
 elena:{n:'Mille Navi',k:'weak',need:5,c:['#ffd36a','#ffffff'],p:'petal',d:'Riempi colpendo 5 volte una debolezza. Pioggia di lance su tutti (ATK ×6).'},
 tomoe:{n:'Ultima Freccia',k:'long',need:3,c:['#ff2a5a','#ffd0e0'],p:'petal',d:'Riempi con 3 catene da 6 gemme o più. Un colpo che ignora la difesa (ATK ×11).'},
 kaori:{n:'Pugno del Drago',k:'low',v:.4,c:['#ff5a1a','#ffe27a'],p:'fire',d:'Si carica quando la squadra scende sotto il 40% di vita. Tre colpi (ATK ×3,5) e cura del 15%.'},
 rancore:{n:'Notte Eterna',k:'low',v:.3,c:['#1a3a1a','#7dff4a'],p:'neon',d:'Si carica quando la squadra scende sotto il 30% di vita. Per 2 turni non si può cadere, rigenera il 5% a turno, colpo (ATK ×5).'},
 vipra:{n:'Virus',k:'clean',need:4,c:['#ff2ad5','#2ad5ff'],p:'neon',d:'Riempi rimuovendo 4 sigilli, muri o bombe. Libera la board e avvelena tutti per 4 turni.'},
 grifo:{n:'Furia degli Artigli',k:'el',el:'earth',need:14,c:['#9a3aff','#ff8a2a'],p:'leaf',d:'Riempi con 14 gemme verdi. Raffica di 6 tagli su nemici a caso (ATK ×2,2): ogni taglio ha il 50% di probabilità di far sanguinare per 3 turni.'},
 ix9:{n:'Protocollo Omega',k:'colors',need:4,c:['#ffffff','#6ad0ff'],p:'light',d:'Riempi attaccando con tutti e 4 i colori. Cinque raffiche laser (ATK ×2,5 ciascuna).'}};
const supOk=h=>!!SUP[h.id]&&(hr(h)>=3||hev(h)>=3);
let SUPS={};
function supReset(){SUPS={atk:0,crit:0,und:0,hot:0,hotv:0,wave:-1};TEAM.forEach(u=>{u.sp=0;u.spc=0;u.spCol=new Set();u.spLow=0;u.spM=1;u.supOn=supOk(u.h)})}
const supAtkM=()=>SUPS.atk>0?1.3:1,supCritOn=()=>SUPS.crit>0;
function supAdd(u,v){if(!u.supOn||u.sp>=1)return;const s=SUP[u.id];u.spc+=v;u.sp=Math.min(1,u.spc/(s.need*u.spM));if(u.sp>=1)float(u.pos[0],u.pos[1]-130,'Suprema pronta!','#ffe27a',1)}
function supEv(k,o={}){if(!TEAM.length)return;TEAM.forEach(u=>{if(!u.supOn)return;const s=SUP[u.id];
 if(s.k==='el'&&k==='move')supAdd(u,o.counts[s.el]||0);
 if(s.k==='skill'&&k==='skill')supAdd(u,1);
 if(s.k==='hit'&&k==='hit')supAdd(u,1);
 if(s.k==='combo'&&k==='move'&&o.combo>=2)supAdd(u,1);
 if(s.k==='rb'&&k==='move'&&o.rb)supAdd(u,1);
 if(s.k==='weak'&&k==='weak')supAdd(u,1);
 if(s.k==='long'&&k==='move'&&o.len>=6)supAdd(u,1);
 if(s.k==='clean'&&k==='clean')supAdd(u,o.n||1);
 if(s.k==='colors'&&k==='move'&&u.sp<1){Object.keys(o.counts).forEach(e=>u.spCol.add(e));u.spc=u.spCol.size;u.sp=Math.min(1,u.spc/(4*u.spM));if(u.sp>=1)float(u.pos[0],u.pos[1]-130,'Suprema pronta!','#ffe27a',1)}
 if(s.k==='low'&&!u.spLow){const r=team.hp/team.max;u.sp=Math.max(u.sp,Math.min(.99,(1-r)/(1-s.v)));if(r<s.v&&team.hp>0){u.sp=1;u.spLow=1}}})}
const gimCount=()=>CELLS.filter(([c,r])=>{const g=grid[c][r];return g&&(g.lk>0||g.bn>0||g.t==='x')}).length;
/* anello ai piedi della chibi */
function supRing(u,x,y){if(!u.supOn)return;const s=SUP[u.id],full=u.sp>=1;ctx.save();ctx.translate(x,y+2);ctx.scale(1,.28);
 ctx.lineWidth=full?9:6;ctx.strokeStyle='#0008';ctx.beginPath();ctx.arc(0,0,40,0,7);ctx.stroke();
 if(u.sp>0){const g=ctx.createLinearGradient(-40,0,40,0);g.addColorStop(0,s.c[0]);g.addColorStop(1,s.c[1]);if(full){/* alone senza shadowBlur (pesante su iPhone): tratto largo semitrasparente */ctx.save();ctx.globalAlpha=.35+.15*Math.sin(t/5);ctx.strokeStyle=s.c[1];ctx.lineWidth=22;ctx.beginPath();ctx.arc(0,0,40,0,7);ctx.stroke();ctx.restore()}ctx.strokeStyle=g;
  ctx.beginPath();ctx.arc(0,0,40,Math.PI/2,Math.PI/2+Math.PI*2*u.sp);ctx.stroke()}ctx.restore()}
/* effetti di stato a fine turno del giocatore */
async function supTick(){let any=0;
 for(const f of alive())if(f.dot&&f.dot.length){let d=0;f.dot.forEach(o=>{d+=o.v;o.t--});f.dot=f.dot.filter(o=>o.t>0);if(d){hitFoe(f,Math.round(d),f.dotEl||'earth');float(f.x,f.y-f.h-20,f.dotN||'Veleno','#c6ff7a');any=1}}
 if(SUPS.hot>0&&team.hp<team.max){const v=Math.round(team.max*SUPS.hotv);team.hp=Math.min(team.max,team.hp+v);float(150,395,'+'+v,'#8dffb0');SUPS.hot--;any=1}else if(SUPS.hot>0)SUPS.hot--;
 ['atk','crit','und'].forEach(k=>{if(SUPS[k]>0)SUPS[k]--});if(any)await sleep(350)}
function supDot(f,v,t,el,n){f.dot=f.dot||[];f.dot.push({v,t});f.dotEl=el;f.dotN=n}
function supClean(){let n=0;CELLS.forEach(p=>{const g=G(p);if(g.lk||g.bn||g.t==='x'){g.lk=0;g.bn=0;if(g.t==='x'){g.t='n';g.el=ELS[Math.random()*4|0];delete g.hp}n++;burst(cx(p[0]),cy(...p),'#9af0ff',10,3)}});return n}
async function supDo(u){const s=SUP[u.id],a=u.atk*supAtkM(),f=curTarget(),all=alive();u.lunge=1;shake=16;flash=1;
 const hitAll=m=>all.forEach(q=>{fx.push({t:'slash',x:q.x,y:q.y-q.h*.5,l:1});hitFoe(q,dmgVs(q,a*m,u.el),u.el,1)});
 switch(u.id){
  case'brace':hitAll(7);all.forEach(q=>supDot(q,Math.round(a*1.2),3,'fire','Bruciatura'));break;
  case'aurea':if(f)hitFoe(f,dmgVs(f,a*6,u.el),u.el,1);SUPS.crit=3;float(150,340,'Critici garantiti','#ffe27a',1);break;
  case'silvana':hitAll(3);all.forEach(q=>supDot(q,Math.round(a*1.5),4,'earth','Veleno'));break;
  case'nerea':{const v=Math.round(team.max*.15);team.hp=Math.min(team.max,team.hp+v);float(150,360,'+'+v,'#8dffb0',1);SUPS.hot=4;SUPS.hotv=.06;supClean();break}
  case'bramante':if(f)hitFoe(f,dmgVs(f,a*7,u.el),u.el,1);guard+=3;float(150,340,'Barriera ×3','#fff3b0',1);break;
  case'cesare':hitAll(3);SUPS.atk=4;float(150,340,'+30% danni','#ffd36a',1);break;
  case'cleopatra':hitAll(3);all.forEach(q=>{q.turns+=2;float(q.x,q.y-q.h-20,'+2','#ffd0f6',1)});break;
  case'elena':for(let k=0;k<3;k++){all.filter(q=>!q.dead).forEach(q=>hitFoe(q,dmgVs(q,a*2,u.el),u.el,1));shake=10;await sleep(160)}break;
  case'tomoe':if(f)hitFoe(f,dmgVs({...f,def:0},a*11,u.el),u.el,1);break;
  case'kaori':for(let k=0;k<3;k++){const g=curTarget();if(!g)break;hitFoe(g,dmgVs(g,a*3.5,u.el),u.el,1);shake=12;await sleep(170)}{const v=Math.round(team.max*.15);team.hp=Math.min(team.max,team.hp+v);float(150,360,'+'+v,'#8dffb0',1)}break;
  case'rancore':SUPS.und=3;SUPS.hot=3;SUPS.hotv=.05;if(f)hitFoe(f,dmgVs(f,a*5,u.el),u.el,1);float(150,340,'Non può cadere','#7dff4a',1);break;
  case'vipra':supClean();all.forEach(q=>supDot(q,Math.round(a*1.6),4,'water','Virus'));float(240,470,'Board ripulita','#ff6ad5',1);break;
  case'grifo':for(let k=0;k<6;k++){const l=alive();if(!l.length)break;const q=l[Math.random()*l.length|0];fx.push({t:'arrow',x0:u.pos[0],y0:u.pos[1]-40,x1:q.x,y1:q.y-q.h*.5,col:'#c07aff',l:1});hitFoe(q,dmgVs(q,a*2.2,u.el),u.el,1);if(Math.random()<.5){supDot(q,Math.round(a*.6),3,'earth','Sanguina');float(q.x,q.y-q.h-30,'Sanguina','#ff6a8a',1)}shake=8;await sleep(110)}break;
  case'ix9':for(let k=0;k<5;k++){const l=alive();if(!l.length)break;const q=l[Math.random()*l.length|0];fx.push({t:'arrow',x0:u.pos[0],y0:u.pos[1]-50,x1:q.x,y1:q.y-q.h*.5,col:'#6ad0ff',l:1});hitFoe(q,dmgVs(q,a*2.5,u.el),u.el,1);await sleep(120)}break}
 TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,s.c[1],10,4));await sleep(450)}
/* dopo ogni mossa: parte la Suprema di chi è carico, una alla volta */
async function supAfterMove(){if(!TEAM.length)return;for(const u of TEAM){if(!u.supOn||u.sp<1||!alive().length||SUPS.wave===wave)continue;SUPS.wave=wave;u.sp=0;u.spc=0;u.spCol=new Set();u.spM*=2;await supCut(u);await supDo(u)}}
/* ---- la scena a tutto schermo ---- */
const SUP_ART=new Set(['aurea','brace','bramante','cesare','cleopatra','elena','ix9','kaori','nerea','rancore','silvana','tomoe','vipra']);
const supArt=h=>SUP_ART.has(h.id)?'img/sup_'+h.id+'.jpg':heroArt(h);
function supCut(u){return new Promise(res=>{if(window.__NOSUPCUT){res();return}const s=SUP[u.id],h=u.h;S.supSeen=S.supSeen||{};const full=!S.supSeen[h.id];S.supSeen[h.id]=1;save();
 const el=document.createElement('div');el.className='supov p-'+s.p+(full?' full':' quick');el.style.setProperty('--c1',s.c[0]);el.style.setProperty('--c2',s.c[1]);
 const parts=Array.from({length:full?34:18},(_,i)=>`<i style="--x:${(Math.random()*100).toFixed(1)}%;--d:${(.6+Math.random()*1.4).toFixed(2)}s;--dl:${(Math.random()*.8).toFixed(2)}s;--s:${(.5+Math.random()*1.3).toFixed(2)}"></i>`).join('');
 el.innerHTML=`<div class="supbg"></div><div class="suplines"></div><div class="supparts">${parts}</div>
  <div class="supart"><img src="${supArt(h)}" alt=""></div>
  <div class="supban"><small>${esc(h.name)} · Mossa Suprema</small><b>${esc(s.n)}</b></div><div class="supflash"></div>`;
 document.body.appendChild(el);let done=false;const end=()=>{if(done)return;done=true;el.classList.add('out');setTimeout(()=>{el.remove();res()},220)};
 el.onclick=end;setTimeout(end,full?2700:1500)})}
/* descrizione nella scheda del personaggio */
function supInfo(h){const s=SUP[h.id];if(!s)return'';const ok=supOk(h);return`<div class="supinfo"><b>✦ Mossa Suprema: ${esc(s.n)}</b>${ok?'':' <span class="note">(si sblocca a Evoluzione 4)</span>'}<small>${esc(s.d)}</small></div>`}
