/* Sign-in and account screens. */
"use strict";
/* account / Firebase Auth / profile */
function cityOptions(selected){return Object.keys(CITIES).map(function(c){
  return '<option'+(c===selected?' selected':'')+'>'+c+'</option>'}).join("")}
function openLogin(type,mode){
  try{var r0=currentRoute();
    state.guestReturn=(r0.name==="ad"||r0.name==="seller")?location.hash:"";
  }catch(e){state.guestReturn=""}
  state.pendingAction=null;
  state.loginType=(type==="shop")?"shop":"personal";
  state.shopSignupContext=state.loginType==="shop";
  state.authMode=mode||"create";state.authView="welcome";
  if(pendingSignup()||accountIncomplete(state.user)){navigate("#/profile");return}
  if(state.user&&state.authMode==="login"){navigate("#/profile");return}
  navigate(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
}
function openShopSignup(){
  state.loginType="shop";state.shopSignupContext=true;
  state.authMode="create";state.authView="email";state.authStep="";
  if(pendingSignup()||accountIncomplete(state.user)){navigate("#/profile");return}
  navigate("#/signup/shop");
  setTimeout(function(){
    if(currentRoute().name==="signup")showLoginScreen("create","shop")},0);
}
function showLoginScreen(mode,type){
  if(type==="shop"||type==="personal"){state.loginType=type;state.shopSignupContext=type==="shop"}
  else if(mode==="login"){state.shopSignupContext=false;state.loginType="personal"}
  state.authMode=mode;
  if(state.authView!=="email")state.authView="welcome";
  if(pendingSignup()||accountIncomplete(state.user)){renderLogin();showScreen("ovLogin");setActiveNav("profile");return}
  if(state.user&&mode==="login"){navigate("#/profile");return}
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
function setAuthMode(mode){
  if(pendingSignup()||accountIncomplete(state.user)){renderLogin();return}
  if(mode==="login"){state.shopSignupContext=false;state.loginType="personal"}
  state.authMode=mode;state.authStep="";state.authView="email";
  replaceHash(mode==="login"?"#/login":"#/signup/"+state.loginType);renderLogin()}
function setLoginType(type){
  var typed={};
  ["lName","lAddr","lTiming","lMobile","lEmail"].forEach(function(id){if($(id))typed[id]=$(id).value});
  if($("lCity"))typed.lCity=$("lCity").value;
  state.loginType=type;state.shopSignupContext=type==="shop";
  if(currentRoute().name==="signup")replaceHash("#/signup/"+type);
  if(state.user&&state.user.profileMissing)renderCompleteProfile();else renderLogin();
  Object.keys(typed).forEach(function(id){if($(id))$(id).value=typed[id]});
}
function accountTypeTabs(){
  var t=state.loginType;
  return '<div class="tabs">'
   +'<button type="button" class="tab'+(t==="personal"?" active":"")+'" onclick="setLoginType(\'personal\')"><b>Personal Account</b><small> For selling your own items.</small></button>'
   +'<button type="button" class="tab'+(t==="shop"?" active":"")+'" onclick="setLoginType(\'shop\')"><b>Shop Account</b><small> Shop page and map location for your shop.</small></button>'
   +'</div>';
}
function profileFields(u){
  u=u||{};var t=state.loginType;
  return (t==="shop"
     ?'<div class="field"><label class="f">Shop name</label><input class="inp" id="lName" placeholder="e.g. City Mobile Hub" value="'+esc(u.name||"")+'" required></div>'
      +'<div class="field"><label class="f">Shop address</label><input class="inp" id="lAddr" placeholder="Shop no, market, area" value="'+esc(u.addr||"")+'" required></div>'
      +'<div class="field"><label class="f">City</label><select class="inp" id="lCity">'+cityOptions(u.city||state.city)+'</select></div>'
      +'<div class="field"><label class="f">Shop timing</label><input class="inp" id="lTiming" placeholder="11 AM – 10 PM" value="'+esc(u.timing||"")+'" required></div>'
      +'<div class="field field-wide">'+shopPinButtonHTML(u,"signup")+'</div>'
     :'<div class="field"><label class="f">Your name</label><input class="inp" id="lName" placeholder="Full name" value="'+esc(u.name||"")+'" required autocomplete="name"></div>'
      +'<div class="field"><label class="f">City</label><select class="inp" id="lCity">'+cityOptions(u.city||state.city)+'</select></div>')
   +'<div class="field"><label class="f">Mobile number&nbsp;<span style="color:var(--muted);font-weight:600">(optional)</span></label>'
   +'<input class="inp" id="lMobile" inputmode="tel" placeholder="03XX-XXXXXXX" value="'+esc(u.profileSaved?(u.mobile||""):"")+'" pattern="[0-9+\\- ]{0,15}" autocomplete="off"></div>'
   +'<div class="field">'+profilePhotoField(u)+'</div>';
}
function profilePhotoField(u){
  u=u||{};var shop=state.loginType==="shop";
  var preview=state.pendingProfilePhotoURL||u.photoURL||"";
  var name=u.name||(shop?"Shop":"Profile");
  return '<div class="photo-pick"><button type="button" class="photo-pick-btn" onclick="document.getElementById(\'lPhoto\').click()">'
   +'<span id="lPhotoPreview">'+avatarHTML(name,preview,"width:58px;height:58px;font-size:22px")+'</span>'
   +'<span class="photo-pick-copy"><b>'+(shop?"Shop picture / logo (optional)":"Profile picture (optional)")+'</b>'
   +'<small>'+(shop?"Add a shop picture or logo \u2014 optional. Without one, the first letter of your shop name is shown. You can add or change it later from your profile."
                    :"Add your picture \u2014 optional. Without one, the first letter of your name is shown. You can add or change it later from your profile.")+'</small></span>'
   +'<span class="pick-cta" id="lPhotoCta">'+(preview?"Change":"Add photo")+'</span></button>'
   +'<input type="file" id="lPhoto" accept="image/*" hidden onchange="previewProfilePhoto(this)"></div>';
}
function googleBtnHTML(context,plain){
  return (plain?"":'<div class="auth-divider">or</div>')
   +'<button type="button" class="btn google-btn" onclick="signInWithGoogle(\''+context+'\',this)">'
   +'<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>'
   +'Continue with Google</button>';
}
function saveGoogleIntent(context,persistent){
  var payload=JSON.stringify({
    context:context,loginType:state.loginType,authMode:state.authMode,
    pendingAction:state.pendingAction||null,ts:Date.now(),
    redirect:!!persistent});
  try{sessionStorage.setItem("ts-google-intent",payload)}catch(e){}
  if(persistent){try{localStorage.setItem("ts-google-intent",payload)}catch(e){}}
}
function readGoogleIntent(){
  var raw=null;
  try{raw=sessionStorage.getItem("ts-google-intent")}catch(e){}
  if(!raw){try{raw=localStorage.getItem("ts-google-intent")}catch(e){}}
  if(!raw)return null;
  try{var intent=JSON.parse(raw);
    if(intent&&intent.ts&&Date.now()-intent.ts>15*60*1000){clearGoogleIntent();return null}
    return intent}catch(e){return null}
}
function clearGoogleIntent(){
  try{sessionStorage.removeItem("ts-google-intent")}catch(e){}
  try{localStorage.removeItem("ts-google-intent")}catch(e){}
}
function markGoogleRedirectFailed(){
  try{localStorage.setItem("ts-google-redirect-failed",String(Date.now()))}catch(e){}
}
function googleRedirectFailedRecently(){
  try{var t=Number(localStorage.getItem("ts-google-redirect-failed")||0);
    return t>0&&Date.now()-t<10*60*1000}catch(e){return false}
}
function clearGoogleRedirectFailed(){
  try{localStorage.removeItem("ts-google-redirect-failed")}catch(e){}
}
function isGoogleUser(fbUser){
  return !!(fbUser&&fbUser.providerData&&fbUser.providerData.some(function(p){
    return p&&p.providerId==="google.com"}));
}
function isSocialUser(fbUser){
  return !!(fbUser&&fbUser.providerData&&fbUser.providerData.some(function(p){
    return p&&(p.providerId==="google.com"||p.providerId==="facebook.com")}));
}
function isSocialProfile(u){
  return !!(u&&(u.authProvider==="google.com"||u.authProvider==="facebook.com"));
}

/* Account linking: same email on Google and Facebook must stay
   one Trust Sell account. Firebase stops the second provider
   with account-exists; we keep that credential in memory only
   (never stored), ask the user to log in with the first
   provider, then link the second one to the same account. */
var pendingLinkCredential=null,pendingLinkProvider="",pendingLinkEmail="";
function providerDisplayName(id){
  return id==="facebook.com"?"Facebook":id==="google.com"?"Google":"Email";
}
function savePendingLink(providerId,email,credential){
  pendingLinkProvider=providerId||"";pendingLinkEmail=email||"";
  pendingLinkCredential=credential||null;
  try{sessionStorage.setItem("ts-pending-link",JSON.stringify(
    {providerId:pendingLinkProvider,email:pendingLinkEmail,ts:Date.now()}))}catch(e){}
}
function readPendingLinkIntent(){
  if(pendingLinkProvider)
    return{providerId:pendingLinkProvider,email:pendingLinkEmail};
  try{
    var raw=sessionStorage.getItem("ts-pending-link");
    if(!raw)return null;
    var intent=JSON.parse(raw);
    if(!intent||!intent.providerId||Date.now()-Number(intent.ts||0)>30*60*1000){
      sessionStorage.removeItem("ts-pending-link");return null}
    return intent;
  }catch(e){return null}
}
function clearPendingLink(){
  pendingLinkCredential=null;pendingLinkProvider="";pendingLinkEmail="";
  try{sessionStorage.removeItem("ts-pending-link")}catch(e){}
  removeLinkAccountBox();
}
function removeLinkAccountBox(){
  var box=document.getElementById("linkAccountBox");
  if(box)box.remove();
}
function credentialFromAuthError(err,providerId){
  try{
    var cls=providerId==="facebook.com"
      ?firebase.auth.FacebookAuthProvider:firebase.auth.GoogleAuthProvider;
    if(cls&&cls.credentialFromError){
      var cred=cls.credentialFromError(err);
      if(cred)return cred;
    }
  }catch(e){}
  return (err&&err.credential)||null;
}
function emailFromAuthError(err){
  return String((err&&(err.email||(err.customData&&err.customData.email)))||"")
    .trim().toLowerCase();
}
async function handleAccountExists(err,attemptedProviderId,errId){
  errId=errId||"authError";
  var credential=credentialFromAuthError(err,attemptedProviderId);
  if(!attemptedProviderId&&credential)attemptedProviderId=credential.providerId||"";
  var email=emailFromAuthError(err);
  savePendingLink(attemptedProviderId,email,credential);
  var methods=[];
  if(email&&fbAuth&&fbAuth.fetchSignInMethodsForEmail){
    try{methods=await withTimeout(
      fbAuth.fetchSignInMethodsForEmail(email),"auth")||[]}catch(e){}
  }
  var hasGoogle=methods.indexOf("google.com")>=0;
  var hasFacebook=methods.indexOf("facebook.com")>=0;
  var hasPassword=methods.indexOf("password")>=0;
  var attemptedName=providerDisplayName(attemptedProviderId);
  /* fetchSignInMethodsForEmail can return [] when email
     enumeration protection is on. Then default to Google+Email,
     but never to the provider that just failed: offering it as
     Step 1 sends the user round in a loop. */
  var methodsKnown=methods.length>0;
  var firstName=hasGoogle?"Google":hasFacebook?"Facebook"
    :hasPassword?"Email and password"
    :attemptedProviderId==="google.com"?"Email":"Google or Email";
  var msg="Your Trust Sell account already exists"
    +(email?" with "+email:"")+". It was made with "+firstName
    +", so "+attemptedName+" cannot open it directly yet. "
    +"Tap Step 1 below and log in with "+firstName
    +" \u2014 "+attemptedName+" will link to the same account automatically. "
    +"Next time Continue with "+attemptedName
    +" will open the same account. No new account will be made.";
  if(!$("authError")&&typeof showLoginScreen==="function")
    showLoginScreen("login","personal");
  showFormError(errId,msg);setFbStatus(msg,"err");
  toast("Account already exists \u2014 log in with "+firstName
    +" first, "+attemptedName+" will link to the same account");
  removeLinkAccountBox();
  var errEl=$(errId);
  if(!errEl||!errEl.parentNode)return;
  var buttons="";
  if(attemptedProviderId!=="google.com"
     &&(hasGoogle||!methodsKnown))
    buttons+='<button type="button" class="btn google-btn" '
      +'onclick="signInWithGoogle(\'user\',this)">Step 1: Continue with Google'
      +' and link '+attemptedName+'</button>';
  if(hasFacebook&&attemptedProviderId!=="facebook.com")
    buttons+='<button type="button" class="btn auth-choice-btn" '
      +'onclick="signInWithFacebook(this)">Step 1: Continue with Facebook'
      +' and link '+attemptedName+'</button>';
  if(hasPassword||!methodsKnown)
    buttons+='<button type="button" class="btn auth-choice-btn" '
      +'onclick="openEmailLoginForLink()">Step 1: Log in with Email'
      +' and link '+attemptedName+'</button>';
  buttons+='<button type="button" class="auth-guest" '
    +'onclick="cancelPendingLink()">Not now — do not link '
    +attemptedName+'</button>';
  var box=document.createElement("div");
  box.id="linkAccountBox";box.style.marginTop="12px";
  box.innerHTML=buttons;
  errEl.parentNode.insertBefore(box,errEl.nextSibling);
}
function cancelPendingLink(){
  clearPendingLink();
  toast("Linking cancelled — you can log in with your usual method");
}
function openEmailLoginForLink(){
  var intent=readPendingLinkIntent();
  var email=(intent&&intent.email)||pendingLinkEmail||"";
  var name=providerDisplayName(intent&&intent.providerId);
  openAuthChoice("login");
  if($("lEmail")&&email)$("lEmail").value=email;
  showFormError("authError","Log in with your email and password below \u2014 "
    +name+" will link to this same account automatically.");
  if($("lPassword"))$("lPassword").focus();
}
async function linkPendingToUser(fbUser){
  var intent=readPendingLinkIntent();
  if(!fbUser||!intent||!intent.providerId)return{};
  var name=providerDisplayName(intent.providerId);
  var already=fbUser.providerData&&fbUser.providerData.some(function(p){
    return p&&p.providerId===intent.providerId});
  if(already){clearPendingLink();return{already:name}}
  if(!pendingLinkCredential||pendingLinkProvider!==intent.providerId)
    return{needsPopup:intent.providerId};
  try{
    await withTimeout(fbUser.linkWithCredential(pendingLinkCredential),"auth");
    clearPendingLink();
    return{linked:name};
  }catch(err){
    var code=(err&&err.code)||"";
    if(code==="auth/provider-already-linked"){
      clearPendingLink();return{already:name}}
    if(code==="auth/credential-already-in-use"){
      clearPendingLink();
      return{error:name+" is already linked to another Trust Sell account, "
        +"so it was not linked here."};
    }
    if(code==="auth/invalid-credential"||code==="auth/user-mismatch"
       ||code==="auth/credential-already-in-use"){
      clearPendingLink();
      return{error:name+" could not be linked to this account. "
        +"Log in with "+name+" once and follow the linking steps again."};
    }
    return{needsPopup:intent.providerId};
  }
}
function showLinkProviderPrompt(providerId){
  var name=providerDisplayName(providerId);
  var old=document.getElementById("linkProviderPrompt");
  if(old)old.remove();
  var box=document.createElement("div");
  box.id="linkProviderPrompt";box.setAttribute("role","dialog");
  box.style.cssText="position:fixed;left:12px;right:12px;"
    +"bottom:calc(98px + env(safe-area-inset-bottom,0px));z-index:220;"
    +"max-width:420px;margin:0 auto;background:#fff;"
    +"border:1px solid #ddd6ee;border-radius:16px;padding:16px;"
    +"box-shadow:0 24px 60px rgba(23,19,33,.22)";
  box.innerHTML='<b style="display:block;font-size:16px">Link '+name
    +' to this same account?</b>'
    +'<small style="display:block;color:var(--muted);line-height:1.5;'
    +'margin-top:4px">One last tap \u2014 after this, Continue with '+name
    +' will open this same account. No new account will be made.</small>'
    +'<button type="button" class="btn primary" style="width:100%;'
    +'margin-top:14px;min-height:48px" onclick="linkProviderWithPopup(\''
    +providerId+'\',this)">Link '+name+' now</button>'
    +'<button type="button" class="auth-guest" '
    +'onclick="dismissLinkProviderPrompt()">Not now</button>';
  document.body.appendChild(box);
}
function dismissLinkProviderPrompt(){
  clearPendingLink();
  var box=document.getElementById("linkProviderPrompt");
  if(box)box.remove();
}
async function linkProviderWithPopup(providerId,btn){
  var name=providerDisplayName(providerId);
  if(btn){btn.disabled=true;btn.textContent="Opening "+name+"\u2026"}
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again.");
    var provider=providerId==="facebook.com"
      ?new firebase.auth.FacebookAuthProvider()
      :new firebase.auth.GoogleAuthProvider();
    if(providerId==="facebook.com")provider.addScope("email");
    await fbUser.linkWithPopup(provider);
    clearPendingLink();
    var box=document.getElementById("linkProviderPrompt");
    if(box)box.remove();
    toast(name+" linked \u2713 Next time Continue with "+name
      +" will open this same account");
  }catch(err){
    var code=(err&&err.code)||"";
    if(code==="auth/provider-already-linked"){
      clearPendingLink();
      var old=document.getElementById("linkProviderPrompt");
      if(old)old.remove();
      toast(name+" is already linked to this account \u2713");
      return;
    }
    if(code==="auth/popup-closed-by-user"
       ||code==="auth/cancelled-popup-request"
       ||code==="auth/credential-already-in-use"){
      clearPendingLink();
      var prompt=document.getElementById("linkProviderPrompt");
      if(prompt)prompt.remove();
      toast(code==="auth/credential-already-in-use"
        ?name+" is already linked to another Trust Sell account."
        :name+" linking cancelled — your account is unchanged");
      return;
    }
    var msg=name+" was not linked. Tap Link "+name+" now and try again.";
    toast(msg);
    if(btn&&document.body.contains(btn)){
      btn.disabled=false;btn.textContent="Link "+name+" now"}
  }
}
function noteLinkResult(result){
  if(!result)return;
  if(result.linked)
    toast(result.linked+" linked \u2713 Next time Continue with "
      +result.linked+" will open this same account");
  else if(result.error)toast(result.error);
  else if(result.needsPopup)showLinkProviderPrompt(result.needsPopup);
}
function isInAppBrowser(){
  return /FBAN|FBAV|Instagram|WhatsApp|Line\/|MicroMessenger|;\s*wv\)/i.test(navigator.userAgent||"");
}
async function googleRedirect(provider,context,btn,errId){
  saveGoogleIntent(context,true);
  toast("Opening Google \u2014 select your account, you will come back to Trust Sell");
  if(btn&&document.body.contains(btn)){btn.disabled=true;btn.textContent="Opening Google\u2026"}
  try{await fbAuth.signInWithRedirect(provider)}
  catch(err){
    state.authBusy=false;clearGoogleIntent();
    var msg=fbErrorMessage(err,"auth");
    showFormError(errId,msg);setFbStatus(msg,"err");
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Google"}
  }
}
async function signInWithGoogle(context,btn){
  var errId=context==="admin"?"adminAuthError":"authError";
  showFormError(errId,"");removeLinkAccountBox();
  if(isInAppBrowser()){
    var inAppMsg="Google login does not work in this app browser. Open Trust Sell in Chrome, or log in with email here.";
    showFormError(errId,inAppMsg);setFbStatus(inAppMsg,"err");toast(inAppMsg);return;
  }
  if(btn){btn.disabled=true;btn.dataset.label=btn.innerHTML;btn.textContent="Opening Google\u2026"}
  /* Dialog */
  var readyFast=!!(state.fbReady&&fbAuth&&fbDb);
  if(!readyFast){
    try{await withTimeout(ensureFirebase(),"sdk");await waitPersistence()}
    catch(loadErr){
      var loadMsg=fbErrorMessage(loadErr,"sdk");
      showFormError(errId,loadMsg);setFbStatus(loadMsg,"err");
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Google"}
      return;
    }
  }
  saveGoogleIntent(context);
  var linkIntent=readPendingLinkIntent();
  if(context!=="admin"&&linkIntent&&linkIntent.providerId==="google.com"
     &&fbAuth.currentUser){
    state.authBusy=true;
    try{
      var gProvider=new firebase.auth.GoogleAuthProvider();
      await fbAuth.currentUser.linkWithPopup(gProvider);
      clearPendingLink();
      await finishGoogleLogin(fbAuth.currentUser,context,"Google");
      toast("Google linked \u2713 Next time Continue with Google will open this same account");
    }catch(linkErr){
      state.authBusy=false;
      var lcode=(linkErr&&linkErr.code)||"";
      if(lcode==="auth/provider-already-linked"
         ||lcode==="auth/credential-already-in-use"
         ||lcode==="auth/popup-closed-by-user"
         ||lcode==="auth/cancelled-popup-request")clearPendingLink();
      var linkMsg=lcode==="auth/provider-already-linked"
        ?"Google is already linked to this account."
        :fbErrorMessage(linkErr,"auth");
      showFormError(errId,linkMsg);toast(linkMsg);
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Google"}
    }
    return;
  }
  var provider=new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({prompt:"select_account"});
  state.authBusy=true;
  /* Login */
  try{
    var cred=await Promise.race([
      fbAuth.signInWithPopup(provider),
      new Promise(function(resolve,reject){setTimeout(function(){
        var e=new Error("Google popup did not finish");e.code="trustsell/popup-timeout";reject(e)},30000)})
    ]);
    await finishGoogleLogin(cred.user,context,"Google");
  }catch(err){
    if(recoverFirestoreCacheOnce(err)){
      showFormError(errId,fbErrorMessage(err,"firestore"));return;
    }
    var code=(err&&err.code)||"";
    if(code==="auth/account-exists-with-different-credential"&&context!=="admin"){
      state.authBusy=false;clearGoogleIntent();
      await handleAccountExists(err,"google.com",errId);
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Google"}
      return;
    }
    if(code==="auth/popup-closed-by-user"||code==="auth/cancelled-popup-request"
       ||code==="trustsell/popup-timeout"){
      state.authBusy=false;clearGoogleIntent();
      var cancelMsg="Google login cancelled — tap Continue with Google again, or log in with Email.";
      showFormError(errId,cancelMsg);toast(cancelMsg);
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Google"}
      return;
    }
    if(code.indexOf("auth/popup-")===0
       ||code==="auth/operation-not-supported-in-this-environment"
       ||code==="auth/web-storage-unsupported"||code==="auth/internal-error"
       ||code==="auth/cors-unsupported"){
      if(googleRedirectFailedRecently()){
        state.authBusy=false;clearGoogleIntent();
        var retryMsg="Google login did not finish in this browser. Please open Trust Sell in Chrome, or log in with email.";
        showFormError(errId,retryMsg);setFbStatus(retryMsg,"err");toast(retryMsg);
        if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Google"}
        return;
      }
      await googleRedirect(provider,context,btn,errId);return;
    }
    state.authBusy=false;clearGoogleIntent();
    var msg=fbErrorMessage(err,"auth");
    showFormError(errId,msg);setFbStatus(msg,"err");
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Google"}
  }
}
async function finishGoogleLogin(fbUser,context,providerName){
  providerName=providerName||"Google";
  var linkResult=context==="admin"?{}:await linkPendingToUser(fbUser);
  try{
    var profile=await loadOrCreateGoogleProfile(fbUser,context);
    clearGoogleIntent();clearGoogleRedirectFailed();clearPendingSignup();setNeedsPassword(fbUser.uid,false);
    state.authStep="";state.authStepEmail="";state.authOtpSent=false;
    applyUser(profile);
    if(context==="admin"){
      if(isAdmin())toast("Admin logged in — panel is open");
      else toast("This "+providerName+" account is not the admin — the panel will not open");
    }else if(profile.profileMissing){
      toast("Logged in with "+providerName+" — please complete your shop details");
      renderCompleteProfile();
    }else{
      toast("Logged in with "+providerName+" \u2713 Welcome to Trust Sell");
      runPendingAction();
    }
    noteLinkResult(linkResult);
  }catch(err){
    recoverFirestoreCacheOnce(err);
    var msg=fbErrorMessage(err,(err&&err.step)||"firestore");
    var errId=context==="admin"?"adminAuthError":"authError";
    showFormError(errId,msg);setFbStatus(msg,"err");
  }finally{state.authBusy=false}
}
async function loadOrCreateGoogleProfile(fbUser,context){
  var doc=null,docError="";
  /* Device cache first so the profile opens fast. */
  try{doc=await fbDb.collection("profiles").doc(fbUser.uid).get({source:"cache"})}catch(ignoreCache){}
  try{if(!doc||!doc.exists)
    doc=await withTimeout(fbDb.collection("profiles").doc(fbUser.uid).get(),"firestore")}
  catch(docErr){if(isFirestoreAssertion(docErr))throw docErr;
    docError=fbErrorMessage(docErr,"firestore");setFbStatus(docError,"err")}
  if(doc&&doc.exists){
    var d=doc.data();
    var existingProfile={uid:fbUser.uid,email:fbUser.email||"",type:d.type||"personal",
      name:d.name||fbUser.displayName||"Seller",city:d.city||state.city,mobile:d.mobile||"",
      addr:d.addr||"",timing:d.timing||"",pin:realPin(d.pin,d.city||state.city),
      photoURL:d.photoURL||fbUser.photoURL||"",photoError:"",
      ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,
      profileSaved:true,profileMissing:false,profileError:"",status:d.status||"",statusReason:d.statusReason||"",verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",subscriptionPlan:d.subscriptionPlan||"",subscriptionSource:d.subscriptionSource||"",subscriptionStartMs:Number(d.subscriptionStartMs)||0,subscriptionEndMs:Number(d.subscriptionEndMs)||0,freeMonthUsedMs:Number(d.freeMonthUsedMs)||0,promoCodeId:d.promoCodeId||"",promoMember:d.promoMember||"",emailOtpVerified:d.emailOtpVerified===true,emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)};
    await mergePrivateIntoProfile(existingProfile);
    return existingProfile;
  }
  /* Account */
  var intent=readGoogleIntent();
  var type=(context!=="admin"&&intent&&intent.loginType==="shop")?"shop":"personal";
  var profile={uid:fbUser.uid,email:fbUser.email||"",type:type,
    name:fbUser.displayName||String(fbUser.email||"Seller").split("@")[0],
    city:state.city,mobile:"",addr:"",timing:"",pin:null,
    photoURL:fbUser.photoURL||"",photoError:"",ratingSum:0,ratingCount:0,
    profileSaved:false,profileMissing:type==="shop",profileError:docError,emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)};
  try{await saveProfileToFirebase(profile);
    if(type==="shop")profile.profileMissing=true;
  }catch(saveErr){
    if(isFirestoreAssertion(saveErr))throw saveErr;
    profile.profileMissing=true;
    profile.profileError=fbErrorMessage(saveErr,"firestore");
    setFbStatus(profile.profileError,"err");
  }
  return profile;
}

