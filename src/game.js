{
const EL={fire:{n:'Fuoco',c:'#ff5a2a',d:'#8f1a08',l:'#ffd0a0'},light:{n:'Luce',c:'#ffc531',d:'#8a5a00',l:'#fff5c4'},earth:{n:'Terra',c:'#4fd16a',d:'#11602a',l:'#d4ffd0'},water:{n:'Acqua',c:'#3aa0ff',d:'#0a3a8a',l:'#cfeaff'}};
const ELS=Object.keys(EL);
/* classi originali: 1 Guerriero (rosso), 2 Mago (blu), 3 Arciere (verde), 4 Ladro (giallo), 0 tutte */
const CLS={0:'Tutte le classi',1:'Guerriero',2:'Mago',3:'Arciere',4:'Ladro'};
/* key = curva originale ATK/HP/EXP (card_atk/card_hp/card_exp.json), una fascia per rarità */
const HEROES=[
 {id:'brace',name:'Brace',el:'fire',cls:1,key:101,r:3,chibi:'warriorChibi',card:'warriorCard',sc:100/243,pos:[118,350],
  sk:{id:'exec',n:'Esecuzione',d:'Colpisce tutti i nemici con ATK ×4.',cd:5}},
 {id:'aurea',name:'Aurea',el:'light',cls:4,key:51,r:2,chibi:'rogueChibi',card:'rogueCard',sc:100/210,pos:[62,302],
  sk:{id:'paint',n:'Cambio colore',d:'Fino a 5 gemme del colore più diffuso diventano gialle.',cd:3}},
 {id:'silvana',name:'Silvana',el:'earth',cls:3,key:51,r:2,chibi:'archerChibi',card:'archerCard',sc:100/210,pos:[226,350],
  sk:{id:'arrows',n:'Frecce ×3',d:'Trasforma 3 gemme in blocchi Freccia.',cd:5}},
 {id:'nerea',name:'Nerea',el:'water',cls:2,key:51,r:2,chibi:'mageChibi',card:'mageCard',sc:100/210,pos:[188,302],
  sk:{id:'heal',n:'Cura',d:'Ripristina il 20% degli HP massimi della squadra.',cd:4}}];
/* personaggi reclutabili: uno per mondo, parodie di figure celebri o di stereotipi di genere.
   join = livello boss del capitolo; need = stelle minime nei livelli 1-5 del capitolo (più alta per i più rari) */
HEROES.forEach(h=>{h.start=1});
/* correzione di scala delle chibi in battaglia, perché abbiano tutte un'altezza simile */
const HSZ={elena:1.1,tomoe:1.04,kaori:1.04,vipra:1.03};
HEROES.push(
 {id:'bramante',name:'Sir Bramante',el:'fire',cls:1,key:1,r:1,chibi:'bramanteChibi',card:'bramanteCard',ch:1,need:8,
  sk:{id:'guard',n:'Scudo d\'onore',d:'Per i prossimi 2 attacchi nemici la squadra subisce metà danni.',cd:4},
  ps:{id:'def',d:'Passiva: la squadra subisce il 10% di danni in meno.'},
  bio:'Cavaliere errante convinto di essere il più grande eroe della Valle. Carica i mulini a vento, perde, e riparte più fiero di prima.',
  q:['Avanti, per l\'onore e per la merenda!','Quel mulino mi ha guardato storto. Di nuovo.','Un cavaliere non arretra. Al massimo, avanza all\'indietro.']},
 {id:'cesare',name:'Giulio Cesare',el:'fire',cls:1,key:51,r:2,chibi:'cesareChibi',card:'cesareCard',ch:4,need:10,
  sk:{id:'legion',n:'Veni, vidi, vici',d:'Colpisce il bersaglio con ATK ×6.',cd:5},
  ps:{id:'atkbuf',d:'Passiva: +10% ATK a tutta la squadra.'},
  bio:'Generale vanitoso e geniale, parla di sé in terza persona e detta le proprie memorie anche durante la battaglia.',
  q:['Cesare è arrivato. Cesare ha visto. Ora tocca a voi applaudire.','Scrivete: «la squadra vinse grazie a Cesare».','Il dado è tratto. E l\'ho tratto io.']},
 {id:'cleopatra',name:'Cleopatra',el:'water',cls:2,key:101,r:3,chibi:'cleopatraChibi',card:'cleopatraCard',ch:5,need:11,
  sk:{id:'tide',n:'Piena del Nilo',d:'6 gemme diventano blu.',cd:4},
  ps:{id:'bias',el:'water',d:'Passiva: dalla board cadono più gemme blu.'},
  bio:'Regina, maga e diplomatica: ottiene sempre ciò che vuole, e di solito con un solo sguardo.',
  q:['Inchinatevi. Oppure no: mi piace anche quando resistete.','Le regine non combattono. Le regine decidono chi vince.','Un sorriso, e il Nilo cambia corso.']},
 {id:'elena',name:'Elena',el:'light',cls:4,key:51,r:2,chibi:'elenaChibi',card:'elenaCard',ch:6,need:10,
  sk:{id:'charm',n:'Bellezza fatale',d:'Tutti i nemici ritardano il prossimo attacco di 2 turni.',cd:5},
  ps:{id:'stun',d:'Passiva: ogni attacco ha il 15% di probabilità di ritardare il nemico colpito.'},
  bio:'Il volto che fece salpare mille navi. Stanca di essere contesa, ha deciso di scegliere da sola, con un pugnale sempre a portata di mano.',
  q:['Mille navi per me? Bastava chiedere.','Guardami pure. È l\'ultima cosa che vedrai.','Le guerre le iniziano gli uomini. Le finisco io.']},
 {id:'tomoe',name:'Tomoe Gozen',el:'earth',cls:3,key:101,r:3,chibi:'tomoeChibi',card:'tomoeCard',ch:7,need:11,
  sk:{id:'volley',n:'Pioggia di frecce',d:'5 frecce da ATK ×1,5 su nemici a caso.',cd:4},
  ps:{id:'firstcrit',d:'Passiva: il primo colpo di ogni ondata infligge danno doppio.'},
  bio:'Arciera e samurai leggendaria, di poche parole e di mira infallibile. Considera le chiacchiere uno spreco di frecce.',
  q:['Una freccia. Un nemico.','Parlate meno, mirate meglio.','Il vento è a favore. Il destino, anche.']},
 {id:'kaori',name:'Kaori',el:'fire',cls:1,key:101,r:3,chibi:'kaoriChibi',card:'kaoriCard',ch:8,need:11,
  sk:{id:'aura',n:'Pugno dell\'aura',d:'ATK ×8 sul bersaglio; costa il 10% degli HP della squadra.',cd:5},
  ps:{id:'lowhp',d:'Passiva: sotto il 30% di HP la sua ATK aumenta del 50%.'},
  bio:'Studentessa dell\'Accademia, urla il nome di ogni colpo, si allena sempre e mangia per dieci. Più è nei guai, più diventa forte.',
  q:['Non mi arrendo! È il mio stile di vita!','Aspettate, prima devo urlare il nome della mossa!','Dopo la battaglia: polpette di riso per tutti!']},
 {id:'rancore',name:'Rancore',el:'light',cls:4,key:201,r:4,chibi:'rancoreChibi',card:'rancoreCard',ch:9,need:12,
  sk:{id:'smoke',n:'Fumogeno e lame',d:'Colpisce tutti i nemici con ATK ×3; la squadra recupera il 10% di HP.',cd:5},
  ps:{id:'regen',d:'Passiva, fattore rigenerante: la squadra recupera il 3% degli HP massimi ogni turno.'},
  bio:'Vigilante notturno, ricco, scontroso e quasi immortale: le ferite si chiudono da sole, il cattivo umore mai. Ha un gadget per tutto.',
  q:['Io lavoro da solo. Oggi faccio un\'eccezione.','Le ferite guariscono. Il rancore resta.','Ho un gadget per questo. Ho un gadget per tutto.']},
 {id:'vipra',name:'Vipra',el:'water',cls:2,key:101,r:3,chibi:'vipraChibi',card:'vipraCard',ch:10,need:11,
  sk:{id:'hack',n:'Hackeraggio',d:'Ripulisce la board da blocchi, sigilli e bombe; crea 2 blocchi abilità.',cd:5},
  ps:{id:'clean',d:'Passiva: a ogni turno libera una gemma bloccata, ardente o murata.'},
  bio:'Hacker di strada con un serpente digitale tatuato addosso. Ruba alle corporazioni, flirta con chiunque, non si fida di nessuno.',
  q:['Password? Me la dici tu o me la prendo io?','Sistemi violati: tre. Cuori violati: non li conto.','Il firewall era carino. Peccato.']},
 {id:'ix9',name:'IX-9',el:'earth',cls:3,key:201,r:4,chibi:'ix9Chibi',card:'ix9Card',ch:11,need:12,
  sk:{id:'barrage',n:'Raffica al plasma',d:'3 raffiche su tutti i nemici da ATK ×2.',cd:5},
  ps:{id:'multi',d:'Passiva: i suoi attacchi colpiscono due volte (il secondo colpo al 40%).'},
  bio:'Androide da combattimento venuto dal futuro, programmata per una missione che non ricorda. Impara l\'umorismo, con scarsi risultati.',
  q:['Bersaglio acquisito.','Analisi: probabilità di vittoria 99,7%. Arrotondo per eccesso.','Tornerò. È una promessa, non una minaccia.']},
 /* ---- Ospiti: eroi fuori dalla storia, si ottengono con una sfida speciale (Battaglia) ---- */
 {id:'grifo',name:'Grifo',el:'fire',cls:1,key:201,r:4,chibi:'grifoChibi',card:'grifoCard',ch:3,need:0,guest:1,join:'ev-grifo',
  sk:{id:'volley',n:'Unghiate a raffica',d:'5 tagli da ATK ×1,5 su nemici a caso.',cd:4},
  ps:{id:'multi',d:'Passiva: ogni suo attacco colpisce due volte (il secondo colpo al 40%).'},
  bio:'Uomo-tasso delle montagne, basso, largo e di pessimo umore. Le Pietre Spirituali gli hanno fatto spuntare artigli di cristallo: da allora scava, ringhia e non chiede il permesso a nessuno.',
  q:['Non sono burbero. Sono tasso.','Tre artigli per mano. Fate voi i conti.','Disturbate la mia tana un\'altra volta e vi scavo una fossa. Larga.']});
HEROES.filter(h=>!h.start).forEach(h=>{A[h.chibi]='img/hero_'+h.chibi+'.png?v=3';A[h.card]='img/hero_'+h.card+'.jpg'});
Object.assign(HEROES[0],{ps:null,bio:'Guerriera impulsiva, prima colpisce e poi chiede. Il fuoco le scorre nelle vene, e a volte anche nei capelli.',q:['Chi devo prendere a spadate?','Ancora!','Il fuoco risolve tutto.']});
Object.assign(HEROES[1],{ps:null,bio:'Ladra elegante con un debole per l\'oro e per i piani complicati.',q:['Questo lo aggiungo al conto.','Nessuno guarda in alto. Mai.','Prendere in prestito non è rubare.']});
Object.assign(HEROES[2],{ps:null,bio:'Arciera della foresta, parla con gli alberi e mira al cuore dei problemi.',q:['Il vento è dalla mia.','Silenzio. Ascoltate la foresta.','Una freccia basta.']});
Object.assign(HEROES[3],{ps:null,bio:'Maga studiosa, curiosa e precisa. Ha sempre una risposta, spesso anche due.',q:['Interessante.','Ho letto qualcosa a riguardo.','Brace, no.']});
const HERO=Object.fromEntries(HEROES.map(h=>[h.id,h]));
const owned=h=>!!(S.heroes[h.id]&&S.heroes[h.id].own);
/* il colore (e quindi le gemme che attivano l'eroe) dipende sempre dalla classe: Guerriero rosso, Mago blu, Arciere verde, Ladro giallo */
const CLS_EL={1:'fire',2:'water',3:'earth',4:'light'};HEROES.forEach(h=>h.el=CLS_EL[h.cls]);
const heroByEl=el=>HEROES.find(h=>h.el===el);
/* evoluzione a duplicati (come nei giochi di carte collezionabili): copie + oro; ogni grado aumenta le statistiche e cambia la cornice */
const EVN=[1,2,3,4,5,6,7].map(n=>'Evoluzione '+n),EVC=[5,10,20,30,40,50],EVG=[2500,10000,20000,30000,40000,50000],EVM=[1,1.08,1.17,1.27,1.38,1.5,1.65];
const hev=h=>(S.heroes[h.id]&&S.heroes[h.id].ev)||0;
const VER={h:{r:5,n:'Illustrazione',b:1,v:1,fx:''},x:{r:7,n:'Immersiva',b:1.1,v:3,fx:'holo'},c:{r:8,n:'Corona',b:1.2,v:6,fx:'gold'}},VORD=['h','x','c'];
const hver=h=>(S.heroes[h.id]&&S.heroes[h.id].ver)||'h';
const evCls=n=>Array.from({length:n},(_,i)=>' e'+(i+1)).join('')+(n?' ev'+n:'');
const ISTAR=[1,1.3,1.7,2.2];
const TEAM_POS=['1° · in alto a sinistra','2° · in alto a destra','3° · in basso a sinistra','4° · in basso a destra'];
/* evoluzione: ogni grado usa la fascia di curve originale successiva (card_atk/card_hp) */
const KEYS={1:1,2:51,3:101,4:201,5:301,6:401},EVO_COST={1:3000,2:8000,3:20000,4:60000,5:150000},RNAME={1:'Bronzo',2:'Argento',3:'Oro',4:'Platino',5:'Mitico',6:'Divino'},RMAX=6;
[[301,1.45,1.3],[401,2.1,1.6]].forEach(([k,f,fe])=>{const b=CURVES[201];CURVES[k]={atk:b.atk.map(v=>Math.round(v*f)),hp:b.hp.map(v=>Math.round(v*f)),exp:b.exp.map(v=>Math.round(v*fe))}});
const hr=h=>(S.heroes[h.id]&&S.heroes[h.id].r)||h.r,hkey=h=>KEYS[hr(h)];
/* oggetti: valori originali di item.json (grado, classe, ATK, HP, prezzo); nomi riscritti */
/* ---- equipaggiamento per mondo ----
   Ogni mondo ha due set completi con la stessa struttura (22 oggetti, 242 in tutto):
   set base (negozio e tappe) e set raro (boss, forzieri, offerte), ciascuno con
   4 armi (una per classe: Guerriero, Mago, Arciere, Ladro) + elmo, armatura, guanti, scudo, collana, anello, stivali.
   Statistiche e grado crescono mondo dopo mondo; il set raro vale circa il 30% in più del base.
   Indossare più pezzi dello stesso mondo sullo stesso eroe dà il bonus di set (3 / 5 / 8 pezzi). */
const GSET_SLOTS=['w1','w2','w3','w4','helm','armor','gloves','shield','necklace','ring','boots'];
const GWORLD={
 1:{b:'del Viandante',r:'della Lucciola',wk:['blade','staff','bow','dagger'],
  bn:['Spada','Bastone di salice','Arco di frassino','Pugnale','Cappuccio','Giubba','Guanti','Scudo di quercia','Ciondolo di ghianda','Anello di giunco','Stivali'],
  rn:['Lama','Lanterna','Arco','Pungiglione','Corona di foglie','Corazza','Guanti','Scudo','Collana','Anello','Calzari'],rk:['blade','orb','bow','dagger']},
 2:{b:'del Fabbro',r:'di Brace',wk:['mace','book','bow','dagger'],
  bn:['Martello','Tomo','Balestra','Coltello','Elmo','Corazza','Guanti','Scudo','Collana','Anello','Stivali'],
  rn:['Lama','Sfera','Arco','Daga','Elmo','Corazza','Manopole','Scudo','Pendente','Anello','Stivali'],rk:['blade','orb','bow','dagger']},
 3:{b:'del Vento',r:'della Tempesta',wk:['blade','staff','bow','star'],
  bn:['Spada','Bastone','Arco','Stella','Cappello','Tunica','Guanti','Scudo','Amuleto','Anello','Sandali'],
  rn:['Spadone','Scettro','Arco','Pugnale','Elmo','Corazza','Guanti','Egida','Amuleto','Anello','Calzari'],rk:['blade','staff','bow','dagger']},
 4:{b:'del Legionario',r:"dell'Imperatore",wk:['blade','book','bow','dagger'],
  bn:['Gladio','Codice','Arco','Pugio','Galea','Lorica','Bracciali','Scutum','Torque','Anello','Caligae'],
  rn:['Spatha','Scettro','Arco','Pugnale','Elmo','Corazza','Bracciali','Scudo','Medaglione','Sigillo','Calzari'],rk:['blade','staff','bow','dagger']},
 5:{b:'delle Sabbie',r:'del Faraone',wk:['blade','staff','bow','dagger'],
  bn:['Khopesh','Bastone','Arco','Pugnale','Nemes','Corazza','Guanti','Scudo','Collare','Anello','Sandali'],
  rn:['Khopesh','Scettro ankh','Arco','Pugnale','Corona','Corazza','Bracciali','Scudo','Pettorale','Anello','Sandali'],rk:['blade','staff','bow','dagger']},
 6:{b:"dell'Oplita",r:"dell'Olimpo",wk:['blade','orb','bow','dagger'],
  bn:['Xiphos','Sfera','Arco','Pugnale','Elmo','Corazza','Guanti','Aspis','Collana','Anello','Sandali'],
  rn:['Spada','Folgore','Arco','Pugnale','Elmo','Corazza','Bracciali','Egida','Collana','Anello','Calzari alati'],rk:['blade','staff','bow','dagger']},
 7:{b:'del Ronin',r:'dello Shogun',wk:['blade','book','bow','dagger'],
  bn:['Katana','Rotolo','Yumi','Kunai','Kabuto','Corazza','Guanti','Scudo','Rosario','Anello','Sandali'],
  rn:['Nodachi','Ventaglio','Arco','Wakizashi','Kabuto','Corazza','Guanti','Scudo','Talismano','Anello','Stivali'],rk:['blade','orb','bow','dagger']},
 8:{b:'di Hoshizora',r:'della Sakura',wk:['blade','staff','bow','star'],
  bn:['Spada','Bacchetta','Arco','Stella','Cerchietto','Divisa','Guanti','Scudo','Ciondolo','Anello','Stivali'],
  rn:['Katana','Scettro','Arco','Shuriken','Diadema','Abito','Guanti','Scudo','Ciondolo','Anello','Stivali'],rk:['blade','staff','bow','star']},
 9:{b:'del Vigilante',r:'del Campione',wk:['mace','orb','bow','dagger'],
  bn:['Mazza','Sfera','Arco','Lama','Maschera','Tuta','Guanti','Scudo','Medaglione','Anello','Stivali'],
  rn:['Martello','Sfera','Arco','Lama','Elmo','Armatura','Guanti','Scudo','Emblema','Anello','Stivali'],rk:['mace','orb','bow','dagger']},
 10:{b:'di Strada',r:'del Netrunner',wk:['blade','orb','bow','dagger'],
  bn:['Katana','Drone','Arco a impulsi','Lama','Visore','Giacca','Guanti','Scudo','Collana','Anello','Stivali'],
  rn:['Spada al neon','Sfera','Arco','Lama','Casco','Armatura','Guanti','Scudo','Chip','Anello','Stivali'],rk:['blade','orb','bow','dagger']},
 11:{b:'del Cadetto',r:'di Aurora',wk:['blade','orb','bow','dagger'],
  bn:['Spada','Sfera','Arco','Lama','Casco','Tuta','Guanti','Scudo','Collana','Anello','Stivali'],
  rn:['Spada al plasma','Sfera quantica','Arco','Lama monofilo','Casco','Armatura','Guanti','Scudo','Nucleo','Anello','Stivali'],rk:['blade','orb','bow','dagger']}};
/* grado (1 Comune … 5 Leggendario) del set base e raro per mondo */
const GGRADE={1:[1,2],2:[1,2],3:[2,3],4:[2,3],5:[3,4],6:[3,4],7:[3,4],8:[4,5],9:[4,5],10:[4,5],11:[4,5]};
const gAtk=w=>4+76*Math.pow((w-1)/10,1.3),gHp=w=>200+2300*Math.pow((w-1)/10,1.3);
const GHPF={helm:1,armor:1.1,gloves:.5,shield:.95,necklace:.8,ring:.6,boots:.75};
/* ogni completo (base e raro) di un mondo appartiene a una classe; le classi ruotano di mondo in mondo.
   Le armi restano una per classe. Su un'eroina di un'altra classe un pezzo vale la metà e non attiva poteri né bonus di set. */
const setCls=(w,r)=>r?(w+1)%4+1:(w-1)%4+1;
const itemId=(w,r,i)=>1000+w*100+(r?50:0)+i;
const ITEMS=[];
Object.entries(GWORLD).forEach(([w,d])=>{w=+w;[0,1].forEach(r=>{const g=GGRADE[w][r],m=r?1.3:1;
 GSET_SLOTS.forEach((sl,i)=>{const wp=i<4,k=wp?(r?d.rk:d.wk)[i]:sl,atk=wp?Math.round(gAtk(w)*m):sl==='gloves'?Math.round(gAtk(w)*m*.15):0,hp=wp?0:Math.round(gHp(w)*m*GHPF[sl]/10)*10;
  ITEMS.push({id:itemId(w,r,i),g,cls:wp?i+1:setCls(w,r),atk,hp,price:Math.max(300,Math.round(150*Math.pow(Math.max(atk,hp/45),1.25)/100)*100)*(r?3:1),n:(r?d.rn:d.bn)[i]+' '+(r?d.r:d.b),k,w,rare:r})})})});
const ITEM=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
/* vecchi oggetti (prima dei set per mondo): servono solo a convertire gli zaini dei salvataggi esistenti */
const OLD_ITEMS=[

 [1,1,1,2,0,500,'Spada di legno','blade'],[2,1,1,3,0,1000,'Spada corta','blade'],[3,1,1,5,0,1500,'Spada lunga','blade'],[4,2,1,10,0,2000,'Spadone','blade'],
 [5,1,2,2,0,500,"Tomo dell'apprendista",'book'],[6,1,2,3,0,1000,'Bastone di legno','staff'],[7,1,2,5,0,1500,'Sfera di vetro','orb'],[8,2,2,10,0,2000,'Sfera di cristallo','orb'],
 [9,1,3,2,0,500,'Arco di legno','bow'],[10,1,3,3,0,1000,'Arco corto','bow'],[11,1,3,5,0,1500,'Arco lungo','bow'],[12,2,3,10,0,2000,'Balestra','bow'],
 [13,1,4,2,0,500,'Pugnale di legno','dagger'],[14,1,4,3,0,1000,'Pugnale di bronzo','dagger'],[15,1,4,5,0,1500,'Pugnale da caccia','dagger'],[16,2,4,10,0,2000,'Daga','dagger'],
 [17,1,1,5,0,500,'Lancia alata','blade'],[18,1,1,5,0,1000,'Picca','blade'],[19,1,1,7,0,1500,'Lancia da cavaliere','blade'],[20,2,1,10,0,2000,'Corsesca','blade'],
 [22,1,3,5,0,2000,'Pistola','bow'],[23,1,3,7,0,1800,'Petrinale','bow'],[25,1,4,5,0,2000,'Shuriken','star'],[26,1,4,5,0,2000,'Boomerang','star'],
 [29,1,2,5,0,2000,'Bastone di cristallo','staff'],[31,1,2,7,0,2000,'Sfera di rubino','orb'],
 [33,1,0,3,0,2000,'Grande mazza','mace'],[34,1,0,5,0,2000,'Mazza','mace'],[35,1,0,6,0,2000,'Ascia da battaglia','mace'],
 [37,1,0,0,150,2000,'Scudo di legno','shield'],[38,1,0,0,250,2000,'Scudo maculato','shield'],[39,1,0,0,200,2000,'Cappello di cuoio','helm'],[40,1,0,0,250,2000,'Elmo di latta','helm'],
 [41,1,0,0,280,2000,'Guanti di cuoio','gloves'],[42,1,0,0,320,2000,'Guanti di metallo','gloves'],[43,2,0,0,500,2000,"Collana dell'eroe",'necklace'],[44,3,0,0,700,2000,"Anello dell'eroe",'ring'],
 [45,3,3,18,0,10000,'Arco del guardiaboschi','bow'],[46,3,2,18,0,10000,'Bastone della tempesta','staff'],[47,3,1,18,0,10000,'Spada infernale','blade'],[48,3,4,18,0,10000,"Pugnale dell'agguato",'dagger'],
 [49,3,3,20,0,10000,'Arco del guardiano','bow'],[50,3,2,20,0,10000,'Cuore tribale','orb'],[51,3,1,20,0,10000,'Spada incantata','blade'],[52,3,4,20,0,10000,'Pugnale infinito','dagger'],
 [57,3,0,0,600,10000,'Calice demoniaco','necklace'],[58,2,0,0,450,10000,'Anello demoniaco','ring'],[59,3,0,0,700,10000,'Scudo demoniaco','shield'],[60,3,0,0,750,10000,'Corazza demoniaca','armor'],
 [61,3,1,25,0,10000,'Lancia demoniaca','blade'],[62,3,3,25,0,10000,'Arco demoniaco','bow'],[63,3,2,25,0,10000,'Sfera demoniaca','orb'],[64,3,4,25,0,10000,'Zanna demoniaca','dagger'],
 [80,3,3,32,0,12000,'Arco di ghiaccio','bow'],[81,3,4,32,0,12000,'Tirapugni di ghiaccio','gloves'],[82,3,2,32,0,12000,'Bastone di ghiaccio','staff'],[83,3,1,32,0,12000,'Spada di ghiaccio','blade'],
 [84,3,0,0,800,12000,'Collana di ghiaccio','necklace'],[85,3,0,0,950,12000,'Diadema di ghiaccio','helm'],
 [90,4,3,55,0,22000,'Arco del centurione','bow'],[91,4,4,55,0,22000,'Pugnale del faraone','dagger'],[92,4,2,55,0,22000,"Bastone dell'oracolo",'staff'],[93,4,1,55,0,22000,'Katana del ronin','blade'],
 [94,4,0,0,1500,22000,'Amuleto dello scarabeo','necklace'],[95,4,0,0,1700,22000,'Elmo oplitico','helm'],
 [96,5,3,90,0,40000,'Arco al plasma','bow'],[97,5,4,90,0,40000,'Lama monofilo','dagger'],[98,5,2,90,0,40000,'Sfera quantica','orb'],[99,5,1,90,0,40000,'Spada a energia','blade'],
 [100,5,0,0,2500,40000,'Nucleo di scudo','necklace'],[101,5,0,0,2900,40000,'Casco orbitale','helm'],
 [110,1,0,0,200,800,'Giubba imbottita','armor'],[111,1,0,0,320,1600,'Cotta di maglia','armor'],[112,2,0,0,480,4000,'Corazza di bronzo','armor'],[113,3,0,0,760,10000,'Armatura incantata','armor'],[114,4,0,0,1600,22000,'Lorica della legione','armor'],[115,5,0,0,2700,40000,'Esoscheletro','armor'],
 [120,1,0,0,120,600,'Sandali di cuoio','boots'],[121,1,0,0,200,1400,'Stivali da viaggio','boots'],[122,2,0,0,380,3500,'Stivali rinforzati','boots'],[123,3,0,0,620,10000,'Stivali di vento','boots'],[124,4,0,0,1300,22000,'Calzari alati','boots'],[125,5,0,0,2300,40000,'Stivali gravitazionali','boots']
].map(([id,g,cls,atk,hp,price,n,k])=>({id,g,cls,atk,hp,n,k}));
/* illustrazioni disponibili (le altre usano l'icona del tipo finché non arrivano) */
/*ITEM_ART_IDS*/
const ITEM_ART=new Set(typeof ITEM_ART_IDS!=='undefined'?ITEM_ART_IDS:[]);
const worldOpen=w=>w===1||(S.stars[(w-1)+'-7']||0)>0;
/* il set raro di ogni mondo non si compra con l'oro: arriva dai boss, dai forzieri e dalle offerte in diamanti */
const chDone=n=>(S.stars[n+'-7']||0)>0;
/* negozio: il set base dei mondi aperti, dal più recente */
const shopList=()=>ITEMS.filter(i=>!i.rare&&worldOpen(i.w)).sort((a,b)=>b.w-a.w||a.id-b.id).map(i=>i.id);
const ICON_P={blade:'<path d="M28 6l6 2-14 22-5-3z" fill="#e9f1ff"/><path d="M11 25l8 5-2 3-8-5z" fill="#ffcf3a"/><path d="M10 31l3 2-4 6-3-2z" fill="#8a3a12"/>',
 staff:'<path d="M12 38L30 10" stroke="#a0662a" stroke-width="4" stroke-linecap="round"/><circle cx="31" cy="9" r="6" fill="#7de3ff"/><circle cx="29" cy="7" r="2" fill="#fff"/>',
 orb:'<circle cx="22" cy="20" r="11" fill="#b06aff"/><circle cx="18" cy="16" r="4" fill="#fff8"/><path d="M13 32h18l-3 6H16z" fill="#ffcf3a"/>',
 bow:'<path d="M14 6q22 16 0 32" fill="none" stroke="#a0662a" stroke-width="4"/><path d="M14 6v32" stroke="#fff" stroke-width="1.5"/><path d="M10 22h24" stroke="#ddd" stroke-width="2"/><path d="M34 22l-6-4v8z" fill="#4fd16a"/>',
 dagger:'<path d="M30 8l4 4-14 14-4-4z" fill="#e9f1ff"/><path d="M13 21l10 10-2 2-10-10z" fill="#ffcf3a"/><path d="M11 29l4 4-5 5-4-4z" fill="#5a3a1a"/>',
 star:'<path d="M22 4l5 13 13 5-13 5-5 13-5-13L4 22l13-5z" fill="#cfd8e6"/><circle cx="22" cy="22" r="3" fill="#2a1d4f"/>',
 mace:'<path d="M12 38L26 16" stroke="#a0662a" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="13" r="8" fill="#9aa3b5"/><path d="M28 3v4M38 13h-4M28 23v-4M18 13h4" stroke="#9aa3b5" stroke-width="3"/>',
 shield:'<path d="M22 4l14 5v10c0 10-6 16-14 20C14 35 8 29 8 19V9z" fill="#a0662a"/><path d="M22 9l9 3v7c0 7-4 11-9 14-5-3-9-7-9-14v-7z" fill="#ffcf3a"/>',
 helm:'<path d="M8 28c0-12 6-20 14-20s14 8 14 20z" fill="#9aa3b5"/><path d="M6 28h32v5H6z" fill="#6b7385"/><path d="M20 8h4v20h-4z" fill="#ffcf3a"/>',
 gloves:'<path d="M14 38V18q0-4 3-4v-6q3-2 5 0v4q3-2 5 0v4q3-2 5 1v9l-4 12z" fill="#a0662a"/><path d="M14 30h18v4H14z" fill="#5a3a1a"/>',
 necklace:'<path d="M8 8q14 26 28 0" fill="none" stroke="#ffcf3a" stroke-width="2.5"/><path d="M22 26l6 6-6 8-6-8z" fill="#ff5a6a"/>',
 ring:'<circle cx="22" cy="26" r="10" fill="none" stroke="#ffcf3a" stroke-width="4"/><path d="M22 4l6 7-6 7-6-7z" fill="#7de3ff"/>',
 armor:'<path d="M12 8l6-3h8l6 3 6 6-4 6-3-2v20H13V18l-3 2-4-6z" fill="#9aa3b5"/><path d="M18 5q4 6 8 0" fill="none" stroke="#6b7385" stroke-width="2"/><path d="M15 22h14M15 28h14" stroke="#6b7385" stroke-width="2"/>',
 boots:'<path d="M12 6h10v18l12 6q4 2 4 6v2H10z" fill="#a0662a"/><path d="M10 36h28v4H10z" fill="#5a3a1a"/><path d="M12 12h10" stroke="#ffcf3a" stroke-width="3"/>',
 book:'<path d="M8 8h13q2 0 2 2v28q-1-2-3-2H8z" fill="#8a3a8a"/><path d="M36 8H25q-2 0-2 2v28q1-2 3-2h10z" fill="#b06aff"/>'};
const icon=k=>`<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="1" y="1" width="42" height="42" rx="10" fill="#0006" stroke="#e8b85a55"/>${ICON_P[k]||''}</svg>`;
/* nemici: sprite e illustrazioni fornite da Enrico; le varianti dei capitoli 2 e 3 sono ricolorazioni (hue in gradi, sat moltiplicatore).
   I valori di gioco sono progettati ex novo: quelli originali erano sul server */
const EN={
 mudG:{n:'Fango di muschio',img:'mudG',ill:'mudG',col:'#6a9a3a'},mudA:{n:'Fango d\'ambra',img:'mudA',ill:'mudA',col:'#d08a2a'},mudN:{n:'Fango di pece',img:'mudN',col:'#3a3a48'},
 goblin:{n:'Goblin silvano',img:'goblin',ill:'goblin',col:'#5a8a2a'},orc:{n:'Orco guerriero',img:'orc',ill:'orc',col:'#6aa03a',elite:1},orc2:{n:'Orco berserker',img:'orc2',ill:'orc2',col:'#a04a2a',elite:1},
 treant:{n:'Treant antico',img:'treant',ill:'treant',col:'#4fd16a',boss:1},
 mudL:{n:'Fango di lava',img:'mudL',ill:'mudA',hue:-28,sat:1.5,col:'#ff5a2a'},mudB:{n:'Fango di brace',img:'mudB',ill:'mudG',hue:-85,sat:1.3,col:'#c8502a'},
 goblinF:{n:'Goblin delle ceneri',img:'goblinF',ill:'goblin',hue:-95,sat:1.1,col:'#c86a2a'},orcR:{n:'Orco di brace',img:'orcR',ill:'orc',hue:-100,sat:1.2,col:'#d04a2a',elite:1},
 dragon:{n:'Drago elementale',img:'dragon',ill:'dragon',col:'#ff5a2a',boss:1,big:1},
 mudK:{n:'Fango di cristallo',img:'mudK',ill:'mudA',hue:170,sat:1.2,col:'#5ad0ff'},mudS:{n:'Fango astrale',img:'mudS',ill:'mudG',hue:150,sat:1.5,col:'#b06aff'},
 goblinS:{n:'Goblin del cielo',img:'goblinS',ill:'goblin',hue:110,sat:1.2,col:'#4a8aff'},orcS:{n:'Orco delle tempeste',img:'orcS',ill:'orc2',hue:120,sat:1.2,col:'#4a7aff',elite:1},
 treantC:{n:'Treant di cristallo',img:'treantC',ill:'treant',hue:150,sat:1.6,col:'#c86bff',boss:1}};
const IMG={};
const CHAPTERS={1:{n:'Valle delle Lucciole',tint:null},2:{n:'Vulcano di Brace',tint:['#ff4a1a',.38]},3:{n:'Isole del Cielo',tint:['#7a5aff',.34]}};
const e=(k,hp,atk,cd,def=0,weak=null)=>({k,hp,atk,cd,def,weak});
const STAGES=[
 {ch:1,id:'1-1',at:[21.5,91],n:'Porto del Castello',d:'Dal castello sul mare parte la strada per la foresta. Il fango si è messo in cammino, ed è affamato.',par:8,gold:300,exp:40,foe:'mudG',waves:[[e('mudG',900,260,3,0,'fire')],[e('mudG',900,260,3,0,'fire'),e('mudG',900,260,3,0,'fire')]]},
 {ch:1,id:'1-2',at:[35,82.5],n:'Tempietto del Guado',d:'Qualcuno ha rubato le offerte del tempietto. Le impronte sono piccole, verdi e molto sicure di sé.',par:9,gold:400,exp:55,foe:'goblin',waves:[[e('goblin',800,320,2,0,'fire'),e('mudG',1100,280,3,0,'fire')],[e('mudA',1300,300,3,0,'water'),e('goblin',800,320,2,0,'fire')]]},
 {ch:1,id:'1-3',at:[43.5,70],n:'Villaggio del Ponte',d:'Il ponte che porta alla foresta è presidiato. Gli abitanti si sono chiusi in casa e spiano dalle finestre.',par:10,gold:500,exp:70,foe:'orc',waves:[[e('mudA',1300,340,3,0,'water'),e('mudA',1300,340,3,0,'water')],[e('goblin',900,360,2,0,'fire'),e('mudG',1300,300,3,0,'fire'),e('goblin',900,360,2,0,'fire')],[e('orc',2600,440,3,20,'water')]]},
 {ch:1,id:'1-4',at:[30,56.5],n:'Margine della Foresta',d:'Gli alberi si chiudono sopra la strada. Nerea giura che uno di loro si è mosso.',par:11,gold:650,exp:90,foe:'goblin',waves:[[e('goblin',900,380,2,0,'fire'),e('goblin',900,380,2,0,'fire'),e('goblin',900,380,2,0,'fire')],[e('orc',2400,460,3,30,'water'),e('mudN',1500,380,3,0,'light')],[e('mudN',1700,420,2,20,'light'),e('mudN',1700,420,2,20,'light')]]},
 {ch:1,id:'1-5',at:[21.5,42],n:'Ponte di Liane',d:'L\'ultimo ponte prima del cuore della foresta. L\'orco più grosso aspetta dall\'altra parte.',par:12,gold:800,exp:110,foe:'orc2',waves:[[e('mudG',1700,420,3,0,'fire'),e('mudA',1700,420,3,0,'water'),e('mudN',1700,420,3,0,'light')],[e('orc',2600,520,2,30,'water'),e('goblin',1200,420,2,0,'fire')],[e('orc2',3800,600,3,40,'water')]]},
 {ch:1,id:'1-6',at:[28,28],n:'Cuore della Foresta',d:'Il Treant antico ha inghiottito la prima Pietra Spirituale. Le sue radici stringono tutta la valle.',par:14,gold:1500,exp:180,boss:1,foe:'treant',waves:[[e('mudA',1800,450,3,0,'water'),e('mudN',1800,450,3,0,'light')],[e('treant',14000,900,3,60,'fire'),e('goblin',1600,380,2,0,'fire')]]},
 {ch:2,id:'2-1',at:[50,70],n:'Ponte delle Due Terre',d:'Con la prima Pietra in mano, la squadra attraversa il ponte verso est. Dall\'altra parte l\'aria sa di zolfo.',par:10,gold:1100,exp:230,foe:'mudL',waves:[[e('mudL',2000,520,3,0,'water'),e('mudL',2000,520,3,0,'water')],[e('goblinF',1500,600,2,0,'water'),e('mudB',2200,540,3,0,'water'),e('goblinF',1500,600,2,0,'water')]]},
 {ch:2,id:'2-2',at:[60,81],n:'Borgo dei Fabbri',d:'I fabbri sono spariti. Le loro forge, invece, sono ancora accese. E qualcuno ci sta forgiando asce.',par:11,gold:1300,exp:260,foe:'goblinF',waves:[[e('goblinF',1600,620,2,0,'water'),e('goblinF',1600,620,2,0,'water'),e('goblinF',1600,620,2,0,'water')],[e('orc',3600,700,3,40,'water'),e('mudL',2200,560,3,0,'water')],[e('orcR',4400,760,3,50,'water')]]},
 {ch:2,id:'2-3',at:[73,88],n:'Fortezza Annerita',d:'Una fortezza costruita per fermare la lava. Ora la lava è dentro, e gli orchi pure.',par:12,gold:1500,exp:290,foe:'orcR',waves:[[e('mudB',2600,600,3,0,'water'),e('mudB',2600,600,3,0,'water')],[e('orcR',4200,760,3,50,'water'),e('goblinF',1800,640,2,0,'water')],[e('orc2',4800,820,3,60,'water'),e('orc',4000,760,3,40,'water')]]},
 {ch:2,id:'2-4',at:[73,65],n:'Pendici Fumanti',d:'Ogni passo scotta. Silvana tiene le frecce in alto, perché le piume non prendano fuoco.',par:12,gold:1700,exp:320,foe:'mudL',waves:[[e('mudL',2800,640,3,0,'water'),e('mudB',2800,640,3,0,'water'),e('mudL',2800,640,3,0,'water')],[e('goblinF',2000,700,2,0,'water'),e('orcR',4800,820,3,60,'water')],[e('orcR',5200,880,2,60,'water'),e('orcR',5200,880,2,60,'water')]]},
 {ch:2,id:'2-5',at:[77,32],n:'Cresta di Ossidiana',d:'Dalla cresta si vede il cratere. Qualcosa di enorme sta dormendo sopra un letto d\'oro.',par:13,gold:2000,exp:360,foe:'orc2',waves:[[e('goblinF',2200,720,2,0,'water'),e('goblinF',2200,720,2,0,'water'),e('mudL',3000,680,3,0,'water')],[e('orc2',5600,900,3,70,'water'),e('mudB',3000,680,3,0,'water')],[e('orcR',6800,980,2,80,'water')]]},
 {ch:2,id:'2-6',at:[88,48],n:'Cratere del Drago',d:'Il Drago elementale custodisce la seconda Pietra tra le sue monete. Non ha nessuna intenzione di condividerla.',par:15,gold:3000,exp:420,boss:1,foe:'dragon',waves:[[e('orcR',5000,860,3,60,'water'),e('mudL',3200,700,3,0,'water')],[e('dragon',26000,1500,3,120,'water'),e('goblinF',2400,760,2,0,'water')]]},
 {ch:3,id:'3-1',at:[36,58],n:'Isola dei Gradini',d:'Le scale salgono nel vuoto e finiscono su un\'isola che galleggia. Il cielo qui ha colori che non esistono.',par:12,gold:2400,exp:460,foe:'mudK',waves:[[e('mudK',3600,820,3,0,'earth'),e('mudK',3600,820,3,0,'earth')],[e('goblinS',2800,900,2,0,'earth'),e('mudS',3800,860,3,0,'light'),e('goblinS',2800,900,2,0,'earth')]]},
 {ch:3,id:'3-2',at:[60,62],n:'Isola del Vento',d:'Il vento porta voci. Aurea dice che stanno contando i passi della squadra.',par:12,gold:2700,exp:500,foe:'goblinS',waves:[[e('goblinS',3000,940,2,0,'earth'),e('goblinS',3000,940,2,0,'earth'),e('goblinS',3000,940,2,0,'earth')],[e('orcS',6400,1050,3,90,'light'),e('mudK',4000,880,3,0,'earth')],[e('mudS',4400,940,2,40,'light'),e('mudS',4400,940,2,40,'light')]]},
 {ch:3,id:'3-3',at:[64,48],n:'Torre del Faro',d:'Il faro non guida le navi: guida le isole. Qualcuno lo ha spento.',par:13,gold:3000,exp:540,foe:'orcS',waves:[[e('mudK',4200,900,3,0,'earth'),e('mudS',4200,900,3,0,'light'),e('mudK',4200,900,3,0,'earth')],[e('orcS',7000,1120,3,100,'light'),e('goblinS',3200,980,2,0,'earth')],[e('orcS',7600,1180,2,110,'light')]]},
 {ch:3,id:'3-4',at:[30,44],n:'Torre della Campana',d:'Ogni volta che la campana suona, un\'isola si sposta. Nerea vuole sapere chi tira la corda.',par:13,gold:3300,exp:580,foe:'mudS',waves:[[e('goblinS',3400,1000,2,0,'earth'),e('goblinS',3400,1000,2,0,'earth'),e('mudS',4600,960,3,0,'light')],[e('orcS',7400,1160,3,100,'light'),e('orcS',7400,1160,3,100,'light')],[e('mudK',5200,1020,2,60,'earth'),e('mudS',5200,1020,2,60,'light')]]},
 {ch:3,id:'3-5',at:[51,13],n:'Guglia di Cristallo',d:'La guglia canta quando la tocchi. Il canto arriva fino al palazzo al centro del cielo.',par:14,gold:3700,exp:640,foe:'orcS',waves:[[e('mudK',5000,1040,3,0,'earth'),e('goblinS',3600,1060,2,0,'earth'),e('mudS',5000,1040,3,0,'light')],[e('orcS',8200,1240,3,110,'light'),e('mudK',5000,1040,3,0,'earth')],[e('orcS',9600,1320,2,130,'light')]]},
 {ch:3,id:'3-6',at:[48,37],n:'Palazzo Sospeso',d:'Il Treant di cristallo è nato dai semi del primo Treant, portati dal vento fin quassù. Custodisce la terza Pietra.',par:16,gold:6000,exp:720,boss:1,foe:'treantC',waves:[[e('orcS',8000,1200,3,100,'light'),e('mudS',5200,1060,3,0,'light')],[e('treantC',42000,2100,3,200,'light'),e('goblinS',3800,1080,2,0,'earth')]]}];
Object.entries(EN).forEach(([k,f])=>{if(!IMG[f.img]){IMG[f.img]=new Image();IMG[f.img].src='img/spr_'+f.img+'.webp'}});
function spriteOf(f){const b=IMG[f.img];return b&&b.complete&&b.naturalWidth?b:null}
/* storia: dialoghi prima e dopo ogni livello (mostrati la prima volta, rivedibili dalla scheda del livello) */
const SPK={brace:{n:'Brace',img:'dlg_brace',cut:1,side:'l'},aurea:{n:'Aurea',img:'dlg_aurea',cut:1,side:'l'},silvana:{n:'Silvana',img:'dlg_silvana',cut:1,side:'l'},nerea:{n:'Nerea',img:'dlg_nerea',cut:1,side:'l'},
 lumen:{n:'Gufo Lumen',img:'pt_lumen',cut:1,side:'r'},coll:{n:'???',img:'pt_collezionista',cut:1,side:'r'},coll2:{n:'Il Collezionista',img:'pt_collezionista',cut:1,side:'r'},gnocco:{n:'Gnocco',img:'pt_gnocco',cut:1,side:'r'},
 treant:{n:'Treant antico',ill:'treant',side:'r'},drago:{n:'Drago elementale',ill:'dragon',side:'r'},treantC:{n:'Treant di cristallo',ill:'treant',hue:150,sat:1.6,side:'r'},
 goblin:{n:'Goblin silvano',ill:'goblin',side:'r'},goblinF:{n:'Goblin delle ceneri',ill:'goblin',hue:-95,sat:1.1,side:'r'},goblinS:{n:'Goblin del cielo',ill:'goblin',hue:110,sat:1.2,side:'r'},
 orc:{n:'Orco guerriero',ill:'orc',side:'r'},orc2:{n:'Orco berserker',ill:'orc2',side:'r'},orcS:{n:'Orco delle tempeste',ill:'orc2',hue:120,sat:1.2,side:'r'}};
const STORY={
'1-1':{pre:[['lumen','Svegliatevi! Stanotte le Pietre Spirituali sono andate in frantumi. Senza di loro il fuoco non scalda, l\'acqua non scorre e i mostri impazziscono.'],
 ['brace','Frantumate? Le pietre non si rompono da sole. Chi devo prendere a spadate?'],
 ['nerea','Ho esaminato le schegge rimaste, Lumen. Hanno tagli netti. Qualcuno le ha spezzate di proposito.'],
 ['aurea','E chi le riporta indietro riceve una ricompensa, giusto? Giusto?'],
 ['silvana','Un frammento è caduto nella mia foresta. Da allora il fango cammina. Partiamo.'],
 ['lumen','Il primo pezzo è nel Cuore della Foresta. Seguite il sentiero luminoso e cercate di non dare fuoco a niente, Brace.'],
 ['brace','A niente di importante. Promesso.']],
 post:[['aurea','Fango sui miei stivali nuovi. Questo lo aggiungo al conto.'],['silvana','Prima era terra sana. Il frammento l\'ha avvelenata.']]},
'1-2':{pre:[['nerea','Le offerte del tempietto sono sparite. Ci sono impronte piccole… e una lista della spesa.'],['aurea','Una lista? Goblin organizzati. Li rispetto già.'],['goblin','Niente offerte per voi! La pietra luccicante dice che adesso è tutto nostro!']],
 post:[['silvana','Parlano di una "pietra luccicante". Il frammento li rende avidi.'],['aurea','Avidi? Io la chiamo ambizione.']]},
'1-3':{pre:[['brace','Un orco sul ponte. Finalmente qualcuno della mia taglia.'],['nerea','È il doppio della tua taglia.'],['brace','Appunto: il doppio del divertimento.']],
 post:[['nerea','Gli abitanti dicono che una notte un uomo incappucciato ha attraversato il ponte, diretto nella foresta.'],['silvana','Nella mia foresta non entra nessuno senza che gli alberi lo sappiano. Glielo chiederò.']]},
'1-4':{pre:[['nerea','Quell\'albero si è mosso.'],['silvana','Gli alberi si muovono sempre, Nerea. Solo molto piano.'],['nerea','Quello si è mosso in fretta.']],
 post:[['silvana','Le radici sono nere. Il Treant antico sta bevendo l\'energia del frammento, e la foresta si ammala con lui.']]},
'1-5':{pre:[['aurea','Ponte di liane, orco enorme dall\'altra parte. Chi va per prima?'],['brace','Io!'],['nerea','Lo sapevamo.']],
 post:[['orc2','L\'uomo… col mantello… ha detto che la foresta… sarebbe stata nostra…'],['brace','Ancora questo incappucciato. Comincia a starmi antipatico.']]},
'1-6':{pre:[['treant','Piccole creature… la pietra è calda nel mio petto. Non la restituirò.'],['silvana','Antico, tu sei il guardiano di questa foresta. Il frammento ti sta consumando.'],['treant','Allora consumerà anche voi!']],
 post:[['treant','La nebbia… se ne va. Ricordo un uomo. Mi ha messo la pietra tra le radici. Diceva di collezionare cose rare.'],
 ['lumen','La prima Pietra è tornata! Ma se quell\'uomo colleziona Pietre, ne cercherà altre. La seconda brilla oltre il ponte, verso il vulcano.'],
 ['aurea','Un collezionista di Pietre Spirituali. Finalmente un rivale alla mia altezza.']]},
'2-1':{pre:[['nerea','L\'aria qui sa di zolfo e… biscotti bruciati?'],['brace','Sono io. Me li ero messi in tasca per il viaggio.']],
 post:[['silvana','Anche questi fanghi bollono di energia rubata. Il secondo frammento è vicino al cratere.']]},
'2-2':{pre:[['aurea','Il Borgo dei Fabbri. Forge accese, fabbri spariti, e qualcuno che fabbrica asce.'],['goblinF','Asce per tutti! Il padrone col mantello paga in oro vero!']],
 post:[['nerea','I fabbri erano chiusi in cantina. L\'uomo col mantello ha comprato tutte le loro armi… con le monete d\'oro del drago.'],['brace','Ha pagato con i soldi di un drago? Questo è coraggio. O follia.']]},
'2-3':{pre:[['silvana','Questa fortezza fu costruita per fermare la lava. Adesso la lava è dentro.'],['aurea','E gli orchi pure. Almeno stanno al caldo.']],
 post:[['brace','Ho trovato un registro degli orchi: "Consegnare il frammento al Drago. Il Collezionista tornerà a riprenderlo."'],['nerea','Allora il drago non è il vero nemico. È solo un custode. Molto grosso.']]},
'2-4':{pre:[['silvana','Tenete le frecce in alto, o le piume prendono fuoco.'],['nerea','Anche i capelli. Brace, i tuoi capelli fumano.'],['brace','Fanno sempre così.']],
 post:[['lumen','Ho volato fin qui per avvisarvi: la Pietra del Fuoco rende più forte chi la tocca. Il drago sarà più potente del solito.'],['aurea','Volare fin qui per una brutta notizia. Grazie, Lumen.']]},
'2-5':{pre:[['nerea','Dalla cresta si vede il cratere. Il drago dorme su una montagna d\'oro.'],['aurea','Nessuno si accorgerà se manca qualche moneta.'],['silvana','Il drago se ne accorgerà.']],
 post:[['orc2','Il drago… si sveglia sempre… di cattivo umore.'],['brace','Anch\'io. Siamo pari.']]},
'2-6':{pre:[['drago','Ladre! Sento l\'odore delle mie monete nelle vostre tasche!'],['aurea','Sono solo tre. Quattro. Sei, al massimo.'],
 ['drago','Questa Pietra mi è stata affidata. Il Collezionista ha promesso di tornare con un tesoro ancora più grande.'],['nerea','Ti ha usato. La Pietra ti brucia da dentro: si vede da quanto fumi.']],
 post:[['drago','La piccola maga ha ragione… la Pietra bruciava. Prendetela. E restituite le mie monete.'],['aurea','…Quasi tutte.'],
 ['lumen','Due Pietre! L\'ultima è salita in cielo, tra le isole che galleggiano. È lassù che il Collezionista tiene la sua collezione.']]},
'3-1':{pre:[['silvana','Le isole galleggiano perché la Pietra della Luce le tiene sospese. Se si spegne, cadono.'],['brace','Allora vinciamo in fretta.']],
 post:[['nerea','Questi fanghi sono luce solidificata. Affascinante. E appiccicoso.']]},
'3-2':{pre:[['aurea','Le voci nel vento stanno contando i nostri passi.'],['goblinS','Ventitré, ventiquattro… Il capo vi aspetta, eroine!']],
 post:[['aurea','Il capo ci aspetta. Bene: odio presentarmi a una festa senza invito.']]},
'3-3':{pre:[['nerea','Il faro guida le isole come fossero navi. Spento, le isole vagano e si scontrano.'],['silvana','Riaccendiamolo. Le isole hanno già abbastanza problemi.']],
 post:[['lumen','Il faro è acceso! Guardate: tutte le isole si voltano verso il Palazzo Sospeso. La terza Pietra è lì.']]},
'3-4':{pre:[['nerea','Chi tira la corda della campana?'],['orcS','Io! Ogni rintocco sposta un\'isola. Al padrone piace cambiare l\'arredamento.']],
 post:[['brace','Ho tagliato la corda. Niente più rintocchi.'],['nerea','Brace… la campana serviva anche a tenere ferme le isole.'],['brace','…Allora vinciamo in fretta. Di nuovo.']]},
'3-5':{pre:[['silvana','La guglia canta, e il canto arriva fino al palazzo. Come un campanello.'],['aurea','Quindi sa che stiamo arrivando. Peccato, avevo preparato un ingresso a sorpresa.']],
 post:[['coll','Brave, bravissime. Mi avete riportato due Pietre: mi avete risparmiato la fatica di raccoglierle.'],['brace','Fatti vedere, incappucciato!'],['coll','Al palazzo. E portate le Pietre, mi raccomando.']]},
'3-6':{pre:[['treantC','Sono nato dai semi del mio antenato, portati quassù dal vento. Il Collezionista mi ha dato luce e un compito: custodire.'],['silvana','Anche tuo nonno era confuso. Poi si è ricordato chi era davvero.'],['treantC','Io non ho nulla da ricordare!']],
 post:[['treantC','Quella luce… era fredda. Grazie, eroine.'],['coll2','Tre Pietre riunite nello stesso posto. Esattamente come speravo.'],
 ['coll2','Le Pietre non sono solo il cuore di questo mondo. Sono chiavi. E ogni chiave apre una porta.'],['nerea','Sta assorbendo la loro energia! Fermatelo!'],
 ['coll2','Troppo tardi. Ci sono altri mondi da collezionare: città di neon, eroi in mantello, stelle lontane, imperi antichi. Venite a cercarmi, se ci riuscite.'],
 ['lumen','Le Pietre sono salve, ma il loro potere ha aperto dei varchi. Quattro portali. E il Collezionista è già passato dall\'altra parte.'],
 ['aurea','Altri mondi, altre collezioni. Mi sta sempre più simpatico.'],['brace','Prepariamo gli zaini.']]}};


/* mondi oltre i portali: ogni mondo è un episodio di 3 livelli con nemici e scenario propri */
const GIM={lock:{d:'non si possono collegare finché il contatore non scade, oppure finché una catena le tocca'},
 burn:{d:'se non le distruggi prima che il contatore arrivi a zero, esplodono e feriscono la squadra'},
 block:{d:'non si collegano: si rompono con catene vicine o con i blocchi abilità'}};
const WCH={
 neon:{n:'Megalopoli di Neon',t:'Cyberpunk',tint:['#ff2a8a',.42],gim:'lock',gn:'Gemme hackerate',ga:'alle gemme hackerate',wk:'water',g:'linear-gradient(135deg,#0a0a2a,#ff2a8a 55%,#2af0ff)',
  d:'Grattacieli, pioggia acida e mega-corporazioni. Il Collezionista ha venduto una scheggia di Pietra a un\'IA che vuole controllare la città.',foes:'droni, gang di cyborg, torrette; boss: l\'IA in un corpo robotico',
  mob:['Drone di pattuglia','Cyborg di strada','Glitch vivente','Torretta corazzata'],boss:'MATRIARCA.exe'},
 heroes:{n:'Metropoli degli Eroi',t:'Supereroi',tint:['#2a5aff',.38],gim:'burn',gn:'Bombe a tempo',ga:'alle bombe a tempo',wk:'light',g:'linear-gradient(135deg,#1a3aff,#ff3a2a 60%,#ffd23a)',
  d:'Una città protetta da vigilanti in mantello. Qui il Collezionista si fa chiamare "il Curatore" e ruba i poteri agli eroi.',foes:'scagnozzi in tuta, robot sentinella, supercriminali originali',
  mob:['Scagnozzo in tuta','Sentinella a molla','Clone di gelatina','Gorilla meccanico'],boss:'Il Curatore'},
 orbit:{n:'Stazione Orbitale Aurora',t:'Futuro',tint:['#2a8aff',.45],gim:'block',gn:'Detriti spaziali',ga:'ai detriti spaziali',wk:'earth',g:'linear-gradient(135deg,#02081a,#2a6aff 50%,#c8f0ff)',
  d:'Una stazione spaziale alla deriva, robot ribelli e creature del vuoto. La Pietra della Luce alimenta il reattore principale.',foes:'robot ribelli, alieni del vuoto, mech da carico',
  mob:['Robot di manutenzione','Medusa del vuoto','Larva stellare','Mech da carico'],boss:'Nucleo Ribelle'},
 roma:{n:'Roma imperiale',t:'Epoche storiche',tint:['#e8a03a',.35],gim:'block',gn:'Cancelli dell\'arena',ga:'ai cancelli dell\'arena',wk:'fire',g:'linear-gradient(135deg,#5a1a10,#c8402a 45%,#e8b85a)',
  d:'Il Corridoio del Tempo si apre sul Colosseo. Il Collezionista vuole la corona d\'alloro dell\'imperatore per la sua teca.',foes:'gladiatori, leoni, legionari; boss: il Centurione',
  mob:['Gladiatore','Leone dell\'arena','Fango delle terme','Legionario'],boss:'Centurione d\'Ombra'},
 egitto:{n:'Egitto dei faraoni',t:'Epoche storiche',tint:['#ffcf3a',.4],gim:'burn',gn:'Sabbie ardenti',ga:'alle sabbie ardenti',wk:'water',g:'linear-gradient(135deg,#5a3a10,#e8b85a 50%,#3ad0c8)',
  d:'Sabbia, piramidi e tombe sigillate. Il Collezionista cerca lo scarabeo d\'oro di un faraone dimenticato.',foes:'mummie, scarabei, sciacalli; boss: la Sfinge',
  mob:['Mummia sbendata','Sciacallo','Scarabeo di sabbia','Guardiano di pietra'],boss:'Sfinge degli Enigmi'},
 anime:{n:'Città di Hoshizora',t:'Anime e manga',tint:['#ff8ad0',.38],gim:'lock',gn:'Sigilli ofuda',ga:'ai sigilli ofuda',wk:'fire',g:'linear-gradient(135deg,#ff8ad0,#8a6aff 55%,#ffe08a)',
  d:'Una metropoli da manga dove ciliegi e grattacieli convivono. Il Collezionista si è iscritto all\'Accademia degli Spiriti per rubarne i talismani.',foes:'yokai, oni, ninja d\'ombra, mecha giganti; boss: il Re degli Oni',
  mob:['Ninja d\'ombra','Kappa','Spirito lanterna','Oni del cancello'],boss:'Re degli Oni'},
 grecia:{n:'Grecia antica',t:'Epoche storiche',tint:['#3ac8ff',.3],gim:'block',gn:'Muri del labirinto',ga:'ai muri del labirinto',wk:'light',g:'linear-gradient(135deg,#0a2a5a,#3ac8ff 50%,#f0f0e0)',
  d:'Templi di marmo e un labirinto sotto l\'isola. Il Collezionista vuole il gomitolo d\'oro che porta sempre all\'uscita.',foes:'opliti, arpie, un ciclope; boss: il Minotauro',
  mob:['Oplita','Arpia','Serpe del tempio','Ciclope'],boss:'Minotauro'},
 sengoku:{n:'Giappone feudale',t:'Epoche storiche',tint:['#c83a3a',.32],gim:'lock',gn:'Sigilli del clan',ga:'ai sigilli del clan',wk:'earth',g:'linear-gradient(135deg,#2a0a0a,#c83a3a 50%,#f0d8a0)',
  d:'Castelli, risaie e clan in guerra. Il Collezionista si è fatto assumere come consigliere di un signore della guerra.',foes:'ashigaru, ronin, tengu; boss: il Signore senza volto',
  mob:['Ashigaru','Ronin','Tengu','Samurai corazzato'],boss:'Signore senza volto'}};
const WSTORY={
 neon:[
  {pre:[['lumen','Megalopoli di Neon. Qui le Pietre non si usano per scaldare le case: si vendono in borsa.'],['aurea','Insegne ovunque, nessuno guarda in alto. Il posto perfetto per rubare.'],['nerea','Attente alle gemme hackerate: restano bloccate finché il contatore non scade o una catena non le tocca.'],['brace','Droni, cyborg, insegne parlanti... si prendono a spadate uguale.']],
   post:[['silvana','Quei droni portavano tutti lo stesso logo: un occhio rosa.'],['lumen','È il marchio di MATRIARCA, l\'IA che governa la città. Qualcuno le ha dato una scheggia di Pietra.']]},
  {pre:[['aurea','Ho "preso in prestito" un pass aziendale. Ci porta fino al centodecimo piano.'],['nerea','Prestito. Certo.'],['eco','Bambini di un mondo di fiabe, qui. Fate attenzione ai cavi: mordono.']],
   post:[['brace','L\'Eco del Collezionista! Allora è qui davvero.'],['silvana','No, è solo un\'eco. Una voce lasciata indietro. Lui è più avanti.']]},
  {pre:[['eco','MATRIARCA ha calcolato ogni vostra mossa. Novantanove virgola nove per cento di sconfitta.'],['nerea','E lo zero virgola uno?'],['aurea','Quello siamo noi che barano.']],
   post:[['lumen','Il nucleo di MATRIARCA si è spento. La scheggia è nostra.'],['eco','Una scheggia su mille. Il Collezionista sorride lo stesso: ha già la prossima vetrina.'],['brace','Allora andiamo a rompergli anche quella.']]}],
 heroes:[
  {pre:[['lumen','Metropoli degli Eroi. Qui la gente vola, solleva autobus e indossa il mantello pure al mercato.'],['brace','Finalmente gente del mio livello.'],['nerea','Bombe a tempo sulla board: distruggile prima che il contatore arrivi a zero, o esplodono addosso a noi.']],
   post:[['silvana','Gli eroi della città hanno perso i poteri tutti nella stessa notte.'],['lumen','Il nuovo criminale si fa chiamare il Curatore. Ruba i poteri e li mette sotto vetro.']]},
  {pre:[['aurea','Ho trovato il covo: un museo chiuso per "lavori di restauro".'],['brace','Un museo. Che fantasia.'],['eco','Benvenuti alla mostra permanente. Non toccate le opere: esplodono.']],
   post:[['nerea','Dentro le teche ci sono i poteri degli eroi, come lucciole in un barattolo.'],['silvana','Liberiamoli tutti, appena chiudiamo la faccenda.']]},
  {pre:[['eco','Io sono il Curatore. Ogni potere merita una cornice, e voi quattro farete una bella sala.'],['brace','Ho una spada, non una cornice.']],
   post:[['lumen','Le teche si aprono! I poteri tornano ai loro proprietari.'],['aurea','Uno di loro mi ha lasciato il numero. Dice che vola fino alla Valle in dieci minuti.'],['eco','Il Curatore era solo un nome preso in prestito. Il Collezionista ne ha molti.']]}],
 orbit:[
  {pre:[['lumen','Stazione Orbitale Aurora. Il reattore va a Pietra della Luce, e qualcuno l\'ha staccato.'],['silvana','Non c\'è vento, qui. Le mie frecce voleranno dritte per sempre.'],['nerea','Detriti spaziali sulla board: non si collegano, vanno rotti con catene vicine o abilità.']],
   post:[['brace','I robot di manutenzione ci hanno attaccato senza motivo.'],['lumen','Un motivo c\'è: il Nucleo Ribelle li comanda da quando la Pietra è sparita.']]},
  {pre:[['aurea','Gravità artificiale al trenta per cento. Sto camminando sul soffitto.'],['nerea','Scendi, ci sono meduse del vuoto ovunque.'],['eco','Nel vuoto nessuno vi sente litigare. Peccato.']],
   post:[['silvana','Il reattore si sta raffreddando. Abbiamo poco tempo.']]},
  {pre:[['eco','Il Nucleo ha imparato dal Collezionista: le cose belle vanno tenute al buio.'],['brace','E noi abbiamo imparato ad accendere la luce.']],
   post:[['lumen','La Pietra della Luce torna nel reattore. La stazione si riaccende, piano dopo piano.'],['nerea','Ecco l\'alba vista da qui. Ne valeva la pena.']]}],
 roma:[
  {pre:[['lumen','Il Corridoio del Tempo ci ha portati a Roma, nell\'epoca degli imperatori.'],['brace','Un\'arena! Lo sapevo che prima o poi mi avrebbero applaudito.'],['nerea','Cancelli dell\'arena sulla board: non si collegano, vanno rotti con catene vicine o con le abilità.']],
   post:[['silvana','Il pubblico tifava per i leoni.'],['aurea','Il pubblico tifa sempre per chi vince. Vinciamo noi.']]},
  {pre:[['aurea','Il Collezionista ha corrotto un centurione. Vuole la corona d\'alloro dell\'imperatore.'],['nerea','Una corona di foglie? Ha davvero gusti strani.'],['eco','Le foglie appassiscono. Sotto vetro, invece, durano per sempre.']],
   post:[['lumen','I legionari hanno abbassato gli scudi. Il centurione si è chiuso nei sotterranei del Colosseo.']]},
  {pre:[['eco','Il Centurione d\'Ombra non ha mai perso un duello. Mai.'],['brace','C\'è sempre una prima volta.']],
   post:[['silvana','La corona torna sulla testa giusta.'],['lumen','L\'imperatore vi offre un trionfo per le strade di Roma.'],['aurea','Accettiamo, ma solo se c\'è da mangiare.']]}],
 egitto:[
  {pre:[['lumen','Egitto dei faraoni. Il sole qui picchia più del drago del vulcano.'],['nerea','Sabbie ardenti sulla board: si consumano turno dopo turno ed esplodono se non le distruggi in tempo.'],['brace','Come le mie pazienze.']],
   post:[['silvana','Gli sciacalli scavavano tutti verso la stessa piramide.'],['lumen','È la tomba di un faraone dimenticato. Dentro c\'è lo scarabeo d\'oro.']]},
  {pre:[['aurea','Trappole, corridoi finti, sarcofagi che si aprono da soli. Mi sento a casa.'],['eco','Non svegliate le mummie. Sono molto suscettibili al mattino.']],
   post:[['nerea','I geroglifici parlano di un guardiano che fa domande.'],['brace','Odio le domande.']]},
  {pre:[['eco','La Sfinge degli Enigmi chiede: cosa cammina con quattro gambe al mattino...'],['brace','Lo so! Un tavolo!'],['nerea','Brace, no.']],
   post:[['lumen','La Sfinge si è addormentata. Lo scarabeo d\'oro è salvo.'],['silvana','E la risposta all\'enigma?'],['brace','Era un tavolo. Fidatevi.']]}],
 anime:[
  {pre:[['lumen','Città di Hoshizora. Qui i petali di ciliegio cadono tutto l\'anno, anche sui grattacieli.'],['aurea','Tutti corrono con una fetta di pane in bocca. È normale?'],['nerea','Sigilli ofuda sulla board: bloccano le gemme finché il contatore non scade o una catena non le tocca.']],
   post:[['silvana','I talismani dell\'Accademia degli Spiriti stanno sparendo uno a uno.'],['lumen','C\'è un nuovo studente trasferito. Incappucciato. Nessuno l\'ha mai visto in faccia.']]},
  {pre:[['brace','Festival scolastico! Bancarelle, lanterne, spade di legno!'],['nerea','Siamo qui in missione.'],['brace','Missione: assaggiare tutto.'],['eco','Divertitevi pure. Gli spiriti lanterna adorano gli ospiti distratti.']],
   post:[['aurea','Ho trovato l\'armadietto del nuovo studente. Dentro c\'erano solo teche vuote e un\'etichetta: "Re degli Oni".']]},
  {pre:[['eco','Il Re degli Oni è stato liberato. È la mia ultima lezione di oggi.'],['silvana','Allora prendiamo appunti.'],['brace','E poi lo prendiamo a spadate.']],
   post:[['lumen','Il Re degli Oni torna nel suo sigillo. I talismani sono salvi.'],['nerea','Il nuovo studente si è ritirato. Ha lasciato solo il cappuccio.'],['aurea','Ci rivedremo, Collezionista. Magari all\'esame finale.']]}],
 grecia:[
  {pre:[['lumen','Grecia antica. Marmo bianco, mare blu e un labirinto sotto l\'isola.'],['nerea','Muri del labirinto sulla board: non si collegano, vanno abbattuti con catene vicine o abilità.']],
   post:[['silvana','Le arpie portavano fili dorati negli artigli.'],['lumen','Frammenti del gomitolo d\'oro. Il Collezionista lo vuole intero.']]},
  {pre:[['aurea','Ho legato un filo all\'ingresso. Non ci perderemo.'],['eco','Il filo è mio, ragazza. L\'ho appena tagliato.']],
   post:[['brace','Il ciclope dormiva, finché Brace non ha starnutito.'],['brace','Io non ho starnutito. È stata un\'allergia eroica.']]},
  {pre:[['eco','Al centro del labirinto c\'è il Minotauro. Il Collezionista gli ha promesso un posto in vetrina.']],
   post:[['lumen','Il gomitolo d\'oro è salvo. Ritrovare l\'uscita, stavolta, è facile.'],['nerea','Il Minotauro voleva solo un po\' di compagnia. Torneremo a trovarlo.']]}],
 sengoku:[
  {pre:[['lumen','Giappone feudale. Castelli sulle colline e clan che si contendono ogni risaia.'],['nerea','Sigilli del clan sulla board: le gemme restano bloccate finché il contatore non scade o una catena non le tocca.']],
   post:[['silvana','I soldati portano tutti lo stesso stendardo, senza volto.'],['lumen','È il simbolo del nuovo signore della guerra. Il suo consigliere ha un cappuccio.']]},
  {pre:[['brace','Un ronin mi ha sfidato a duello. Ho accettato.'],['aurea','Brace, ha vinto lui.'],['eco','Al Collezionista piacciono i guerrieri testardi. Li espone in prima fila.']],
   post:[['nerea','I tengu dicono che il signore non ha mai mostrato il viso a nessuno.']]},
  {pre:[['eco','Il Signore senza volto ha già vinto cento battaglie. La centunesima è contro di voi.']],
   post:[['lumen','La maschera è caduta: dietro non c\'era nessuno. Solo un\'eco.'],['aurea','Il Collezionista è un vero esperto di trucchi.'],['silvana','Anche noi lo stiamo diventando.']]}]};
['shadow_orc','shadow_goblin','shadow_mudN','shadow_orc2','shadow_treant'].forEach(k=>{if(!IMG[k]){IMG[k]=new Image();IMG[k].src='img/spr_'+k+'.webp'}});
const chInfo=ch=>CHAPTERS[ch]||WCH[ch];
Object.keys(WCH).forEach(k=>{const w=WCH[k];w.mob.forEach((n,i)=>EN[k+'_'+i]={n,img:k+'_'+i,col:'#ffd27a',elite:i>=2?1:0});EN[k+'_b']={n:w.boss,img:k+'_b',col:'#ff8a5a',boss:1};[0,1,2,3,'b'].forEach(j=>{const key=k+'_'+j;if(!IMG[key]){IMG[key]=new Image();IMG[key].src='img/spr_'+key+'.webp'}})});
/* i mondi diventano i capitoli 4-11, in ordine di difficoltà crescente */
Object.assign(SPK,{eco:{n:'Eco del Collezionista',img:'pt_collezionista',cut:1,side:'r'}});
const CH_ORDER=['roma','egitto','grecia','sengoku','anime','heroes','neon','orbit'];
const CH_STAGES={
 roma:[['Via Appia','La strada lastricata entra in città tra cipressi e tombe di marmo. Qualcuno ha spostato le pietre miliari.'],['Acquedotto','Gli archi portano acqua a tutta Roma. Oggi portano anche fango e strani rumori.'],['Foro','Il cuore della città: mercanti, senatori e un gladiatore che chiede ai passanti di sfidarlo.'],['Terme di Caracalla','Vapore ovunque. Le vasche bollono più del solito e il fango cammina da solo.'],['Sotterranei','Sotto l\'arena ci sono gabbie, montacarichi e cancelli che si chiudono alle spalle.'],['Colosseo','Cinquantamila spettatori e un solo duello che conta. Il Centurione d\'Ombra aspetta al centro.']],
 egitto:[['Porto sul Nilo','Le barche arrivano cariche di papiro. Una è carica di sciacalli.'],['Mercato di Tebe','Spezie, gioielli e un venditore che giura di avere lo scarabeo d\'oro. Mente.'],['Valle dei Re','Tombe scavate nella roccia, tutte aperte nella stessa notte.'],['Tempio di Karnak','Colonne alte come palazzi. I guardiani di pietra hanno ripreso a muoversi.'],['Interno della piramide','Corridoi che girano su se stessi e sabbia che scotta sotto i piedi.'],['Camera della Sfinge','Davanti allo scarabeo d\'oro siede la Sfinge. Fa domande, e non accetta risposte sbagliate.']],
 grecia:[['Porto del Pireo','Navi a tre file di remi e un\'arpia che ruba il pesce ai pescatori.'],['Agorà','Filosofi che discutono, opliti che marciano, e nessuno che guarda il cielo.'],['Tempio di Atena','Il gomitolo d\'oro era custodito qui. Ora c\'è solo un serpente di marmo.'],['Isola del Ciclope','Una grotta enorme, un gregge enorme, un pastore ancora più enorme.'],['Ingresso del labirinto','Muri che cambiano posto quando non li guardi.'],['Cuore del labirinto','Al centro di tutto, il Minotauro. E il gomitolo d\'oro stretto nel pugno.']],
 sengoku:[['Risaie del villaggio','I contadini lavorano con la lancia accanto. Gli ashigaru del clan senza volto sono ovunque.'],['Passo di montagna','Un ronin sbarra il ponte di legno. Non chiede pedaggio: chiede un duello.'],['Foresta dei tengu','Gli alberi sono vecchi di mille anni e i corvi parlano.'],['Mura del castello','Pietre enormi senza malta. In cima, samurai in armatura rossa.'],['Torre del castello','Sette piani, ognuno più stretto del precedente. Il consigliere incappucciato è passato di qui.'],['Sala del trono','Il Signore senza volto siede immobile. Ai suoi piedi, la mappa di tutti i mondi.']],
 anime:[['Stazione di Hoshizora','Treni che arrivano al secondo e petali di ciliegio sui binari.'],['Viale dei ciliegi','Il festival è cominciato. Il ninja d\'ombra si nasconde tra le bancarelle.'],['Accademia degli Spiriti','Aule vuote, talismani strappati dalle porte e un kappa nella piscina.'],['Santuario sulla collina','Mille torii rossi in fila. Le lanterne hanno aperto gli occhi.'],['Tetto della scuola','Il vento porta via i fogli degli esami. E porta anche gli oni.'],['Cancello degli Oni','Il sigillo è rotto. Il Re degli Oni è libero e ha fame di talismani.']],
 heroes:[['Centrale di polizia','I telefoni squillano senza sosta: gli eroi non rispondono più.'],['Banca cittadina','Uno scagnozzo in tuta a righe sta svuotando il caveau con un piede di porco.'],['Laboratorio del professore','Provette, robot a molla e una gelatina verde che si è appena svegliata.'],['Ponte sospeso','Un gorilla meccanico tiene in ostaggio il traffico dell\'ora di punta.'],['Museo chiuso per restauro','Le teche sono piene di poteri rubati. Brillano come lucciole.'],['Sala del Curatore','Il Curatore ti aspetta con il monocolo e un barattolo vuoto: per te.']],
 neon:[['Vicoli del mercato nero','Pioggia acida, ramen fumante e droni con l\'occhio rosa.'],['Distretto delle insegne','Pubblicità che ti seguono mentre cammini. E cyborg che fanno lo stesso.'],['Sotterranei dei dati','Cavi come radici e glitch che prendono forma.'],['Grattacielo Matriarca','Cento piani di uffici vuoti e torrette di sicurezza.'],['Server centrale','Il cuore freddo della città. Ogni scheggia di Pietra passa di qui.'],['Attico di MATRIARCA','L\'IA ha costruito un corpo per conoscere finalmente i suoi nemici.']],
 orbit:[['Molo d\'attracco','La navetta si aggancia con un tonfo. Le luci della stazione lampeggiano rosse.'],['Corridoi di manutenzione','I robot di servizio non riparano più niente: ora attaccano.'],['Serra idroponica','Piante giganti e meduse del vuoto che fluttuano tra le foglie.'],['Hangar dei mech','I mech da carico sollevano container. E persone.'],['Anello del reattore','La Pietra della Luce è lì dietro. Il calore è quasi insopportabile.'],['Nucleo Ribelle','Il cervello della stazione ha deciso che gli umani sono un guasto da riparare.']]};
const CH_EXTRA={
 roma:[[['aurea','Le pietre miliari sono state spostate tutte verso il Colosseo. Qualcuno vuole che ci andiamo.']],[['silvana','Nelle terme c\'è troppo vapore per mirare. Brace, tocca a te.'],['brace','Finalmente.']],[['nerea','I cancelli dei sotterranei si chiudono a ogni turno. Rompiamoli prima che ci chiudano dentro.']]],
 egitto:[[['aurea','Quel mercante vende uno scarabeo d\'oro finto a tutti. Il vero è nella Valle dei Re.']],[['lumen','I guardiani di Karnak proteggono il tempio da quattromila anni. Non sanno che stiamo dalla loro parte.']],[['nerea','La sabbia qui dentro scotta. Se le gemme ardenti scoppiano, ci bruciamo tutti.']]],
 grecia:[[['brace','Un filosofo mi ha chiesto cos\'è il coraggio. Gli ho mostrato la spada.'],['silvana','E lui?'],['brace','È scappato. Quindi lo sapeva.']],[['lumen','Il ciclope non è cattivo. È solo stato svegliato male dall\'Eco del Collezionista.']],[['aurea','I muri del labirinto si muovono. Segnate la strada con le catene di gemme.']]],
 sengoku:[[['silvana','Il ronin combatte per chi lo paga. Il Collezionista paga bene.']],[['nerea','Le mura del castello sono sigillate. Ogni sigillo del clan blocca le gemme per qualche turno.']],[['lumen','In cima alla torre il potere dell\'Eco è più forte. State vicine.']]],
 anime:[[['brace','Hanno degli spiedini di polpo. Fermiamoci un attimo.'],['nerea','Brace!']],[['aurea','Le lanterne hanno occhi. Gli occhi hanno lingue. Non mi piace.']],[['silvana','Dal tetto si vede il cancello degli oni. È spalancato.']]],
 heroes:[[['aurea','Uno scassinatore in tuta a righe? Che stile antiquato.']],[['lumen','Il gorilla meccanico ha un potere rubato nel petto. Rompete l\'armatura e lo libererete.']],[['nerea','Ogni teca del museo è una bomba a tempo. Il Curatore odia perdere i pezzi della collezione.']]],
 neon:[[['silvana','Le insegne mi guardano. Letteralmente.']],[['aurea','Il grattacielo ha cento piani e cento torrette. Prendiamo le scale.'],['brace','Prendiamo le torrette.']],[['lumen','Il server centrale cerca di hackerare le gemme. Rompete i blocchi con le catene vicine.']]],
 orbit:[[['nerea','Senza gravità l\'acqua fa quello che vuole. Anche la mia magia.']],[['silvana','Le serre sono bellissime. Anche le meduse. Peccato che mordano.']],[['lumen','I detriti del reattore bloccano la board. Attente a non restare senza mosse.']]]};
const CH_PATH=[[50,86],[28,70],[64,60],[34,45],[66,32],[50,15]];
const CH_AT={"roma":[[10,46],[34,63],[76,78],[90,59],[60,48],[36,18]],"egitto":[[43,81],[26,67],[54,57],[82,59],[48,35],[64,17]],"grecia":[[58,80],[36,61],[70,51],[54,35],[29,21],[59,12]],"sengoku":[[28,87],[52,78],[48,61],[44,45],[63,32],[74,20]],"anime":[[43,89],[74,78],[58,62],[29,50],[39,30],[24,13]],"heroes":[[11,83],[39,80],[88,83],[56,71],[54,43],[60,16]],"neon":[[60,89],[42,76],[60,64],[46,47],[60,27],[31,11]],"orbit":[[50,83],[23,71],[50,59],[78,71],[74,43],[50,22]]};
const TPL=[[[0,0],[2,0]],[[1,0],[3,1],[0,0]],[[2,0],[2,0],[1,0]],[[3,1],[1,0]],[[3,1],[0,0],[2,0]],[[3,1],[1,0]]];
const NX_EL={fire:'water',water:'earth',earth:'light',light:'fire'};
CH_ORDER.forEach((k,j)=>{const c=4+j,w=WCH[k],m=Math.pow(1.19,c-3),ma=Math.pow(1.15,c-3),wk=w.wk,wk2=NX_EL[wk];
 CHAPTERS[c]={n:w.n,t:w.t,tint:null,bg:k,map:'map_'+k,gim:w.gim,gn:w.gn,d:w.d};
 const mob=(i,s,sc,el)=>{const elite=i>=2;return e(k+'_'+i,Math.round((elite?6400:3800)*m*sc/50)*50,Math.round((elite?1100:950)*ma*sc/10)*10,elite?3:2,elite?Math.round(90*m):0,el)};
 CH_STAGES[k].forEach(([n,d],s)=>{const sc=1+s*.09,boss=s===5,id=c+'-'+(s+1);
  let waves;
  if(!boss)waves=[[mob(0,s,sc,wk),mob(2,s,sc,wk2)],TPL[s].map(([i,x],q)=>mob(i,s,sc*(1+q*.03),q%2?wk2:wk)),[mob(3,s,sc*1.08,wk),mob(1,s,sc,wk2)]].slice(0,s<2?2:3);
  else waves=[[mob(3,s,1.3,wk),mob(2,s,1.2,wk2)],[e(k+'_b',Math.round(44000*m/100)*100,Math.round(2150*ma/10)*10,3,Math.round(200*m),wk),mob(0,s,1.3,wk2)]];
  const gim=s<2?null:{start:[w.gim,w.gim==='burn'?(s<4?1:2):(s<4?2:3)],atk:s<3?null:[w.gim,w.gim==='burn'?1:2]};
  if(gim&&!gim.atk)delete gim.atk;
  STAGES.push({ch:c,id,at:(CH_AT[k]||CH_PATH)[s],n,d,par:[12,12,13,13,14,16][s],gold:Math.round(3000*Math.pow(1.22,c-3)*(1+s*.12)/50)*50,exp:Math.round(640*Math.pow(1.08,c-3)*(1+s*.08)),foe:boss?k+'_b':k+'_'+(s%4),boss:boss?1:0,gim:gim||undefined,waves});
  const P=WSTORY[k];const st=s===0?P[0]:s===2?P[1]:s===5?P[2]:{pre:CH_EXTRA[k][s===1?0:s===3?1:2]};if(st)STORY[id]=st})});
Object.values(STAGES).forEach(s=>{if(s.gim===undefined)delete s.gim});
/* citazioni celebri (storiche e proverbi, di pubblico dominio) usate con ironia; «...» viene evidenziato nel dialogo */
const QUOTES={
 '4-1':{pre:[['brace','Come disse Cesare: «Veni, vidi, vici.»'],['aurea','Siamo appena arrivati, Brace. Per ora hai fatto solo il «veni».']]},
 '4-4':{pre:[['nerea','Giovenale lo aveva capito: «Panem et circenses.»'],['brace','Il pane lo prendo io. Il circo, a quanto pare, siamo noi.']]},
 '4-6':{pre:[['eco','Il pubblico vi saluta come si usava qui: «Ave, Caesar, morituri te salutant.»'],['brace','Io non sono Cesare. E non ho nessuna intenzione di morire.']],post:[['silvana','«Alea iacta est.»'],['lumen','Il dado è tratto, sì. E rotola verso l\'Egitto.']]},
 '5-1':{pre:[['lumen','Erodoto scriveva che «l\'Egitto è dono del Nilo».'],['aurea','Bel dono. Peccato che sia pieno di sciacalli.']]},
 '6-2':{pre:[['brace','Ho sentito un filosofo. Diceva: «So di non sapere.»'],['nerea','Lui lo diceva per umiltà, Brace. Tu lo dici per onestà.']]},
 '6-3':{pre:[['lumen','Sul frontone c\'è inciso: «Conosci te stesso.»'],['brace','Mi conosco benissimo: sono quello che spacca il serpente.']]},
 '6-4':{pre:[['silvana','Archimede diceva: «Datemi un punto d\'appoggio e solleverò il mondo.»'],['aurea','Archimede non aveva mai visto il bastone di quel ciclope.']]},
 '7-2':{post:[['brace','Un vecchio proverbio dice: «Cadi sette volte, rialzati otto.»'],['aurea','Bene. Sei a sei cadute, te ne restano due.']]},
 '8-2':{post:[['nerea','Qui dicono: «Il chiodo che sporge viene preso a martellate.»'],['silvana','Brace sporge da tre bancarelle. Prepariamo i cerotti.']]},
 '9-1':{pre:[['lumen','La Convenzione francese lo scrisse già nel 1793: «una grande responsabilità è la conseguenza inseparabile di un grande potere».'],['aurea','E di un grande potere rubato, invece, cosa dicevano?']]},
 '10-5':{pre:[['eco','MATRIARCA ripete una sola frase, all\'infinito: «Cogito, ergo sum.»'],['brace','Lei pensa, dunque esiste. Io colpisco, dunque smette.']]},
 '11-1':{pre:[['silvana','La stazione è ferma e il pianeta gira lo stesso. «Eppur si muove.»'],['nerea','Galileo avrebbe adorato questo posto. Tranne i robot assassini.']]}};
/*Q*/Object.entries(QUOTES).forEach(([id,q])=>{const st=STORY[id]=STORY[id]||{};if(q.pre)st.pre=[...(st.pre||[]),...q.pre];if(q.post)st.post=[...(st.post||[]),...q.post]});
/* ---- 7 tappe per capitolo: una tappa nuova prima del boss (il boss diventa la 7) ---- */
const ST7={1:['Radici Sussurranti','Le radici del Treant spuntano dal terreno e afferrano le caviglie. Silvana giura che bisbigliano il suo nome.'],
 2:['Gola di Lava','Un canyon stretto dove la lava scorre come un fiume. In fondo si sente russare qualcosa di enorme.'],
 3:['Ponte di Nuvole','Un ponte fatto di nuvole compatte. Regge, finché nessuno ci pensa troppo.'],
 4:['Porta dei Gladiatori','L\'ultimo corridoio prima dell\'arena. I gladiatori si scaldano e il pubblico rumoreggia sopra le teste.'],
 5:['Galleria dei Geroglifici','Pareti coperte di scritte che raccontano la Sfinge. Alcune si muovono mentre le leggi.'],
 6:['Sala degli Specchi','Nel cuore del labirinto, una stanza di specchi. Ogni riflesso combatte per conto suo.'],
 7:['Giardino di Pietra','Ghiaia rastrellata, ciliegi immobili e dodici guardie del Signore senza volto.'],
 8:['Ponte delle Lanterne','Mille lanterne sull\'acqua guidano al cancello. Gli oni le stanno spegnendo una a una.'],
 9:['Ascensore del Museo','Sale lentissimo, la musica d\'attesa è insopportabile e dentro ci sono tre scagnozzi.'],
 10:['Firewall','L\'ultima barriera di dati prima dell\'attico. Ogni muro ha il suo guardiano.'],
 11:['Camera Stagna','Porte a tenuta che si chiudono alle spalle. L\'aria sa di ozono e di cattive intenzioni.']};
Object.keys(ST7).map(Number).forEach(c=>{const bi=STAGES.findIndex(s=>s.ch===c&&s.boss);if(bi<1)return;const b=STAGES[bi],p=STAGES[bi-1],oid=b.id,nid=c+'-7',mid=c+'-6';
 const mx=(p.at[0]+b.at[0])/2,my=(p.at[1]+b.at[1])/2,oth=STAGES.filter(s=>s.ch===c).map(s=>s.at);let at=[mx,my],bs=-1e9;
 for(let x=12;x<=88;x+=2)for(let y=10;y<=90;y+=2){const md=Math.min(...oth.map(o=>Math.hypot(o[0]-x,(o[1]-y)*1.3))),dm=Math.hypot(x-mx,(y-my)*1.3),sc=Math.min(md,24)-dm*.55;if(sc>bs){bs=sc;at=[x,y]}}
 const ns={...p,id:mid,n:ST7[c][0],d:ST7[c][1],at,boss:0,waves:p.waves.map(w=>w.map(f=>({...f,hp:Math.round(f.hp*1.12),atk:Math.round(f.atk*1.06)})))};
 b.id=nid;if(STORY[oid]){STORY[nid]=STORY[oid];delete STORY[oid]}STAGES.splice(bi,0,ns)});


/* Gnocco: l'aiutante goffo del Collezionista. Una gag diversa per capitolo, mai la stessa. */
const GNOCCO={
 '3-5':{pre:[['gnocco','Capo! Le ho portato il barattolo per la Pietra. Quello senza crepe era finito.'],['coll','Gnocco. Torna al palazzo. E non toccare niente.'],['gnocco','Neanche la porta?']]},
 '3-6':{post:[['gnocco','Capo, ho già fatto le valigie! Teche, etichette, il mantello di riserva...'],['coll2','E le Pietre?'],['gnocco','...C\'era una lista?']]},
 '4-3':{pre:[['gnocco','Ho comprato una corona d\'alloro al mercato! Così non serve rubarla all\'imperatore.'],['eco','Quella è un\'insalata, Gnocco.'],['gnocco','Ecco perché costava così poco.']]},
 '5-3':{pre:[['gnocco','Capo, ho aperto tutte le tombe come mi aveva detto!'],['eco','Ti avevo detto di aprirne una. Quella con lo scarabeo.'],['gnocco','Allora le mummie arrabbiate là fuori sono... colpa mia.']]},
 '6-5':{pre:[['gnocco','Ho legato un filo all\'ingresso, così non ci perdiamo nel labirinto!'],['eco','Quel filo è il gomitolo d\'oro che dovevamo rubare.'],['gnocco','Quindi è una missione compiuta a metà?']]},
 '7-4':{pre:[['gnocco','Il signore della guerra mi ha nominato assaggiatore ufficiale. Che onore!'],['eco','Lo fa perché nessuno si fida della cucina del castello.'],['gnocco','Ah. Per questo era così gentile.']]},
 '8-4':{pre:[['gnocco','Ho staccato un talismano dalla porta del santuario. C\'era scritto qualcosa.'],['eco','Cosa?'],['gnocco','Non lo so leggere. Però ho capito la figura: c\'era disegnato un oni. Grande. Proprio come quello dietro di te.']]},
 '9-5':{pre:[['gnocco','Il Curatore mi ha messo in una teca! Ha detto che sono un pezzo unico.'],['eco','Ha detto «pezzo». L\'«unico» l\'hai aggiunto tu.']]},
 '10-3':{pre:[['gnocco','Ho provato a spegnere e riaccendere MATRIARCA.'],['eco','E allora?'],['gnocco','Ora si è accesa anche la città. Tutta. E ce l\'ha con noi.']]},
 '11-6':{post:[['gnocco','Capo, la navetta per il prossimo mondo è pronta! Credo di aver lasciato il pilota automatico su «spazio profondo».'],['eco','Gnocco.'],['gnocco','Lo so, lo so. «Non toccare niente.»']]}};
Object.entries(GNOCCO).forEach(([id,q])=>{const st=STORY[id]=STORY[id]||{};if(q.pre)st.pre=[...(st.pre||[]),...q.pre];if(q.post)st.post=[...(st.post||[]),...q.post]});

/* reclute: comparsa nella storia (meet), ingresso in squadra (join, se le stelle bastano) o rinvio (wait) */
const RSTORY={
 bramante:{meet:['1-3',[['bramante','Alt! Questo ponte è sotto la protezione di Sir Bramante della Valle, cavaliere senza macchia e quasi senza ruggine!'],['brace','Proteggi il ponte da un orco?'],['bramante','Lo proteggevo. Poi l\'orco mi ha appeso a quel ramo. Una mano, gentili signore?']]],
  join:[['bramante','Avete liberato il Treant come avrei fatto io, se solo non fossi rimasto incastrato nell\'armatura.'],['nerea','Cioè per tre giorni.'],['bramante','Quattro. Ma un cavaliere non conta i giorni: conta le imprese! Accetterete la mia spada?'],['aurea','È piegata.'],['bramante','È piegata verso la vittoria.']],
  wait:[['bramante','Un cavaliere segue solo i veri campioni. Tornate con più stelle sul vostro stendardo e la mia lancia sarà vostra!']]},
 cesare:{meet:['4-3',[['cesare','Fermi! Chi osa camminare nel Foro senza aver salutato Cesare?'],['brace','Tu chi sei?'],['cesare','Cesare chiede chi è lei. Cesare è stupito. Il Centurione d\'Ombra ha rubato a Cesare la corona e il buonumore. Riportatemi almeno la corona.']]],
  join:[['cesare','La corona torna sulla testa di Cesare. Cesare è soddisfatto. Cesare scriverà di voi... in una nota a piè di pagina.'],['silvana','Generoso.'],['cesare','Cesare viene con voi. Ogni impresa ha bisogno di un generale, e ogni generale di qualcuno che lo racconti.'],['aurea','Quindi siamo noi a raccontarlo?'],['cesare','Voi combattete. Cesare racconta.']],
  wait:[['cesare','Cesare apprezza il vostro valore, ma non abbastanza. Più gloria, più stelle, e Cesare marcerà con voi.']]},
 cleopatra:{meet:['5-3',[['cleopatra','Che rumore. Chi ha svegliato le mummie del mio bisnonno?'],['gnocco','...Io no.'],['cleopatra','Tu, piccolo uomo, mi devi una tomba in ordine. E voi, eroine, mi dovete una Sfinge addormentata.']]],
  join:[['cleopatra','La Sfinge dorme e lo scarabeo è salvo. Mi avete servita bene.'],['aurea','Servita?'],['cleopatra','Ho detto «aiutata». Era quello che intendevo. Verrò con voi: voglio vedere che faccia fa il Collezionista quando una regina gli porta via la vetrina.'],['nerea','Il Nilo dice sempre di sì, a lei?'],['cleopatra','Il Nilo, Roma, l\'Egitto. Tutti dicono di sì.']],
  wait:[['cleopatra','Siete carine, ma una regina sceglie solo il meglio. Tornate con più stelle.']]},
 elena:{meet:['6-3',[['elena','Non guardatemi così. Tutti mi guardano così, ed ecco come finisce: una guerra.'],['brace','Io guardavo il serpente dietro di te.'],['elena','...Oh. Allora mi state simpatiche.']]],
  join:[['elena','Il Minotauro voleva solo compagnia. Gli uomini e le bestie vogliono sempre qualcosa da me.'],['silvana','E tu cosa vuoi?'],['elena','Per la prima volta? Scegliere. Scelgo voi.'],['aurea','E il pugnale?'],['elena','Viene sempre con me. È il mio accompagnatore più fedele.']],
  wait:[['elena','Ho già avuto troppi pretendenti. Mostratemi più stelle, e forse vi sceglierò.']]},
 tomoe:{meet:['7-3',[['tomoe','Ferme.'],['nerea','Chi...'],['tomoe','Ferme. Il tengu sopra di voi aveva l\'arco teso. Ora non più.'],['brace','Bel colpo!'],['tomoe','Era l\'unico possibile.']]],
  join:[['tomoe','Il Signore senza volto era vuoto. Una maschera e un\'eco.'],['silvana','Combatti con noi?'],['tomoe','Seguo chi colpisce dritto. Voi colpite dritto.'],['brace','Lo prendo come un complimento.'],['tomoe','Era un complimento. Non abituatevi.']],
  wait:[['tomoe','Non ancora. Allenate la mira. Più stelle.']]},
 kaori:{meet:['8-3',[['kaori','Ehi! Siete le nuove studentesse trasferite? Anch\'io! Cioè, sono qui da tre anni, ma mi sento nuova ogni giorno!'],['aurea','Quanta energia.'],['kaori','Ho mangiato dodici polpette di riso! Andiamo a sigillare qualche spirito!']]],
  join:[['kaori','Il Re degli Oni è sigillato! Ho urlato il nome di tutte le mie mosse, l\'avete sentito?'],['nerea','Tutta la città l\'ha sentito.'],['kaori','Vengo con voi! Il mio sogno è diventare la più forte di tutti i mondi! E assaggiare il cibo di ognuno!'],['brace','Finalmente qualcuno che mi capisce.']],
  wait:[['kaori','Vi alleno io! Ma prima dimostratemi che non mollate: più stelle, e diventiamo una squadra!']]},
 rancore:{meet:['9-3',[['rancore','Questa città la proteggevo io. Prima che quel Curatore mi rubasse i gadget.'],['aurea','E il potere di guarire?'],['rancore','Quello non si ruba. Ci ha provato. Tre volte.']]],
  join:[['rancore','I poteri sono tornati ai loro proprietari. Il mio rancore, invece, non se n\'è mai andato.'],['silvana','Vieni con noi?'],['rancore','Io lavoro da solo.'],['aurea','Quindi no?'],['rancore','...Ho già fatto lo zaino. Non ditelo a nessuno.']],
  wait:[['rancore','Non mi fido di nessuno. Di voi, un po\' meno di nessuno. Tornate con più stelle.']]},
 vipra:{meet:['10-3',[['vipra','Ciao, bambole. Vi ho viste entrare nel server dalle telecamere. Belle mosse, firewall pessimo.'],['nerea','Chi sei?'],['vipra','Quella che vi ha aperto la porta. Mi dovete un favore. Anzi, due.']]],
  join:[['vipra','MATRIARCA è spenta e io sono disoccupata. Mi annoio in fretta.'],['aurea','Ti offro un lavoro: rubiamo una collezione intera.'],['vipra','Una ladra che ragiona. Mi piaci.'],['nerea','Non flirtare con la squadra.'],['vipra','Non prometto niente, tesoro.']],
  wait:[['vipra','Non lavoro con dilettanti. Fatemi vedere più stelle e vi apro tutte le porte.']]},
 ix9:{meet:['11-3',[['ix9','Unità IX-9. Missione: proteggere il reattore. Stato: missione fallita al 63%.'],['brace','Ti aiutiamo noi.'],['ix9','Analisi: offerta accettata. Nota: Brace ha un tasso di collisioni sopra la media.']]],
  join:[['ix9','Reattore ripristinato. Missione completata. Nuova missione: nessuna.'],['nerea','Vieni con noi. Te ne diamo una.'],['ix9','Elaboro... Missione accettata: «accompagnare la squadra». Sottomissione: «capire le battute di Brace».'],['brace','Le mie battute sono facilissime!'],['ix9','Errore. Riprovo più tardi.']],
  wait:[['ix9','Calcolo compatibilità: insufficiente. Raccogliete più stelle e ricalcolerò.']]}};
Object.assign(SPK,Object.fromEntries(HEROES.filter(h=>!h.start).map(h=>[h.id,{n:h.name,img:'dlg_'+h.id,cut:1,side:'r'}])));
Object.entries(RSTORY).forEach(([id,r])=>{const st=STORY[r.meet[0]]=STORY[r.meet[0]]||{};st.pre=[...(st.pre||[]),...r.meet[1]]});
const joinStage=h=>h.join||h.ch+'-7',chStars=ch=>[1,2,3,4,5,6].reduce((a,i)=>a+(S.stars[ch+'-'+i]||0),0);




/* salvataggio */
const KEY='valle-lucciole-v1';
let S;
/* vecchi salvataggi: il boss era la tappa 6, ora è la 7 */
/* zaini dei vecchi salvataggi: ogni oggetto diventa il pezzo dei nuovi set più simile (stesso slot e classe, valore più vicino) */
function migItems(){if(S.it2)return;const pos=it=>['blade','staff','orb','bow','dagger','star','mace','book'].includes(it.k)?Math.max(1,it.cls)-1:GSET_SLOTS.indexOf(it.k);
 (S.inv||[]).forEach(x=>{if(ITEM[x.id])return;const o=OLD_ITEMS.find(q=>q.id===x.id);if(!o){x.id=ITEMS[0].id;return}const p=pos(o),v=Math.max(1,o.atk||o.hp/12);
  let best=null,bd=1e9;ITEMS.forEach(n=>{if(GSET_SLOTS.indexOf(n.k)!==p&&!(p<4&&n.cls===p+1))return;const d=Math.abs(Math.log(Math.max(1,n.k==='gloves'?n.hp/12:n.atk||n.hp/12)/v));if(d<bd){bd=d;best=n}});x.id=(best||ITEMS[0]).id});S.it2=1;save()}
function mig7(){if(S.st7)return;S.st7=1;for(let c=1;c<=11;c++){const o=c+'-6',n=c+'-7';if(S.stars[o]!=null){S.stars[n]=S.stars[o];delete S.stars[o]}['p','o'].forEach(x=>{if(S.seen[o+x]){S.seen[n+x]=1;delete S.seen[o+x]}});if(S.bm&&S.bm[o]){S.bm[n]=S.bm[o];delete S.bm[o]}}save()}
function fresh(){return{v:1,gold:1500,uid:3,heroes:{},inv:[{u:1,id:1100},{u:2,id:1102}],stars:{},it2:1}}
function migrate(){HEROES.forEach(h=>{const st=S.heroes[h.id]=S.heroes[h.id]||{lv:1,exp:0,eq:[null,null]};if(h.start)st.own=1;if(st.dup==null)st.dup=0;if(st.ev==null)st.ev=0});
 if(!Array.isArray(S.team)||S.team.length!==4||S.team.some(id=>!HERO[id]||!owned(HERO[id])))S.team=['aurea','nerea','brace','silvana']}
function load(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(_){S=null}if(!S||S.v!==1)S=fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}}
load();if(!S.seen)S.seen={};migrate();mig7();migItems();
const clsM=(it,h)=>!it.cls||it.cls===h.cls?1:.5;
const equippedBy=u=>HEROES.find(h=>S.heroes[h.id]&&S.heroes[h.id].eq.includes(u))||null;
const invItem=u=>{const x=S.inv.find(i=>i.u===u);if(!x)return null;const b=ITEM[x.id],m=ISTAR[x.s||0];return{...b,atk:Math.round(b.atk*m),hp:Math.round(b.hp*m),s:x.s||0,u}};
function stats(h){const st=S.heroes[h.id],c=CURVES[hkey(h)],m=EVM[hev(h)]*VER[hver(h)].b;let atk=Math.round(c.atk[st.lv-1]*m),hp=Math.round(c.hp[st.lv-1]*m),ea=0,eh=0;
 st.eq.forEach(u=>{const it=u&&invItem(u);if(!it)return;const m=clsM(it,h);ea+=Math.round(it.atk*m);eh+=Math.round(it.hp*m)});
 return{atk:atk+ea,hp:hp+eh,ea,eh,g:gearStats(h)}}
