# Area 3 — Meccaniche

Come funziona il gioco: battaglia, classi, progressione, equipaggiamento, economia, eventi, salvataggi.

## File di questa area
- `src/game.js`: dati di base.
  - `HEROES`, `EL`/`CLS`, oggetti (`GWORLD`, `ITEMS`), nemici (`EN`), livelli (`STAGES`).
  - Salvataggio: `load`, `save`, migrazioni. Calcolo delle statistiche (`stats`).
  - Menu e schermate.
- `src/battle.js`: motore della battaglia.
  - Griglia di gemme, catene, abilità, ondate, nemici, `finish`.
  - Loop a passo fisso: `loop` e `FSTEP`.
- `src/gear.js`: equipaggiamento, poteri delle armi rare (`WABIL`), set (`SETB`, `SETAB`), completi per classe.
- `src/evo.js`: evoluzioni e valore degli oggetti.
- `src/energy.js`: energia.
- `src/daily.js`: missioni giornaliere.
- `src/hell.js`: Porta degli Inferi.
- `src/supreme.js`: Suprema.
- `src/dragon.js`: desideri del drago.
- `src/diamonds.js`, `src/variant.js`, `src/cards.js`: valute, carte e album.
- `src/balance.js`, `src/curves.json`, `tools/sim/`: bilanciamento e simulazioni.
- Test: `tools/test/` (lanciare `tools/test/run.sh`).

## Stato attuale (bibbia)
- **Battaglia:**
  - griglia di 32 gemme esagonali a 4 colori, catene di almeno 3 gemme dello stesso colore;
  - blocchi abilità (spada, bomba, frecce, pozione), gemma arcobaleno;
  - ostacoli dal capitolo 4: gemme bloccate, a tempo, barriere;
  - la squadra ha una vita comune;
  - i nemici attaccano a turni (contatore);
  - ogni nemico può avere una debolezza a un colore (`weak`): il danno di quel colore vale ×1,5. Ogni mondo ha una debolezza principale (`wk`) e una seconda presa da `NX_EL`.
  - `ensureMove` garantisce sempre una mossa.
- **Classi e colori:** Guerriero rosso (fuoco), Mago blu (acqua), Arciere verde (terra), Ladro giallo (luce). Il colore deriva sempre dalla classe (`CLS_EL`).
- **Eroi:** 4 iniziali, 9 reclute (una per mondo, servono stelle), 1 ospite (Grifo).
  - Livelli fino a 30, evoluzione in 6 gradi, carte Variante e Corona, Suprema.
- **Equipaggiamento:**
  - 22 oggetti per mondo, 242 in totale.
  - Ogni mondo ha un completo base e uno raro, ognuno assegnato a una classe che ruota: `setCls`.
  - Ogni completo ha 4 armi (una per classe) e 7 pezzi d'armatura.
  - Un pezzo di un'altra classe vale la metà e non attiva poteri né bonus del set.
  - Bonus del set: 3 pezzi difesa +3%, 5 pezzi critico +6%, 8 pezzi potere del set.
- **Progressione:** 11 capitoli da 7 livelli (77), stelle per livello, energia per giocare (3-5 a livello, rimborso in caso di sconfitta).
- **Economia:** oro, diamanti, chiavi e clessidre. Tutto si ottiene solo giocando: non ci sono acquisti con soldi veri. Buste delle carte, desideri del drago, missioni giornaliere.
- **Porta degli Inferi:**
  - torre settimanale di 10 piani (2/3/4 ondate);
  - la vita si conserva con +20% tra un piano e l'altro;
  - se perdi o ti fermi, si ricomincia dal piano 1; 6 di energia per corsa;
  - oro a ogni piano, premi del record ai piani 3/5/7/9, Variante 1 al piano 10.
- **Salvataggio:** `localStorage`, chiave `valle-lucciole-v1`, versione `v:1`, migrazioni a flag (`it2`, `it3`, `st7`).

