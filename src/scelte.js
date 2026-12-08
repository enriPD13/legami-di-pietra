/* ---- Storia ramificata: prologo, scelte, menu Trama, Ricordi ----
   Stato della storia nel salvataggio: S.sto = {f: segnalini sì/no, aff: affinità tra coppie, bil: bilancia Libertà(+)/Custodia(−), done: dilemmi risolti}.
   Regola automatica dei dilemmi: chi sosteneva l'opzione scartata perde 1 di affinità con chi sosteneva quella scelta. */
function stoS(){if(!S.sto)S.sto={f:{},aff:{},bil:0,done:{}};return S.sto}
const affKey=(a,b)=>[a,b].sort().join('|');
function affAdd(a,b,n){const s=stoS(),k=affKey(a,b);s.aff[k]=Math.max(-5,Math.min(5,(s.aff[k]||0)+n))}
function bilAdd(n){const s=stoS();s.bil=Math.max(-10,Math.min(10,s.bil+n))}
const stoIf=c=>!c||(!!stoS().f[c.f])===c.v;

/* il prologo sostituisce i vecchi testi dei capitoli 1-3 */
Object.entries(PROLOGO.lv).forEach(([id,L])=>{const s=STAGES.find(x=>x.id===id);if(s){s.n=L.t;if(L.sit)s.d=L.sit}STORY[id]={pre:L.pre,post:L.post,choice:L.choice}});
/* ostacoli del tutorial: ogni livello mostra quello che Lumen spiega */
{const G={'2-1':{start:['lock',2]},'2-2':{start:['block',2]},'2-3':{start:['burn',1]},'3-4':{start:['lock',2],atk:['burn',1]},'3-6':{start:['block',2],atk:['lock',2]},'3-7':{start:['lock',1],atk:['burn',1]}};
 Object.entries(G).forEach(([id,g])=>{const s=STAGES.find(x=>x.id===id);if(s)s.gim=g})}

/* le battute con condizione compaiono solo se il segnalino corrisponde */
{const pd=playDialog;playDialog=lines=>pd((lines||[]).filter(l=>stoIf(l[2])))}

/* dilemma: due o tre posizioni sostenute da personaggi diversi */
function askChoice(id,ch){return new Promise(res=>{const box=document.createElement('div');box.className='choice on';box.setAttribute('role','dialog');box.setAttribute('aria-label','Scelta della squadra');
 box.innerHTML=`<div class="chbox"><small>La squadra deve decidere</small><p>${esc(ch.sit||'')}</p>${ch.opts.map((o,i)=>`<button type="button" class="chopt" data-i="${i}">${portrait(o.spk)}<span><b>${esc(o.lab)}</b><i>${esc(SPK[o.spk].n)}: «${esc(o.say)}»</i></span></button>`).join('')}<em>La scelta è definitiva.</em></div>`;
 document.body.appendChild(box);
 box.querySelectorAll('.chopt').forEach(b=>b.onclick=()=>{const o=ch.opts[+b.dataset.i],s=stoS();s.f[o.f]=o.v;s.done[id]=1;
  ch.opts.forEach(x=>{if(x!==o&&x.spk!==o.spk)affAdd(x.spk,o.spk,-1)});if(o.aff)o.aff.forEach(([a,c,n])=>affAdd(a,c,n));if(o.bil)bilAdd(o.bil);save();
  box.remove();playDialog([[o.spk,o.say]]).then(res)})})}

/* menu Trama: una scena per capitolo, sbloccata finendo il capitolo */
const chDoneT=c=>(S.stars[c+'-7']||0)>0;
function openTrama(){const rows=Object.entries(PROLOGO.trama).map(([c,t])=>{const ok=chDoneT(+c);
  return`<details class="tram${ok?'':' lock'}"${ok?'':' aria-disabled="true"'}><summary><b>Capitolo ${c} · ${esc(chInfo(+c).n)}</b><small>${ok?'Racconta '+esc(SPK[t.pov].n):'🔒 Completa il capitolo '+c}</small></summary>${ok?`<p>${esc(t.t)}</p>`:''}</details>`}).join('');
 $('modalBox').innerHTML=`<h2>Trama</h2><p class="note">Le scene si sbloccano giocando la storia.</p>${rows}<div class="row2"><button type="button" class="btn" id="cls">Chiudi</button></div>`;
 $('modal').classList.add('on');$('cls').onclick=closeModal;
 $('modalBox').querySelectorAll('.tram.lock summary').forEach(s=>s.onclick=e=>{e.preventDefault();toast('Si sblocca completando il capitolo')})}
{const side=document.querySelector('.side');if(side&&!side.querySelector('[data-side=trama]')){const b=document.createElement('button');b.type='button';b.dataset.side='trama';
 b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z" fill="#f3dfb0"/><path d="M20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z" fill="#ffd36b"/><path d="M6 8h5M6 11h5M14 8h4M14 11h4" stroke="#7a4a10" stroke-width="1.5"/></svg><span>Trama</span>';
 b.onclick=openTrama;side.appendChild(b)}}

/* Ricordi delle eroine nella scheda della carta: il ricordo n si sblocca finendo il capitolo n del prologo */
function ricordiHTML(h){const r=PROLOGO.ric[h.id];if(!r)return'';const lab=['Leggero','Profondo','Intimo'];
 return`<div class="ricordi"><h3>Ricordi</h3>${r.map((t,i)=>chDoneT(i+1)?`<details><summary>Ricordo ${i+1} · ${lab[i]}</summary><p>${esc(t)}</p></details>`:`<div class="rlock">🔒 Ricordo ${i+1}: completa il capitolo ${i+1}</div>`).join('')}</div>`}
