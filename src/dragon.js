/* ================= SPLENDORE, IL DRAGO DEI DESIDERI =================
   Drago d'oro antico, saggio e incredibilmente vanitoso. Compare alla fine di ogni capitolo (prima vittoria sul boss)
   e concede un desiderio: si sceglie una carta fra tre coperte, con premi rari e rarissimi.
   Nessuno sa da che parte stia: aiuta le eroine, parla con l'Eco del Collezionista, si prende il merito di tutto.
   La storia ci scherza sopra: ogni volta che gli si chiede quale sia il suo ruolo, cambia argomento parlando di sé. */
SPK.splendore={n:'Splendore',img:'pt_splendore',side:'r'};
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
/* premi del desiderio: rari e rarissimi */
function wishPool(){const own=HEROES.filter(owned),c=ensureC(),pick=a=>a[Math.random()*a.length|0],out=[];
 const tries=[[5,()=>{const v=typeof v1Pick==='function'&&v1Pick();return v&&{card:v,tag:'Rarissima',r:9}}],
  [10,()=>({card:CARD['c:'+pick(own).id],tag:'Rarissima',r:8})],
  [16,()=>({card:CARD['x:'+pick(own).id],tag:'Rara',r:7})],
  [16,()=>({card:CARD['i:'+pick(ITEMS.filter(i=>i.g===5)).id],tag:'Rarissima',r:8})],
  [22,()=>({card:CARD['i:'+pick(ITEMS.filter(i=>i.g===4)).id],tag:'Rara',r:6})],
  [16,()=>{const v=pick([150,200,300]);return{k:'dia',v,t:v+' Diamanti',ic:'dia',tag:v>=300?'Rarissima':'Rara',r:v>=300?8:6}}],
  [15,()=>({k:'whg',v:10,t:'10 Clessidre Scelta',ic:'whg',tag:'Rara',r:6})]];
 const tot=tries.reduce((a,t)=>a+t[0],0);let guard=0;
 while(out.length<3&&guard++<60){let x=Math.random()*tot,f=null;for(const t of tries){x-=t[0];if(x<0){f=t[1];break}}const r=f&&f();if(!r)continue;const key=r.card?r.card.id:r.k;if(out.some(o=>(o.card?o.card.id:o.k)===key))continue;out.push(r)}
 return out}
function wishFace(o){return o.card?cardFace(o.card):`<div class="cc r${o.r} wcur"><span class="ci-img" style="background-image:url(img/rw_${o.ic}.jpg)"></span><b class="cn">${esc(o.t)}</b><span class="cr">${o.tag==='Rarissima'?'★★':'★'}</span></div>`}
function wishGive(o){if(o.card){const g=grant(o.card);if(typeof clPts==='function'&&g.isNew){}}else if(o.k==='dia')addDia(o.v);else if(o.k==='whg')ensureC().whg+=o.v;save();setGold()}
function dragonWish(ch){return new Promise(res=>{const ov=$('pkov'),pool=wishPool();ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 ov.innerHTML=`<div class="wish"><div class="wdrag" style="background-image:url(img/pt_splendore.jpg)"></div><h2>Il desiderio di Splendore</h2><p class="note">Tre carte coperte. Ne puoi scegliere una sola: le altre le tiene lui, naturalmente.</p>
  <div class="wrow">${pool.map((o,i)=>`<button type="button" class="wc" data-i="${i}"><span class="wcin"><span class="wback"><i>✦</i></span><span class="wfront">${wishFace(o)}<em class="wtag ${o.tag==='Rarissima'?'r2':''}">${o.tag}</em></span></span></button>`).join('')}</div>
  <button type="button" class="btn" id="wok" hidden>Ottimo!</button></div>`;
 ov.classList.add('on');let done=false;
 ov.querySelectorAll('.wc').forEach(b=>b.onclick=()=>{if(done)return;done=true;const i=+b.dataset.i,o=pool[i];wishGive(o);S.wish=S.wish||{};S.wish[ch]=1;save();
  b.classList.add('flip','sel');if(typeof burstFx==='function')burstFx(ov,b.getBoundingClientRect(),'#ffd36b',30,.4);
  setTimeout(()=>{ov.querySelectorAll('.wc:not(.sel)').forEach(x=>x.classList.add('flip','miss'));$('wok').hidden=false;toast((o.card?o.card.n:o.t)+' ottenuto!')},900)});
 $('wok').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';res()}})}
async function dragonScene(ch){$('over').classList.remove('on');await playDialog(DRAGON_TALK[ch]||DRAGON_TALK[1]);await dragonWish(ch);$('over').classList.add('on')}
/* parte dopo la prima vittoria sul boss di un capitolo, quando la schermata di vittoria è pronta */
{const fi=finish;finish=function(win,retired){const ch=stage&&stage.ch,go=win&&stage&&stage.boss&&!(S.wish&&S.wish[ch])&&!window.__NODRAGON;const r=fi(win,retired);
 if(go){const t=setInterval(()=>{if($('over').classList.contains('on')&&!$('pkov').classList.contains('on')&&!$('dlg').classList.contains('on')){clearInterval(t);setTimeout(()=>dragonScene(ch),400)}},300)}return r}}
