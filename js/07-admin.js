/* Admin panel. */
"use strict";
/* Admin */
var ADMIN_EMAIL_HASH="99850e8b89e1c028";
function adminEmailHash(email){
  var str=String(email||"").trim().toLowerCase();
  var h1=0xdeadbeef^7,h2=0x41c6ce57^7;
  for(var i=0;i<str.length;i++){
    var ch=str.charCodeAt(i);
    h1=Math.imul(h1^ch,2654435761);
    h2=Math.imul(h2^ch,1597334677);
  }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  function hex(n){return ("00000000"+(n>>>0).toString(16)).slice(-8)}
  return hex(h2)+hex(h1);
}
function isAdminEmail(email){
  return !!email&&adminEmailHash(email)===ADMIN_EMAIL_HASH;
}
function isAdmin(){
  return !!(state.user&&state.user.email&&isAdminEmail(state.user.email));
}
/* Admin data comes only from the Python server, after
   sign-in and the two-step check. If the server is down
   the panel shows an error instead of any data. */
var ADMIN_SERVER_URL=SERVER_URL;
var adminServerSession="",adminServerTimer=null,adminServerReady=false;
function adminServerMode(){return true}
function adminFakeDoc(d){return{id:d.id,data:function(){return d}}}
async function adminServerPost(path,body){
  return await serverPost(path,body);
}
async function adminServerAction(kind,collection,id,fields){
  if(!adminServerSession)await adminServerLogin();
  var out=await adminServerPost("/admin/action",
    {session:adminServerSession,kind:kind,collection:collection,
     id:String(id),fields:fields||{}});
  if(out&&out.status==="session_expired"){
    await adminServerLogin();
    out=await adminServerPost("/admin/action",
      {session:adminServerSession,kind:kind,collection:collection,
       id:String(id),fields:fields||{}});
  }
  if(!out||!out.ok)throw new Error(
    (out&&out.message)||"Server action nahi hua");
  return out;
}

function askAdminTwoStepCode(){
  return new Promise(function(resolve){
    var wrap=document.createElement("div");
    wrap.setAttribute("role","dialog");
    wrap.setAttribute("aria-modal","true");
    wrap.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(10,40,26,.55);padding:16px";
    wrap.innerHTML='<div style="background:#fff;border-radius:16px;padding:22px;max-width:340px;width:100%;box-shadow:0 18px 50px rgba(0,0,0,.25)">'
      +'<h3 style="margin:0 0 6px;font-size:17px;color:#123d29">Admin two-step code</h3>'
      +'<p style="margin:0 0 14px;font-size:13px;color:#567365">Enter the 6-digit code from your authenticator app.</p>'
      +'<input id="adminTwoStepInput" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" '
      +'style="width:100%;box-sizing:border-box;padding:12px;font-size:18px;letter-spacing:4px;text-align:center;border:1px solid #d2eee1;border-radius:10px">'
      +'<div style="display:flex;gap:10px;margin-top:16px">'
      +'<button type="button" id="adminTwoStepCancel" style="flex:1;padding:11px;border-radius:10px;border:1px solid #d2eee1;background:#fff;color:#123d29;font-weight:600">Cancel</button>'
      +'<button type="button" id="adminTwoStepOk" style="flex:1;padding:11px;border-radius:10px;border:0;background:#53c898;color:#063f31;font-weight:600">Verify</button>'
      +'</div></div>';
    document.body.appendChild(wrap);
    var input=wrap.querySelector("#adminTwoStepInput");
    function done(value){wrap.remove();resolve(value)}
    wrap.querySelector("#adminTwoStepOk").onclick=function(){done(input.value.trim())};
    wrap.querySelector("#adminTwoStepCancel").onclick=function(){done("")};
    input.addEventListener("keydown",function(e){
      if(e.key==="Enter")done(input.value.trim());
      if(e.key==="Escape")done("");
    });
    setTimeout(function(){input.focus()},50);
  });
}

async function adminServerLogin(){
  await withTimeout(ensureFirebase(),"sdk");
  var user=fbAuth&&fbAuth.currentUser;
  if(!user)throw new Error("Admin login pehle karo");
  var idToken=await user.getIdToken();
  var out=await adminServerPost("/admin/login",{id_token:idToken});
  if(out&&out.status==="two_step_required"){
    var code=await askAdminTwoStepCode();
    if(!code)throw new Error("Two-step code chahiye");
    out=await adminServerPost("/admin/login",
      {id_token:idToken,code:String(code).trim()});
  }
  if(!out||!out.ok){
    var loginErr=new Error((out&&out.message)||"Server login nahi hua");
    loginErr.status=(out&&out.status)||"";throw loginErr;
  }
  adminServerSession=out.session;adminServerReady=true;
  return out;
}
function adminServerApply(key,docs){
  if(key==="ads"){
    adminAdsCache=docs.map(function(d){return mapRealAd(adminFakeDoc(d))});
  }else if(key==="users"){
    adminData.users=docs.map(function(d){d.uid=d.id;return d});
    adminData.users.sort(function(a,b){
      return tsMillis(b.createdAt)-tsMillis(a.createdAt)});
  }else if(key==="chats"){
    adminData.chats=docs.map(function(d){
      return adminChatRow(adminFakeDoc(d))});
    adminData.chats.sort(function(a,b){
      return tsMillis(b.updatedAt)-tsMillis(a.updatedAt)});
  }else if(key==="reports"){
    adminData.reports=docs;
    adminData.reports.sort(function(a,b){
      return tsMillis(b.updatedAt||b.createdAt)
        -tsMillis(a.updatedAt||a.createdAt)});
  }else{
    adminData.support=docs;
    adminData.support.sort(function(a,b){
      return tsMillis(b.updatedAt)-tsMillis(a.updatedAt)});
  }
  adminData.loaded[key]=true;delete adminData.errors[key];
  adminData.counts={users:adminData.users.length,
    ads:adminAdsCache.length,chats:adminData.chats.length};
  if(key==="chats"||key==="reports"||key==="support")
    adminAlertCheck(key);
  renderAdminContent();
}
async function adminServerLoadKey(key){
  var col={users:"profiles"}[key]||key;
  var out=await adminServerPost("/admin/data",
    {session:adminServerSession,collection:col,
     limit:adminLimits[key]||100});
  if(out&&out.status==="session_expired"){
    await adminServerLogin();
    out=await adminServerPost("/admin/data",
      {session:adminServerSession,collection:col,
       limit:adminLimits[key]||100});
  }
  if(!out||!out.ok)throw new Error(
    (out&&out.message)||"Server se data nahi aaya");
  adminServerApply(key,out.docs||[]);
}
async function adminServerLoadAll(){
  var keys=["ads","users","chats","reports","support"];
  /* Load all five sections together, not one by one. */
  await Promise.all(keys.map(async function(key){
    try{await adminServerLoadKey(key)}
    catch(err){
      adminData.errors[key]=String(err&&err.message||err);
      adminData.loaded[key]=true;renderAdminContent();
    }
  }));
}
async function startAdminServerMode(){
  try{
    if(!adminServerSession)await adminServerLogin();
    await adminServerLoadAll();
  }catch(err){
    adminServerReady=false;adminServerSession="";
    var c=$("adminContent");
    if(c)c.innerHTML='<div class="empty"><b>Server se panel nahi khula</b>'
      +esc(String(err&&err.message||err))
      +'<br><br><button class="btn primary" '
      +'onclick="startAdminListeners()">Try again</button></div>';
    adminUnsubs=[];
    return true;
  }
  if(adminServerTimer)clearInterval(adminServerTimer);
  adminServerTimer=setInterval(function(){
    if(isAdmin()&&currentRoute().name==="admin")
      adminServerLoadAll().catch(function(){});
  },20000);
  return true;
}
function renderAdminLogin(){
  warmServer();
  /* Login */
  if($("adminLoginForm"))return;
  $("adminBody").innerHTML=
    '<div class="admin-login"><h3>Admin Login</h3>'
    +'<p>Enter the admin email and password to open the panel. This login is for the admin only — regular users have no access.</p>'
    +'<form id="adminLoginForm" onsubmit="return submitAdminAuth(event)">'
    +'<label class="f" for="aEmail">Admin email</label>'
    +'<input class="inp" id="aEmail" type="email" placeholder="you@example.com" required autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="email">'
    +'<label class="f" for="aPassword">Password</label>'
    +'<input class="inp" id="aPassword" type="password" placeholder="At least 6 characters" required minlength="6" autocomplete="current-password">'
    +'<div class="form-error" id="adminAuthError" role="alert"></div>'
    +'<button class="btn primary" id="adminAuthBtn" type="submit">Log in and open panel</button>'
    +googleBtnHTML("admin")
    +'<p style="text-align:center;margin-top:10px">Select the admin Google account — the panel opens automatically.</p>'
    +'</form>'
    +'<button class="link-btn" type="button" onclick="adminForgotPassword(this)">Forgot password?</button>'
    +'<button class="link-btn" type="button" onclick="goHome()">← Back to website</button>'
    +'</div>';
}
async function adminForgotPassword(btn){
  var email=$("aEmail")?$("aEmail").value.trim().toLowerCase():"";
  if(!email){showFormError("adminAuthError","Enter the admin email first, then tap this.");return}
  btn.disabled=true;btn.textContent="Sending reset email…";
  try{await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbAuth.sendPasswordResetEmail(email),"auth");
    showFormError("adminAuthError","");
    toast("Password reset email sent")}
  catch(err){showFormError("adminAuthError",fbErrorMessage(err,(err&&err.step)||"auth"))}
  finally{btn.disabled=false;btn.textContent="Forgot password?"}
}
async function submitAdminAuth(e){
  e.preventDefault();
  var email=$("aEmail").value.trim().toLowerCase(),password=$("aPassword").value,btn=$("adminAuthBtn");
  showFormError("adminAuthError","");
  btn.disabled=true;btn.textContent="Connecting to Firebase…";
  try{await withTimeout(ensureFirebase(),"sdk");await waitPersistence()}
  catch(loadErr){
    showFormError("adminAuthError",fbErrorMessage(loadErr,"sdk"));
    btn.disabled=false;btn.textContent="Log in and open panel";
    return false;
  }
  state.authBusy=true;
  try{
    btn.textContent="Logging in…";
    var cred=await withTimeout(fbAuth.signInWithEmailAndPassword(email,password),"auth");
    var profile=null;
    try{
      var doc=null;
      try{doc=await fbDb.collection("profiles").doc(cred.user.uid).get({source:"cache"})}catch(ignoreCache){}
      if(!doc||!doc.exists)
        doc=await withTimeout(fbDb.collection("profiles").doc(cred.user.uid).get(),"firestore");
      if(doc.exists){var d=doc.data();profile={uid:cred.user.uid,email:email,type:d.type||"personal",
        name:d.name||"Admin",city:d.city||state.city,mobile:d.mobile||"",addr:d.addr||"",
        timing:d.timing||"",pin:realPin(d.pin,d.city||state.city),photoURL:d.photoURL||"",photoError:"",
        ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,
        profileSaved:true,profileMissing:false,profileError:""}}
    }catch(ignore){}
    if(!profile)profile={uid:cred.user.uid,email:email,type:"personal",
      name:cred.user.displayName||"Admin",city:state.city,mobile:"",addr:"",timing:"",pin:null,
      photoURL:"",photoError:"",ratingSum:0,ratingCount:0,
      profileSaved:false,profileMissing:true,profileError:""};
    applyUser(profile);
    if(isAdminEmail(email))toast("Admin logged in — panel is open");
    else toast("This account has no admin access");
  }catch(err){
    showFormError("adminAuthError",fbErrorMessage(err,(err&&err.step)||"auth"));
    if(document.body.contains(btn)){btn.disabled=false;btn.textContent="Log in and open panel"}
  }finally{state.authBusy=false}
  return false;
}
async function adminSwitchAccount(){
  stopAdminListeners();
  try{await withTimeout(ensureFirebase(),"sdk");
    if(fbAuth)await withTimeout(fbAuth.signOut(),"auth")}catch(ignore){}
  state.pendingAction=null;
  applyUser(null);
  if(currentRoute().name==="admin")showAdminScreen();
}
function adminLoadingHTML(title,sub){
  return '<div class="admin-loading" role="status" aria-live="polite">'
    +'<div class="admin-spin" aria-hidden="true"></div><b>'+esc(title)+'</b>'
    +'<span>'+esc(sub)+'</span>'
    +'<div class="admin-skel" aria-hidden="true"><i></i><i></i><i></i></div></div>';
}
var adminAuthWaitTimer=null;
function showAdminScreen(){
  syncRouteChrome("admin");
  setActiveNav("");
  showScreen("ovAdmin");
  if(!state.user&&!state.authResolved){
    $("adminBody").innerHTML=adminLoadingHTML("Opening admin panel…",
      "Checking your account and loading live data. No refresh needed.");
    ensureFirebase().catch(function(){});
    if(adminAuthWaitTimer)clearTimeout(adminAuthWaitTimer);
    adminAuthWaitTimer=setTimeout(function(){
      adminAuthWaitTimer=null;
      if(currentRoute().name==="admin"&&!state.user&&!state.authResolved){
        state.authResolved=true;renderAdminLogin();
      }
    },8000);
    return;
  }
  if(adminAuthWaitTimer){clearTimeout(adminAuthWaitTimer);adminAuthWaitTimer=null}
  if(!state.user){
    renderAdminLogin();
    return;
  }
  if(!isAdmin()){
    stopAdminListeners();
    $("adminBody").innerHTML='<div class="admin-login"><h3>No access</h3>'
      +'<p><b>'+esc(state.user.email||"")+'</b> is logged in. This panel is only for the admin account; this account has no access.</p>'
      +'<button class="btn primary" onclick="adminSwitchAccount()">Log out and log in as admin</button>'
      +'<button class="link-btn" type="button" onclick="goHome()">← Back to website</button></div>';
    return;
  }
  /* Search */
  if($("adminContent")&&adminUnsubs.length){renderAdminContent();return}
  startAdminPanel();
}
var adminAdsCache=[];
var adminData={users:[],chats:[],reports:[],support:[],counts:{users:null,ads:null,chats:null},
  loaded:{ads:false,users:false,chats:false,reports:false,support:false},errors:{}};
