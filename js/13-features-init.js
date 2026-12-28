/* Trust Sell — js/13-features-init.js
   Install app, service worker, recent/saved search, follow, trending, seller page, offers, init.
   Load order 13 of 13: index.html mein isi tartib se load hota hai,
   tartib mat badlo. Purani app.js lines 10799-11501 yahan hain. */
"use strict";
/* ================= install app + service worker =================
   Ahmed ki hidayat (2026-12-16): install wala system wapas lagao,
   lekin koi tang karne wala banner nahi — sirf page ke sab se
   neeche, Founder links se bilkul upar, ek bara
   "Install App" button hai. Jo chahe dabaye.
   Android Chrome par browser ka asal install prompt aata hai;
   iPhone Safari par Share -> Add to Home Screen ki hidayat aati
   hai. Browser ka apna install/permission prompt website chhupa
   nahi sakti — ye browser ki hifazat hai. Is ke ilawa koi extra
   warning ya baar baar popup nahi hai.
   Service worker sirf site ki apni files cache karta hai,
   Firebase data cache NAHI hota. Page network-first hai aur
   CSS/JS par ?v= version hai, is liye naya version chipakta nahi. */
var deferredInstallPrompt=window.__tsInstallPrompt||null;
window.addEventListener("beforeinstallprompt",function(e){
  e.preventDefault();
  deferredInstallPrompt=e;
  updateInstallUI();
});
window.addEventListener("appinstalled",function(){
  deferredInstallPrompt=null;
  window.__tsInstallPrompt=null;
  updateInstallUI();
  toast("Trust Sell installed — open it from your home screen");
});
function isInstalledApp(){
  return (window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)
    ||window.navigator.standalone===true;
}
function updateInstallUI(){
  var btn=document.getElementById("installAppBtn");
  if(btn){
    if(isInstalledApp()){btn.textContent="App installed \u2713";btn.disabled=true}
    else{btn.textContent="Install App";btn.disabled=false}
  }
  var nb=document.getElementById("footerNotifBtn");
  if(nb){
    if(notifSupported()&&Notification.permission==="granted")
      nb.textContent="Notifications on \u2713";
    else if(notifSupported()&&Notification.permission==="denied")
      nb.textContent="Notifications blocked — allow in browser settings";
    else
      nb.textContent="Turn on notifications";
  }
}
function setInstallHelp(text){
  var el=document.getElementById("installHelp");
  if(el){el.textContent=text;el.classList.add("install-help-show")}
}
async function installTrustSellApp(btn){
  if(isInstalledApp()){toast("Trust Sell is already installed on this phone");updateInstallUI();return}
  if(deferredInstallPrompt){
    var promptEvent=deferredInstallPrompt;
    deferredInstallPrompt=null;
    window.__tsInstallPrompt=null;
    setInstallHelp("Opening install… if nothing appears, open the browser menu and tap Install app.");
    toast("Opening install…");
    try{
      promptEvent.prompt();
      var choice=await promptEvent.userChoice;
      if(choice&&choice.outcome==="accepted"){
        toast("Installing Trust Sell…");
        setInstallHelp("Trust Sell is being installed. After it finishes, open it from your home screen icon.");
        /* Install ke saath notification permission bhi maango */
        if(notifSupported()&&Notification.permission==="default")
          enableNotifications(document.getElementById("footerNotifBtn"));
      }else{
        setInstallHelp("Install was not completed. Tap Install App again, or open the browser menu and tap Install app / Add to Home screen.");
        toast("Install not completed — tap Install App again");
      }
    }catch(e){
      setInstallHelp("Install could not start here. Open the browser menu and tap Install app or Add to Home screen.");
    }
    updateInstallUI();
    return;
  }
  if(isIOSDevice()){
    /* iPhone par Apple website se direct install button nahi deta —
       Safari se Add to Home Screen hi asal tareeqa hai. Saaf steps,
       koi warning nahi. Chrome/in-app browser ho to pehle Safari. */
    var ua=navigator.userAgent||"";
    var notSafari=/CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|Line\//.test(ua);
    setInstallHelp(notSafari
      ? "iPhone par install ke liye ye page Safari mein kholein, phir: 1) Neeche Share button dabayein  2) Add to Home Screen chunein  3) Add dabayein. Trust Sell app ki tarah home screen par aa jayega."
      : "iPhone par install: 1) Neeche Share button dabayein  2) Add to Home Screen chunein  3) Add dabayein. Trust Sell app ki tarah home screen par aa jayega, phir wahi se kholein.");
    var help=document.getElementById("installHelp");
    if(help)help.scrollIntoView({behavior:"smooth",block:"center"});
    return;
  }
  /* Browser install prompt na de to ye browser ki limit hai —
     jhoota prompt nahi, saaf tareeqa batao (Ahmed 2026-12-26). */
  setInstallHelp("This browser did not show an install prompt. To install: open the browser menu (three dots, top right) and choose Install app or Add to Home screen. In Chrome/Edge you can also use the install icon in the address bar.");
  toast("Open the browser menu and tap Install app");
  var help2=document.getElementById("installHelp");
  if(help2)help2.scrollIntoView({behavior:"smooth",block:"center"});
}
function initInstallApp(){
  updateInstallUI();
  /* iPhone home-screen icon ke liye manifest ke andar wali PNG */
  if(isIOSDevice()&&window.fetch){
    fetch("manifest.json").then(function(r){return r.json()}).then(function(m){
      var icons=(m&&m.icons)||[],png=null;
      for(var i=0;i<icons.length;i++){
        if(icons[i].type==="image/png"&&String(icons[i].src).indexOf("data:")===0){png=icons[i].src;break}
      }
      if(!png)return;
      var link=document.createElement("link");
      link.rel="apple-touch-icon";link.href=png;
      document.head.appendChild(link);
    }).catch(function(){});
  }
}
var lastNetKick=0;
function kickFirestoreNetwork(){
  var now=Date.now();if(now-lastNetKick<3000)return;lastNetKick=now;
  if(fbDb&&fbDb.enableNetwork)fbDb.enableNetwork().catch(function(){});
}
document.addEventListener("focusin",function(e){if(e.target&&e.target.id==="chatInput"){document.body.classList.add("chat-kb");stabilizeChatLayout()}});
document.addEventListener("focusout",function(e){if(e.target&&e.target.id==="chatInput")setTimeout(function(){document.body.classList.remove("chat-kb");stabilizeChatLayout()},80)});
document.addEventListener("visibilitychange",function(){
  if(!document.hidden)kickFirestoreNetwork()});
