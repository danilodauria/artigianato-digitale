/* ==========================================================================
   Artigianato Digitale · viste
   Home, catalogo, corso, ripasso, attestato, corsi, licenze.
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

(function () {
  "use strict";

  const A = NP.app;
  const views = A.views;
  const esc = A.esc;
  const numero = A.numero;

  /* --------------------------------------------------------------------------
     Componenti condivisi
     -------------------------------------------------------------------------- */

  function cardBottega(m) {
    const p = A.perc(m.id);
    const v = A.voto(m.id);
    const tono = ((m.numero - 1) % 4) + 1;
    return '<a class="plant-card tone-' + tono + '" href="#/corso/' + m.id + '">' +
      '<div class="plant-card-top">' +
        '<div class="plant-monogram" aria-hidden="true">' + m.icona + '</div>' +
        '<div class="plant-safety badge-dot ' + (v !== null ? "safety-verde" : "safety-giallo") + '">' +
          (v !== null ? "quiz " + v + "%" : "bottega " + numero(m.numero)) +
        '</div>' +
      '</div>' +
      '<div class="plant-card-body">' +
        '<h3>' + esc(m.nome) + '</h3>' +
        '<p class="plant-latin">' + esc(m.claim) + '</p>' +
        '<div class="plant-tags">' +
          '<span class="tag">' + m.schede.length + ' schede</span>' +
          '<span class="tag">' + m.materiali.length + ' materiali</span>' +
          '<span class="tag">' + m.quiz.length + ' quiz</span>' +
        '</div>' +
        '<div class="plant-card-foot">' +
          '<div class="progress-line" role="progressbar" aria-label="Schede lette" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><span style="width:' + p + '%"></span></div>' +
          '<span class="text-small">' + p + '%</span>' +
        '</div>' +
      '</div>' +
    '</a>';
  }

  function progresso(m) {
    const p = A.perc(m.id);
    const v = A.voto(m.id);
    return '<div class="progresso-bottega">' +
      '<div class="progress-line" role="progressbar" aria-label="Schede lette" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><span style="width:' + p + '%"></span></div>' +
      '<p class="text-small" style="margin:.5rem 0 0">' + p + '% delle schede' + (v !== null ? ' · miglior quiz ' + v + '%' : '') + '</p>' +
    '</div>';
  }

  function calloutDati() {
    return '<div class="callout"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>' +
      '<p><strong>Contenuti didattici.</strong> Per interventi reali su impianti, strutture e beni culturali servono qualifica professionale, norme tecniche aggiornate e, dove previsto, abilitazione di legge.</p></div>';
  }

  function riepilogoStat(m) {
    return '<div class="hero-meta">' +
      '<div class="hero-meta-item"><strong>' + m.schede.length + '</strong><span>schede</span></div>' +
      '<div class="hero-meta-item"><strong>' + m.materiali.length + '</strong><span>materiali</span></div>' +
      '<div class="hero-meta-item"><strong>' + m.lavorazioni.length + '</strong><span>lavorazioni</span></div>' +
      '<div class="hero-meta-item"><strong>' + m.quiz.length + '</strong><span>domande</span></div>' +
      '<div class="hero-meta-item"><strong>' + esc(m.durata) + '</strong><span>impegno</span></div>' +
    '</div>';
  }

  /* --------------------------------------------------------------------------
     Home
     -------------------------------------------------------------------------- */

  views.home = function () {
    const botteghe = A.botteghe();
    const oggi = new Date();
    const giorno = Math.floor((oggi - new Date(oggi.getFullYear(), 0, 0)) / 86400000);
    const delGiorno = botteghe.length ? botteghe[giorno % botteghe.length] : null;
    const superati = botteghe.filter((m) => { const v = A.voto(m.id); return v !== null && v >= A.SOGLIA; }).length;

    const elenco = botteghe.map((m) => '<li><b>' + numero(m.numero) + '</b> <a href="#/corso/' + m.id + '">' + esc(m.nome) + '</a> · ' + esc(m.titolo) + '</li>').join("");

    const oggiCard = delGiorno ? '<div class="today-card">' +
      '<div class="today-top"><span>La bottega di oggi</span><span class="today-date">' + esc(A.dataIt()) + '</span></div>' +
      '<h2>' + delGiorno.icona + ' ' + esc(delGiorno.nome) + '</h2>' +
      '<p class="today-latin">' + esc(delGiorno.titolo) + '</p>' +
      '<p class="today-text">' + esc(delGiorno.claim) + '</p>' +
      '<div class="today-tags"><span class="tag">' + delGiorno.schede.length + ' schede</span><span class="tag">' + delGiorno.quiz.length + ' domande</span><span class="tag">' + esc(delGiorno.durata) + '</span></div>' +
      '<div class="today-foot"><a class="btn" href="#/corso/' + delGiorno.id + '">Apri la bottega ' + A.ico("arrow") + '</a><span class="today-hint">cambia ogni giorno</span></div>' +
    '</div>' : "";

    A.page(
      '<section class="hero"><div class="hero-grid">' +
        '<div>' +
          '<p class="eyebrow">Accademia delle Botteghe · edizione 2026</p>' +
          '<h1>Le mani conoscono il mestiere.<br><span class="accent">La testa lo fa durare.</span></h1>' +
          '<p class="lead">Otto percorsi per imparare un mestiere artigiano dall\'essenza della materia al cantiere di domani: schede di storia, presente e futuro, materiali, lavorazioni, restauro, strumenti digitali, ripasso e quiz con attestato finale.</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary" href="#/botteghe">Scegli la tua bottega ' + A.ico("arrow") + '</a>' +
            '<a class="btn btn-secondary" href="#/corsi">Corsi e centri anziani</a>' +
          '</div>' +
          '<div class="hero-meta">' +
            '<div class="hero-meta-item"><strong>' + botteghe.length + '</strong><span>botteghe</span></div>' +
            '<div class="hero-meta-item"><strong>' + botteghe.reduce((n, m) => n + m.schede.length, 0) + '</strong><span>schede</span></div>' +
            '<div class="hero-meta-item"><strong>' + botteghe.reduce((n, m) => n + m.quiz.length, 0) + '</strong><span>domande di quiz</span></div>' +
            '<div class="hero-meta-item"><strong>' + A.SOGLIA + '%</strong><span>per l\'attestato</span></div>' +
          '</div>' +
        '</div>' +
        '<div>' + oggiCard + '</div>' +
      '</div></section>' +

      '<section class="section">' +
        '<div class="section-head"><div><p class="eyebrow">Le botteghe</p><h2>Scegli da dove cominciare</h2></div><a class="section-link" href="#/botteghe">Tutte le botteghe</a></div>' +
        '<p class="lead" style="margin-bottom:1.4rem">Ogni bottega è un percorso completo e autonomo. Il progresso resta salvato su questo dispositivo: puoi interrompere una scheda e riprenderla quando vuoi.</p>' +
        '<div class="plant-grid">' + botteghe.map(cardBottega).join("") + '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="section-head"><div><p class="eyebrow">Il metodo</p><h2>Quattro passi, come in bottega</h2></div><p>La stessa sequenza che un maestro usa con un apprendista: guardare, capire, provare, dimostrare.</p></div>' +
        '<div class="feature-grid">' +
          '<article class="feature"><span class="feature-icon">01</span><h3>Studia la scheda</h3><p>Ogni argomento ha tre tempi: <strong>storia</strong> (da dove viene), <strong>presente</strong> (come si fa oggi), <strong>futuro</strong> (dove sta andando). In fondo trovi i punti da ricordare.</p></article>' +
          '<article class="feature"><span class="feature-icon">02</span><h3>Conosci la materia</h3><p>Materiali e lavorazioni sono spiegati con il perché, non solo con il come: proprietà, difetti, strumenti, gesti corretti e sicurezza.</p></article>' +
          '<article class="feature"><span class="feature-icon">03</span><h3>Ripassa con le carte</h3><p>Le carte di ripasso girano su un lato e sull\'altro: domanda, risposta, memoria. Sono il modo più rapido per fissare i concetti prima del quiz.</p></article>' +
          '<article class="feature"><span class="feature-icon">04</span><h3>Affronta il quiz</h3><p>Sei domande per bottega, con spiegazione immediata. Con almeno il ' + A.SOGLIA + '% di risposte corrette sblocchi l\'attestato finale, stampabile o salvabile in PDF.</p></article>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="section-head"><div><p class="eyebrow">Artigianato digitale</p><h2>Il computer non sostituisce la mano: le dà un\'altra misura</h2></div></div>' +
        '<div class="callout good"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c0-8 3-14 9-18-1 9-5 15-9 18Z"/><path d="M12 22c0-6-2-10-7-13 0 7 3 11 7 13Z"/></svg>' +
          '<p>Disegno CAD, taglio laser, stampa 3D, scansione e fotogrammetria entrano in bottega come nuovi attrezzi. Ogni percorso ha una sezione dedicata agli strumenti digitali del mestiere, spiegati con esempi concreti e senza gergo inutile.</p></div>' +
        '<div class="feature-grid" style="margin-top:1rem">' +
          '<article class="feature"><h3>Disegno e misura</h3><p>Dal disegno tecnico al file pronto per la macchina, con tolleranze e verifiche.</p></article>' +
          '<article class="feature"><h3>Prototipi e ricambi</h3><p>Dime, pezzi introvabili e restauri invisibili: la bottega che si documenta.</p></article>' +
          '<article class="feature"><h3>Archivio digitale</h3><p>Schede di lavorazione, fotografie e misurazioni per non perdere il gesto.</p></article>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="section-head"><div><p class="eyebrow">Dove si impara</p><h2>Un programma per corsi veri</h2></div><a class="section-link" href="#/corsi">Corsi e centri</a></div>' +
        '<div class="feature-grid">' +
          '<article class="feature"><h3>Corso base</h3><p>12 ore in sei incontri: una bottega alla volta, dalla materia alla prima lavorazione guidata.</p><a class="section-link" href="#/corsi">Vedi il programma</a></article>' +
          '<article class="feature"><h3>Laboratorio over 60</h3><p>Percorsi brevi a ritmo lento, con schede stampate e quiz a voce. La memoria del mestiere diventa racconto.</p><a class="section-link" href="#/corsi">Come organizzarlo</a></article>' +
          '<article class="feature"><h3>Restauro e antichità</h3><p>Un modulo trasversale su diagnosi, pulitura, consolidamento e rispetto dell\'opera.</p><a class="section-link" href="#/corso/restauro">Apri il modulo</a></article>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="callout good" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1.2rem;align-items:center">' +
          '<div><p class="eyebrow" style="margin-bottom:.4rem">Il traguardo</p>' +
            '<h2 style="margin-bottom:.3rem">' + (superati > 0 ? 'Hai già ' + superati + (superati === 1 ? ' percorso superato' : ' percorsi superati') : 'Il tuo attestato finale') + '</h2>' +
            '<p class="mb-0">Completa il quiz di una bottega con almeno il ' + A.SOGLIA + '%. L\'attestato riporta il tuo nome, il percorso, il punteggio e un codice di verifica: si stampa o si salva in PDF dal browser.</p></div>' +
          '<div><a class="btn btn-primary" href="#/attestato">Apri l\'attestato</a></div>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="section-head"><div><p class="eyebrow">Programma</p><h2>Le otto botteghe, in fila</h2></div></div>' +
        '<ul class="fact-list">' + elenco + '</ul>' +
      '</section>' +
      '<p class="text-small muted" style="margin-top:2rem">Autore: <strong>Danilo D\'Auria</strong> · versione ' + A.VERSIONE + ' · nessun dato inviato, nessuna pubblicità.</p>'
    );
  };

  /* --------------------------------------------------------------------------
     Catalogo
     -------------------------------------------------------------------------- */

  views.botteghe = function () {
    A.page(
      '<nav class="crumbs" aria-label="Percorso"><a href="#/">Home</a><span aria-hidden="true">/</span><span>Le botteghe</span></nav>' +
      '<div class="page-head"><p class="eyebrow">Catalogo</p><h1>Le otto botteghe</h1>' +
        '<p class="lead">Falegnameria, fucina, idraulica, impianti elettrici, muratura, restauro, ceramica e laboratorio digitale. Ogni percorso contiene più schede, materiali, lavorazioni, sicurezza, ripasso e quiz.</p></div>' +
      '<div class="plant-grid">' + A.botteghe().map(cardBottega).join("") + '</div>' +
      calloutDati()
    );
  };

  /* --------------------------------------------------------------------------
     Corso
     -------------------------------------------------------------------------- */

  function tab(id, testo, attivo) {
    return '<button class="level-tab" type="button" role="tab" id="tab-' + id + '" aria-controls="pan-' + id + '" aria-selected="' + (attivo ? "true" : "false") + '" data-tab="pan-' + id + '">' + testo + '</button>';
  }

  views.corso = function (id) {
    const m = A.trova(id);
    if (!m) return views.nonTrovata();

    const letteOra = m.schede.filter((s) => (A.state.letto[m.id] || []).indexOf(s.id) !== -1);

    const indice = m.schede.map((s, i) => '<li><a href="#scheda-' + s.id + '" data-apri-scheda="' + s.id + '">' + numero(i + 1) + ' · ' + esc(s.titolo) + '</a></li>').join("");

    const schede = m.schede.map((s, i) => {
      const letta = letteOra.some((x) => x.id === s.id);
      return '<details class="scheda" id="scheda-' + s.id + '"' + (i === 0 ? " open" : "") + '>' +
        '<summary><span class="scheda-num">' + numero(i + 1) + '</span><h3>' + esc(s.titolo) + '</h3>' +
          (letta ? '<span class="scheda-letto">letta ✓</span>' : "") +
          '<span class="scheda-freccia" aria-hidden="true">›</span></summary>' +
        '<div class="scheda-corpo">' +
          '<div class="blocchi-tempo">' +
            '<div class="blocco-tempo"><h4>Storia</h4><p>' + esc(s.storia) + '</p></div>' +
            '<div class="blocco-tempo"><h4>Presente</h4><p>' + esc(s.presente) + '</p></div>' +
            '<div class="blocco-tempo"><h4>Futuro</h4><p>' + esc(s.futuro) + '</p></div>' +
          '</div>' +
          '<div class="da-ricordare"><h4>Da ricordare</h4><ul>' + s.punti.map((x) => '<li>' + esc(x) + '</li>').join("") + '</ul></div>' +
          '<div class="azioni-scheda">' +
            '<button class="btn btn-secondary btn-small" type="button" data-letto="' + s.id + '"' + (letta ? " disabled" : "") + '>' + (letta ? "Scheda letta ✓" : "Segna come letta") + '</button>' +
            '<span class="text-small muted">' + esc(m.nome) + ' · scheda ' + numero(i + 1) + ' di ' + numero(m.schede.length) + '</span>' +
          '</div>' +
        '</div>' +
      '</details>';
    }).join("");

    const voci = (elenco, vuoto) => elenco.length ? elenco.map((v, i) => '<div class="voce"><span class="voce-num">' + numero(i + 1) + '</span><h4>' + esc(v.nome) + '</h4><p>' + esc(v.testo) + '</p></div>').join("") : '<p class="muted">' + vuoto + '</p>';

    const restauro = m.restauro ? '<div class="prose">' + String(m.restauro.testo || "").split("\n\n").map((p) => "<p>" + esc(p) + "</p>").join("") + '</div>' +
      '<div class="da-ricordare"><h4>Regole d\'oro</h4><ul>' + (m.restauro.punti || []).map((x) => '<li>' + esc(x) + '</li>').join("") + '</ul></div>' +
      (m.restauro.avviso ? '<div class="callout warn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg><p>' + esc(m.restauro.avviso) + '</p></div>' : "") : "";

    const digitale = m.digitale ? '<div class="prose">' + String(m.digitale.testo || "").split("\n\n").map((p) => "<p>" + esc(p) + "</p>").join("") + '</div>' +
      '<div class="plant-grid" style="margin-top:1rem">' + (m.digitale.strumenti || []).map((s) => '<div class="plant-card"><div class="plant-card-body"><h3>' + esc(s.nome) + '</h3><p>' + esc(s.testo) + '</p></div></div>').join("") + '</div>' : "";

    const sicurezza = '<div class="callout warn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg><p><strong>Prima di tutto.</strong> Queste indicazioni non sostituiscono la formazione obbligatoria, il manuale delle macchine né la valutazione dei rischi della tua azienda. In caso di dubbio, fermati e chiedi al preposto.</p></div>' +
      '<div class="panel" style="margin-top:1rem"><ul class="fact-list">' + m.sicurezza.map((x) => '<li>' + esc(x) + '</li>').join("") + '</ul></div>' +
      '<div class="callout" style="margin-top:1rem"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg><p><strong>Dispositivi di protezione individuale.</strong> ' + esc(m.dpi) + '</p></div>';

    A.page(
      '<nav class="crumbs" aria-label="Percorso"><a href="#/">Home</a><span aria-hidden="true">/</span><a href="#/botteghe">Le botteghe</a><span aria-hidden="true">/</span><span>' + esc(m.nome) + '</span></nav>' +
      '<div class="page-head"><p class="eyebrow">Bottega ' + numero(m.numero) + '</p><h1>' + m.icona + ' ' + esc(m.titolo) + '</h1><p class="lead">' + esc(m.intro) + '</p>' + riepilogoStat(m) + progresso(m) + '</div>' +

      '<div class="level-tabs" role="tablist" aria-label="Sezioni del percorso">' +
        tab("schede", "Schede", true) + tab("materiali", "Materiali", false) + tab("lavorazioni", "Lavorazioni", false) +
        tab("restauro", "Antichità e restauro", false) + tab("digitale", "Artigianato digitale", false) + tab("sicurezza", "Sicurezza", false) +
      '</div>' +

      '<div class="panel" id="pan-schede" role="tabpanel" aria-labelledby="tab-schede">' +
        '<ul class="pill-list" aria-label="Indice delle schede">' + indice + '</ul>' + schede +
      '</div>' +
      '<div class="panel" id="pan-materiali" role="tabpanel" aria-labelledby="tab-materiali" hidden>' +
        '<div class="section-head"><div><p class="eyebrow">La materia</p><h2>Materiali del mestiere</h2></div><p>' + esc(m.notaMateriali || "") + '</p></div>' +
        '<div class="plant-grid">' + voci(m.materiali, "Nessun materiale.") + '</div>' +
      '</div>' +
      '<div class="panel" id="pan-lavorazioni" role="tabpanel" aria-labelledby="tab-lavorazioni" hidden>' +
        '<div class="section-head"><div><p class="eyebrow">Il gesto</p><h2>Lavorazioni e tecniche</h2></div><p>' + esc(m.notaLavorazioni || "") + '</p></div>' +
        '<div class="plant-grid">' + voci(m.lavorazioni, "Nessuna lavorazione.") + '</div>' +
      '</div>' +
      '<div class="panel" id="pan-restauro" role="tabpanel" aria-labelledby="tab-restauro" hidden>' +
        '<div class="section-head"><div><p class="eyebrow">Antichità e restauro</p><h2>' + esc(m.restauro ? m.restauro.titolo : "Restauro") + '</h2></div></div>' + restauro +
      '</div>' +
      '<div class="panel" id="pan-digitale" role="tabpanel" aria-labelledby="tab-digitale" hidden>' +
        '<div class="section-head"><div><p class="eyebrow">Artigianato digitale</p><h2>' + esc(m.digitale ? m.digitale.titolo : "Strumenti digitali") + '</h2></div></div>' + digitale +
      '</div>' +
      '<div class="panel" id="pan-sicurezza" role="tabpanel" aria-labelledby="tab-sicurezza" hidden>' +
        '<div class="section-head"><div><p class="eyebrow">Prima di tutto</p><h2>Sicurezza in bottega</h2></div></div>' + sicurezza +
      '</div>' +

      '<div class="section">' +
        '<div class="feature-grid">' +
          '<article class="feature"><p class="eyebrow">Ripasso</p><h3>Carte e memoria</h3><p>Rivedi i concetti con le carte giratevoli e il ripasso lampo, prima di affrontare la verifica.</p><a class="section-link" href="#/ripasso/' + m.id + '">Vai al ripasso</a></article>' +
          '<article class="feature"><p class="eyebrow">Verifica</p><h3>Quiz della bottega</h3><p>' + m.quiz.length + ' domande, spiegazione immediata, punteggio salvato. Con il ' + A.SOGLIA + '% ottieni l\'attestato.</p><a class="section-link" href="#/quiz/' + m.id + '">Inizia il quiz</a></article>' +
          '<article class="feature"><p class="eyebrow">Fascicolo</p><h3>Il corso, da stampare</h3><p>Tutte le schede, il ripasso lampo e il quiz con soluzioni in un unico fascicolo A4: per la classe, per il centro anziani o per la bottega.</p><a class="section-link" href="#/fascicolo/' + m.id + '" target="_blank" rel="noopener">Apri il fascicolo stampabile</a></article>' +
          '<article class="feature"><p class="eyebrow">Percorsi</p><h3>Altre botteghe</h3><p>Ogni mestiere condivide materiali e strumenti con gli altri: il restauro unisce legno, ferro e ceramica.</p><a class="section-link" href="#/botteghe">Torna al catalogo</a></article>' +
        '</div>' +
      '</div>'
    );

    /* Tab del percorso */
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pannello = btn.getAttribute("data-tab");
        document.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        document.querySelectorAll("#pan-schede, #pan-materiali, #pan-lavorazioni, #pan-restauro, #pan-digitale, #pan-sicurezza").forEach((p) => {
          if (p.id === pannello) p.removeAttribute("hidden");
          else p.setAttribute("hidden", "");
        });
      });
    });

    /* Indice e apertura schede */
    document.querySelectorAll("[data-apri-scheda]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const scheda = document.getElementById("scheda-" + a.getAttribute("data-apri-scheda"));
        if (!scheda) return;
        scheda.open = true;
        scheda.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* Segna come letta */
    document.querySelectorAll("[data-letto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-letto");
        const elenco = Array.isArray(A.state.letto[m.id]) ? A.state.letto[m.id] : (A.state.letto[m.id] = []);
        if (elenco.indexOf(sid) === -1) elenco.push(sid);
        A.saveLetto();
        const scheda = document.getElementById("scheda-" + sid);
        if (scheda && !scheda.querySelector(".scheda-letto")) {
          const badge = document.createElement("span");
          badge.className = "scheda-letto";
          badge.textContent = "letta ✓";
          const summary = scheda.querySelector("summary");
          if (summary) summary.appendChild(badge);
        }
        btn.disabled = true;
        btn.textContent = "Scheda letta ✓";
        const p = A.perc(m.id);
        document.querySelectorAll(".progress-line").forEach((barra) => {
          const riempimento = barra.querySelector("span");
          if (riempimento) riempimento.style.width = p + "%";
          barra.setAttribute("aria-valuenow", p);
        });
        document.querySelectorAll(".progresso-bottega .text-small").forEach((t) => { t.textContent = p + "% delle schede"; });
        if (A.toast) A.toast("Scheda segnata come letta.");
      });
    });
  };

  /* --------------------------------------------------------------------------
     Ripasso
     -------------------------------------------------------------------------- */

  views.ripasso = function (id) {
    const m = A.trova(id);
    if (!m) return views.nonTrovata();

    const carte = [];
    m.schede.forEach((s, i) => {
      s.punti.forEach((punto, j) => {
        carte.push({ chiave: numero(i + 1) + "." + (j + 1), davanti: punto, dietro: s.titolo, extra: "Scheda " + numero(i + 1) + " · " + m.nome });
      });
    });

    const carteHtml = carte.map((c, i) => '<button class="carta-ripasso" type="button" aria-pressed="false" data-gira aria-label="Carta ' + (i + 1) + ': mostra la risposta">' +
      '<span class="carta-interno">' +
        '<span class="carta-faccia"><span class="etichetta">Domanda ' + esc(c.chiave) + '</span><strong>' + esc(c.davanti) + '</strong><small>Apri la carta per il contesto</small></span>' +
        '<span class="carta-faccia carta-retro"><span class="etichetta">Risposta</span><p><strong>' + esc(c.dietro) + '</strong></p><small>' + esc(c.extra) + '</small></span>' +
      '</span></button>').join("");

    const lampo = m.schede.map((s, i) => '<article class="feature"><p class="eyebrow">Scheda ' + numero(i + 1) + '</p><h3>' + esc(s.titolo) + '</h3><ul class="fact-list">' + s.punti.map((p) => '<li>' + esc(p) + '</li>').join("") + '</ul></article>').join("");

    A.page(
      '<nav class="crumbs" aria-label="Percorso"><a href="#/">Home</a><span aria-hidden="true">/</span><a href="#/corso/' + m.id + '">' + esc(m.nome) + '</a><span aria-hidden="true">/</span><span>Ripasso</span></nav>' +
      '<div class="page-head"><p class="eyebrow">Ripasso · ' + esc(m.nome) + '</p><h1>Carte in mano, testa leggera</h1>' +
        '<p class="lead">' + carte.length + ' carte da girare e un riassunto essenziale. Prima si ricorda, poi si verifica: è così che un gesto diventa mestiere.</p></div>' +
      '<div class="section-head"><div><p class="eyebrow">Memoria</p><h2>Carte di ripasso</h2></div><p>Tocca una carta per girarla. Ogni carta riprende un punto chiave di una scheda: se sai rispondere senza girarla, hai capito.</p></div>' +
      '<div class="carte-griglia">' + carteHtml + '</div>' +
      '<div class="section"><div class="section-head"><div><p class="eyebrow">Sintesi</p><h2>Ripasso lampo</h2></div><p>La versione da leggere prima del quiz, o da stampare per il corso in aula.</p></div>' +
        '<div class="feature-grid">' + lampo + '</div></div>' +
      '<div class="hero-actions" style="margin-top:1.6rem"><a class="btn btn-primary" href="#/quiz/' + m.id + '">Sono pronto: quiz ' + A.ico("arrow") + '</a><a class="btn btn-secondary" href="#/corso/' + m.id + '">Torna alle schede</a><a class="btn btn-ghost" href="#/fascicolo/' + m.id + '" target="_blank" rel="noopener">Stampa il fascicolo</a></div>'
    );

    document.querySelectorAll("[data-gira]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const premuto = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", premuto ? "false" : "true");
        btn.setAttribute("aria-label", premuto ? "Mostra di nuovo la domanda" : "Mostra la risposta");
      });
    });
  };

  /* --------------------------------------------------------------------------
     Attestato
     -------------------------------------------------------------------------- */

  function percorsiSuperati() {
    return A.botteghe().filter((m) => { const v = A.voto(m.id); return v !== null && v >= A.SOGLIA; });
  }

  function codiceAttestato(nome, m) {
    const base = (nome + "|" + m.id + "|" + ((A.state.quizStats[m.id] || {}).data || "") + "|" + location.host).toLowerCase();
    let h = 2166136261;
    for (let i = 0; i < base.length; i++) {
      h ^= base.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    const parte = h.toString(36).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
    const lettere = m.nome.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
    return "ADB-" + lettere + "-" + parte + "-" + new Date().getFullYear();
  }

  function foglioAttestato(a, m) {
    const data = A.dataIt(a.data);
    return '<article class="foglio-attestato" id="foglio-attestato">' +
      '<div class="foglio-interno">' +
        '<div class="stemma" aria-hidden="true">✦</div>' +
        '<p class="intestazione">Accademia delle Botteghe · Artigianato Digitale</p>' +
        '<h2>Attestato di partecipazione</h2>' +
        '<p class="a-favore">si attesta che</p>' +
        '<p class="nome">' + esc(a.nome) + '</p>' +
        '<p class="corso">ha completato il percorso formativo<br><strong>' + esc(m.titolo) + ' — bottega del ' + esc(m.nome.toLowerCase()) + '</strong><br>con esito del ' + a.voto + '% nella verifica finale delle competenze.</p>' +
        '<p class="dettagli">' + esc(m.schede.length) + ' schede di studio · materiali, lavorazioni, restauro e strumenti digitali<br>rilasciato il ' + data + '</p>' +
        '<div class="foglio-firma">' +
          '<div><div class="firma-script">Il maestro d\'arte</div><div class="firma-linea"></div><span>Docente del percorso</span></div>' +
          '<div><div class="firma-script">Artigianato Digitale</div><div class="firma-linea"></div><span>Direzione didattica</span></div>' +
        '</div>' +
        '<div class="sigillo" aria-hidden="true">ACCADEMIA<br>DELLE<br>BOTTEGHE<br>· 2026 ·</div>' +
        '<p class="foglio-codice">Codice di verifica · ' + a.codice + '</p>' +
      '</div>' +
    '</article>';
  }

  function creaAttestato(nome, corsoId) {
    const m = A.trova(corsoId);
    if (!m || !nome) return false;
    A.state.nome = nome;
    A.saveNome();
    const codice = codiceAttestato(nome, m);
    if (!A.state.attestati.some((a) => a.codice === codice)) {
      A.state.attestati.push({ nome: nome, corso: m.id, voto: A.voto(m.id) || 0, data: new Date().toISOString(), codice: codice });
      A.saveAttestati();
    }
    return true;
  }

  views.attestato = function () {
    const superati = percorsiSuperati();
    const ultimo = A.state.attestati.length ? A.state.attestati[A.state.attestati.length - 1] : null;
    const ultimoM = ultimo ? A.trova(ultimo.corso) : null;

    let modulo = "";
    if (!superati.length) {
      modulo = '<div class="panel"><h3>Nessun percorso ancora superato</h3><p>L\'attestato si sblocca con almeno il ' + A.SOGLIA + '% nel quiz di una bottega. Scegli un percorso, studia le schede, ripassa le carte e affronta la verifica.</p><a class="btn btn-primary" href="#/botteghe">Scegli una bottega</a></div>';
    } else {
      modulo = '<form class="panel" id="modulo-attestato" novalidate>' +
        '<div class="field-row"><label class="label" for="nome-attestato">Nome e cognome</label><input class="input" id="nome-attestato" name="nome" type="text" autocomplete="name" required maxlength="60" value="' + esc(A.state.nome) + '" placeholder="Es. Maria Rossi"></div>' +
        '<div class="field-row"><label class="label" for="corso-attestato">Percorso superato</label><select class="select" id="corso-attestato" name="corso">' +
          superati.map((m) => '<option value="' + m.id + '">' + esc(m.nome) + ' · ' + A.voto(m.id) + '%</option>').join("") + '</select></div>' +
        '<div style="margin-top:1rem"><button class="btn btn-primary" type="submit">Genera l\'attestato</button></div>' +
        '<p class="text-small muted" style="margin-top:.8rem">L\'attestato è un documento didattico dell\'Accademia delle Botteghe: non è un certificato di qualifica professionale e non abilita a lavori soggetti ad autorizzazione.</p>' +
      '</form>';
    }

    const storico = A.state.attestati.length ? '<section class="section"><div class="section-head"><div><p class="eyebrow">Archivio</p><h2>Attestati generati su questo dispositivo</h2></div></div><div class="plant-grid">' +
      A.state.attestati.slice().reverse().map((a) => {
        const m = A.trova(a.corso);
        return '<div class="plant-card"><div class="plant-card-body"><span class="tag">' + esc(A.dataIt(a.data)) + '</span><h3>' + esc(a.nome) + '</h3><p class="text-small muted">' + esc(m ? m.titolo : a.corso) + ' · ' + a.voto + '%</p><p class="foglio-codice">' + esc(a.codice) + '</p></div></div>';
      }).join("") + '</div></section>' : "";

    A.page(
      '<nav class="crumbs" aria-label="Percorso"><a href="#/">Home</a><span aria-hidden="true">/</span><span>Attestato</span></nav>' +
      '<div class="page-head"><p class="eyebrow">Il traguardo</p><h1>Attestato finale</h1>' +
        '<p class="lead">Un foglio che racconta un percorso: nome, bottega, punteggio e codice di verifica. Si stampa su A4 orizzontale o si salva in PDF dal dialogo di stampa.</p></div>' +
      '<div class="no-print" id="zona-modulo">' + modulo + '</div>' +
      '<div id="zona-foglio">' + (ultimo && ultimoM ? '<div class="hero-actions noprint" style="margin-top:1.4rem"><button class="btn btn-primary" type="button" data-print>Stampa o salva in PDF</button></div>' + foglioAttestato(ultimo, ultimoM) : "") + '</div>' +
      storico
    );

    const form = document.getElementById("modulo-attestato");
    if (form) {
      form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const campo = document.getElementById("nome-attestato");
        const corso = document.getElementById("corso-attestato");
        const nome = (campo ? campo.value : "").trim();
        if (nome.length < 2) {
          if (campo) { campo.focus(); campo.setAttribute("aria-invalid", "true"); }
          return;
        }
        if (!creaAttestato(nome, corso ? corso.value : "")) return;
        A.render();
        const foglio = document.getElementById("foglio-attestato");
        if (foglio) foglio.scrollIntoView({ behavior: "smooth", block: "start" });
        if (A.toast) A.toast("Attestato generato. Puoi stamparlo o salvarlo in PDF.");
      });
    }
  };

  A.creaAttestato = creaAttestato;
  A.foglioAttestato = foglioAttestato;

  /* --------------------------------------------------------------------------
     Corsi e centri
     -------------------------------------------------------------------------- */

  views.corsi = function () {
    const formati = [
      { ore: "12 ore · 6 incontri", titolo: "Corso base di bottega", punti: ["Due ore a incontro, una bottega alla volta", "Lettura guidata delle schede e domande aperte", "Una dimostrazione pratica per incontro", "Quiz finale e attestato"] },
      { ore: "8 ore · 4 incontri", titolo: "Restauro e antichità", punti: ["Principi del restauro e diagnosi", "Pulitura, consolidamento, reversibilità", "Casi: mobile, metallo, ceramica, muratura", "Visita a un'opera o a un laboratorio"] },
      { ore: "10 ore · 5 incontri", titolo: "Artigianato digitale", punti: ["Disegno 3D semplice, con software libero", "Stampa 3D e taglio laser: cosa e perché", "Scansione e archivio digitale della bottega", "Prototipo finale realizzato dal gruppo"] },
      { ore: "6 ore · 3 incontri", titolo: "Laboratorio over 60", punti: ["Ritmo lento, schede stampate in corpo grande", "Quiz a voce, con discussione collettiva", "I ricordi di mestiere diventano racconto", "Attestato consegnato in gruppo"] }
    ];

    A.page(
      '<nav class="crumbs" aria-label="Percorso"><a href="#/">Home</a><span aria-hidden="true">/</span><span>Corsi e centri</span></nav>' +
      '<div class="page-head"><p class="eyebrow">Didattica sul territorio</p><h1>Un corso che sta in piedi da solo</h1>' +
        '<p class="lead">Il programma nasce per essere usato davvero: in una scuola, in un centro anziani, in un\'associazione o in una bottega che apre le porte. Schede da leggere insieme, quiz da fare a voce, attestato da consegnare.</p></div>' +
      '<div class="section-head"><div><p class="eyebrow">Offerta</p><h2>Quattro format collaudati</h2></div><p>Ogni format si costruisce scegliendo una o più botteghe: il materiale didattico è già pronto, cambia solo il ritmo.</p></div>' +
      '<div class="feature-grid">' + formati.map((f) => '<article class="feature"><p class="eyebrow">' + f.ore + '</p><h3>' + f.titolo + '</h3><ul class="fact-list">' + f.punti.map((p) => '<li>' + p + '</li>').join("") + '</ul></article>').join("") + '</div>' +
      '<div class="section"><div class="section-head"><div><p class="eyebrow">Organizzare</p><h2>Aprire un corso in un centro anziani</h2></div></div>' +
        '<div class="manual-layout"><div class="prose"><ol>' +
          '<li><strong>Scegli una bottega</strong> vicina alla memoria del gruppo: legno, muratura e restauro funzionano sempre.</li>' +
          '<li><strong>Fissa il ritmo</strong>: un incontro a settimana, due ore, stesso giorno. La regolarità conta più della durata.</li>' +
          '<li><strong>Stampa le schede</strong> e il ripasso lampo: chi vuole può rileggere a casa, chi non usa il computer non resta indietro.</li>' +
          '<li><strong>Chiedi un racconto</strong> a ogni incontro: un oggetto, un mestiere, una foto. Il corso diventa archivio di comunità.</li>' +
          '<li><strong>Chiudi con il quiz</strong> fatto insieme, a voce, e consegna gli attestati in una piccola cerimonia.</li>' +
        '</ol><p><a class="btn btn-primary" href="#/botteghe">Scegli la bottega del corso</a></p></div>' +
        '<aside class="panel-soft"><h3>Kit del formatore</h3><ul class="fact-list"><li>Schede stampabili, una per argomento</li><li>Carte di ripasso da ritagliare</li><li>Quiz con soluzioni e spiegazioni</li><li>Attestato personalizzabile</li><li>Linguaggio accessibile, nessun prerequisito</li></ul><p class="text-small muted">Tutto il materiale è libero: puoi stamparlo, fotocopiarlo e adattarlo al tuo gruppo.</p></aside></div></div>' +
      calloutDati() +
      '<div class="section"><div class="feature-grid">' +
        '<article class="feature"><h3>Per le scuole</h3><p>Moduli da 2 ore, collegati a tecnologia, storia dell\'arte e educazione civica. Il quiz finale è un\'ottima verifica formativa.</p></article>' +
        '<article class="feature"><h3>Per le associazioni</h3><p>Percorsi serali o nel fine settimana, con gruppi misti di esperti e principianti: chi sa già aiuta chi comincia.</p></article>' +
        '<article class="feature"><h3>Per le botteghe</h3><p>Un modo per raccontare il proprio mestiere ai giovani e lasciare un archivio scritto del lavoro quotidiano.</p></article>' +
      '</div></div>'
    );
  };

  /* --------------------------------------------------------------------------
     Licenze
     -------------------------------------------------------------------------- */

  views.licenze = function () {
    A.page(
      '<nav class="crumbs" aria-label="Percorso"><a href="#/">Home</a><span aria-hidden="true">/</span><span>Licenze</span></nav>' +
      '<div class="page-head"><p class="eyebrow">Trasparenza</p><h1>Licenze e fonti</h1></div>' +
      '<div class="prose">' +
        '<p>Questo programma è un\'opera didattica originale di <strong>Danilo D\'Auria</strong>. Testi, struttura, quiz e grafica sono stati scritti e disegnati per questo progetto: non contiene immagini, testi o brani copiati da altri siti. Le idee generali (corso per botteghe, schede storiche, quiz con attestato) sono di uso comune nella didattica e sono state rielaborate in una forma propria.</p>' +
        '<h2>Licenze</h2>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Elemento</th><th>Licenza</th><th>Cosa puoi fare</th></tr></thead><tbody>' +
          '<tr><td>Codice (HTML, CSS, JavaScript)</td><td><strong>MIT</strong></td><td>Usarlo, modificarlo, ridistribuirlo anche commercialmente, mantenendo l\'avviso di copyright.</td></tr>' +
          '<tr><td>Testi delle schede, quiz, grafica</td><td><strong>CC BY-SA 4.0</strong></td><td>Copiarli e adattarli citando la fonte e mantenendo la stessa licenza sulle versioni modificate.</td></tr>' +
          '<tr><td>Marchio e nome del progetto</td><td>Uso nominativo</td><td>Puoi citare il progetto; non puoi far credere che una tua versione sia quella ufficiale.</td></tr>' +
          '<tr><td>Font</td><td>Font di sistema</td><td>Nessun font scaricato o incorporato: si usano i caratteri già presenti nel dispositivo.</td></tr>' +
        '</tbody></table></div>' +
        '<h2>Nessuna violazione di copyright</h2><ul>' +
          '<li>Nessuna fotografia, illustrazione o icona di terzi: le decorazioni sono CSS e caratteri Unicode.</li>' +
          '<li>Nessun testo copiato da manuali, enciclopedie o siti: i contenuti sono riassunti originali di nozioni tecniche diffuse.</li>' +
          '<li>I nomi di norme, enti e prodotti sono citati solo a scopo informativo e didattico, senza alcun rapporto di sponsorizzazione.</li>' +
          '<li>I riferimenti storici sono trattati in forma divulgativa e semplificata, senza riproduzione di opere protette.</li>' +
        '</ul>' +
        '<h2>Limiti dei contenuti</h2>' +
        '<p>Le informazioni tecniche hanno finalità didattica e non sostituiscono norme vigenti, manuali dei produttori, formazione obbligatoria o giudizio di un professionista abilitato. Prima di intervenire su impianti, strutture o beni culturali verifica sempre la normativa applicabile e, per i beni tutelati, l\'autorizzazione della soprintendenza.</p>' +
        '<h2>Privacy</h2>' +
        '<p>Il programma non ha server e non invia dati: nome, progressi e attestati restano nel <em>localStorage</em> del browser. Cancellando i dati del sito si cancella tutto. Nessun cookie, nessun tracciamento, nessuna analytics. La ricerca e Neura lavorano sul dispositivo.</p>' +
        '<h2>Accessibilità</h2>' +
        '<p>Testi ridimensionabili, contrasto elevato, navigazione da tastiera, strutture semantiche e rispetto dell\'impostazione «riduci animazioni» del sistema. Il foglio di attestato è ottimizzato per la stampa in A4 orizzontale.</p>' +
      '</div>'
    );
  };

  /* --------------------------------------------------------------------------
     404
     -------------------------------------------------------------------------- */

  views.nonTrovata = function () {
    A.page(
      '<div class="empty-state" style="padding:3rem 0;text-align:center">' +
        '<p class="eyebrow">Pagina non trovata</p><h1>Questo banco è vuoto</h1>' +
        '<p class="lead" style="margin-inline:auto">Il percorso che cerchi non esiste o è stato spostato. Torna al catalogo delle botteghe.</p>' +
        '<p><a class="btn btn-primary" href="#/botteghe">Tutte le botteghe</a></p>' +
      '</div>'
    );
  };
})();
