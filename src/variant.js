/* ================= VARIANTE 1 =================
   Una versione speciale per ogni personaggio: illustrazione e chibi nuove, statistiche +35%.
   Collezione a parte nell'Album. Non esce dalle buste normali: si ottiene solo con eventi rari.
   - Busta leggendaria: 0,3% a ogni busta aperta (la quinta carta diventa una Variante 1)
   - Maestria del boss: 10 vittorie a 3 stelle contro lo stesso boss (una volta per boss)
   - Premio mensile: 28 giorni di accesso consecutivi (e ogni 28 giorni dopo)
   La Variante 1 vale 10 copie per l'evoluzione e si può mettere in campo come le altre versioni. */
RAR[9]={s:'✦',n:'Variante 1'};PTS_COST[9]=99999;
VER.v={r:9,n:'Variante 1',b:1.35,v:10,fx:'v1'};VORD.push('v');
const V1_PACK=.003,V1_BOSS=10,V1_MONTH=28;
const v1Chibi=h=>'img/v1_'+h.id+'Chibi.png',v1Card=h=>'img/v1_'+h.id+'Card.jpg';
HEROES.filter(h=>!h.guest).forEach(h=>addCard({id:'v:'+h.id,t:'hero',r:9,n:h.name+' · Variante 1',hero:h.id,img:v1Card(h),pack:[],cat:'v1',fx:'v1'}));
/* arte: la versione in campo decide illustrazione e chibi */
const _ha=heroArt;heroArt=function(h){return hver(h)==='v'?v1Card(h):_ha(h)};
function heroChibi(h){return hver(h)==='v'?v1Chibi(h):A[h.chibi]}
/* collezione a parte */
ACAT.splice(2,0,['v1','Variante 1']);
/* scelta della Variante 1 da assegnare: prima i personaggi posseduti che non l'hanno ancora */
function v1Pick(){const c=ensureC(),own=HEROES.filter(h=>owned(h)&&!h.guest),miss=own.filter(h=>!c.cards['v:'+h.id]);const pool=miss.length?miss:own;return CARD['v:'+pool[Math.random()*pool.length|0].id]}
async function v1Give(why){const card=v1Pick();if(!card)return null;const g=grant(card);save();
 if(typeof cardReveal==='function'){await cardReveal([{card,isNew:g.isNew,note:why}],{title:'Variante 1!',chest:1});$('pkov').classList.remove('on')}
 return card}
/* 1) busta leggendaria */
{const rp=rollPack;rollPack=function(pack,rng=Math.random){const r=rp(pack,rng);if(!window.__NOV1&&rng()<V1_PACK){const v=v1Pick();if(v){r.cards[4]=v;r.v1=1}}return r}}
/* 2) maestria del boss: conta le vittorie a 3 stelle per boss */
{const fs=finishShow;finishShow=function(win,retired,rc){const r=fs(win,retired,rc);
 if(win&&stage.boss&&S.stars[stage.id]>=3&&BS&&moves<=stage.par&&(!stage.obj||OBJ[stage.obj[0]].ok(BS,stage.obj[1]))){S.bm=S.bm||{};const k=stage.id,n=S.bm[k]=(S.bm[k]||0)+1;save();
  if(n===V1_BOSS){const box=$('overIn'),li=document.createElement('p');li.className='note v1note';li.innerHTML='✦ <b>Maestria del boss!</b> 10 vittorie a 3 stelle: hai ottenuto una Variante 1.';box.prepend(li);setTimeout(()=>v1Give('Maestria del boss '+k).then(()=>$('over').classList.add('on')),900)}
  else if(n<V1_BOSS){const box=$('overIn'),li=document.createElement('p');li.className='note v1note';li.textContent=`✦ Maestria del boss: ${n} / ${V1_BOSS} vittorie a 3 stelle`;box.prepend(li)}}
 return r}}
/* 3) premio mensile: 28 giorni di accesso consecutivi */
{const dc=dClaim;dClaim=async function(){const before=dS().streak,was=dState().done;await dc();const n=dS().streak;if(!was&&n>before&&n%V1_MONTH===0)await v1Give('Premio mensile: '+n+' giorni di fila')}}
/* il bonus statistiche di VER.b vale già in stats(); qui solo le immagini */
{const ss=startStage;startStage=function(i){const r=ss(i);if(Array.isArray(TEAM))TEAM.forEach(u=>{if(hver(u.h)==='v'){const im=new Image();im.src=heroChibi(u.h);u.img=im}});return r}}
