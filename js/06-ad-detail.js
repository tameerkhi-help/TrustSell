/* Trust Sell — js/06-ad-detail.js
   Ad detail page and gallery.
   Load order 06 of 13: index.html mein isi tartib se load hota hai,
   tartib mat badlo. Purani app.js lines 4214-4549 yahan hain. */
"use strict";
/* ================= ad detail ================= */
function openAd(id){navigate("#/ad/"+encodeURIComponent(id))}
/* Full-screen picture: poori picture, kuch kata nahi. Back button,
   bahar tap, X ya Escape — sab se band ho kar wapas ad par. */
var imgViewerPushed=false;
function openImgViewer(adId,idx){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];
  if(!ad)return;
  var v=$("imgViewer");if(!v)return;
  var _imgs=(ad.imgs&&ad.imgs.length)?ad.imgs:[ad.img];var _i=Math.min(Math.max(idx||0,0),_imgs.length-1);$("imgViewerImg").src=_imgs[_i];
  $("imgViewerImg").alt=ad.title||"Ad picture";
  $("imgViewerCap").textContent=(ad.title||"")+(ad.price?"  \u00b7  "+rs(ad.price):"")+(_imgs.length>1?"  \u00b7  "+(_i+1)+"/"+_imgs.length:"");
  v.classList.add("open");document.body.classList.add("img-viewer-open");
  try{history.pushState({tsImgViewer:1},"");imgViewerPushed=true}catch(e){imgViewerPushed=false}
  var c=$("imgViewerClose");if(c)c.focus({preventScroll:true});
}
function hideImgViewer(){
  var v=$("imgViewer");if(v)v.classList.remove("open");
  document.body.classList.remove("img-viewer-open");
  var im=$("imgViewerImg");if(im)im.removeAttribute("src");
}
function closeImgViewer(){
  if(imgViewerPushed){imgViewerPushed=false;history.back();return}
  hideImgViewer();
}
window.addEventListener("popstate",function(){
  if($("imgViewer")&&$("imgViewer").classList.contains("open")){
    imgViewerPushed=false;hideImgViewer();
  }
});
function maybeShowRoutedAd(){var r=currentRoute();if(r.name==="ad")showAd(r.param)}

/* ===== Ad detail professional layout (Ahmed 2026-12-18 01:18) =====
   Desktop: big gallery + details/description left, sticky price+seller
   card right. Mobile: picture, price/title, seller, details, related,
   sticky Chat/Call bar above the round nav. Own identity, not a copy. */
/* WhatsApp direct button removed (Ahmed 2026-12-18): buyers and
   sellers talk inside Trust Sell chat only, so the deal, video proof
   and safety checks stay on the website. */
function dtPosted(ad){
  if(ad.createdMs)return new Date(ad.createdMs).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
  return ad.hrs<24?ad.hrs+" hours ago":Math.round(ad.hrs/24)+" days ago";
}
/* Gallery ek hi tartib mein hai (Ahmed 2026-12-23): saari picture ek
   ek karke — gol nishan (dots) par tap, swipe, teer ya neeche wali
   chhoti picture, sab se wahi tartib — aur sab se aakhir mein video,
   wahan pohnchte hi khud chal jati hai. 10 picture + video = 11 nishan. */