window.addEventListener("online",kickFirestoreNetwork);
window.addEventListener("focus",kickFirestoreNetwork);
function initServiceWorker(){
  if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol))return;
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(function(reg){
    reg.addEventListener("updatefound",function(){
      var nw=reg.installing;if(!nw)return;
      nw.addEventListener("statechange",function(){
        /* silent update: no long toast (Ahmed 2026-12-19) */
      });
    });
    reg.update().catch(function(){});
    document.addEventListener("visibilitychange",function(){
      if(!document.hidden)reg.update().catch(function(){});
    });
  }).catch(function(){/* SW na chale to website aam tarah chalti rahe */});
}


/* ===== 2026-12-19 Ahmed approved features =====
   Make Offer, Saved Search alert, Follow Seller, Recent searches,
   Trending, Seller page, Google prompt card.
   Delivery badge / Reserve NAHI banaye (Ahmed ne mana kiya tha).
   Saved search/follow pehle isi phone par save hote hain; login ho to
   account mein bhi save karne ki koshish hoti hai. Rules rok dein to
   plain baat: is phone par save hai, jhooti kamyabi nahi. */
function tsStore(key,fallback){
  try{var v=JSON.parse(localStorage.getItem(key)||"null");
    return v==null?fallback:v}catch(e){return fallback}
}
function tsSave(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch(e){}}

/* ---- Recent searches ----
   Sirf isi browser aur isi user tak mehdood: guest aur har logged-in
   account ki alag key hai, taake ek ki search doosre ko na dikhe.
   Purani shared key "ts-recent-searches" saaf kar di jati hai, usi mein
   test search "fan" phansa tha jo Clear/refresh par wapas aa raha tha. */
function recentSearchKey(){
  try{localStorage.removeItem("ts-recent-searches")}catch(e){}
  return "ts-recent-searches:"+((state.user&&state.user.uid)?state.user.uid:"guest");
}
function recentSearches(){
  /* Guest se login ho jaye to purani recent search gayab na ho:
     dono key mila kar, duplicate hata kar, zyada se zyada 10. */
  var lists=[tsStore(recentSearchKey(),[]),tsStore("ts-recent-searches:guest",[])];
  var seen={},out=[];
  lists.forEach(function(r){if(!Array.isArray(r))return;
    r.forEach(function(x){if(typeof x!=="string"||!x.trim())return;
      var k=x.trim().toLowerCase();if(seen[k])return;seen[k]=1;out.push(x.trim())})});
  return out.slice(0,10)}
