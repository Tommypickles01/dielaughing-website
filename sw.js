// Cleanup worker. Do not delete this file.
//
// For a short time on April 4, 2026 this site shipped a service worker that
// served index.html and home.html from a saved copy forever. Browsers that
// installed it keep showing that old page until /sw.js gives them a
// replacement. This is the replacement: it deletes the saved copies, removes
// itself, and reloads any open pages. Nothing on the site registers it, so new
// visitors never run it.
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var names = await caches.keys();
    await Promise.all(names.map(function (name) { return caches.delete(name); }));
    var pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    await self.registration.unregister();
    pages.forEach(function (page) {
      page.navigate(page.url).catch(function () {});
    });
  })());
});
