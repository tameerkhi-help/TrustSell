/* Trust Sell — js/08-support-reports.js
   Contact/support chat, ad report, chat report, own-ad delete.
   Load order 08 of 13: index.html mein isi tartib se load hota hai,
   tartib mat badlo. Purani app.js lines 5802-6257 yahan hain. */
"use strict";
/* ================= Contact / Support chat =================
   Chhota, saaf support: Profile menu + footer + chhoti Help pill.
   Message Firestore "support" collection mein thread ki surat jata hai;
   admin panel se jawab aata hai aur wahi thread mein dikhta hai.
   Privacy: thread sirf bhejne wale aur admin ke liye hai.
   NOTE: nayi collection hai — Firestore Rules mein support ka rule
   Ahmed ki ijazat se lagna baqi hai; tab tak write permission-denied
   par saaf error + message copy karne ka option milta hai, jhooti
   "sent" wali baat kabhi nahi hoti. */
var supportUnsub=null,supportThread=null,supportBusy=false;
function supportLocal(){
  try{return JSON.parse(localStorage.getItem("ts-support-v1")||"null")}catch(e){return null}
}
function saveSupportLocal(v){
  try{if(v)localStorage.setItem("ts-support-v1",JSON.stringify(v));
      else localStorage.removeItem("ts-support-v1")}catch(e){}
}
function supportGuestKey(){
  var s=supportLocal();
  if(s&&s.guestKey)return s.guestKey;
  return "g"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
}
function openSupport(){navigate("#/contact")}
function dismissHelpPill(){
  try{localStorage.setItem("ts-help-pill-hide",String(Date.now()+7*24*3600*1000))}catch(e){}
  updateHelpPill();
}
function updateHelpPill(){
  var el=$("helpPill");if(!el)return;
  var hideUntil=0;
  try{hideUntil=Number(localStorage.getItem("ts-help-pill-hide")||0)}catch(e){}
  var r=currentRoute().name;
  var show=Date.now()>hideUntil&&["terms","privacy","safety","delivery","trustscore","founder","about"].indexOf(r)>=0
    &&!document.body.classList.contains("screen-open");
  el.hidden=!show;
}
function stopSupportListener(){
  if(supportUnsub){try{supportUnsub()}catch(e){}supportUnsub=null}
}
function supportWhen(ms){
  if(!ms)return "";
  return new Date(ms).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
}
function supportThreadHTML(t){
  if(!t)return "";
  var msgs=(t.messages||[]).map(function(m){
    var mine=m.from!=="admin";
    return '<div class="sup-msg'+(mine?" me":"")+'"><b>'+esc(mine?(m.name||"You"):"Trust Sell Support")+'</b>'
      +'<p>'+esc(m.text)+'</p><small>'+esc(supportWhen(m.createdMs))+'</small></div>';
  }).join("");
  return '<div class="sup-thread"><div class="sup-thread-head"><b>Your support chat</b>'
    +'<span class="sup-status">'+(t.status==="resolved"?"Resolved":t.status==="replied"?"Replied":"Waiting for reply")+'</span></div>'
    +(msgs||'<p class="sup-empty">No messages yet.</p>')
    +'<form class="sup-reply" onsubmit="return sendSupportFollowup(event)">'
    +'<input class="inp" id="supFollowText" maxlength="1000" placeholder="Write another message…" autocomplete="off">'
    +'<button class="btn primary" type="submit">Send</button></form></div>';
}
function showContactScreen(){
  showScreen(null);setActiveNav("");
  $("view-home").classList.add("hidden");$("view-page").classList.remove("hidden");
  var u=state.user,local=supportLocal()||{};
  var name=(u&&u.name)||local.name||"",mobile=(u&&u.mobile)||local.mobile||"";
  $("pageBody").innerHTML='<h1>Contact / Support</h1>'
    +'<p class="sub">Write any problem, question or suggestion here. Your message goes directly to the Trust Sell team and the reply will appear on this page.</p>'
    +'<form class="sup-form" onsubmit="return sendSupportMessage(event)">'
    +'<div class="frow"><div><label class="f" for="supName">Your name</label>'
    +'<input class="inp" id="supName" maxlength="60" autocomplete="name" placeholder="e.g. Ahmed Raza" value="'+esc(name)+'"></div>'
    +'<div><label class="f" for="supMobile">Mobile number&nbsp;<span class="sup-opt">(optional)</span></label>'
    +'<input class="inp" id="supMobile" inputmode="tel" maxlength="15" autocomplete="tel" placeholder="03XX-XXXXXXX" value="'+esc(mobile)+'"></div></div>'
    +'<label class="f" for="supTopic">Topic</label>'
    +'<select class="inp" id="supTopic"><option>General question</option><option>Problem with an ad</option>'
    +'<option>Account / login problem</option><option>Report fraud or fake ad</option>'
    +'<option>Shop account</option><option>Delivery question</option><option>Suggestion</option></select>'
    +'<label class="f" for="supText">Your message</label>'
    +'<textarea class="inp sup-text" id="supText" maxlength="1000" rows="4" placeholder="Describe your issue clearly…"></textarea>'
    +'<div class="form-error" id="supError" role="alert"></div>'
    +'<button class="btn primary sup-send" id="supSendBtn" type="submit">Send message</button>'
    +'<small class="sup-note">'
    +(u?"You are logged in, so the reply will stay saved with your account."
       :"Guest message: the reply will appear on this page on this mobile/browser. Log in to keep replies saved with your account.")
    +'</small></form>'
    +'<div id="supThreadBox">'+supportThreadHTML(supportThread)+'</div>';
  updateHelpPill();
  listenSupportThread();
}
function supportError(msg,copyText){
  var box=$("supError");if(!box){toast(msg);return}
  box.innerHTML=esc(msg)+(copyText
    ?' <button type="button" class="sup-copy" onclick="copyDeliveryText('+jsArg(copyText)+',\'Message copied\')">Copy my message</button>'
    :"");
  box.classList.add("on");
}
async function listenSupportThread(){
  stopSupportListener();
  var local=supportLocal();
  try{
    await withTimeout(ensureFirebase(),"sdk");
    if(currentRoute().name!=="contact"&&currentRoute().name!=="support")return;
    var ref=null;
    if(local&&local.id)ref=fbDb.collection("support").doc(local.id);
    else if(state.user){
      var snap=await withTimeout(fbDb.collection("support")
        .where("uid","==",state.user.uid).limit(1).get(),"firestore");
      if(!snap.empty)ref=snap.docs[0].ref;
    }
    if(!ref)return;
    supportUnsub=ref.onSnapshot(function(doc){
      if(!doc.exists)return;
      var d=doc.data()||{};d.id=doc.id;supportThread=d;
      var box=$("supThreadBox");
      if(box&&(currentRoute().name==="contact"||currentRoute().name==="support"))
        box.innerHTML=supportThreadHTML(d);
    },function(){/* Rules abhi na hon to form phir bhi saaf rahe */});
  }catch(e){/* form phir bhi dikhta rahe, error bhejne par saaf aayega */}
}
async function sendSupportMessage(e){
  e.preventDefault();
  if(supportBusy)return false;
  var name=$("supName").value.trim(),mobile=$("supMobile").value.trim(),
      topic=$("supTopic").value,text=$("supText").value.trim();
  if(name.length<2){supportError("Please write your name.");$("supName").focus();return false}
  if(text.length<5){supportError("Please write your message in a few words.");$("supText").focus();return false}
  if(mobile&&!/^[0-9+\- ]{10,15}$/.test(mobile)){
    supportError("Please enter a valid mobile number, or leave it empty.");$("supMobile").focus();return false}
  supportBusy=true;
  var btn=$("supSendBtn");btn.disabled=true;btn.textContent="Sending…";
  showFormError("supError","");
  var local=supportLocal()||{},guestKey=local.guestKey||supportGuestKey();
  var msg={from:"user",name:name,text:text,createdMs:Date.now()};
  try{
    await withTimeout(ensureFirebase(),"sdk");
    if(local.id&&supportThread){
      var msgs=(supportThread.messages||[]).concat([msg]).slice(-60);
      await withTimeout(fbDb.collection("support").doc(local.id).update({
        messages:msgs,topic:topic,name:name,mobile:mobile,status:"open",
        lastMessage:text,unreadAdmin:true,unreadUser:false,
        updatedAt:firebase.firestore.FieldValue.serverTimestamp()}),"firestore");
      supportThread.messages=msgs;supportThread.status="open";
    }else{
      var data={uid:state.user?state.user.uid:"",guestKey:guestKey,
        name:name,mobile:mobile,topic:topic,status:"open",messages:[msg],
        lastMessage:text,unreadAdmin:true,unreadUser:false,
        createdAt:firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
      var ref=await withTimeout(fbDb.collection("support").add(data),"firestore");
      local={id:ref.id,guestKey:guestKey,name:name,mobile:mobile};
      saveSupportLocal(local);
      supportThread=data;supportThread.id=ref.id;
    }
    saveSupportLocal({id:local.id,guestKey:guestKey,name:name,mobile:mobile});
    $("supText").value="";
    var box=$("supThreadBox");if(box)box.innerHTML=supportThreadHTML(supportThread);
    toast("Message sent \u2713 The reply will appear on this page");
    listenSupportThread();
  }catch(err){
    var denied=err&&(err.code==="permission-denied"||err.code==="firestore/permission-denied");
    supportError(denied
      ?"The support inbox is not switched on yet, so your message was not saved. Please copy your message — this will be enabled soon."
      :"Message was not sent: "+fbErrorMessage(err,(err&&err.step)||"firestore"),
      topic+": "+text+" ("+name+(mobile?", "+mobile:"")+")");
  }finally{
    supportBusy=false;btn.disabled=false;btn.textContent="Send message";
  }
  return false;
}
async function sendSupportFollowup(e){
  e.preventDefault();
  var input=$("supFollowText"),text=input?input.value.trim():"";
  if(!text||supportBusy)return false;
  var local=supportLocal();
  if(!local||!local.id||!supportThread)return false;
  supportBusy=true;
  var msg={from:"user",name:(state.user&&state.user.name)||supportThread.name||"You",
    text:text,createdMs:Date.now()};
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var msgs=(supportThread.messages||[]).concat([msg]).slice(-60);
    await withTimeout(fbDb.collection("support").doc(local.id).update({
      messages:msgs,status:"open",lastMessage:text,unreadAdmin:true,unreadUser:false,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()}),"firestore");
    supportThread.messages=msgs;supportThread.status="open";
    var box=$("supThreadBox");if(box)box.innerHTML=supportThreadHTML(supportThread);
  }catch(err){
    toast("Message was not sent: "+fbErrorMessage(err,(err&&err.step)||"firestore"));
  }finally{supportBusy=false}
  return false;
}

