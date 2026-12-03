#!/usr/bin/env node
/* Verifica dei contenuti e del rendering di Artigianato Digitale, senza rete. */
"use strict";

const path = require("path");
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");

global.window = global;

let errori = 0;
let controlli = 0;
function ok(cond, msg) {
  controlli++;
  if (!cond) { errori++; console.error("✗ " + msg); }
}

const RADICE = path.join(__dirname, "..");
const JS = path.join(RADICE, "assets", "js");

/* --------------------------------------------------------------------------
   1. Dati
   -------------------------------------------------------------------------- */

require(path.join(JS, "data-botteghe.js"));
require(path.join(JS, "data-botteghe-2.js"));
require(path.join(JS, "neura.js"));

const botteghe = global.NP.botteghe;
const schede = botteghe.reduce((n, b) => n + b.schede.length, 0);
const domande = botteghe.reduce((n, b) => n + b.quiz.length, 0);

console.log("Dati: " + botteghe.length + " botteghe, " + schede + " schede, " + domande + " domande.");

ok(botteghe.length === 8, "ci sono 8 botteghe");
ok(schede === 40, "ci sono 40 schede (" + schede + ")");
ok(domande === 48, "ci sono 48 domande di quiz (" + domande + ")");

const ids = new Set();
botteghe.forEach((b) => {
  ["id", "nome", "titolo", "claim", "intro", "icona", "numero", "durata", "schede", "materiali", "lavorazioni", "restauro", "digitale", "sicurezza", "dpi", "quiz"].forEach((k) => ok(b[k] !== undefined, b.id + ": manca " + k));
  ok(!ids.has(b.id), "id bottega duplicato: " + b.id);
  ids.add(b.id);
  ok(b.schede.length > 0 && b.materiali.length > 0 && b.lavorazioni.length > 0, b.id + ": sezioni vuote");
  ok(b.quiz.length > 0 && b.quiz.every((q) => Array.isArray(q.o) && q.o.length >= 3 && q.c >= 0 && q.c < q.o.length), b.id + ": quiz malformato");
  ok(Array.isArray(b.sicurezza) && b.sicurezza.length > 0, b.id + ": sicurezza vuota");
  b.schede.forEach((s) => {
    ok(s.id && s.titolo && s.storia && s.presente && s.futuro, b.id + ": scheda incompleta " + s.id);
    ok(Array.isArray(s.punti) && s.punti.length > 0, b.id + ": scheda senza punti " + s.id);
  });
  ok(b.quiz.every((q) => typeof q.sp === "string" && q.sp.length > 20), b.id + ": spiegazioni troppo brevi");
});

/* Neura */
const cerca = NP.neura.search("legno");
ok(Array.isArray(cerca) && cerca.length > 0, "Neura non trova «legno»");
ok(NP.neura.search("qzxqzx").length === 0, "Neura inventa risultati");
ok(NP.neura.answer("qzxqzx").html.indexOf("Non lo so") !== -1, "Neura non ammette di non sapere");
ok(NP.neura.answer("restauro").html.indexOf("#/corso/") !== -1, "Neura non collega le schede");
ok(NP.neura.suggestions.length >= 4, "Neura ha poche proposte");

/* --------------------------------------------------------------------------
   2. Rendering delle viste (jsdom)
   -------------------------------------------------------------------------- */

const html = fs.readFileSync(path.join(RADICE, "index.html"), "utf8").replace(/<script src="[^"]+"><\/script>/g, "");
const virtualConsole = new VirtualConsole();
const dom = new JSDOM(html, { runScripts: "outside-only", url: "http://localhost/", virtualConsole });
const w = dom.window;
w.HTMLElement.prototype.scrollIntoView = function () {};
w.scrollTo = function () {};

const file = [
  "data-botteghe", "data-botteghe-2", "app", "app-views", "app-quiz", "neura",
  "app-neura", "cerca", "app-voce", "app-status", "app-fascicolo", "app-init"
];
file.forEach((f) => {
  try {
    w.eval(fs.readFileSync(path.join(JS, f + ".js"), "utf8") + "\n//# sourceURL=" + f + ".js");
  } catch (e) {
    errori++;
    controlli++;
    console.error("✗ errore in " + f + ".js: " + e.message);
  }
});

function vai(hash) {
  w.location.hash = hash;
  w.dispatchEvent(new w.HashChangeEvent("hashchange"));
  return w.document.getElementById("app").textContent;
}

ok(!!w.document.getElementById("statusVolume"), "manca il volume nella barra di stato");
ok(!!w.document.getElementById("statusLume"), "manca la luminosità nella barra di stato");
ok(!!w.document.getElementById("statusRete"), "manca lo stato della connessione");

const home = vai("#/");
ok(home.indexOf("Le mani conoscono il mestiere") !== -1, "home non renderizzata");

const cat = vai("#/botteghe");
ok(cat.indexOf("Le otto botteghe") !== -1, "catalogo non renderizzato");
ok(w.document.querySelectorAll(".plant-card").length === 8, "il catalogo non mostra 8 botteghe");

const corso = vai("#/corso/legno");
ok(corso.indexOf("Falegnameria") !== -1 || corso.indexOf("legno") !== -1, "corso non renderizzato");
ok(w.document.querySelectorAll(".scheda").length > 0, "nessuna scheda nel corso");
ok(w.document.querySelectorAll("[data-tab]").length >= 5, "mancano i tab del corso");
ok(corso.indexOf("Apri il fascicolo stampabile") !== -1, "il corso non offre il fascicolo stampabile");

const rip = vai("#/ripasso/legno");
ok(w.document.querySelectorAll("[data-gira]").length > 0, "nessuna carta di ripasso");

