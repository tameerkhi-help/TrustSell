/* Trust Sell service worker
   Sirf site ki apni files cache hoti hain (HTML/CSS/JS/icons).
   Firebase data, Google fonts aur koi bhi dusri website cache
   NAHI hoti — ads/chat hamesha live network se aate hain.

   Purana version chipakne se bachao:
   - Page (navigation) hamesha network-first hai; net na ho tab
     cached page khulta hai.
   - style.css/app.js par ?v= version number hai, naya upload =
     naya URL = nayi file. Cache-first sirf in versioned files par.
   - Naya service worker aate hi purane saare cache saaf ho jate
     hain (activate) aur skipWaiting se foran lag jata hai. */
var CACHE_NAME = "trustsell-v1806500000";
var CORE_FILES = [
  "./",
  "./index.html",
  "./style.css?v=1806500000",
  "./app.js?v=1806500000",
  "./img/favicon.svg",
  "./manifest.json",
  "./img/icon-192.svg",
  "./img/icon-512.svg",
  "./img/icon-maskable-512.svg",
  "./img/mobiles.svg",
  "./img/cars.svg",
  "./img/bikes.svg",
  "./img/property.svg",
  "./img/electronics.svg",
  "./img/appliances.svg",
  "./img/fashion.svg",
  "./img/furniture.svg",
  "./img/jobs.svg",
  "./img/services.svg",
  "./img/animals.svg",
  "./img/kids.svg",
  "./img/books.svg",
  "./img/business.svg",
  "./img/watches.svg",
  "./img/other.svg",
  "./img/vehicleparts.svg",
  "./img/computers.svg",
  "./img/gaming.svg",
  "./img/beauty.svg",
  "./img/homegarden.svg",
  "./img/agriculture.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(CORE_FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name === CACHE_NAME ? null : caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  /* Dusri websites (Firebase, fonts, Google) bilkul cache nahi */
  if (url.origin !== self.location.origin) return;

  /* Page khulna: pehle network (naya version), net na ho to cache */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req,{cache:"no-store"}).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put("./index.html", copy);
        });
        return res;
      }).catch(function () {
        return caches.match("./index.html").then(function (cached) {
          return cached || caches.match("./");
        });
      })
    );
    return;
  }

  var isVersionedAsset = /[?&]v=/.test(url.search);
  if (isVersionedAsset) {
    /* Version number wala URL kabhi purana nahi hota */
    event.respondWith(
      caches.match(req).then(function (cached) {
        if (cached) return cached;
        return fetch(req,{cache:"no-store"}).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        });
      })
    );
    return;
  }

  /* Baaki apni files (pictures waghera):
     pehle cache se foran, peeche network se taza kar do */
  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});

/* Notification par tap: app kholo / wahi chat ya ad par le jao */
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var target = (event.notification.data && event.notification.data.url) || "./";
  var targetUrl = new URL(target, self.registration.scope).href;
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf(self.registration.scope) === 0 && "focus" in list[i]) {
          if ("navigate" in list[i]) list[i].navigate(targetUrl);
          return list[i].focus();
        }
      }
      return clients.openWindow(targetUrl);
    })
  );
});
