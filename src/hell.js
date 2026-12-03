/* ---- Porta degli Inferi: torre settimanale ----
   10 piani di fila (2 ondate nei piani 1-3, 3 nei 4-7, 4 negli 8-10). La difficoltà parte dal livello del giocatore
   (l'ultimo boss di capitolo battuto) e sale piano dopo piano; l'ultimo piano è un boss rinforzato del 50%.
   La vita della squadra si conserva tra i piani (+20% di cura). Se perdi, ti ritiri o chiudi il gioco, si ricomincia dal piano 1.
   Ingresso: 6 energia per corsa. Premi:
   - ogni piano vinto paga subito oro (e diamanti dal piano 6);
   - il record della settimana sblocca, una volta sola, i premi ai piani 3, 5, 7, 9;
   - completare tutti i 10 piani dà la ricompensa degli Inferi: una carta Variante 1 (rarissima) + 300 diamanti.
   Ogni lunedì la torre cambia composizione e i premi settimanali si azzerano. */
const HELL_N=10,HELL_COST=6;
const hellWeek=()=>Math.floor((Date.now()/864e5+3)/7);
const HELL_MS={3:{t:'50 💎',g:()=>({k:'dia',v:50,t:'50 Diamanti',ic:'dia',tag:'Rara',r:6})},
 5:{t:'Oggetto raro del tuo mondo',g:()=>{const w=Math.min(11,Math.max(1,hellRef())),l=ITEMS.filter(i=>i.w===w&&i.rare);return{card:CARD['i:'+l[Math.random()*l.length|0].id],tag:'Rara',r:7}}},
 7:{t:'150 💎 + 6 Clessidre Scelta',g:()=>({k:'dia',v:150,t:'150 Diamanti',ic:'dia',tag:'Rara',r:7}),x:()=>{ensureC().whg+=6}},
 9:{t:'Carta Corona di un\'eroina',g:()=>{const own=HEROES.filter(owned),h=own[Math.random()*own.length|0];return{card:CARD['c:'+h.id],tag:'Rarissima',r:8}}},
 10:{t:'Variante 1 + 300 💎',g:()=>{const v=typeof v1Pick==='function'&&v1Pick();return v?{card:v,tag:'Rarissima',r:9}:{k:'dia',v:600,t:'600 Diamanti',ic:'dia',tag:'Rarissima',r:9}},x:()=>addDia(300)}};
function hellS(){const w=hellWeek();if(!S.hell||S.hell.w!==w)S.hell={w,best:0,got:{},clears:0};return S.hell}
/* capitolo di riferimento: l'ultimo il cui boss è stato battuto */
function hellRef(){let c=0;Object.keys(CHAPTERS).map(Number).forEach(k=>{if((S.stars[k+'-7']||0)>0)c=Math.max(c,k)});return c}
const hellOpen=()=>hellRef()>=2;
let HR=null; /* corsa in corso (solo in memoria: chiudere il gioco la annulla) */
function hellBuild(){const c=Math.min(11,hellRef()),w=hellWeek();for(let i=STAGES.length-1;i>=0;i--)if(STAGES[i].hell)STAGES.splice(i,1);
 let sd=w*97+c*13;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
 const pool=STAGES.filter(s=>s.ch===c&&!s.world&&!s.boss).flatMap(s=>s.waves),boss=STAGES.find(s=>s.id===c+'-7');
 WCH.H=Object.assign({},chInfo(c),{n:'Porta degli Inferi'});
 for(let f=1;f<=HELL_N;f++){const n=f<=3?2:f<=7?3:4,m=.78+.07*(f-1),waves=[];
  for(let k=0;k<n;k++){const last=f===HELL_N&&k===n-1,src=last?boss.waves[boss.waves.length-1]:pool[rnd()*pool.length|0],mm=last?1.5:m*(k===n-1?1.08:1);
   waves.push(src.map(q=>({...q,hp:Math.round(q.hp*mm),atk:Math.round(q.atk*(.92+mm*.1))})))}
  STAGES.push({ch:'H',dw:c,id:'hell-'+f,hell:1,hf:f,world:'hell',wi:0,boss:f===HELL_N?1:0,at:[50,50],n:'Inferi · Piano '+f,d:'',par:99,gold:0,exp:0,foe:boss.foe,waves})}}
function hellGo(f){const i=STAGES.findIndex(s=>s.id==='hell-'+f);const o=window.__NOENERGY;window.__NOENERGY=1;try{startStage(i)}finally{window.__NOENERGY=o}}
function hellStartRun(){const e=enS();if(!window.__NOENERGY&&e.v<HELL_COST){openEnergy(HELL_COST,hellStartRun);return}
 if(!window.__NOENERGY){e.v-=HELL_COST;if(e.v<EN_MAX&&e.v+HELL_COST>=EN_MAX)e.t=Date.now();save();enDraw()}
 hellBuild();HR={f:1,hp:null};$('pkov').classList.remove('on');hellGo(1)}