/* ---- admin: support inbox ---- */
var adminSupportDrafts={};
function adminSupportHTML(list,err,loaded){
  var html='<div class="admin-sec"><h3>Support messages ('+list.length+')</h3>'
    +'<p class="admin-sub">Messages from Contact / Support chat. Reply here and the user will see it on their support page.</p>';
  if(err)html+='<p class="admin-err-small">Support inbox abhi nahi khul raha (permission).</p>';
  if(!list.length&&!err)
    html+='<p style="color:var(--muted);margin:0">'+(loaded?"No support messages yet.":"Loading…")+'</p>';
  html+=list.map(function(t){
    var when=t.updatedAt?new Date(tsMillis(t.updatedAt)).toLocaleString("en-GB",
      {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
    var msgs=(t.messages||[]).map(function(m){
      return '<div class="sup-msg'+(m.from!=="admin"?" me":"")+'"><b>'
        +esc(m.from==="admin"?"Trust Sell Support":(m.name||t.name||"User"))+'</b>'
        +'<p>'+esc(m.text)+'</p><small>'+esc(supportWhen(m.createdMs))+'</small></div>';
    }).join("");
    return '<div class="admin-card sup-admin-card"><div class="c-main">'+esc(t.name||"User")
      +(t.unreadAdmin?' <span class="reported-tag">NEW</span>':"")
      +(t.status==="resolved"?' <span class="admin-status">Resolved</span>':"")+'</div>'
      +'<div class="c-email">'+esc(t.topic||"General question")
      +(t.mobile?' · '+esc(t.mobile):"")+(t.uid?" · Logged-in user":" · Guest")
      +(when?'<br>'+esc(when):"")+'</div>'
      +'<div class="sup-thread sup-admin-thread">'+msgs+'</div>'
      +'<textarea class="inp sup-admin-reply" id="supReply-'+esc(t.id)+'" rows="2" maxlength="1000" '
      +'placeholder="Write a reply…" oninput="adminSupportDrafts['+jsArg(t.id)+']=this.value">'
      +esc(adminSupportDrafts[t.id]||"")+'</textarea>'
      +'<div class="c-acts"><button class="btn primary" onclick="adminReplySupport('+jsArg(t.id)+',this)">Send reply</button>'
      +(t.status==="resolved"
        ?'<button class="btn" onclick="adminResolveSupport('+jsArg(t.id)+',false,this)">Reopen</button>'
        :'<button class="btn" onclick="adminResolveSupport('+jsArg(t.id)+',true,this)">Mark resolved</button>')
      +'</div></div>';
  }).join("");
  return html+'</div>';
}
async function adminReplySupport(id,btn){
  var box=$("supReply-"+id),text=box?box.value.trim():"";
  if(!text){toast("Please write a reply first");if(box)box.focus();return}
  var t=adminData.support.filter(function(x){return x.id===id})[0];
  if(!t)return;
  btn.disabled=true;btn.textContent="Sending…";
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var fresh=await withTimeout(fbDb.collection("support").doc(id).get(),"firestore");
    var cur=fresh.exists?(fresh.data()||{}):t;
    var msgs=(cur.messages||[]).concat([{from:"admin",name:"Trust Sell Support",
      text:text,createdMs:Date.now()}]).slice(-60);
    await withTimeout(fbDb.collection("support").doc(id).update({
      messages:msgs,status:"replied",lastMessage:text,
      unreadAdmin:false,unreadUser:true,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()}),"firestore");
    delete adminSupportDrafts[id];
    toast("Reply sent ✓");
  }catch(err){
    toast("Reply was not sent: "+fbErrorMessage(err,(err&&err.step)||"firestore"));
    btn.disabled=false;btn.textContent="Send reply";
  }
}
async function adminResolveSupport(id,resolved,btn){
  btn.disabled=true;
  try{
    await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbDb.collection("support").doc(id).update({
      status:resolved?"resolved":"open",unreadAdmin:false,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()}),"firestore");
    toast(resolved?"Support chat resolved ✓":"Support chat reopened");
  }catch(err){
    toast("Could not update: "+fbErrorMessage(err,(err&&err.step)||"firestore"));
    btn.disabled=false;
  }
}

