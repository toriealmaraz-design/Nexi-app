// Minimal service worker — just enough to satisfy PWA installability
// requirements. Not doing aggressive caching here since the model itself
// is already cached by the browser after first download.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Pass-through: just let the network handle every request normally.
  event.respondWith(fetch(event.request));
});