/* Fascicolo stampabile */
const fasc = vai("#/fascicolo/legno");
const m0 = w.NP.app.trova("legno");
ok(fasc.indexOf("Fascicolo del corso") !== -1, "fascicolo non renderizzato");
ok(w.document.querySelectorAll(".fascicolo-scheda").length === m0.schede.length, "il fascicolo non contiene tutte le schede");
ok(fasc.indexOf("Ripasso lampo") !== -1, "manca il ripasso lampo nel fascicolo");
ok(w.document.querySelectorAll(".fascicolo-quiz-voce").length === m0.quiz.length, "il quiz del fascicolo non ha tutte le domande");
ok(w.document.querySelectorAll(".fascicolo-risposta").length === m0.quiz.length, "il quiz del fascicolo non ha tutte le soluzioni");
ok(w.document.querySelectorAll(".fascicolo-opzioni .giusta").length === m0.quiz.length, "il quiz del fascicolo non segna le risposte corrette");
ok(fasc.indexOf("Spiegazione.") !== -1, "il fascicolo non riporta le spiegazioni");
ok(!!w.document.querySelector("[data-print]"), "manca il pulsante di stampa del fascicolo");
const stile = w.document.getElementById("stile-fascicolo");
ok(!!stile && stile.href.indexOf("stampa.css") !== -1, "il fascicolo non carica stampa.css");

vai("#/corso/legno");
ok(!w.document.getElementById("stile-fascicolo"), "lo stile del fascicolo resta dopo l'uscita");

const neura = vai("#/neura");
ok(neura.indexOf("Chiedi, capisci, controlla") !== -1, "Neura non renderizzata");

const att = vai("#/attestato");
ok(att.indexOf("Attestato finale") !== -1, "attestato non renderizzato");
ok(att.indexOf("Nessun percorso ancora superato") !== -1 || !!w.document.getElementById("modulo-attestato"), "attestato senza stato iniziale");

/* Quiz completo: 6 risposte corrette */
vai("#/quiz/legno");
const avvia = w.document.querySelector("[data-quiz-start]");
ok(!!avvia, "manca il pulsante per iniziare il quiz");
if (avvia) {
  avvia.click();
  const m = w.NP.app.trova("legno");
  for (let i = 0; i < m.quiz.length; i++) {
    const giusta = m.quiz[i].c;
    const opt = w.document.querySelector('[data-opt="' + giusta + '"]');
    ok(!!opt, "domanda " + (i + 1) + ": manca la risposta");
    if (opt) opt.click();
    const next = w.document.querySelector("[data-quiz-next]");
    ok(!!next, "domanda " + (i + 1) + ": manca «successiva»");
    if (next) next.click();
  }
  const esito = w.document.getElementById("app").textContent;
  ok(esito.indexOf("Percorso superato") !== -1, "il quiz perfetto non risulta superato");
  ok(w.NP.app.voto("legno") === 100, "il punteggio migliore non è 100");
}

/* Attestato con nome */
const att2 = vai("#/attestato");
ok(att2.indexOf("Genera l'attestato") !== -1, "il modulo dell'attestato non compare dopo il quiz");
const modulo = w.document.getElementById("modulo-attestato");
if (modulo) {
  w.document.getElementById("nome-attestato").value = "Maria Rossi";
  w.document.getElementById("corso-attestato").value = "legno";
  modulo.dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true }));
  const testo = w.document.getElementById("app").textContent;
  ok(testo.indexOf("Maria Rossi") !== -1, "l'attestato non riporta il nome");
  ok(/ADB-/.test(testo), "l'attestato non ha il codice di verifica");
}

/* Ricerca */
const cercaBtn = w.document.getElementById("cercaBtn");
ok(!!cercaBtn, "manca il pulsante di ricerca");
if (cercaBtn) {
  cercaBtn.click();
  const input = w.document.getElementById("cercaInput");
  ok(!!input && !w.document.getElementById("cercaModal").hidden, "la ricerca non si apre");
  input.value = "restauro";
  input.dispatchEvent(new w.Event("input"));
  ok(w.document.querySelectorAll("[data-cerca-voce]").length > 0, "la ricerca non trova «restauro»");
}

/* --------------------------------------------------------------------------
   3. File e versione
   -------------------------------------------------------------------------- */

const pkg = JSON.parse(fs.readFileSync(path.join(RADICE, "package.json"), "utf8"));
ok(pkg.version === w.NP.app.VERSIONE, "la versione di package.json non coincide con l'app");
ok(fs.readFileSync(path.join(RADICE, "index.html"), "utf8").indexOf("v" + pkg.version) !== -1, "la versione non compare nel piè di pagina");
ok(fs.readFileSync(path.join(RADICE, "sw.js"), "utf8").indexOf(pkg.version) !== -1, "la versione non compare nel service worker");

const stampaCss = fs.readFileSync(path.join(RADICE, "assets/css/stampa.css"), "utf8");
ok(stampaCss.indexOf("A4 portrait") !== -1, "stampa.css non impagina in A4 verticale");
ok(fs.existsSync(path.join(RADICE, "assets/js/app-fascicolo.js")), "manca assets/js/app-fascicolo.js");

["manifest.webmanifest", "sw.js", "LICENSE", "LICENSE-CONTENT.md", ".nojekyll", "assets/img/icon.svg", "assets/img/icon-192.png", "assets/img/icon-512.png"].forEach((f) => {
  ok(fs.existsSync(path.join(RADICE, f)), "manca il file " + f);
});

console.log("\n" + (errori ? "✗ " + errori + " errori su " + controlli + " controlli" : "✓ " + controlli + " controlli superati"));
process.exit(errori ? 1 : 0);
