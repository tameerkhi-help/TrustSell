/* Chat and notifications. */
"use strict";
function notifSupported(){return "Notification" in window}
/* Toast */
function showTrustNotification(title,body,tag,hash){
  var opts={body:body,tag:tag,renotify:true,vibrate:[120,60,120],
    icon:"img/icon-192.svg",badge:"img/icon-192.svg",
    data:{url:"./"+(hash||"")}};
  function fallback(){
    try{
      var n=new Notification(title,opts);
      n.onclick=function(){window.focus();n.close();if(hash)location.hash=hash};
    }catch(e){}
  }
  if("serviceWorker" in navigator&&navigator.serviceWorker.ready){
    navigator.serviceWorker.ready.then(function(reg){
      if(reg&&reg.showNotification)return reg.showNotification(title,opts);
      fallback();
    }).catch(fallback);
  }else fallback();
}
function isIOSDevice(){
  return /iPhone|iPad|iPod/.test(navigator.userAgent)
    ||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
}
function notifStatusText(){
  if(!notifSupported()){
    if(isIOSDevice())
      return "On iPhone, notifications work in the installed app (iOS 16.4 or newer). Tap Share, then Add to Home Screen, open Trust Sell from the home screen icon, and turn on notifications there.";
    return "Notifications are not supported in this browser. Please try a recent Chrome or Edge browser to get notified about new messages.";
  }
  if(Notification.permission==="granted")return "Notifications are on ✓ — new message and voice call alerts arrive even when Trust Sell is closed.";
  if(Notification.permission==="denied"){
    return "Notifications are blocked. Allow Notifications for this website in your browser site settings, then try again here.";
  }
  return "Allow once and new message and voice call alerts will arrive even when Trust Sell is closed.";
}
var NOTIF_DISMISS_KEY="ts-notif-dismissed-v1";
function notifDismissedRecently(){
  try{var t=Number(localStorage.getItem(NOTIF_DISMISS_KEY))||0;
    return t&&Date.now()-t<7*24*3600*1000}catch(e){return false}
}
function dismissNotifPrompt(){
  try{localStorage.setItem(NOTIF_DISMISS_KEY,String(Date.now()))}catch(e){}
  renderNotifPrompt();
}
function notifUnblockStepsHTML(){
  return '<small style="display:block;margin-top:6px;line-height:1.55">'
   +'A website cannot open Chrome settings for you — please do this once: '
   +'<b>1)</b> Tap the lock / tune icon left of the address bar (or Chrome \u22ee menu) '
   +'<b>2)</b> Permissions / Site settings <b>3)</b> Notifications <b>4)</b> Allow. '
   +'Then come back here and tap Turn on notifications. '
   +'Then alerts arrive even when Trust Sell is closed.</small>';
}
function renderNotifPrompt(){
  var box=document.getElementById("notifPrompt");if(!box)return;
  var show=!!state.user&&notifSupported()
    &&Notification.permission!=="granted"&&!notifDismissedRecently();
  if(!show){box.className="hidden";box.innerHTML="";return}
  box.className="";
  if(Notification.permission==="denied"){
    box.innerHTML='<div class="vcall-incoming" style="background:var(--warn-bg);border-color:#aff2d0;margin:0">'
     +'<span><b>🔔 Notifications are blocked</b>'
     +'<small>Turn them on so you never miss a buyer or seller message.</small>'
     +notifUnblockStepsHTML()+'</span>'
     +'<span class="acts"><button class="btn ghost-violet" style="min-height:42px" onclick="dismissNotifPrompt()">Later</button></span></div>';
  }else{
    box.innerHTML='<div class="vcall-incoming" style="background:var(--soft);border-color:var(--line);margin:0">'
     +'<span><b>🔔 Turn on notifications</b>'
     +'<small>Get an alert the moment a buyer or seller messages you — with their name and the ad. '
     +'Alerts arrive even when Trust Sell is closed.</small></span>'
     +'<span class="acts"><button class="btn primary" style="min-height:42px" onclick="enableNotifications(this)">Turn on notifications</button>'
     +'<button class="btn ghost-violet" style="min-height:42px" onclick="dismissNotifPrompt()">Later</button></span></div>';
  }
}
async function enableNotifications(btn){
  if(!notifSupported()){toast(notifStatusText());return}
  if(Notification.permission==="denied"){
    try{localStorage.removeItem(NOTIF_DISMISS_KEY)}catch(e){}
    renderNotifPrompt();
    toast("Notifications are blocked — follow the steps shown at the top of the home page");
    if(currentRoute().name!=="home")navigate("#/");
    return}
  if(btn)btn.disabled=true;
  try{
    var perm=await Notification.requestPermission();
    if(perm==="granted"){
      try{localStorage.removeItem(NOTIF_DISMISS_KEY)}catch(e){}
      toast("Notifications turned on — you will be alerted about new messages");
      registerPushToken();testNotification();
    }else{
      toast("Permission was not given. Tap Allow to turn on notifications, otherwise you will not be alerted.");
    }
  }catch(e){toast(notifStatusText())}
  finally{
    if(btn)btn.disabled=false;
    if(currentRoute().name==="profile")renderProfile();
    if(currentRoute().name==="chats")renderChatList();
    renderNotifPrompt();updateInstallUI();
  }
}

/* Push notifications: permission ek dafa, phir token server par save.
   Token public nahi hota; server sirf usi user ko bhejta hai. */
var pushTokenBusy=false,pushForegroundReady=false;
async function registerPushToken(){
  if(pushTokenBusy||!state.user||!state.user.uid)return false;
  if(!notifSupported()||Notification.permission!=="granted")return false;
  if(!("serviceWorker" in navigator)||typeof firebase==="undefined"
     ||!firebase.messaging||typeof PUSH_VAPID_KEY==="undefined"||!PUSH_VAPID_KEY)
    return false;
  pushTokenBusy=true;
  try{
    await ensureFirebase();
    if(!firebase.messaging.isSupported||!firebase.messaging.isSupported())
      return false;
    var reg=await navigator.serviceWorker.ready;
    var messaging=firebase.messaging();
    var token=await messaging.getToken({
      vapidKey:PUSH_VAPID_KEY,serviceWorkerRegistration:reg});
    if(!token||!fbAuth||!fbAuth.currentUser)return false;
    if(!pushForegroundReady){
      pushForegroundReady=true;
      messaging.onMessage(function(payload){
        var d=(payload&&payload.data)||{};
        if(document.hidden)
          showTrustNotification(d.title||"Trust Sell — new message",
            d.body||"You have a new message on Trust Sell.",
            d.tag||"trustsell-push",d.url?d.url.replace(/^\.\//,""):"#/chats");
      });
    }
    var idToken=await fbAuth.currentUser.getIdToken();
    var out=await serverPost("/push/register",
      {id_token:idToken,device_token:token});
    return !!(out&&out.ok);
  }catch(e){return false}
  finally{pushTokenBusy=false}
}
function refreshPushTokenIfGranted(){
  /* Permission pehle se mili ho to khamoshi se token taza karo;
     dobara permission popup kabhi nahi. */
  startPresencePing();
  if(notifSupported()&&Notification.permission==="granted")
    setTimeout(function(){registerPushToken()},800);
}
/* Presence: app khula ho to server ko har 25 second khabar jati hai,
   taaki call par saaf pata chale dusra banda online hai ya us ka
   internet band / app band hai. Sirf login user, koi number nahi. */
var presenceTimer=null;
async function presencePing(){
  if(!state.user||!state.user.uid||!fbAuth||!fbAuth.currentUser)return;
  if(typeof navigator!=="undefined"&&navigator.onLine===false)return;
  try{
    var idToken=await fbAuth.currentUser.getIdToken();
    await serverPost("/call/presence",{id_token:idToken});
  }catch(e){}
}
function startPresencePing(){
  if(presenceTimer)return;
  presencePing();
  presenceTimer=setInterval(presencePing,25000);
  document.addEventListener("visibilitychange",function(){
    if(!document.hidden)presencePing();
  });
  window.addEventListener("online",presencePing);
}
async function notifyRecipientPush(recipientUid,kind,preview,chatId){
  if(!recipientUid||!state.user||recipientUid===state.user.uid)return;
  try{
    if(!fbAuth||!fbAuth.currentUser)return;
    var idToken=await fbAuth.currentUser.getIdToken();
    await serverPost("/chat/notify",{id_token:idToken,
      recipient_uid:recipientUid,kind:kind||"chat",
      sender_name:state.user.name||"Trust Sell user",
      preview:String(preview||"").slice(0,120),chat_id:chatId||""});
  }catch(e){}
}
function testNotification(){
  if(!notifSupported()||Notification.permission!=="granted"){toast(notifStatusText());return}
  showTrustNotification("Trust Sell — notifications are on",
    "This is how new message alerts will look, with the ad name. Tap to open your chats.",
    "trustsell-test","#/chats");
}
function notifyNewMessages(){
  /* Chat */
  if(!state.user)return;
  var first=state.chatsFirstLoad;
  myChats().forEach(function(chat){
    if(!isMyChat(chat))return;
    if(chat.lastSenderUid&&chat.lastSenderUid===state.user.uid)return;
    var key=chat.id,stamp=chatStampMs(chat)+"|"+(chat.lastSenderUid||"")+"|"+(chat.lastMessage||"")+"|"+chatUnread(chat);
    var changed=state.chatSeen[key]!==undefined&&state.chatSeen[key]!==stamp;
    state.chatSeen[key]=stamp;
    if(first||!changed)return;
    if(!chat.lastSenderUid||chat.lastSenderUid===state.user.uid)return;
    var vcRing=chat.voiceCall;
    if(vcRing&&vcRing.status==="ringing"&&vcRing.calleeUid===state.user.uid)return;
    var lookingAtThisChat=currentRoute().name==="chat"&&state.chatId===chat.id&&!document.hidden;
    if(lookingAtThisChat)return;
    if(!notifSupported()||Notification.permission!=="granted"){
      toast("New message: "+(chat.lastSenderName||"Buyer/Seller")+" — "+(chat.adTitle||"Trust Sell ad"));
      return;
    }
    showTrustNotification("Trust Sell — new message",
      (chat.lastSenderName||"Someone")+" sent you a message"+(chat.adTitle?" \u00b7 Ad: "+chat.adTitle:"")
        +(chat.lastMessage?"\n"+String(chat.lastMessage).slice(0,90):""),
      "trustsell-chat-"+chat.id,"#/chat/"+chat.id);
  });
  state.chatsFirstLoad=false;
}


var proofStream=null,proofRecorder=null,proofChunks=[],proofTimerInt=null,
    proofStartAt=0,proofRaf=null,proofBusy=false,proofDiscard=false,proofOpening=false;
function chatRole(chat){
  if(!chat||!state.user)return "buyer";
  return chat.sellerUid===state.user.uid?"seller":"buyer";
}
function applyChatBlockUI(){
  var block=myAccountBlock();
  var input=$("chatInput"),mic=$("chatMicBtn"),send=$("chatSendBtn"),att=$("chatAttachBtn"),emo=$("chatEmojiBtn"),cam=$("chatCameraBtn");
  if(input){input.disabled=!!block;
    input.placeholder=block?"Messaging is "+block.status+" — see the reason above":"Type a message…"}
  if(mic)mic.disabled=!!block;
  if(send)send.disabled=!!block;
  if(att)att.disabled=!!block;
  if(emo)emo.disabled=!!block;
  if(cam)cam.disabled=!!block;
  if(block)closeChatPanels();
  if(block&&typeof cancelVoiceRecord==="function")cancelVoiceRecord(true);
}
function renderChatTools(chat){
  var box=$("chatTools");if(!box)return;
  if(myAccountBlock()){
    box.classList.remove("hidden");
    box.innerHTML='<div style="flex:1;min-width:200px">'+statusBannerHTML()+'</div>';
  }else{
    box.innerHTML="";
    box.classList.add("hidden");
  }
  applyChatBlockUI();
}
function toggleChatMenu(ev){
  if(ev)ev.stopPropagation();
  var menu=$("chatHeadMenu");if(!menu)return;
  var opening=menu.classList.contains("hidden");
  closeChatPanels();
  menu.classList.toggle("hidden",!opening);
}
function closeChatMenu(){
  var menu=$("chatHeadMenu");if(menu)menu.classList.add("hidden");
}
function chatMenuAction(action){
  closeChatMenu();
  if(action==="proof"){
    if(chatRole(state.currentChat)==="seller")openProofRecorder();
    else requestVideoProof(null);
  }else if(action==="number")askShareMyNumber();
  else if(action==="delivery")openDeliveryChooser('chat');
  else if(action==="report")askChatReport();
}
function requestProofFromAd(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(ad.sold){toast("This item is sold — please choose another ad.");return}
  if(state.user&&ad.sellerUid===state.user.uid){toast("This is your own ad");return}
  if(!state.user){
    state.pendingAction={type:"proof",adId:ad.id};
    toast("Log in first — then your video proof request will be sent in chat");
    openLogin("personal","login");return;
  }
  openChat(ad.id,0,true);
}
async function requestVideoProof(btn){
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId){toast("Open a chat first, then request video proof");return}
  if(btn)btn.disabled=true;
  try{
    await addChatMessage({type:"proof-request",
      text:"Please send a live video proof of this item (recorded live, up to 12 seconds — stop whenever you like)."},
      "Video proof requested");
    toast("Request sent — the seller will send a live video proof in this chat");
  }catch(err){
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
  }finally{if(btn&&document.body.contains(btn))btn.disabled=false}
}
async function openProofRecorder(){
  if(guardAccount("send messages"))return;
  if(proofBusy||proofOpening)return;
  if(chatRole(state.currentChat)!=="seller"){toast("Only the seller can send live video proof");return}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"||!pickVideoMime()){
    toast("Live camera recording is not supported in this browser. Please try a recent Chrome, Edge or Safari browser.");
    return;
  }
  var panel=$("proofPanel");if(!panel)return;
  panel.innerHTML='<div class="rec-panel">'
    +'<div class="rec-stage"><video id="proofPreview" autoplay muted playsinline></video>'
    +'<div class="rec-clock" aria-hidden="true"><i class="rec-dot"></i><span id="proofTimer">0:00</span><small> / 0:12</small></div></div>'
    +'<div class="rec-bar"><div class="rec-progress"><i id="proofProgress"></i></div></div>'
    +'<p class="rec-status" id="proofStatus">Opening camera… tap Allow if asked.</p>'
    +'<div class="video-actions">'
    +'<button type="button" id="proofStartBtn" class="btn primary video-act hidden" onclick="startProofRecording()">● Start recording</button>'
    +'<button type="button" id="proofStopBtn" class="btn video-act hidden" onclick="stopProofRecording()">■ Stop &amp; send</button>'
    +'<button type="button" id="proofCancelBtn" class="btn video-act" onclick="cancelProofRecorder()">Cancel</button>'
    +'</div></div>';
  panel.scrollIntoView({behavior:"smooth",block:"nearest"});
  var btn=$("proofBtn");if(btn)btn.disabled=true;
  proofOpening=true;
  try{
    try{
      proofStream=await navigator.mediaDevices.getUserMedia({
        video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:true});
    }catch(e1){
      proofStream=await navigator.mediaDevices.getUserMedia({
        video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false});
    }
  }catch(err){
    proofOpening=false;closeProofRecorder();
    toast("Camera permission was not given, so live video proof cannot be recorded. Allow the camera in your browser settings and try again.");
    return;
  }
  proofOpening=false;
  var preview=$("proofPreview");
  if(preview){preview.srcObject=proofStream;(function(){var pp=preview.play();if(pp&&pp.catch)pp.catch(function(){})})()}
  var status=$("proofStatus");
  if(status)status.textContent="Show the item slowly in good light, then tap Start recording. Stop whenever you like — 2, 3, 5 or up to 12 seconds.";
  var startBtn=$("proofStartBtn");if(startBtn)startBtn.classList.remove("hidden");
}
function startProofRecording(){
  var preview=$("proofPreview");
  if(!proofStream||!preview||proofRecorder)return;
  var mime=pickVideoMime(),stream;
  var vw=preview.videoWidth||1280,vh=preview.videoHeight||720;
  var scale=Math.min(1,PROOF_VIDEO_MAX_DIM/Math.max(vw,vh));
  var canvas=document.createElement("canvas");
  canvas.width=evenDim(vw*scale);canvas.height=evenDim(vh*scale);
  if(canvas.captureStream){
    stream=canvas.captureStream(24);
    proofStream.getAudioTracks().forEach(function(t){stream.addTrack(t)});
    var ctx=canvas.getContext("2d"),lastDraw=0;
    (function draw(ts){
      if(!ts||ts-lastDraw>=40){lastDraw=ts||0;ctx.drawImage(preview,0,0,canvas.width,canvas.height)}
      proofRaf=requestAnimationFrame(draw);
    })();
  }else stream=proofStream;
  proofChunks=[];proofDiscard=false;
  proofRecorder=tryStartRecorder(stream,videoMimeCandidates(),
    {videoBitsPerSecond:PROOF_VIDEO_BPS,audioBitsPerSecond:VIDEO_AUDIO_BPS},
    function(ev){if(ev.data&&ev.data.size)proofChunks.push(ev.data)},
    function(m){finishProofRecording(m||mime)});
  if(!proofRecorder){
    closeProofRecorder();
    toast("Video recording could not start in this browser. Please try a recent Chrome, Edge or Safari browser.");
    return;
  }
  proofStartAt=Date.now();
  var startBtn=$("proofStartBtn"),stopBtn=$("proofStopBtn"),status=$("proofStatus");
  if(startBtn)startBtn.classList.add("hidden");
  if(stopBtn){stopBtn.classList.remove("hidden");stopBtn.disabled=false;stopBtn.textContent="■ Stop & send"}
  if(status)status.textContent="● Recording live — turn the item around and show it working.";
  var proofPanelEl=$("proofPanel");if(proofPanelEl)proofPanelEl.classList.add("recording");
  clearInterval(proofTimerInt);
  proofTimerInt=setInterval(function(){
    var elapsed=(Date.now()-proofStartAt)/1000;
    var timer=$("proofTimer"),bar=$("proofProgress"),stop=$("proofStopBtn");
    if(timer)timer.textContent="0:"+String(Math.min(MAX_VIDEO_SECONDS,Math.floor(elapsed))).padStart(2,"0");
    if(bar)bar.style.width=Math.min(100,elapsed*(100/MAX_VIDEO_SECONDS))+"%";
    if(elapsed>=MAX_VIDEO_SECONDS)stopProofRecording();
  },100);
}
function stopProofRecording(){
  clearInterval(proofTimerInt);
  if(proofRecorder&&proofRecorder.state!=="inactive")proofRecorder.stop();
}
function cancelProofRecorder(){
  proofDiscard=true;
  clearInterval(proofTimerInt);
  if(proofRecorder&&proofRecorder.state!=="inactive"){try{proofRecorder.stop()}catch(e){}}
  else closeProofRecorder();
}
function closeProofRecorder(){
  clearInterval(proofTimerInt);
  if(proofRaf)cancelAnimationFrame(proofRaf);proofRaf=null;
  proofRecorder=null;
  if(proofStream){proofStream.getTracks().forEach(function(t){t.stop()});proofStream=null}
  var panel=$("proofPanel");if(panel){panel.innerHTML="";panel.classList.remove("recording")}
  if(state.currentChat)renderChatTools(state.currentChat);
}
async function finishProofRecording(mime){
  var duration=Math.min(MAX_VIDEO_SECONDS,Math.max(0,(Date.now()-proofStartAt)/1000));
  var blob=new Blob(proofChunks,{type:mime.split(";")[0]});
  var discard=proofDiscard;proofDiscard=false;
  if(proofRaf)cancelAnimationFrame(proofRaf);proofRaf=null;
  proofRecorder=null;
  if(proofStream){proofStream.getTracks().forEach(function(t){t.stop()});proofStream=null}
  if(discard||!blob.size){closeProofRecorder();return}
  if(duration<1){closeProofRecorder();toast("Video was too short — record at least 1 second, then tap Stop & send");return}
  proofBusy=true;
  var targetChatId=state.chatId;
  var panel=$("proofPanel");
  if(panel)panel.innerHTML='<div class="rec-panel"><p class="rec-status" id="proofStatus" style="margin:0">Preparing your live video proof…</p></div>';
  try{
    var out=blob;
    if(out.size>MAX_PROOF_VIDEO_BYTES){
      var st=$("proofStatus");
      if(st)st.innerHTML="Compressing video so it stays light… <b id=\"proofPct\">0%</b>";
      out=await compressVideoWithRetries(blob,duration,function(frac){
        var pct=$("proofPct");if(pct)pct.textContent=Math.round(frac*100)+"%";
      },{maxBytes:MAX_PROOF_VIDEO_BYTES,maxDim:PROOF_VIDEO_MAX_DIM,maxBps:1000000});
    }
    var st2=$("proofStatus");if(st2)st2.textContent="Sending live video proof…";
    if(state.chatId!==targetChatId)throw new Error("chat changed while sending");
    var dataURL=await fileToDataURL(out);
    if(dataURL.length>980*1024)throw new Error("video is too large for the free database");
    await addChatMessage({type:"proof-video",videoURL:dataURL,
      duration:Math.round(duration),sizeKB:Math.round(out.size/1024),
      text:"Live video proof"},
      "● Live Video Proof ("+Math.round(duration)+" sec)");
    toast("Live video proof sent ✓");
  }catch(err){
    toast("Video proof could not be sent: "+((err&&err.message)||err)+". Please try again — any length up to 12 seconds works.");
  }finally{
    proofBusy=false;
    closeProofRecorder();
  }
}

