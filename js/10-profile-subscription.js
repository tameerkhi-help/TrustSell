/* Trust Sell — js/10-profile-subscription.js
   Thumbnail helpers, profile page, subscription, promo codes, edit profile.
   Load order 10 of 13: index.html mein isi tartib se load hota hai,
   tartib mat badlo. Purani app.js lines 7365-8693 yahan hain. */
"use strict";
/* ================= thumbnail =================
   Ad post karte waqt bari picture ke saath thumbnail (480px, saaf)
   bhi banti hai. Home/search/chat list par thumbnail load hoti hai,
   detail par bari picture — list halki aur tez rehti hai. Purani ads
   jin ki thumbnail nahi, seller ke kholne par khud ban jati hai. */
var MAX_THUMB_DATAURL=18*1024;
async function makeThumbDataURL(file){
  try{
    var bmp=await loadImageBitmap(file);
    var iw=bmp.width||bmp.naturalWidth,ih=bmp.height||bmp.naturalHeight;
    if(!iw||!ih)return "";
    var attempts=[[480,0.62],[420,0.55],[360,0.5]],best="";
    for(var i=0;i<attempts.length;i++){
      var tscale=Math.min(1,attempts[i][0]/Math.max(iw,ih));
      var canvas=document.createElement("canvas");
      canvas.width=Math.max(1,Math.round(iw*tscale));canvas.height=Math.max(1,Math.round(ih*tscale));
      var ctx=canvas.getContext("2d");
      ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
      ctx.drawImage(bmp,0,0,canvas.width,canvas.height);
      best=canvas.toDataURL("image/jpeg",attempts[i][1]);
      if(best.length<=MAX_THUMB_DATAURL)break;
    }
    if(bmp.close)bmp.close();
    return best&&best.length<=24*1024?best:"";
  }catch(e){return ""}
}
function thumbFromDataURL(dataURL){
  return new Promise(function(resolve){
    var img=new Image();
    img.onload=function(){
      try{
        var scale=Math.min(1,480/Math.max(img.naturalWidth,img.naturalHeight));
        var canvas=document.createElement("canvas");
        canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
        canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        var out=canvas.toDataURL("image/jpeg",0.62);
        resolve(out.length<=40*1024?out:"");
      }catch(e){resolve("")}
    };
    img.onerror=function(){resolve("")};
    img.src=dataURL;
  });
}
/* Purani ad (thumbnail nahi) seller khud khole to thumbnail ban kar
   save ho jati hai — ek ad par ek hi koshish, chup chaap peeche. */
function maybeBackfillThumb(ad){
  if(!ad||ad.thumb||!state.user||!fbDb)return;
  if(ad.sellerUid!==state.user.uid&&!isAdmin())return;
  if(!ad.img||ad.img.indexOf("data:image")!==0)return;
  if(state.thumbBackfill[ad.id])return;
  state.thumbBackfill[ad.id]=true;
  thumbFromDataURL(ad.img).then(function(thumb){
    if(!thumb)return;
    return fbDb.collection("ads").doc(ad.id).update({thumbURL:thumb}).then(function(){
      ad.thumb=thumb;scheduleRenderAds();
    });
  }).catch(function(){});
}
async function makeProfilePhotoDataURL(file){
  /* Profile/shop picture: beech se square crop karke chhoti (384px) JPEG banti
     hai, phir Firestore profile/shop document mein save hoti hai. Chhoti file
     matlab save tez aur pakka — paid Storage/card ki zaroorat nahi. */
  return await withTimeout(compressProfilePhoto(file),"photo");
}
async function compressProfilePhoto(file){
  var bmp;
  try{bmp=await loadImageBitmap(file)}
  catch(err){if(err&&err.code)throw err;
    var e=new Error("Picture could not be read");e.code="trustsell/photo-read";throw e}
  var iw=bmp.width||bmp.naturalWidth,ih=bmp.height||bmp.naturalHeight;
  if(!iw||!ih){var e2=new Error("Picture could not be read");e2.code="trustsell/photo-read";throw e2}
  var side=Math.min(iw,ih),sx=Math.round((iw-side)/2),sy=Math.round((ih-side)/2);
  var sizes=[320,256,224],qualities=[0.78,0.68,0.58,0.5],best="";
  for(var i=0;i<sizes.length&&!best;i++){
    for(var j=0;j<qualities.length;j++){
      var dim=Math.min(sizes[i],side);
      var canvas=document.createElement("canvas");
      canvas.width=dim;canvas.height=dim;
      var ctx=canvas.getContext("2d");
      ctx.fillStyle="#ffffff";ctx.fillRect(0,0,dim,dim);
      ctx.drawImage(bmp,sx,sy,side,side,0,0,dim,dim);
      var dataURL=canvas.toDataURL("image/jpeg",qualities[j]);
      if(dataURL.length<=60*1024){best=dataURL;break}
      if(!best||dataURL.length<best.length)best=dataURL;
    }
    if(best&&best.length<=90*1024)break;
    if(i<sizes.length-1)best="";
  }
  if(bmp.close)bmp.close();
  if(!best||best.indexOf("data:image/jpeg")!==0||best.length>180*1024){
    var e3=new Error("Picture is too large");e3.code="trustsell/photo-read";throw e3}
  return best;
}
function fileToDataURL(file){
  return new Promise(function(resolve,reject){
    var reader=new FileReader();
    reader.onload=function(){resolve(String(reader.result||""))};
    reader.onerror=function(){reject(new Error("Video could not be read"))};
    reader.readAsDataURL(file);
  });
}
function collectProfile(uid,email){
  var city=$("lCity")?$("lCity").value:state.city;
  var pin=realPin(state.shopPin,city)||realPin(state.user&&state.user.pin,city)||null;
  return{uid:uid,email:email,type:state.loginType,name:$("lName").value.trim(),city:city,
    mobile:$("lMobile")?normalizeMobile($("lMobile").value):"",
    addr:state.loginType==="shop"&&$("lAddr")?$("lAddr").value.trim():"",
    timing:state.loginType==="shop"&&$("lTiming")?$("lTiming").value.trim():"",
    pin:pin,ratingSum:(state.user&&state.user.uid===uid&&state.user.ratingSum)||0,ratingCount:(state.user&&state.user.uid===uid&&state.user.ratingCount)||0,photoURL:(state.user&&state.user.uid===uid&&state.user.photoURL)||"",photoError:"",profileMissing:false,profileError:"",profileSaved:!!(state.user&&state.user.uid===uid&&state.user.profileSaved),status:(state.user&&state.user.uid===uid&&state.user.status)||"",statusReason:(state.user&&state.user.uid===uid&&state.user.statusReason)||"",emailVerified:!!(state.user&&state.user.uid===uid&&state.user.emailVerified),emailOtpVerified:!!(state.user&&state.user.uid===uid&&state.user.emailOtpVerified),authProvider:(state.user&&state.user.uid===uid&&state.user.authProvider)||""};
}
async function saveProfileToFirebase(profile){
  var now=firebase.firestore.FieldValue.serverTimestamp();
  var realP=realPin(profile.pin,profile.city);
  profile.pin=realP;
  var data={uid:profile.uid,email:profile.email,type:profile.type,name:profile.name,city:profile.city,
    mobile:profile.mobile||"",addr:profile.addr||"",timing:profile.timing||"",pin:realP,pinSet:!!realP,locApprox:!realP,
    photoURL:profile.photoURL||"",ratingSum:Number(profile.ratingSum)||0,ratingCount:Number(profile.ratingCount)||0,trust:trustFromRatings(profile.ratingSum,profile.ratingCount),updatedAt:now};
  if(!profile.profileSaved)data.createdAt=now;
  await withTimeout(fbDb.collection("profiles").doc(profile.uid).set(data,{merge:true}),"firestore");
  if(profile.type==="shop"){
    var centre=CITIES[profile.city]||CITIES.Karachi;
    /* lat/lng centre sirf nearest sorting ke liye; pinSet/locApprox saaf
       batata hai ke exact pin nahi hai, UI/copy kabhi centre nahi dikhayega. */
    var shop={uid:profile.uid,name:profile.name,cat:"Shop",area:profile.city,addr:profile.addr||profile.city,
      city:profile.city,lat:realP?realP.lat:centre[0],lng:realP?realP.lng:centre[1],
      pinSet:!!realP,locApprox:!realP,timing:profile.timing||"",ratingSum:Number(profile.ratingSum)||0,ratingCount:Number(profile.ratingCount)||0,trust:trustFromRatings(profile.ratingSum,profile.ratingCount),
      img:profile.photoURL||"img/property.svg",photoURL:profile.photoURL||"",updatedAt:now};
    if(!profile.profileSaved)shop.createdAt=now;
    await withTimeout(fbDb.collection("shops").doc(profile.uid).set(shop,{merge:true}),"firestore");
  }
  profile.profileSaved=true;profile.profileError="";profile.profileMissing=false;
  if(state.user&&state.user.uid===profile.uid)cacheUserProfile(profile);
}
async function syncMyPhotoToAds(){
  if(!state.user||!fbDb)return;
  var uid=state.user.uid,photo=state.user.photoURL||"",name=state.user.name||"";
  var key=uid+"|"+photo;
  if(state.photoSyncKey===key)return;
  state.photoSyncKey=key;
  try{
    var snap=await fbDb.collection("ads").where("sellerUid","==",uid).get();
    var batch=fbDb.batch(),changed=0;
    snap.forEach(function(doc){var d=doc.data()||{};
      if((d.sellerPhotoURL||"")!==photo||(name&&d.sellerName!==name)){
        batch.update(doc.ref,{sellerPhotoURL:photo,sellerName:name||d.sellerName||""});changed++}});
    if(changed)await batch.commit();
    if(state.sellerProfiles[uid])state.sellerProfiles[uid].photoURL=photo;
    renderAds();
  }catch(err){state.photoSyncKey="";}
}
function listenMyProfile(uid){
  if(state.unsubProfile){state.unsubProfile();state.unsubProfile=null}
  if(!uid||!fbDb)return;
  state.unsubProfile=fbDb.collection("profiles").doc(uid).onSnapshot(function(doc){
    if(!doc.exists||!state.user||state.user.uid!==uid||state.photoBusy)return;
    var d=doc.data()||{},u=state.user,changed=false;
    ["photoURL","name","city","mobile","addr","timing","type"].forEach(function(k){
      var v=d[k]==null?"":d[k];
      if(u[k]!==v){u[k]=v;changed=true}});
    var newPin=realPin(d.pin,d.city||u.city);if(JSON.stringify(u.pin||null)!==JSON.stringify(newPin)){u.pin=newPin;state.shopPin=newPin;changed=true}
    if((d.emailOtpVerified===true)!==(u.emailOtpVerified===true)){u.emailOtpVerified=d.emailOtpVerified===true;changed=true}
    ["subscriptionPlan","subscriptionSource","promoCodeId","promoMember"].forEach(function(k){
      var v=d[k]==null?"":String(d[k]);if((u[k]||"")!==v){u[k]=v;changed=true}});
    ["subscriptionStartMs","subscriptionEndMs","freeMonthUsedMs"].forEach(function(k){
      var v=Number(d[k])||0;if((Number(u[k])||0)!==v){u[k]=v;changed=true}});
    if((d.subscriptionActive===true)!==(u.subscriptionActive===true)){u.subscriptionActive=d.subscriptionActive===true;changed=true}
    ["verifiedTick","adminGrantedTick"].forEach(function(k){
      if((d[k]===true)!==(u[k]===true)){u[k]=d[k]===true;changed=true}});
    if((u.subscription||"")!==(d.subscription||"")){u.subscription=d.subscription||"";changed=true}
    if((Number(d.ratingSum)||0)!==(u.ratingSum||0)){u.ratingSum=Number(d.ratingSum)||0;changed=true}
    if((Number(d.ratingCount)||0)!==(u.ratingCount||0)){u.ratingCount=Number(d.ratingCount)||0;changed=true}
    var statusChanged=false;
    ["status","statusReason"].forEach(function(k){
      var v=d[k]==null?"":String(d[k]);
      if((u[k]||"")!==v){u[k]=v;changed=true;statusChanged=true}});
    if(!changed)return;
    u.profileSaved=true;u.profileMissing=false;
    state.sellerProfiles[uid]={ratingSum:u.ratingSum||0,ratingCount:u.ratingCount||0,photoURL:u.photoURL||"",name:u.name||"",status:u.status||"",verifiedTick:u.verifiedTick===true,adminGrantedTick:u.adminGrantedTick===true,subscriptionActive:u.subscriptionActive===true,subscription:u.subscription||"",pin:realPin(u.pin,u.city)};
    $("sellerBtn").textContent=((u.name||"Account").split(" ")[0]+" \u2713");
    cacheUserProfile(u);writeProfileStatsCache();
    renderHeaderAvatar();renderAds();renderShops();
    if(statusChanged&&myAccountBlock())toast(accountBlockText(myAccountBlock()));
    if(statusChanged&&currentRoute().name==="chat"&&state.currentChat)renderChatTools(state.currentChat);
    if(statusChanged&&currentRoute().name==="sell")showSellScreen();
    if(currentRoute().name==="profile"&&!u.profileMissing)showProfileScreen();
    if(currentRoute().name==="subscription"&&!u.profileMissing)showSubscriptionScreen();
  },function(){/* listener error par purana profile hi dikhta rahega */});
}
/* Chats privacy: ek chat sirf usi ko dikhe jo us mein buyer ya seller hai.
   Query bhi sirf meri participant wali chats lati hai, aur yahan har
   jagah dobara check hota hai taake galti se bhi doosre ki chat na aaye. */
