/* Location, search and routing. */
"use strict";
/* Location */
var CITY_AREAS={
 Karachi:["Agra Taj Colony","Ahsanabad","Airport","Akhtar Colony","Al-Falah Society","Ancholi","Aram Bagh","Askari","Azizabad","Bahadurabad","Bahria Town Karachi","Baldia Town","Bath Island","Bhittai Colony","Bin Qasim","Boat Basin","Burns Road","Cantt","Chakiwara","Civil Lines","Clifton","Dalmia","Defence View","DHA","DHA City Karachi","Drigh Road","Federal B Area","Ferozabad","Garden East","Garden West","Gizri","Golimar","Gulberg","Gulistan-e-Johar","Gulshan-e-Hadeed","Gulshan-e-Iqbal","Gulshan-e-Maymar","Gulzar-e-Hijri","Hawksbay","Ibrahim Hyderi","Jamshed Quarters","Jamshed Town","Jodia Bazaar","Kala Board","Kalakot","Karsaz","Keamari","Kharadar","Khokhrapar","Korangi","Korangi Industrial Area","Landhi","Lea Market","Liaquatabad","Lyari","Mahmoodabad","Malir","Malir Cantt","Manora","Mauripur","Mithadar","Model Colony","Mominabad","Naya Nazimabad","Nazimabad","New Karachi","North Karachi","North Nazimabad","Orangi Town","Paposh Nagar","PECHS","PIB Colony","Punjab Colony","Qayyumabad","Quaidabad","Ranchore Line","Rizvia Society","Saddar","Safoora Goth","Saudabad","Scheme 33","Sea View","Shadman Town","Shah Faisal Colony","Shah Latif Town","Sher Shah","SITE","Sohrab Goth","Soldier Bazaar","Surjani Town","Tariq Road","Teen Hatti","Usmanabad","Zamzama"],
 Lahore:["Airport","Allama Iqbal Town","Anarkali","Askari","Baghbanpura","Bahria Orchard","Bahria Town","Barki","Bedian Road","Bhatta Chowk","Cavalry Ground","Chung","Chungi Amar Sidhu","Data Darbar","Davis Road","DHA","DHA Rahbar","EME Society","Faisal Town","Fatehgarh","Ferozepur Road","Garden Town","Garhi Shahu","Green Town","Gulberg","Gulshan-e-Ravi","Harbanspura","Ichhra","Islampura","Jallo","Johar Town","Kahna","Kot Lakhpat","Lake City","Lal Pul","Liberty Market","Lower Mall","Mall Road","Misri Shah","Model Town","Mozang","Muslim Town","Nawankot","New Muslim Town","Nishtar Colony","PCSIR Society","Raiwind","Ravi Road","Sabzazar","Samanabad","Sanda","Shadbagh","Shadman","Shahdara","Shalamar","Sui Gas Society","Super Town","Thokar Niaz Beg","Township","Upper Mall","Valencia Town","Wagah","Wahdat Colony","Walled City","Walton","Wapda Town","Youhanabad"],
 Islamabad:["B-17","B-18","Bahria Enclave","Bahria Town","Bani Gala","Blue Area","C-14","C-15","C-16","C-17","C-18","Chak Shahzad","D-12","D-13","D-17","D-18","DHA Islamabad","Diplomatic Enclave","E-10","E-11","E-12","E-13","E-14","E-15","E-16","E-17","E-7","E-8","E-9","F-10","F-11","F-12","F-13","F-14","F-15","F-16","F-17","F-5","F-6","F-7","F-8","F-9","Faizabad","G-10","G-11","G-12","G-13","G-14","G-15","G-16","G-17","G-5","G-6","G-7","G-8","G-9","Golra Sharif","Gulberg Greens","Gulberg Residencia","H-10","H-11","H-12","H-13","H-14","H-15","H-16","H-17","H-8","H-9","I-10","I-11","I-12","I-13","I-14","I-15","I-16","I-17","I-18","I-8","I-9","Jinnah Garden","Khanna Pul","Korang Town","Media Town","Naval Anchorage","Park View City","PWD Housing Society","Red Zone","River Garden","Shahzad Town","Soan Garden","Tarnol"],
 Rawalpindi:["Adiala Road","Airport Housing Society","Askari","Ayub Park","Bahria Town","Baraf Khana Chowk","Bhabra Bazaar","Chaklala","Chaklala Scheme","Chakra","Chakri Road","Chungi No 22","Committee Chowk","Dhamial","Dhoke Hassu","Dhoke Kala Khan","Dhoke Syedan","Faisal Colony","Fizaia Colony","Ganjmandi","Girja Road","GT Road","Gulbahar Scheme","Gulraiz Housing Scheme","Gulshan Abad","Gulzar-e-Quaid","IJP Road","Judicial Colony","Khanna Pul","Khayaban-e-Sir Syed","Lalazar","Liaquat Bagh","Mareer Chowk","Media Town","Misrial Road","Morgah","Murree Road","Muslim Town","Nawaz Colony","New Lalazar","Officer Colony","Peer Wadhai","Peshawar Road","PWD Housing Society","Raja Bazaar","Range Road","Rawat","Saddar","Sadiqabad","Satellite Town","Shalley Valley","Sher Zaman Colony","Sohan","Tahli Mohri","Tench Bhatta","Tulsa Road","Urdu Bazaar","Wakeel Colony","Westridge"],
 Faisalabad:["Abdullahpur","Ahmad Nagar","Amin Town","Aminpur Bangla","Batala Colony","Canal Road","Chak Jhumra","D Ground","Dijkot","Eden Gardens","Ghulam Muhammad Abad","Gulberg","Gulistan Colony","Hajveri Town","Jaranwala Road","Jhang Road","Jinnah Colony","Kashmir Road","Khayaban Colony","Khurrianwala","Kohinoor City","Lasani Town","Madina Town","Makkuana","Manawala","Mansoorabad","Millat Town","Model City","Muslim Town","Narwala Road","Nishatabad","Painsra","Peoples Colony","Raza Abad","Samanabad","Samundri Road","Sargodha Road","Satiana Road","Shadab Colony","Sheikhupura Road","Sir Syed Town","Susan Road","Wapda City","Warispura"],
 Multan:["Abdali Road","Adam Town","Ameerabad","Askari","Bahawalpur Road","Basti Malook","Bosan Road","Buch Villas","Cantt","Chungi No 6","Chungi No 9","DHA Multan","Eidgah","Garden Town","Ghanta Ghar","Gulgasht Colony","Gulistan Colony","Hassan Parwana Colony","Hussain Agahi","Jalalabad","Kachehri Road","Khanewal Road","Khuni Burj","MDA Colony","Model Town","Mumtazabad","New Multan","Nishtar Road","Officer Colony","Old Shujabad Road","Peer Khursheed Colony","Qasim Bela","Rashidabad","Royal Orchard","Sabzazar Colony","Shah Rukn-e-Alam","Shamsabad","Sher Shah Road","Shujabad Road","Suraj Miani","Tareen Colony","Vehari Road","Wapda Town","Zakariya Town"],
 Peshawar:["Abdara Road","Achini","Afghan Colony","Arbab Road","Badaber","Bana Mari","Board Bazaar","Cantt","Charsadda Road","Chowk Yadgar","Dalazak Road","Danishabad","Defence Colony","Faqirabad","Ganj","Ghanta Ghar","Gor Gathri","Gulbahar","Haji Camp","Hashtnagri","Hayatabad","Inqilab Road","Jamrud Road","Karkhano Market","Khalid Bin Walid Road","Kohat Road","Kohati Gate","Lahori Gate","Namak Mandi","Nasir Bagh Road","Nauthia","Old Bara Road","Pajagi Road","Qissa Khwani Bazaar","Rahatabad","Regi Model Town","Ring Road","Saddar","Sarband","Sethi Town","Shaheen Town","Shami Road","Sufaid Dheri","Tehkal","University Road","University Town","Warsak Road","Yakatoot","Zaryab Colony"],
 Hyderabad:["Abdullah Garden","Alamdar Chowk","American Quarters","Auto Bhan Road","Bhitai Nagar","Cantt","Citizen Colony","Cloth Market","Defence","Doctor Line","GOR Colony","Gulistan-e-Sajjad","Hala Naka","Hirabad","Hussainabad","Hyderabad City","Jamshoro Road","Kohsar","Latifabad","Liaquat Colony","Market Tower","Mehran University","Mirpurkhas Road","Naseem Nagar","Old City","Paretabad","Phuleli","Qasim Chowk","Qasimabad","Railway Colony","Resham Bazaar","Saddar","Sakhi Pir","Shah Latif Town","Shahi Bazaar","Site Area","Station Road","Tando Jam","Tando Muhammad Khan Road","Tilak Incline","Tower Market","Wadhu Wah Road","Zeal Pak Colony"],
 Quetta:["Airport Road","Alamdar Road","Arbab Town","Askari","Brewery Road","Cantt","Chaman Phatak","Chiltan Housing Scheme","Eastern Bypass","GOR Colony","Hazara Town","Jinnah Road","Jinnah Town","Kandahari Bazaar","Killi Deba","Killi Ismail","Killi Shabo","Liaquat Bazaar","Marriabad","Mastung Road","Mission Road","Model Town","Nawa Killi","Patel Bagh","Quarry Road","Sabzal Road","Samungli Road","Sariab Road","Satellite Town","Shahbaz Town","Shaldara","Spinny Road","Suraj Ganj Bazaar","Toghi Road","Western Bypass","Zarghoon Road"],
 Gujranwala:["Alam Chowk","Allama Iqbal Town","Aroop Town","Baghbanpura","Canal View","Cantt","Citi Housing","Civil Lines","DC Colony","Eminabad","Ferozwala Road","Garjakh","Ghakhar Mandi","Gill Road","Gondlanwala Road","GT Road","Gulshan Colony","Hafizabad Road","Jinnah Road","Johar Town","Kangniwala","Khiali","Model Town","Muhafiz Town","Muslim Town","Nowshera Road","Pasrur Road","Peoples Colony","Qila Didar Singh","Rahwali Cantt","Satellite Town","Shalimar Town","Sheikhupura Road","Sialkot Road","Trust Plaza","Wapda Town","Wazirabad Road"],
 Sialkot:["Abbott Road","Adalat Garh","Aimnabad Road","Allama Iqbal Chowk","Cantt","Citi Housing","Daska Road","Defence Road","Fatehgarh","Ghala Mandi","Gohadpur","Hajipura","Imam Sahib","Kashmir Road","Khadim Ali Road","Kotli Loharan","Model Town","Muradpur","Neka Pura","Paris Road","Pasrur Road","Pura Heeran","Rangpura","Sambrial","Shahabpura","Sialkot City","Small Industrial Estate","Sublime Chowk","Tariq Road","Ugoki","Wazirabad Road"]
};
/* Search */
var locCityView="";
function locationListHTML(q){
  q=normText(q||"");
  if(q){
    var hits='<button type="button" class="loc-item loc-all" data-loc="pick" data-city="Pakistan" data-area=""><span>Pakistan</span><small> All cities</small></button>';
    var found=0;
    Object.keys(CITIES).forEach(function(city){
      if(normText(city).indexOf(q)>=0){found++;
        hits+='<button type="button" class="loc-item loc-city" data-loc="areas" data-city="'+esc(city)+'"><span>'+esc(city)+'</span><small> '+(CITY_AREAS[city]||[]).length+' areas \u203a</small></button>';}
      (CITY_AREAS[city]||[]).forEach(function(a){
        if(normText(a).indexOf(q)>=0){found++;
          hits+='<button type="button" class="loc-item loc-area" data-loc="pick" data-city="'+esc(city)+'" data-area="'+esc(a)+'"><span>'+esc(a)+'</span><small> '+esc(city)+'</small></button>';}
      });
    });
    return found?hits:'<div class="loc-empty">No city or area matches. Try Karachi, Lahore or Islamabad.</div>';
  }
  if(locCityView&&CITIES[locCityView]){
    var city=locCityView;
    var html='<button type="button" class="loc-item loc-back" data-loc="back"><span>← All cities</span><small> Pakistan</small></button>'
      +'<button type="button" class="loc-item loc-all" data-loc="pick" data-city="'+esc(city)+'" data-area=""><span>All '+esc(city)+'</span><small> Whole city</small></button>';
    (CITY_AREAS[city]||[]).forEach(function(a){
      html+='<button type="button" class="loc-item loc-area" data-loc="pick" data-city="'+esc(city)+'" data-area="'+esc(a)+'"><span>'+esc(a)+'</span><small> '+esc(city)+'</small></button>';
    });
    return html;
  }
  var out='<button type="button" class="loc-item loc-all" data-loc="pick" data-city="Pakistan" data-area=""><span>Pakistan</span><small> All cities</small></button>';
  Object.keys(CITIES).forEach(function(city){
    out+='<button type="button" class="loc-item loc-city" data-loc="areas" data-city="'+esc(city)+'"><span>'+esc(city)+'</span><small> '+(CITY_AREAS[city]||[]).length+' areas ›</small></button>';
  });
  return out;
}
function showLocationAreas(city){
  locCityView=city;
  var panel=$("locPanel");if(panel)panel.scrollTop=0;
  var inp=$("locSearch");if(inp)inp.value="";
  var list=$("locList");if(list)list.innerHTML=locationListHTML("");
  var head=$("locPanelTitle");if(head)head.textContent=city+" — choose area";
}
function showLocationCities(){
  locCityView="";
  var panel=$("locPanel");if(panel)panel.scrollTop=0;
  var inp=$("locSearch");if(inp)inp.value="";
  var list=$("locList");if(list)list.innerHTML=locationListHTML("");
  var head=$("locPanelTitle");if(head)head.textContent="Choose location";
}
function toggleLocationPanel(e){
  if(e)e.stopPropagation();
  var panel=$("locPanel");if(!panel)return;
  var open=panel.classList.toggle("hidden")===false;
  var btn=$("locBtn");if(btn)btn.setAttribute("aria-expanded",open?"true":"false");
  if(open){locCityView="";var _h=$("locPanelTitle");if(_h)_h.textContent="Choose location";$("locList").innerHTML=locationListHTML("");
    var inp=$("locSearch");if(inp){inp.value="";if(!window.matchMedia||!window.matchMedia("(pointer:coarse)").matches)setTimeout(function(){inp.focus()},50)}}
}
function closeLocationPanel(){
  var panel=$("locPanel");if(panel)panel.classList.add("hidden");
  var btn=$("locBtn");if(btn)btn.setAttribute("aria-expanded","false");
}
function filterLocations(q){var list=$("locList");if(list)list.innerHTML=locationListHTML(q)}
function pickLocation(city,area){
  closeLocationPanel();
  if(city==="Pakistan"){
    state.city="Karachi";state.area="";state.located=false;
    $("locLabel").textContent="Pakistan";
    updateLocMini();
    state.q="";syncSearchInputs("");
    if(isResultsRoute())navigate(resultsRoute(state.cat,""));else renderAds();
    renderShops();
    toast("Showing ads from all Pakistan");
    return;
  }
  setCity(city);
  state.area=area||"";
  if(area){
    $("locLabel").textContent=area;
    runSearch(area);
    toast("Showing ads near "+area+", "+city);
  }else{
    $("locLabel").textContent=city;
    state.q="";syncSearchInputs("");
    if(isResultsRoute())navigate(resultsRoute(state.cat,""));else renderAds();
    toast("Showing ads in "+city);
  }
}
/* Location */
document.addEventListener("click",function(e){
  var item=e.target&&e.target.closest?e.target.closest("#locList [data-loc]"):null;
  if(item){
    e.stopPropagation();
    var act=item.getAttribute("data-loc"),city=item.getAttribute("data-city")||"",area=item.getAttribute("data-area")||"";
    if(act==="areas")showLocationAreas(city);
    else if(act==="back")showLocationCities();
    else if(act==="pick")pickLocation(city,area);
    return;
  }
  var panel=$("locPanel");
  if(panel&&!panel.classList.contains("hidden")&&e.target.closest&&document.contains(e.target)
     &&!e.target.closest("#locPanel,#locBtn"))closeLocationPanel();
  var menu=$("sortMenu");
  if(menu&&!menu.classList.contains("hidden")&&e.target.closest
     &&!e.target.closest("#sortMenu,#sortBtn"))closeSortMenu();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){closeSortMenu();closeLocationPanel();closeFilterPanel()}});
