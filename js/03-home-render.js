/* Trust Sell — js/03-home-render.js
   Home render, cards, category lines, views/contacts, promotion display, category detail.
   Load order 03 of 13: index.html mein isi tartib se load hota hai,
   tartib mat badlo. Purani app.js lines 1331-2035 yahan hain. */
"use strict";
/* ================= home render ================= */
var TRUST_ITEMS=[
 ["Verified seller accounts","Personal and shop accounts for every seller",'<path d="M12 2.5 4.5 5v6c0 4.8 3.2 8.4 7.5 10.5C16.3 19.4 19.5 15.8 19.5 11V5L12 2.5Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.5"/>'],
 ["Live photo & video ads","LIVE VIDEO badge ads, video preview on the card",'<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>'],
 ["Nearest first","Distance on every card, closest on top",'<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>'],
 ["Shop accounts","Shop page + map location for your business",'<path d="M4 10 5.5 4h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10v9H4z"/><path d="M9.5 19v-5h5v5"/>'],
 ["Voice search + voice chat","Voice search and voice messages in chat",'<rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>']
];
function renderTrust(){
  if(!$("trustStrip"))return;
  $("trustStrip").innerHTML=TRUST_ITEMS.map(function(t){
    return '<div class="trust-item"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+t[2]+'</svg></span><span><b>'+t[0]+'</b><small>'+t[1]+'</small></span></div>';
  }).join("");
}
function catById(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i];
  for(var j=0;j<CATS.length;j++)if(CATS[j].id==="other")return CATS[j];return CATS[0]}
/* Har ad kisi na kisi category mein lazmi aaye: purani/ghalat category
   wali ad (breaker, fan waghaira) title se sahi category mein jaye,
   pehchan na ho to Other — koi ad category filter se ghayab na ho. */
var CAT_ALIASES={mobile:"mobiles",phone:"mobiles",smartphone:"mobiles",car:"cars",vehicle:"cars",
 bike:"bikes",motorcycle:"bikes",home:"appliances",homeliving:"appliances","home-living":"appliances",
 appliance:"appliances",electronic:"electronics",electrical:"electronics",fashionbeauty:"fashion",
 pet:"animals",pets:"animals",toy:"kids",book:"books",sport:"books",sports:"books",
 watch:"watches",jewellery:"watches",jewelry:"watches",computer:"computers",laptop:"computers",
 game:"gaming",games:"gaming",parts:"vehicleparts",tyre:"vehicleparts",tire:"vehicleparts",
 farming:"agriculture",garden:"homegarden",plants:"homegarden",cosmetics:"beauty",
 misc:"other",general:"other"};
function normalizeCat(raw,title,desc,tags){
  var id=String(raw||"").trim().toLowerCase().replace(/\s+/g,"");
  if(CAT_ALIASES[id])id=CAT_ALIASES[id];
  var text=" "+normText([title||"",desc||"",Array.isArray(tags)?tags.join(" "):""].join(" "))+" ";
  /* Mazboot pehchan: breaker hamesha Electronics, fan hamesha Home
     Appliances — chahe seller ne koi aur category chuni ho. */
  if(/ (breaker|mcb) /.test(text))return "electronics";
  if(/ (ceiling fan|pedestal fan|exhaust fan|fan) /.test(text))return "appliances";
  /* Title mein laptop/macbook wazeh ho to Computers hi hai — "hp
     laptop" Mobile Phones mein is liye aaya ke seller ki chuni
     category ko title par tarjeeh milti thi (Ahmed 2026-12-23).
     Sirf title dekha hai, description ka zikr category nahi badlega. */
  var titleText=" "+normText(title||"")+" ";
  if(/ (laptop|macbook) /.test(titleText))return "computers";
  for(var i=0;i<CATS.length;i++)if(CATS[i].id===id&&id!=="all")return id;
  var rules=[["appliances",/ (fridge|refrigerator|freezer|washing machine|geyser|microwave|air cooler|kettle) /],
   ["computers",/ (laptop|macbook|desktop pc|gaming pc) /],
   ["gaming",/ (ps5|ps4|xbox|nintendo|gaming console) /],
   ["electronics",/ (led tv|smart tv|generator|ups|inverter|solar panel|camera) /],
   ["mobiles",/ (iphone|samsung|infinix|tecno|smartphone|mobile phone) /],
   ["cars",/ (corolla|civic|mehran|cultus|alto|fortuner) /],
   ["bikes",/ (cg 125|cd 70|motorcycle|motorbike) /],
   ["furniture",/ (sofa|dining table|wardrobe|almari) /],
   ["property",/ (flat|plot|portion|house for) /]];
  for(var r=0;r<rules.length;r++)if(rules[r][1].test(text))return rules[r][0];
  return "other";
}
/* Category gol purple VIP circle ke andar asal cheez ki chhoti picture
   (Ahmed 2026-12-18: OLX se behtar, copy nahi — gol hamari pehchan,
   picture se foran samajh). Har picture naam se milti hai: Jobs par
   briefcase, Kids par khilonay, Property par Pakistani ghar, Services
   par tools, Pets par billi/kutta, Books par kitab+cricket bat,
   Business par dukaan, Other par ghar ki cheezein.
   All Ads par bhi attractive collage picture (Ahmed 2026-12-19). */
var CAT_PHOTO={all:"img/allads.svg",mobiles:"img/mobiles.svg",cars:"img/cars.svg",bikes:"img/bikes.svg",
 vehicleparts:"img/vehicleparts.svg",property:"img/property.svg",electronics:"img/electronics.svg",
 computers:"img/computers.svg",gaming:"img/gaming.svg",appliances:"img/appliances.svg",
 fashion:"img/fashion.svg",beauty:"img/beauty.svg",furniture:"img/furniture.svg",
 homegarden:"img/homegarden.svg",jobs:"img/jobs.svg",
 services:"img/services.svg",animals:"img/animals.svg",kids:"img/kids.svg",
 books:"img/books.svg",agriculture:"img/agriculture.svg",business:"img/business.svg",
 watches:"img/watches.svg",other:"img/other.svg"};