var adminOpenReportId=null;
var adminOpenChatId=null,adminChatMsgs={},adminChatErr={},adminChatLoading={};
var adminUnsubs=[],adminSearchQ="",adminFilter="all",adminCountTimer=null;
/* Admin */
var ADMIN_PAGE=100;
var adminLimits={ads:100,users:100,chats:100,reports:100,support:100};
var adminShown={ads:100,users:100,chats:100,reports:100,support:100,violations:100};
var adminUnsubMap={},adminSearchExtra={users:[],ads:[],chats:[]},adminSearchTimer=null;
var adminListenersStarting=false,adminLastHtml="",adminCountsAt=0,adminMobileMode=null;
var adminSeen={viol:{},support:{},reports:{}},adminFirstLoad={chats:true,support:true,reports:true};
var adminLiveTimer=null;
function stopAdminListeners(){
  adminUnsubs.forEach(function(u){try{u()}catch(e){}});
  adminUnsubs=[];
  if(adminServerTimer){clearInterval(adminServerTimer);adminServerTimer=null}
  if(adminServerSession&&adminServerMode())
    adminServerPost("/admin/logout",
      {session:adminServerSession}).catch(function(){});
  adminServerSession="";
  if(adminCountTimer){clearTimeout(adminCountTimer);adminCountTimer=null}
  if(adminLiveTimer){clearInterval(adminLiveTimer);adminLiveTimer=null}
  adminSeen={viol:{},support:{},reports:{}};adminFirstLoad={chats:true,support:true,reports:true};
  /* Chat */
  adminAdsCache=[];adminOpenReportId=null;adminOpenChatId=null;adminChatMsgs={};adminChatErr={};adminChatLoading={};
  adminData={users:[],chats:[],reports:[],support:[],counts:{users:null,ads:null,chats:null},
    loaded:{ads:false,users:false,chats:false,reports:false,support:false},errors:{}};
  adminLastHtml="";adminCountsAt=0;adminSearchQ="";
  adminUnsubMap={};adminSearchExtra={users:[],ads:[],chats:[]};
  adminLimits={ads:100,users:100,chats:100,reports:100,support:100};
  adminShown={ads:100,users:100,chats:100,reports:100,support:100,violations:100};
  if(typeof adminSupportDrafts!=="undefined")adminSupportDrafts={};
  promoDraft=null;subCodeDraft=null;subCodeLoaded=false;subCodeError="";subCodeCounts={};
}
function adminNotify(title,body,tag){
  toast(title);
  try{if(typeof notifSupported==="function"&&notifSupported()&&Notification.permission==="granted")
    showTrustNotification(title,body,tag,"#/ts-control-7k9x2")}catch(e){}
}
function adminAlertCheck(kind){
  if(!isAdmin())return;
  var first=adminFirstLoad[kind];
  if(kind==="chats"){
    adminData.chats.forEach(function(c){
      var v=violationOfChat(c);if(!v)return;
      var key=c.id+"|"+(v.count||1)+"|"+(v.text||"");
      if(adminSeen.viol[key])return;adminSeen.viol[key]=1;
      if(!first)adminNotify("Trust Sell Admin — chat violation",
        v.category+" by "+(v.senderName||"a user")+" on "+(c.adTitle||"an ad"),"ts-admin-viol-"+c.id);
    });
  }else if(kind==="support"){
    (adminData.support||[]).forEach(function(t){
      if(!t.unreadAdmin)return;
      var key=t.id+"|"+tsMillis(t.updatedAt);
      if(adminSeen.support[key])return;adminSeen.support[key]=1;
      if(first)return;
      var txt=((t.topic||"")+" "+(t.lastMessage||"")).toLowerCase();
      var slip=/payment|slip|easypaisa|jazzcash|raast|transaction|subscription|boost/.test(txt);
      adminNotify(slip?"Trust Sell Admin — payment slip / payment message":"Trust Sell Admin — new support message",
        (t.name||"User")+": "+String(t.lastMessage||t.topic||"New message").slice(0,90),"ts-admin-sup-"+t.id);
    });
  }else if(kind==="reports"){
    adminData.reports.forEach(function(r){
      if(r.status==="resolved")return;
      var key=r.id+"|"+tsMillis(r.updatedAt||r.createdAt);
      if(adminSeen.reports[key])return;adminSeen.reports[key]=1;
      if(!first)adminNotify("Trust Sell Admin — new report",
        (r.type==="chat"?"Chat report":"Ad report")+" — "+(r.adTitle||"Trust Sell ad"),"ts-admin-rep-"+r.id);
    });
  }
  adminFirstLoad[kind]=false;
  updateAdminFilterBadges();
}
function updateAdminFilterBadges(){
  var box=$("adminFilters");if(!box)return;
  var viol=adminData.chats.filter(function(c){return violationOfChat(c)}).length;
  var sup=(adminData.support||[]).filter(function(t){return t.unreadAdmin}).length;
  var rep=adminData.reports.filter(function(r){return r.status!=="resolved"}).length;
  var counts={violations:viol,support:sup,reports:rep};
  box.querySelectorAll("button[data-af]").forEach(function(b){
    var k=b.getAttribute("data-af"),n=counts[k]||0;
    var label={all:"All",violations:"Violations",support:"Support",users:"Users",ads:"Ads",chats:"Chats",reports:"Reports",promo:"Ad Slot",banner:"Home Banner",codes:"Promo Codes"}[k]||k;
    b.innerHTML=label+(n?' <span class="admin-badge">'+n+'</span>':"");
  });
}
function startAdminLiveTimer(){
  if(adminLiveTimer)return;
  adminLiveTimer=setInterval(function(){
    if(!isAdmin()){stopAdminListeners();return}
    if(currentRoute().name==="admin"){
      if(!adminUnsubs.length&&!adminListenersStarting)startAdminListeners();
      refreshAdminCounts();
    }
  },1000);
}
document.addEventListener("visibilitychange",function(){
  if(!document.hidden&&isAdmin()&&currentRoute().name==="admin"){
    if(!adminUnsubs.length&&!adminListenersStarting)startAdminListeners();
    adminCountsAt=0;refreshAdminCounts();renderAdminContent();
  }
});
function startAdminPanel(){
  /* Search */
  $("adminBody").innerHTML=
    '<div class="admin-toolbar"><span class="admin-live"><i></i>LIVE — updates automatically</span>'
    +'<button class="btn" onclick="enableNotifications(this)">🔔 Admin alerts</button>'
    +'<input class="admin-search" id="adminSearch" type="search" placeholder="Search ads, sellers, users, email, city…" '
    +'value="'+esc(adminSearchQ)+'" oninput="adminSearchQ=this.value;renderAdminContent();adminServerSearch()" aria-label="Admin search"></div>'
    +'<div class="admin-toolbar"><div class="admin-filters" id="adminFilters">'
    +[["all","All"],["violations","Violations"],["support","Support"],["users","Users"],["ads","Ads"],["chats","Chats"],["reports","Reports"],["promo","Ad Slot"],["banner","Home Banner"],["codes","Promo Codes"]].map(function(f){
        return '<button data-af="'+f[0]+'" class="'+(adminFilter===f[0]?"active":"")+'" onclick="setAdminFilter(\''+f[0]+'\')">'+f[1]+'</button>'}).join("")
    +'</div><button class="btn" style="margin-left:auto" onclick="logout()">Logout</button></div>'
    +'<div id="adminContent">'+adminLoadingHTML("Connecting live data…",
      "New users, ads and chats appear here automatically, no refresh needed.")+'</div>';
  startAdminListeners();startAdminLiveTimer();updateAdminFilterBadges();
  loadAdminPromoCodes();
}
function setAdminFilter(f){
  adminFilter=f;
  if(f==="codes")loadAdminPromoCodes();
  var btns=$("adminFilters").querySelectorAll("button");
  var keys=["all","violations","support","users","ads","chats","reports","promo","banner","codes"];
  for(var i=0;i<btns.length;i++)btns[i].classList.toggle("active",keys[i]===f);
  renderAdminContent();
}
function refreshAdminCounts(){
  adminData.counts={users:adminData.users.length,
    ads:adminAdsCache.length,chats:adminData.chats.length};
}
function restartAdminListeners(){
  stopAdminListeners();
  if(currentRoute().name==="admin"&&isAdmin())startAdminPanel();
}
async function startAdminListeners(){
  if(adminUnsubs.length||adminListenersStarting||!isAdmin())return;
  adminUnsubs=[function(){}]; /* panel khula hai nishani */
  startAdminLiveTimer();
  await startAdminServerMode();
}
function adminChatRow(d){var c=d.data()||{};
  return{id:d.id,adId:c.adId,adTitle:c.adTitle,adPrice:c.adPrice,
    buyerUid:c.buyerUid,sellerUid:c.sellerUid,participants:c.participants,
    participantNames:c.participantNames,updatedAt:c.updatedAt,createdAt:c.createdAt,
    lastMessage:c.lastMessage,lastSenderUid:c.lastSenderUid,lastSenderName:c.lastSenderName,
    violationFlag:c.violationFlag,violationCategory:c.violationCategory,
    violationText:c.violationText,violationSenderUid:c.violationSenderUid,
    violationSenderName:c.violationSenderName,violationCount:c.violationCount,
    violationAtClient:c.violationAtClient}}