function isMyChat(chat){
  if(!chat||!state.user||!state.user.uid)return false;
  var uid=state.user.uid;
  if(Array.isArray(chat.participants)&&chat.participants.length)
    return chat.participants.indexOf(uid)>=0;
  return chat.buyerUid===uid||chat.sellerUid===uid;
}
function myChats(){return state.chats.filter(isMyChat)}
function clearMyChats(){
  setTimeout(renderUnreadBadges,0);
  if(state.unsubChats){state.unsubChats();state.unsubChats=null}
  if(state.unsubMessages){state.unsubMessages();state.unsubMessages=null}
  state.chats=[];state.chatsOwnerUid="";state.chatsLoaded=false;
  state.currentChat=null;state.chatId=null;state.chatWith=null;state.pendingMsgs=[];
  state.chatAd=null;state.chatOtherUid=null;state.chatSeen={};state.currentMessages=[];
}
function applyUser(profile){
  var prevStatus=state.user?accountStatusOf(state.user):"active";
  /* Account badla ya logout: pehle wale user ki chats foran saaf,
     taake naye user ko ek lamhe ke liye bhi woh na dikhen. */
  if(!profile||!profile.uid||state.chatsOwnerUid!==profile.uid)clearMyChats();
  if(!profile||!profile.uid||state.myAdsOwnerUid!==profile.uid)clearMyAds();
  if(!profile||!profile.uid)clearProfileStatsCache();
  state.user=profile;
  if(profile&&profile.uid&&!accountIncomplete(profile))clearPendingSignup();
  if(profile&&profile.uid&&isSocialProfile(profile)){clearPendingSignup();setNeedsPassword(profile.uid,false);state.authStep="";state.authStepEmail=""}
  if(!profile||!profile.uid){
    if(!pendingSignup()){state.authStep="";state.authStepEmail=""}
    else{state.authStep=pendingSignup().verified?"password":"otp";state.authStepEmail=pendingSignup().email}
  }
  if(profile&&profile.uid){
    state.sellerProfiles[profile.uid]={ratingSum:profile.ratingSum||0,ratingCount:profile.ratingCount||0,
      photoURL:profile.photoURL||"",name:profile.name||"",status:profile.status||"",verifiedTick:profile.verifiedTick===true,adminGrantedTick:profile.adminGrantedTick===true,subscriptionActive:profile.subscriptionActive===true,subscription:profile.subscription||"",pin:realPin(profile.pin,profile.city)};
    listenMyProfile(profile.uid);
  }else if(state.unsubProfile){state.unsubProfile();state.unsubProfile=null}
  if(profile&&profile.type)state.loginType=profile.type;
  if(profile)profile.pin=realPin(profile.pin,profile.city);
  state.shopPin=profile?profile.pin:null;
  if(profile&&profile.uid)cacheUserProfile(profile);else clearCachedUser();
  $("sellerBtn").textContent=profile?(accountIncomplete(profile)?"Finish signup":((profile.name||"Account").split(" ")[0]+" ✓")):"Seller Login";
  renderHeaderAvatar();renderNotifPrompt();if(profile)hideGooglePrompt();
  if(profile){listenChats();listenMyAds()} /* chat + apni ads pehle, render baad mein */
  renderAds();
  if(profile){syncMyPhotoToAds();listenPriceAlerts()}
  else{if(state.unsubPriceAlerts){state.unsubPriceAlerts();state.unsubPriceAlerts=null}state.priceAlerts={}}
  if(profile&&myAccountBlock()&&accountStatusOf(profile)!==prevStatus)
    setTimeout(function(){if(myAccountBlock())toast(accountBlockText(myAccountBlock()))},350);
  var routeName=currentRoute().name;
  if(routeName==="profile")showProfileScreen();
  else if(routeName==="chats")showChatsScreen();
  else if(routeName==="chat")showChatRoute(currentRoute().param);
  else if(routeName==="sell"&&state.authResolved)showSellScreen();
  else if((routeName==="login"||routeName==="signup")&&profile)navigate("#/profile");
  else if(routeName==="ad")showAd(currentRoute().param,true);
  else if(routeName==="admin")showAdminScreen();
}
async function handleAuthState(fbUser){
  state.authResolved=true;
  if(state.authBusy)return;
  if(!fbUser){clearMyChats();applyUser(null);return}
  /* Chat listener profile fetch se PEHLE: uid milte hi chats live.
     Cached profile ho to wahi rehta hai, warna provisional uid wala. */
  if(!state.user||state.user.uid!==fbUser.uid)
    state.user={uid:fbUser.uid,email:fbUser.email||"",
      name:fbUser.displayName||"",type:"personal",city:state.city,pin:null,photoURL:fbUser.photoURL||"",emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)};
  listenChats();listenMyAds();
  if(state.user&&state.user.uid===fbUser.uid&&!state.user.profileMissing){
    /* Cache se instant dikhaya tha; auth confirm hote hi asal listeners
       shuru karo (profile taza, chats, price alerts). */
    var wasCached=state.user.cachedUser;state.user.cachedUser=false;withAuthState(state.user,fbUser);cacheUserProfile(state.user);
    if(wasCached){listenMyProfile(fbUser.uid);listenChats();listenMyAds();listenPriceAlerts();syncMyPhotoToAds();
      var rn=currentRoute().name;
      if(rn==="admin")showAdminScreen();
      else if(rn==="chats")showChatsScreen();else if(rn==="chat")showChatRoute(currentRoute().param);
      else if(rn==="profile"||rn==="login"||rn==="signup")showProfileScreen();}
    return;}
  var intent=readGoogleIntent();
  var profile=null,profileError="";
  /* Pehle phone ke cache se profile — foran dikhta hai, network ka intezar
     nahi. Baad mein listenMyProfile taza profile khud le aata hai. */
  try{
    var cached=await fbDb.collection("profiles").doc(fbUser.uid).get({source:"cache"});
    if(cached.exists){var cd=cached.data();profile={uid:fbUser.uid,email:fbUser.email,type:cd.type||"personal",
      name:cd.name||fbUser.displayName||"Seller",city:cd.city||state.city,mobile:cd.mobile||"",addr:cd.addr||"",
      timing:cd.timing||"",pin:realPin(cd.pin,cd.city||state.city),photoURL:cd.photoURL||fbUser.photoURL||"",photoError:"",ratingSum:Number(cd.ratingSum)||0,ratingCount:Number(cd.ratingCount)||0,profileSaved:true,profileMissing:false,profileError:"",status:cd.status||"",statusReason:cd.statusReason||"",emailOtpVerified:cd.emailOtpVerified===true,emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)}}
  }catch(ignoreCache){}
  if(!profile){
    try{
      var doc=await withTimeout(fbDb.collection("profiles").doc(fbUser.uid).get(),"firestore");
      if(doc.exists){var d=doc.data();profile={uid:fbUser.uid,email:fbUser.email,type:d.type||"personal",
        name:d.name||fbUser.displayName||"Seller",city:d.city||state.city,mobile:d.mobile||"",addr:d.addr||"",
        timing:d.timing||"",pin:realPin(d.pin,d.city||state.city),photoURL:d.photoURL||fbUser.photoURL||"",photoError:"",createdMs:d.createdAt?tsMillis(d.createdAt):0,ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,profileSaved:true,profileMissing:false,profileError:"",status:d.status||"",statusReason:d.statusReason||"",verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",subscriptionPlan:d.subscriptionPlan||"",subscriptionSource:d.subscriptionSource||"",subscriptionStartMs:Number(d.subscriptionStartMs)||0,subscriptionEndMs:Number(d.subscriptionEndMs)||0,freeMonthUsedMs:Number(d.freeMonthUsedMs)||0,promoCodeId:d.promoCodeId||"",promoMember:d.promoMember||"",emailOtpVerified:d.emailOtpVerified===true,emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)}}
    }catch(err){profileError=fbErrorMessage(err,"firestore");setFbStatus(profileError,"err")}
  }
  if(isSocialUser(fbUser)){clearPendingSignup();setNeedsPassword(fbUser.uid,false)}
  if(!profile&&isSocialUser(fbUser)){
    /* Google se aaya hai aur profile nahi — khud bana dein (redirect
       wapas aane par bhi yahi hota hai, admin panel bhi khud khulta hai). */
    profile=await loadOrCreateGoogleProfile(fbUser,intent?intent.context:"user");
  }
  if(!profile)profile={uid:fbUser.uid,email:fbUser.email,type:state.loginType,
    name:fbUser.displayName||String(fbUser.email||"Seller").split("@")[0],city:state.city,mobile:"",
    addr:"",timing:"",pin:null,photoURL:fbUser.photoURL||"",photoError:"",ratingSum:0,ratingCount:0,profileSaved:false,profileMissing:true,profileError:profileError,emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)};
  applyUser(profile);
  if(intent){
    clearGoogleIntent();
    if(intent.context==="admin"&&currentRoute().name==="admin")
      toast(isAdmin()?"Admin logged in — panel is open":"This Google account is not the admin — the panel will not open");
    else if(intent.pendingAction&&!profile.profileMissing){
      state.pendingAction=intent.pendingAction;runPendingAction();
    }
  }
}
function runPendingAction(){
  var action=state.pendingAction;state.pendingAction=null;
  if(!action){navigate("#/profile");return}
  if(action.type==="sell")openSell();
  else if(action.type==="chat")openChat(action.adId);
  else if(action.type==="proof")openChat(action.adId,0,true);
  else if(action.type==="offer"){openAd(action.adId);setTimeout(function(){askOffer(action.adId)},350)}
  else if(action.type==="follow"){if(action.adId)openAd(action.adId);else openSeller(action.uid);
    setTimeout(function(){if(isFollowingSeller(action.uid))toast("You already follow "+(action.name||"this seller"));
      else toggleFollowSeller(action.uid,action.name)},350)}
  else if(action.type==="rate-shop"){if(action.adId)openAd(action.adId);else if(action.sellerUid)openSeller(action.sellerUid);
    setTimeout(function(){toast("Now tap the stars to rate this shop")},350)}
  else if(action.type==="chats")openChats();
  else if(action.type==="my-ads")navigate("#/my-ads");
  else if(action.type==="ad")openAd(action.adId);
  else if(action.type==="admin")navigate("#/ts-control-7k9x2");
  else navigate("#/profile");
}
function goExistingAccountLogin(){
  var email=$("lEmail")?$("lEmail").value.trim().toLowerCase():"";
  setAuthMode("login");
  if($("lEmail")&&email)$("lEmail").value=email;
  if($("lPassword"))$("lPassword").focus();
}
async function submitAuth(e){
  e.preventDefault();
  var byPhone=false; /* phone login coming soon — lookup band */
  var email=$("lEmail")?$("lEmail").value.trim().toLowerCase():"";
  var phone=$("lPhone")?$("lPhone").value.trim():"";
  var password=$("lPassword")?$("lPassword").value:"",btn=$("authBtn");
  showFormError("authError","");btn.disabled=true;
  btn.textContent="Step 1/3: Connecting to Firebase\u2026";
  try{await withTimeout(ensureFirebase(),"sdk");await waitPersistence()}
  catch(loadErr){
    var loadMsg=(loadErr&&loadErr.code==="trustsell/timeout")?fbErrorMessage(loadErr,"sdk")
      :"Firebase SDK did not load \u2014 check your internet, then try again. Reason: "+((loadErr&&loadErr.message)||loadErr);
    showFormError("authError",loadMsg);setFbStatus(loadMsg,"err");
    btn.disabled=false;renderLoginKeepError();return false}
  state.authBusy=true;
  try{
    if(state.authMode==="create"){
      /* Ahmed 2026-12-20: account/profile pehle NAHI bane ga.
         Pehle pending details + 4-digit code, phir password,
         us ke baad hi Firebase account aur profile banein ge. */
      btn.textContent="Sending 4-digit code…";
      var photoURL="";
      if(state.pendingProfilePhotoFile){
        try{photoURL=await makeProfilePhotoDataURL(state.pendingProfilePhotoFile)}
        catch(photoErr){toast("Picture could not be read — you can add it later from your profile")}
      }
      var pending=collectPendingSignup(email,photoURL);
      /* Email pehle se registered ho to OTP bhejne se pehle bata do,
         EmailJS quota zaya na ho (Ahmed 2026-12-26).
         Firebase email enumeration protection on ho to
         fetchSignInMethodsForEmail khaali jawab deta hai, is liye
         profiles mein bhi email check karte hain (profiles public
         read hain). Check fail ho jaye to signup rokte nahi —
         asal jawab account banate waqt bhi milta hai. */
      btn.textContent="Checking email…";
      var existingMethods=null,existingProfile=false;
      try{
        if(fbAuth.fetchSignInMethodsForEmail){
          var methods=await withTimeout(fbAuth.fetchSignInMethodsForEmail(email),"auth");
          if(methods&&methods.length)existingMethods=methods;
        }
      }catch(ignoreMethods){}
      if(!existingMethods){
        try{
          var profSnap=await withTimeout(
            fbDb.collection("profiles").where("email","==",email).limit(1).get(),"firestore");
          existingProfile=!!(profSnap&&!profSnap.empty);
        }catch(ignoreProfileCheck){}
      }
      if(existingMethods||existingProfile){
        showFormError("authError","An account already exists with this email. Please log in"
          +(existingMethods&&existingMethods.indexOf("google.com")>=0
            ?" with Continue with Google above."
            :" instead — or use Continue with Google above if you signed up with Google.")
          +" No code was sent.");
        var elb=$("existingLoginBtn");if(elb)elb.classList.remove("hidden");
        state.authBusy=false;
        if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent="Send 4-digit code"}
        return false;
      }
      btn.textContent="Sending 4-digit code…";
      savePendingSignup(pending);
      state.authStep="otp";state.authStepEmail=email;state.authOtpSent=false;
      var otpError="";
      try{await sendPendingEmailOtp(pending);state.authOtpSent=true}
      catch(otpErr){otpError=String((otpErr&&otpErr.message)||"Code could not be sent. Tap Resend code.");}
      state.authBusy=false;
      renderLogin();showScreen("ovLogin");setActiveNav("profile");
      if(otpError)showFormError("authError",otpError+" Your account is not created yet.");
      toast(state.authOtpSent?"4-digit code sent — enter it below your email"
        :"Code could not be sent — tap Resend code");
    }else{
      if(byPhone){
        btn.textContent="Step 1/3: Finding your account\u2026";
        email=await emailForPhone(phone);
      }
      btn.textContent="Step 1/3: Logging in\u2026";
      var loginCred=await withTimeout(fbAuth.signInWithEmailAndPassword(email,password),"auth");
      btn.textContent="Step 2/3: Loading profile from Firestore\u2026";
      var doc=null,docError="";
      try{doc=await withTimeout(fbDb.collection("profiles").doc(loginCred.user.uid).get(),"firestore")}
      catch(docErr){docError=fbErrorMessage(docErr,"firestore");setFbStatus(docError,"err")}
      if(!doc||!doc.exists){
        applyUser({uid:loginCred.user.uid,email:email,type:state.loginType,
          name:loginCred.user.displayName||email.split("@")[0],city:state.city,mobile:"",addr:"",timing:"",
          pin:null,photoURL:"",photoError:"",ratingSum:0,ratingCount:0,profileSaved:false,profileMissing:true,profileError:docError,emailVerified:authEmailVerified(loginCred.user),authProvider:authProviderOf(loginCred.user)});
        toast("Logged in \u2014 now complete your profile");
        renderCompleteProfile();
      }else{
        var d=doc.data();
        applyUser({uid:loginCred.user.uid,email:email,type:d.type||"personal",name:d.name||"Seller",
          city:d.city||state.city,mobile:d.mobile||"",addr:d.addr||"",timing:d.timing||"",pin:realPin(d.pin,d.city||state.city),
          photoURL:d.photoURL||"",photoError:"",
          ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,profileSaved:true,profileMissing:false,profileError:"",status:d.status||"",statusReason:d.statusReason||"",verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",subscriptionPlan:d.subscriptionPlan||"",subscriptionSource:d.subscriptionSource||"",subscriptionStartMs:Number(d.subscriptionStartMs)||0,subscriptionEndMs:Number(d.subscriptionEndMs)||0,freeMonthUsedMs:Number(d.freeMonthUsedMs)||0,promoCodeId:d.promoCodeId||"",promoMember:d.promoMember||"",emailOtpVerified:d.emailOtpVerified===true,emailVerified:authEmailVerified(loginCred.user),authProvider:authProviderOf(loginCred.user)});
        if(needsPasswordSet()&&!isEmailVerified(state.user)){
          state.authStep="otp";state.authStepEmail=email;state.authOtpSent=false;
          toast("Logged in \u2014 enter your 4-digit code to finish");
          renderLogin();showScreen("ovLogin");setActiveNav("profile");
        }else if(needsPasswordSet()){
          state.authStep="password";state.authStepEmail=email;
          toast("Logged in \u2014 set your password to finish");
          renderLogin();showScreen("ovLogin");setActiveNav("profile");
        }else{
          toast("Logged in \u2014 welcome back");
          runPendingAction();
        }
      }
    }
  }catch(err){
    var service=(err&&err.step)||(err&&String(err.code||"").indexOf("auth/")===0?"auth":"firestore");
    var message=(err&&!err.code&&err.message)?err.message:fbErrorMessage(err,service);
    showFormError("authError",message);setFbStatus(message,"err");
  }finally{
    state.authBusy=false;
    if(btn&&document.body.contains(btn)){btn.disabled=false;if($("lEmail")||$("lPhone"))renderLoginKeepError()}
  }
  return false;
}
function renderLoginKeepError(){
  var err=$("authError"),message=err?err.textContent:"";
  if(message&&$("loginBody")&&($("lEmail")||$("lPhone")))showFormError("authError",message);
  var btn=$("authBtn");
  if(btn)btn.textContent=state.authMode==="create"?"Send 4-digit code":"Login";
}
async function forgotPassword(btn){
  var email=$("lEmail")?$("lEmail").value.trim().toLowerCase():"";
  if(!email&&$("lPhone")&&$("lPhone").value.trim()){
    if(btn){btn.disabled=true;btn.textContent="Finding your account\u2026"}
    try{await withTimeout(ensureFirebase(),"sdk");email=await emailForPhone($("lPhone").value.trim())}
    catch(phoneErr){state.loginIdType="email";renderLogin();showScreen("ovLogin");
      showFormError("authError","We could not find an account with that number. Enter your email here, then tap Forgot password.");
      if($("lEmail"))$("lEmail").focus();return}
  }
  if(!email){if(state.loginIdType==="phone"){state.loginIdType="email";renderLogin();showScreen("ovLogin")}
    showFormError("authError","Enter your email first, then tap Forgot password.");
    if($("lEmail"))$("lEmail").focus();return}
  if(btn){btn.disabled=true;btn.textContent="Sending reset email\u2026"}
  try{await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbAuth.sendPasswordResetEmail(email),"auth");showFormError("authError","");
    toast("Password reset email sent")}
  catch(err){var m=fbErrorMessage(err,(err&&err.step)||"auth");showFormError("authError",m);setFbStatus(m,"err")}
  finally{if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent="Forgot password?"}}
}
function renderCompleteProfile(){
  if(!state.user)return;
  if(accountIncomplete(state.user)){renderLogin();showScreen("ovLogin");setActiveNav("profile");return}
  state.loginType=state.user.type||"personal";
  $("loginTitle").textContent="Complete your profile";setLoginHeadVisible(true);
  $("loginBody").innerHTML=authLayoutHTML(
   '<p class="auth-intro">Your account is created and you are<b> logged in</b> \u2014 do not create the account again. Choose your account type and save your details here:</p>'
   +(state.user.profileError?'<div class="form-error on" style="margin:0 0 16px">'+esc(state.user.profileError)+'</div>':"")
   +accountTypeTabs()
   +'<form onsubmit="return submitCompleteProfile(event)"><div class="auth-fields">'+profileFields(state.user)+'</div>'
   +'<div class="form-error" id="authError" role="alert"></div>'
   +'<button class="btn primary auth-main-btn" id="authBtn" type="submit">Save profile</button></form>');
  if(["login","signup"].indexOf(currentRoute().name)>=0)replaceHash("#/profile");
  showScreen("ovLogin");setActiveNav("profile");
}
async function submitCompleteProfile(e){
  e.preventDefault();if(!state.user)return false;
  if(guardAccount("complete this profile"))return false;
  var btn=$("authBtn");btn.disabled=true;
  btn.textContent="Step 1/3: Connecting to Firebase\u2026";
  showFormError("authError","");
  state.authBusy=true;
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var profile=collectProfile(state.user.uid,state.user.email);
    btn.textContent="Step 2/3: Saving profile to Firestore\u2026";
    await saveProfileToFirebase(profile);
    if(state.pendingProfilePhotoFile){
      btn.textContent="Step 3/3: Saving profile picture\u2026";
      try{
        profile.photoURL=await makeProfilePhotoDataURL(state.pendingProfilePhotoFile);
        btn.textContent="Step 3/3: Saving picture to profile\u2026";
        try{await saveProfileToFirebase(profile)}
        catch(photoSaveErr){profile.photoError=fbErrorMessage(photoSaveErr,"firestore");setFbStatus(profile.photoError,"err")}
      }catch(photoErr){profile.photoError=fbErrorMessage(photoErr,"photo");setFbStatus(profile.photoError,"err")}
      if(!profile.photoError)clearPendingProfilePhoto();
    }
    applyUser(profile);
    if(needsPasswordSet()&&!isEmailVerified(profile)){
      state.authStep="otp";state.authStepEmail=profile.email;state.authOtpSent=false;
      toast("Profile saved \u2014 enter your 4-digit code");
      renderLogin();showScreen("ovLogin");setActiveNav("profile");
    }else if(needsPasswordSet()){
      state.authStep="password";state.authStepEmail=profile.email;
      toast("Profile saved \u2014 set your password");
      renderLogin();showScreen("ovLogin");setActiveNav("profile");
    }else{
      toast(profile.photoError?"Profile saved, but not the picture":"Profile saved");
      if(profile.photoError)renderProfile();else runPendingAction();
    }
  }catch(err){
    var message=fbErrorMessage(err,(err&&err.step)||"firestore");
    if(state.user){state.user.profileMissing=true;state.user.profileError=message}
    showFormError("authError",message);setFbStatus(message,"err");
    btn.textContent="Save profile";
  }finally{
    state.authBusy=false;
    if(btn&&document.body.contains(btn))btn.disabled=false;
  }
  return false;
}
async function retrySaveProfile(btn){
  if(!state.user)return;
  if(btn){btn.disabled=true;btn.textContent="Step 2/3: Saving profile to Firestore\u2026"}
  try{await withTimeout(ensureFirebase(),"sdk");await saveProfileToFirebase(state.user);
    applyUser(state.user);toast("Profile saved to Firebase");renderProfile()}
  catch(err){state.user.profileMissing=true;state.user.profileError=fbErrorMessage(err,(err&&err.step)||"firestore");
    setFbStatus(state.user.profileError,"err");renderCompleteProfile()}
  finally{if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent="Save profile again"}}
}
function openProfile(){navigate(state.user?"#/profile":"#/login")}
function openMyAds(){
  if(state.user&&!accountIncomplete(state.user)&&!state.user.profileMissing){navigate("#/my-ads");return}
  state.pendingAction={type:"my-ads"};
  state.authMode="login";state.authView="welcome";
  navigate("#/login");
  toast("Log in to see your ads");
}
/* Profile page ke upar back button + "Your Profile" wali row jagah
   gherti thi, professional nahi lagti thi (Ahmed 2026-12-20): profile
   par poori head row chhupa do, hero card seedha upar aaye. Login /
   create / OTP / complete-profile par row wapas aa jati hai. Wapas
   jaana bottom menu (Home) aur phone back se hota hai. */
