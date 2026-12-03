/* ==========================================================================
   Artigianato Digitale · voce e lettura ad alta voce
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

window.NP = window.NP || {};

NP.voce = (function () {
  "use strict";

  const A = NP.app;
  const prefs = A.readJSON("voce", { attiva: false, volume: 80 });

  function salva() { A.writeJSON("voce", prefs); }

  function disponibile() {
    return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  }

  function testoDa(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return String(div.textContent || "").replace(/\s+/g, " ").trim();
  }

  function parla(html) {
    if (!disponibile()) return false;
    const testo = testoDa(html).slice(0, 4000);
    if (!testo) return false;
    window.speechSynthesis.cancel();
    const voce = new SpeechSynthesisUtterance(testo);
    voce.lang = "it-IT";
    voce.rate = 0.98;
    voce.volume = Math.max(0, Math.min(1, prefs.volume / 100));
    window.speechSynthesis.speak(voce);
    return true;
  }

  function ferma() {
    if (disponibile()) window.speechSynthesis.cancel();
  }

  function letturaAttiva() { return !!prefs.attiva; }

  function aggiornaBottone() {
    const btn = document.getElementById("voiceBtn");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(!!prefs.attiva));
    btn.setAttribute("title", prefs.attiva ? "Non leggere più le risposte di Neura" : "Leggi ad alta voce le risposte di Neura");
    if (!disponibile()) btn.setAttribute("title", "Questo browser non legge ad alta voce");
  }

  function impostaAttiva(valore) {
    prefs.attiva = !!valore;
    salva();
    aggiornaBottone();
    if (!prefs.attiva) ferma();
  }

  function impostaVolume(valore) {
    prefs.volume = Math.max(0, Math.min(100, parseInt(valore, 10) || 0));
    salva();
  }

  function init() {
    aggiornaBottone();
    const btn = document.getElementById("voiceBtn");
    if (btn) btn.addEventListener("click", () => {
      if (!disponibile()) {
        if (A.toast) A.toast("Questo browser non legge ad alta voce.");
        return;
      }
      impostaAttiva(!prefs.attiva);
      if (A.toast) A.toast(prefs.attiva ? "Lettura delle risposte attiva." : "Lettura delle risposte spenta.");
    });
  }

  return {
    parla: parla,
    ferma: ferma,
    letturaAttiva: letturaAttiva,
    impostaAttiva: impostaAttiva,
    impostaVolume: impostaVolume,
    init: init,
    preferenze: prefs
  };
})();
