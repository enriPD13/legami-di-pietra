# Area 1 — Storia

Tutto ciò che il giocatore legge: trama, personaggi, mondi, dialoghi, tono.

## File di questa area
- `src/story.js`: tutti i testi principali, solo dati.
  - `SPK`: chi parla, con nome, ritratto e lato dello schermo.
  - `STORY`: dialoghi dei capitoli 1-3, per livello (`'1-1'`…), con `pre` prima della battaglia e `post` dopo la vittoria.
  - `WSTORY` e `CH_EXTRA`: dialoghi dei mondi 4-11 (inizio, metà e boss, più le tappe intermedie).
  - `QUOTES`: citazioni celebri usate con ironia. `GNOCCO`: gag dell'aiutante del Collezionista.
  - `ST7`: nomi e descrizioni delle tappe aggiunte prima di ogni boss.
  - `RSTORY`: reclute. `meet` è la comparsa nella storia, `join` l'ingresso in squadra, `wait` la frase se mancano stelle.
- `src/dragon.js`: dialoghi del drago Splendore (`DRAGON_TALK`).
- `src/guest.js`: storia dell'ospite Grifo.
- `src/game.js`: frasi in battaglia degli eroi (campo `q` in `HEROES`) e notizie del menu (`NEWS`).

Formato di una battuta: `['idParlante','testo']`. Un nuovo parlante va aggiunto a `SPK` e ha bisogno di un ritratto: questo è lavoro per l'area Grafica.

## Stato attuale (bibbia)
**Premessa:** le Pietre Spirituali sono andate in frantumi. Senza di loro gli elementi impazziscono. Dietro il furto c'è **il Collezionista**, che appare anche come «Signore senza volto» ed «Eco del Collezionista». Lo aiuta **Gnocco**, aiutante goffo con una gag in ogni capitolo.

**Squadra iniziale (4 eroine):**
- **Brace**, Guerriero di fuoco: impulsiva, «chi devo prendere a spadate?».
- **Aurea**, Ladro di luce: ironica, ladra.
- **Silvana**, Arciere di terra: legata alla natura.
- **Nerea**, Maga dell'acqua: razionale, punge.

La guida è il **Gufo Lumen**.

**Capitoli:**
1. Valle delle Lucciole (boss Treant antico)
2. Vulcano di Brace (Drago elementale)
3. Isole del Cielo (Treant di cristallo)

Dal capitolo 3 si aprono i portali verso altri mondi:
4. Roma imperiale
5. Egitto dei faraoni
6. Grecia antica
7. Giappone feudale
8. Città di Hoshizora (anime)
9. Metropoli degli Eroi (supereroi)
10. Megalopoli di Neon (cyberpunk)
11. Stazione Orbitale Aurora (futuro), dove si affronta il Signore senza volto

**Reclute (una per mondo):**
- Sir Bramante (cap. 1, Guerriero): cavaliere vanaglorioso.
- Giulio Cesare (4, Guerriero).
- Cleopatra (5, Maga).
- Elena (6, Ladro).
- Tomoe Gozen (7, Arciere).
- Kaori (8, Guerriero).
- Rancore (9, Ladro): antieroe dark.
- Vipra (10, Maga): hacker.
- IX-9 (11, Arciere): robot che parla per percentuali.

**Ospite:** Grifo, uomo-tasso di pietra, Guerriero, nella Tana del Tasso (evento speciale).

**Altri personaggi:** il drago **Splendore**, legato ai desideri.

**Numeri:** 69 livelli con dialoghi, 362 battute, 29 parlanti.

**Tono:** avventura leggera e ironica, battute brevi (massimo 2 righe sul telefono), citazioni famose del contesto usate di rado e con ironia, personaggi storici reali trattati con rispetto.

## Direzione decisa (8 dicembre 2026)
La storia diventa ramificata, con scelte che pesano, morti possibili e più finali. Tutto è nella **[bibbia della storia](bibbia-storia.md)**: temi, personaggi, segreti, variabili delle scelte, finali, mappa dei dilemmi e regole di scrittura.

**Come si scrive, senza sprecare crediti:**
1. **Bibbia e struttura** (qui, con Claude): personaggi, relazioni, dilemmi, finali. Ogni modifica parte dalla bibbia.
2. **Struttura dei bivi in Ink** (strumento gratuito per storie a scelte: variabili, affinità, segnalini). Si scrive un file `.ink` per mondo e poi lo si collega al gioco.
3. **Bozze dei dialoghi dei singoli rami** con un modello più economico (un modello Claude leggero, oppure ChatGPT o Gemini). Al modello si dà la bibbia e la scheda del ramo da scrivere.
4. **Revisione e inserimento** (qui): coerenza con la bibbia, lunghezze, tono, inserimento nel gioco e test.

**Struttura (8 dicembre 2026):**
- [epoche.md](epoche.md): filone principale, 50 epoche storiche.
- [filler.md](filler.md): 50 mondi filler di fantasia.
- I capitoli 1-3 (Valle, Vulcano, Isole) restano come **prologo-tutorial**: insegnano il gioco e introducono la storia.
- Gli altri mondi già presenti nel gioco, compresa la Tana del Tasso di Grifo, sono nella **sezione Bonus** e fuori dalla storia principale.
- Nel gioco attuale i capitoli 1-11 restano giocabili finché la nuova storia non viene costruita.

## Regole dell'area
- Ogni battuta sta in 2 righe a schermo (circa 140 caratteri) e ogni scambio ha al massimo 5-6 battute prima della battaglia.
- Le citazioni devono essere di pubblico dominio (storiche, proverbi, classici), al massimo una per livello.
- I testi non spiegano le regole di gioco: quelle vanno nei tutorial e nelle schede, che sono dell'area Meccaniche.
- Ogni nuovo personaggio deve avere nome, ruolo, classe (con colore coerente) e una frase tipica.

## Backlog
- [ ] Il Bestiario delle carte mostri potrebbe avere una riga di descrizione per ciascun mostro, da scrivere insieme alle nuove illustrazioni dell'area Grafica.
- [ ] Dare una piccola cornice narrativa alla torre degli Inferi (chi la custodisce, perché cambia ogni settimana): oggi c'è solo il testo del pannello.
- [ ] Verificare la coerenza dei nomi e degli elementi dopo il cambio di colori (Bramante, Rancore, IX-9 e Grifo hanno cambiato elemento).
- [ ] Rileggere tutti i dialoghi per lunghezza delle battute e ripetizioni.

## Registro
- 2026-12-08: prologo-tutorial (capitoli 1-3) scritto con Gemini, rivisto e inserito nel gioco: 21 livelli con nuovi titoli e dialoghi, dilemma `villaggio_salutato`, 3 scene del menu Trama, 3 Ricordi per eroina. Correzioni: concordanze, e «ex allievo» al livello 1.6 è diventato «vecchio gufo», per non svelare troppo presto ciò che il 3.6 rivela.
- 2026-12-08: scritta la prima versione della bibbia della storia (storia ramificata, temi adulti, più finali).
- 2026-12-08: testi spostati da `game.js` a `src/story.js`, senza modifiche al contenuto (verificato identico).