function setLoginHeadVisible(v){var h=$("loginSheetHead");if(h)h.classList.toggle("hidden-head",!v)}
function showAuthLoading(title,nav){
  $("loginTitle").textContent=title;setLoginHeadVisible(true);
  $("loginBody").innerHTML='<div class="empty" style="border:0;box-shadow:none"><b>Checking your account…</b>One second, confirming your login.</div>';
  showScreen("ovLogin");setActiveNav(nav||"");
}
function showProfileScreen(){
  /* Ahmed 2026-12-20: sign out / guest halat mein darmiyani
     "Your Profile / Continue with Google / Create new account"
     wala page NAHI aayega. Profile button seedha account banane /
     login wala page kholega, Google button upar hi hoga. */
  if(pendingSignup()||accountIncomplete(state.user)){
    renderLogin();showScreen("ovLogin");setActiveNav("profile");return;
  }
  if(!state.user&&!state.authResolved){showAuthLoading("Log in","profile");return}
  if(state.user){if(state.user.profileMissing)renderCompleteProfile();else renderProfile();return}
  state.authMode="login";state.authView="welcome";state.shopSignupContext=false;state.loginType="personal";
  document.title="Log in — Trust Sell";
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
function favouritesHTML(noTitle){
  var favAds=ADS.filter(function(a){return state.favs[a.id]});
  if(!favAds.length)return (noTitle?"":'<h3 class="pf-group-title" id="pfFavs">My Favourites (0)</h3>')
    +'<div class="pf-empty"><b>No favourites yet</b><span> Tap the heart on any ad to save it here — price-drop alert turns on automatically.</span></div>';
  return (noTitle?"":'<h3 class="pf-group-title" id="pfFavs">My Favourites ('+favAds.length+')</h3>')
   +'<small class="pf-note" style="display:block;margin:-4px 2px 10px">Price-drop alert is on for these ads — if the seller lowers the price, you will be notified here.</small>'
   +'<div class="pf-ads">'+favAds.map(function(a){
      return '<div class="pf-ad">'+((a.thumb||a.img)?'<img loading="lazy" decoding="async" src="'+esc(a.thumb||a.img)+'" alt="" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\''+(CAT_PHOTO[a.cat]||"img/other.svg")+'\'}">':"")
       +'<div class="pf-ad-main"><b>'+esc(a.title)+(a.sold?' <span class="sold-mini">SOLD</span>':"")+'</b>'
       +'<div class="pf-ad-price">'+rs(a.price)+'</div>'
       +'<small>'+esc(locLabel(a))
       +(state.priceDropMarks[a.id]?' · <b style="color:var(--good)">\u2193 Price dropped</b>':"")+'</small></div>'
       +'<div class="pf-ad-acts"><button class="btn ghost-violet" onclick="openAd('+jsArg(a.id)+')">View ad</button></div></div>';
    }).join("")+'</div>';
}
/* ================= profile page (premium clean, 2026-12-18) ================= */
function pfIcon(name){
  var p={
    ads:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    chat:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/>',
    heart:'<path d="M12 20.5S3.5 15 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3C20.5 15 12 20.5 12 20.5Z"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    bell:'<path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
    download:'<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 19h16"/>',
    shield:'<path d="M12 3 5 5.5V11c0 4.6 3 8 7 9.5C16 19 19 15.6 19 11V5.5L12 3Z"/><path d="m9 11.5 2.2 2.2L15.5 9.5"/>',
    truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    admin:'<path d="M4 19V9M10 19V5M16 19v-8M21 19H3"/>',
    edit:'<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4L16.5 4.5Z"/>',
    logout:'<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    pin:'<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
    camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
    star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/>'
  }[name]||"";
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}
function pfRow(icon,title,sub,onclick,badge,danger){
  return '<button type="button" class="pf-row'+(danger?" danger":"")+'" onclick="'+onclick+'">'
    +'<span class="pf-row-ic">'+pfIcon(icon)+'</span>'
    +'<span class="pf-row-main"><b>'+esc(title)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':"")+'</span>'
    +(badge?'<span class="pf-badge">'+esc(badge)+'</span>':"")
    +'<span class="pf-chev" aria-hidden="true">›</span></button>';
}
function pfScrollTo(id){
  var el=$(id);if(!el)return;
  var y=el.getBoundingClientRect().top+(window.scrollY||0)-76;
  try{window.scrollTo({top:Math.max(0,y),behavior:"smooth"})}catch(e){window.scrollTo(0,Math.max(0,y))}
}
function profileNotifTap(btn){
  if(notifSupported()&&Notification.permission==="granted"){testNotification();return}
  enableNotifications(btn);
}
function captureProfileDraft(){
  if(!$("pfName"))return;
  state.profileDraft={name:$("pfName").value,mobile:$("pfMobile")?$("pfMobile").value:"",
    city:$("pfCity")?$("pfCity").value:"",addr:$("pfAddr")?$("pfAddr").value:"",
    timing:$("pfTiming")?$("pfTiming").value:""};
}
function openEditProfileMobile(){
  if(!state.profileEditOpen)toggleProfileEdit();
  setTimeout(function(){var el=$("pfMobile");if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.focus()}},120);
}
function toggleProfileEdit(close){
  state.profileEditOpen=close?false:!state.profileEditOpen;
  if(close)state.profileDraft=null;
  var box=$("profileEditBox");
  if(box){box.classList.toggle("hidden",!state.profileEditOpen);
    if(state.profileEditOpen){showFormError("pfEditError","");
      setTimeout(function(){pfScrollTo("profileEditBox")},30)}}
  else renderProfile();
}
async function saveProfileEdit(){
  var u=state.user;if(!u||state.profileBusy)return;
  var block=myAccountBlock();
  if(block&&block.status!=="suspended"){toast(accountBlockText(block,"change your profile"));return}
  captureProfileDraft();
  var d=state.profileDraft||{};
  var name=String(d.name||"").trim(),mobile=normalizeMobile(String(d.mobile||"").trim()),
      city=d.city||u.city,addr=String(d.addr||"").trim(),timing=String(d.timing||"").trim();
  function fail(msg,focusId){showFormError("pfEditError",msg);
    var el=focusId&&$(focusId);if(el)el.focus()}
  if(name.length<2){fail(u.type==="shop"?"Write your shop name (at least 2 characters).":"Write your full name (at least 2 characters).","pfName");return}
  if(mobile&&!/^[0-9+\- ]{7,15}$/.test(mobile)){fail("Write a correct mobile number, or leave it empty.","pfMobile");return}
  if(u.type==="shop"&&addr.length<3){fail("Write your shop address (shop no, market, area).","pfAddr");return}
  if(u.type==="shop"&&timing.length<3){fail("Write your shop timing, e.g. 11 AM – 10 PM.","pfTiming");return}
  var old={name:u.name,mobile:u.mobile||"",city:u.city,addr:u.addr||"",timing:u.timing||""};
  var nameChanged=name!==old.name;
  state.profileBusy=true;
  var btn=$("pfSaveBtn");if(btn){btn.disabled=true;btn.textContent="Saving…"}
  u.name=name;u.mobile=mobile;u.city=city;u.addr=u.type==="shop"?addr:(u.addr||"");
  u.timing=u.type==="shop"?timing:(u.timing||"");
  if(state.sellerProfiles[u.uid])state.sellerProfiles[u.uid].name=name;
  renderHeaderAvatar();renderAds();renderShops();
  try{
    await withTimeout(ensureFirebase(),"sdk");
    /* profiles/{uid} merge write; shop ho to shops/{uid} bhi wahi rasta.
       Rules owner-write allow karte hain; whitelist ho to error yahin
       saaf dikhega, purani values wapas aa jayengi. */
    await saveProfileToFirebase(u);
    var doc=await withTimeout(fbDb.collection("profiles").doc(u.uid).get(),"firestore");
    var saved=doc.exists?(doc.data()||{}):{};
    if(saved.name!==name||(saved.mobile||"")!==mobile||saved.city!==city
       ||(u.type==="shop"&&((saved.addr||"")!==addr||(saved.timing||"")!==timing))){
      var ve=new Error("Profile save could not be confirmed");ve.code="trustsell/profile-verify";throw ve}
    state.profileBusy=false;state.profileEditOpen=false;state.profileDraft=null;
    state.photoSyncKey="";syncMyPhotoToAds();
    if(nameChanged){try{var myC=myChats();if(myC.length){
      var batch=fbDb.batch();
      myC.forEach(function(c){var names=c.participantNames||{};names[u.uid]=name;
        batch.set(fbDb.collection("chats").doc(c.id),{participantNames:names},{merge:true})});
      await batch.commit()}}catch(ignore){}}
    toast("Profile saved ✓");
    renderProfile();
  }catch(err){
    state.profileBusy=false;
    u.name=old.name;u.mobile=old.mobile;u.city=old.city;u.addr=old.addr;u.timing=old.timing;
    if(state.sellerProfiles[u.uid])state.sellerProfiles[u.uid].name=old.name;
    renderHeaderAvatar();renderAds();renderShops();
    var message=fbErrorMessage(err,"firestore");
    if(err&&err.code==="trustsell/profile-verify")
      message="The profile could not be confirmed as saved. Check your internet and try again.";
    setFbStatus(message,"err");
    state.profileEditOpen=true;
    renderProfile();
    showFormError("pfEditError","Profile was not saved: "+message);
    toast("Profile was not saved — the reason is shown in Edit Profile");
  }
}