function gainExp(h,x){const st=S.heroes[h.id],c=CURVES[hkey(h)];let up=0;st.exp+=x;while(st.lv<30&&st.exp>=c.exp[st.lv-1]){st.exp-=c.exp[st.lv-1];st.lv++;up++}if(st.lv>=30)st.exp=0;return up}
const appEl=()=>document.querySelector('.app')||document.scrollingElement;const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}
function setGold(){$('goldv').textContent=S.gold.toLocaleString('it-IT');if($('diav'))$('diav').textContent=(S.dia==null?100:S.dia).toLocaleString('it-IT')}
/* navigazione */
function show(v){if(v!=='battle')$('over').classList.remove('on');document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));$('nav').classList.toggle('hide',v==='battle'||v==='home');document.querySelector('.app').classList.toggle('nonav',v==='battle'||v==='home');document.body.classList.toggle('inbattle',v==='battle');document.body.classList.toggle('full',v==='home'||v==='lobby');if(v==='home')$('ttl').textContent='';if(v==='lobby'){$('ttl').textContent='Legami di Pietra';renderLobby()}if(v==='summon'){$('ttl').textContent='Buste';renderBuste()}
 if(v==='map'){pickCurrent();renderMap();closeSheet()}if(v==='team')renderTeam();if(v==='squad'){$('ttl').textContent='Squadra';renderSquad()}if(v==='shop')renderShop();setGold();appEl().scrollTop=0}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.v));
