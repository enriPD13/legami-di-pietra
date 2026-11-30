# Legami di Pietra

Puzzle RPG a gemme esagonali giocabile dal browser, pensato per smartphone (iPhone e Android).
Ispirato alle meccaniche di un gioco mobile ormai chiuso: tutta la grafica, la storia e i personaggi sono originali.

**Gioca:** apri la pagina GitHub Pages del repository dal telefono, poi *Condividi → Aggiungi a schermata Home* (iPhone)
o *Installa app* (Android) per averlo a schermo intero come un'app. I salvataggi restano nel browser del telefono.

## Contenuti
- 11 capitoli da 6 livelli ciascuno, con boss finale e storia a dialoghi
  (Valle delle Lucciole, Vulcano di Brace, Isole del Cielo, Roma, Egitto, Grecia, Giappone feudale,
  Hoshizora, Metropoli degli Eroi, Megalopoli di Neon, Stazione Orbitale Aurora)
- Board a 32 gemme, blocchi abilità (spada, bomba, frecce, pozione) e versioni Super, combo
- Meccaniche speciali nei capitoli 4–11: gemme bloccate, gemme a tempo, barriere
- Squadra di 4 eroine con abilità attive, livelli, evoluzione fino a 6 gradi, equipaggiamento e Bottega

## Struttura
| Cartella | Contenuto |
|---|---|
| `docs/` | **Il gioco pubblicato** (GitHub Pages): `index.html`, `img/`, manifest per l'installazione |
| `src/` | Sorgenti: `head.html` (HTML+CSS), `game.js` (dati, storia, menu), `battle.js` (motore di battaglia), `gems.js`, `icons.js`, `curves.json`, `assets.json` |
| `tools/` | `build.py` (monta il gioco), `cut_sprite.py` (scontorna i nemici), `make_map.py` (prepara le mappe), `flip.txt` |
| `art-raw/` | Immagini originali prima della lavorazione (sprite su fondo bianco, mappe intere, posizioni dei livelli) |

## Modificare il gioco
1. Modifica i file in `src/`
2. `python tools/build.py` → rigenera `docs/index.html`
3. Fai commit e push: GitHub Pages si aggiorna da solo in un minuto

Nuovo nemico: genera l'immagine su fondo bianco, salvala in `art-raw/sprites/spr_<nome>.png`,
poi `python tools/cut_sprite.py <nome>` (se guarda a destra aggiungi il nome a `tools/flip.txt`).
Servono Python 3 con `pillow`, `numpy`, `scipy`.

## Attivare GitHub Pages
Settings → Pages → *Deploy from a branch* → branch `main`, cartella `/docs` → Save.
