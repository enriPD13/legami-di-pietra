/* ================= SPLENDORE, IL DRAGO DEI DESIDERI =================
   Drago d'oro antico, saggio e incredibilmente vanitoso. Quando un capitolo ha tre stelle in tutte e sette le tappe
   (le "sette stelle del dragone") appare come una divinità e concede un desiderio: una carta fra tre coperte,
   con premi rari e rarissimi bilanciati sul capitolo. Ogni tanto fa capolino anche nei dialoghi della storia (chibi).
   Nessuno sa da che parte stia: aiuta le eroine, parla con l'Eco del Collezionista, si prende il merito di tutto.
   La storia ci scherza sopra: ogni volta che gli si chiede quale sia il suo ruolo, cambia argomento parlando di sé. */
SPK.splendore={n:'Splendore',img:'dlg_splendore',cut:1,side:'r'};
addCard({id:'p:splendore',t:'npc',r:6,n:'Splendore',img:'img/pt_splendore.jpg',pack:['valle'],cat:'spec'});
const DRAGON_TALK={
 1:[['splendore','Fermi. Inchinatevi. No, più in basso. Ecco: così si saluta il drago più splendido mai esistito.'],['aurea','E tu saresti…?'],['splendore','Splendore. Concedo un desiderio a chi sconfigge un boss. Perché? Perché sono generoso. E perché mi annoio.'],['silvana','Lavori per il Collezionista?'],['splendore','Lavoro per me stesso, tesoro. Scegli una carta, prima che cambi idea.']],
 2:[['splendore','Di nuovo voi. Il drago del vulcano era un mio lontano cugino. Molto meno bello di me, come avrete notato.'],['brace','L\'abbiamo appena sconfitto.'],['splendore','Lo so. Ho preso appunti. E ho applaudito. Dentro di me, con discrezione.']],
 3:[['nerea','Da che parte stai, alla fine?'],['splendore','Dalla parte migliore: la mia. Domanda successiva.'],['lumen','Non c\'è una domanda successiva.'],['splendore','Perfetto. Allora parliamo della mia criniera.']],
 4:[['splendore','Roma. Mi avevano dedicato una statua, sapete? Poi l\'hanno fusa per farci monete. Ingrati.'],['aurea','Monete d\'oro?'],['splendore','Ovviamente. Anche da fuso, valevo una fortuna.']],
 5:[['splendore','La Sfinge fa indovinelli. Io faccio complimenti. A me stesso, soprattutto.'],['lumen','L\'Eco del Collezionista dice di averti incontrato.'],['splendore','Tutti dicono di avermi incontrato. È il prezzo della fama.']],
 6:[['silvana','Ti abbiamo visto parlare con l\'Eco, nel labirinto.'],['splendore','Parlo con chiunque mi ammiri. Lui mi ammirava molto. Voi un po\' meno. Ci lavoreremo.'],['nerea','Questo non è un sì e nemmeno un no.'],['splendore','Esatto. Si chiama classe.']],
 7:[['splendore','Il Signore senza volto? Che spreco. Se avessi il mio volto, non lo nasconderei mai.'],['brace','Ci dai una mano contro il Collezionista o no?'],['splendore','Vi do una carta. Per un drago della mia statura è già un gesto di amore smisurato.']],
 8:[['aurea','Perché ci aiuti, davvero?'],['splendore','Chi ha detto che vi aiuto? Forse sto solo scegliendo chi vincerà, per poter dire che era merito mio.'],['aurea','È la cosa più onesta che tu abbia mai detto.'],['splendore','Non ci fare l\'abitudine.']],
 9:[['splendore','Il Curatore voleva mettermi in una teca. Gli ho spiegato che nessuna teca è abbastanza grande per la mia magnificenza.'],['nerea','E lui?'],['splendore','Ha preso le misure. Scegliete in fretta, devo cambiare nascondiglio.']],
 10:[['splendore','MATRIARCA mi ha offerto un aggiornamento. Ho rifiutato: sono già la versione definitiva.'],['lumen','Ti ha offerto anche un posto nel suo consiglio?'],['splendore','Mi offrono sempre un posto. Io preferisco il centro della scena.']],
 11:[['lumen','Ultima Pietra. Ora ci dirai chi sei davvero?'],['splendore','Sono Splendore. Il resto è un dettaglio che lascio agli storici. Che, per inciso, mi adorano.'],['aurea','Quindi non lo sai nemmeno tu.'],['splendore','… Scegli una carta, ladra. È l\'ultimo desiderio della stagione.']]};