/* mappa */
const unlocked=i=>i===0||(STAGES[i].world?STAGES[i].wi===0:false)||(S.stars[STAGES[i-1].id]||0)>0;
let selStage=0,selCh=1;
function renderMap(){
 const chs=Object.keys(CHAPTERS).map(Number),open=c=>unlocked(STAGES.findIndex(s=>s.ch===c));
 {const i=chs.indexOf(selCh),pv=chs[i-1],nx=chs[i+1],nxo=nx!==undefined&&open(nx),lastOpen=chs.filter(open).length;
  $('maptabs').innerHTML=`<button type="button" class="chn" data-c="${pv}"${pv===undefined?' disabled':''} aria-label="Capitolo precedente">‹</button><span class="chl"><b>Capitolo ${selCh}</b><small>${lastOpen} su ${chs.length} aperti</small></span><button type="button" class="chn" data-c="${nx}"${nxo?'':' disabled'} aria-label="Capitolo successivo">${nx!==undefined&&!nxo?'🔒':'›'}</button>`}
 $('maptabs').querySelectorAll('button:not([disabled])').forEach(b=>b.onclick=()=>{selCh=+b.dataset.c;const f=STAGES.findIndex((s,i)=>s.ch===selCh&&unlocked(i)&&!S.stars[s.id]);selStage=f>=0?f:STAGES.findIndex(s=>s.ch===selCh);renderMap()});
 if(selCh==='P')selCh=1;
 $('ttl').textContent=CHAPTERS[selCh].n;
 $('map').innerHTML='<div class="mapin" id="mapin" style="background-image:url(img/'+(CHAPTERS[selCh].map||'bg_map')+'.jpg)">'+STAGES.map((s,i)=>{if(s.ch!==selCh)return'';const st=S.stars[s.id]||0,lk=!unlocked(i),nx=!lk&&!st;return`<button type="button" class="node${s.boss?' boss':''}${lk?' lock':''}${nx?' next':''}${i===selStage?' sel':''}" style="left:${s.at[0]}%;top:${s.at[1]}%" data-i="${i}" aria-label="Livello ${s.id} ${esc(s.n)}${lk?' bloccato':''}">${s.boss?'♛':s.id}<span class="nstars">${st?'★'.repeat(st)+'☆'.repeat(3-st):''}</span></button>`}).join('')+'</div>';
 $('map').querySelectorAll('.node').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!unlocked(i)){toast('Completa prima il livello precedente');return}selStage=i;renderMap();openSheet()});
 renderSheet();requestAnimationFrame(()=>{const m=$('map'),n=m.querySelector('.node.sel')||m.querySelector('.node.next');if(n)m.scrollLeft=n.offsetLeft-m.clientWidth/2})}
