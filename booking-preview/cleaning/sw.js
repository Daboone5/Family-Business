// The cleaning app's service worker (try-it version on the website preview). It always asks the
// network first, so a new version shows up the next time the app opens with signal, and keeps the
// last copy of each file so the app still opens when the signal drops.
var CACHE = "cleaning-try-v1";
var START = ["/booking-preview/cleaning/", "/booking-preview/img/logo.png", "/booking-preview/cleaning/icon-192.png"];

self.addEventListener("install", function (event) {
    event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(START); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
    event.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
    }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (event) {
    var request = event.request;
    if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
    event.respondWith(fetch(request).then(function (response) {
        if (response.ok) {
            var copy = response.clone();
            caches.open(CACHE).then(function (cache) { return cache.put(request, copy); });
        }
        return response;
    }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (hit) { return hit || Response.error(); });
    }));
});
