/* ================= DIAMANTI: la valuta rara =================
   Come nei giochi d'azione e di carte per smartphone ci sono due valute:
   - ORO, facile da ottenere a ogni vittoria: compra gli oggetti normali, allena, evolve, fonde.
   - DIAMANTI, pochi e guadagnati solo con traguardi: comprano cose rare e scorciatoie.
   Niente acquisti con soldi veri: i diamanti si guadagnano soltanto giocando. */
const DIA_GAIN={first:5,three:10,boss:30,chapter:50,recruit:20,daily:15};
const DIA_COST={revive:30,obsidian:150,pack:40,goldbag:50,offer:{4:120,5:220},copies:80,hourglass:50};
const OBS_PITY=10,SILVER_GOLD=2000;
const dia=()=>{if(S.dia==null)S.dia=100;return S.dia};
function addDia(n){dia();S.dia+=n;setGold()}
function spendDia(n){if(dia()<n)return false;S.dia-=n;save();setGold();return true}
const dayKey=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
function dshop(){const k=dayKey();if(!S.ds||S.ds.day!==k)S.ds={day:k,silver:0,bags:0,bought:{},pity:(S.ds&&S.ds.pity)||0};return S.ds}
const maxCh=()=>Math.max(1,...Object.keys(S.stars).filter(k=>S.stars[k]).map(k=>+k.split('-')[0]));
/* premi in diamanti alla vittoria: prima vittoria, prime 3 stelle, boss, capitolo completato a 3 stelle */
function diaRewards(prev,st){let n=0;const why=[];
 if(!prev){n+=DIA_GAIN.first;why.push('prima vittoria')}
 if(prev<3&&st===3){n+=DIA_GAIN.three;why.push('3 stelle')}
 if(!prev&&stage.boss){n+=DIA_GAIN.boss;why.push('boss')}
 const ch=stage.ch;S.chd=S.chd||{};if(!S.chd[ch]&&[1,2,3,4,5,6,7].every(i=>(S.stars[ch+'-'+i]||0)>=3)){S.chd[ch]=1;n+=DIA_GAIN.chapter;why.push('capitolo a 3 stelle')}
 if(n)addDia(n);return{n,why}}
/* rianimazione in battaglia: una sola volta per livello */
let revived=false;
function defeat(){if(revived||dia()<DIA_COST.revive){finish(0);return}
 const box=$('overIn');box.innerHTML=`<h2>Squadra a terra</h2><p class="note">Puoi rimetterla in piedi con metà della vita, una sola volta per livello.</p>
 <div class="row2"><button class="btn2" type="button" id="giveup">Arrenditi</button><button class="btn" type="button" id="revive">Rianima · ${DIA_COST.revive} 💎</button></div><p class="note">Hai ${dia()} 💎</p>`;
 $('over').classList.add('on');
 $('giveup').onclick=()=>{$('over').classList.remove('on');finish(0)};
 $('revive').onclick=()=>{if(!spendDia(DIA_COST.revive))return;revived=true;$('over').classList.remove('on');team.hp=Math.round(team.max*.5);TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,'#8dffb0',16,4));float(150,340,'Rianimati!','#8dffb0',1);busy=false}}
/* forzieri */
function rollGrade(w){let r=Math.random()*w.reduce((a,x)=>a+x[1],0);for(const[g,p]of w){if((r-=p)<0)return g}return w[0][0]}
function giveItem(g){const top=maxCh(),all=ITEMS.filter(i=>i.g===g),near=all.filter(i=>i.w<=Math.max(2,top+1)),pool=near.length?near:all;const it=pool[Math.random()*pool.length|0];S.inv.push({u:S.uid++,id:it.id});save();return it}
async function openChest(kind){const d=dshop();let g;
 if(kind==='silver'){if(d.silver){if(S.gold<SILVER_GOLD)return;S.gold-=SILVER_GOLD}d.silver++;const top=Math.min(3,1+Math.floor(maxCh()/3));g=rollGrade([[Math.max(1,top-1),70],[top,30]])}
 else{if(!spendDia(DIA_COST.obsidian))return;d.pity++;g=d.pity>=OBS_PITY?rollGrade([[4,85],[5,15]]):rollGrade([[3,70],[4,25],[5,5]]);if(g>=4)d.pity=0}
 const it=giveItem(g);setGold();save();await evoAnim(itemTile(it.id,{big:1}),it.n,GQ[g].n+' · nel tuo inventario');renderShop()}
/* offerte del giorno: 3 posti che cambiano a mezzanotte, ognuno si compra una volta */
function rngDay(seed){let s=seed%2147483647;return()=>(s=s*16807%2147483647)/2147483647}
function dayOffers(){const r=rngDay(dayKey()),own=HEROES.filter(owned),top=Math.max(2,maxCh()+1),opn=l=>{const n=l.filter(i=>i.w<=top);return n.length?n:l},g5=opn(ITEMS.filter(i=>i.g===5&&i.rare)),g4=opn(ITEMS.filter(i=>i.g===4&&i.rare));
 const big=r()<.35&&maxCh()>=6?g5[r()*g5.length|0]:g4[r()*g4.length|0],h=own[r()*own.length|0],rest=g4.filter(i=>i.id!==big.id),g4b=rest[r()*rest.length|0];
 return[{id:'o1',t:'item',item:big.id,cost:DIA_COST.offer[big.g]},{id:'o2',t:'copies',hero:h.id,n:3,cost:DIA_COST.copies},{id:'o3',t:'item',item:g4b.id,cost:DIA_COST.offer[4]}]}