/* My Ads / Favourites alag page par (Ahmed 2026-12-20): profile page
   lamba ho gaya tha, Log out ke liye bohat neeche jana padta tha.
   Profile par sirf menu rows hain, click par ye pages khulte hain. */
function myAdsListHTML(snap){
  var myAds=snap.myAds;
  if(!myAds.length)return snap.loading
    ?'<div class="pf-empty"><b>Loading your ads…</b><span> One second — your ads are on the way.</span></div>'
    :'<div class="pf-empty"><b>No ads yet</b><span> Your first ad posts with a live photo.</span>'
     +'<button class="btn primary" onclick="openSell()">Post an ad</button></div>';
  return '<div class="pf-ads">'+myAds.map(function(a){
       maybeBackfillThumb(a);
       return '<div class="pf-ad">'+((a.thumb||a.img)?'<img loading="lazy" decoding="async" src="'+esc(a.thumb||a.img)+'" alt="" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\''+(CAT_PHOTO[a.cat]||"img/other.svg")+'\'}">':"")
        +'<div class="pf-ad-main"><b>'+esc(a.title)+'</b>'
        +'<div class="pf-ad-price">'+rs(a.price)+(a.sold?' <span class="sold-mini">SOLD</span>':' <span class="pf-live-dot">● Live</span>')+'</div>'
        +'<small>'+esc(locLabel(a))+' · '+esc(a.cond)+'</small>'
        +'<small class="pf-ad-stats">'+esc(adStatsText(a))
        +(isPromoActive(a)?' · ★ Featured until '+esc(promoUntilText(a))+' ('+promoDaysLeft(a)+(promoDaysLeft(a)===1?' day':' days')+' left)':"")
        +'</small>'
        +(adEditedLabel(a)?'<small class="edited-mini">'+esc(adEditedLabel(a))+'</small>':"")+'</div>'
        +'<div class="pf-ad-acts">'
        +'<button class="btn ghost-violet" onclick="openAd('+jsArg(a.id)+')">View</button>'
        +'<button class="btn primary" onclick="downloadAdPoster('+jsArg(a.id)+',this)">Run your own ad — poster</button>'
        +'<button class="btn ghost-violet" onclick="copyAdLink('+jsArg(a.id)+')">Copy my link</button>'
        +'<button class="btn ghost-violet" onclick="askAdEdit('+jsArg(a.id)+')">Edit ad</button>'
        +'<button class="btn ghost-violet" onclick="askPriceEdit('+jsArg(a.id)+')">Change price</button>'
        +'<button class="btn ghost-violet" onclick="askDealEdit('+jsArg(a.id)+')">Deal options</button>'
        +'<button class="btn ghost-violet" onclick="toggleSold('+jsArg(a.id)+',this)">'+(a.sold?"Mark Available":"Mark Sold")+'</button>'
        +(!a.sold?'<button class="btn primary" onclick="askPromoteAd('+jsArg(a.id)+')">'
          +'Promote — coming soon</button>':"")
        +'<button class="btn danger" onclick="askDeleteAd('+jsArg(a.id)+')">Delete</button>'
        +'</div></div>'}).join("")+'</div>';
}
function showMyAdsScreen(){
  var u=state.user;
  if(!u||accountIncomplete(u)||u.profileMissing){openMyAds();return}
  var snap=profileSnapshotData(u);
  $("loginTitle").textContent="My Ads ("+snap.adsCount+")";setLoginHeadVisible(true);
  $("loginBody").innerHTML=statusBannerHTML()+myAdsListHTML(snap);
  showScreen("ovLogin");setActiveNav("my-ads");
}
function showFavouritesScreen(){
  var u=state.user;
  if(!u||accountIncomplete(u)||u.profileMissing){showProfileScreen();return}
  var favCount=ADS.filter(function(a){return state.favs[a.id]}).length;
  $("loginTitle").textContent="My Favourites ("+favCount+")";setLoginHeadVisible(true);
  $("loginBody").innerHTML=statusBannerHTML()+favouritesHTML(true);
  showScreen("ovLogin");setActiveNav("profile");
}
/* ================= Trust Sell Subscription (Ahmed 2026-12-22) =================
   Tayyari mukammal, asal payment baad mein: company registration ke
   baad Easypaisa/JazzCash/card ka code inhi buttonon ke peeche lagega.
   Abhi koi jhoota payment nahi — button saaf kehta hai payment jald
   aa raha hai, pehla mahina free hai.
   Paisa wala asool: subscription ka paisa Trust Sell company ko jayega;
   buyer/seller ki deal ka paisa kabhi Trust Sell ke paas nahi aata.
   Promo codes settings/subscriptionCodes mein sirf HASH ki surat hain
   (settings sab parh sakte hain, asal code kabhi database mein nahi).
   User ke profile par sirf tareekhen/source save hota hai;
   subscriptionActive/tick admin ya server hi de sakta hai (Rules). */
