/* Shafie Hub service worker: offline shell, push notifications, notification taps. */
var VERSION = 'hub-5d27da82e0';
var SHELL = ['./', 'index.html', 'app.css?v=5d27da82e0', 'app.js?v=5d27da82e0', 'config.js?v=5d27da82e0', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/badge-96.png', 'icons/favicon-64.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION && k !== 'hub-blobs'; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Pictures never change: cache first. Everything else: network first, so updates arrive, with the cache for offline.
  if (/\/(bg|icons)\//.test(url.pathname)) {
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) { var copy = res.clone(); if (res.ok) caches.open(VERSION).then(function (c) { c.put(req, copy); }); return res; });
    }));
    return;
  }
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || caches.match(req, { ignoreSearch: true }); }).then(function (hit) { return hit || caches.match('index.html'); });
  }));
});

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  var opts = {
    body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/badge-96.png',
    data: { url: d.url || '#/home' }, timestamp: Date.now(), requireInteraction: !!d.urgent, vibrate: d.urgent ? [200, 100, 200] : [80]
  };
  if (d.tag) { opts.tag = d.tag; opts.renotify = true; }
  e.waitUntil(self.registration.showNotification(d.title || 'Shafie Hub', opts).then(function () {
    var jobs = [self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) { list.forEach(function (c) { c.postMessage({ type: 'push' }); }); })];
    if (self.navigator && self.navigator.setAppBadge) jobs.push(self.registration.getNotifications().then(function (n) { return self.navigator.setAppBadge(n.length); }).catch(function () {}));
    return Promise.all(jobs);
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var hash = String((e.notification.data && e.notification.data.url) || '#/home').replace(/^[^#]*/, '') || '#/home';
  var scope = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (c.url.indexOf(scope) === 0 && 'focus' in c) { c.postMessage({ type: 'nav', url: hash }); return c.focus(); }
    }
    return self.clients.openWindow(scope + hash);
  }));
});