/* Chat */
function authProviderOf(fbUser){
  if(!fbUser||!fbUser.providerData)return "";
  for(var j=0;j<fbUser.providerData.length;j++){
    var q=fbUser.providerData[j];
    if(q&&(q.providerId==="google.com"||q.providerId==="facebook.com"))return q.providerId;
  }
  for(var i=0;i<fbUser.providerData.length;i++){
    var p=fbUser.providerData[i];
    if(p&&p.providerId)return p.providerId;
  }
  return "";
}
function authEmailVerified(fbUser){
  /* A social login only counts as email-verified when the provider
     actually shared that email. Facebook accounts with no email
     must add and verify one before posting ads, and an email added
     later only counts once Firebase marks it verified. */
  if(!fbUser||!fbUser.email)return false;
  if(fbUser.emailVerified===true)return true;
  return !!(fbUser.providerData&&fbUser.providerData.some(function(q){
    return q&&(q.providerId==="google.com"
      ||q.providerId==="facebook.com")&&q.email
      &&q.email.toLowerCase()===String(fbUser.email).toLowerCase()}));
}
function isEmailVerified(u){
  return !!(u&&u.email&&(u.emailVerified===true
    ||u.emailOtpVerified===true));
}
function setEmailOtpUnavailable(off){
  state.emailOtpUnavailable=!!off;
  try{
    if(off)localStorage.setItem("ts-email-otp-unavailable",
      String(Date.now()));
    else localStorage.removeItem("ts-email-otp-unavailable");
  }catch(e){}
}
function emailOtpConfigured(){
  /* Email codes come from the server. Once the server reports the
     code service is not configured (or is unreachable), the
     verification-link flow is used instead so nobody is trapped.
     Resend still retries the code service first, so this clears
     itself once the server key is connected. */
  if(state.emailOtpUnavailable)return false;
  try{
    var t=Number(localStorage.getItem("ts-email-otp-unavailable"))||0;
    if(t&&Date.now()-t<7*24*3600*1000)return false;
  }catch(e){}
  return true;
}
var EMAIL_OTP_FALLBACK_STATUSES=["not_configured","network_error",
  "server_error","bad_response"];