var SUB_FREE_DAYS=30;
/* Payment integration tayyar (Ahmed 2026-12-25): company registration
   aur Easypaisa/JazzCash/bank merchant account milte hi yahan
   enabled:true, merchantId aur apne server ka endpoint lagega.
   SECRET KEY KABHI BROWSER CODE MEIN NAHI — wo sirf server par
   rahegi, website server ko bolegi, server provider se payment
   confirm karke subscription/tick on karega. Abhi sab band hai,
   koi jhoota payment nahi, koi personal number nahi. */
var PAYMENT_CONFIG={
  enabled:false,
  serverEndpoint:"",
  methods:{
    Easypaisa:{enabled:false,merchantId:""},
    JazzCash:{enabled:false,merchantId:""},
    Card:{enabled:false,merchantId:""}
  }
};
function paymentReady(method){
  var m=PAYMENT_CONFIG.methods[method];
  return !!(PAYMENT_CONFIG.enabled&&PAYMENT_CONFIG.serverEndpoint&&m&&m.enabled&&m.merchantId);
}
function subscriptionInfo(u){
  u=u||{};
  var start=Number(u.subscriptionStartMs)||0,end=Number(u.subscriptionEndMs)||0;
  var now=Date.now();
  var source=u.subscriptionSource||"";
  /* Promo pehle lag jaye to free month band nahi hona chahiye.
     Purane free-month user: source hi nishani hai. */
  var freeUsed=Number(u.freeMonthUsedMs)||0;
  var freeAvailable=!freeUsed&&source!=="free-first-month"
    &&!(start&&!u.promoCodeId&&source!=="promo"&&source!=="payment");
  return{start:start,end:end,active:end>now,
    daysLeft:end>now?Math.max(1,Math.ceil((end-now)/86400000)):0,
    source:source,promoMember:u.promoMember||"",freeAvailable:freeAvailable};
}
function subscriptionRowSub(u){
  var info=subscriptionInfo(u);
  if(info.active)return "Active — "+info.daysLeft+(info.daysLeft===1?" day":" days")+" left";
  if(info.start)return "Ended — renew to keep your shop benefits";
  return "First month free · then Rs 200–250/month for shops";
}
function subDate(ms){
  if(!ms)return "—";
  return new Date(ms).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
}
function subSourceLabel(info){
  if(info.source==="free-first-month")return "Free first month";
  if(info.source==="promo")return "Promo code"+(info.promoMember?" · "+info.promoMember:"");
  if(info.source==="payment")return "Paid subscription";
  return "Subscription";
}
function showSubscriptionScreen(){
  var u=state.user;
  if(!u||accountIncomplete(u)||u.profileMissing){showProfileScreen();return}
  var info=subscriptionInfo(u);
  $("loginTitle").textContent="Trust Sell Subscription";setLoginHeadVisible(true);
  var statusCard;
  if(info.start||info.end){
    statusCard='<div class="sub-status'+(info.active?" on":"")+'">'
      +'<span class="sub-status-tag">'+(info.active?"ACTIVE":"ENDED")+'</span>'
      +'<h3>'+esc(subSourceLabel(info))+'</h3>'
      +'<div class="sub-dates">'
      +'<div><small>Started</small><b> '+esc(subDate(info.start))+'</b></div>'
      +'<div><small>'+(info.active?"Ends":"Ended")+'</small><b> '+esc(subDate(info.end))+'</b></div>'
      +'<div><small>Days left</small><b> '+(info.active?info.daysLeft:"0")+'</b></div>'
      +'</div>'
      +(info.active
        ?'<p>Your shop benefits stay on until '+esc(subDate(info.end))+'. We will remind you before it ends.</p>'
        :'<p>Your subscription has ended. Renew below to turn your shop benefits back on.</p>')
      +(info.freeAvailable
        ?'<p><b>Your free first month is still available. </b>Start it now and 30 free days will be added.</p>'
         +'<button type="button" class="btn primary sub-wide" id="subFreeBtn" onclick="startFreeMonth(this)">Start my free month</button>'
        :"")
      +'</div>';
  }else{
    statusCard='<div class="sub-status">'
      +'<span class="sub-status-tag free">First month free</span>'
      +'<h3>Start free — no payment needed</h3>'
      +'<p>Every shop gets the first month free. Start today, see the benefit first, and pay only from the next month.</p>'
      +'<button type="button" class="btn primary sub-wide" id="subFreeBtn" onclick="startFreeMonth(this)">Start my free month</button>'
      +'</div>';
  }
  $("loginBody").innerHTML=statusBannerHTML()
   +'<div class="sub-wrap">'
   +'<div class="sub-hero"><span class="sub-hero-tag">FOR SHOPS</span>'
   +'<h3>Trust Sell Subscription</h3>'
   +'<div class="sub-price"><b>Rs 200–250</b><span>/ month</span></div>'
   +'<p class="sub-free-note">First month free for every shop.</p>'
   +'<ul class="sub-benefits">'
   +'<li><b>Verified tick </b>for subscribing shops, activated by Trust Sell after checking</li>'
   +'<li><b>Shop page </b>with location, timing and all your ads in one place</li>'
   +'<li><b>More buyers</b> — subscribing shops get priority rotation in their category</li>'
   +'<li><b>Trust first</b> — buyers choose checked, subscribing shops first</li>'
   +'</ul></div>'
   +'<div class="sub-side">'
   +statusCard
   +'<div class="sub-box"><h3>Have a promo code?</h3>'
   +'<p>If a Trust Sell team member gave you a code, enter it here to get your free subscription time.</p>'
   +'<div class="sub-promo-row"><input class="inp" id="subPromoInput" maxlength="24" autocomplete="off" '
   +'placeholder="Enter promo code" aria-label="Promo code" '
   +'onkeydown="if(event.key===\'Enter\'){event.preventDefault();applyPromoCode()}">'
   +'<button type="button" class="btn primary" id="subPromoBtn" onclick="applyPromoCode()">Apply code</button></div>'
   +'<div class="form-error" id="subPromoError" role="alert"></div>'
   +'<p class="sub-ok" id="subPromoOk" hidden></p></div>'
   +'<div class="sub-box"><h3>Pay for subscription</h3>'
   +'<p>Choose how you want to pay when your free month ends.</p>'
   +'<div class="sub-pay-grid">'
   +'<button type="button" class="sub-pay" onclick="subscriptionPaySoon(\'Easypaisa\')"><b>Easypaisa</b><small> Mobile account</small></button>'
   +'<button type="button" class="sub-pay" onclick="subscriptionPaySoon(\'JazzCash\')"><b>JazzCash</b><small> Mobile account</small></button>'
   +'<button type="button" class="sub-pay" onclick="subscriptionPaySoon(\'Card\')"><b>Debit / Credit Card</b><small> Bank card</small></button>'
   +'</div>'
   +'<p class="sub-pay-note" id="subPayNote" hidden></p>'
   +'<small class="sub-note">Subscription payment goes to the Trust Sell company only. '
   +'Money for buying and selling items always stays between buyer and seller — Trust Sell never takes or holds deal money. '
   +'Never pay any person or number outside this page claiming to collect subscription money.</small>'
   +'</div>'
   +'</div></div>';
  showScreen("ovLogin");setActiveNav("profile");
}
function subscriptionPaySoon(method){
  if(paymentReady(method)){
    /* Merchant account lagne ke baad asal flow yahan server se
       shuru hoga: server order banayega, user apne account se
       approve karega, server confirm karke subscription on karega. */
    toast("Opening secure payment…");
    return;
  }
  var note=$("subPayNote");
  var msg=method+" payment is coming soon. Your first month is free — no payment is needed right now. "
    +"When online payment starts, you will approve it safely from your own "+(method==="Card"?"bank card":method+" account")+" here.";
  if(note){note.textContent=msg;note.hidden=false}
  toast("Payment coming soon — first month is free");
}
async function saveSubscriptionFields(fields){
  var u=state.user;if(!u)throw new Error("Please log in first");
  await withTimeout(ensureFirebase(),"sdk");
  await withTimeout(fbDb.collection("profiles").doc(u.uid).set(fields,{merge:true}),"firestore");
  Object.keys(fields).forEach(function(k){u[k]=fields[k]});
  cacheUserProfile(u);
}
var subFreeBusy=false;
async function startFreeMonth(btn){
  var u=state.user;if(!u||subFreeBusy)return;
  var info=subscriptionInfo(u);
  if(!info.freeAvailable){toast("Your free month has already been used on this account");showSubscriptionScreen();return}
  subFreeBusy=true;
  if(btn){btn.disabled=true;btn.textContent="Starting…"}
  var now=Date.now();
  try{
    /* Promo/payment pehle se chalu ho to free din us ke aage judte hain,
       muddat kabhi peeche nahi jati. */
    var base=info.active?info.end:now;
    await saveSubscriptionFields({subscriptionPlan:"shop",
      subscriptionSource:info.active?(info.source||"free-first-month"):"free-first-month",
      subscriptionStartMs:info.active?(info.start||now):now,
      subscriptionEndMs:base+SUB_FREE_DAYS*86400000,freeMonthUsedMs:now});
    toast("Your free month has started ✓");
    showSubscriptionScreen();
  }catch(err){
    if(btn){btn.disabled=false;btn.textContent="Start my free month"}
    toast("Could not start — check your internet and try again");
  }
  subFreeBusy=false;
}
function normalizePromoCode(v){return String(v||"").trim().toUpperCase().replace(/\s+/g,"")}
async function promoCodeHash(code){
  var text="trustsell-promo|"+normalizePromoCode(code);
  if(window.crypto&&crypto.subtle&&crypto.subtle.digest){
    var buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
    return Array.prototype.map.call(new Uint8Array(buf),function(b){
      return ("0"+b.toString(16)).slice(-2)}).join("");
  }
  throw new Error("hash-unavailable");
}
function sanitizeSubCodes(d){
  var list=(d&&Array.isArray(d.codes))?d.codes:[];
  var out=[];
  for(var i=0;i<5;i++){
    var c=list[i]||{};
    out.push({id:"code"+(i+1),member:String(c.member||"").slice(0,40),
      codeHash:String(c.codeHash||""),days:Math.min(365,Math.max(1,Number(c.days)||30)),
      validUntil:String(c.validUntil||""),active:c.active===true});
  }
  return out;
}
async function fetchSubCodes(){
  await withTimeout(ensureFirebase(),"sdk");
  var doc=await withTimeout(fbDb.collection("settings").doc("subscriptionCodes").get(),"firestore");
  return sanitizeSubCodes(doc.exists?(doc.data()||{}):{});
}
var subPromoBusy=false;
async function applyPromoCode(){
  var u=state.user;if(!u||subPromoBusy)return;
  var input=$("subPromoInput"),btn=$("subPromoBtn"),errBox=$("subPromoError"),okBox=$("subPromoOk");
  function fail(msg){if(errBox){errBox.textContent=msg;errBox.classList.add("on")}
    if(okBox)okBox.hidden=true;if(input)input.focus()}
  var code=normalizePromoCode(input?input.value:"");
  if(code.length<4){fail("Please enter the promo code you were given.");return}
  if(u.promoCodeId){fail("A promo code has already been used on this account. One promo code per account.");return}
  subPromoBusy=true;
  if(btn){btn.disabled=true;btn.textContent="Checking…"}
  if(errBox){errBox.textContent="";errBox.classList.remove("on")}
  try{
    var codes=await fetchSubCodes();
    var hash=await promoCodeHash(code);
    var match=null;
    codes.forEach(function(c){if(c.active&&c.codeHash&&c.codeHash===hash)match=c});
    if(!match){fail("This promo code is not correct or is no longer active. Please check the code and try again.");
      subPromoBusy=false;
      if(btn){btn.disabled=false;btn.textContent="Apply code"}return}
    if(match.validUntil){
      var until=new Date(match.validUntil+"T23:59:59").getTime();
      if(isFinite(until)&&Date.now()>until){
        fail("This promo code has expired. Please ask the Trust Sell team for a new code.");
        subPromoBusy=false;
        if(btn){btn.disabled=false;btn.textContent="Apply code"}return}
    }
    var now=Date.now(),info=subscriptionInfo(u);
    var start=info.start||now;
    var base=info.active?info.end:now;
    await saveSubscriptionFields({subscriptionPlan:"shop",subscriptionSource:"promo",
      subscriptionStartMs:start,subscriptionEndMs:base+match.days*86400000,
      promoCodeId:match.id,promoMember:match.member||""});
    toast("Promo code applied ✓ "+match.days+" free days added");
    showSubscriptionScreen();
    var ok=$("subPromoOk");
    if(ok){ok.textContent="Promo code applied — "+match.days+" free days added to your subscription.";ok.hidden=false}
    subPromoBusy=false;
  }catch(err){
    subPromoBusy=false;
    if(btn){btn.disabled=false;btn.textContent="Apply code"}
    fail("The code could not be checked right now. Check your internet and try again.");
  }
}

