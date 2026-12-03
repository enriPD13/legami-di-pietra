/* ---- Ospiti: sfide speciali nella modalità Battaglia ----
   Ogni ospite è un eroe fuori dalla storia principale. Si sblocca dopo un mondo, si affronta in una sfida dedicata:
   la prima vittoria lo recluta, le successive danno copie per l'evoluzione (e i soliti premi). */
WCH.G=Object.assign({},CHAPTERS[3],{n:'Tana del Tasso'});
SPK.grifo={n:'Grifo',img:'dlg_grifo',cut:1,side:'r'};
const GUESTS=[{h:'grifo',st:'ev-grifo',after:3,n:'Tana del Tasso',
 d:'Un uomo-tasso con artigli di cristallo ha scavato la sua tana sotto le Isole del Cielo e non vuole visite. Battilo, e forse ti rispetterà.'}];
{const b=STAGES.find(s=>s.id==='3-7'),m=1.18;
 STAGES.push({ch:'G',dw:3,id:'ev-grifo',world:'guest',wi:0,boss:1,at:[50,50],n:'Tana del Tasso',d:GUESTS[0].d,par:b.par+2,gold:Math.round(b.gold*1.3/50)*50,exp:Math.round(b.exp*1.2),foe:b.foe,obj:b.obj,
  waves:b.waves.map(w=>w.map(f=>({...f,hp:Math.round(f.hp*m),atk:Math.round(f.atk*1.08)})))})}
STORY['ev-grifo']={pre:[['grifo','Grrr. Chi ha bussato? Nessuno bussa alla mia tana. La tana non ha nemmeno una porta.'],['brace','Cerchiamo schegge delle Pietre. Tu ne hai addosso parecchie, sembra.'],['grifo','Queste? Mi sono cresciute sulle mani. Ora sono artigli. Volete vederli da vicino?'],['nerea','Era una domanda retorica, vero?'],['grifo','No.']]};
RSTORY.grifo={join:[['grifo','Hm. Picchiate meglio di quanto sembrate. E sembrate deboli.'],['aurea','Lo prendiamo come un complimento?'],['grifo','Prendetelo come vi pare. Vengo con voi: là fuori c\'è roba da scavare, e qualcuno deve pur fare il lavoro sporco.'],['silvana','Benvenuto in squadra, Grifo.'],['grifo','Non abbracciatemi.']],
 wait:[['grifo','Ancora qui? Tornate quando saprete tenere il passo.']]};
function openGuests(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 ov.innerHTML=`<div class="pkbox gsf"><h2>Battaglia · Ospiti</h2><p class="sub">Sfide speciali contro eroi venuti da fuori. Vinci per reclutarli; ogni nuova vittoria dà una copia per l'evoluzione.</p>${GUESTS.map(g=>{const h=HERO[g.h],ok=(S.stars[g.after+'-7']||0)>0,own=owned(h),i=STAGES.findIndex(s=>s.id===g.st),st=S.stars[g.st]||0;
  return`<div class="gch${ok?'':' lock'}"><img src="${A[h.card]}" alt=""><div><b>${esc(h.name)}</b><p>${esc(g.d)}</p><small>${own?'Nella squadra ✔ · ripeti per le copie':'Sfida: '+esc(g.n)}${st?' · '+'★'.repeat(st):''}</small><small>${esc(SUP[h.id].n)} · ${esc(h.sk.n)}</small>${ok?`<button class="btn" type="button" data-g="${i}">Sfida</button>`:`<small>🔒 Sblocca completando il mondo ${g.after}</small>`}</div></div>`}).join('')}<button class="btn2" type="button" id="gclose">Chiudi</button></div>`;
 ov.classList.add('on');$('gclose').onclick=()=>ov.classList.remove('on');
 ov.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{ov.classList.remove('on');startStage(+b.dataset.g)})}
{const b=$('orbBattle');if(b)b.onclick=openGuests}
