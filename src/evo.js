/* ================= EVOLUZIONE DELLE CARTE E SOSTITUZIONI =================
   Personaggi: ogni carta (★ Illustrazione, ★★★ Immersiva, ♛ Corona) conta come copia.
   Le copie extra si fondono per far salire l'evoluzione (1 → 7):
   ogni grado aggiunge un effetto alla carta, come nei giochi di carte digitali (fuori cornice, 3D, animata, lamina, crepitio, infinita).
   La versione "in campo" è quella usata dalla squadra: una versione più rara dà più statistiche.
   Oggetti: due esemplari con le stesse stelle si fondono in uno con una stella in più (fino a 3 stelle). */
const EVFX=['','Bordo luminoso','Profondità 3D','Riflesso animato','Nome in lamina','Crepitio','Infinita'];
/* copie extra di un personaggio: di ogni versione posseduta se ne tiene una */
function heroSpare(h){const c=ensureC();return VORD.reduce((a,v)=>a+Math.max(0,(c.cards[v+':'+h.id]||0)-1)*VER[v].v,0)}
function heroCopies(h){const c=ensureC();return VORD.reduce((a,v)=>a+(c.cards[v+':'+h.id]||0),0)}
function canEvolve(h){const e=hev(h);return e<6&&heroSpare(h)>=EVC[e]&&S.gold>=EVG[e]}
function doEvolve(h){const e=hev(h);if(!canEvolve(h))return false;const c=ensureC();let need=EVC[e];
 for(const v of VORD){const k=v+':'+h.id;while(need>0&&(c.cards[k]||0)>1){c.cards[k]--;need-=VER[v].v}}
 S.gold-=EVG[e];S.heroes[h.id].ev=e+1;save();setGold();return true}
/* oggetti: stelle per esemplare, copie = esemplari uguali nell'inventario */
const ISCOPY=[2,2,2],ISGOLD=[300,1200,4000];
const itemCopies=id=>S.inv.filter(x=>x.id===id).length;
function itemBase(id){return S.inv.filter(x=>x.id===id).sort((a,b)=>(b.s||0)-(a.s||0)||(equippedBy(b.u)?1:0)-(equippedBy(a.u)?1:0))[0]}
/* fusione: bastano 2 esemplari con le stesse stelle; si fonde la coppia di livello più alto disponibile.
   Se uno dei due è equipaggiato, il risultato prende il suo posto (resta addosso allo stesso eroe). */
function itemPair(id){const l=S.inv.filter(x=>x.id===id&&(x.s||0)<3);for(let st=2;st>=0;st--){const g=l.filter(x=>(x.s||0)===st).sort((a,b)=>(equippedBy(b.u)?1:0)-(equippedBy(a.u)?1:0));if(g.length>=2)return{s:st,keep:g[0],drop:g[1],n:g.length}}return null}
function itemEvoCost(id){const b=itemBase(id),p=itemPair(id),st=p?p.s:(b&&b.s)||0;return{b,s:st,p,n:2,g:ISGOLD[Math.min(2,st)]*ITEM[id].g}}
function canEvolveItem(id){const k=itemEvoCost(id);return!!k.p&&S.gold>=k.g}
function doEvolveItem(id){if(!canEvolveItem(id))return false;const k=itemEvoCost(id),o=k.p.drop;
 HEROES.forEach(h=>{const q=S.heroes[h.id].eq;q.forEach((x,i)=>{if(x===o.u)q[i]=null})});S.inv.splice(S.inv.indexOf(o),1);
 k.p.keep.s=k.s+1;S.gold-=k.g;save();setGold();return k.p.keep}