var MAIN_CATS=["mobiles","cars","property","electronics","appliances","furniture","fashion","jobs"];
function catBtn(c,full,extraClass,desktopIndex){
  var pic=CAT_PHOTO[c.id];
  var inner=pic?'<img src="'+esc(pic)+'" alt="" loading="eager" decoding="async" width="128" height="128" onerror="this.remove()">'
    :'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+c.icon+'</svg>';
  /* Naam hamesha chhota poora (Appliances/Fashion/Pets...) — kata hua
     "Home Applia..." kabhi nahi. Neeche ads ki ginti NAHI (Ahmed
     2026-12-18 23:02) — sirf category ka naam. */
  return '<button class="cat'+(state.cat===c.id?" active":"")+(extraClass?" "+extraClass:"")+'" data-cat="'+c.id+'"'+(desktopIndex!=null?' data-desktop-index="'+desktopIndex+'"':"")+' style="--tint:'+c.tint+';--tintc:'+c.tintc+'" onclick="setCat(\''+c.id+'\')" aria-label="'+esc(c.name)+'"><span class="cic'+(pic?" has-photo":"")+'">'+inner+'</span><span class="cname">'+esc(c.name||c.s)+'</span></button>';
}
function renderCats(){
  /* Home par sirf All Ads + 8 bari categories; baaki See all mein.
     Chuni hui category bari list se bahar ho to wo bhi row mein dikhe. */
  var mainIds=["all"].concat(MAIN_CATS);
  if(mainIds.indexOf(state.cat)<0)mainIds.splice(1,0,state.cat);
  /* Desktop collapsed row CATS ki pehli 12 categories hai (All Ads
     bhi baaki cards jitna ek hi size), expanded mein wahi order.
     Mobile wali asal row alag rakhi hai taake mobile layout bilkul
     waisa hi rahe; CSS screen ke hisaab se ek hi set dikhata hai. */
  var desktopIds=CATS.slice(0,12).map(function(c){return c.id});
  $("cats").innerHTML=mainIds.map(function(id){return catBtn(catById(id),false,"cat-mobile-main")}).join("")
    +desktopIds.map(function(id,i){return catBtn(catById(id),false,"cat-desktop-main",i)}).join("");
  $("catsAll").innerHTML=CATS.map(function(c){return catBtn(c,true)}).join("");
  var row=document.querySelector(".cats-wrap");if(row)row.classList.toggle("hidden",catsOpen);
}
var catsOpen=false;
function toggleCats(btn){
  var box=$("catsAll"),open=box.classList.toggle("hidden")===false;
  catsOpen=open;
  var row=document.querySelector(".cats-wrap");if(row)row.classList.toggle("hidden",open);
  btn.classList.toggle("open",open);
  btn.setAttribute("aria-expanded",open?"true":"false");
  btn.querySelector("span").textContent=open?"Show less":"See all";
}
function validCatId(id){return CATS.some(function(c){return c.id===id})}
function isResultsRoute(){var n=currentRoute().name;return n==="search"||n==="category"}
function resultsRoute(cat,q){
  cat=validCatId(cat)?cat:"all";q=String(q||"").trim();
  return q?"#/search/"+cat+"/"+encodeURIComponent(q):"#/category/"+cat;
}
function syncSearchInputs(value){
  ["hSearch","resultsSearch","heroSearch"].forEach(function(id){
    var el=$(id);if(el&&document.activeElement!==el)el.value=value||"";
  });
}
function resetBrowseState(){
  clearTimeout(typeof liveSearchTimer!=="undefined"?liveSearchTimer:null);
  state.q="";state.cat="all";state.catFromSearch=false;state.filters=emptyFilters();state.showFilters=false;state.sort="near";if(typeof syncSortUI==="function")syncSortUI();
  state.filtersCollapsed=false;state.pendingOpenFilters=false;state.adsShown=ADS_PAGE_SIZE;state.allAdsMore=false;
  lastResultsKey="";syncSearchInputs("");hideSuggest();closeFilterPanel();
}
function setCat(id){
  id=validCatId(id)?id:"other";
  state.adsShown=ADS_PAGE_SIZE;state.allAdsMore=false;state.filtersCollapsed=false;state.showFilters=true;
  if(state.filters)state.filters.brand="";
  state.cat=id;state.catFromSearch=false;state.q="";state.sort="near";syncSortUI();syncSearchInputs("");hideSuggest();closeFilterPanel();
  renderCats();lastResultsKey="";
  navigate(resultsRoute(id,""));
}
var SORT_LABELS={near:"Nearest",new:"Newest",low:"Price: Low to High",high:"Price: High to Low",trust:"Shop Trust Score"};
function syncSortUI(){
  var lbl=$("sortLabel");if(lbl)lbl.textContent=SORT_LABELS[state.sort]||"Nearest";
  var opts=document.querySelectorAll(".sort-opt[data-sort]");
  for(var i=0;i<opts.length;i++){var on=opts[i].getAttribute("data-sort")===state.sort;
    opts[i].classList.toggle("active",on);opts[i].setAttribute("aria-checked",on?"true":"false")}}
function setSort(s,btn){state.adsShown=ADS_PAGE_SIZE;state.sort=s;syncSortUI();closeSortMenu();renderAds()}
function toggleSortMenu(e){
  if(e)e.stopPropagation();
  var menu=$("sortMenu");if(!menu)return;
  var open=menu.classList.toggle("hidden")===false;
  var btn=$("sortBtn");if(btn)btn.setAttribute("aria-expanded",open?"true":"false");
  if(open)syncSortUI()}
function closeSortMenu(){
  var menu=$("sortMenu");if(menu)menu.classList.add("hidden");
  var btn=$("sortBtn");if(btn)btn.setAttribute("aria-expanded","false")}
