/* ==========================================================================
   Artigianato Digitale · service worker
   Cache-first per l'app shell, network-first per le navigazioni.
   Licenza del codice: MIT · Danilo D'Auria
   ========================================================================== */

const VERSION = "ad-v1.0.2-1";
const SHELL = [
  "./",
  "index.html",
  "versioni.html",
  "manifest.webmanifest",
  "assets/css/styles.css",
  "assets/css/stampa.css",
  "assets/img/icon.svg",
  "assets/img/icon-192.png",
  "assets/img/icon-512.png",
  "assets/js/data-botteghe.js",
  "assets/js/data-botteghe-2.js",
  "assets/js/app.js",
  "assets/js/app-views.js",
  "assets/js/app-quiz.js",
  "assets/js/app-fascicolo.js",
  "assets/js/neura.js",
  "assets/js/app-neura.js",
  "assets/js/cerca.js",
  "assets/js/app-voce.js",
  "assets/js/app-status.js",
  "assets/js/app-init.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Niente PDF o file scaricati nella cache dell'app: sono allegati, non parte
  // dell'applicazione, e non devono occupare spazio senza un gesto esplicito.
  if (/\.(pdf|zip|exe|dmg|deb|appimage)$/i.test(url.pathname)) return;

  if (request.mode === "navigate") {
    const root = new URL(self.registration.scope).pathname;
    const isAppShell = url.pathname === root || url.pathname === root + "index.html";
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            const key = isAppShell ? "index.html" : request;
            caches.open(VERSION).then((cache) => cache.put(key, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      });
    })
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skipWaiting") self.skipWaiting();
});
