# Trust Sell

Pakistan ka marketplace — live-photo ads, shop accounts, verified sellers.
Used cheezein pehle, nayi cheezein shops ke zariye baad mein. Ad lagana free hai.

- **Live (trial):** https://tameerkhi-help.github.io/TrustSell/
- **Repo:** https://github.com/tameerkhi-help/TrustSell.git (branch `main`)
- **Hosting:** GitHub Pages (static site, koi build step nahi)
- **Backend:** Firebase (Auth + Firestore, free Spark plan)

> Ye trial address hai. Asal launch `trustsell.pk` domain par hoga
> (domain Ahmed khud khareedega). Domain aane tak SEO band hai
> (`noindex`) taake trial address ki ranking asal domain ko nuqsan na de.

---

## File structure

```text
TrustSell/
├── index.html          # Page structure (home, login, sell, chat, admin…)
│                       # css/js files yahin tartib se load hoti hain
├── css/                # Styling — 9 files, tartib lazmi (baad wali override)
│   ├── 01-base-layout.css
│   ├── 02-mobile-chat-cards.css
│   ├── 03-white-redesign.css
│   ├── 04-audit-home-chat.css
│   ├── 05-chat-banner-account.css
│   ├── 06-login-subscription-filters.css
│   ├── 07-banner-categories.css
│   ├── 08-theme-sheet-banners.css   # Deep Purple / Gold theme FINAL
│   └── 09-latest-fixes.css         # Sab se aakhir mein load hoti hai
├── js/                 # Logic — 13 files, tartib lazmi (ek hi global scope)
│   ├── 01-data-pages.js            # Cities, categories, Terms/Privacy pages
│   ├── 02-state-firebase.js        # State, Firebase load, banners, featured
│   ├── 03-home-render.js           # Home, cards, category lines
│   ├── 04-filters-seller.js        # Filters, seller edit/promote/share
│   ├── 05-location-search-routes.js
│   ├── 06-ad-detail.js
│   ├── 07-admin.js                 # Hidden #/admin panel
│   ├── 08-support-reports.js
│   ├── 09-auth-account.js          # Login/signup/OTP/Google
│   ├── 10-profile-subscription.js
│   ├── 11-sell-media.js            # Post ad, picture/video compress
│   ├── 12-chat.js                  # Chat, voice, video proof, delivery
│   └── 13-features-init.js         # Install, follow, trending, init
├── app.js              # KHAALI stub — code js/ mein hai, yahan mat likho
├── style.css           # KHAALI stub — code css/ mein hai, yahan mat likho
├── sw.js               # Service worker (PWA offline cache)
├── manifest.json       # PWA manifest (Install App ke liye)
├── README.md           # Ye file
├── PROFESSIONAL-PLAN.md
├── robots.txt
├── sitemap.xml
├── founder-half.jpg    # Founder page ki tasveer
└── img/                # Category pictures, icons, logo (SVG/PNG)
```

Code **alag alag files** mein hai (2026-12-27 ko app.js/style.css se
toda gaya). Har file ke upar us ka kaam aur load order likha hai.
**Tartib kabhi mat badlo:** js files ek hi global scope share karti
hain aur css mein baad wali file pehle wali ko override karti hai.
Naya code usi file mein likho jis ka kaam hai; nayi file banao to
number tartib mein rakho aur `index.html` + `sw.js` CORE_FILES
dono mein add karo.

## Chalana (local)

Koi install/build nahi chahiye. Folder mein static server chalao:

```bash
cd trustsell-site
python3 -m http.server 8000
# phir browser mein: http://localhost:8000
```

Ya seedha `index.html` browser mein kholo — lekin service worker aur
Firebase login ke liye `http://localhost` wala tareeqa behtar hai.

Syntax check (push se pehle lazmi):

```bash
for f in js/*.js sw.js; do node --check "$f"; done
```

## Firebase config ki jagah