var PENDING_SIGNUP_KEY="ts-pending-signup-v1";
function savePendingSignup(p){
  state.pendingSignup=p||null;
  try{
    if(p)localStorage.setItem(PENDING_SIGNUP_KEY,JSON.stringify(p));
    else localStorage.removeItem(PENDING_SIGNUP_KEY);
  }catch(e){}
  return p;
}
function pendingSignup(){
  if(state.pendingSignup)return state.pendingSignup;
  try{
    var raw=localStorage.getItem(PENDING_SIGNUP_KEY);
    if(!raw)return null;
    var p=JSON.parse(raw);
    if(!p||!p.email||!p.name){localStorage.removeItem(PENDING_SIGNUP_KEY);return null}
    state.pendingSignup=p;return p;
  }catch(e){return null}
}
function clearPendingSignup(){savePendingSignup(null)}
function accountIncomplete(u){
  return !!(u&&u.uid&&needsPasswordSet(u.uid)&&!isSocialProfile(u));
}
function authGateStep(){
  var p=pendingSignup();
  if(p&&!state.user){if(p.type)state.loginType=p.type;
    return (p.verified||p.linkFallback)?"password":"otp"}
  if(accountIncomplete(state.user))return isEmailVerified(state.user)?"password":"otp";
  return "";
}
function collectPendingSignup(email,photoURL){
  var city=$("lCity")?$("lCity").value:state.city;
  return{email:email,type:state.loginType,
    name:$("lName")?$("lName").value.trim():"",city:city,
    mobile:$("lMobile")?normalizeMobile($("lMobile").value):"",
    addr:state.loginType==="shop"&&$("lAddr")?$("lAddr").value.trim():"",
    timing:state.loginType==="shop"&&$("lTiming")?$("lTiming").value.trim():"",
    pin:realPin(state.shopPin,city)||null,photoURL:photoURL||"",
    verified:false,otpHash:"",otpExp:0,otpAttempts:0,lastSent:0,createdAt:Date.now()};
}
/* Email codes are sent by the server only; the old
   browser email route and its keys were removed. */
