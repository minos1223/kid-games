/* 離線功能：第一次連網時把所有檔案存起來，之後沒網路也能玩 */
var PREFIX = "kid-games-", CACHE = PREFIX + "a38e481184", FILES = ["./", "bubbles.html", "bubbles.svg", "care.html", "care.webp", "coloring.html", "coloring.svg", "help.html", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "match.webp", "menu-bg.webp", "numbers.html", "numbers.webp", "peekaboo.html", "peekaboo.webp", "write.html", "write.webp"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    /* 只清自己的舊版，不動同網域的其他網站 */
    return Promise.all(keys.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); });
  }));
});