Config `js/02-state-firebase.js` mein hai (`var firebaseConfig = { … }`). **Asal values yahan README mein nahi likhi jatin** — code mein
jo hain wahi istemal karo, nayi jagah copy mat karo:

```js
var firebaseConfig = {
  apiKey: "<code mein jo hai wahi — yahan mat likho>",
  authDomain: "trustsell-78bce.firebaseapp.com",
  projectId: "trustsell-78bce",
  storageBucket: "<code mein dekho>",
  messagingSenderId: "<code mein dekho>",
  appId: "<code mein dekho>"
};
firebase.initializeApp(firebaseConfig);
```

- Firebase project: `trustsell-78bce`
- Auth: Email/Password + Google on hai. Facebook login abhi "Coming soon"
  hai (Meta app banna baaki hai — own domain pehle zaroori nahi,
  HTTPS address Meta app mein register hoga, Privacy Policy +
  data-deletion tareeqa public live se pehle chahiye).
- Firestore: ads, profiles, chats, support, settings. Pictures abhi
  compressed karke Firestore mein jati hain (Storage paid hai).
  Full HD pictures ke liye launch par Blaze + Storage lagega.
- Authorized domain: `tameerkhi-help.github.io` (domain aane par
  `trustsell.pk` bhi add hoga).
- **Firestore Rules** Firebase Console se publish hoti hain, repo se nahi.
  Views/contacts wali updated Rules publish karna Ahmed ka step hai —
  us se pehle views/contacts save nahi honge. Rules mein red error aaye
  to Publish **mat** karo.
- Email OTP abhi EmailJS trial se jata hai (Spam mein ja sakta hai).
  Asal hal company domain se `noreply@trustsell.pk` sender hai.
  Koi private key / password / OTP kabhi chat ya repo mein mat likho.

## Admin

- Chhupa hua route: `#/admin` — sirf Ahmed ke admin account se khulta hai.
- Admin sab chats, reports, violations, support dekh sakta hai;
  Suspend / Delete / Lock (wajah ke saath), verified tick, Featured,
  home banner, ad slot aur promo codes yahin se set hote hain.
- Admin save ki tasdeeq Ahmed apne panel mein khud karta hai —
  "reported live" ka matlab "Ahmed-confirmed" nahi hota.

## Cache bump (har push par lazmi)

Har dafa code badlo to cache number **har jagah** barhao, warna
users ko purani site dikhti rahegi. Number `index.html` ki saari
css/js links mein, `sw.js` ke CACHE_NAME aur CORE_FILES mein hai:

```text
index.html :  css/01-base-layout.css?v=1812000063  (saari 9 css links)
index.html :  js/01-data-pages.js?v=1812000063     (saari 13 js links)
sw.js      :  var CACHE_NAME = "trustsell-v1812000063";
sw.js      :  CORE_FILES mein saari css/js files ?v=1812000063 ke saath
```

```bash
# Misal: 1812000063 se 1812000064 karna ho to
sed -i 's/1812000063/1812000064/g' index.html sw.js
grep -rn "1812000064" index.html sw.js   # saari jagah badla ya nahi, check karo
```

## Backup (har batch se pehle lazmi)

```bash
cp -r ~/workspace/trustsell-site \
  ~/workspace/trustsell-site-backup-YYYY-MM-DD-before-<wajah>
```

Backup liye baghair code kabhi mat badlo. Ek batch mein sirf wahi
masla theek karo jo kaha gaya hai — pasandeeda look/feature kabhi
khud se mat hatao.

## Deploy / push ka tareeqa

Site GitHub Pages se `main` branch par live hoti hai. Push se pehle:

1. GitHub se latest lo — purani local copy se kabhi overwrite mat karo.
   Ek waqt mein sirf **ek** banda/AI code chhooye; doosra sirf check kare.