/* camei nella storia: a metà capitolo Splendore si intromette (dopo la tappa 3 nei capitoli dispari, prima della 4 nei pari) */
Object.entries(DRAGON_TALK).forEach(([c,l])=>{const id=c+(c%2?'-3':'-4'),st=STORY[id]=STORY[id]||{};if(c%2)st.post=[...(st.post||[]),...l];else st.pre=[...l,...(st.pre||[])]});
/* apparizione divina: sette tappe, tre stelle ciascuna = le sette stelle del dragone */
const DRAGON_INTRO='Sette tappe, tre stelle ciascuna. Avete raccolto le sette stelle del dragone: per antica legge, avete diritto a un desiderio.';
const DRAGON_WISH={
 1:['Sì, la luce divina la emano io. No, non ci sono riflettori. Sono semplicemente fatto così.','Guardatemi bene. È gratis, per ora.'],
 2:['Il vulcano ha smesso di eruttare per guardarmi arrivare. Succede spesso. Anche alle stelle cadenti.'],
 3:['Ho fermato le nuvole per fare l\'ingresso. Le nuvole si fermano sempre, quando passo. Per rispetto. O per invidia.'],
 4:['Nel Colosseo mi avrebbero acclamato per ore. Voi mi state fissando a bocca aperta da quattro secondi. Accetto lo stesso.'],
 5:['Le piramidi sono belle, ma nessuno le ha mai costruite a forma di me. Grave errore architettonico.'],
 6:['Un labirinto di specchi. Finalmente un posto dove posso ammirarmi da trecentosessanta angolazioni.'],
 7:['I ciliegi fioriscono quando arrivo. Lo so perché gliel\'ho chiesto io.','Esprimete il desiderio. Se il desiderio è vedermi ancora, è già esaudito.'],
 8:['Le lanterne si accendono al mio passaggio. Alcuni lo chiamano miracolo. Io lo chiamo martedì.'],
 9:['Mi hanno messo in una sala del museo. Poi hanno dovuto chiuderla: la gente piangeva di bellezza.'],
 10:['MATRIARCA mi ha scansionato. Ha restituito un errore: \'valore fuori scala\'. Me ne vanto ancora.'],
 11:['Il silenzio dello spazio è perfetto: così sentite meglio quanto sono magnifico.','Ultimo desiderio della stagione. Sceglietelo come se lo scegliessi io: con gusto.']};
const chFull=ch=>STAGES.filter(s=>s.ch===ch&&!s.world).every(s=>(S.stars[s.id]||0)>=3);
const dragonStars=ch=>{const a=STAGES.filter(s=>s.ch===ch&&!s.world);return[a.reduce((t,s)=>t+Math.min(3,S.stars[s.id]||0),0),a.length*3]};
function dragonDivine(ch){return new Promise(res=>{const ov=$('pkov'),lines=[DRAGON_INTRO,...(DRAGON_WISH[ch]||DRAGON_WISH[1])];let i=0;
 ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 ov.innerHTML=`<div class="divine"><div class="drays"></div><div class="dimg" style="background-image:url(img/dragon_divine.jpg)"></div>
  <div class="dstars">${Array.from({length:7},(_,k)=>`<i style="--a:${k*360/7}deg">★</i>`).join('')}</div>
  <div class="dbox"><b>Splendore · il Drago dei Desideri</b><p id="dtx"></p><span class="nx" id="dnx"></span></div></div>`;
 ov.classList.add('on');const dv=ov.querySelector('.divine'),step=()=>{if(i>=lines.length){dv.onclick=null;res();return}$('dtx').textContent=lines[i++];$('dnx').textContent=i<lines.length?'Tocca per continuare ▸':'Tocca per esprimere il desiderio ✦'};
 setTimeout(()=>{step();dv.onclick=step},900)})}