function openSheet(){$('sheet').classList.add('open');$('sheetBg').classList.add('open')}
function closeSheet(){$('sheet').classList.remove('open');$('sheetBg').classList.remove('open')}
function renderPortals(){const open=chDone(3);$('ttl').textContent='Portali';const ids=Object.keys(WCH);
 const wst=k=>STAGES.filter(s=>s.ch===k).reduce((a,s)=>a+(S.stars[s.id]||0),0);
 $('map').innerHTML=`<div class="portals">${ids.map(k=>{const w=WCH[k],n=wst(k);return`<button type="button" class="portal" data-w="${k}" style="--g:${w.g}"><span class="lock">${n?'★ '+n+'/9':'Nuovo'}</span><small>${esc(w.t)}</small><b>${esc(w.n)}</b></button>`}).join('')}</div>`;
 const info=k=>{const w=WCH[k],list=STAGES.map((s,i)=>[s,i]).filter(([s])=>s.ch===k);
  $('sheet').innerHTML=`<div class="note">${esc(w.t)} · ${esc(w.gn)}</div><h2>${esc(w.n)}</h2><p>${esc(w.d)}</p><p class="note">${esc(w.gn)}: ${GIM[w.gim].d}. </p>
  <div class="eps">${list.map(([s,i])=>{const st=S.stars[s.id]||0,ok=unlocked(i);return`<button type="button" class="btn ep${ok?'':' off'}" data-i="${i}" ${ok?'':'disabled'}>${s.wi+1}. ${esc(s.n.split(' · ')[0])} <span>${ok?'★'.repeat(st)+'☆'.repeat(3-st):'bloccato'}</span></button>`}).join('')}</div>`;
  $('sheet').querySelectorAll('.ep').forEach(b=>b.onclick=()=>startStage(+b.dataset.i))};
 $('map').querySelectorAll('.portal').forEach(b=>b.onclick=()=>info(b.dataset.w));
 $('sheet').innerHTML=`<h2>Oltre i portali</h2><p>${open?'Il Collezionista è fuggito portando con sé l\'eco delle Pietre. Otto varchi conducono ai mondi dove ha lasciato le sue tracce.':'Nella storia i portali si aprono alla fine del capitolo 3, ma gli episodi si possono già giocare.'}</p><p class="note">Tocca un portale: ogni mondo è un episodio di 3 livelli con una sua meccanica sulla board. ${NEXT_ERAS}</p>`}
