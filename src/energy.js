/* ===== Energia (stile Archero, ma più gentile) =====
   - massimo 30, si ricarica di 1 ogni 8 minuti (pieno in 4 ore); i premi possono superare il massimo (fino a 99)
   - livello nuovo: 5 energia · livello già superato (farming): 3 · capitolo 1: gratis, per imparare senza pensieri
   - sconfitta: si perde solo 1 energia, il resto torna indietro · ritirata prima della prima mossa: rimborso completo
   - ricarica con diamanti: 3 volte al giorno, a prezzo crescente; energia anche nei premi di accesso */
const EN_MAX=30,EN_CAP=99,EN_MS=8*60e3,EN_BUY=[40,80,120],EN_PACK=30;
let enSpent=0;
const enS=()=>{if(!S.en)S.en={v:EN_MAX,t:Date.now(),bd:'',bn:0};const e=S.en,n=Date.now();if(e.v>=EN_MAX)e.t=n;else{const k=Math.floor((n-e.t)/EN_MS);if(k>0){e.v=Math.min(EN_MAX,e.v+k);e.t+=k*EN_MS;if(e.v>=EN_MAX)e.t=n}}return e};
const enCost=i=>{const s=STAGES[i];if(!s||s.ch===1)return 0;return S.stars[s.id]?3:5};
function enAdd(n){const e=enS();e.v=Math.min(EN_CAP,e.v+n);save();enDraw()}
function enLeft(){const e=enS();if(e.v>=EN_MAX)return'';const ms=EN_MS-(Date.now()-e.t),full=ms+(EN_MAX-e.v-1)*EN_MS,f=x=>{const m=Math.ceil(x/6e4);return m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`};return{next:f(ms),full:f(full)}}
function enDraw(){const b=$('env');if(b)b.textContent=enS().v+'/'+EN_MAX}
function enBuyCost(){const e=enS(),d=new Date().toDateString();if(e.bd!==d){e.bd=d;e.bn=0}return e.bn<EN_BUY.length?EN_BUY[e.bn]:null}
function openEnergy(need,then){const e=enS(),l=enLeft(),c=enBuyCost();
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Energia</h2>
 <div class="enbig"><span class="enbolt">⚡</span><b>${e.v}</b><small>/ ${EN_MAX}</small></div>
 ${need?`<p class="dwarn">Servono ${need} energia per questo livello.</p>`:''}
 <ul class="rew"><li>Livello nuovo<b>5 ⚡</b></li><li>Livello già superato<b>3 ⚡</b></li><li>Capitolo 1<b>gratis</b></li><li>Se perdi<b>perdi solo 1 ⚡</b></li>${l?`<li>Prossima ricarica<b>tra ${l.next}</b></li><li>Pieno<b>tra ${l.full}</b></li>`:'<li>Ricarica<b>al massimo</b></li>'}</ul>
 <p class="note">Si ricarica da sola: 1 ogni 8 minuti, pieno in 4 ore. Altra energia arriva dai premi di accesso.</p>
 <div class="row2"><button type="button" class="btn2" id="cls2">Chiudi</button><button type="button" class="btn" id="enbuy"${c==null||dia()<c?' disabled':''}>${c==null?'Ricariche finite oggi':`+${EN_PACK} ⚡ · ${c} 💎`}</button></div>`;
 $('modal').classList.add('on');$('cls').onclick=$('cls2').onclick=closeModal;
 $('enbuy').onclick=()=>{const c2=enBuyCost();if(c2==null||!spendDia(c2))return;S.en.bn++;enAdd(EN_PACK);setGold();toast('+'+EN_PACK+' energia');if(then&&enS().v>=need){closeModal();then()}else openEnergy(need,then)}}
/* il costo si paga all'avvio; la sconfitta ne restituisce quasi tutto */
{const ss=startStage;startStage=function(i){if(window.__NOENERGY)return ss(i);const c=enCost(i),e=enS();if(e.v<c){openEnergy(c,()=>startStage(i));return}e.v-=c;if(e.v<EN_MAX&&e.v+c>=EN_MAX)e.t=Date.now();enSpent=c;save();enDraw();return ss(i)}}
{const fi=finish;finish=function(win,retired){if(!win&&enSpent){const r=retired&&moves===0?enSpent:enSpent-1;if(r>0)enAdd(r)}enSpent=0;return fi(win,retired)}}
{const h=document.querySelector('header .cur');if(h&&!$('env')){const b=document.createElement('button');b.type='button';b.className='gold engy';b.id='enb';b.setAttribute('aria-label','Energia');b.innerHTML='<span class="enbolt">⚡</span><span id="env"></span>';h.prepend(b);b.onclick=()=>openEnergy()}}
enDraw();setInterval(enDraw,30e3);