var SYNONYMS={gadi:"car",gaari:"car",gari:"car",gaddi:"car",vehicle:"car",motorbike:"bike",motorcycle:"bike",cell:"mobile",phone:"mobile",fone:"mobile",mobail:"mobile",mobil:"mobile",mobiel:"mobile",smartphone:"mobile",cellphone:"mobile",
ghar:"property",house:"property",kiraya:"rent",kiraye:"rent",zameen:"plot",kapre:"fashion",kapray:"fashion",jootay:"shoes",joote:"shoes",ghari:"watch",sona:"gold",
nokri:"job",naukri:"job",janwar:"animals",bakra:"goat",gai:"cow",kutta:"dog",billi:"cat",kitab:"book",dukan:"shop",dukaan:"shop",almari:"wardrobe",
khi:"karachi",lhr:"lahore",isb:"islamabad",rwp:"rawalpindi",pindi:"rawalpindi",hyd:"hyderabad",fsd:"faisalabad",mux:"multan",pew:"peshawar",
bachay:"kids",khilonay:"toys",khilone:"toys",poday:"plants",kheti:"agriculture",tracter:"tractor",istri:"iron",pankha:"fan",bijli:"electric",
kursi:"chair",mez:"table",palang:"bed",charpai:"bed",cyclee:"cycle",saikal:"cycle",tota:"parrot",murghi:"hen",bhains:"buffalo",
naukari:"job",mulazmat:"job",karobar:"business",machineryy:"machinery",aitem:"item",cheez:"item",saman:"item",saaman:"item"};
function normText(t){return String(t||"").toLowerCase().replace(/#/g," ").replace(/[^a-z0-9]+/g," ").trim()}
var QUERY_FILLER={sasta:1,sasti:1,sastay:1,cheap:1,qareeb:1,qareebi:1,near:1,nearby:1,mujhe:1,mujhay:1,chahiye:1,chahye:1,chahie:1,dikhao:1,dikha:1,please:1,search:1,karo:1,kar:1,do:1,hai:1,hain:1,ka:1,ki:1,ke:1,ko:1,ek:1,koi:1,aur:1,mein:1,main:1,par:1,se:1,wala:1,wali:1,walay:1,buy:1,kharidna:1,khareedna:1,show:1,me:1,want:1,need:1,for:1,the:1,acha:1,achha:1,good:1,best:1};
/* Urdu script mein likhi search bhi samjhe: موبائل -> mobile, گاڑی -> car.
   URDU_WORDS neeche voice search mein hai, function chalne tak tayyar hota hai. */
function translateUrduQuery(t){
  var s=String(t||"");
  if(!/[\u0600-\u06FF]/.test(s))return s;
  s=s.replace(/آئی\s*فون/g," iphone ").replace(/آئیفون/g," iphone ")
     .replace(/سی\s*جی/g," cg ").replace(/پی\s*ٹی\s*اے/g," pta ")
     .replace(/میک\s*بک/g," macbook ").replace(/پلے\s*اسٹیشن/g," playstation ")
     .replace(/اسلام\s*آباد/g," islamabad ").replace(/فیصل\s*آباد/g," faisalabad ");
  var map=(typeof URDU_WORDS!=="undefined")?URDU_WORDS:{};
  return s.split(/\s+/).map(function(w){
    var bare=w.replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,"");
    if(map[bare])return map[bare];
    if(/[\u0600-\u06FF]/.test(bare))return ""; /* na samajh aaya Urdu lafz baaki search na roke */
    return w;
  }).join(" ");
}
function splitAlphaNum(w){
  var parts=w.match(/[a-z]+|[0-9]+/g)||[];
  return parts.length>1?parts:[];
}
function normTokens(t){
  var raw=normText(translateUrduQuery(t)).split(" ").filter(Boolean),out=[],seen={};
  function push(w){if(w&&!seen[w]){seen[w]=1;out.push(w)}}
  raw.forEach(function(w){
    if(QUERY_FILLER[w])return;
    if(SYNONYMS[w])w=SYNONYMS[w];
    push(w);
    splitAlphaNum(w).forEach(function(part){
      if(SYNONYMS[part])part=SYNONYMS[part];
      push(part);
    });
    if(w.length>3&&w.charAt(w.length-1)==="s")push(w.slice(0,-1));
  });
  return out;
}
/* Qeemat se search: "iphone 50000", "car 20 lakh tak", "mobile under 30000",
   "sofa 20k-50k", "bike 1.5 lakh se kam". Saal (2019) aur kilometre wali
   tadaad qeemat nahi samjhi jati. */
var _priceQueryCache={q:null,val:null};
function parsePriceQuery(q){
  if(_priceQueryCache.q===q)return _priceQueryCache.val;
  var s=" "+translateUrduQuery(q).toLowerCase()
    .replace(/(\d),(\d)/g,"$1$2").replace(/(\d),(\d)/g,"$1$2")
    .replace(/[^a-z0-9.\-]+/g," ")+" ";
  var price=null;
  function amount(num,unit){
    var n=parseFloat(num);if(!isFinite(n)||n<=0)return 0;
    if(unit==="lakh"||unit==="lac"||unit==="lacs"||unit==="lakhs")n*=100000;
    else if(unit==="crore"||unit==="crores"||unit==="karor")n*=10000000;
    else if(unit==="hazar"||unit==="hazaar"||unit==="thousand"||unit==="k")n*=1000;
    return Math.round(n);
  }
  var unitRe="(lakh|lac|lacs|lakhs|crore|crores|karor|hazar|hazaar|thousand|k)?";
  var range=s.match(new RegExp("(\\d+(?:\\.\\d+)?)\\s*"+unitRe+"\\s*(?:-|to|se)\\s*(\\d+(?:\\.\\d+)?)\\s*"+unitRe+"\\b"));
  if(range){
    var lo=amount(range[1],range[2]||range[4]),hi=amount(range[3],range[4]||range[2]);
    if(lo&&hi&&lo!==hi){price={min:Math.min(lo,hi),max:Math.max(lo,hi)};s=s.replace(range[0]," ")}
  }
  if(!price){
    var m=s.match(new RegExp("(under|below|less than|max|tak|kam|se kam|andar)\\s*(?:rs|rupees|rupay|rupaye)?\\s*(\\d+(?:\\.\\d+)?)\\s*"+unitRe+"\\b"))
      ||s.match(new RegExp("(\\d+(?:\\.\\d+)?)\\s*"+unitRe+"\\s*(tak|se kam|kam|andar|below|under)\\b"));
    if(m){
      var isFirst=/^(under|below|less|max|tak|kam|se|andar)/.test(m[1]);
      var v=isFirst?amount(m[2],m[3]):amount(m[1],m[2]);
      if(v){price={max:v};s=s.replace(m[0]," ")}
    }
  }
  if(!price){
    var m2=s.match(new RegExp("(above|over|more than|min|se zyada|zyada)\\s*(?:rs|rupees|rupay|rupaye)?\\s*(\\d+(?:\\.\\d+)?)\\s*"+unitRe+"\\b"))
      ||s.match(new RegExp("(\\d+(?:\\.\\d+)?)\\s*"+unitRe+"\\s*(se zyada|zyada|above|over)\\b"));
    if(m2){
      var first2=/^(above|over|more|min|se|zyada)/.test(m2[1]);
      var v2=first2?amount(m2[2],m2[3]):amount(m2[1],m2[2]);
      if(v2){price={min:v2};s=s.replace(m2[0]," ")}
    }
  }
  if(!price){
    var m3=s.match(new RegExp("(?:rs|rupees|rupay|rupaye|price|qeemat|kimat)\\s*(\\d+(?:\\.\\d+)?)\\s*"+unitRe+"\\b"))
      ||s.match(new RegExp("\\b(\\d+(?:\\.\\d+)?)\\s*(lakh|lac|lacs|lakhs|crore|crores|karor|hazar|hazaar)\\b"))
      ||s.match(/\b(\d{4,})\s*(rs|rupees|rupay|rupaye)?\b/);
    if(m3){
      var num=m3[1],unit=m3[2]||"";
      var plainYear=/^(19[8-9]\d|20[0-4]\d)$/.test(num)&&!unit;
      var kmAfter=/^\s*km\b/.test(s.slice(s.indexOf(m3[0])+m3[0].length));
      var v3=amount(num,unit==="rs"||unit==="rupees"||unit==="rupay"||unit==="rupaye"?"":unit);
      if(v3>=1000&&!plainYear&&!kmAfter){price={approx:v3};s=s.replace(m3[0]," ")}
    }
  }
  var val={price:price,rest:s.trim()};
  _priceQueryCache={q:q,val:val};
  return val;
}
function priceScore(ad,price){
  var p=Number(ad.price)||0;if(!p)return 0;
  if(price.min&&p<price.min)return 0;
  if(price.max&&p>price.max)return 0;
  if(price.approx){
    if(p>price.approx*1.15)return 0;
    var diff=Math.abs(p-price.approx)/price.approx;
    return Math.max(4,Math.round(30-diff*40));
  }
  return 18;
}
function adHaystack(ad){
  var cat=catById(ad.cat);
  var extra="nearme near freead verifiedseller verified";
  if(ad.live)extra+=" livephoto live";
  if(ad.photoSource==="upload")extra+=" uploaded";
  if(ad.market&&ad.price<ad.market)extra+=" bestdeal deal";
  if(String(ad.cond).indexOf("Used")===0)extra+=" secondhand used";
  if(ad.cat==="mobiles"&&String(ad.cond).indexOf("Used")===0)extra+=" usedmobile";
  extra+=" "+dealLabels(ad).join(" ");
  var _sp=adSpecs(ad),_specText=Object.keys(_sp).map(function(k){return _sp[k]}).join(" ")
    +(_sp.brand==="Apple"?" iphone":"")+(_sp.pta==="PTA Approved"?" pta approved":"");
  if(ad.accountType==="shop")extra+=" shop dukaan store";
  var base=normText([ad.title,ad.desc,ad.area,ad.city,ad.cat,cat.name,cat.alias,ad.seller,ad.cond,adNumericId(ad),_specText,(ad.tags||[]).join(" "),
    (ad.tags||[]).join("").toLowerCase(),extra].join(" "));
  /* "iphone13" likha ad "iphone 13" search se bhi mile, aur ulta bhi:
     har lafz ke harf/number hisse bhi jod do. Apple<->iPhone, Galaxy<->Samsung. */
  var parts=[];
  base.split(" ").forEach(function(w){
    splitAlphaNum(w).forEach(function(x){parts.push(x)});
    if(w==="apple")parts.push("iphone");
    if(w==="iphone")parts.push("apple");
    if(w==="galaxy")parts.push("samsung");
    if(w==="samsung")parts.push("galaxy");
  });
  return base+(parts.length?" "+parts.join(" "):"");
}
/* Fuzzy match: aadha lafz ("ca"), beech ke harf ghayab ("cr" -> car),
   ya ek-do harf ki ghalti ("moble", "cra") — sab par ad milna chahiye.
   Ahmed ne khaas kaha tha: Car hai to "CR" likhne par bhi foran mile.
   Score jitna zyada, match utna pakka (exact sab se upar). */
function editDist(a,b){
  var m=a.length,n=b.length;
  if(Math.abs(m-n)>2)return 99;
  var d=[],i,j;
  for(i=0;i<=m;i++){d[i]=[i]}
  for(j=0;j<=n;j++)d[0][j]=j;
  for(i=1;i<=m;i++)for(j=1;j<=n;j++){
    var cost=a.charAt(i-1)===b.charAt(j-1)?0:1;
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+cost);
    if(i>1&&j>1&&a.charAt(i-1)===b.charAt(j-2)&&a.charAt(i-2)===b.charAt(j-1))
      d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1); /* ultay harf: cra -> car */
  }
  return d[m][n];
}
function isSubseq(t,w){
  var i=0;
  for(var j=0;j<w.length&&i<t.length;j++)if(w.charAt(j)===t.charAt(i))i++;
  return i===t.length;
}
function wordMatchScore(words,t){
  var best=0;
  for(var i=0;i<words.length;i++){
    var w=words[i];if(!w)continue;
    if(w===t)return 10;
    if(t.length>=2&&w.indexOf(t)===0)best=Math.max(best,8);          /* aadha lafz: ca -> car */
    else if(t.length>=3&&w.indexOf(t)>0)best=Math.max(best,6);       /* beech mein: obil -> mobile */
    else if(t.length>=2&&w.charAt(0)===t.charAt(0)&&w.length<=t.length+(t.length<=3?1:3)&&isSubseq(t,w))
      best=Math.max(best,6);                                          /* harf ghayab: cr -> car */
    else if(t.length>=3&&w.charAt(0)===t.charAt(0)){
      var d=editDist(t,w);
      if(d===1)best=Math.max(best,5);                                 /* ek ghalti: moble */
      else if(d===2&&t.length>=7)best=Math.max(best,4);               /* lambi lafz mein do ghalti; 6 harf par "mobiel" se "model" wala laptop aa jata tha */
    }
  }
  return best;
}
function wordMatch(words,t){return wordMatchScore(words,t)>0}
function searchScore(ad,q){
  var idq=adIdQuery(q);
  if(idq){var no=adNumericId(ad);
    if(no===idq)return 1000;
    if(idq.length>=6&&no.indexOf(idq)===0)return 900;
    return 0}
  var parsed=parsePriceQuery(q);
  var tokens=normTokens(parsed.price?parsed.rest:q);
  var pScore=0;
  if(parsed.price){
    pScore=priceScore(ad,parsed.price);
    if(!pScore)return 0;
  }
  if(!tokens.length)return parsed.price?pScore:1;
  if(!ad._hayWords){
    ad._hayWords=adHaystack(ad).split(" ");
    ad._titleWords=normText(ad.title).split(" ");
    ad._tagWords=normText((ad.tags||[]).join(" ")).split(" ");
  }
  var words=ad._hayWords,titleW=ad._titleWords,tagW=ad._tagWords,
      catW=normText(catById(ad.cat).name+" "+catById(ad.cat).alias).split(" ");
  var score=pScore,missed=0;
  for(var i=0;i<tokens.length;i++){
    var t=tokens[i],base=wordMatchScore(words,t);
    if(!base){missed++;continue}
    score+=base;
    if(wordMatch(titleW,t))score+=5;
    if(wordMatch(tagW,t))score+=4;
    if(ad.cat===t||wordMatch(catW,t))score+=3;
  }
  /* Teen ya zyada lafz hon to ek lafz na mile tab bhi qareebi ad dikhao,
     lekin poori match wali ads hamesha upar rahengi. Ek-do lafz par
     sakhti rehti hai taake ghalat ads na aayen. */
  if(missed){
    if(tokens.length>=3&&missed===1&&score>pScore)return Math.max(1,score-25);
    return 0;
  }
  return score;
}