function pickCurrent(){const f=STAGES.findIndex((s,i)=>!s.world&&unlocked(i)&&!S.stars[s.id]);selStage=f<0?STAGES.length-1:f;selCh=STAGES[selStage].ch}
const tintCSS=f=>f&&f.hue!=null?` style="filter:hue-rotate(${f.hue}deg) saturate(${f.sat||1})"`:'';
function renderSheet(){const s=STAGES[selStage],foes={};s.waves.flat().forEach(f=>{foes[f.k]=f});const F=EN[s.foe];
 $('sheet').innerHTML=`<button type="button" class="x" id="sheetX" aria-label="Chiudi">✕</button><div class="head">${F.ill?`<img src="img/ill_${F.ill}.jpg" alt="${esc(F.n)}"${tintCSS(F)}>`:`<img class="spr" src="img/spr_${F.img}.webp" alt="${esc(F.n)}">`}<div><div class="note">${esc(chInfo(s.ch).n)}</div><h2>${s.id} · ${esc(s.n)}</h2><p>${esc(s.d)}</p></div></div><div class="chips">${Object.values(foes).map(f=>`<span class="chip">${esc(EN[f.k].n)}${f.weak?` · debole a ${EL[f.weak].n}`:''}</span>`).join('')}<span class="chip">${s.waves.length} ondate</span><span class="chip">+${s.gold} oro · +${s.exp} EXP</span><span class="chip">${typeof enCost==='function'&&enCost(selStage)?'⚡ '+enCost(selStage)+' energia':'⚡ gratis'}</span></div>${(()=>{const got=S.stars[s.id]||0;return`<ul class="sobj"><li>★ Vinci il livello</li><li>★ Vinci entro ${s.par} mosse</li>${s.obj?`<li>★ ${esc(objText(s))}</li>`:''}</ul>`})()}<div class="acts">${STORY[s.id]&&(S.seen[s.id+'p']||S.seen[s.id+'o'])?'<button class="btn2 story" id="story" type="button" aria-label="Rivedi la storia">📜</button>':''}<button class="btn" id="go" type="button">Combatti</button></div>`;
 $('sheetX').onclick=closeSheet;$('go').onclick=()=>{closeSheet();startStage(selStage)};if($('story'))$('story').onclick=()=>{const st=STORY[s.id];playDialog([...(S.seen[s.id+'p']?st.pre:[]),...(S.seen[s.id+'o']?st.post:[])])}}