function maybeRecordRecentSearch(q){
  /* 0-result search Recent mein save nahi hoti. Ads load ho chuke hon
     to foran check; load na hue hon to thodi der baad ek dafa check. */
  var check=function(){
    if(normText(state.q)!==normText(q))return;
    if(filteredAds().length)recordRecentSearch(q);
  };
  if(state.adsLoaded)check();else setTimeout(check,2500);
}
function recordRecentSearch(q){
  q=String(q||"").trim();if(q.length<2)return;
  var r=recentSearches().filter(function(x){return x.toLowerCase()!==q.toLowerCase()});
  r.unshift(q);tsSave(recentSearchKey(),r.slice(0,10));if(state.user&&state.user.uid){try{localStorage.removeItem("ts-recent-searches:guest")}catch(e){}}renderRecentSearches();
}
function clearRecentSearches(){
  try{localStorage.removeItem(recentSearchKey());
      localStorage.removeItem("ts-recent-searches:guest");
      localStorage.removeItem("ts-recent-searches")}catch(e){}
  renderRecentSearches();
}
function removeRecentSearch(q){
  var left=recentSearches().filter(function(x){
    return x.toLowerCase()!==String(q||"").toLowerCase()});
  tsSave(recentSearchKey(),left);
  /* Guest ki key bhi yahi hai — usay delete kiya to bachi hui
     saari recent bhi hat jati theen (computer check 2026-12-27).
     Guest wali purani key sirf logged-in user ke liye saaf karo. */
  if(state.user&&state.user.uid){try{localStorage.removeItem("ts-recent-searches:guest")}catch(e){}}
  renderRecentSearches();
}
function renderRecentSearches(){
  var box=$("recentSection");if(!box)return;
  var r=recentSearches();
  if(isResultsRoute()||!r.length||state.q){box.classList.add("hidden");box.innerHTML="";return}
  box.classList.remove("hidden");
  box.innerHTML='<div class="recent-head"><h2>Recent searches<small class="recent-sub"> on this device</small></h2>'
    +'<button type="button" onclick="clearRecentSearches()">Clear all</button></div>'
    +'<div class="recent-chips">'+r.map(function(q){
      return '<span class="recent-chip"><button type="button" class="recent-chip-main" onclick="runSearch('+jsArg(q)+')">'
        +'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
        +'<span>'+esc(q)+'</span></button>'
        +'<button type="button" class="recent-chip-x" aria-label="Remove recent search '+esc(q)+'" onclick="removeRecentSearch('+jsArg(q)+')">×</button></span>'}).join("")+'</div>';
}

/* ---- Saved Search alert ---- */
function savedSearches(){var r=tsStore("ts-saved-searches",[]);
  return Array.isArray(r)?r.filter(function(x){return x&&x.q}):[]}
