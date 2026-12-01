
/* ================= BUSTE E COLLEZIONE =================
   Meccanica di acquisizione ispirata ai giochi di carte digitali a buste:
   - 1 busta gratuita ogni 12 ore, massimo 2 accumulate; le Clessidre tolgono 1 ora ciascuna
   - 5 carte per busta: carte 1-3 sempre ◆, carte 4 e 5 con probabilità crescenti; 0,05% di busta rara (solo ★ e oltre)
   - 5 Punti Busta per ogni busta aperta, da scambiare con una carta precisa
   - Scelta del Destino: si sceglie 1 carta coperta tra le 5 di una busta aperta da un altro collezionista,
     consumando energia (max 5, 1 ogni 12 ore) in base alla carta più rara
   - Missioni giornaliere: completandone 3 su 5 si ricevono 4 Clessidre
   Grafica, nomi e carte sono tutti di questo gioco. */
const RAR=[null,{s:'◆',n:'Comune'},{s:'◆◆',n:'Non comune'},{s:'◆◆◆',n:'Rara'},{s:'◆◆◆◆',n:'Rarissima'},{s:'★',n:'Illustrazione'},{s:'★★',n:'Illustrazione speciale'},{s:'★★★',n:'Immersiva'},{s:'♛',n:'Corona'}];
const PTS_COST={1:35,2:70,3:150,4:500,5:400,6:1250,7:1500,8:2500};
const WP_COST=r=>r<=2?1:r===3?2:r<=5?3:r===6?4:5;
/* probabilità per slot (in %), carte 4 e 5; la busta rara usa RARE_P per tutte e 5 */
const SLOT4={2:90,3:5,4:1.666,5:2.572,6:.5,7:.222,8:.04},SLOT5={2:60,3:20,4:6.664,5:10.288,6:2,7:.888,8:.16},RARE_P={5:40,6:50,7:5,8:5};
const PACKS=[
 {id:'valle',n:'Busta della Valle',d:'Mostri della Valle, del Vulcano e delle Isole del Cielo',img:'bg_map.jpg',c1:'#2a8a4a',c2:'#ffd36a'},
 {id:'antichi',n:'Busta dei Portali Antichi',d:'Roma, Egitto, Grecia e Giappone feudale',img:'map_roma.jpg',c1:'#a0582a',c2:'#ffe7a8'},
 {id:'futuri',n:'Busta dei Portali Futuri',d:'Hoshizora, Eroi, Neon e Stazione Aurora',img:'map_neon.jpg',c1:'#5a2aa0',c2:'#6ad0ff'}];
const PACK_WORLD={valle:[1,2,3],antichi:['roma','egitto','grecia','sengoku'],futuri:['anime','heroes','neon','orbit']};
/* ---- elenco carte ---- */
const CARDS=[];const CARD={};
function addCard(c){CARDS.push(c);CARD[c.id]=c}
(()=>{const mobsByCh={};STAGES.forEach(s=>s.waves.flat().forEach(f=>{const e=EN[f.k];if(!e)return;(mobsByCh[s.ch]=mobsByCh[s.ch]||new Set()).add(f.k)}));
 const packOfCh=ch=>Object.keys(PACK_WORLD).find(p=>PACK_WORLD[p].includes(ch)||PACK_WORLD[p].some(w=>CHAPTERS[ch]&&CHAPTERS[ch].bg===w));
 const seen=new Set();
 Object.keys(CHAPTERS).map(Number).sort((a,b)=>a-b).forEach(ch=>{const p=packOfCh(ch);[...(mobsByCh[ch]||[])].forEach(k=>{if(seen.has(k))return;seen.add(k);const e=EN[k];
   addCard({id:'m:'+k,t:e.boss?'boss':'mob',r:e.boss?3:1,n:e.n,img:'img/spr_'+e.img+'.webp',pack:[p],ch,cat:'best'})})});
 ITEMS.forEach(it=>addCard({id:'i:'+it.id,t:'item',r:it.g<=2?2:it.g===3?3:4,n:it.n,item:it.id,img:ITEM_ART.has(it.id)?'img/item_'+it.id+'.jpg':null,pack:['valle','antichi','futuri'],cat:'item'}));
 const HP={brace:'valle',silvana:'valle',aurea:'antichi',nerea:'futuri',bramante:'valle',cesare:'antichi',cleopatra:'antichi',elena:'antichi',tomoe:'antichi',kaori:'futuri',rancore:'futuri',vipra:'futuri',ix9:'futuri'};
 HEROES.forEach(h=>{addCard({id:'h:'+h.id,t:'hero',r:5,n:h.name,hero:h.id,img:A[h.card||h.chibi],pack:[HP[h.id]],cat:'hero'});
  addCard({id:'x:'+h.id,t:'hero',r:7,n:h.name+' · immersiva',hero:h.id,img:A[h.card||h.chibi],pack:[HP[h.id]],cat:'spec',fx:'holo'});
  addCard({id:'c:'+h.id,t:'hero',r:8,n:h.name+' · corona',hero:h.id,img:A[h.card||h.chibi],pack:['valle','antichi','futuri'],cat:'spec',fx:'gold'})});
 [['lumen','Gufo Lumen','valle'],['collezionista','Il Collezionista','antichi'],['gnocco','Gnocco','futuri']].forEach(([k,n,p])=>addCard({id:'p:'+k,t:'npc',r:6,n,img:'img/pt_'+k+'.jpg',pack:[p],cat:'spec'}))})();
