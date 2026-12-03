/* ---- equipaggiamento: 8 slot per eroe, statistiche secondarie, abilità degli oggetti rari ----
   Slot (4 a sinistra e 4 a destra del chibi): Arma, Elmo, Armatura, Guanti | Scudo, Collana, Anello, Stivali.
   Ogni tipo di oggetto ha un ruolo preciso:
   - Arma: ATK (piena se della propria classe, metà se di un'altra) + critico (pugnali/shuriken/archi) o cure (bastoni/sfere/tomi)
   - Elmo, Armatura, Scudo: Vita + Difesa (riduce i danni subiti dalla squadra)
   - Guanti: critico (alcuni anche ATK) · Anello: Vita + critico · Collana: Vita + cure
   - Stivali: Vita + schivata; dal grado Raro accorciano la ricarica dell'abilità all'inizio della battaglia
   Gli oggetti Epici speciali e tutti i Leggendari/Mitici donano un'abilità: passiva (sempre attiva) o
   attiva (scatta da sola ogni N turni). Le stelle della fusione aumentano anche le statistiche secondarie. */
const GSLOT=[{n:'Arma',ic:'blade',k:['blade','staff','orb','bow','dagger','star','mace','book']},{n:'Elmo',ic:'helm',k:['helm']},{n:'Armatura',ic:'armor',k:['armor']},{n:'Guanti',ic:'gloves',k:['gloves']},
 {n:'Scudo',ic:'shield',k:['shield']},{n:'Collana',ic:'necklace',k:['necklace']},{n:'Anello',ic:'ring',k:['ring']},{n:'Stivali',ic:'boots',k:['boots']}];
const slotOf=it=>GSLOT.findIndex(s=>s.k.includes(it.k));
const SECN={crit:['Critico','%'],def:['Difesa','%'],cure:['Cure','%'],dodge:['Schivata','%'],rapid:['Ricarica abilità','−']};
function itemSec(it){const g=it.g,k=it.k,o={crit:0,def:0,cure:0,dodge:0,rapid:0};
 if(GSLOT[0].k.includes(k)){o.crit=k==='dagger'||k==='star'?3*g:k==='bow'?2*g:k==='blade'||k==='mace'?g:0;if(k==='staff'||k==='orb'||k==='book')o.cure=4*g}
 else if(k==='helm')o.def=g;else if(k==='armor'||k==='shield')o.def=2*g;else if(k==='gloves')o.crit=2*g;else if(k==='necklace')o.cure=6*g;else if(k==='ring')o.crit=g;
 else if(k==='boots'){o.dodge=2*g;o.rapid=g>=5?2:g>=3?1:0}
 const m=1+.25*(it.s||0);['crit','def','cure','dodge'].forEach(q=>o[q]=Math.round(o[q]*m));return o}
/* abilità: le 4 armi del set raro di ogni mondo condividono un'abilità a tema;
   il set completo (8 pezzi dello stesso mondo sullo stesso eroe) ne sblocca una seconda */
const WABIL={
 1:{n:'Linfa della valle',t:'p',fx:'regen',v:.015,d:'la squadra recupera l\'1,5% della vita a fine turno'},
 2:{n:'Lama di brace',t:'a',fx:'nova',cd:4,v:1.6,d:"infligge al bersaglio il 160% dell'ATK del portatore"},
 3:{n:'Raffica',t:'a',fx:'volley',cd:5,v:1,d:"colpisce tutti i nemici con il 100% dell'ATK del portatore"},
 4:{n:'Colpo di grazia',t:'p',fx:'execute',v:.35,d:'+35% di danni ai nemici sotto il 30% di vita'},
 5:{n:'Maledizione della tomba',t:'a',fx:'slow',cd:5,d:'tutti i nemici aspettano 1 turno in più prima di attaccare'},
 6:{n:'Fulmine di Zeus',t:'a',fx:'volley',cd:4,v:1.5,d:"colpisce tutti i nemici con il 150% dell'ATK del portatore"},
 7:{n:'Taglio netto',t:'p',fx:'pierce',d:'gli attacchi del portatore ignorano la difesa nemica'},
 8:{n:'Pioggia di petali',t:'a',fx:'heal',cd:4,v:.12,d:'cura il 12% della vita della squadra'},
 9:{n:'Colpo eroico',t:'a',fx:'nova',cd:3,v:2.6,d:"infligge al bersaglio il 260% dell'ATK del portatore"},
 10:{n:'Glitch critico',t:'p',fx:'deadly',v:2.2,d:'i colpi critici del portatore fanno ×2,2 invece di ×1,5'},
 11:{n:'Colpo al plasma',t:'a',fx:'nova',cd:3,v:3.2,d:"infligge al bersaglio il 320% dell'ATK del portatore"}};