2. Backup lo (upar wala command).
3. `for f in js/*.js sw.js; do node --check "$f"; done` saaf ho, duplicate `id` na hon.
4. Cache bump karo (upar).
5. Sirf badli hui files push karo, commit message mein wajah + cache
   number likho.
6. Live address khol kar naya version confirm karo:
   https://tameerkhi-help.github.io/TrustSell/

> **Kabhi istemal mat karo:** purani `push_ts.py` script — wo site ko
> artifact se dobara bana kar saare fix mita deti hai.

Binary files (JPG/PNG, misal `og-cover.jpg`) push-files route se nahi
jatin — wo Ahmed GitHub web se `img/` folder mein khud upload karta hai,
phir code mein un ka path lagta hai.

## Ahmed ke pakke faisle (ye kabhi khud se mat badlo)

- **Theme FINAL:** Deep Purple / Gold, white background, slim white header.
  Mint green reject hai (government jaisa lagta hai).
- **Banner tartib:** 1 Live Proof (purple), 2 Verified Shops (emerald),
  3 Sell (golden), 4 Pakistan Marketplace (orange). Chhote centre dots.
  "100+ cities" kabhi nahi.
- **Category lines** home par hamesha rahen gi — ek ad ho tab bhi.
  Motors/Mobiles pehle, "View all" saamne. Category cards chhote,
  barabar size; card photo square cover-filled, blur/black strip nahi.
  Ad page par picture poori (`contain`) halke grey par.
- **Copy** professional English — Urdu labels nahi, "FREE" chillana nahi,
  categories ke neeche ads count nahi. Kisi competitor/courier ka brand
  naam user ko kabhi nahi dikhega.
- **Paisa:** Trust Sell / Ahmed buyer-seller ka paisa kabhi nahi pakdega —
  sirf zariya hai. Delivery ka paisa buyer/seller/rider ke darmiyan
  (COD). Safe Deal / wallet khatam hai, wapas mat lao. Subscription
  company ko alag hai: pehla mahina sab ke liye free, shop takreeban
  Rs 200–250/month, asal payment company registration ke baad.
- **Verified tick** GREEN, sirf properly verified / admin-granted /
  subscription sellers ko — sab ko kabhi nahi. Email verify se tick nahi.
- **Shop Trust Score + star rating sirf shops ke liye** — personal
  sellers ko kabhi nahi. Deal-confirm rating cancel hai.
- **Location** exact fresh-GPS pin ya sirf area — jhoota pin kabhi nahi.
  Distance sirf location on hone ke baad.
- **Chat** site ke andar hi — WhatsApp button nahi. Admin sab chats
  dekhta hai, ye site par saaf likha hai.
- **Login:** Google / Facebook / Email / Phone / Guest. Naya email
  account 4-digit code se verify hota hai; unverified email ad
  Publish nahi kar sakta. Guest heart favourite device par rehta hai
  (login lazmi nahi) — Ahmed ka rule badle to hi badlega.
- **Budget:** kul Rs 1 lakh (company + trademark samait). Abhi koi paid
  service nahi. Play Store app abhi nahi bani — website PWA install
  hoti hai, asal app full test + domain + company ke baad.

## Ahmed ke pending steps

- Updated Firestore Rules publish karna (views/contacts save ke liye).
- Test ad My Ads/Admin se permanently delete karna.
- `og-cover.jpg` + PNG icons GitHub web se `img/` mein upload karna.
- `trustsell.pk` domain khud khareedna (PKNIC, Rs 4,200 / 2 saal) —
  reseller se nahi. Phir trademark search, phir company registration.

## Kaam ka tareeqa

- Har batch: backup pehle, ek masla, mobile + PC dono view check,
  cache bump, commit, phir short report — "reported live, tumhara
  check baaki hai". Ahmed ke confirm kiye baghair "done" nahi kehte.
- Screenshot akela instruction nahi hota — pehle poochho.
- "Sirf mashwara" ka matlab hai code mat chhoo.