const HERO_EXP={5:400,7:1500,8:4000},HERO_DUP={5:2,7:6,8:12};
/* le carte di un personaggio escono dalle buste solo dopo averlo reclutato nella storia */
const cardOk=c=>c.t!=='hero'||owned(HERO[c.hero]);
/* ---- stato ---- */
const H12=12*3600e3,H1=3600e3,DAYKEY=t=>new Date(t-6*H1).toISOString().slice(0,10);
function ensureC(){const n=Date.now();if(!S.cs)S.cs={cards:{},pts:0,pst:2*H12,pt:n,wst:5*H12,wt:n,hg:6,whg:12,wpUsed:{},dm:null,opened:0,firstFree:1};
 const c=S.cs;if(n>c.pt){c.pst=Math.min(2*H12,c.pst+(n-c.pt));c.pt=n}if(n>c.wt){c.wst=Math.min(5*H12,c.wst+(n-c.wt));c.wt=n}
 const dk=DAYKEY(n);if(!c.dm||c.dm.day!==dk)c.dm={day:dk,done:{login:1},claimed:0};return c}
function mission(k){const c=ensureC();if(!c.dm.done[k]){c.dm.done[k]=1;save()}}
const MISS=[['login','Accedi al gioco'],['open1','Apri 1 busta'],['open2','Apri 2 buste'],['wonder','Usa 1 Scelta del Destino'],['win','Vinci 1 livello']];
const fmtT=ms=>{ms=Math.max(0,ms);const h=Math.floor(ms/H1),m=Math.floor(ms%H1/60e3),s=Math.floor(ms%60e3/1e3);return`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`};
/* ---- estrazione ---- */
function rollR(tab,rng=Math.random){const tot=Object.values(tab).reduce((a,b)=>a+b,0);let x=rng()*tot;for(const[r,p]of Object.entries(tab)){x-=p;if(x<0)return+r}return+Object.keys(tab).pop()}
function pickCard(pack,r,rng=Math.random){let pool=CARDS.filter(c=>c.r===r&&c.pack.includes(pack)&&cardOk(c));if(!pool.length)pool=CARDS.filter(c=>c.r===r&&cardOk(c));return pool[Math.floor(rng()*pool.length)]}
function rollPack(pack,rng=Math.random){if(rng()<.0005)return{rare:1,cards:[0,1,2,3,4].map(()=>pickCard(pack,rollR(RARE_P,rng),rng))};
 return{rare:0,cards:[pickCard(pack,1,rng),pickCard(pack,1,rng),pickCard(pack,1,rng),pickCard(pack,rollR(SLOT4,rng),rng),pickCard(pack,rollR(SLOT5,rng),rng)]}}