function isSearchSaved(q){
  q=String(q||"").trim().toLowerCase();if(!q)return false;
  return savedSearches().some(function(x){return x.q.toLowerCase()===q});
}
async function toggleSavedSearch(){
  var q=String(state.q||"").trim();if(!q)return;
  if(!state.user&&!isSearchSaved(q)){
    toast("Log in first to save a search alert");
    openLogin("personal","login");return;
  }
  var list=savedSearches();
  if(isSearchSaved(q)){
    list=list.filter(function(x){return x.q.toLowerCase()!==q.toLowerCase()});
    tsSave("ts-saved-searches",list);renderAds();
    toast("Saved search removed");
    if(state.user&&fbDb){
      try{await fbDb.collection("savedSearches").doc(state.user.uid+"_"+adNoFromId(q.toLowerCase())).delete()}catch(e){}
    }
    return;
  }
  var seen={};
  ADS.forEach(function(ad){if(searchScore(ad,q)>0)seen[String(ad.id)]=1});
  list.unshift({q:q,cat:state.cat,seen:seen,savedMs:Date.now()});
  tsSave("ts-saved-searches",list.slice(0,10));renderAds();
  var accountSaved=false;
  if(state.user&&fbDb){
    try{
      await fbDb.collection("savedSearches").doc(state.user.uid+"_"+adNoFromId(q.toLowerCase()))
        .set({uid:state.user.uid,q:q,cat:state.cat,
          createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      accountSaved=true;
    }catch(e){/* Rules rok dein to phone wali copy phir bhi kaam karegi */}
  }
  toast(accountSaved
    ?"Search saved — new matching ads will be shown to you here"
    :"Search saved on this phone — new matching ads will be shown to you here");
}
function checkSavedSearches(){
  var list=savedSearches();if(!list.length||!ADS.length)return;
  var changed=false;
  list.forEach(function(s){
    s.seen=s.seen||{};
    var fresh=ADS.filter(function(ad){
      return !ad.sold&&!s.seen[String(ad.id)]&&searchScore(ad,s.q)>0
        &&!(state.user&&ad.sellerUid===state.user.uid);
    });
    if(fresh.length&&s.savedMs){
      var msg=fresh.length+(fresh.length===1?" new ad":" new ads")+" for \""+s.q+"\": "+fresh[0].title;
      toast(msg);
      if(notifSupported()&&Notification.permission==="granted")
        showTrustNotification("Trust Sell — saved search",msg,"trustsell-search-"+s.q,"#/");
    }
    fresh.forEach(function(ad){s.seen[String(ad.id)]=1;changed=true});
    /* seen list phoolay nahi: sirf aakhri 200 ids */
    var keys=Object.keys(s.seen);
    if(keys.length>200){keys.slice(0,keys.length-200).forEach(function(k){delete s.seen[k]});changed=true}
  });
  if(changed)tsSave("ts-saved-searches",list);
}

/* ---- Follow Seller ---- */
function followedSellers(){var r=tsStore("ts-follows",{});
  return r&&typeof r==="object"&&!Array.isArray(r)?r:{}}
function isFollowingSeller(uid){
  /* Follow sirf login par: guest ka local follow official nahi gina jata,
     aur doosre account ka follow is account ka nahi dikhta. */
  if(!uid||!state.user)return false;
  var f=followedSellers()[uid];
  return !!(f&&f.uid===state.user.uid);
}
var followerCountCache={};
function paintFollowerCount(uid,text){
  var els=document.querySelectorAll('[data-follower-count="'+uid+'"]');
  for(var i=0;i<els.length;i++)els[i].textContent=text;
}
async function loadFollowerCounts(uids){
  /* Official count: sirf follows collection ke woh documents jin mein
     login wale user ki uid hai. Rules rok dein to plain baat, jhoota
     number kabhi nahi. */
  var todo=(uids||[]).filter(function(uid,i,a){return uid&&a.indexOf(uid)===i});
  if(!todo.length)return;
  var now=Date.now();
  todo=todo.filter(function(uid){
    var c=followerCountCache[uid];
    if(c&&now-c.ms<60000){paintFollowerCount(uid,c.text);return false}
    return true});
  if(!todo.length)return;
  try{await withTimeout(ensureFirebase(),"sdk")}catch(e){
    todo.forEach(function(uid){paintFollowerCount(uid,"Followers: not available yet")});return}
  if(!fbDb){todo.forEach(function(uid){
    paintFollowerCount(uid,"Followers: not available yet")});return}
  todo.forEach(function(uid){
    withTimeout(fbDb.collection("follows").where("sellerUid","==",uid).get(),"firestore",8000)
    .then(function(snap){
      var n=0;snap.forEach(function(doc){var d=doc.data()||{};if(d.uid)n++});
      var text=n+(n===1?" follower":" followers");
      followerCountCache[uid]={ms:Date.now(),text:text};
      paintFollowerCount(uid,text);
    })
    .catch(function(){
      paintFollowerCount(uid,"Followers: not available yet");
    });
  });
}
async function toggleFollowSeller(uid,name,btn){
  if(!uid)return;
  if(!state.user){
    state.pendingAction={type:"follow",uid:uid,name:name||"Seller",adId:(currentRoute().name==="ad"?state.shownAdId:"")};
    toast("Log in first to follow — only logged-in followers are counted");
    openLogin("personal","login");return;
  }
  if(state.user.uid===uid){toast("This is your own account");return}
  var follows=followedSellers();
  if(isFollowingSeller(uid)){
    delete follows[uid];tsSave("ts-follows",follows);
    delete followerCountCache[uid];
    var removed=false;
    if(fbDb){
      try{await fbDb.collection("follows").doc(state.user.uid+"_"+uid).delete();removed=true}catch(e){}
    }
    toast(removed?"Unfollowed "+(name||"seller")
      :"Unfollowed on this phone — official follower count could not be updated, please try again later");
  }else{
    var seen={};
    ADS.forEach(function(ad){if(ad.sellerUid===uid)seen[String(ad.id)]=1});
    follows[uid]={name:name||"Seller",seen:seen,savedMs:Date.now(),uid:state.user.uid};
    tsSave("ts-follows",follows);
    delete followerCountCache[uid];
    var accountSaved=false;
    if(fbDb){
      try{
        await fbDb.collection("follows").doc(state.user.uid+"_"+uid)
          .set({uid:state.user.uid,sellerUid:uid,sellerName:name||"Seller",
            createdAt:firebase.firestore.FieldValue.serverTimestamp()});
        accountSaved=true;
      }catch(e){/* Rules rok dein to plain baat, count ka jhoota dawa nahi */}
    }
    toast(accountSaved
      ?"Following "+(name||"seller")+" — new ads will be shown to you here"
      :"Following "+(name||"seller")+" on this phone — official follower count could not be updated, please try again later");
  }
  if(currentRoute().name==="ad")showAd(currentRoute().param,true);
  else if(currentRoute().name==="seller")showSellerPage(uid);
  else renderShops();
}
function checkFollowedSellers(){
  if(!state.user)return;
  var follows=followedSellers(),uids=Object.keys(follows)
    .filter(function(uid){return follows[uid]&&follows[uid].uid===state.user.uid});
  if(!uids.length||!ADS.length)return;
  var changed=false;
  uids.forEach(function(uid){
    var f=follows[uid];f.seen=f.seen||{};
    var fresh=ADS.filter(function(ad){
      return ad.sellerUid===uid&&!ad.sold&&!f.seen[String(ad.id)];
    });
    if(fresh.length&&f.savedMs){
      var msg=(f.name||"A seller you follow")+" posted: "+fresh[0].title;
      toast(msg);
      if(notifSupported()&&Notification.permission==="granted")
        showTrustNotification("Trust Sell — new ad",msg,"trustsell-follow-"+uid,"#/ad/"+fresh[0].id);
    }
    fresh.forEach(function(ad){f.seen[String(ad.id)]=1;changed=true});
  });
  if(changed)tsSave("ts-follows",follows);
}

/* ---- Trending ---- */
function recordAdView(id){
  if(!id)return;
  var views=tsStore("ts-ad-views",{});
  if(!views||typeof views!=="object")views={};
  views[String(id)]=(Number(views[String(id)])||0)+1;
  var keys=Object.keys(views);
  if(keys.length>300)keys.slice(0,keys.length-300).forEach(function(k){delete views[k]});
  tsSave("ts-ad-views",views);
}
function trendingAds(){
  var views=tsStore("ts-ad-views",{});
  return ADS.filter(function(ad){return !ad.sold&&!sellerBlocked(ad.sellerUid)})
    .map(function(ad){
      /* Asal ranking shared Firestore counts se hai (ad.views /
         ad.contacts — har device ke visitor ka count wahan jama
         hota hai), taake Trending poori website ke liye ek jaisi
         ho. Is device ke apne views sirf chhota sa ishara hain. */
      var score=(Number(ad.views)||0)*10
        +(Number(ad.contacts)||0)*15
        +(Number(views[String(ad.id)])||0)*2
        +(state.favs[ad.id]?25:0)
        +(isFeaturedAd(ad)?30:0)
        +(ad.prevPrice&&ad.price<ad.prevPrice?20:0)
        +(ad.videoURL?8:0)+(ad.live?6:0)
        +Math.max(0,24-Math.min(24,ad.hrs||24));
      return{ad:ad,score:score};
    })
    .sort(function(a,b){return b.score-a.score||stableAdTie(a.ad,b.ad)})
    .slice(0,14).map(function(x){return x.ad});
}
function renderTrending(){
  var box=$("trendingSection");if(!box)return;
  if(isResultsRoute()||state.q||state.cat!=="all"){box.classList.add("hidden");box.innerHTML="";return}
  var list=trendingAds();
  /* Kam ads hon to wahi ad All Ads, category line aur Trending
     teen jagah repeat hota hai. Category lines aur All Ads
     7-7 waisay hi rahenge; Trending tab aayegi jab ads 14 se
     zyada hon, taake repeat kam ho. */
  var eligible=ADS.filter(function(ad){
    return !ad.sold&&!sellerBlocked(ad.sellerUid)}).length;
  if(eligible<=14){
    if(state.adsLoaded){box.classList.add("hidden");box.innerHTML=""}
    return}
  if(list.length<2){
    /* Load ke darmiyan Trending mat mitao; data aa kar dobara
       render hoga aur har reload par line wapas aayegi. */
    if(state.adsLoaded){box.classList.add("hidden");box.innerHTML=""}
    return}
  box.classList.remove("hidden");
  box.innerHTML='<div class="sec-head"><div><h2>Trending now</h2>'
    +'<p>Ads people are opening and saving most.</p></div></div>'
    +'<div class="row-wrap">'+(list.length>3?'<button type="button" class="row-arrow row-prev" aria-label="Previous ads" onclick="scrollAdRow(this,-1)">&#8249;</button>':'')+'<div class="trending-row">'+list.map(adCardHTML).join("")+'</div>'+(list.length>3?'<button type="button" class="row-arrow row-next" aria-label="More ads" onclick="scrollAdRow(this,1)">&#8250;</button>':'')+'</div>';
  observeCardVideos();
}

/* ---- Seller page: saare ads + member since + follow ---- */
function openSeller(uid){
  if(!uid){toast("Seller page is not available for this ad");return}
  navigate("#/seller/"+encodeURIComponent(uid));
}
function showSellerPage(uid){
  showScreen(null);setActiveNav("");
  $("view-home").classList.add("hidden");$("view-page").classList.remove("hidden");
  ensureProfile(uid,{});
  var shop=SHOPS.filter(function(s){return s.uid===uid})[0]||null;
  var ads=ADS.filter(function(a){return a.sellerUid===uid&&!sellerBlocked(a.sellerUid)})
    .sort(function(a,b){return (a.sold?1:0)-(b.sold?1:0)||a.hrs-b.hrs});
  var first=ads[0]||null;
  var prof=state.sellerProfiles[uid]||{};
  var name=prof.name||(shop&&shop.name)||(first&&first.seller)||"Trust Sell seller";
  var photo=prof.photoURL||(first&&first.sellerPhotoURL)||"";
  var tick=hasVerifiedTick(prof)||(shop&&hasVerifiedTick(shop));
  var member=prof.memberMs?new Date(prof.memberMs).toLocaleDateString("en-GB",{month:"short",year:"numeric"}):"";
  var active=ads.filter(function(a){return !a.sold}).length;
  var own=state.user&&state.user.uid===uid;
  /* Follow sirf Shop account ko (Ahmed 2026-12-23). */
  var isShopSeller=!(prof.type==="personal"||prof.accountType==="personal")&&(!!shop||(first&&isShopAd(first)));
  var shopLine="";
  if(shop){
    /* Guest ko street-level address nahi, sirf area (Ahmed 2026-12-27). */
    shopLine='<p class="seller-shop-line"><b>'+esc(shop.name)+'</b> · '+esc(state.user?(shop.addr||shop.area||shop.city):locLabel({area:shop.area,city:shop.city}))
      +(shop.timing?" · "+esc(shop.timing):"")+'</p>';
    if(state.user&&!locIsApprox(shop)){
      var ex=exactLatLng(shop);
      if(ex)shopLine+='<p class="seller-shop-line"><a target="_blank" rel="noopener" href="'+mapsLink(ex.lat,ex.lng)+'">Open shop location in Google Maps</a>'
        +(distLabelFor(shop,"shop")?" · "+esc(distLabelFor(shop,"shop")):"")+'</p>';
    }
  }
  $("pageBody").innerHTML=
    '<section class="seller-hero">'
    +avatarHTML(name,photo,"width:76px;height:76px;font-size:30px")
    +'<div class="seller-hero-main"><h1>'+esc(name)+(tick?" "+verifiedBadge(20):"")+'</h1>'
    +'<p>'+(tick?"Verified by Trust Sell":shop?"Shop on Trust Sell":"Seller on Trust Sell")
    +(member?" · Member since "+esc(member):"")
    +' · '+active+(active===1?" active ad":" active ads")
    +(isShopSeller?' · <span data-follower-count="'+esc(uid)+'">Followers: counting\u2026</span>':"")
    +(isShopSeller
      ?' · ★ Shop Trust Score '+(((prof.ratingCount||(shop&&shop.ratingCount)||0)>0)
        ?'<b>'+trustFromRatings(prof.ratingSum||(shop&&shop.ratingSum),prof.ratingCount||(shop&&shop.ratingCount))+'/100</b>&nbsp;('+(prof.ratingCount||shop.ratingCount)+(((prof.ratingCount||shop.ratingCount)===1)?' rating':' ratings')+')'
        :'<b>New shop</b> — no ratings yet'):"")
    +'</p>'
    +shopLine
    +(own?'<p class="seller-shop-line"><b>Your '+(isShopSeller?'shop':'ads')+' total: </b>Views '
      +ads.reduce(function(t,a){return t+(Number(a.views)||0)},0)
      +' · Contacts '+ads.reduce(function(t,a){return t+(Number(a.contacts)||0)},0)
      +'<span> (only you can see this)</span></p>':"")
    +'<div class="seller-hero-acts">'
    +(own?'<button type="button" class="btn primary" onclick="openProfile()">Your profile</button>'
      :isShopSeller?'<button type="button" class="btn ghost-violet follow-shop-btn" onclick="toggleFollowSeller('+jsArg(uid)+','+jsArg(name)+',this)">'
        +(isFollowingSeller(uid)?"✓ Following":"Follow shop")+'</button>':"")
    +(first&&!own&&!first.sold
      ?'<button type="button" class="btn" onclick="openChat('+jsArg(first.id)+')">Chat with seller</button>':"")
    +'</div>'
    +(isShopSeller&&!own?shopRateHTML(uid):"")
    +shareBoxHTML("shop",uid,own)
    +'</div></section>'
    +'<section class="block seller-ads"><div class="sec-head"><div><h2>Ads by '+esc(name)+'</h2>'
    +'<p>'+ads.length+(ads.length===1?" ad":" ads")+' · newest first, sold ads at the end.</p></div></div>'
    +(ads.length
      ?'<div class="grid">'+ads.map(adCardHTML).join("")+'</div>'
      :'<div class="empty"><b>No live ads right now</b>'+(isShopSeller?"Follow this shop and new ads will be shown to you here.":"Check back later for new ads from this seller.")+'</div>')
    +'</section>';
  observeCardVideos();
  document.title=name+" — "+(isShopSeller?"Shop":"Seller")+" — Trust Sell";
  loadFollowerCounts([uid]);
}

/* ---- Make Offer ---- */
var offerCtx=null;
function askOffer(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(ad.sold){toast("This item is sold — please choose another ad.");return}
  if(state.user&&ad.sellerUid===state.user.uid){toast("This is your own ad");return}
  if(!state.user){
    state.pendingAction={type:"offer",adId:ad.id};
    toast("Log in first to make an offer — it will be saved in your chat");
    openLogin("personal","login");return;
  }
  if(guardAccount("make offers"))return;
  offerCtx={mode:"offer",adId:ad.id,asking:ad.price};
  $("offerTitle").textContent="Make an offer";
  $("offerBody").innerHTML="Asking price is<b> "+rs(ad.price)+" </b>for<b> "+esc(ad.title)
    +"</b>. Send your price — the seller can accept, counter or reject it in chat. "
    +"Payment stays between you and the seller; never pay in advance.";
  $("offerInput").value="";
  $("offerInput").placeholder="e.g. "+Math.max(1,Math.round(ad.price*0.9/10)*10);
  $("offerSendBtn").textContent="Send offer";
  showFormError("offerError","");
  var quick=$("quickOffers");
  if(quick){
    quick.innerHTML=[0.9,0.8,0.7].map(function(p){
      var v=Math.max(1,Math.round(ad.price*p/10)*10);
      return '<button type="button" onclick="document.getElementById(\'offerInput\').value='+v+'">'+rs(v)+'</button>';
    }).join("");
  }
  $("offerBox").classList.add("open");
  setTimeout(function(){$("offerInput").focus()},60);
}
function askCounterOffer(offerId,buyerAmount){
  offerCtx={mode:"counter",offerId:offerId,asking:buyerAmount};
  $("offerTitle").textContent="Counter offer";
  $("offerBody").innerHTML="Buyer offered<b> "+rs(buyerAmount)
    +"</b>. Write the price you can accept — it will be saved in this chat.";
  $("offerInput").value="";
  $("offerInput").placeholder="e.g. "+Math.max(1,Math.round(buyerAmount*1.1/10)*10);
  $("offerSendBtn").textContent="Send counter offer";
  showFormError("offerError","");
  var quick=$("quickOffers");if(quick)quick.innerHTML="";
  $("offerBox").classList.add("open");
  setTimeout(function(){$("offerInput").focus()},60);
}
function closeOffer(){
  var b=$("offerBox");if(b)b.classList.remove("open");
  offerCtx=null;
}
async function submitOffer(){
  if(!offerCtx)return;
  var amount=Math.round(Number($("offerInput").value)||0);
  if(!amount||amount<1){
    showFormError("offerError","Write your offer price in rupees.");
    $("offerInput").focus();return;
  }
  var btn=$("offerSendBtn");btn.disabled=true;
  try{
    if(offerCtx.mode==="counter"){
      await respondOffer(offerCtx.offerId,"counter",amount,btn);
      closeOffer();
    }else{
      var adId=offerCtx.adId;
      closeOffer();
      await openChat(adId,amount);
    }
  }catch(err){
    showFormError("offerError",fbErrorMessage(err,"firestore"));
  }finally{btn.disabled=false}
}
function offerResponseFor(offerId){
  var msgs=state.currentMessages||[],found=null;
  msgs.forEach(function(m){
    if(m.type==="offer-response"&&String(m.offerId)===String(offerId))found=m;
  });
  return found;
}
async function respondOffer(offerId,status,amount,btn){
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId){toast("Open the chat first");return}
  if(btn)btn.disabled=true;
  try{
    var label=status==="accepted"?"Offer accepted at "+rs(amount)
      :status==="rejected"?"Offer rejected":"Counter offer: "+rs(amount);
    await addChatMessage({type:"offer-response",offerId:String(offerId),status:status,
      amount:Number(amount)||0,text:label},label);
    toast(label+" — saved in this chat");
    renderChatMessages();
  }catch(err){
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
    if(btn&&document.body.contains(btn))btn.disabled=false;
    throw err;
  }
}

/* ---- Google prompt card (upar side par, band kar sakte hain) ----
   Asal Google One Tap ke liye Google ka OAuth Client ID chahiye jo
   is code mein nahi hai; ye card wahi kaam karta hai — ek tap par
   maujooda Continue with Google login khulta hai. Band karne par
   kuch din dobara nahi aata. */
function hideGooglePrompt(){
  var box=$("googlePrompt");if(box){box.classList.add("hidden");box.innerHTML=""}
}
function dismissGooglePrompt(){
  tsSave("ts-google-prompt-dismissed",Date.now());
  hideGooglePrompt();
}
function scheduleGooglePrompt(){
  /* Ahmed 2026-12-28: guest par Google popup band. Login page par
     Continue with Google button waisa hi hai. */
  return;
  setTimeout(function(){
    if(state.user||readCachedUser())return;
    if(isInAppBrowser())return;
    var route=currentRoute().name;
    if(route!=="home")return;
    var dismissed=Number(tsStore("ts-google-prompt-dismissed",0))||0;
    if(dismissed&&Date.now()-dismissed<3*24*3600*1000)return;
    var box=$("googlePrompt");if(!box)return;
    box.innerHTML='<button type="button" class="google-prompt-x" onclick="dismissGooglePrompt()" aria-label="Close">×</button>'
      +'<div class="google-prompt-head">'
      +'<svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>'
      +'<span><b>Sign in to Trust Sell</b><small> Chat with sellers and post ads faster.</small></span></div>'
      +'<button type="button" class="btn google-btn google-prompt-btn" onclick="hideGooglePrompt();signInWithGoogle(\'personal\',this)">Continue with Google</button>'
      +'<button type="button" class="google-prompt-later" onclick="dismissGooglePrompt()">Not now</button>';
    box.classList.remove("hidden");
    /* Ahmed 2026-12-25: popup cards dhak kar khada na rahe —
       14 second mein khud band, aur user neeche scroll kare to
       foran band. Dobara tang nahi karta. */
    setTimeout(function(){hideGooglePrompt()},14000);
    var onScroll=function(){
      if(window.scrollY>520){hideGooglePrompt();window.removeEventListener("scroll",onScroll)}
    };
    window.addEventListener("scroll",onScroll,{passive:true});
  },6000);
}
document.addEventListener("click",function(e){
  if(e.target&&e.target.id==="offerBox")closeOffer();
});


/* ================= init ================= */
$("year").textContent=new Date().getFullYear();
$("sCat").innerHTML=CATS.filter(function(c){return c.id!=="all"}).map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+'</option>'}).join("");
function syncCatSearch(){var i=$("sCatSearch"),s=$("sCat");if(i&&s)i.value=catById(s.value).name}
syncCatSearch();renderSellCats();renderSellSpecs();
loadFavs();
var cachedUser=readCachedUser();
if(cachedUser){state.user=cachedUser;state.loginType=cachedUser.type||"personal";
  state.shopPin=cachedUser.pin||null;
  if(cachedUser.city&&CITIES[cachedUser.city])state.city=cachedUser.city;
  $("sellerBtn").textContent=((cachedUser.name||"Account").split(" ")[0]+" \u2713");}
