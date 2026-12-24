
const CACHE_NAME = "adarshxai-cache-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./css/responsive.css",
  "./css/animations.css",
  "./css/effects.css",
  "./css/advanced-ui.css",
  "./js/app.js",
  "./js/animations.js",
  "./js/advanced-ui.js",
  "./js/weather.js",
  "./js/world-clock.js",
  "./js/calendar.js",
  "./js/qr-generator.js",
  "./js/note.js",
  "./js/search.js",
  "./js/portfolio-filters.js",
  "./assets/icons/favicon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./css/widgets.css"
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

// Fetch: network first, then cached fallback.
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (
    request.method !== "GET" ||
    new URL(request.url).origin !== self.location.origin
  ) {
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
            (await caches.match("./index.html")) ||
            new Response("You are offline.", {
              status: 503,
              headers: {
                "Content-Type": "text/plain; charset=utf-8"
              }
            })
          );
        }

        return new Response("", { status: 503 });
      })
  );
});