var MAX_VOICE_SECONDS=60,MAX_VOICE_BYTES=340*1024;  
var voiceStream=null,voiceRecorder=null,voiceChunks=[],voiceTimerInt=null,
    voiceStartAt=0,voiceDiscard=false,voiceBusy=false,voiceOpening=false,
    voicePaused=false,voiceElapsedBase=0,voiceWaveInt=null;
var currentVoiceAudio=null,currentVoiceBtn=null;
function audioMimeCandidates(){
  if(typeof MediaRecorder==="undefined")return [];
  /* Voice */
  var list=["audio/mp4","audio/mp4;codecs=mp4a.40.2",
            "audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus","audio/ogg"];
  return list.filter(function(t){
    try{return !!(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))}catch(e){return false}});
}
function pickAudioMime(){var c=audioMimeCandidates();return c.length?c[0]:""}
function fmtVoiceDur(sec){
  sec=Math.max(0,Math.round(Number(sec)||0));
  return Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
}
function voiceBarsHTML(seed){
  var h=0,str=String(seed||"voice");
  for(var i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0;
  var out="";
  for(var j=0;j<22;j++){h=(h*1103515245+12345)>>>0;
    out+='<i style="height:'+(7+(h%18))+'px"></i>'}
  return out;
}
function voiceElapsedSec(){
  var sec=voiceElapsedBase;
  if(voiceStartAt&&!voicePaused)sec+=(Date.now()-voiceStartAt)/1000;
  return Math.min(MAX_VOICE_SECONDS,Math.max(0,sec));
}
function voiceWaveHTML(){
  var out="";
  for(var i=0;i<18;i++)out+='<i style="animation-delay:'+(i*0.07)+'s"></i>';
  return out;
}
function renderVoiceRecPanel(mode){
  var panel=$("voiceRecPanel");if(!panel)return;
  if(!mode){panel.className="voice-rec";panel.innerHTML="";return}
  panel.className="voice-rec on";
  if(mode==="sending"){
    panel.innerHTML='<div class="vr-bar vr-sending"><span class="vr-dot" aria-hidden="true"></span>'
      +'<span class="vr-send-txt">Sending voice message…</span></div>';
    return;
  }
  var paused=mode==="paused";
  panel.innerHTML='<div class="vr-bar'+(paused?' paused':'')+'">'
    +'<button type="button" class="vr-del" onclick="cancelVoiceRecord()" aria-label="Delete recording" title="Delete">'
    +'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M8 6V4h8v2m1 0-1 14H8L7 6m4 4v6m4-6v6"/></svg></button>'
    +'<span class="vr-mid"><span class="vr-top"><span class="vr-dot" aria-hidden="true"></span>'
    +'<b id="voiceRecTimer">'+fmtVoiceDur(voiceElapsedSec())+'</b>'
    +'<span class="vr-wave" aria-hidden="true">'+voiceWaveHTML()+'</span></span>'
    +'<small>'+(paused?'Paused — tap Resume to continue':'Recording… tap Pause or Send')+'</small></span>'
    +'<button type="button" class="vr-pause" onclick="toggleVoicePause()">'
    +(paused?'▶ Resume':'❚❚ Pause')+'</button>'
    +'<button type="button" class="vr-send" onclick="stopVoiceRecord()" aria-label="Send voice message" title="Send">'
    +'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3.4 20.4 21.8 12 3.4 3.6l-.01 6.53L14 12 3.39 13.87z"/></svg></button>'
    +'</div>';
}
function toggleVoicePause(){
  if(!voiceRecorder||voiceRecorder.state==="inactive")return;
  if(voicePaused){
    voiceStartAt=Date.now();voicePaused=false;
    try{if(voiceRecorder.resume)voiceRecorder.resume()}catch(e){}
    renderVoiceRecPanel("recording");
  }else{
    voiceElapsedBase=voiceElapsedSec();voicePaused=true;
    try{if(voiceRecorder.pause)voiceRecorder.pause()}catch(e){}
    renderVoiceRecPanel("paused");
  }
}
async function toggleVoiceRecord(){
  if(voiceRecorder&&voiceRecorder.state!=="inactive"){stopVoiceRecord();return}
  if(voiceBusy||voiceOpening)return;
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId||!state.currentChat){toast("Open a chat first, then record a voice message");return}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"||!pickAudioMime()){
    toast("Voice recording is not supported in this browser. Please try a recent Chrome, Edge or Safari browser.");
    return;
  }
  stopVoicePlayback();
  voiceOpening=true;
  try{
    voiceStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
  }catch(err){
    if(err&&err.name==="NotAllowedError"){
      voiceOpening=false;
      toast("Mic permission was not given, so voice message cannot be recorded. Allow the microphone in your browser settings and try again.");
      return;
    }
    try{voiceStream=await navigator.mediaDevices.getUserMedia({audio:true})}
    catch(err2){
      voiceOpening=false;
      toast("Microphone could not be opened ("+((err2&&err2.name)||"error")+"). Allow the microphone in your browser settings, close other apps using the mic, and try again.");
      return;
    }
  }
  voiceOpening=false;
  voiceChunks=[];voiceDiscard=false;voicePaused=false;voiceElapsedBase=0;
  voiceRecorder=tryStartRecorder(voiceStream,audioMimeCandidates(),
    {audioBitsPerSecond:16000},
    function(ev){if(ev.data&&ev.data.size)voiceChunks.push(ev.data)},
    function(m){finishVoiceRecord(m||"audio/webm")});
  if(!voiceRecorder){
    if(voiceStream){voiceStream.getTracks().forEach(function(t){t.stop()});voiceStream=null}
    toast("Voice recording could not start in this browser. Please try a recent Chrome, Edge or Safari browser.");
    return;
  }
  voiceStartAt=Date.now();voiceElapsedBase=0;voicePaused=false;
  renderVoiceRecPanel("recording");
  var mic=$("chatMicBtn");if(mic)mic.setAttribute("aria-label","Stop and send voice message");
  clearInterval(voiceTimerInt);
  voiceTimerInt=setInterval(function(){
    var elapsed=voiceElapsedSec();
    var timer=$("voiceRecTimer");
    if(timer)timer.textContent=fmtVoiceDur(elapsed);
    if(elapsed>=MAX_VOICE_SECONDS&&!voicePaused)stopVoiceRecord();
  },200);
}
function stopVoiceRecord(){
  clearInterval(voiceTimerInt);
  voiceElapsedBase=voiceElapsedSec();voicePaused=false;
  if(voiceRecorder&&voiceRecorder.state!=="inactive")voiceRecorder.stop();
}
function cancelVoiceRecord(silent){
  voiceDiscard=true;
  clearInterval(voiceTimerInt);
  if(voiceRecorder&&voiceRecorder.state!=="inactive"){try{voiceRecorder.stop()}catch(e){}}
  else{
    if(voiceStream){voiceStream.getTracks().forEach(function(t){t.stop()});voiceStream=null}
    voiceRecorder=null;renderVoiceRecPanel("");
  }
  if(!silent)toast("Voice message cancelled");
}
async function finishVoiceRecord(mime){
  var duration=voiceElapsedSec();voicePaused=false;voiceElapsedBase=0;voiceStartAt=0;
  var blob=new Blob(voiceChunks,{type:(mime||"audio/webm").split(";")[0]});
  var discard=voiceDiscard;voiceDiscard=false;
  voiceRecorder=null;
  if(voiceStream){voiceStream.getTracks().forEach(function(t){t.stop()});voiceStream=null}
  var mic=$("chatMicBtn");if(mic)mic.setAttribute("aria-label","Record a voice message");
  if(discard||!blob.size){renderVoiceRecPanel("");return}
  if(duration<0.6){renderVoiceRecPanel("");toast("Voice message was too short — speak for at least 1 second, then tap Send voice");return}
  if(blob.size>MAX_VOICE_BYTES){
    renderVoiceRecPanel("");
    var maxSec=Math.max(5,Math.floor(duration*MAX_VOICE_BYTES/blob.size));
    toast("Voice message is too large for the free database ("+fmtKB(blob.size)+"). Please record under "+maxSec+" seconds and try again.");
    return;
  }
  voiceBusy=true;
  var targetChatId=state.chatId;
  renderVoiceRecPanel("sending");
  try{
    var dataURL=await fileToDataURL(blob);
    if(state.chatId!==targetChatId)throw new Error("chat changed while sending");
    await addChatMessage({type:"voice",voiceURL:dataURL,
      duration:Math.round(duration),sizeKB:Math.round(blob.size/1024),
      text:"Voice message"},
      "Voice message ("+fmtVoiceDur(duration)+")");
    toast("Voice message sent ✓");
  }catch(err){
    toast("Voice message could not be sent: "+((err&&err.message)||err));
  }finally{
    voiceBusy=false;
    renderVoiceRecPanel("");
  }
}
function stopVoicePlayback(){
  if(currentVoiceAudio){try{currentVoiceAudio.pause()}catch(e){}}
  if(currentVoiceBtn)resetVoiceBtn(currentVoiceBtn);
  currentVoiceAudio=null;currentVoiceBtn=null;
}
function resetVoiceBtn(btn){
  btn.innerHTML="▶";btn.setAttribute("aria-label","Play voice message");
  var wrap=btn.parentNode;
  if(wrap){var bars=wrap.querySelector(".voice-bars");if(bars)bars.classList.remove("playing");
    var dur=wrap.querySelector(".voice-dur");
    if(dur&&btn.dataset.duration)dur.textContent=fmtVoiceDur(btn.dataset.duration)}
}
function playVoiceMessage(btn){
  var src=btn.dataset.audio||"";
  if(!/^data:audio\//.test(src)){toast("This voice message cannot be played");return}
  if(!mediaPlayable(src)){toast("This voice message was recorded in an older format that this phone cannot play. Please ask the sender to send a new voice message.");return}
  if(currentVoiceBtn===btn&&currentVoiceAudio){
    if(currentVoiceAudio.paused)(function(){var pp=currentVoiceAudio.play();if(pp&&pp.catch)pp.catch(function(){})})();
    else currentVoiceAudio.pause();
    return;
  }
  stopVoicePlayback();
  var audio=new Audio(src);
  currentVoiceAudio=audio;currentVoiceBtn=btn;
  var wrap=btn.parentNode,bars=wrap?wrap.querySelector(".voice-bars"):null,
      dur=wrap?wrap.querySelector(".voice-dur"):null;
  audio.onplay=function(){btn.innerHTML="❚❚";btn.setAttribute("aria-label","Pause voice message");
    if(bars)bars.classList.add("playing")};
  audio.onpause=function(){btn.innerHTML="▶";btn.setAttribute("aria-label","Play voice message");
    if(bars)bars.classList.remove("playing")};
  audio.ontimeupdate=function(){
    if(dur&&isFinite(audio.duration)&&audio.duration>0)
      dur.textContent=fmtVoiceDur(audio.currentTime)+" / "+fmtVoiceDur(audio.duration);
  };
  audio.onended=function(){if(currentVoiceBtn===btn)stopVoicePlayback()};
  audio.onerror=function(){toast("This voice message could not be played on this phone. Please ask the sender to send a new voice message.");stopVoicePlayback()};
  (function(){var pp=audio.play();if(pp&&pp.catch)pp.catch(function(){toast("Tap play again to listen")})})();
}

/* chat / Firestore messages */
function chatReadLocalKey(){return "ts-chat-read-"+(state.user?state.user.uid:"")}
function chatReadLocal(){
  try{return JSON.parse(localStorage.getItem(chatReadLocalKey())||"{}")}catch(e){return{}}
}
function chatUnread(chat){
  if(!chat||!state.user)return 0;
  var u=chat.unread||{};
  var n=Math.max(0,Number(u[state.user.uid])||0);
  if(!n)return 0;
  var local=chatReadLocal()[chat.id]||0;
  if(local&&local>=chatStampMs(chat))return 0;
  return n;
}
function otherReadMs(chat){
  if(!chat||!state.user)return 0;
  var other=(chat.participants||[]).filter(function(x){return x!==state.user.uid})[0];
  if(!other)return 0;
  var c=Number((chat.readClientAt||{})[other])||0;
  var t=(chat.readAt||{})[other]?tsMillis(chat.readAt[other]):0;
  return Math.max(c,t);
}
function totalUnread(){
  return myChats().reduce(function(n,c){return n+(chatUnread(c)>0?1:0)},0);
}
function renderUnreadBadges(){
  var total=totalUnread();
  try{var base=String(document.title||"").replace(/^\(\d+\+?\) /,"")||"Trust Sell — Buy & Sell with Trust";
    document.title=(total?"("+(total>99?"99+":total)+") ":"")+base}catch(e){}
  var label=total>99?"99+":String(total);
  document.querySelectorAll(".unread-badge").forEach(function(el){
    el.textContent=label;
    el.classList.toggle("hidden",!total);
  });
}
function markChatRead(chat){
  if(!chat||!state.user)return;
  var stamp=chatStampMs(chat)||Date.now();
  /* Trust score */
  try{
    var all=chatReadLocal();all[chat.id]=Math.max(all[chat.id]||0,stamp,Date.now()-1000);
    localStorage.setItem(chatReadLocalKey(),JSON.stringify(all));
    localStorage.setItem("ts-last-chat-"+state.user.uid,chat.id);
  }catch(e){}
  var myReadMs=Math.max(Number((chat.readClientAt||{})[state.user.uid])||0,
    (chat.readAt||{})[state.user.uid]?tsMillis(chat.readAt[state.user.uid]):0);
  if(!chatUnread(chat)&&myReadMs>=stamp)return;
  chat.unread=chat.unread||{};chat.unread[state.user.uid]=0;
  chat.readClientAt=chat.readClientAt||{};chat.readClientAt[state.user.uid]=Date.now();
  renderUnreadBadges();
  if(!fbDb)return;
  var upd={};upd["unread."+state.user.uid]=0;
  upd["readClientAt."+state.user.uid]=Date.now();
  try{upd["readAt."+state.user.uid]=firebase.firestore.FieldValue.serverTimestamp()}catch(e){}
  fbDb.collection("chats").doc(chat.id).update(upd).catch(function(){
    var u2={};u2["unread."+state.user.uid]=0;
    fbDb.collection("chats").doc(chat.id).update(u2).catch(function(){});
  });
}
var SCAM_PATTERNS=[
  /\badvance\s*(payment|paisay|paise|money|token|booking|bhejo|send|de\s*do|kar\s*do)\b/i,
  /\b(token|booking)\s*(money|amount|paisay|paise)\b/i,
  /\b(pehle|pahle|first)\s+(paisay|paise|payment|token|advance)\b/i,
  /\b(paisay|paise)\s+(bhejo|bhej\s*do|send|transfer)\b/i,
  /\bsend\s+(money|payment|advance|token)\b/i,
  /\bdelivery\s*charges?\s*(pehle|advance|first|bhejo|send)\b/i,
  /\bcourier\s*charges?\s*(pehle|advance|first|bhejo|send)\b/i,
  /\botp\b/i,
  /\b(code|pin)\s*(bhejo|bhej\s*do|share|send|batao|bata\s*do)\b/i,
  /\b(bank\s*)?account\s*(number|details?|no\b)\s*(bhejo|share|send|batao)?/i,
  /\b(easypaisa|jazzcash|raast)\s*(par|per|mein|pe)?\s*(paisay|paise|payment|advance|bhejo|send|transfer)\b/i,
  /ایڈوانس|او\s*ٹی\s*پی|پہلے\s*پیسے|پیسے\s*بھیجو|اکاؤنٹ\s*نمبر|کوڈ\s*بھیجو|ٹوکن\s*منی/
];
function scamWarning(text){
  var t=String(text||"");
  if(!t)return "";
  for(var i=0;i<SCAM_PATTERNS.length;i++){
    if(SCAM_PATTERNS[i].test(t))
      return "Scam Shield: do not send advance payment or any code. Meet in public, check the item first, then pay.";
  }
  return "";
}
var VIOLATION_RULES=[
 {cat:"Abuse",re:/\b(fuck|fucking|bitch|bastard|motherfucker|madarchod|behenchod|bhenchod|chutiya|haramzada|haramzade|beghairat|kamina|kamine|randi|gaandu|gandu|lund|phudi|teri\s+maa|teri\s+behan|maa\s+chod|behan\s+chod)\b/i},
 {cat:"Sexual content",re:/\b(sex\s*(kar|karte|chahiye|chat|video)?|nude|nudes|naked|porn|kapray\s+utaro|kapde\s+utaro|video\s*call\s+par\s+(kapray|kapde|nude)|send\s+(nude|sexy)\s+(pic|photo|pics))\b/i},
 {cat:"Illegal items",re:/\b(chars|hashish|heroin|ganja|bhang|ice\s+(chahiye|milegi|bech|drug)|crystal\s*meth|pistol\s+(chahiye|bech|milega)|bandooq\s+(chahiye|bech)|chori\s+ka\s+(mobile|phone|bike)|jaali\s+(id|nic|card|document)|fake\s+(id\s*card|nic|documents?)\s+(banwa|chahiye|milega))\b/i},
 {cat:"Outside contact",re:/\b(whatsapp|whats\s*app|telegram|imo)\s*(par|per|pe|number|no\b|ao|aao|baat|chat|message|karo|kar\s*lo)?\b/i},
 {cat:"Outside contact",re:/(\+92|0)3\d{2}[\s-]?\d{7}\b/}
];
function violationCheck(text){
  var t=String(text||"");
  if(!t.trim())return null;
  for(var i=0;i<VIOLATION_RULES.length;i++){
    if(VIOLATION_RULES[i].re.test(t))
      return{category:VIOLATION_RULES[i].cat,
        reason:"Possible "+VIOLATION_RULES[i].cat.toLowerCase()+" in chat message"};
  }
  if(scamWarning(t))
    return{category:"Scam / advance payment",
      reason:"Possible advance-payment, OTP or bank-detail request in chat"};
  return null;
}
function violationOfChat(c){
  if(!c)return null;
  if(c.violationFlag&&c.violationCategory)
    return{category:c.violationCategory,
      text:c.violationText||c.lastMessage||"",
      senderUid:c.violationSenderUid||c.lastSenderUid||"",
      senderName:c.violationSenderName||c.lastSenderName||"User",
      count:Number(c.violationCount)||1,stored:true};
  var v=violationCheck(c.lastMessage);
  if(v)return{category:v.category,text:c.lastMessage||"",
    senderUid:c.lastSenderUid||"",senderName:c.lastSenderName||"User",
    count:1,stored:false};
  return null;
}
function chatStampMs(chat){
  if(!chat)return 0;
  var c=Number(chat.updatedClientAt)||0;
  var t=chat.updatedAt?tsMillis(chat.updatedAt):0;
  return Math.max(c,t);
}
function listenChats(){
  if(!state.user||!fbDb)return;
  var uid=state.user.uid;
  if(state.unsubChats&&state.chatsOwnerUid===uid)return;  
  if(state.unsubChats)state.unsubChats();
  if(state.chatsOwnerUid!==uid){state.chats=[];state.currentChat=null;state.chatId=null}
  state.chatsOwnerUid=uid;state.chatsLoaded=false;
  state.chatsFirstLoad=true;state.chatSeen={};
  state.unsubChats=fbDb.collection("chats").where("participants","array-contains",uid)
   .onSnapshot({includeMetadataChanges:true},function(snap){
     if(!state.user||state.user.uid!==uid)return;  
     state.chats=[];snap.forEach(function(doc){
       var d=doc.data({serverTimestamps:"estimate"})||{};d.id=doc.id;
       if(isMyChat(d))state.chats.push(d)});
     state.chats.sort(function(a,b){return chatStampMs(b)-chatStampMs(a)});
     state.chatsLoaded=true;
     notifyNewMessages();checkIncomingVoiceCall();renderUnreadBadges();
     writeProfileStatsCache();refreshProfileIfOpen();
     renderChatList();  
     if(state.chatId){var live=myChats().filter(function(c){return c.id===state.chatId})[0];
       if(live){var prevRead=state._otherReadMs||0;
         var prevAllow=JSON.stringify((state.currentChat&&state.currentChat.callAllow)||{})
           +JSON.stringify((state.currentChat&&state.currentChat.callRequestAt)||{});
         state.currentChat=live;markChatRead(live);
         var nowAllow=JSON.stringify(live.callAllow||{})+JSON.stringify(live.callRequestAt||{});
         if(prevAllow!==nowAllow&&currentRoute().name==="chat"){
           renderChatHead(live,state.chatAd,otherParticipant(live));renderChatMessages();}
         state._otherReadMs=otherReadMs(live);
         if(currentRoute().name==="chat"){if(state._otherReadMs!==prevRead&&state.currentMessages&&state.currentMessages.length){
             state._chatRender=null;renderChatMessages();}}}}
     var r=currentRoute();
     if(r.name==="chat"&&state.chatId!==r.param){
       var routed=myChats().filter(function(c){return c.id===r.param})[0];
       if(routed)openChatDoc(routed);
       else showChatRoute(r.param);  
     }
   },function(err){
     if(!state.user||state.user.uid!==uid)return;
     state.chats=[];state.chatsLoaded=true;
     renderChatList();
     setFbStatus(fbErrorMessage(err,"firestore"),"err")});
}
function setChatMode(listMode){
  if(listMode){closeProofRecorder();if(typeof cancelVoiceRecord==="function")cancelVoiceRecord(true);
    if(typeof stopVoicePlayback==="function")stopVoicePlayback()}
  document.body.classList.toggle("chat-single",!listMode);
  document.body.classList.toggle("chat-listmode",listMode);stabilizeChatLayout();
  if($("chatEmptyPane"))$("chatEmptyPane").classList.toggle("hidden",!listMode);
  if($("chatHead"))$("chatHead").classList.toggle("hidden",listMode);
  if($("chatSafety"))$("chatSafety").classList.toggle("hidden",listMode);
  $("chatBox").classList.toggle("hidden",listMode);
  $("chatTools").classList.toggle("hidden",listMode);
  $("chatForm").classList.toggle("hidden",listMode);
  $("proofPanel").classList.toggle("hidden",listMode);
  if(listMode&&$("voiceRecPanel"))$("voiceRecPanel").classList.remove("on");
}
function openChats(){navigate("#/chats")}
function showChatsScreen(){
  if(pendingSignup()||accountIncomplete(state.user)){
    state.pendingAction={type:"chats"};
    renderLogin();showScreen("ovLogin");setActiveNav("chats");return;
  }
  if(!state.user&&!state.authResolved){showAuthLoading("My Chats","chats");return}
  if(!state.user){
    state.pendingAction={type:"chats"};
    toast("Log in to view your chats");
    replaceHash("#/login");state.authMode="login";
    renderLogin();showScreen("ovLogin");setActiveNav("chats");return;
  }
  state.currentChat=null;state.pendingMsgs=[];
  $("chatTitle").textContent="My Chats";
  if($("chatHead"))$("chatHead").innerHTML="";
  state.chatId="";setChatMode(true);renderChatList();showScreen("ovChat");setActiveNav("chats");
}
function showChatRoute(chatId){
  if(pendingSignup()||accountIncomplete(state.user)){
    state.pendingAction={type:"chats"};
    renderLogin();showScreen("ovLogin");setActiveNav("chats");return;
  }
  if(!state.user&&!state.authResolved){showAuthLoading("Chat","chats");return}
  if(!state.user){
    state.pendingAction={type:"chats"};
    toast("Log in to view this chat");
    replaceHash("#/login");state.authMode="login";
    renderLogin();showScreen("ovLogin");setActiveNav("chats");return;
  }
  var chat=myChats().filter(function(c){return c.id===chatId})[0]
    ||(state.currentChat&&state.currentChat.id===chatId&&isMyChat(state.currentChat)?state.currentChat:null);
  if(chat){openChatDoc(chat);return}
  $("chatTitle").textContent="Chat";
  if($("chatHead"))$("chatHead").innerHTML="";
  setChatMode(true);
  _chatListHTML=null;
  $("chatList").innerHTML=state.chatsLoaded&&state.chatsOwnerUid===state.user.uid
    ?'<div class="empty"><b>This chat is not available</b> Only the buyer and seller in a chat can open it. Your own chats are in My Chats.<br><br><button class="btn primary" onclick="openChats()">My chats</button></div>'
    :'<div class="empty"><b>Loading your chat\u2026</b> Please wait a moment, or open it from your chats list.<br><br><button class="btn primary" onclick="openChats()">My chats</button></div>';
  showScreen("ovChat");setActiveNav("chats");
}
function otherParticipant(chat){
  if(!state.user)return{name:"Seller",uid:""};
  var uid=(chat.participants||[]).filter(function(x){return x!==state.user.uid})[0]
    ||(chat.buyerUid===state.user.uid?chat.sellerUid:chat.buyerUid)||"";
  var names=chat.participantNames||{};
  return{uid:uid,name:names[uid]||(uid===chat.sellerUid?"Seller":"Buyer")};
}
var _chatListHTML=null;
function setChatListHTML(html){
  if(html===_chatListHTML)return;
  _chatListHTML=html;$("chatList").innerHTML=html;
}
function filterChats(q){state.chatSearch=String(q||"").trim().toLowerCase();_chatListHTML=null;renderChatList()}
function renderChatList(){
  if(!state.user){setChatListHTML("");return}
  var mine=myChats().filter(function(c){return c.lastMessage||chatUnread(c)});
  if(state.chatSearch){var q=state.chatSearch;
    mine=mine.filter(function(c){var o=otherParticipant(c);
      return (o.name+" "+(c.adTitle||"")+" "+(c.lastMessage||"")).toLowerCase().indexOf(q)>=0});
    if(!mine.length){setChatListHTML('<div class="empty"><b>No chat found</b> Try another name or ad title.</div>');return}}
  var notifBanner=statusBannerHTML()+'<p class="chat-list-note">Only your own chats are shown here.</p>';
  if(notifSupported()&&Notification.permission==="default")
    notifBanner+='<div class="vcall-incoming" style="background:var(--soft);border-color:var(--line)"><span><b>Want new message alerts?</b><small> Turn on notifications — alerts arrive even when Trust Sell is closed.</small></span><span class="acts"><button class="btn primary" style="min-height:42px" onclick="enableNotifications(this)">Turn on notifications</button></span></div>';
  else if(notifSupported()&&Notification.permission==="denied")
    notifBanner+='<div class="vcall-incoming" style="background:var(--warn-bg);border-color:#aff2d0"><span><b>Notifications are blocked</b><small> Allow Notifications for this website, otherwise you will miss new message alerts.</small>'+notifUnblockStepsHTML()+'</span></div>';
  if(!mine.length){
    setChatListHTML(notifBanner+(state.chatsLoaded
      ?'<div class="empty">'+'<span class="chat-empty-logo" aria-hidden="true"><svg width="27" height="27" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 7.5 50 13.5V30c0 11.8-7.4 20.4-18 25.5C21.4 50.4 14 41.8 14 30V13.5L32 7.5Z" stroke="#fff" stroke-width="4.4" stroke-linejoin="round"/><path d="M32 13.2 44.6 17.4V30c0 8.9-5.2 15.5-12.6 19.4C24.6 45.5 19.4 38.9 19.4 30V17.4L32 13.2Z" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linejoin="round"/><path d="m23.8 31.8 5.6 5.6L41 25.6" stroke="#35a37f" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="18.6" r="2.4" fill="#35a37f"/></svg></span>'+'<b>No chats yet</b> Tap \u201cChat with seller\u201d on any ad \u2014 your message goes straight to that seller.<br><br><button class="btn primary" onclick="goHome();setTimeout(function(){document.getElementById(\'adsSection\').scrollIntoView({behavior:\'smooth\'})},80)">Browse ads</button></div>'
      :'<div class="empty"><b>Loading your chats\u2026</b> One moment.</div>'));
    return;
  }
  setChatListHTML(notifBanner+mine.map(function(chat){
    var other=otherParticipant(chat);
    var photos=chat.participantPhotos||{};
    ensureProfile(other.uid,{photoURL:photos[other.uid]||"",name:other.name});
    var latest=state.sellerProfiles[other.uid]||{};
    var unread=chatUnread(chat);
    var adForThumb=ADS.filter(function(a){return String(a.id)===String(chat.adId)})[0];
    var adThumb=chat.adThumb||(adForThumb?(adForThumb.thumb||adForThumb.img):"");
    var lastOpened="";try{lastOpened=localStorage.getItem("ts-last-chat-"+state.user.uid)||""}catch(e){}
    var isSel=state.chatId===chat.id||(!state.chatId&&lastOpened===chat.id);
    return '<button type="button" class="chat-item'+(unread?' has-unread':'')+(isSel?' selected':'')+'" data-chat-id="'+esc(chat.id)+'"'+(isSel?' aria-current="true"':'')+' onclick="openChatById('+jsArg(chat.id)+',this)">'
     +avatarHTML(latest.name||other.name,latest.photoURL||photos[other.uid]||"","width:52px;height:52px;font-size:19px")
     +'<span class="ci-main"><span class="ci-top"><b>'+esc(latest.name||other.name)+tickHTML(latest,13)+'</b>'
     +'<span class="ci-time">'+esc(fmtChatListTime(chatStampMs(chat)||chat.updatedAt))+'</span></span>'
     +'<small class="ci-ad">'+esc(chat.adTitle||"Trust Sell ad")+(chat.adPrice?' · '+rs(chat.adPrice):'')+'</small>'
     +'<small class="ci-last">'+esc(chat.lastMessage||"Start chatting")+'</small></span>'
     +(adThumb?'<img class="ci-thumb" src="'+esc(adThumb)+'" alt="" onerror="this.style.display=\'none\'">':"")
     +(unread?'<span class="ci-unread" aria-label="'+unread+' unread messages">'+(unread>99?"99+":unread)+'</span>':"")
     +'</button>';
  }).join(""));
}
var _chatOpenGuard={id:"",at:0};
function openChatById(chatId,el){
  if(!chatId)return;
  var now=Date.now();
  if(_chatOpenGuard.id===String(chatId)&&now-_chatOpenGuard.at<800)return;
  _chatOpenGuard={id:String(chatId),at:now};
  if(el&&el.classList)el.classList.add("opening");
  var route="#/chat/"+encodeURIComponent(chatId);
  navigate(route);
  if(location.hash===route)applyRoute();
}
var _chatTap=null;
function chatRowFromEvent(e){
  var t=e.target;
  while(t&&t!==$("chatList")){
    if(t.getAttribute&&t.getAttribute("data-chat-id"))return t;
    t=t.parentNode;
  }
  return null;
}
function initChatListTap(){
  var list=$("chatList");if(!list||list._tapInit)return;list._tapInit=true;
  list.addEventListener("pointerdown",function(e){
    var row=chatRowFromEvent(e);
    _chatTap=row?{id:row.getAttribute("data-chat-id"),x:e.clientX,y:e.clientY,row:row}:null;
    if(row)row.classList.add("opening");
  });
  list.addEventListener("pointerup",function(e){
    var tap=_chatTap;_chatTap=null;
    if(!tap)return;
    if(Math.abs(e.clientX-tap.x)>12||Math.abs(e.clientY-tap.y)>12){
      if(tap.row&&tap.row.classList)tap.row.classList.remove("opening");return;
    }
    var row=chatRowFromEvent(e);
    openChatById(tap.id,row||tap.row);
  });
  list.addEventListener("pointercancel",function(){
    if(_chatTap&&_chatTap.row&&_chatTap.row.classList)_chatTap.row.classList.remove("opening");
    _chatTap=null;
  });
}
initChatListTap();
async function openChat(adId,offerAmount,wantProof){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(!state.user){
    state.pendingAction={type:"chat",adId:ad.id};
    toast("Log in or create an account to chat with the seller");
    openLogin("personal","login");return;
  }
  if(guardAccount("chat with sellers"))return;
  if(ad.sold){toast("This item is sold — please choose another ad.");return}
  if(sellerBlocked(ad.sellerUid)){toast("This seller account is suspended by the admin, so chat cannot start.");return}
  if(ad.sellerUid===state.user.uid){toast("This is your own ad");return}
  if(!ad.sellerUid){toast("This ad has no seller account linked, so chat cannot start. Please choose another ad.");return}
  countAdContact(ad);
  var chatId=ad.id+"_"+state.user.uid+"_"+ad.sellerUid;
  var existing=myChats().filter(function(c){return c.id===chatId})[0];
  var chat=existing||{id:chatId,adId:ad.id,adTitle:ad.title,adPrice:ad.price,
    adThumb:ad.thumb||"",dealOptions:normalizeDealOptions(ad.dealOptions),
    buyerUid:state.user.uid,sellerUid:ad.sellerUid,
    participants:[state.user.uid,ad.sellerUid],
    participantNames:{},lastMessage:"",_unsaved:true};
  chat.participantNames=chat.participantNames||{};
  chat.participantNames[state.user.uid]=state.user.name;
  chat.participantNames[ad.sellerUid]=ad.seller;
  chat.participantPhotos=chat.participantPhotos||{};
  chat.participantPhotos[state.user.uid]=state.user.photoURL||"";
  chat.participantPhotos[ad.sellerUid]=sellerTrust(ad).photoURL||"";
  try{
    await ensureFirebase();
    if(existing||offerAmount||wantProof){
      await fbDb.collection("chats").doc(chatId).set({
        adId:ad.id,adTitle:ad.title,adPrice:ad.price,adThumb:ad.thumb||"",dealOptions:normalizeDealOptions(ad.dealOptions),buyerUid:chat.buyerUid,sellerUid:ad.sellerUid,
        participants:chat.participants,participantNames:chat.participantNames,participantPhotos:chat.participantPhotos,
        updatedAt:firebase.firestore.FieldValue.serverTimestamp()
      },{merge:true});
      chat._unsaved=false;
    }
    openChatDoc(chat,ad);
    if(wantProof){await requestVideoProof(null)}
    if(offerAmount){
      await addChatMessage({type:"offer",amount:Number(offerAmount),askingPrice:ad.price,adId:ad.id,adTitle:ad.title,
        text:"Offer: "+rs(offerAmount)+" for "+ad.title+" (asking "+rs(ad.price)+")"},
        "Offer "+rs(offerAmount)+" for "+ad.title);
      toast("Offer sent — the seller can accept, counter or reject it in chat");
    }
  }catch(err){
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
    throw err;
  }
}

function fmtChatTime(v){
  if(!v)return "";
  var d=new Date(typeof v==="number"?v:tsMillis(v));
  var h=d.getHours(),m=d.getMinutes(),ap=h>=12?"PM":"AM";
  h=h%12;if(!h)h=12;
  return h+":"+(m<10?"0":"")+m+" "+ap;
}
function fmtChatDay(v){
  if(!v)return "";
  var d=new Date(typeof v==="number"?v:tsMillis(v)),now=new Date();
  var day=function(x){return new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime()};
  var diff=Math.round((day(now)-day(d))/86400000);
  if(diff===0)return "Today";
  if(diff===1)return "Yesterday";
  var months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return d.getDate()+" "+months[d.getMonth()]+" "+d.getFullYear();
}
function fmtChatListTime(v){
  if(!v)return "";
  var day=fmtChatDay(v);
  return day==="Today"?fmtChatTime(v):day;
}
function msgTickHTML(m,chat){
  if(!m||!state.user||m.senderUid!==state.user.uid)return "";
  if(m._pending)return ' <span class="m-tick" title="Sending">\u{1F550}</span>';
  var readMs=chat?otherReadMs(chat):0;
  var stamp=msgStampMs(m);
  if(readMs&&stamp&&stamp<=readMs+2000)
    return ' <span class="m-tick read" title="Read">\u2713\u2713</span>';
  return ' <span class="m-tick" title="Delivered">\u2713\u2713</span>';
}
function msgTextHTML(text){
  var t=String(text||"");
  var stripped=t.replace(/[\s\uFE0F\u200D]/g,"");
  var emojiOnly=stripped&&stripped.length<=12&&/^[\p{Extended_Pictographic}\p{Regional_Indicator}]+$/u.test(stripped);
  return '<span class="msg-text'+(emojiOnly?' emoji-only':'')+'">'+esc(t)+'</span>';
}
function msgTimeHTML(m,pending,chat){
  if(pending)return '<span class="m-time">Sending…</span>';
  var t=fmtChatTime(m.createdAt);
  return '<span class="m-time">'+esc(t)+msgTickHTML(m,chat)+'</span>';
}
function dismissChatSafety(){
  try{localStorage.setItem("trustsellSafetyDismissed","1")}catch(e){}
  if(state.currentChat)renderChatHead(state.currentChat,state.chatAd,otherParticipant(state.currentChat));
  else{var s=$("chatSafety");if(s)s.innerHTML=""}
}
var CALL_REQUEST_GAP_MS=10*60*1000;
function callAllowOn(chat,uid){
  return !!(chat&&chat.callAllow&&uid&&chat.callAllow[uid]===true);
}
function callRequestWaitMs(chat){
  if(!chat||!state.user)return 0;
  var at=Number(chat.callRequestAt&&chat.callRequestAt[state.user.uid])||0;
  return Math.max(0,at+CALL_REQUEST_GAP_MS-Date.now());
}
async function toggleMyCallAllow(){
  if(guardAccount("change call settings"))return;
  if(!state.user||!state.chatId||!state.currentChat){toast("Open a chat first");return}
  var chat=state.currentChat,uid=state.user.uid;
  var next=!callAllowOn(chat,uid);
  chat.callAllow=Object.assign({},chat.callAllow||{});chat.callAllow[uid]=next;
  renderChatHead(chat,state.chatAd,otherParticipant(chat));
  renderChatMessages();
  if(chat._unsaved){toast(next?"Calls allowed in this chat":"Calls turned off in this chat");return}
  try{
    var upd={};upd["callAllow."+uid]=next;
    await fbDb.collection("chats").doc(chat.id).update(upd);
    toast(next?"Calls allowed in this chat":"Calls turned off in this chat");
  }catch(err){
    chat.callAllow[uid]=!next;
    renderChatHead(chat,state.chatAd,otherParticipant(chat));
    toast(fbErrorMessage(err,"firestore"));
  }
}
async function requestCallAllow(btn){
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId||!state.currentChat){toast("Open a chat first");return}
  var chat=state.currentChat,other=otherParticipant(chat);
  if(callAllowOn(chat,other.uid)){toast("Calls are already allowed in this chat");return}
  var wait=callRequestWaitMs(chat);
  if(wait>0){toast("Request already sent. Please wait "+Math.ceil(wait/60000)+" minute(s) before asking again.");return}
  if(btn)btn.disabled=true;
  try{
    var upd={};upd["callRequestAt."+state.user.uid]=Date.now();
    await addChatMessage({type:"call-request",
      text:"Please allow calls in this chat so I can call you inside Trust Sell. Your number stays private."},
      "Call request",upd);
    chat.callRequestAt=Object.assign({},chat.callRequestAt||{});
    chat.callRequestAt[state.user.uid]=Date.now();
    renderChatHead(chat,state.chatAd,other);
    toast("Call request sent");
  }catch(err){
    if(btn)btn.disabled=false;
    toast(fbErrorMessage(err,"firestore"));
  }
}
function allowCallsHeadHTML(chat,other){
  if(!state.user||!other||!other.uid||other.uid===state.user.uid)return "";
  var mine=callAllowOn(chat,state.user.uid);
  var theirs=callAllowOn(chat,other.uid);
  var wait=callRequestWaitMs(chat);
  var callIc='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>';
  var toggle='<button type="button" class="allow-calls-btn'+(mine?' on':'')+'" onclick="toggleMyCallAllow()" '
    +'aria-pressed="'+mine+'" title="'+(mine?'Calls allowed for you in this chat. Tap to turn off.':'Allow calls to you in this chat')+'">'
    +'<span class="allow-calls-dot" aria-hidden="true"></span><span>Allow calls</span><b>'+(mine?'On':'Off')+'</b></button>';
  var action=theirs
    ?'<button type="button" class="wa-call-btn" onclick="askVoiceCall()" title="Voice call" aria-label="Voice call">'+callIc+'</button>'
    :'<button type="button" class="request-call-btn" onclick="requestCallAllow(this)" '+(wait>0?'disabled ':'')
      +'title="'+(wait>0?'Call request already sent':'Ask them to allow calls in this chat')+'">'
      +(wait>0?'Requested':'Request call')+'</button>';
  return toggle+action;
}
function renderChatHead(chat,ad,other){
  var box=$("chatHead");if(!box)return;
  var photos=chat.participantPhotos||{};
  ensureProfile(other.uid,{photoURL:photos[other.uid]||"",name:other.name});
  var latest=state.sellerProfiles[other.uid]||{};
  var role=chatRole(chat)==="seller"?"Buyer":"Seller";
  var sub=chat.adTitle?esc(chat.adTitle)+(chat.adPrice?" · "+rs(chat.adPrice):""):role;
  var thumb="";
  if(chat.adId){
    var img=ad?(ad.thumb||ad.img):(chat.adThumb||"img/property.svg");
    thumb='<button type="button" class="wa-ad-thumb" onclick="openAd('+jsArg(chat.adId)+')" title="View this ad" aria-label="View this ad">'
      +'<img src="'+esc(img)+'" alt="" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\'img/property.svg\'}"></button>';
  }
  var callIc='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>';
  var dealAdHead=ad||ADS.filter(function(x){return String(x.id)===String(chat&&chat.adId)})[0];
  var dealOptsHead=(dealAdHead&&dealAdHead.dealOptions)||(chat&&chat.dealOptions);
  box.innerHTML='<div class="wa-who">'
    +avatarHTML(latest.name||other.name,latest.photoURL||photos[other.uid]||"","width:40px;height:40px;font-size:16px")
    +'<span class="wa-who-t"><b>'+esc(latest.name||other.name)+tickHTML(state.sellerProfiles[other.uid],14)+'</b>'
    +'<small>'+sub+'</small></span></div>'
    +allowCallsHeadHTML(chat,other)+thumb
    +'<span class="chat-menu-wrap"><button type="button" class="chat-menu-btn" onclick="toggleChatMenu(event)" title="More options" aria-label="More options" aria-haspopup="menu">\u22ee</button>'
    +'<span class="chat-head-menu hidden" id="chatHeadMenu" role="menu">'
    +(myAccountBlock()?""
      :'<button type="button" role="menuitem" onclick="chatMenuAction(\'proof\')">'+(chatRole(chat)==="seller"?"Send Live Video Proof":"Request Video Proof")+'</button>'
      +'<button type="button" role="menuitem" onclick="chatMenuAction(\'number\')">Share my number</button>'
      +(normalizeDealOptions(dealOptsHead).indexOf("delivery")>=0?'<button type="button" role="menuitem" onclick="chatMenuAction(\'delivery\')">Book Delivery</button>':""))
    +'<button type="button" role="menuitem" class="chat-menu-report" onclick="chatMenuAction(\'report\')">Report</button>'
    +'</span></span>';
  var safety=$("chatSafety");
  if(safety){
    var dismissed=false;
    try{dismissed=localStorage.getItem("trustsellSafetyDismissed")==="1"}catch(e){}
    var dealAd=ad||ADS.filter(function(a){return String(a.id)===String(chat.adId)})[0];
    var dealOpts=(dealAd&&dealAd.dealOptions)||chat.dealOptions;
    var dealLine='<div class="chat-deal-line"><span>Deal:</span><b> '
      +esc(dealLabels({dealOptions:dealOpts}).join(" · "))+'</b></div>';
    safety.innerHTML=dealLine+(dismissed?""
      :'<div class="chat-safety"><span aria-hidden="true">⚠</span> <span>Never send advance payment — check the item, then pay. Admin may review chats for safety.</span>'
      +'<button type="button" class="safety-x" onclick="dismissChatSafety()" aria-label="Hide safety message">×</button></div>');
  }
}
function chatMsgHTML(m,chat){
  var out="";
    var mine=m.senderUid===state.user.uid;
    if(m.type==="offer"){
      var resp=offerResponseFor(m.id);
      var status=resp?(resp.status==="accepted"?"Accepted":resp.status==="rejected"?"Rejected":"Counter offer "+rs(resp.amount)):"Waiting for seller reply";
      out+='<div class="msg offer-msg'+(mine?' me':'')+'"><span class="offer-tag">MAKE OFFER</span>'
        +'<b class="offer-amount">'+esc(rs(m.amount||0))+'</b>'
        +'<small>Asking price '+esc(rs(m.askingPrice||0))+(m.adTitle?" · "+esc(m.adTitle):"")+'</small>'
        +'<span class="offer-status'+(resp&&resp.status==="accepted"?" ok":resp&&resp.status==="rejected"?" no":"")+'">'+esc(status)+'</span>'
        +(!mine&&chatRole(chat)==="seller"&&!resp
          ?'<span class="offer-acts"><button type="button" class="offer-accept" onclick="respondOffer('+jsArg(m.id)+',\'accepted\','+Number(m.amount||0)+',this)">Accept</button>'
           +'<button type="button" onclick="askCounterOffer('+jsArg(m.id)+','+Number(m.amount||0)+')">Counter</button>'
           +'<button type="button" class="offer-reject" onclick="respondOffer('+jsArg(m.id)+',\'rejected\','+Number(m.amount||0)+',this)">Reject</button></span>'
          :"")
        +(mine&&resp&&resp.status==="counter"
          ?'<span class="offer-acts"><button type="button" class="offer-accept" onclick="respondOffer('+jsArg(m.id)+',\'accepted\','+Number(resp.amount||0)+',this)">Accept counter</button>'
           +'<button type="button" class="offer-reject" onclick="respondOffer('+jsArg(m.id)+',\'rejected\','+Number(resp.amount||0)+',this)">Reject</button></span>'
          :"")
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="offer-response"){
      var rtxt=m.status==="accepted"?"Offer accepted at "+rs(m.amount||0):m.status==="rejected"?"Offer rejected":"Counter offer: "+rs(m.amount||0);
      out+='<div class="msg offer-response'+(mine?' me':'')+'"><b>'+esc(rtxt)+'</b>'
        +(m.status==="accepted"?'<small>Meet safely, inspect the item, then pay. Never pay in advance.</small>':"")
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="proof-request"){
      out+='<div class="msg'+(mine?' me':'')+'"><b>Video Proof Request</b><br>'
        +esc(m.text||"Please send a live video proof of this item (recorded live, up to 12 seconds).")
        +(!mine&&chatRole(chat)==="seller"?'<br><small>Tap “Send Live Video Proof” below to record it live.</small>':"")
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="proof-video"&&/^data:video\//.test(m.videoURL||"")){
      out+='<div class="msg proof'+(mine?' me':'')+'"><span class="proof-tag">● LIVE VIDEO PROOF</span>'
        +(m.duration?'<small> '+esc(m.duration)+' sec</small>':"")
        +(mediaPlayable(m.videoURL)
          ?'<video src="'+esc(m.videoURL)+'" controls playsinline preload="metadata" onerror="mediaPlayError(this)"></video>'
          :mediaFallbackHTML("video"))
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="voice"&&/^data:audio\//.test(m.voiceURL||"")){
      var vName=mine?(state.user.name||"You"):(m.senderName||"Seller");
      out+='<div class="msg voice'+(mine?' me':'')+'"><div class="voice-msg">'
        +'<span class="voice-ava" aria-hidden="true">'+esc(String(vName).trim().charAt(0).toUpperCase()||"T")+'<i>🎤</i></span>'
        +'<button type="button" class="voice-play" aria-label="Play voice message" data-duration="'+esc(m.duration||0)+'" data-audio="'+esc(m.voiceURL)+'" onclick="playVoiceMessage(this)">▶</button>'
        +'<span class="voice-bars" aria-hidden="true">'+voiceBarsHTML(m.id)+'</span>'
        +'<span class="voice-dur">'+fmtVoiceDur(m.duration)+'</span></div>'
        +(mediaPlayable(m.voiceURL)?"":mediaFallbackHTML("voice"))
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="shared-number"){
      var sharedNum=String(m.number||"").replace(/[^0-9+\- ]/g,"");
      out+='<div class="msg num-card'+(mine?' me':'')+'"><span class="num-tag">SHARED NUMBER</span>'
        +'<b class="num-big">'+esc(sharedNum)+'</b>'
        +'<small>'+(mine?"You shared your number in this chat":"Shared inside Trust Sell — confirm before any deal")+'</small>'
        +'<span class="loc-acts"><button type="button" onclick="copyDeliveryText('+jsArg(sharedNum)+',\'Number copied\')">Copy number</button></span>'
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="call-request"){
      var myAllow=callAllowOn(chat,state.user.uid);
      out+='<div class="msg call-request-card'+(mine?' me':'')+'"><b>Call request</b>'
        +'<small>'+esc(m.text||"Please allow calls in this chat.")+'</small>'
        +(!mine
          ?(myAllow?'<span class="call-request-ok">Calls allowed in this chat</span>'
            :'<span class="loc-acts"><button type="button" class="call-request-allow" onclick="toggleMyCallAllow()">Allow calls</button></span>')
          :'<small>Waiting for them to allow calls.</small>')
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="voice-call"||m.type==="call-history"){
      var cs=m.callStatus||(m.type==="voice-call"?"request":"ended");
      var cMissed=(cs==="missed"&&!mine)||cs==="no-answer"||cs==="offline";
      var cTitle=cs==="missed"?(mine?"Voice call":"Missed voice call")
        :cs==="no-answer"?"Voice call":cs==="rejected"?"Voice call"
        :cs==="cancelled"?"Voice call":"Voice call";
      var cSub=cs==="offline"?"Offline — internet off or app closed"
        :cs==="missed"?(mine?"No answer":"Tap to call back")
        :cs==="no-answer"?"No answer":cs==="rejected"?(mine?"Declined":"You declined")
        :cs==="cancelled"?"Cancelled"
        :cs==="ended"?(m.durationSec?fmtCallDur(m.durationSec):"Ended")
        :"Call request";
      var cIcon=(cMissed||cs==="rejected"||cs==="cancelled")?"✕":"↗";
      if(!mine&&cs!=="missed"&&cs!=="rejected")cIcon="↙";
      out+='<button type="button" class="msg call-card'+(mine?' me':'')+(cMissed?' missed':'')+'" onclick="askVoiceCall()" title="Tap to call back">'
        +'<span class="call-ic" aria-hidden="true">'+cIcon+'</span>'
        +'<span class="call-meta"><b>'+esc(cTitle)+'</b><small>'+esc(cSub)+'</small></span>'
        +msgTimeHTML(m,false,chat)+'</button>';
    }else if(m.type==="videocall"){
      out+='<div class="msg'+(mine?' me':'')+'">'+msgTextHTML(m.text)+msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="attachment"&&/^data:(image\/(png|jpeg|webp|gif)|application\/(pdf|msword|vnd\.openxmlformats-officedocument\.[a-z]+|vnd\.ms-excel|vnd\.ms-powerpoint|zip)|text\/(plain|csv));base64,/.test(m.fileURL||"")){
      var fname=String(m.fileName||"Attachment").slice(0,120);
      var fsize=m.fileSize?fmtFileSize(m.fileSize):"";
      var isImg=/^data:image\//.test(m.fileURL);
      out+='<div class="msg file-card'+(mine?' me':'')+'">'
        +(isImg?'<a class="file-img" href="'+esc(m.fileURL)+'" download="'+esc(fname)+'"><img src="'+esc(m.fileURL)+'" alt="'+esc(fname)+'"></a>':"")
        +'<span class="file-row"><span class="file-ic" aria-hidden="true">'+(isImg?"IMG":esc((fname.split(".").pop()||"FILE").toUpperCase().slice(0,4)))+'</span>'
        +'<span class="file-meta"><b>'+esc(fname)+'</b>'+(fsize?'<small>'+esc(fsize)+'</small>':"")+'</span>'
        +'<a class="file-dl" href="'+esc(m.fileURL)+'" download="'+esc(fname)+'">Download</a></span>'
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="location"){
      var locLabelTxt=m.label||"Shared location";
      var locCoords=(isFinite(Number(m.lat))&&isFinite(Number(m.lng)))
        ?Number(m.lat).toFixed(5)+", "+Number(m.lng).toFixed(5):"";
      var chatDealAd=state.chatAd||ADS.filter(function(x){return String(x.id)===String(chat.adId)})[0];
      var chatDealOpts=(chatDealAd&&chatDealAd.dealOptions)||chat.dealOptions;
      var locAcc=Math.round(Number(m.accuracy)||0);
      var locAccTxt=locAcc>0?(locAcc<=50?"Accurate to about "+locAcc+" m":"Approximate location \u2014 within about "+locAcc+" m"):"";
      var locCopyTxt=hasCoords(m.lat,m.lng)?mapsLink(m.lat,m.lng):locLabelTxt;
      out+='<div class="msg loc-card'+(mine?' me':'')+'"><span class="loc-pin" aria-hidden="true">📍</span><b> '+esc(locLabelTxt)+'</b>'
        +(locCoords?'<small class="loc-coords">'+esc(locCoords)+'</small>':"")
        +(locAccTxt?'<small class="loc-coords">'+esc(locAccTxt)+'</small>':"")
        +'<span class="loc-acts"><a target="_blank" rel="noopener" href="'+mapsLink(m.lat,m.lng,locLabelTxt)+'">Open in Maps</a>'
        +'<button type="button" onclick="copyDeliveryText('+jsArg(locCopyTxt)+',\'Location link copied \u2014 paste it anywhere, exact pin will open\')">Copy location</button></span>'
        +(normalizeDealOptions(chatDealOpts).indexOf("delivery")>=0
          ?'<button type="button" class="loc-book-btn" onclick="openDeliveryChooser(\'chat\')">Book Delivery to this location</button>'
           +'<small class="loc-note">Delivery &amp; payment stay between buyer, seller and rider/courier — not Trust Sell.</small>'
          :"")
        +msgTimeHTML(m,false,chat)+'</div>';
    }else{
      out+='<div class="msg'+(mine?' me':'')+'">'+msgTextHTML(m.text)+msgTimeHTML(m,false,chat)+'</div>';
      var mv=m.violation?{category:m.violationCategory||"Violation"}:violationCheck(m.text);
      if(mv)out+='<div class="scam-warn viol-warn" role="alert">⚠ Flagged: '+esc(mv.category)
        +' — admin may review this chat. Please keep the deal safe and inside Trust Sell.</div>';
      else if(!mine){var warn=scamWarning(m.text);
        if(warn)out+='<div class="scam-warn" role="alert">⚠ '+esc(warn)+'</div>'}
    }
  
  return out;
}
function renderChatMessages(){
  var box=$("chatBox");if(!box||!state.currentChat)return;
  var chat=state.currentChat;
  var msgs=state.currentMessages.slice();
  /* Ek call, ek hi card: request wala card aur result wala card alag
     alag nahi dikhenge. Result aa jaye to request card chhup jata hai,
     aur ek hi call ki do history hon to pehli hi dikhti hai. */
  var histSessions={},seenHist={};
  msgs.forEach(function(m){
    if(m.type==="call-history"&&m.sessionId)histSessions[m.sessionId]=1;
  });
  msgs=msgs.filter(function(m){
    if(m.type==="call-history"&&m.sessionId){
      if(seenHist[m.sessionId])return false;
      seenHist[m.sessionId]=1;return true;
    }
    if(m.type==="voice-call"){
      var sid=(m.voiceCall&&m.voiceCall.sessionId)||m.sessionId;
      if(sid&&histSessions[sid])return false;
      /* Purani calls mein session nahi likha tha: qareeb waqt mein
         result card ho to request card dohra hai, chhupa do. */
      var t0=msgStampMs(m);
      return !msgs.some(function(x){
        return x.type==="call-history"&&Math.abs(msgStampMs(x)-t0)<180000;
      });
    }
    return true;
  });
  var seenClient={};
  msgs.forEach(function(m){if(m.clientId)seenClient[m.clientId]=1});
  var pending=(state.pendingMsgs||[]).filter(function(m){return !seenClient[m.clientId]});
  if(!msgs.length&&!pending.length){
    box.innerHTML='<div class="chat-empty">'+'<span class="chat-empty-logo" aria-hidden="true"><svg width="27" height="27" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 7.5 50 13.5V30c0 11.8-7.4 20.4-18 25.5C21.4 50.4 14 41.8 14 30V13.5L32 7.5Z" stroke="#fff" stroke-width="4.4" stroke-linejoin="round"/><path d="M32 13.2 44.6 17.4V30c0 8.9-5.2 15.5-12.6 19.4C24.6 45.5 19.4 38.9 19.4 30V17.4L32 13.2Z" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linejoin="round"/><path d="m23.8 31.8 5.6 5.6L41 25.6" stroke="#35a37f" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="18.6" r="2.4" fill="#35a37f"/></svg></span>'+'<b>Assalam-o-Alaikum!</b>'
      +'Write your first message to start the conversation. '
      +'Meet in a safe public place and check everything before paying.</div>';
    state._chatRender=null;return;
  }
  var nearBottom=box.scrollHeight-box.scrollTop-box.clientHeight<160;
  var ids=msgs.map(function(m){return m.id+"|"+(m._pending?"p":"")});
  var prev=state._chatRender;
  function daySepHTML(v,lastDay){
    var d=fmtChatDay(v);
    return (d&&d!==lastDay)?{html:'<div class="chat-day">'+esc(d)+'</div>',day:d}:{html:"",day:lastDay};
  }
  var canAppend=prev&&prev.chatId===chat.id&&!pending.length&&!prev.pendingCount&&!msgs.some(function(m){return m.type==="offer"||m.type==="offer-response"})
    &&ids.length>prev.ids.length
    &&prev.ids.every(function(id,i){return ids[i]===id});
  if(canAppend){
    var lastDay=prev.lastDay,add="";
    for(var i=prev.ids.length;i<msgs.length;i++){
      var ds=daySepHTML(msgStampMs(msgs[i])||msgs[i].createdAt,lastDay);
      lastDay=ds.day;add+=ds.html+chatMsgHTML(msgs[i],chat);
    }
    box.insertAdjacentHTML("beforeend",add);
    state._chatRender={chatId:chat.id,ids:ids,pendingCount:0,lastDay:lastDay};
  }else{
    var html="",ld="";
    msgs.forEach(function(m){
      var ds=daySepHTML(msgStampMs(m)||m.createdAt,ld);ld=ds.day;
      html+=ds.html+chatMsgHTML(m,chat);
    });
    pending.forEach(function(m){
      html+='<div class="msg me pending">'+msgTextHTML(m.text)+msgTimeHTML(m,true)+'</div>';
    });
    box.innerHTML=html;
    state._chatRender={chatId:chat.id,ids:ids,pendingCount:pending.length,lastDay:ld};
  }
  var lastMsg=msgs[msgs.length-1];
  if(nearBottom||pending.length||(lastMsg&&state.user&&lastMsg.senderUid===state.user.uid))
    box.scrollTop=box.scrollHeight;
}
function msgStampMs(m){
  if(!m)return 0;
  var c=Number(m.clientTs)||0;
  var t=m.createdAt?tsMillis(m.createdAt):0;
  return Math.max(c,t);
}
function openChatDoc(chat,ad){
  if(!isMyChat(chat)){toast("Only the buyer and seller in a chat can open it");navigate("#/chats");return}
  if(state.chatId===chat.id&&document.body.classList.contains("chat-single")
     &&$("ovChat").classList.contains("open"))return;
  if(typeof cancelVoiceRecord==="function"){cancelVoiceRecord(true);stopVoicePlayback()}
  state.currentMessages=[];state.pendingMsgs=[];state._chatRender=null;
  var other=otherParticipant(chat);
  state.currentChat=chat;
  state.chatId=chat.id;state.chatWith=other.name;state.chatOtherUid=other.uid;
  if(currentRoute().name!=="chat"||currentRoute().param!==chat.id)
    replaceHash("#/chat/"+encodeURIComponent(chat.id));
  if(state.user&&fbDb&&!chat._unsaved){
    var photos=chat.participantPhotos||{};
    if((photos[state.user.uid]||"")!==(state.user.photoURL||"")){
      photos[state.user.uid]=state.user.photoURL||"";chat.participantPhotos=photos;
      fbDb.collection("chats").doc(chat.id).set({participantPhotos:photos},{merge:true}).catch(function(){});
    }
  }
  if(!chat._unsaved)markChatRead(chat);
  state.chatAd=ad||ADS.filter(function(a){return String(a.id)===String(chat.adId)})[0]||null;
  $("chatTitle").textContent=other.name;
  setChatMode(false);
  closeProofRecorder();
  renderChatHead(chat,state.chatAd,other);
  renderChatTools(chat);
  $("chatBox").innerHTML='<div class="chat-empty"><b>Loading messages…</b> One moment.</div>';
  renderChatList();
  showScreen("ovChat");setActiveNav("chats");
  if(state.unsubMessages)state.unsubMessages();
  var chatUid=state.user.uid;
  state.unsubMessages=fbDb.collection("chats").doc(chat.id).collection("messages")
   .orderBy("createdAt","desc").limit(100)
   .onSnapshot({includeMetadataChanges:true},function(snap){
     if(!state.user||state.user.uid!==chatUid||state.chatId!==chat.id)return;
     state.currentMessages=[];
     snap.forEach(function(doc){
       var m=doc.data({serverTimestamps:"estimate"})||{};m.id=doc.id;
       m._pending=!!(doc.metadata&&doc.metadata.hasPendingWrites);
       state.currentMessages.push(m)});
     state.currentMessages.sort(function(a,b){return msgStampMs(a)-msgStampMs(b)});
     var liveChat=myChats().filter(function(c){return c.id===chat.id})[0];
     if(liveChat)markChatRead(liveChat);
     renderChatMessages();
   },function(err){
     var message=fbErrorMessage(err,"firestore");
     $("chatBox").innerHTML='<div class="form-error on">'+esc(message)+'</div>';setFbStatus(message,"err");
   });
}
async function addChatMessage(data,lastMessage,extraUpd){
  var block=myAccountBlock();
  if(block)throw new Error(accountBlockText(block,"send messages"));
  if(!state.user||!state.chatId||!state.currentChat
     ||state.currentChat.id!==state.chatId||!isMyChat(state.currentChat))
    throw new Error("This chat is not yours, so the message was not sent. Open the chat from My Chats or from the seller\u2019s ad.");
  data.senderUid=state.user.uid;data.senderName=state.user.name;
  data.clientTs=Date.now();
  data.createdAt=firebase.firestore.FieldValue.serverTimestamp();
  var otherUid=(state.currentChat.participants||[]).filter(function(x){return x!==state.user.uid})[0];
  var upd=Object.assign({},extraUpd||{},{lastMessage:lastMessage,lastSenderUid:state.user.uid,lastSenderName:state.user.name,
    updatedClientAt:Date.now(),
    updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
  if(otherUid&&firebase.firestore.FieldValue.increment)
    upd["unread."+otherUid]=firebase.firestore.FieldValue.increment(1);
  var chatRef=fbDb.collection("chats").doc(state.chatId);
  var unsavedChat=!!state.currentChat._unsaved;
  if(unsavedChat){
    var cc=state.currentChat;
    upd=Object.assign({adId:cc.adId,adTitle:cc.adTitle,adPrice:cc.adPrice,
      adThumb:cc.adThumb||"",dealOptions:cc.dealOptions||[],
      buyerUid:cc.buyerUid,sellerUid:cc.sellerUid,participants:cc.participants,
      participantNames:cc.participantNames||{},participantPhotos:cc.participantPhotos||{},
      callAllow:cc.callAllow||{},callRequestAt:cc.callRequestAt||{}},upd);
  }
  try{
    var batch=fbDb.batch();
    batch.set(chatRef.collection("messages").doc(),data);
    if(unsavedChat)batch.set(chatRef,upd,{merge:true});
    else batch.update(chatRef,upd);
    await batch.commit();
    if(unsavedChat)state.currentChat._unsaved=false;
  }catch(e){
    var cleanData=Object.assign({},data);
    delete cleanData.violation;delete cleanData.violationCategory;delete cleanData.violationReason;
    var cleanUpd=Object.assign({},upd);
    ["violationFlag","violationCategory","violationText","violationSenderUid",
     "violationSenderName","violationAtClient","violationCount"].forEach(function(k){delete cleanUpd[k]});
    await chatRef.collection("messages").add(cleanData);
    upd=cleanUpd;
    try{await chatRef.update(upd)}
    catch(e2){delete upd["unread."+otherUid];
      await chatRef.set(upd,{merge:true})}
  }
  notifyRecipientPush(otherUid,
    data.type==="voice-call"?"call":"chat",lastMessage,state.chatId);
}
function fmtFileSize(n){
  n=Number(n)||0;
  if(n<1024)return n+" B";
  if(n<1024*1024)return Math.round(n/1024)+" KB";
  return (n/(1024*1024)).toFixed(1)+" MB";
}
var CHAT_FILE_MAX=600*1024;
var CHAT_FILE_TYPES={
  "image/png":1,"image/jpeg":1,"image/webp":1,"image/gif":1,
  "application/pdf":1,"application/msword":1,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":1,
  "application/vnd.ms-excel":1,
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":1,
  "application/vnd.ms-powerpoint":1,
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":1,
  "text/plain":1,"text/csv":1,"application/zip":1,"application/x-zip-compressed":1
};
function pickChatFile(kind){
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId){toast("Open a chat first, then attach a photo or document");return}
  var inp=$(kind==="camera"?"chatCameraInput":"chatFileInput");if(!inp)return;
  if(kind==="document")inp.accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip";
  else if(kind==="photo")inp.accept="image/png,image/jpeg,image/webp,image/gif";
  else inp.accept="image/png,image/jpeg,image/webp,image/gif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip";
  inp.click();
}
function readFileDataURL(file){
  return new Promise(function(res,rej){
    var r=new FileReader();r.onload=function(){res(r.result)};r.onerror=rej;r.readAsDataURL(file);
  });
}
async function shrinkChatImage(file){
  var url=URL.createObjectURL(file);
  try{
    var img=await new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i)};i.onerror=rej;i.src=url});
    var scale=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight));
    var c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(img.naturalWidth*scale));
    c.height=Math.max(1,Math.round(img.naturalHeight*scale));
    c.getContext("2d").drawImage(img,0,0,c.width,c.height);
    return c.toDataURL("image/jpeg",0.8);
  }finally{URL.revokeObjectURL(url)}
}
async function sendChatFile(input){
  var file=input&&input.files&&input.files[0];
  if(input)input.value="";
  if(!file)return;
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId){toast("Open a chat first, then attach a photo or document");return}
  var name=String(file.name||"Attachment").replace(/[\u0000-\u001f<>"]/g,"").slice(0,120)||"Attachment";
  var isImg=/^image\/(png|jpeg|webp|gif)$/.test(file.type);
  if(!CHAT_FILE_TYPES[file.type]){
    toast("This file type cannot be sent. Send a photo (PNG/JPG), PDF, Word, Excel, PowerPoint, text or ZIP file.");
    return;
  }
  var btn=$("chatAttachBtn");if(btn)btn.disabled=true;
  try{
    var dataURL,name2=name,type=file.type,size=file.size;
    if(file.size>CHAT_FILE_MAX&&isImg&&file.type!=="image/gif"){
      toast("Photo is large — making it smaller, then sending…");
      dataURL=await shrinkChatImage(file);
      type="image/jpeg";name2=name.replace(/\.[^.]+$/,"")+".jpg";
      size=Math.round(dataURL.length*3/4);
      if(size>CHAT_FILE_MAX){toast("This photo is still too large. Please send a smaller photo (up to 600 KB).");return}
    }else if(file.size>CHAT_FILE_MAX){
      toast("File is too large ("+fmtFileSize(file.size)+"). Please send a file up to 600 KB.");
      return;
    }else{
      dataURL=await readFileDataURL(file);
    }
    await addChatMessage({type:"attachment",fileName:name2,fileType:type,fileSize:size,fileURL:dataURL},
      "Attachment: "+name2);
    toast("Attachment sent");
  }catch(err){
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
  }finally{if(btn)btn.disabled=false}
}
async function sendMsg(e){
  e.preventDefault();var input=$("chatInput"),v=input.value.trim();if(!v)return false;
  if(guardAccount("send messages"))return false;
  input.value="";chatComposerSync();closeChatPanels();
  var clientId="c"+Date.now()+"_"+Math.random().toString(36).slice(2,8);
  state.pendingMsgs=state.pendingMsgs||[];
  state.pendingMsgs.push({clientId:clientId,type:"text",text:v,senderUid:state.user?state.user.uid:""});
  renderChatMessages();
  var viol=violationCheck(v);
  try{
    var msgData={type:"text",text:v,clientId:clientId};
    var chatUpd=null;
    if(viol){
      msgData.violation=true;msgData.violationCategory=viol.category;
      msgData.violationReason=viol.reason;
      chatUpd={violationFlag:true,violationCategory:viol.category,
        violationText:v.slice(0,300),violationSenderUid:state.user.uid,
        violationSenderName:state.user.name,violationAtClient:Date.now()};
      if(firebase.firestore.FieldValue.increment)
        chatUpd.violationCount=firebase.firestore.FieldValue.increment(1);
    }
    await addChatMessage(msgData,v,chatUpd);
    if(viol)toast("Warning: this message was flagged ("+viol.category+"). Trust Sell admin may review this chat. Repeated violations can suspend your account.");
    state.pendingMsgs=state.pendingMsgs.filter(function(m){return m.clientId!==clientId});
    renderChatMessages();
  }catch(err){
    state.pendingMsgs=state.pendingMsgs.filter(function(m){return m.clientId!==clientId});
    renderChatMessages();
    input.value=v;var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
  }
  input.focus();
  return false;
}


var sharingNumber=false;
function askShareMyNumber(){
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId||!state.currentChat){toast("Open a chat first, then share your number");return}
  var num=normalizeMobile(state.user.mobile||"");
  if(!num){toast("Add your mobile number in Account first, then share it here");return}
  var other=otherParticipant(state.currentChat);
  $("shareNumBody").innerHTML='Your number <b>'+esc(num)+'</b> will be sent in this chat to <b>'
    +esc(other.name)+'</b>. Only share it if you are comfortable — after sharing, they can call or message you on it.';
  var yes=$("shareNumYesBtn");yes.disabled=false;yes.textContent="Yes, share my number";
  $("shareNumCancelBtn").disabled=false;
  $("shareNumConfirm").classList.add("open");
}
function closeShareNumConfirm(){
  if(sharingNumber)return;
  $("shareNumConfirm").classList.remove("open");
}
async function confirmShareMyNumber(){
  if(sharingNumber||!state.user)return;
  var num=normalizeMobile(state.user.mobile||"");
  if(!num){closeShareNumConfirm();toast("Add your mobile number in Account first");return}
  sharingNumber=true;
  var yes=$("shareNumYesBtn");yes.disabled=true;yes.textContent="Sharing…";
  $("shareNumCancelBtn").disabled=true;
  try{
    await addChatMessage({type:"shared-number",number:num,text:"My number: "+num},"Shared my number");
    sharingNumber=false;closeShareNumConfirm();
    toast("Your number was shared in this chat ✓");
  }catch(err){
    sharingNumber=false;
    yes.disabled=false;yes.textContent="Yes, share my number";
    $("shareNumCancelBtn").disabled=false;
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
  }
}
/* Voice call test: request first, call only after both sides allow.
   Caller allows the microphone before the request is sent. The other
   person gets an incoming-call screen and notification, and the call
   connects only after they tap Accept and allow their microphone.
   Reject, cancel or no answer ends it. Numbers are never shown. */
