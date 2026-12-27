# Trust Sell Python Server

Ye server website se **alag** hai. Website (GitHub Pages + Firebase) waisi hi
chalti rahegi, is folder se website ko kuch nahi hota.

Server wo kaam karta hai jo browser mein mehfooz nahi ho sakte, kyunke
browser mein rakhi key har banda dekh sakta hai. Server par key chhupi
rehti hai.

## Chalana

```
python3 server.py
```

Phir browser mein `http://127.0.0.1:8787/` kholo — server ki asal haalat
dikh jayegi, kis hisse ki key lagi hai aur kis ki nahi.
`http://127.0.0.1:8787/health` par health check hai: server kitni der se
chal raha hai, backup/log likhe ja sakte hain ya nahi, kaun si key baaki hai.

Test chalane ke liye:

```
python3 tests/test_server.py
```

Koi extra install nahi chahiye, sirf Python chahiye.

## Server kya kya karta hai

| Hissa | Kaam | Haalat |
|---|---|---|
| OTP WhatsApp/SMS/Email | 4-digit code, 10 minute khatam, 5 galat koshish par band. Teenon raaste tayyar | Code banana/check **tayyar aur chal raha hai**. Bhejna key ke baad: WhatsApp company number, SMS provider, Email company domain |
| Payment (bank/merchant) | Easypaisa, JazzCash, card: payment shuru, checking, webhook ki pehchan, ek payment do dafa na gine | Code tayyar. Bank/merchant account bante hi keys `.env` mein, naya code nahi |
| Seller number/pin | Guest ko sirf area, number aur exact pin sirf login ke baad | **Tayyar aur chal raha hai** (asal Firebase token check launch par) |
| Har ad ka share page | Facebook/WhatsApp par ad ki apni tasveer, title, price | **Tayyar aur chal raha hai** |
| Chat notification | Site band ho tab bhi message ki khabar (FCM) | Code tayyar. Key Firebase Blaze ke baad |
| Admin do-step | 6-digit code wala taala, sirf Ahmed | **Tayyar aur chal raha hai** (Ahmed ka secret set karna hai) |
| Social direct post | Facebook, Instagram, TikTok, YouTube par seller ka poster seedha post | Code tayyar. Har platform ki app approval company ke baad |
| Rate limit | Ek banda baar baar koshish na kar sake (OTP, login, payment, post) | **Tayyar aur chal raha hai** |
| Captcha invisible | "You are not a robot" — aam user ko kuch nazar nahi aata, sirf shak par check (3 galat koshish / bohat tez request / bot harkat) | Shak wala hissa **tayyar aur chal raha hai**. Provider key launch par |
| Auto backup | Roz ka backup file mein, aakhri 14 rakhe jate hain, secret token backup mein nahi | **Tayyar aur chal raha hai** |
| Log | Har ahem waqia `logs/server.log` mein, code/token/password khud chhup jata hai | **Tayyar aur chal raha hai** |
| Health check | `/health` par asal haalat: uptime, keys, backup/log theek hain ya nahi | **Tayyar aur chal raha hai** |

## Sach wali baat — kya abhi nahi chalega

Jhooti baat nahi: jis hisse ki key nahi hai, wo hissa abhi asal kaam
nahi karega. Server khud saaf `not_configured` jawab deta hai.

Key tab milegi jab:

1. **Company registration** ho jaye — Easypaisa/JazzCash merchant account,
   WhatsApp company number, social platform app approval isi se milte hain.
2. **Card** lage — Firebase Blaze (chat notification, zyada user) aur
   server ko asal internet par chalana (hosting) isi se hoga.

Code pehle tayyar hai taake key milte hi sirf `.env` file mein key
bharni pade, naya code na likhna pade.

## Social direct post ka tareeqa

1. Seller ek dafa apna Facebook/Instagram/TikTok/YouTube jodta hai aur
   sirf post karne ki ijazat deta hai. Us ka password hamare paas
   **kabhi nahi aata, kabhi save nahi hota**.
2. Share dabane par server poster + ad link seedha us ke account par
   post kar deta hai.
3. Seller kabhi bhi ijazat band kar sakta hai, token foran hat jata hai.
4. Jo account na jode, wo poster download karke khud laga sakta hai.
   Dono raaste rahenge.
5. WhatsApp is plan mein nahi hai, sirf 4 platform hain.

## Paisa wala usool

Buyer/seller ka paisa kabhi Trust Sell se nahi guzarta. Server sirf
Trust Sell ki apni subscription/promotion ki payment check karta hai.
Tick aur promotion sirf payment pakki hone ke baad milte hain.

## File ki tafseel

- `server.py` — server chalane wali file, saare raaste (routes) yahin hain
- `app/config.py` — saari keys environment se, code mein kabhi nahi
- `app/otp.py` — OTP banana, check karna, WhatsApp/SMS/Email bhejna
- `app/payments.py` — Easypaisa/JazzCash/card: shuru, checking, webhook
- `app/seller_contact.py` — number/pin sirf login baad
- `app/share_page.py` — har ad ka share page, og tasveer ke saath
- `app/notifications.py` — chat notification (FCM)
- `app/auth.py` — login pehchan + admin do-step
- `app/social_post.py` — 4 platform direct post
- `app/rate_limit.py` — baar baar koshish ki rok
- `app/captcha.py` — invisible captcha, sirf shak par
- `app/backup.py` — auto backup, aakhri 14 rakhe jate hain
- `app/server_log.py` — log, secret khud chhup jata hai
- `app/health.py` — health check (`/health`)
- `app/store.py` — abhi ka chhota store, launch par Firestore se judega
- `.env.example` — keys ki khaali list, asal keys `.env` mein bhari jayengi
- `tests/test_server.py` — saare test

## Keys ka usool

Asli key kabhi GitHub par mat bhejna, kabhi chat mein mat likhna.
Keys sirf server ki `.env` file mein rehti hain.