function startAdminListener(key){
  adminServerLoadKey(key).catch(function(err){
    adminData.errors[key]=String(err&&err.message||err);
    adminData.loaded[key]=true;renderAdminContent()});
}
function adminShowMore(key){
  adminShown[key]=(adminShown[key]||100)+ADMIN_PAGE;
  var loaded={ads:adminAdsCache.length,users:adminData.users.length,
    chats:adminData.chats.length,reports:adminData.reports.length,
    support:(adminData.support||[]).length}[key]||0;
  if(adminLimits[key]&&loaded>=adminLimits[key]){
    adminLimits[key]=adminLimits[key]*2;
    startAdminListener(key);
  }
  renderAdminContent();
}
function adminServerSearch(){
  clearTimeout(adminSearchTimer);
  var q=String(adminSearchQ||"").trim();
  if(q.length<3||!isAdmin())return;
  adminSearchTimer=setTimeout(async function(){
    if(String(adminSearchQ||"").trim()!==q)return;
    try{
      if(!adminServerSession)await adminServerLogin();
      var out=await adminServerPost("/admin/search",
        {session:adminServerSession,query:q});
      if(out&&out.status==="session_expired"){
        await adminServerLogin();
        out=await adminServerPost("/admin/search",
          {session:adminServerSession,query:q});
      }
      if(!out||!out.ok||String(adminSearchQ||"").trim()!==q)return;
      function mergeInto(list,items,idOf){
        var seen={};list.forEach(function(x){seen[String(idOf(x))]=1});
        items.forEach(function(x){if(!seen[String(idOf(x))])list.push(x)});
      }
      var us=(out.users||[]).map(function(u){u.uid=u.id;return u});
      mergeInto(adminSearchExtra.users,us,function(u){return u.uid});
      var as=(out.ads||[]).map(function(d){return mapRealAd(adminFakeDoc(d))});
      mergeInto(adminSearchExtra.ads,as,function(a){return a.id});
      var cs=(out.chats||[]).map(function(d){return adminChatRow(adminFakeDoc(d))});
      mergeInto(adminSearchExtra.chats,cs,function(c){return c.id});
      renderAdminContent();
    }catch(e){}
  },500);
}
function adminMatch(text){
  var q=normText(adminSearchQ);if(!q)return true;
  var hay=normText(text);
  return q.split(" ").every(function(w){return hay.indexOf(w)>=0});
}
function adminUserByUid(uid){
  for(var i=0;i<adminData.users.length;i++)
    if(adminData.users[i].uid===uid)return adminData.users[i];
  var ex=adminSearchExtra.users||[];
  for(var j=0;j<ex.length;j++)if(ex[j].uid===uid)return ex[j];
  return null;
}
function adminPerson(uid,names){
  var u=adminUserByUid(uid);
  var name=(names&&names[uid])||(u&&u.name)||"User";
  return{name:name,email:(u&&u.email)||""};
}
/* admin: suspend / lock / delete / activate */
function adminStatusPill(u){
  var st=accountStatusOf(u);
  if(isAdminEmail(u.email))return '<span class="admin-status">Admin</span>';
  return '<span class="admin-status'+(st==="active"?"":" "+st)+'">'+statusLabel(st)+'</span>';
}
function adminUserActionsHTML(u){
  if(isAdminEmail(u.email)||(state.user&&u.uid===state.user.uid))
    return '<span class="admin-acts"><span style="color:var(--muted);font-size:12.5px;font-weight:700">Admin account</span>'
      +'<button class="btn ghost-violet" onclick="adminToggleTick('+jsArg(u.uid)+')">'+(hasVerifiedTick(u)?"Remove tick":"Give tick")+'</button></span>';
  var st=accountStatusOf(u),id=jsArg(u.uid),out="";
  if(st==="active"){
    out+='<button class="btn danger" onclick="askAdminAction('+id+',\'suspended\')">Suspend</button>'
       +'<button class="btn" onclick="askAdminAction('+id+',\'locked\')">Lock</button>'
       +'<button class="btn danger-solid" onclick="askAdminAction('+id+',\'deleted\')">Delete</button>';
  }else if(st==="suspended"){
    out+='<button class="btn primary" onclick="askAdminAction('+id+',\'active\')">Unsuspend</button>'
       +'<button class="btn" onclick="askAdminAction('+id+',\'locked\')">Lock</button>'
       +'<button class="btn danger-solid" onclick="askAdminAction('+id+',\'deleted\')">Delete</button>';
  }else if(st==="locked"){
    out+='<button class="btn primary" onclick="askAdminAction('+id+',\'active\')">Unlock</button>'
       +'<button class="btn danger" onclick="askAdminAction('+id+',\'suspended\')">Suspend</button>'
       +'<button class="btn danger-solid" onclick="askAdminAction('+id+',\'deleted\')">Delete</button>';
  }else{
    out+='<button class="btn primary" onclick="askAdminAction('+id+',\'active\')">Restore account</button>';
  }
  out+='<button class="btn ghost-violet" onclick="adminToggleTick('+id+')">'+(hasVerifiedTick(u)?"Remove tick":"Give tick")+'</button>';
  return '<span class="admin-acts">'+out+'</span>';
}
var adminTickBusy={};
function adminToggleTick(uid){
  if(!isAdmin()||adminTickBusy[uid])return;
  var u=adminUserByUid(uid);if(!u)return;
  var give=!(u.verifiedTick===true||u.adminGrantedTick===true);
  if(!give&&(u.subscriptionActive===true||u.subscription==="active")){
    toast("Tick stays \u2014 this seller has an active subscription");return}
  adminTickBusy[uid]=true;
  adminServerAction("update","profiles",uid,{verifiedTick:give,adminGrantedTick:give})
    .then(function(){
      u.verifiedTick=give;u.adminGrantedTick=give;
      if(state.sellerProfiles[uid]){state.sellerProfiles[uid].verifiedTick=give;state.sellerProfiles[uid].adminGrantedTick=give}
      if(state.user&&state.user.uid===uid){state.user.verifiedTick=give;state.user.adminGrantedTick=give;cacheUserProfile(state.user)}
      renderAdminContent();renderAds();
      if(currentRoute().name==="profile")showProfileScreen();
      toast(give?"Tick granted \u2713 The Verified by Trust Sell tick is now shown":"Tick removed")})
    .catch(function(e){toast("Tick was not saved \u2014 server se save nahi hua")})
    .finally(function(){delete adminTickBusy[uid]});
}
var pendingAdminAction=null,adminActionBusy=false;
function askAdminAction(uid,action){
  if(!isAdmin())return;
  var u=adminUserByUid(uid);
  if(!u){toast("User not found in the panel list — wait for live data and try again");return}
  if(isAdminEmail(u.email)){toast("This action cannot be used on the admin account");return}
  pendingAdminAction={uid:uid,action:action,name:u.name||"User",email:u.email||""};
  var who='<b>'+esc(u.name||"User")+'</b>'+(u.email?' ('+esc(u.email)+')':"");
  var title,body,yes;
  if(action==="suspended"){title="Suspend this account?";yes="Yes, suspend";
    body=who+' will not be able to post ads or send chat messages. Their ads will be hidden from the website. They will see the reason below. You can unsuspend any time.'}
  else if(action==="locked"){title="Lock this account?";yes="Yes, lock";
    body=who+' will be fully locked — ad posting, chat and profile picture will stop. Their ads will be hidden from the website. They will see the reason below. You can unlock at any time.'}
  else if(action==="deleted"){title="Delete this account?";yes="Yes, delete account";
    body=who+' — permanent delete: all ads and the shop will be deleted, picture/mobile removed, login blocked, and this account will not appear in the admin panel again. Suspended/locked accounts stay visible; deleted ones do not.'}
  else{title="Activate this account?";yes="Yes, activate";
    body=who+' will become active again — ad posting and chat will work again.'}
  $("adminActionTitle").textContent=title;
  $("adminActionBody").innerHTML=body;
  $("adminActionReason").value=(action==="suspended"||action==="locked")?(u.statusReason||""):"";
  $("adminActionReason").placeholder=action==="active"?"Optional note":"e.g. Fake ads / fraud reports / abuse in chat";
  showFormError("adminActionError","");
  var yesBtn=$("adminActionYesBtn");
  yesBtn.disabled=false;yesBtn.textContent=yes;
  yesBtn.className="btn "+(action==="active"?"primary":"danger-solid");
  $("adminActionCancelBtn").disabled=false;
  $("adminActionConfirm").classList.add("open");
}
function closeAdminAction(){
  if(adminActionBusy)return;
  pendingAdminAction=null;
  $("adminActionConfirm").classList.remove("open");
}
async function confirmAdminAction(){
  if(adminActionBusy||!pendingAdminAction||!isAdmin())return;
  var act=pendingAdminAction;
  var reason=$("adminActionReason").value.trim().slice(0,200);
  if((act.action==="suspended"||act.action==="locked")&&!reason)
    reason=act.action==="suspended"?"Suspended by admin for breaking Trust Sell rules"
                                   :"Locked by admin for breaking Trust Sell rules";
  adminActionBusy=true;
  var yesBtn=$("adminActionYesBtn");
  yesBtn.disabled=true;yesBtn.textContent="Working\u2026";
  $("adminActionCancelBtn").disabled=true;
  showFormError("adminActionError","");
  try{
    if(act.action==="deleted"){
      if(!adminServerSession)await adminServerLogin();
      var out=await adminServerPost("/admin/delete-account",
        {session:adminServerSession,uid:act.uid,name:act.name||"",
         email:act.email||"",reason:reason});
      if(out&&out.status==="session_expired"){
        await adminServerLogin();
        out=await adminServerPost("/admin/delete-account",
          {session:adminServerSession,uid:act.uid,name:act.name||"",
           email:act.email||"",reason:reason});
      }
      if(!out||!out.ok)throw new Error(
        (out&&out.message)||"Delete nahi hua");
      toast(act.name+" deleted \u2713 "+(out.ads_deleted||0)
        +" ads and shop removed, login blocked");
    }else if(act.action==="active"){
      await adminServerAction("update","profiles",act.uid,
        {status:"active",statusReason:"",
         statusAt:new Date().toISOString(),statusBy:state.user.email,
         updatedAt:new Date().toISOString()});
      toast(act.name+" is active again \u2713 Ad posting and chat are restored");
    }else{
      await adminServerAction("update","profiles",act.uid,
        {status:act.action,statusReason:reason,
         statusAt:new Date().toISOString(),statusBy:state.user.email,
         updatedAt:new Date().toISOString()});
      toast(act.name+" "+act.action+" \u2713 The user will see the reason; ads/chat are stopped");
    }
    adminActionBusy=false;closeAdminAction();
    adminServerLoadAll().catch(function(){});
  }catch(err){
    adminActionBusy=false;
    var message=String(err&&err.message||"Action nahi hua — server se nahi hua, dobara koshish karo");
    showFormError("adminActionError",message);
    yesBtn.disabled=false;yesBtn.textContent="Try again";
    $("adminActionCancelBtn").disabled=false;
  }
}
/* admin: reports / reported chat */
function adminReportForChat(chatId){
  for(var i=0;i<adminData.reports.length;i++){
    var r=adminData.reports[i];
    if(r.type==="chat"&&r.chatId===chatId)return r;
  }
  return null;
}
function toggleAdminReport(reportId){
  adminOpenReportId=adminOpenReportId===reportId?null:reportId;
  renderAdminContent();
}
async function markReportResolved(reportId,resolved,btn){
  if(!isAdmin())return;
  if(btn)btn.disabled=true;
  try{
    await adminServerAction("update","reports",reportId,{
      status:resolved?"resolved":"open",
      resolvedAt:resolved?new Date().toISOString():null,
      resolvedBy:resolved?state.user.email:""});
    toast(resolved?"Report marked resolved \u2713":"Report reopened");
    adminServerLoadKey("reports").catch(function(){});
  }catch(err){
    toast("Report update nahi hua — server se nahi hua, dobara koshish karo");
    if(btn)btn.disabled=false;
  }
}