const SETAB={
 1:{n:'Benedizione delle lucciole',t:'p',fx:'regen',v:.02,d:'la squadra recupera il 2% della vita a fine turno'},
 2:{n:'Pelle di brace',t:'p',fx:'thorns',v:.25,d:"ogni attacco nemico rimbalza il 25% dell'ATK del portatore su chi attacca"},
 3:{n:'Passo di nuvola',t:'p',fx:'evade',v:.08,d:'+8% di probabilità che la squadra schivi un attacco'},
 4:{n:'Disciplina della legione',t:'p',fx:'guard',v:.08,d:'la squadra subisce l\'8% di danni in meno'},
 5:{n:'Rinascita dello scarabeo',t:'p',fx:'revive',v:.25,d:'una volta per battaglia, invece di cadere la squadra torna al 25% di vita'},
 6:{n:'Falange',t:'p',fx:'guard',v:.1,d:'la squadra subisce il 10% di danni in meno'},
 7:{n:'Spirito del ronin',t:'a',fx:'haste',cd:5,d:"ricarica all'istante l'abilità del portatore"},
 8:{n:'Barriera di sakura',t:'a',fx:'ward',cd:4,v:2,d:'dimezza i 2 attacchi nemici successivi'},
 9:{n:'Cuore del campione',t:'p',fx:'vamp',v:.06,d:'la squadra recupera il 6% dei danni inflitti dal portatore'},
 10:{n:'Firewall',t:'p',fx:'guard',v:.13,d:'la squadra subisce il 13% di danni in meno'},
 11:{n:'Contraccolpo orbitale',t:'p',fx:'thorns',v:.4,d:"ogni attacco nemico rimbalza il 40% dell'ATK del portatore su chi attacca"}};
