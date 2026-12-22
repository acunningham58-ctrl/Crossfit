// Keeps the Hub and training app working offline (e.g. in the gym with no signal).
// Online it always fetches the newest version first; offline it uses the last copy it saw.
const CACHE = "hub-v1";
const FILES = ["hub.html", "index.html", "program.js", "manifest.webmanifest", "icons/hub-180.png", "icons/hub-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Network first, but give up after 4 s on a weak signal and use the saved copy.
  const net = fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  const slow = new Promise((_, no) => setTimeout(no, 4000));
  e.respondWith(
    Promise.race([net, slow]).catch(() =>
      caches.match(req, { ignoreSearch: true }).then(hit => hit || net.catch(() => caches.match("hub.html")))
    )
  );
});
