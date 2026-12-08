# Prompt per Gemini — scrittura della storia di Legami di Pietra

## Come usarlo
1. Apri una nuova chat con Gemini, con il modello più capace disponibile (es. la versione «Pro» o con ragionamento esteso).
2. Allega il file **pacchetto-storia.md** e incolla il **PROMPT INIZIALE**.
3. Gemini risponde con la **Fase 1**, cioè la struttura generale. Copiala e portala a Claude per il controllo *prima* di proseguire.
4. Poi, per ogni blocco di 5 epoche, incolla il **PROMPT DI CONTINUAZIONE** cambiando i numeri. Ogni risposta finisce con un «Registro di continuità»: tienilo, serve per i blocchi successivi.
5. Alla fine incolla il **PROMPT DEI FINALI**.

Tutto quello che Gemini produce torna a Claude, che controlla la coerenza con il pacchetto e lo inserisce nel gioco.

---

## PROMPT INIZIALE (da incollare insieme al file allegato)

```
Sei il capo sceneggiatore di "Legami di Pietra", un gioco per smartphone (puzzle RPG a gemme con carte da collezione). Hai l'esperienza di un autore di serie animate giapponesi di lunga durata e di narrative design per giochi a scelte multiple, come i giochi di ruolo con dialoghi ramificati.

Ti ho allegato "pacchetto-storia.md": è la BIBBIA CANONICA. Leggila tutta prima di scrivere. Ha la precedenza su qualunque tua idea: se vuoi cambiare qualcosa, proponilo in una sezione separata "Proposte di modifica", senza applicarlo.

OBIETTIVO
Scrivere l'intera storia: il filone principale delle 50 epoche storiche, i 50 episodi filler di fantasia, gli intrecci tra i personaggi, i dilemmi con le loro conseguenze e i finali. Lavoreremo a fasi, perché il materiale è molto lungo. Ora fai SOLO la FASE 1.

REGOLE NON NEGOZIABILI
1. Struttura da serie animata. Il filone principale segue le epoche in ordine cronologico, 1→50. I filler di fantasia non sono riempitivi vuoti: approfondiscono relazioni, segreti e affinità, e preparano le svolte del filone principale.
2. Tono a onde. Si parte leggeri e ironici e si scende verso il drammatico e il crudo, ma con alternanza: dopo ogni colpo forte, una scena di respiro. Ammessi: morte in scena, violenza fisica e psicologica, possesso e manipolazione, dipendenza, abbandono, tradimento, lutto. Vietati: violenza sessuale, sessualizzazione di scene di violenza, contenuti sessuali espliciti, crudeltà gratuita senza conseguenze nella storia.
3. Ogni scelta è un dilemma in cui la squadra si trova per forza, non un menu "buono/cattivo". Le scelte sono definitive. Ogni scelta deve produrre conseguenze visibili entro due capitoli.
4. Variabili da usare, sempre con questi nomi:
   - affinità tra coppie di personaggi (da -5 a +5), scritta come aff(brace,nerea) +1;
   - segnalini sì/no, in snake_case, es. aurea_perdonata;
   - bilancia Libertà↔Custodia (da -10 a +10), scritta come bilancia +2 (verso la Libertà) o bilancia -2 (verso la Custodia).
5. I boss storici non sono malvagi. In ciascuno è conficcato un frammento di Pietra del Collezionista, che trasforma la sua ossessione in possesso. Dopo la sconfitta ha sempre una breve scena in cui torna sé stesso. Non attribuire mai a persone reali crimini o fatti falsi gravi.
6. Personaggi reali:
   - Il Buddha e Maometto non compaiono mai in scena, né come immagine né come combattenti.
   - Il Buddha storico può solo essere citato con rispetto. La guida spirituale comica è Budai, il Monaco Ridente: si scherza sulla sua allegria, mai sulla fede.
   - Anna Frank non compare come personaggio giocabile né come boss.
   - Le persone viventi compaiono solo attraverso gli alter ego indicati nel pacchetto: caricature affettuose dello stile pubblico, mai della vita privata o di sofferenze reali.
7. Copyright: nessun personaggio, nome, scena, frase o oggetto tipico di opere protette (film, serie, fumetti, videogiochi, romanzi recenti). Usa solo i personaggi del pacchetto. Miti, leggende e classici di pubblico dominio vanno usati nella versione del testo originale. Citazioni famose: solo di pubblico dominio, al massimo una per scena, usate con ironia.
8. PROLOGO-TUTORIAL: la storia inizia con 3 capitoli di 7 livelli già esistenti (1. Valle delle Lucciole, 2. Vulcano di Brace, 3. Isole del Cielo). Servono da tutorial, con una meccanica nuova alla volta mostrata giocando, e da introduzione alla storia: eroine, Lumen, il furto delle Pietre, le prime apparizioni del Collezionista e di Gnocco, i segreti seminati ma non svelati. Sono leggeri e ironici, con al massimo un piccolo dilemma. Alla fine del capitolo 3 si apre il varco verso l'epoca 1.
   I mondi e le reclute della "sezione Bonus" (Roma, Egitto, Grecia, Giappone feudale, Hoshizora, Metropoli, Neon, Aurora, Tana del Tasso, e Cesare e Elena nelle versioni attuali, Cleopatra, Tomoe, Kaori, Rancore, Vipra, IX-9, Grifo) NON fanno parte di questa storia. Non usarli.
9. Le quattro eroine (Brace, Nerea, Aurea, Silvana) sono adulte. Le relazioni sentimentali sono ammesse, anche tra donne, raccontate con delicatezza e senza contenuti espliciti.
10. Scrivi in italiano.

FASE 1 — STRUTTURA GENERALE (solo questo, niente dialoghi)
Produci, in Markdown e con esattamente questi titoli:

## 0. Prologo-tutorial
Per i 3 capitoli del prologo, livello per livello (21 livelli): la meccanica insegnata, l'evento di storia e il segreto seminato. Niente dialoghi completi, ancora.

## 1. Le saghe
Raggruppa le 50 epoche in 8-10 saghe, come gli archi di una serie animata. Per ogni saga:
- nome;
- epoche comprese;
- tema dominante;
- posizione nell'arco del tono, da leggero a crudo;
- evento chiave che la chiude.

## 2. Ritmo dei filler
Dove si collocano i 50 filler rispetto alle epoche (prima, dopo, a gruppi) e perché. Per ogni filler: una riga sulla funzione che ha per le relazioni.

## 3. Archi dei personaggi fissi
Per Brace, Nerea, Aurea, Silvana, Lumen, Gnocco, Teodoro, Splendore e Budai indica:
- in quali epoche avvengono le loro svolte;
- cosa cambia in loro a ogni svolta.

## 4. Mappa dei dilemmi
Una tabella con 50 righe, una per epoca, con queste colonne:
- # epoca;
- dilemma principale in una frase;
- opzioni (2-3);
- effetti di ogni opzione su affinità, segnalini e bilancia;
- conseguenza visibile e in quale epoca.

## 5. Morti e abbandoni possibili
Chi può morire o lasciare la squadra, in quale epoca, a quali condizioni, e come viene ricordato dopo. Comprende eroine, guide e reclute delle epoche.

## 6. Intrecci tra reclute
Per le 50 reclute storiche e le 50 reclute filler, scegli gli intrecci più forti:
- almeno 30 legami significativi (amicizia, rivalità, amore, debito, odio) tra reclute di epoche diverse, o tra reclute ed eroine;
- per ognuno: i due personaggi, il tipo di legame e una frase che lo racconta.
Le reclute, una volta ottenute, viaggiano con la squadra: le scene cambiano se sono presenti.

## 7. Condizioni dei finali
Per i 5 finali del pacchetto: le condizioni precise, espresse con le variabili, e quale finale è il più difficile da raggiungere.

## 8. Proposte di modifica
Eventuali cambiamenti alla bibbia che suggerisci, ciascuno con la motivazione. Non applicarli.

## 9. Registro di continuità
Elenco completo di tutti i segnalini creati (nome e significato), delle coppie di affinità usate e dei fili narrativi aperti.
```

