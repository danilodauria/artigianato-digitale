/* ==========================================================================
   Artigianato Digitale · fascicolo stampabile
   Un unico fascicolo per bottega: copertina, tutte le schede, ripasso lampo
   e quiz con soluzioni. Impaginato per la stampa A4 verticale.
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

(function () {
  "use strict";

  const A = NP.app;
  const views = A.views;
  const esc = A.esc;
  const numero = A.numero;

  const STILE_ID = "stile-fascicolo";
  const STILE_URL = "assets/css/stampa.css";
  const LETTERE = ["A", "B", "C", "D"];

  function applicaStile() {
    let link = document.getElementById(STILE_ID);
    if (link) return;
    link = document.createElement("link");
    link.id = STILE_ID;
    link.rel = "stylesheet";
    link.href = STILE_URL;
    document.head.appendChild(link);
  }

  function pulisci() {
    const link = document.getElementById(STILE_ID);
    if (link) link.remove();
  }

  function marchio() {
    return '<span class="fascicolo-marchio" aria-hidden="true">' +
      '<svg viewBox="0 0 48 48" role="img" focusable="false">' +
        '<path d="M8 40h32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M13 40V25c0-7.5 4.8-12.5 11-12.5S35 17.5 35 25v15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M24 13V6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M24 6l8 4-8 4Z" fill="currentColor"/>' +
        '<circle cx="24" cy="33" r="2.8" fill="currentColor"/>' +
      '</svg></span>';
  }

  function testata(m, testo) {
    return '<header class="fascicolo-testa"><span>Artigianato Digitale · Accademia delle Botteghe</span><span>' + esc(testo || m.nome) + "</span></header>";
  }

  function piede(m, testo) {
    return '<footer class="fascicolo-piede"><span>' + esc(m.nome) + '</span><span>' + esc(testo || "") + '</span><span>v' + A.VERSIONE + "</span></footer>";
  }

  function copertina(m) {
    return '<section class="fascicolo-foglio fascicolo-copertina">' +
      '<div class="fascicolo-copertina-interno">' +
        '<p class="eyebrow">Accademia delle Botteghe · edizione 2026</p>' +
        marchio() +
        '<h1>Fascicolo del corso</h1>' +
        '<p class="fascicolo-bottega">' + m.icona + ' ' + esc(m.nome) + '</p>' +
        '<p class="fascicolo-claim">' + esc(m.claim) + '</p>' +
        '<ul class="fascicolo-dati">' +
          '<li><strong>' + m.schede.length + '</strong>schede</li>' +
          '<li><strong>' + m.quiz.length + '</strong>domande</li>' +
          '<li><strong>' + esc(m.durata) + '</strong>impegno</li>' +
          '<li><strong>' + A.SOGLIA + '%</strong>per l\'attestato</li>' +
        '</ul>' +
        '<p class="fascicolo-licenza">Ideato e scritto da Danilo D\'Auria · un progetto FeniceOS<br>Codice MIT · testi CC BY-SA 4.0 · versione ' + A.VERSIONE + ' · ' + esc(A.dataIt()) + '</p>' +
        '<p class="fascicolo-nota-licenza">Contenuti didattici: non sostituiscono norme vigenti, manuali dei produttori, formazione obbligatoria o il giudizio di un professionista abilitato.</p>' +
      '</div>' +
    '</section>';
  }

  function scheda(m, s, i) {
    return '<article class="fascicolo-foglio fascicolo-scheda">' +
      testata(m, "Scheda " + numero(i + 1) + " di " + numero(m.schede.length)) +
      '<h2>Scheda ' + numero(i + 1) + ' · ' + esc(s.titolo) + '</h2>' +
      '<div class="fascicolo-tempi">' +
        '<div><h3>Storia</h3><p>' + esc(s.storia) + '</p></div>' +
        '<div><h3>Presente</h3><p>' + esc(s.presente) + '</p></div>' +
        '<div><h3>Futuro</h3><p>' + esc(s.futuro) + '</p></div>' +
      '</div>' +
      '<div class="fascicolo-ricordare"><h3>Da ricordare</h3><ul>' +
        s.punti.map((x) => '<li>' + esc(x) + '</li>').join("") +
      '</ul></div>' +
      piede(m, "scheda " + numero(i + 1)) +
    '</article>';
  }

  function ripasso(m) {
    return '<article class="fascicolo-foglio">' +
      testata(m, "Ripasso lampo") +
      '<h2>Ripasso lampo</h2>' +
      '<p class="fascicolo-intro">La sintesi da rileggere prima del quiz, o da usare in aula. Ogni scheda riprende i punti chiave: se sai spiegare ogni riga senza guardare il resto, hai capito.</p>' +
      '<div style="margin-top:1rem">' +
        m.schede.map((s, i) => '<div class="fascicolo-ripasso-voce"><h3>' + numero(i + 1) + ' · ' + esc(s.titolo) + '</h3><ul>' +
          s.punti.map((p) => '<li>' + esc(p) + '</li>').join("") + '</ul></div>').join("") +
      '</div>' +
      piede(m, "ripasso lampo") +
    '</article>';
  }

  function soluzioni(m) {
    return '<article class="fascicolo-foglio">' +
      testata(m, "Quiz con soluzioni") +
      '<h2>Quiz con soluzioni</h2>' +
      '<p class="fascicolo-intro">Le ' + m.quiz.length + ' domande della verifica, con la risposta corretta segnata e la spiegazione. In aula si può usare come verifica scritta, oppure leggere le domande ad alta voce e correggere insieme.</p>' +
      '<div style="margin-top:1rem">' +
        m.quiz.map((d, i) => '<div class="fascicolo-quiz-voce">' +
          '<h3><span class="fascicolo-quiz-num">' + numero(i + 1) + '</span>' + esc(d.d) + '</h3>' +
          '<ul class="fascicolo-opzioni">' + d.o.map((o, j) => '<li' + (j === d.c ? ' class="giusta"' : "") + '>' +
            '<span class="lettera">' + LETTERE[j] + '.</span><span>' + esc(o) + '</span>' +
            (j === d.c ? '<span class="fascicolo-risposta">✓ corretta</span>' : "") + '</li>').join("") + '</ul>' +
          '<p class="fascicolo-spiegazione"><strong>Spiegazione.</strong> ' + esc(d.sp) + '</p>' +
        '</div>').join("") +
      '</div>' +
      piede(m, "quiz con soluzioni") +
    '</article>';
  }

  views.fascicolo = function (id) {
    const m = A.trova(id);
    if (!m) return views.nonTrovata();
    applicaStile();

    A.page(
      '<div class="fascicolo">' +
        '<div class="fascicolo-azioni no-print">' +
          '<a class="btn btn-secondary btn-small" href="#/corso/' + m.id + '">← Torna al corso</a>' +
          '<button class="btn btn-primary" type="button" data-print>' + A.ico("print") + ' Stampa o salva in PDF</button>' +
          '<span class="text-small muted">A4 verticale · ' + (m.schede.length + 3) + ' pagine</span>' +
        '</div>' +
        copertina(m) +
        m.schede.map((s, i) => scheda(m, s, i)).join("") +
        ripasso(m) +
        soluzioni(m) +
      '</div>',
      "vista-fascicolo"
    );
  };

  NP.fascicolo = { pulisci: pulisci, applicaStile: applicaStile };
})();
