/* ================= BILANCIAMENTO =================
   Un unico modello regola tutto il gioco, così anche i mondi futuri si bilanciano da soli.
   1. Livello atteso della squadra dopo il livello i della campagna: L(i) (sale lungo tutti gli 11 capitoli).
   2. Potenza attesa della squadra a quel punto (ATK medio e Vita totale), calcolata con le stesse
      formule del gioco: rango delle eroine disponibili, livello, evoluzioni ed equipaggiamento tipico.
   3. I nemici si costruiscono al contrario: Vita = mosse volute × danno medio per mossa;
      Attacco = quota di Vita che la squadra deve perdere in quel tempo.
   Mosse volute: brevi nei primi capitoli, più lunghe e strategiche avanzando; i boss sono un muro
   (serve evolvere o equipaggiarsi meglio), i livelli normali si possono perdere giocando male. */
const BAL={K:9,ATK_REF:1,HP_REF:1};
/* ---- eroine: curve per rango (Bronzo…Leggendaria) e per livello ---- */
const RANKB={1:[60,700],51:[72,840],101:[86,1000],201:[104,1200],301:[124,1430],401:[148,1700]};
const lvM=lv=>1+.06*(lv-1)+.001*(lv-1)*(lv-1);
const XPN=lv=>Math.round(30*Math.pow(1.12,lv-1));
Object.entries(RANKB).forEach(([k,[a,h]])=>{CURVES[k]={atk:[...Array(30)].map((_,i)=>Math.round(a*lvM(i+1))),hp:[...Array(30)].map((_,i)=>Math.round(h*lvM(i+1)/10)*10),exp:[...Array(30)].map((_,i)=>XPN(i+1))}});
const xpTo=L=>{let x=0;const f=Math.floor(L);for(let l=1;l<f;l++)x+=XPN(l);return x+(L-f)*XPN(f)};
const trainCost=lv=>Math.round(XPN(lv)*.25*(6+lv)/10)*10;
/* ---- campagna: indice, livello atteso, durata ---- */
const MAIN=STAGES.filter(s=>!s.world);MAIN.forEach((s,i)=>s.mi=i);
const NMAIN=MAIN.length;
const lvAt=i=>Math.min(30,1+28.5*Math.pow(Math.max(0,i+1)/NMAIN,.75));
/* mosse per un giocatore attento: capitolo 1 ≈ 5-6, capitolo 11 ≈ 12; il quinto livello è un piccolo picco, il boss ×1,45 */
function tMoves(c,s,boss){const b=5.5+.65*(Math.min(c,11)-1)+(c>11?.25*(c-11):0);return boss?b*1.45:b*[.9,1,1.05,1,1.1,1.18][Math.min(s,5)]}
function nWaves(c,s,boss){if(boss)return c<=7?2:3;if(c<=3)return s>=4?3:2;if(c<=7)return s<2?2:3;return s===0?2:3}
/* potenza di riferimento: eroine reclutabili fino a quel capitolo (le 4 più forti), livello atteso, evoluzioni tipiche ed equipaggiamento */
const EVO_AT=c=>c<=2?0:c<=4?1:c<=7?2:c<=9?3:4;
function refTeam(i){const c=MAIN[i].ch,L=Math.round(lvAt(i-1));
 const pool=HEROES.filter(h=>h.start||(h.ch&&h.ch<c)).map(h=>{const k=KEYS[h.r],e=EVM[Math.min(EVO_AT(c),6)];return{atk:CURVES[k].atk[L-1]*e,hp:CURVES[k].hp[L-1]*e}}).sort((a,b)=>b.atk-a.atk).slice(0,4);
 const x=i/(NMAIN-1),wAtk=3+150*Math.pow(x,1.6),gHp=250+5200*Math.pow(x,1.5);
 return{atk:pool.reduce((a,h)=>a+h.atk,0)/4+wAtk,hp:pool.reduce((a,h)=>a+h.hp+gHp,0)}}
