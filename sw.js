// DEVRAN servis çalışanı — sürümlü önbellek; index.html önce ağdan, olmazsa önbellekten
const ONBELLEK = "devran-2026.12.25-1252";
const DOSYALAR = ["./", "./index.html", "./manifest.webmanifest", "./simge-192.png", "./simge-512.png", "./simge-maskable-512.png", "./apple-touch-icon.png", "./sahne/cag1.webp", "./sahne/otag1.webp", "./figur/cag1-a.webp?s=2026.12.25-1252", "./figur/cag1-b.webp?s=2026.12.25-1252", "./figur/ikon.webp?s=2026.12.25-1252"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(ONBELLEK).then((c) => Promise.all(DOSYALAR.map((d) => c.add(d).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((a) => Promise.all(a.filter((k) => k.startsWith("devran-") && k !== ONBELLEK).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const sayfa = r.mode === "navigate" || /\/(index\.html)?$/.test(new URL(r.url).pathname);
  if (sayfa) {
    e.respondWith(fetch(r).then((y) => { const k = y.clone(); caches.open(ONBELLEK).then((c) => c.put("./index.html", k)); return y; })
      .catch(() => caches.match("./index.html").then((y) => y || caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((y) => y || fetch(r).then((n) => { if (n.ok) { const k = n.clone(); caches.open(ONBELLEK).then((c) => c.put(r, k)); } return n; })));
});
