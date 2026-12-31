/* App state and Firebase setup. */
"use strict";
/* state */
var REAL_ADS=[],REAL_SHOPS=[],FEATURED_ADS=[],PROMO_ADS=[],EXTRA_ADS=[];  
var ADS_PAGE_SIZE=20;  
var state={cat:"all",catFromSearch:false,q:"",sort:"near",city:"Karachi",area:"",lat:CITIES.Karachi[0],lng:CITIES.Karachi[1],located:false,
  adsShown:ADS_PAGE_SIZE,adsLoaded:false,adsError:"",adsRetryCount:0,user:null,loginType:"personal",authMode:"create",authView:"welcome",loginIdType:"email",pendingAction:null,pendingProfile:null,favs:{},
  chatWith:null,chatAd:null,chatId:null,chatOtherUid:null,chats:[],chatsOwnerUid:"",chatsLoaded:false,unsubMessages:null,unsubChats:null,pendingMsgs:[],publishBusy:false,nameBusy:false,
  photoURL:"",videoURL:"",photoFile:null,photoFiles:[],videoFile:null,photoSource:"",videoSource:"",videoDuration:0,videoBusy:false,shopPin:null,fbReady:false,fbListeners:false,
  pendingProfilePhotoFile:null,pendingProfilePhotoURL:"",pendingSignup:null,authStep:"",authStepEmail:"",authOtpSent:false,photoBusy:false,unsubProfile:null,unsubPrivateProfile:null,privateLoadedUid:"",emailOtpUnavailable:false,authResolved:false,currentChat:null,sellerProfiles:{},priceAlerts:{},unsubPriceAlerts:null,chatSeen:{},chatsFirstLoad:true,favPrices:{},priceDropMarks:{},thumbBackfill:{},myAds:[],myAdsLoaded:false,myAdsOwnerUid:"",unsubMyAds:null};
state.filters={brand:"",minPrice:"",maxPrice:"",city:"",area:"",cond:"",deal:"",verified:false,livePic:false,video:false};
state.sellSpecs={};state.showFilters=false;state.filtersCollapsed=true;state.pendingOpenFilters=false;
var firebaseConfig={
  apiKey:"AIzaSyBIK4s9b31Yn_CC6ftUKco4G-LQZ9SsQBs",
  authDomain:"trustsell-78bce.firebaseapp.com",
  projectId:"trustsell-78bce",
  messagingSenderId:"55048102697",
  appId:"1:55048102697:web:334190134c2d36345e8d38",
  measurementId:"G-LS1EGC245T"
};
var fbAuth=null,fbDb=null;
/* Public Web Push key: notification permission ke liye hai, secret nahi. */
var PUSH_VAPID_KEY="BIC8e2ufoWSgBY1GAe8V3TG0e7IbPqELSqiqrDPRWswIrmqnOetK4C-qMNLSN4bTWppbyhMa41OE-H9ChdI1VtU";
/* Python server: admin, email codes and promo codes.
   Google/Facebook sign-in stays in Firebase. */
var SERVER_URL="https://trustsell-server-test-production.up.railway.app";
function serverMode(){return !!SERVER_URL}
async function serverPost(path,body){
  var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
  var timer=ctrl?setTimeout(function(){ctrl.abort()},25000):null;
  try{
    var res=await fetch(SERVER_URL.replace(/\/$/,"")+path,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify(body||{}),
      signal:ctrl?ctrl.signal:undefined});
    var text=await res.text(),out=null;
    try{out=text?JSON.parse(text):null}catch(e){out=null}
    if(!res.ok){
      if(out&&typeof out==="object")return out;
      return{ok:false,status:"server_error",
        message:"Server error ("+res.status+"). Please try again."};
    }
    return out||{ok:false,status:"bad_response",
      message:"Server sent an unreadable reply. Please try again."};
  }catch(e){
    return{ok:false,status:"network_error",
      message:"Could not reach the server. Check your connection and try again."};
  }finally{
    if(timer)clearTimeout(timer);
  }
}
var serverWarmed=false;
function warmServer(){
  /* Wake the free-tier server early so the first
     code/admin request does not wait for it. */
  if(serverWarmed||!SERVER_URL)return;serverWarmed=true;
  try{fetch(SERVER_URL.replace(/\/$/,"")+"/health").catch(function(){})}catch(e){}
}
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function jsArg(v){return esc(JSON.stringify(String(v==null?"":v)))}
function rs(n){n=Number(n)||0;
  if(n>=100000){var lac=(n/100000).toFixed(2);
    if(lac>=100)return "Rs "+(n/10000000).toFixed(2)+" Crore";
    return "Rs "+lac+(lac>=10?" Lacs":" Lac")}
  return "Rs "+n.toLocaleString("en-IN")}
/* Shops */
function trustFromRatings(sum,count){count=Number(count)||0;sum=Number(sum)||0;
  return count>0?Math.round((sum/count)/5*100):0}
function sellerTrust(ad){var pr=state.sellerProfiles[ad.sellerUid];
  if(pr)return{sum:pr.ratingSum,count:pr.ratingCount,score:trustFromRatings(pr.ratingSum,pr.ratingCount),photoURL:pr.photoURL||ad.sellerPhotoURL||"",name:pr.name||ad.seller,tick:hasVerifiedTick(pr),memberMs:pr.memberMs||0};
  if(state.user&&ad.sellerUid===state.user.uid)
    return{sum:state.user.ratingSum||0,count:state.user.ratingCount||0,score:trustFromRatings(state.user.ratingSum,state.user.ratingCount),photoURL:state.user.photoURL||ad.sellerPhotoURL||"",name:state.user.name||ad.seller,tick:hasVerifiedTick(state.user),memberMs:state.user.createdMs||0};
  return{sum:ad.ratingSum||0,count:ad.ratingCount||0,score:trustFromRatings(ad.ratingSum,ad.ratingCount),photoURL:ad.sellerPhotoURL||"",name:ad.seller,tick:ad.sellerVerifiedTick===true,memberMs:0}}
function isShopAd(ad){
  if(!ad||ad.accountType!=="shop")return false;
  var pr=state.sellerProfiles[ad.sellerUid];
  if(pr&&(pr.type==="personal"||pr.accountType==="personal"))return false;
  if(pr&&(pr.type==="shop"||pr.accountType==="shop"))return true;
  return (typeof SHOPS!=="undefined"&&SHOPS.some(function(s){return s.uid===ad.sellerUid}))}
function shopTrustScore(ad){
  if(!isShopAd(ad))return -1;
  return sellerTrust(ad).score}