/* ===== Views / Contacts + Promotion (Ahmed 2026-12-24) =====
   Views = ad khulna, Contacts = Chat / Show phone / Call dabana.
   Sirf seller ko dikhta hai (My Ads, apni ad, apni shop), dusro ko
   nahi — warna jhooti views badhane ka khel shuru ho jata hai.
   Ek banda ek din mein ek hi dafa count: is phone par nishan lag
   jata hai, refresh se views nahi badhte. Seller khud apni ad
   khole to count nahi. Purani ads par views/contacts 0 se shuru.
   Database mein count tabhi save hota hai jab Firestore Rules
   stats-only update (+1) ki ijazat dein — Rules publish na hon to
   count chup chaap ruk jata hai, website kabhi nahi tootti.
   Promotion: promoUntilMs tak ad home/search/category mein upar,
   "Featured" tag ke saath. Location on ho to qareeb tareen pehle
   (Kharadar wale ko Kharadar, phir Lyari, phir Karachi), location
   off ho to apna shehar pehle, phir naye. Barabar doori wale
   promotion ads har refresh par bari bari upar aate hain
   (rotation), taake 300 promotion hon tab bhi sab ko mauqa mile.
   Ek category + shehar mein ek waqt mein had hai, slot full ho to
   naya promotion nahi milta. Free test khatam (Ahmed
   2026-12-27) — promotion sirf payment milne par chalega,
   abhi coming soon hai. */