function grant(card){const c=ensureC(),isNew=!c.cards[card.id];c.cards[card.id]=(c.cards[card.id]||0)+1;let note='';
 if(card.t==='item'){S.inv.push({u:S.uid++,id:card.item});note='nell\'inventario'}
 if(card.t==='hero'){const h=HEROES.find(x=>x.id===card.hero);if(h){note=`${h.name}: +1 copia (vale ${VER[card.id[0]].v} per l'evoluzione)`}}
 return{isNew,note}}
/* ---- disegno carta ---- */
function cardFace(card,o={}){const own=card.t==='item'?itemCopies(card.item):(ensureC().cards[card.id]||0);const hh=card.t==='hero'&&HERO[card.hero],ev=(hh&&owned(hh)?evCls(hev(hh)):'')+(card.t==='item'&&itemBase(card.item)&&itemBase(card.item).s?' is'+itemBase(card.item).s:'');const img=card.t==='item'&&!card.img?`<span class="ci-ico">${icon(ITEM[card.item].k)}</span>`:`<span class="ci-img${card.t==='mob'||card.t==='boss'?' spr':''}" style="background-image:url(${card.img})"></span>`;
 return`<div class="cc r${card.r}${card.fx?' fx-'+card.fx:''}${o.small?' sm':''}${ev}">${img}<b class="cn">${esc(card.n)}</b><span class="cr">${RAR[card.r].s}</span>${o.isNew?'<span class="cnew">NUOVA</span>':''}${o.count&&own>0?`<span class="ccount">${own}</span>`:''}${hh&&owned(hh)&&hev(hh)?`<span class="cev">${EVN[hev(hh)]}</span>`:''}</div>`}
/* ---- schermata buste ---- */
let packSel=0,bTimer=null;
function renderBuste(){const c=ensureC(),n=Date.now(),avail=Math.floor(c.pst/H12),next=avail>=2?0:H12-(c.pst%H12),wh=Math.floor(c.wst/H12),wnext=wh>=5?0:H12-(c.wst%H12),P=PACKS[packSel];
 const done=MISS.filter(([k])=>c.dm.done[k]).length;
 $('buste').innerHTML=`<div class="bres"><span title="Clessidre busta">⏳ ${c.hg}</span><span title="Clessidre Scelta">⌛ ${c.whg}</span><span title="Punti Busta">◈ ${c.pts} punti</span></div>
 <div class="pkrow">${PACKS.map((p,i)=>`<button type="button" class="pk${i===packSel?' sel':''}" data-i="${i}" style="--c1:${p.c1};--c2:${p.c2};--img:url(img/${p.img})"><span class="pkart"></span><b>${esc(p.n)}</b></button>`).join('')}</div>
 <p class="note pkd">${esc(P.d)} · si possono trovare anche equipaggiamenti ed eroine.</p>
 <div class="stam"><div class="sbar"><i style="width:${Math.min(100,c.pst/(2*H12)*100)}%"></i><span class="tick"></span></div><div class="stxt"><b>${avail} / 2</b> buste pronte${next?` · prossima tra <b id="bt1">${fmtT(next)}</b>`:''}</div></div>
 <div class="row2"><button type="button" class="btn" id="openPk"${avail<1?' disabled':''}>Apri ${esc(P.n.replace('Busta ','busta '))}</button>${avail<1?`<button type="button" class="btn2" id="useHg"${c.hg<1?' disabled':''}>Usa clessidre</button>`:''}</div>
 <div class="row2"><button type="button" class="btn2" id="ptsX">Scambia punti ◈</button><button type="button" class="btn2" id="rates">Probabilità</button></div>
 <h3 class="sub">Scelta del Destino <span class="hearts">${'♥'.repeat(wh)}${'♡'.repeat(5-wh)}</span></h3>
 <p class="note">${wnext?`Prossimo cuore tra <b id="bt2">${fmtT(wnext)}</b> · `:''}Buste aperte da altri collezionisti: le 5 carte vengono coperte e mescolate, tu ne scegli una.</p>
 <div class="wplist">${wpOffers().map(o=>{const used=c.wpUsed[o.id],cost=WP_COST(Math.max(...o.cards.map(x=>x.r)));return`<button type="button" class="wp${used?' used':''}" data-w="${o.id}"${used?' disabled':''}><span class="wph"><b>${esc(o.who)}</b><span>${used?'scelta fatta':'♥'.repeat(cost)}</span></span><span class="wpc">${o.cards.map(x=>cardFace(x,{small:1})).join('')}</span></button>`}).join('')}</div>
 <h3 class="sub">Missioni giornaliere <span class="note">${done}/5</span></h3>
 <ul class="dm">${MISS.map(([k,t])=>`<li class="${c.dm.done[k]?'ok':''}">${c.dm.done[k]?'✔':'○'} ${t}</li>`).join('')}</ul>
 <button type="button" class="btn2" id="dmClaim"${done>=3&&!c.dm.claimed?'':' disabled'}>${c.dm.claimed?'Ricompensa ritirata · torna domani':'Completane 3: ricevi 4 ⏳ Clessidre e '+DIA_GAIN.daily+' 💎'}</button>`;
 $('buste').querySelectorAll('.pk').forEach(b=>b.onclick=()=>{packSel=+b.dataset.i;renderBuste()});
 $('openPk').onclick=()=>openPack(packSel);if($('useHg'))$('useHg').onclick=()=>useHourglass('pack');
 $('ptsX').onclick=ptsExchange;$('rates').onclick=showRates;
 $('buste').querySelectorAll('.wp:not(.used)').forEach(b=>b.onclick=()=>wonderPick(b.dataset.w));
 $('dmClaim').onclick=()=>{c.dm.claimed=1;c.hg+=4;addDia(DIA_GAIN.daily);save();toast('+4 Clessidre busta · +'+DIA_GAIN.daily+' 💎');renderBuste()};
 clearInterval(bTimer);bTimer=setInterval(()=>{if(!$('v-summon').classList.contains('on')){clearInterval(bTimer);return}const c2=ensureC();if(Math.floor(c2.pst/H12)!==avail||Math.floor(c2.wst/H12)!==wh){renderBuste();return}
  if($('bt1'))$('bt1').textContent=fmtT(H12-(c2.pst%H12));if($('bt2'))$('bt2').textContent=fmtT(H12-(c2.wst%H12))},1000)}