/* squadra */
function cardHTML(h){const st=S.heroes[h.id],c=EL[h.el];return`<div class="card r${hr(h)}${evCls(hev(h))}${VER[hver(h)].fx?' v-'+VER[hver(h)].fx:''}" tabindex="0"><div class="frame"></div><div class="art">${h.card?`<img alt="Illustrazione di ${h.name}" src="${A[h.card]}">`:`<div class="soon">Illustrazione in arrivo</div>`}</div><div class="holo"></div><div class="plate"><b>${h.name}</b><div class="stars"><span class="rk rk${hr(h)}">${RNAME[hr(h)]}</span>${evBadge(h)}</div></div><svg class="el" viewBox="0 0 34 34"><polygon points="17,1 31,9 31,25 17,33 3,25 3,9" fill="${c.c}" stroke="#fff" stroke-width="2"/><polygon points="17,8 25,13 25,21 17,26 9,21 9,13" fill="${c.l}" opacity=".7"/></svg></div>`}
/* album delle figurine: categorie per elemento, scheda grande, immagine a schermo intero */
const ALBUM_SLOTS={fire:8,water:6,earth:7,light:6};
/* vocabolario unico delle carte personaggio:
   Livello (1-30, esperienza) · Rarità (fissa: Bronzo…Platino) · Evoluzione (1-7, si fondono copie: unica progressione della carta)
   · Versione (Illustrazione, Immersiva, Corona, Variante 1: collezione, simboli ★ ♛ ✦) · Potenza = il risultato di tutto */