var dtPhotos=[],dtPhotoIdx=0,dtMediaIdx=0,dtHasVideo=false,dtTouchX=null;
function dtMediaTotal(){return dtPhotos.length+(dtHasVideo?1:0)}
function dtPlayVideo(v){
  if(!v)return;
  try{
    var p=v.play();
    if(p&&p.catch)p.catch(function(){
      /* Awaaz ke saath browser roke to khamosh chala do — video rukni
         nahi chahiye, controls se awaaz khul jati hai. */
      try{v.muted=true;var p2=v.play();if(p2&&p2.catch)p2.catch(function(){})}catch(e){}
    });
  }catch(e){}
}
function dtShowMediaIdx(i){
  var total=dtMediaTotal();if(!total)return;
  dtMediaIdx=((i%total)+total)%total;
  var isVideo=dtHasVideo&&dtMediaIdx===dtPhotos.length;
  var stage=$("dtMainImg"),vid=$("dtMainVideo");
  if(!isVideo){
    dtPhotoIdx=dtMediaIdx;
    var im=$("dtStageImg");if(im)im.src=dtPhotos[dtPhotoIdx];
    var bg=$("dtStageBg");if(bg)bg.src=dtPhotos[dtPhotoIdx];
  }
  if(stage)stage.classList.toggle("hidden",isVideo);
  if(vid){
    vid.classList.toggle("hidden",!isVideo);
    var v=vid.querySelector("video");
    if(v){if(isVideo)dtPlayVideo(v);else{try{v.pause()}catch(e){}}}
  }
  var c=$("dtCount");if(c)c.textContent=(dtMediaIdx+1)+"/"+total;
  var dots=document.querySelectorAll(".dt-dot[data-mi]");
  for(var d=0;d<dots.length;d++){
    var on=Number(dots[d].getAttribute("data-mi"))===dtMediaIdx;
    dots[d].classList.toggle("on",on);
    dots[d].setAttribute("aria-current",on?"true":"false");
  }
  var thumbs=document.querySelectorAll(".dt-thumb[data-pi]");
  for(var t=0;t<thumbs.length;t++)
    thumbs[t].classList.toggle("on",Number(thumbs[t].getAttribute("data-pi"))===dtMediaIdx);
}
function dtShowPhoto(i){dtShowMediaIdx(i)}
function dtShowMedia(kind,btn){
  if(kind==="video")dtShowMediaIdx(dtPhotos.length);
  else dtShowMediaIdx(dtPhotoIdx);
}
function dtNavPhoto(dir,ev){if(ev)ev.stopPropagation();dtShowMediaIdx(dtMediaIdx+dir)}
function dtTouchStart(ev){dtTouchX=ev.changedTouches&&ev.changedTouches[0]?ev.changedTouches[0].clientX:null}
function dtTouchEnd(ev){
  if(dtTouchX===null||!ev.changedTouches||!ev.changedTouches[0])return;
  var dx=ev.changedTouches[0].clientX-dtTouchX;dtTouchX=null;
  if(Math.abs(dx)>42)dtShowMediaIdx(dtMediaIdx+(dx<0?1:-1));
}
function dtPauseVideo(){
  var vid=$("dtMainVideo"),v=vid?vid.querySelector("video"):null;
  if(v){try{v.pause()}catch(e){}}
}
function detailHTML(ad,st,deal){
  document.title=(ad.title||"Ad")+" — Trust Sell";
  var own=state.user&&ad.sellerUid===state.user.uid;
  var delivery=normalizeDealOptions(ad.dealOptions).indexOf("delivery")>=0;
  var activeAds=ADS.filter(function(a){return a.sellerUid===ad.sellerUid&&!a.sold}).length;
  var member=st.memberMs?new Date(st.memberMs).toLocaleDateString("en-GB",{month:"short",year:"numeric"}):"";
  var related=ADS.filter(function(a){return String(a.id)!==String(ad.id)&&a.cat===ad.cat&&!sellerBlocked(a.sellerUid)})
    .sort(function(a,b){return (a.sold?1:0)-(b.sold?1:0)||a.hrs-b.hrs}).slice(0,8);
  /* Related ads sirf usi category ke — doosri category ke ad bharne
     se mobile ad ke neeche fan/wallet aa jata tha. Kam hon to kam hi
     dikhen, ghalat na dikhen. */
  var priceNote=ad.prevPrice&&ad.price<ad.prevPrice
    ?'<span class="dt-drop">↓ Price dropped · was '+rs(ad.prevPrice)+'</span>'
    :deal?'<span class="dt-drop">'+deal+'% below market ('+rs(ad.market)+')</span>':"";
  var h="";
  h+='<div class="dt-layout"><div class="dt-main">';
  /* gallery: up to 10 pictures, swipe + arrows + count + thumbnails */
  dtPhotos=((ad.imgs&&ad.imgs.length)?ad.imgs.slice(0,10):[ad.thumb||ad.img]).filter(Boolean);if(!dtPhotos.length)dtPhotos=[CAT_PHOTO[ad.cat]||"img/other.svg"];dtPhotoIdx=0;dtMediaIdx=0;dtHasVideo=!!ad.videoURL;
  var dtTotal=dtPhotos.length+(dtHasVideo?1:0);
  h+='<section class="dt-gallery">'
    +'<div class="dt-stage" id="dtMainImg" role="button" tabindex="0" aria-label="View full picture" title="Tap to view full picture" onclick="openImgViewer('+jsArg(ad.id)+',dtPhotoIdx)" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openImgViewer('+jsArg(ad.id)+',dtPhotoIdx)}" ontouchstart="dtTouchStart(event)" ontouchend="dtTouchEnd(event)">'
    +'<img class="dt-stage-bg" id="dtStageBg" src="'+esc(dtPhotos[0])+'" alt="" aria-hidden="true" onerror="this.style.display=\'none\'">'
    +'<img id="dtStageImg" src="'+esc(dtPhotos[0])+'" alt="'+esc(ad.title)+'" fetchpriority="high" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\''+(CAT_PHOTO[ad.cat]||"img/other.svg")+'\'}">'
    +(ad.sold?'<span class="dt-soldtag">SOLD</span>':"")
    +(dtTotal>1
      ?'<button type="button" class="dt-arrow dt-prev" aria-label="Previous" onclick="dtNavPhoto(-1,event)">\u2039</button>'
       +'<button type="button" class="dt-arrow dt-next" aria-label="Next" onclick="dtNavPhoto(1,event)">\u203a</button>'
       +'<span class="dt-count" id="dtCount">1/'+dtTotal+'</span>'
       +'<span class="dt-dots" role="tablist" aria-label="Pictures and video">'
       +dtPhotos.map(function(_,i){
          return '<button type="button" class="dt-dot'+(i===0?" on":"")+'" data-mi="'+i+'" role="tab" aria-current="'+(i===0)+'" aria-label="Picture '+(i+1)+' of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+i+')"></button>';
        }).join("")
       +(dtHasVideo?'<button type="button" class="dt-dot dt-dot-vid" data-mi="'+dtPhotos.length+'" role="tab" aria-current="false" aria-label="Video, last of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+dtPhotos.length+')"><span aria-hidden="true">\u25b6</span></button>':"")
       +'</span>'
      :"")
    +'<span class="dt-picchip">'+photoTagHTML(ad)+'</span></div>';
  if(ad.videoURL){
    h+='<div class="dt-stage dt-video hidden" id="dtMainVideo" ontouchstart="dtTouchStart(event)" ontouchend="dtTouchEnd(event)">'
      +(mediaPlayable(ad.videoURL)
        ?'<video src="'+esc(ad.videoURL)+'" poster="'+esc(ad.img)+'" controls playsinline preload="metadata" onerror="mediaPlayError(this)"></video>'
        :mediaFallbackHTML("video"))
      +'<span class="dt-vidtag">'+(ad.videoSource==="live"?"\u25cf Seller LIVE video":"Item video")+'</span>'
      +(dtTotal>1
        ?'<button type="button" class="dt-arrow dt-prev" aria-label="Previous" onclick="dtNavPhoto(-1,event)">\u2039</button>'
         +'<span class="dt-count" id="dtCountVid">'+dtTotal+'/'+dtTotal+'</span>'
         +'<span class="dt-dots" role="tablist" aria-label="Pictures and video">'
         +dtPhotos.map(function(_,i){
            return '<button type="button" class="dt-dot" data-mi="'+i+'" role="tab" aria-current="false" aria-label="Picture '+(i+1)+' of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+i+')"></button>';
          }).join("")
         +'<button type="button" class="dt-dot dt-dot-vid on" data-mi="'+dtPhotos.length+'" role="tab" aria-current="true" aria-label="Video, last of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+dtPhotos.length+')"><span aria-hidden="true">\u25b6</span></button>'
         +'</span>'
        :"")
      +'</div>';
  }
  if(dtPhotos.length>1||ad.videoURL)h+='<div class="dt-thumbs">'
    +dtPhotos.map(function(u,i){
      return '<button type="button" class="dt-thumb'+(i===0?" on":"")+'" data-pi="'+i+'" onclick="dtShowPhoto('+i+')" aria-label="Picture '+(i+1)+'"><img loading="lazy" decoding="async" src="'+esc(i===0?(ad.thumb||u):u)+'" alt=""></button>';
    }).join("")
    +(ad.videoURL?'<button type="button" class="dt-thumb dt-thumb-vid" data-pi="'+dtPhotos.length+'" onclick="dtShowMediaIdx('+dtPhotos.length+')" aria-label="Video"><img src="'+esc(ad.thumb||ad.img)+'" alt=""><span>\u25b6'+(ad.videoSource==="live"?" LIVE":" Video")+'</span></button>':"")
    +'</div></section>';
  else h+='</section>';
  if(ad.videoURL)h+='<button type="button" class="btn ghost-violet dt-watch-video" onclick="dtShowMediaIdx(dtPhotos.length)">\u25b6 Watch item video</button>';
  /* details */
  h+='<section class="dt-card dt-details"><h3>Details</h3><div class="dt-table">'
    +'<div><span>Category</span><b>'+esc(catById(ad.cat).name)+'</b></div>'
    +'<div><span>Condition</span><b>'+esc(ad.cond||"Used")+'</b></div>'
    +specPairs(ad).map(function(p){return '<div><span>'+esc(p[0])+'</span><b>'+esc(p[1])+'</b></div>'}).join("")
    +'<div><span>Location</span><b>'+esc(locLabel(ad))+'</b></div>'
    +'<div><span>Deal options</span><b>'+esc(dealLabels(ad).join(" · "))+'</b></div>'
    +'<div><span>Posted</span><b>'+esc(dtPosted(ad))+'</b></div>'
    +(adEditedLabel(ad)?'<div><span>Edited</span><b>'+esc(adEditedLabel(ad).replace(/^Edited · /,""))+'</b></div>':"")
    +'<div><span>Ad ID</span><b>'+esc(adNumericId(ad))+'</b></div>'
    +'</div></section>';
  /* description */
  h+='<section class="dt-card dt-desc"><h3>Description</h3><p>'+esc(ad.desc||"No description added by the seller. Ask in chat for full details.")+'</p>'
    +(delivery?'<p class="dt-delivery-note"><b>Delivery available.</b> Same city by rider, another city by courier — arranged by the seller through any service they choose. Payment stays between buyer, seller and rider/courier — Trust Sell only connects you.</p>':"")
    +'</section>';
  h+='<p class="dt-safety">Stay safe: inspect the item before paying and never send advance payment. Trust Sell never takes or holds money.</p>';
  h+='</div><aside class="dt-side">';
  /* price card */
  h+='<section class="dt-card dt-pricecard">'
    +'<div class="dt-price-top"><div class="dt-price">'+rs(ad.price)+priceNote+'</div>'
    +'<div class="dt-actions">'
    +'<button type="button" class="dt-iconbtn fav-dt'+(state.favs[ad.id]?" on":"")+'" data-fav-id="'+esc(ad.id)+'" aria-label="'+(state.favs[ad.id]?"Remove from favourites":"Save ad")+'" onclick="toggleFav('+jsArg(ad.id)+',this)"><svg width="20" height="20" viewBox="0 0 24 24" fill="'+(state.favs[ad.id]?"currentColor":"none")+'" stroke="currentColor" stroke-width="2"><path d="M12 20.5S3.5 15 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3C20.5 15 12 20.5 12 20.5Z"/></svg></button>'
    +'<button type="button" class="dt-iconbtn" aria-label="Share ad" onclick="shareAd('+jsArg(ad.id)+')"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg></button>'
    +'</div></div>'
    +'<h1 class="dt-title">'+esc(ad.title)+'</h1>'
    +'<div class="dt-loc">'+pinSvg()+'<span>'+esc(locLabel(ad))
    +(distLabelFor(ad,"ad")?' · '+esc(distLabelFor(ad,"ad")):"")
    +' · '+esc(dtPosted(ad))+'</span></div></section>';
  /* seller card */
  /* Ahmed 2026-12-18 22:14: seller card compact. Trust Score bara
     block/paragraph nahi — naam ke neeche sirf ek chhoti line. */
  h+='<section class="dt-card dt-seller">'
    +'<div class="dt-seller-head"><button type="button" class="dt-seller-open" onclick="openSeller('+jsArg(ad.sellerUid)+')" aria-label="View seller page">'+avatarHTML(st.name,st.photoURL,"width:48px;height:48px;font-size:18px")
    +'<span class="dt-seller-id"><b>'+esc(st.name)+(st.tick?' '+verifiedBadge(16):'')+'</b>'
    +'<small>'+(st.tick?"Verified by Trust Sell":"Seller on Trust Sell")
    +(member?" · Member since "+esc(member):"")
    +' · '+activeAds+(activeAds===1?" active ad":" active ads")+'</small>'
    +(ad.accountType==="shop"
      ?'<small class="dt-trust-line">★ Shop Trust Score '+(st.count>0?'<b>'+st.score+'/100</b> · '+st.count+(st.count===1?" rating":" ratings"):'<b>New shop</b> — no ratings yet')+'</small>'
      :'')
    +'</span></button></div>'
    /* Follow sirf Shop account ko (Ahmed 2026-12-23): aam personal
       seller ko Follow nahi dikhna chahiye. */
    +(!own&&ad.sellerUid?'<div class="dt-seller-acts">'
      +(ad.accountType==="shop"?'<button type="button" class="btn ghost-violet" onclick="toggleFollowSeller('+jsArg(ad.sellerUid)+','+jsArg(st.name)+',this)">'+(isFollowingSeller(ad.sellerUid)?'✓ Following':'Follow shop')+'</button>':"")
      +(ad.accountType==="shop"?shopRateHTML(ad.sellerUid):"")
      +'<button type="button" class="btn" onclick="openSeller('+jsArg(ad.sellerUid)+')">All ads by seller</button></div>':"")
