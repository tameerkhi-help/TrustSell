# Trust Sell

Trust Sell is a marketplace for Pakistan. People and shops can post ads
with live photos and short videos, buyers can search by category, city
and area, and deals are arranged directly between buyer and seller
through in-site chat.

- Live site: https://tameerkhi-help.github.io/TrustSell/
- Hosting: GitHub Pages (static site, no build step)
- Backend: Firebase Authentication and Cloud Firestore

The site currently runs on the trial GitHub Pages address. Search
indexing stays off (`noindex`) until the custom domain is connected.

## Running locally

No install or build step is needed. Serve the folder with any static
server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Using `localhost` is recommended over opening `index.html` directly,
because the service worker and Firebase sign-in need a proper origin.

Syntax check for the JavaScript files:

```bash
for f in js/*.js sw.js; do node --check "$f"; done
```

## Project structure

```text
TrustSell/
├── index.html        Page markup; loads the CSS and JS files in order
├── css/              Stylesheets, loaded in numbered order
│   ├── 01-base-layout.css
│   ├── 02-mobile-chat-cards.css
│   ├── 03-white-redesign.css
│   ├── 04-audit-home-chat.css
│   ├── 05-chat-banner-account.css
│   ├── 06-login-subscription-filters.css
│   ├── 07-banner-categories.css
│   ├── 08-theme-sheet-banners.css
│   └── 09-latest-fixes.css
├── js/               Application code, loaded in numbered order
│   ├── 01-data-pages.js            Cities, categories, static pages
│   ├── 02-state-firebase.js        State, Firebase setup, ad loading
│   ├── 03-home-render.js           Home page, cards, category rows
│   ├── 04-filters-seller.js        Filters, seller tools, sharing
│   ├── 05-location-search-routes.js
│   ├── 06-ad-detail.js             Ad page and picture gallery
│   ├── 07-admin.js                 Admin panel
│   ├── 08-support-reports.js       Support chat and reports
│   ├── 09-auth-account.js          Sign-in, sign-up, email codes
│   ├── 10-profile-subscription.js  Profile, shops, subscription
│   ├── 11-sell-media.js            Post an ad, photo/video handling
│   ├── 12-chat.js                  Chat, voice notes, delivery
│   └── 13-features-init.js         Install prompt, trending, startup
├── app.js            Empty stub kept for older links
├── style.css         Empty stub kept for older links
├── sw.js             Service worker (offline cache for the PWA)
├── manifest.json     PWA manifest
├── robots.txt
├── sitemap.xml
└── img/              Category pictures, icons and logo
```

The JavaScript files share one global scope and the stylesheets build
on each other, so the numbered load order in `index.html` and the
matching list in `sw.js` need to stay in sync when files are added or
renamed.

## Backend notes

- Firebase project: `trustsell-78bce`. The web configuration lives in
  `js/02-state-firebase.js`.
- Sign-in methods: email/password and Google. Email sign-up is
  verified with a 4-digit code before an ad can be published.
- Firestore holds ads, profiles, shops, chats, support threads and
  site settings. Ad pictures are compressed in the browser and stored
  with the ad documents for now.
- Firestore security rules are managed in the Firebase Console, not in
  this repository. Admin access is enforced by those rules.
- Email codes are sent by the Python server, not from the browser.
- The admin panel and promo codes also run through that server;
  the browser only shows the screens.

## Product notes

- Theme: deep purple and gold on a white background.
- Home banners run in a fixed order: Live Proof, Verified Shops, Sell,
  Pakistan Marketplace.
- Category rows stay on the home page even when a category has a
  single ad, with Motors and Mobiles first.
- Card photos fill a square frame; the ad page shows the full picture.
- The verified tick is green and is only given to verified or
  subscribing sellers. Shop Trust Score and star ratings apply to shop
  accounts only, not personal sellers.
- Location is either an exact GPS pin captured by the seller or the
  area name only. Distance is shown only when the visitor has turned
  location on.
- Chat stays inside the site. Trust Sell does not hold buyer or seller
  money; payment and delivery are arranged between the two sides.
- The first month is free for everyone. Shop subscription pricing and
  online payment are prepared in the code and switch on after company
  registration and merchant account setup.

## Deployment

The site is published from the `main` branch through GitHub Pages.
Asset URLs carry a version number (`?v=...`) in `index.html` and
`sw.js`; bump that number in both files whenever CSS or JS changes so
visitors do not keep a stale cached copy.