const evBadge=h=>`<span class="evb" style="--gc:${typeof GRADEC!=='undefined'?GRADEC[Math.min(6,hev(h))]:'#fff'}">E${hev(h)+1}</span>`;
function potenza(h){const s=stats(h);return Math.round(s.atk*5+s.hp/8)}
function potLine(h){const p=[];if(hev(h))p.push(`${EVN[hev(h)]} +${Math.round((EVM[hev(h)]-1)*100)}%`);if(VER[hver(h)].b>1)p.push(`${VER[hver(h)].n} +${Math.round((VER[hver(h)].b-1)*100)}%`);return`<div class="potb"><span>Potenza</span><b>${potenza(h).toLocaleString('it-IT')}</b><small>Liv. ${S.heroes[h.id].lv} · Rarità ${RNAME[hr(h)]}${p.length?' · '+p.join(' · '):''}</small></div>`}
function heroArt(h){return h.card?A[h.card]:A[h.chibi]}
function renderTeam(){if(albCat!=='hero'&&albCat!=='guest'){$('team').innerHTML=renderAlbumTabs()+renderAlbumCards(albCat);bindAlb();return}$('team').innerHTML=renderAlbumTabs()+`<p class="note">Tocca una carta per vederla ed evolverla fondendo le copie. Il numero nell'angolo indica quante copie possiedi.</p>`+ELS.filter(el=>albCat!=='guest'||HEROES.some(h=>h.guest&&h.el===el)).map(el=>{const hs=HEROES.filter(h=>h.el===el&&!!h.guest===(albCat==='guest')),own=hs.filter(owned).length;
  return`<div class="alb"><h3 style="--c:${EL[el].c}"><i></i>${EL[el].n}<span>${own} / ${hs.length}</span></h3><div class="albgrid">${hs.map(h=>{const st=S.heroes[h.id];return owned(h)?`<button type="button" class="fig r${hr(h)}${evCls(hev(h))}${canEvolve(h)?' canev':''}" data-h="${h.id}" aria-label="${h.name}"><span class="fimg" style="background-image:url(${heroArt(h)})"></span><span class="ccount" aria-label="copie possedute">×${ensureC().cards[hver(h)+':'+h.id]||0}</span>${canEvolve(h)?'<span class="evready">Evolvi!</span>':''}<b>${h.name}</b><small>Liv. ${st.lv} · Evo ${hev(h)+1}</small></button>`:`<div class="fig empty"><span class="fimg lockimg" style="background-image:url(${A[h.chibi]})"></span><b>Da reclutare</b><small>${h.guest?'Sfida in Battaglia':'Cap. '+h.ch+' · '+h.need+'★'}</small></div>`}).join('')}</div></div>`}).join('');
 $('team').querySelectorAll('.fig[data-h]').forEach(b=>b.onclick=()=>openHeroCard(b.dataset.h));bindAlb()}
