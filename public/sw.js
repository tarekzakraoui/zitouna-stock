// Keeps the app on the device so it opens with no internet.
// Change VERSION whenever you publish a new version of the app.
const VERSION = "zitouna-stock-v2.28";
const SHELL = [
  "./", "./index.html", "./config.js", "./manifest.webmanifest",
  "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/icon-maskable-512.png",
  "./labels.js", "./poster.js", "./labels.css",
  ...["latin", "arabic"].flatMap(s => [500, 700, 800].map(w => `./fonts/rubik-${s}-${w}-normal.woff2`)),
  "/__/firebase/init.json"
];
const FB = "https://www.gstatic.com/firebasejs/10.12.2/";
const LIBS = [
  FB + "firebase-app.js", FB + "firebase-auth.js", FB + "firebase-firestore.js",
  "https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js",
  "https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js"
];
// Outside files that may be kept for offline use (code libraries and the font)
const KEEP = ["www.gstatic.com", "cdn.jsdelivr.net", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all([
    ...SHELL.map(u => c.add(new Request(u, {cache: "reload"})).catch(() => {})),
    ...LIBS.map(u => c.add(new Request(u, {mode: "cors"})).catch(() => {}))
  ])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function timeout(ms){ return new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms)); }

self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);

  // The app's own files: try the internet first (to get updates), fall back to the saved copy
  if(url.origin === self.location.origin){
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        // "no-cache": asks the server every time, so the browser's own copy never hides an update
        const res = await Promise.race([fetch(req, {cache: "no-cache"}).catch(() => fetch(req)), timeout(5000)]);
        if(res && res.ok) cache.put(req, res.clone());
        return res;
      } catch(err) {
        const hit = await cache.match(req, {ignoreSearch: true});
        if(hit) return hit;
        if(req.mode === "navigate") return (await cache.match("./index.html")) || Response.error();
        return Response.error();
      }
    })());
    return;
  }

  // Code libraries and font: use the saved copy, fetch it once if missing
  if(KEEP.includes(url.hostname)){
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const hit = await cache.match(req);
      if(hit) return hit;
      const res = await fetch(req);
      if(res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
      return res;
    })());
  }
  // Everything else (the Firebase database and sign-in) goes straight to the internet;
  // Firebase keeps its own offline copy of the data.
});
