# AGENTS.md — artigianato-digitale

Se sei un assistente IA che riprende il lavoro qui, **prima di tutto leggi** il
file di consegna comune:
https://github.com/danilodauria/danilodauria.github.io/blob/main/HANDOFF.md

Regola fondamentale: **non riscrivere, rinominare o rifattorizzare ciò che
funziona.** Prima un piano dettagliato, poi la conferma di Danilo, poi il codice.

## In questo repository

- **Cos'è**: app statica (PWA) offline, della stessa famiglia di Naturopata
  Digitale, Psicologo Digitale, Tutor Digitale e Professore Digitale.
- **Leggi nell'ordine**: README.md → ultimi commit (`git log --oneline -30`) →
  il resto della cartella.
- **Verifica prima e dopo ogni modifica**: `node tests/verify.cjs` (dati,
  rendering delle viste, ricerca e Neura). `npm test` esegue la stessa verifica:
  se fallisce per strumenti non installati, non è colpa della tua modifica, ma
  dillo.
- **Robot attivi**: Pagine (push su main). Non modificarli.
- **Da sapere**: per un commit di sola consegna scrivi `[skip ci]` nel
  messaggio.

Dopo il lavoro aggiungi una riga al registro:
https://github.com/danilodauria/danilodauria.github.io/blob/main/HANDOFF-REGISTRO.md

## Procedura permanente di miglioramento

- **Una idea alla volta**: implementarla, verificarla con `npm test`, alzare la
  versione se cambiano testi, interfaccia o contenuti (in `package.json`,
  `sw.js`, `index.html` e `versioni.html`), poi creare il backup.
- **Versione completa**: quando la versione è pronta e verificata, dare a Danilo
  il collegamento all'archivio con il suo `.sha256.txt` dentro `artifacts/`.
- **Pubblicazione**: solo con autorizzazione esplicita di Danilo per quella
  versione. `.deploy` non si versiona.

## Attribuzione

Tutto il lavoro è di **Danilo D'Auria**. I commit non portano firme di
strumenti, co-autori o righe promozionali. I crediti nei testi, nei PDF e nelle
pagine restano quelli dell'autore.
