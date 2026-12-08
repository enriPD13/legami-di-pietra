# Area 2 — Grafica

Tutto ciò che il giocatore vede: stile delle immagini, interfaccia, animazioni, leggibilità e accessibilità visiva.

## File di questa area
- `src/style.css`: tutto lo stile dell'interfaccia. La build lo inserisce in `head.html` al posto di `/*@STYLE*/`.
- `src/head.html`: struttura HTML delle schermate (menu, barra in basso, pannelli).
- `src/icons.js` (icone), `src/gems.js` (disegno delle gemme), `src/fx.js` (effetti).
- Disegno della battaglia in `src/battle.js`: funzioni `scene`, `draw` e `fit`. È condiviso con l'area Meccaniche.
- `docs/img/`: immagini pubblicate.
- `art-raw/`: immagini originali prima della lavorazione.
- Strumenti in `tools/`:
  - `make_heroes.py`: carte e chibi delle eroine. `HFLIP` per girarle a destra, `FACE` per il ritaglio del volto.
  - `make_dialog_chibi.py`: ritratti nei dialoghi.
  - `make_portraits.py`, `cut_portraits.py`: ritratti.
  - `cut_sprite.py`: scontorno dei nemici. Se il nemico guarda a destra va aggiunto a `flip.txt`.
  - `make_map.py`: mappe dei mondi.
  - `make_supreme.py`: illustrazioni delle Suprema.
  - `make_variants.py`: carte Variante.
  - `make_orbs.py`: pulsanti tondi del menu.
  - `make_chibi.py`: chibi.
  - `add_items.py`: immagini degli oggetti.

## Stato attuale (bibbia)
**Stile:**
- Carte delle eroine in stile glamour.
- Chibi per le battaglie e i dialoghi.
- Eroi maschili con armature classiche.
- Sfondi illustrati in stile fantasy o anime.
- Interfaccia viola scuro e oro, con i font Cinzel per i titoli e Nunito per i testi.

**Colori delle classi** (anche gemme, cornici e anelli): Guerriero rosso `#ff5a2a`, Ladro giallo `#ffc531`, Mago blu, Arciere verde.

**Immagini presenti:**
- 13 sfondi, 28 immagini di eroi tra carte e chibi, 15 ritratti per i dialoghi, 21 ritratti.
- 62 sprite di nemici, 8 illustrazioni, 13 Suprema, 26 Varianti 1.
- 319 oggetti, 8 mappe, 4 sfere del menu.

**Generazione delle immagini:**
- Si usa Perchance nel browser, con un'immagine per generazione per risparmiare crediti.
- Scelta tra le proposte: la più sexy per le donne (sempre entro le regole), la più aggressiva per gli uomini.
- Gli oggetti vengono ritagliati a 240×360.
- Canva è un'alternativa quando ci sono crediti.

**Layout:**
- Lo sfondo occupa tutto lo schermo e la barra in basso è bassa e trasparente.
- In battaglia la griglia di gemme sta in fondo e lo spazio in più va alla scena (variabile `DYT` in `battle.js`).

**Limite dell'anteprima su Claude:** al massimo 512 file pubblicati. Oggi sono circa 447.

## Regole dell'area
Le regole fisse sono in `CLAUDE.md`: eroine adulte e coperte, chibi non sessualizzati, Kaori vestita, niente personaggi protetti, eroi rivolti a destra. In più:
- Le immagini dei personaggi devono essere coerenti tra carta, chibi e ritratto, con stessi colori e stesso costume.
- Le soglie di leggibilità sono in `linee-guida.md`, ambito 2:
  - target toccabili di almeno 44×44 pt;
  - testo di almeno 11 pt (17 pt per il testo normale);
  - contrasto del testo almeno 4,5:1;
  - sopra gli sfondi illustrati il testo va su una velatura scura.
- Rispettare `prefers-reduced-motion` per animazioni lunghe o lampeggianti, con al massimo 3 lampi al secondo.

## Backlog
- [ ] **Accessibilità per daltonici:** le gemme si distinguono solo per colore, e rosso e verde si confondono. Serve un simbolo per ogni colore dentro la gemma (es. fiamma, goccia, foglia, stella) e lo stesso simbolo negli anelli degli eroi. *(linee guida WCAG 1.4.1 e GAG)*
- [ ] **Carte dei mostri:** illustrazioni vere, coerenti con i chibi, al posto dei chibi nelle carte da collezione del Bestiario.
- [ ] **6 immagini mancanti** del set raro di Aurora: oggetti 2151, 2152, 2153, 2156, 2157, 2159.
- [ ] **Suprema di Grifo:** illustrazione `sup_grifo.jpg`. Grifo ora è rosso (Guerriero): l'illustrazione va su toni fuoco.
- [ ] Controllo delle dimensioni dei pulsanti e dei testi piccoli in tutte le schermate (sotto 44 pt e sotto 11 pt).
- [ ] Spazio nuovo in alto nella battaglia: decidere quali elementi aggiungere (meteo, compagni, nome del mondo, indicatori).
- [ ] Verificare sul telefono vero i margini della barra in basso e della battaglia.

## Registro
- 2026-12-08: CSS spostato da `head.html` a `src/style.css`, senza modifiche (build identica).
- 2026-12-03: barra in basso più bassa e trasparente; battaglia con griglia in fondo e scena più alta.