var vc=null,vcPending=null,vcSeen={},vcBusy=false;
function vcEscName(n){return esc(n||"Trust Sell user")}
function vcShow(title,body,actions){
  $("voiceCallTitle").textContent=title;
  $("voiceCallBody").innerHTML=body;
  $("voiceCallActs").innerHTML=actions||"";
  $("voiceCallBox").classList.add("open");
}
function closeVoiceCall(){
  if(vc||vcPending)return; /* an active/ringing call ends with its buttons */
  $("voiceCallBox").classList.remove("open");
}
async function vcToken(){
  if(!fbAuth||!fbAuth.currentUser)throw new Error("Please log in again, then call.");
  return await fbAuth.currentUser.getIdToken();
}
async function vcServer(path,body){
  body=body||{};body.id_token=await vcToken();
  return await serverPost(path,body);
}
async function vcMic(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)
    throw new Error("Microphone is not available in this browser.");
  try{
    return await navigator.mediaDevices.getUserMedia(
      {audio:{echoCancellation:true,noiseSuppression:true}});
  }catch(e){
    return await navigator.mediaDevices.getUserMedia({audio:true});
  }
}
function vcStopStream(stream){
  if(stream)stream.getTracks().forEach(function(t){try{t.stop()}catch(e){}});
}
/* Awaaz ka rasta: kai STUN + test relay. Sakht mobile network
   (CGNAT) par seedha rasta nahi banta, relay ke baghair call judti
   hai magar awaaz zero rehti hai. Server apna TURN de to wahi
   chalega; na de to free test relay chalega. Launch par apna
   relay lagega. */
