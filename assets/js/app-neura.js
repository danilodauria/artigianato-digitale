/* ==========================================================================
   Artigianato Digitale · interfaccia di Neura
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

(function () {
  "use strict";

  const A = NP.app;
  const views = A.views;
  const esc = A.esc;

  const WELCOME = NP.neura.answer("").html;

  function renderLog(typing) {
    const log = document.getElementById("chatLog");
    if (!log) return;
    log.innerHTML = A.state.chat.map((m) =>
      '<div class="msg ' + m.role + '"><span class="msg-avatar" aria-hidden="true">' + (m.role === "neura" ? "N" : "Tu") + '</span><div class="msg-body">' + m.html + "</div></div>"
    ).join("") + (typing ? '<div class="msg neura typing"><span class="msg-avatar" aria-hidden="true">N</span><div class="msg-body" aria-label="Neura sta scrivendo"><i></i><i></i><i></i></div></div>' : "");
    log.scrollTop = log.scrollHeight;
  }

  function send(text) {
    const pulito = String(text || "").trim();
    if (!pulito) return;
    if (!A.state.chat.length) A.state.chat.push({ role: "neura", html: WELCOME });
    A.state.chat.push({ role: "user", html: "<p>" + esc(pulito) + "</p>" });
    renderLog(true);
    const input = document.getElementById("neuraInput");
    if (input) input.value = "";

    setTimeout(() => {
      const risposta = NP.neura.answer(pulito);
      A.state.chat.push({ role: "neura", html: risposta.html });
      renderLog(false);
      if (NP.voce && NP.voce.letturaAttiva()) NP.voce.parla(risposta.html);
    }, 320);
  }

  views.sendNeura = send;

  views.neura = function () {
    if (!A.state.chat.length) A.state.chat.push({ role: "neura", html: WELCOME });

    A.page(
      '<div class="page-head" style="margin-bottom:1.4rem"><p class="eyebrow">Neura · intelligenza locale</p><h1>Chiedi, capisci, controlla.</h1>' +
        '<p class="lead">Un assistente che lavora solo sui contenuti di questo programma. Niente cloud, niente account: le tue domande restano qui.</p></div>' +
      '<div class="neura-layout">' +
        '<section class="chat-panel" id="chat" aria-label="Conversazione con Neura">' +
          '<header class="chat-head"><span class="neura-orb" aria-hidden="true"></span><div><h2>Neura</h2><p>Conoscenza locale · nessun dato inviato</p></div><button class="chip chat-stop" type="button" id="neuraStop" title="Zittisci la voce">Stop</button><span class="chat-status">pronta</span></header>' +
          '<div class="chat-log" id="chatLog" role="log" aria-live="polite"></div>' +
          '<div class="chat-suggestions" id="chatSuggestions">' +
            NP.neura.suggestions.slice(0, 4).map((s) => '<button class="chip" type="button" data-suggestion="' + esc(s) + '">' + esc(s) + "</button>").join("") +
          "</div>" +
          '<div class="chat-composer"><label style="flex:1"><span class="sr-only">Scrivi a Neura</span><textarea class="textarea" id="neuraInput" rows="2" maxlength="700" placeholder="Scrivi una domanda: «che materiali usa il fabbro?»"></textarea></label>' +
            '<button class="chat-send" type="button" id="neuraSend" aria-label="Invia a Neura">' + A.ico("arrow") + "</button></div>" +
          '<p class="chat-note">Neura è un motore di conoscenza locale, non un modello generativo: risponde con i contenuti del programma e, se non sa, te lo dice. Non è un maestro. <button class="btn btn-ghost btn-small" type="button" data-clear-chat style="padding:0 .2rem;font-size:.68rem">Svuota chat</button></p>' +
        "</section>" +

        '<aside class="neura-side">' +
          '<div class="neura-intro"><h2>Che cosa posso fare</h2><ul>' +
            "<li>Spiegare una bottega e il suo mestiere.</li>" +
            "<li>Riassumere una scheda di storia, presente e futuro.</li>" +
            "<li>Cercare materiali, lavorazioni e restauro.</li>" +
            "<li>Ricordare le regole di sicurezza e i DPI.</li>" +
            "<li>Farti domande di quiz per allenarti.</li>" +
          "</ul></div>" +
          '<div class="callout" style="margin-top:1rem"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><p class="mb-0">Neura non sostituisce norme, manuali o il giudizio di un professionista. In caso di dubbio su un lavoro reale, fermati e chiedi a chi è qualificato.</p></div>' +
        "</aside>" +
      "</div>"
    );

    renderLog(false);

    const invia = document.getElementById("neuraSend");
    const input = document.getElementById("neuraInput");
    if (invia) invia.addEventListener("click", () => send(input ? input.value : ""));
    if (input) input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); }
    });

    document.querySelectorAll("[data-suggestion]").forEach((b) => {
      b.addEventListener("click", () => send(b.getAttribute("data-suggestion")));
    });

    const stop = document.getElementById("neuraStop");
    if (stop) stop.addEventListener("click", () => { if (NP.voce) NP.voce.ferma(); });

    const pulisci = document.querySelector("[data-clear-chat]");
    if (pulisci) pulisci.addEventListener("click", () => {
      A.state.chat = [];
      A.state.chat.push({ role: "neura", html: WELCOME });
      renderLog(false);
      if (NP.voce) NP.voce.ferma();
    });

    if (A.state.pendingAsk) {
      const domanda = A.state.pendingAsk;
      A.state.pendingAsk = null;
      setTimeout(() => send(domanda), 180);
    }
  };
})();