async function serverEmailOtp(email){
  if(!serverMode())return{ok:false,status:"not_configured"};
  try{
    var out=await serverPost("/otp/request",{identity:email,channel:"email"});
    return out||{ok:false,status:"bad_response"};
  }catch(e){return{ok:false,status:"network_error"}}
}
async function serverEmailOtpVerify(email,code){
  var out=await serverPost("/otp/verify",{identity:email,code:code});
  return out||{ok:false};
}
async function sendPendingEmailOtp(p){
  var out=await serverEmailOtp(p.email);
  if(out&&out.ok){
    setEmailOtpUnavailable(false);
    p.serverOtp=true;p.linkFallback=false;p.otpHash="";
    p.otpExp=Date.now()+10*60*1000;
    p.otpAttempts=0;p.verified=false;p.lastSent=Date.now();
    savePendingSignup(p);return "otp";
  }
  if(out&&EMAIL_OTP_FALLBACK_STATUSES.indexOf(out.status)>=0){
    /* Code service is off or the server is unreachable: do not
       trap the user on a code that will never arrive. They set a
       password, the account is created, and a Firebase
       verification link is emailed. Posting still opens only
       after that link is verified. */
    setEmailOtpUnavailable(true);
    p.serverOtp=false;p.linkFallback=true;p.otpHash="";p.otpExp=0;
    p.otpAttempts=0;p.verified=false;p.lastSent=Date.now();
    savePendingSignup(p);return "link";
  }
  throw new Error((out&&out.message)
    ||"Code could not be sent. Tap Resend code.");
}
function cancelPendingSignup(mode){
  clearPendingSignup();clearPendingProfilePhoto();
  state.authStep="";state.authStepEmail="";state.authOtpSent=false;
  state.authMode=mode==="login"?"login":"create";state.authView="welcome";
  replaceHash(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
async function sendEmailOtp(fbUser){
  if(!fbUser||!fbUser.email||authEmailVerified(fbUser))
    return{ok:false,status:"already_verified"};
  var out=await serverEmailOtp(fbUser.email);
  if(out&&out.ok){
    setEmailOtpUnavailable(false);
    try{localStorage.setItem("ts-server-otp-"+fbUser.uid,"1");
      localStorage.setItem("ts-email-otp-sent-"+fbUser.uid,
        String(Date.now()))}catch(e){}
  }else if(out&&EMAIL_OTP_FALLBACK_STATUSES.indexOf(out.status)>=0){
    setEmailOtpUnavailable(true);
  }
  return out||{ok:false,status:"bad_response"};
}
async function verifyEmailOtp(btn){
  var inp=document.querySelector(".email-otp-input");
  var code=inp?inp.value.trim():"";
  if(!/^\d{4}$/.test(code)){toast("Enter the 4 digit code from your email");if(inp)inp.focus();return}
  if(btn){btn.disabled=true;btn.textContent="Checking\u2026"}
  try{
    var pending=pendingSignup();
    if(pending&&!state.user){
      if(pending.linkFallback&&!pending.verified){
        toast("Set your password first — a verification link will be emailed to you");
        state.authStep="password";state.authStepEmail=pending.email;
        renderLogin();showScreen("ovLogin");setActiveNav("profile");
        return;
      }
      var sout=await serverEmailOtpVerify(pending.email,code);
      if(!sout.ok){toast(sout.message||"Wrong code \u2014 check your email and try again");return}
      pending.verified=true;pending.serverOtp=false;pending.otpHash="";
      pending.otpExp=0;pending.otpAttempts=0;savePendingSignup(pending);
      state.authStep="password";state.authStepEmail=pending.email;
      toast("Email verified \u2014 now set your password");
      renderLogin();showScreen("ovLogin");setActiveNav("profile");return;
    }
    await withTimeout(ensureFirebase(),"sdk");
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again.");
    if(state.user&&state.user.emailOtpVerified===true){
      toast("Email verified \u2014 now you can post ads");return;
    }
    var vout=await serverEmailOtpVerify(fbUser.email,code);
    if(!vout.ok){toast(vout.message||"Wrong code \u2014 check your email and try again");return}
    try{localStorage.removeItem("ts-server-otp-"+fbUser.uid)}catch(e){}
    await withTimeout(fbDb.collection("profiles").doc(fbUser.uid)
      .set({emailOtpVerified:true,emailOtpHash:"",emailOtpExp:0,emailOtpAttempts:0},{merge:true}),"firestore");
    if(state.user){state.user.emailOtpVerified=true;cacheUserProfile(state.user)}
    if(state.authStep==="otp"||needsPasswordSet()){
      state.authStep="password";state.authStepEmail=(state.user&&state.user.email)||state.authStepEmail||"";
      toast("Email verified \u2014 now set your password");
      renderLogin();showScreen("ovLogin");setActiveNav("profile");return;
    }
    toast("Email verified \u2014 now you can post ads");
    renderSellEmailNotice();
    if(currentRoute().name==="sell")showSellScreen();
    if(currentRoute().name==="profile")renderProfile();
  }catch(err){
    toast("Code could not be checked right now. Please try again.");
  }finally{
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent="Verify code"}
  }
}
function withAuthState(profile,fbUser){
  if(profile&&fbUser){
    profile.emailVerified=authEmailVerified(fbUser);
    profile.authProvider=authProviderOf(fbUser);
  }
  return profile;
}
function emailVerifyDismissed(){
  try{return !!(state.user&&sessionStorage.getItem("ts-email-verify-dismissed-"+state.user.uid))}catch(e){return false}
}
function dismissEmailVerify(){
  try{if(state.user)sessionStorage.setItem("ts-email-verify-dismissed-"+state.user.uid,"1")}catch(e){}
  renderSellEmailNotice();
  if(currentRoute().name==="profile")renderProfile();
}
function canPostAds(){
  return !!(state.user&&(isEmailVerified(state.user)||isAdmin()));
}
function emailVerifyBannerHTML(context){
  var u=state.user;
  if(!u||canPostAds())return "";
  if(context!=="sell"&&emailVerifyDismissed())return "";
  if(!u.email){
    return '<div class="email-verify" role="note">'
      +'<span class="email-verify-ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>'
      +'<span class="email-verify-main"><b>Add and verify your email to post ads</b>'
      +'<small>Your Facebook account did not share an email, so ad posting is closed for now. '
      +'Add your email here and verify it from the link we send — then posting opens. '
      +'Browsing and chat are open.</small></span>'
      +'<span class="email-verify-acts">'
      +'<input class="inp add-email-input" type="email" autocomplete="email" '
      +'autocapitalize="none" autocorrect="off" spellcheck="false" '
      +'placeholder="you@example.com" aria-label="Your email">'
      +'<button type="button" class="btn primary" onclick="addPostingEmail(this)">Add email</button>'
      +(context==="sell"?"":'<button type="button" class="email-verify-x" aria-label="Hide for now" onclick="dismissEmailVerify()">×</button>')
      +'</span></div>';
  }
  return '<div class="email-verify" role="note">'
    +'<span class="email-verify-ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>'
    +'<span class="email-verify-main"><b>Verify your email to post ads</b>'
    +'<small>'+(emailOtpConfigured()
      ?'We sent a 4 digit code to '+esc(u.email||"your email")+'. Enter it here — ad posting opens after verification. Browsing and chat are open.'
      :'We sent a link to '+esc(u.email||"your email")+'. Browsing and chat are open — but ad posting opens only after email verification.')
    +'</small></span>'
    +'<span class="email-verify-acts">'
    +(emailOtpConfigured()
      ?'<input class="inp email-otp-input" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="4 digit code" aria-label="4 digit email code">'
       +'<button type="button" class="btn primary" onclick="verifyEmailOtp(this)">Verify code</button>'
       +'<button type="button" class="btn ghost-violet" onclick="resendEmailVerification(this)">Resend code</button>'
      :'<button type="button" class="btn ghost-violet" onclick="resendEmailVerification(this)">Resend link</button>'
       +'<button type="button" class="btn" onclick="checkEmailVerification(this)">I have verified</button>')
    +(context==="sell"?"":'<button type="button" class="email-verify-x" aria-label="Hide for now" onclick="dismissEmailVerify()">×</button>')
    +'</span></div>';
}
function renderSellEmailNotice(){
  var box=$("sellEmailNotice");
  if(box)box.innerHTML=emailVerifyBannerHTML("sell");
}
async function addPostingEmail(btn){
  var inp=document.querySelector(".add-email-input");
  var email=inp?inp.value.trim().toLowerCase():"";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    toast("Please enter a valid email address");
    if(inp)inp.focus();return;
  }
  if(btn){btn.disabled=true;btn.textContent="Adding\u2026"}
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again.");
    if(fbUser.email&&authEmailVerified(fbUser)){
      withAuthState(state.user,fbUser);cacheUserProfile(state.user);
      toast("Email verified — now you can post ads");
      renderSellEmailNotice();
      if(currentRoute().name==="sell")showSellScreen();
      if(currentRoute().name==="profile")renderProfile();
      return;
    }
    await withTimeout(fbUser.updateEmail(email),"auth");
    if(state.user){
      state.user.email=email;state.user.emailVerified=false;
      cacheUserProfile(state.user);
      try{await saveProfileToFirebase(state.user)}catch(ignore){}
    }
    var sent=false;
    try{sent=await sendVerificationEmail(fbAuth.currentUser)}
    catch(ignore){}
    toast(sent
      ?"Verification link sent to "+email+" — open it, then tap I have verified"
      :"Email added — tap Resend link to get the verification email");
    renderSellEmailNotice();
    if(currentRoute().name==="sell")showSellScreen();
    if(currentRoute().name==="profile")renderProfile();
  }catch(err){
    var code=(err&&err.code)||"";
    toast(code==="auth/email-already-in-use"
      ?"An account already exists with this email. Please log in with that email instead."
      :code==="auth/requires-recent-login"
      ?"For safety, please log out, log in again with Facebook, then add your email."
      :code==="auth/invalid-email"
      ?"Please enter a valid email address."
      :"Email could not be added right now. Please try again.");
  }finally{
    if(btn&&document.body.contains(btn)){
      btn.disabled=false;btn.textContent="Add email"}
  }
}
function emailActionSettings(){
  try{return {url:location.origin+location.pathname,handleCodeInApp:false}}catch(e){return undefined}
}
async function sendVerificationEmail(fbUser){
  if(!fbUser||authEmailVerified(fbUser)||!fbUser.sendEmailVerification)return false;
  await withTimeout(fbUser.sendEmailVerification(emailActionSettings()),"auth");
  try{localStorage.setItem("ts-email-verify-sent-"+fbUser.uid,String(Date.now()))}catch(e){}
  return true;
}
async function resendEmailVerification(btn){
  if(btn){btn.disabled=true;btn.textContent="Sending\u2026"}
  try{
    var pending=pendingSignup();
    if(pending&&!state.user){
      if(Date.now()-Number(pending.lastSent||0)<60000
         &&!pending.linkFallback){
        toast("Code already sent \u2014 please check your inbox and spam folder");return;
      }
      var mode=await sendPendingEmailOtp(pending);
      state.authOtpSent=mode==="otp";
      if(mode==="link"){
        state.authStep="password";state.authStepEmail=pending.email;
        renderLogin();showScreen("ovLogin");setActiveNav("profile");
        toast("Email code service is not connected yet — set your password and we will email you a verification link");
      }else{
        toast("4 digit code sent \u2014 enter it to verify your email");
      }
      return;
    }
    await withTimeout(ensureFirebase(),"sdk");
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again, then resend the code.");
    if(authEmailVerified(fbUser)){
      withAuthState(state.user,fbUser);cacheUserProfile(state.user);
      toast("Email verified \u2014 your account is protected");
      renderSellEmailNotice();if(currentRoute().name==="profile")renderProfile();
      return;
    }
    var last=0;
    try{last=Number(localStorage.getItem("ts-email-otp-sent-"+fbUser.uid))||0}catch(e){}
    if(Date.now()-last<60000){
      toast("Code already sent \u2014 please check your inbox and spam folder");
      return;
    }
    var otpOut=await sendEmailOtp(fbUser);
    if(otpOut&&otpOut.ok){
      toast("4 digit code sent \u2014 enter it to verify and post ads");
      renderSellEmailNotice();
      if(currentRoute().name==="profile")renderProfile();
    }else if(otpOut
        &&EMAIL_OTP_FALLBACK_STATUSES.indexOf(otpOut.status)>=0){
      /* No code service: send the Firebase verification link. */
      await sendVerificationEmail(fbUser);
      toast("Verification link sent to your email — open it, then tap I have verified");
      renderSellEmailNotice();
      if(currentRoute().name==="profile")renderProfile();
    }else{
      toast((otpOut&&otpOut.message)
        ||"Code could not be sent. Please try again.");
    }
  }catch(err){
    toast("Code could not be sent. "+String((err&&err.message)||"Please try again."));
  }finally{
    if(btn&&document.body.contains(btn)){btn.disabled=false;
      btn.textContent=emailOtpConfigured()?"Resend code":"Resend link"}
  }
}
async function checkEmailVerification(btn){
  if(btn){btn.disabled=true;btn.textContent="Checking…"}
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again.");
    await withTimeout(fbUser.reload(),"auth");
    fbUser=fbAuth.currentUser;
    withAuthState(state.user,fbUser);cacheUserProfile(state.user);
    if(isEmailVerified(state.user)){
      toast("Email verified — now you can post ads");
      renderSellEmailNotice();
      if(currentRoute().name==="sell")showSellScreen();
      if(currentRoute().name==="profile")renderProfile();
    }else{
      toast("Not verified yet — open the link in your email, then tap I have verified");
    }
  }catch(err){
    toast("Verification could not be checked right now. Please try again.");
  }finally{
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent="I have verified"}
  }
}
function togglePasswordVisibility(btn){
  var wrap=btn&&btn.closest?btn.closest(".pw-wrap"):null;
  var inp=(wrap&&wrap.querySelector("input"))||$("lPassword");if(!inp)return;
  var show=inp.type==="password";
  inp.type=show?"text":"password";
  if(btn){btn.textContent=show?"Hide":"Show";btn.setAttribute("aria-label",show?"Hide password":"Show password")}
  inp.focus();
}