function vcIceServers(serverList){
  var list=[{urls:["stun:stun.l.google.com:19302",
    "stun:stun1.l.google.com:19302","stun:stun2.l.google.com:19302",
    "stun:stun.cloudflare.com:3478"]}];
  var hasTurn=false;
  (serverList||[]).forEach(function(s){
    var u=String((s&&s.urls)||"");
    if(u.indexOf("turn:")===0||u.indexOf("turns:")===0)hasTurn=true;
    if(s&&s.urls)list.push(s);
  });
  if(!hasTurn)list.push({
    urls:["turn:openrelay.metered.ca:80","turn:openrelay.metered.ca:443",
      "turns:openrelay.metered.ca:443"],
    username:"openrelayproject",credential:"openrelayproject"});
  return list;
}
/* Speaker: awaaz wala element tap ke waqt hi jagao, warna kuch
   phone baad mein play() rok dete hain aur awaaz zero rehti hai. */
function vcPrimeAudio(){
  var audio=$("vcRemoteAudio");if(!audio)return;
  audio.muted=false;audio.volume=1;
  var p=audio.play();if(p&&p.catch)p.catch(function(){});
}
function vcPlayRemote(fromTap){
  var audio=$("vcRemoteAudio");if(!audio||!audio.srcObject)return;
  audio.muted=false;audio.volume=1;
  var p=audio.play();
  if(p&&p.catch)p.catch(function(){
    if(!fromTap)toast("Tap Speaker to hear the call");
  });
}
function vcFmt(sec){
  sec=Math.max(0,Math.floor(sec));
  var m=Math.floor(sec/60),s=sec%60;
  return (m<10?"0":"")+m+":"+(s<10?"0":"")+s;
}
function vcRender(){
  if(vcPending&&!vc){
    vcShow("Incoming voice call",
      "<b>"+vcEscName(vcPending.callerName)+"</b> wants to talk inside Trust Sell. "
      +"Your phone number stays private. The call starts only if you accept "
      +"and allow your microphone.",
      '<button type="button" class="btn vc-reject" onclick="rejectVoiceCall()">Reject</button>'
      +'<button type="button" class="btn primary vc-accept" onclick="acceptVoiceCall()">Accept</button>');
    return;
  }
  if(!vc)return;
  var name=vcEscName(vc.otherName),acts="",title="",body="";
  if(vc.status==="ringing"&&vc.role==="caller"){
    title="Calling "+(vc.otherName||"");
    body=vc.calleeOnline===false
      ?"<b>"+name+"</b> appears offline — their internet may be off or the app is closed. "
        +"A notification has been sent; if they do not come online, this call will end as offline."
      :"Waiting for <b>"+name+"</b> to accept. They have been notified. "
        +"No call will start without their permission, and your number stays private.";
    acts='<button type="button" class="btn vc-reject" onclick="endVoiceCall(\'cancelled\')">Cancel call</button>';
  }else if(vc.status==="connecting"){
    title="Connecting…";
    body="Both sides allowed the call. Connecting your voice with <b>"+name+"</b>…";
    acts='<button type="button" class="btn vc-reject" onclick="endVoiceCall(\'ended\')">End call</button>';
  }else{
    title="Voice call — "+(vc.otherName||"");
    body="Connected with <b>"+name+"</b> · <b id=\"vcTimer\">"
      +vcFmt(vc.connectedAt?(Date.now()-vc.connectedAt)/1000:0)+"</b>"
      +"<br><small>Your phone number stays private.</small>";
    acts='<button type="button" class="btn" id="vcMuteBtn" onclick="toggleVoiceCallMute()">'
      +(vc.muted?"Unmute":"Mute")+'</button>'
      +'<button type="button" class="btn" onclick="vcPlayRemote(true)">Speaker</button>'
      +'<button type="button" class="btn vc-reject" onclick="endVoiceCall(\'ended\')">End call</button>';
  }
  vcShow(title,body,acts);
}
function askVoiceCall(){
  if(guardAccount("make calls"))return;
  if(!state.user||!state.chatId||!state.currentChat){toast("Open a chat first, then call");return}
  if(vc||vcPending){vcRender();return}
  var other=otherParticipant(state.currentChat);
  if(!other.uid||other.uid===state.user.uid){toast("This chat cannot be called");return}
  if(!callAllowOn(state.currentChat,other.uid)){
    toast("Calls are not allowed in this chat yet. Tap Request call first.");return}
  vcShow("Voice call",
    "Call <b>"+vcEscName(other.name)+"</b> inside Trust Sell? "
    +"<b>"+vcEscName(other.name)+"</b> will get a notification and must accept first — "
    +"the call will not start without their permission. "
    +"Your microphone permission will be asked, and your phone number stays private.",
    '<button type="button" class="btn" onclick="closeVoiceCall()">Cancel</button>'
    +'<button type="button" class="btn primary" onclick="startVoiceCall()">Call now</button>');
}
async function startVoiceCall(){
  if(vcBusy||vc||vcPending)return;
  if(!state.user||!state.chatId||!state.currentChat)return;
  var chat=state.currentChat,other=otherParticipant(chat);
  if(!callAllowOn(chat,other.uid)){
    toast("Calls are not allowed in this chat yet. Tap Request call first.");return}
  vcPrimeAudio();
  vcBusy=true;
  vcShow("Voice call","Asking for microphone permission…",
    '<button type="button" class="btn" disabled>Please wait…</button>');
  var stream=null;
  try{
    stream=await vcMic();
    vcShow("Voice call","Sending call request to <b>"+vcEscName(other.name)+"</b>…",
      '<button type="button" class="btn" disabled>Please wait…</button>');
    var out=await vcServer("/call/start",{callee_id:other.uid,chat_id:chat.id});
    if(!out||!out.ok||!out.session_id)
      throw new Error((out&&out.message)||"Call could not start. Please try again.");
    vc={sessionId:out.session_id,chatId:chat.id,otherUid:other.uid,
      otherName:other.name,role:"caller",status:"ringing",stream:stream,
      pc:null,since:0,pollTimer:null,tickTimer:null,connectedAt:0,
      offerSent:false,remoteSet:false,pendingIce:[],muted:false,
      iceServers:vcIceServers(out.turn&&out.turn.ice_servers),
      calleeOnline:out.callee_online!==false,createdMs:Date.now()};
    stream=null;
    /* Realtime incoming screen for the other person through this chat. */
    await addChatMessage({type:"voice-call",text:"Voice call request",sessionId:vc.sessionId},
      "Voice call request",
      {voiceCall:{sessionId:vc.sessionId,callerUid:state.user.uid,
        calleeUid:other.uid,callerName:state.user.name||"Trust Sell user",
        status:"ringing",createdMs:vc.createdMs}});
    vcRender();vcPoll();vcTick();
  }catch(err){
    vcStopStream(stream);
    if(vc){var sid=vc.sessionId;vcCleanup();
      vcServer("/call/end",{session_id:sid,reason:"cancelled"}).catch(function(){});}
    $("voiceCallBox").classList.remove("open");
    toast(err&&err.name==="NotAllowedError"
      ?"Microphone permission is needed to call. No request was sent."
      :((err&&err.message)||"Call could not start. Please try again."));
  }finally{vcBusy=false}
}
function checkIncomingVoiceCall(){
  if(!state.user)return;
  if(vcPending&&!vc){
    var still=myChats().filter(function(c){
      return c.id===vcPending.chatId&&c.voiceCall
        &&c.voiceCall.sessionId===vcPending.sessionId
        &&c.voiceCall.status==="ringing"})[0];
    if(!still){
      vcPending=null;$("voiceCallBox").classList.remove("open");
      toast("Voice call cancelled");
    }
    return;
  }
  if(vc||vcBusy)return;
  var now=Date.now(),found=null;
  myChats().forEach(function(chat){
    var info=chat.voiceCall;
    if(found||!info||info.status!=="ringing")return;
    if(!callAllowOn(chat,state.user.uid))return;
    if(info.calleeUid!==state.user.uid||!info.sessionId)return;
    if(now-(Number(info.createdMs)||0)>65000)return;
    found={chatId:chat.id,sessionId:info.sessionId,
      callerUid:info.callerUid,callerName:info.callerName||"Trust Sell user",
      createdMs:Number(info.createdMs)||now};
  });
  if(!found)return;
  vcPending=found;vcRender();
  var left=Math.max(1000,65000-(now-found.createdMs));
  setTimeout(function(){
    if(vcPending&&vcPending.sessionId===found.sessionId&&!vc){
      vcPending=null;$("voiceCallBox").classList.remove("open");
      toast("Missed voice call from "+found.callerName);writeCallHistory(found.chatId,"missed",0,found.sessionId);
    }
  },left);
  if(!vcSeen[found.sessionId]){
    vcSeen[found.sessionId]=1;
    try{if(navigator.vibrate)navigator.vibrate([200,100,200,100,200])}catch(e){}
    if(notifSupported()&&Notification.permission==="granted")
      showTrustNotification("Trust Sell — incoming voice call",
        found.callerName+" is calling you inside Trust Sell. Tap to accept or reject.",
        "trustsell-call-"+found.sessionId,"#/chat/"+found.chatId);
    else toast("Incoming voice call: "+found.callerName);
  }
}
async function vcSetChatStatus(status){
  var chatId=vc?vc.chatId:(vcPending?vcPending.chatId:"");
  var sessionId=vc?vc.sessionId:(vcPending?vcPending.sessionId:"");
  if(!chatId||!fbDb)return;
  try{
    var chat=myChats().filter(function(c){return c.id===chatId})[0];
    if(chat&&chat.voiceCall&&chat.voiceCall.sessionId===sessionId){
      var info=Object.assign({},chat.voiceCall,{status:status});
      await fbDb.collection("chats").doc(chatId).update({voiceCall:info});
    }
  }catch(e){}
}
async function acceptVoiceCall(){
  if(vcBusy||vc||!vcPending)return;
  var pending=vcPending;vcPrimeAudio();vcBusy=true;
  vcShow("Incoming voice call","Asking for microphone permission…",
    '<button type="button" class="btn" disabled>Please wait…</button>');
  var stream=null;
  try{
    stream=await vcMic();
    var out=await vcServer("/call/answer",{session_id:pending.sessionId});
    if(!out||!out.ok)throw new Error((out&&out.message)||"This call is no longer available.");
    vc={sessionId:pending.sessionId,chatId:pending.chatId,
      otherUid:pending.callerUid,otherName:pending.callerName,
      role:"callee",status:"connecting",stream:stream,pc:null,since:0,
      pollTimer:null,tickTimer:null,connectedAt:0,offerSent:false,
      remoteSet:false,pendingIce:[],muted:false,
      iceServers:vcIceServers(out.turn&&out.turn.ice_servers),
      createdMs:pending.createdMs};
    stream=null;vcPending=null;
    vcMakePeer();vcRender();vcPoll();vcTick();vcSetChatStatus("connected");
  }catch(err){
    vcStopStream(stream);
    if(err&&err.name==="NotAllowedError"){
      /* No microphone permission means no call: tell the caller cleanly. */
      try{await vcServer("/call/end",{session_id:pending.sessionId,reason:"rejected"})}catch(e){}
      vcPending=pending;await vcSetChatStatus("rejected");vcPending=null;
      toast("Microphone permission is needed, so the call was not accepted.");
    }else toast((err&&err.message)||"Call could not connect.");
    vcPending=null;$("voiceCallBox").classList.remove("open");
  }finally{vcBusy=false}
}
async function rejectVoiceCall(){
  if(vcBusy||!vcPending)return;
  var pending=vcPending;vcPrimeAudio();vcBusy=true;
  try{await vcServer("/call/end",{session_id:pending.sessionId,reason:"rejected"})}catch(e){}
  await vcSetChatStatus("rejected");writeCallHistory(pending.chatId,"rejected",0,pending.sessionId);
  vcPending=null;vcBusy=false;
  $("voiceCallBox").classList.remove("open");
  toast("Voice call rejected");
}
function vcMakePeer(){
  if(!vc||vc.pc)return vc?vc.pc:null;
  var pc=new RTCPeerConnection({iceServers:vc.iceServers});
  vc.pc=pc;
  vc.stream.getAudioTracks().forEach(function(t){
    t.enabled=!vc.muted;pc.addTrack(t,vc.stream)});
  pc.ontrack=function(ev){
    /* Sirf track aana awaaz judna nahi hai — timer asal connection
       par chalega, warna timing chalti hai aur awaaz zero rehti hai. */
    var audio=$("vcRemoteAudio");
    if(ev.track){ev.track.enabled=true;
      ev.track.onunmute=function(){vcPlayRemote()};}
    if(audio){
      audio.srcObject=(ev.streams&&ev.streams[0])
        ||new MediaStream([ev.track]);
      vcPlayRemote();
    }
  };
  pc.onicecandidate=function(ev){
    if(ev.candidate&&vc)
      vcServer("/call/signal",{session_id:vc.sessionId,kind:"ice",
        payload:ev.candidate.toJSON()}).catch(function(){});
  };
  function vcNetState(){
    if(!vc||vc.pc!==pc)return;
    var st=pc.connectionState,ice=pc.iceConnectionState;
    if((st==="connected"||ice==="connected"||ice==="completed")
        &&!vc.connectedAt){
      vc.connectedAt=Date.now();vc.status="connected";
      vc.stream.getAudioTracks().forEach(function(t){
        t.enabled=!vc.muted});
      vcRender();vcPlayRemote();
    }else if(st==="failed"||ice==="failed"){
      if(!vc.iceRestarted&&vc.role==="caller"){vcRestartIce()}
      else if(!vc.iceRestarted){
        vc.iceRestarted=true;
        toast("Connecting voice again… please wait");
      }else{
        toast("Voice could not connect on this network. Try again on Wi-Fi or better internet.");
        endVoiceCall("ended",true);
      }
    }
  }
  pc.onconnectionstatechange=vcNetState;
  pc.oniceconnectionstatechange=vcNetState;
  return pc;
}
async function vcRestartIce(){
  if(!vc||vc.role!=="caller"||!vc.pc)return;
  vc.iceRestarted=true;vc.connectedAt=0;vc.status="connecting";vcRender();
  toast("Connecting voice again… please wait");
  try{
    var offer=await vc.pc.createOffer({iceRestart:true});
    await vc.pc.setLocalDescription(offer);
    await vcServer("/call/signal",{session_id:vc.sessionId,kind:"offer",
      payload:{type:offer.type,sdp:offer.sdp}});
  }catch(e){}
}
/* Judne ke baad bhi awaaz na aaye to ek dafa rasta dobara banao. */
function vcCheckAudio(){
  if(!vc||!vc.pc||!vc.connectedAt||vc.audioChecked)return;
  if(Date.now()-vc.connectedAt<7000)return;
  vc.audioChecked=true;
  var mine=vc;
  vc.pc.getStats().then(function(stats){
    if(vc!==mine)return;
    var bytes=0;
    stats.forEach(function(r){
      if(r.type==="inbound-rtp"&&(r.kind==="audio"||r.mediaType==="audio"))
        bytes+=Number(r.bytesReceived)||0;
    });
    if(bytes>0){vcPlayRemote();return}
    if(mine.role==="caller"&&!mine.iceRestarted)vcRestartIce();
    else toast("Voice is weak on this network. Tap Speaker, or try Wi-Fi.");
  }).catch(function(){});
}
async function vcSendOffer(){
  if(!vc||vc.offerSent)return;
  vc.offerSent=true;vc.status="connecting";vcRender();
  var pc=vcMakePeer();
  var offer=await pc.createOffer();
  await pc.setLocalDescription(offer);
  await vcServer("/call/signal",{session_id:vc.sessionId,kind:"offer",
    payload:{type:offer.type,sdp:offer.sdp}});
}
async function vcHandleSignal(sig){
  if(!vc||!sig)return;
  var pc=vcMakePeer();
  if(sig.kind==="offer"&&vc.role==="callee"){
    await pc.setRemoteDescription(new RTCSessionDescription(sig.payload));
    vc.remoteSet=true;await vcFlushIce();
    var answer=await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await vcServer("/call/signal",{session_id:vc.sessionId,kind:"answer",
      payload:{type:answer.type,sdp:answer.sdp}});
  }else if(sig.kind==="answer"&&vc.role==="caller"){
    await pc.setRemoteDescription(new RTCSessionDescription(sig.payload));
    vc.remoteSet=true;await vcFlushIce();
  }else if(sig.kind==="ice"&&sig.payload){
    if(vc.remoteSet)await pc.addIceCandidate(new RTCIceCandidate(sig.payload));
    else vc.pendingIce.push(sig.payload);
  }
}
async function vcFlushIce(){
  if(!vc||!vc.pc)return;
  var list=vc.pendingIce.splice(0);
  for(var i=0;i<list.length;i++){
    try{await vc.pc.addIceCandidate(new RTCIceCandidate(list[i]))}catch(e){}
  }
}
function vcTick(){
  if(!vc||vc.tickTimer)return;
  vc.tickTimer=setInterval(function(){
    if(!vc)return;
    var el=$("vcTimer");
    if(el&&vc.connectedAt)el.textContent=vcFmt((Date.now()-vc.connectedAt)/1000);
    vcCheckAudio();
    if(vc.status==="ringing"&&Date.now()-vc.createdMs>62000)
      endVoiceCall("cancelled",true,true);
  },1000);
}
async function vcPoll(){
  if(!vc)return;
  var mine=vc;
  try{
    var out=await vcServer("/call/poll",{session_id:mine.sessionId,since:mine.since});
    if(vc!==mine)return;
    if(out&&out.ok){
      mine.since=Number(out.next_index)||mine.since;
      var signals=out.signals||[];
      for(var i=0;i<signals.length;i++)await vcHandleSignal(signals[i]);
      if(out.status==="connected"&&mine.role==="caller"&&!mine.offerSent)
        await vcSendOffer();
      else if(["rejected","cancelled","missed","ended"].indexOf(out.status)>=0){
        var msg=out.status==="rejected"?"Voice call rejected"
          :out.status==="missed"?(mine.calleeOnline===false
            ?"Offline — internet off or app closed":"No answer — call ended")
          :"Voice call ended";
        var hDur=mine.connectedAt?Math.round((Date.now()-mine.connectedAt)/1000):0;
        var hStatus=out.status==="rejected"?"rejected"
          :out.status==="missed"?(mine.calleeOnline===false?"offline":"no-answer")
          :out.status==="cancelled"&&!hDur?"cancelled":"ended";
        writeCallHistory(mine.chatId,hStatus,hDur,mine.sessionId);
        vcCleanup();$("voiceCallBox").classList.remove("open");toast(msg);return;
      }
    }
  }catch(e){}
  if(vc===mine)mine.pollTimer=setTimeout(vcPoll,900);
}
function vcCleanup(){
  if(!vc)return;
  if(vc.pollTimer)clearTimeout(vc.pollTimer);
  if(vc.tickTimer)clearInterval(vc.tickTimer);
  if(vc.pc){try{vc.pc.close()}catch(e){}}
  vcStopStream(vc.stream);
  var audio=$("vcRemoteAudio");if(audio)audio.srcObject=null;
  vc=null;
}
async function endVoiceCall(reason,silent,timedOut){
  if(!vc){$("voiceCallBox").classList.remove("open");return}
  var sid=vc.sessionId,histChat=vc.chatId,
      histDur=vc.connectedAt?Math.round((Date.now()-vc.connectedAt)/1000):0,
      histStatus=histDur?"ended"
        :timedOut?(vc.calleeOnline===false?"offline":"no-answer")
        :reason==="cancelled"?"cancelled":"ended";
  writeCallHistory(histChat,histStatus,histDur,sid);
  try{await vcServer("/call/end",{session_id:sid,reason:reason||"ended"})}catch(e){}
  await vcSetChatStatus(reason==="cancelled"?"cancelled":"ended");
  vcCleanup();$("voiceCallBox").classList.remove("open");
  if(!silent)toast(reason==="cancelled"?"Call cancelled":"Voice call ended");
  else if(timedOut)toast(histStatus==="offline"?"Offline — internet off or app closed":"No answer — call ended");
}
function toggleVoiceCallMute(){
  if(!vc||!vc.stream)return;
  vc.muted=!vc.muted;
  vc.stream.getAudioTracks().forEach(function(t){t.enabled=!vc.muted});
  vcRender();
}