var PROMO_SLOT_LIMIT=20;
/* Rotation seed din ke hisaab se pakka: reload par Ads near you
   ki tartib nahi badlegi, agle din bari badal jayegi taake sab
   promotion ads ko mauqa mile (Ahmed 2026-12-27). */
var promoSeed=(function(){
  var d=new Date();
  return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
})();
/* Promotion abhi band hai (Ahmed 2026-12-27): free test khatam,
   promotion sirf payment milne par chalega. Payment live honay
   tak koi ad promoUntilMs se Featured/upar nahi hoga — sirf
   admin ki Featured (adminRank) chalti rahegi. */
function isPromoActive(ad,now){
  return false;
}
function isFeaturedAd(ad){
  return !!(ad&&!ad.sold&&(typeof ad.adminRank==="number"||isPromoActive(ad)));
}
function promoDaysLeft(ad){
  var ms=Number(ad&&ad.promoUntilMs)-Date.now();
  return ms>0?Math.max(1,Math.ceil(ms/86400000)):0;
}
function promoUntilText(ad){
  var ms=Number(ad&&ad.promoUntilMs)||0;
  return ms?new Date(ms).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):"";
}
function adStatsText(ad){
  return "Views "+(Number(ad&&ad.views)||0)+" · Contacts "+(Number(ad&&ad.contacts)||0);
}
function promoRotationKey(ad){
  var str=promoSeed+"|"+String(ad&&ad.id),h=2166136261;
  for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
  return h>>>0;
}
/* Promotion ki doori wali patti: chhoti patti = zyada qareeb.
   Asal pin ho to asal doori, pin na ho to area/shehar ka naam —
   jhooti doori kabhi nahi banate. */
