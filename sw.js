// Network first, saved copy when offline. Channel lists and video are never cached.
const FILES = ["/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open("braide5d").then(c => c.addAll(FILES))));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || !FILES.includes(u.pathname)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open("braide5d").then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