/* ---------- admin: 5 promo codes (Ahmed khud set/badle) ---------- */
var subCodeState=null,subCodeDraft=null,subCodeLoaded=false,subCodeError="",subCodeCounts={},subCodeBusy=false;
async function loadAdminPromoCodes(){
  if(!isAdmin()||subCodeBusy)return;
  subCodeBusy=true;
  try{
    subCodeState=await fetchSubCodes();subCodeLoaded=true;subCodeError="";
    /* Kis code se kitne user: profiles se ginti (sirf admin parh sakta hai) */
    var counts={};
    await Promise.all(subCodeState.map(async function(c){
      try{
        var q=fbDb.collection("profiles").where("promoCodeId","==",c.id);
        if(q.count){var snap=await q.count().get();counts[c.id]=Number((snap.data()||{}).count)||0}
        else{var s2=await q.limit(1000).get();counts[c.id]=s2.size}
      }catch(e){counts[c.id]=null}
    }));
    subCodeCounts=counts;
  }catch(err){
    subCodeLoaded=true;
    subCodeError="Promo codes could not be loaded. Check internet, then reopen this tab.";
    if(!subCodeState)subCodeState=sanitizeSubCodes({});
  }
  subCodeBusy=false;
  if(currentRoute().name==="admin"&&adminFilter==="codes")renderAdminContent();
}
function captureSubCodeDraft(){
  if(!$("subCodeMember0"))return;
  var draft=[];
  for(var i=0;i<5;i++){
    var base=(subCodeDraft&&subCodeDraft[i])||(subCodeState&&subCodeState[i])||{};
    draft.push({id:"code"+(i+1),
      member:$("subCodeMember"+i)?$("subCodeMember"+i).value:"",
      newCode:$("subCodeNew"+i)?$("subCodeNew"+i).value:"",
      codeHash:base.codeHash||"",
      days:$("subCodeDays"+i)?$("subCodeDays"+i).value:30,
      validUntil:$("subCodeUntil"+i)?$("subCodeUntil"+i).value:"",
      active:$("subCodeActive"+i)?$("subCodeActive"+i).checked:false});
  }
  subCodeDraft=draft;
}
function adminSubCodesHTML(){
  var codes=subCodeDraft||subCodeState||sanitizeSubCodes({});
  var html='<div class="admin-sec"><h3>Promo Codes (5)</h3>'
    +'<p class="admin-sub">Har member ko apna code do. User subscription page par code lagaye to usay free din milte hain. '
    +'Code yahan likho aur Save karo — code database mein chhupa (hash) save hota hai, koi parh nahi sakta. '
    +'Code badalna ho to naya code likh kar Save kar do, purana foran band ho jayega. '
    +'Khali chhodo to purana code waisa hi rahega.</p>';
  if(subCodeError)html+='<p class="admin-err-small">'+esc(subCodeError)+'</p>';
  if(!subCodeLoaded)html+='<p class="admin-sub">Loading promo codes…</p>';
  html+='<div class="sub-code-grid">';
  codes.forEach(function(c,i){
    var used=subCodeCounts[c.id];
    html+='<div class="sub-code-card"><div class="sub-code-head"><b>Code '+(i+1)+'</b>'
      +'<span class="sub-code-used">'+(used===null||used===undefined?"—":used)
      +(used===1?" user":" users")+'</span></div>'
      +'<label class="promo-field"><span>Member name</span>'
      +'<input id="subCodeMember'+i+'" maxlength="40" placeholder="e.g. Ahmed" value="'+esc(c.member||"")+'" oninput="captureSubCodeDraft()"></label>'
      +'<label class="promo-field"><span>'+(c.codeHash?"New code (blank = keep old)":"Promo code")+'</span>'
      +'<input id="subCodeNew'+i+'" maxlength="24" autocomplete="off" placeholder="'
      +(c.codeHash?"•••••• saved — write new to change":"e.g. AHMED100")+'" value="'
      +esc(c.newCode||"")+'" oninput="captureSubCodeDraft()"></label>'
      +'<div class="sub-code-row">'
      +'<label class="promo-field"><span>Free days</span>'
      +'<input id="subCodeDays'+i+'" type="number" min="1" max="365" inputmode="numeric" value="'
      +esc(c.days||30)+'" oninput="captureSubCodeDraft()"></label>'
      +'<label class="promo-field"><span>Valid until (optional)</span>'
      +'<input id="subCodeUntil'+i+'" type="date" value="'+esc(c.validUntil||"")+'" onchange="captureSubCodeDraft()"></label>'
      +'</div>'
      +'<label class="promo-check"><input id="subCodeActive'+i+'" type="checkbox"'
      +(c.active?" checked":"")+' onchange="captureSubCodeDraft()"> Code is active</label>'
      +'</div>';
  });
  html+='</div><div class="promo-acts">'
    +'<button class="btn primary" id="subCodeSaveBtn" onclick="saveAdminPromoCodes()">Save promo codes</button></div>'
    +'<p class="admin-sub" style="margin-top:10px">Users wali ginti asal database se aati hai — kis member ke code se kitne log aaye, yahin dikhega.</p>'
    +'</div>';
  return html;
}
var subCodeSaving=false;
async function saveAdminPromoCodes(){
  if(!isAdmin()||subCodeSaving)return;
  captureSubCodeDraft();
  var draft=subCodeDraft||[];
  var btn=$("subCodeSaveBtn");
  var seen={};
  for(var i=0;i<draft.length;i++){
    var c=draft[i],nc=normalizePromoCode(c.newCode);
    if(nc&&nc.length<4){toast("Code "+(i+1)+": code kam se kam 4 harf ka rakho");return}
    if(nc){if(seen[nc]){toast("Do code ek jaise nahi ho sakte — Code "+(i+1)+" badlo");return}seen[nc]=1}
    if(c.active&&!nc&&!c.codeHash){toast("Code "+(i+1)+": pehle code likho, phir active karo");return}
    var days=Number(c.days);
    if(!isFinite(days)||days<1||days>365){toast("Code "+(i+1)+": free din 1 se 365 ke beech rakho");return}
  }
  subCodeSaving=true;
  if(btn){btn.disabled=true;btn.textContent="Saving…"}
  try{
    var codes=[];
    for(var j=0;j<draft.length;j++){
      var d=draft[j],code=normalizePromoCode(d.newCode);
      codes.push({id:d.id,member:String(d.member||"").trim().slice(0,40),
        codeHash:code?await promoCodeHash(code):(d.codeHash||""),
        days:Math.round(Number(d.days)||30),validUntil:d.validUntil||"",
        active:d.active===true});
    }
    /* Naya code kisi purane (na badle hue) code jaisa bhi nahi ho sakta,
       warna user ka code ghalat member ke naam lag jayega. */
    var hashSeen={};
    for(var k=0;k<codes.length;k++){
      var h=codes[k].codeHash;if(!h)continue;
      if(hashSeen[h]){toast("Do code ek jaise nahi ho sakte — Code "+(k+1)+" badlo");
        subCodeSaving=false;
        if(btn){btn.disabled=false;btn.textContent="Save promo codes"}return}
      hashSeen[h]=1;
    }
    await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbDb.collection("settings").doc("subscriptionCodes")
      .set({codes:codes,updatedMs:Date.now()}),"firestore");
    subCodeState=codes;subCodeDraft=null;subCodeLoaded=true;subCodeError="";
    subCodeSaving=false;
    toast("Promo codes saved ✓");
    renderAdminContent();loadAdminPromoCodes();
  }catch(err){
    subCodeSaving=false;
    if(btn){btn.disabled=false;btn.textContent="Save promo codes"}
    toast("Promo codes were not saved — check internet and try again");
  }
}