/* ================= ad report (buyer ki taraf se) ================= */
var pendingReportAdId=null,reportingAd=false;
function askReportAd(id){
  var ad=ADS.filter(function(a){return String(a.id)===String(id)})[0];
  if(!ad)return;
  if(!state.user){
    state.pendingAction={type:"ad",adId:String(id)};
    toast("Log in first to report");
    openLogin("personal","login");return;
  }
  if(ad.sellerUid===state.user.uid){toast("You cannot report your own ad");return}
  pendingReportAdId=String(id);
  $("reportConfirmBody").textContent="“"+ad.title+"” will be reported to the admin. Please report only fake or fraud ads.";
  $("reportConfirm").classList.add("open");
  var yes=$("reportYesBtn");yes.disabled=false;yes.textContent="Yes, report";
  $("reportCancelBtn").disabled=false;
}
function closeReportConfirm(){
  if(reportingAd)return;
  pendingReportAdId=null;
  $("reportConfirm").classList.remove("open");
}
async function confirmReportAd(){
  if(reportingAd||!pendingReportAdId||!state.user)return;
  var ad=ADS.filter(function(a){return String(a.id)===String(pendingReportAdId)})[0];
  if(!ad){closeReportConfirm();return}
  reportingAd=true;
  var yes=$("reportYesBtn");yes.disabled=true;yes.textContent="Sending report…";
  $("reportCancelBtn").disabled=true;
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var ref=fbDb.collection("reports").doc(ad.id+"_"+state.user.uid);
    var existing=await withTimeout(ref.get(),"firestore");
    if(existing.exists){
      reportingAd=false;closeReportConfirm();
      toast("You have already reported this ad");return;
    }
    await withTimeout(ref.set({
      type:"ad",status:"open",
      adId:String(ad.id),adTitle:ad.title,sellerUid:ad.sellerUid||"",sellerName:ad.seller||"",
      reporterUid:state.user.uid,reporterName:state.user.name,reporterEmail:state.user.email,
      createdAt:firebase.firestore.FieldValue.serverTimestamp()
    }),"firestore");
    reportingAd=false;closeReportConfirm();
    toast("Report sent to admin ✓ Thank you");
  }catch(err){
    reportingAd=false;
    var message="Report was not sent: "+fbErrorMessage(err,(err&&err.step)||"firestore");
    setFbStatus(message,"err");toast(message);
    yes.disabled=false;yes.textContent="Yes, report";
    $("reportCancelBtn").disabled=false;
  }
}