function fmtCallDur(sec){
  sec=Math.max(0,Math.round(Number(sec)||0));
  if(sec<60)return sec+" sec";
  return Math.floor(sec/60)+" min "+(sec%60)+" sec";
}
function writeCallHistory(chatId,status,durationSec,sessionId){
  /* History row only: no unread bump, no push, number never stored.
     Session id se ek call ka ek hi card banta hai. */
  try{
    if(!fbDb||!state.user||!chatId)return;
    fbDb.collection("chats").doc(chatId).collection("messages").add({
      type:"call-history",callStatus:status,durationSec:durationSec||0,
      sessionId:sessionId||"",
      text:"Voice call",senderUid:state.user.uid,senderName:state.user.name,
      clientTs:Date.now(),
      createdAt:firebase.firestore.FieldValue.serverTimestamp()
    }).catch(function(){});
  }catch(e){}
}
function chatComposerSync(){
  var input=$("chatInput"),mic=$("chatMicBtn"),send=$("chatSendBtn");
  if(!input||!mic||!send)return;
  var has=!!input.value.trim();
  mic.classList.toggle("hidden",has);
  send.classList.toggle("hidden",!has);
}
function closeChatPanels(){
  ["chatAttachMenu","chatEmojiPanel"].forEach(function(id){
    var el=$(id);if(el)el.classList.add("hidden")});
}
document.addEventListener("click",function(e){
  if(!e.target.closest||!e.target.closest(".chat-menu-wrap"))closeChatMenu();
  if(e.target.closest&&!e.target.closest("#chatAttachMenu,#chatEmojiPanel,#chatAttachBtn,#chatEmojiBtn"))
    closeChatPanels();
});
function toggleAttachMenu(){
  if(guardAccount("send messages"))return;
  var menu=$("chatAttachMenu"),emo=$("chatEmojiPanel");if(!menu)return;
  if(emo)emo.classList.add("hidden");
  closeChatMenu();
  var opening=menu.classList.contains("hidden");
  menu.classList.toggle("hidden",!opening);
  if(opening&&$("chatInput"))$("chatInput").blur();
}
function chatAttachAction(kind){
  closeChatPanels();
  if(kind==="location"){shareChatLocation($("chatAttachBtn"));return}
  if(kind==="contact"){askShareMyNumber();return}
  pickChatFile(kind);
}
var EMOJI_CATS=[
 ["😀","😀 😁 😂 🤣 😊 😍 😘 😎 🤩 🥳 😇 🙂 🙃 😉 😌 😴 🤤 😋 😜 🤪 😝 🤑 🤗 🤔 🤨 😐 😑 🙄 😏 😣 😥 😮 🤐 😯 😪 😫 🥱 😴 😌 😛 😜 😝 🤤 😒 😓 😔 😕 🙃 🫠 😲 ☹️ 🙁 😖 😞 😟 😤 😢 😭 😦 😧 😨 😩 🤯 😬 😰 😱 🥵 🥶 😳 🤪 😵 🥴 😠 😡 🤬 😷 🤒 🤕 🤢 🤮 🤧 🥸 😎 🤓 🧐 😕 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 🥹 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 ☠️ 💩 🤡 👹 👺 👻 👽 👾 🤖 😺 😸 😹 😻 😼 😽 🙀 😿 😾"],
 ["👍","👍 👎 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 🫵 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🦿 🦵 🦶 👂 🦻 👃 🧠 🫀 🫁 🦷 🦴 👀 👁️ 👅 👄 🫦 👶 🧒 👦 👧 🧑 👱 👨 🧔 👩 🧓 👴 👵 🙍 🙎 🙅 🙆 💁 🙋 🧏 🙇 🤦 🤷 👮 🕵️ 💂 🥷 👷 🫅 🤴 👸 👳 👲 🧕 🤵 👰 🤰 🤱 👼 🎅 🤶 🦸 🦹 🧙 🧚 🧛 🧜 🧝 🧞 🧟"],
 ["❤️","❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉️ ☸️ ✡️ 🔯 🕎 ☯️ ☦️ 🛐 ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ 🉑 ☢️ ☣️ 📴 📳 🈶 🈚 🈸 🈺 🈷️ ✴️ 🆚 💮 🉐 ㊙️ ㊗️ 🈴 🈵 🈹 🈲 🅰️ 🅱️ 🆎 🆑 🅾️ 🆘 ❌ ⭕ 🛑 ⛔ 📛 🚫 💯 💢 ♨️ 🚷 🚯 🚳 🚱 🔞 📵 🚭 ❗ ❕ ❓ ❔ ‼️ ⁉️ 🔅 🔆 〽️ ⚠️ 🚸 🔱 ⚜️ 🔰 ♻️ ✅ 🈯 💹 ❇️ ✳️ ❎ 🌐 💠 Ⓜ️ 🌀 💤 🏧 🚾 ♿ 🅿️ 🈳 🈂️ 🛂 🛃 🛄 🛅 🚹 🚺 🚼 ⚧️ 🚻 🚮 🎦 📶 🈁 🔣 ℹ️ 🔤 🔡 🔠 🆖 🆗 🆙 🆒 🆕 🆓"],
 ["🐶","🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐽 🐸 🐵 🙈 🙉 🙊 🐒 🐔 🐧 🐦 🐤 🐣 🐥 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪱 🐛 🦋 🐌 🐞 🐜 🪰 🪲 🪳 🦟 🦗 🕷️ 🕸️ 🦂 🐢 🐍 🦎 🦖 🦕 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🦧 🦣 🐘 🦛 🦏 🐪 🐫 🦒 🦘 🦬 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🦮 🐕‍🦺 🐈 🐈‍⬛ 🪶 🐓 🦃 🦤 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦦 🦥 🐁 🐀 🐿️ 🦔 🌵 🎄 🌲 🌳 🌴 🪵 🌱 🌿 ☘️ 🍀 🎍 🪴 🎋 🍃 🍂 🍁 🍄 🌾 💐 🌷 🌹 🥀 🌺 🌸 🌼 🌻"],
 ["🍎","🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🫑 🌽 🥕 🫒 🧄 🧅 🥔 🍠 🥐 🥯 🍞 🥖 🥨 🧀 🥚 🍳 🧈 🥞 🧇 🥓 🥩 🍗 🍖 🦴 🌭 🍔 🍟 🍕 🫓 🥪 🥙 🧆 🌮 🌯 🫔 🥗 🥘 🫕 🥫 🍝 🍜 🍲 🍛 🍣 🍱 🥟 🦪 🍤 🍙 🍚 🍘 🍥 🥠 🥮 🍢 🍡 🍧 🍨 🍦 🥧 🧁 🍰 🎂 🍮 🍭 🍬 🍫 🍿 🍩 🍪 🌰 🥜 🍯 🥛 🍼 ☕ 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾 🧊 🥄 🍴 🍽️ 🥣 🥡 🥢 🧂"],
 ["⚽","⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🪂 🏋️ 🤼 🤸 ⛹️ 🤺 🤾 🏌️ 🏇 🧘 🏄 🏊 🤽 🚣 🧗 🚵 🚴 🏆 🥇 🥈 🥉 🏅 🎖️ 🏵️ 🎗️ 🎫 🎟️ 🎭 🎨 🎪 🤹 🎤 🎧 🎼 🎹 🥁 🪘 🎷 🎺 🪗 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩 🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🏍️ 🛵 🚲 🛴 🛹 🚏 🛣️ 🛤️ ⛽ 🚨 🚥 🚦 🛑 🚧 ⚓ ⛵ 🛶 🚤 🛳️ ⛴️ 🛥️ 🚢 ✈️ 🛩️ 🛫 🛬 🪂 💺 🚁 🚟 🚠 🚡 🛰️ 🚀 🛸 🛎️ 🧳 ⌛ ⏳ ⌚ ⏰ ⏱️ ⏲️ 🕰️ 🕛 🕧 🕐 🕜 🕑 🕝 🕒 🕞 🕓 🕟 🕔 🕠 🕕 🕡 🕖 🕢 🕗 🕣 🕘 🕤 🕙 🕥 🕚 🕦 🌑 🌒 🌓 🌔 🌕 🌖 🌗 🌘 🌙 🌚 🌛 🌜 🌡️ ☀️ 🌝 🌞 🪐 ⭐ 🌟 🌠 🌌 ☁️ ⛅ ⛈️ 🌤️ 🌥️ 🌦️ 🌧️ 🌨️ 🌩️ 🌪️ 🌫️ 🌬️ 🌀 🌈 🌂 ☂️ ☔ ⛱️ ⚡ ❄️ ☃️ ⛄ ☄️ 🔥 💧 🌊"],
 ["💡","⌚ 📱 📲 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🖲️ 🕹️ 🗜️ 💽 💾 💿 📀 📼 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📟 📠 📺 📻 🎙️ 🎚️ 🎛️ 🧭 ⏱️ ⏲️ ⏰ 🕰️ ⌛ ⏳ 📡 🔋 🪫 🔌 💡 🔦 🕯️ 🪔 🧯 🛢️ 💸 💵 💴 💶 💷 🪙 💰 💳 💎 ⚖️ 🪜 🧰 🔧 🔨 ⚒️ 🛠️ ⛏️ 🪚 🔩 ⚙️ 🪤 🧱 ⛓️ 🧲 🔫 💣 🧨 🪓 🔪 🗡️ ⚔️ 🛡️ 🚬 ⚰️ 🪦 ⚱️ 🏺 🔮 📿 🧿 💈 ⚗️ 🔭 🔬 🕳️ 🩹 🩺 💊 💉 🩸 🧬 🦠 🧫 🧪 🌡️ 🧹 🪠 🧺 🧻 🚽 🚰 🚿 🛁 🛀 🧼 🪥 🪒 🧽 🪣 🧴 🛎️ 🔑 🗝️ 🚪 🪑 🛋️ 🛏️ 🛌 🧸 🪆 🖼️ 🪞 🪟 🛍️ 🛒 🎁 🎈 🎏 🎀 🪄 🪅 🎊 🎉 🎎 🏮 🎐 🧧 ✉️ 📩 📨 📧 💌 📥 📤 📦 🏷️ 📪 📫 📬 📭 📮 📯 📜 📃 📄 📑 🧾 📊 📈 📉 🗒️ 🗓️ 📆 📅 🗑️ 📇 🗃️ 🗳️ 🗄️ 📋 📁 📂 🗂️ 🗞️ 📰 📓 📔 📒 📕 📗 📘 📙 📚 📖 🔖 🧷 🔗 📎 🖇️ 📐 📏 🧮 📌 📍 ✂️ 🖊️ 🖋️ ✒️ 🖌️ 🖍️ 📝 ✏️ 🔍 🔎 🔏 🔐 🔒 🔓"]
];
var emojiCat=0;
function renderEmojiPanel(){
  var panel=$("chatEmojiPanel");if(!panel)return;
  var tabs=EMOJI_CATS.map(function(c,i){
    return '<button type="button" class="emoji-tab'+(i===emojiCat?" on":"")+'" onclick="emojiCat='+i+';renderEmojiPanel()" aria-label="Emoji category">'+c[0]+'</button>'}).join("");
  var items=EMOJI_CATS[emojiCat][1].split(" ").filter(Boolean).map(function(e){
    return '<button type="button" class="emoji-item" onclick="insertEmoji(this.textContent)">'+e+'</button>'}).join("");
  panel.innerHTML='<div class="emoji-tabs">'+tabs+'</div><div class="emoji-grid">'+items+'</div>';
}
function toggleEmojiPanel(){
  if(guardAccount("send messages"))return;
  var panel=$("chatEmojiPanel"),menu=$("chatAttachMenu");if(!panel)return;
  if(menu)menu.classList.add("hidden");
  closeChatMenu();
  if(panel.classList.contains("hidden")){renderEmojiPanel();panel.classList.remove("hidden");
    if($("chatInput"))$("chatInput").blur();}
  else panel.classList.add("hidden");
}
function insertEmoji(e){
  var input=$("chatInput");if(!input)return;
  var start=input.selectionStart==null?input.value.length:input.selectionStart;
  var end=input.selectionEnd==null?start:input.selectionEnd;
  input.value=input.value.slice(0,start)+e+input.value.slice(end);
  var pos=start+e.length;
  try{input.setSelectionRange(pos,pos)}catch(err){}
  chatComposerSync();
}