function toggleAdminChat(chatId){
  if(adminOpenChatId===chatId){adminOpenChatId=null;renderAdminContent();return}
  adminOpenChatId=chatId;
  if(!adminChatMsgs[chatId]&&!adminChatLoading[chatId])loadAdminChat(chatId);
  renderAdminContent();
}
async function loadAdminChat(chatId){
  if(!isAdmin())return;
  adminChatLoading[chatId]=true;delete adminChatErr[chatId];
  try{
    if(!adminServerSession)await adminServerLogin();
    var out=await adminServerPost("/admin/messages",
      {session:adminServerSession,chat_id:chatId,limit:100});
    if(out&&out.status==="session_expired"){
      await adminServerLogin();
      out=await adminServerPost("/admin/messages",
        {session:adminServerSession,chat_id:chatId,limit:100});
    }
    if(!out||!out.ok)throw new Error(
      (out&&out.message)||"Messages nahi aaye");
    var smsgs=out.docs||[];
    smsgs.sort(function(a,b){return msgStampMs(a)-msgStampMs(b)});
    adminChatMsgs[chatId]=smsgs;
  }catch(serr){
    adminChatErr[chatId]=String(serr&&serr.message||serr);
  }
  adminChatLoading[chatId]=false;
  if(currentRoute().name==="admin")renderAdminContent();
}
function adminChatHTML(c){
  var names=c.participantNames||{};
  var buyer=adminPerson(c.buyerUid,names),seller=adminPerson(c.sellerUid,names);
  var head='<div class="rep-chat"><h4>Chat — '+esc(buyer.name)+' ↔ '+esc(seller.name)+'</h4>'
    +'<p class="rep-note">Ad: '+esc(c.adTitle||"Trust Sell ad")+(c.adPrice?" · "+rs(c.adPrice):"")
    +'. If anything is wrong, use Suspend or Lock below.</p>';
  var acts="";
  [c.buyerUid,c.sellerUid].forEach(function(uid){
    var u=adminUserByUid(uid);
    if(u&&!isAdminEmail(u.email)&&accountStatusOf(u)==="active")
      acts+='<button class="btn danger" onclick="askAdminAction('+jsArg(uid)+',\'suspended\')">Suspend '+esc(u.name||"user")+'</button>'
           +'<button class="btn" onclick="askAdminAction('+jsArg(uid)+',\'locked\')">Lock '+esc(u.name||"user")+'</button>';
  });
  if(acts)head+='<div class="c-acts" style="margin:0 0 12px">'+acts+'</div>';
  if(adminChatLoading[c.id])return head+'<p style="color:var(--muted);margin:0">Loading messages…</p></div>';
  if(adminChatErr[c.id])return head+'<p style="color:#be123c;font-weight:700;margin:0">'+esc(adminChatErr[c.id])+'</p></div>';
  var msgs=adminChatMsgs[c.id]||[];
  if(!msgs.length)return head+'<p style="color:var(--muted);margin:0">No messages in this chat yet.</p></div>';
  var body=msgs.map(function(m){
    var when=m.createdAt?new Date(tsMillis(m.createdAt)).toLocaleString("en-GB",
      {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
    var inner="";
    if(m.type==="location"&&hasCoords(m.lat,m.lng))
      inner='📍 '+esc(m.label||"Shared location")+' — <a target="_blank" rel="noopener" href="'+mapsLink(m.lat,m.lng)+'">Open in Maps </a>('+Number(m.lat).toFixed(5)+", "+Number(m.lng).toFixed(5)+")";
    else if(m.type==="voice")
      inner='🎤 Voice message'+(m.duration?" — "+esc(fmtVoiceDur(m.duration)):"")
        +(/^data:audio\//.test(m.voiceURL||"")?'<br><audio controls preload="none" src="'+esc(m.voiceURL)+'"></audio>':"");
    else if(m.type==="proof-video")
      inner='● Live video proof'+(m.duration?" — "+esc(m.duration)+" sec":"")
        +(/^data:video\//.test(m.videoURL||"")?'<br><video controls playsinline preload="metadata" style="max-width:280px;width:100%;border-radius:12px" src="'+esc(m.videoURL)+'"></video>':"");
    else if(m.type==="offer")
      inner='<b>Offer: '+esc(rs(m.amount||0))+' </b>(asking '+esc(rs(m.askingPrice||0))+')';
    else if(m.type==="offer-response")
      inner='<b>'+esc(m.status==="accepted"?"Offer accepted at "+rs(m.amount||0):m.status==="rejected"?"Offer rejected":"Counter offer: "+rs(m.amount||0))+'</b>';
    else if(m.type==="proof-request")
      inner='<b>Video Proof Request</b><br>'+esc(m.text||"");
    else inner=esc(m.text||"");
    var mv=m.violation?{category:m.violationCategory||"Violation"}:violationCheck(m.text);
    return '<div class="rep-msg'+(m.senderUid===c.sellerUid?" me":"")+(mv?" viol-msg":"")+'"><small>'
      +esc(m.senderName||"User")+(m.senderUid===c.sellerUid?" · seller":" · buyer")
      +(when?" · "+esc(when):"")
      +(mv?' <span class="reported-tag">⚠ FLAGGED: '+esc(mv.category)+'</span>':"")
      +'</small>'+inner+'</div>';
  }).join("");
  return head+'<div class="rep-msgs">'+body+'</div></div>';
}
function reportedChatHTML(report){
  var msgs=Array.isArray(report.messages)?report.messages:[];
  var body=msgs.length?msgs.map(function(m){
    var culprit=m.senderUid&&m.senderUid===report.reportedUid;
    var when=m.createdMs?new Date(m.createdMs).toLocaleString("en-GB",
      {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
    return '<div class="rep-msg'+(culprit?" me":"")+'"><small>'+esc(m.senderName||"User")
      +(culprit?" · reported person":"")+(when?" · "+esc(when):"")+'</small>'
      +esc(m.text||"")+'</div>';
  }).join(""):'<p style="color:var(--muted);margin:0">No message copy was included in this report.</p>';
  return '<div class="rep-chat"><h4>Reported chat — '+esc(report.adTitle||"Trust Sell ad")+'</h4>'
    +'<p class="rep-note">These are only the reported-chat messages sent by the reporter. '
    +'Video/voice data is not copied, only a marker is shown. Open the full chat from View chat in the Chats section above.</p>'
    +'<div class="rep-msgs">'+body+'</div></div>';
}

var adminOrderBusy=false;
function adminAllAds(){
  var byId={};
  adminAdsCache.forEach(function(a){byId[String(a.id)]=a});
  (adminSearchExtra.ads||[]).forEach(function(a){if(!byId[String(a.id)])byId[String(a.id)]=a});
  FEATURED_ADS.forEach(function(a){if(!byId[String(a.id)])byId[String(a.id)]=a});
  return Object.keys(byId).map(function(k){return byId[k]});
}
function adminRankedAds(list){
  return (list||adminAllAds()).filter(function(a){return typeof a.adminRank==="number"})
    .sort(function(a,b){return a.adminRank-b.adminRank});
}
function adminSortedAds(list){
  return list.slice().sort(function(a,b){
    var ar=(typeof a.adminRank==="number")?a.adminRank:null,
        br=(typeof b.adminRank==="number")?b.adminRank:null;
    if(ar!==null||br!==null){
      if(ar===null)return 1;
      if(br===null)return -1;
      if(ar!==br)return ar-br;
    }
    return (b.createdMs||0)-(a.createdMs||0);
  });
}
function adminAdPositions(){
  var pos={};
  adminRankedAds().forEach(function(a,i){pos[String(a.id)]=i+1});
  return pos;
}
function setLocalAdminRank(id,rank){
  [adminAdsCache,REAL_ADS,FEATURED_ADS].forEach(function(list){
    list.forEach(function(a){if(String(a.id)===String(id))a.adminRank=rank});
  });
  if(rank===null){
    var inReal=REAL_ADS.some(function(a){return String(a.id)===String(id)});
    if(!inReal)FEATURED_ADS=FEATURED_ADS.filter(function(a){return String(a.id)!==String(id)});
  }else{
    var known=REAL_ADS.concat(FEATURED_ADS).some(function(a){return String(a.id)===String(id)});
    if(!known){
      var src=adminAdsCache.filter(function(a){return String(a.id)===String(id)})[0];
      if(src)FEATURED_ADS.push(src);
    }
  }
  syncAds();
}
function adminOrderError(err){
  return "Ad order was not saved — server se save nahi hua. Please try again.";
}
async function adminSaveAdRank(id,rank,successMsg){
  var ad=adminAllAds().filter(function(a){return String(a.id)===String(id)})[0];
  var prevRank=ad?ad.adminRank:null;
  var prevFeatured=FEATURED_ADS.slice();
  adminOrderBusy=true;
  setLocalAdminRank(id,rank);
  renderAds();renderAdminContent();
  try{
    await adminServerAction("update","ads",id,{adminRank:rank});
    adminOrderBusy=false;
    renderAds();renderAdminContent();
    toast(successMsg);
  }catch(err){
    FEATURED_ADS=prevFeatured;
    setLocalAdminRank(id,prevRank);
    adminOrderBusy=false;
    renderAds();renderAdminContent();
    toast(adminOrderError(err));
  }
}
async function adminRenumberFeatured(orderedIds,targetId,successMsg){
  var prev={};
  orderedIds.forEach(function(id){
    var a=adminAllAds().filter(function(x){return String(x.id)===String(id)})[0];
    prev[String(id)]=a?a.adminRank:null;
  });
  var prevFeatured=FEATURED_ADS.slice();
  adminOrderBusy=true;
  orderedIds.forEach(function(id,i){setLocalAdminRank(id,i+1)});
  renderAds();renderAdminContent();
  try{
    for(var i=0;i<orderedIds.length;i++)
      await adminServerAction("update","ads",orderedIds[i],{adminRank:i+1});
    adminOrderBusy=false;
    renderAds();renderAdminContent();
    toast(successMsg);
  }catch(err){
    FEATURED_ADS=prevFeatured;
    orderedIds.forEach(function(id){setLocalAdminRank(id,prev[String(id)])});
    adminOrderBusy=false;
    renderAds();renderAdminContent();
    toast(adminOrderError(err));
  }
}
function adminMoveAdToPosition(id,targetPos){
  var rankedExcl=adminRankedAds().filter(function(a){return String(a.id)!==String(id)});
  targetPos=Math.max(1,Math.min(Math.round(targetPos)||1,rankedExcl.length+1));
  var prev=rankedExcl[targetPos-2]||null,next=rankedExcl[targetPos-1]||null;
  var msg="Ad moved to Featured position "+targetPos+" ✓ It will show there on the main page";
  if(!prev&&!next){adminSaveAdRank(id,1,msg);return}
  if(!prev){
    if(next.adminRank>0.000001){adminSaveAdRank(id,next.adminRank/2,msg);return}
  }else if(!next){
    adminSaveAdRank(id,prev.adminRank+1,msg);return;
  }else if(next.adminRank-prev.adminRank>0.000001){
    adminSaveAdRank(id,(prev.adminRank+next.adminRank)/2,msg);return;
  }
  var ordered=rankedExcl.map(function(a){return String(a.id)});
  ordered.splice(targetPos-1,0,String(id));
  adminRenumberFeatured(ordered,id,msg);
}
function adminMoveAd(id,action){
  if(!isAdmin()||adminOrderBusy)return;
  var ranked=adminRankedAds();
  var pos=0;
  ranked.forEach(function(a,i){if(String(a.id)===String(id))pos=i+1});
  if(action==="remove"){
    if(!pos){toast("This ad is already in normal position");return}
    adminSaveAdRank(id,null,"Ad removed from Featured ✓ It is back in normal position");
    return;
  }
  if(action==="top"){
    if(pos===1){toast("This ad is already at the top");return}
    adminMoveAdToPosition(id,1);return;
  }
  if(action==="up"){
    if(pos===1){toast("This ad is already at the top");return}
    adminMoveAdToPosition(id,pos?pos-1:ranked.length+1);return;
  }
  if(action==="down"){
    if(!pos){toast("This ad is already in normal position — use Move to top or Up to feature it");return}
    if(pos>=ranked.length){
      adminSaveAdRank(id,null,"Ad moved down to normal position ✓");
      return;
    }
    adminMoveAdToPosition(id,pos+1);return;
  }
}
function adminSetAdPosition(btn,id){
  if(!isAdmin()||adminOrderBusy)return;
  var wrap=btn&&btn.parentNode;
  var input=wrap?wrap.querySelector(".admin-pos-input"):null;
  var value=input?parseInt(input.value,10):NaN;
  if(!value||value<1){toast("Write a position number first — 1 means the very top");if(input)input.focus();return}
  adminMoveAdToPosition(id,value);
}
function adminOrderHTML(a,pos){
  var dis=adminOrderBusy?" disabled":"";
  return '<span class="admin-order-acts">'
    +'<button class="btn ghost-violet"'+dis+' onclick="adminMoveAd('+jsArg(a.id)+',\'top\')">Move to top</button>'
    +'<button class="btn ghost-violet"'+dis+' aria-label="Move up" onclick="adminMoveAd('+jsArg(a.id)+',\'up\')">↑ Up</button>'
    +'<button class="btn ghost-violet"'+dis+' aria-label="Move down" onclick="adminMoveAd('+jsArg(a.id)+',\'down\')">↓ Down</button>'
    +'<span class="admin-pos-wrap"><input class="admin-pos-input" data-pos-id="'+esc(a.id)+'" type="number" min="1" inputmode="numeric"'
    +' placeholder="No." value="'+esc(pos||"")+'" aria-label="Featured position number for '+esc(a.title)+'"'
    +' onkeydown="if(event.key===\'Enter\'){event.preventDefault();adminSetAdPosition(this.nextElementSibling,'+jsArg(a.id)+')}">'
    +'<button class="btn ghost-violet"'+dis+' onclick="adminSetAdPosition(this,'+jsArg(a.id)+')">Set position</button></span>'
    +(pos?'<button class="btn"'+dis+' onclick="adminMoveAd('+jsArg(a.id)+',\'remove\')">Remove from top</button>':"")
    +'</span>';
}

function adminIsMobile(){return window.innerWidth<=680}
window.addEventListener("resize",function(){
  if(currentRoute().name!=="admin")return;
  var m=adminIsMobile();
  if(adminMobileMode!==null&&m!==adminMobileMode)renderAdminContent();
});
function renderAdminContent(){
  var _ae=document.activeElement;
  if(_ae&&_ae.id&&_ae.id.indexOf("promo")===0)capturePromoDraft();
  if(_ae&&_ae.id&&_ae.id.indexOf("banner")===0)captureBannerDraft();
  if(_ae&&_ae.id&&_ae.id.indexOf("subCode")===0)captureSubCodeDraft();
  if(_ae&&_ae.classList&&_ae.classList.contains("sup-admin-reply"))
    adminSupportDrafts[_ae.id.replace("supReply-","")]=_ae.value;
  var box=$("adminContent");
  if(!box||currentRoute().name!=="admin"||!isAdmin())return;
  var mobile=adminIsMobile();adminMobileMode=mobile;
  var counts=adminData.counts;
  var usersAll=adminData.users.slice();
  (adminSearchExtra.users||[]).forEach(function(u){
    if(!usersAll.some(function(x){return x.uid===u.uid}))usersAll.push(u)});
  var users=usersAll.filter(function(u){return accountStatusOf(u)!=="deleted"
    &&adminMatch((u.name||"")+" "+(u.email||"")+" "+(u.city||"")+" "+(u.type||""))});
  var visibleUserCount=adminData.users.filter(function(u){return accountStatusOf(u)!=="deleted"}).length;
  var adminPos=adminAdPositions();
  var ads=adminSortedAds(adminAllAds()).filter(function(a){return adminMatch(a.title+" "+a.seller+" "+a.city+" "+a.area+" "+catById(a.cat).name+" "+adNumericId(a))});
  var chatsAll=adminData.chats.slice();
  (adminSearchExtra.chats||[]).forEach(function(c){
    if(!chatsAll.some(function(x){return x.id===c.id}))chatsAll.push(c)});
  var chats=chatsAll.filter(function(c){
    var names=c.participantNames||{};
    var buyer=adminPerson(c.buyerUid,names),seller=adminPerson(c.sellerUid,names);
    return adminMatch(buyer.name+" "+buyer.email+" "+seller.name+" "+seller.email+" "+(c.adTitle||""));
  });
  var reports=adminData.reports.filter(function(r){
    return adminMatch((r.type||"ad")+" "+(r.adTitle||"")+" "+(r.reporterName||"")+" "+(r.reporterEmail||"")
      +" "+(r.reportedName||"")+" "+(r.sellerName||"")+" "+(r.reason||"")+" "+(r.status||""));
  });
  var openReports=adminData.reports.filter(function(r){return r.status!=="resolved"}).length;
  var supportList=(adminData.support||[]).filter(function(t){
    return adminMatch((t.name||"")+" "+(t.mobile||"")+" "+(t.topic||"")+" "+(t.lastMessage||""))});
  var openSupport=(adminData.support||[]).filter(function(t){return t.unreadAdmin}).length;
  var violChats=adminData.chats.map(function(c){return{chat:c,v:violationOfChat(c)}})
    .filter(function(x){return x.v&&adminMatch(x.v.category+" "+x.v.senderName+" "+x.v.text+" "+(x.chat.adTitle||""))});
  var violBySender={};
  violChats.forEach(function(x){
    if(x.v.senderUid)violBySender[x.v.senderUid]=(violBySender[x.v.senderUid]||0)+x.v.count});
  var show=function(k){return adminFilter==="all"||adminFilter===k};
  function errLine(key){
    return adminData.errors[key]?'<p class="admin-err-small">Ye hissa abhi nahi khul raha (permission). '
      +'<button class="admin-err-btn" onclick="restartAdminListeners()">Try again</button></p>':"";
  }
  function capNote(n,what,key,shownCount){
    var more=(adminLimits[key]&&n>=adminLimits[key])||shownCount>(adminShown[key]||100);
    if(!more)return "";
    return '<p class="admin-sub">Showing '+Math.min(adminShown[key]||100,shownCount)
      +' of '+shownCount+' loaded '+what
      +(adminLimits[key]&&n>=adminLimits[key]?' — more are in the database.':'')
      +' <button class="btn ghost-violet" onclick="adminShowMore(\''+key+'\')">Show more '
      +what+'</button></p>';
  }
  function emptyLine(loaded,text){
    return '<p style="color:var(--muted);margin:0">'+(loaded?text:"Loading…")+'</p>';
  }
  function countText(n,fallback){return n!==null&&n!==undefined?n:fallback}

  var html='<p class="admin-summary"><b>'+visibleUserCount+'</b> users'
    +' &nbsp;·&nbsp;<b> '+countText(counts.ads,adminAdsCache.length)+'</b> ads'
    +' &nbsp;·&nbsp;<b> '+countText(counts.chats,adminData.chats.length)+'</b> chats'
    +' &nbsp;·&nbsp;<b> '+openReports+'</b> open reports'
    +' &nbsp;·&nbsp;<b> '+openSupport+'</b> new support messages'
    +' &nbsp;·&nbsp;<b style="color:#be123c"> '+violChats.length+'</b> chat violations'
    +' &nbsp;·&nbsp; Passwords are never shown here — they stay secure in Firebase, even the admin cannot see them.</p>';

  if(show("violations")&&(violChats.length||adminFilter==="violations")){
    html+='<div class="admin-sec viol-sec"><h3>⚠ Chat Violations ('+violChats.length+')</h3>'
      +'<p class="admin-sub">Messages auto-flagged for abuse, sexual content, illegal items, advance-payment/OTP scams or outside-contact sharing. This is a flag for your review — nobody is auto-banned. Open the chat, then Suspend or Lock if it is truly wrong.</p>'
      +errLine("chats");
    if(!violChats.length)
      html+=emptyLine(adminData.loaded.chats,"No flagged chat messages. Clean chats will stay empty here.");
    else html+='<div class="rep-cards">'+violChats.map(function(x){
      var c=x.chat,v=x.v;
      var sender=v.senderUid?adminUserByUid(v.senderUid):null;
      var repeats=v.senderUid?(violBySender[v.senderUid]||0):0;
      var when=c.updatedAt?new Date(tsMillis(c.updatedAt)).toLocaleString("en-GB",
        {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"—";
      var acts='<button class="btn ghost-violet" onclick="toggleAdminChat('+jsArg(c.id)+')">'
        +(adminOpenChatId===c.id?"Hide chat":"View chat")+'</button>';
      if(sender&&!isAdminEmail(sender.email)&&accountStatusOf(sender)==="active")
        acts+='<button class="btn danger" onclick="askAdminAction('+jsArg(sender.uid)+',\'suspended\')">Suspend '+esc(sender.name||"user")+'</button>'
             +'<button class="btn" onclick="askAdminAction('+jsArg(sender.uid)+',\'locked\')">Lock</button>';
      return '<div class="admin-card viol-card"><div class="c-main">'
        +'<span class="reported-tag">⚠ '+esc(v.category)+' </span>'+esc(v.senderName)
        +(repeats>=3?' <span class="reported-tag">REPEAT ×'+repeats+' — consider suspend</span>'
          :repeats>1?' <span class="c-pill">'+repeats+' flags</span>':"")
        +'</div><div class="c-email">“'+esc(v.text||"")+'”<br>Ad: '
        +esc(c.adTitle||"Trust Sell ad")+' · '+esc(when)
        +(v.stored?"":"<br>Flagged from the latest message in this chat.")+'</div>'
        +(sender?'<div class="c-meta">'+adminStatusPill(sender)+'</div>':"")
        +'<div class="c-acts">'+acts+'</div>'
        +(adminOpenChatId===c.id?adminChatHTML(c):"")+'</div>';
    }).join("")+'</div>';
    html+='</div>';
  }
  if(adminFilter==="promo")html+=adminPromoHTML();
  if(adminFilter==="banner")html+=adminBannerHTML();
  if(adminFilter==="codes")html+=adminSubCodesHTML();
  if(show("support")&&(supportList.length||adminFilter==="support"))
    html+=adminSupportHTML(supportList.slice(0,adminShown.support),adminData.errors.support,adminData.loaded.support)
      +capNote((adminData.support||[]).length,"support messages","support",supportList.length);
  else if(adminFilter==="all"&&adminData.errors.support)
    html+='<p class="admin-err-small">Support inbox abhi nahi khul raha (permission) — naya message aane par yahin dikhega.</p>';
  if(show("users")){
    html+='<div class="admin-sec"><h3>Login IDs / Accounts ('+users.length+')</h3>'
      +'<p class="admin-sub">Every account name, email, city and type. Give the tick only to verified, major or subscribed sellers (<b>Give tick</b>). For a wrong account use <b>Suspend </b>(ads/chat stopped),<b> Lock </b>(everything stopped) or <b>Delete </b>(ads/shop removed, login blocked) — the user will see the reason.</p>'
      +errLine("users")+capNote(adminData.users.length,"accounts","users",users.length);
    if(!users.length&&!adminData.errors.users)
      html+=emptyLine(adminData.loaded.users,adminSearchQ?"No user matches this search.":"No users yet.");
    else if(users.length){
      if(!mobile)html+='<table class="admin-table"><thead><tr><th>Name</th><th>Email</th><th>City / Type</th><th>Ads</th><th>Action</th></tr></thead><tbody>'
      +users.slice(0,adminShown.users).map(function(u){
        var myCount=adminAdsCache.filter(function(a){return a.sellerUid===u.uid}).length;
        var st=accountStatusOf(u);
        return '<tr><td><span class="t-main">'+esc(u.name||"User")+tickHTML(u,14)+'</span>'
          +'<span class="t-sub">'+adminStatusPill(u)
          +(st!=="active"&&u.statusReason?' '+esc(u.statusReason):"")+'</span></td>'
          +'<td>'+esc(u.email||"—")+'</td>'
          +'<td>'+esc(u.city||"—")+'<span class="t-sub">'+(u.type==="shop"?"Shop":"Personal")+'</span></td>'
          +'<td>'+myCount+'</td>'
          +'<td>'+adminUserActionsHTML(u)+'</td></tr>';
      }).join("")+'</tbody></table>';
      if(mobile)html+='<div class="admin-cards">'+users.slice(0,adminShown.users).map(function(u){
        var myCount=adminAdsCache.filter(function(a){return a.sellerUid===u.uid}).length;
        var st=accountStatusOf(u);
        return '<div class="admin-card"><div class="c-main">'+esc(u.name||"User")+tickHTML(u,14)+'</div>'
          +'<div class="c-email">'+esc(u.email||"—")+'</div>'
          +'<div class="c-meta">'+adminStatusPill(u)
          +'<span class="c-pill">'+(u.type==="shop"?"Shop account":"Personal account")+'</span>'
          +'<span class="c-pill">'+esc(u.city||"No city")+'</span>'
          +'<span class="c-pill">'+myCount+(myCount===1?" ad":" ads")+'</span></div>'
          +(st!=="active"&&u.statusReason?'<div class="c-email" style="margin-top:8px">Reason: '+esc(u.statusReason)+'</div>':"")
          +'<div class="c-acts">'+adminUserActionsHTML(u)+'</div></div>';
      }).join("")+'</div>';
    }
    html+='</div>';
  }

  if(show("ads")){
    html+='<div class="admin-sec"><h3>Ads ('+ads.length+')</h3>'
      +'<p class="admin-sub">Who posted each ad, with price and city. Use <b>Move to top</b>,<b> ↑ Up</b>,<b> ↓ Down</b> or write a number and tap <b>Set position</b> — Featured ads show first on the main page in this order (position 1 is the very top), normal ads follow after them. Wrong ads can be deleted from here.</p>'
      +errLine("ads")+capNote(adminAdsCache.length,"ads","ads",ads.length);
    if(!ads.length&&!adminData.errors.ads)
      html+=emptyLine(adminData.loaded.ads,adminSearchQ?"No ad matches this search.":"No ads yet.");
    else if(ads.length){
      if(!mobile)html+='<table class="admin-table"><thead><tr><th>Ad</th><th>Price</th><th>City</th><th>Action</th></tr></thead><tbody>'
      +ads.slice(0,adminShown.ads).map(function(a){
        var seller=adminPerson(a.sellerUid,null);
        return '<tr><td><span class="t-main">'+esc(a.title)
          +(adminPos[String(a.id)]?' <span class="featured-pill">★ Featured #'+adminPos[String(a.id)]+'</span>':'')
          +(a.sold?' <span class="featured-pill sold-pill">SOLD</span>':'')
          +'</span><span class="t-sub">Seller: '+esc(a.seller||seller.name)
          +(seller.email?' · '+esc(seller.email):"")
          +' · '+esc(catById(a.cat).name)+' · Ad ID '+esc(adNumericId(a))+' · '+(a.hrs<24?a.hrs+"h ago":Math.round(a.hrs/24)+" days ago")+'</span></td>'
          +'<td style="white-space:nowrap;font-weight:800">'+rs(a.price)+'</td>'
          +'<td>'+esc(locLabel(a))+'</td>'
          +'<td><span class="t-acts"><button class="btn ghost-violet" onclick="openAd('+jsArg(a.id)+')">View</button>'
          +'<button class="btn danger" onclick="askDeleteAd('+jsArg(a.id)+')">Delete</button></span>'
          +adminOrderHTML(a,adminPos[String(a.id)])+'</td></tr>';
      }).join("")+'</tbody></table>';
      /* Mobile card list */
      if(mobile)html+='<div class="admin-cards">'+ads.slice(0,adminShown.ads).map(function(a){
        var seller=adminPerson(a.sellerUid,null);
        return '<div class="admin-card"><div class="c-main">'+esc(a.title)
          +(adminPos[String(a.id)]?' <span class="featured-pill">★ Featured #'+adminPos[String(a.id)]+'</span>':'')
          +(a.sold?' <span class="featured-pill sold-pill">SOLD</span>':'')
          +'</div>'
          +'<div class="c-price">'+rs(a.price)+'</div>'
          +'<div class="c-email">Seller: '+esc(a.seller||seller.name)+(seller.email?'<br>'+esc(seller.email):"")+'</div>'
          +'<div class="c-meta"><span class="c-pill">'+esc(catById(a.cat).name)+'</span>'
          +'<span class="c-pill">'+esc(locLabel(a))+'</span>'
          +'<span class="c-pill">Ad ID '+esc(adNumericId(a))+'</span>'
          +'<span class="c-pill">'+(a.hrs<24?a.hrs+"h ago":Math.round(a.hrs/24)+" days ago")+'</span></div>'
          +'<div class="c-acts"><button class="btn ghost-violet" onclick="openAd('+jsArg(a.id)+')">View</button>'
          +'<button class="btn danger" onclick="askDeleteAd('+jsArg(a.id)+')">Delete</button></div>'
          +adminOrderHTML(a,adminPos[String(a.id)])+'</div>';
      }).join("")+'</div>';
    }
    html+='</div>';
  }

  if(show("chats")){
    html+='<div class="admin-sec"><h3>Chats ('+chats.length+')</h3>'
      +'<p class="admin-sub">Who is chatting with whom, and on which ad. Tap <b>View chat</b> to open the full chat — messages, location, voice and video proof. Suspend or lock from there if anything is wrong.</p>'
      +errLine("chats")+capNote(adminData.chats.length,"chats","chats",chats.length);
    if(!chats.length&&!adminData.errors.chats)
      html+=emptyLine(adminData.loaded.chats,adminSearchQ?"No chat matches this search.":"No chats yet.");
    else if(chats.length){
      if(!mobile)html+='<table class="admin-table"><thead><tr><th>Chat between</th><th>Ad</th><th>Last activity</th><th>Report</th></tr></thead><tbody>'
      +chats.slice(0,adminShown.chats).map(function(c){
        var names=c.participantNames||{};
        var buyer=adminPerson(c.buyerUid,names),seller=adminPerson(c.sellerUid,names);
        var when=c.updatedAt?new Date(tsMillis(c.updatedAt)).toLocaleString("en-GB",
          {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"—";
        var rep1=adminReportForChat(c.id);
        var row='<tr><td><span class="t-main">'+esc(buyer.name)+' ↔ '+esc(seller.name)
           +(rep1?' <span class="reported-tag">REPORTED</span>':"")
          +(violationOfChat(c)?' <span class="reported-tag">⚠ VIOLATION</span>':"")+'</span>'
          +'<span class="t-sub">'+esc(buyer.email||"Buyer")+' ↔ '+esc(seller.email||"Seller")+'</span></td>'
          +'<td>'+esc(c.adTitle||"Trust Sell ad")
          +(c.adPrice?'<span class="t-sub">'+rs(c.adPrice)+'</span>':"")+'</td>'
          +'<td>'+esc(when)+'</td>'
          +'<td><span class="t-acts"><button class="btn ghost-violet" onclick="toggleAdminChat('+jsArg(c.id)+')">'
              +(adminOpenChatId===c.id?"Hide chat":"View chat")+'</button>'
              +(rep1?'<button class="btn danger" onclick="toggleAdminReport('+jsArg(rep1.id)+')">'
                +(adminOpenReportId===rep1.id?"Hide report":"Report")+'</button>':"")
              +'</span></td></tr>';
        if(adminOpenChatId===c.id)
          row+='<tr><td colspan="4">'+adminChatHTML(c)+'</td></tr>';
        if(rep1&&adminOpenReportId===rep1.id)
          row+='<tr><td colspan="4">'+reportedChatHTML(rep1)+'</td></tr>';
        return row;
      }).join("")+'</tbody></table>';
      if(mobile)html+='<div class="admin-cards">'+chats.slice(0,adminShown.chats).map(function(c){
        var names=c.participantNames||{};
        var buyer=adminPerson(c.buyerUid,names),seller=adminPerson(c.sellerUid,names);
        var when=c.updatedAt?new Date(tsMillis(c.updatedAt)).toLocaleString("en-GB",
          {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"—";
        var rep1=adminReportForChat(c.id);
        return '<div class="admin-card"><div class="c-main">'+esc(buyer.name)+' ↔ '+esc(seller.name)
           +(rep1?' <span class="reported-tag">REPORTED</span>':"")
          +(violationOfChat(c)?' <span class="reported-tag">⚠ VIOLATION</span>':"")+'</div>'
          +'<div class="c-email">'+esc(buyer.email||"Buyer")+'<br>↔ '+esc(seller.email||"Seller")+'</div>'
          +'<div class="c-meta"><span class="c-pill">'+esc(c.adTitle||"Trust Sell ad")+'</span>'
          +(c.adPrice?'<span class="c-pill">'+rs(c.adPrice)+'</span>':"")
          +'<span class="c-pill">'+esc(when)+'</span></div>'
          +'<div class="c-acts"><button class="btn ghost-violet" onclick="toggleAdminChat('+jsArg(c.id)+')">'
              +(adminOpenChatId===c.id?"Hide chat":"View chat")+'</button>'
              +(rep1?'<button class="btn danger" onclick="toggleAdminReport('+jsArg(rep1.id)+')">'
                +(adminOpenReportId===rep1.id?"Hide report":"Report")+'</button>':"")
              +'</div>'
              +(adminOpenChatId===c.id?adminChatHTML(c):"")
              +(rep1&&adminOpenReportId===rep1.id?reportedChatHTML(rep1):"")
            +'</div>';
      }).join("")+'</div>';
    }
    html+='</div>';
  }
  if(show("reports")&&(reports.length||adminFilter==="reports")){
    html+='<div class="admin-sec"><h3>Reports ('+reports.length+')</h3>'
      +'<p class="admin-sub">Ad and chat reports. Open a chat report, read the messages, then suspend or lock the wrong account from here. Use <b>Mark resolved</b> when done.</p>'
      +errLine("reports")+capNote(adminData.reports.length,"reports","reports",reports.length);
    if(!reports.length&&!adminData.errors.reports)
      html+=emptyLine(adminData.loaded.reports,adminSearchQ?"No report matches this search.":"No reports yet. Reports will appear here when someone reports an ad or chat.");
    else if(reports.length){
      html+='<div class="rep-cards">'+reports.slice(0,adminShown.reports).map(function(r){
        var isChat=r.type==="chat";
        var when=(r.updatedAt||r.createdAt)?new Date(tsMillis(r.updatedAt||r.createdAt)).toLocaleString("en-GB",
          {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"—";
        var reportedUser=isChat?adminUserByUid(r.reportedUid):adminUserByUid(r.sellerUid);
        var acts="";
        if(isChat)acts+='<button class="btn danger" onclick="toggleAdminReport('+jsArg(r.id)+')">'
          +(adminOpenReportId===r.id?"Hide chat":"View reported chat")+'</button>';
        else if(r.adId)acts+='<button class="btn ghost-violet" onclick="openAd('+jsArg(r.adId)+')">View ad</button>'
          +'<button class="btn danger" onclick="askDeleteAd('+jsArg(r.adId)+')">Delete ad</button>';
        if(reportedUser&&!isAdminEmail(reportedUser.email)&&accountStatusOf(reportedUser)==="active")
          acts+='<button class="btn danger" onclick="askAdminAction('+jsArg(reportedUser.uid)+',\'suspended\')">Suspend user</button>'
               +'<button class="btn" onclick="askAdminAction('+jsArg(reportedUser.uid)+',\'locked\')">Lock user</button>';
        acts+=r.status==="resolved"
          ?'<button class="btn" onclick="markReportResolved('+jsArg(r.id)+',false,this)">Reopen</button>'
          :'<button class="btn primary" onclick="markReportResolved('+jsArg(r.id)+',true,this)">Mark resolved</button>';
        return '<div class="admin-card"><div class="c-main">'
          +(isChat?'Chat report — '+esc(r.reportedName||"User"):'Ad report — '+esc(r.adTitle||"Trust Sell ad"))
          +(r.status==="resolved"?' <span class="admin-status">Resolved</span>':' <span class="reported-tag">OPEN</span>')
          +'</div>'
          +'<div class="c-email">Reported by '+esc(r.reporterName||"User")
          +(r.reporterEmail?' · '+esc(r.reporterEmail):"")+'<br>'
          +(isChat?'Ad: '+esc(r.adTitle||"Trust Sell ad")+(r.adPrice?' · '+rs(r.adPrice):"")
                 :'Seller: '+esc(r.sellerName||"Seller"))
          +(r.reason?'<br>Reason: '+esc(r.reason):"")
          +'<br>'+esc(when)+'</div>'
          +(reportedUser?'<div class="c-meta">'+adminStatusPill(reportedUser)+'</div>':"")
          +'<div class="c-acts">'+acts+'</div>'
          +(isChat&&adminOpenReportId===r.id?reportedChatHTML(r):"")
          +'</div>';
      }).join("")+'</div>';
    }
    html+='</div>';
  }
  if(html===adminLastHtml)return;
  var ae=document.activeElement,focusId=ae&&box.contains(ae)?ae.id:"",sel=null,posVals={};
  box.querySelectorAll(".admin-pos-input").forEach(function(el){
    if(el.value)posVals[el.getAttribute("data-pos-id")]=el.value});
  var focusPos=ae&&ae.classList&&ae.classList.contains("admin-pos-input")
    ?ae.getAttribute("data-pos-id"):"";
  try{if(ae&&typeof ae.selectionStart==="number")sel=[ae.selectionStart,ae.selectionEnd]}catch(e){}
  var scrollY=window.scrollY;
  adminLastHtml=html;
  box.innerHTML=html;
  box.querySelectorAll(".admin-pos-input").forEach(function(el){
    var v=posVals[el.getAttribute("data-pos-id")];
    if(v!==undefined)el.value=v});
  var target=focusId?$(focusId):(focusPos?box.querySelector('.admin-pos-input[data-pos-id="'+focusPos+'"]'):null);
  if(target){target.focus({preventScroll:true});
    if(sel&&target.setSelectionRange)try{target.setSelectionRange(sel[0],sel[1])}catch(e){}}
  if(Math.abs(window.scrollY-scrollY)>2)window.scrollTo(0,scrollY);
}

