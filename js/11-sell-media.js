/* Sell flow and media handling. */
"use strict";
/* Shops */
function openSell(){navigate("#/sell")}
function showSellScreen(){
  if(pendingSignup()||accountIncomplete(state.user)){
    state.pendingAction={type:"sell"};
    renderLogin();showScreen("ovLogin");setActiveNav("sell");return;
  }
  if(!state.user&&!state.authResolved){showAuthLoading("Post your ad","sell");return}
  if(!state.user){
    if($("sellEmailNotice"))$("sellEmailNotice").innerHTML="";
    state.pendingAction={type:"sell"};
    replaceHash("#/signup/personal");state.loginType="personal";state.authMode="create";
    renderLogin();showScreen("ovLogin");setActiveNav("sell");return;
  }
  if(state.user.profileMissing){state.pendingAction={type:"sell"};renderCompleteProfile();return}
  var block=myAccountBlock();
  showFormError("sellError",block?accountBlockText(block,"post ads"):"");
  var pub=$("publishBtn");
  if(pub){pub.disabled=!!block||!canPostAds();
    pub.textContent=block?"Ad posting is "+block.status
      :(!canPostAds()?(state.user&&!state.user.email
        ?"Add email to publish":"Verify email to publish")
        :"Publish ad")}
  renderSellPinBox();renderSellEmailNotice();renderSellSpecs();
  showScreen("ovSell");setActiveNav("sell");
}
var MAX_AD_PHOTOS=10;
/* Pictures */
function adFrameCropRect(iw,ih){
  var ratio=(typeof AD_PHOTO_RATIO!=="undefined"&&AD_PHOTO_RATIO)||4/3;
  if(iw/ih>ratio){var sw=Math.round(ih*ratio);return{x:Math.round((iw-sw)/2),y:0,w:sw,h:ih}}
  var sh=Math.round(iw/ratio);return{x:0,y:Math.round((ih-sh)/2),w:iw,h:sh};
}
async function cropAdPhotoFile(file){
  var bmp=await loadImageBitmap(file);
  try{
    var iw=bmp.width||bmp.naturalWidth,ih=bmp.height||bmp.naturalHeight;
    if(!iw||!ih)throw new Error("Picture could not be read");
    var r=adFrameCropRect(iw,ih);
    var scale=Math.min(1,1600/r.w);
    var canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(r.w*scale));
    canvas.height=Math.max(1,Math.round(r.h*scale));
    var ctx=canvas.getContext("2d");
    ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
    ctx.drawImage(bmp,r.x,r.y,r.w,r.h,0,0,canvas.width,canvas.height);
    var blob=await new Promise(function(resolve){canvas.toBlob(resolve,"image/jpeg",0.92)});
    if(!blob)throw new Error("Picture could not be fitted to the ad frame");
    return blob;
  }finally{if(bmp&&bmp.close)bmp.close()}
}
function renderSellPhotos(){
  var list=state.photoFiles||[];
  state.photoFile=list.length?list[0].file:null;
  state.photoURL=list.length?list[0].url:"";
  state.photoSource=list.length?list[0].source:"";
  $("photoLiveBox").classList.toggle("selected",list.some(function(x){return x.source==="live"}));
  $("photoUploadBox").classList.toggle("selected",list.some(function(x){return x.source==="upload"}));
  var pv=$("photoPreview");
  if(!list.length){pv.classList.add("hidden");pv.innerHTML="";return}
  pv.classList.remove("hidden");
  pv.innerHTML='<div class="sell-photos-head"><b>'+list.length+'/'+MAX_AD_PHOTOS+' pictures</b>'
    +'<small>'+(list.length<MAX_AD_PHOTOS?"Add more from Live or Gallery. First picture is the cover.":"Maximum 10 pictures added.")
    +' Pictures are compressed to fit free storage.</small></div>'
    +'<div class="sell-photos">'
    +list.map(function(x,i){
      return '<div class="sell-photo"><img src="'+esc(x.url)+'" alt="Picture '+(i+1)+'">'
        +(i===0?'<span class="sell-photo-cover">Cover</span>':"")
        +'<span class="sell-photo-src'+(x.source==="live"?" live":"")+'">'+(x.source==="live"?"\u25cf Live":"Uploaded")+'</span>'
        +'<button type="button" class="sell-photo-x" aria-label="Remove picture '+(i+1)+'" onclick="removeSellPhoto('+i+')">\u00d7</button></div>';
    }).join("")
    +'</div>';
}
function removeSellPhoto(i){
  var list=state.photoFiles||[];
  if(list[i]&&list[i].url.indexOf("blob:")===0)URL.revokeObjectURL(list[i].url);
  list.splice(i,1);renderSellPhotos();
}
async function previewFile(input,kind,source){
  var files=input.files?Array.prototype.slice.call(input.files):[];
  if(!files.length)return;
  if(kind==="video"){
    var vf=files[0];
    if(vf.type&&vf.type.indexOf("video/")!==0){toast("Please select a video only");input.value="";return}
    handleVideoSelection(vf,source);input.value="";return;
  }
  if(kind!=="photo")return;
  if(source==="live"&&!isMobileCamera()){
    source="upload";
    toast("Gallery picture added without LIVE tag — on computer, use Live picture to open the camera");
  }
  state.photoFiles=state.photoFiles||[];
  var room=MAX_AD_PHOTOS-state.photoFiles.length;
  if(room<=0){toast("Maximum 10 pictures — remove one to add another");input.value="";return}
  var added=0,skipped=0;
  var chosen=files.slice(0,room);
  if(chosen.length)toast("Fitting picture"+(chosen.length>1?"s":"")+" to the ad frame\u2026");
  for(var fi=0;fi<chosen.length;fi++){
    var f=chosen[fi];
    if(f.type&&f.type.indexOf("image/")!==0){skipped++;continue}
    if(f.size>10*1024*1024){skipped++;continue}
    try{
      var fitted=await cropAdPhotoFile(f);
      state.photoFiles.push({file:fitted,url:URL.createObjectURL(fitted),source:(source==="live"?"live":"upload")});
      added++;
    }catch(cropErr){skipped++}
  }
  if(files.length>room)skipped+=files.length-room;
  renderSellPhotos();
  if(added)toast(added+(added===1?" picture":" pictures")+" added — "+state.photoFiles.length+"/10");
  if(skipped)toast(skipped+" picture(s) skipped — maximum 10, each under 10 MB");
  input.value="";
}