/* fattori tarati con le simulazioni (bot attento e bot distratto, 10+10 partite per livello) */
/* correzione per mondo: le meccaniche della board (bombe ardenti, sigilli, muri) pesano in modo diverso; i mondi futuri partono da 1 */
const WTUNE={1:1.4,2:1,3:1.1,4:1,5:.8,6:.7,7:1.4,8:.75,9:.75,10:1.3,11:2},BTUNE={1:1.35,2:1,3:.85,4:.65,5:.6,6:1.1,7:1.5,8:1.3,9:1.3,10:2,11:2.9};
const hpF=(c,boss)=>(c<=3?1.05:c<=9?1.4:1.3)*(boss?1.05:1),atF=(boss,c)=>boss?1.3:c>=7?2.4:2;
function rebalance(){
 STAGES.forEach(st=>{if(st.world)return;const i=st.mi,c=st.ch,s=+st.id.split('-')[1]-1,boss=!!st.boss,ref=refTeam(i);
  /* ondate: si tengono prima e ultima, si tolgono quelle di mezzo o si duplica la prima */
  let w=st.waves.map(x=>x.map(f=>({...f})));const nw=nWaves(c,s,boss);while(w.length>nw)w.splice(1,1);while(w.length<nw)w.splice(1,0,w[0].map(f=>({...f})));
  const T=tMoves(c,s,boss),hpTot=T*BAL.K*ref.atk*BAL.ATK_REF*hpF(c,boss);
  /* quote di Vita per ondata: come progettate, ma nell'ondata del boss almeno il 55% */
  let wh=w.map(x=>x.reduce((a,f)=>a+f.hp,0));const sum=wh.reduce((a,b)=>a+b,0);let sh=wh.map(v=>v/sum);
  if(boss){const bi=w.findIndex(x=>x.some(f=>EN[f.k].boss));if(bi>=0&&sh[bi]<.55){const r=(1-.55)/(1-sh[bi]);sh=sh.map((v,k)=>k===bi?.55:v*r)}}
  w.forEach((x,k)=>{const wsum=x.reduce((a,f)=>a+f.hp,0);x.forEach(f=>{f.hp=Math.max(100,Math.round(hpTot*sh[k]*f.hp/wsum/50)*50)})});
  /* attacco: ogni colpo vale una quota fissa della Vita di riferimento (danno costante e leggibile, niente colpi da KO) */
  const dC=(c===1?.55:c===2?.75:c===3?.9:1+.02*(c-4))*(boss?1.1:s===4?1.1:1)*(i<2?.6:1);
  w.flat().forEach(f=>{const e=EN[f.k];f.cd=Math.max(1,f.cd-1);const hf=e.boss?.16:e.elite?.1:.06;f.atk=Math.max(10,Math.round(hf*dC*atF(boss,c)*(boss?(BTUNE[c]||1):(WTUNE[c]||1))*ref.hp*BAL.HP_REF*f.cd/10)*10);f.def=e.boss?Math.round(ref.atk*.7):e.elite&&c>=2?Math.round(ref.atk*.35):0});
  st.waves=w;st.T=T;st.par=Math.ceil(T*1.3);
  st.exp=Math.max(10,Math.round(xpTo(lvAt(i))-xpTo(lvAt(i-1))));
  st.gold=Math.round(400*Math.pow(1.06,i)*(boss?2.5:1)/50)*50;
  st.obj=stObj(c,s,boss)})}
/* ---- stelle: 1 per la vittoria, 1 entro le mosse, 1 per un obiettivo del livello ---- */
const OBJ={hp:{t:v=>`Finisci con almeno il ${v}% di vita`,ok:(b,v)=>b.hp>=v},
 chain:{t:v=>`Fai una catena da ${v} gemme`,ok:(b,v)=>b.chain>=v},
 combo:{t:v=>`Raggiungi una Combo ${v}`,ok:(b,v)=>b.combo>=v},
 skill:{t:v=>`Usa ${v} abilità delle eroine`,ok:(b,v)=>b.skill>=v},
 weak:{t:v=>`Colpisci ${v} volte una debolezza`,ok:(b,v)=>b.weak>=v}};
function stObj(c,s,boss){if(boss)return['hp',c<=3?50:40];const k=['hp','chain','combo','skill','weak'][(c*3+s)%5];
 return[k,k==='hp'?50:k==='chain'?(c<=3?6:7):k==='combo'?(c<=4?2:3):k==='skill'?(c<=5?2:3):(c<=3?3:c<=7?4:5)]}
const objText=st=>st.obj?OBJ[st.obj[0]].t(st.obj[1]):'';
/* ---- economia ---- */
/* oro di riferimento = oro del livello a cui è arrivato il giocatore (per premi giornalieri, Collezione, sacchetti) */
function goldRef(){const i=MAIN.findIndex(s=>!S.stars[s.id]);return(MAIN[i<0?MAIN.length-1:i]||MAIN[0]).gold}
/* evoluzioni più raggiungibili: le copie arrivano da ogni prima vittoria, dalle repliche e dalle buste */
EVC.splice(0,6,2,3,5,8,12,16);EVG.splice(0,6,1500,4000,9000,16000,25000,40000);
/* buste: carte personaggio un po' più frequenti */
SLOT4[5]=4;SLOT5[5]=14;SLOT5[2]=56.6;
/* la Bottega vende gradi 4 e 5 dopo i capitoli 5 e 8 */
SHOP_BY_CH[6]=[90,91,92,93,94,95,114,124];SHOP_BY_CH[9]=[96,97,98,99,100,101,115,125];
/* reclute: bastano 10 stelle nei livelli 1-5 del loro capitolo (8 per Bramante) */
HEROES.forEach(h=>{if(h.need)h.need=Math.min(h.need,10)});
rebalance();