## Regole dell'area
- Ogni modifica ai dati salvati richiede una migrazione testata su un salvataggio vecchio.
- Il bilanciamento si verifica con `tools/sim/` e con i test prima di pubblicare.
- Una sconfitta non deve punire due volte: per questo c'è il rimborso dell'energia (`linee-guida.md`, ambito 4).
- Per probabilità, ricompense ed eventi si seguono le regole dell'ambito 4 di `linee-guida.md`. Diventano obbligatorie se un giorno si aggiungono acquisti veri.

## Backlog (dalla checklist delle linee guida)
- [ ] **Critico: salvataggio corrotto.** Se il JSON salvato non si legge, `load()` riparte da zero e al primo `save()` cancella i progressi. Serve una copia di riserva (es. chiave `…-bak`) e il recupero da quella.
- [ ] **Errori di salvataggio silenziosi:** `save()` ignora gli errori (es. memoria piena). Va avvisato il giocatore.
- [ ] **Cancellazione dopo 7 giorni su Safari:** Safari cancella i dati dei siti non aperti da 7 giorni, mentre le app aggiunte alla schermata Home sono più protette. Servono:
  - un invito ad aggiungere il gioco alla Home;
  - `navigator.storage.persist()`;
  - un'esportazione/importazione del salvataggio (codice da copiare).
- [ ] Gestore globale degli errori (`window.onerror`): mostra un messaggio invece di bloccare il gioco.
- [ ] **Inferi:** valutare un piccolo premio di consolazione per chi arriva lontano senza finire, e controllare che il piano 10 sia superabile in una settimana da un giocatore gratuito bravo (*"premio raggiungibile"*, ambito 4).
- [ ] Misurare, per ogni livello, quanti tentativi servono (simulazioni) e rendere la difficoltà a dente di sega: un livello facile dopo ogni boss.
- [ ] Probabilità delle buste e dei desideri: mostrarle nel gioco (trasparenza) e valutare una protezione contro le serie sfortunate (pity).
- [ ] **Storia ramificata (dalla bibbia):** variabili di affinità, segnalini e bilancia Libertà↔Custodia nel salvataggio, con migrazione. Le scelte sono definitive, non si ricarica un capitolo.
- [ ] **Nuovo ciclo (Nuova partita+):** a storia finita si ricomincia con i nemici calibrati sul livello della squadra e con ricompense proporzionate (esperienza, oggetti, oro). Scelte e segnalini si azzerano; squadra, carte e oggetti restano.
- [ ] **Menu Trama** sbloccato solo giocando; un personaggio morto non si può usare in Storia ma resta usabile nelle altre modalità.
- [ ] **Budai, il Monaco Ridente:** guida spirituale del filone storico, con un ruolo di gioco marcato come il drago Splendore (es. «illuminazioni» o benedizioni periodiche). Da progettare insieme all'area Storia.
- [ ] Revisione completa del codice rispetto all'ambito 1 di `linee-guida.md`.

## Registro
- 2026-12-08: corretto «Azzera progressi». Il salvataggio nuovo non aveva l'elenco dei dialoghi visti, quindi il primo livello non partiva. Ora l'azzeramento ricarica la pagina.
- 2026-12-08: sistema della storia ramificata (`src/scelte.js`): stato `S.sto` (segnalini, affinità, bilancia, dilemmi fatti), battute con condizione, schermata dei dilemmi con penalità automatica di affinità, menu Trama nella barra laterale, Ricordi nella scheda delle eroine, ostacoli del tutorial nei livelli 2-1, 2-2, 2-3, 3-4, 3-6, 3-7.
- 2026-12-08: mappa: non compare più il «Capitolo G/H» dopo Ospiti o Inferi; dopo un livello la mappa torna sul capitolo appena giocato invece che sull'ultimo aperto (test `tools/test/mappa.py`).
- 2026-12-08: test automatici spostati in `tools/test/`.
- 2026-12-03: completi per classe; Porta degli Inferi; colori legati alla classe.