/* Shops */
var recStream=null,recRecorder=null,recChunks=[],recTimerInt=null,recStartAt=0,recRaf=null,recDiscard=false;

/* Video */
function mediaMimeOf(src){
  var m=/^data:([^;,]+)/.exec(src||"");return m?m[1].toLowerCase():"";
}
function mediaPlayable(src){
  var mime=mediaMimeOf(src);
  if(!mime)return true;
  if(!/webm|ogg/.test(mime))return true;
  try{
    var el=document.createElement(mime.indexOf("audio")===0?"audio":"video");
    return !!(el.canPlayType&&el.canPlayType(mime));
  }catch(e){return true}
}
function mediaFallbackHTML(kind){
  return '<div class="media-fallback" role="note">'
    +(kind==="voice"
      ?"This voice message was recorded in an older format that this phone cannot play. Please ask the sender to send a new voice message."
      :"This video was recorded in an older format that this phone cannot play. Please ask the seller to send a new live video proof.")
    +'</div>';
}
function mediaPlayError(el){
  if(!el||el.dataset.mediaErr)return;
  el.dataset.mediaErr="1";
  var d=document.createElement("div");
  d.className="media-fallback";d.setAttribute("role","note");
  d.textContent="This video could not be played on this phone. Please ask the seller to send a new live video proof.";
  if(el.parentNode)el.parentNode.insertBefore(d,el);
  el.style.display="none";
}
function videoMimeCandidates(){
  if(typeof MediaRecorder==="undefined")return [];
  var types=["video/mp4","video/mp4;codecs=avc1.42E01E,mp4a.40.2",
             "video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];
  return types.filter(function(t){try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}});
}
function pickVideoMime(){var c=videoMimeCandidates();return c.length?c[0]:""}
function tryStartRecorder(stream,candidates,options,onData,onStop){
  var list=(candidates||[]).concat([null]);
  for(var i=0;i<list.length;i++){
    var rec=null;
    try{
      var opts={};for(var k in options)opts[k]=options[k];
      if(list[i])opts.mimeType=list[i];
      rec=new MediaRecorder(stream,opts);
      rec.ondataavailable=onData;
      (function(r,cand){r.onstop=function(){onStop(r.mimeType||cand||"")}})(rec,list[i]);
      rec.start(250);
      return rec;
    }catch(e){
      try{if(rec&&rec.state!=="inactive")rec.stop()}catch(ignore){}
    }
  }
  return null;
}
function isMobileCamera(){
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    ||(window.matchMedia&&window.matchMedia("(pointer:coarse)").matches);
}
function liveVideoTap(ev){
  if(isMobileCamera())return;  
  if(ev)ev.preventDefault();
  openVideoRecorder();
}
var recMode="video";
function livePhotoTap(ev){
  if(ev)ev.preventDefault();
  openPhotoCamera();
}
async function openPhotoCamera(){
  state.photoFiles=state.photoFiles||[];
  if(state.photoFiles.length>=MAX_AD_PHOTOS){
    toast("Maximum 10 pictures — remove one to add another");return}
  if(recOpening)return;
  var panel=$("recPanel");
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    var liveInput=$("sPhotoLive");
    if(isMobileCamera()&&liveInput){liveInput.click();return}
    var noCam="Camera is not available in this browser, so a live picture cannot be taken here. "
      +"Choose a gallery picture instead (no LIVE tag on that), or open Trust Sell on your phone for a live picture.";
    showFormError("sellError",noCam);toast(noCam);return;
  }
  closeVideoRecorder();
  recMode="photo";
  if(panel){panel.classList.remove("hidden");panel.classList.add("photo-mode")}
  var guide=$("recFrameGuide");if(guide)guide.classList.remove("hidden");
  var status=$("recStatus");if(status)status.textContent="Opening camera in the ad frame… tap Allow if asked.";
  recOpening=true;
  try{
    recStream=await navigator.mediaDevices.getUserMedia({
      video:{facingMode:{ideal:"environment"},aspectRatio:{ideal:4/3},width:{ideal:1920},height:{ideal:1440}},audio:false});
  }catch(err){
    closeVideoRecorder();
    var denied="Camera permission was not given, so a live picture could not be taken. "
      +"Allow the camera in your browser site settings and tap Live picture again, "
      +"or choose a gallery picture (no LIVE tag on that).";
    showFormError("sellError",denied);toast(denied);
    return;
  }finally{recOpening=false}
  var preview=$("recPreview");
  if(preview){preview.srcObject=recStream;(function(){var pp=preview.play();if(pp&&pp.catch)pp.catch(function(){})})()}
  if(status)status.textContent="Keep the item inside the frame, then tap Capture live picture. The picture saves in this exact ad frame size.";
  var startBtn=$("recStartBtn"),stopBtn=$("recStopBtn"),photoBtn=$("recPhotoBtn");
  if(startBtn)startBtn.classList.add("hidden");
  if(stopBtn)stopBtn.classList.add("hidden");
  if(photoBtn)photoBtn.classList.remove("hidden");
  if(panel)panel.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function captureLivePhoto(){
  var preview=$("recPreview");
  if(!recStream||!preview||!preview.videoWidth)return;
  state.photoFiles=state.photoFiles||[];
  if(state.photoFiles.length>=MAX_AD_PHOTOS){
    toast("Maximum 10 pictures — remove one to add another");closeVideoRecorder();return}
  var r=adFrameCropRect(preview.videoWidth,preview.videoHeight);
  var scale=Math.min(1,1600/r.w);
  var canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round(r.w*scale));
  canvas.height=Math.max(1,Math.round(r.h*scale));
  canvas.getContext("2d").drawImage(preview,r.x,r.y,r.w,r.h,0,0,canvas.width,canvas.height);
  canvas.toBlob(function(blob){
    if(!blob){toast("Live picture could not be taken — please try again");return}
    state.photoFiles.push({file:blob,url:URL.createObjectURL(blob),source:"live"});
    renderSellPhotos();
    toast("Live picture added ✓ with the LIVE tag — "+state.photoFiles.length+"/10");
    closeVideoRecorder();
  },"image/jpeg",0.9);
}
function markVideoTiles(){
  var live=$("videoLiveBox"),up=$("videoUploadBox");
  if(live)live.classList.toggle("selected",state.videoSource==="live");
  if(up)up.classList.toggle("selected",state.videoSource==="upload");
}
function setVideoNote(html){var el=$("videoPreview");if(el)el.innerHTML=html?'<div class="video-note">'+html+'</div>':""}
function fmtKB(bytes){return Math.max(1,Math.round(bytes/1024))+" KB"}
function attachVideo(blob,source,duration,note){
  if(state.videoURL&&state.videoURL.indexOf("blob:")===0)URL.revokeObjectURL(state.videoURL);
  state.videoFile=blob;state.videoURL=URL.createObjectURL(blob);
  state.videoSource=source;state.videoDuration=duration||0;
  markVideoTiles();
  showFormError("sellError","");
  var el=$("videoPreview");if(!el)return;
  el.innerHTML='<div class="video-preview">'
   +'<div style="text-align:left;margin-bottom:8px">'
   +(source==="live"?'<span class="media-tag">● LIVE VIDEO</span>':'<span class="media-tag grey">▶ Video</span>')
   +'</div>'
   +'<video src="'+esc(state.videoURL)+'" controls playsinline onerror="mediaPlayError(this)"></video>'
   +'<small>'+esc(note||"Video added ✓ — it will save with your ad; buyers can watch it below the ad picture.")+'</small>'
   +'<div class="video-actions">'
   +'<label class="btn ghost-violet video-act" for="sVideoLive" onclick="liveVideoTap(event)">Record live video again</label>'
   +'<label class="btn video-act" for="sVideo">Another video from gallery</label>'
   +'<button type="button" class="btn video-act" onclick="removeVideo()">Remove video</button>'
   +'</div></div>';
}
function removeVideo(){
  state.videoFile=null;state.videoSource="";state.videoDuration=0;
  if(state.videoURL&&state.videoURL.indexOf("blob:")===0)URL.revokeObjectURL(state.videoURL);
  state.videoURL="";markVideoTiles();setVideoNote("");showFormError("sellError","");
  toast("Video removed — the ad can publish with the picture");
}
function probeVideoDuration(blob){
  return new Promise(function(resolve){
    var url=URL.createObjectURL(blob),v=document.createElement("video");
    var done=false;
    function finish(d){if(done)return;done=true;URL.revokeObjectURL(url);resolve(d||0)}
    v.preload="metadata";v.muted=true;v.playsInline=true;
    v.onloadedmetadata=function(){
      if(isFinite(v.duration)&&v.duration>0)finish(v.duration);
      else{v.currentTime=1e7;setTimeout(function(){finish(isFinite(v.duration)?v.duration:0)},600)}
    };
    v.onerror=function(){finish(0)};
    setTimeout(function(){finish(0)},4000);
    v.src=url;
  });
}
function evenDim(n){n=Math.max(2,Math.round(n));return n%2?n-1:n}
/* Video */
function compressVideoBlob(blob,duration,onProgress,opts){
  opts=opts||{};
  var maxBytes=opts.maxBytes||MAX_VIDEO_BYTES;
  var maxDim=opts.maxDim||AD_VIDEO_MAX_DIM;
  var maxBps=opts.maxBps||750000;
  return new Promise(function(resolve,reject){
    var mime=pickVideoMime();
    if(!mime||typeof HTMLCanvasElement==="undefined"||!document.createElement("canvas").captureStream){
      reject(new Error("video cannot be compressed in this browser"));return}
    var url=URL.createObjectURL(blob),v=document.createElement("video");
    v.playsInline=true;v.preload="auto";v.src=url;
    var settled=false;
    function fail(msg){if(settled)return;settled=true;URL.revokeObjectURL(url);reject(new Error(msg))}
    v.onerror=function(){fail("video could not be read")};
    setTimeout(function(){if(!settled&&!v.videoWidth)fail("video could not be read")},6000);
    v.onloadedmetadata=function(){
      var rawDur=duration||(isFinite(v.duration)?v.duration:0);
      if(!rawDur){fail("video could not be read");return}
      var dur=Math.min(rawDur,MAX_VIDEO_SECONDS);
      var scale=Math.min(1,maxDim/Math.max(v.videoWidth||maxDim,v.videoHeight||240));
      var canvas=document.createElement("canvas");
      canvas.width=evenDim((v.videoWidth||maxDim)*scale);
      canvas.height=evenDim((v.videoHeight||240)*scale);
      var ctx=canvas.getContext("2d");
      var stream=canvas.captureStream(24);
      try{
        var AC=window.AudioContext||window.webkitAudioContext;
        if(AC){var ac=new AC(),srcNode=ac.createMediaElementSource(v),dest=ac.createMediaStreamDestination();
          srcNode.connect(dest);
          dest.stream.getAudioTracks().forEach(function(t){stream.addTrack(t)});
          if(ac.resume)ac.resume();
        }else v.muted=true;
      }catch(e){v.muted=true}
      var targetBits=maxBytes*(opts.targetFrac||0.92)*8;
      var vbps=Math.max(120000,Math.min(maxBps,Math.round(targetBits/dur)-VIDEO_AUDIO_BPS));
      var recorder;
      try{recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:vbps,audioBitsPerSecond:VIDEO_AUDIO_BPS})}
      catch(e){fail("video cannot be compressed in this browser");return}
      var chunks=[],raf=null,startedAt=Date.now();
      recorder.ondataavailable=function(ev){if(ev.data&&ev.data.size)chunks.push(ev.data)};
      recorder.onstop=function(){
        if(settled)return;settled=true;
        if(raf)cancelAnimationFrame(raf);
        URL.revokeObjectURL(url);
        var out=new Blob(chunks,{type:mime.split(";")[0]});
        if(!out.size){reject(new Error("video could not be compressed"));return}
        resolve(out);
      };
      var lastDraw=0;
      function draw(ts){
        if(!ts||ts-lastDraw>=40){lastDraw=ts||0;ctx.drawImage(v,0,0,canvas.width,canvas.height)}
        if(onProgress)onProgress(Math.min(1,v.currentTime/dur));
        if(!v.ended&&v.currentTime<dur&&Date.now()-startedAt<(dur+3)*1000)raf=requestAnimationFrame(draw);
        else if(recorder.state!=="inactive")recorder.stop();
      }
      v.onended=function(){if(recorder.state!=="inactive")setTimeout(function(){if(recorder.state!=="inactive")recorder.stop()},150)};
      recorder.start(250);
      var playPromise=v.play();
      if(playPromise&&playPromise.catch)playPromise.catch(function(){
        v.muted=true;
        var retry=v.play();
        if(retry&&retry.catch)retry.catch(function(){fail("video could not be played")});
      });
      draw();
    };
  });
}
async function compressVideoWithRetries(blob,duration,onProgress,opts){
  opts=opts||{};
  var maxBytes=opts.maxBytes||MAX_VIDEO_BYTES;
  var attempts=[{targetFrac:0.92,dimScale:1},{targetFrac:0.72,dimScale:0.85},{targetFrac:0.52,dimScale:0.7}];
  var lastErr=null;
  for(var i=0;i<attempts.length;i++){
    try{
      var out=await compressVideoBlob(blob,duration,onProgress,{
        maxBytes:maxBytes,maxBps:opts.maxBps||750000,
        maxDim:Math.round((opts.maxDim||AD_VIDEO_MAX_DIM)*attempts[i].dimScale),
        targetFrac:attempts[i].targetFrac});
      if(out.size<=maxBytes)return out;
      lastErr=new Error("video is still "+fmtKB(out.size)+" after compression");
    }catch(err){lastErr=err}
  }
  throw lastErr||new Error("video could not be compressed");
}
async function handleVideoSelection(file,source){
  if(state.videoBusy){toast("Video is still processing, please wait a moment");return}
  closeVideoRecorder();
  var src=(source==="live"?"live":"upload");
  var tagNote=(src==="live"?"Your ad will show the ● LIVE VIDEO tag."
                           :"Your ad will show only the ▶ Video tag, not the LIVE tag.");
  state.videoBusy=true;
  try{
    var duration=await probeVideoDuration(file);
    var tooLong=duration>MAX_VIDEO_SECONDS+0.5;
    var needsConvert=/webm|ogg/i.test(file.type||"")&&pickVideoMime().indexOf("mp4")>=0;
    if(file.size<=MAX_VIDEO_BYTES&&!needsConvert&&!tooLong){
      attachVideo(file,src,duration,(src==="live"?"Live video":"Video")+" added ✓ ("+fmtKB(file.size)+") — "+tagNote+" Buyers can watch it below the ad picture.");
      return;
    }
    var mb=(file.size/1048576).toFixed(1);
    setVideoNote(needsConvert&&file.size<=MAX_VIDEO_BYTES
      ?"Preparing video so it plays on every phone (including iPhone)… <b id=\"videoCompressPct\">0%</b>"
      :"Video is "+mb+" MB — compressing it in the browser before saving. "
      +"This takes a few seconds, please keep the page open… <b id=\"videoCompressPct\">0%</b>");
    var small=await compressVideoWithRetries(file,duration,function(frac){
      var pct=$("videoCompressPct");if(pct)pct.textContent=Math.round(frac*100)+"%";
    });
    attachVideo(small,src,Math.min(duration||MAX_VIDEO_SECONDS,MAX_VIDEO_SECONDS),(src==="live"?"Live video":"Video")+" compressed ✓ ("+mb+" MB → "+fmtKB(small.size)+") — "+tagNote+" Buyers can watch it below the ad picture.");
    toast("Video compressed and added ✓");
  }catch(err){
    if(typeof needsConvert!=="undefined"&&needsConvert&&file.size<=MAX_VIDEO_BYTES){
      attachVideo(file,src,duration,(src==="live"?"Live video":"Video")+" added ✓ ("+fmtKB(file.size)+") — "+tagNote+" Buyers can watch it below the ad picture.");
      return;
    }
    state.videoFile=null;state.videoSource="";state.videoDuration=0;markVideoTiles();
    var msg="Video could not be saved: "+((err&&err.message)||err)+". "
      +"Try recording a short video (up to 12 seconds) with Direct live video, or choose a video from the gallery. "
      +"The ad can still publish with the picture; video is optional.";
    setVideoNote(esc(msg));showFormError("sellError",msg);
  }finally{state.videoBusy=false}
}
var recOpening=false;
async function openVideoRecorder(){
  if(state.videoBusy){toast("Video is still processing, please wait a moment");return}
  if(recOpening)return;
  var panel=$("recPanel");
  if(recStream&&panel){panel.classList.remove("hidden");panel.scrollIntoView({behavior:"smooth",block:"nearest"});return}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"||!pickVideoMime()){
    var noCam="Camera recording is not available in this browser. On mobile, tap Direct live video and the camera opens directly — "
      +"or choose a video from the gallery (no LIVE tag on that). Large videos are compressed in the browser before saving.";
    setVideoNote(esc(noCam));showFormError("sellError",noCam);return;
  }
  recMode="video";
  if(panel){panel.classList.remove("hidden");panel.classList.remove("photo-mode")}
  var guide=$("recFrameGuide");if(guide)guide.classList.add("hidden");
  var status=$("recStatus");if(status)status.textContent="Opening camera… tap Allow if asked.";
  recOpening=true;
  try{
    try{
      recStream=await navigator.mediaDevices.getUserMedia({
        video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:true});
    }catch(e1){
      recStream=await navigator.mediaDevices.getUserMedia({
        video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false});
    }
  }catch(err){
    closeVideoRecorder();
    var denied="Camera permission was not given, so live video could not be recorded. Allow the camera in your browser site settings and tap Direct live video again, "
      +"or choose a video from the gallery (no LIVE tag on that). The ad can still publish with the picture.";
    setVideoNote(esc(denied));showFormError("sellError",denied);
    return;
  }finally{recOpening=false}
  var preview=$("recPreview");
  if(preview){preview.srcObject=recStream;(function(){var pp=preview.play();if(pp&&pp.catch)pp.catch(function(){})})()}
  if(status)status.textContent="Show the item to the camera, then tap Record. Stop whenever you like — 2, 3, 5 or up to 12 seconds.";
  var startBtn=$("recStartBtn"),stopBtn=$("recStopBtn"),photoBtn=$("recPhotoBtn");
  if(startBtn)startBtn.classList.remove("hidden");
  if(stopBtn)stopBtn.classList.add("hidden");
  if(photoBtn)photoBtn.classList.add("hidden");
  if(panel)panel.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function startVideoRecording(){
  var preview=$("recPreview");
  if(!recStream||!preview)return;
  var mime=pickVideoMime();
  var stream;
  var vw=preview.videoWidth||1280,vh=preview.videoHeight||720;
  var scale=Math.min(1,AD_VIDEO_MAX_DIM/Math.max(vw,vh));
  var canvas=document.createElement("canvas");
  canvas.width=evenDim(vw*scale);canvas.height=evenDim(vh*scale);
  if(canvas.captureStream){
    stream=canvas.captureStream(24);
    recStream.getAudioTracks().forEach(function(t){stream.addTrack(t)});
    var ctx=canvas.getContext("2d"),lastDraw=0;
    (function draw(ts){
      if(!ts||ts-lastDraw>=40){lastDraw=ts||0;ctx.drawImage(preview,0,0,canvas.width,canvas.height)}
      recRaf=requestAnimationFrame(draw);
    })();
  }else stream=recStream;
  recChunks=[];recDiscard=false;
  recRecorder=tryStartRecorder(stream,videoMimeCandidates(),
    {videoBitsPerSecond:AD_VIDEO_BPS,audioBitsPerSecond:VIDEO_AUDIO_BPS},
    function(ev){if(ev.data&&ev.data.size)recChunks.push(ev.data)},
    function(m){finishVideoRecording(m||mime)});
  if(!recRecorder){
    var msg="Video cannot be recorded in this browser. Choose a video from the gallery; the ad can publish with the picture.";
    closeVideoRecorder();setVideoNote(esc(msg));showFormError("sellError",msg);return;
  }
  recStartAt=Date.now();
  var startBtn=$("recStartBtn"),stopBtn=$("recStopBtn"),status=$("recStatus");
  if(startBtn)startBtn.classList.add("hidden");
  if(stopBtn)stopBtn.classList.remove("hidden");
  if(status)status.textContent="● Recording… turn the item around and show the screen/engine working.";
  var recPanelEl=$("recPanel");if(recPanelEl)recPanelEl.classList.add("recording");
  clearInterval(recTimerInt);
  recTimerInt=setInterval(function(){
    var elapsed=(Date.now()-recStartAt)/1000;
    var timer=$("recTimer"),bar=$("recProgress");
    if(timer)timer.textContent="0:"+String(Math.min(MAX_VIDEO_SECONDS,Math.floor(elapsed))).padStart(2,"0");
    if(bar)bar.style.width=Math.min(100,elapsed*(100/MAX_VIDEO_SECONDS))+"%";
    if(elapsed>=MAX_VIDEO_SECONDS)stopVideoRecording();
  },100);
}
function stopVideoRecording(){
  clearInterval(recTimerInt);
  if(recRecorder&&recRecorder.state!=="inactive")recRecorder.stop();
}
async function finishVideoRecording(mime){
  var duration=Math.min(MAX_VIDEO_SECONDS,Math.max(0,(Date.now()-recStartAt)/1000));
  var blob=new Blob(recChunks,{type:mime.split(";")[0]});
  var discard=recDiscard;
  closeVideoRecorder();
  if(discard||!blob.size)return;
  if(duration<1){toast("Video was too short — record at least 1 second, then tap Stop");return}
  if(blob.size<=MAX_VIDEO_BYTES){
    attachVideo(blob,"live",duration,"Live video added ✓ ("+fmtKB(blob.size)+") — your ad will show the ● LIVE VIDEO tag; buyers can watch it below the ad picture.");
    toast("Live video added ✓");
    return;
  }
  state.videoBusy=true;
  try{
    setVideoNote("Live video is a little large ("+fmtKB(blob.size)+") — compressing it in the browser… <b id=\"videoCompressPct\">0%</b>");
    var small=await compressVideoWithRetries(blob,duration,function(frac){
      var pct=$("videoCompressPct");if(pct)pct.textContent=Math.round(frac*100)+"%";
    });
    attachVideo(small,"live",duration,"Live video compressed and added ✓ ("+fmtKB(small.size)+") — your ad will show the ● LIVE VIDEO tag.");
    toast("Live video added ✓");
  }catch(err){
    var msg="Live video could not be saved: "+((err&&err.message)||err)+". Please try recording again (up to 12 seconds). "
      +"The ad can still publish with the picture; video is optional.";
    setVideoNote(esc(msg));showFormError("sellError",msg);
  }finally{state.videoBusy=false}
}
function closeVideoRecorder(){
  clearInterval(recTimerInt);
  if(recRaf)cancelAnimationFrame(recRaf);recRaf=null;
  if(recRecorder&&recRecorder.state!=="inactive"){recDiscard=true;try{recRecorder.stop()}catch(e){}}
  recRecorder=null;
  if(recStream){recStream.getTracks().forEach(function(t){t.stop()});recStream=null}
  var preview=$("recPreview");if(preview)preview.srcObject=null;
  var panel=$("recPanel");if(panel){panel.classList.add("hidden");panel.classList.remove("recording");panel.classList.remove("photo-mode")}
  var guide=$("recFrameGuide");if(guide)guide.classList.add("hidden");
  var photoBtn=$("recPhotoBtn");if(photoBtn)photoBtn.classList.add("hidden");
  recMode="video";
  var timer=$("recTimer"),bar=$("recProgress");
  if(timer)timer.textContent="0:00";
  if(bar)bar.style.width="0";
}
function resetUploadBoxes(){
  closeVideoRecorder();
  state.photoFile=null;state.videoFile=null;state.photoSource="";state.videoSource="";state.videoDuration=0;
  (state.photoFiles||[]).forEach(function(x){if(x.url&&x.url.indexOf("blob:")===0)URL.revokeObjectURL(x.url)});
  state.photoFiles=[];
  if(state.videoURL&&state.videoURL.indexOf("blob:")===0)URL.revokeObjectURL(state.videoURL);
  state.photoURL="";state.videoURL="";
  $("photoLiveBox").classList.remove("selected");$("photoUploadBox").classList.remove("selected");
  markVideoTiles();
  var pv=$("photoPreview");pv.classList.add("hidden");pv.innerHTML="";
  $("sPhotoLive").value="";$("sPhotoUpload").value="";
  $("sVideoLive").value="";$("sVideo").value="";
  setVideoNote("");
}
async function publishAd(e){
  e.preventDefault();
  if(state.publishBusy)return false;
  if(!state.user){openSell();return false}
  var priceVal=Math.round(Number($("sPrice").value));
  if(!priceVal||priceVal<1){showFormError("sellError","Enter a valid price, e.g. 45000.");$("sPrice").focus();return false}
  if($("sTitle").value.trim().length<4){showFormError("sellError","Write a clear ad title (at least 4 characters).");$("sTitle").focus();return false}
  if(!$("sCat").value){showFormError("sellError","Please choose a category.");$("sCatSearch").focus();return false}
  if(guardAccount("post ads")){showFormError("sellError",accountBlockText(myAccountBlock(),"post ads"));return false}
  if(!canPostAds()){
    try{await ensureFirebase();var _fb=fbAuth&&fbAuth.currentUser;
      if(_fb){await withTimeout(_fb.reload(),"auth");withAuthState(state.user,fbAuth.currentUser);cacheUserProfile(state.user)}}catch(ignore){}
    if(!canPostAds()){
      renderSellEmailNotice();
      var noEmail=!state.user.email;
      showFormError("sellError",noEmail
        ?"Please add and verify your email first — your Facebook account did not share an email. Add it above, verify from the link we send, then your ad will be posted."
        :emailOtpConfigured()
        ?"Please verify your email first — a 4 digit code was sent to your email. Enter the code above, then your ad will be posted."
        :"Please verify your email first — a verification link was sent to your email. After verifying, your ad will be posted.");
      toast(noEmail?"Add and verify your email first to post an ad"
        :"Verify your email first to post an ad");
      return false;
    }
    renderSellEmailNotice();
  }
  if(state.videoBusy){toast("Video is still processing — tap Publish when it finishes");return false}
  var sellSpecs=collectSellSpecs();
  if(sellSpecs.error){showFormError("sellError",sellSpecs.error);toast(sellSpecs.error);return false}
  try{await ensureFirebase()}
  catch(loadErr){showFormError("sellError","Firebase SDK did not load — check your internet. Reason: "+((loadErr&&loadErr.message)||loadErr));return false}
  state.publishBusy=true;
  var btn=$("publishBtn");btn.disabled=true;btn.textContent="Compressing picture…";
  showFormError("sellError","");
  try{
    var photoList=(state.photoFiles&&state.photoFiles.length)?state.photoFiles.slice(0,MAX_AD_PHOTOS)
      :(state.photoFile?[{file:state.photoFile,source:state.photoSource||"upload"}]:[]);
    var perPicCap=photoList.length<=1?95*1024:photoList.length<=4?75*1024:photoList.length<=7?55*1024:42*1024;
    var photoURLs=[];
    for(var pi=0;pi<photoList.length;pi++){
      btn.textContent="Compressing picture "+(pi+1)+"/"+photoList.length+"\u2026";
      photoURLs.push(await withTimeout(compressImageToDataURL(photoList[pi].file,perPicCap,AD_PHOTO_RATIO),"photo"));
    }
    var photoURL=photoURLs[0]||"";
    var thumbURL=photoList.length?await makeThumbDataURL(photoList[0].file):"";
    var videoURL="",videoSkipped=false;
    if(state.videoFile){
      if(state.videoFile.size>MAX_VIDEO_BYTES){videoSkipped=true}
      else{
        var candidate=await fileToDataURL(state.videoFile);
        var sellerPhoto=state.user.photoURL||"";
        var photosChars=photoURLs.join("").length;
        if(photosChars+thumbURL.length+sellerPhoto.length+candidate.length<=MAX_AD_DOC_CHARS)videoURL=candidate;
        else videoSkipped=true;  
      }
    }
    btn.textContent="Publishing ad…";
    var cat=normalizeCat($("sCat").value,$("sTitle").value,$("sDesc").value,[]),city=state.user.city||state.city,center=CITIES[city]||CITIES.Karachi;
    var exactPin=(state.located&&hasCoords(state.lat,state.lng)&&!isCentreCoords(state.lat,state.lng,city))
      ?{lat:state.lat,lng:state.lng}
      :(realPin(state.shopPin,city)||realPin(state.user.pin,city));
    /* Public ad: city-centre coordinates and area only. The exact
       pin and seller number are private and are saved to the
       server/private doc after publishing, never in the ad. */
    var lat=center[0];
    var lng=center[1];
    var locApprox=true;
    var tags=($("sTags").value.match(/#?[A-Za-z0-9]+/g)||[]).map(function(t){return t.replace(/^#/,"")}).slice(0,8);
    if(!tags.length)tags=[catById(cat).name.replace(/[^A-Za-z0-9]/g,""),city];
    var newAdNo=makeAdNo();
    var adDoc={
      adNo:newAdNo,
      cat:cat,title:$("sTitle").value.trim(),price:priceVal,
      area:$("sArea").value.trim(),city:city,lat:lat,lng:lng,locApprox:true,pinSet:false,
      photoURL:photoURL,photoURLs:photoURLs,photoSources:photoList.map(function(x){return x.source||"upload"}),thumbURL:thumbURL,sold:false,photoSource:(photoURL?(state.photoSource||"upload"):""),livePhoto:!!(photoURL&&state.photoSource==="live"),videoURL:videoURL,videoSource:(videoURL?(state.videoSource||"upload"):""),videoDuration:(videoURL?Math.round(state.videoDuration||0):0),cond:$("sCond").value,dealOptions:selectedDealOptions(),desc:$("sDesc").value.trim(),tags:tags,
      sellerUid:state.user.uid,sellerName:state.user.name,sellerPhotoURL:state.user.photoURL||"",
      accountType:state.user.type,sellerRatingSum:Number(state.user.ratingSum)||0,sellerRatingCount:Number(state.user.ratingCount)||0,trust:trustFromRatings(state.user.ratingSum,state.user.ratingCount),
      searchKeywords:buildSearchKeywords([$("sTitle").value,cat,catById(cat).name,catById(cat).alias,city,$("sArea").value,tags.join(" "),$("sDesc").value,Object.keys(sellSpecs).map(function(k){return k+" "+sellSpecs[k]}).join(" "),newAdNo]),views:0,contacts:0,promoStartMs:0,promoUntilMs:0,promoDays:0,
      createdAt:firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()
    };
    if(Object.keys(sellSpecs).length)adDoc.specs=sellSpecs;
    if(sellSpecs.year)adDoc.year=sellSpecs.year;
    if(sellSpecs.km)adDoc.km=sellSpecs.km;
    if(sellSpecs.fuel)adDoc.fuel=sellSpecs.fuel;
    if(sellSpecs.gear)adDoc.transmission=sellSpecs.gear;
    var photosTrimmed=false;
    try{await fbDb.collection("ads").add(adDoc)}
    catch(pubErr){
      if(pubErr&&(pubErr.code==="permission-denied"||pubErr.code==="firestore/permission-denied")){
        delete adDoc.adNo;delete adDoc.specs;delete adDoc.searchKeywords;
        delete adDoc.year;delete adDoc.km;delete adDoc.fuel;delete adDoc.transmission;
        try{await fbDb.collection("ads").add(adDoc)}
        catch(pubErr2){
          if(pubErr2&&(pubErr2.code==="permission-denied"||pubErr2.code==="firestore/permission-denied")){
            if(adDoc.photoURLs&&adDoc.photoURLs.length>1)photosTrimmed=true;
            delete adDoc.photoURLs;delete adDoc.photoSources;
            await fbDb.collection("ads").add(adDoc);
          }else throw pubErr2;
        }
      }else throw pubErr;
    }
    var privateSaved=true;
    try{
      var privateData={city:city,area:$("sArea").value.trim(),
        email:state.user.email||"",adId:String(newAdNo)};
      if(state.user.mobile)privateData.mobile=state.user.mobile;
      if(state.user.addr)privateData.addr=state.user.addr;
      if(exactPin)privateData.pin=exactPin;
      await Promise.race([
        savePrivateContact(state.user.uid,privateData),
        new Promise(function(resolve,reject){
          setTimeout(function(){reject(new Error("private-timeout"))},6000)})]);
    }catch(privateErr){privateSaved=false}
    state.cat="all";state.q="";state.sort="new";syncSortUI();syncSearchInputs("");
    var publishedSource=photoURL?(state.photoSource||"upload"):"";
    $("sellForm").reset();resetUploadBoxes();resetDealOptions();state.sellSpecs={};syncCatSearch();renderSellSpecs();hideTitleSuggest();navigate("#/");
    setTimeout(function(){document.getElementById("adsSection").scrollIntoView({behavior:"smooth"})},80);
    toast("Your ad is live · Ad ID "+newAdNo+""+(publishedSource==="live"?" ✓ with the Live pic tag":publishedSource==="upload"?" with the Uploaded pic tag":"")
      +(exactPin?" — your exact pin and number stay private; buyers only see your area"
        :" — buyers only see your area; your exact location stays private")
      +(!privateSaved?" — your private contact could not be saved just now; please check your Profile":"")
      +(videoSkipped?" — the video was not added due to the free storage limit; the ad published with the pictures":"")
      +(photosTrimmed?" — only the first picture was saved (storage rules); please tell the admin":""));
  }catch(err){
    var service=(err&&(err.code==="trustsell/photo-read"||err.step==="photo"))?"photo":"firestore";
    var message=fbErrorMessage(err,service);
    showFormError("sellError",message);setFbStatus(message,"err");
  }finally{
    state.publishBusy=false;
    btn.disabled=false;btn.textContent="Publish ad";
  }
  return false;
}