function adTimeKey(ad){return Number(ad&&ad.createdMs)||0}
function stableAdTie(a,b){
  return adTimeKey(b)-adTimeKey(a)||(a.hrs||0)-(b.hrs||0)
    ||String(a.id).localeCompare(String(b.id));
}
function stableOwnPin(ad){
  return typeof ownExactLatLng==="function"?ownExactLatLng(ad):null;
}
function stableDistBucket(ad){
  var pin=stableOwnPin(ad);
  var km=distKm(state.lat,state.lng,pin?pin.lat:ad.lat,pin?pin.lng:ad.lng);
  return Math.floor((isFinite(km)?km:9999)/0.5);
}
function promoTier(ad){
  if(state.located){
    var ex=stableOwnPin(ad);
    if(ex){
      var km=distKm(state.lat,state.lng,ex.lat,ex.lng);
      if(km<=2)return 0;
      if(km<=5)return 1;
      if(km<=10)return 2;
      if(km<=25)return 3;
      return ad.city===state.city?4:6;
    }
    if(state.area&&normText(ad.area)===normText(state.area))return 1;
    return ad.city===state.city?4:6;
  }
  if(state.area&&normText(ad.area)===normText(state.area))return 0;
  return ad.city===state.city?1:3;
}
function comparePromoAds(x,y){
  /* Admin ki upar ki hui ad sab se pehle, admin wali tartib mein */
  var xr=(typeof x.ad.adminRank==="number")?x.ad.adminRank:null,
      yr=(typeof y.ad.adminRank==="number")?y.ad.adminRank:null;
  if(xr!==null||yr!==null){
    if(xr===null)return 1;
    if(yr===null)return -1;
    if(xr!==yr)return xr-yr;
  }
  if(state.q&&y.score!==x.score)return y.score-x.score;
  var tx=promoTier(x.ad),ty=promoTier(y.ad);
  if(tx!==ty)return tx-ty;
  /* Ek hi patti mein asal doori, phir rotation (har refresh par
     dusra upar), phir naya ad pehle */
  if(state.located){
    var ex=stableOwnPin(x.ad),ey=stableOwnPin(y.ad);
    if(!!ex!==!!ey)return ex?-1:1;
    if(ex&&ey){
      var dd=stableDistBucket(x.ad)-stableDistBucket(y.ad);
      if(dd)return dd;
    }
  }
  var rk=promoRotationKey(x.ad)-promoRotationKey(y.ad);
  if(rk)return rk;
  return stableAdTie(x.ad,y.ad);
}
function statDayKey(){
  var d=new Date();
  return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
}
function countAdStat(ad,field){
  if(!ad||!ad.id||ad.sold)return;
  if(state.user&&ad.sellerUid&&ad.sellerUid===state.user.uid)return;
  var key="ts-stat-"+field+"-"+String(ad.id)+"-"+statDayKey();
  try{if(localStorage.getItem(key))return}catch(e){}
  var done=function(ok){
    if(!ok)return;
    try{localStorage.setItem(key,"1")}catch(e){}
    ad[field]=(Number(ad[field])||0)+1;
  };
  ensureFirebase().then(function(){
    if(!fbDb||!window.firebase)return;
    var data={};data[field]=firebase.firestore.FieldValue.increment(1);
    data.updatedAt=firebase.firestore.FieldValue.serverTimestamp();
    return fbDb.collection("ads").doc(String(ad.id)).update(data);
  }).then(function(){done(true)}).catch(function(){
    /* Rules abhi stats update nahi dete ya net band hai — count
       ruk gaya, lekin ad/chat/call bilkul nahi rukega. Nishan
       nahi lagta, taake Rules publish hone ke baad wahi banda
       usi din count ho sake. */
  });
}
function countAdView(ad){countAdStat(ad,"views")}
function countAdContact(ad){countAdStat(ad,"contacts")}
var searchOutsideCat=false;
function filteredAds(skipFilters){
  /* Ahmed 2026-12-25: category ke andar search par us category mein
     result na mile to poori site mein dhoondo — visitor ko 0 result
     dekh kar ye na lage ke cheez site par hai hi nahi. Upar saaf
     likha aayega ke result doosri category se hai. */
  var list=collectFilteredAds(skipFilters,false);
  searchOutsideCat=false;
  if(!list.length&&state.q&&state.cat!=="all"){
    var outside=collectFilteredAds(skipFilters,true);
    /* Ahmed 2026-12-26: price/filter user ne khud lagaya ho to
       fallback usay kabhi saaf nahi karega — Max 2,000 par Rs 3,000
       wala ad dikhana ghalat hai. Nayi search par purane filter
       runSearch saaf karta hai, render nahi. */
    if(outside.length){searchOutsideCat=true;return outside}
  }
  return list;
}
function collectFilteredAds(skipFilters,ignoreCat){
  var scored=[];
  ADS.forEach(function(ad){
    /* Suspended/locked/deleted seller ki ads home/search mein nahi aati.
       Admin ko panel mein phir bhi dikhti hain (wahan alag list hai). */
    if(sellerBlocked(ad.sellerUid)&&!isAdmin())return;
    if(!ignoreCat&&state.cat!=="all"&&ad.cat!==state.cat&&!(state.cat==="cars"&&(ad.cat==="bikes"||ad.cat==="vehicleparts"))&&!adIdQuery(state.q))return;
    var sc=state.q?searchScore(ad,state.q):1;
    if(state.q&&!sc)return;
    if(!skipFilters&&filtersActive()&&!filterMatch(ad))return;
    scored.push({ad:ad,score:sc});
  });
  scored.sort(function(x,y){
    if(!!x.ad.sold!==!!y.ad.sold)return x.ad.sold?1:-1;   /* sold ads sab se peeche */
    var xf=isFeaturedAd(x.ad),yf=isFeaturedAd(y.ad);
    if(xf!==yf)return xf?-1:1;  /* promotion/admin featured ad sab se upar */
    if(xf&&yf)return comparePromoAds(x,y);
    if(state.q&&y.score!==x.score)return y.score-x.score;   /* best match first */
    var a=x.ad,b=y.ad;
    if(state.sort==="low")return a.price-b.price||stableAdTie(a,b);
    if(state.sort==="high")return b.price-a.price||stableAdTie(a,b);
    if(state.sort==="trust")return shopTrustScore(b)-shopTrustScore(a)||stableDistBucket(a)-stableDistBucket(b)||stableAdTie(a,b);
    if(state.sort==="new")return stableAdTie(a,b);
    /* GPS on ho to asal pin wali ads pehle, exact doori ki tartib mein;
       bina pin wali us ke baad (centre se jhooti doori ki tartib nahi). */
    if(state.located){
      var ea=stableOwnPin(a),eb=stableOwnPin(b);
      if(!!ea!==!!eb)return ea?-1:1;
      if(ea&&eb)return stableDistBucket(a)-stableDistBucket(b)||stableAdTie(a,b);
      return stableAdTie(a,b)}
    /* Reload par order pakka: GPS ki chhoti harkat aur seller
       profile pin dair se aana tartib nahi badlega. Doori aadha
       kilometre ki patti mein, phir asal created time aur id. */
    return stableDistBucket(a)-stableDistBucket(b)||stableAdTie(a,b)});
  return scored.map(function(x){return x.ad});
}
function photoTagHTML(ad){
  if(ad.photoSource==="live"||ad.live)return '<span class="pic-chip is-live" title="Live picture taken with the camera">● Live pic</span>';
  if(ad.photoSource==="upload")return '<span class="pic-chip" title="Picture uploaded from gallery/computer">Uploaded pic</span>';
  return ""}