var shopQuery="";
var shopCityFilter="",shopCatFilter="",shopSortMode="near";
function setShopFilter(kind,value){
  if(kind==="city")shopCityFilter=value||"";
  else if(kind==="cat")shopCatFilter=value||"";
  else if(kind==="sort")shopSortMode=value==="top"?"top":"near";
  renderShops("shopsDirGrid");
}
function clearShopFilters(){shopCityFilter="";shopCatFilter="";shopSortMode="near";applyShopSearch("");if(currentRoute().name==="shops")showShopsDirectory()}
function shopStarsHTML(s){
  if(!(s.ratingCount>0))return '<span class="shop-stars none">No ratings yet</span>';
  var avg=(Number(s.ratingSum)||0)/s.ratingCount,full=Math.round(avg),out="";
  for(var i=1;i<=5;i++)out+='<span class="'+(i<=full?"on":"")+'">\u2605</span>';
  return '<span class="shop-stars" aria-label="'+avg.toFixed(1)+' out of 5 stars">'+out+' <b>'+avg.toFixed(1)+'</b></span>';
}
function shopSearchTokens(q){
  return normTokens(q||"").filter(function(t){
    return ["shop","shops","dukaan","dukan","near","nearby","qareeb","qareebi"].indexOf(t)<0;
  });
}
function shopMatchesQuery(sh,q){
  var tokens=shopSearchTokens(q);
  if(!tokens.length)return true;
  var parts=[sh.name,sh.cat,sh.area,sh.city,sh.addr];
  CATS.forEach(function(c){
    if(normText(sh.cat)===normText(c.id)||normText(sh.cat)===normText(c.name))parts.push(c.name+" "+c.alias);
  });
  ADS.forEach(function(ad){
    if(ad.sellerUid===sh.uid&&!ad.sold){
      var c=catById(ad.cat);
      parts.push(ad.title+" "+(c?c.name+" "+c.alias:"")+" "+ad.area+" "+ad.city);
    }
  });
  var words=normText(parts.join(" ")).split(" ").filter(Boolean);
  return tokens.every(function(t){return words.some(function(w){return w===t||(t.length>=3&&w.indexOf(t)===0)||(t.length>=5&&w.charAt(0)===t.charAt(0)&&editDist(t,w)<=1)})});
}
function applyShopSearch(q){
  shopQuery=String(q||"").trim();
  ["shopSearch","shopSearchDir"].forEach(function(id){
    var input=$(id);if(input&&input.value!==shopQuery)input.value=shopQuery;
  });
  renderShops();renderShops("shopsDirGrid");
}
var shopSearchTimer=null;
function liveShopSearch(input){
  clearTimeout(shopSearchTimer);
  var q=input?input.value:"";
  shopSearchTimer=setTimeout(function(){applyShopSearch(q)},180);
}
function doShopSearch(e,form){
  e.preventDefault();
  var input=form?form.querySelector("input[type=search]"):null;
  applyShopSearch(input?input.value:"");
  var grid=$("shopsDirGrid")&&!$("view-page").classList.contains("hidden")?$("shopsDirGrid"):$("shopsGrid");
  if(grid)grid.scrollIntoView({behavior:"smooth",block:"start"});
  return false;
}
function clearShopSearch(){applyShopSearch("")}
function renderShops(gridId){
  var grid=$(gridId||"shopsGrid");if(!grid)return;
  SHOPS.forEach(function(sh){ensureProfile(sh.uid,{name:sh.name,photoURL:sh.photoURL||""})});
  var allVisibleShops=SHOPS.filter(function(sh){return isAdmin()||!sellerBlocked(sh.uid)});
  var isDir=(gridId==="shopsDirGrid");
  var visibleShops=shopQuery?allVisibleShops.filter(function(sh){return shopMatchesQuery(sh,shopQuery)}):allVisibleShops;
  if(isDir&&shopCityFilter)visibleShops=visibleShops.filter(function(sh){return normText(sh.city)===normText(shopCityFilter)});
  if(isDir&&shopCatFilter)visibleShops=visibleShops.filter(function(sh){
    if(normText(sh.cat)===normText(shopCatFilter))return true;
    var c=catById(shopCatFilter);
    if(c&&(normText(sh.cat)===normText(c.name)||normText(sh.cat)===normText(c.s)))return true;
    return ADS.some(function(ad){return ad.sellerUid===sh.uid&&!ad.sold&&ad.cat===shopCatFilter});
  });
  if(!visibleShops.length&&!allVisibleShops.length&&!shopsLoaded){
    if(shopsLoadFailed||Date.now()-shopsLoadStarted>9000){
      grid.innerHTML='<div class="empty" style="grid-column:1/-1"><b>Shops could not load</b> '
        +'Check your internet connection, then try again.<br><br>'
        +'<button class="btn primary" onclick="retryShopsLoad()">Try again</button></div>';
    }else{
      grid.innerHTML='<div class="shops-skeleton" style="grid-column:1/-1" role="status" aria-label="Loading shops"><span class="sr-only">Loading shops</span><span></span><span></span><span></span></div>';
      clearTimeout(shopsLoadTimer);
      shopsLoadTimer=setTimeout(function(){renderShops();renderShops("shopsDirGrid")},9500);
    }
    return}
  if(!visibleShops.length&&(shopQuery||(isDir&&(shopCityFilter||shopCatFilter)))&&allVisibleShops.length){grid.innerHTML='<div class="empty" style="grid-column:1/-1"><b>No shops match your search</b> Try a shop name, city or category.<br><br><button class="btn primary" onclick="clearShopFilters()">Clear search and filters</button></div>';return}
  if(!visibleShops.length){grid.innerHTML='<div class="empty" style="grid-column:1/-1"><span class="eic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10 5.5 4h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10v9H4z"/><path d="M9.5 19v-5h5v5"/></svg></span><b> No shops yet — open the first one</b> Shop page, map location and ads included.</div>';return}
  var shops=visibleShops.slice().sort(function(a,b){
    if(isDir&&shopSortMode==="top"){
      var ta=trustFromRatings(a.ratingSum,a.ratingCount),tb=trustFromRatings(b.ratingSum,b.ratingCount);
      if(tb!==ta)return tb-ta;
      return (b.ratingCount||0)-(a.ratingCount||0);
    }
    var ea=exactLatLng(a),eb=exactLatLng(b);
    if(state.located){
      if(!!ea!==!!eb)return ea?-1:1;
      if(ea&&eb)return distKm(state.lat,state.lng,ea.lat,ea.lng)-distKm(state.lat,state.lng,eb.lat,eb.lng);
      return 0}
    return distKm(state.lat,state.lng,ea?ea.lat:a.lat,ea?ea.lng:a.lng)
          -distKm(state.lat,state.lng,eb?eb.lat:b.lat,eb?eb.lng:b.lng)});
  grid.innerHTML=shops.map(function(s){
    var sEx=exactLatLng(s),sLabel=distLabelFor(s,"shop");
    var shopAdsCount=ADS.filter(function(a){return a.sellerUid===s.uid&&!a.sold}).length;
    return '<article class="shop"><div class="ph"><img src="'+esc(s.img)+'" alt="'+esc(s.name)+'" loading="lazy" decoding="async" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\'img/property.svg\'}">'
    +(hasVerifiedTick(s)?'<span class="badge">VERIFIED BY TRUST SELL</span>':'<span class="badge">SHOP</span>')+'</div>'
    +'<div class="bd"> <h3>'+esc(s.name)+' '+tickHTML(s,17)+' <span class="free-tag">SHOP</span></h3> '
    +'<div class="meta">'+esc(s.cat)+' · '+shopAdsCount+(shopAdsCount===1?' live ad':' live ads')+' · '+(s.ratingCount>0?'Shop Trust Score <b style="color:var(--good)"> '+trustFromRatings(s.ratingSum,s.ratingCount)+'/100</b> ('+s.ratingCount+(s.ratingCount===1?' rating':' ratings')+')':'Shop Trust Score <b class="new-seller">New shop — no ratings yet</b>')+'</div>'
    +(isDir?'<div class="meta shop-dir-meta">'+shopStarsHTML(s)+'<span>'+esc(s.city||"")+(s.area?" \u00b7 "+esc(s.area):"")+'</span></div>':"")
    +'<div class="meta" data-follower-count="'+esc(s.uid)+'">'+esc((typeof followerCountCache!=="undefined"&&followerCountCache[s.uid])?followerCountCache[s.uid].text:"")+'</div>'
    +(locIsApprox(s)||!state.user
      ?'<div class="row">'+pinSvg("#063f31")+'<span><b style="color:var(--ink)">'+esc(state.user?s.addr:locLabel({area:s.area,city:s.city}))+'</b><br><span class="dist">'+esc(areaNoteText(s))+'</span></span></div>'
      :'<a class="row" style="text-decoration:none" href="'+mapsLink(sEx.lat,sEx.lng)+'" target="_blank" rel="noopener">'+pinSvg("#063f31")+'<span><b style="color:var(--ink)">'+esc(s.addr)+'</b><br><span class="dist">'+esc(sLabel||"Turn on Near me to see distance")+'</span>&nbsp;\u00b7 '+pressWord(true)+' to open in Google Maps</span></a>')
    +'<div class="row"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg><span>'+esc(s.timing)+'</span></div>'
    +'<div class="acts"><button class="btn primary" onclick="openSeller('+jsArg(s.uid)+')">View shop</button>'
    +((!state.user||state.user.uid!==s.uid)?'<button class="btn ghost-violet" onclick="toggleFollowSeller('+jsArg(s.uid)+','+jsArg(s.name)+',this)">'+(isFollowingSeller(s.uid)?'✓ Following':'Follow')+'</button>':"")
    +(locIsApprox(s)||!state.user
      ?'<button class="btn ghost-violet" onclick="copyDeliveryText('+jsArg(approxAreaText(s))+',\'Shop area copied \u2014 exact location is not pinned yet\')">Copy area</button>'
      :'<a class="btn ghost-violet" href="'+mapsLink(sEx.lat,sEx.lng)+'" target="_blank" rel="noopener">Directions</a>')+'</div>'
    +'</div></article>';
  }).join("");
  loadFollowerCounts(visibleShops.map(function(s){return s.uid}));
}

