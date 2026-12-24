const CACHE_NAME = "adarshxai-cache-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.json",
  "./css/accessibility.css",
  "./css/animations.css",
  "./css/back-to-top.css",
  "./css/calendar.css",
  "./css/effects.css",
  "./css/note.css",
  "./css/preloader.css",
  "./css/qr-generator.css",
  "./css/quote.css",
  "./css/responsive.css",
  "./css/scroll-progress.css",
  "./css/scroll-reveal.css",
  "./css/widgets.css",
  "./js/config.js",
  "./js/data.js",
  "./js/index.js",
  "./js/music.js"
];

// Install: cache core website files.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        APP_FILES.map(async (file) => {
          try {
            await cache.add(file);
          } catch (error) {
            console.warn("Cache skipped:", file, error);
          }
        })
      );

      await self.skipWaiting();
    })
  );
});

// Activate: remove older AdarshXAI caches.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith("adarshxai-cache-") &&
              key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })
  );
});

// Fetch: network first, then cached fallback (with offline.html for pages).
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, copy);
          });
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;

        if (request.mode === "navigate") {
          return (
            (await caches.match("./offline.html")) ||
            (await caches.match("./index.html")) ||
            new Response("You are offline.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            })
          );
        }

        return new Response("", { status: 503 });
      })
  );
});
