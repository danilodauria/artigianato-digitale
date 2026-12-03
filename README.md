# Artigianato Digitale

**Le mani conoscono il mestiere, la testa lo fa durare.** Otto botteghe da
studiare con calma — legno, ferro, idraulica, elettrico, muratura, restauro,
ceramica e laboratorio digitale — con schede di *storia, presente e futuro*,
materiali, lavorazioni, sicurezza, ripasso con carte, quiz con spiegazioni e
**attestato finale** stampabile. Tutto in italiano, senza account, senza
pubblicità e funzionante anche offline.

**Online:** [danilodauria.github.io/artigianato-digitale](https://danilodauria.github.io/artigianato-digitale/)

> Un progetto indipendente di **Danilo D'Auria** · un progetto **FeniceOS**.

---

## Che cosa è

Artigianato Digitale è una **PWA statica** (HTML, CSS, JavaScript, senza
dipendenze a runtime) dedicata ai mestieri artigiani e alla loro trasmissione.
Nasce dall'esperienza di un **diploma di maestro d'arte** ed è pensato per
scuole, corsi, botteghe e **centri anziani**. Segue lo stesso schema dei
progetti Professore Digitale, Consulente Digitale, Il Grande Quiz, Psicologo
Digitale e Naturopata Digitale: contenuti chiari, strumenti semplici, nessun
tracciamento, uso anche senza Internet.

Non è un manuale professionale e non abilita a lavori soggetti ad
autorizzazione. È un'opera divulgativa che prova a mettere insieme
**tradizione, tecnica e sicurezza**.

## Che cosa contiene

| Sezione | Contenuto |
|---|---|
| **Botteghe** | 8 percorsi: falegnameria, fucina, idraulica, impianti elettrici, muratura, restauro, ceramica e laboratorio digitale. |
| **Schede** | 40 schede, ognuna con storia, presente, futuro e punti da ricordare. |
| **Materiali** | La materia del mestiere: proprietà, difetti, scelta e conservazione. |
| **Lavorazioni** | I gesti e le tecniche, spiegati con il perché e con la sicurezza. |
| **Antichità e restauro** | Diagnosi, pulitura, consolidamento, reversibilità e rispetto dell'opera. |
| **Artigianato digitale** | CAD, taglio laser, stampa 3D, scansione, fotogrammetria e archivio di bottega. |
| **Sicurezza** | Rischi, DPI, formazione obbligatoria e limiti dei contenuti. |
| **Ripasso** | Carte giratevoli e ripasso lampo per fissare i concetti. |
| **Quiz** | 48 domande con spiegazione immediata e punteggio migliore salvato in locale. |
| **Fascicolo** | Copertina, tutte le schede di una bottega, ripasso lampo e quiz con soluzioni, impaginato per la stampa A4. |
| **Attestato** | Con almeno il 70% si genera un attestato con nome, percorso, punteggio e codice di verifica. |
| **Corsi** | Quattro format per scuole, associazioni, botteghe e centri anziani. |
| **Neura** | Assistente locale: spiega, cerca, riassume e propone quiz. |

## Neura, l'assistente locale

Neura **non è un modello linguistico generativo** e non chiama servizi esterni.
È un motore di conoscenza locale composto da:

- un indice di ricerca pesato su botteghe, schede, materiali, lavorazioni,
  restauro, sicurezza e quiz;
- un riconoscimento degli intenti (spiegazione, ricerca, sicurezza, quiz);
- regole esplicite che rimandano alle schede del programma;
- la lettura ad alta voce delle risposte, con volume regolabile.

Quando non trova una risposta affidabile, **lo dice**. È una scelta di progetto:
meglio un assistente che ammette i limiti che una macchina che sembra sapere
tutto. Tutte le risposte restano sul dispositivo e non vengono registrate.

## Sicurezza e deontologia

- Il programma è **educativo**: non sostituisce norme, manuali o formazione
  obbligatoria.
- Le indicazioni di sicurezza sono generali: valgono sempre la valutazione dei
  rischi e il manuale delle macchine della tua azienda.
- Una pagina intera è dedicata ai **limiti dei contenuti** e alle autorizzazioni
  per impianti, strutture e beni culturali.
- Neura non sostituisce un maestro, un professionista abilitato o un preposto.

## Usarlo online

Il programma è pensato per GitHub Pages:

```
https://danilodauria.github.io/artigianato-digitale/
```

La prima apertura salva l'applicazione nella cache del browser. Le aperture
successive funzionano anche senza connessione.

## Usarlo offline

### Installazione come app

- **Android (Chrome)**: menu ⋮ → *Installa app* (oppure *Aggiungi alla
  schermata Home*).
- **iPhone / iPad (Safari)**: *Condividi* → *Aggiungi alla schermata Home*.
- **Computer**: usa il pulsante di installazione nella barra degli indirizzi,
  oppure apri `index.html` dal disco.

### Senza installazione

Apri `index.html` in un browser: non serve build, non serve server, non serve
connessione. Il programma funziona da disco.

## Struttura

```
index.html                  pagina unica (router a hash)
versioni.html               storia delle versioni
manifest.webmanifest        PWA
sw.js                       service worker
assets/css/styles.css       stile unico, stampa inclusa
assets/css/stampa.css        fascicolo stampabile (A4 verticale)
assets/js/data-botteghe.js  botteghe 1–4
assets/js/data-botteghe-2.js botteghe 5–8
assets/js/app.js            nucleo: stato, router, utilità
assets/js/app-views.js      home, catalogo, corso, ripasso, attestato, corsi, licenze
assets/js/app-quiz.js       quiz delle botteghe
assets/js/app-fascicolo.js   fascicolo stampabile (copertina, schede, quiz)
assets/js/neura.js          motore di conoscenza locale
assets/js/app-neura.js      interfaccia di Neura
assets/js/cerca.js          ricerca rapida
assets/js/app-voce.js       lettura ad alta voce
assets/js/app-status.js     barra di stato
assets/js/app-init.js       avvio ed eventi globali
tests/verify.cjs            verifica senza browser
```

Per aggiungere una bottega: aggiungi l'oggetto allo stesso schema in uno dei
file `assets/js/data-botteghe*.js`, includi i nuovi file in `index.html` e in
`sw.js`, poi esegui `npm test`.

## Dati e privacy

Il programma non ha server e non invia nulla: nome, progressi e attestati restano
nel `localStorage` del browser. Cancellando i dati del sito si cancella tutto.
Nessun cookie, nessun tracciamento, nessuna analytics. Ricerca e Neura lavorano
sul dispositivo.

## Verifiche

```
npm install
npm test
```

La verifica controlla i dati (8 botteghe, 40 schede, 48 domande), il rendering
delle viste, la ricerca, il quiz completo, l'attestato e il fascicolo stampabile
(copertina, schede, ripasso lampo, quiz con soluzioni).

## Versioni

La versione corrente è **1.0.1** e compare nel piè di pagina, in
`package.json`, in `sw.js` e in [versioni.html](versioni.html). Cambia in tutte
queste sedi con ogni aggiornamento.

## Licenze

Codice **MIT**, contenuti didattici **CC BY-SA 4.0**. Nessuna immagine o testo
di terzi. Dettagli in [LICENSE](LICENSE) e
[LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Avvertenze

I contenuti sono didattici e non sostituiscono norme vigenti, manuali dei
produttori, formazione obbligatoria o giudizio di un professionista. Su impianti,
strutture e beni culturali tutelati servono qualifiche e autorizzazioni di legge.
