/* ===== Premi di accesso: calendario di 7 giorni (stile Archero) + scrigni settimanali (stile Snap/Pocket).
   Ogni giorno consecutivo fa avanzare la serie; ogni settimana completata alza il livello dei premi (fino alla 4ª).
   Saltare un giorno azzera la serie: si riparte dal Giorno 1 della Settimana 1. ===== */
let dayOff=0,dailyShown=-1;
const dS=()=>{if(!S.daily)S.daily={last:-9,streak:0};return S.daily};
const dToday=()=>{const d=new Date(Date.now()+dayOff*864e5);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const DMUL=[1,1.5,2,3],dfmt=n=>Math.round(n).toLocaleString('it-IT');
function dState(){const d=dS(),t=dToday();
 if(d.last===t)return{done:true,streak:d.streak,broken:false};
 if(d.last===t-1)return{done:false,streak:d.streak,broken:false};
 return{done:false,streak:0,broken:d.streak>0}}
/* premio del giorno i (0..6) nella settimana w (0 = prima) */
function dayRw(i,w){const m=DMUL[Math.min(w,3)],x=Math.min(w,3);
 return[(g=>[{k:'gold',v:g,t:`${dfmt(g)} oro`,ic:'gold'},{k:'en',v:10+5*x,t:`${10+5*x} Energia`,ic:'en'}])(Math.round(goldRef()*1.5*m/50)*50),
 [{k:'hg',v:2+x,t:`${2+x} Clessidre busta`,ic:'hg'}],
 [{k:'dia',v:Math.round(20*m),t:`${dfmt(20*m)} Diamanti`,ic:'dia'}],
 [{k:'card',v:w<2?[3,4]:[4,5],t:w<2?'Carta misteriosa':'Carta misteriosa rara',ic:w<2?'card':'card2'}],
 (g=>[{k:'gold',v:g,t:`${dfmt(g)} oro`,ic:'gold'},{k:'en',v:15+5*x,t:`${15+5*x} Energia`,ic:'en'}])(Math.round(goldRef()*2.5*m/50)*50),
 [{k:'whg',v:3+x,t:`${3+x} Clessidre Scelta`,ic:'whg'}],
 [{k:'item',v:Math.min(5,3+w),t:`Equipaggiamento ${GQ[Math.min(5,3+w)].n.toLowerCase()}`,ic:'item'},{k:'dia',v:Math.round(40*m),t:`${dfmt(40*m)} Diamanti`,ic:'dia'}]][i]}
/* scrigno della settimana w completata */
function weekRw(w){return[[{k:'card',v:[5,6],t:'Carta misteriosa illustrata',ic:'card2'}],
 [{k:'dia',v:100,t:'100 Diamanti',ic:'dia'},{k:'whg',v:5,t:'5 Clessidre Scelta',ic:'whg'}],
 [{k:'item',v:5,t:'Equipaggiamento leggendario',ic:'item'}],
 [{k:'card',v:[6,7],t:'Carta misteriosa speciale',ic:'card2'},{k:'dia',v:150,t:'150 Diamanti',ic:'dia'}]][Math.min(w,3)]}
const WNAME=['Scrigno di bronzo','Scrigno d\'argento','Scrigno d\'oro','Scrigno leggendario'];
async function giveRw(rw){const cs=ensureC();
 if(rw.k==='gold'){S.gold+=rw.v;setGold()}else if(rw.k==='en'){if(typeof enAdd==='function')enAdd(rw.v)}else if(rw.k==='hg')cs.hg+=rw.v;else if(rw.k==='whg')cs.whg+=rw.v;else if(rw.k==='dia')addDia(rw.v);
 else if(rw.k==='card'){let pool=CARDS.filter(x=>x.r>=rw.v[0]&&x.r<=rw.v[1]&&cardOk(x)&&x.t!=='item');if(!pool.length)pool=CARDS.filter(x=>x.r>=3&&cardOk(x)&&x.t!=='item');const nw=pool.filter(x=>!cs.cards[x.id]);if(nw.length)pool=nw;const card=pool[Math.random()*pool.length|0];if(card){const gr=grant(card);save();return{card,isNew:gr.isNew,note:gr.note}}}
 else if(rw.k==='item'){const it=giveItem(rw.v);save();return{card:CARD['i:'+it.id],isNew:S.inv.filter(x=>x.id===it.id).length===1,note:GSLOT[slotOf(it)].n}}
 save();return null}
const rwIc=rw=>rw.ic==='en'?'<span class="dic dien">⚡</span>':`<span class="dic" style="background-image:url(img/rw_${rw.ic}.jpg)"></span>`;
/* schermata di festa per i premi in valuta, poi rivelazione delle carte */
function rwPop(list,title){return new Promise(res=>{const ov=$('pkov'),pop=document.createElement('div');pop.className='dpop';
 pop.innerHTML=`<div class="dpin"><h3 class="dpt">${esc(title)}</h3><div class="dpl">${list.map((rw,k)=>`<div class="dpi" style="animation-delay:${.25+k*.18}s">${rwIc(rw)}<b>+${esc(rw.t)}</b></div>`).join('')}</div><button type="button" class="btn" id="dpok">Ottimo!</button></div>`;
 ov.appendChild(pop);requestAnimationFrame(()=>{const r=pop.querySelector('.dpl').getBoundingClientRect();if(typeof burstFx==='function')burstFx(pop,r,'#ffd36b',26,.5)});
 $('dpok').onclick=e=>{e.stopPropagation();pop.remove();res()}})}
async function dClaim(){const st=dState();if(st.done)return;const d=dS(),t=dToday();
 if(d.last!==t-1)d.streak=0;d.streak++;d.last=t;const n=d.streak,i=(n-1)%7,w=Math.floor((n-1)/7);
 const list=dayRw(i,w);let wk=null;if(n%7===0)wk=weekRw(w);save();
 const cards=[];for(const rw of list){const c=await giveRw(rw);if(c)cards.push(c)}
 await rwPop(list,`Giorno ${i+1} · Settimana ${w+1}`);
 if(cards.length)await cardReveal(cards,{title:`Premio del giorno ${i+1}`,chest:1}),$('pkov').classList.add('on');
 if(wk){const wc=[];for(const rw of wk){const c=await giveRw(rw);if(c)wc.push(c)}
  await rwPop(wk,`${WNAME[Math.min(w,3)]}: settimana ${w+1} completata!`);
  if(wc.length)await cardReveal(wc,{title:WNAME[Math.min(w,3)],chest:1}),$('pkov').classList.add('on')}
 save();setGold();dBadge()}
function dLeft(){const d=new Date(Date.now()+dayOff*864e5),e=new Date(d);e.setHours(24,0,0,0);const m=Math.max(1,Math.ceil((e-d)/6e4));return`${Math.floor(m/60)} h ${m%60} min`}
function dailyHTML(){const st=dState(),n=st.streak,ti=st.done?(n-1)%7:n%7,w=st.done?Math.floor((n-1)/7):Math.floor(n/7),base=w*7;
 const day=k=>{const g=base+k+1,s=g<=n?'done':(!st.done&&k===ti)?'today':'lock',rw=dayRw(k,w);
  return`<div class="dday ${s}${k===6?' big':''}"><small>Giorno ${k+1}</small><div class="dics">${rw.map(rwIc).join('')}</div><b>${rw.map(r=>esc(r.t)).join(' + ')}</b>${s==='done'?'<i class="dchk">✔</i>':''}</div>`};
 const wks=[0,1,2,3].map(k=>{const g=(k+1)*7,s=n>=g?'done':'lock',cur=Math.floor(n/7)===k||(k===3&&n>=21);
  return`<div class="dwk ${s}${cur&&s!=='done'?' cur':''}"><span class="dwc">${weekRw(k).map(rwIc).join('')}</span><b>Sett. ${k+1}</b><small>${s==='done'?'✔ ottenuto':g+' giorni'}</small></div>`}).join('');
 const pct=Math.min(100,n/28*100);
 return`<div class="dlw"><div class="clh dlh"><b>Premi di accesso</b><button type="button" class="clx" id="dlx" aria-label="Chiudi">✕</button></div>
 <div class="dlbody">
 <div class="dstreak"><span class="dfl">🔥</span><span><b>${n?`Serie di ${n} ${n===1?'giorno':'giorni'}`:'Nessuna serie attiva'}</b><small>Settimana ${w+1}${w>=3?' · premi al massimo':` · premi ×${DMUL[Math.min(w,3)]}`}</small></span></div>
 ${st.broken?'<p class="dwarn">Hai saltato un giorno: la serie è ricominciata dal Giorno 1.</p>':''}
 <div class="dgrid">${[0,1,2,3,4,5,6].map(day).join('')}</div>
 <h4 class="dsub">Scrigni settimanali</h4>
 <div class="dweeks"><div class="dbar"><i style="width:${pct}%"></i></div>${wks}</div>
 <p class="dnote">Ogni settimana di accessi consecutivi aumenta i premi del calendario. Se salti un giorno si riparte dal Giorno 1.</p>
 ${(()=>{const c=ensureC(),done=Object.keys(c.dm.done).length,ok=done>=3&&!c.dm.claimed;return`<h4 class="dsub">Missioni di oggi</h4><ul class="dmis">${MISS.map(([k,t])=>`<li class="${c.dm.done[k]?'ok':''}"><i>${c.dm.done[k]?'✔':'○'}</i>${esc(t)}</li>`).join('')}</ul>
 <div class="dmrw"><span>Completane 3 su 5 · <b>${done}/5</b></span><span class="dmprize">4 ⏳ + ${DIA_GAIN.daily} 💎</span></div>
 <button type="button" class="btn${ok?'':'2'} wide" id="dmgo"${ok?'':' disabled'}>${c.dm.claimed?'✔ Ritirato oggi':ok?'Ritira il premio delle missioni':'Completa altre '+Math.max(0,3-done)+' missioni'}</button>`})()}
 ${(()=>{const lv=clLevel(),got=clS().got,cur=Math.floor(lv/CL_STEP),ms=[];for(let m=Math.max(1,got);m<=got+3;m++)ms.push(m);return`<h4 class="dsub">Livello Collezione · ${lv}</h4><ul class="dcl">${ms.map(m=>{const rw=clReward(m),st=m<=got?'✔ ritirato':m<=cur?'da ritirare!':'al livello '+m*CL_STEP;return`<li class="${m<=got?'ok':m<=cur?'rdy':''}">${rwIc(rw)}<b>${esc(rw.t)}</b><small>${st}</small></li>`}).join('')}</ul><button type="button" class="btn2 wide" id="clgo">Apri il Livello Collezione</button>`})()}
 </div>
 <div class="dfoot">${st.done?`<button type="button" class="btn2" disabled>Torna tra ${dLeft()}</button>`:`<button type="button" class="btn" id="dgo">Riscatta il Giorno ${ti+1}</button>`}</div></div>`}
function openDaily(){return new Promise(res=>{const ov=$('pkov');ov.innerHTML=dailyHTML();ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;dailyShown=dToday();
 const close=()=>{ov.classList.remove('on');ov.innerHTML='';dBadge();res()};
 $('dlx').onclick=close;
 const bindX=()=>{if($('dmgo'))$('dmgo').onclick=()=>{const c=ensureC();if(c.dm.claimed||Object.keys(c.dm.done).length<3)return;c.dm.claimed=1;c.hg+=4;addDia(DIA_GAIN.daily);save();setGold();toast('+4 Clessidre · +'+DIA_GAIN.daily+' 💎');ov.innerHTML=dailyHTML();$('dlx').onclick=close;bindX()};if($('clgo'))$('clgo').onclick=()=>{openCL().then(()=>openDaily())}};bindX();
 if($('dgo'))$('dgo').onclick=async()=>{$('dgo').disabled=true;const t=ov.querySelector('.dday.today');if(t)t.classList.add('claim');await new Promise(r=>setTimeout(r,550));await dClaim();ov.innerHTML=dailyHTML();ov.classList.add('on');$('dlx').onclick=close;bindX()}})}
function dBadge(){const b=document.querySelector('[data-side=login]');if(b)b.classList.toggle('dot',!dState().done)}
document.querySelectorAll('[data-side=login]').forEach(b=>b.onclick=()=>openDaily());
/* all'apertura del menu principale, una volta al giorno, il calendario si apre da solo */
{const rl=renderLobby;renderLobby=function(){rl();dBadge();if(!window.__NODAILY&&!dState().done&&dailyShown!==dToday())setTimeout(()=>{if($('v-lobby').classList.contains('on')&&!$('pkov').classList.contains('on'))openDaily()},500)}}
