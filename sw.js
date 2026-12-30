// Service worker de Street25: hace instalables la tienda, el admin y el portal de socios.
// Solo guarda copia de las páginas de este sitio (para abrir rápido o sin señal). Nunca guarda la API ni los pagos.
const CACHE = "st25-v2";
const BASE = ["/", "/admin.html", "/socios.html", "/pwa.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return; // API de Apps Script, fuentes, imágenes externas: directo a la red
  if (/^\/[^/]+\//.test(u.pathname) && u.pathname.indexOf("/iconos/") !== 0) return; // no tocar otras apps del sitio (onix, dateelgusto...)
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match(r.mode === "navigate" ? "/" : r))));
});