/* Login */
function shopRateHTML(uid){
  if(!uid||(state.user&&state.user.uid===uid))return "";
  return '<div class="shop-rate"><span>'+(state.user?'Rate this shop':'Log in to rate this shop')+'</span>'
    +[1,2,3,4,5].map(function(n){
      return '<button type="button" class="shop-rate-star" aria-label="Rate '+n+' star'+(n>1?"s":"")+'" '
        +'onclick="rateShop('+jsArg(uid)+','+n+',this)">★</button>';
    }).join("")+'</div>';
}
async function rateShop(uid,stars,btn){
  stars=Math.max(1,Math.min(5,Math.round(Number(stars)||0)));
  if(!uid||!stars)return;
  if(!state.user){
    state.pendingAction={type:"rate-shop",sellerUid:uid,adId:(currentRoute().name==="ad"?state.shownAdId:"")};
    toast("Log in first to rate this shop");
    openLogin("personal","login");return;
  }
  if(state.user.uid===uid){toast("You cannot rate your own shop");return}
  if(guardAccount("rate shops"))return;
  if(btn){btn.disabled=true}
  try{
    await ensureFirebase();
    var ratingRef=fbDb.collection("ratings").doc(state.user.uid+"_"+uid);
    var profRef=fbDb.collection("profiles").doc(uid);
    var shopRef=fbDb.collection("shops").doc(uid);
    var result=await fbDb.runTransaction(async function(tx){
      var ratingDoc=await tx.get(ratingRef);
      if(ratingDoc.exists)return {already:true};
      var profDoc=await tx.get(profRef);
      var shopDoc=await tx.get(shopRef);
      var base=profDoc.exists?profDoc.data():(shopDoc.exists?shopDoc.data():{});
      var targetIsShop=!(profDoc.exists
          &&(base.type==="personal"||base.accountType==="personal"))
        &&(shopDoc.exists||(profDoc.exists
          &&(base.type==="shop"||base.accountType==="shop")));
      if(!targetIsShop)return {notShop:true};
      var sum=(Number(base.ratingSum)||0)+stars;
      var count=(Number(base.ratingCount)||0)+1;
      var upd={ratingSum:sum,ratingCount:count,
        trust:trustFromRatings(sum,count),
        updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
      tx.set(ratingRef,{buyerUid:state.user.uid,sellerUid:uid,stars:stars,
        createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      if(profDoc.exists)tx.update(profRef,upd);
      if(shopDoc.exists)tx.update(shopRef,upd);
      return {already:false,sum:sum,count:count};
    });
    if(result.notShop){toast("Trust Score is for shops only");return}
    if(result.already){toast("You have already rated this shop");return}
    var pr=state.sellerProfiles[uid]||{};
    pr.ratingSum=result.sum;pr.ratingCount=result.count;
    state.sellerProfiles[uid]=pr;
    SHOPS.forEach(function(sh){if(sh.uid===uid){
      sh.ratingSum=result.sum;sh.ratingCount=result.count}});
    toast("Thanks — your rating is saved");
    if(currentRoute().name==="seller")showSellerPage(uid);
    else if(state.shownAdId)showAd(state.shownAdId,true);
  }catch(err){
    toast(fbErrorMessage(err,"firestore")||"Rating could not be saved — please try again");
  }finally{if(btn&&document.body.contains(btn))btn.disabled=false}
}
/* Account */
function accountStatusOf(x){
  var st=typeof x==="string"?x:(x&&x.status)||"";
  return (st==="suspended"||st==="locked"||st==="deleted")?st:"active";
}
function statusLabel(st){
  return st==="suspended"?"Suspended":st==="locked"?"Locked":st==="deleted"?"Deleted":"Active";
}
function myAccountBlock(){
  if(!state.user||isAdmin())return null;
  var st=accountStatusOf(state.user);
  if(st==="active")return null;
  return{status:st,reason:String(state.user.statusReason||"").trim()};
}
function accountBlockText(block,action){
  if(!block)return "";
  var head=block.status==="suspended"?"Your account is suspended by the admin."
    :block.status==="locked"?"Your account is locked by the admin."
    :"This account has been deleted by the admin.";
  var tail=block.status==="deleted"
    ?" You cannot post ads or chat with this login."
    :" You cannot "+(action||"post ads or send messages")+" until the admin removes this.";
  return head+(block.reason?" Reason: "+block.reason+".":"")+tail;
}
function statusBannerHTML(){
  var block=myAccountBlock();if(!block)return "";
  return '<div class="status-banner'+(block.status==="locked"?" locked":"")+'" role="alert"><b>'
    +(block.status==="suspended"?"⛔ Account suspended":block.status==="locked"?"🔒 Account locked":"⛔ Account deleted")
    +'</b>'+esc(accountBlockText(block))+'</div>';
}
function guardAccount(action){
  var block=myAccountBlock();if(!block)return false;
  toast(accountBlockText(block,action));
  return true;
}
function sellerBlocked(uid){
  if(!uid)return false;
  if(state.user&&uid===state.user.uid)return !!myAccountBlock();
  var pr=state.sellerProfiles[uid];
  return !!(pr&&accountStatusOf(pr)!=="active");
}
function distKm(a,b,c,d){var R=6371,t=Math.PI/180,x=(c-a)*t,y=(d-b)*t;
  var h=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*t)*Math.cos(c*t)*Math.sin(y/2)*Math.sin(y/2);
  return 2*R*Math.asin(Math.sqrt(h))}
function fmtDist(km){
  if(!isFinite(km))return "";
  if(km<0.1)return "Here \u00b7 <100 m away";
  if(km<1)return Math.max(100,Math.round(km*1000/10)*10)+" m away";
  return km.toFixed(1)+" km away"}
function hasCoords(lat,lng){return lat!==null&&lat!==undefined&&lng!==null&&lng!==undefined&&lat!==""&&lng!==""&&isFinite(Number(lat))&&isFinite(Number(lng))&&(Number(lat)!==0||Number(lng)!==0)}
function mapsLink(lat,lng,label){return "https://www.google.com/maps/search/?api=1&query="+Number(lat)+","+Number(lng)}
/* Location */
function isCentreCoords(lat,lng,city){
  if(!hasCoords(lat,lng))return false;
  var keys=city&&CITIES[city]?[city]:Object.keys(CITIES);
  for(var i=0;i<keys.length;i++){var c=CITIES[keys[i]];
    if(Math.abs(Number(lat)-c[0])<0.000001&&Math.abs(Number(lng)-c[1])<0.000001)return true}
  return false}
function realPin(pin,city){
  return (pin&&hasCoords(pin.lat,pin.lng)&&!isCentreCoords(pin.lat,pin.lng,city))
    ?{lat:Number(pin.lat),lng:Number(pin.lng),accuracy:Number(pin.accuracy)||0}:null}
function ownExactLatLng(o){
  if(!o||o.locApprox===true||o.pinSet===false)return null;
  return (hasCoords(o.lat,o.lng)&&!isCentreCoords(o.lat,o.lng,o.city))
    ?{lat:Number(o.lat),lng:Number(o.lng)}:null}
/* Shops */
function shopPinForUid(uid,city){
  /* Exact pins are private. Public ads/shops/profiles only carry
     the city centre and area, so only the owner can resolve a pin. */
  if(!uid||!state.user||state.user.uid!==uid)return null;
  return realPin(state.shopPin,city)||realPin(state.user.pin,city)}
function exactLatLng(o){
  if(!o||!state.user)return null;
  var uid=o.sellerUid||o.uid||"";
  if(!uid||uid!==state.user.uid)return null;
  return shopPinForUid(uid,o.city)}
function locIsApprox(o){return !exactLatLng(o)}
function isOwnAd(ad){return !!(state.user&&ad&&ad.sellerUid&&ad.sellerUid===state.user.uid)}
function isOwnShop(s){return !!(state.user&&s&&s.uid&&s.uid===state.user.uid)}
/* Location */
function distLabelFor(o,kind){
  var ex=exactLatLng(o);
  var own=kind==="shop"?isOwnShop(o):isOwnAd(o);
  if(own){
    if(state.located&&ex&&distKm(state.lat,state.lng,ex.lat,ex.lng)<0.1)
      return kind==="shop"?"Your shop \u2014 you are here":"Your ad \u2014 you are here";
    return kind==="shop"?"Your shop":"Your ad"}
  if(!state.located)return "";
  if(!ex)return "";
  return fmtDist(distKm(state.lat,state.lng,ex.lat,ex.lng))}
function cardDistText(ad){
  if(isOwnAd(ad)||!state.located)return "";
  var ex=exactLatLng(ad);
  if(!ex)return "";
  return fmtDist(distKm(state.lat,state.lng,ex.lat,ex.lng))}
function adDist(ad){
  var ex=exactLatLng(ad);
  return distKm(state.lat,state.lng,ex?ex.lat:ad.lat,ex?ex.lng:ad.lng)}
function approxAreaText(o){
  var city=(o&&o.city)||state.city||"Karachi";
  return "Area: "+locLabel({area:o&&o.area,city:city})+" (exact location is private)"}
function areaNoteText(o){
  var city=(o&&o.city)||state.city||"Karachi";
  return "Area only: "+locLabel({area:o&&o.area,city:city})+" — exact location is shared in chat."}

/* Private seller contact: mobile, address and exact pin never go
   into public ads, profiles or shops. They are sent to the server
   (POST /seller/private-contact with the Firebase ID token) and
   kept in the owner-only private doc profiles/{uid}/private/contact
   so the owner profile still loads on any device. Public data only
   carries name, photo, city, area, shop timing and city-centre
   coordinates. */
function privateContactRef(uid){
  return fbDb.collection("profiles").doc(uid)
    .collection("private").doc("contact");
}
async function savePrivateContact(uid,data,strict){
  data=data||{};
  /* Only keys present in data are written. Callers that know a
     field is empty pass it explicitly; callers that simply do not
     know it omit it, so a saved number/pin is never wiped. */
  var payload={city:data.city||"",area:data.area||"",
    email:data.email||"",adId:data.adId||"",
    updatedAt:new Date().toISOString()};
  if(Object.prototype.hasOwnProperty.call(data,"mobile"))
    payload.mobile=data.mobile||"";
  if(Object.prototype.hasOwnProperty.call(data,"addr"))
    payload.addr=data.addr||"";
  if(Object.prototype.hasOwnProperty.call(data,"pin"))
    payload.pin=realPin(data.pin,data.city);
  var serverPromise=(async function(){
    try{
      if(!serverMode()||!fbAuth||!fbAuth.currentUser)return false;
      var token=await fbAuth.currentUser.getIdToken();
      var body={id_token:token,city:payload.city,area:payload.area,
        email:payload.email,ad_id:payload.adId};
      if(Object.prototype.hasOwnProperty.call(payload,"mobile"))
        body.mobile=payload.mobile;
      if(Object.prototype.hasOwnProperty.call(payload,"addr"))
        body.addr=payload.addr;
      if(Object.prototype.hasOwnProperty.call(payload,"pin"))
        body.pin=payload.pin;
      var out=await serverPost("/seller/private-contact",body);
      return !!(out&&out.ok);
    }catch(e){return false}
  })();
  var docPromise=(async function(){
    try{
      if(!fbDb||!uid)return false;
      var docData={city:payload.city,area:payload.area,
        email:payload.email,
        updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
      if(Object.prototype.hasOwnProperty.call(payload,"mobile"))
        docData.mobile=payload.mobile;
      if(Object.prototype.hasOwnProperty.call(payload,"addr"))
        docData.addr=payload.addr;
      if(Object.prototype.hasOwnProperty.call(payload,"pin"))
        docData.pin=payload.pin;
      await withTimeout(privateContactRef(uid).set(docData,
        {merge:true}),"firestore");
      return true;
    }catch(e){return false}
  })();
  /* Do not hold the user up for a sleeping server: the private doc
     is awaited, the server copy gets a short head start and then
     finishes in the background. */
  var serverQuick=Promise.race([serverPromise,
    new Promise(function(r){setTimeout(function(){r(null)},6000)})]);
  var results=await Promise.all([docPromise,serverQuick]);
  if(!results[0]&&results[1]!==true){
    /* Server or rules may not be live yet: keep a local pending
       copy and retry on next login instead of blocking the user.
       Migration passes strict so public copies are only stripped
       after a private copy really saved. */
    try{localStorage.setItem("ts-private-pending-"+uid,
      JSON.stringify(payload))}catch(e){}
    if(strict){
      var err=new Error("Private contact could not be saved");
      err.code="trustsell/private-contact";throw err;
    }
    return{firestore:false,server:false,pending:true};
  }
  try{localStorage.removeItem("ts-private-pending-"+uid)}catch(e){}
  return{firestore:results[0],server:results[1]};
}
async function loadPrivateContact(uid){
  if(!fbDb||!uid)return null;
  try{
    var doc=await withTimeout(privateContactRef(uid).get(),"firestore");
    return doc.exists?(doc.data()||{}):null;
  }catch(e){return null}
}
async function mergePrivateIntoProfile(profile){
  if(!profile||!profile.uid)return profile;
  var d=await loadPrivateContact(profile.uid);
  if(!d)return profile;
  if(Object.prototype.hasOwnProperty.call(d,"mobile"))
    profile.mobile=d.mobile||"";
  if(Object.prototype.hasOwnProperty.call(d,"addr"))
    profile.addr=d.addr||"";
  if(Object.prototype.hasOwnProperty.call(d,"pin"))
    profile.pin=realPin(d.pin,profile.city||d.city);
  state.privateLoadedUid=profile.uid;
  return profile;
}
var privateMigrationBusy={};
async function migrateOwnPrivateData(uid){
  /* One-time cleanup of old public data for the signed-in owner:
     sellerMobile and exact pins are removed from their own ads,
     profile and shop, after the values are saved privately. */
  if(!uid||!fbDb||privateMigrationBusy[uid])return;
  var flagKey="ts-private-migration-v1-"+uid;
  try{if(localStorage.getItem(flagKey))return}catch(e){}
  privateMigrationBusy[uid]=true;
  try{
    var existing=await loadPrivateContact(uid);
    var legacy={mobile:"",addr:"",pin:null,
      city:(state.user&&state.user.city)||state.city,
      email:(state.user&&state.user.email)||""};
    if(state.user&&state.user.uid===uid){
      legacy.mobile=state.user.mobile||"";
      legacy.addr=state.user.addr||"";
      legacy.pin=realPin(state.user.pin,legacy.city);
    }
    var profDoc=null,shopDoc=null;
    try{profDoc=await fbDb.collection("profiles").doc(uid).get()}catch(e){}
    if(profDoc&&profDoc.exists){
      var pd=profDoc.data()||{};
      if(!legacy.mobile)legacy.mobile=pd.mobile||"";
      if(!legacy.addr)legacy.addr=pd.addr||"";
      if(!legacy.pin)legacy.pin=realPin(pd.pin,pd.city||legacy.city);
      if(pd.city)legacy.city=pd.city;
    }
    try{shopDoc=await fbDb.collection("shops").doc(uid).get()}catch(e){}
    var adsSnap=await fbDb.collection("ads")
      .where("sellerUid","==",uid).get();
    var adDocs=[];
    adsSnap.forEach(function(doc){adDocs.push(doc)});
    adDocs.forEach(function(doc){
      var d=doc.data()||{};
      if(!legacy.mobile&&d.sellerMobile)legacy.mobile=d.sellerMobile;
      if(!legacy.pin&&hasCoords(d.lat,d.lng)
         &&!isCentreCoords(d.lat,d.lng,d.city||legacy.city)
         &&d.locApprox!==true&&d.pinSet!==false)
        legacy.pin={lat:Number(d.lat),lng:Number(d.lng),accuracy:0};
    });
    /* Save privately first; only then strip the public copies.
       An existing private doc is respected as-is so a number the
       owner removed is never brought back from an old ad. */
    if(existing){
      try{await savePrivateContact(uid,{
        mobile:existing.mobile||"",addr:existing.addr||"",
        pin:realPin(existing.pin,existing.city||legacy.city),
        city:existing.city||legacy.city,
        email:existing.email||legacy.email},true)}catch(e){throw e}
    }else if(legacy.mobile||legacy.addr||legacy.pin){
      await savePrivateContact(uid,legacy,true);
    }
    var del=firebase.firestore.FieldValue.delete();
    var updates=[];
    if(profDoc&&profDoc.exists){
      var pd2=profDoc.data()||{};
      if(pd2.mobile!==undefined||pd2.addr!==undefined
         ||pd2.pin!==undefined)
        updates.push([profDoc.ref,{
          mobile:del,addr:del,pin:del,pinSet:false,locApprox:true,
          updatedAt:firebase.firestore.FieldValue.serverTimestamp()}]);
    }
    if(shopDoc&&shopDoc.exists){
      var sd=shopDoc.data()||{},scity=sd.city||legacy.city||"Karachi";
      var scentre=CITIES[scity]||CITIES.Karachi;
      if(sd.mobile!==undefined||sd.pin!==undefined
         ||(sd.addr&&sd.addr!==scity)
         ||(hasCoords(sd.lat,sd.lng)
            &&!isCentreCoords(sd.lat,sd.lng,scity))
         ||sd.locApprox!==true||sd.pinSet!==false)
        updates.push([shopDoc.ref,{
          mobile:del,pin:del,addr:scity,
          lat:scentre[0],lng:scentre[1],pinSet:false,locApprox:true,
          updatedAt:firebase.firestore.FieldValue.serverTimestamp()}]);
    }
    adDocs.forEach(function(doc){
      var d=doc.data()||{},acity=d.city||legacy.city||"Karachi";
      var acentre=CITIES[acity]||CITIES.Karachi;
      if(d.sellerMobile!==undefined
         ||(hasCoords(d.lat,d.lng)
            &&!isCentreCoords(d.lat,d.lng,acity))
         ||d.locApprox!==true||d.pinSet!==false)
        updates.push([doc.ref,{
          sellerMobile:del,lat:acentre[0],lng:acentre[1],
          pinSet:false,locApprox:true,
          updatedAt:firebase.firestore.FieldValue.serverTimestamp()}]);
    });
    for(var i=0;i<updates.length;i+=400){
      var batch=fbDb.batch();
      updates.slice(i,i+400).forEach(function(u){
        batch.update(u[0],u[1])});
      await batch.commit();
    }
    [REAL_ADS,FEATURED_ADS,PROMO_ADS,EXTRA_ADS,ADS,state.myAds]
      .forEach(function(list){
        (list||[]).forEach(function(a){
          if(a&&a.sellerUid===uid){
            var c=CITIES[a.city]||CITIES.Karachi;
            delete a.sellerMobile;
            a.lat=c[0];a.lng=c[1];a.locApprox=true;a.pinSet=false;
          }})});
    try{localStorage.setItem(flagKey,"1")}catch(e){}
    state.privateLoadedUid=uid;
  }catch(e){
    /* Flag is left unset so the cleanup retries on next login. */
    try{console.error("[TrustSell] private migration",
      e&&e.code,e&&e.message)}catch(ignore){}
  }finally{delete privateMigrationBusy[uid]}
}
/* Login */
var USER_CACHE_KEY="ts-user-cache-v1";
function cacheUserProfile(profile){
  try{
    if(!profile||!profile.uid||accountIncomplete(profile)){localStorage.removeItem(USER_CACHE_KEY);return}
    var pin=realPin(profile.pin,profile.city);
    var photo=profile.photoURL||"";
    if(photo.length>120000)photo="";
    localStorage.setItem(USER_CACHE_KEY,JSON.stringify({uid:profile.uid,email:profile.email||"",
      name:profile.name||"Seller",type:profile.type||"personal",city:profile.city||state.city,
      mobile:profile.mobile||"",addr:profile.addr||"",timing:profile.timing||"",pin:pin,
      photoURL:photo,ratingSum:Number(profile.ratingSum)||0,ratingCount:Number(profile.ratingCount)||0,
      status:profile.status||"",statusReason:profile.statusReason||"",createdMs:Number(profile.createdMs)||0,
      emailVerified:profile.emailVerified===true,emailOtpVerified:profile.emailOtpVerified===true,authProvider:profile.authProvider||"",verifiedTick:profile.verifiedTick===true,adminGrantedTick:profile.adminGrantedTick===true,subscriptionActive:profile.subscriptionActive===true,subscription:profile.subscription||"",subscriptionPlan:profile.subscriptionPlan||"",subscriptionSource:profile.subscriptionSource||"",subscriptionStartMs:Number(profile.subscriptionStartMs)||0,subscriptionEndMs:Number(profile.subscriptionEndMs)||0,freeMonthUsedMs:Number(profile.freeMonthUsedMs)||0,promoCodeId:profile.promoCodeId||"",promoMember:profile.promoMember||""}));
  }catch(e){}}
function readCachedUser(){
  try{var raw=localStorage.getItem(USER_CACHE_KEY);if(!raw)return null;
    var d=JSON.parse(raw);if(!d||!d.uid||!d.email)return null;
    if(accountIncomplete(d)){localStorage.removeItem(USER_CACHE_KEY);return null}
    return{uid:d.uid,email:d.email,type:d.type||"personal",name:d.name||"Seller",
      city:d.city||state.city,mobile:d.mobile||"",addr:d.addr||"",timing:d.timing||"",
      pin:realPin(d.pin,d.city),photoURL:d.photoURL||"",photoError:"",
      ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,
      profileSaved:true,profileMissing:false,profileError:"",
      status:d.status||"",statusReason:d.statusReason||"",verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",subscriptionPlan:d.subscriptionPlan||"",subscriptionSource:d.subscriptionSource||"",subscriptionStartMs:Number(d.subscriptionStartMs)||0,subscriptionEndMs:Number(d.subscriptionEndMs)||0,freeMonthUsedMs:Number(d.freeMonthUsedMs)||0,promoCodeId:d.promoCodeId||"",promoMember:d.promoMember||"",createdMs:Number(d.createdMs)||0,emailVerified:d.emailVerified===true,emailOtpVerified:d.emailOtpVerified===true,authProvider:d.authProvider||"",cachedUser:true};
  }catch(e){return null}}
function clearCachedUser(){try{localStorage.removeItem(USER_CACHE_KEY)}catch(e){}}
/* Chat */
var PROFILE_STATS_KEY="ts-profile-stats-v1";
function liteAdForCache(a){
  var img=a.thumb||a.img||"";
  if(img.length>24000)img="";
  return{id:String(a.id),cat:a.cat||"mobiles",title:a.title||"Untitled ad",price:Number(a.price)||0,
    sold:a.sold===true,area:a.area||a.city||"Karachi",city:a.city||"Karachi",cond:a.cond||"",
    img:img,thumb:img,sellerUid:a.sellerUid||"",createdMs:Number(a.createdMs)||0,editedMs:Number(a.editedMs)||0,
    views:Number(a.views)||0,contacts:Number(a.contacts)||0,promoUntilMs:Number(a.promoUntilMs)||0};
}
function readProfileStatsCache(uid){
  try{var raw=localStorage.getItem(PROFILE_STATS_KEY);if(!raw)return null;
    var d=JSON.parse(raw);if(!d||d.uid!==uid)return null;return d}catch(e){return null}
}
function writeProfileStatsCache(){
  var u=state.user;if(!u||!u.uid)return;
  try{
    var prev=readProfileStatsCache(u.uid)||{};
    var adsLive=(state.myAdsLoaded&&state.myAdsOwnerUid===u.uid)?state.myAds
      :(state.adsLoaded?REAL_ADS.filter(function(a){return a.sellerUid===u.uid}):null);
    /* Cache */
    var data={uid:u.uid,savedAt:Date.now(),
      adsCount:adsLive?adsLive.length:(prev.adsCount||0),
      soldCount:adsLive?adsLive.filter(function(a){return a.sold}).length:(prev.soldCount||0),
      chatsCount:(state.chatsLoaded&&state.chatsOwnerUid===u.uid)?myChats().length
        :(prev.chatsCount||0),
      ratingSum:(Number(u.ratingCount)||0)?(Number(u.ratingSum)||0):(prev.ratingSum||0),
      ratingCount:(Number(u.ratingCount)||0)||(prev.ratingCount||0),
      myAds:adsLive?adsLive.slice(0,30).map(liteAdForCache):(prev.myAds||[])};
    try{localStorage.setItem(PROFILE_STATS_KEY,JSON.stringify(data))}
    catch(e2){data.myAds=data.myAds.map(function(a){a.img="";a.thumb="";return a});
      localStorage.setItem(PROFILE_STATS_KEY,JSON.stringify(data))}
  }catch(e){}
}
function clearProfileStatsCache(){try{localStorage.removeItem(PROFILE_STATS_KEY)}catch(e){}}
/* Account */
function refreshProfileIfOpen(){
  var rn=currentRoute().name;
  if(!state.user||state.user.profileMissing||accountIncomplete(state.user))return;
  if(rn==="my-ads"){showMyAdsScreen();return}
  if(rn==="favourites"){showFavouritesScreen();return}
  if(rn==="subscription"){showSubscriptionScreen();return}
  if(rn!=="profile")return;
  if(state.profileEditOpen&&typeof captureProfileDraft==="function")captureProfileDraft();
  renderProfile();
}
function profileSnapshotData(u){
  var cache=readProfileStatsCache(u.uid);
  var liveAds=null;
  if(state.myAdsLoaded&&state.myAdsOwnerUid===u.uid)liveAds=state.myAds;
  else if(state.adsLoaded)liveAds=REAL_ADS.filter(function(a){return a.sellerUid===u.uid});
  var myAds=liveAds||((cache&&cache.myAds)||[]);
  var adsCount=liveAds?liveAds.length:((cache&&cache.adsCount!=null)?cache.adsCount:myAds.length);
  var soldCount=liveAds?liveAds.filter(function(a){return a.sold}).length
    :((cache&&cache.soldCount!=null)?cache.soldCount:myAds.filter(function(a){return a.sold}).length);
  var chats=(state.chatsLoaded&&state.chatsOwnerUid===u.uid)?myChats():null;
  var chatsCount=chats?chats.length:((cache&&cache.chatsCount)||0);
  var ratingCount=Number(u.ratingCount)||0,ratingSum=Number(u.ratingSum)||0;
  if(!ratingCount&&cache&&cache.ratingCount){ratingCount=Number(cache.ratingCount)||0;ratingSum=Number(cache.ratingSum)||0}
  return{myAds:myAds,adsCount:adsCount,soldCount:soldCount,chats:chats||[],
    chatsCount:chatsCount,ratingSum:ratingSum,ratingCount:ratingCount,
    loading:!liveAds||!chats};
}

function shopPinButtonHTML(u,context){
  var pin=realPin(state.shopPin,u&&u.city)||realPin(u&&u.pin,u&&u.city);
  var noteId=context==="sell"?"sellPinNote":context==="profile"?"profilePinNote":"pinNote";
  return '<button type="button" class="btn ghost-violet pin-btn" style="width:100%;margin-top:15px;padding:15px;font-size:16px" onclick="pinShopLocation(this)">'
    +(pin?"\u2713 Shop location pinned \u2014 tap to update":"\uD83D\uDCCD Pin my shop live location")+'</button>'
    +'<small id="'+noteId+'" style="display:block;color:var(--muted);margin-top:7px;text-align:center;line-height:1.55">'
    +(pin?'Exact shop pin saved privately'+(pin.accuracy?' (accurate to about '+Math.round(pin.accuracy)+' m)':'')
      +'.<a target="_blank" rel="noopener" href="'+mapsLink(pin.lat,pin.lng)+'"> Check on Google Maps</a>'
      :"Stand at your shop and tap this button. Your exact pin stays private \u2014 buyers only see your area/city, and the exact location is shared in chat only if you choose.")
    +'</small>'}

function isMouseDesktop(){
  try{return window.innerWidth>=901}catch(e){return false}
}
function pointerWording(text){
  if(!isMouseDesktop())return text;
  return String(text).replace(/\bTapping\b/g,"Clicking").replace(/\btapping\b/g,"clicking")
    .replace(/\bTap\b/g,"Click").replace(/\btap\b/g,"click");
}
var uiTextApplying=false;
function uiTextExcluded(el){
  return !el||!!el.closest("script,style,textarea,input,select,.ad h3,.dt-title,.dt-desc,.msg,.chat-msg,.msg-bubble,.rep-msg,.sup-msg,.logo-name,.m-tick,.dt-dots");
}
function applyPointerWording(){
  if(!isMouseDesktop()||!document.body)return;
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),node,nodes=[];
  while(node=walker.nextNode()){
    if(!/\b[Tt]ap\b|\b[Tt]apping\b/.test(node.nodeValue))continue;
    if(uiTextExcluded(node.parentElement))continue;
    nodes.push(node);
  }
  nodes.forEach(function(n){n.nodeValue=pointerWording(n.nodeValue)});
  document.querySelectorAll("[title],[aria-label],[placeholder]").forEach(function(el){
    if(uiTextExcluded(el))return;
    ["title","aria-label","placeholder"].forEach(function(a){
      var v=el.getAttribute(a);
      if(v&&/\b[Tt]ap\b|\b[Tt]apping\b/.test(v))el.setAttribute(a,pointerWording(v));
    });
  });
}
function normalizeUiWordSpacing(){
  if(!document.body||uiTextApplying)return;
  uiTextApplying=true;
  try{
    document.querySelectorAll("body *").forEach(function(el){
      if(uiTextExcluded(el))return;
      if(el.closest("svg"))return;
      var kids=Array.prototype.slice.call(el.childNodes);
      for(var i=0;i<kids.length-1;i++){
        var a=kids[i],b=kids[i+1];
        if(a.nodeType!==1&&a.nodeType!==3)continue;
        if(b.nodeType!==1&&b.nodeType!==3)continue;
        if(a.nodeType===1&&/^(SVG|IMG|BR|INPUT|VIDEO)$/.test(a.tagName))continue;
        if(b.nodeType===1&&/^(SVG|IMG|BR|INPUT|VIDEO)$/.test(b.tagName))continue;
        var at=(a.nodeType===3?a.nodeValue:(a.textContent||"")).trim();
        var bt=(b.nodeType===3?b.nodeValue:(b.textContent||"")).trim();
        if(!at||!bt)continue;
        if(!/[A-Za-z0-9.!?%)\]\u2713\u2605]$/.test(at)||!/^[A-Za-z0-9(\u25cf\u25b6]/.test(bt))continue;
        if(a.nodeType===3&&/\s$/.test(a.nodeValue))continue;
        if(b.nodeType===3&&/^\s/.test(b.nodeValue))continue;
        el.insertBefore(document.createTextNode(" "),b);
      }
    });
  }finally{uiTextApplying=false}
}
function applyUiTextFixes(){applyPointerWording();normalizeUiWordSpacing();applyPointerWording()}
var pointerWordingTimer=null;
function schedulePointerWording(){
  clearTimeout(pointerWordingTimer);
  pointerWordingTimer=setTimeout(applyUiTextFixes,30);
  setTimeout(applyUiTextFixes,300);
}
if(window.MutationObserver){
  new MutationObserver(function(muts){
    if(uiTextApplying)return;
    for(var i=0;i<muts.length;i++){
      if(muts[i].type==="childList"||muts[i].type==="characterData"||muts[i].type==="attributes"){
        schedulePointerWording();return}
    }
  }).observe(document.documentElement,{childList:true,characterData:true,attributes:true,
    attributeFilter:["title","aria-label","placeholder"],subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedulePointerWording);
else schedulePointerWording();
window.addEventListener("resize",schedulePointerWording);
window.addEventListener("hashchange",schedulePointerWording);
document.addEventListener("click",function(){setTimeout(schedulePointerWording,120)},true);
var toastTimer;
var toastShownAt=0;
function hideToast(){var t=$("toast");clearTimeout(toastTimer);if(t){t.classList.remove("show");t.textContent=""}}
function toast(msg){var t=$("toast");toastShownAt=Date.now();var _ov=$("ovLogin");t.classList.toggle("toast-top",!!(_ov&&_ov.classList.contains("open")));msg=pointerWording(String(msg||"")).replace(/Firebase|Firestore/g,"Trust Sell").replace(/\s*\(code:[^)]*\)/g,""); t.textContent=msg;t.classList.remove("show");void t.offsetWidth;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(hideToast,2400)}
var fbStatusTimer=null;
function setFbStatus(msg,kind){var el=$("firebaseStatus");if(!el)return;msg=String(msg||"").replace(/Firebase|Firestore/g,"Trust Sell").replace(/\s*\(code:[^)]*\)/g,"");
  if(/already-exists|already saved/i.test(msg))msg="";
  if(msg.length>110)msg=msg.slice(0,107).trim()+"\u2026";el.textContent=msg;el.className="fb-status"+(msg?" on "+(kind||"ok"):"");
  if(fbStatusTimer)clearTimeout(fbStatusTimer);
  if(msg)fbStatusTimer=setTimeout(function(){fbStatusTimer=null;
    var e2=$("firebaseStatus");if(e2&&e2.textContent===msg){e2.textContent="";e2.className="fb-status"}},9000)}
function showFormError(id,msg){var el=$(id);if(!el)return;
  el.textContent=pointerWording(msg||"");el.className="form-error"+(msg?" on":"")}
function withTimeout(promise,step,ms){
  return new Promise(function(resolve,reject){
    var done=false,limit=ms||15000;
    var timer=setTimeout(function(){if(done)return;done=true;
      var e=new Error(limit/1000+" second timeout: "+step);e.code="trustsell/timeout";e.step=step;reject(e)},limit);
    Promise.resolve(promise).then(function(v){if(done)return;done=true;clearTimeout(timer);resolve(v)},
      function(err){if(done)return;done=true;clearTimeout(timer);reject(err)});
  });
}
function isFirestoreAssertion(err){
  return /INTERNAL ASSERTION FAILED/i.test(String((err&&err.message)||err||""));
}
function recoverFirestoreCacheOnce(err){
  if(!isFirestoreAssertion(err))return false;
  try{
    if(sessionStorage.getItem("ts-firestore-cache-recovered"))return false;
    sessionStorage.setItem("ts-firestore-cache-recovered","1");
  }catch(e){return false}
  var reload=function(){try{location.reload()}catch(e){}};
  try{
    if(fbDb&&fbDb.terminate){
      fbDb.terminate().then(function(){
        return fbDb.clearPersistence?fbDb.clearPersistence():null;
      }).then(reload).catch(reload);
      setTimeout(reload,2500);
      return true;
    }
  }catch(e){}
  reload();return true;
}
function fbErrorMessage(err,service){
  var code=(err&&err.code)||"",msg=(err&&err.message)||String(err||"Unknown error");
  if(isFirestoreAssertion(err))
    return "Your browser saved data caused a problem. Trust Sell is refreshing once to fix it \u2014 please log in again after the page reloads.";
  try{console.error("[TrustSell]",service,code,msg)}catch(e){}
  if(code==="trustsell/timeout"){
    var step=(err&&err.step)||service;
    if(step==="auth")
      return "This is taking too long \u2014 the internet may be slow. Please try again. If your account was created in this attempt, do not create it again \u2014 just log in.";
    if(step==="firestore")
      return "This is taking too long \u2014 the internet may be slow. Your account is created and you are logged in \u2014 do not create the account again. Please tap Save profile again.";
    if(step==="photo")
      return "The picture is taking too long to save \u2014 the internet may be slow. Your account is safe; the picture can be added later from your profile.";
    if(step==="sdk")
      return "Could not connect \u2014 the internet may be slow. Check your connection and try again.";
    return "This step did not complete in 15 seconds \u2014 check your internet and try again. ("+step+")";
  }
  if(code==="auth/configuration-not-found")
    return "Accounts cannot be created right now. Please try again later. (code: auth/configuration-not-found)";
  if(code==="auth/api-key-not-valid"||code==="auth/invalid-api-key"||code==="auth/app-not-authorized")
    return "Something went wrong on our side. Please try again later. ("+code+")";
  if(code==="auth/user-disabled")return "This account is disabled. Please use another email. ("+code+")";
  if(code==="auth/quota-exceeded")return "The daily limit is used up. Please try again later. ("+code+")";
  if(code==="auth/operation-not-allowed")
    return "This sign-in method is not available right now. Please try email and password. (code: auth/operation-not-allowed)";
  if(code==="auth/popup-closed-by-user")
    return "Google login did not finish. Tap Continue with Google again and choose your account.";
  if(code==="auth/cancelled-popup-request")
    return "Google login was cancelled. Tap Continue with Google once and wait.";
  if(code==="auth/popup-blocked")
    return "Your browser blocked the Google window. Tap Continue with Google again, or log in with email.";
  if(code==="auth/operation-not-supported-in-this-environment"||code==="auth/web-storage-unsupported")
    return "Google login could not finish in this browser. Please open Trust Sell in Chrome, or log in with email.";
  if(code==="auth/internal-error")
    return "Google login hit a temporary problem. Please try again in a moment.";
  if(code==="auth/account-exists-with-different-credential")
    return "Your Trust Sell account already exists with this email. Log in with the first method first \u2014 the new method will link to the same account.";
  if(code==="auth/credential-already-in-use")
    return "This Google account is already linked to a Trust Sell account. Please log in with it.";
  if(code==="auth/unauthorized-domain")
    return "Google login is not available here right now. Please log in with email.";
  if(code==="auth/email-already-in-use")return "An account already exists for this email. Please use the Login option.";
  if(code==="auth/invalid-email")return "Please enter a valid email address.";
  if(code==="auth/weak-password")return "Password must be at least 6 characters.";
  if(code==="auth/user-not-found"||code==="auth/wrong-password"||code==="auth/invalid-credential"||code==="auth/invalid-login-credentials")
    return "Email or password is incorrect, or no account exists for this email yet. Check the spelling, create an account first if you are new, or use Forgot password. ("+code+")";
  if(code==="auth/missing-email")return "Please enter your email address first.";
  if(code==="auth/missing-password")return "Please enter your password first.";
  if(code==="auth/too-many-requests")return "Too many attempts. Please wait a few minutes and try again.";
  if(code==="auth/network-request-failed")return "Check your internet connection — the request did not reach Firebase.";
  if(code==="permission-denied"||code==="firestore/permission-denied")
    return "This is not allowed \u2014 for chats, only the buyer and seller in that chat can read or send messages. (code: permission-denied)";
  if(service==="firestore"&&(code==="unavailable"||code==="firestore/unavailable"))
    return "The service is not responding right now. You are logged in; do not create the account again. Please tap Save profile again in a little while. ("+code+")";
  if(service==="photo"||code==="trustsell/photo-read")
    return "Picture was not saved. Please choose another JPG/PNG picture and try again.";
  if(code==="already-exists"||code==="firestore/already-exists")
    return "This was already saved \u2014 no need to do it again.";
  if(code==="not-found"||code==="firestore/not-found")
    return "This item could not be found \u2014 it may have been removed.";
  if(code==="aborted"||code==="cancelled"||code==="deadline-exceeded")
    return "This took too long and was stopped. Please try again in a moment.";
  if(code==="resource-exhausted"||code==="quota-exceeded")
    return "The daily limit is used up. Please try again later.";
  if(code==="unauthenticated")
    return "Please log in again to continue.";
  if(code==="unavailable"||code==="internal"||code==="unknown"||code==="data-loss"||code==="unimplemented")
    return "Something went wrong on our side. Please try again in a moment.";
  if(code==="invalid-argument"||code==="out-of-range"||code==="failed-precondition")
    return "This could not be saved as written. Please check the details and try again.";
  return "Something went wrong on our side. Please try again in a moment."+(code?" ("+code+")":"");
}
function tsMillis(v){if(!v)return Date.now();if(typeof v.toMillis==="function")return v.toMillis();
  if(v.seconds)return v.seconds*1000;var n=Number(v);return isNaN(n)?Date.now():n}
function hoursSince(v){return Math.max(0,Math.round((Date.now()-tsMillis(v))/3600000))}
function isInternalTestAd(a){
  return !!(a&&String(a.title||"").trim().toUpperCase()==="FAINT PHOTOS REPLACE YA CROP KARO"
    &&String(a.seller||"")==="Ahmed Raza");
}
function syncAds(){
  var byId={};
  EXTRA_ADS.forEach(function(a){byId[String(a.id)]=a});
  REAL_ADS.forEach(function(a){byId[String(a.id)]=a});
  PROMO_ADS.forEach(function(a){byId[String(a.id)]=a});
  FEATURED_ADS.forEach(function(a){byId[String(a.id)]=a});
  (state.myAds||[]).forEach(function(a){byId[String(a.id)]=a});
  ADS=Object.keys(byId).map(function(k){return byId[k]})
    .filter(function(a){return !isInternalTestAd(a)});
}
function syncShops(){SHOPS=REAL_SHOPS.slice()}

function validAdNo(v){
  var s=String(v==null?"":v).trim();
  return /^[1-9][0-9]{9}$/.test(s)?s:"";
}
function adNoFromId(id){
  var s=String(id||"trustsell"),h1=2166136261,h2=42424242,i,c;
  for(i=0;i<s.length;i++){c=s.charCodeAt(i);
    h1=Math.imul(h1^c,16777619);h2=Math.imul(h2^c,1597334677)^ (h2>>>13);}
  var n=(Math.abs(h1)*1000003+Math.abs(h2))%9000000000;
  return String(1000000000+n);
}
function adNumericId(ad){
  if(!ad)return "";
  return validAdNo(ad.adNo)||adNoFromId(ad.id);
}
function makeAdNo(){
  var used={};
  ADS.forEach(function(a){used[adNumericId(a)]=1});
  var base=1000000000+(Date.now()%9000000000);
  var n=base;
  while(used[String(n)]){n++;if(n>9999999999)n=1000000000}
  return n;
}
function adIdQuery(q){
  var raw=String(q||"").trim().toLowerCase();
  var explicit=/^ad\s*id[:#]?\s*/.test(raw)||/^#\s*/.test(raw);
  var s=raw.replace(/^ad\s*id[:#]?\s*/,"").replace(/^#\s*/,"").replace(/[\s-]/g,"");
  return explicit?(/^[0-9]{6,10}$/.test(s)?s:""):(/^[0-9]{9,10}$/.test(s)?s:"");
}

var DEFAULT_PROMO={enabled:true,title:"Advertise on Trust Sell",
  text:"Your company banner here — reach buyers and sellers across Pakistan. Monthly advertisement slots available.",
  cta:"Contact support",link:"#/contact",image:""};
var promoState=null,promoDraft=null;
function sanitizePromo(d){
  d=d||{};
  var title=String(d.title||"").trim();
  var ownPromo=/sell your item on trust sell/i.test(title)
    ||String(d.link||"").trim()==="#sell"
    ||/^post an ad$/i.test(String(d.cta||"").trim());
  if(ownPromo)return{enabled:d.enabled!==false,title:DEFAULT_PROMO.title,
    text:DEFAULT_PROMO.text,cta:DEFAULT_PROMO.cta,link:DEFAULT_PROMO.link,image:"",placeholder:true};
  var link=String(d.link||"").trim();
  if(link&&!/^(https:\/\/|#\/contact$)/i.test(link))link="";
  var image=String(d.image||"").trim();
  if(image&&!/^(https:\/\/|img\/)/i.test(image))image="";
  var placeholder=!title||title===DEFAULT_PROMO.title||title==="Advertise here";
  return{enabled:d.enabled!==false,
    title:(title||DEFAULT_PROMO.title).slice(0,90),
    text:String(d.text||DEFAULT_PROMO.text).slice(0,220),
    cta:String(d.cta||DEFAULT_PROMO.cta).slice(0,32),
    link:link||DEFAULT_PROMO.link,image:placeholder?"":image,placeholder:placeholder};
}
function currentPromo(){return promoState||sanitizePromo(DEFAULT_PROMO)}
function promoKey(p){return adNoFromId(p.title+"|"+p.link+"|"+p.text)}
function promoDismissed(p){
  try{var t=Number(localStorage.getItem("ts-promo-dismissed-"+promoKey(p)))||0;
    return t&&Date.now()-t<7*24*3600*1000}catch(e){return false}
}
function dismissPromo(){
  try{localStorage.setItem("ts-promo-dismissed-"+promoKey(currentPromo()),String(Date.now()))}catch(e){}
  renderPromoSlots();
  var d=document.querySelector(".dt-promo");if(d)d.remove();
}
function promoSlotHTML(place){
  var p=currentPromo();
  if(!p.enabled||promoDismissed(p))return "";
  var external=/^https:\/\//i.test(p.link);
  var cta=(p.placeholder||!external)
    ?'<button type="button" class="promo-cta" onclick="openSupport()">'+esc(p.placeholder?p.cta:"Contact support")+'</button>'
    :'<a class="promo-cta" href="'+esc(p.link)+'" target="_blank" rel="noopener sponsored">'+esc(p.cta)+'</a>';
  return '<aside class="promo-slot'+(place==="detail"?" dt-promo":place==="footer"?" footer-slot":"")+'" aria-label="Advertisement">'
    +'<span class="promo-label">Advertisement</span>'
    +(place==="admin"?"":'<button type="button" class="promo-x" aria-label="Hide this advertisement" onclick="dismissPromo()">×</button>')
    +'<div class="promo-body">'
    +(place==="footer"?'<span class="promo-mark" aria-hidden="true"><svg width="27" height="27" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 7.5 50 13.5V30c0 11.8-7.4 20.4-18 25.5C21.4 50.4 14 41.8 14 30V13.5L32 7.5Z" stroke="#fff" stroke-width="4.4" stroke-linejoin="round"/><path d="m23.8 31.8 5.6 5.6L41 25.6" stroke="#fbbf24" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="18.6" r="2.4" fill="#fbbf24"/></svg></span>':"")
    +'<div class="promo-copy"><b>'+esc(p.title)+'</b>'
    +'<p>'+esc(p.text)+'</p>'+cta+'</div>'
    +(p.image?'<img class="promo-img" src="'+esc(p.image)+'" alt="" loading="lazy" onerror="this.remove()">':"")
    +'</div></aside>';
}
function renderPromoSlots(){
  var foot=$("footerPromo");if(foot)foot.innerHTML=promoSlotHTML("footer");
}
function listenPromo(){
  if(!fbDb)return;
  try{
    fbDb.collection("settings").doc("promo").onSnapshot(function(doc){
      promoState=doc.exists?sanitizePromo(doc.data()||{}):sanitizePromo(DEFAULT_PROMO);
      renderPromoSlots();
      var oldPromo=document.querySelector(".dt-promo"),side=document.querySelector(".dt-side");
      if(oldPromo){var tmp=document.createElement("div");tmp.innerHTML=promoSlotHTML("detail");
        if(tmp.firstChild)oldPromo.replaceWith(tmp.firstChild);else oldPromo.remove()}
      else if(side&&promoSlotHTML("detail"))side.insertAdjacentHTML("beforeend",promoSlotHTML("detail"));
      if(currentRoute().name==="admin")renderAdminContent();
    },function(){promoState=sanitizePromo(DEFAULT_PROMO);renderPromoSlots()});
  }catch(e){promoState=sanitizePromo(DEFAULT_PROMO);renderPromoSlots()}
}
async function savePromo(){
  if(!isAdmin())return;
  var p=sanitizePromo({
    enabled:$("promoEnabled")?$("promoEnabled").checked:true,
    title:$("promoTitle")?$("promoTitle").value:"",
    text:$("promoText")?$("promoText").value:"",
    cta:$("promoCta")?$("promoCta").value:"",
    link:$("promoLink")?$("promoLink").value:"",
    image:$("promoImage")?$("promoImage").value:""});
  var btn=$("promoSaveBtn");
  if(btn){btn.disabled=true;btn.textContent="Saving…"}
  try{
    await adminServerAction("update","settings","promo",{
      enabled:p.enabled,title:p.title,text:p.text,cta:p.cta,link:p.link,image:p.image,
      updatedBy:state.user.email||"",updatedAt:new Date().toISOString()});
    promoState=p;promoDraft=null;renderPromoSlots();renderAdminContent();
    toast("Advertisement slot updated ✓");
  }catch(err){
    toast("Ad slot was not saved — server se save nahi hua. Dobara koshish karo.");
  }finally{
    if(btn){btn.disabled=false;btn.textContent="Save advertisement"}
  }
}
function resetPromoDraft(){
  promoDraft=sanitizePromo(DEFAULT_PROMO);renderAdminContent();
  toast("Advertise here placeholder filled — tap Save advertisement to apply it");
}
function adminPromoHTML(){
  var p=promoDraft||currentPromo();
  function field(id,label,val,ph,type){
    return '<label class="promo-field"><span>'+label+'</span>'
      +'<input id="'+id+'" type="'+(type||"text")+'" value="'+esc(val)+'" placeholder="'+esc(ph)+'" '
      +'oninput="capturePromoDraft()"></label>';
  }
  return '<div class="admin-sec"><h3>Advertisement Slot</h3>'
    +'<p class="admin-sub">This banner shows above the footer on the home and info pages and on every ad page below the seller card, labelled <b>Advertisement</b>. '
    +'This space is only for an outside brand, company or property advertisement (paid marketing) — never for Trust Sell own Post an ad promo. Link must be the advertiser website (https://…). '
    +'Picture link must be https. Saving server se hoti hai — until a brand ad is saved, the Advertise here placeholder shows.</p>'
    +'<div class="promo-form">'
    +field("promoTitle","Brand / company title",p.title,"Advertise here")
    +'<label class="promo-field"><span>Text</span><textarea id="promoText" rows="2" maxlength="220" '
      +'placeholder="Short line under the title" oninput="capturePromoDraft()">'+esc(p.text)+'</textarea></label>'
    +field("promoCta","Button text",p.cta,"Visit website")
    +field("promoLink","Advertiser website link",p.link,"https://example.com")
    +field("promoImage","Picture link (optional)",p.image,"https://…/banner.jpg","url")
    +'<label class="promo-check"><input id="promoEnabled" type="checkbox"'+(p.enabled?" checked":"")+' onchange="capturePromoDraft()"> Show this advertisement</label>'
    +'<div class="promo-acts"><button class="btn primary" id="promoSaveBtn" onclick="savePromo()">Save advertisement</button>'
    +'<button class="btn" onclick="resetPromoDraft()">Use Advertise here placeholder</button></div>'
    +'</div><p class="admin-sub" style="margin-top:14px"><b>Preview</b></p>'
    +'<div class="promo-preview">'+promoSlotHTML("admin")+'</div></div>';
}
function capturePromoDraft(){
  if(!$("promoTitle"))return;
  promoDraft=sanitizePromo({
    enabled:$("promoEnabled")?$("promoEnabled").checked:true,
    title:$("promoTitle").value,text:$("promoText")?$("promoText").value:"",
    cta:$("promoCta")?$("promoCta").value:"",link:$("promoLink")?$("promoLink").value:"",
    image:$("promoImage")?$("promoImage").value:""});
  var prev=document.querySelector(".promo-preview");
  if(prev){var keep=promoState;promoState=promoDraft;prev.innerHTML=promoSlotHTML("admin");promoState=keep}
}

var DEFAULT_BANNER={enabled:true,title:"",text:"",image:""};
var bannerState=null,bannerDraft=null,bannerUploadData="";
function sanitizeBanner(d){
  d=d||{};
  var image=String(d.image||"").trim();
  if(image&&!/^(https:\/\/|img\/|data:image\/(jpeg|png|webp);base64,)/i.test(image))image="";
  if(image.length>420000)image="";
  return{enabled:d.enabled!==false,
    title:String(d.title||"").trim().slice(0,90),
    text:String(d.text||"").trim().slice(0,180),image:image};
}
function currentBanner(){return bannerState||sanitizeBanner(DEFAULT_BANNER)}
function renderHomeBanner(){
  var b=currentBanner(),poster=$("homePoster");
  if(!poster)return;
  var img=$("posterCustom");
  var t=$("posterTitle"),x=$("posterText"),copy=$("posterCustomCopy");
  var showCustom=function(on){
    if(img)img.classList.toggle("hidden",!on);
    poster.classList.toggle("has-custom",!!on);
    if(copy){copy.hidden=!on;copy.setAttribute("aria-hidden",on?"false":"true")}
    if(t)t.innerHTML=on?(b.title?esc(b.title):'Buy &amp; sell with<span class="poster-hl"> trust, </span>right near you.'):"";
    if(x)x.textContent=on?(b.text||"Pakistan marketplace — live photo & video ads, shop accounts and nearest deals first. No account needed to browse."):"";
  };
  if(b.enabled&&b.image&&img){
    /* Show the custom banner only once its picture has loaded, so its
       heading never flashes over the four slides as a fifth slide. */
    if(img.getAttribute("src")===b.image&&img.complete&&img.naturalWidth){showCustom(true);return}
    showCustom(false);
    img.onload=function(){if(currentBanner().image===b.image)showCustom(true)};
    img.onerror=function(){showCustom(false)};
    img.src=b.image;
    return;
  }
  showCustom(false);
}
function listenHomeBanner(){
  renderHomeBanner();
  if(!fbDb)return;
  try{
    fbDb.collection("settings").doc("homeBanner").onSnapshot(function(doc){
      bannerState=doc.exists?sanitizeBanner(doc.data()||{}):sanitizeBanner(DEFAULT_BANNER);
      renderHomeBanner();
      if(currentRoute().name==="admin"&&adminFilter==="banner")renderAdminContent();
    },function(){bannerState=sanitizeBanner(DEFAULT_BANNER);renderHomeBanner()});
  }catch(e){bannerState=sanitizeBanner(DEFAULT_BANNER);renderHomeBanner()}
}
async function bannerPickPicture(input){
  var file=input&&input.files&&input.files[0];
  if(!file)return;
  try{
    toast("Preparing the picture…");
    bannerUploadData=await compressImageToDataURL(file,300*1024);
    captureBannerDraft();renderAdminContent();
    toast("Picture added to the preview — tap Save banner ✓");
  }catch(err){toast("That picture could not be read — please try another picture")}
  input.value="";
}
function captureBannerDraft(){
  if(!$("bannerTitle"))return;
  var link=$("bannerImage")?$("bannerImage").value.trim():"";
  bannerDraft=sanitizeBanner({
    enabled:$("bannerEnabled")?$("bannerEnabled").checked:true,
    title:$("bannerTitle").value,
    text:$("bannerText")?$("bannerText").value:"",
    image:bannerUploadData||link});
  var prev=$("bannerPreviewImg");
  if(prev){
    if(bannerDraft.image){prev.src=bannerDraft.image;prev.classList.remove("hidden")}
    else prev.classList.add("hidden");
  }
}
async function saveHomeBanner(){
  if(!isAdmin())return;
  captureBannerDraft();
  var b=bannerDraft||currentBanner();
  var btn=$("bannerSaveBtn");
  if(btn){btn.disabled=true;btn.textContent="Saving…"}
  try{
    await adminServerAction("update","settings","homeBanner",{
      enabled:b.enabled,title:b.title,text:b.text,image:b.image,
      updatedBy:state.user.email||"",updatedAt:new Date().toISOString()});
    bannerState=b;bannerDraft=null;bannerUploadData="";
    renderHomeBanner();renderAdminContent();
    toast("Home banner updated ✓");
  }catch(err){
    toast("The banner could not be saved — server se save nahi hua. Dobara koshish karo.");
  }finally{
    if(btn){btn.disabled=false;btn.textContent="Save banner"}
  }
}
function resetHomeBanner(){
  bannerDraft=sanitizeBanner(DEFAULT_BANNER);bannerUploadData="";
  renderAdminContent();
  toast("Default poster filled in — tap Save banner to apply it");
}
function adminBannerHTML(){
  var b=bannerDraft||currentBanner();
  var linkVal=(b.image&&b.image.indexOf("data:")!==0)?b.image:"";
  return '<div class="admin-sec"><h3>Home Banner</h3>'
    +'<p class="admin-sub">This is the large colourful poster at the top of the home page. Add your own picture — '
    +'choose one from your phone/PC or paste an https picture link — and edit the headline and short line. '
    +'Leave the picture empty to keep the 4 automatic Trust Sell branding banners. '
    +'Saving server se hoti hai; server band ho to clear message aayega aur default poster chalta rahega.</p>'
    +'<div class="promo-form">'
    +'<label class="promo-field"><span>Banner picture (upload)</span>'
    +'<input type="file" accept="image/*" onchange="bannerPickPicture(this)"></label>'
    +'<label class="promo-field"><span>Ya picture link (https)</span>'
    +'<input id="bannerImage" type="url" value="'+esc(linkVal)+'" placeholder="https://…/banner.jpg" oninput="bannerUploadData=\'\';captureBannerDraft()"></label>'
    +'<label class="promo-field"><span>Bara title (khaali = default)</span>'
    +'<input id="bannerTitle" type="text" maxlength="90" value="'+esc(b.title)+'" placeholder="Buy & sell with trust, right near you." oninput="captureBannerDraft()"></label>'
    +'<label class="promo-field"><span>Chhoti line (khaali = default)</span>'
    +'<textarea id="bannerText" rows="2" maxlength="180" placeholder="Pakistan marketplace — live photo & video ads…" oninput="captureBannerDraft()">'+esc(b.text)+'</textarea></label>'
    +'<label class="promo-check"><input id="bannerEnabled" type="checkbox"'+(b.enabled?" checked":"")+' onchange="captureBannerDraft()"> Custom picture dikhayein</label>'
    +'<div class="promo-acts"><button class="btn primary" id="bannerSaveBtn" onclick="saveHomeBanner()">Save banner</button>'
    +'<button class="btn" onclick="resetHomeBanner()">Default poster</button></div>'
    +'</div><p class="admin-sub" style="margin-top:14px"><b>Preview</b></p>'
    +'<img id="bannerPreviewImg" class="'+(b.image?"":"hidden")+'" src="'+esc(b.image)+'" alt="" '
    +'style="width:100%;max-height:260px;object-fit:cover;border-radius:16px" onerror="this.classList.add(\'hidden\')">'
    +(b.image?"":'<p class="admin-sub">Abhi 4 automatic Trust Sell branding banners chal rahe hain.</p>')
    +'</div>';
}


function mapRealAd(doc){var d=doc.data()||{};var city=d.city||"Karachi",c=CITIES[city]||CITIES.Karachi;
  /* Public ads carry city-centre coordinates only; the exact pin
     and seller number are private and never mapped for display. */
  var approx=true;
  var ncat=normalizeCat(d.cat,d.title,d.desc,d.tags);
  return{id:doc.id,adNo:validAdNo(d.adNo)||adNoFromId(doc.id),cat:ncat,title:d.title||"Untitled ad",price:Number(d.price)||0,prevPrice:Number(d.prevPrice)||0,market:Number(d.market)||0,
    area:d.area||city,city:city,lat:c[0],lng:c[1],
    locApprox:approx,pinSet:false,
    img:(Array.isArray(d.photoURLs)&&d.photoURLs[0])||d.photoURL||CAT_PHOTO[ncat]||"img/property.svg",imgs:(Array.isArray(d.photoURLs)&&d.photoURLs.length?d.photoURLs.filter(function(u){return typeof u==="string"&&u}).slice(0,10):(d.photoURL?[d.photoURL]:[])),thumb:d.thumbURL||"",sold:d.sold===true,adminRank:(typeof d.adminRank==="number"&&isFinite(d.adminRank)&&d.adminRank>0)?d.adminRank:null,videoURL:d.videoURL||"",videoSource:d.videoSource||"",videoDuration:Number(d.videoDuration)||0,
    seller:d.sellerName||"Trust Sell seller",sellerUid:d.sellerUid||"",sellerPhotoURL:d.sellerPhotoURL||"",
    accountType:d.accountType||"personal",ratingSum:Number(d.sellerRatingSum)||0,ratingCount:Number(d.sellerRatingCount)||0,cond:d.cond||"Used — good",
    photoSource:(d.photoSource==="live"||d.livePhoto===true)?"live":(d.photoSource==="upload"?"upload":""),
    live:(d.photoSource==="live"||d.livePhoto===true),dealOptions:normalizeDealOptions(d.dealOptions),hrs:hoursSince(d.createdAt),createdMs:d.createdAt?tsMillis(d.createdAt):0,tags:Array.isArray(d.tags)?d.tags.map(String):[],desc:d.desc||"",
    vehYear:d.year||d.modelYear||"",vehKm:d.km||d.mileage||"",vehFuel:d.fuel||"",vehGear:d.transmission||d.gear||"",specs:sanitizeSpecs(d.specs),editedMs:Number(d.editedMs)||(d.editedAt?tsMillis(d.editedAt):0),editTimes:Array.isArray(d.editTimes)?d.editTimes.map(Number).filter(function(x){return x>0}):[],
    views:Math.max(0,Number(d.views)||0),contacts:Math.max(0,Number(d.contacts)||0),
    promoStartMs:Number(d.promoStartMs)||0,promoUntilMs:Number(d.promoUntilMs)||0,promoDays:Number(d.promoDays)||0}}
function mapRealShop(doc){var d=doc.data()||{};var city=d.city||d.area||"Karachi";if(!CITIES[city])city="Karachi";var c=CITIES[city];
  return{id:doc.id,uid:d.uid||doc.id,name:d.name||"Trust Sell shop",cat:d.cat||"Shop",area:d.area||city,city:city,
    addr:city,lat:c[0],lng:c[1],
    locApprox:true,pinSet:false,img:d.img||"img/property.svg",photoURL:d.photoURL||"",banner:d.banner||d.bannerURL||"",
    ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",timing:d.timing||"Confirm timings with the shop",ads:0}}
function ensureProfile(uid,fallback){
  if(!uid||!fbDb)return;
  var cached=state.sellerProfiles[uid];
  if(cached&&(cached.loading||Date.now()-(cached.fetchedMs||0)<60000))return;
  fallback=fallback||{};
  state.sellerProfiles[uid]={loading:true,ratingSum:fallback.ratingSum||0,ratingCount:fallback.ratingCount||0,
    photoURL:fallback.photoURL||"",name:fallback.name||"",status:fallback.status||"",type:fallback.type||fallback.accountType||"",accountType:fallback.accountType||fallback.type||"",pin:null};
  fbDb.collection("profiles").doc(uid).get().then(function(doc){
    if(doc.exists){var d=doc.data()||{};
      state.sellerProfiles[uid]={ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,
        photoURL:d.photoURL||fallback.photoURL||"",name:d.name||fallback.name||"",status:d.status||"",type:d.type||d.accountType||fallback.type||"",accountType:d.accountType||d.type||fallback.accountType||"",verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",
        pin:null,memberMs:d.createdAt?tsMillis(d.createdAt):0,fetchedMs:Date.now()};
    }else state.sellerProfiles[uid]={ratingSum:fallback.ratingSum||0,ratingCount:fallback.ratingCount||0,
      photoURL:fallback.photoURL||"",name:fallback.name||"",status:"",type:fallback.type||fallback.accountType||"",accountType:fallback.accountType||fallback.type||"",pin:null,fetchedMs:Date.now()};
    scheduleRenderAds();renderShops();
    if(currentRoute().name==="ad"){
      var shown=ADS.filter(function(a){return String(a.id)===String(currentRoute().param)})[0];
      if(shown&&shown.sellerUid===uid)showAd(currentRoute().param,true)}
    if(currentRoute().name==="chats")renderChatList();
    if(currentRoute().name==="chat"&&state.currentChat){renderChatHead(state.currentChat,state.chatAd,otherParticipant(state.currentChat))}
    if(currentRoute().name==="seller"&&String(currentRoute().param)===String(uid))showSellerPage(uid);
  }).catch(function(){delete state.sellerProfiles[uid]});
}
var renderAdsTimer=null;
function scheduleRenderAds(){
  if(renderAdsTimer)return;
  renderAdsTimer=setTimeout(function(){renderAdsTimer=null;renderAds()},120);
}
function fetchSellerProfiles(){
  REAL_ADS.slice(0,12).forEach(function(ad){
    ensureProfile(ad.sellerUid,{ratingSum:ad.ratingSum,ratingCount:ad.ratingCount,photoURL:ad.sellerPhotoURL,name:ad.seller});
  });
}
var unsubRealAds=null,adsListenLimit=12,adsExpandTimer=null;
function expandAdsListener(){
  if(adsListenLimit>=120||!fbDb)return;
  adsListenLimit=120;listenRealAds();
}
var olderAdsCursorMs=0,olderAdsDone=false,olderAdsLoading=false,olderAdsScanned=0,catAdsFetched={};
function mergeExtraAds(list){
  var seen={};EXTRA_ADS.forEach(function(a){seen[String(a.id)]=1});
  (list||[]).forEach(function(a){if(a&&a.id&&!seen[String(a.id)]){EXTRA_ADS.push(a);seen[String(a.id)]=1}});
  if(EXTRA_ADS.length>900)EXTRA_ADS=EXTRA_ADS.slice(EXTRA_ADS.length-900);
  syncAds();
}
function fetchOlderAdsBatch(){
  if(!fbDb||olderAdsDone||olderAdsLoading)return Promise.resolve(0);
  olderAdsLoading=true;
  if(!olderAdsCursorMs){
    var all=REAL_ADS.concat(EXTRA_ADS),min=0;
    all.forEach(function(a){if(a.createdMs&&(!min||a.createdMs<min))min=a.createdMs});
    olderAdsCursorMs=min||Date.now();
  }
  var q=fbDb.collection("ads").orderBy("createdAt","desc")
    .startAfter(new Date(olderAdsCursorMs)).limit(120);
  return q.get().then(function(snap){
    var batch=[];
    snap.forEach(function(doc){batch.push(mapRealAd(doc))});
    olderAdsScanned+=batch.length;
    if(batch.length<120)olderAdsDone=true;
    batch.forEach(function(a){if(a.createdMs&&a.createdMs<olderAdsCursorMs)olderAdsCursorMs=a.createdMs});
    mergeExtraAds(batch);
    olderAdsLoading=false;
    return batch.length;
  }).catch(function(err){
    olderAdsLoading=false;
    try{console.error("[TrustSell] older ads",err&&err.code)}catch(e){}
    return 0;
  });
}
function searchMatchCount(){
  return ADS.filter(function(ad){
    if(sellerBlocked(ad.sellerUid)&&!isAdmin())return false;
    if(state.cat!=="all"&&ad.cat!==state.cat&&!adIdQuery(state.q))return false;
    if(filtersActive()&&!filterMatch(ad))return false;
    return state.q?searchScore(ad,state.q)>0:true;
  }).length;
}
function searchOlderAds(maxBatches){
  if(!fbDb||olderAdsDone||olderAdsLoading)return;
  var left=maxBatches||3;
  function step(){
    if(left--<=0||olderAdsDone){renderAds();return}
    fetchOlderAdsBatch().then(function(n){
      if(!n||olderAdsDone||searchMatchCount()>=20){renderAds();return}
      step();
    });
  }
  step();
}
var keywordAdsFetched={};
function fetchKeywordAds(q){
  if(!fbDb||!q)return;
  var tokens=buildSearchKeywords([q]).slice(0,30),key=tokens.join("|");
  if(!tokens.length||keywordAdsFetched[key])return;
  keywordAdsFetched[key]=1;
  fbDb.collection("ads").where("searchKeywords","array-contains-any",tokens).limit(60).get()
  .then(function(snap){var batch=[];snap.forEach(function(doc){batch.push(mapRealAd(doc))});mergeExtraAds(batch);renderAds();})
  .catch(function(){});
}
function fetchCategoryAds(cat){
  if(!fbDb||!cat||cat==="all"||catAdsFetched[cat])return;
  catAdsFetched[cat]=1;
  fbDb.collection("ads").where("cat","==",cat).limit(120).get()
  .then(function(snap){
    var batch=[];snap.forEach(function(doc){batch.push(mapRealAd(doc))});
    mergeExtraAds(batch);renderAds();
  }).catch(function(){});
}
function fetchAdByNumber(no){
  if(!fbDb||!no)return;
  fbDb.collection("ads").where("adNo","==",String(no)).limit(5).get()
  .then(function(snap){
    var batch=[];snap.forEach(function(doc){batch.push(mapRealAd(doc))});
    if(batch.length){mergeExtraAds(batch);renderAds()}
    else searchOlderAds(3);
  }).catch(function(){searchOlderAds(3)});
}
function olderAdsButtonHTML(){
  if(!(state.q||state.cat!=="all"||filtersActive())||olderAdsDone)return "";
  return '<div class="ads-more"><p>'+(olderAdsLoading?"Searching older ads…"
    :"Older ads are searched page by page so the site stays fast.")+'</p>'
    +'<button class="btn ghost-violet" '+(olderAdsLoading?"disabled ":"")
    +'onclick="searchOlderAds(5)">Search older ads</button></div>';
}
function listenRealAds(){
  if(unsubRealAds){try{unsubRealAds()}catch(e){}unsubRealAds=null}
  unsubRealAds=fbDb.collection("ads").orderBy("createdAt","desc").limit(adsListenLimit).onSnapshot(function(snap){
    var firstLoad=!state.adsLoaded;
    REAL_ADS=[];snap.forEach(function(doc){REAL_ADS.push(mapRealAd(doc))});
    state.adsLoaded=true;state.adsError="";state.adsRetryCount=0;syncAds();try{localStorage.setItem("ts-ads-cache-v2",JSON.stringify(REAL_ADS.slice(0,24).map(function(a){var c=Object.assign({},a);c.imgs=[];c.videoURL="";c.img=c.thumb||(a.img&&a.img.indexOf("data:")!==0?a.img:"");return c})))}catch(e){} renderCats();
    if(firstLoad)renderAds();else scheduleRenderAds();
    renderShops();fetchSellerProfiles();maybeShowRoutedAd();checkPriceDrops();checkSavedSearches();checkFollowedSellers();renderTrending();renderRecentSearches();
    writeProfileStatsCache();refreshProfileIfOpen();
    setFbStatus("");
    if(adsListenLimit<120&&snap.size>=adsListenLimit&&!adsExpandTimer){
      var conn=navigator.connection||{},slowNet=conn.saveData||/2g|3g/.test(conn.effectiveType||"");
      if(!slowNet)adsExpandTimer=setTimeout(function(){adsExpandTimer=null;expandAdsListener()},10000);
    }
  },function(err){
    showAdsConnectError(fbErrorMessage(err,"firestore"))});
}
var adsLoadStart=Date.now(),adsErrorTimer=null;
function adsErrorVisible(){return Date.now()-adsLoadStart>10000||state.adsRetryCount>=3}
function showAdsConnectError(msg){
  state.adsError=msg;
  if(!REAL_ADS.length)state.adsLoaded=adsErrorVisible();
  renderAds();
  if(adsErrorVisible()){
    setFbStatus(REAL_ADS.length?"Showing saved ads \u2014 reconnecting\u2026":msg,"err");
  }else{
    setFbStatus("");
    if(!adsErrorTimer)adsErrorTimer=setTimeout(function(){adsErrorTimer=null;
      if(state.adsError)showAdsConnectError(state.adsError)},
      Math.max(600,10050-(Date.now()-adsLoadStart)));
  }
  scheduleAdsRetry();
}
var adsRetryTimer=null;
function scheduleAdsRetry(){
  if(adsRetryTimer||state.adsRetryCount>=4)return;
  var delay=[2500,5000,10000,20000][state.adsRetryCount]||20000;
  adsRetryTimer=setTimeout(function(){adsRetryTimer=null;retryAdsConnection(true)},delay);
}
function retryAdsConnection(auto){
  if(!auto){state.adsRetryCount=0;adsLoadStart=Date.now()}
  state.adsRetryCount++;
  state.adsError="";if(!REAL_ADS.length)state.adsLoaded=false;
  renderAds();setFbStatus("","");
  ensureFirebase().then(function(){
    if(state.fbReady){try{listenRealAds()}catch(e){scheduleAdsRetry()}}
  }).catch(function(){
    showAdsConnectError("Could not connect. Check your internet and tap Retry.")});
}
function listenFeaturedAds(){
  fbDb.collection("ads").where("adminRank",">",0).orderBy("adminRank","asc").limit(12)
  .onSnapshot(function(snap){
    FEATURED_ADS=[];snap.forEach(function(doc){FEATURED_ADS.push(mapRealAd(doc))});
    syncAds();scheduleRenderAds();fetchSellerProfiles();maybeShowRoutedAd();
    refreshProfileIfOpen();
  },function(err){
    try{console.error("[TrustSell] featured ads",err&&err.code,err&&err.message)}catch(e){}
  });
}

function listenPromoAds(){
  fbDb.collection("ads").where("promoUntilMs",">",Date.now())
    .orderBy("promoUntilMs","asc").limit(60)
  .onSnapshot(function(snap){
    PROMO_ADS=[];snap.forEach(function(doc){PROMO_ADS.push(mapRealAd(doc))});
    syncAds();scheduleRenderAds();fetchSellerProfiles();maybeShowRoutedAd();
    refreshProfileIfOpen();
  },function(err){
    try{console.error("[TrustSell] promotion ads",err&&err.code,err&&err.message)}catch(e){}
  });
}
function listenMyAds(){
  if(!state.user||!fbDb)return;
  var uid=state.user.uid;
  if(state.unsubMyAds&&state.myAdsOwnerUid===uid)return;
  if(state.unsubMyAds)state.unsubMyAds();
  if(state.myAdsOwnerUid!==uid){state.myAds=[];state.myAdsLoaded=false}
  state.myAdsOwnerUid=uid;
  state.unsubMyAds=fbDb.collection("ads").where("sellerUid","==",uid).limit(100)
  .onSnapshot(function(snap){
    if(!state.user||state.user.uid!==uid)return;
    state.myAds=[];snap.forEach(function(doc){state.myAds.push(mapRealAd(doc))});
    state.myAds.sort(function(a,b){return (b.createdMs||0)-(a.createdMs||0)});
    state.myAdsLoaded=true;
    syncAds();writeProfileStatsCache();refreshProfileIfOpen();
    if(currentRoute().name==="ad")maybeShowRoutedAd();
  },function(err){
    if(!state.user||state.user.uid!==uid)return;
    state.myAdsLoaded=false;
    try{console.error("[TrustSell] my ads",err&&err.code,err&&err.message)}catch(e){}
    refreshProfileIfOpen();
  });
}
function clearMyAds(){
  if(state.unsubMyAds){state.unsubMyAds();state.unsubMyAds=null}
  state.myAds=[];state.myAdsLoaded=false;state.myAdsOwnerUid="";
}
var shopsRetryCount=0,shopsUnsub=null;
function retryShopsLoad(){
  shopsLoadFailed=false;shopsLoadStarted=Date.now();shopsRetryCount=0;
  renderShops();renderShops("shopsDirGrid");
  if(fbDb)listenRealShops();
  else{shopsLoadFailed=true;renderShops();renderShops("shopsDirGrid")}
}
function listenRealShops(){
  if(!fbDb){shopsLoadFailed=true;return}
  shopsLoadStarted=Date.now();
  if(shopsUnsub){try{shopsUnsub()}catch(e){}shopsUnsub=null}
  shopsUnsub=fbDb.collection("shops").orderBy("createdAt","desc").limit(30).onSnapshot(function(snap){
    shopsRetryCount=0;shopsLoadFailed=false;
    REAL_SHOPS=[];snap.forEach(function(doc){REAL_SHOPS.push(mapRealShop(doc))});shopsLoaded=true;
    syncShops();try{localStorage.setItem("ts-shops-cache-v1",JSON.stringify(REAL_SHOPS.slice(0,12).map(function(sh){var c=Object.assign({},sh);["img","banner","photoURL"].forEach(function(k){if(c[k]&&String(c[k]).indexOf("data:")===0&&String(c[k]).length>80000)c[k]=k==="img"?"img/property.svg":""});return c})))}catch(e){} renderShops();scheduleRenderAds();
    if(currentRoute().name==="seller")showSellerPage(currentRoute().param);
    if(currentRoute().name==="ad")maybeShowRoutedAd();
  },function(err){
    try{console.error("[TrustSell] shops",err&&err.code)}catch(e){}
    if(shopsRetryCount<3){shopsRetryCount++;
      setTimeout(function(){if(fbDb)listenRealShops()},3000*shopsRetryCount)}
    else{shopsLoadFailed=true;renderShops();renderShops("shopsDirGrid")}
  });
}
var fbPersistenceReady=null,fbPersistenceDone=false,fbCacheReady=null,fbCacheSettled=false;
function startFbListeners(){
  if(state.fbListeners)return;
  state.fbListeners=true;
  fbAuth.onAuthStateChanged(function(user){handleAuthState(user).catch(function(err){
    if(recoverFirestoreCacheOnce(err))return;
    if(err&&(err.code==="already-exists"||err.code==="firestore/already-exists"))return;
    setFbStatus(fbErrorMessage(err,"firestore"),"err")})});
  if(fbAuth.getRedirectResult)fbAuth.getRedirectResult().then(function(result){
    if(result&&result.user){state.authBusy=false;clearGoogleIntent();clearGoogleRedirectFailed();toast("Logged in \u2713 Welcome to Trust Sell");
      if(typeof linkPendingToUser==="function")
        linkPendingToUser(result.user).then(function(r){
          if(typeof noteLinkResult==="function")noteLinkResult(r)}).catch(function(){});
      return}
    if(!readGoogleIntent())return;
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      if(state.user||(fbAuth&&fbAuth.currentUser)){clearInterval(iv);clearGoogleIntent();clearGoogleRedirectFailed();return}
      if(!readGoogleIntent()){clearInterval(iv);return}
      if(tries<8)return;
      clearInterval(iv);clearGoogleIntent();markGoogleRedirectFailed();
      var msg="Login did not finish. Tap Continue with Google or Facebook again, or log in with email.";
      setFbStatus(msg,"err");toast(msg);
      if($("authError"))showFormError("authError",msg);
      if($("adminAuthError"))showFormError("adminAuthError",msg);
    },1000);
  }).catch(function(err){
    clearGoogleIntent();
    if(err&&err.code==="auth/account-exists-with-different-credential"
       &&typeof handleAccountExists==="function"){
      handleAccountExists(err,"","authError");return}
    var msg=fbErrorMessage(err,"auth");
    setFbStatus(msg,"err");toast(msg);
    if($("authError"))showFormError("authError",msg);
    if($("adminAuthError"))showFormError("adminAuthError",msg);
  });
  listenRealAds();listenPromo();listenHomeBanner();
  setTimeout(function(){listenRealShops();listenFeaturedAds()},1200);  
}
function initFirebase(){
  if(state.fbReady)return true;
  if(typeof firebase==="undefined"||!firebase.auth||!firebase.firestore){
    return false}
  try{
    if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
    fbAuth=firebase.auth();fbDb=firebase.firestore();state.fbReady=true;
    if(firebase.auth.Auth&&firebase.auth.Auth.Persistence){
      fbPersistenceReady=fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function(){
        return fbAuth.setPersistence(firebase.auth.Auth.Persistence.SESSION)}).catch(function(){});
    }else fbPersistenceReady=Promise.resolve();
    Promise.resolve(fbPersistenceReady).then(function(){fbPersistenceDone=true});
    try{fbCacheReady=fbDb.enablePersistence({synchronizeTabs:true}).catch(function(){})}
    catch(e){fbCacheReady=Promise.resolve()}
    var started=false;
    var startOnce=function(){if(started)return;started=true;startFbListeners()};
    /* Offline cache must settle before any Firestore listener or login
       profile read, otherwise Firestore can fail with an internal
       assertion and block Google/email login. */
    Promise.resolve(fbCacheReady).then(function(){fbCacheSettled=true;startOnce()});
    setTimeout(startOnce,5000);
    return true;
  }catch(err){state.fbReady=false;state.authResolved=true;setFbStatus(fbErrorMessage(err,"firebase"),"err");return false}
}
async function waitPersistence(){
  /* Once ready, do not wait for persistence again on
     every sign-in; that made sign-in slow. */
  if(fbPersistenceReady&&!fbPersistenceDone){
    try{await withTimeout(fbPersistenceReady,"auth")}catch(ignore){}}
  if(fbCacheReady&&!fbCacheSettled){
    try{await withTimeout(fbCacheReady,"firestore",5000)}catch(ignore){}
    fbCacheSettled=true}
}
var fbLoadPromise=null;
function loadFbScript(src){
  return new Promise(function(resolve,reject){
    var sc=document.createElement("script");sc.src=src;sc.async=false;
    var timer=setTimeout(function(){reject(new Error("Firebase SDK load timeout: "+src))},15000);
    sc.onload=function(){clearTimeout(timer);resolve()};
    sc.onerror=function(){clearTimeout(timer);reject(new Error("Firebase SDK file did not load: "+src))};
    document.head.appendChild(sc);
  });
}
async function ensureFirebase(){
  if(state.fbReady)return true;
  if(initFirebase())return true;
  if(!fbLoadPromise){
    fbLoadPromise=(async function(){
      var base="https://www.gstatic.com/firebasejs/10.12.5/";
      var files=["firebase-app-compat.js","firebase-auth-compat.js","firebase-firestore-compat.js","firebase-messaging-compat.js"];
      await Promise.all(files.map(function(f){return loadFbScript(base+f)}));
      if(!initFirebase())throw new Error("Firebase SDK loaded but did not initialize");
    })().catch(function(err){fbLoadPromise=null;throw err});
  }
  await fbLoadPromise;
  return state.fbReady;
}
function verifiedBadge(size){return '<svg width="'+(size||15)+'" height="'+(size||15)+'" viewBox="0 0 24 24" fill="#16a34a" aria-label="Verified by Trust Sell" style="vertical-align:-2px"><title>Verified by Trust Sell</title><path d="M12 1.8 14.5 4l3.3-.3 1 3.2 3 1.5-1.3 3.1 1.3 3.1-3 1.5-1 3.2-3.3-.3L12 22.2 9.5 20l-3.3.3-1-3.2-3-1.5L3.5 12 2.2 8.9l3-1.5 1-3.2 3.3.3z" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="m8.8 12.2 2.2 2.2 4.2-4.5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function hasVerifiedTick(x){return !!(x&&(x.verifiedTick===true||x.adminGrantedTick===true||x.subscriptionActive===true||x.subscription==="active"))}
function tickHTML(x,size){return hasVerifiedTick(x)?" "+verifiedBadge(size||14):""}
function avatarHTML(name,photoURL,style){
  var initial=esc(String(name||"S").trim().charAt(0).toUpperCase()||"S");
  return '<span class="avatar"'+(style?' style="'+style+'"':'')+'>'+initial
    +(photoURL?'<img loading="lazy" decoding="async" src="'+esc(photoURL)+'" alt="'+esc(name||"Profile picture")+'" onerror="this.remove()">':"")+'</span>';
}
function locLabel(ad){
  var area=String((ad&&ad.area)||"").trim(),city=String((ad&&ad.city)||"").trim();
  if(!area)return city;
  if(!city)return area;
  var escCity=city.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  var cleaned=area.replace(new RegExp("\\b"+escCity+"\\b","gi")," ")
    .replace(/\s*,\s*/g,", ").replace(/,\s*,/g,",")
    .replace(/^[,\s]+|[,\s]+$/g,"").replace(/\s+/g," ").trim();
  if(!cleaned)return city;
  cleaned=cleaned.charAt(0).toUpperCase()+cleaned.slice(1);
  return cleaned+", "+city}
function renderHeaderAvatar(){
  var btn=$("headerProfileBtn"),nav=$("bottomProfileAvatar"),u=state.user;
  var person='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/></svg>';
  if(btn){
    btn.classList.toggle("has-photo",!!(u&&u.photoURL));
    btn.innerHTML=u?(esc(String(u.name||"S").trim().charAt(0).toUpperCase())
      +(u.photoURL?'<img src="'+esc(u.photoURL)+'" alt="Your profile picture" onerror="this.remove()">':"")):person;
    btn.setAttribute("aria-label",u?("Account: "+(u.name||"Profile")):"Account / Profile");
  }
  if(nav){
    nav.classList.remove("has-initial");
    nav.innerHTML=person;
  }
}
function pinSvg(c){return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+(c||"currentColor")+'" stroke-width="2.2"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>'}

