/* Service worker: caches this site's own files only. */
/* Push: band app par bhi chat/call notification. */
try {
  importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
  importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");
  firebase.initializeApp({
  apiKey:"AIzaSyBIK4s9b31Yn_CC6ftUKco4G-LQZ9SsQBs",
  authDomain:"trustsell-78bce.firebaseapp.com",
  projectId:"trustsell-78bce",
  messagingSenderId:"55048102697",
  appId:"1:55048102697:web:334190134c2d36345e8d38",
  measurementId:"G-LS1EGC245T"
  });
  firebase.messaging().onBackgroundMessage(function (payload) {
    var d = (payload && payload.data) || {};
    var title = d.title || "Trust Sell \u2014 new message";
    self.registration.showNotification(title, {
      body: d.body || "You have a new message on Trust Sell.",
      tag: d.tag || "trustsell-push",
      renotify: true,
      vibrate: [120, 60, 120],
      icon: "img/icon-192.png",
      badge: "img/icon-192.png",
      data: { url: d.url || "./#/chats" }
    });
  });
} catch (e) { /* Push na chale to website cache phir bhi chalega. */ }

var CACHE_NAME = "trustsell-v1812000163";
var CORE_FILES = [
  "./",
  "./index.html",
  "./css/01-base-layout.css?v=1812000163",
  "./css/02-mobile-chat-cards.css?v=1812000163",
  "./css/03-white-redesign.css?v=1812000163",
  "./css/04-audit-home-chat.css?v=1812000163",
  "./css/05-chat-banner-account.css?v=1812000163",
  "./css/06-login-subscription-filters.css?v=1812000163",
  "./css/07-banner-categories.css?v=1812000163",
  "./css/08-theme-sheet-banners.css?v=1812000163",
  "./css/09-latest-fixes.css?v=1812000163",
  "./js/01-data-pages.js?v=1812000163",
  "./js/02-state-firebase.js?v=1812000163",
  "./js/03-home-render.js?v=1812000163",
  "./js/04-filters-seller.js?v=1812000163",
  "./js/05-location-search-routes.js?v=1812000163",
  "./js/06-ad-detail.js?v=1812000163",
  "./js/07-admin.js?v=1812000163",
  "./js/08-support-reports.js?v=1812000163",
  "./js/09-auth-account.js?v=1812000163",
  "./js/10-profile-subscription.js?v=1812000163",
  "./js/11-sell-media.js?v=1812000163",
  "./js/12-chat.js?v=1812000163",
  "./js/13-features-init.js?v=1812000163",
  "./img/favicon.svg",
  "./manifest.json",
  "./img/icon-192.png",
  "./img/icon-512.png",
  "./img/icon-maskable-512.png",
  "./img/apple-touch-icon.png"
];
/* Category images are cached on first use below. */

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        /* Cache files one by one so a single missing file
           cannot stop the whole service worker installing. */
        return Promise.allSettled(CORE_FILES.map(function (url) {
          return cache.add(new Request(url,{cache:"reload"}));
        }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        /* Only clear old Trust Sell caches on this origin. */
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
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    var freshUrl = new URL(req.url);
    freshUrl.searchParams.set("__ts_fresh", Date.now().toString());
    event.respondWith(
      fetch(freshUrl.toString(),{cache:"no-store",credentials:"same-origin"}).then(function (res) {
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

