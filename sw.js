/* sw.js, St. John's Autism Toolkit for Professionals (10 Dec 2026).
   An older, unrelated site (Department Without Walls, a psychiatry residency toolkit) once installed an offline app at this
   address. The autism toolkit registers no service worker. A browser that still has the old one fetches this file when it
   checks for updates; this version deletes the old app's caches and removes itself. Pages then load from the website as usual.
   Keep this file in the repository. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k.indexOf('dww-') === 0; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.registration.unregister(); })
  );
});