function showShopsDirectory(){
  showScreen(null);setActiveNav("shops");
  $("view-home").classList.add("hidden");$("view-page").classList.remove("hidden");
  document.title=pageTitleWithUnread("All Shops — Trust Sell");
  var cities=Object.keys(CITIES);
  SHOPS.forEach(function(sh){if(sh.city&&cities.indexOf(sh.city)<0)cities.push(sh.city)});
  var cityOpts='<option value="">All cities</option>'+cities.map(function(c){
    return '<option value="'+esc(c)+'"'+(shopCityFilter===c?" selected":"")+'>'+esc(c)+'</option>'}).join("");
  var catOpts='<option value="">All categories</option>'+CATS.filter(function(c){return c.id!=="all"}).map(function(c){
    return '<option value="'+esc(c.id)+'"'+(shopCatFilter===c.id?" selected":"")+'>'+esc(c.name)+'</option>'}).join("");
  $("pageBody").innerHTML=
    '<form class="shop-search shop-search-dir" onsubmit="return doShopSearch(event,this)" role="search"><input id="shopSearchDir" type="search" autocomplete="off" placeholder="Search shop name or city\u2026" aria-label="Search shops" value="'+esc(shopQuery)+'" oninput="liveShopSearch(this)"><button type="button" class="mic-btn" onclick="voiceSearch(\'shopSearchDir\',this,\'shop\')" aria-label="Voice search shops" title="Voice search shops"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg></button><button type="submit">Search</button></form>'
    +'<section class="all-shops-banner"><div class="all-shops-banner-copy"><span class="all-shops-kicker">TRUST SELL SHOPS</span>'
    +'<h1>All Shops</h1><p>Shops across Pakistan in one place. Open a shop to see its ads, Trust Score and area. Your number stays private.</p>'
    +'<div class="all-shops-chips"><span>Shop ads</span><span>Trust Score</span><span>Chat in app</span></div></div>'
    +'<div class="all-shops-banner-side"><span class="all-shops-art" aria-hidden="true"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10 5.5 4h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10v9.5H4z"/><path d="M9.5 19.5v-5h5v5"/></svg></span>'
    +'<button type="button" class="all-shops-open" onclick="openLogin(\'shop\')">Open your shop</button></div></section>'
    +'<div class="all-shops-filters" role="group" aria-label="Shop filters">'
    +'<label>City<select onchange="setShopFilter(\'city\',this.value)" aria-label="Filter shops by city">'+cityOpts+'</select></label>'
    +'<label>Category<select onchange="setShopFilter(\'cat\',this.value)" aria-label="Filter shops by category">'+catOpts+'</select></label>'
    +'<label>Sort<select onchange="setShopFilter(\'sort\',this.value)" aria-label="Sort shops">'
    +'<option value="near"'+(shopSortMode!=="top"?" selected":"")+'>Nearest</option>'
    +'<option value="top"'+(shopSortMode==="top"?" selected":"")+'>Top rated</option></select></label></div>'
    +'<div class="shops shops-directory" id="shopsDirGrid"></div>';
  renderShops("shopsDirGrid");
}
/* search & location */
function exactCategoryForQuery(q){
  var nq=normTokens(q).join(" ")||normText(q);if(!nq)return "";
  for(var i=0;i<CATS.length;i++){
    var c=CATS[i];
    if(nq===normText(c.name)||nq===normText(c.s))return c.id;
    var phrases=String(c.alias||"").split(" ");
    if(phrases.indexOf(nq)>=0)return c.id;
    if(normText(c.alias).indexOf(nq)>=0&&nq.indexOf(" ")>0)return c.id;
  }
  return "";
}
function runSearch(q,globalSearch){
  clearTimeout(liveSearchTimer);
  q=String(q||"").trim().replace(/^#+/,"");
  hideSuggest();closeFilterPanel();
  if(!q){
    state.q="";syncSearchInputs("");
    if(state.cat!=="all")navigate(resultsRoute(state.cat,""));
    else if(isResultsRoute())navigate("#/");
    else renderAds();
    return;
  }
  /* Categories */
  if(globalSearch){state.cat="all";state.catFromSearch=false}
  else if(state.catFromSearch&&normText(q)!==normText(state.q)){state.cat="all";state.catFromSearch=false}
  var exactCat=exactCategoryForQuery(q);
  if(exactCat&&exactCat!==state.cat){state.cat=exactCat;state.catFromSearch=true;state.q=q;state.sort="near";syncSortUI();state.filters=emptyFilters();state.showFilters=true;state.filtersCollapsed=true;syncSearchInputs(q);lastResultsKey="";navigate(resultsRoute(exactCat,q));maybeRecordRecentSearch(q);return}
  if(normText(q)!==normText(state.q)){if(filtersActive())state.filters=emptyFilters();state.sort="near";syncSortUI()}
  state.adsShown=ADS_PAGE_SIZE;state.q=q;state.showFilters=true;state.filtersCollapsed=true;
  syncSearchInputs(q);lastResultsKey="";
  /* Search beyond the ads already loaded: widen the live listener and
     page through older ads (guarded in the loader, stops once enough
     matches are found). Full-text search over every ad still needs a
     server-side index; this is the client-side limit. */
  expandAdsListener();
  if(!(adIdQuery(q)&&adIdQuery(q).length===10))searchOlderAds(5);
  navigate(resultsRoute(state.cat,q));maybeRecordRecentSearch(q);
}
function doSearch(e,form){e.preventDefault();
  var input=form?form.querySelector("input[type=search]"):null;
  runSearch(input?input.value:(($("resultsSearch")||{}).value||($("heroSearch")||{}).value||$("hSearch").value),!!(form&&form.classList&&form.classList.contains("hsearch")));
  return false}
function clearSearch(){
  clearTimeout(liveSearchTimer);
  state.q="";state.cat="all";state.catFromSearch=false;state.filters=emptyFilters();state.showFilters=true;
  state.filtersCollapsed=true;state.adsShown=ADS_PAGE_SIZE;
  syncSearchInputs("");hideSuggest();closeFilterPanel();renderCats();lastResultsKey="";
  navigate(resultsRoute("all",""));
}
function hideSuggest(){["heroSuggest","hSuggest","resultsSuggest"].forEach(function(id){var el=$(id);if(el)el.classList.add("hidden")})}
var liveSearchTimer=null;
function liveSearch(q){
  clearTimeout(liveSearchTimer);
  liveSearchTimer=setTimeout(function(){
    if(!isResultsRoute())return;  
    var cur=((($("resultsSearch")&&$("resultsSearch").value)||($("hSearch")&&$("hSearch").value))||"").trim().replace(/^#+/,"");
    if(cur!==q)return;  
    expandAdsListener();
    if(normText(q)!==normText(state.q)&&filtersActive()){state.filters=emptyFilters();state.sort="near";syncSortUI()}
    if(state.catFromSearch&&normText(q)!==normText(state.q)){state.cat="all";state.catFromSearch=false;renderCats();renderFilterUI()}
    var exactCat=exactCategoryForQuery(q);
    if(exactCat&&exactCat!==state.cat){state.cat=exactCat;state.catFromSearch=true;renderCats();renderFilterUI()}
    state.adsShown=ADS_PAGE_SIZE;state.q=q;
    /* Same older-ads paging as a submitted search, so live typing is
       not limited to the ads already loaded. The loader guards against
       overlapping runs and stops once enough matches are found. */
    if(q&&!(adIdQuery(q)&&adIdQuery(q).length===10))searchOlderAds(5);
    /* Routing */
    var liveRoute=resultsRoute(state.cat,q);
    replaceHash(liveRoute);
    scrollMem[liveRoute]=window.scrollY||0;lastAppliedHash=liveRoute;
    lastResultsKey="search|"+state.cat+"|"+q;
    renderAds();
  },220);
}
function searchSuggest(input,boxId){
  var box=$(boxId);if(!box)return;
  var q=input.value.trim();
  ["hSearch","resultsSearch","heroSearch"].forEach(function(id){
    var other=$(id);if(other&&other!==input&&other.value!==input.value)other.value=input.value;
  });
  lastSearchSync=input.value;
  if(q.length<1){box.classList.add("hidden");box.innerHTML="";
    clearTimeout(liveSearchTimer);
    if(state.q){state.q="";state.filters=emptyFilters();state.adsShown=ADS_PAGE_SIZE;lastResultsKey="";
      if(isResultsRoute())replaceHash(resultsRoute(state.cat,""));
      renderAds()}
    return}
  liveSearch(q.replace(/^#+/,""));
  /* Categories */
  if(isResultsRoute()){var rt=$("resultsTitle"),re=$("resultsEyebrow"),rc=$("resultsCrumb");
    if(rt)rt.textContent='Results for "'+q.replace(/^#+/,"")+'"';
    if(re)re.textContent="Search results";
    if(rc)rc.textContent='"'+q.replace(/^#+/,"")+'"';
    document.title=pageTitleWithUnread('Results for "'+q.replace(/^#+/,"")+'" — Trust Sell')}
  var nq=normText(q),items=[],seen={};
  function add(label,kind,value){var k=label.toLowerCase();if(seen[k]||items.length>=8)return;seen[k]=1;items.push({label:label,kind:kind,value:value||label})}
  function fuzzyHit(text){
    var ws=normText(text).split(" ");
    return normTokens(q).every(function(t){return wordMatchScore(ws,t)>0});
  }
  CATS.forEach(function(c){if(c.id!=="all"&&fuzzyHit(c.name+" "+c.alias))add(c.name,"Category",c.id)});
  Object.keys(SUBCATS).forEach(function(k){SUBCATS[k].forEach(function(t){if(fuzzyHit(t))add(t,"Search",t)})});
  ADS.forEach(function(ad){if(searchScore(ad,q)>0)add(ad.title,adIdQuery(q)?"Ad ID "+adNumericId(ad):"Ad",adIdQuery(q)?adNumericId(ad):ad.title)});
  if(!items.length){box.innerHTML='<button type="button" onclick="runSearch('+jsArg(q)+')">"'+esc(q)+'"<span class="kind">Search</span></button>';box.classList.remove("hidden");return}
  box.innerHTML=items.map(function(it){
    return '<button type="button" onclick="'+(it.kind==="Category"?'setCat('+jsArg(it.value)+')':'runSearch('+jsArg(it.value)+')')+'"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>'+esc(it.label)+'</span><span class="kind"> '+esc(it.kind)+'</span></button>';
  }).join("");
  box.classList.remove("hidden");
}
document.addEventListener("click",function(e){
  if(!e.target.closest||!e.target.closest(".hero-search,.hsearch,.results-search"))hideSuggest();
});
function focusSearch(){
  if(isResultsRoute()){var r=$("resultsSearch");window.scrollTo(0,0);if(r)r.focus();return}
  goHome();setTimeout(function(){var i=$("hSearch");window.scrollTo(0,0);if(i)i.focus()},60);
}

var voiceRec=null,voiceBtn=null,voiceInputId="",voiceTarget="",voiceAttempt=0,voiceGotResult=false,voiceStopping=false,voiceRetryPending=false,voiceWatchdog=null;
var URDU_WORDS={
 "موبائل":"mobile","فون":"phone","گاڑی":"car","کار":"car","بائیک":"bike","موٹر":"motor","سائیکل":"cycle",
 "گھر":"property","فلیٹ":"flat","پلاٹ":"plot","کرایہ":"rent","زمین":"plot","صوفہ":"sofa","بیڈ":"bed",
 "الماری":"wardrobe","میز":"table","کرسی":"chair","فریج":"fridge","ٹی":"tv","وی":"tv","لیپ":"laptop","ٹاپ":"laptop",
 "کمپیوٹر":"computer","کیمرہ":"camera","گھڑی":"watch","سونا":"gold","کپڑے":"fashion","جوتے":"shoes","جوتا":"shoes",
 "کرتا":"kurta","سوٹ":"suit","نوکری":"job","بکرا":"goat","گائے":"cow","کتا":"dog","بلی":"cat","کتاب":"book",
 "دکان":"shop","سام":"samsung","سنگ":"samsung","کرولا":"corolla","سوک":"civic","مہران":"mehran","کلٹس":"cultus",
 "آلٹو":"alto","سوزوکی":"suzuki","ٹویوٹا":"toyota","ہونڈا":"honda","یاماہا":"yamaha","انفینکس":"infinix",
 "ٹیکنو":"tecno","ویوو":"vivo","اوپو":"oppo","شاؤمی":"xiaomi",
 "نیا":"new","پرانا":"used","اچھا":"good","بڑا":"big","چھوٹا":"small","کراچی":"karachi","لاہور":"lahore",
 "اسلام":"islamabad","آباد":"islamabad","گلشن":"gulshan","ناظم":"nazimabad","نارتھ":"north","جناح":"jinnah",
 "واشنگ":"washing","مشین":"machine","اے":"ac","سی":"ac","جنریٹر":"generator","کھلونے":"toys","بچے":"kids",
 "کرکٹ":"cricket","بیٹ":"bat","جم":"gym","سروس":"service","مرمت":"repair","پلمبر":"plumber","لاکھ":"lakh","ہزار":"hazar","کروڑ":"crore","روپے":"rs","قیمت":"qeemat","سے":"se","کم":"kam","زیادہ":"zyada","تک":"tak","ملتان":"multan","پشاور":"peshawar","حیدرآباد":"hyderabad","کوئٹہ":"quetta","گوجرانوالہ":"gujranwala","سیالکوٹ":"sialkot","راولپنڈی":"rawalpindi","گلبرگ":"gulberg","ڈیفنس":"defence","کلفٹن":"clifton","کورنگی":"korangi","لیاری":"lyari","اورنگی":"orangi","ملیر":"malir","شاہ":"shah","فیصل":"faisal","ٹرک":"truck","ٹریکٹر":"tractor","جنریٹر":"generator","سولر":"solar","بیٹری":"battery","ٹائر":"tyre","پنکھا":"fan","استری":"iron","کھلونا":"toys","بچوں":"kids","کتابیں":"books","جانور":"animals","بھینس":"buffalo","مرغی":"hen","طوطا":"parrot","سونے":"gold","چاندی":"silver","انگوٹھی":"ring","زنجیر":"chain","پرفیوم":"perfume","میک":"makeup","اپ":"up","لیپ ٹاپ":"laptop","سامسنگ":"samsung","ریڈمی":"redmi","ہواوے":"huawei","نوکیا":"nokia","لیپٹاپ":"laptop","صوفے":"sofa","موٹرسائیکل":"bike","سستا":"sasta","سستی":"sasti","ہزاروں":"hazar"};
var VOICE_FILLER={mujhe:1,mujhay:1,chahiye:1,chahye:1,dikhao:1,dikha:1,do:1,search:1,karo:1,kar:1,
 please:1,show:1,me:1,i:1,want:1,need:1,buy:1,kharidna:1,khareedna:1,hai:1,hain:1,ka:1,ki:1,ke:1,
 ko:1,ek:1,koi:1,aur:1,and:1,the:1,a:1,an:1,for:1,in:1,nearby:1,
 "مجھے":1,"چاہیے":1,"سستا":1,"سستی":1,"قریب":1,"دکھاؤ":1,"دکھا":1,"دو":1,"تلاش":1,"کرو":1,"ہے":1,"ہیں":1,"کا":1,"کی":1,"کے":1,"کو":1,"ایک":1,"کوئی":1,"اور":1,"خریدنا":1};
function cleanVoiceText(raw){
  var t=String(raw||"").trim();
  t=t.replace(/آئی\s*فون/g,"iphone").replace(/آئیفون/g,"iphone")
     .replace(/سی\s*جی/g,"cg").replace(/پی\s*ٹی\s*اے/g,"pta")
     .replace(/میک\s*بک/g,"macbook").replace(/پلے\s*اسٹیشن/g,"ps");
  var words=t.split(/\s+/).filter(Boolean),out=[];
  words.forEach(function(w){
    var bare=w.replace(/[^\p{L}\p{N}]/gu,"");
    if(!bare)return;
    var low=bare.toLowerCase();
    if(VOICE_FILLER[bare]||VOICE_FILLER[low])return;
    if(URDU_WORDS[bare]){out.push(URDU_WORDS[bare]);return}
    if(/[\u0600-\u06FF]/.test(bare))return;  
    out.push(low);
  });
  return out.join(" ").trim();
}
function setVoiceStatus(msg,listening){
  var box=$("voiceStatus"),txt=$("voiceStatusText");
  if(txt)txt.textContent=msg;
  if(box){box.classList.remove("hidden");box.classList.toggle("listening",!!listening)}
}
function stopVoiceUI(){
  clearTimeout(voiceWatchdog);voiceWatchdog=null;
  if(voiceBtn){voiceBtn.classList.remove("listening");voiceBtn.setAttribute("aria-label","Voice search")}
  voiceBtn=null;voiceRec=null;
}
function voiceSearch(inputId,btn,target){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(voiceRec){voiceStopping=true;try{voiceRec.stop()}catch(e){}return}
  if(!SR){
    var msg="Voice search is not supported in this browser. Open Trust Sell in Chrome, or type your search above.";
    setVoiceStatus(msg,false);toast(msg);return;
  }
  voiceInputId=inputId;voiceBtn=btn;voiceTarget=target||"";voiceAttempt=0;voiceStopping=false;
  startVoiceAttempt(SR,"ur-PK");
}
function startVoiceAttempt(SR,lang){
  var input=$(voiceInputId);
  var rec;
  try{rec=new SR()}catch(e){
    var m="Voice search did not start. Check the mic permission and tap again, or type your search.";
    setVoiceStatus(m,false);toast(m);stopVoiceUI();return;
  }
  voiceRec=rec;voiceGotResult=false;
  rec.lang=lang;rec.interimResults=true;rec.maxAlternatives=1;rec.continuous=false;
  if(voiceBtn){voiceBtn.classList.add("listening");voiceBtn.setAttribute("aria-label","Listening — tap again to stop")}
  setVoiceStatus(lang==="ur-PK"
    ?"Listening… speak now, e.g. \u201ciPhone\u201d or \u201ccar\u201d."
    :"Could not understand that — please speak in English, e.g. \u201ciPhone\u201d or \u201cmobile\u201d.",true);
  rec.onresult=function(ev){
    var interim="",finalText="";
    for(var i=ev.resultIndex;i<ev.results.length;i++){
      var r=ev.results[i];
      if(r.isFinal)finalText+=r[0].transcript;else interim+=r[0].transcript;
    }
    if(interim&&input){var _clean=cleanVoiceText(interim);if(_clean)input.value=_clean}
    if(finalText){
      voiceGotResult=true;
      var q=cleanVoiceText(finalText);
      if(q){
        if(input)input.value=q;
        setVoiceStatus("Searching for \u201c"+q+"\u201d…",false);
        var target=voiceTarget;stopVoiceUI();
        if(target==="shop")applyShopSearch(q);else runSearch(q);
      }else if(voiceAttempt===0){
        voiceAttempt=1;voiceGotResult=false;
        try{rec.stop()}catch(e){}
        voiceRetryPending=true;setTimeout(function(){voiceRetryPending=false;if(!voiceStopping)startVoiceAttempt(SR,"en-US")},250);
      }else{
        setVoiceStatus("Could not understand. Tap the mic and speak clearly — e.g. \u201ciPhone\u201d, \u201ccar\u201d or \u201cmobile\u201d — or type your search.",false);
        stopVoiceUI();
      }
    }
  };
  rec.onerror=function(ev){
    var err=ev&&ev.error||"";
    if(voiceStopping){stopVoiceUI();setVoiceStatus("Voice search stopped. Tap the mic to speak again.",false);return}
    if(err==="not-allowed"||err==="service-not-allowed"){
      var m1="Microphone permission was not given. Allow the microphone for this website in your browser settings, then tap the mic.";
      setVoiceStatus(m1,false);toast(m1);stopVoiceUI();return;
    }
    if((err==="no-speech"||err==="aborted")&&voiceAttempt===0&&!voiceGotResult){
      voiceAttempt=1;
      voiceRetryPending=true;setTimeout(function(){voiceRetryPending=false;if(!voiceStopping)startVoiceAttempt(SR,"en-US")},250);
      return;
    }
    if(err==="network"){
      var m2="Voice search needs internet and no connection was found. Check your connection and try again, or type your search.";
      setVoiceStatus(m2,false);toast(m2);stopVoiceUI();return;
    }
    if(err==="language-not-supported"&&voiceAttempt===0){
      voiceAttempt=1;
      voiceRetryPending=true;setTimeout(function(){voiceRetryPending=false;if(!voiceStopping)startVoiceAttempt(SR,"en-US")},250);
      return;
    }
    if(!voiceGotResult){
      var m3="Your voice was not clear. Tap the mic and speak clearly, or type your search.";
      setVoiceStatus(m3,false);toast(m3);stopVoiceUI();
    }
  };
  rec.onend=function(){
    if(voiceRetryPending)return;  
    if(voiceRec===rec&&!voiceGotResult&&voiceAttempt===0&&!voiceStopping){
      voiceAttempt=1;
      voiceRetryPending=true;setTimeout(function(){voiceRetryPending=false;if(!voiceStopping)startVoiceAttempt(SR,"en-US")},250);
      return;
    }
    if(voiceRec===rec&&voiceAttempt>=1&&!voiceGotResult&&!voiceStopping){
      var m6="Nothing heard. Tap the mic and speak — e.g. \u201cmobile\u201d or \u201ccar\u201d.";
      setVoiceStatus(m6,false);toast(m6);
    }
    if(voiceRec===rec)stopVoiceUI();
  };
  try{rec.start()}catch(e){
    var m4="Voice search did not start. Wait a moment and tap the mic again.";
    setVoiceStatus(m4,false);toast(m4);stopVoiceUI();return;
  }
  clearTimeout(voiceWatchdog);
  voiceWatchdog=setTimeout(function(){
    if(voiceRec!==rec||voiceGotResult||voiceStopping)return;
    try{rec.stop()}catch(e){}
    if(voiceAttempt===0){voiceAttempt=1;startVoiceAttempt(SR,"en-US");return}
    var m5="Nothing was heard. Tap the mic and speak clearly — e.g. \u201cmobile\u201d or \u201ccar\u201d — or type your search.";
    setVoiceStatus(m5,false);toast(m5);stopVoiceUI();
  },12000);
}

function setCity(city){state.city=city;var c=CITIES[city];if(c){state.lat=c[0];state.lng=c[1];state.located=false}
  $("locLabel").textContent=city;var cs=$("citySelect");if(cs&&CITIES[city])cs.value=city;updateLocMini();
  renderAds();renderShops()}
var LOC_ASKED_KEY="ts-loc-auto-asked-v1",LOC_CHOICE_KEY="ts-loc-choice-v1";
function locStore(key,val){
  try{if(val===undefined)return localStorage.getItem(key);
    if(val===null)localStorage.removeItem(key);else localStorage.setItem(key,val)}catch(e){}
  return null}
function updateLocMini(){
  var btn=$("locMiniBtn"),lbl=$("locMiniLabel");
  if(lbl)lbl.textContent=state.located?"Near me \u2713":"Near me";
  if(btn){btn.classList.toggle("on",!!state.located);
    btn.title=state.located?"Location on — nearest ads first":"Use my location for nearest ads"}}
function applyMyLocation(pos,manual){
  state.lat=pos.coords.latitude;state.lng=pos.coords.longitude;state.located=true;state.area="";
  locStore(LOC_CHOICE_KEY,"granted");locStore(LOC_ASKED_KEY,"1");
  $("locLabel").textContent="Near me";updateLocMini();
  state.sort="near";syncSortUI();
  renderAds();renderShops();
  if(currentRoute().name==="ad")showAd(currentRoute().param,true);
  if(manual)toast("Location on \u2014 nearest deals first")}
function requestMyLocation(manual){
  if(!navigator.geolocation){if(manual)toast("Location is not available on this device");return}
  if(manual)toast("Getting your location\u2026");
  bestPosition(function(pos){applyMyLocation(pos,manual)},function(err){
    if(err&&err.code===1){
      locStore(LOC_CHOICE_KEY,"denied");locStore(LOC_ASKED_KEY,"1");updateLocMini();
      if(manual)toast("Location is blocked for this site. Tap the lock icon in Chrome's address bar, allow Location, then tap Near me again \u2014 or choose your city above.");
    }else if(manual){
      toast("Location could not be found \u2014 turn on phone GPS/location and tap Near me again")}
  },9000)}
function useMyLocation(manual){requestMyLocation(manual!==false)}
function scheduleAutoLocation(){
  if(state.located||!navigator.geolocation)return;
  if(locStore(LOC_CHOICE_KEY)==="denied")return;
  var asked=false;
  function askOnce(){
    if(asked||state.located||currentRoute().name!=="home")return;
    if(locStore(LOC_ASKED_KEY)==="1")return;
    asked=true;locStore(LOC_ASKED_KEY,"1");
    requestMyLocation(false)}
  function afterBrowsing(){
    var t0=Date.now(),done=false;
    function go(){if(done)return;done=true;
      window.removeEventListener("scroll",onScroll);
      var wait=Math.max(0,12000-(Date.now()-t0));
      setTimeout(askOnce,wait)}
    function onScroll(){if(window.scrollY>420)go()}
    window.addEventListener("scroll",onScroll,{passive:true});
    setTimeout(go,20000)}
  if(navigator.permissions&&navigator.permissions.query){
    navigator.permissions.query({name:"geolocation"}).then(function(st){
      if(st.state==="granted"){locStore(LOC_ASKED_KEY,"1");
        setTimeout(function(){if(!state.located)requestMyLocation(false)},1200)}
      else if(st.state==="denied"){locStore(LOC_CHOICE_KEY,"denied");locStore(LOC_ASKED_KEY,"1")}
      else afterBrowsing();
      if(st.addEventListener)st.addEventListener("change",function(){
        if(st.state==="granted"&&!state.located)requestMyLocation(false);
        if(st.state==="denied")locStore(LOC_CHOICE_KEY,"denied")});
    }).catch(afterBrowsing);
  }else afterBrowsing();
}
/* Chat */
function currentRoute(){
  var h=String(location.hash||"").replace(/^#\/?/,"").split("?")[0];
  var parts=h.split("/").filter(Boolean);
  var name=String(parts[0]||"home").toLowerCase();
  if(name==="ts-control-7k9x2")name="admin";  
  else if(name==="admin")name="home";  
  return{name:name,param:parts.slice(1).map(function(x){try{return decodeURIComponent(x)}catch(e){return x}}).join("/")};
}
function syncRouteChrome(name){
  document.documentElement.classList.toggle("route-admin",name==="admin");
  document.documentElement.classList.toggle("route-results",name==="search"||name==="category");
}
var lastResultsKey="";
function placeAdsSection(results){
  var sec=$("adsSection"),slot=$(results?"adsResultsSlot":"adsHomeSlot");
  if(sec&&slot&&sec.parentNode!==slot)slot.appendChild(sec);
}
function syncResultsToolbarTop(){
  var header=document.querySelector("header");
  var top=header?Math.round(header.getBoundingClientRect().height)+6:74;
  document.documentElement.style.setProperty("--results-toolbar-top",top+"px");
  document.documentElement.style.setProperty("--header-h",(header?Math.round(header.getBoundingClientRect().height):68)+"px");
}
window.addEventListener("resize",syncResultsToolbarTop);syncResultsToolbarTop();
function syncResultsChrome(name){
  var results=name==="search"||name==="category";
  document.body.classList.toggle("results-page",results);
  if(results)syncResultsToolbarTop();
  var vr=$("view-results");if(vr)vr.classList.toggle("hidden",!results);
  if(results){
    $("view-home").classList.add("hidden");$("view-page").classList.add("hidden");
    placeAdsSection(true);
  }else{
    placeAdsSection(false);closeFilterPanel();state.filtersCollapsed=true;renderFilterUI();
    if(name==="home"){$("view-home").classList.remove("hidden");$("view-page").classList.add("hidden")}
  }
}
function renderResultsHead(list){
  if(!isResultsRoute())return;
  list=list||filteredAds();
  var count=list.length,loading=!count&&!state.adsLoaded;
  var catName=state.cat==="all"?"All Ads":catById(state.cat).name;
  var title=state.q?('Results for "'+state.q+'"')
    :(state.cat==="all"?"All ads in Pakistan":catName+" in Pakistan");
  var eyebrow=state.q?"Search results":"Category";
  var crumb=state.q?('"'+state.q+'"'):catName;
  var meta=loading?"Loading ads…":($("adsSub")?$("adsSub").textContent:"");
  if(state.q&&state.cat!=="all"&&!loading&&!searchOutsideCat)meta=catName+" · "+meta;
  if(filtersActive()&&!loading)meta+=" · "+filterCount()+(filterCount()===1?" filter":" filters")+" on";
  var set=function(id,text){var el=$(id);if(el)el.textContent=text};
  set("resultsEyebrow",eyebrow);set("resultsTitle",title);set("resultsMeta",meta);
  set("resultsCrumb",crumb);
  set("resultsCount",loading?"…":count+(count===1?" result":" results"));
  var input=$("resultsSearch");
  if(input){
    if(document.activeElement!==input)input.value=state.q||"";
    input.placeholder=state.cat==="all"?"Search cars, mobiles…":"Search in "+catName+"…";
  }
  document.title=pageTitleWithUnread(title+" — Trust Sell");
}
function showResultsRoute(r){
  showScreen(null);setActiveNav("");
  var cat="all",q="";
  if(r.name==="category"){
    cat=validCatId(r.param)?r.param:"";
    if(!cat){replaceHash(resultsRoute("other",""));applyRoute();return}
  }else{
    var parts=r.param?r.param.split("/"):[];
    if(parts.length>1&&validCatId(parts[0])){cat=parts[0];q=parts.slice(1).join("/")}
    else q=r.param||"";
    q=String(q||"").trim();
    if(!q){replaceHash(resultsRoute(cat,""));applyRoute();return}
  }
  if(r.name==="category"&&!q)state.catFromSearch=false;
  var key=r.name+"|"+cat+"|"+q;
  var changed=key!==lastResultsKey||state.cat!==cat||state.q!==q;
  state.cat=cat;state.q=q;state.showFilters=true;state.filtersCollapsed=true;
  syncSearchInputs(q);hideSuggest();
  if(changed){
    lastResultsKey=key;state.adsShown=ADS_PAGE_SIZE;
    expandAdsListener();
    if(cat!=="all")fetchCategoryAds(cat);
    if(q){var idq=adIdQuery(q);
      if(idq&&idq.length===10)fetchAdByNumber(idq);else{fetchKeywordAds(q);searchOlderAds(2);}}
    renderCats();renderAds();
  }else{
    renderResultsHead(filteredAds());renderFilterUI();
  }
  if(state.pendingOpenFilters){
    state.pendingOpenFilters=false;
    if(window.matchMedia&&window.matchMedia("(max-width:1023px)").matches){
      setTimeout(function(){
        var panel=$("filterPanel"),bd=$("filterBackdrop");
        if(panel)panel.classList.add("open");
        if(bd)bd.classList.remove("hidden");
        document.body.classList.add("filter-open");
        var btn=$("filterBtn");if(btn)btn.setAttribute("aria-expanded","true");
        renderFilterUI();
      },60);
    }
  }
}
var navStack=[],navPos=-1,navSeq=0,navPending=false;
var scrollMem={},chatListScrollMem=0,lastAppliedHash=null;
var navDirection="push",navIntent=null,lastScreenId=null,lastScrollGestureAt=0;
try{if("scrollRestoration" in history)history.scrollRestoration="manual"}catch(e){}
function instantScrollTo(y){
  try{window.scrollTo({top:y,left:0,behavior:"instant"})}catch(e){window.scrollTo(0,y)}
}
function hashRouteName(h){
  var p=String(h||"").replace(/^#\/?/,"").split("/").filter(Boolean);
  return String(p[0]||"home").toLowerCase();
}
function saveScrollFor(hash){
  if(!hash)return;
  var rn=hashRouteName(hash);
  if(rn==="chat")return;
  if(rn==="chats"){var cl=$("chatList");if(cl)chatListScrollMem=cl.scrollTop||0;return}
  scrollMem[hash]=window.scrollY||document.documentElement.scrollTop||0;
}
window.addEventListener("scroll",function(){
  if(lastAppliedHash&&navHash()===lastAppliedHash)saveScrollFor(lastAppliedHash);
  if(adsListenLimit<120&&(currentRoute().name==="home"||isResultsRoute())){
    var de=document.documentElement;
    if((window.scrollY||de.scrollTop||0)+window.innerHeight>de.scrollHeight-1400)expandAdsListener();
  }
},{passive:true});
["touchmove","wheel"].forEach(function(ev){
  window.addEventListener(ev,function(){lastScrollGestureAt=Date.now()},{passive:true});
});
function navHash(){return location.hash||"#/"}
function navStamp(route){
  try{history.replaceState({tsNav:navStack[navPos].seq},"",route||navHash())}catch(e){}
}
function navInit(){
  navStack=[{seq:0,hash:navHash()}];navPos=0;navSeq=0;navStamp();
}
function navOnHashChange(){
  navPending=false;
  var oldPos=navPos;
  var st=null;try{st=history.state}catch(e){}
  if(st&&typeof st.tsNav==="number"){
    for(var i=0;i<navStack.length;i++){
      if(navStack[i].seq===st.tsNav){
        navDirection=i<oldPos?"back":i>oldPos?"forward":"same";
        navPos=i;navStack[i].hash=navHash();return}
    }
  }
  navDirection="push";
  navStack=navStack.slice(0,navPos+1);
  navStack.push({seq:++navSeq,hash:navHash()});navPos++;
  navStamp();
}
function navGo(delta){
  if(navPending)return;
  navPending=true;
  history.go(delta);
  setTimeout(function(){navPending=false},700);
}
function goBackTo(route,intent){
  navIntent=intent||"back";
  if(location.hash===route){applyRoute();return}
  for(var i=navPos-1;i>=0;i--){
    if(navStack[i].hash===route){navGo(i-navPos);return}
  }
  replaceHash(route);applyRoute();
}
function replaceHash(route){
  if(navPos>=0&&navStack[navPos])navStack[navPos].hash=route;
  try{history.replaceState({tsNav:navPos>=0?navStack[navPos].seq:0},"",route)}
  catch(e){location.hash=route}
}
function navigate(route){
  navIntent="ui";
  if(location.hash===route){applyRoute();return}
  for(var i=navPos-1;i>=0;i--){
    if(navStack[i].hash===route){navGo(i-navPos);return}
  }
  location.hash=route;
}
navInit();
function setActiveNav(name){
  var btns=document.querySelectorAll(".bottom-nav button[data-nav]");
  for(var i=0;i<btns.length;i++){var on=btns[i].getAttribute("data-nav")===name;
    btns[i].classList.toggle("active",on);
    if(on)btns[i].setAttribute("aria-current","page");else btns[i].removeAttribute("aria-current")}
}
function showScreen(id){
  if(id!=="ovDetail"&&typeof dtPauseVideo==="function")dtPauseVideo();
  var changed=id!==lastScreenId;lastScreenId=id;
  ["ovDetail","ovLogin","ovSell","ovChat","ovAdmin"].forEach(function(x){$(x).classList.toggle("open",x===id)});
  document.body.classList.toggle("screen-open",!!id);
  var _toast=$("toast");if(_toast)_toast.classList.toggle("toast-top",id==="ovLogin");
  document.body.classList.toggle("chat-open",id==="ovChat");
  document.body.classList.toggle("detail-open",id==="ovDetail");
  if(id&&changed){
    var ov=$(id);
    if(ov){ov.scrollTop=0;var sh=ov.querySelector(".sheet");if(sh)sh.scrollTop=0}
    if(id!=="ovChat")instantScrollTo(0);
  }
  if(id==="ovChat")stabilizeChatLayout();
  setTimeout(updateHelpPill,0);
}
function stabilizeChatLayout(){
  var ov=$("ovChat");if(!ov||!ov.classList.contains("open"))return;
  var sheet=ov.querySelector(".chat-sheet");
  if(sheet){void sheet.offsetHeight}
  function measure(){
    if(!ov.classList.contains("open"))return;
    var vb=0;
    if(window.visualViewport){
      vb=Math.max(0,Math.round(window.innerHeight-
        window.visualViewport.height-window.visualViewport.offsetTop));
    }
    document.documentElement.style.setProperty("--chat-vb",vb+"px");
    var kb=document.body.classList.contains("chat-kb")||
      (window.visualViewport&&window.innerHeight-window.visualViewport.height>120);
    if(window.innerWidth>900||kb||document.body.classList.contains("chat-single")){
      document.documentElement.style.setProperty("--chat-nav-clear","8px");return;
    }
    var nav=document.querySelector(".bottom-nav");
    var fab=document.querySelector(".bottom-nav .sell-fab");
    if(!nav)return;
    var top=nav.getBoundingClientRect().top;
    if(fab)top=Math.min(top,fab.getBoundingClientRect().top);
    var clear=Math.min(124,Math.max(70,Math.round(window.innerHeight-top)+6));
    document.documentElement.style.setProperty("--chat-nav-clear",clear+"px");
  }
  measure();
  setTimeout(measure,350);
  if(window.requestAnimationFrame)requestAnimationFrame(function(){
    if(ov.classList.contains("open")&&sheet)void sheet.offsetHeight;
    measure();
  });
}
window.addEventListener("resize",stabilizeChatLayout);
window.addEventListener("orientationchange",stabilizeChatLayout);
if(window.visualViewport){window.visualViewport.addEventListener("resize",stabilizeChatLayout);window.visualViewport.addEventListener("scroll",stabilizeChatLayout)}
function goHome(){
  if(currentRoute().name==="home"){
    var hadBrowse=!!state.q||state.cat!=="all"||filtersActive();
    if(hadBrowse)resetBrowseState();
    renderCats();renderAds();renderRecentSearches();renderTrending();
    showScreen(null);$("view-page").classList.add("hidden");$("view-home").classList.remove("hidden");
    setActiveNav("home");scrollMem[navHash()]=0;window.scrollTo({top:0,behavior:"smooth"});return;
  }
  goBackTo("#/","ui");
}
function goBack(){
  navIntent="back";
  if(navPos>0)navGo(-1);
  else goBackTo("#/","back");
}
function pressWord(cap){
  var desk=window.matchMedia&&window.matchMedia("(pointer:fine)").matches;
  return desk?(cap?"Click":"click"):(cap?"Tap":"tap")}
function renderPage(key){if(key==="safedeal")key="delivery";var p=PAGES[key];if(!p)return;
  var body=p.b;
  if(pressWord(true)==="Click")body=body.replace(/\bTap\b/g,"Click").replace(/\btap\b/g,"click");
  $("pageBody").innerHTML="<h1>"+p.t+"</h1>"+body;
  $("view-home").classList.add("hidden");$("view-page").classList.remove("hidden")}
function showPage(key){navigate("#/"+key)}
function applyRoute(){
  var hash=navHash(),prev=lastAppliedHash,intent=navIntent,dir=navDirection;
  navIntent=null;navDirection="push";
  if(prev&&prev!==hash){saveScrollFor(prev);
    if(Date.now()-toastShownAt>400)hideToast();
    else{clearTimeout(toastTimer);toastTimer=setTimeout(hideToast,Math.max(0,2000-(Date.now()-toastShownAt)))}}
  applyRouteInner();
  var nowHash=navHash(),r=currentRoute();
  if(nowHash===prev&&hash===prev){
    if((intent==="ui"||intent==="top")&&r.name!=="chat"){
      if(r.name==="chats"){var cl0=$("chatList");if(cl0)cl0.scrollTop=0;chatListScrollMem=0}
      else{scrollMem[nowHash]=0;instantScrollTo(0)}
    }
    lastAppliedHash=nowHash;return;
  }
  lastAppliedHash=nowHash;
  if(r.name==="chat")return;  
  var restore=intent==="back"||(!intent&&(dir==="back"||dir==="forward"));
  if(r.name==="chats"){
    var lt=restore?chatListScrollMem:0;
    if(!restore)chatListScrollMem=0;
    instantScrollTo(0);
    var applyList=function(){var cl=$("chatList");if(cl&&currentRoute().name==="chats")cl.scrollTop=lt};
    applyList();
    if(window.requestAnimationFrame)requestAnimationFrame(applyList);
    return;
  }
  var target=(restore&&typeof scrollMem[nowHash]==="number")?scrollMem[nowHash]:0;
  if(restore&&target>0&&target<280&&(isResultsRoute()||r.name==="home"))target=0;
  if(!restore)scrollMem[nowHash]=0;
  instantScrollTo(target);
  var appliedAt=Date.now();
  var reapply=function(){
    if(navHash()!==nowHash||lastScrollGestureAt>appliedAt)return;
    if(Math.abs((window.scrollY||0)-target)>2)instantScrollTo(target);
  };
  if(window.requestAnimationFrame)requestAnimationFrame(reapply);
  setTimeout(reapply,140);
}
function applyRouteInner(){
  if($("deliveryChooser")&&$("deliveryChooser").classList.contains("open")
     &&typeof closeDeliveryChooser==="function")closeDeliveryChooser(true);
  if(/^#\/?admin(\/|$)/i.test(String(location.hash||""))){replaceHash("#/")}
  var r=currentRoute();
  if(r.name!=="chat"&&typeof proofStream!=="undefined"&&(proofStream||proofRecorder))cancelProofRecorder();
  if(r.name!=="chat"&&typeof cancelVoiceRecord==="function"){cancelVoiceRecord(true);stopVoicePlayback()}
  document.body.classList.toggle("route-shops",r.name==="shops");
  syncRouteChrome(r.name);
  syncResultsChrome(r.name);
  var ROUTE_TITLES={home:"Trust Sell — Buy & Sell with Trust",login:"Log in — Trust Sell",
    signup:"Sign up — Trust Sell",sell:"Sell on Trust Sell",chats:"My Chats — Trust Sell",
    chat:"Chat — Trust Sell",profile:"My Account — Trust Sell","my-ads":"My Ads — Trust Sell",
    favourites:"My Favourites — Trust Sell",subscription:"Subscription — Trust Sell",
    seller:"Shop — Trust Sell",shops:"Shops directory — Trust Sell",admin:"Admin — Trust Sell",contact:"Contact — Trust Sell",
    support:"Support — Trust Sell"};
  if(ROUTE_TITLES[r.name])document.title=pageTitleWithUnread(ROUTE_TITLES[r.name]);
  else if(PAGES[r.name])document.title=pageTitleWithUnread(PAGES[r.name].t+" — Trust Sell");
  if(r.name!=="admin"&&!isAdmin())stopAdminListeners();
  if(r.name!=="contact"&&r.name!=="support")stopSupportListener();
  setTimeout(updateHelpPill,0);
  if(r.name==="home"){
    var hadBrowse=!!state.q||state.cat!=="all"||filtersActive();
    if(hadBrowse)resetBrowseState();
    showScreen(null);$("view-page").classList.add("hidden");$("view-home").classList.remove("hidden");
    document.title=pageTitleWithUnread("Trust Sell — Buy & Sell with Trust");
    setActiveNav("home");
    renderCats();renderAds();renderRecentSearches();renderTrending();
    return;
  }
  if(r.name==="search"||r.name==="category"){showResultsRoute(r);return}
  if(r.name==="shops"){showShopsDirectory();return}
  if(r.name==="contact"||r.name==="support"){showContactScreen();return}
  if(PAGES[r.name]){showScreen(null);renderPage(r.name);setActiveNav("");return}
  if(r.name==="sell"){showSellScreen();return}
  if(r.name==="chats"){showChatsScreen();return}
  if(r.name==="chat"){showChatRoute(r.param);return}
  if(r.name==="profile"){showProfileScreen();return}
  if(r.name==="my-ads"){showMyAdsScreen();return}
  if(r.name==="favourites"){showFavouritesScreen();return}
  if(r.name==="subscription"){showSubscriptionScreen();return}
  if(r.name==="login"){showLoginScreen("login",r.param);return}
  if(r.name==="signup"){showLoginScreen("create",r.param);return}
  if(r.name==="seller"){showSellerPage(r.param);return}
  if(r.name==="ad"){showAd(r.param);return}
  if(r.name==="admin"){showAdminScreen();return}
  replaceHash("#/");applyRoute();
}
window.addEventListener("hashchange",function(){navOnHashChange();applyRoute()});
var dtScrollHideTimer=null;
window.addEventListener("scroll",function(){
  if(!document.body.classList.contains("detail-open"))return;
  var det=document.querySelector(".dt-details");
  if(det){var r=det.getBoundingClientRect();
    document.body.classList.toggle("dt-over-details",r.top<window.innerHeight-70&&r.bottom>window.innerHeight-190)}
  document.body.classList.add("dt-scrolling");
  clearTimeout(dtScrollHideTimer);
  dtScrollHideTimer=setTimeout(function(){
    document.body.classList.remove("dt-scrolling")},1600);
},{passive:true});
function closeOv(id){
  if(id==="ovAdmin"){goBackTo("#/");return}
  if(id==="ovSell")closeVideoRecorder();
  if(id==="ovChat"){
    var rn=currentRoute().name;
    if(rn==="chat"){goBackTo("#/chats");return}
    if(rn==="chats"){goBackTo("#/");return}
  }
  goBack();
}
document.addEventListener("keydown",function(e){
  if(e.key!=="Escape")return;
  if($("imgViewer")&&$("imgViewer").classList.contains("open")){closeImgViewer();return}
  hideSuggest();
  if($("deleteConfirm").classList.contains("open")){closeDeleteConfirm();return}
  if($("reportConfirm").classList.contains("open")){closeReportConfirm();return}
  if($("offerBox")&&$("offerBox").classList.contains("open")){closeOffer();return}
  if($("priceEdit").classList.contains("open")){closePriceEdit();return}
  if($("deliveryChooser")&&$("deliveryChooser").classList.contains("open")){closeDeliveryChooser();return}
  if($("chatReportConfirm").classList.contains("open")){closeChatReport();return}
  if($("adminActionConfirm").classList.contains("open")){closeAdminAction();return}
});
$("deleteConfirm").addEventListener("click",function(e){
  if(e.target===this)closeDeleteConfirm();
});
$("reportConfirm").addEventListener("click",function(e){
  if(e.target===this)closeReportConfirm();
});
$("priceEdit").addEventListener("click",function(e){
  if(e.target===this)closePriceEdit();
});
$("chatReportConfirm").addEventListener("click",function(e){
  if(e.target===this)closeChatReport();
});
if($("deliveryChooser"))$("deliveryChooser").addEventListener("click",function(e){
  if(e.target===this)closeDeliveryChooser();
});
$("adminActionConfirm").addEventListener("click",function(e){
  if(e.target===this)closeAdminAction();
});