/* sostituzioni: versione migliore di un personaggio in campo, oggetto migliore di uno equipaggiato */
function itemVal(it,h){const m=clsM(it,h),g=itemSec(it),ab=ABIL[it.id]&&m===1?400*it.g:0;return(it.atk*3+it.hp/10)*m+(g.crit+g.def*2+g.cure+g.dodge*2)*6*it.g+g.rapid*80+ab}
function itemOffers(id){const out=[];const best=S.inv.filter(x=>x.id===id&&!equippedBy(x.u)).sort((a,b)=>(b.s||0)-(a.s||0))[0];if(!best)return out;const it=invItem(best.u),k=slotOf(it);if(k<0)return out;
 [...new Set(S.team)].forEach(hid=>{const h=HERO[hid],st=S.heroes[hid];if(it.cls&&it.cls!==h.cls)return;const cu=st.eq[k]&&invItem(st.eq[k]);
  if(!cu||itemVal(it,h)>itemVal(cu,h))out.push({h:hid,k,v:itemVal(it,h),t:`Equipaggia su ${h.name}${cu?' al posto di '+cu.n:' ('+GSLOT[k].n.toLowerCase()+')'}`,f:()=>{equipOn(h,best.u);save();toast(it.n+' su '+h.name)}})});return out}
function verOffer(card){if(card.t!=='hero')return null;const h=HERO[card.hero],v=card.id[0];if(!owned(h)||VORD.indexOf(v)<=VORD.indexOf(hver(h)))return null;
 return{t:`Metti in campo ${h.name} ${VER[v].n} (+${Math.round((VER[v].b-1)*100)}% statistiche)`,f:()=>{S.heroes[h.id].ver=v;save();toast(h.name+': versione '+VER[v].n+' in campo')}}}