/* ================= chat report (buyer/seller ki taraf se) =================
   Privacy ka asool: aam chats ki baatein admin ko kabhi nahi dikhti.
   Jab koi banda khud apni chat report karta hai, tab usi chat ke
   messages ki copy (snapshot) report ke saath admin ko jati hai — video/
   voice ka data nahi, sirf text aur "[Voice message]" jaisi nishani.
   Isi liye admin reported chat parh kar faisla kar sakta hai, aur
   Firestore Rules ko messages admin ke liye kholna bhi nahi padta. */
var reportingChat=false;
function askChatReport(){
  if(!state.user||!state.currentChat||!state.chatId){
    toast("Open the chat first, then report it");return}
  var other=otherParticipant(state.currentChat);
  $("chatReportBody").innerHTML='If <b>'+esc(other.name)+'</b> is doing fraud, abuse or anything wrong, report this chat. '
    +'The admin may review chats for safety and can suspend or lock the account.';
  $("chatReportReason").value="";
  showFormError("chatReportError","");
  var yes=$("chatReportYesBtn");yes.disabled=false;yes.textContent="Yes, report chat";
  $("chatReportCancelBtn").disabled=false;
  $("chatReportConfirm").classList.add("open");
}
function closeChatReport(){
  if(reportingChat)return;
  $("chatReportConfirm").classList.remove("open");
}
function reportSnapshotText(m){
  if(m.type==="proof-request")return "Video Proof Request: "+(m.text||"Please send a live video proof");
  if(m.type==="proof-video")return "[Live video proof"+(m.duration?" — "+m.duration+" sec":"")+"]";
  if(m.type==="voice")return "[Voice message"+(m.duration?" — "+fmtVoiceDur(m.duration):"")+"]";
  if(m.type==="location")return "[Location shared: "+(m.label||"Location")+"]";
  return String(m.text||"").slice(0,1000);
}
async function confirmChatReport(){
  if(reportingChat||!state.user||!state.currentChat||!state.chatId)return;
  var chat=state.currentChat,other=otherParticipant(chat);
  reportingChat=true;
  var yes=$("chatReportYesBtn");yes.disabled=true;yes.textContent="Sending report…";
  $("chatReportCancelBtn").disabled=true;
  showFormError("chatReportError","");
  try{
    await withTimeout(ensureFirebase(),"sdk");
    /* Taaza messages seedha database se — snapshot adhoora na ho. */
    var snap=await withTimeout(fbDb.collection("chats").doc(chat.id)
      .collection("messages").orderBy("createdAt","desc").limit(60).get(),"firestore");
    var msgs=[];
    snap.forEach(function(doc){var m=doc.data()||{};
      msgs.push({senderUid:m.senderUid||"",senderName:m.senderName||"",
        type:m.type||"text",text:reportSnapshotText(m),
        duration:Number(m.duration)||0,createdMs:m.createdAt?tsMillis(m.createdAt):Date.now()})});
    msgs.reverse();
    while(msgs.length>1&&JSON.stringify(msgs).length>650*1024)msgs.shift();
    var ref=fbDb.collection("reports").doc("chat_"+chat.id+"_"+state.user.uid);
    var existing=await withTimeout(ref.get(),"firestore");
    var data={type:"chat",status:"open",chatId:chat.id,
      adId:String(chat.adId||""),adTitle:chat.adTitle||"",adPrice:Number(chat.adPrice)||0,
      buyerUid:chat.buyerUid||"",sellerUid:chat.sellerUid||"",
      participants:chat.participants||[],participantNames:chat.participantNames||{},
      reporterUid:state.user.uid,reporterName:state.user.name,reporterEmail:state.user.email,
      reportedUid:other.uid,reportedName:other.name,
      reason:$("chatReportReason").value.trim().slice(0,160),
      messages:msgs,messageCount:msgs.length,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
    if(!existing.exists)data.createdAt=firebase.firestore.FieldValue.serverTimestamp();
    await withTimeout(ref.set(data,{merge:true}),"firestore");
    reportingChat=false;closeChatReport();
    toast("Chat reported ✓ Admin will review it and take action");
  }catch(err){
    reportingChat=false;
    var message="Report was not sent: "+fbErrorMessage(err,(err&&err.step)||"firestore");
    showFormError("chatReportError",message);setFbStatus(message,"err");
    yes.disabled=false;yes.textContent="Yes, report chat";
    $("chatReportCancelBtn").disabled=false;
  }
}

/* ================= apni ad delete (sirf owner) ================= */
var pendingDeleteAdId=null,deletingAd=false;
async function askDeleteAd(id){
  var ad=REAL_ADS.filter(function(a){return String(a.id)===String(id)})[0]
    ||adminAdsCache.filter(function(a){return String(a.id)===String(id)})[0];
  if(!ad&&isAdmin()){
    try{await withTimeout(ensureFirebase(),"sdk");
      var doc=await withTimeout(fbDb.collection("ads").doc(String(id)).get(),"firestore");
      if(doc.exists){ad=mapRealAd(doc);adminAdsCache.push(ad)}
    }catch(e){}
  }
  if(!ad){toast("Ad not found — it may already be deleted");return}
  if(!state.user||(ad.sellerUid!==state.user.uid&&!isAdmin())){toast("Only the ad owner can delete this ad");return}
  pendingDeleteAdId=String(id);
  $("deleteConfirmBody").textContent="“"+ad.title+"” ("+rs(ad.price)+") will be permanently deleted and removed from the home page right away. This cannot be undone.";
  $("deleteConfirm").classList.add("open");
  var yes=$("deleteYesBtn");yes.disabled=false;yes.textContent="Yes, delete";
  $("deleteCancelBtn").disabled=false;
}
function closeDeleteConfirm(){
  if(deletingAd)return;
  pendingDeleteAdId=null;
  $("deleteConfirm").classList.remove("open");
}
async function confirmDeleteAd(){
  if(deletingAd||!pendingDeleteAdId)return;
  var id=pendingDeleteAdId;
  var ad=REAL_ADS.filter(function(a){return String(a.id)===String(id)})[0]
    ||adminAdsCache.filter(function(a){return String(a.id)===String(id)})[0];
  if(!ad||!state.user||(ad.sellerUid!==state.user.uid&&!isAdmin())){
    closeDeleteConfirm();toast("Only the ad owner can delete this ad");return}
  deletingAd=true;
  var yes=$("deleteYesBtn");yes.disabled=true;yes.textContent="Deleting…";
  $("deleteCancelBtn").disabled=true;
  try{
    await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbDb.collection("ads").doc(id).delete(),"delete-ad");
    /* Firestore snapshot ka wait kiye baghair foran home/profile se hatao */
    REAL_ADS=REAL_ADS.filter(function(a){return String(a.id)!==id});
    state.myAds=state.myAds.filter(function(a){return String(a.id)!==id});
    writeProfileStatsCache();
    adminAdsCache=adminAdsCache.filter(function(a){return String(a.id)!==id});
    delete state.favs[id];
    syncAds();renderCats();renderAds();renderShops();
    deletingAd=false;pendingDeleteAdId=null;
    $("deleteConfirm").classList.remove("open");
    toast("Ad deleted ✓ Removed from home too");
    var r=currentRoute();
    if(r.name==="ad"&&String(r.param)===id){state.shownAdId="";navigate("#/")}
    else if(r.name==="profile")renderProfile();
    else if(r.name==="my-ads")showMyAdsScreen();
    else if(r.name==="favourites")showFavouritesScreen();
    else if(r.name==="admin")renderAdminContent();
  }catch(err){
    deletingAd=false;
    var code=(err&&err.code)||"";
    var message=code==="permission-denied"||code==="firestore/permission-denied"
      ?"Ad was not deleted. Only your own ad can be deleted. Please try again."
      :"Ad was not deleted: "+fbErrorMessage(err,(err&&err.step)||"firestore")+" Please try again.";
    setFbStatus(message,"err");toast(message);
    yes.disabled=false;yes.textContent="Yes, delete";
    $("deleteCancelBtn").disabled=false;
  }
}
function guestNumberLogin(){
  toast("Log in first to see the seller number");
  openLogin("personal","login");
}
function showNumber(btn,id){var ad=ADS.filter(function(a){return String(a.id)===String(id)})[0];
  if(ad&&ad.sellerMobile&&!state.user){guestNumberLogin();return}
  if(ad&&ad.sellerMobile){countAdContact(ad);btn.textContent=ad.sellerMobile+" · not verified yet";return}
  btn.textContent="Ask for number in chat";
  toast("The seller has not made the number public — ask in chat")}