function authSideHTML(){
  return '<aside class="auth-side" aria-hidden="true">'
   +'<div class="auth-side-brand"><span class="auth-side-mark"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z"/><path d="m9 12 2 2 4-4" stroke="#fbbf24"/></svg></span><b> Trust Sell</b></div>'
   +'<h3>Buy and sell<br>with<span> trust</span></h3>'
   +'<ul class="auth-side-points">'
   +'<li>Live photo and live video proof on ads</li>'
   +'<li>Email-verified sellers can post ads</li>'
   +'<li>Chat safely inside Trust Sell</li>'
   +'<li>Nearest deals first, all over Pakistan</li>'
   +'</ul>'
   +'<p class="auth-side-note">No account is needed for buying. Account and profile are created only after email code verification and password.</p>'
   +'</aside>';
}
function authLayoutHTML(mainHTML){
  return '<div class="auth-layout">'+authSideHTML()
   +'<div class="auth-main">'+mainHTML+'</div></div>';
}
function authStepsHTML(active){
  var steps=["Email","4-digit code","Set password"],html='<ol class="auth-steps" aria-label="Signup steps">';
  for(var i=0;i<steps.length;i++){
    html+='<li class="'+(i+1===active?"active":i+1<active?"done":"")+'"><span>'+(i+1<active?"✓":String(i+1))+'</span>'+steps[i]+'</li>';
  }
  return html+'</ol>';
}
function needsPasswordSet(uid){
  uid=uid||(state.user&&state.user.uid);
  try{return !!(uid&&localStorage.getItem("ts-needs-password-"+uid))}catch(e){return false}
}
function setNeedsPassword(uid,on){
  try{if(on)localStorage.setItem("ts-needs-password-"+uid,"1");
      else localStorage.removeItem("ts-needs-password-"+uid)}catch(e){}
}

