// مكتبة التميز — Service Worker لتثبيت التطبيق على الموبايل
// الشبكة أولًا عشان أي تحديث يوصل فورًا، والكاش بديل لو النت قطع.
const CACHE = "tamayoz-v34";
const CORE = [
  "./",
  "./index.html",
  "./firebase-config.js",
  "./assets/owner-photo.js",
  "./assets/logo-v2.js",
  "./assets/books-bg.js",
  "./assets/icon-v2.svg",
  "./manifest.webmanifest"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // Firebase وتيليجرام يعدّوا على طول
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(hit => hit || caches.match("./index.html")))
  );
});
