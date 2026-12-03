/* ==========================================================================
   Artigianato Digitale · nucleo dell'applicazione
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

window.NP = window.NP || {};

NP.app = (function () {
  "use strict";

  const app = document.getElementById("app");
  const views = {};
  const PREFIX = "artigianato-digitale:v1:";
  const SOGLIA = 70;
  const VERSIONE = "1.0.1";

  const ICONS = {
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4.3-4.3"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.7a5 5 0 0 1 0 6.6"/><path d="M18.6 5.6a9 9 0 0 1 0 12.8"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
    back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-2 2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l2-2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    leaf: '<path d="M12 22c0-8 3-14 9-18-1 9-5 15-9 18Z"/><path d="M12 22c0-6-2-10-7-13 0 7 3 11 7 13Z"/>'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* storage pieno o negato */ }
  }

  const state = {
    letto: readJSON("letto", {}),
    quizStats: readJSON("quiz", {}),
    attestati: readJSON("attestati", []),
    nome: readJSON("nome", ""),
    chat: [],
    pendingAsk: null,
    quiz: null
  };

  function saveLetto() { writeJSON("letto", state.letto); }
  function saveQuiz() { writeJSON("quiz", state.quizStats); }
  function saveAttestati() { writeJSON("attestati", state.attestati); }
  function saveNome() { writeJSON("nome", state.nome); }

  function botteghe() { return NP.botteghe || []; }

  function trova(id) {
    const elenco = botteghe();
    for (let i = 0; i < elenco.length; i++) if (elenco[i].id === id) return elenco[i];
    return null;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function numero(n) { return n < 10 ? "0" + n : String(n); }

  function dataIt(iso) {
    const d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) return dataIt();
    try {
      return d.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) {
      return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear();
    }
  }

  function lette(id) {
    const m = trova(id);
    const elenco = state.letto[id];
    if (!m || !Array.isArray(elenco)) return 0;
    return elenco.filter((s) => m.schede.some((sc) => sc.id === s)).length;
  }

  function perc(id) {
    const m = trova(id);
    if (!m || !m.schede.length) return 0;
    return Math.round((lette(id) / m.schede.length) * 100);
  }

  function voto(id) {
    const r = state.quizStats[id];
    return r && typeof r.best === "number" ? r.best : null;
  }

  function ico(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.leaf) + "</svg>";
  }

  function page(html, cls) {
    app.innerHTML = '<div class="page ' + (cls || "") + '"><div class="wrap">' + html + "</div></div>";
    const main = document.getElementById("main");
    if (main) main.focus({ preventScroll: true });
  }

  function aggiornaNav(vista) {
    const mappa = { home: "#/", botteghe: "#/botteghe", corsi: "#/corsi", attestato: "#/attestato", licenze: "#/licenze", neura: "#/neura" };
    const attivo = mappa[vista] || (vista === "corso" || vista === "quiz" || vista === "ripasso" || vista === "fascicolo" ? "#/botteghe" : "");
    document.querySelectorAll("#mainNav a[data-nav]").forEach((a) => {
      if (a.getAttribute("href") === attivo) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function render() {
    if (!app) return;
    const parti = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
    const vista = parti[0] || "home";
    const id = parti[1] || "";
    let fn = views[vista];

    if ((vista === "corso" || vista === "quiz" || vista === "ripasso" || vista === "fascicolo") && !trova(id)) fn = views.nonTrovata;

    if (fn) fn(id);
    else views.nonTrovata();

    aggiornaNav(fn && fn.vista ? fn.vista : vista);

    if (location.hash && location.hash.indexOf("#/") !== 0) return;
    const main = document.getElementById("main");
    if (main && main.getAttribute("data-prima") === "1") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (main) {
      main.setAttribute("data-prima", "1");
    }
  }

  function goNeura(domanda) {
    state.pendingAsk = domanda || null;
    if (location.hash === "#/neura") {
      if (domanda && views.sendNeura) views.sendNeura(domanda);
      state.pendingAsk = null;
    } else {
      location.hash = "#/neura";
    }
  }

  const api = {
    state, views, PREFIX, SOGLIA, VERSIONE,
    botteghe, trova, esc, numero, dataIt, lette, perc, voto,
    ico, page, render, goNeura,
    saveLetto, saveQuiz, saveAttestati, saveNome,
    readJSON, writeJSON
  };

  return api;
})();