function useHourglass(kind){const c=ensureC(),isP=kind==='pack',have=isP?c.hg:c.whg,need=Math.ceil((H12-((isP?c.pst:c.wst)%H12))/H1),use=Math.min(have,need);
 $('modalBox').innerHTML=`<h2>Usa clessidre</h2><p>Ogni clessidra toglie 1 ora all'attesa. Mancano circa ${need} ore: puoi usarne fino a ${use}.</p><div class="qty"><button type="button" class="btn2" id="qm">−</button><b id="qv">${use}</b><button type="button" class="btn2" id="qp">+</button></div><div class="row2"><button type="button" class="btn2" id="cls">Annulla</button><button type="button" class="btn" id="qok"${use<1?' disabled':''}>Usa</button></div>`;
 $('modal').classList.add('on');let q=use;const upd=()=>$('qv').textContent=q;$('qm').onclick=()=>{q=Math.max(1,q-1);upd()};$('qp').onclick=()=>{q=Math.min(use,q+1);upd()};$('cls').onclick=closeModal;
 $('qok').onclick=()=>{if(isP){c.hg-=q;c.pst=Math.min(2*H12,c.pst+q*H1)}else{c.whg-=q;c.wst=Math.min(5*H12,c.wst+q*H1)}save();closeModal();renderBuste()}}