function authStepLater(){
  if(pendingSignup()&&!state.user){cancelPendingSignup("create");return}
  state.authStep="";goHome();
}
function renderOtpStep(){
  var pending=pendingSignup();
  var email=(pending&&!state.user?pending.email:"")||state.authStepEmail||(state.user&&state.user.email)||"";
  state.authStep="otp";state.authStepEmail=email;
  $("loginTitle").textContent="Verify your email";setLoginHeadVisible(true);setLoginBackVisible(false);
  $("loginBody").innerHTML=authLayoutHTML('<div class="auth-step-wrap">'
   +authStepsHTML(2)
   +'<p class="auth-intro">'+(state.authOtpSent
      ?'We emailed a <b>4-digit code</b> to the email below. Enter it here.'
      :'Tap <b>Resend code</b> and we will email a <b>4-digit code</b> to the email below.')
   +'<b> Your account and profile are not created yet</b> — they are created only after this code and your password.</p>'
   +'<div class="field"><label class="f" for="authStepEmail">Email</label>'
   +'<input class="inp" id="authStepEmail" type="email" value="'+esc(email)+'" readonly></div>'
   +'<div class="field"><label class="f" for="authOtpCode">4-digit code</label>'
   +'<input class="inp email-otp-input auth-otp-box" id="authOtpCode" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="• • • •" aria-label="4 digit email code"></div>'
   +'<div class="form-error" id="authError" role="alert"></div>'
   +'<button type="button" class="btn primary auth-main-btn" onclick="verifyEmailOtp(this)">Verify code</button>'
   +'<div class="auth-step-acts">'
   +'<button type="button" class="btn ghost-violet" onclick="resendEmailVerification(this)">Resend code</button>'
   +'<button type="button" class="btn" onclick="authStepLater()">'+(pending&&!state.user?"Cancel signup":"Browse for now")+'</button></div>'
   +googleBtnHTML("user")
   +'<small class="field-hint">Code works for 10 minutes — check inbox and spam. Or continue with Google above.</small>'
   +'</div>');
  var inp=$("authOtpCode");if(inp)setTimeout(function(){inp.focus()},60);
}
function renderSetPasswordStep(){
  var pending=pendingSignup();
  var email=(pending&&!state.user?pending.email:"")||state.authStepEmail||(state.user&&state.user.email)||"";
  state.authStep="password";state.authStepEmail=email;
  $("loginTitle").textContent="Set your password";setLoginHeadVisible(true);setLoginBackVisible(false);
  $("loginBody").innerHTML=authLayoutHTML('<div class="auth-step-wrap">'
   +authStepsHTML(3)
   +'<p class="auth-intro">'+(pending&&pending.linkFallback&&!pending.verified
      ?'The email code service is not connected yet, so we will email you a <b>verification link</b> instead. Set your password for <b>'+esc(email)+'</b> — ad posting opens after you verify from that link.'
      :'Email verified ✓ Set your password for <b>'+esc(email)+'</b>.')
   +(pending&&!state.user?' Your account and profile will be created when you save this password.':'')
   +'</p>'
   +'<form onsubmit="return submitSetPassword(event)">'
   +'<div class="field"><label class="f" for="lNewPassword">New password</label>'
   +'<div class="pw-wrap"><input class="inp" id="lNewPassword" type="password" placeholder="At least 6 characters" required minlength="6" autocomplete="new-password">'
   +'<button type="button" class="btn pw-toggle" onclick="togglePasswordVisibility(this)" aria-label="Show password">Show</button></div></div>'
   +'<div class="field"><label class="f" for="lConfirmPassword">Confirm password</label>'
   +'<div class="pw-wrap"><input class="inp" id="lConfirmPassword" type="password" placeholder="Type the same password again" required minlength="6" autocomplete="new-password">'
   +'<button type="button" class="btn pw-toggle" onclick="togglePasswordVisibility(this)" aria-label="Show password">Show</button></div></div>'
   +'<div class="form-error" id="authError" role="alert"></div>'
   +'<button class="btn primary auth-main-btn" id="setPwBtn" type="submit">'+(pending&&!state.user?"Create account":"Save password and finish")+'</button>'
   +'<div class="auth-step-acts">'
   +'<button type="button" class="btn ghost-violet hidden" id="setPwResetBtn" onclick="sendPasswordResetFromStep(this)">Send password reset email</button>'
   +'<button type="button" class="btn hidden" id="pendingLoginBtn" onclick="cancelPendingSignup(\'login\')">Already have an account? Login</button>'
   +'<button type="button" class="btn" onclick="authStepLater()">'+(pending&&!state.user?"Cancel signup":"Browse for now")+'</button></div>'
   +'</form>'+googleBtnHTML("user")+'</div>');
  var inp=$("lNewPassword");if(inp)setTimeout(function(){inp.focus()},60);
}
async function sendPasswordResetFromStep(btn){
  var email=state.authStepEmail||(state.user&&state.user.email)||"";
  if(!email)return;
  if(btn){btn.disabled=true;btn.textContent="Sending reset email…"}
  try{
    await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbAuth.sendPasswordResetEmail(email),"auth");
    toast("Password reset email sent — set your password from that link");
  }catch(err){
    showFormError("authError",fbErrorMessage(err,"auth"));
  }finally{
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent="Send password reset email"}
  }
}
async function submitSetPassword(e){
  e.preventDefault();
  var pw=$("lNewPassword").value,confirmPw=$("lConfirmPassword").value,btn=$("setPwBtn");
  showFormError("authError","");
  if(pw.length<6){showFormError("authError","Password must be at least 6 characters.");return false}
  if(pw!==confirmPw){showFormError("authError","Both passwords are not the same. Type the same password in both boxes.");$("lConfirmPassword").focus();return false}
  var pending=pendingSignup();
  btn.disabled=true;
  btn.textContent=pending&&!state.user?"Creating your account…":"Saving your password…";
  state.authBusy=true;
  try{
    await withTimeout(ensureFirebase(),"sdk");await waitPersistence();
    if(pending&&!state.user){
      if(!pending.verified&&!pending.linkFallback)
        throw new Error("Verify your 4-digit email code first.");
      var cred=await withTimeout(fbAuth.createUserWithEmailAndPassword(pending.email,pw),"auth");
      var profile={uid:cred.user.uid,email:pending.email,type:pending.type||"personal",
        name:pending.name,city:pending.city||state.city,mobile:pending.mobile||"",
        addr:pending.addr||"",timing:pending.timing||"",pin:realPin(pending.pin,pending.city),
        photoURL:pending.photoURL||"",photoError:"",ratingSum:0,ratingCount:0,
        profileSaved:false,profileMissing:false,profileError:"",
        emailVerified:false,emailOtpVerified:pending.verified===true,
        authProvider:"password"};
      try{await withTimeout(cred.user.updateProfile({displayName:profile.name}),"auth")}catch(ignore){}
      try{
        await saveProfileToFirebase(profile);
        if(pending.verified)
          await withTimeout(fbDb.collection("profiles").doc(cred.user.uid).set(
            {emailOtpVerified:true},{merge:true}),"firestore");
      }catch(saveErr){
        profile.profileSaved=false;profile.profileMissing=true;
        profile.profileError=fbErrorMessage(saveErr,"firestore");setFbStatus(profile.profileError,"err");
      }
      var linkSent=false;
      if(pending.linkFallback&&!pending.verified){
        try{linkSent=await sendVerificationEmail(cred.user)}
        catch(ignoreLink){}
      }
      clearPendingSignup();clearPendingProfilePhoto();setNeedsPassword(cred.user.uid,false);
      state.authStep="";state.authStepEmail="";state.authOtpSent=false;
      state.authBusy=false;
      applyUser(profile);
      if(profile.profileError){
        toast("Account created — complete your profile");
        renderCompleteProfile();
      }else if(linkSent){
        toast("Account created — verification link sent to your email. Verify it to post ads");
        runPendingAction();
      }else{
        toast("Account created — welcome to Trust Sell");
        runPendingAction();
      }
      return false;
    }
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again.");
    await withTimeout(fbUser.updatePassword(pw),"auth");
    if(state.user)setNeedsPassword(state.user.uid,false);
    state.authStep="";state.authStepEmail="";state.authOtpSent=false;
    state.authBusy=false;
    if(state.user)cacheUserProfile(state.user);
    toast("Password saved — welcome to Trust Sell");
    runPendingAction();
  }catch(err){
    state.authBusy=false;
    if(err&&err.code==="auth/email-already-in-use"){
      showFormError("authError","An account already exists with this email. Please log in instead.");
      var lb=$("pendingLoginBtn");if(lb)lb.classList.remove("hidden");
    }else if(err&&err.code==="auth/requires-recent-login"){
      showFormError("authError","For safety, please set your password from the reset email link we can send you.");
      var rb=$("setPwResetBtn");if(rb)rb.classList.remove("hidden");
    }else{
      showFormError("authError",fbErrorMessage(err,"auth"));
    }
    if(btn&&document.body.contains(btn)){btn.disabled=false;
      btn.textContent=pending&&!state.user?"Create account":"Save password and finish"}
  }
  return false;
}

