/* ==========================================================================
   Artigianato Digitale · avvio ed eventi globali
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

(function () {
  "use strict";

  const A = NP.app;
  const THEME_KEY = A.PREFIX + "theme";

  /* Tema -------------------------------------------------------------------- */

  function currentTheme() {
    try {
      const salvato = localStorage.getItem(THEME_KEY);
      if (salvato === "dark" || salvato === "light") return salvato;
    } catch (e) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b1712" : "#1f4d3a");
    const btn = document.getElementById("themeBtn");
    if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Passa al tema chiaro" : "Passa al tema scuro");
  }

  applyTheme(currentTheme());

  /* Toast -------------------------------------------------------------------- */

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }
  A.toast = toast;

  /* Menu --------------------------------------------------------------------- */

  function closeMenus() {
    const nav = document.getElementById("mainNav");
    const btn = document.getElementById("menuBtn");
    if (nav) nav.classList.remove("is-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
    const more = document.getElementById("moreMenu");
    const mbtn = document.getElementById("moreBtn");
    if (more) more.hidden = true;
    if (mbtn) mbtn.setAttribute("aria-expanded", "false");
  }

  function bindGlobal() {
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      toast(next === "dark" ? "Tema scuro attivato." : "Tema chiaro attivato.");
    });

    const menuBtn = document.getElementById("menuBtn");
    if (menuBtn) menuBtn.addEventListener("click", () => {
      const nav = document.getElementById("mainNav");
      if (!nav) return;
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("no-scroll", open && window.innerWidth < 900);
    });

    const moreBtn = document.getElementById("moreBtn");
    if (moreBtn) moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const menu = document.getElementById("moreMenu");
      if (!menu) return;
      const open = menu.hidden;
      menu.hidden = !open;
      moreBtn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (e) => {
      const more = document.getElementById("moreMenu");
      if (more && !more.hidden && !e.target.closest(".nav-more")) {
        more.hidden = true;
        const b = document.getElementById("moreBtn");
        if (b) b.setAttribute("aria-expanded", "false");
      }

      const stampa = e.target.closest("[data-print]");
      if (stampa) { window.print(); return; }

      const chiedi = e.target.closest("[data-ask]");
      if (chiedi) {
        e.preventDefault();
        A.goNeura(chiedi.getAttribute("data-ask"));
        return;
      }
    });

    document.getElementById("mainNav").addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenus();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const menuAltro = document.getElementById("moreMenu");
        const eraAperto = !!(menuAltro && !menuAltro.hidden);
        closeMenus();
        if (eraAperto) {
          const apriAltro = document.getElementById("moreBtn");
          if (apriAltro) apriAltro.focus();
        }
      }
      if (location.hash.indexOf("#/quiz/") === 0) {
        if (["1", "2", "3", "4"].indexOf(e.key) !== -1) {
          e.preventDefault();
          A.quizKey(parseInt(e.key, 10) - 1);
        } else if (e.key === "Enter") {
          e.preventDefault();
          A.quizNextKey();
        }
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "nome-attestato") {
        e.target.removeAttribute("aria-invalid");
      }
    });

    window.addEventListener("scroll", () => {
      const header = document.getElementById("siteHeader");
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900) closeMenus();
    });

    window.addEventListener("hashchange", () => {
      closeMenus();
      if (NP.fascicolo) NP.fascicolo.pulisci();
      NP.cerca.chiudi();
      if (NP.voce) NP.voce.ferma();
      A.render();
    });
  }

  /* Avvio -------------------------------------------------------------------- */

  function init() {
    bindGlobal();
    NP.voce.init();
    NP.cerca.init();
    A.render();
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
          .then((registration) => {
            document.addEventListener("visibilitychange", () => {
              if (document.visibilityState === "visible" && registration) {
                registration.update().catch(() => {});
              }
            });
          })
          .catch(() => {});
      });
    }
    document.documentElement.classList.add("js-ready");
  }

  init();
})();