---

## PROMPT DI CONTINUAZIONE (uno per ogni blocco di 5 epoche)

Prima di tutto scrivi il prologo: sostituisci «le epoche da X a Y e dei loro filler» con «i 3 capitoli del prologo-tutorial (7 livelli ciascuno, con le stesse regole di formato, senza filler)». Poi sostituisci X e Y con i numeri delle epoche: 1-5, 6-10, e così via fino a 46-50. Allega di nuovo il pacchetto se Gemini non lo ricorda, e incolla l'ultimo Registro di continuità.

```
Proseguiamo con la FASE 2: scrittura delle epoche da X a Y e dei loro filler. Rispetta la bibbia allegata, la struttura della Fase 1 e questo Registro di continuità:
[INCOLLA QUI L'ULTIMO REGISTRO]

Per OGNI epoca scrivi, con questi titoli:

### Epoca N — [nome]
**Sinossi** (150-250 parole)

**Livelli 1-7**: per ogni livello
- titolo;
- una riga di situazione;
- dialogo PRIMA della battaglia: al massimo 5 battute;
- dialogo DOPO la battaglia: al massimo 4 battute.
Il livello 7 è lo scontro col boss.

Formato di ogni battuta, una per riga:
- `[id_parlante] testo`
- al massimo 140 caratteri;
- tono ironico e dolceamaro anche nei momenti duri.
Id fissi: brace, nerea, aurea, silvana, lumen, gnocco, coll (Teodoro), splendore, budai. Per gli altri personaggi usa un id breve in minuscolo.

**Dilemma** (nel livello in cui avviene)
- situazione;
- opzioni, ciascuna con la battuta del personaggio che la sostiene;
- effetti esatti su affinità, segnalini e bilancia;
- varianti di dialogo successive che cambiano in base alla scelta.

**Varianti per presenza**: 2-3 battute alternative se in squadra c'è una recluta precedente con cui esiste un legame.

**Boss**: ossessione, come agisce il frammento, scena di liberazione (3-5 battute).

**Recluta**: come entra nella squadra; 3 «Ricordi» per la sua carta (60-120 parole l'uno, dal più leggero al più intimo).

**Scena del menu Trama** (150-400 parole, in prosa, al presente, dal punto di vista di un solo personaggio).

### Filler N — [nome]
- Sinossi (100-150 parole).
- Livelli 1-5, con lo stesso formato dei dialoghi.
- Boss, con la scena di liberazione.
- Recluta, con i 3 Ricordi.
- Cosa cambia nelle relazioni.

### Registro di continuità (aggiornato)
Segnalini attivi, affinità modificate, morti e abbandoni avvenuti nei vari rami, fili aperti.
```

