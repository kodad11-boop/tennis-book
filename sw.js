/* Minimal service worker: no caching or request interception.
   This avoids interfering with Firebase authentication and synchronization. */
self.addEventListener('install', function (event) {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
