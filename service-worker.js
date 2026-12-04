const CACHE_NAME = "nami-calc-v2";

const arquivos = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./assets/icon.png",
  "./assets/icon192.png",
  "./assets/icon512.png",
  "./assets/nami1.gif",
  "./assets/nami2.gif",
  "./assets/nami4.gif",
  "./assets/nami5.gif",
  "./assets/nami7.gif",
  "./assets/nami8.gif",
  "./assets/nami9.gif",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(arquivos);
    }),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    }),
  );
});