/* ---- apertura busta: strappo, carte una per volta, riepilogo ---- */
function openPack(i){const c=ensureC();if(c.pst<H12)return;c.pst-=H12;c.pts+=5;c.opened++;const res=rollPack(PACKS[i].id);
 if(c.firstFree){c.firstFree=0;res.cards[4]=CARDS.find(x=>x.id==='p:lumen')}
 const got=res.cards.map(card=>({card,...grant(card)}));c.dm.opened=(c.dm.opened||0)+1;mission('open1');if(c.dm.opened>=2)mission('open2');save();
 const P=PACKS[i],ov=$('pkov');ov.innerHTML=`<div class="tear"><div class="pkbig" style="--c1:${P.c1};--c2:${P.c2};--img:url(img/${P.img})"><div class="pktop"></div><span class="pkart"></span><b>${esc(P.n)}</b>${res.rare?'<em>✦ busta rara ✦</em>':''}</div><p class="hint">Scorri sul bordo della busta o tocca per aprirla</p></div>`;ov.classList.add('on');
 let sx=null;const pk=ov.querySelector('.pkbig'),tear=()=>{if(pk.classList.contains('open'))return;pk.classList.add('open');setTimeout(()=>reveal(got),650)};
 pk.addEventListener('pointerdown',e=>{sx=e.clientX});pk.addEventListener('pointermove',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>60)tear()});pk.addEventListener('click',tear)}
function reveal(got){const ov=$('pkov');let k=0;
 const step=()=>{if(k>=got.length){summary(got);return}const g=got[k],last=got.length-k;ov.innerHTML=`<div class="rev"><div class="stack">${Array.from({length:last-1},(_,j)=>`<div class="back" style="--j:${j}"></div>`).join('')}<div class="flip r${g.card.r}">${cardFace(g.card,{isNew:g.isNew})}</div></div><p class="hint">${RAR[g.card.r].n}${g.note?' · '+esc(g.note):''}<br>Tocca per la carta successiva (${k+1}/5)</p></div>`;
  if(g.card.r>=5)ov.querySelector('.flip').classList.add('shine');k++};
 ov.onclick=step;step()}