/* premi del desiderio: rari e rarissimi, scalati sul capitolo */
function wishPool(ch){ch=ch||1;const own=HEROES.filter(owned),c=ensureC(),pick=a=>a[Math.random()*a.length|0],out=[];
 const gLo=ch<=2?3:ch<=5?4:5,gHi=ch<=2?4:5,dv=m=>Math.round((50+ch*22)*m/10)*10,gd=Math.round((1500+ch*1200)/100)*100;
 const tries=[[2+ch*.6,()=>{const v=typeof v1Pick==='function'&&v1Pick();return v&&{card:v,tag:'Rarissima',r:9}}],
  [6+ch,()=>({card:CARD['c:'+pick(own).id],tag:'Rarissima',r:8})],
  [16,()=>({card:CARD['x:'+pick(own).id],tag:'Rara',r:7})],
  [14,()=>({card:CARD['i:'+pick(ITEMS.filter(i=>i.w===Math.min(11,ch)&&i.rare)).id],tag:'Rarissima',r:8})],
  [20,()=>({card:CARD['i:'+pick(ITEMS.filter(i=>i.w===Math.min(11,ch+1)&&!i.rare)).id],tag:'Rara',r:6})],
  [16,()=>{const m=pick([1,1.5,2.4]),v=dv(m);return{k:'dia',v,t:v+' Diamanti',ic:'dia',tag:m>2?'Rarissima':'Rara',r:m>2?8:6}}],
  [12,()=>{const v=5+ch;return{k:'whg',v,t:v+' Clessidre Scelta',ic:'whg',tag:'Rara',r:6}}],
  [10,()=>({k:'gold',v:gd,t:gd.toLocaleString('it-IT')+' Oro',ic:'gold',tag:'Rara',r:6})]];
 const tot=tries.reduce((a,t)=>a+t[0],0);let guard=0;
 while(out.length<3&&guard++<60){let x=Math.random()*tot,f=null;for(const t of tries){x-=t[0];if(x<0){f=t[1];break}}const r=f&&f();if(!r)continue;const key=r.card?r.card.id:r.k;if(out.some(o=>(o.card?o.card.id:o.k)===key))continue;out.push(r)}
 return out}
function wishFace(o){return o.card?cardFace(o.card):`<div class="cc r${o.r} wcur"><span class="ci-img" style="background-image:url(img/rw_${o.ic}.jpg)"></span><b class="cn">${esc(o.t)}</b><span class="cr">${o.tag==='Rarissima'?'★★':'★'}</span></div>`}
function wishGive(o){if(o.card){const g=grant(o.card);if(typeof clPts==='function'&&g.isNew){}}else if(o.k==='dia')addDia(o.v);else if(o.k==='whg')ensureC().whg+=o.v;else if(o.k==='gold')S.gold+=o.v;save();setGold()}
function dragonWish(ch){return new Promise(res=>{const ov=$('pkov'),pool=wishPool(ch);ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 ov.innerHTML=`<div class="wish"><div class="wdrag" style="background-image:url(img/pt_splendore.jpg)"></div><h2>Il desiderio di Splendore</h2><p class="wsub">Capitolo ${ch} · sette stelle del dragone</p><p class="note">Tre carte coperte. Ne puoi scegliere una sola: le altre le tiene lui, naturalmente.</p>
  <div class="wrow">${pool.map((o,i)=>`<button type="button" class="wc" data-i="${i}"><span class="wcin"><span class="wback"><i>✦</i></span><span class="wfront">${wishFace(o)}<em class="wtag ${o.tag==='Rarissima'?'r2':''}">${o.tag}</em></span></span></button>`).join('')}</div>
  <button type="button" class="btn" id="wok" hidden>Ottimo!</button></div>`;
 ov.classList.add('on');let done=false;
 ov.querySelectorAll('.wc').forEach(b=>b.onclick=()=>{if(done)return;done=true;const i=+b.dataset.i,o=pool[i];wishGive(o);S.wish=S.wish||{};S.wish[ch]=1;save();
  b.classList.add('flip','sel');if(typeof burstFx==='function')burstFx(ov,b.getBoundingClientRect(),'#ffd36b',30,.4);
  setTimeout(()=>{ov.querySelectorAll('.wc:not(.sel)').forEach(x=>x.classList.add('flip','miss'));$('wok').hidden=false;toast((o.card?o.card.n:o.t)+' ottenuto!')},900)});
 $('wok').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';res()}})}
async function dragonScene(ch){$('over').classList.remove('on');await dragonDivine(ch);await dragonWish(ch);$('over').classList.add('on')}
/* parte dopo una vittoria che completa le 21 stelle del capitolo, quando la schermata di vittoria è pronta */
{const fi=finish;finish=function(win,retired){const ch=stage&&stage.ch,go=win&&stage&&!stage.world&&!(S.wish&&S.wish[ch])&&!window.__NODRAGON;const r=fi(win,retired);
 if(go){const t=setInterval(()=>{if($('over').classList.contains('on')&&!$('pkov').classList.contains('on')&&!$('dlg').classList.contains('on')){clearInterval(t);if(chFull(ch))setTimeout(()=>dragonScene(ch),400)}},300)}return r}}
/* sulla mappa: contatore delle stelle del dragone del capitolo */
{const rm=renderMap;renderMap=function(){const r=rm.apply(this,arguments);const sm=document.querySelector('#maptabs .chl small');if(sm&&typeof selCh!=='undefined'){const[a,b]=dragonStars(selCh);sm.innerHTML+=` · <span class="dsc${S.wish&&S.wish[selCh]?' got':''}">🐉 ${a}/${b}</span>`}return r}}