function offersFor(cards){const seen=new Set(),out=[],best={};cards.forEach(card=>{if(seen.has(card.id))return;seen.add(card.id);const o=verOffer(card);if(o)out.push(o);if(card.t==='item')itemOffers(card.item).forEach(x=>{const key=x.h+'.'+x.k;if(!best[key]||x.v>best[key].v)best[key]=x})});return out.concat(Object.values(best).sort((a,b)=>b.v-a.v).slice(0,4))}
function offersHTML(list,pre){return list.length?`<div class="offers"><b>Puoi migliorare la squadra</b>${list.map((o,i)=>`<button type="button" class="btn2 wide" data-offer="${pre}${i}">${esc(o.t)}</button>`).join('')}</div>`:''}
function bindOffers(root,list,pre,after){root.querySelectorAll('[data-offer^="'+pre+'"]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const o=list[+b.dataset.offer.slice(pre.length)];o.f();b.disabled=true;b.textContent='✓ '+o.t;if(after)after()})}
/* vecchi salvataggi: le copie accumulate diventano carte nell'album; ogni personaggio posseduto ha almeno la sua carta */
HEROES.forEach(h=>{const st=S.heroes[h.id],c=ensureC();if(st.dup){c.cards['h:'+h.id]=(c.cards['h:'+h.id]||0)+st.dup;st.dup=0}if(owned(h)&&!c.cards['h:'+h.id])c.cards['h:'+h.id]=1});save();
/* ---- animazione di evoluzione ---- */
/* ---- dettaglio carta personaggio, con il tasto Evolvi ---- */
function heroCardFace(h,v){return cardFace(CARD[(v||hver(h))+':'+h.id],{count:1})}
function openHeroCard(id,v){const h=HERO[id],c=ensureC(),e=hev(h),st=S.heroes[id];v=v||hver(h);const sp=heroSpare(h);
 const vers=VORD.filter(x=>c.cards[x+':'+id]);
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><div class="cbig" id="czoom">${heroCardFace(h,v)}</div>
 <h2 style="margin:10px 0 0">${esc(h.name)}</h2><p class="note">${EL[h.el].n} · ${CLS[h.cls]} · copie possedute: ${heroCopies(h)}</p>${potLine(h)}${supInfo(h)}${typeof ricordiHTML==='function'?ricordiHTML(h):''}
 <div class="vers">${vers.map(x=>`<button type="button" class="vbtn${x===v?' on':''}" data-v="${x}">${RAR[VER[x].r].s}<small>${VER[x].n}×${c.cards[x+':'+id]}</small>${x===hver(h)?'<i>in campo</i>':''}</button>`).join('')}</div>
 ${v!==hver(h)?`<button type="button" class="btn2 wide" id="setver">Metti in campo questa versione (${VER[v].b>VER[hver(h)].b?'+':''}${Math.round((VER[v].b-VER[hver(h)].b)*100)}% statistiche)</button>`:''}
 <div class="evo2"><div class="evh"><b>${EVN[e]} di 7</b><span class="evpips">${'●'.repeat(e+1)}${'○'.repeat(6-e)}</span></div>
 ${e<6?`<div class="evbar"><i style="width:${Math.min(100,sp/EVC[e]*100)}%"></i><span>Copie da fondere ${sp} / ${EVC[e]}</span></div>
 <button type="button" class="btn wide evbtn" id="evgo"${canEvolve(h)?'':' disabled'}>Evolvi · ${EVC[e]} copie + ${EVG[e].toLocaleString('it-IT')} oro</button>
 <p class="note">Prossima: <b>${EVN[e+1]}</b> · statistiche +${Math.round((EVM[e+1]-1)*100)}% in totale · effetto carta «${EVFX[e+1]}». Si tiene sempre una copia di ogni versione; le Immersive valgono 3 copie, le Corona 6.</p>`:'<p class="note">Evoluzione massima raggiunta.</p>'}</div>
 <button type="button" class="btn2 wide" id="tosq">Gestisci in Squadra</button>`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 $('modalBox').querySelectorAll('.vbtn').forEach(b=>b.onclick=()=>openHeroCard(id,b.dataset.v));
 if($('setver'))$('setver').onclick=()=>{st.ver=v;save();toast(h.name+': versione '+VER[v].n+' in campo');openHeroCard(id,v)};
 $('tosq').onclick=()=>{closeModal();openHero(id)};
 $('czoom').onclick=()=>{const f=$('fs');f.innerHTML=`<img src="${heroArt(h)}" alt="${esc(h.name)}">`;f.classList.add('on')};
 if($('evgo'))$('evgo').onclick=async()=>{const fr=cardFace(CARD[v+':'+h.id]),nc=EVC[hev(h)];if(!doEvolve(h))return;closeModal();await evoAnim(cardFace(CARD[v+':'+h.id]),EVN[hev(h)]+'!',h.name+' · effetto «'+EVFX[hev(h)]+'»',{from:fr,n:nc,grade:hev(h),cl:CLP_H[hev(h)]});openHeroCard(id,v);if(typeof renderTeam==='function'&&$('v-team').classList.contains('on'))renderTeam()}}
/* ---- oggetti in stile «inventario» dei giochi d'azione mobile: riquadri quadrati colorati per rarità ----
   sfondo = grado dell'oggetto (Comune grigio, Non comune verde, Raro blu, Epico viola, Leggendario oro),
   bordo e stelline = evoluzione per fusione; il numero nell'angolo resta quello della collezione */
const GQ=[null,{n:'Comune',c:'#8d96a8'},{n:'Non comune',c:'#3fbf5c'},{n:'Raro',c:'#2f8fff'},{n:'Epico',c:'#9b55ff'},{n:'Leggendario',c:'#ffb423'}];
function itemTile(id,o={}){const it=ITEM[id],b=o.u?S.inv.find(x=>x.u===o.u):itemBase(id),s=b?b.s||0:0,art=ITEM_ART.has(id)&&!o.miss;
 return`<span class="itl g${it.g}${s&&!o.miss?' is'+s:''}${o.miss?' miss':''}${o.big?' big':''}"><span class="itl-in">${art?`<img src="img/item_${id}.jpg" alt="">`:icon(it.k)}</span>${s&&!o.miss?`<span class="itl-st">${'★'.repeat(s)}</span>`:''}${o.count&&!o.miss&&itemCopies(id)>0?`<span class="ccount">×${itemCopies(id)}</span>`:''}${o.miss?'<span class="itl-q">?</span>':''}${o.who?`<span class="itl-who">${esc(o.who)}</span>`:''}</span>`}
function itemAlbum(l){return`<div class="igrid">${l.map(x=>{const id=x.item,it=ITEM[id],own=hasCard(x);return own?`<button type="button" class="icell" data-c="${x.id}">${itemTile(id,{count:1})}<small>${esc(it.n)}</small></button>`:`<div class="icell">${itemTile(id,{miss:1})}<small>???</small></div>`}).join('')}</div>`}
/* ---- dettaglio oggetto ---- */
function openItemCard(cid){const x=CARD[cid],id=x.item,it=ITEM[id],n=itemCopies(id),k=itemEvoCost(id),offers=itemOffers(id),q=GQ[it.g];
 const best=k.b?invItem(k.b.u):null,by=k.b&&equippedBy(k.b.u),cur=best||it;
 const chips=[1,2,3].map(i=>`<span class="${k.b&&k.s>=i?'on':''}">${'★'.repeat(i)}<small>×${ISTAR[i]}</small></span>`).join('');
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button>
 <div class="idet" style="--q:${q.c}"><div class="idh"><b>${esc(it.n)}</b><span>${q.n} · ${RAR[x.r].s} · ${CLS[it.cls]}</span></div>
 <div class="idb"><div id="czoom">${itemTile(id,{big:1})}</div><div class="ids">
  <div class="ist"><span>${it.atk?'Attacco':'Salute'}</span><b>+${it.atk?cur.atk:cur.hp}</b></div>
  <div class="ist"><span>Possedute</span><b>${n}</b></div>
  ${by?`<div class="ist"><span>Su</span><b>${esc(by.name)}</b></div>`:''}
  <div class="iabl">${chips}</div></div></div>
 ${k.p?`<div class="evbar"><i style="width:100%"></i><span>Coppia pronta: 2 × ${k.s?'★'.repeat(k.s):'base'} → ${'★'.repeat(k.s+1)}</span></div>
 <button type="button" class="btn wide evbtn" id="evgo"${canEvolveItem(id)?'':' disabled'}>Fondi 2 copie ${k.s?'★'.repeat(k.s):'base'} · ${k.g.toLocaleString('it-IT')} oro</button>${equippedBy(k.p.keep.u)?`<p class="note">Il risultato resta equipaggiato su ${esc(equippedBy(k.p.keep.u).name)}.</p>`:''}`
 :k.b&&(k.b.s||0)<3?`<div class="evbar"><i style="width:50%"></i><span>Serve un'altra copia ${(k.b.s||0)?'★'.repeat(k.b.s):'base'} per fondere</span></div>`:k.b?'<p class="note">Stelle massime raggiunte.</p>':'<p class="note">Non ne hai copie: Negozio, battaglie o buste.</p>'}
 ${offers.slice(0,2).map((o,i)=>`<button type="button" class="btn2 wide sm2" data-offer="i${i}">${esc(o.t)}</button>`).join('')}
 <p class="note inote">Propria classe 100%, altre 50% · Buste: ${x.pack.map(p=>PACKS.find(q=>q.id===p).n.replace('Busta ','')).join(', ')} · ◈ ${PTS_COST[x.r]}</p></div>`;
 $('modal').classList.add('on','big','itemd');$('cls').onclick=closeModal;bindOffers($('modalBox'),offers,'i',()=>setTimeout(()=>openItemCard(cid),500));
 $('czoom').onclick=()=>{if(!ITEM_ART.has(id))return;const f=$('fs');f.innerHTML=`<img src="img/item_${id}.jpg" alt="${esc(it.n)}">`;f.classList.add('on')};
 if($('evgo'))$('evgo').onclick=async()=>{const k0=itemEvoCost(id),fr=itemTile(id,{u:k0.p.keep.u,big:1});const r=doEvolveItem(id);if(!r)return;const ns=r.s,w=equippedBy(r.u);closeModal();await evoAnim(itemTile(id,{u:r.u,big:1}),it.n+' '+'★'.repeat(ns),'Statistiche ×'+ISTAR[ns]+(w?' · equipaggiato su '+w.name:''),{from:fr,n:2,item:1,grade:ns,cl:CLP_I[ns]});openItemCard(cid)}}