function summary(got){const ov=$('pkov');ov.onclick=null;const offs=offersFor(got.map(g=>g.card)),evs=[...new Set(got.filter(g=>g.card.t==='hero').map(g=>g.card.hero))].filter(id=>canEvolve(HERO[id]));ov.innerHTML=`<div class="sum"><h2>Hai ottenuto</h2><div class="sumg">${got.map(g=>cardFace(g.card,{isNew:g.isNew})).join('')}</div><p class="note">+5 Punti Busta · totale ${ensureC().pts}</p>${offersHTML(offs,'p')}${evs.length?`<p class="note evnote">Puoi evolvere: ${evs.map(id=>esc(HERO[id].name)).join(', ')} (Carte → tocca la carta → Evolvi)</p>`:''}<button type="button" class="btn" id="pkok">OK</button></div>`;bindOffers(ov,offs,'p');
 $('pkok').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';renderBuste()}}
/* ---- Scelta del Destino: buste simulate di altri collezionisti, nuove ogni 3 ore, valide 24 ore ---- */
const WHO=['Marta_PD','Lucciola88','Giulio.Spadone','NonnaRuna','Ciro_il_Mago','Elfa_di_Vigonza','Pietrolino','Saetta_92','Bea_Cristallo','Il_Gatto_Arciere','Tobia_Neon','Sofi.Portali'];
function seeded(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function wpOffers(){const slot=Math.floor(Date.now()/(3*H1));const out=[];for(let i=0;i<8&&out.length<6;i++){const sl=slot-i,rng=seeded(sl*97+13),pack=PACKS[Math.floor(rng()*3)].id,res=rollPack(pack,rng);
  if(res.cards.every(x=>x.r<=2)&&rng()<.5){const r=rng();res.cards[4]=pickCard(pack,r<.6?3:r<.9?4:5,rng)}
  out.push({id:'w'+sl,who:WHO[Math.floor(rng()*WHO.length)],cards:res.cards})}return out}
function wonderPick(id){const c=ensureC(),o=wpOffers().find(x=>x.id===id);if(!o||c.wpUsed[id])return;const cost=WP_COST(Math.max(...o.cards.map(x=>x.r)));
 if(c.wst<cost*H12){$('modalBox').innerHTML=`<h2>Cuori insufficienti</h2><p>Questa scelta costa ${'♥'.repeat(cost)}. Ne hai ${Math.floor(c.wst/H12)}.</p><div class="row2"><button type="button" class="btn2" id="cls">Chiudi</button><button type="button" class="btn" id="wh"${c.whg<1?' disabled':''}>Usa clessidre ⌛ (${c.whg})</button></div>`;$('modal').classList.add('on');$('cls').onclick=closeModal;$('wh').onclick=()=>{closeModal();useHourglass('wonder')};return}
 c.wst-=cost*H12;c.wpUsed[id]=1;Object.keys(c.wpUsed).forEach(k=>{if(+k.slice(1)<Math.floor(Date.now()/(3*H1))-8)delete c.wpUsed[k]});save();
 const order=o.cards.map((x,i)=>i).sort(()=>Math.random()-.5),ov=$('pkov');
 ov.innerHTML=`<div class="wpg"><p class="hint">Le carte di ${esc(o.who)}…</p><div class="wpgrid">${o.cards.map((x,i)=>`<div class="wpcard" data-i="${i}" style="--x:${i%3};--y:${Math.floor(i/3)}"><div class="wpin"><div class="wpf">${cardFace(x)}</div><div class="wpb"></div></div></div>`).join('')}</div></div>`;ov.classList.add('on');
 const els=[...ov.querySelectorAll('.wpcard')];
 setTimeout(()=>{els.forEach(e=>e.classList.add('down'));ov.querySelector('.hint').textContent='Mescolo…'},1400);
 setTimeout(()=>{els.forEach((e,i)=>{e.style.setProperty('--x',1);e.style.setProperty('--y',.5)})},2100);
 setTimeout(()=>{els.forEach((e,i)=>{const p=order[i];e.style.setProperty('--x',p%3);e.style.setProperty('--y',Math.floor(p/3))});ov.querySelector('.hint').textContent='Scegli una carta';
  els.forEach(e=>e.onclick=()=>{if(ov.dataset.done)return;ov.dataset.done=1;const card=o.cards[+e.dataset.i],g=grant(card);mission('wonder');save();e.classList.remove('down');e.classList.add('chosen');
   setTimeout(()=>els.forEach(x=>x.classList.remove('down')),900);
   setTimeout(()=>{ov.querySelector('.hint').innerHTML=`Hai preso <b>${esc(card.n)}</b>${g.isNew?' · NUOVA':''}${g.note?' · '+esc(g.note):''}<br><button type="button" class="btn" id="wpok">OK</button>`;$('wpok').onclick=e2=>{e2.stopPropagation();ov.classList.remove('on');ov.innerHTML='';delete ov.dataset.done;renderBuste()}},1300)})},2900)}
/* ---- scambio punti ---- */
function ptsExchange(){const c=ensureC(),P=PACKS[packSel],list=CARDS.filter(x=>x.pack.includes(P.id)&&x.t!=='item'&&cardOk(x)).sort((a,b)=>b.r-a.r);
 $('modalBox').innerHTML=`<h2>Scambio punti · ${esc(P.n)}</h2><p class="note">Hai ◈ ${c.pts} punti. Ogni busta aperta ne dà 5.</p><div class="xgrid">${list.map(x=>`<button type="button" class="xc" data-id="${x.id}"${c.pts<PTS_COST[x.r]?' disabled':''}>${cardFace(x,{small:1,count:1})}<span>◈ ${PTS_COST[x.r]}</span></button>`).join('')}</div><button type="button" class="btn" id="cls" style="margin-top:12px;width:100%">Chiudi</button>`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 $('modalBox').querySelectorAll('.xc').forEach(b=>b.onclick=()=>{const x=CARD[b.dataset.id],cost=PTS_COST[x.r];if(c.pts<cost)return;c.pts-=cost;const g=grant(x);save();toast(`${x.n}${g.isNew?' (nuova)':''}`);ptsExchange()})}
function showRates(){const row=(t,r)=>`<tr><td>${RAR[r].s}</td><td>${t[r]!=null?t[r]+'%':'—'}</td></tr>`;
 $('modalBox').innerHTML=`<h2>Probabilità</h2><p class="note">Carte 1–3: sempre ◆. Busta rara (0,05%): tutte e 5 le carte ★ o superiori.</p><div class="rtab"><table><caption>Carta 4</caption>${[2,3,4,5,6,7,8].map(r=>row(SLOT4,r)).join('')}</table><table><caption>Carta 5</caption>${[2,3,4,5,6,7,8].map(r=>row(SLOT5,r)).join('')}</table><table><caption>Busta rara</caption>${[5,6,7,8].map(r=>row(RARE_P,r)).join('')}</table></div><p class="note">Scelta del Destino: costo in cuori secondo la carta più rara (◆–◆◆ 1, ◆◆◆ 2, ◆◆◆◆/★ 3, ★★ 4, ★★★/♛ 5).</p><button type="button" class="btn" id="cls" style="width:100%">Chiudi</button>`;
 $('modal').classList.add('on');$('cls').onclick=closeModal}
/* ---- album: categorie extra ---- */
const ACAT=[['hero','Eroine'],['spec','Speciali'],['best','Bestiario'],['item','Equipaggiamento']];let albCat='hero';
/* un oggetto conta come posseduto anche se è arrivato da negozio o battaglia */
const hasCard=x=>(ensureC().cards[x.id]||0)>0||(x.t==='item'&&itemCopies(x.item)>0);
function renderAlbumTabs(){const c=ensureC();return`<div class="tabs atabs">${ACAT.map(([k,n])=>{const all=CARDS.filter(x=>x.cat===k),own=all.filter(hasCard).length;return`<button type="button" data-a="${k}" aria-pressed="${albCat===k}">${n} <small>${k==='hero'?'':own+'/'+all.length}</small></button>`}).join('')}</div>`}
function renderAlbumCards(cat){const c=ensureC(),list=CARDS.filter(x=>x.cat===cat);
 const groups=cat==='best'?Object.keys(CHAPTERS).map(Number).map(ch=>[CHAPTERS[ch].n,list.filter(x=>x.ch===ch)]):cat==='item'?[[1,'Grado 1'],[2,'Grado 2'],[3,'Grado 3'],[4,'Grado 4'],[5,'Grado 5']].map(([g,n])=>[n,list.filter(x=>ITEM[x.item].g===g)]):[['Carte speciali',list]];
 return groups.filter(g=>g[1].length).map(([n,l],gi)=>`<div class="alb"><h3><i style="background:${cat==='item'?GQ[gi+1].c:'#e8b85a'}"></i>${esc(cat==='item'?GQ[gi+1].n:n)}<span>${l.filter(hasCard).length} / ${l.length}</span></h3>${cat==='item'?itemAlbum(l):`<div class="albgrid cgrid">${l.map(x=>hasCard(x)?`<button type="button" class="cfig" data-c="${x.id}">${cardFace(x,{small:1,count:1})}</button>`:`<div class="cfig miss"><div class="cc sm miss"><span class="ci-img">?</span><span class="cr">${RAR[x.r].s}</span></div></div>`).join('')}</div>`}</div>`).join('')}
function openCard(id){const x=CARD[id],c=ensureC();if(x.t==='hero'&&owned(HERO[x.hero]))return openHeroCard(x.hero,id[0]);if(x.t==='item')return openItemCard(id);
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><div class="cbig" id="czoom">${cardFace(x)}</div><h2 style="margin:10px 0 0">${esc(x.n)}</h2><p class="note">${RAR[x.r].s} ${RAR[x.r].n} · possedute: ${c.cards[id]||0}${x.t==='item'?` · ${CLS[ITEM[x.item].cls]} · ${ITEM[x.item].atk?'ATK +'+ITEM[x.item].atk:'HP +'+ITEM[x.item].hp}`:''}</p><p class="note">Si trova in: ${x.pack.map(p=>PACKS.find(q=>q.id===p).n).join(', ')} · scambio ◈ ${PTS_COST[x.r]}</p>`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 $('czoom').onclick=()=>{if(!x.img)return;const f=$('fs');f.innerHTML=`<img src="${x.img}" alt="${esc(x.n)}">`;f.classList.add('on')}}