try{var __ac=JSON.parse(localStorage.getItem("ts-ads-cache-v1")||"[]");if(__ac&&__ac.length){REAL_ADS=__ac;syncAds()}}catch(e){}
/* Admin seedha khule to panel PEHLE dikhao — home ki saari rendering
   pehle karne se admin khaali/der se aata tha (Ahmed 2026-12-22). */
if(currentRoute().name==="admin"){applyRoute();ensureFirebase().catch(function(){})}
renderTrust();renderPromoSlots();renderCats();renderAds();renderShops();renderHeaderAvatar();renderNotifPrompt();if(currentRoute().name!=="admin")applyRoute();initServiceWorker();initInstallApp();updateHelpPill();syncSortUI();updateLocMini();scheduleAutoLocation();renderRecentSearches();renderTrending();scheduleGooglePrompt();initPosterCycle();
/* Home banner 4 slides (Ahmed 2026-12-23): ek jagah automatic
   badalte hain, har 5.5 second. Hover/touch/focus par pause, dots
   aur arrows se khud bhi badal sakte hain. Admin custom banner ho
   to slides nahi chalte. Reduced-motion par auto nahi chalta. */
var tsBannerIdx=0,tsBannerPaused=false,tsBannerUserPaused=false;
function tsBannerShow(i){
  var slides=document.querySelectorAll("#tsSlides .ts-slide");
  var dots=document.querySelectorAll(".ts-dot");
  if(!slides.length)return;
  tsBannerIdx=((i%slides.length)+slides.length)%slides.length;
  slides.forEach(function(sl,k){
    sl.classList.toggle("active",k===tsBannerIdx);
    sl.setAttribute("aria-hidden",k===tsBannerIdx?"false":"true");
  });
  dots.forEach(function(d,k){d.classList.toggle("active",k===tsBannerIdx)});
}
function tsBannerGo(i){tsBannerShow(i)}
function tsBannerStep(d){tsBannerShow(tsBannerIdx+d)}
function tsBannerTogglePlay(){
  tsBannerUserPaused=!tsBannerUserPaused;
  var b=$("tsPlayPause");if(!b)return;
  b.innerHTML=tsBannerUserPaused?'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11-7.2c.6-.4.6-1.4 0-1.8l-11-7.2C7.9 3.5 7 4 7 4.8Z"/></svg>':'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.4"/><rect x="14" y="4" width="5" height="16" rx="1.4"/></svg>';
  b.setAttribute("aria-label",tsBannerUserPaused?"Play banner":"Pause banner");
  b.title=tsBannerUserPaused?"Play":"Pause";
  b.classList.toggle("paused",tsBannerUserPaused);
}
function initPosterCycle(){
  try{
    var poster=$("homePoster");if(!poster||!$("tsSlides"))return;
    ["mouseenter","touchstart","focusin"].forEach(function(ev){
      poster.addEventListener(ev,function(){tsBannerPaused=true},{passive:true})});
    ["mouseleave","touchend","focusout"].forEach(function(ev){
      poster.addEventListener(ev,function(){tsBannerPaused=false},{passive:true})});
    /* Mobile swipe: ungli left/right ghaseeto to slide badle.
       Sirf horizontal harkat par, page scroll nahi rukta. */
    var tsTouchX=null,tsTouchY=null;
    poster.addEventListener("touchstart",function(e){
      var t=e.changedTouches&&e.changedTouches[0];
      if(t){tsTouchX=t.clientX;tsTouchY=t.clientY}
    },{passive:true});
    poster.addEventListener("touchend",function(e){
      var t=e.changedTouches&&e.changedTouches[0];
      if(!t||tsTouchX===null)return;
      var dx=t.clientX-tsTouchX,dy=t.clientY-tsTouchY;
      tsTouchX=null;tsTouchY=null;
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)tsBannerStep(dx<0?1:-1);
    },{passive:true});
    if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    setInterval(function(){
      if(tsBannerPaused||tsBannerUserPaused||document.hidden)return;
      var p=$("homePoster");
      if(!p||p.classList.contains("has-custom"))return;
      if(currentRoute().name!=="home")return;
      tsBannerShow(tsBannerIdx+1);
    },5500);
  }catch(e){}
}
/* SEO SearchAction / shared search link: #/?q=mobile ya ?q=mobile */
(function(){
  var q="";
  try{
    q=new URLSearchParams(location.search).get("q")||"";
    if(!q){var m=String(location.hash||"").match(/[?&]q=([^&]+)/);if(m)q=decodeURIComponent(m[1].replace(/\+/g," "))}
  }catch(e){}
  if(q&&currentRoute().name==="home"){
    replaceHash(resultsRoute("all",q.trim()));
    applyRoute();
  }
})();
/* Home pehle render ho chuka hai; Firebase foran background mein load hota
   hai (scripts head se preload bhi hote hain) taake yaad rakha hua login,
   profile aur ads bina intezar ke aa jayen. */
ensureFirebase().catch(function(err){
  state.authResolved=true;
  showAdsConnectError("Could not connect. Check your internet and tap Retry.");
  if(["profile","sell","chats","chat","login","signup","admin"].indexOf(currentRoute().name)>=0)applyRoute();
});