function buyOffer(o){const d=dshop();if(d.bought[o.id]||!spendDia(o.cost))return;d.bought[o.id]=1;
 if(o.t==='item'){S.inv.push({u:S.uid++,id:o.item});toast(ITEM[o.item].n+' nell\'inventario')}
 else{const c=ensureC();c.cards['h:'+o.hero]=(c.cards['h:'+o.hero]||0)+o.n;toast(HERO[o.hero].name+' +'+o.n+' copie')}
 save();renderShop()}
const goldBag=()=>Math.max(1500,Math.round(goldRef()*5/100)*100);
function renderDiaShop(){const d=dshop(),c=ensureC(),pk=Math.floor(c.pst/H12),offs=dayOffers();
 return`<div class="dshop">
 <div class="dhead"><span class="dbig"><i class="dia"></i>${dia().toLocaleString('it-IT')}</span><p class="note">I diamanti si guadagnano con le prime vittorie (+${DIA_GAIN.first}), le prime 3 stelle (+${DIA_GAIN.three}), i boss (+${DIA_GAIN.boss}), i capitoli completati a 3 stelle (+${DIA_GAIN.chapter}), le reclute (+${DIA_GAIN.recruit}) e le missioni giornaliere (+${DIA_GAIN.daily}).</p></div>
 <h3 class="sub">Forzieri</h3><div class="chests">
  <button type="button" class="chest silver" data-dact="silver"${d.silver&&S.gold<SILVER_GOLD?' disabled':''}><span class="cimg"></span><b>Forziere d'argento</b><small>Un oggetto Comune o Non comune</small><em>${d.silver?SILVER_GOLD.toLocaleString('it-IT')+' oro':'Gratis oggi'}</em></button>
  <button type="button" class="chest obs" data-dact="obs"${dia()<DIA_COST.obsidian?' disabled':''}><span class="cimg"></span><b>Forziere d'ossidiana</b><small>Raro o meglio · Epico garantito entro ${OBS_PITY-d.pity}</small><em>${DIA_COST.obsidian} 💎</em></button></div>
 <h3 class="sub">Offerte del giorno <span class="note">cambiano a mezzanotte</span></h3><div class="offs">${offs.map(o=>{const done=d.bought[o.id];return`<button type="button" class="off" data-off="${o.id}"${done||dia()<o.cost?' disabled':''}>${o.t==='item'?itemTile(o.item,{u:-1}):`<span class="itl g4"><span class="itl-in"><img src="${A[HERO[o.hero].chibi]}" alt="" style="object-fit:contain;box-shadow:none"></span></span>`}<b>${o.t==='item'?esc(ITEM[o.item].n):esc(HERO[o.hero].name)+' ×'+o.n}</b><small>${o.t==='item'?GQ[ITEM[o.item].g].n+' · '+(ITEM[o.item].atk?'ATK +'+ITEM[o.item].atk:'HP +'+ITEM[o.item].hp):'copie per l\'evoluzione'}</small><em>${done?'Comprato':o.cost+' 💎'}</em></button>`}).join('')}</div>
 <h3 class="sub">Scorciatoie</h3><div class="dlist">
  <button type="button" class="dl" data-dact="bag"${d.bags>=3||dia()<DIA_COST.goldbag?' disabled':''}><b>Sacco d'oro</b><small>+${goldBag().toLocaleString('it-IT')} oro · ancora ${3-d.bags} oggi</small><em>${DIA_COST.goldbag} 💎</em></button>
  <button type="button" class="dl" data-dact="pack"${pk>=2||dia()<DIA_COST.pack?' disabled':''}><b>Busta pronta subito</b><small>${pk>=2?'Hai già 2 buste pronte':'Salta l\'attesa di una busta'}</small><em>${DIA_COST.pack} 💎</em></button>
  <button type="button" class="dl" data-dact="hg"${dia()<DIA_COST.hourglass?' disabled':''}><b>5 clessidre busta</b><small>Ognuna toglie 1 ora di attesa</small><em>${DIA_COST.hourglass} 💎</em></button>
  <div class="dl info"><b>Rianimazione</b><small>Quando la squadra cade in battaglia: metà vita, una volta per livello</small><em>${DIA_COST.revive} 💎</em></div></div></div>`}
function bindDiaShop(){const root=$('shop');
 root.querySelectorAll('[data-dact]').forEach(b=>b.onclick=()=>{const a=b.dataset.dact,d=dshop(),c=ensureC();
  if(a==='silver')openChest('silver');else if(a==='obs')openChest('obs');
  else if(a==='bag'){if(d.bags>=3||!spendDia(DIA_COST.goldbag))return;d.bags++;S.gold+=goldBag();save();setGold();toast('+'+goldBag().toLocaleString('it-IT')+' oro');renderShop()}
  else if(a==='pack'){if(Math.floor(c.pst/H12)>=2||!spendDia(DIA_COST.pack))return;c.pst=Math.min(2*H12,c.pst+H12);save();toast('Una busta è pronta');renderShop()}
  else if(a==='hg'){if(!spendDia(DIA_COST.hourglass))return;c.hg+=5;save();toast('+5 ⏳');renderShop()}});
 root.querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>{const o=dayOffers().find(x=>x.id===b.dataset.off);if(o)buyOffer(o)})}
