/* ==========================================================================
   Artigianato Digitale · Neura, assistente di conoscenza locale
   Nessuna rete, nessun modello generativo: ricerca, regole e dati editoriali.
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

window.NP = window.NP || {};

NP.neura = (function () {
  "use strict";

  const STOP = new Set(("a ad al alla alle allo agli ai anche come con cosa che chi ci da dal dalla dalle dagli dai dei del della delle degli dello di e è ed era essere fa fare fra gli ha hai hanno ho i il in io la le lei lo ma mi mia mio ne nei nel nella nelle nello no non o per più piu può puo quale quali quando quanto se sei si sia sono su sul sulla sulle tra tu tua tuo un una uno vi voi c'è ce cosa devo posso vorrei mi dammi dimmi spiegami parlami aiuto grazie ciao salve buongiorno buonasera per favore info informazione informazioni").split(/\s+/));

  const SYNONYMS = {
    legno: "falegname falegnameria mobile trave",
    ferro: "fabbro fucina forgia saldatura",
    acqua: "idraulico impianto tubo",
    corrente: "elettricista impianto cavo",
    muro: "muratore muratura mattone",
    vecchio: "restauro antichità antico",
    restauro: "antichità diagnostica pulitura",
    digitale: "cad laser stampa scansione",
    sicurezza: "dpi rischio protezione",
    quiz: "domande verifica punteggio",
    attestato: "certificato nome stampa",
    mestiere: "bottega artigiano lavoro",
    corso: "lezione incontri centro anziani",
    ceramica: "argilla forno smalto",
    tessuto: "colore pigmento finitura"
  };

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/['’]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function stem(w) {
    if (w.length <= 3) return w;
    return w.replace(/(azioni|azione|zioni|zione|mente|ità|ita)$/, "").replace(/(ell|ett|iss|ic|iv|os|al|ar|at|ut|abil|ibil)$/, "").replace(/[aeiou]$/, "");
  }

  function tokens(s) {
    const out = [];
    norm(s).split(" ").forEach((w) => {
      if (!w || w.length < 3 || STOP.has(w)) return;
      out.push(stem(w));
    });
    return out;
  }

  let indiceCache = null;

  function indice() {
    if (indiceCache) return indiceCache;
    const voci = [];
    (NP.botteghe || []).forEach((m) => {
      voci.push({
        gruppo: "Botteghe",
        titolo: m.nome + " — " + m.titolo,
        testo: m.claim,
        via: "#/corso/" + m.id,
        cerca: [m.nome, m.titolo, m.claim, m.intro, m.durata, "bottega", "mestiere", "corso"].join(" ")
      });
      m.schede.forEach((s, i) => {
        voci.push({
          gruppo: "Schede",
          titolo: "Scheda " + (i + 1) + " · " + s.titolo,
          testo: (s.punti && s.punti[0]) || s.presente,
          via: "#/corso/" + m.id,
          cerca: [s.titolo, s.storia, s.presente, s.futuro, (s.punti || []).join(" "), m.nome].join(" ")
        });
      });
      m.materiali.forEach((v) => {
        voci.push({ gruppo: "Materiali", titolo: v.nome, testo: v.testo, via: "#/corso/" + m.id, cerca: v.nome + " " + v.testo + " " + m.nome });
      });
      m.lavorazioni.forEach((v) => {
        voci.push({ gruppo: "Lavorazioni", titolo: v.nome, testo: v.testo, via: "#/corso/" + m.id, cerca: v.nome + " " + v.testo + " " + m.nome });
      });
      if (m.restauro) {
        voci.push({ gruppo: "Restauro", titolo: m.restauro.titolo, testo: (m.restauro.punti || [])[0] || "", via: "#/corso/" + m.id, cerca: m.restauro.titolo + " " + m.restauro.testo + " " + m.nome });
      }
      if (m.digitale) {
        voci.push({ gruppo: "Artigianato digitale", titolo: m.digitale.titolo, testo: (m.digitale.strumenti || []).map((x) => x.nome).join(" · "), via: "#/corso/" + m.id, cerca: m.digitale.titolo + " " + m.digitale.testo + " " + m.nome });
      }
      voci.push({ gruppo: "Sicurezza", titolo: "Sicurezza · " + m.nome, testo: m.dpi, via: "#/corso/" + m.id, cerca: m.sicurezza.join(" ") + " " + m.dpi + " " + m.nome });
      m.quiz.forEach((d) => {
        voci.push({ gruppo: "Quiz", titolo: d.d, testo: d.sp, via: "#/quiz/" + m.id, cerca: d.d + " " + d.sp + " " + m.nome });
      });
    });

    indiceCache = voci.map((v) => {
      const t = tokens(v.cerca);
      return { voce: v, termini: t, insieme: new Set(t) };
    });
    return indiceCache;
  }

  function cerca(domanda, limite) {
    const q = tokens(domanda);
    const sinonimi = [];
    norm(domanda).split(" ").forEach((w) => {
      if (SYNONYMS[w]) sinonimi.push.apply(sinonimi, tokens(SYNONYMS[w]));
    });
    const tutti = q.concat(sinonimi);
    if (!tutti.length) return [];

    const punteggi = indice().map((riga) => {
      let punti = 0;
      tutti.forEach((t) => { if (riga.insieme.has(t)) punti += 3; });
      const testo = norm(riga.voce.cerca);
      tutti.forEach((t) => { if (testo.indexOf(t) !== -1) punti += 1; });
      return { voce: riga.voce, punti: punti };
    }).filter((r) => r.punti > 0);

    punteggi.sort((a, b) => b.punti - a.punti || a.voce.titolo.localeCompare(b.voce.titolo));
    return punteggi.slice(0, limite || 5).map((r) => r.voce);
  }

  const suggestions = [
    "Che cosa si impara nella bottega del legno?",
    "Quali materiali usa il fabbro?",
    "Come funziona il restauro di un mobile?",
    "Che cosa si fa nel laboratorio digitale?",
    "Quali sono le regole di sicurezza in bottega?",
    "Fammi una domanda di quiz"
  ];

  function answer(domanda) {
    const q = String(domanda || "").trim();
    if (!q) {
      return {
        html: "<p><strong>Ciao, sono Neura.</strong> Sono l'assistente locale di Artigianato Digitale: leggo le schede delle otto botteghe, i materiali, le lavorazioni, il restauro e le tabelle di sicurezza.</p>" +
          "<p>Posso spiegarti un mestiere, riassumere una scheda, cercare un materiale o una lavorazione, oppure farti una domanda di quiz.</p>" +
          '<p class="text-small muted mb-0">Non sono un maestro e non invento risposte: se non so, te lo dico. Per interventi reali servono qualifica e norme aggiornate.</p>'
      };
    }

    if (/quiz|domanda|verifica|allenamento/i.test(q)) {
      const botteghe = NP.botteghe || [];
      return {
        html: "<p><strong>Un quiz per allenarti.</strong> Scegli la bottega: ogni verifica ha le spiegazioni e il punteggio migliore resta salvato.</p>" +
          '<ul style="margin:0 0 .8rem;padding-left:1.2em">' + botteghe.map((m) => '<li><a href="#/quiz/' + m.id + '">' + escapeHtml(m.nome) + " · " + m.quiz.length + " domande</a></li>").join("") + "</ul>" +
          '<p class="text-small muted mb-0">Con almeno il ' + NP.app.SOGLIA + "% si sblocca l'attestato.</p>"
      };
    }

    const risultati = cerca(q, 5);
    if (!risultati.length) {
      return {
        html: "<p><strong>Non lo so con sicurezza.</strong> Non ho trovato nulla di affidabile per «" + escapeHtml(q) + "» nelle schede del programma.</p>" +
          "<p>Prova con il nome di una bottega (legno, fabbro, idraulico, elettricista, muratore, restauro, digitale, ceramica), un materiale, una lavorazione o una parola come sicurezza, restauro o quiz.</p>" +
          '<p class="text-small muted mb-0">Preferisco dirti che non lo so invece di inventare una risposta.</p>'
      };
    }

    return {
      html: '<p><strong>Ecco che cosa ho trovato.</strong> Rispondo con i contenuti del programma, non con una macchina che inventa.</p>' +
        '<div class="check-panel" style="margin:.6rem 0 .9rem">' + risultati.map((r) =>
          '<div class="check-item"><a href="' + r.via + '" style="font-weight:650">' + escapeHtml(r.titolo) + '</a>' +
            '<span>' + escapeHtml(r.testo) + '</span><span class="text-small muted">' + escapeHtml(r.gruppo) + "</span></div>"
        ).join("") + "</div>" +
        '<p class="text-small muted mb-0">Contenuti didattici: per interventi reali servono qualifica, norme aggiornate e, per i beni culturali, le autorizzazioni previste.</p>'
    };
  }

  return { suggestions, answer, search: cerca, index: indice };
})();