function renderProfile(){
  var u=state.user;if(!u){showProfileScreen();return}
  if(accountIncomplete(u)){renderLogin();showScreen("ovLogin");setActiveNav("profile");return}
  if(u.profileMissing){renderCompleteProfile();return}
  $("loginTitle").textContent="Your Profile";setLoginHeadVisible(false);
  var snap=profileSnapshotData(u);
  var myAds=snap.myAds;
  var soldCount=snap.soldCount;
  var chats=snap.chats;
  var unreadTotal=chats.reduce(function(n,c){return n+chatUnread(c)},0);
  var favCount=ADS.filter(function(a){return state.favs[a.id]}).length;
  var block=myAccountBlock();
  var shop=u.type==="shop";
  var memberSince=u.createdMs?new Date(u.createdMs).toLocaleDateString("en-GB",{month:"short",year:"numeric"}):"";
  var notifSub=!notifSupported()?"Not supported in this browser"
    :Notification.permission==="granted"?"On — tap to send a test notification"
    :Notification.permission==="denied"?"Blocked — tap for how to allow"
    :"Off — tap to turn on new message alerts";
  var draft=state.profileDraft||{};
  var dv=function(k,fallback){return draft[k]!=null?draft[k]:(fallback||"")};
  var editOpen=!!state.profileEditOpen;
  $("loginBody").innerHTML=statusBannerHTML()
   /* ---- header card ---- */
   +'<div class="pf-hero"><div class="pf-hero-top">'
   +'<button type="button" class="pf-avatar-btn" aria-label="Change '+(shop?"shop picture":"profile picture")+'" '
   +((state.photoBusy||(block&&block.status!=="suspended"))?"disabled ":"")
   +'onclick="captureProfileDraft();document.getElementById(\'profilePhotoInput\').click()">'
   +avatarHTML(u.name,u.photoURL,"width:62px;height:62px;font-size:24px")
   +'<span class="pf-cam">'+pfIcon("camera")+'</span></button>'
   +'<input type="file" id="profilePhotoInput" accept="image/*" hidden onchange="changeProfilePhoto(this)">'
   +'<div class="pf-hero-main"><h3>'+esc(u.name||"Seller")+tickHTML(u,19)+'</h3>'
   +'<div class="pf-subline">'+(shop?"Shop account":"Personal account")+' · '+esc(u.city||"Pakistan")
   +(memberSince?' · Member since '+esc(memberSince):"")+'</div>'
   +'<div class="pf-pills">'
   +(block?'<span class="pf-pill warn">Account '+esc(statusLabel(block.status))+'</span>'
          :(u.mobile?'<span class="pf-pill warn">Number not verified yet</span>'
                    :'<button type="button" class="pf-pill ghost pf-pill-btn" onclick="openEditProfileMobile()">Add mobile in Edit Profile</button>'))
   +'</div>'
   +(shop&&u.addr?'<div class="pf-shop-line">'+esc(u.addr)+(u.timing?' · '+esc(u.timing):"")+'</div>':"")
   +'</div></div>'
   +'<div class="pf-stats">'
   +'<div><b>'+snap.adsCount+'</b><small> My ads</small></div>'
   +'<div><b>'+soldCount+'</b><small> Sold</small></div>'
   +'<div><b>'+snap.chatsCount+'</b><small> Chats</small></div>'
   +'<div><b>'+favCount+'</b><small>Favourites</small></div>'
   +'</div></div>'
   +emailVerifyBannerHTML("profile")
   +'<div class="pf-actions">'
   +'<button type="button" class="btn primary" onclick="toggleProfileEdit()">'+pfIcon("edit")+' Edit Profile</button>'
   +'<button type="button" class="btn ghost-violet" onclick="openSell()">'+pfIcon("plus")+' Post an ad</button>'
   +'</div>'
   +(u.profileError?'<div class="form-error on">'+esc(u.profileError)+'</div><button class="btn ghost-violet" style="width:100%;margin-top:10px" onclick="retrySaveProfile(this)">Save profile again</button>':"")
   +(u.photoError?'<div class="form-error on">'+esc(u.photoError)+'</div>'
     +(state.pendingProfilePhotoFile?'<button class="btn primary" style="width:100%;padding:13px;margin-top:10px" onclick="retryProfilePhoto()">Save picture again</button>':""):"")
   +(state.photoBusy?'<div class="notice" style="margin-top:12px">Saving picture… one second.</div>':"")
   /* ---- edit profile ---- */
   +'<div id="profileEditBox" class="pf-edit'+(editOpen?"":" hidden")+'">'
   +'<h3>Edit Profile</h3>'
   +'<label class="f" for="pfName">'+(shop?"Shop name":"Your name")+'</label>'
   +'<input class="inp" id="pfName" maxlength="60" autocomplete="name" value="'+esc(dv("name",u.name))+'">'
   +'<label class="f" for="pfMobile">Mobile number&nbsp;<span style="color:var(--muted);font-weight:600">(optional — shown on your ad)</span></label>'
   +'<input class="inp" id="pfMobile" inputmode="tel" placeholder="03XX-XXXXXXX" autocomplete="off" value="'+esc(dv("mobile",u.mobile))+'">'
   +'<label class="f" for="pfCity">City</label>'
   +'<select class="inp" id="pfCity">'+cityOptions(dv("city",u.city))+'</select>'
   +(shop?'<label class="f" for="pfAddr">Shop address</label>'
     +'<input class="inp" id="pfAddr" placeholder="Shop no, market, area" value="'+esc(dv("addr",u.addr))+'">'
     +'<label class="f" for="pfTiming">Shop timing</label>'
     +'<input class="inp" id="pfTiming" placeholder="11 AM – 10 PM" value="'+esc(dv("timing",u.timing))+'">'
     +'<div class="pf-pin-line"><span>'+pfIcon("pin")+' Shop location</span><b> '
     +(realPin(u.pin,u.city)
        ?'<a target="_blank" rel="noopener" href="'+mapsLink(u.pin.lat,u.pin.lng)+'">Exact pin on Google Maps</a>'
        :esc(approxAreaText(u)))+'</b></div>'
     +'<div onclick="captureProfileDraft()">'+shopPinButtonHTML(u,"profile")+'</div>'
     :"")
   +'<div class="pf-edit-photo">'
   +'<button type="button" class="btn ghost-violet" '+((state.photoBusy||(block&&block.status!=="suspended"))?"disabled ":"")
   +'onclick="captureProfileDraft();document.getElementById(\'profilePhotoInput\').click()">'
   +(u.photoURL?(shop?"Change shop picture / logo":"Change profile picture")
               :(shop?"Add shop picture / logo":"Add profile picture"))+'</button>'
   +(u.photoURL?'<button type="button" class="btn" onclick="captureProfileDraft();removeProfilePhoto()">Remove picture</button>':"")
   +'</div>'
   +'<small class="pf-note">Your email is your private login ID.'+(isEmailVerified(u)?"":' Verify it below to post ads.')+'</small>'
   +(!isEmailVerified(u)?(emailOtpConfigured()
     ?'<div class="email-verify-edit"><input class="inp email-otp-input" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="4 digit code" aria-label="4 digit email code"><button type="button" class="btn primary" onclick="verifyEmailOtp(this)">Verify code</button><button type="button" class="btn ghost-violet" onclick="resendEmailVerification(this)">Resend code</button></div>'
     :'<div class="email-verify-edit"><button type="button" class="btn ghost-violet" onclick="resendEmailVerification(this)">Resend verification link</button><button type="button" class="btn" onclick="checkEmailVerification(this)">I have verified</button></div>'):"")
   +'<div class="form-error" id="pfEditError" role="alert"></div>'
   +'<div class="pf-edit-acts"><button type="button" class="btn" onclick="toggleProfileEdit(true)">Cancel</button>'
   +'<button type="button" class="btn primary" id="pfSaveBtn" onclick="saveProfileEdit()">Save changes</button></div>'
   +'</div>'
   /* ---- menu: selling ---- */
   +'<h3 class="pf-group-title">Selling</h3><div class="pf-menu">'
   +pfRow("ads","My Ads",snap.adsCount?(snap.adsCount+(snap.adsCount===1?" ad":" ads")+(soldCount?" · "+soldCount+" sold":"")):(snap.loading?"Loading your ads…":"No ads yet — post your first ad"),"navigate('#/my-ads')",snap.adsCount?String(snap.adsCount):"")
   +pfRow("chat","My Chats",snap.chatsCount?(snap.chatsCount+(snap.chatsCount===1?" chat":" chats")):"Buyer and seller messages","openChats()",unreadTotal?String(unreadTotal):"")
   +pfRow("heart","My Favourites",favCount?(favCount+" saved · price-drop alert on"):"Saved ads with price-drop alerts","navigate('#/favourites')",favCount?String(favCount):"")
   +'</div>'
   /* ---- menu: account ---- */
   +'<h3 class="pf-group-title">Account</h3><div class="pf-menu">'
   +pfRow("bell","Notifications",notifSub,"profileNotifTap(this)","")
   +pfRow("download","Install Trust Sell app","Add to home screen for a faster app feel","installTrustSellApp(this)","")
   +pfRow("star","Trust Sell Subscription",subscriptionRowSub(u),"navigate('#/subscription')",subscriptionInfo(u).freeAvailable?"FREE":"")
   +'</div>'
   +'<small class="pf-note pf-notif-note">'+esc(notifStatusText())+'</small>'
   /* ---- menu: help ---- */
   +'<h3 class="pf-group-title">Help &amp; Trust Sell</h3><div class="pf-menu">'
   +pfRow("chat","Contact / Support chat","Message Trust Sell — replies appear here","openSupport()","")
   +pfRow("shield","Safety Tips","Avoid advance-payment scams","showPage('safety')","")
   +pfRow("truck","Delivery & Payment","Rider in your city, courier to another city","showPage('delivery')","")
   +pfRow("doc","Terms of Use","","showPage('terms')","")
   +pfRow("lock","Privacy Policy","","showPage('privacy')","")
   +pfRow("user","Founder","Meet the person behind Trust Sell","showPage('founder')","")
   +'</div>'
   /* Admin Panel sirf admin account ko — aam user ko na button, na link. */
   +(isAdmin()?'<h3 class="pf-group-title">Admin</h3><div class="pf-menu pf-menu-admin">'
     +pfRow("admin","Admin Panel","Accounts, ads, chats and reports","navigate('#/ts-control-7k9x2')","")+'</div>':"")
   +'<div class="pf-menu pf-menu-logout">'
   +pfRow("logout","Log out","You can still browse as a guest","logout()","",true)
   +'</div>';
  if(["login","signup"].indexOf(currentRoute().name)>=0)replaceHash("#/profile");
  showScreen("ovLogin");setActiveNav("profile");
}