/* la vita si conserva tra i piani */
{const ss=startStage;startStage=function(i){const r=ss(i);if(STAGES[i]&&STAGES[i].hell&&HR&&HR.hp!=null)team.hp=Math.max(1,Math.min(team.max,Math.round(team.max*Math.min(1,HR.hp+.2))));return r}}
function hellPay(f){const H=hellS(),out=[];const g=150*f+100;S.gold+=g;out.push(`+${g.toLocaleString('it-IT')} oro`);if(f>=6){addDia(5);out.push('+5 💎')}
 const ms=[];if(f>H.best){for(let k=H.best+1;k<=f;k++)if(HELL_MS[k]&&!H.got[k]){H.got[k]=1;const o=HELL_MS[k].g();wishGive(o);if(HELL_MS[k].x)HELL_MS[k].x();ms.push({k,o})}H.best=f}
 if(f===HELL_N){H.clears++;if(H.clears>1){addDia(100);out.push('+100 💎 (torre ripetuta)')}}
 save();setGold();return{out,ms}}
{const fi=finish;finish=function(win,retired){if(!(stage&&stage.hell))return fi(win,retired);busy=true;const f=stage.hf,box=$('overIn');
 if(!win){HR=null;box.innerHTML=`<h2>${retired?'Ritirata':'Sconfitta'} al piano ${f}</h2><p class="note">Negli Inferi non si torna indietro: la corsa riparte dal piano 1. Il tuo record della settimana è il piano ${hellS().best}.</p><div class="row2"><button class="btn2" type="button" id="hOut">Esci</button><button class="btn" type="button" id="hAgain">Riprova (${HELL_COST} ⚡)</button></div>`;
  $('over').classList.add('on');$('hOut').onclick=()=>{show('lobby')};$('hAgain').onclick=()=>{$('over').classList.remove('on');hellStartRun()};return}
 HR.hp=team.hp/team.max;const p=hellPay(f),end=f===HELL_N;
 box.innerHTML=`<h2>${end?'Inferi conquistati!':'Piano '+f+' superato'}</h2>${end?'<p class="note">Hai attraversato tutti i 10 piani della Porta degli Inferi.</p>':`<p class="note">Vita della squadra: ${Math.round(HR.hp*100)}% (+20% al prossimo piano). Se esci, la corsa finisce.</p>`}
  <ul class="rew">${p.out.map(t=>`<li>Premio del piano<b>${t}</b></li>`).join('')}${p.ms.map(m=>`<li>★ Record piano ${m.k}<b>${esc(m.o.card?m.o.card.n:m.o.t)}</b></li>`).join('')}</ul>
  ${p.ms.length?`<div class="hcards">${p.ms.map(m=>wishFace(m.o)).join('')}</div>`:''}
  <div class="row2">${end?'<button class="btn" type="button" id="hOut">Torna al menu</button>':`<button class="btn2" type="button" id="hQuit">Abbandona</button><button class="btn" type="button" id="hNext">Piano ${f+1} ▸</button>`}</div>`;
 $('over').classList.add('on');
 if(end){HR=null;$('hOut').onclick=()=>show('lobby')}else{$('hNext').onclick=()=>{HR.f=f+1;$('over').classList.remove('on');hellGo(f+1)};$('hQuit').onclick=()=>{HR=null;show('lobby')}}}}
function openHell(){const ov=$('pkov'),H=hellS();ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 if(!hellOpen()){toast('La Porta degli Inferi si apre dopo aver battuto il boss del mondo 2');return}
 const days=7-((new Date().getDay()+6)%7);
 ov.innerHTML=`<div class="pkbox gsf hellp"><h2>Porta degli Inferi</h2><p class="sub">10 piani di fila, sempre più duri. La vita non si ricarica: solo +20% tra un piano e l'altro. Se perdi o ti fermi, si ricomincia dal piano 1. La torre cambia tra ${days} ${days===1?'giorno':'giorni'}.</p>
  <div class="hlad">${Array.from({length:HELL_N},(_,k)=>{const f=HELL_N-k,ms=HELL_MS[f],done=H.best>=f;return`<div class="hrow${done?' ok':''}${f===HELL_N?' top':''}"><span class="hf">${f}</span><span class="hw">${f<=3?2:f<=7?3:4} ondate</span><span class="hr">${ms?(H.got[f]?'✔ ':'')+esc(ms.t):`${150*f+100} oro${f>=6?' + 5 💎':''}`}</span></div>`}).join('')}</div>
  <p class="sub">Record della settimana: <b>piano ${H.best}</b>${H.clears?` · completata ${H.clears} ${H.clears===1?'volta':'volte'}`:''}. Ogni piano vinto paga sempre oro; i premi ★ si ottengono una volta a settimana.</p>
  <div class="row2"><button class="btn2" type="button" id="hClose">Chiudi</button><button class="btn" type="button" id="hGo">Entra (${HELL_COST} ⚡)</button></div></div>`;
 ov.classList.add('on');$('hClose').onclick=()=>ov.classList.remove('on');$('hGo').onclick=hellStartRun}
{const b=document.querySelector('.o-hell');if(b){b.classList.remove('soon');b.removeAttribute('data-soon');b.setAttribute('aria-label','Porta degli Inferi: torre settimanale');b.onclick=openHell}}
