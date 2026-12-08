# Come lavoriamo su Legami di Pietra

Il gioco è diviso in tre aree, ognuna con un proprio documento che fa da "bibbia" (stato attuale, regole, cose da fare):

1. **[Storia](storia.md)**: personaggi, mondi, trama, dialoghi, tono.
2. **[Grafica](grafica.md)**: stile, immagini, interfaccia, animazioni, accessibilità visiva.
3. **[Meccaniche](meccaniche.md)**: battaglia, classi, equipaggiamento, progressione, economia, eventi, salvataggi.

Le regole comuni di qualità, con le fonti, sono in **[linee-guida.md](linee-guida.md)**. Le istruzioni operative per Claude sono in `CLAUDE.md` nella cartella principale.

## Una conversazione per area
Apri una conversazione separata per ogni area e lasciala dedicata a quella. Così il contesto resta pulito e ogni conversazione ricorda solo ciò che serve.
Per iniziare, incolla il messaggio dell'area:

- **Storia**: «Lavoriamo sulla STORIA di Legami di Pietra (repo enriPD13/legami-di-pietra). Leggi CLAUDE.md e design/storia.md, poi dimmi lo stato e le prossime cose da fare.»
- **Grafica**: «Lavoriamo sulla GRAFICA di Legami di Pietra (repo enriPD13/legami-di-pietra). Leggi CLAUDE.md e design/grafica.md, poi dimmi lo stato e le prossime cose da fare.»
- **Meccaniche**: «Lavoriamo sulle MECCANICHE di Legami di Pietra (repo enriPD13/legami-di-pietra). Leggi CLAUDE.md e design/meccaniche.md, poi dimmi lo stato e le prossime cose da fare.»

Regola d'oro: **una sola conversazione alla volta pubblica modifiche**. Se due aree lavorano in parallelo, ognuna fa `git pull` prima di iniziare e prima di pubblicare.

## Progetto su Claude (facoltativo)
Un Progetto su claude.ai può raccogliere le tre conversazioni e dare a tutte le stesse istruzioni. Va creato a mano (Claude non può crearlo da sé):
1. Su claude.ai: *Progetti → Nuovo progetto*, nome «Legami di Pietra».
2. Nelle istruzioni del progetto incolla:
   > Progetto del gioco Legami di Pietra (repo GitHub enriPD13/legami-di-pietra). All'inizio di ogni conversazione aggiungi il repository, leggi CLAUDE.md e il documento dell'area indicata dall'utente in design/. Il repository è l'unica fonte di verità: aggiorna sempre il documento dell'area a fine lavoro. Rispondi in italiano.
3. Non caricare copie dei documenti come file del progetto: si disallineerebbero dal repository.
4. Le conversazioni di un progetto possono avere una memoria separata da quella generale: si sceglie nelle impostazioni del progetto.
5. Verifica che dentro il progetto siano disponibili gli strumenti che usiamo (repository GitHub, terminale, browser per Perchance). Se non lo sono, continua con conversazioni normali usando i messaggi di avvio qui sopra: il risultato è lo stesso.
