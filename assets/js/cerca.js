/* ==========================================================================
   Artigianato Digitale · ricerca rapida
   Licenza del codice: MIT · Danilo D'Auria
   --------------------------------------------------------------------------
   Indice locale di pagine, botteghe, schede, materiali, lavorazioni, restauro,
   sicurezza e quiz: la ricerca non manda nulla in rete e funziona anche offline.
   ========================================================================== */

(function () {
  "use strict";

  const A = NP.app;
  const esc = A.esc;

  const GRUPPI = ["Pagine", "Botteghe", "Schede", "Materiali", "Lavorazioni", "Restauro", "Sicurezza", "Quiz"];

  let modal, input, esiti, aiuto, avviso;
  let voci = [], mostrati = [], attivo = -1, ultimoFocus = null;

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  }

  const PAROLE = {
    "#/": "home accademia botteghe artigianato",
    "#/botteghe": "catalogo botteghe mestieri scegliere",
    "#/corsi": "corsi centri anziani scuole associazioni",
    "#/attestato": "attestato certificato nome stampa pdf",
    "#/licenze": "licenze copyright privacy fonti",
    "#/neura": "assistente neura domande risposte aiuto"
  };

  function aggiungi(lista, viste, v) {
    if (!v.nome || !v.via) return;
    const chiave = v.via + "|" + v.nome;
    if (viste.has(chiave)) return;
    viste.add(chiave);
    lista.push(v);
  }

  function indice() {
    const out = [], viste = new Set();

    document.querySelectorAll("#mainNav a[href]").forEach((a) => {
      aggiungi(out, viste, {
        nome: (a.textContent || "").trim(),
        via: a.getAttribute("href") || "",
        percorso: a.closest(".nav-more-menu") ? "Altro" : "Menu",
        gruppo: "Pagine",
        kw: PAROLE[a.getAttribute("href")] || ""
      });
    });

    (NP.botteghe || []).forEach((m) => {
      aggiungi(out, viste, { nome: m.nome + " — " + m.titolo, via: "#/corso/" + m.id, percorso: "Catalogo", gruppo: "Botteghe", kw: m.claim + " " + m.intro });
      aggiungi(out, viste, { nome: "Ripasso · " + m.nome, via: "#/ripasso/" + m.id, percorso: m.nome, gruppo: "Pagine", kw: "carte memoria ripasso" });
      aggiungi(out, viste, { nome: "Quiz · " + m.nome, via: "#/quiz/" + m.id, percorso: m.nome, gruppo: "Quiz", kw: "verifica domande punteggio" });

      m.schede.forEach((s, i) => {
        aggiungi(out, viste, { nome: "Scheda " + (i + 1) + " · " + s.titolo, via: "#/corso/" + m.id, percorso: m.nome, gruppo: "Schede", kw: [s.storia, s.presente, s.futuro, (s.punti || []).join(" ")].join(" ") });
      });
      m.materiali.forEach((v) => aggiungi(out, viste, { nome: v.nome, via: "#/corso/" + m.id, percorso: m.nome, gruppo: "Materiali", kw: v.testo + " " + m.nome }));
      m.lavorazioni.forEach((v) => aggiungi(out, viste, { nome: v.nome, via: "#/corso/" + m.id, percorso: m.nome, gruppo: "Lavorazioni", kw: v.testo + " " + m.nome }));
      if (m.restauro) aggiungi(out, viste, { nome: m.restauro.titolo, via: "#/corso/" + m.id, percorso: m.nome, gruppo: "Restauro", kw: m.restauro.testo + " " + (m.restauro.punti || []).join(" ") });

      out.push({ nome: "Sicurezza · " + m.nome, via: "#/corso/" + m.id, percorso: m.nome, gruppo: "Sicurezza", kw: m.sicurezza.join(" ") + " " + m.dpi });
    });

    return out;
  }

  function cerca(q) {
    const testo = norm(q);
    if (testo.length < 2) return [];
    return voci.map((v) => {
      const nome = norm(v.nome);
      let punti = 0;
      if (nome.indexOf(testo) !== -1) punti += 6;
      if (norm(v.kw).indexOf(testo) !== -1) punti += 3;
      testo.split(" ").forEach((t) => {
        if (t.length < 2) return;
        if (nome.indexOf(t) !== -1) punti += 2;
        else if (norm(v.kw).indexOf(t) !== -1) punti += 1;
      });
      return { v: v, punti: punti };
    }).filter((r) => r.punti > 0).sort((a, b) => b.punti - a.punti).slice(0, 24).map((r) => r.v);
  }

  function render(q) {
    if (!esiti) return;
    const risultati = cerca(q);
    mostrati = risultati;
    attivo = -1;
    input.setAttribute("aria-expanded", risultati.length ? "true" : "false");

    if (q.trim().length < 2) {
      esiti.innerHTML = "";
      aiuto.textContent = "Scrivi almeno due lettere: la ricerca guarda pagine, botteghe, schede, materiali, lavorazioni, restauro, sicurezza e quiz.";
      return;
    }
    aiuto.textContent = risultati.length ? risultati.length + (risultati.length === 1 ? " risultato" : " risultati") + " per «" + q.trim() + "»." : "Nessun risultato per «" + q.trim() + "»: prova con legno, restauro, sicurezza o ceramica.";

    if (!risultati.length) { esiti.innerHTML = '<p class="cerca-vuoto">Niente da mostrare. Prova una parola più semplice.</p>'; return; }

    let html = "";
    GRUPPI.forEach((gruppo) => {
      const gruppoVoci = risultati.filter((r) => r.gruppo === gruppo);
      if (!gruppoVoci.length) return;
      html += '<div class="cerca-gruppo" role="group" aria-label="' + gruppo + '"><p class="cerca-nome">' + gruppo + "</p>" +
        gruppoVoci.map((r) => '<a class="cerca-voce" role="option" href="' + r.via + '" data-cerca-voce>' +
          '<span class="cerca-frase">' + esc(r.nome) + '</span>' +
          '<span class="cerca-percorso">' + esc(r.percorso) + "</span></a>").join("") + "</div>";
    });
    esiti.innerHTML = html;
  }

  function apri() {
    if (!modal) return;
    ultimoFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    input.value = "";
    render("");
    setTimeout(() => input.focus(), 30);
  }

  function chiudi() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (ultimoFocus) ultimoFocus.focus();
  }

  function init() {
    modal = document.getElementById("cercaModal");
    if (!modal) return;
    input = document.getElementById("cercaInput");
    esiti = document.getElementById("cercaEsiti");
    aiuto = document.getElementById("cercaAiuto");
    avviso = document.getElementById("cercaAvviso");
    voci = indice();

    const apriBtn = document.getElementById("cercaBtn");
    const apriNav = document.getElementById("cercaNav");
    const chiudiBtn = document.getElementById("cercaChiudi");
    if (apriBtn) apriBtn.addEventListener("click", apri);
    if (apriNav) apriNav.addEventListener("click", apri);
    if (chiudiBtn) chiudiBtn.addEventListener("click", chiudi);
    if (avviso) avviso.hidden = false;

    modal.addEventListener("click", (e) => { if (e.target === modal) chiudi(); });
    esiti.addEventListener("click", (e) => { if (e.target.closest("[data-cerca-voce]")) chiudi(); });

    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); chiudi(); return; }
      if (e.key === "Enter") {
        e.preventDefault();
        const prima = esiti.querySelector("[data-cerca-voce]");
        if (prima) prima.click();
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const elenco = Array.from(esiti.querySelectorAll("[data-cerca-voce]"));
        if (!elenco.length) return;
        attivo = Math.max(0, Math.min(elenco.length - 1, attivo + (e.key === "ArrowDown" ? 1 : -1)));
        elenco.forEach((a, i) => a.classList.toggle("is-active", i === attivo));
        elenco[attivo].scrollIntoView({ block: "nearest" });
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        apri();
        return;
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable) return;
        e.preventDefault();
        apri();
      }
    });
  }

  NP.cerca = { init: init, apri: apri, chiudi: chiudi };
})();