function facebookBtnHTML(){
  return '<button type="button" class="btn auth-choice-btn facebook-btn" onclick="signInWithFacebook(this)">'
   +'<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877f2"/><path fill="#fff" d="M15.6 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H10v3h2.8v7h2.8z"/></svg>'
   +'Continue with Facebook</button>';
}
async function signInWithFacebook(btn){
  var errId="authError";
  showFormError(errId,"");removeLinkAccountBox();
  if(btn){btn.disabled=true;btn.dataset.label=btn.innerHTML;btn.textContent="Opening Facebook\u2026"}
  var readyFast=!!(state.fbReady&&fbAuth&&fbDb);
  if(!readyFast){
    try{await withTimeout(ensureFirebase(),"sdk");await waitPersistence()}
    catch(loadErr){
      var loadMsg=fbErrorMessage(loadErr,"sdk");
      showFormError(errId,loadMsg);setFbStatus(loadMsg,"err");
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Facebook"}
      return;
    }
  }
  saveGoogleIntent("user");
  var linkIntent=readPendingLinkIntent();
  if(linkIntent&&linkIntent.providerId==="facebook.com"&&fbAuth.currentUser){
    state.authBusy=true;
    try{
      var fProvider=new firebase.auth.FacebookAuthProvider();
      fProvider.addScope("email");
      await fbAuth.currentUser.linkWithPopup(fProvider);
      clearPendingLink();
      await finishGoogleLogin(fbAuth.currentUser,"user","Facebook");
      toast("Facebook linked \u2713 Next time Continue with Facebook will open this same account");
    }catch(linkErr){
      state.authBusy=false;
      var lcode=(linkErr&&linkErr.code)||"";
      if(lcode==="auth/provider-already-linked"
         ||lcode==="auth/credential-already-in-use"
         ||lcode==="auth/popup-closed-by-user"
         ||lcode==="auth/cancelled-popup-request")clearPendingLink();
      var linkMsg=lcode==="auth/provider-already-linked"
        ?"Facebook is already linked to this account."
        :fbErrorMessage(linkErr,"auth");
      showFormError(errId,linkMsg);toast(linkMsg);
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Facebook"}
    }
    return;
  }
  var provider=new firebase.auth.FacebookAuthProvider();
  provider.addScope("email");
  state.authBusy=true;
  try{
    var cred=await Promise.race([
      fbAuth.signInWithPopup(provider),
      new Promise(function(resolve,reject){setTimeout(function(){
        var e=new Error("Facebook popup did not finish");e.code="trustsell/popup-timeout";reject(e)},30000)})
    ]);
    await finishGoogleLogin(cred.user,"user","Facebook");
  }catch(err){
    if(recoverFirestoreCacheOnce(err)){
      showFormError(errId,fbErrorMessage(err,"firestore"));return;
    }
    var code=(err&&err.code)||"";
    if(code==="auth/account-exists-with-different-credential"){
      state.authBusy=false;clearGoogleIntent();
      await handleAccountExists(err,"facebook.com",errId);
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Facebook"}
      return;
    }
    if(code==="auth/popup-closed-by-user"||code==="auth/cancelled-popup-request"
       ||code==="trustsell/popup-timeout"){
      state.authBusy=false;clearGoogleIntent();
      var cancelMsg="Facebook login cancelled — tap Continue with Facebook again, or log in with Google or Email.";
      showFormError(errId,cancelMsg);toast(cancelMsg);
      if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Facebook"}
      return;
    }
    if(code.indexOf("auth/popup-")===0
       ||code==="auth/operation-not-supported-in-this-environment"
       ||code==="auth/web-storage-unsupported"||code==="auth/internal-error"
       ||code==="auth/cors-unsupported"){
      saveGoogleIntent("user",true);
      toast("Opening Facebook \u2014 you will come back to Trust Sell");
      try{await fbAuth.signInWithRedirect(provider);return}
      catch(redirErr){err=redirErr}
    }
    state.authBusy=false;clearGoogleIntent();
    var msg=fbErrorMessage(err,"auth");
    if(code==="auth/popup-closed-by-user"||code==="auth/cancelled-popup-request"||code==="auth/popup-blocked")
      msg="Facebook login did not finish. Tap Continue with Facebook again, or log in with Google or Email.";
    showFormError(errId,msg);setFbStatus(msg,"err");toast(msg);
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=btn.dataset.label||"Continue with Facebook"}
  }
}
function phoneLoginSoon(){
  var msg="Phone login is coming soon — please continue with Google or Email for now.";
  showFormError("authError",msg);toast(msg);
}
function openAuthChoice(kind){
  state.authView="email";
  if(kind==="login"){state.shopSignupContext=false;state.loginType="personal"}
  if(kind==="create"&&state.authMode!=="create")state.loginType=state.shopSignupContext?"shop":"personal";
  if(kind==="phone"){state.authMode="login";state.loginIdType="email";setTimeout(phoneLoginSoon,0)}
  else if(kind==="create"){state.authMode="create";state.loginIdType="email"}
  else if(kind==="login"){state.authMode="login";state.loginIdType="email"}
  else{state.loginIdType="email"}
  replaceHash(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
  renderLogin();showScreen("ovLogin");setActiveNav("profile");window.scrollTo(0,0);
}
function backToAuthChoices(){
  state.authView="welcome";
  replaceHash(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
  renderLogin();showScreen("ovLogin");setActiveNav("profile");window.scrollTo(0,0);
}
function continueAsGuest(){
  var pa=state.pendingAction;state.pendingAction=null;
  if(pa&&(pa.type==="ad"||pa.type==="chat"||pa.type==="offer"||pa.type==="proof"||pa.type==="follow"||pa.type==="rate-shop")&&pa.adId){navigate("#/ad/"+encodeURIComponent(pa.adId));}
  else if(pa&&pa.type==="follow"&&pa.uid){navigate("#/seller/"+encodeURIComponent(pa.uid));}
  else if(pa&&pa.type==="rate-shop"&&pa.sellerUid){navigate("#/seller/"+encodeURIComponent(pa.sellerUid));}
  else if(state.guestReturn){var gr=state.guestReturn;state.guestReturn="";navigate(gr);}
  else goHome();
  toast("Browsing as guest — log in anytime to sell or chat");
}
function renderAuthWelcome(){
  warmServer();ensureFirebase().catch(function(){});
  var creating=state.authMode==="create";
  $("loginTitle").textContent=creating?(state.loginType==="shop"?"Create your shop account":"Create your account"):"Welcome to Trust Sell";
  document.title=pageTitleWithUnread(creating?"Sign up — Trust Sell":"Log in — Trust Sell");
  setLoginHeadVisible(false);setLoginBackVisible(false);
  $("loginBody").innerHTML=authLayoutHTML(
   '<div class="auth-welcome">'
   +'<h2 class="auth-welcome-title">'+(creating?(state.loginType==="shop"?"Create your shop account":"Create your account"):"Welcome to&nbsp;<span>Trust Sell</span>")+'</h2>'
   +'<div class="auth-welcome-brand"><span class="auth-welcome-mark"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z"/><path d="m9 12 2 2 4-4" stroke="#fbbf24"/></svg></span>'
   +'<b>Trust<em>Sell</em></b></div>'
   +'<p class="auth-welcome-line">'+(state.pendingAction&&state.pendingAction.type==="sell"
      ?"Create an account or log in first to post an ad."
      :"Buy &amp; sell with trust, right near you.")+'</p>'
   +'<p class="auth-welcome-proof"><span class="live-dot" aria-hidden="true"></span>Live photo &amp; live video proof on ads</p>'
   +(state.pendingAction&&state.pendingAction.type==="sell"
     ?'<div class="auth-sell-choice"><button type="button" class="btn primary" onclick="openAuthChoice(\'login\')">Log in</button>'
      +'<button type="button" class="btn ghost-violet" onclick="openAuthChoice(\'create\')">Create account</button></div>'
     :"")
   +googleBtnHTML("user",true)
   +facebookBtnHTML()
   +'<button type="button" class="btn auth-choice-btn" onclick="openAuthChoice(\'email\')">'
   +'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
   +'Continue with Email</button>'
   +'<button type="button" class="btn auth-choice-btn fb-btn" aria-disabled="true" onclick="phoneLoginSoon()">'
   +'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>'
   +'Continue with Phone <span class="auth-soon-pill">Coming soon</span></button>'
   +'<div class="form-error" id="authError" role="alert"></div>'
   +(creating
     ?'<p class="auth-welcome-alt">Already have an account? <button type="button" class="auth-link" onclick="openAuthChoice(\'login\')">Log in</button></p>'
     :'<p class="auth-welcome-alt">New to Trust Sell? <button type="button" class="auth-link" onclick="openAuthChoice(\'create\')">Create an account</button></p>')
   +'<button type="button" class="auth-guest" onclick="continueAsGuest()">Continue as Guest (browse only)</button>'
   +'<p class="auth-terms">By continuing, you agree to our <a href="#" onclick="showPage(\'terms\');return false">Terms of Use</a> and <a href="#" onclick="showPage(\'privacy\');return false">Privacy Policy</a>.</p>'
   +'</div>');
}
function setLoginIdType(t){
  if(t==="phone"){state.loginIdType="email";renderLogin();showScreen("ovLogin");setActiveNav("profile");phoneLoginSoon();return}
  state.loginIdType="email";
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
function phoneVariants(raw){
  var digits=String(raw||"").replace(/\D/g,"");
  var local="";
  if(digits.length===11&&digits.charAt(0)==="0")local=digits;
  else if(digits.length===10&&digits.charAt(0)==="3")local="0"+digits;
  else if(digits.length===12&&digits.indexOf("92")===0)local="0"+digits.slice(2);
  else if(digits.length===13&&digits.indexOf("092")===0)local="0"+digits.slice(3);
  if(!local)return[];
  var intl="92"+local.slice(1);
  var dashed=local.slice(0,4)+"-"+local.slice(4);
  var spaced=local.slice(0,4)+" "+local.slice(4);
  return[local,dashed,spaced,"+"+intl,intl,"+"+intl.slice(0,2)+" "+local.slice(1,4)+" "+local.slice(4)];
}
function normalizeMobile(raw){
  var v=phoneVariants(raw);
  return v.length?v[1]:String(raw||"").trim();
}
async function emailForPhone(raw){
  throw new Error("Phone login is coming soon — please log in with Google or Email for now.");
}

function renderLogin(){
  warmServer();
  var gate=authGateStep();
  if(gate==="otp"){renderOtpStep();return}
  if(gate==="password"){renderSetPasswordStep();return}
  if(!state.user&&state.authView!=="email"){renderAuthWelcome();return}
  var creating=state.authMode==="create";
  var byPhone=false; /* phone login coming soon */
  $("loginTitle").textContent=creating?(state.loginType==="shop"?"Create your shop account":"Create your account"):"Welcome to Trust Sell";setLoginHeadVisible(false);setLoginBackVisible(false);
  document.title=pageTitleWithUnread(creating?"Sign up — Trust Sell":"Log in — Trust Sell");
  $("loginBody").innerHTML=authLayoutHTML(
   '<div class="auth-email-top">'
   +'<h2 class="auth-welcome-title auth-email-title">'+(creating?(state.loginType==="shop"?"Create your shop account":"Create your account"):"Welcome to&nbsp;<span>Trust Sell</span>")+'</h2>'
   +'<div class="auth-switch" role="tablist">'
   +'<button type="button" class="'+(creating?"active":"")+'" onclick="setAuthMode(\'create\')">Create account</button>'
   +'<button type="button" class="'+(!creating?"active":"")+'" onclick="setAuthMode(\'login\')">Login</button></div>'
   +(creating?authStepsHTML(1):"")
   +'<p class="auth-intro">'
   +(creating?"Verify your email with a 4-digit code, then set your password.<b> Account is created only after verification.</b>"
              :"Log in to sell and chat. Buying needs no account.")
   +'</p>'
   +(creating?accountTypeTabs():"")
   +'<form onsubmit="return submitAuth(event)">'
   +'<div class="auth-fields">'
   +(creating?profileFields(null):"")
   +(byPhone
     ?'<div class="field field-wide"><label class="f" for="lPhone">Mobile number</label>'
      +'<input class="inp" id="lPhone" type="tel" placeholder="03XX-XXXXXXX" required autocomplete="tel" inputmode="tel">'
      +'<small class="field-hint">Use the number saved on your account, with your password. No SMS code is sent.</small></div>'
     :'<div class="field field-wide"><label class="f" for="lEmail">Email</label>'
      +'<input class="inp" id="lEmail" type="email" placeholder="you@example.com" required autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="email">'
      +'</div>')
   +(!creating
     ?'<div class="field field-wide"><label class="f" for="lPassword">Password</label><div class="pw-wrap"><input class="inp" id="lPassword" type="password" placeholder="Your password" required minlength="6" autocomplete="current-password">'
      +'<button type="button" class="btn pw-toggle" onclick="togglePasswordVisibility(this)" aria-label="Show password">Show</button></div></div>'
     :"")
   +'</div>'
   +'<div class="form-error" id="authError" role="alert"></div>'
   +(creating?'<button type="button" class="btn ghost-violet auth-main-btn hidden" id="existingLoginBtn" onclick="goExistingAccountLogin()">Log in with this email</button>':"")
   +'<button class="btn primary auth-main-btn" id="authBtn" type="submit">'
   +(creating?"Send 4-digit code":"Login")+'</button>'
   +(!creating?'<button class="btn auth-sub-btn" type="button" onclick="forgotPassword(this)">Forgot password?</button>'
     +'<p class="auth-terms" id="forgotNote">We will email you a 4-digit code or a reset link.</p>'
     +'<div id="forgotOtpBox" class="hidden"><div class="auth-fields">'
     +'<div class="field field-wide"><label class="f" for="forgotCode">4-digit code from your email</label>'
     +'<input class="inp" id="forgotCode" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="• • • •"></div>'
     +'<div class="field field-wide"><label class="f" for="forgotNewPassword">New password</label>'
     +'<div class="pw-wrap"><input class="inp" id="forgotNewPassword" type="password" placeholder="At least 6 characters" minlength="6" autocomplete="new-password">'
     +'<button type="button" class="btn pw-toggle" onclick="togglePasswordVisibility(this)" aria-label="Show password">Show</button></div></div>'
     +'</div>'
     +'<button class="btn primary auth-main-btn" type="button" onclick="submitForgotOtp(this)">Set new password</button>'
     +'<button class="btn auth-sub-btn" type="button" onclick="forgotPassword(this)">Resend code</button></div>':"")
   +'</form>'
   +'<div class="auth-divider">or continue with</div>'
   +'<div class="auth-social-stack">'
   +googleBtnHTML("user",true)
   +facebookBtnHTML()
   +'<button type="button" class="btn auth-choice-btn fb-btn" aria-disabled="true" onclick="phoneLoginSoon()">'
   +'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>'
   +'Continue with Phone <span class="auth-soon-pill">Coming soon</span></button></div>'
   +'<p class="auth-terms">By continuing, you agree to our <a href="#" onclick="showPage(\'terms\');return false">Terms of Use</a> and <a href="#" onclick="showPage(\'privacy\');return false">Privacy Policy</a>.</p>'
   +'<button type="button" class="auth-guest" onclick="backToAuthChoices()">← All login options</button>'
   +'<button type="button" class="auth-guest" onclick="continueAsGuest()">Continue as Guest (browse only)</button>'
   +'</div>');
}
var shopPinBusy=false;
async function updateOwnAdsPin(pin){
  /* The exact pin is private: it is saved to the server/private
     doc only. Public ads keep city-centre coordinates, area and
     no seller number. */
  if(!state.user||!fbDb||!pin)return 0;
  var uid=state.user.uid;
  try{
    var pinData={pin:pin,city:state.user.city,
      email:state.user.email||""};
    if(state.user.mobile)pinData.mobile=state.user.mobile;
    if(state.user.addr)pinData.addr=state.user.addr;
    await savePrivateContact(uid,pinData);
  }catch(ignore){}
  var centre=CITIES[state.user.city]||CITIES.Karachi;
  [REAL_ADS,FEATURED_ADS,ADS].forEach(function(list){
    (list||[]).forEach(function(a){if(a.sellerUid===uid){
      delete a.sellerMobile;
      a.lat=centre[0];a.lng=centre[1];
      a.locApprox=true;a.pinSet=false}})});
  var snap=await fbDb.collection("ads").where("sellerUid","==",uid).get();
  if(!snap.size)return 0;
  var del=firebase.firestore.FieldValue.delete();
  var batch=fbDb.batch(),n=0;
  snap.forEach(function(doc){
    var d=doc.data()||{},c=CITIES[d.city]||centre;
    batch.update(doc.ref,{sellerMobile:del,lat:c[0],lng:c[1],
      pinSet:false,locApprox:true,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
    n++});
  await batch.commit();
  return n;
}
function pinShopLocation(btn){
  if(shopPinBusy)return;
  if(!navigator.geolocation){toast("Location not available on this device");return}
  shopPinBusy=true;
  var oldLabel=btn?btn.textContent:"";
  if(btn){btn.disabled=true;btn.textContent="Getting your exact shop location\u2026"}
  toast("Getting your exact shop location\u2026 stand at your shop");
  bestPosition(async function(pos){
    var pin={lat:pos.coords.latitude,lng:pos.coords.longitude,
      accuracy:Math.round(Number(pos.coords.accuracy)||0)};
    state.shopPin=pin;
    if(state.user){state.user.pin=pin;cacheUserProfile(state.user)}
    var saved=false,saveErr=null;
    if(state.user&&state.user.uid&&!state.user.profileMissing){
      try{await ensureFirebase();
        if(state.user.type==="shop")await saveProfileToFirebase(state.user);
        else{
          var pinOnly={pin:pin,city:state.user.city,
            email:state.user.email||""};
          if(state.user.mobile)pinOnly.mobile=state.user.mobile;
          if(state.user.addr)pinOnly.addr=state.user.addr;
          await savePrivateContact(state.user.uid,pinOnly);
        }
        saved=true;
        try{await updateOwnAdsPin(pin)}catch(ignore){}
        renderAds();renderShops();if(currentRoute().name==="profile")renderProfile();
        if(currentRoute().name==="sell")renderSellPinBox();
        if(currentRoute().name==="ad")showAd(currentRoute().param,true);
      }catch(err){saveErr=err}
    }
    shopPinBusy=false;
    if(btn&&document.body.contains(btn)){btn.disabled=false;
      btn.textContent="\u2713 Shop location pinned \u2014 tap to update"}
    ["pinNote","profilePinNote","sellPinNote"].forEach(function(id){
      var note=$(id);if(note)note.innerHTML='Exact pin saved privately'+(pin.accuracy?' (accurate to about '+pin.accuracy+' m)':'')
        +'.<a target="_blank" rel="noopener" href="'+mapsLink(pin.lat,pin.lng)+'"> Check on Google Maps</a>';});
    if(saveErr)toast("Pin found, but saving failed: "+fbErrorMessage(saveErr,"firestore")+" Tap the pin button again to retry");
    else if(pin.accuracy>200)toast("Shop location pinned, but it may be approximate (about "+pin.accuracy+" m). For the exact spot, turn GPS on and pin again outdoors");
    else toast(saved?"Shop live location saved \u2713":"Shop live location pinned \u2713 It will save with your shop account");
  },function(err){
    shopPinBusy=false;
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent=oldLabel||"\uD83D\uDCCD Pin my shop live location"}
    if(err&&err.code===1)toast("Location permission denied \u2014 allow Location for this website in your browser settings, then tap the pin button again. No fake pin was saved");
    else toast("Your exact location could not be found \u2014 turn on phone GPS/location and try again. No fake pin was saved");
  },9000);
}
function renderSellPinBox(){
  var box=$("sellPinBox");if(!box)return;
  if(state.user&&state.user.type==="shop"){
    box.innerHTML='<label class="f">Shop live location</label>'+shopPinButtonHTML(state.user,"sell");
    box.classList.remove("hidden");
  }else if(state.user){
    var pin=realPin(state.shopPin,state.user.city)||realPin(state.user.pin,state.user.city);
    box.innerHTML='<label class="f">Ad live location&nbsp;<span style="color:var(--muted);font-weight:600">(optional)</span></label>'
      +'<button type="button" class="btn ghost-violet pin-btn" style="width:100%;padding:14px" onclick="pinShopLocation(this)">'
      +(pin?"\u2713 Live location pinned \u2014 tap to update":"\uD83D\uDCCD Pin my live location for this ad")+'</button>'
      +'<small id="sellPinNote" style="display:block;color:var(--muted);margin-top:7px;text-align:center;line-height:1.55">'
      +(pin?'Your exact pin is saved privately — buyers only see your area/city.<a target="_blank" rel="noopener" href="'+mapsLink(pin.lat,pin.lng)+'"> Check on Google Maps</a>'
           :"Buyers only see your area/city — your exact location stays private and is shared in chat only if you choose.")+'</small>';
    box.classList.remove("hidden");
  }else{box.innerHTML="";box.classList.add("hidden")}
}
function previewProfilePhoto(input){
  var f=input.files&&input.files[0];if(!f)return;
  if(f.type&&f.type.indexOf("image/")!==0){toast("Please select a picture (image) only");input.value="";return}
  if(f.size>10*1024*1024){toast("Please keep the picture under 10 MB");input.value="";return}
  state.pendingProfilePhotoFile=f;
  if(state.pendingProfilePhotoURL)URL.revokeObjectURL(state.pendingProfilePhotoURL);
  state.pendingProfilePhotoURL=URL.createObjectURL(f);
  var name=($("lName")&&$("lName").value)||(state.user&&state.user.name)||"Profile";
  var box=$("lPhotoPreview");
  if(box)box.innerHTML=avatarHTML(name,state.pendingProfilePhotoURL,"width:58px;height:58px;font-size:22px");
  var cta=$("lPhotoCta");if(cta)cta.textContent="Change";
  toast("Picture selected \u2014 it will be saved when your account is created");
}
function clearPendingProfilePhoto(){
  state.pendingProfilePhotoFile=null;
  if(state.pendingProfilePhotoURL)URL.revokeObjectURL(state.pendingProfilePhotoURL);
  state.pendingProfilePhotoURL="";
}
var MAX_PHOTO_DATAURL=95*1024;    
var MAX_VIDEO_BYTES=470*1024;         
var MAX_PROOF_VIDEO_BYTES=720*1024;   
var AD_VIDEO_MAX_DIM=720,PROOF_VIDEO_MAX_DIM=854;
var MAX_VIDEO_SECONDS=12;
var AD_VIDEO_BPS=272000,PROOF_VIDEO_BPS=420000,VIDEO_AUDIO_BPS=24000;
var MAX_AD_DOC_CHARS=950*1024;
function loadImageBitmap(file){
  if(window.createImageBitmap){
    try{return createImageBitmap(file,{imageOrientation:"from-image"}).catch(function(){return createImageBitmap(file)})}
    catch(e){ }
  }
  return new Promise(function(resolve,reject){
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){URL.revokeObjectURL(url);resolve(img)};
    img.onerror=function(){URL.revokeObjectURL(url);
      var e=new Error("Picture could not be read");e.code="trustsell/photo-read";reject(e)};
    img.src=url;
  });
}
var AD_PHOTO_RATIO=4/3;  
async function compressImageToDataURL(file,maxChars,frameRatio){
  var bmp;
  try{bmp=await loadImageBitmap(file)}
  catch(err){if(err&&err.code)throw err;
    var e=new Error("Picture could not be read");e.code="trustsell/photo-read";throw e}
  var iw=bmp.width||bmp.naturalWidth,ih=bmp.height||bmp.naturalHeight;
  if(!iw||!ih){var e2=new Error("Picture could not be read");e2.code="trustsell/photo-read";throw e2}
  var sx=0,sy=0,sw=iw,sh=ih;
  if(frameRatio&&frameRatio>0){
    if(iw/ih>frameRatio){sw=Math.round(ih*frameRatio);sx=Math.round((iw-sw)/2)}
    else{sh=Math.round(iw/frameRatio);sy=Math.round((ih-sh)/2)}
  }
  var attempts=[[1080,0.72],[960,0.68],[880,0.64],[800,0.6],[720,0.54],[640,0.48],[560,0.42],[480,0.36],[420,0.3]];
  var best="";
  for(var i=0;i<attempts.length;i++){
    var maxDim=attempts[i][0],quality=attempts[i][1];
    var scale=Math.min(1,maxDim/Math.max(sw,sh));
    var canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(sw*scale));canvas.height=Math.max(1,Math.round(sh*scale));
    var ctx=canvas.getContext("2d");
    ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
    ctx.drawImage(bmp,sx,sy,sw,sh,0,0,canvas.width,canvas.height);
    var jpegURL=canvas.toDataURL("image/jpeg",quality);
    var dataURL=jpegURL;
    try{
      var webpURL=canvas.toDataURL("image/webp",quality);
      if(webpURL.indexOf("data:image/webp")===0&&webpURL.length<jpegURL.length)
        dataURL=webpURL;
    }catch(e){ }
    best=dataURL;
    if(dataURL.length<=(maxChars||MAX_PHOTO_DATAURL))break;
  }
  if(bmp.close)bmp.close();
  if(!best||best.length>700*1024){
    var e3=new Error("Picture is too large");e3.code="trustsell/photo-read";throw e3}
  return best;
}
