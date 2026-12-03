/* ==========================================================================
   Artigianato Digitale · barra di stato
   Licenza del codice: MIT · Danilo D'Auria
   --------------------------------------------------------------------------
   Dice sempre, sotto l'intestazione, dove sta girando il programma (browser,
   app installata o pacchetto desktop), che Neura lavora sul dispositivo, quale
   sistema è in uso e se c'è connessione. Da qui si torna indietro, si regolano
   volume e luminosità e si ferma la voce.
   ========================================================================== */

(function () {
  "use strict";

  const A = NP && NP.app;
  if (!A) return;

  const esc = A.esc;
  const SISTEMI = { win32: "Windows", darwin: "macOS", linux: "Linux", freebsd: "FreeBSD" };

  let rete = true;

  function sistemaOperativo() {
    const piattaforma = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    const chiave = Object.keys(SISTEMI).find((k) => piattaforma.toLowerCase().indexOf(k) !== -1);
    if (chiave) return SISTEMI[chiave];
    if (/android/i.test(navigator.userAgent)) return "Android";
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) return "iOS";
    return "Sistema sconosciuto";
  }

  function modalita() {
    if (window.npDesktop && window.npDesktop.platform) return "Programma desktop";
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return "App installata";
    if (window.navigator.standalone) return "App installata";
    return "Browser";
  }

  function aggiornaRete() {
    rete = navigator.onLine !== false;
    const dot = document.getElementById("statusReteDot");
    const testo = document.getElementById("statusReteText");
    if (dot) dot.setAttribute("data-state", rete ? "ok" : "off");
    if (testo) testo.textContent = rete ? "Online" : "Offline";
    const chip = document.getElementById("statusRete");
    if (chip) {
      chip.title = rete ? "Connesso a internet" : "Nessuna connessione: il programma funziona lo stesso";
      chip.setAttribute("aria-label", "Stato della connessione: " + (rete ? "connesso" : "non connesso"));
    }
  }

  /* Luminosità ------------------------------------------------------------- */

  const lume = A.readJSON("lume", { valore: 100 });

  function impostaLume(valore) {
    const v = Math.min(100, Math.max(40, parseInt(valore, 10) || 100));
    lume.valore = v;
    A.writeJSON("lume", lume);
    const velo = document.getElementById("lume");
    if (velo) velo.style.opacity = String(((100 - v) / 100) * 0.7);
  }

  function costruisci() {
    const bar = document.createElement("div");
    bar.className = "status-bar no-print";
    bar.innerHTML =
      '<div class="wrap status-inner">' +
        '<button type="button" class="status-chip" id="statusBack" title="Torna alla pagina precedente">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg><span>Indietro</span></button>' +
        '<span class="status-chip" id="statusMode" title="Dove gira il programma e come lavora Neura">' +
          '<span class="status-dot" data-state="ok" aria-hidden="true"></span><span>' + esc(modalita()) + '</span>' +
          '<span class="status-sep" aria-hidden="true">·</span>' +
          '<span class="status-dot status-dot-sm" data-state="ok" aria-hidden="true"></span>' +
          '<span class="status-ai">Neura locale: pronta</span></span>' +
        '<span class="status-chip status-os" id="statusOs" title="Sistema operativo in uso">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>' +
          '<span>' + esc(sistemaOperativo()) + '</span></span>' +
        '<button type="button" class="status-chip" id="statusRete" title="Connesso a internet" aria-label="Stato della connessione">' +
          '<span class="status-dot" id="statusReteDot" data-state="ok" aria-hidden="true"></span>' +
          '<span id="statusReteText">Online</span></button>' +
        '<label class="status-chip status-range" title="Volume della lettura ad alta voce">' +
          '<span>Volume</span><input type="range" id="statusVolume" min="0" max="100" step="5" value="80" aria-label="Volume della lettura ad alta voce"></label>' +
        '<label class="status-chip status-range" title="Luminosità della pagina">' +
          '<span>Luce</span><input type="range" id="statusLume" min="40" max="100" step="5" value="100" aria-label="Luminosità della pagina"></label>' +
        '<button type="button" class="status-chip status-stop" id="statusStop" title="Ferma la voce">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/></svg><span>Ferma l\'audio</span></button>' +
      '</div>';

    const header = document.getElementById("siteHeader");
    if (header && header.parentNode) header.parentNode.insertBefore(bar, header.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);

    const velo = document.createElement("div");
    velo.className = "lume no-print";
    velo.id = "lume";
    velo.setAttribute("aria-hidden", "true");
    document.body.appendChild(velo);
    impostaLume(lume.valore);

    const back = document.getElementById("statusBack");
    if (back) back.addEventListener("click", () => {
      if (window.history && typeof window.history.back === "function" && ((location.hash && location.hash !== "#/") || window.history.length > 1)) {
        window.history.back();
        return;
      }
      location.hash = "#/";
    });

    const volume = document.getElementById("statusVolume");
    if (volume) {
      volume.value = String(NP.voce ? NP.voce.preferenze.volume : 80);
      volume.addEventListener("input", () => { if (NP.voce) NP.voce.impostaVolume(volume.value); });
    }

    const luce = document.getElementById("statusLume");
    if (luce) {
      luce.value = String(lume.valore);
      luce.addEventListener("input", () => impostaLume(luce.value));
    }

    const stop = document.getElementById("statusStop");
    if (stop) stop.addEventListener("click", () => {
      if (NP.voce) NP.voce.ferma();
      if (A.toast) A.toast("Voce fermata.");
    });

    window.addEventListener("online", aggiornaRete);
    window.addEventListener("offline", aggiornaRete);
    aggiornaRete();
  }

  costruisci();

  NP.status = { aggiornaRete: aggiornaRete, rete: () => rete };
})();