function bindAlb(){$('team').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{albCat=b.dataset.a;renderTeam()});$('team').querySelectorAll('.cfig[data-c],.icell[data-c]').forEach(b=>b.onclick=()=>openCard(b.dataset.c))}
/* ===== SQUADRA: formazione, livello, evoluzione, equipaggiamento (tutto in una pagina, senza finestre sovrapposte) ===== */
let sqHero='brace',sqSlot=null;
/* riepilogo della squadra: attacco e vita totali, attacco per colore, abilità e bonus attivi */
function teamSummary(){const us=S.team.map(id=>{const h=HERO[id];return{h,s:stats(h)}}),nC=us.filter(u=>u.h.ps&&u.h.ps.id==='atkbuf').length,nD=us.filter(u=>u.h.ps&&u.h.ps.id==='def').length,ab=1+.1*nC;
 const atk=Math.round(us.reduce((a,u)=>a+u.s.atk,0)*ab),hp=us.reduce((a,u)=>a+u.s.hp,0),byEl=ELS.map(el=>[el,Math.round(us.filter(u=>u.h.el===el).reduce((a,u)=>a+u.s.atk,0)*ab)]),mx=Math.max(1,...byEl.map(x=>x[1])),half=Math.round(atk/4*.5);
 const bon=[];if(nC)bon.push(`ATK di tutta la squadra +${10*nC}% (Giulio Cesare)`);if(nD)bon.push(`Danni subiti −${Math.round((1-Math.pow(.9,nD))*100)}% (Sir Bramante)`);
 us.forEach(u=>{if(u.h.ps&&!['atkbuf','def'].includes(u.h.ps.id))bon.push(u.h.ps.d.replace(/^Passiva[^:]*: /,'')+` (${u.h.name})`);if(hev(u.h))bon.push(`${u.h.name}: ${EVN[hev(u.h)]}, +${Math.round((EVM[hev(u.h)]-1)*100)}% statistiche`);if(VER[hver(u.h)].b>1)bon.push(`${u.h.name}: versione ${VER[hver(u.h)].n}, +${Math.round((VER[hver(u.h)].b-1)*100)}%`)});bon.push(...gearTeamLines());
 return`<div class="tsum"><h3 class="sub">Riepilogo squadra</h3><div class="tsum-top"><div><span>Attacco totale</span><b>${atk.toLocaleString('it-IT')}</b></div><div><span>Vita totale</span><b>${hp.toLocaleString('it-IT')}</b></div></div>
 <div class="tsum-el">${byEl.map(([el,v])=>`<div class="tel" style="--c:${EL[el].c}"><span>${EL[el].n}</span><i><em style="width:${v?Math.max(4,v/mx*100):0}%"></em></i><b>${v?v.toLocaleString('it-IT'):'0 · nessuno'}</b></div>`).join('')}</div>
 <div class="tsum-sk"><b>Abilità attive</b>${us.map((u,i)=>`<div class="tsk" style="--c:${EL[u.h.el].c}"><span class="n">${i+1}</span><span><b>${esc(u.h.name)} · ${esc(u.h.sk.n)}</b><small>${esc(u.h.sk.d)} Ricarica ${u.h.sk.cd} turni.</small></span></div>`).join('')}</div>
 <div class="tsum-bn"><b>Poteri e bonus</b>${bon.length?`<ul>${bon.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="note">Nessun bonus passivo: recluta personaggi con abilità passive o evolvi le carte.</p>'}</div></div>`}
/* inventario raggruppato: esemplari uguali e liberi in una riga con il numero di copie */
function invGroups(){const out=[],seen={};S.inv.forEach(x=>{const it=invItem(x.u),by=equippedBy(x.u);if(by){out.push({...it,cnt:1});return}const key=x.id+'.'+(x.s||0);if(seen[key]){seen[key].cnt++;return}seen[key]={...it,cnt:1};out.push(seen[key])});return out}
const itemArt=it=>ITEM_ART.has(it.id)?`<img class="iart" src="img/item_${it.id}.jpg" alt="">`:icon(it.k);
$('play').onclick=()=>show('lobby');
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
/* dialoghi */
const OWL='<svg viewBox="0 0 80 80"><ellipse cx="40" cy="48" rx="24" ry="26" fill="#8a6a4a"/><ellipse cx="40" cy="54" rx="15" ry="17" fill="#e8d3a0"/><path d="M18 30l6-14 10 10M62 30l-6-14-10 10" fill="#8a6a4a"/><circle cx="30" cy="36" r="10" fill="#fff"/><circle cx="50" cy="36" r="10" fill="#fff"/><circle cx="30" cy="37" r="5" fill="#1a1030"/><circle cx="50" cy="37" r="5" fill="#1a1030"/><path d="M24 27h12M44 27h12" stroke="#4a3a2a" stroke-width="3"/><path d="M37 44l3 6 3-6z" fill="#e8a03a"/><path d="M28 60q-4 6 0 10M52 60q4 6 0 10" stroke="#6a4a2a" stroke-width="2" fill="none"/><circle cx="54" cy="37" r="11" fill="none" stroke="#e8b85a" stroke-width="2"/></svg>';
const HOOD='<svg viewBox="0 0 80 80"><path d="M40 6C22 6 12 24 12 44v30h56V44C68 24 58 6 40 6z" fill="#2a1a3a"/><path d="M40 14c-11 0-18 12-18 26 0 10 6 16 18 16s18-6 18-16c0-14-7-26-18-26z" fill="#0a0612"/><ellipse cx="33" cy="38" rx="4" ry="2" fill="#c86bff"/><ellipse cx="47" cy="38" rx="4" ry="2" fill="#c86bff"/><path d="M26 66l14-8 14 8" stroke="#e8b85a" stroke-width="2" fill="none"/><circle cx="40" cy="62" r="4" fill="#7de3ff"/></svg>';
function portrait(k){const s=SPK[k];if(s.cut)return`<div class="pt cut" style="background-image:url(img/${s.img}.png?v=3)"></div>`;if(s.img)return`<div class="pt ill" style="background-image:url(img/${s.img}.jpg)"></div>`;if(s.hero)return`<div class="pt" style="background-image:url(${A[s.hero]})"></div>`;if(s.ill)return`<div class="pt ill" style="background-image:url(img/ill_${s.ill}.jpg)${s.hue!=null?`;filter:hue-rotate(${s.hue}deg) saturate(${s.sat})`:''}"></div>`;return`<div class="pt svg">${s.svg==='owl'?OWL:HOOD}</div>`}
function playDialog(lines){return new Promise(res=>{let i=0;const d=$('dlg');
 const step=()=>{if(i>=lines.length){d.classList.remove('on');d.innerHTML='';res();return}const[k,tx]=lines[i++],s=SPK[k];
  d.innerHTML=`<div class="box ${s.side}">${portrait(k)}<div class="tx"><b>${esc(s.n)}</b><p>${esc(tx).replace(/«([^»]+)»/g,'<q class="cit">$1</q>')}</p><span class="nx">${i<lines.length?'Tocca per continuare ▸':'Tocca per chiudere'}</span></div><button type="button" class="skip">Salta</button></div>`;
  d.querySelector('.skip').onclick=ev=>{ev.stopPropagation();i=lines.length;step()}};
 d.onclick=step;d.classList.add('on');step()})}
/* menu principale */
const NEWS=['Nove nuovi personaggi da reclutare, uno per mondo: completa il capitolo con abbastanza stelle','Nuova sezione Squadra: formazione, livello, evoluzione ed equipaggiamento','Evoluzione a copie: ogni grado cambia la cornice della carta','Oltre i portali: 8 nuovi capitoli, da Roma alla stazione orbitale','Nuovi gradi di evoluzione: Mitica e Leggendaria','Ogni capitolo nuovo ha una meccanica: gemme bloccate, gemme a tempo o barriere','Capitolo 3: le Isole del Cielo sono aperte','Le eroine al livello 30 possono evolvere nella Sala delle Rune','I blocchi Super nascono a 3 e 5 combo','Ogni nemico ha una debolezza: guarda l\'esagono colorato accanto alla sua barra','Nuovi oggetti in Bottega dopo ogni capitolo completato'];
/* barra delle novità: scorre via script (l'animazione CSS si ferma su alcuni iPhone) */
let newsAn=null,newsK='';function newsTick(){const sp=$('newsTxt');if(!sp)return;const box=sp.parentNode,lab=box.querySelector('b'),bw=box.clientWidth-(lab?lab.offsetWidth:0),sw=sp.scrollWidth,k=sp.textContent+'|'+bw;
 if(!bw||!sw)return;if(newsAn&&newsK===k&&newsAn.playState==='running')return;if(newsAn)newsAn.cancel();newsK=k;
 /* animazione sul compositor: niente calcoli a ogni fotogramma */
 newsAn=sp.animate([{transform:`translate3d(${bw}px,0,0)`},{transform:`translate3d(${-sw}px,0,0)`}],{duration:(bw+sw)/45*1000,iterations:Infinity})}
function renderLobby(){const MAIN=STAGES.filter(s=>!s.world),tot=MAIN.reduce((a,s)=>a+(S.stars[s.id]||0),0),lv=Math.round(S.team.reduce((a,id)=>a+S.heroes[id].lv,0)/4),stones=[1,2,3].filter(chDone).length;
 $('res').innerHTML=`<span><i>⚔</i>Liv. squadra ${lv}</span><span><i>★</i>${tot} / ${MAIN.length*3}</span><span><i>◆</i>Pietre ${stones} / 3</span>`;
 $('newsTxt').textContent=NEWS.join('   ·   ');newsTick();requestAnimationFrame(()=>{document.querySelector('.lob').style.setProperty('--st',($('topbar').offsetHeight+18)+'px')})}
$('oQuest').onclick=()=>show('map');
document.querySelectorAll('[data-soon]').forEach(b=>b.onclick=()=>toast('Prossimamente: nel gioco originale era una modalità online'));
document.querySelectorAll('[data-side=missions]').forEach(b=>b.onclick=()=>{const rows=Object.entries(CHAPTERS).map(([c,ch])=>{const ss=STAGES.filter(s=>s.ch==c&&!s.world),st=ss.reduce((a,s)=>a+(S.stars[s.id]||0),0);return`<li>${esc(ch.n)}<b>${st} / ${ss.length*3} ★</b></li>`}).join('');
 $('modalBox').innerHTML=`<h2>Missioni</h2><ul class="rew" style="max-width:none">${rows}<li>Personaggi reclutati<b>${HEROES.filter(owned).length} / ${HEROES.length}</b></li><li>Personaggi evoluti<b>${HEROES.filter(h=>hev(h)>0).length}</b></li><li>Oggetti posseduti<b>${S.inv.length}</b></li></ul><div class="row2"><button type="button" class="btn" id="cls">Chiudi</button></div>`;$('modal').classList.add('on');$('cls').onclick=closeModal});
document.querySelectorAll('[data-side=notice]').forEach(b=>b.onclick=()=>{$('modalBox').innerHTML=`<h2>Avvisi</h2><ul class="rew" style="max-width:none">${NEWS.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><div class="row2"><button type="button" class="btn" id="cls">Chiudi</button></div>`;$('modal').classList.add('on');$('cls').onclick=closeModal});
function closeModal(){$('modal').classList.remove('on','big','itemd')}
$('fs').onclick=()=>$('fs').classList.remove('on');$('sheetBg').onclick=closeSheet;
$('modal').onclick=ev=>{if(ev.target.id==='modal')closeModal()};
let shopTab='buy';
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{shopTab=b.dataset.t;document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderShop()});
function renderShop(){
 if(shopTab==='dia'){$('shop').innerHTML=renderDiaShop();bindDiaShop();return}
 if(shopTab==='buy')$('shop').innerHTML=shopList().map(id=>{const it=ITEM[id];return`<div class="item"><div class="ico">${itemTile(id,{miss:0,u:-1})}<b>${esc(it.n)}</b></div><span class="cls">${CLS[it.cls]}</span><span class="val">${it.atk?'ATK +'+it.atk:'HP +'+it.hp}</span><button type="button" class="btn2" data-id="${id}"${S.gold<it.price?' disabled':''}>${it.price.toLocaleString('it-IT')} oro</button></div>`}).join('');
 else $('shop').innerHTML=S.inv.length?S.inv.map(x=>{const it=invItem(x.u),by=equippedBy(x.u);return`<div class="item"><div class="ico">${itemTile(it.id,{u:x.u})}<b>${esc(it.n)}${it.s?' '+'✦'.repeat(it.s):''}</b></div><span class="cls">${CLS[it.cls]}${by?' · su '+by.name:''}</span><span class="val">${it.atk?'ATK +'+it.atk:'HP +'+it.hp}</span><button type="button" class="btn2" data-sell="${x.u}">Vendi ${Math.round(it.price/4).toLocaleString('it-IT')}</button></div>`}).join(''):'<p class="note">Ancora nessun oggetto.</p>';
 $('shop').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const it=ITEM[+b.dataset.id];if(S.gold<it.price)return;S.gold-=it.price;S.inv.push({u:S.uid++,id:it.id});save();setGold();renderShop();toast(it.n+' acquistato')});
 $('shop').querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>{const u=+b.dataset.sell,x=S.inv.find(i=>i.u===u),it=ITEM[x.id];HEROES.forEach(o=>{const q=S.heroes[o.id].eq;q.forEach((y,i)=>{if(y===u)q[i]=null})});S.inv=S.inv.filter(i=>i.u!==u);S.gold+=Math.round(it.price/4);save();setGold();renderShop();toast('Venduto')})}
$('wipe').onclick=()=>{if($('wipe').dataset.sure){S=fresh();save();delete $('wipe').dataset.sure;$('wipe').textContent='Azzera progressi';renderTeam();setGold();toast('Progressi azzerati')}else{$('wipe').dataset.sure=1;$('wipe').textContent='Tocca di nuovo per confermare'}};
function tilt(root){root.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',ev=>{const b=c.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width,y=(ev.clientY-b.top)/b.height;c.style.setProperty('--ry',(x-.5)*22+'deg');c.style.setProperty('--rx',(.5-y)*22+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.classList.add('tilt')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');c.classList.remove('tilt')})})}
