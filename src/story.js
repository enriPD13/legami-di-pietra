/* ===== STORIA =====
   Tutti i testi narrativi del gioco: chi parla (SPK), dialoghi dei capitoli 1-3 (STORY), dei mondi 4-11 (WSTORY, CH_EXTRA),
   citazioni (QUOTES), nomi e descrizioni delle tappe 7 (ST7), gag di Gnocco (GNOCCO), incontri e ingressi delle reclute (RSTORY).
   Questo file viene inserito da tools/build.py dentro game.js al posto del segnaposto STORY: qui solo dati, nessuna logica.
   Altri testi narrativi: dragon.js (DRAGON_TALK, Splendore), guest.js (Grifo), game.js (NEWS, frasi q degli eroi in HEROES). */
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
const CH_EXTRA={
 roma:[[['aurea','Le pietre miliari sono state spostate tutte verso il Colosseo. Qualcuno vuole che ci andiamo.']],[['silvana','Nelle terme c\'è troppo vapore per mirare. Brace, tocca a te.'],['brace','Finalmente.']],[['nerea','I cancelli dei sotterranei si chiudono a ogni turno. Rompiamoli prima che ci chiudano dentro.']]],
 egitto:[[['aurea','Quel mercante vende uno scarabeo d\'oro finto a tutti. Il vero è nella Valle dei Re.']],[['lumen','I guardiani di Karnak proteggono il tempio da quattromila anni. Non sanno che stiamo dalla loro parte.']],[['nerea','La sabbia qui dentro scotta. Se le gemme ardenti scoppiano, ci bruciamo tutti.']]],
 grecia:[[['brace','Un filosofo mi ha chiesto cos\'è il coraggio. Gli ho mostrato la spada.'],['silvana','E lui?'],['brace','È scappato. Quindi lo sapeva.']],[['lumen','Il ciclope non è cattivo. È solo stato svegliato male dall\'Eco del Collezionista.']],[['aurea','I muri del labirinto si muovono. Segnate la strada con le catene di gemme.']]],
 sengoku:[[['silvana','Il ronin combatte per chi lo paga. Il Collezionista paga bene.']],[['nerea','Le mura del castello sono sigillate. Ogni sigillo del clan blocca le gemme per qualche turno.']],[['lumen','In cima alla torre il potere dell\'Eco è più forte. State vicine.']]],
 anime:[[['brace','Hanno degli spiedini di polpo. Fermiamoci un attimo.'],['nerea','Brace!']],[['aurea','Le lanterne hanno occhi. Gli occhi hanno lingue. Non mi piace.']],[['silvana','Dal tetto si vede il cancello degli oni. È spalancato.']]],
 heroes:[[['aurea','Uno scassinatore in tuta a righe? Che stile antiquato.']],[['lumen','Il gorilla meccanico ha un potere rubato nel petto. Rompete l\'armatura e lo libererete.']],[['nerea','Ogni teca del museo è una bomba a tempo. Il Curatore odia perdere i pezzi della collezione.']]],
 neon:[[['silvana','Le insegne mi guardano. Letteralmente.']],[['aurea','Il grattacielo ha cento piani e cento torrette. Prendiamo le scale.'],['brace','Prendiamo le torrette.']],[['lumen','Il server centrale cerca di hackerare le gemme. Rompete i blocchi con le catene vicine.']]],
 orbit:[[['nerea','Senza gravità l\'acqua fa quello che vuole. Anche la mia magia.']],[['silvana','Le serre sono bellissime. Anche le meduse. Peccato che mordano.']],[['lumen','I detriti del reattore bloccano la board. Attente a non restare senza mosse.']]]};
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

/* ===== PROLOGO-TUTORIAL (capitoli 1-3) =====
   Testi scritti con Gemini sulla bibbia della storia (design/gemini/fase2-prologo-gemini.md), rivisti da Claude.
   lv: livelli con titolo, situazione, dialoghi pre/post (terzo campo facoltativo = condizione su un segnalino) e dilemmi.
   trama: scene del menu Trama per capitolo. ric: 3 Ricordi per eroina, uno per capitolo del prologo.
   Li applica src/scelte.js, sostituendo i vecchi testi dei capitoli 1-3. */