/* ===== Category ke hisaab se extra detail (Ahmed 2026-12-23) =====
   Car: brand/model/saal/kilometre/fuel/gear. Bike: brand/model/saal/
   kilometre. Mobile: brand/model/storage/RAM/PTA. Property: type/
   size/kamre/bathroom. Seller Sell form mein bharta hai, ad ke saath
   specs mein save hota hai, card aur ad page par dikhta hai. Purani
   ads jin mein specs nahi, un par sirf wahi detail aati hai jo seller
   ne title/description mein asal likhi ho — khaali jagah kabhi nahi,
   jhooti detail kabhi nahi. Copy nahi, apna saaf system hai. */
var SPEC_FIELDS={
 cars:[
  {k:"brand",label:"Brand",type:"select",opts:["Toyota","Honda","Suzuki","Kia","Hyundai","Daihatsu","Nissan","Mitsubishi","Changan","Other"]},
  {k:"model",label:"Model",ph:"e.g. Corolla GLi"},
  {k:"year",label:"Model year",type:"year",ph:"e.g. 2019"},
  {k:"km",label:"Kilometres driven",type:"number",ph:"e.g. 85000"},
  {k:"fuel",label:"Fuel",type:"select",opts:["Petrol","Diesel","CNG","Hybrid","Electric"]},
  {k:"gear",label:"Gear",type:"select",opts:["Automatic","Manual"]}],
 bikes:[
  {k:"brand",label:"Brand",type:"select",opts:["Honda","Yamaha","Suzuki","Road Prince","Unique","Other"]},
  {k:"model",label:"Model",ph:"e.g. CG 125"},
  {k:"year",label:"Model year",type:"year",ph:"e.g. 2021"},
  {k:"km",label:"Kilometres driven",type:"number",ph:"e.g. 12000"}],
 mobiles:[
  {k:"brand",label:"Brand",type:"select",opts:["Apple","Samsung","Infinix","Tecno","Vivo","Oppo","Xiaomi","Realme","Huawei","Nokia","Other"]},
  {k:"model",label:"Model",ph:"e.g. iPhone 13 / Galaxy A54"},
  {k:"storage",label:"Storage",type:"select",opts:["32 GB","64 GB","128 GB","256 GB","512 GB","1 TB"]},
  {k:"ram",label:"RAM",type:"select",opts:["2 GB","3 GB","4 GB","6 GB","8 GB","12 GB","16 GB"]},
  {k:"pta",label:"PTA status",type:"select",opts:["PTA Approved","Non-PTA"]}],
 property:[
  {k:"ptype",label:"Property type",type:"select",opts:["Flat","House","Plot","Portion","Shop","Office","Room"]},
  {k:"size",label:"Size",ph:"e.g. 120 sq yd / 10 marla / 1000 sq ft"},
  {k:"beds",label:"Bedrooms",type:"select",opts:["Studio","1","2","3","4","5","6+"]},
  {k:"baths",label:"Bathrooms",type:"select",opts:["1","2","3","4","5+"]}]
};
var SPEC_KEYS=["brand","model","year","km","fuel","gear","storage","ram","pta","ptype","size","beds","baths"];
function sanitizeSpecs(d){
  var out={};
  if(!d||typeof d!=="object")return out;
  SPEC_KEYS.forEach(function(k){
    var v=d[k];
    if(v===null||v===undefined||v==="")return;
    if(k==="year"||k==="km"){var n=Math.round(Number(String(v).replace(/,/g,"")));if(n>0)out[k]=n;return}
    v=String(v).trim().slice(0,60);if(v)out[k]=v;
  });
  return out;
}
/* Ad ki asal detail: pehle seller ke bhare hue specs, purani ads par
   legacy fields, phir title/description mein likhi hui saaf detail. */