;
  if(own){
    h+='<details class="dt-own"><summary>Manage your ad</summary><div class="dt-own-body">'
      +'<button class="btn '+(ad.sold?'primary':'ghost-violet')+'" onclick="toggleSold('+jsArg(ad.id)+',this)">'+(ad.sold?"Mark as Available":"Mark as Sold")+'</button>'
      +'<button class="btn ghost-violet" onclick="askAdEdit('+jsArg(ad.id)+')">Edit ad</button>'
      +'<button class="btn ghost-violet" onclick="askPriceEdit('+jsArg(ad.id)+')">Change price</button>'
      +'<button class="btn ghost-violet" onclick="askDealEdit('+jsArg(ad.id)+')">Deal options: '+esc(dealLabels(ad,true).join(" · "))+'</button>'
      +(state.user.type==="shop"?shopPinButtonHTML(state.user,"profile"):"")
      +'<button class="btn danger" onclick="askDeleteAd('+jsArg(ad.id)+')">Delete this ad</button>'
      +'</div></details>'
      +'<p class="dt-stats">'+esc(adStatsText(ad))
      +(isPromoActive(ad)?' · ★ Featured until '+esc(promoUntilText(ad))+' ('+promoDaysLeft(ad)+(promoDaysLeft(ad)===1?' day':' days')+' left)':"")
      +'</p>'
      +(!ad.sold?'<button class="btn primary dt-wide" onclick="askPromoteAd('+jsArg(ad.id)+')">'
        +'Promote this ad — coming soon</button>':"");
  }else if(ad.sold){
    h+='<button class="btn dt-wide" disabled>Sold — no longer available</button>';
  }else{
    h+='<button class="btn primary dt-wide dt-chatbtn" onclick="openChat('+jsArg(ad.id)+')">Chat with seller</button>'
      +'<div class="dt-btnrow dt-offer-row">'
      +'<button class="btn offer-btn" onclick="askOffer('+jsArg(ad.id)+')">Make Offer</button>'
      +(ad.sellerMobile&&state.user
        ?'<a class="btn ghost-violet dt-call-btn" href="tel:'+esc(String(ad.sellerMobile).replace(/[^0-9+]/g,""))+'" onclick="countAdContactById('+jsArg(ad.id)+')">Call</a>'
        :'<button type="button" class="btn ghost-violet dt-call-btn" onclick="'+(ad.sellerMobile?"guestNumberLogin()":"toast(\\'Seller has not added a phone number — please chat here\\')")+'">Call</button>')
      +'<button class="btn ghost-violet" onclick="showNumber(this,'+jsArg(ad.id)+')">Show phone number</button>'
      +'</div>'
      +'<button class="btn ghost-violet dt-wide dt-proof-btn" onclick="requestProofFromAd('+jsArg(ad.id)+')">Request Video Proof</button>'
      +'<small class="num-note">Please chat inside Trust Sell — video proof, location and safety checks work here.</small>'
      +(ad.sellerMobile?'<small class="num-note">Number not verified yet — confirm in chat before any deal.</small>':"")
      +(delivery?'<button class="btn delivery-btn dt-wide" onclick="openDeliveryChooser(\'ad\','+jsArg(ad.id)+')">Book Delivery</button>':"");
  }
  if(!own){
    h+='<div class="dt-links">'
      +'<button type="button" onclick="togglePriceAlert('+jsArg(ad.id)+',this)">'+(state.priceAlerts[String(ad.id)]?"✓ Price alert on":"Price-drop alert")+'</button>'
      +'<button type="button" onclick="shareAd('+jsArg(ad.id)+')">Share</button>'
      +'<button type="button" class="dt-report" onclick="askReportAd('+jsArg(ad.id)+')">Report ad</button></div>';
  }else{
    h+='<div class="dt-links"><button type="button" onclick="shareAd('+jsArg(ad.id)+')">Share</button></div>';
  }
  if(locIsApprox(ad)){
    h+='<p class="dt-locnote">'+esc(approxAreaText(ad))+'. Ask the seller in chat for the exact location. '
      +'<button type="button" class="dt-inline" onclick="copyDeliveryText('+jsArg(approxAreaText(ad))+',\'Seller area copied — exact location is not pinned yet\')">Copy area</button></p>';
  }else if(!state.user){
    h+='<p class="dt-locnote">'+esc(approxAreaText(ad))+'. Log in and chat with the seller for the exact location.</p>';
  }else{
    h+='<p class="dt-locnote"><a target="_blank" rel="noopener" href="'+mapsLink(ad.lat,ad.lng)+'">Seller exact location on Google Maps</a> · '
      +'<button type="button" class="dt-inline" onclick="copyDeliveryText('+jsArg(mapsLink(ad.lat,ad.lng))+',\'Location link copied — exact pin will open\')">Copy link</button></p>';
  }
  h+='<p class="dt-adid">Ad ID: <b>'+esc(adNumericId(ad))+'</b> '
    +'<button type="button" class="dt-inline" onclick="copyDeliveryText('+jsArg(adNumericId(ad))+',\'Ad ID copied\')">Copy</button></p>';
  h+='</section>'+promoSlotHTML("detail");
  h+='</aside></div>';
  /* related */
  if(related.length){
    h+='<section class="dt-related"><div class="dt-related-head"><h3>Related ads</h3>'
      +'<button type="button" onclick="setCat('+jsArg(ad.cat)+')">View all</button></div>'
      +'<div class="dt-related-row'+(related.length===1?' single':'')+'">'+related.map(adCardHTML).join("")+'</div></section>';
  }
  /* mobile sticky bar */
  if(!own&&!ad.sold){
    h+='<div class="dt-stickybar">'
      +(ad.sellerMobile&&state.user
        ?'<a class="btn ghost-violet" href="tel:'+esc(String(ad.sellerMobile).replace(/[^0-9+]/g,""))+'" onclick="countAdContactById('+jsArg(ad.id)+')">Call</a>'
        :'<button type="button" class="btn ghost-violet" onclick="'+(ad.sellerMobile?"guestNumberLogin()":"toast(\\'Seller has not added a phone number — please chat here\\')")+'">Call</button>')
      +'<button class="btn primary" onclick="openChat('+jsArg(ad.id)+')">Chat</button>'
      +'</div>';
  }
  return h;
}
var adFetchState={id:"",status:""}; /* fetching | missing | error — ek ad, ek hi koshish */
function showAd(id,force){
  if(!force&&state.shownAdId===String(id)&&$("ovDetail").classList.contains("open"))return;
  var ad=ADS.filter(function(a){return String(a.id)===String(id)||adNumericId(a)===String(id)})[0];
  showScreen("ovDetail");setActiveNav("");
  if(!ad){
    /* Ghalat/purana link: har snapshot par Loading dobara aur fetch dobara
       hota tha, is liye "Loading ad…" kabhi khatam hi nahi hota tha.
       Ab ek fetch; jawab aa jaye to wahi jawab rehta hai. */
    if(!force&&adFetchState.id===String(id)&&adFetchState.status)return;
    adFetchState={id:String(id),status:"fetching"};
    state.shownAdId="";$("dTitle").textContent="Ad";
    $("detailBody").innerHTML='<div class="empty"><b>Loading ad…</b>Please wait a moment on a slow connection. If the ad does not appear, the seller may have removed it.<br><br><button class="btn primary" onclick="goHome()">Go to home</button></div>';
    /* Admin panel / purana link: ad home list mein na ho to seedha
       database se lao, warna Loading par atka rehta tha. */
    withTimeout(ensureFirebase(),"sdk").then(function(){
      return withTimeout(fbDb.collection("ads").doc(String(id)).get(),"firestore");
    }).then(function(doc){
      if(currentRoute().name!=="ad"||String(currentRoute().param)!==String(id))return;
      if(doc&&doc.exists){var fetched=mapRealAd(doc);
        if(isInternalTestAd(fetched)){
          adFetchState={id:String(id),status:"missing"};
          $("dTitle").textContent="Ad not available";
          $("detailBody").innerHTML='<div class="empty"><b>This ad is not available</b>It may have been removed by the seller or admin.<br><br><button class="btn primary" onclick="goHome()">See other ads</button></div>';
          return}
        adFetchState={id:String(id),status:""};
        if(!REAL_ADS.some(function(a){return String(a.id)===String(id)}))REAL_ADS.push(fetched);
        syncAds();showAd(id,true);}
      else{adFetchState={id:String(id),status:"missing"};
        $("dTitle").textContent="Ad not available";
        $("detailBody").innerHTML='<div class="empty"><b>This ad is not available</b>It may have been removed by the seller or admin.<br><br><button class="btn primary" onclick="goHome()">See other ads</button></div>';}
    }).catch(function(){
      adFetchState={id:String(id),status:"error"};
      if(currentRoute().name==="ad"&&String(currentRoute().param)===String(id))
        $("detailBody").innerHTML='<div class="empty"><b>Could not load this ad</b>Check your internet and try again.<br><br><button class="btn primary" onclick="showAd('+jsArg(id)+',true)">Try again</button></div>';
    });
    return}
  state.shownAdId=String(id);recordAdView(ad.id);
  if(adFetchState.id===String(id))adFetchState={id:"",status:""};
  if(sellerBlocked(ad.sellerUid)&&!isAdmin()&&!(state.user&&ad.sellerUid===state.user.uid)){
    $("dTitle").textContent="Ad unavailable";
    $("detailBody").innerHTML='<div class="empty"><b>This ad is not available</b>The seller account is currently suspended or removed by the admin, so this ad cannot be viewed or chatted on.<br><br><button class="btn primary" onclick="goHome()">See other ads</button></div>';
    return;
  }
  countAdView(ad);
  var st=sellerTrust(ad);
  $("dTitle").textContent="Ad details";
  var deal=ad.market&&ad.price<ad.market?Math.round((1-ad.price/ad.market)*100):0;
  maybeBackfillThumb(ad);prepareShareCard(ad);
  $("detailBody").innerHTML=(ad.sold?'<div class="sold-banner">SOLD — this item has been sold. Please do not message the seller for it.</div>':"")+detailHTML(ad,st,deal);
}