const PROLOGO={
"lv": {
"1-1": {
"t": "Tronchi e graffi del mattino",
"sit": "Allenamento mattutino nella Valle delle Lucciole; Brace spacca legna con troppa foga e si sbuccia le nocche, mentre Nerea le medica con ironia.",
"pre": [
[
"brace",
"Guarda come volano i pezzi! Oggi spacco anche la sfortuna."
],
[
"lumen",
"Trascina tre o più gemme uguali: il rosso muove te, il blu Nerea."
],
[
"nerea",
"Ottimo, così il rosso colpisce e il blu cura i tuoi graffi."
],
[
"aurea",
"Se ti rompessi un dito, giuro che lo rivendo come osso sacro."
]
],
"post": [
[
"brace",
"Hai visto? Due colpi e già mi sento invincibile."
],
[
"nerea",
"Ferma lì, che ti metto la fascia prima che tu perda un pezzo."
],
[
"lumen",
"Ben fatto: tre gemme in fila sono l'ABC della sopravvivenza."
]
]
},
"1-2": {
"t": "Sentiero con le lucciole agitate",
"sit": "Sul sentiero verso il bosco alcune lucciole e piccoli spiriti erranti si agitano senza motivo; Aurea sparisce per un attimo tra gli alberi.",
"pre": [
[
"silvana",
"Le lucciole tremano. Qualcosa ha turbato l'equilibrio del bosco."
],
[
"lumen",
"Catene rapide una dopo l'altra alzano il bonus combo."
],
[
"aurea",
"Tradotto: più tiri righe alla svelta, più fai male in fretta."
],
[
"nerea",
"Aurea, dov'eri sparita un secondo fa? Avevi l'aria colpevole."
]
],
"post": [
[
"aurea",
"A controllare che le tasche avessero ancora il fondo. Tutto ok!"
],
[
"brace",
"Che faccia da ladra colta con le mani nella marmellata."
],
[
"silvana",
"Qui c'è un odore strano, non solo di resina e muschio."
]
]
},
"1-3": {
"t": "L'altare dei Custodi senza lapidi",
"sit": "Silvana guida il gruppo vicino al vecchio santuario delle Lucciole, dove sorge la pietra dedicata ai Custodi scomparsi anni prima.",
"pre": [
[
"silvana",
"Qui vegliavano i Custodi. Nessuna tomba, solo un silenzio lungo."
],
[
"lumen",
"Quando l'icona di un'eroina si illumina, toccala per l'abilità attiva."
],
[
"brace",
"Perfetto: tocco il mio muso fiero e sparo una botta da manuale."
],
[
"aurea",
"Attenta a non toccare me, che oggi ho il carattere delicato."
]
],
"post": [
[
"silvana",
"Non ci sono corpi qui. Solo il vuoto lasciato da chi è sparito."
],
[
"nerea",
"Silvana, vuoi sederti un attimo? Hai lo sguardo già lontano."
],
[
"lumen",
"Le abilità attive si ricaricano: usale con misura, non a casaccio."
]
]
},
"1-4": {
"t": "Barattoli rotti e prime ondate",
"sit": "Alcune creature inquiete sbucano tra i cespugli a ondate, mentre Gnocco inciampa spargendo barattoli di vetro e biglietti scritti a mano.",
"pre": [
[
"gnocco",
"Oh no, i vasetti! Scusi Padrone, sono un pezzo venuto male!"
],
[
"brace",
"Ehi, tappo di sughero! Chi diavolo sei e che ci fai qui?"
],
[
"lumen",
"Arrivano ondate con timer d'attacco; la vita della squadra è comune."
],
[
"nerea",
"Tradotto: se tutti prendiamo botte, cala la barra di tutti."
]
],
"post": [
[
"gnocco",
"Non rompete i barattoli, dentro ci sono... cose importanti!"
],
[
"aurea",
"Tranquillo, noi rompiamo solo i musi ai cattivi, non il vetro."
],
[
"silvana",
"Ha parlato di un «Padrone» e di essersi sentito scartato."
]
]
},
"1-5": {
"t": "Il primo bagliore senza volto",
"sit": "Nella radura del santuario compare una figura avvolta in un mantello scuro, senza volto, con una teca trasparente e la Pietra già incrinata.",
"pre": [
[
"coll",
"La Pietra si stava già crepando. Io le do solo un riparo."
],
[
"brace",
"Ridacci la Pietra, ombra senza faccia!"
],
[
"lumen",
"Osserva la debolezza del nemico: il colore giusto fa danno ×1,5."
],
[
"nerea",
"Colpiamo sul punto debole prima che si richiuda in quel cristallo."
]
],
"post": [
[
"coll",
"Chi chiudo in teca non soffre più e non può più andarsene."
],
[
"brace",
"Beh, almeno lì dentro nessuno scappa via all'improvviso..."
],
[
"silvana",
"Brace, non dirlo nemmeno per scherzo. Fa venire i brividi."
]
]
},
"1-6": {
"t": "Inseguimento tra le fronde",
"sit": "Il Collezionista arretra verso il confine della Valle mentre Lumen cerca di sbarrargli la strada, ma resta bloccato da un solo gesto dell'estraneo.",
"pre": [
[
"lumen",
"Fermati, ladro di Pietre! Non passerai oltre questo confine!"
],
[
"coll",
"Ancora qui, vecchio gufo? Pensavo ti fossi già messo in salvo."
],
[
"nerea",
"«Vecchio gufo»? Lumen, vi conoscete?"
],
[
"lumen",
"Sul campo ci sono gemme abilità già pronte: usale con giudizio!"
]
],
"post": [
[
"aurea",
"Belle le bombe e le frecce cadute dal cielo, quasi un regalo."
],
[
"lumen",
"Non ho mai visto quell'uomo prima d'oggi. Mai. È chiarissimo?"
],
[
"brace",
"Certo, gufo. E io sono una pianta grassa con le sopracciglia."
]
]
},
"1-7": {
"t": "Il Treant antico e il bivio della Valle",
"sit": "Un frammento vagante altera il Treant antico a guardia del varco; battuto il boss, il bosco si calma ma si apre il primo bivio di scelta.",
"pre": [
[
"silvana",
"Il Treant antico è piegato dal frammento. Liberiamolo in fretta."
],
[
"brace",
"Facciamogli sputare quel pezzetto di Pietra e torniamo a casa!"
],
[
"lumen",
"Unisci gemme, abilità e colpi sul colore debole per far crollare il boss."
],
[
"nerea",
"Occhi aperti e dita veloci: non lasciamogli un secondo di tregua."
]
],
"post": [
[
"silvana",
"Il Treant respira di nuovo libero. Il bosco lo ringrazia."
],
[
"aurea",
"Ottimo, uno stuzzicadenti gigante salvato. Ora che si fa?"
]
],
"choice": {
"opts": [
{
"lab": "Fermarsi a rassicurare gli anziani",
"f": "villaggio_salutato",
"v": true,
"spk": "silvana",
"say": "Gli anziani hanno paura. Fermiamoci un attimo prima di partire."
},
{
"lab": "Partire subito verso il varco",
"f": "villaggio_salutato",
"v": false,
"spk": "brace",
"say": "Il varco è aperto ora! Se aspettiamo, il ladro fa un altro giro."
}
],
"sit": "Il varco verso il Vulcano di Brace pulsa davanti a loro, ma gli anziani del villaggio sono spaventati per il furto della Pietra e aspettano rassicurazioni."
}
},
"2-1": {
"t": "Pietra lavica e prime etichette",
"sit": "Attraversato il varco, il gruppo arriva alle pendici del Vulcano di Brace; sul terreno compaiono gemme bloccate e tracce lasciate da Gnocco.",
"pre": [
[
"silvana",
"Gli anziani erano tranquilli, ma il varco ha perso un po' di slancio.",
{
"f": "villaggio_salutato",
"v": true
}
],
[
"brace",
"Siamo arrivati subito, anche se gli anziani ci guardavano spaesati.",
{
"f": "villaggio_salutato",
"v": false
}
],
[
"lumen",
"Le gemme bloccate non si muovono: abbina quelle accanto per liberarle."
],
[
"aurea",
"Ottimo, pure le pietre fanno le preziose qui sul vulcano."
]
],
"post": [
[
"brace",
"Ehi, questo posto ha il mio nome! Peccato per il puzzo di zolfo."
],
[
"nerea",
"Ti assomiglia in effetti: caldo, rumoroso e con zero pazienza."
],
[
"silvana",
"Qui c'è un'etichetta strappata con su scritto «Scarto n. 4»."
]
]
},
"2-2": {
"t": "Barriere di roccia e dita agili",
"sit": "Lungo il pendio alcune pietre-barriera chiudono il passo; Aurea apre un blocco antico con una rapidità che non passa inosservata.",
"pre": [
[
"aurea",
"Un colpetto qui, una leva là... et voilà, la porta fa ciao."
],
[
"nerea",
"Da quando sai aprire congegni antichi come un ladro di professione?"
],
[
"lumen",
"Le pietre-barriera cedono a catene vicine e gemme abilità."
],
[
"brace",
"Lasciala fare, Nerea! L'importante è che si apra la strada."
]
],
"post": [
[
"nerea",
"Non hai risposto alla mia domanda, Aurea."
],
[
"aurea",
"Ho detto che ho l'occhio lungo. Vuoi un complimento per iscritto?"
],
[
"silvana",
"Meglio non perdere di vista il sentiero verso il cratere."
]
]
},
"2-3": {
"t": "Braci che bruciano il tempo",
"sit": "Sulle rocce calde compaiono gemme a tempo che bruciano; Lumen devia vistosamente per evitare un vecchio osservatorio di pietra.",
"pre": [
[
"lumen",
"Eliminate le gemme che bruciano prima che scada il loro conto alla rovescia!"
],
[
"brace",
"Ricevuto: spengo le scintille prima che mi rubino la scena."
],
[
"silvana",
"Lumen, perché hai girato alla larga da quell'osservatorio?"
],
[
"lumen",
"Un luogo polveroso e privo d'interesse. Avanti, non indugiamo."
]
],
"post": [
[
"silvana",
"Ho visto il segno che hai cancellato sulla pietra. Somigliava a Vespero."
],
[
"lumen",
"Le tue occhiate sospettose sono peggio delle braci, Silvana."
],
[
"nerea",
"Prima o poi ci dirai cosa nascondi davvero, gufo."
]
]
},
"2-4": {
"t": "Bagliore arcobaleno tra le ceneri",
"sit": "Gnocco spunta da una crepa con un foglio in mano, dice la sua frase e scappa, mentre sulla griglia brilla una gemma arcobaleno.",
"pre": [
[
"gnocco",
"Nessuno è sparito davvero, il Padrone non butta via niente."
],
[
"brace",
"Ehi, torna qui a spiegare! Non scappare come un coniglio!"
],
[
"lumen",
"La gemma arcobaleno potenzia le gemme del colore che scegli."
],
[
"aurea",
"Un arcobaleno in mezzo alla cenere: almeno c'è un po' di stile."
]
],
"post": [
[
"nerea",
"«Nessuno è sparito davvero»... fa gelare il sangue, nonostante il caldo."
],
[
"silvana",
"Se i Custodi fossero davvero lì dentro, non sarebbero morti."
],
[
"brace",
"Non ci pensare, Silvana. Pensiamo solo a riprenderci la Pietra."
]
]
},
"2-5": {
"t": "Cure troppo luminose",
"sit": "Il calore del vulcano sfianca la squadra; Nerea usa una cura fortissima lasciando un riflesso azzurro sulle mani e stringendo un frammento di nascosto.",
"pre": [
[
"nerea",
"Tenete duro, vi rimetto in piedi io. Come sempre."
],
[
"lumen",
"Le abilità passive agiscono da sole: sfrutta i loro bonus sul campo."
],
[
"brace",
"Sei una furia, Nerea! Senza di te saremmo già arrostite."
],
[
"aurea",
"Io preferisco restare cruda, grazie. Magari con un po' di sale."
]
],
"post": [
[
"brace",
"Stai bene, Nerea? Hai le mani che brillano di azzurro."
],
[
"nerea",
"È solo il riflesso della lava. Sto benissimo, davvero."
],
[
"silvana",
"Hai il respiro corto, Nerea. Non esagerare."
]
]
},
"2-6": {
"t": "Il Collezionista sull'orlo del cratere",
"sit": "Il Collezionista osserva dall'alto una teca resistente al calore mentre la barra della Suprema del gruppo raggiunge il culmine.",
"pre": [
[
"coll",
"Vedete come regge il cristallo? Nessun dolore, nessuna fine."
],
[
"brace",
"Tu chiami salvezza mettere la gente in una vetrina?"
],
[
"lumen",
"La barra della Suprema è carica: scatena il colpo finale della squadra!"
],
[
"nerea",
"Facciamogli vedere che non siamo pezzi da esposizione."
]
],
"post": [
[
"coll",
"I mondi si crepano già da soli. Io raccolgo solo ciò che amate."
],
[
"aurea",
"Che romantico. Quasi quasi mi commuovo, se non volessi tirarti un pugno."
],
[
"silvana",
"Le sue parole suonano troppo convinte per essere solo bugie."
]
]
},
"2-7": {
"t": "Il Drago elementale e la ricevuta caduta",
"sit": "Sul bordo del cratere il Drago elementale è agitato dal frammento; sconfitto il boss, torna mansueto e cade una ricevuta legata al furto nella Valle.",
"pre": [
[
"brace",
"Via quel frammento da dosso al Drago! È ora della Suprema!"
],
[
"lumen",
"Combina gemme abilità, arcobaleno e la Suprema contro il Drago elementale."
],
[
"nerea",
"Attente alle ondate: teniamo alta la vita della squadra."
],
[
"aurea",
"Forza dragone, fai il bravo che abbiamo fretta."
]
],
"post": [
[
"silvana",
"Il Drago si è calmato. Il frammento si è staccato da solo."
],
[
"coll",
"Il varco per le Isole del Cielo è aperto. Se volete seguirmi..."
],
[
"aurea",
"Ehi, cos'è questo foglietto bruciacchiato? Meglio metterlo al sicuro."
]
]
},
"3-1": {
"t": "Isole sospese e armatura nuova",
"sit": "La squadra sbuca tra le nuvole delle Isole del Cielo; un'isoletta è già sigillata in una grande teca trasparente e Brace la osserva a lungo.",
"pre": [
[
"brace",
"Guarda quell'isoletta in cristallo... sembra così ferma, così intatta."
],
[
"lumen",
"Prima di partire, sistema equipaggiamento, set di classe e livelli!"
],
[
"nerea",
"Un'armatura decente evita che Brace faccia da spugna per tutti."
],
[
"aurea",
"Io ho già lucidato gli stivali. Se brillano, i nemici si distraggono."
]
],
"post": [
[
"silvana",
"Anche l'aria qui è sospesa. Tutto sembra trattenuto a forza."
],
[
"brace",
"Non fa male nessuno lì dentro, vero? Non piange nessuno."
],
[
"lumen",
"Il set di classe giusto fa la differenza quando l'aria si fa dura."
]
]
},
"3-2": {
"t": "Guardiani tra le correnti e stelle di carta",
"sit": "Guardiani alati pattugliano i ponti di luce; Silvana confida ad Aurea il timore che i Custodi siano vivi e intrappolati.",
"pre": [
[
"silvana",
"Aurea... e se i Custodi non fossero morti, ma chiusi da qualche parte?"
],
[
"aurea",
"Se è così, li tiriamo fuori a calci e li portiamo a bere qualcosa."
],
[
"lumen",
"Evolvi le carte e controlla energia e stelle prima del prossimo balzo!"
],
[
"nerea",
"Ogni stella in più ci dà respiro quando il ritmo sale."
]
],
"post": [
[
"silvana",
"Grazie per non avermi detto che sto sognando, Aurea."
],
[
"aurea",
"I sogni strani sono la mia specialità. Ti copro sempre le spalle."
],
[
"brace",
"Ehi, non fate i misteriosi! Qui c'è un varco da attraversare."
]
]
},
"3-3": {
"t": "Fulmini, frecce e domande senza risposta",
"sit": "Tra le isole volanti si incrociano nemici misti e gemme speciali; Nerea mette Lumen alle strette sulle Pietre già incrinate.",
"pre": [
[
"nerea",
"Lumen, perché il Collezionista raccoglie solo Pietre già crepate?"
],
[
"lumen",
"... Le Pietre si incrinano quando i legami umani si logorano."
],
[
"aurea",
"Combina gemme abilità e gemma arcobaleno: fa fuochi d'artificio!"
],
[
"brace",
"Sì! Facciamo esplodere i dubbi e i nemici in un colpo solo!"
]
],
"post": [
[
"nerea",
"Hai risposto sul meccanismo, non sul perché tu lo conosca così bene."
],
[
"lumen",
"Ci sono cose che un gufo preferisce non ricordare ad alta voce."
],
[
"silvana",
"Prima o poi dovremo fare i conti con quel silenzio."
]
]
},
"3-4": {
"t": "Corde tese e gemme che scottano",
"sit": "Gnocco si impiglia nella propria trappola di corde tra le nuvole mentre gemme bloccate e a tempo stringono i tempi della squadra.",
"pre": [
[
"gnocco",
"Ma perché volete guastare tutto? Il Padrone ha già perso tutto!"
],
[
"brace",
"Dillo al tuo Padrone che le persone non sono oggetti da collezione!"
],
[
"lumen",
"Libera le gemme bloccate e spegni quelle a tempo prima che brucino!"
],
[
"nerea",
"Mani ferme e testa lucida: non lasciamoci distrarre da Gnocco."
]
],
"post": [
[
"gnocco",
"Voi non sapete cos'è restare soli... non lo sapete davvero."
],
[
"aurea",
"Forse lo sappiamo più di quanto credi, tappetto."
],
[
"silvana",
"C'è una tristezza antica nella sua voce, non solo goffaggine."
]
]
},
"3-5": {
"t": "Sull'orlo del vuoto celeste",
"sit": "Il sentiero di luce verso l'altare vacilla; Brace si espone per trattenere il gruppo e Nerea la afferra usando le stesse parole della madre.",
"pre": [
[
"brace",
"Passate voi per prime! Io tengo duro finché non siete al sicuro!"
],
[
"nerea",
"Non puoi salvarmi se ti butti via! Torna indietro, testarda!"
],
[
"lumen",
"Usa abilità attive, passive e carica la Suprema per reggere l'urto!"
],
[
"silvana",
"Restiamo insieme, senza che nessuno si sacrifichi a vuoto."
]
],
"post": [
[
"brace",
"... Hai detto proprio come faceva lei quando se n'è andata."
],
[
"nerea",
"Scusa. Non volevo colpirti così. Andiamo avanti insieme."
],
[
"aurea",
"Ehi, niente lacrime tra le nuvole, che poi si ghiacciano."
]
]
},
"3-6": {
"t": "L'astrolabio e la parola «allievo»",
"sit": "Il Collezionista sigilla il frammento del Cielo e apre il passaggio verso le 50 epoche, rivolgendosi a Lumen come a un vecchio allievo.",
"pre": [
[
"coll",
"Il viaggio attraverso le epoche comincia. Vediamo chi resiste al tempo."
],
[
"brace",
"Dovunque tu vada, noi ti veniamo dietro a riprenderci le Pietre!"
],
[
"lumen",
"Occhio a debolezze ×1,5, ostacoli e abilità: qui si fa sul serio!"
],
[
"nerea",
"Pronte a tutto. Non ci fermerà neanche il tempo."
]
],
"post": [
[
"coll",
"Anche stavolta scapperai, allievo? Il passato non perdona chi fugge."
],
[
"nerea",
"«Allievo»... l'hai sentito anche tu, Silvana?"
],
[
"silvana",
"Chiarissimo. Il nostro gufo ha una storia molto più lunga del previsto."
]
]
},
"3-7": {
"t": "Il Treant di cristallo e l'apertura delle 50 epoche",
"sit": "A guardia del varco cronologico c'è il Treant di cristallo; sconfitta la creatura, il vortice trascina la squadra verso l'Epoca 1 (Paleolitico).",
"pre": [
[
"silvana",
"Il Treant di cristallo risplende del frammento. Liberiamolo."
],
[
"brace",
"Ultimo sforzo su quest'isola! Facciamo a pezzi il cristallo!"
],
[
"lumen",
"Metti insieme tutto ciò che hai imparato e chiudi lo scontro!"
],
[
"aurea",
"Che il giro del mondo abbia inizio. Tenetevi forte!"
]
],
"post": [
[
"silvana",
"Il cristallo si è infranto in luce pura. Il varco si spalanca!"
],
[
"nerea",
"Ci sta risucchiando! Brace, tienimi per mano!"
],
[
"aurea",
"(stringe qualcosa nello stivale) Scusate, ragazze... prima o poi lo saprete."
]
]
}
},
"trama": {
"1": {
"pov": "nerea",
"t": "Le dita mi bruciano ancora un po' per la colla d'erbe, ma è la boccetta azzurra che tengo stretta sul fondo della sacca a farmi restare sveglia. Quando Brace rompe qualcosa, lo fa con tutta l'anima e zero prudenza; poi arriva da me con la fronte rigata e gli occhi lucidi, convinta che basti un cerotto e una battuta per far sparire il dolore. Io sorrido, le sistemo la benda, le dico che è un disastro ambulante, e intanto conto i secondi prima che mi chieda di nuovo di reggere tutto il peso della giornata. Da quando nostra madre se n'è andata senza voltarsi, ho imparato che se non ci sono io a tenere insieme i pezzi, nessuno lo fa davvero. Aurea ride troppo forte per non nascondere qualcosa, Silvana guarda gli alberi come se aspettasse un fantasma, e Brace ha giurato a sé stessa che non perderà mai più nessuno. Io invece ho paura di non essere abbastanza utile, così ogni volta che una cura mi sembra lenta, lascio che quella goccia azzurra faccia il miracolo un po' più in fretta. Non fa male a nessuno, mi ripeto mentre spengo la lanterna. È solo un piccolo aiuto. Per ora serve solo a tenere in piedi chi amo, anche se il vetro della boccetta mi sembra più freddo del solito."
},
"2": {
"pov": "brace",
"t": "Qui fa un caldo che ti cuoce i pensieri, ma a me piace. Quando ero bambina e la casa sembrava troppo grande e troppo vuota, mi arrampicavo sulle rocce più alte sperando di vedere arrivare qualcuno; poi ho capito che se ti aggrappi forte, le cose restano dove le metti. Guardando quel blocco di cristallo che teneva ferma la lava, non ho sentito solo rabbia contro l'uomo senza volto. Ho sentito una strana, scomoda quiete. Nerea mi dice sempre che spingo troppo, che voglio tenere tutto insieme con la forza delle braccia, ma che altro dovrei fare se tutti intorno rischiano di sparire? Aurea ha quello sguardo sfuggente da quando siamo partite, Silvana ha gli occhi pieni di fantasmi e Nerea si stanca sempre di più senza ammetterlo. Se restiamo unite, se nessuno si stacca dal gruppo, non perderemo più nessuno. Nemmeno se devo urlare finché non mi si secca la gola. Il vulcano brontola sotto gli stivali, e io gli rispondo che non ho paura del fuoco. Ho paura solo del silenzio dopo che tutti se ne sono andati."
},
"3": {
"pov": "silvana",
"t": "Camminare sulle nuvole dovrebbe sembrare leggero, invece qui ogni passo pesa come pietra. Quando ho visto quella piccola isola chiusa dentro il cristallo, ho sentito un nodo stringermi lo stomaco: era la stessa immobilità innaturale che avevo immaginato per i Custodi. Per anni ho creduto che fossero morti tra le radici del bosco, e in un certo senso quel pensiero mi aveva dato una pace amara, perché la morte è una cosa che la foresta capisce. Se invece sono vivi e fermi, allora qualcuno ha deciso per loro che il loro tempo era finito senza chiedere permesso. Aurea mi sta vicino e non fa battute stupide quando mi vede incupita; ha una sua dolcezza ruvida che non mi aspettavo da una ladra di strada. Poi il Collezionista ha chiamato Lumen «allievo», e anche la nostra guida è diventata un enigma. Il varco davanti a noi si apre verso il Paleolitico, all'inizio di tutto. Non so cosa troveremo oltre quel cielo, ma so che non voglio più restare a guardare in silenzio mentre gli altri scelgono cosa deve restare e cosa deve svanire."
}
},
"ric": {
"brace": [
"Da piccola correvo tra i cespugli della Valle finché non inciampavo su una radice più grossa di me. Nerea mi rimproverava con voce severa ma mi puliva sempre le ginocchia per prima, senza dire una parola a nessuno. Io odiavo stare ferma anche solo cinque minuti, e quando lei mi legava la benda stretta fingevo di lamentarmi per farla ridere. In realtà quella stretta mi faceva sentire al sicuro, come se nulla potesse portarmi via da lì. Bastava una corsa nel vento e mi passava tutto, convinta che il mondo fosse fatto apposta per essere preso a spallate.",
"Una sera d'estate, dopo che il cielo si era fatto scuro in un attimo, avevo paura che il temporale portasse via il ponte di legno sul torrente. Nerea si sedette accanto a me sul gradino e mi disse che anche se l'acqua avesse spazzato via il ponte, avremmo costruito un altro passaggio insieme. Non mi fece promesse facili, ma restò lì finché non smise di piovere. Fu la prima volta che capii che il coraggio non è non avere paura, ma non lasciare che la paura ti separi dai tuoi.",
"C'è un momento che non ho mai raccontato a Nerea: la mattina in cui nostra madre non tornò, io rimasi seduta sulla soglia fino a sera aspettando il passo sulla ghiaia. Da quel giorno ho avuto il terrore che bastasse voltarsi un secondo per perdere chi ami, anche quando ti sta proprio davanti. Quando Nerea mi ha urlato di non buttarmi via sulle Isole del Cielo, ho sentito il petto stringersi come allora. Voglio tenere tutti con me perché ho paura del vuoto che resta quando qualcuno se ne va."
],
"nerea": [
"Avevo appena imparato a preparare gli infusi calmanti quando Brace tornò a casa con un nido di ghiandaia in mano e tre graffi profondi sul mento. Mi fece la predica su quanto fosse importante salvare gli animali abbandonati, mentre io cercavo di non farle bruciare la pelle con l'impacco. Alla fine il nido cadde e lei ridacchiò dicendo che l'uccellino aveva deciso di volare da solo. Mi venne da sorridere sotto i baffi: era già testarda così, incapace di accettare che certe cose non si possano trattenere.",
"C'è stato un inverno in cui la legna scarseggiava e io passavo le notti a vegliare Brace perché tossiva e non riusciva a dormire. Mi chiedevo cosa avrei voluto fare da grande se non fossi dovuta diventare subito adulta per reggere la casa. Quando all'alba lei aprì gli occhi e mi strinse la mano dicendo «grazie, sorella grande», quel peso mi sembrò quasi leggero. Quasi, perché dentro continuavo a misurare ogni respiro per essere sicura che bastasse.",
"A volte, nel cuore della notte, mi chiedo chi sarei se non fossi sempre quella che cura, che prevede, che sistema i guai degli altri. Ho passato la vita a fare da scudo a Brace perché lei non sapesse mai cosa significa restare sola, ma nessuno ha mai chiesto a me come sto davvero. Quel bagliore azzurro sulle dita mi spaventa e insieme mi rassicura, perché per una volta non sono io a dover fare tutto da sola. Se solo riuscissi a fermarmi prima che diventi una catena... ma ho troppa paura di deluderle."
],
"aurea": [
"Quando arrivai nella Valle avevo le scarpe sfondate e una fame che mi faceva brontolare anche l'ombra. La casa di Brace non era ricca, ma c'era sempre una ciotola calda e qualcuno che non ti chiedeva da dove venivi. Rubai una mela candita di nascosto solo per vedere se qualcuno mi sgridava, e Brace mi sfidò a chi mangiava più in fretta senza strozzarsi. Persi malamente, ma per la prima volta non dovetti correre via dopo aver allungato la mano.",
"Non ho mai avuto un nome vero finché non ho imparato a inventarmene uno nuovo ogni volta che cambiavo strada. Nella Valle all'inizio rubavo piccoli oggetti per abitudine, convinta che chi ti dà qualcosa prima o poi ti presenti il conto. Quando scoprii che Brace e Nerea non mi chiedevano nulla in cambio, mi sentii quasi disorientata, come se mi avessero tolto una corazza troppo pesante. Il debito che sentivo dentro non era fatto di monete, ma di una gratitudine che non sapevo come ripagare.",
"La notte in cui feci quell'accordo nell'ombra, pensavo solo a chiudere un conto vecchio per non mettere in pericolo chi mi aveva dato un tetto. Non sapevo quale prezzo avrebbe pagato la Valle, e ora quel foglio bruciacchiato nello stivale mi brucia come un carbone. Silvana mi guarda con una fiducia calma che a volte mi fa sentire indegna, eppure è proprio il suo sguardo a farmi desiderare di diventare migliore. Se la verità uscirà fuori, spero di avere abbastanza coraggio da reggere il loro giudizio senza scappare."
],
"silvana": [
"All'ombra dei grandi faggi della Valle il vento ha un suono diverso, quasi un respiro lento tra le foglie. I Custodi mi insegnavano ad ascoltare il bosco prima di tendere l'arco, perché una freccia scoccata per fretta spaventa solo l'aria. Spesso mi appoggiavo al tronco e chiudevo gli occhi, sentendo il ritmo calmo della terra sotto i piedi. Non avevo bisogno di parlare molto allora; bastava sapere che il bosco era lì e che non chiedeva nulla in cambio.",
"Quando i Custodi sparirono uno dopo l'altro, la foresta non fece rumore, ma io sentii ogni foglia cadere come un addio. Mi dissero che erano stati «presi», senza lasciare traccia né spiegazioni, e da quel giorno ho imparato a parlare poco. Se non ti affezioni troppo a ciò che può svanire, forse fa meno male quando il vento cambia. Eppure, quando Aurea mi porge una mela o mi sorride di sbieco, sento una crepa in quel muro di corteccia che avevo costruito con tanta fatica.",
"I Custodi mi dicevano che la foresta vive perché lascia cadere le foglie d'autunno per far nascere i germogli in primavera. Io ho sempre avuto paura che lasciar andare significasse perdere per sempre ciò che è caro, e per questo mi sono chiusa nel silenzio. Eppure, quando sento la mano di Aurea cercare la mia nel buio o vedo la squadra stringersi nel pericolo, capisco che un legame vero non ha bisogno di gabbie per resistere. Forse imparare a lasciar andare non è la fine: è l'unico modo per amare davvero."
]
}
};
