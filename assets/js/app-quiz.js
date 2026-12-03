/* ==========================================================================
   Artigianato Digitale · quiz delle botteghe
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

(function () {
  "use strict";

  const A = NP.app;
  const views = A.views;
  const esc = A.esc;
  const LETTERE = ["A", "B", "C", "D"];

  let quiz = null;

  function inizia(id) {
    const m = A.trova(id);
    if (!m) return;
    quiz = { id: id, i: 0, scelta: null, risposte: [], finito: false };
    A.state.quiz = quiz;
    disegna();
  }

  function disegna() {
    const m = A.trova(quiz ? quiz.id : (location.hash.split("/")[2] || ""));
    if (!m) return;
    A.render();
  }

  function rispondi(indice) {
    if (!quiz || quiz.scelta !== null) return;
    const m = A.trova(quiz.id);
    const d = m.quiz[quiz.i];
    quiz.scelta = indice;
    quiz.risposte.push({
      domanda: d.d,
      risposta: d.o[d.c],
      spiegazione: d.sp,
      giusta: indice === d.c
    });
    A.render();
  }

  function avanti() {
    if (!quiz) return;
    const m = A.trova(quiz.id);
    if (quiz.i < m.quiz.length - 1) {
      quiz.i += 1;
      quiz.scelta = null;
      A.render();
    } else {
      finisci();
    }
  }

  function finisci() {
    const m = A.trova(quiz.id);
    quiz.finito = true;
    const giuste = quiz.risposte.filter((r) => r.giusta).length;
    const voto = Math.round((giuste / m.quiz.length) * 100);
    const prima = A.state.quizStats[m.id] || { best: 0 };
    A.state.quizStats[m.id] = {
      best: Math.max(voto, prima.best || 0),
      ultimo: voto,
      tot: m.quiz.length,
      data: new Date().toISOString()
    };
    A.saveQuiz();
    A.render();
  }

  function paginaDomanda(m) {
    const d = m.quiz[quiz.i];
    const scelto = quiz.scelta;
    const risposto = scelto !== null;
    const totale = m.quiz.length;
    const pct = Math.round(((quiz.i + (risposto ? 1 : 0)) / totale) * 100);

    const opzioni = d.o.map((opzione, i) => {
      let classe = "option";
      if (risposto) {
        if (i === d.c) classe += " is-correct";
        else if (i === scelto) classe += " is-wrong";
      }
      return '<button class="' + classe + '" type="button" data-opt="' + i + '"' + (risposto ? " disabled" : "") + '>' +
        '<span class="option-key">' + LETTERE[i] + '</span><span>' + esc(opzione) + '</span></button>';
    }).join("");

    const giusta = risposto && scelto === d.c;

    return '<div class="quiz-shell">' +
      '<div class="quiz-top">' +
        '<span class="quiz-counter">Domanda ' + (quiz.i + 1) + ' di ' + totale + ' · ' + esc(m.nome) + '</span>' +
        '<span class="tag tag-line">Bottega ' + A.numero(m.numero) + '</span>' +
      '</div>' +
      '<div class="quiz-progress"><span style="width:' + pct + '%"></span></div>' +
      '<div class="question-card">' +
        '<div class="question-meta"><span class="eyebrow" style="margin:0">Verifica delle competenze</span></div>' +
        '<h2>' + esc(d.d) + '</h2>' +
        '<div class="options" id="quizOptions">' + opzioni + '</div>' +
        '<div id="answerBox">' + (risposto ? '<div class="answer-box ' + (giusta ? "is-good" : "is-bad") + '"><strong>' + (giusta ? "Esatto." : "Non proprio.") + '</strong><p>' + esc(d.sp) + '</p>' + (giusta ? "" : '<p class="text-small muted mb-0">Risposta corretta: ' + esc(d.o[d.c]) + '</p>') + '</div>' : "") + '</div>' +
        '<div class="quiz-actions"><button class="btn btn-ghost btn-small" type="button" data-quiz-quit>Esci dal quiz</button>' +
          (risposto ? '<button class="btn btn-primary" type="button" data-quiz-next>' + (quiz.i === totale - 1 ? "Vedi l'esito" : "Domanda successiva") + '</button>' : '<span class="text-small muted">Scegli una risposta</span>') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function paginaEsito(m) {
    const totale = m.quiz.length;
    const giuste = quiz.risposte.filter((r) => r.giusta).length;
    const voto = Math.round((giuste / totale) * 100);
    const passato = voto >= A.SOGLIA;
    const errori = quiz.risposte.filter((r) => !r.giusta);

    const riepilogo = errori.length ? '<div class="review-list"><h3>Da rivedere (' + errori.length + ')</h3>' +
      errori.map((r) => '<div class="review-item"><div class="q">' + esc(r.domanda) + '</div><div class="a">Risposta corretta: ' + esc(r.risposta) + '</div><div class="exp">' + esc(r.spiegazione) + '</div></div>').join("") + '</div>'
      : '<p class="text-small" style="color:var(--verde-600);font-weight:650">Nessun errore. Lavoro da maestro.</p>';

    const migliore = A.voto(m.id);

    return '<div class="quiz-shell"><div class="panel result-panel" style="text-align:center">' +
      '<div class="score-ring" style="--score:' + voto + '"><div class="score-inner"><strong>' + voto + '%</strong><span>risultato</span></div></div>' +
      '<h2>' + (passato ? "Percorso superato" : "Da ripassare, con calma") + '</h2>' +
      '<p>' + giuste + ' risposte corrette su ' + totale + '. ' + (passato ? 'Hai raggiunto la soglia del ' + A.SOGLIA + '%: puoi generare l\'attestato.' : 'Serve almeno il ' + A.SOGLIA + '% per l\'attestato: rivedi le schede e riprova, non c\'è fretta.') + '</p>' +
      '<div class="result-stats"><div><strong>' + giuste + '</strong><span>corrette</span></div><div><strong>' + errori.length + '</strong><span>da rivedere</span></div><div><strong>' + (migliore !== null ? migliore + "%" : "—") + '</strong><span>miglior risultato</span></div></div>' +
      '<div class="hero-actions" style="justify-content:center">' +
        (passato ? '<a class="btn btn-primary" href="#/attestato">Genera l\'attestato</a>' : '<a class="btn btn-primary" href="#/ripasso/' + m.id + '">Vai al ripasso</a>') +
        '<button class="btn btn-secondary" type="button" data-quiz-restart>Rifai il quiz</button>' +
        '<a class="btn btn-ghost" href="#/corso/' + m.id + '">Torna alle schede</a>' +
      '</div>' + riepilogo +
    '</div></div>';
  }

  views.quiz = function (id) {
    const m = A.trova(id);
    if (!m) return views.nonTrovata();
    if (quiz && quiz.id !== id) quiz = null;

    const testa = '<nav class="crumbs" aria-label="Percorso"><a href="#/">Home</a><span aria-hidden="true">/</span><a href="#/corso/' + m.id + '">' + esc(m.nome) + '</a><span aria-hidden="true">/</span><span>Quiz</span></nav>' +
      '<div class="page-head"><p class="eyebrow">Verifica delle competenze</p><h1>Quiz · ' + esc(m.nome) + '</h1>' +
      '<p class="lead">' + m.quiz.length + ' domande sulla bottega. Ogni risposta è seguita dalla spiegazione: si impara anche sbagliando. Soglia per l\'attestato: ' + A.SOGLIA + '%' + (A.voto(m.id) !== null ? ' · miglior risultato: ' + A.voto(m.id) + '%' : '') + '.</p></div>';

    if (!quiz) {
      A.page(testa +
        '<div class="quiz-shell"><div class="quiz-setup"><div class="empty-state center">' +
          '<h2>' + m.icona + ' ' + esc(m.nome) + '</h2>' +
          '<p class="lead" style="margin-inline:auto">' + m.quiz.length + ' domande a risposta multipla, una alla volta, con spiegazione. Puoi rifare il quiz quante volte vuoi: resta il punteggio migliore.</p>' +
          (A.voto(m.id) !== null ? '<p><span class="badge-dot ' + (A.voto(m.id) >= A.SOGLIA ? "safety-verde" : "safety-giallo") + '">Ultimo miglior punteggio: ' + A.voto(m.id) + '%</span></p>' : "") +
          '<div style="margin-top:1.4rem"><button class="btn btn-primary" type="button" data-quiz-start>Inizia il quiz</button></div>' +
        '</div></div></div>' +
        '<p class="text-small center" style="margin-top:1.4rem"><a href="#/ripasso/' + m.id + '">Prima voglio ripassare</a> · <a href="#/corso/' + m.id + '">Torna alle schede</a></p>');
      const avvia = document.querySelector("[data-quiz-start]");
      if (avvia) avvia.addEventListener("click", () => inizia(id));
      return;
    }

    if (!quiz.finito) {
      A.page(testa + paginaDomanda(m), "view-quiz");
      document.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => rispondi(parseInt(btn.getAttribute("data-opt"), 10)));
      });
      const prossimo = document.querySelector("[data-quiz-next]");
      if (prossimo) prossimo.addEventListener("click", avanti);
      const esci = document.querySelector("[data-quiz-quit]");
      if (esci) esci.addEventListener("click", () => {
        quiz = null;
        A.state.quiz = null;
        location.hash = "#/corso/" + id;
      });
      return;
    }

    A.page(testa + paginaEsito(m), "view-quiz-result");
    const riprova = document.querySelector("[data-quiz-restart]");
    if (riprova) riprova.addEventListener("click", () => inizia(id));
  };

  A.quizKey = function (n) {
    if (!quiz || quiz.finito) return;
    const btn = document.querySelector('[data-opt="' + n + '"]');
    if (btn && !btn.disabled) btn.click();
  };

  A.quizNextKey = function () {
    if (!quiz || quiz.finito) return;
    const btn = document.querySelector("[data-quiz-next]");
    if (btn) btn.click();
  };
})();