---

## PROMPT DEI FINALI

```
FASE 3: scrivi i 5 finali, rispettando la bibbia allegata e il Registro di continuità finale:
[INCOLLA QUI L'ULTIMO REGISTRO]

Per ogni finale:
- condizioni esatte con le variabili;
- ultimo scontro con Teodoro: com'è e cosa cambia a seconda di chi è vivo e presente;
- dialogo dell'ultimo scontro (al massimo 15 battute nel formato solito);
- epilogo nel menu Trama (400-700 parole);
- destino di ogni eroina e delle guide.
Infine, cosa cambia nel «Nuovo ciclo» (la storia ricominciata), se vuoi suggerire piccoli segreti per chi rigioca.
```

---

## PROMPT PER PARTIRE CON LA FASE 2 (prologo)

```
La Fase 1, con le tue correzioni, è approvata. Iniziamo la FASE 2 con il PROLOGO-TUTORIAL: scrivi i 3 capitoli (7 livelli ciascuno) seguendo la struttura approvata e il formato del prompt di continuazione:
- titolo e situazione di ogni livello;
- dialogo prima (al massimo 5 battute) e dopo (al massimo 4 battute);
- formato [id] testo, al massimo 140 caratteri a battuta.
Niente filler per il prologo.

Regole in più valide da ora:
- Le gemme abilità (spada, bomba, frecce, pozione) non nascono dalle catene lunghe: arrivano sulla griglia da sole. Nel tutorial si insegna a usarle, non a crearle.
- Il tutorial deve spiegare le meccaniche dentro i dialoghi, in modo naturale e ironico (Lumen pedante, Brace impaziente), mai con frasi da manuale. Una meccanica per livello, come da struttura.
- I boss liberati non entrano mai in squadra: entra solo la recluta dell'epoca. Nel prologo non si recluta nessuno.
- Il dilemma del livello 1.7 (villaggio_salutato) va scritto con le due opzioni, le battute di chi le sostiene e una battuta di conseguenza per ciascuna all'inizio del capitolo 2.

Per ciascun capitolo aggiungi anche:
- la scena del menu Trama del capitolo (150-400 parole);
- 3 Ricordi per ciascuna delle 4 eroine, da distribuire nei tre capitoli (60-120 parole l'uno, dal più leggero al più intimo, senza svelare i segreti).

Chiudi con il Registro di continuità aggiornato.
```
