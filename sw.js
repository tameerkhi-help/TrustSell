/* Trust Sell service worker
   Sirf site ki apni files cache hoti hain (HTML/CSS/JS/icons).
   Firebase data, Google fonts aur koi bhi dusri website cache
   NAHI hoti — ads/chat hamesha live network se aate hain.

   Purana version chipakne se bachao:
   - Page (navigation) hamesha network-first hai; net na ho tab
     cached page khulta hai.
   - css/js files par ?v= version number hai, naya upload =
     naya URL = nayi file. Cache-first sirf in versioned files par.
   - Naya service worker aate hi purane saare cache saaf ho jate
     hain (activate) aur skipWaiting se foran lag jata hai. */
var CACHE_NAME = "trustsell-v1812000073";
var CORE_FILES = [
  "./",
  "./index.html",
  "./css/01-base-layout.css?v=1812000073",
  "./css/02-mobile-chat-cards.css?v=1812000073",
  "./css/03-white-redesign.css?v=1812000073",
  "./css/04-audit-home-chat.css?v=1812000073",
  "./css/05-chat-banner-account.css?v=1812000073",
  "./css/06-login-subscription-filters.css?v=1812000073",
  "./css/07-banner-categories.css?v=1812000073",
  "./css/08-theme-sheet-banners.css?v=1812000073",
  "./css/09-latest-fixes.css?v=1812000073",
  "./js/01-data-pages.js?v=1812000073",
  "./js/02-state-firebase.js?v=1812000073",
  "./js/03-home-render.js?v=1812000073",
  "./js/04-filters-seller.js?v=1812000073",
  "./js/05-location-search-routes.js?v=1812000073",
  "./js/06-ad-detail.js?v=1812000073",
  "./js/07-admin.js?v=1812000073",
  "./js/08-support-reports.js?v=1812000073",
  "./js/09-auth-account.js?v=1812000073",
  "./js/10-profile-subscription.js?v=1812000073",
  "./js/11-sell-media.js?v=1812000073",
  "./js/12-chat.js?v=1812000073",
  "./js/13-features-init.js?v=1812000073",
  "./img/favicon.svg",
  "./manifest.json",
  "./img/icon-192.svg",
  "./img/icon-512.svg",
  "./img/icon-maskable-512.svg"
];
/* Category pictures precache nahi hotin — pehli dafa istemal par
   neeche wala stale-while-revalidate cache unhein save kar leta hai.
   Is se pehli load par takreeban 250KB ki pictures ka bojh nahi padta. */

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
        /* Sirf TrustSell ke purane cache saaf karo — isi origin par
           doosri site ke cache delete nahi honay chahiye. */
        return (name !== CACHE_NAME && name.indexOf("trustsell-") === 0)
          ? caches.delete(name) : null;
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
        /* Sirf kamyab home page hi home cache mein save ho. Koi
           missing/ghalat page (404) ya doosra path index.html ke
           naam se cache ho jaye to offline home kharab ho jata hai. */
        var scopePath = new URL(self.registration.scope).pathname;
        var isHome = url.pathname === scopePath
          || url.pathname === scopePath + "index.html";
        if (res && res.ok && isHome) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put("./index.html", copy);
          });
        }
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

/* Push notification (app / push server lagne par yahi chalega):
   server jo title/body/url bheje, wahi notification dikhegi aur
   tap par wahi chat khulegi. Abhi push server nahi hai, is liye
   band website par notification nahi aati — ye sirf tayyari hai. */
self.addEventListener("push", function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {}
  var title = data.title || "Trust Sell — new message";
  var opts = {
    body: data.body || "You have a new message on Trust Sell.",
    tag: data.tag || "trustsell-push",
    renotify: true,
    vibrate: [120, 60, 120],
    icon: "img/icon-192.svg",
    badge: "img/icon-192.svg",
    data: { url: data.url || "./#/chats" }
  };
  event.waitUntil(self.registration.showNotification(title, opts));
});
