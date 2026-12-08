# Legami di Pietra — istruzioni per Claude

Gioco web (puzzle RPG a gemme esagonali) per iPhone, remake originale ispirato a Spirit Stones.
Autore: Enrico. Si lavora e si risponde **in italiano**.

## Lo sviluppo è diviso in tre aree
Ogni sessione lavora su **una sola area**. All'inizio leggi questo file e poi il documento dell'area:

| Area | Documento | File principali |
|---|---|---|
| 1. Storia | `design/storia.md` | `src/story.js`, testi in `src/dragon.js`, `src/guest.js`, frasi `q` e `NEWS` in `src/game.js` |
| 2. Grafica | `design/grafica.md` | `src/style.css`, `src/icons.js`, `src/fx.js`, `docs/img/`, `art-raw/`, `tools/make_*.py`, `tools/cut_*.py` |
| 3. Meccaniche | `design/meccaniche.md` | `src/game.js`, `src/battle.js`, `src/gear.js`, `src/evo.js`, `src/energy.js`, `src/hell.js`, `src/daily.js`, `src/supreme.js`, `src/balance.js`, `src/curves.json`, `tools/sim/` |

Se una richiesta tocca un'altra area, falla pure, ma annotalo nel documento di quell'area (sezione "Registro").
Le regole di qualità comuni sono in `design/linee-guida.md` (checklist con fonti).

## Regole fisse (valgono per tutte le aree)
- Eroine glamour e adulte, petto e inguine sempre coperti. Chibi mai sessualizzati. Kaori sempre completamente vestita.
- Nessun personaggio protetto da copyright (niente somiglianze con Batman, Iron Man, Wolverine ecc.).
- In battaglia gli eroi guardano a destra.
- Colori delle classi, sempre: **Guerriero rosso, Ladro giallo, Mago blu, Arciere verde** (indipendente dalla posizione in formazione).
- Citazioni famose nei dialoghi: solo di pubblico dominio, con ironia e senza esagerare.

## Flusso di lavoro dopo ogni modifica
1. `git pull` prima di iniziare (altre sessioni possono aver lavorato su altre aree).
2. Modifica i file in `src/` (mai `docs/index.html` a mano).
3. `python3 tools/build.py` e `tools/test/run.sh` (test automatici con Playwright).
4. Commit e push su `main` (repo `enriPD13/legami-di-pietra`), poi di nuovo `python3 tools/build.py` e commit "build" perché il numero di versione dipende dal numero di commit.
5. Pubblica l'anteprima su Claude: artifact "Legami di Pietra" (slug `5497aa19-882c-4078-af1f-f058e624ec8a`) con `publish_files`, di solito solo `index.html`. Limite 512 file: se si aggiungono immagini, toglierne di obsolete.
6. Aggiorna il documento dell'area: stato, backlog e una riga nel Registro.

## Come è montato il gioco
`tools/build.py` unisce in `docs/index.html`: `head.html` (con `style.css` al posto di `/*@STYLE*/`) + `game.js` (con `story.js` al posto di `/*@STORY*/`) + gli altri file JS in ordine fisso.
`--test` produce `build/test.html` con agganci per i test (`__ev`, `__show`, `__start`, `__finish`, `__NOENERGY`, `__NODRAGON`).
Il salvataggio è in `localStorage` alla chiave `valle-lucciole-v1`; ogni modifica alla struttura dei dati richiede una migrazione (vedi `migItems`, `mig7`, `S.it3` in gear.js).