async function saveProfilePhotoFile(f){
  if(!state.user||state.photoBusy)return;
  var block=myAccountBlock();
  if(block&&block.status!=="suspended"){toast(accountBlockText(block,"change your profile"));renderProfile();return}
  state.photoBusy=true;state.pendingProfilePhotoFile=f;
  toast("Saving picture\u2026");
  if(currentRoute().name==="profile")renderProfile();
  try{
    var url=await makeProfilePhotoDataURL(f);
    /* Foran dikhao: header corner, bottom nav, profile aur ads — save se pehle hi */
    state.user.photoURL=url;state.user.photoError="";
    state.sellerProfiles[state.user.uid]={ratingSum:state.user.ratingSum||0,ratingCount:state.user.ratingCount||0,photoURL:url,name:state.user.name||"",verifiedTick:state.user.verifiedTick===true,adminGrantedTick:state.user.adminGrantedTick===true,subscriptionActive:state.user.subscriptionActive===true,subscription:state.user.subscription||"",pin:realPin(state.user.pin,state.user.city)};
    renderHeaderAvatar();renderAds();
    if(currentRoute().name==="profile")renderProfile();
    await withTimeout(ensureFirebase(),"sdk");
    await saveProfileToFirebase(state.user);
    /* Firestore se wapas parh kar confirm karo ke picture waqai save hui hai,
       taake refresh ke baad bhi wahi picture aaye. */
    var doc=await withTimeout(fbDb.collection("profiles").doc(state.user.uid).get(),"firestore");
    if(!doc.exists||(doc.data()||{}).photoURL!==url){
      var ve=new Error("Picture save could not be confirmed");ve.code="trustsell/photo-verify";throw ve}
    state.photoBusy=false;clearPendingProfilePhoto();
    state.photoSyncKey="";applyUser(state.user);renderProfile();syncMyPhotoToAds();
    toast("Picture saved \u2713 It will show in the header, profile and your ads");
  }catch(err){
    state.photoBusy=false;
    var service=(err&&err.step)||(err&&err.code==="trustsell/photo-read"?"photo":"firestore");
    state.user.photoError="Picture was not saved: "+fbErrorMessage(err,service)
      +" Tap \u201cSave picture again\u201d below, or choose another picture.";
    setFbStatus(state.user.photoError,"err");
    renderHeaderAvatar();
    if(currentRoute().name==="profile")renderProfile();
    toast("Picture was not saved \u2014 the reason is shown in your profile");
  }
}
async function changeProfilePhoto(input){
  var f=input.files&&input.files[0];input.value="";
  if(!f||!state.user)return;
  if(f.type&&f.type.indexOf("image/")!==0){toast("Please select a picture (image) only");return}
  if(f.size>15*1024*1024){toast("Please keep the picture under 15 MB");return}
  await saveProfilePhotoFile(f);
}
async function retryProfilePhoto(){
  if(state.pendingProfilePhotoFile)await saveProfilePhotoFile(state.pendingProfilePhotoFile);
  else toast("Please select a picture first");
}
async function removeProfilePhoto(){
  if(!state.user||!state.user.photoURL||state.photoBusy)return;
  var block=myAccountBlock();
  if(block&&block.status!=="suspended"){toast(accountBlockText(block,"change your profile"));return}
  var old=state.user.photoURL;
  state.user.photoURL="";state.user.photoError="";state.photoBusy=true;
  renderHeaderAvatar();renderProfile();
  try{
    await withTimeout(ensureFirebase(),"sdk");
    await saveProfileToFirebase(state.user);
    state.photoBusy=false;state.photoSyncKey="";applyUser(state.user);renderProfile();syncMyPhotoToAds();
    toast("Picture removed");
  }catch(err){
    state.photoBusy=false;state.user.photoURL=old;
    state.user.photoError="Picture was not removed: "+fbErrorMessage(err,"firestore");
    renderHeaderAvatar();renderProfile();
    toast("Picture was not removed \u2014 the reason is shown in your profile");
  }
}
async function logout(){
  clearCachedUser();
  clearGoogleIntent();
  stopAdminListeners();
  if(typeof cancelVoiceRecord==="function"){cancelVoiceRecord(true);stopVoicePlayback()}
  if(state.unsubProfile){state.unsubProfile();state.unsubProfile=null}
  if(state.unsubChats){state.unsubChats();state.unsubChats=null}
  if(state.unsubMessages){state.unsubMessages();state.unsubMessages=null}
  clearMyChats();state.pendingAction=null;clearPendingProfilePhoto();
  try{if(fbAuth)await withTimeout(fbAuth.signOut(),"auth")}catch(ignore){}
  applyUser(null);navigate("#/");
  toast("Logged out — you can browse as a guest");
}