const ABIL={};ITEMS.forEach(it=>{if(it.rare&&GSLOT[0].k.includes(it.k))ABIL[it.id]=WABIL[it.w]});
/* bonus di set: 3 pezzi Difesa, 5 pezzi Critico, 8 pezzi l'abilità del mondo */
const SETB=[[3,'def',3,'Difesa +3%'],[5,'crit',6,'Critico +6%'],[8,'ab',0,'abilità del set']];
const setName=w=>'Set '+GWORLD[w].r.replace(/^(della |del |dello |dell'|di )/,'');
function setCounts(h){const c={};(S.heroes[h.id].eq||[]).forEach(u=>{const it=u&&invItem(u);if(it&&it.w&&clsM(it,h)===1)c[it.w]=(c[it.w]||0)+1});return c}
const abTxt=a=>(a.t==='a'?`Attiva, ogni ${a.cd} turni: `:'Passiva: ')+a.d;
function gearStats(h){const st=S.heroes[h.id],o={crit:0,def:0,cure:0,dodge:0,rapid:0,ab:[]};(st.eq||[]).forEach(u=>{const it=u&&invItem(u);if(!it)return;const q=itemSec(it),m=clsM(it,h);for(const k in q)o[k]+=k==='rapid'?(m<1?0:q[k]):Math.round(q[k]*m);if(ABIL[it.id]&&m===1)o.ab.push({...ABIL[it.id],id:it.id})});
 Object.entries(setCounts(h)).forEach(([w,n])=>SETB.forEach(([k,key,v])=>{if(n<k)return;if(key==='ab')o.ab.push({...SETAB[w],src:setName(w)+' completo'});else o[key]+=v}));o.crit=Math.min(50,o.crit);return o}
/* difesa, schivata e cure valgono per tutta la squadra (vita condivisa): media dei quattro, con un tetto */
function teamGear(ids){const n=ids.length||1,o={def:0,dodge:0,cure:0};ids.forEach(id=>{const g=gearStats(HERO[id]);o.def+=g.def;o.dodge+=g.dodge;o.cure+=g.cure});o.def=Math.min(40,Math.round(o.def/n));o.dodge=Math.min(25,Math.round(o.dodge/n));o.cure=Math.round(o.cure/n);return o}
function gearTeamLines(){const t=teamGear(S.team),out=[];if(t.def)out.push(`Equipaggiamento: danni subiti −${t.def}%`);if(t.dodge)out.push(`Equipaggiamento: ${t.dodge}% di schivare un attacco`);if(t.cure)out.push(`Equipaggiamento: cure +${t.cure}%`);
 S.team.forEach(id=>gearStats(HERO[id]).ab.forEach(a=>out.push(`${a.n} (${HERO[id].name}) · ${abTxt(a)}`)));return out}
function equipOn(h,u){const it=invItem(u),k=slotOf(it);if(k<0)return;HEROES.forEach(o=>{const q=S.heroes[o.id].eq;q.forEach((x,i)=>{if(x===u)q[i]=null})});S.heroes[h.id].eq[k]=u}
/* vecchi salvataggi: 2 slot liberi -> 8 slot per tipo */
HEROES.forEach(h=>{const st=S.heroes[h.id];if(!st||(st.eq&&st.eq.length===8))return;const eq=Array(8).fill(null);(st.eq||[]).forEach(u=>{const it=u&&invItem(u);if(!it)return;const k=slotOf(it);if(k>=0&&eq[k]==null)eq[k]=u});st.eq=eq});save();
const migrate8=migrate;migrate=function(){migrate8();HEROES.forEach(h=>{const st=S.heroes[h.id];if(st&&(!st.eq||st.eq.length!==8))st.eq=Array(8).fill(null)})};

/* ---- pagina Squadra: vetrina dell'eroe con gli 8 slot, poi schede Zaino / Eroe / Formazione / Personaggi ---- */
let gTab='zaino',gSort='q',gFilt=-1,gMine=0;
function openHero(id){sqHero=id;sqSlot=null;show('squad')}
const fmt=n=>Math.round(n).toLocaleString('it-IT');
function gslotHTML(h,k){const u=S.heroes[h.id].eq[k],it=u&&invItem(u),ab=it&&ABIL[it.id];
 return`<button type="button" class="gsl${it?' full':''}" data-act="gslot" data-k="${k}" aria-label="${GSLOT[k].n}${it?': '+esc(it.n):' vuoto'}">${it?itemTile(it.id,{u}):`<span class="gsl-e">${icon(GSLOT[k].ic)}<em>+</em></span>`}${ab?`<i class="gab ${ab.t}">${ab.t==='a'?'⚡':'◆'}</i>`:''}<small>${GSLOT[k].n}</small></button>`}
function secChips(g){return Object.keys(SECN).filter(k=>g[k]).map(k=>`<span class="gchip">${SECN[k][0]} <b>${k==='rapid'?'−'+g[k]+' turni':g[k]+'%'}</b></span>`).join('')}
function better(it,h){const k=slotOf(it);if(k<0||(it.cls&&it.cls!==h.cls))return false;const cu=S.heroes[h.id].eq[k];if(cu===it.u)return false;const c=cu&&invItem(cu);return!c||itemVal(it,h)>itemVal(c,h)}
function renderSquad(){if(!HERO[sqHero]||!owned(HERO[sqHero]))sqHero=S.team[0];const h=HERO[sqHero],st=S.heroes[h.id],s=stats(h),g=s.g,ti=S.team.indexOf(h.id);
 const abl=[`<div class="gak sk"><i>⚡</i><div><b>${esc(h.sk.n)}</b><span>${esc(h.sk.d)} Ricarica ${Math.max(0,h.sk.cd-g.rapid)} turni${g.rapid?` (−${g.rapid} dagli stivali)`:''}.</span></div></div>`,
  h.ps?`<div class="gak ps"><i>◆</i><div><b>Passiva dell'eroe</b><span>${esc(h.ps.d.replace(/^Passiva[^:]*: /,''))}</span></div></div>`:'',
  ...Object.entries(setCounts(h)).filter(x=>x[1]>=2).map(([w,n])=>`<div class="gak set"><i>▣</i><div><b>${esc(setName(+w))} · ${n} pezzi da ${CLS[h.cls]}</b><span>${SETB.map(([c,,,t])=>`${n>=c?'✔':'○'} ${c}: ${c===8?esc(SETAB[w].n):t}`).join(' · ')}</span></div></div>`),
  ...g.ab.map(a=>`<div class="gak ${a.t}"><i>${a.t==='a'?'⚡':'◆'}</i><div><b>${esc(a.n)}</b><span>${esc(abTxt(a))} <em>(${esc(a.src||ITEM[a.id].n)})</em></span></div></div>`)].join('');
 const top=`<div class="gstage" style="--c:${EL[h.el].c}">
  <div class="ghead"><span class="glv">${st.lv}</span><div><b>${esc(h.name)}</b><small>${EL[h.el].n} · ${CLS[h.cls]} · ${RNAME[hr(h)]} · Evo ${hev(h)+1}</small></div><span class="gpos">${ti>=0?TEAM_POS[ti]:'riserva'}</span></div>
  <div class="gmain"><div class="gcol">${[0,1,2,3].map(k=>gslotHTML(h,k)).join('')}</div>
   <div class="gcen"><button type="button" class="garr l" data-act="gprev" aria-label="Eroe precedente">‹</button><div class="gring"></div><img class="gchibi" src="${heroChibi(h)}" alt="${esc(h.name)}" data-act="card"><button type="button" class="garr r" data-act="gnext" aria-label="Eroe successivo">›</button>
    <div class="gdots">${S.team.map(id=>`<i class="${id===h.id?'on':''}" style="--c:${EL[HERO[id].el].c}"></i>`).join('')}</div></div>
   <div class="gcol">${[4,5,6,7].map(k=>gslotHTML(h,k)).join('')}</div></div>
  <div class="gstats"><div class="gs atk"><i>⚔</i><span>Attacco</span><b>${fmt(s.atk)}</b>${s.ea?`<em>+${fmt(s.ea)}</em>`:''}</div><div class="gs hp"><i>❤</i><span>Vita</span><b>${fmt(s.hp)}</b>${s.eh?`<em>+${fmt(s.eh)}</em>`:''}</div></div>
  ${secChips(g)?`<div class="gchips">${secChips(g)}</div>`:''}
  <details class="gabl"><summary><span class="gab2 sk">⚡ ${esc(h.sk.n)}</span>${h.ps?'<span class="gab2 p">◆ Passiva</span>':''}${g.ab.map(a=>`<span class="gab2 ${a.t}">${a.t==='a'?'⚡':'◆'} ${esc(a.n)}</span>`).join('')}<em>dettagli ▾</em></summary>${abl}</details></div>`;
 const tabs=`<div class="gtabs">${[['zaino','🎒','Zaino'],['eroe','⭐','Eroe'],['form','🛡','Formazione'],['pers','👥','Personaggi']].map(([k,ic,n])=>`<button type="button" data-act="tab" data-t="${k}" aria-pressed="${gTab===k}"><i>${ic}</i>${n}</button>`).join('')}</div>`;
 let body='';
 if(gTab==='zaino'){let l=invGroups();if(gFilt>=0)l=l.filter(it=>slotOf(it)===gFilt);if(gMine)l=l.filter(it=>clsM(it,h)===1);
  l.sort(gSort==='q'?(a,b)=>b.g-a.g||(b.s||0)-(a.s||0)||slotOf(a)-slotOf(b)||a.id-b.id:(a,b)=>slotOf(a)-slotOf(b)||b.g-a.g||(b.s||0)-(a.s||0)||a.id-b.id);
  body=`<div class="gtool"><button type="button" class="gsort" data-act="sort">${gSort==='q'?'Per qualità':'Per tipo'}</button><b>Zaino</b><button type="button" class="gsort" data-act="mine" aria-pressed="${!!gMine}">${gMine?'Solo '+CLS[h.cls]:'Tutte le classi'}</button></div>
  <div class="gfil"><button type="button" data-act="filt" data-k="-1" aria-pressed="${gFilt<0}">Tutti</button>${GSLOT.map((x,k)=>`<button type="button" data-act="filt" data-k="${k}" aria-pressed="${gFilt===k}" aria-label="${x.n}">${icon(x.ic)}</button>`).join('')}</div>
  ${l.length?`<div class="igrid ginv">${l.map(it=>{const by=equippedBy(it.u),ab=ABIL[it.id],up=better(it,h);return`<button type="button" class="icell${by===h?' cur':''}${it.cls&&it.cls!==h.cls?' half':''}" data-act="gitem" data-u="${it.u}">${itemTile(it.id,{u:it.u,who:by?by.name.split(' ').pop():''})}${ab?`<i class="gab ${ab.t}">${ab.t==='a'?'⚡':'◆'}</i>`:''}${up?'<i class="gup" title="Migliore di quello equipaggiato">▲</i>':''}${it.cnt>1&&!by?`<span class="ccount">×${it.cnt}</span>`:''}<small>${esc(it.n)}</small></button>`}).join('')}</div>`:`<p class="note">${gFilt>=0?'Nessun oggetto di tipo '+GSLOT[gFilt].n.toLowerCase()+': cercalo in Negozio, nelle buste o vincendo i livelli.':'Zaino vuoto: compra qualcosa in Negozio o vinci un livello.'}</p>`}
  <p class="note">▲ = migliore di quello che ${esc(h.name)} indossa ora · ⚡ abilità attiva · ◆ abilità passiva · in arancio gli oggetti di un'altra classe: valori dimezzati, niente poteri né bonus di set.</p>`}
 else if(gTab==='eroe'){const c=CURVES[hkey(h)],need=c.exp[st.lv-1],ev=hev(h),tc=trainCost(st.lv);
  body=`<div class="sqd"><div class="sqcard" data-act="zoom">${cardHTML(h)}</div><div class="sqinfo"><h2>${esc(h.name)}</h2><div class="note">${EL[h.el].n} · ${CLS[h.cls]}</div>${potLine(h)}${supInfo(h)}
  <div class="lv">Liv. ${st.lv}<span class="xp"><i style="width:${st.lv>=30?100:Math.round(st.exp/need*100)}%"></i></span><span class="note">${st.lv>=30?'max':st.exp+'/'+need}</span></div>
  ${st.lv<30?`<button type="button" class="btn2 wide" data-act="train"${S.gold<tc?' disabled':''}>Allenamento: +${Math.round(need*.25)} EXP · ${tc.toLocaleString('it-IT')} oro</button>`:''}</div></div>
  <div class="evo2"><div class="evh"><b>${EVN[ev]} di 7</b><span class="evpips">${'●'.repeat(ev+1)}${'○'.repeat(6-ev)}</span></div>
  ${ev<6?`<div class="evbar"><i style="width:${Math.min(100,heroSpare(h)/EVC[ev]*100)}%"></i><span>Copie da fondere ${heroSpare(h)} / ${EVC[ev]}</span></div><button type="button" class="btn wide evbtn" data-act="evolve"${canEvolve(h)?'':' disabled'}>Evolvi a ${ev+2} · ${EVC[ev]} copie + ${EVG[ev].toLocaleString('it-IT')} oro</button><p class="note">Evoluzione ${ev+2}: statistiche +${Math.round((EVM[ev+1]-1)*100)}% in totale, effetto carta «${EVFX[ev+1]}».</p>`:'<p class="note">Evoluzione massima raggiunta.</p>'}
  <p class="note">In campo: versione ${VER[hver(h)].n}${VER[hver(h)].b>1?' (+'+Math.round((VER[hver(h)].b-1)*100)+'% statistiche)':''} · <button type="button" class="linkb" data-act="card">vedi carta e versioni</button></p></div><p class="note">${esc(h.bio||'')}</p>`}
 else if(gTab==='form'){const els=S.team.map(id=>HERO[id].el),miss=ELS.filter(e=>!els.includes(e));
  const slot=i=>{const x=HERO[S.team[i]];return`<button type="button" class="fslot p${i}${sqSlot===i?' on':''}" data-act="slot" data-i="${i}" style="--c:${EL[x.el].c}"><img src="${heroChibi(x)}" alt=""><b>${esc(x.name)}</b><small>${TEAM_POS[i]}</small></button>`};
  body=`<p class="note">Tocca una posizione e poi un personaggio. Attacca per primo chi è in alto a sinistra, poi in alto a destra, in basso a sinistra e in basso a destra. I colori senza personaggi non fanno danni.</p><div class="form">${[0,1,2,3].map(slot).join('')}</div>
  ${sqSlot!==null?`<p class="note hint2">Scegli chi mettere in <b>${TEAM_POS[sqSlot]}</b> <button type="button" class="btn2 sm" data-act="cancel">Annulla</button></p>${rosterHTML()}`:''}
  ${miss.length?`<p class="note warn">Nessun personaggio di ${miss.map(e=>EL[e].n).join(', ')}: le gemme di quel colore non fanno danni.</p>`:''}${teamSummary()}`}
 else body=`<p class="note">Tocca un personaggio per vederlo in alto con il suo equipaggiamento.</p>${rosterHTML()}`;
 $('squad').innerHTML=top+tabs+`<div class="gbody">${body}</div>`;tilt($('squad'))}
function rosterHTML(){return`<div class="groster">${HEROES.map(x=>{const o=owned(x),inT=S.team.includes(x.id),st=S.heroes[x.id];
 return o?`<button type="button" class="gro r${hr(x)}${x.id===sqHero?' sel':''}" data-act="hero" data-h="${x.id}" style="--c:${EL[x.el].c}"><span class="gro-i" style="background-image:url(${heroArt(x)})"></span>${inT?`<i class="gro-t">${S.team.indexOf(x.id)+1}°</i>`:''}${canEvolve(x)?'<span class="evready">Evolvi!</span>':''}<b>${esc(x.name)}</b><span class="gro-l"><em style="width:${st.lv/30*100}%"></em><small>Liv. ${st.lv}/30</small></span></button>`
  :`<div class="gro lock" style="--c:#555"><span class="gro-i" style="background-image:url(${heroArt(x)})"></span><b>${esc(x.name)}</b><span class="gro-l"><small>${x.guest?'Sfida in Battaglia':'Cap. '+x.ch+' · '+x.need+'★'}</small></span></div>`}).join('')}</div>`}
/* scheda di un oggetto dello zaino, confrontato con quello che l'eroe indossa nello stesso slot */
function openGear(u){const it=invItem(u);if(!it)return;const h=HERO[sqHero],st=S.heroes[h.id],k=slotOf(it),cu=st.eq[k]&&st.eq[k]!==u?invItem(st.eq[k]):null,by=equippedBy(u),q=GQ[it.g],m=clsM(it,h),sec=itemSec(it),cs=cu?itemSec(cu):null,ab=ABIL[it.id],cm=cu?clsM(cu,h):1;
 const row=(lab,v,cv,suf='')=>v||cv?`<div class="ist"><span>${lab}</span><b>${v?'+'+fmt(v)+suf:'—'}${cu?(()=>{const d=Math.round(v-cv);return d?` <em class="${d>0?'up':'dn'}">${d>0?'▲':'▼'}${fmt(Math.abs(d))}</em>`:''})():''}</b></div>`:'';
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button>
 <div class="idet" style="--q:${q.c}"><div class="idh"><b>${esc(it.n)}${it.s?' '+'★'.repeat(it.s):''}</b><span>${q.n} · ${GSLOT[k].n} · ${CLS[it.cls]}</span>${it.w?`<span class="iset">${esc(setName(it.w))} · mondo ${it.w} · ${it.rare?'set raro':'set base'} · completo da ${CLS[setCls(it.w,it.rare)]}</span>`:''}</div>
 <div class="idb"><div>${itemTile(it.id,{u,big:1})}</div><div class="ids">
  ${row('Attacco',it.atk*m,cu?cu.atk*cm:0)}${row('Vita',it.hp*m,cu?cu.hp*cm:0)}
  ${Object.keys(SECN).map(s=>row(SECN[s][0],s==='rapid'?(m<1?0:sec[s]):Math.round(sec[s]*m),cs?(s==='rapid'?(cm<1?0:cs[s]):Math.round(cs[s]*cm)):0,s==='rapid'?' turni':'%')).join('')}
  ${by?`<div class="ist"><span>Indossato da</span><b>${esc(by.name)}</b></div>`:''}</div></div>
 ${m<1?`<p class="note warn">Oggetto da ${CLS[it.cls]}: su ${esc(h.name)} (${CLS[h.cls]}) i valori sono dimezzati, i poteri non si attivano e non conta per il bonus del set.</p>`:''}
 ${ab?`<div class="gak ${ab.t}"><i>${ab.t==='a'?'⚡':'◆'}</i><div><b>${esc(ab.n)}${m<1?' · non attiva':''}</b><span>${esc(abTxt(ab))}</span></div></div>`:''}
 ${cu?`<p class="note">Confronto con ${esc(cu.n)} che ${esc(h.name)} indossa ora.</p>`:''}
 <div class="row2">${by===h?`<button type="button" class="btn2" id="gun">Togli</button>`:`<button type="button" class="btn" id="geq">Equipaggia su ${esc(h.name)}</button>`}<button type="button" class="btn2" id="gcard">Fusione e collezione</button></div>
 ${by&&by!==h?`<p class="note">Equipaggiandolo lo togli a ${esc(by.name)}.</p>`:''}</div>`;
 $('modal').classList.add('on','big','itemd');$('cls').onclick=closeModal;
 if($('geq'))$('geq').onclick=()=>{equipOn(h,u);save();closeModal();toast(it.n+' su '+h.name);renderSquad()};
 if($('gun'))$('gun').onclick=()=>{st.eq[k]=null;save();closeModal();toast('Oggetto tolto');renderSquad()};
 $('gcard').onclick=()=>{closeModal();openItemCard('i:'+it.id)}}
$('squad').addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b||b.disabled)return;const act=b.dataset.act,h=HERO[sqHero],st=S.heroes[sqHero];
 if(act==='gprev'||act==='gnext'){const l=S.team,i=l.indexOf(sqHero);sqHero=l[i<0?0:(i+(act==='gnext'?1:l.length-1))%l.length]}
 else if(act==='gslot'){const k=+b.dataset.k,u=st.eq[k];if(u){openGear(u);return}gTab='zaino';gFilt=k;renderSquad();const gb=document.querySelector('.gtabs');if(gb)gb.scrollIntoView({behavior:'smooth',block:'start'});return}
 else if(act==='gitem'){openGear(+b.dataset.u);return}
 else if(act==='tab'){gTab=b.dataset.t;sqSlot=null}
 else if(act==='sort')gSort=gSort==='q'?'t':'q';
 else if(act==='filt')gFilt=+b.dataset.k;else if(act==='mine')gMine=gMine?0:1;
 else if(act==='slot'){const i=+b.dataset.i;sqSlot=sqSlot===i?null:i}
 else if(act==='cancel')sqSlot=null;
 else if(act==='hero'){const id=b.dataset.h;if(sqSlot!==null){const j=S.team.indexOf(id);if(j>=0)S.team[j]=S.team[sqSlot];S.team[sqSlot]=id;sqSlot=null;save();toast(HERO[id].name+' in '+TEAM_POS[S.team.indexOf(id)])}else{sqHero=id;appEl().scrollTo({top:0,behavior:'smooth'})}}
 else if(act==='zoom'){const f=$('fs');f.innerHTML=`<img src="${heroArt(h)}" alt="${esc(h.name)}">`;f.classList.add('on');return}
 else if(act==='train'){const c=CURVES[hkey(h)],need=c.exp[st.lv-1],cost=trainCost(st.lv);if(S.gold<cost)return;S.gold-=cost;const up=gainExp(h,Math.round(need*.25));save();setGold();if(up)toast(h.name+' sale al livello '+st.lv+'!')}
 else if(act==='evolve'){const fr=cardHTML(h),nc=EVC[hev(h)];if(!doEvolve(h))return;evoAnim(cardHTML(h),EVN[hev(h)]+'!',h.name+' · effetto «'+EVFX[hev(h)]+'»',{from:fr,n:nc,grade:hev(h),cl:CLP_H[hev(h)]}).then(()=>renderSquad());return}
 else if(act==='card'){openHeroCard(h.id);return}
 const y=appEl().scrollTop;renderSquad();appEl().scrollTop=y});

/* salvataggi precedenti ai completi per classe: i pezzi indossati da un'eroina di un'altra classe diventano il pezzo equivalente della sua classe */
if(!S.it3){HEROES.forEach(h=>{const st=S.heroes[h.id];if(!st||!st.eq)return;st.eq.forEach(u=>{const x=u&&S.inv.find(i=>i.u===u),b=x&&ITEM[x.id];if(!b||!b.cls||b.cls===h.cls)return;
 let best=null,bd=1e9;ITEMS.forEach(n=>{if(n.k!==b.k&&!(slotOf(n)===0&&slotOf(b)===0))return;if(n.cls!==h.cls)return;const d=Math.abs(Math.log(Math.max(1,n.atk+n.hp/12)/Math.max(1,b.atk+b.hp/12)))+(n.rare!==b.rare?.05:0);if(d<bd){bd=d;best=n}});if(best)x.id=best.id})});S.it3=1;save()}