var DELIVERY_DISCLAIMER="Delivery and payment are between the buyer, seller and rider/courier only. Trust Sell only connects you \u2014 it does not take, hold or guarantee any payment and is not responsible for delivery.";
var deliveryCtx=null,locSharing=false;
function nearestCityName(lat,lng){
  var best="",bestD=1e18;
  Object.keys(CITIES).forEach(function(c){
    var d=distKm(lat,lng,CITIES[c][0],CITIES[c][1]);
    if(d<bestD){bestD=d;best=c}});
  return best;
}
function bestPosition(onDone,onError,maxWaitMs){
  var settled=false,best=null,lastErr=null,watchId=null,timer=null;
  function finish(pos,err){
    if(settled)return;settled=true;
    if(timer)clearTimeout(timer);
    if(watchId!==null&&navigator.geolocation.clearWatch)
      try{navigator.geolocation.clearWatch(watchId)}catch(e){}
    if(pos)onDone(pos);else onError(err||{code:3});
  }
  function onPos(pos){
    var acc=Number(pos&&pos.coords&&pos.coords.accuracy);
    if(!isFinite(acc)||acc<0)acc=Infinity;
    if(!best||acc<best._acc){best=pos;best._acc=acc}
    if(acc<=30)finish(best,null);
  }
  function onErr(err){
    lastErr=err;
    if(err&&err.code===1&&!best)finish(null,err);
  }
  var opts={enableHighAccuracy:true,maximumAge:0,timeout:15000};
  if(navigator.geolocation.watchPosition){
    watchId=navigator.geolocation.watchPosition(onPos,onErr,opts);
    timer=setTimeout(function(){finish(best,lastErr)},maxWaitMs||9000);
  }else{
    navigator.geolocation.getCurrentPosition(function(pos){onPos(pos);finish(best,null)},function(err){finish(best,err)},opts);
    timer=setTimeout(function(){finish(best,lastErr)},maxWaitMs||9000);
  }
}
async function shareChatLocation(btn){
  if(locSharing)return;
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId||!state.currentChat){toast("Open a chat first, then share your location");return}
  if(!navigator.geolocation){toast("Location is not available on this device/browser");return}
  locSharing=true;
  if(btn)btn.disabled=true;
  toast("Getting your exact location\u2026");
  var waitToast=setTimeout(function(){toast("Still finding your exact location \u2014 keep GPS on\u2026")},4000);
  bestPosition(async function(pos){
    clearTimeout(waitToast);
    var lat=pos.coords.latitude,lng=pos.coords.longitude;
    var acc=Math.round(Number(pos.coords.accuracy)||0);
    var city=nearestCityName(lat,lng);
    var label="Shared location"+(city?" near "+city:"");
    try{
      await addChatMessage({type:"location",lat:lat,lng:lng,label:label,
        accuracy:acc,
        text:"Location shared: "+label},"\uD83D\uDCCD Location shared");
      if(acc>200)
        toast("Location shared, but it may be approximate (about "+acc+" m). For the exact spot, turn GPS on and share again outdoors");
      else
        toast("Location shared in this chat \u2713");
    }catch(err){
      var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
    }finally{locSharing=false;if(btn)btn.disabled=false}
  },function(err){
    clearTimeout(waitToast);
    locSharing=false;if(btn)btn.disabled=false;
    if(err&&err.code===1)toast("Location permission denied \u2014 allow Location for this website in your browser settings, then tap the pin again");
    else if(err&&err.code===3)toast("Location timed out \u2014 turn on phone GPS/location and try again");
    else toast("Your location could not be found \u2014 turn on phone GPS/location and try again");
  },9000);
}
function copyDeliveryText(text,okMsg){
  function done(){toast(okMsg||"Copied \u2713")}
  function fallback(){
    try{
      var ta=document.createElement("textarea");ta.value=text;
      ta.style.position="fixed";ta.style.opacity="0";
      document.body.appendChild(ta);ta.select();
      document.execCommand("copy");document.body.removeChild(ta);done();
    }catch(e){toast("Copy did not work — long-press the text to copy it")}
  }
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  else fallback();
}
function latestChatLocation(fromUid){
  var msgs=state.currentMessages||[];
  for(var i=msgs.length-1;i>=0;i--){
    var m=msgs[i];
    if(m.type==="location"&&isFinite(Number(m.lat))&&isFinite(Number(m.lng))
       &&(!fromUid||m.senderUid===fromUid))return m;
  }
  return null;
}
function locText(label,lat,lng){
  var t=label||"";
  if(hasCoords(lat,lng))
    t+=(t?" ":"")+"("+Number(lat).toFixed(5)+", "+Number(lng).toFixed(5)+")";
  return t;
}
function locCopyText(label,lat,lng){
  return hasCoords(lat,lng)?mapsLink(lat,lng):(label||"");
}
var deliveryHistPushed=false;
function openDeliveryChooser(source,adId){
  var ad=null,chat=null;
  if(source==="chat"){
    chat=state.currentChat;
    ad=state.chatAd||ADS.filter(function(x){return String(x.id)===String(chat&&chat.adId)})[0]||null;
  }else{
    ad=ADS.filter(function(x){return String(x.id)===String(adId)})[0]||null;
  }
  if(!ad&&!chat){toast("Ad not found — refresh and try again");return}
  var dealOpts=(ad&&ad.dealOptions)||(chat&&chat.dealOptions);
  if(normalizeDealOptions(dealOpts).indexOf("delivery")<0){
    toast("This seller has not offered delivery on this ad");return}
  var sellerName=ad?ad.seller:((chat&&chat.participantNames&&chat.participantNames[chat.sellerUid])||"Seller");
  var buyerName=chat?((chat.participantNames&&chat.participantNames[chat.buyerUid])||"Buyer"):"Buyer";
  var pickupLabel=ad?locLabel(ad):"Seller area";
  var pickupLat=null,pickupLng=null,pickupDisplayLabel=pickupLabel;
  var adExact=ad?exactLatLng(ad):null;
  if(adExact){pickupLat=adExact.lat;pickupLng=adExact.lng}
  else if(ad)pickupDisplayLabel=approxAreaText(ad);
  var guestView=!state.user;
  if(guestView){pickupLat=null;pickupLng=null;pickupDisplayLabel=ad?approxAreaText(ad):pickupLabel}
  var sellerLoc=chat?latestChatLocation(chat.sellerUid):null;
  if(sellerLoc&&hasCoords(sellerLoc.lat,sellerLoc.lng)){
    pickupDisplayLabel=sellerLoc.label||pickupLabel;
    pickupLat=sellerLoc.lat;pickupLng=sellerLoc.lng;
  }
  var pickup=locText(pickupDisplayLabel,pickupLat,pickupLng);
  var pickupCopy=(!guestView&&pickupLat!==null)?locCopyText(pickupLabel,pickupLat,pickupLng):(ad?approxAreaText(ad):pickupLabel);
  var buyerLoc=chat?latestChatLocation(chat.buyerUid):null;
  var drop=buyerLoc?locText(buyerLoc.label||"Buyer location",buyerLoc.lat,buyerLoc.lng):"";
  var dropCopy=buyerLoc?locCopyText(buyerLoc.label||"Buyer location",buyerLoc.lat,buyerLoc.lng):"";
  deliveryCtx={adId:ad?String(ad.id):"",chatId:chat?chat.id:"",
    adTitle:ad?ad.title:(chat?chat.adTitle:""),adPrice:ad?ad.price:(chat?chat.adPrice:0),
    sellerName:sellerName,buyerName:buyerName,pickup:pickup,drop:drop,
    pickupCopy:pickupCopy,dropCopy:dropCopy,
    pickupLabel:pickupLabel,hasDrop:!!buyerLoc};
  var courierDetails="Item: "+deliveryCtx.adTitle+" ("+rs(deliveryCtx.adPrice||0)+")"
    +"\nFrom (seller): "+sellerName+", "+pickupCopy
    +"\nTo (buyer): "+buyerName+(dropCopy?", "+dropCopy:", (buyer to share location/address in chat)")
    +"\nCash on delivery: "+rs(deliveryCtx.adPrice||0)+" + delivery charges (agree in chat)";
  deliveryCtx.courierDetails=courierDetails;
  $("deliveryBody").innerHTML=
    '<p class="delivery-sub">'+esc(deliveryCtx.adTitle)+' · '+rs(deliveryCtx.adPrice||0)+'</p>'
    +'<div class="delivery-locs">'
    +'<div class="delivery-loc"><span>Pickup — seller</span><b> '+esc(pickup)+'</b>'
    +'<button type="button" onclick="copyDeliveryText(deliveryCtx.pickupCopy,\'Pickup location link copied \u2713\')">Copy</button></div>'
    +'<div class="delivery-loc"><span>Drop — buyer</span><b> '
    +(drop?esc(drop):"Not shared yet — buyer: tap the pin button in chat to share your location")
    +'</b>'+(drop?'<button type="button" onclick="copyDeliveryText(deliveryCtx.dropCopy,\'Drop location link copied \u2713\')">Copy</button>':"")
    +'</div></div>'
    +'<div class="delivery-opt"><b>Same city \u2014 rider</b>'
    +'<p>Arrange any rider you choose yourself. Copy the pickup and drop details below and give them to the rider. Cash on delivery is paid to the rider for the seller.</p>'
    +'<button type="button" class="btn primary delivery-open" onclick="copyDeliveryText(deliveryCtx.courierDetails,\'Delivery details copied \u2014 give them to your rider \u2713\')">Copy delivery details</button></div>'
    +'<div class="delivery-opt"><b>Another city \u2014 courier</b>'
    +'<p>Arrange any courier you choose yourself. Copy the booking details below and give them to the courier. The courier collects the parcel, buyer pays cash on delivery, courier pays the seller. Trust Sell does not book it for you.</p>'
    +'<button type="button" class="btn primary delivery-open" onclick="copyDeliveryText(deliveryCtx.courierDetails,\'Booking details copied \u2014 give them to your courier \u2713\')">Copy booking details</button></div>'
    +'<p class="delivery-disclaimer">'+esc(DELIVERY_DISCLAIMER)+'</p>';
  var _dc=$("deliveryChooser");
  if(_dc&&!_dc.classList.contains("open")){
    _dc.classList.add("open");
    try{history.pushState({tsDelivery:1},"",location.hash||"#/");deliveryHistPushed=true}catch(e){}
  }
}
window.addEventListener("popstate",function(){
  var m=$("deliveryChooser");
  if(m&&m.classList.contains("open")){deliveryHistPushed=false;m.classList.remove("open")}
});
function closeDeliveryChooser(fromRoute){
  var m=$("deliveryChooser");if(!m||!m.classList.contains("open"))return;
  m.classList.remove("open");
  if(deliveryHistPushed&&!fromRoute){deliveryHistPushed=false;try{history.back()}catch(e){}}
  else deliveryHistPushed=false;
}

