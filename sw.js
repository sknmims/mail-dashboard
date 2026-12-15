// Network first, so an update shows up on the next open; the saved copy is for when you're offline.
const V = "mail-1", SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"], CDN = ["fonts.googleapis.com", "fonts.gstatic.com", "cdn.jsdelivr.net"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k.startsWith("mail-")).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), own = u.origin === location.origin; if (e.request.method !== "GET" || !own && !CDN.includes(u.host)) return;
  e.respondWith((async () => {
    const c = await caches.open(V), key = e.request.mode === "navigate" ? "index.html" : e.request;
    try { const r = await fetch(e.request); if (r.ok || r.type === "opaque") c.put(key, r.clone()); return r; }
    catch (x) { const r = await c.match(key); if (r) return r; throw x; }
  })());
});