function adSpecs(ad){
  var sp=sanitizeSpecs(ad&&ad.specs);
  if(!ad)return sp;
  if(!sp.year&&ad.vehYear)sp.year=Math.round(Number(ad.vehYear))||sp.year;
  if(!sp.km&&ad.vehKm)sp.km=Math.round(Number(String(ad.vehKm).replace(/,/g,"")))||sp.km;
  if(!sp.fuel&&ad.vehFuel)sp.fuel=String(ad.vehFuel);
  if(!sp.gear&&ad.vehGear)sp.gear=String(ad.vehGear);
  var text=" "+(ad.title||"")+" "+(ad.desc||"")+" "+((ad.tags||[]).join(" "))+" ";
  if(ad.cat==="cars"||ad.cat==="bikes"){
    if(!sp.year){var y=(text.match(/\b(19[8-9]\d|20[0-4]\d)\b/)||[])[1];if(y)sp.year=Number(y)}
    if(!sp.km){var km=(text.match(/([\d,]{3,})\s*km\b/i)||[])[1];if(km)sp.km=Number(km.replace(/,/g,""))||sp.km}
    if(!sp.fuel){var f=(text.match(/\b(petrol|diesel|cng|hybrid|electric)\b/i)||[])[1];
      if(f)sp.fuel=f.charAt(0).toUpperCase()+f.slice(1).toLowerCase()}
    if(ad.cat==="cars"&&!sp.gear){var g=(text.match(/\b(automatic|manual)\b/i)||[])[1];
      if(g)sp.gear=g.charAt(0).toUpperCase()+g.slice(1).toLowerCase()}
  }
  if(ad.cat==="mobiles"&&!sp.pta){
    if(/\bnon[-\s]?pta\b/i.test(text))sp.pta="Non-PTA";
    else if(/\bpta\s*approved\b/i.test(text))sp.pta="PTA Approved";
  }
  return sp;
}
function specValueText(k,v){
  if(v===null||v===undefined||v==="")return "";
  if(k==="km"){var n=Number(v);return n>0?n.toLocaleString("en-US")+" km":""}
  if(k==="beds")return v==="Studio"?"Studio":v+(v==="1"?" Bedroom":" Bedrooms");
  if(k==="baths")return v+(v==="1"?" Bathroom":" Bathrooms");
  return String(v);
}
/* Ad page Details table ke liye [label, value] jode, category ki tartib mein. */
function specPairs(ad){
  var fields=SPEC_FIELDS[ad&&ad.cat];if(!fields)return [];
  var sp=adSpecs(ad),out=[];
  fields.forEach(function(f){
    var t=specValueText(f.k,sp[f.k]);
    if(t)out.push([f.label,t]);
  });
  return out;
}
/* Card ki ek detail line: brand/model title mein hota hai, is liye card
   par saal/kilometre/fuel/gear ya storage/RAM/PTA ya size/kamre.
   Kuch na mile to line aati hi nahi — khaali jagah nahi. */
function cardDetailText(ad){
  if(!ad||!SPEC_FIELDS[ad.cat])return "";
  var sp=adSpecs(ad),keys;
  if(ad.cat==="cars")keys=["year","km","fuel","gear"];
  else if(ad.cat==="bikes")keys=["year","km"];
  else if(ad.cat==="mobiles")keys=["storage","ram","pta"];
  else keys=["size","beds","baths"];
  var parts=[];
  keys.forEach(function(k){var t=specValueText(k,sp[k]);if(t)parts.push(t)});
  if(!parts.length&&(sp.brand||sp.model))
    parts.push([sp.brand,sp.model].filter(Boolean).join(" "));
  return parts.slice(0,4).join(" · ");
}
/* Sell form mein category badalte hi usi category ke khane aa jate hain.
   Likhi hui detail yaad rehti hai, category idhar udhar karne se nahi urti. */
function renderSellSpecs(){
  var box=$("sellSpecs");if(!box)return;
  var cat=$("sCat")?$("sCat").value:"";
  var fields=SPEC_FIELDS[cat];
  if(!fields){box.className="sell-specs hidden";box.innerHTML="";return}
  var saved=state.sellSpecs||{};
  var years="",nowY=new Date().getFullYear();
  box.className="sell-specs";
  box.innerHTML='<div class="sell-specs-head"><b>'+esc(catById(cat).name)+' details</b>'
    +'<small>Optional — skip anything you do not know. Your ad will still post.</small></div>'
    +'<div class="sell-specs-grid">'
    +fields.map(function(f){
      var val=saved[f.k]!==undefined?saved[f.k]:"";
      var input;
      if(f.type==="select"){
        input='<select class="inp" data-spec="'+f.k+'" onchange="sellSpecInput(this)">'
          +'<option value="">Select</option>'
          +f.opts.map(function(o){return '<option'+(String(val)===o?" selected":"")+'>'+esc(o)+'</option>'}).join("")
          +'</select>';
      }else if(f.type==="year"){
        years='<option value="">Select year</option>';
        for(var y=nowY+1;y>=1980;y--)years+='<option'+(String(val)===String(y)?" selected":"")+'>'+y+'</option>';
        input='<select class="inp" data-spec="'+f.k+'" onchange="sellSpecInput(this)">'+years+'</select>';
      }else{
        input='<input class="inp" data-spec="'+f.k+'" '+(f.type==="number"?'type="number" min="0" inputmode="numeric"':'type="text" maxlength="60"')
          +' placeholder="'+esc(f.ph||"")+'" value="'+esc(val)+'" oninput="sellSpecInput(this)">';
      }
      return '<div class="sell-spec"><label class="f">'+esc(f.label)+'&nbsp;<span class="opt-word">(optional)</span></label>'+input+'</div>';
    }).join("")
    +'</div>';
}
function sellSpecInput(el){
  if(!el||!el.getAttribute)return;
  state.sellSpecs=state.sellSpecs||{};
  state.sellSpecs[el.getAttribute("data-spec")]=el.value;
}
/* Publish ke waqt sirf maujooda category ke bhare hue khane jate hain.
   Ghalat saal/kilometre par saaf error, ad ruk jata hai. */
function collectSellSpecs(){
  var cat=$("sCat")?$("sCat").value:"";
  var fields=SPEC_FIELDS[cat];if(!fields)return {};
  var out={},nowY=new Date().getFullYear();
  for(var i=0;i<fields.length;i++){
    var f=fields[i],el=document.querySelector('[data-spec="'+f.k+'"]');
    var v=el?String(el.value||"").trim():"";
    if(!v)continue;
    if(f.k==="year"){
      var y=Math.round(Number(v));
      if(!(y>=1980&&y<=nowY+1))return {error:"Choose a correct model year, e.g. 2019."};
      out.year=y;
    }else if(f.k==="km"){
      var km=Math.round(Number(v.replace(/,/g,"")));
      if(!(km>=0&&km<=2000000))return {error:"Write correct kilometres driven, e.g. 85000."};
      if(km>0)out.km=km;
    }else out[f.k]=v.slice(0,60);
  }
  return out;
}

