/* Filters and seller helpers. */
"use strict";
var FILTER_BRANDS={
 mobiles:["iPhone","Samsung","Infinix","Tecno","Vivo","Oppo","Xiaomi","Realme","Huawei","Nokia"],
 cars:["Toyota","Honda","Suzuki","Kia","Hyundai","Daihatsu","Nissan","Mitsubishi"],
 bikes:["Honda","Yamaha","Suzuki","Road Prince","Unique"],
 electronics:["Samsung","LG","Sony","Haier","Dawlance","Pel","TCL","Dell","HP","Lenovo","Apple","Asus","Acer"],
 computers:["HP","Dell","Lenovo","Apple","Asus","Acer"],
 appliances:["Haier","Dawlance","Pel","Orient","Gree","LG","Samsung"],
 gaming:["PlayStation","Xbox","Nintendo"],
 watches:["Rolex","Casio","Fossil","Smart Watch"],
 music:["Yamaha","Casio","Roland","Korg","Fender","Gibson","Ibanez"]
};
function emptyFilters(){
  return {brand:"",model:"",minPrice:"",maxPrice:"",city:"",area:"",cond:"",deal:"",
    verified:false,livePic:false,video:false};
}
function filtersActive(){
  var f=state.filters||{};
  return !!(f.brand||f.model||f.minPrice||f.maxPrice||f.city||f.area||f.cond||f.deal
    ||f.verified||f.livePic||f.video);
}
function filterCount(){
  var f=state.filters||{},n=0;
  ["brand","model","city","area","cond","deal"].forEach(function(k){if(f[k])n++});
  if(f.minPrice||f.maxPrice)n++;
  if(f.verified)n++;if(f.livePic)n++;if(f.video)n++;
  return n;
}
function brandMatchAd(ad,name){
  var sp=adSpecs(ad);
  if(sp.brand&&normText(sp.brand)===normText(name))return true;
  if(name==="iPhone"&&normText(sp.brand)==="apple")return true;
  var bw=normText(name).split(" ").filter(Boolean);
  var hay=" "+normText((ad.title||"")+" "+((ad.tags||[]).join(" "))+" "+(ad.desc||ad.description||""))+" ";
  return !!(bw.length&&bw.every(function(w){return hay.indexOf(" "+w+" ")>=0}));
}
function modelMatchAd(ad,name){
  var sp=adSpecs(ad);
  if(sp.model&&normText(sp.model)===normText(name))return true;
  var mw=normText(name).split(" ").filter(Boolean);
  var hay=" "+normText((ad.title||"")+" "+((ad.tags||[]).join(" "))) +" ";
  return !!(mw.length&&mw.every(function(w){return hay.indexOf(" "+w+" ")>=0}));
}
function filterMatch(ad){
  var f=state.filters||{};
  if(f.brand&&!brandMatchAd(ad,f.brand))return false;
  if(f.model&&!modelMatchAd(ad,f.model))return false;
  var price=Number(ad.price)||0;
  if(f.minPrice&&price<Number(f.minPrice))return false;
  if(f.maxPrice&&price>Number(f.maxPrice))return false;
  if(f.city&&ad.city!==f.city)return false;
  if(f.area){
    var a=normText(ad.area),w=normText(f.area);
    if(a.indexOf(w)<0&&w.indexOf(a)<0)return false;
  }
  if(f.cond==="new"&&String(ad.cond).indexOf("Brand new")!==0)return false;
  if(f.cond==="used"&&String(ad.cond).indexOf("Used")!==0)return false;
  if(f.cond==="rent"&&String(ad.cond).indexOf("rent")<0)return false;
  if(f.deal&&normalizeDealOptions(ad.dealOptions).indexOf(f.deal)<0)return false;
  if(f.verified&&!hasVerifiedTick(state.sellerProfiles[ad.sellerUid]))return false;
  if(f.livePic&&!(ad.photoSource==="live"||ad.live))return false;
  if(f.video&&!ad.videoURL)return false;
  return true;
}
function setFilter(key,value){
  state.filters=state.filters||emptyFilters();
  state.filters[key]=value;
  if(key==="city")state.filters.area="";
  if(key==="brand")state.filters.model="";
  if(key==="verified"&&value){
    /* Account */
    var seen={};
    ADS.slice(0,80).forEach(function(ad){
      if(ad.sellerUid&&!seen[ad.sellerUid]){seen[ad.sellerUid]=1;
        ensureProfile(ad.sellerUid,{name:ad.seller,photoURL:ad.sellerPhotoURL});}
    });
  }
  state.adsShown=ADS_PAGE_SIZE;
  renderAds();
  if(filtersActive()&&!olderAdsDone)searchOlderAds(2);
}
function toggleFilterBrand(name){
  var f=state.filters||emptyFilters();
  if(state.q&&state.cat==="all"&&normText(name)!==normText(state.q)){runSearch(name);return}
  setFilter("brand",f.brand===name?"":name);
}
var priceFilterTimer=null;
function applyPriceFilterSoon(){
  clearTimeout(priceFilterTimer);
  priceFilterTimer=setTimeout(function(){
    var active=document.activeElement;
    var id=active&&(active.id==="fMinPrice"||active.id==="fMaxPrice")?active.id:"";
    applyPriceFilter();
    if(id){var el=$(id);if(el){el.focus();
      try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}}
  },600);
}
function applyPriceFilter(){
  var minEl=$("fMinPrice"),maxEl=$("fMaxPrice");
  var min=minEl?String(minEl.value||"").replace(/[^0-9]/g,""):"";
  var max=maxEl?String(maxEl.value||"").replace(/[^0-9]/g,""):"";
  if(min&&max&&Number(min)>Number(max)){var t=min;min=max;max=t;
    if(minEl)minEl.value=min;if(maxEl)maxEl.value=max;}
  state.filters=state.filters||emptyFilters();
  state.filters.minPrice=min;state.filters.maxPrice=max;
  state.adsShown=ADS_PAGE_SIZE;
  renderAds();
  if(filtersActive()&&!olderAdsDone)searchOlderAds(2);
}
function quickPriceFilter(max){
  var minEl=$("fMinPrice"),maxEl=$("fMaxPrice");
  if(minEl)minEl.value="";if(maxEl)maxEl.value=max||"";
  applyPriceFilter();
}
function clearFilter(key){
  state.filters=state.filters||emptyFilters();
  if(key==="price"){state.filters.minPrice="";state.filters.maxPrice="";
    var mn=$("fMinPrice"),mx=$("fMaxPrice");if(mn)mn.value="";if(mx)mx.value=""}
  else if(key==="city"){state.filters.city="";state.filters.area=""}
  else if(key==="brand"){state.filters.brand="";state.filters.model=""}
  else if(key==="verified"||key==="livePic"||key==="video")state.filters[key]=false;
  else state.filters[key]="";
  state.adsShown=ADS_PAGE_SIZE;
  renderAds();
}
function clearAllFilters(){
  state.filters=emptyFilters();state.filtersCollapsed=!isResultsRoute();state.showFilters=isResultsRoute();
  var fp=$("filterPanel");if(fp)fp.classList.remove("open");
  var fbd=$("filterBackdrop");if(fbd)fbd.classList.add("hidden");
  document.body.classList.remove("filter-open");
  state.sort="near";syncSortUI();
  var mn=$("fMinPrice"),mx=$("fMaxPrice");if(mn)mn.value="";if(mx)mx.value="";
  state.adsShown=ADS_PAGE_SIZE;
  renderAds();
}
function filterPanelVisible(){
  if(isResultsRoute())return true;
  return !state.filtersCollapsed
    &&(state.cat!=="all"||!!state.q||filtersActive()||state.showFilters);
}
var filterCatsOpen=false,filterCitiesOpen=false;
function panelSetCat(id){
  var keep=state.filters||emptyFilters();
  keep.brand="";keep.model="";
  state.filters=keep;state.filtersCollapsed=false;state.showFilters=true;
  state.cat=id;state.catFromSearch=false;state.adsShown=ADS_PAGE_SIZE;
  filterPanelSig="";
  navigate(resultsRoute(id,state.q));
  renderAds();
}
function toggleFilterCats(){filterCatsOpen=!filterCatsOpen;filterPanelSig="";renderFilterUI()}
function toggleFilterCities(){filterCitiesOpen=!filterCitiesOpen;filterPanelSig="";renderFilterUI()}
function filterCountBase(respectCat){
  return ADS.filter(function(ad){
    if(sellerBlocked(ad.sellerUid)&&!isAdmin())return false;
    if(state.q&&!searchScore(ad,state.q))return false;
    if(respectCat&&!searchOutsideCat&&state.cat!=="all"&&ad.cat!==state.cat
      &&!(state.cat==="cars"&&(ad.cat==="bikes"||ad.cat==="vehicleparts")))return false;
    return true;
  });
}
function countBy(list,keyFn){
  var out={};
  list.forEach(function(ad){var k=keyFn(ad);if(k)out[k]=(out[k]||0)+1});
  return out;
}
function filterRowHTML(label,count,on,onclick,extraClass){
  return '<button type="button" class="filter-row'+(extraClass?" "+extraClass:"")+(on?" on":"")+'" onclick="'+onclick+'"'
    +' aria-pressed="'+!!on+'" aria-label="'+esc(label)+(count!=null?", "+count+(count===1?" ad":" ads"):"")+'">'
    +'<span class="filter-row-name">'+esc(label)+'</span> '
    +(count!=null?'<span class="filter-row-count">'+count+'</span>':"")
    +'</button>';
}
function resultsChipData(){
  var cat=searchOutsideCat?"all":state.cat;
  if(state.q){
    var qt=normTokens(state.q);
    var hint={laptop:"computers",macbook:"computers",computer:"computers",
      mobile:"mobiles",phone:"mobiles",iphone:"mobiles",samsung:"mobiles",
      car:"cars",bike:"bikes",motorcycle:"bikes",fridge:"appliances",
      sofa:"furniture",watch:"watches",ps5:"gaming",ps4:"gaming",guitar:"music",gittar:"music",harmonium:"music",tabla:"music"};
    for(var hi=0;hi<qt.length;hi++)if(hint[qt[hi]]){cat=hint[qt[hi]];break}
  }
  if(cat==="all"&&state.q){
    var counts={},best="",bestN=0;
    ADS.forEach(function(ad){
      if(searchScore(ad,state.q)>0){counts[ad.cat]=(counts[ad.cat]||0)+1;
        if(counts[ad.cat]>bestN){bestN=counts[ad.cat];best=ad.cat}}
    });
    if(best&&FILTER_BRANDS[best])cat=best;
    else{
      var q=normText(state.q);
      Object.keys(FILTER_BRANDS).some(function(k){
        var hit=FILTER_BRANDS[k].some(function(b){
          var nb=normText(b);return q===nb||q.indexOf(nb+" ")===0||q.indexOf(" "+nb+" ")>=0;
        });
        if(hit)cat=k;return hit;
      });
    }
  }
  return{cat:cat,title:FILTER_BRANDS[cat]?"Brand":"Popular",
    items:(FILTER_BRANDS[cat]||(SUBCATS[cat]||SUBCATS.all||[])).filter(function(b,i,arr){return arr.indexOf(b)===i}).slice(0,10)};
}
function renderResultsBrandChips(){
  var box=$("resultsBrandChips");if(!box)return;
  if(!isResultsRoute()){box.className="results-brand-row hidden";box.innerHTML="";return}
  var data=resultsChipData(),f=state.filters||emptyFilters();
  box.className="results-brand-row";
  box.innerHTML='<span class="results-brand-label">'+esc(state.q?'Related searches':data.title)+'</span>'
    +'<div class="results-brand-scroll">'
    +data.items.map(function(b){
      var on=f.brand===b||(state.cat==="all"&&state.q&&normText(state.q)===normText(b));
      return '<button type="button" class="filter-brand results-brand'+(on?" on":"")+'" '
        +'onclick="toggleFilterBrand('+jsArg(b)+')" aria-pressed="'+on+'">'+esc(b)+'</button>';
    }).join("")+'</div>';
}
var filterPanelSig="";
function renderFilterUI(){
  var section=$("adsSection");if(!section)return;
  renderResultsBrandChips();
  var f=state.filters||emptyFilters();
  var visible=filterPanelVisible();
  section.classList.toggle("filters-on",visible);
  var btn=$("filterBtn");
  if(btn)btn.setAttribute("aria-expanded",
    (visible||($("filterPanel")&&$("filterPanel").classList.contains("open")))?"true":"false");
  var badge=$("filterCount"),n=filterCount();
  if(badge){badge.textContent=n;badge.classList.toggle("hidden",!n)}
  /* Filters */
  var chips=$("filterChips");
  if(chips){
    if(!filtersActive()){chips.className="filter-chips hidden";chips.innerHTML=""}
    else{
      var items=[];
      if(f.brand)items.push(["brand",f.brand]);
      if(f.model)items.push(["model",f.model]);
      if(f.minPrice||f.maxPrice)items.push(["price",
        (f.minPrice?rs(Number(f.minPrice)):"Any")+" – "+(f.maxPrice?rs(Number(f.maxPrice)):"Any")]);
      if(f.city)items.push(["city",f.city]);
      if(f.area)items.push(["area",f.area]);
      if(f.cond)items.push(["cond",f.cond==="new"?"Brand new":f.cond==="used"?"Used":"For rent"]);
      if(f.deal)items.push(["deal",f.deal==="face"?"Face-to-face":f.deal==="delivery"?"Delivery available":"Pickup"]);
      if(f.verified)items.push(["verified","Green-tick sellers"]);
      if(f.livePic)items.push(["livePic","Live pic"]);
      if(f.video)items.push(["video","With video"]);
      chips.className="filter-chips";
      chips.innerHTML='<span class="filter-chips-label">Filters:</span>'
        +items.map(function(it){
          return '<button type="button" class="filter-chip" onclick="clearFilter(\''+it[0]+'\')" '
            +'aria-label="Remove filter '+esc(it[1])+'">'+esc(it[1])+' <span aria-hidden="true">×</span></button>';
        }).join("")
        +'<button type="button" class="filter-chip clear" onclick="clearAllFilters()">Clear all filters</button>';
    }
  }
  var panel=$("filterPanel");if(!panel)return;
  var chipData=resultsChipData();
  var sig=[state.cat,state.q,chipData.cat,f.brand,f.model,f.minPrice,f.maxPrice,f.city,f.area,f.cond,f.deal,f.verified,f.livePic,f.video,state.sort,searchOutsideCat?1:0,ADS.length,filterCatsOpen?1:0,filterCitiesOpen?1:0].join("|");
  if(sig===filterPanelSig&&panel.innerHTML)return;
  filterPanelSig=sig;
  var brands=chipData.items.slice();
  ADS.forEach(function(ad){var br=adSpecs(ad).brand;
    if(br&&brands.every(function(b){return normText(b)!==normText(br)}))brands.push(String(br).trim())});
  brands=brands.slice(0,14);
  var brandTitle=chipData.title;
  var activeCat=searchOutsideCat?"all":state.cat;
  /* Counts come from the ads already loaded, inside the current search. */
  var catBase=filterCountBase(state.q&&state.cat!=="all"&&!searchOutsideCat);
  var catCounts=countBy(catBase,function(ad){return ad.cat});
  var base=filterCountBase(true);
  var cityCounts=countBy(base,function(ad){return ad.city});
  var cityNames=Object.keys(CITIES).filter(function(c){return cityCounts[c]||f.city===c})
    .sort(function(a,b){return (cityCounts[b]||0)-(cityCounts[a]||0)});
  var cityShown=filterCitiesOpen?cityNames:cityNames.slice(0,7);
  if(f.city&&cityShown.indexOf(f.city)<0)cityShown.push(f.city);
  var areaCounts=f.city?countBy(base.filter(function(ad){return ad.city===f.city}),
    function(ad){return ad.area}):{};
  var areaNames=Object.keys(areaCounts).sort(function(a,b){return areaCounts[b]-areaCounts[a]});
  (CITY_AREAS[f.city]||[]).forEach(function(a){if(areaNames.indexOf(a)<0)areaNames.push(a)});
  if(f.area&&areaNames.indexOf(f.area)<0)areaNames.unshift(f.area);
  var brandCounts={};
  brands.forEach(function(b){
    brandCounts[b]=base.filter(function(ad){return brandMatchAd(ad,b)}).length;
  });
  var modelBase=f.brand?base.filter(function(ad){return brandMatchAd(ad,f.brand)}):base;
  var modelCounts=countBy(modelBase,function(ad){
    var m=adSpecs(ad).model;if(m)return String(m).trim();
    var title=String(ad.title||"");
    var hit=title.match(/\b(iPhone\s?\d{1,2}(?:\s?(?:Pro|Max|Plus|Mini))?|Galaxy\s?[A-Za-z]\d{1,3}|[A-Za-z]\d{1,3}[A-Za-z]?)\b/);
    if(hit&&/\d/.test(hit[1]))return hit[1].replace(/\s+/g," ").trim();
    return ""});
  var modelNames=Object.keys(modelCounts)
    .sort(function(a,b){return modelCounts[b]-modelCounts[a]}).slice(0,10);
  if(f.model&&modelNames.indexOf(f.model)<0)modelNames.unshift(f.model);
  var catShown=filterCatsOpen?CATS:CATS.slice(0,9);
  if(!catShown.some(function(c){return c.id===activeCat})){
    var ac=CATS.filter(function(c){return c.id===activeCat})[0];
    if(ac)catShown=catShown.concat([ac]);
  }
  panel.innerHTML=
    '<div class="filter-head"><b>Filters</b> '
    +(filtersActive()?'<button type="button" class="filter-clear" onclick="clearAllFilters()">Reset filters</button> ':"")
    +'<button type="button" class="filter-close" onclick="closeFilterPanel()" aria-label="Close filters">×</button></div>'
    +'<div class="filter-group"><span class="filter-label">Categories</span>'
    +'<div class="filter-list">'
    +catShown.map(function(c){
        return filterRowHTML(c.name,c.id==="all"?catBase.length:(catCounts[c.id]||0),
          activeCat===c.id,"panelSetCat('"+c.id+"')");
      }).join(" ")
    +'</div>'
    +(CATS.length>9?'<button type="button" class="filter-more" onclick="toggleFilterCats()" aria-expanded="'+filterCatsOpen+'">'
      +(filterCatsOpen?"Show less categories":"Show all categories")+'</button>':"")
    +'</div>'
    +'<div class="filter-group"><span class="filter-label">Location</span>'
    +'<div class="filter-list">'
    +filterRowHTML("All Pakistan",base.length,!f.city,"setFilter('city','')")
    +" "+cityShown.map(function(c){
        return filterRowHTML(c,cityCounts[c]||0,f.city===c,
          "setFilter('city',"+(f.city===c?"''":jsArg(c))+")");
      }).join(" ")
    +'</div>'
    +(cityNames.length>7?'<button type="button" class="filter-more" onclick="toggleFilterCities()" aria-expanded="'+filterCitiesOpen+'">'
      +(filterCitiesOpen?"Show less cities":"Show all cities")+'</button>':"")
    +(f.city
      ?'<div class="filter-sub"><span class="filter-label">Areas in '+esc(f.city)+'</span>'
       +'<div class="filter-list filter-list-scroll">'
       +filterRowHTML("All areas",cityCounts[f.city]||0,!f.area,"setFilter('area','')","filter-row-sub")
       +" "+areaNames.map(function(a){
           return filterRowHTML(a,areaCounts[a]!=null?areaCounts[a]:null,f.area===a,
             "setFilter('area',"+(f.area===a?"''":jsArg(a))+")","filter-row-sub");
         }).join(" ")
       +'</div></div>'
      :"")
    +'</div>'
    +(brands.length
      ?'<div class="filter-group"><span class="filter-label">'+brandTitle+'</span>'
       +'<div class="filter-list">'
       +brands.map(function(b){
          return filterRowHTML(b,brandCounts[b]||0,f.brand===b,
            "toggleFilterBrand("+jsArg(b)+")");
        }).join(" ")
       +'</div></div>'
      :"")
    +(modelNames.length
      ?'<div class="filter-group"><span class="filter-label">Model</span>'
       +'<div class="filter-list">'
       +modelNames.map(function(m){
          return filterRowHTML(m,modelCounts[m]||0,f.model===m,
            "setFilter('model',"+(f.model===m?"''":jsArg(m))+")");
        }).join(" ")
       +'</div></div>'
      :"")
    +'<div class="filter-group"><span class="filter-label">Price (Rs)</span>'
    +'<div class="filter-price-row">'
    +'<input class="inp filter-inp" id="fMinPrice" type="number" min="0" inputmode="numeric" placeholder="Min" value="'+esc(f.minPrice)+'" oninput="applyPriceFilterSoon()" onchange="applyPriceFilter()" onkeydown="if(event.key===\'Enter\'){event.preventDefault();applyPriceFilter()}">'
    +'<span class="filter-price-sep">–</span>'
    +'<input class="inp filter-inp" id="fMaxPrice" type="number" min="0" inputmode="numeric" placeholder="Max" value="'+esc(f.maxPrice)+'" oninput="applyPriceFilterSoon()" onchange="applyPriceFilter()" onkeydown="if(event.key===\'Enter\'){event.preventDefault();applyPriceFilter()}">'
    +'</div><div class="filter-quick">'
    +[["Under 10,000",10000],["Under 50,000",50000],["Under 1 Lac",100000],["Under 5 Lac",500000]].map(function(q){
        return '<button type="button" class="filter-brand'+(String(f.maxPrice)===String(q[1])&&!f.minPrice?" on":"")+'" onclick="quickPriceFilter('+q[1]+')">'+q[0]+'</button>';
      }).join(" ")
    +'</div></div>'
    +'<div class="filter-group"><span class="filter-label">Condition</span><div class="filter-brand-chips">'
    +[["","Any"],["new","Brand new"],["used","Used"],["rent","For rent"]].map(function(o){
        var cc=o[0]?base.filter(function(ad){
          var c=String(ad.cond||"");
          return o[0]==="new"?c.indexOf("Brand new")===0
            :o[0]==="used"?c.indexOf("Used")===0:c.indexOf("rent")>=0;
        }).length:base.length;
        return '<button type="button" class="filter-brand'+(f.cond===o[0]?" on":"")+'" onclick="setFilter(\'cond\',\''+o[0]+'\')" aria-pressed="'+(f.cond===o[0])+'" aria-label="'+o[1]+', '+cc+(cc===1?' ad':' ads')+'">'+o[1]+' ('+cc+')</button>';
      }).join(" ")
    +'</div></div>'
    +'<div class="filter-group"><label class="filter-label" for="fDeal">Deal option</label>'
    +'<select class="inp filter-inp" id="fDeal" onchange="setFilter(\'deal\',this.value)">'
    +'<option value="">Any deal</option>'
    +'<option value="face"'+(f.deal==="face"?" selected":"")+'>Face-to-face</option>'
    +'<option value="delivery"'+(f.deal==="delivery"?" selected":"")+'>Delivery available</option>'
    +'<option value="pickup"'+(f.deal==="pickup"?" selected":"")+'>Pickup</option>'
    +'</select></div>'
    +'<div class="filter-group filter-toggles">'
    +'<label class="filter-toggle"><input type="checkbox" '+(f.verified?"checked ":"")+'onchange="setFilter(\'verified\',this.checked)"><span>Green-tick sellers only</span></label> '
    +'<label class="filter-toggle"><input type="checkbox" '+(f.livePic?"checked ":"")+'onchange="setFilter(\'livePic\',this.checked)"><span>Live pic ads only</span></label> '
    +'<label class="filter-toggle"><input type="checkbox" '+(f.video?"checked ":"")+'onchange="setFilter(\'video\',this.checked)"><span>Ads with video</span></label>'
    +'</div>'
    +'<button type="button" class="btn primary filter-show" onclick="closeFilterPanel()">Show ads</button>';
}
function toggleFilterPanel(e){
  if(e)e.stopPropagation();
  var panel=$("filterPanel");if(!panel)return;
  if(window.matchMedia&&window.matchMedia("(max-width:1023px)").matches){
    var open=panel.classList.toggle("open");
    var bd=$("filterBackdrop");if(bd)bd.classList.toggle("hidden",!open);
    document.body.classList.toggle("filter-open",open);
    var btn=$("filterBtn");if(btn)btn.setAttribute("aria-expanded",open?"true":"false");
    if(open)renderFilterUI();
  }else if(isResultsRoute()){
    state.filtersCollapsed=false;state.showFilters=true;
    renderFilterUI();
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  }else{
    if(filterPanelVisible())state.filtersCollapsed=true;
    else{state.filtersCollapsed=false;state.showFilters=true}
    renderFilterUI();
  }
}
function closeFilterPanel(){
  var panel=$("filterPanel");
  if(panel)panel.classList.remove("open");
  if(!(window.matchMedia&&window.matchMedia("(max-width:1023px)").matches)&&!isResultsRoute()){
    state.filtersCollapsed=true;state.showFilters=false;renderFilterUI();}
  var bd=$("filterBackdrop");if(bd)bd.classList.add("hidden");
  document.body.classList.remove("filter-open");
  var btn=$("filterBtn");if(btn)btn.setAttribute("aria-expanded",filterPanelVisible()?"true":"false");
}
/* Ad cards */
function cardTimeText(ad){
  if(!ad||typeof ad.hrs!=="number"||!isFinite(ad.hrs))return "";
  var h=Math.max(0,ad.hrs);
  if(h<1)return "Just now";
  if(h<24)return h+(h===1?" hour ago":" hours ago");
  var d=Math.round(h/24);
  if(d===1)return "Yesterday";
  if(d<7)return d+" days ago";
  if(d<30){var w=Math.round(d/7);return w+(w===1?" week ago":" weeks ago")}
  var m=Math.round(d/30);return m+(m===1?" month ago":" months ago");
}
/* Shops */
var DEAL_OPTS=[
 {id:"face",short:"Face-to-face",label:"Face-to-face deal"},
 {id:"delivery",short:"Delivery",label:"Delivery available"},
 {id:"pickup",short:"Pickup",label:"Pickup — buyer collects"}];
function normalizeDealOptions(v){
  var out=[];
  if(Array.isArray(v))DEAL_OPTS.forEach(function(o){if(v.indexOf(o.id)>=0)out.push(o.id)});
  return out.length?out:["face"];
}
function dealLabels(ad,short){
  var opts=normalizeDealOptions(ad&&ad.dealOptions);
  return DEAL_OPTS.filter(function(o){return opts.indexOf(o.id)>=0})
    .map(function(o){return short?o.short:o.label});
}
function selectedDealOptions(){
  var boxes=document.querySelectorAll('input[name="dealOpt"]:checked'),out=[];
  for(var i=0;i<boxes.length;i++)out.push(boxes[i].value);
  return normalizeDealOptions(out);
}
function resetDealOptions(){
  var boxes=document.querySelectorAll('input[name="dealOpt"]');
  for(var i=0;i<boxes.length;i++)boxes[i].checked=(boxes[i].value==="face");
}
/* Categories */
function catSuggest(input,showAll){
  var box=$("sCatSuggest");if(!box)return;
  var q=normText(input.value);
  var list=CATS.filter(function(c){return c.id!=="all"}).filter(function(c){
    if(showAll&&(!q||q===normText(c.name)))return true;
    if(!q)return true;
    var words=normText(c.name+" "+c.s+" "+c.alias).split(" ");
    return q.split(" ").every(function(t){return wordMatch(words,t)});
  }).slice(0,7);
  if(q&&list.length<7){
    Object.keys(SUBCATS).forEach(function(k){
      if(k==="all"||list.some(function(c){return c.id===k}))return;
      var hit=SUBCATS[k].some(function(t){
        var w=normText(t).split(" ");
        return q.split(" ").every(function(x){return wordMatch(w,x)})});
      if(hit&&list.length<7)list.push(catById(k));
    });
  }
  if(!list.length){box.innerHTML='<div class="suggest-empty">No category matches — try “mobile”, “car” or “sofa”.</div>';box.classList.remove("hidden");return}
  box.innerHTML=list.map(function(c){
    return '<button type="button" onmousedown="event.preventDefault();pickCat(\''+c.id+'\')"><span>'+esc(c.name)+'</span><span class="kind"> Category</span></button>';
  }).join("");
  box.classList.remove("hidden");
}
function renderSellCats(){
  var box=$("sellCats");if(!box)return;
  var sel=$("sCat")?$("sCat").value:"";
  box.innerHTML=CATS.filter(function(c){return c.id!=="all"}).map(function(c){
    return '<button type="button" class="sell-cat'+(sel===c.id?" active":"")+'" style="--tint:'+c.tint+';--tintc:'+c.tintc+'" onclick="pickCat(\''+c.id+'\')" aria-pressed="'+(sel===c.id)+'"><span class="cic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+c.icon+'</svg></span> <span>'+esc(c.s||c.name)+'</span></button>';
  }).join("");
  var act=box.querySelector(".sell-cat.active");
  if(act&&act.scrollIntoView)act.scrollIntoView({block:"nearest",inline:"nearest"});
}
function pickCat(id){
  $("sCat").value=id;$("sCatSearch").value=catById(id).name;hideCatSuggest();renderSellCats();renderSellSpecs();
  var t=$("sTitle");if(t&&t.value.trim())titleSuggest(t);
  renderSellCatHint();
}
function hideCatSuggest(){
  var box=$("sCatSuggest");if(box)box.classList.add("hidden");
  var inp=$("sCatSearch"),sel=$("sCat");
  if(inp&&sel&&normText(inp.value)!==normText(catById(sel.value).name))
    inp.value=catById(sel.value).name;
}
var TITLE_IDEAS=[
 {k:"led tv smart television",cat:"electronics",t:["LED TV 32 Inch - Good Condition","Smart LED TV 43 Inch - Full HD, Remote Included","LED TV 40 Inch - Neat and Clean, Working Perfect"]},
 {k:"mobile phone iphone samsung infinix tecno vivo oppo xiaomi realme smartphone",cat:"mobiles",t:["Mobile Phone - PTA Approved, Good Condition","iPhone - PTA Approved, Full Box","Samsung Mobile - Neat Condition, All OK","Infinix Mobile - Good Battery, PTA Approved"]},
 {k:"bike motorcycle cg cd yamaha honda 125 70",cat:"bikes",t:["Honda CG 125 - Good Condition, Documents Clear","Honda CD 70 - Neat Condition, Documents Clear","Motorcycle - Good Engine, Ready to Ride"]},
 {k:"car corolla civic mehran cultus alto wagon city fortuner suzuki toyota",cat:"cars",t:["Toyota Corolla - Good Condition, Documents Clear","Suzuki Mehran - Neat Condition, Family Used","Car - Automatic, Good Condition, Documents Clear"]},
 {k:"fridge refrigerator freezer",cat:"appliances",t:["Fridge - Good Cooling, Neat Condition","Deep Freezer - Good Condition, Working Perfect"]},
 {k:"ac air conditioner inverter split",cat:"appliances",t:["Split AC 1.5 Ton Inverter - Good Cooling","AC 1 Ton - Neat Condition, Working Perfect"]},
 {k:"sofa bed furniture dining wardrobe almari table chair",cat:"furniture",t:["Sofa Set - Neat and Clean, Good Condition","Double Bed - Solid Wood, Good Condition","Dining Table Set - Neat Condition"]},
 {k:"laptop macbook computer pc",cat:"computers",t:["Laptop - Good Condition, Battery Backup Good","MacBook - Neat Condition, All OK","Gaming PC - Good Condition, Ready to Use"]},
 {k:"washing machine",cat:"appliances",t:["Washing Machine - Good Condition, Working Perfect"]},
 {k:"ps5 ps4 playstation gaming",cat:"gaming",t:["PS5 Console - Good Condition, Controller Included","PS4 Console - Neat Condition, Games Included"]},
 {k:"flat house plot portion property rent",cat:"property",t:["Flat for Sale - Good Location","House for Sale - Neat Condition, Clear Documents","Plot for Sale - Good Location"]},
 {k:"watch smartwatch gold ring chain jewellery",cat:"watches",t:["Watch - Neat Condition","Smart Watch - Good Condition, Box Included"]},
 {k:"kurta suit shoes sneakers fashion dress",cat:"fashion",t:["Kurta - Neat Condition, Size Medium","Shoes - Good Condition"]},
 {k:"goat cow bakra dog cat parrot pet",cat:"animals",t:["Goat - Healthy, Good Weight","Parrot - Healthy and Active"]},
 {k:"cycle bicycle cricket dumbbell gym",cat:"books",t:["Bicycle - Good Condition, Ready to Ride","Cricket Bat - Good Condition","Dumbbells Set - Good Condition"]},
 {k:"generator ups breaker mcb electrical switch wire",cat:"electronics",t:["Generator - Good Condition, Working Perfect","UPS with Battery - Good Backup","Breaker - Good Condition, Working Perfect"]},
 {k:"fan ceiling pedestal exhaust",cat:"appliances",t:["Ceiling Fan - Good Condition, Working Perfect","Pedestal Fan - Neat Condition, Working Perfect"]},
 {k:"guitar gittar harmonium tabla keyboard piano dholak rabab sitar bansuri music instrument",cat:"music",t:["Acoustic Guitar - Good Condition, Ready to Play","Harmonium - Good Condition, Working Perfect","Tabla Set - Neat Condition"]}
];
function titleSuggest(input){
  renderSellCatHint();
  var box=$("sTitleSuggest");if(!box)return;
  var q=normText(input.value);
  if(q.length<2){box.classList.add("hidden");box.innerHTML="";return}
  var city=(state.user&&state.user.city)||state.city||"Karachi";
  var condEl=$("sCond"),cond=condEl?condEl.value:"";
  var catEl=$("sCat"),selCat=catEl?catEl.value:"";
  var seen={},out=[];
  function add(t){t=t.slice(0,80);if(!seen[t]&&normText(t)!==q){seen[t]=1;out.push(t)}}
  TITLE_IDEAS.forEach(function(g){
    var words=g.k.split(" ");
    var hit=q.split(" ").some(function(t){return t.length>=2&&wordMatch(words,t)});
    if(!hit)return;
    g.t.forEach(add);
  });
  if(selCat&&SUBCATS[selCat]){
    SUBCATS[selCat].forEach(function(t){
      var w=normText(t).split(" ");
      if(q.split(" ").some(function(x){return x.length>=2&&wordMatch(w,x)}))
        add(t+" - Good Condition");
    });
  }
  /* Shops */
  var own=input.value.trim().replace(/\s+/g," ");
  if(own.length>=3&&own.length<=40){
    var cap=own.charAt(0).toUpperCase()+own.slice(1);
    add(cap+" - Good Condition");
    if(cond&&cond.indexOf("Used")!==0)add(cap+" - "+cond);
    add(cap+" - "+city);
  }
  out=out.slice(0,6);
  if(!out.length){box.classList.add("hidden");box.innerHTML="";return}
  box.innerHTML=out.map(function(t){
    return '<button type="button" onmousedown="event.preventDefault();pickTitle(this)" data-title="'+esc(t)+'"><span>'+esc(t)+'</span><span class="kind"> Title</span></button>';
  }).join("");
  box.classList.remove("hidden");
}
var SELL_CAT_WORDS={
 mobiles:"mobile phone samsung iphone infinix tecno vivo oppo xiaomi redmi realme smartphone pta",
 cars:"car gaari gadi corolla civic mehran cultus alto wagon fortuner suzuki toyota honda city",
 bikes:"bike motorcycle motorbike cg cd yamaha honda125",
 vehicleparts:"tyre tire alloy rim spare parts",
 property:"ghar flat house plot portion rent kiraya zameen apartment makan dukaan",
 electronics:"tv led television camera breaker mcb inverter solar generator ups",
 computers:"laptop macbook computer pc monitor keyboard printer",
 gaming:"ps5 ps4 playstation xbox gaming console controller",
 appliances:"fridge refrigerator freezer washing machine ac pankha fan ceiling pedestal geyser iron kettle oven dryer",
 fashion:"kurta suit kapre jootay shoes sneakers dress fashion",
 beauty:"makeup perfume cosmetics lipstick skincare beauty",
 furniture:"sofa bed bistar furniture dining wardrobe almari table mez chair kursi",
 homegarden:"garden plants poday lamp curtains decor",
 jobs:"nokri naukri job vacancy employment",
 services:"service repair plumber electrician mechanic tutor mistri",
 animals:"bakra goat cow gai dog kutta cat billi parrot tota murgi janwar pet",
 kids:"bachay toys khilonay baby pram kids",
 books:"kitab book cricket bat gym dumbbell sports cycle bicycle",
 business:"dukan shop business machinery restaurant equipment",
 agriculture:"tractor kheti farming zameen seeds beej",
 watches:"watch ghari smartwatch gold sona jewellery ring chain",
 music:"guitar gittar harmonium tabla keyboard piano dholak rabab sitar bansuri music instrument baja"
};
function suggestSellCat(){
  var t=$("sTitle"),d=$("sDesc");
  var text=normText(translateUrduQuery(((t?t.value:"")+" "+(d?d.value:"")).trim()));
  if(text.length<2)return null;
  var words=text.split(" "),best=null,bestScore=0;
  Object.keys(SELL_CAT_WORDS).forEach(function(id){
    var keys=SELL_CAT_WORDS[id].split(" "),score=0;
    words.forEach(function(w){
      if(w.length<2)return;
      if(keys.indexOf(w)>=0)score+=3;
      else if(wordMatch(keys,w))score+=2;
    });
    var cat=catById(id);
    if(cat&&cat.alias&&words.some(function(w){return w.length>=3&&wordMatch(normText(cat.alias).split(" "),w)}))score+=1;
    if(score>bestScore){bestScore=score;best=id}
  });
  return bestScore>=2?best:null;
}
function renderSellCatHint(){
  var box=$("sellCatHint");if(!box)return;
  var sel=$("sCat")?$("sCat").value:"";
  var sug=suggestSellCat();
  if(!sug||sug===sel){box.className="sell-cat-hint hidden";box.innerHTML="";return}
  var cat=catById(sug);
  box.className="sell-cat-hint";
  box.innerHTML='<span>Suggested category:</span>'
    +'<button type="button" class="sell-cat-hint-btn" onclick="pickCat(\''+sug+'\')">'
    +esc(cat.name)+' — tap to select</button>';
}
function pickTitle(btn){
  var t=$("sTitle");if(!t||!btn)return;
  t.value=btn.getAttribute("data-title")||btn.textContent.trim();
  hideTitleSuggest();t.focus();
}
function hideTitleSuggest(){var b=$("sTitleSuggest");if(b)b.classList.add("hidden")}
function fitCardImg(img){
  try{
    /* Ad cards */
    img.classList.remove("ph-contain");
    var ph=img.parentNode,bg=ph?ph.querySelector(".ph-bg"):null;
    if(bg)bg.remove();
  }catch(e){}
}
function adCardHTML(ad){
    var deal=ad.market&&ad.price<ad.market?Math.round((1-ad.price/ad.market)*100):0;
    var dropped=ad.prevPrice&&ad.price<ad.prevPrice;
    return '<article class="ad'+(ad.sold?' is-sold':'')+'" onclick="openAd('+jsArg(ad.id)+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openAd('+jsArg(ad.id)+')}" role="button" tabindex="0" aria-label="'+esc(ad.title)+'"'
    +(ad.videoURL?' onmouseenter="previewCardVideo(this,true)" onmouseleave="previewCardVideo(this,false)" onfocus="previewCardVideo(this,true)" onblur="previewCardVideo(this,false)"':"")+'>'
    +'<div class="ph">'+((ad.thumb||ad.img)?'<img class="ph-main" onload="fitCardImg(this)" src="'+esc(ad.thumb||ad.img)+'" alt="'+esc(ad.title)+'" loading="lazy" decoding="async" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\''+(CAT_PHOTO[ad.cat]||"img/other.svg")+'\'}">':"")
    +(ad.videoURL?'<video class="card-video" muted loop playsinline preload="none"'+(ad.thumb?' poster="'+esc(ad.thumb)+'"':"")+' data-ad-id="'+esc(ad.id)+'" aria-hidden="true"></video>':"")
    +(ad.sold?'<span class="sold-tag">SOLD</span>':"")
    +(isFeaturedAd(ad)||state.priceDropMarks[ad.id]||dropped||(deal>=8&&!dropped)
      ?'<span class="badge-stack">'
      +(isFeaturedAd(ad)?'<span class="badge featured-tag">★ Featured</span>':"")
      +(dropped?'<span class="badge price-drop-tag">↓ Was '+rs(ad.prevPrice)+'</span>'
        :state.priceDropMarks[ad.id]?'<span class="badge fav-drop-tag">↓ Price dropped</span>':"")
      +(deal>=8&&!dropped&&!state.priceDropMarks[ad.id]?'<span class="badge deal">'+deal+'% below market</span>':"")
      +'</span>':"")
    +(ad.videoURL?(ad.videoSource==="live"
        ?'<span class="badge live-video-tag"><i></i>LIVE VIDEO'+(ad.videoDuration?' · 0:'+String(Math.round(ad.videoDuration)).padStart(2,"0"):"")+'</span>'
        :'<span class="badge video-tag">▶ Video'+(ad.videoDuration?' · 0:'+String(Math.round(ad.videoDuration)).padStart(2,"0"):"")+'</span>'):"")
    +(photoTagHTML(ad)?'<span class="ph-chip">'+photoTagHTML(ad)+'</span>':"")
    +'<button class="fav'+(state.favs[ad.id]?" on":"")+'" data-fav-id="'+esc(ad.id)+'" aria-label="'+(state.favs[ad.id]?"Remove from favourites":"Save ad")+'" onclick="event.stopPropagation();toggleFav('+jsArg(ad.id)+',this)"><svg width="17" height="17" viewBox="0 0 24 24" fill="'+(state.favs[ad.id]?"currentColor":"none")+'" stroke="currentColor" stroke-width="2"><path d="M12 20.5S3.5 15 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3C20.5 15 12 20.5 12 20.5Z"/></svg></button>'
    +'</div>'
    +'<div class="bd"><div class="price-row"><div class="price'+(rs(ad.price).length>11?' price-long':"")+'">'+rs(ad.price)+(ad.cat==="property"?'<small> total</small>':"")+'</div></div> '
    +'<h3>'+esc(ad.title)+'</h3> '
    +(cardDetailText(ad)?'<div class="card-detail">'+esc(cardDetailText(ad))+'</div>':'<div class="card-detail card-cond">'+esc(ad.cond||"Used")+'</div>')
    +'<div class="card-meta"><div class="meta meta-loc" title="'+esc(locLabel(ad))+'">'+pinSvg()+'<span class="loc-txt">'+esc(locLabel(ad))+'</span>'+(cardDistText(ad)?'<span class="loc-dist"> \u00b7 '+esc(cardDistText(ad))+'</span>':"")+'</div>'
    +(cardTimeText(ad)?'<div class="meta-time">'+esc(cardTimeText(ad))+'</div>':"")
    +'</div></div></article>';
}
function renderAds(){
  var list=filteredAds();
  renderFilterUI();
  $("adsTitle").textContent=state.q?('Results for "'+state.q+'"'):(state.cat==="all"?"Ads near you":catById(state.cat).name+" near you");
  $("adsSub").textContent=list.length?list.length+(list.length===1?" ad":" ads")+" · "+(state.q?"best match first, then nearest":state.sort==="near"?(state.located?"nearest first, with distance":"nearest first"):state.sort==="low"?"lowest price first":state.sort==="high"?"highest price first":state.sort==="trust"?"highest Shop Trust Score first":"newest first"):(state.located?"Nearest first, with distance.":"Fresh ads from sellers across Pakistan.");
  if(list.some(function(a){return isFeaturedAd(a)}))
    $("adsSub").textContent="Featured first · "+$("adsSub").textContent;
  if(searchOutsideCat&&list.length&&!state.catFromSearch&&!(typeof exactCategoryForQuery==="function"&&exactCategoryForQuery(state.q)))
    $("adsSub").textContent="No results in "+catById(state.cat).name+" — showing results from all categories · "+$("adsSub").textContent;
  renderResultsHead(list);
  var bar=$("activeSearch");
  if(isResultsRoute()&&!state.q&&!filtersActive()){
    bar.className="active-search";bar.innerHTML="";
  }else if(state.q||state.cat!=="all"||filtersActive()){bar.className="active-search on";
    bar.innerHTML=(isResultsRoute()?"":'<span>'+(state.q?'Search:<b> "'+esc(state.q)+'"</b>':'')+((state.q||filtersActive())&&state.cat!=="all"?" · ":"")+(state.cat!=="all"?'Category:<b> '+esc(catById(state.cat).name)+'</b>':"")+(filtersActive()?(state.q||state.cat!=="all"?" · ":"")+'<b>'+filterCount()+(filterCount()===1?' filter':' filters')+'</b> on':"")+' — '+list.length+(list.length===1?' ad':' ads')+' found</span>')+(state.q?'<button class="save-search-btn" onclick="toggleSavedSearch()">'+(isSearchSaved(state.q)?'✓ Search saved':'Save search alert')+'</button>':"")+((!isResultsRoute()&&(state.q||state.cat!=="all"))?'<button onclick="clearSearch()">× Show all ads</button>':"");
  }else{bar.className="active-search";bar.innerHTML=""}
  if(!list.length&&!state.adsLoaded){
    $("adsSub").textContent="Loading ads\u2026";
    var sk="";for(var si=0;si<8;si++)sk+='<div class="ad skel" aria-hidden="true"><div class="ph skel-ph"></div><div class="bd"><div class="skel-line w40"></div><div class="skel-line w85"></div><div class="skel-line w60"></div></div></div>';
    $("adsGrid").innerHTML=sk;renderCatSections();renderTrending();return}
  if(!list.length&&state.adsError&&!state.q&&state.cat==="all"){
    $("adsGrid").innerHTML='<div class="empty"><b>Ads could not load</b> Check your internet connection, then tap Retry. Saved ads will appear here automatically when available.<br><br><button class="btn primary" onclick="retryAdsConnection()">Retry</button></div>';renderCatSections();renderTrending();return}
  if(!list.length){
    var searching=!!(state.q||state.cat!=="all"||filtersActive());
    $("adsGrid").innerHTML='<div class="empty"><span class="eic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10 5.5 4h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10v9H4z"/><path d="M9.5 19v-5h5v5"/></svg></span>'
    +'<b>'+(filtersActive()?"No ads match these filters":state.q?('No ads yet for "'+esc(state.q)+'"'):state.cat!=="all"?('No ads yet in '+esc(catById(state.cat).name)):"No ads yet — post the first one")+'</b>'
    +(filtersActive()?"Try a wider price range, another city, or clear the filters to see every ad.":state.q&&state.cat!=="all"?"We searched all categories too and found nothing. Check the spelling, or post this item yourself — buyers will find you here.":state.q?"Check the spelling, or post this item yourself — buyers will find you here.":state.cat!=="all"?"No ads in this category yet — post the first one and buyers will find you here.":"Post an ad with a live photo of your item — nearby buyers will chat with you here.")
    +'<br><br>'+(filtersActive()?'<button class="btn" onclick="clearAllFilters()">Remove filters</button> ':'')+((state.q||state.cat!=="all")?'<button class="btn" onclick="clearSearch()">Show all ads</button> ':"")+'<button class="btn primary" onclick="openSell()">Post an ad</button></div>'+olderAdsButtonHTML();renderCatSections();renderTrending();return}
  var homeAll=!isResultsRoute()&&state.cat==="all"&&!state.q&&!filtersActive();
  var desktopAll=homeAll&&window.innerWidth>=901;
  var homeFirst=desktopAll?14:10;
  var shown=homeAll&&!state.allAdsMore?Math.min(state.adsShown,homeFirst):state.adsShown;
  var similarHTML="";
  if(isResultsRoute()&&list.length<3&&window.innerWidth>=901){
    var seenIds={};list.forEach(function(a){seenIds[a.id]=1});
    var sim=ADS.filter(function(a){return !seenIds[a.id]&&!a.sold&&(state.cat==="all"||a.cat===state.cat)});
    if(sim.length<4)sim=sim.concat(ADS.filter(function(a){return !seenIds[a.id]&&!a.sold&&sim.indexOf(a)<0}));
    sim=sim.slice(0,8);
    if(sim.length)similarHTML='<div class="similar-ads"><div class="similar-head"><h3>Similar ads</h3><span>More to explore while new ads arrive</span></div><div class="similar-grid">'+sim.map(adCardHTML).join("")+'</div></div>';
  }
  $("adsGrid").innerHTML=list.slice(0,shown).map(adCardHTML).join("")
  +(isResultsRoute()&&list.length<3?'<button type="button" class="cat-post-tile post-strip" onclick="openSell()"><b>Post your ad</b> <span>More ads are coming here. Sell yours with a live photo.</span></button>':"")
  +similarHTML
  +(list.length>shown||(homeAll&&state.allAdsMore&&list.length>homeFirst)
    ?'<div class="ads-more"><p>Showing '+Math.min(shown,list.length)+' of '+list.length+(list.length===1?' ad':' ads')+'</p>'
      +(list.length>shown
        ?'<button class="btn ghost-violet" onclick="showMoreAds()">More</button>'
        :'<p class="ads-more-end">You have seen all '+list.length+(list.length===1?' ad':' ads')+'</p>')
      +'</div>'
    :"")
  +(list.length<=shown?olderAdsButtonHTML():"");
  renderCatSections();
  renderTrending();
  observeCardVideos();
}
function setAdsView(mode){
  var grid=$("adsGrid");if(!grid)return;
  grid.classList.toggle("list-view",mode==="list");
  var g=$("viewGridBtn"),l=$("viewListBtn");
  if(g){g.classList.toggle("active",mode!=="list");g.setAttribute("aria-pressed",mode!=="list"?"true":"false")}
  if(l){l.classList.toggle("active",mode==="list");l.setAttribute("aria-pressed",mode==="list"?"true":"false")}
  try{localStorage.setItem("ts-ads-view",mode)}catch(e){}
}
function applySavedAdsView(){
  var mode="grid";try{mode=localStorage.getItem("ts-ads-view")||"grid"}catch(e){}
  if(mode==="list")setAdsView("list");
}
function showMoreAds(){
  var homeAll=!isResultsRoute()&&state.cat==="all"&&!state.q&&!filtersActive();
  if(homeAll){var step=window.innerWidth>=901?14:10;
    state.adsShown=(state.allAdsMore?state.adsShown:step)+step;
    state.allAdsMore=true}
  else state.adsShown+=ADS_PAGE_SIZE;
  expandAdsListener();
  if(state.adsShown>=filteredAds().length&&!olderAdsDone)searchOlderAds(2);
  renderAds()}
function saveFavs(){try{localStorage.setItem("ts-favs",JSON.stringify(state.favs));
  localStorage.setItem("ts-fav-prices",JSON.stringify(state.favPrices))}catch(e){}}
function loadFavs(){try{var f=JSON.parse(localStorage.getItem("ts-favs")||"{}");if(f&&typeof f==="object")state.favs=f;
  var fp=JSON.parse(localStorage.getItem("ts-fav-prices")||"{}");if(fp&&typeof fp==="object")state.favPrices=fp}catch(e){}}
function toggleFav(id,btn){state.favs[id]=!state.favs[id];
  var ad=ADS.filter(function(a){return String(a.id)===String(id)})[0];
  if(state.favs[id]&&ad&&!state.favPrices[id])state.favPrices[id]=ad.price;
  if(!state.favs[id]){delete state.favPrices[id];delete state.priceDropMarks[id]}
  saveFavs();
  document.querySelectorAll('[data-fav-id="'+String(id).replace(/"/g,"")+'"]').forEach(function(b){
    b.classList.toggle("on",!!state.favs[id]);
    var svg=b.querySelector("svg");if(svg)svg.setAttribute("fill",state.favs[id]?"currentColor":"none");
    b.setAttribute("aria-label",state.favs[id]?"Remove from favourites":"Save ad")});
  if(ad&&state.user&&fbDb&&ad.sellerUid!==state.user.uid){
    var ref=fbDb.collection("priceAlerts").doc(state.user.uid+"_"+ad.id);
    if(state.favs[id]){
      if(!state.priceAlerts[String(ad.id)]){
        state.priceAlerts[String(ad.id)]={uid:state.user.uid,adId:String(ad.id),adTitle:ad.title,priceAtAlert:ad.price,notifiedPrice:0};
        ref.set({uid:state.user.uid,adId:String(ad.id),adTitle:ad.title,priceAtAlert:ad.price,notifiedPrice:0,
          createdAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(function(){});
      }
      toast("Saved — price-drop alert is on for this ad");
    }else{
      delete state.priceAlerts[String(ad.id)];
      ref.delete().catch(function(){});
      toast("Removed from favourites — price alert off");
    }
    return;
  }
  toast(state.favs[id]?"Saved — we will tell you here if the price drops":"Removed from favourites")}
var cardVideoObserver=null;
function observeCardVideos(){
  if(cardVideoObserver){cardVideoObserver.disconnect();cardVideoObserver=null}
  var videos=document.querySelectorAll("#adsGrid video.card-video,#catSections video.card-video");
  if(!videos.length||typeof IntersectionObserver==="undefined")return;
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(navigator.connection&&navigator.connection.saveData)return;
  cardVideoObserver=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      var card=en.target.closest?en.target.closest(".ad"):null;
      if(card)previewCardVideo(card,en.isIntersecting&&en.intersectionRatio>=0.55);
    });
  },{threshold:[0,0.55,0.85]});
  videos.forEach(function(v){cardVideoObserver.observe(v)});
}
function previewCardVideo(card,on){
  var v=card?card.querySelector("video.card-video"):null;if(!v)return;
  if(on){
    if(!v.getAttribute("src")){
      var vid=v.getAttribute("data-ad-id"),vad=null;
      for(var vi=0;vi<ADS.length;vi++)if(String(ADS[vi].id)===String(vid)){vad=ADS[vi];break}
      if(vad&&vad.videoURL)v.setAttribute("src",vad.videoURL);
      else if(v.getAttribute("data-src"))v.setAttribute("src",v.getAttribute("data-src"));
    }
    v.classList.add("playing");
    var pr=v.play();if(pr&&pr.catch)pr.catch(function(){v.classList.remove("playing")});
  }else{
    v.classList.remove("playing");
    try{v.pause()}catch(e){}
  }
}

function listenPriceAlerts(){
  if(!state.user||!fbDb)return;
  if(state.unsubPriceAlerts)state.unsubPriceAlerts();
  var uid=state.user.uid;
  state.unsubPriceAlerts=fbDb.collection("priceAlerts").where("uid","==",uid)
   .onSnapshot(function(snap){
     state.priceAlerts={};
     snap.forEach(function(doc){var d=doc.data()||{};state.priceAlerts[String(d.adId)]=d});
     checkPriceDrops();
     if(currentRoute().name==="ad")showAd(currentRoute().param,true);
   },function(){ });
}
function priceDropNotify(ad,was){
  state.priceDropMarks[ad.id]=true;
  var msg="Price dropped: "+ad.title+" is now "+rs(ad.price)+" (was "+rs(was)+")";
  toast(msg);
  if(notifSupported()&&Notification.permission==="granted"){
    showTrustNotification("Trust Sell — price dropped",msg,"trustsell-price-"+ad.id,"#/ad/"+ad.id);
  }
  scheduleRenderAds();
  if(currentRoute().name==="profile")renderProfile();
}
function checkPriceDrops(){
  if(state.user&&fbDb){
    Object.keys(state.priceAlerts).forEach(function(adId){
      var alert=state.priceAlerts[adId];
      var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];
      if(!ad||!alert||alert.notifiedPrice===ad.price)return;
      if(ad.price<Number(alert.priceAtAlert)){
        priceDropNotify(ad,alert.priceAtAlert);
        alert.notifiedPrice=ad.price;alert.priceAtAlert=ad.price;
        fbDb.collection("priceAlerts").doc(state.user.uid+"_"+adId)
          .set({priceAtAlert:ad.price,notifiedPrice:ad.price},{merge:true}).catch(function(){});
      }
    });
  }
  Object.keys(state.favs).forEach(function(adId){
    if(!state.favs[adId])return;
    var was=Number(state.favPrices[adId])||0;if(!was)return;
    var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];
    if(!ad||ad.price>=was)return;
    if(state.user&&state.priceAlerts[String(adId)]){state.favPrices[adId]=ad.price;saveFavs();return}
    priceDropNotify(ad,was);
    state.favPrices[adId]=ad.price;saveFavs();
  });
}
async function togglePriceAlert(adId,btn){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(!state.user){
    state.pendingAction={type:"ad",adId:ad.id};
    toast("Log in first to set a price alert — we will notify you if the price drops");
    openLogin("personal","login");return;
  }
  if(ad.sellerUid===state.user.uid){toast("This is your own ad — you can change its price yourself");return}
  var ref=fbDb.collection("priceAlerts").doc(state.user.uid+"_"+ad.id);
  if(btn)btn.disabled=true;
  try{
    if(state.priceAlerts[String(ad.id)]){
      await ref.delete();
      delete state.priceAlerts[String(ad.id)];
      toast("Price alert turned off");
    }else{
      await ref.set({uid:state.user.uid,adId:String(ad.id),adTitle:ad.title,
        priceAtAlert:ad.price,notifiedPrice:0,
        createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      state.priceAlerts[String(ad.id)]={uid:state.user.uid,adId:String(ad.id),adTitle:ad.title,priceAtAlert:ad.price};
      toast("Price alert set — we will notify you if the price drops below "+rs(ad.price));
    }
    if(currentRoute().name==="ad")showAd(ad.id,true);
  }catch(err){
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
    if(btn)btn.disabled=false;
  }
}

var priceEditAdId="";
function askPriceEdit(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  priceEditAdId=String(ad.id);
  $("priceEditTitle").textContent="Change price — "+ad.title;
  $("priceEditBody").innerHTML="Current price is <b>"+rs(ad.price)+"</b>. Enter the new price. If it is lower, buyers with a price alert will be notified and the ad gets a &ldquo;Price dropped&rdquo; badge.";
  $("priceEditInput").value=ad.price;
  showFormError("priceEditError","");
  $("priceEdit").classList.add("open");
  setTimeout(function(){$("priceEditInput").focus();$("priceEditInput").select()},60);
}
function closePriceEdit(){$("priceEdit").classList.remove("open");priceEditAdId=""}
async function savePriceEdit(){
  if(guardAccount("change ad prices")){closePriceEdit();return}
  var ad=ADS.filter(function(a){return String(a.id)===priceEditAdId})[0];
  if(!ad){closePriceEdit();return}
  var val=Math.round(Number($("priceEditInput").value));
  if(!val||val<1){showFormError("priceEditError","Enter a valid price, e.g. 40000.");return}
  if(val===ad.price){showFormError("priceEditError","That is the same old price — enter a new price.");return}
  var btn=$("priceEditSaveBtn");btn.disabled=true;btn.textContent="Saving…";
  try{
    await ensureFirebase();
    await withTimeout(fbDb.collection("ads").doc(ad.id).update({
      price:val,prevPrice:val<ad.price?ad.price:(ad.prevPrice||0),
      priceUpdatedAt:firebase.firestore.FieldValue.serverTimestamp()
    }),"firestore");
    var dropped=val<ad.price;
    closePriceEdit();
    toast(dropped?"Price reduced: now "+rs(val)+" — alert buyers will be notified":"Price updated: now "+rs(val));
    if(currentRoute().name==="profile")renderProfile();
    if(currentRoute().name==="my-ads")showMyAdsScreen();
  }catch(err){
    showFormError("priceEditError",fbErrorMessage(err,"firestore"));
  }finally{btn.disabled=false;btn.textContent="Save price"}
}
var dealEditAdId="";
function askDealEdit(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  dealEditAdId=String(ad.id);
  var opts=normalizeDealOptions(ad.dealOptions);
  $("dealEditTitle").textContent="Deal options — "+ad.title;
  $("dealEditFace").checked=opts.indexOf("face")>=0;
  $("dealEditDelivery").checked=opts.indexOf("delivery")>=0;
  $("dealEditPickup").checked=opts.indexOf("pickup")>=0;
  showFormError("dealEditError","");
  $("dealEdit").classList.add("open");
}
function closeDealEdit(){$("dealEdit").classList.remove("open");dealEditAdId=""}
async function saveDealEdit(){
  if(guardAccount("change deal options")){closeDealEdit();return}
  var ad=ADS.filter(function(a){return String(a.id)===dealEditAdId})[0];
  if(!ad){closeDealEdit();return}
  var opts=[];
  if($("dealEditFace").checked)opts.push("face");
  if($("dealEditDelivery").checked)opts.push("delivery");
  if($("dealEditPickup").checked)opts.push("pickup");
  opts=normalizeDealOptions(opts);
  var btn=$("dealEditSaveBtn");btn.disabled=true;btn.textContent="Saving…";
  try{
    await ensureFirebase();
    await withTimeout(fbDb.collection("ads").doc(ad.id).update({
      dealOptions:opts,updatedAt:firebase.firestore.FieldValue.serverTimestamp()
    }),"firestore");
    ad.dealOptions=opts;
    closeDealEdit();renderAds();
    if(currentRoute().name==="profile")renderProfile();
    if(currentRoute().name==="my-ads")showMyAdsScreen();
    if(currentRoute().name==="ad")showAd(ad.id,true);
    toast("Deal options saved: "+dealLabels(ad,true).join(" · "));
  }catch(err){
    showFormError("dealEditError",fbErrorMessage(err,"firestore"));
  }finally{btn.disabled=false;btn.textContent="Save deal options"}
}

var AD_EDIT_LIMIT=2,AD_EDIT_WINDOW_MS=30*24*60*60*1000;
var adEditId="",adEditFresh=null;
function adEditTimesRecent(ad,now){
  now=now||Date.now();
  return (Array.isArray(ad&&ad.editTimes)?ad.editTimes:[])
    .map(Number).filter(function(x){return x>0&&now-x<AD_EDIT_WINDOW_MS});
}
function adEditedLabel(ad){
  var ms=Number(ad&&ad.editedMs)||0;if(!ms)return "";
  return "Edited · "+new Date(ms).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
}
function adEditLeftText(ad){
  var used=adEditTimesRecent(ad).length;
  var left=Math.max(0,AD_EDIT_LIMIT-used);
  if(left<=0){
    var oldest=Math.min.apply(null,adEditTimesRecent(ad));
    var again=new Date(oldest+AD_EDIT_WINDOW_MS)
      .toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
    return "You have used both edits for this month. You can edit this ad again after "+again+". Price and deal options can still be changed anytime.";
  }
  return "You can edit this ad "+left+(left===1?" more time":" more times")+" this month. Picture, category and location stay the same, so your ad keeps its place and buyers keep their trust.";
}
function fillAdEdit(ad){
  $("adEditTitle").textContent="Edit ad";
  $("adEditName").value=ad.title||"";
  $("adEditPrice").value=ad.price||"";
  $("adEditDesc").value=ad.desc||"";
  $("adEditNote").textContent=adEditLeftText(ad);
  var left=AD_EDIT_LIMIT-adEditTimesRecent(ad).length;
  var btn=$("adEditSaveBtn");
  btn.disabled=left<=0;
  btn.textContent=left<=0?"Edit limit reached":"Save changes";
}
async function askAdEdit(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(!state.user||ad.sellerUid!==state.user.uid){toast("Only the seller can edit this ad");return}
  if(guardAccount("edit ads"))return;
  adEditId=String(ad.id);adEditFresh=null;
  fillAdEdit(ad);
  showFormError("adEditError","");
  $("adEdit").classList.add("open");
  var btn=$("adEditSaveBtn"),wasDisabled=btn.disabled;
  btn.disabled=true;btn.textContent="Loading…";
  try{
    await ensureFirebase();
    var doc=await withTimeout(fbDb.collection("ads").doc(ad.id).get(),"firestore");
    if(adEditId!==String(ad.id))return;
    if(doc.exists){
      adEditFresh=mapRealAd(doc);
      fillAdEdit(adEditFresh);
    }else{
      showFormError("adEditError","This ad could not be found. Close this and refresh My Ads.");
      btn.disabled=true;btn.textContent="Save changes";return;
    }
  }catch(err){
    if(adEditId!==String(ad.id))return;
    if(typeof ad.desc==="string"&&Array.isArray(ad.editTimes)){
      adEditFresh=ad;fillAdEdit(ad);
    }else{
      showFormError("adEditError","Your ad could not be loaded. Check your internet and try again.");
      btn.disabled=true;btn.textContent="Save changes";return;
    }
  }
}
function closeAdEdit(){$("adEdit").classList.remove("open");adEditId="";adEditFresh=null}
async function saveAdEdit(){
  if(guardAccount("edit ads")){closeAdEdit();return}
  var ad=adEditFresh||ADS.filter(function(a){return String(a.id)===adEditId})[0];
  if(!ad||!state.user||ad.sellerUid!==state.user.uid){closeAdEdit();return}
  var title=$("adEditName").value.trim().slice(0,80);
  var desc=$("adEditDesc").value.trim().slice(0,2000);
  var price=Math.round(Number($("adEditPrice").value));
  if(title.length<4){showFormError("adEditError","Write a clear ad title (at least 4 characters).");$("adEditName").focus();return}
  if(!price||price<1){showFormError("adEditError","Enter a valid price, e.g. 40000.");$("adEditPrice").focus();return}
  if(title===(ad.title||"")&&desc===(ad.desc||"")&&price===ad.price){
    showFormError("adEditError","Nothing changed yet — change the title, description or price, then save.");return;
  }
  var now=Date.now();
  var recent=adEditTimesRecent(ad,now);
  if(recent.length>=AD_EDIT_LIMIT){
    $("adEditNote").textContent=adEditLeftText(ad);
    showFormError("adEditError","Both edits for this month are used. Your ad stays live as it is.");
    var b0=$("adEditSaveBtn");b0.disabled=true;b0.textContent="Edit limit reached";return;
  }
  var btn=$("adEditSaveBtn");btn.disabled=true;btn.textContent="Saving…";
  try{
    await ensureFirebase();
    await withTimeout(fbDb.collection("ads").doc(ad.id).update({
      title:title,desc:desc,price:price,searchKeywords:adSearchKeywords(Object.assign({},ad,{title:title,desc:desc})),
      prevPrice:price<ad.price?ad.price:(ad.prevPrice||0),
      priceUpdatedAt:firebase.firestore.FieldValue.serverTimestamp(),
      editedMs:now,editedAt:firebase.firestore.FieldValue.serverTimestamp(),
      editTimes:recent.concat([now]),
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()
    }),"firestore");
    [ad].concat(ADS.filter(function(a){return String(a.id)===String(ad.id)})).forEach(function(a){
      a.title=title;a.desc=desc;
      if(price<a.price)a.prevPrice=a.price;
      a.price=price;a.editedMs=now;a.editTimes=recent.concat([now]);
    });
    closeAdEdit();renderAds();
    if(currentRoute().name==="my-ads")showMyAdsScreen();
    if(currentRoute().name==="profile")renderProfile();
    if(currentRoute().name==="ad")showAd(ad.id,true);
    toast("Ad updated ✓ Edited "+new Date(now).toLocaleDateString("en-GB",{day:"numeric",month:"short"}));
  }catch(err){
    showFormError("adEditError",fbErrorMessage(err,"firestore"));
    btn.disabled=false;btn.textContent="Save changes";
  }
}

var promoteAdId="",promoteDays=7,promoteBusy=false;
function countAdContactById(id){
  var ad=ADS.filter(function(a){return String(a.id)===String(id)})[0];
  if(ad)countAdContact(ad);
}
function askPromoteAd(adId){
  toast("Promotion coming soon — it will start when payment is live");
}
function syncPromoteDays(){
  [3,7,30].forEach(function(d){
    var b=$("promoteDay"+d);
    if(b)b.classList.toggle("on",promoteDays===d);
  });
}
function setPromoteDays(d){promoteDays=d;syncPromoteDays()}
function closePromoteAd(){$("promoteBox").classList.remove("open");promoteAdId=""}
async function savePromoteAd(){
  toast("Promotion coming soon — it will start when payment is live");
  closePromoteAd();return;
  if(promoteBusy)return;
  if(guardAccount("promote ads")){closePromoteAd();return}
  var ad=ADS.filter(function(a){return String(a.id)===promoteAdId})[0];
  if(!ad||!state.user||ad.sellerUid!==state.user.uid){closePromoteAd();return}
  var btn=$("promoteSaveBtn");promoteBusy=true;btn.disabled=true;btn.textContent="Checking slots…";
  showFormError("promoteError","");
  try{
    await ensureFirebase();
    var now=Date.now();
    var snap=await withTimeout(
      fbDb.collection("ads").where("promoUntilMs",">",now).limit(500).get(),"firestore");
    var taken=0;
    snap.forEach(function(doc){
      var d=doc.data()||{};
      if(String(doc.id)!==String(ad.id)&&d.cat===ad.cat&&d.city===ad.city&&!d.sold)taken++;
    });
    if(!isPromoActive(ad,now)&&taken>=PROMO_SLOT_LIMIT){
      showFormError("promoteError","Promotion slots are full for "+catById(ad.cat).name
        +" in "+ad.city+" right now ("+PROMO_SLOT_LIMIT+" ads). Please try again tomorrow — "
        +"your ad stays live in its normal place.");
      return;
    }
    var start=Math.max(now,Number(ad.promoUntilMs)||0);
    var until=start+promoteDays*86400000;
    if(until>now+60*86400000){
      showFormError("promoteError","Promotion is already on for a long time (until "
        +promoUntilText(ad)+"). You can extend it again when fewer days are left.");
      return;
    }
    btn.textContent="Starting promotion…";
    await withTimeout(fbDb.collection("ads").doc(ad.id).update({
      promoStartMs:isPromoActive(ad,now)?(Number(ad.promoStartMs)||now):now,
      promoUntilMs:until,promoDays:promoteDays,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()
    }),"firestore");
    ADS.concat(state.myAds||[]).forEach(function(a){
      if(String(a.id)===String(ad.id)){
        if(!isPromoActive(a,now))a.promoStartMs=now;
        a.promoUntilMs=until;a.promoDays=promoteDays;
      }
    });
    closePromoteAd();renderAds();
    if(currentRoute().name==="my-ads")showMyAdsScreen();
    if(currentRoute().name==="ad")showAd(ad.id,true);
    toast("★ Promotion on for "+promoteDays+" days — your ad is now on top until "
      +new Date(until).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));
  }catch(err){
    showFormError("promoteError","Promotion was not started: "+fbErrorMessage(err,"firestore"));
  }finally{
    promoteBusy=false;btn.disabled=false;btn.textContent="Promotion — coming soon";
  }
}
function adShareURL(ad){return location.origin+location.pathname+"#/ad/"+encodeURIComponent(ad.id)}
function adShareText(ad){
  var ex=state.user?exactLatLng(ad):null;  
  return ad.title+" — "+rs(ad.price)+"\nAd ID: "+adNumericId(ad)+"\n"+(ex?locLabel(ad)+"\nLocation: "+mapsLink(ex.lat,ex.lng):approxAreaText(ad))
    +"\nView this ad on Trust Sell:\n"+adShareURL(ad);
}
var shareCardCache={};
function wrapCanvasText(ctx,text,maxWidth,maxLines){
  var words=String(text||"").split(/\s+/),lines=[],line="";
  for(var i=0;i<words.length;i++){
    var test=line?line+" "+words[i]:words[i];
    if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=words[i]}
    else line=test;
    if(lines.length===maxLines)break;
  }
  if(lines.length<maxLines&&line)lines.push(line);
  if(lines.length===maxLines){
    var last=lines[maxLines-1];
    while(last.length>1&&ctx.measureText(last+"…").width>maxWidth)last=last.slice(0,-1);
    lines[maxLines-1]=last+"…";
  }
  return lines;
}
function prepareShareCard(ad){
  if(!ad||shareCardCache[ad.id]!==undefined)return;
  if(!window.File||!document.createElement("canvas").toBlob)return;
  shareCardCache[ad.id]=null;
  var img=new Image();
  img.onload=function(){
    try{
      var W=1080,H=1350,canvas=document.createElement("canvas");
      canvas.width=W;canvas.height=H;
      var ctx=canvas.getContext("2d");
      ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,H);
      var grad=ctx.createLinearGradient(0,0,W,0);
      grad.addColorStop(0,"#e6f7ee");grad.addColorStop(1,"#d6fbe9");
      ctx.fillStyle=grad;ctx.fillRect(0,0,W,150);
      ctx.fillStyle="#10231c";ctx.textBaseline="middle";
      ctx.font="800 58px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText("Trust Sell",56,66);
      ctx.font="600 30px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.globalAlpha=.88;ctx.fillText("Buy · Sell · Trust",58,118);ctx.globalAlpha=1;
      var px=0,py=150,pw=W,ph=680;
      var scale=Math.max(pw/img.naturalWidth,ph/img.naturalHeight);
      var dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
      ctx.save();ctx.beginPath();ctx.rect(px,py,pw,ph);ctx.clip();
      ctx.fillStyle="#f0fff8";ctx.fillRect(px,py,pw,ph);
      ctx.drawImage(img,px+(pw-dw)/2,py+(ph-dh)/2,dw,dh);
      ctx.restore();
      if(ad.sold){
        ctx.fillStyle="rgba(17,17,17,.72)";ctx.fillRect(0,py+ph-96,W,96);
        ctx.fillStyle="#ffffff";ctx.font="800 52px 'Plus Jakarta Sans',Arial,sans-serif";
        ctx.fillText("SOLD",56,py+ph-46);
      }
      /* Title, price, location */
      ctx.fillStyle="#1b2e25";ctx.font="800 54px 'Plus Jakarta Sans',Arial,sans-serif";
      var lines=wrapCanvasText(ctx,ad.title,W-112,2);
      for(var i=0;i<lines.length;i++)ctx.fillText(lines[i],56,910+i*66);
      ctx.fillStyle="#063f31";ctx.font="800 64px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText(rs(ad.price),56,910+lines.length*66+52);
      ctx.fillStyle="#6b8076";ctx.font="600 36px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText(locLabel(ad),56,910+lines.length*66+122);
      var bandY=H-140;
      var bgrad=ctx.createLinearGradient(0,0,W,0);
      bgrad.addColorStop(0,"#e6f7ee");bgrad.addColorStop(1,"#d6fbe9");
      ctx.fillStyle=bgrad;ctx.fillRect(0,bandY,W,140);
      ctx.fillStyle="#53c898";ctx.fillRect(0,bandY,W,8);
      ctx.fillStyle="#063f31";ctx.font="800 34px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText("View on Trust Sell:",56,bandY+42);
      var linkText=adShareURL(ad).replace(/^https?:\/\//,"");
      var linkSize=44;
      ctx.font="800 "+linkSize+"px 'Plus Jakarta Sans',Arial,sans-serif";
      while(linkSize>24&&ctx.measureText(linkText).width>W-112){
        linkSize-=2;ctx.font="800 "+linkSize+"px 'Plus Jakarta Sans',Arial,sans-serif";
      }
      ctx.fillStyle="#10231c";ctx.fillText(linkText,56,bandY+98);
      canvas.toBlob(function(blob){
        if(blob)shareCardCache[ad.id]=new File([blob],"trust-sell-ad.jpg",{type:"image/jpeg"});
      },"image/jpeg",0.88);
    }catch(e){ }
  };
  img.onerror=function(){};
  img.src=ad.img;
}
function shareAd(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  var text=adShareText(ad),title=ad.title+" | Trust Sell";
  var file=shareCardCache[ad.id];
  if(navigator.share&&file&&navigator.canShare&&navigator.canShare({files:[file]})){
    navigator.share({title:title,text:text,files:[file]}).then(function(){
      toast("Ad shared");
    }).catch(function(err){
      if(err&&err.name==="AbortError")return;
      shareAdTextOnly(title,text);
    });
    return;
  }
  shareAdTextOnly(title,text);
}
function copyShareLink(text,silent){
  var m=String(text||"").match(/https?:\/\/\S+/);
  var link=m?m[0]:text;
  function done(){if(!silent)toast("Link copied — paste it anywhere to share")}
  function fallback(){
    try{
      var ta=document.createElement("textarea");
      ta.value=link;ta.style.position="fixed";ta.style.opacity="0";
      document.body.appendChild(ta);ta.select();
      document.execCommand("copy");document.body.removeChild(ta);done();
    }catch(e){window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank","noopener")}
  }
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(link).then(done).catch(fallback);
  else fallback();
}
function shareAdTextOnly(title,text){
  if(navigator.share){
    navigator.share({title:title,text:text}).then(function(){
      toast("Ad shared");
    }).catch(function(err){
      if(err&&err.name==="AbortError")return;
      copyShareLink(text);
    });
    return;
  }
  copyShareLink(text);
}
var SHARE_PLATFORMS=[
 ["whatsapp","WhatsApp",'<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm4.9 12.6c-.2.6-1.2 1.1-1.7 1.2-.4 0-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/>'],
 ["facebook","Facebook",'<path d="M14 8h2.5V4.5H14A4.5 4.5 0 0 0 9.5 9v2H7v3.5h2.5V21H13v-6.5h2.6l.5-3.5H13V9c0-.6.4-1 1-1Z"/>'],
 ["instagram","Instagram",'<path d="M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Zm0-2.1a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Zm6.9-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0ZM12 4.2c2.5 0 2.8 0 3.8.1 2.6.1 3.8 1.3 3.9 3.9 0 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.6-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.6-.1-3.8-1.3-3.9-3.9C4.2 14.8 4.2 14.5 4.2 12s0-2.8.1-3.8c.1-2.6 1.3-3.8 3.9-3.9 1-.1 1.3-.1 3.8-.1ZM12 2.5c-2.6 0-2.9 0-3.9.1C4.9 2.7 2.7 4.9 2.6 8.1 2.5 9.1 2.5 9.4 2.5 12s0 2.9.1 3.9c.1 3.2 2.3 5.4 5.5 5.5 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.2-.1 5.4-2.3 5.5-5.5.1-1 .1-1.3.1-3.9s0-2.9-.1-3.9C21.3 4.9 19.1 2.7 15.9 2.6c-1-.1-1.3-.1-3.9-.1Z"/>'],
 ["tiktok","TikTok",'<path d="M16.6 3c.4 2.3 1.9 3.8 4.4 4v3c-1.7 0-3.2-.5-4.4-1.4v6.6c0 3.6-2.4 5.8-5.6 5.8A5.5 5.5 0 0 1 5.5 15.5c0-3.2 2.7-5.7 6.1-5.4v3.1c-1.6-.3-3 .8-3 2.3 0 1.4 1.1 2.5 2.5 2.5 1.5 0 2.5-1.1 2.5-2.9V3h3Z"/>'],
 ["youtube","YouTube",'<path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z"/>']
];
function sharePlatformIcon(path){
  return '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+path+'</svg>';
}
function shareBoxHTML(kind,id,own){
  if(!own)return "";
  var label=kind==="shop"?(own?"Share your shop":"Share this shop"):(own?"Share your ad":"Share this ad");
  var note=own
    ?(kind==="shop"
      ?"Share your shop link and poster on WhatsApp, Facebook, Instagram, TikTok or YouTube — customers will come straight to your shop here."
      :"Share your ad link and poster on WhatsApp, Facebook, Instagram, TikTok or YouTube — customers will come straight to this ad here.")
    :"Share this "+(kind==="shop"?"shop":"ad")+" with friends — the link opens straight here on Trust Sell.";
  var fn=kind==="shop"?"shareShop":"shareAd";
  var cp=kind==="shop"?"copyShopLink":"copyAdLink";
  var dl=kind==="shop"?"downloadShopPoster":"downloadAdPoster";
  var plats=SHARE_PLATFORMS.map(function(pl){
    return '<button type="button" class="share-plat sp-'+pl[0]+'" onclick="shareToPlatform('+jsArg(kind)+','+jsArg(id)+','+jsArg(pl[0])+',this)" aria-label="Share on '+pl[1]+'">'
      +'<span class="sp-ic">'+sharePlatformIcon(pl[2])+'</span> <span>'+pl[1]+'</span></button>';
  }).join("");
  return '<section class="share-box"><h4>'+label+'</h4><p>'+note+'</p>'
    +'<div class="share-plats">'+plats+'</div>'
    +'<p class="share-hint">WhatsApp and Facebook open straight away. Instagram, TikTok and YouTube buttons open that app/site straight away — your poster downloads and the link copies at the same time, then post the poster there and paste the link in the caption.</p>'
    +'<div class="share-btns">'
    +'<button type="button" class="btn ghost-violet" onclick="'+cp+'('+jsArg(id)+')">Copy link</button>'
    +'<button type="button" class="btn primary" onclick="'+dl+'('+jsArg(id)+',this)">Download poster</button>'
    +'<button type="button" class="btn ghost-violet" aria-expanded="false" onclick="toggleMoreShare(this)">More share options</button>'
    +'</div>'
    +'<div class="share-more hidden">'
    +'<button type="button" class="btn ghost-violet" onclick="shareMoreGo('+jsArg(kind)+','+jsArg(id)+',\'whatsapp\')">WhatsApp</button>'
    +'<button type="button" class="btn ghost-violet" onclick="shareMoreGo('+jsArg(kind)+','+jsArg(id)+',\'facebook\')">Facebook</button>'
    +'<button type="button" class="btn ghost-violet" onclick="shareMoreGo('+jsArg(kind)+','+jsArg(id)+',\'email\')">Email</button>'
    +'<button type="button" class="btn ghost-violet" onclick="shareMoreGo('+jsArg(kind)+','+jsArg(id)+',\'copy\')">Copy link</button>'
    +'</div>'
    +(own?'<div class="share-own-ad"><h5>Run your own ad</h5>'
      +'<p>Download your poster, then post it or run it as an ad yourself on TikTok, Facebook, Instagram or YouTube. Paste your Trust Sell link in the caption — anyone who taps it lands straight on your '+(kind==="shop"?"shop":"ad")+' here and can chat with you. You pay the platform yourself, only if you choose to run a paid ad.</p>'
      +'<div class="share-btns"><button type="button" class="btn primary" onclick="'+dl+'('+jsArg(id)+',this)">Download poster for my ad</button>'
      +'<button type="button" class="btn ghost-violet" onclick="'+cp+'('+jsArg(id)+')">Copy my link</button></div></div>':"")
    +'</section>';
}
function toggleMoreShare(btn){
  var box=btn.closest(".share-box"),more=box?box.querySelector(".share-more"):null;
  if(!more)return;
  var open=more.classList.toggle("hidden")===false;
  btn.setAttribute("aria-expanded",open?"true":"false");
}
function shareMoreGo(kind,id,where){
  var info=shareTargetInfo(kind,id);if(!info)return;
  if(where==="whatsapp")window.open("https://wa.me/?text="+encodeURIComponent(info.text),"_blank","noopener");
  else if(where==="facebook")window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(info.url),"_blank","noopener");
  else if(where==="email")window.location.href="mailto:?subject="+encodeURIComponent(info.title)+"&body="+encodeURIComponent(info.text);
  else copyShareLink(info.url);
}
function shareTargetInfo(kind,id){
  if(kind==="shop"){
    var s=shopShareInfo(id);
    return {title:s.name+" | Trust Sell",text:shopShareText(id),url:shopShareURL(id),
      poster:{title:s.name,priceText:s.ads.length?(s.ads.length+(s.ads.length===1?" live ad":" live ads")):"",
        area:s.area,img:s.img,sold:false,url:shopShareURL(id)},file:"trust-sell-shop-poster.jpg"};
  }
  var ad=findAdById(id);if(!ad)return null;
  return {title:ad.title+" | Trust Sell",text:adShareText(ad),url:adShareURL(ad),
    poster:{title:ad.title,priceText:rs(ad.price),area:locLabel(ad),img:ad.img,sold:ad.sold,url:adShareURL(ad)},
    file:"trust-sell-ad-poster.jpg"};
}
function shareToPlatform(kind,id,platform,btn){
  var info=shareTargetInfo(kind,id);if(!info)return;
  if(platform==="whatsapp"){
    window.open("https://wa.me/?text="+encodeURIComponent(info.text),"_blank","noopener");return;
  }
  if(platform==="facebook"){
    window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(info.url),"_blank","noopener");return;
  }
  var label=platform==="instagram"?"Instagram":platform==="tiktok"?"TikTok":"YouTube";
  var openUrl=platform==="instagram"?"https://www.instagram.com/"
    :platform==="tiktok"?"https://www.tiktok.com/upload"
    :"https://www.youtube.com/upload";
  window.open(openUrl,"_blank","noopener");
  copyShareLink(info.url,true);
  if(btn)btn.disabled=true;
  makePoster(info.poster,function(canvas){
    function finish(blob){
      if(btn)btn.disabled=false;
      if(blob)downloadBlob(blob,info.file);
      toast(label+" opened — poster downloaded and link copied, post the poster there and paste the link in the caption");
    }
    if(canvas.toBlob)canvas.toBlob(finish,"image/jpeg",0.9);
    else finish(null);
  });
}
function findAdById(adId){return ADS.filter(function(a){return String(a.id)===String(adId)})[0]
  ||(state.myAds||[]).filter(function(a){return String(a.id)===String(adId)})[0]||null}
function shareAdWhatsApp(adId){var ad=findAdById(adId);if(!ad)return;
  window.open("https://wa.me/?text="+encodeURIComponent(adShareText(ad)),"_blank","noopener")}
function shareAdFacebook(adId){var ad=findAdById(adId);if(!ad)return;
  window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(adShareURL(ad)),"_blank","noopener")}
function copyAdLink(adId){var ad=findAdById(adId);if(!ad)return;copyShareLink(adShareURL(ad))}
function shopShareURL(uid){return location.origin+location.pathname+"#/seller/"+encodeURIComponent(uid)}
function shopShareInfo(uid){
  var shop=SHOPS.filter(function(s){return s.uid===uid})[0]||null;
  var ads=ADS.filter(function(a){return a.sellerUid===uid&&!a.sold});
  var first=ads[0]||null;
  var prof=state.sellerProfiles[uid]||{};
  var name=prof.name||(shop&&shop.name)||(first&&first.seller)||"Trust Sell shop";
  var area=shop?locLabel({area:shop.area,city:shop.city}):(first?locLabel(first):"Pakistan");
  return {uid:uid,shop:shop,ads:ads,first:first,name:name,area:area,
    img:(shop&&shop.photoURL)||prof.photoURL||(first&&first.img)||""};
}
function shopShareText(uid){
  var s=shopShareInfo(uid);
  return s.name+" — shop on Trust Sell\n"+s.area
    +(s.ads.length?"\n"+s.ads.length+(s.ads.length===1?" live ad":" live ads"):"")
    +"\nView this shop on Trust Sell:\n"+shopShareURL(uid);
}
function shareShop(uid){
  var s=shopShareInfo(uid),text=shopShareText(uid),title=s.name+" | Trust Sell";
  shareAdTextOnly(title,text);
}
function shareShopWhatsApp(uid){
  window.open("https://wa.me/?text="+encodeURIComponent(shopShareText(uid)),"_blank","noopener")}
function shareShopFacebook(uid){
  window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(shopShareURL(uid)),"_blank","noopener")}
function copyShopLink(uid){copyShareLink(shopShareURL(uid))}
function drawPoster(canvas,opts){
  var W=1080,H=1350;canvas.width=W;canvas.height=H;
  var ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,H);
  var grad=ctx.createLinearGradient(0,0,W,0);
  grad.addColorStop(0,"#e6f7ee");grad.addColorStop(1,"#d6fbe9");
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,170);
  ctx.fillStyle="#53c898";ctx.fillRect(0,170,W,10);
  ctx.fillStyle="#10231c";ctx.textBaseline="middle";
  ctx.font="800 62px 'Plus Jakarta Sans',Arial,sans-serif";
  ctx.fillText("Trust Sell",56,72);
  ctx.font="600 32px 'Plus Jakarta Sans',Arial,sans-serif";
  ctx.globalAlpha=.9;ctx.fillText("Buy · Sell · Trust — Pakistan marketplace",58,128);ctx.globalAlpha=1;
  var py=180,ph=640;
  ctx.fillStyle="#f0fff8";ctx.fillRect(0,py,W,ph);
  if(opts.imgEl){
    var scale=Math.max(W/opts.imgEl.naturalWidth,ph/opts.imgEl.naturalHeight);
    var dw=opts.imgEl.naturalWidth*scale,dh=opts.imgEl.naturalHeight*scale;
    ctx.save();ctx.beginPath();ctx.rect(0,py,W,ph);ctx.clip();
    ctx.drawImage(opts.imgEl,(W-dw)/2,py+(ph-dh)/2,dw,dh);ctx.restore();
  }else{
    ctx.fillStyle="#063f31";ctx.font="800 120px 'Plus Jakarta Sans',Arial,sans-serif";
    ctx.textAlign="center";ctx.fillText("TS",W/2,py+ph/2);ctx.textAlign="left";
  }
  if(opts.sold){
    ctx.fillStyle="rgba(17,17,17,.72)";ctx.fillRect(0,py+ph-96,W,96);
    ctx.fillStyle="#ffffff";ctx.font="800 52px 'Plus Jakarta Sans',Arial,sans-serif";
    ctx.fillText("SOLD",56,py+ph-46);
  }
  ctx.fillStyle="#1b2e25";ctx.font="800 56px 'Plus Jakarta Sans',Arial,sans-serif";
  var lines=wrapCanvasText(ctx,opts.title,W-112,2);
  for(var i=0;i<lines.length;i++)ctx.fillText(lines[i],56,905+i*68);
  var y=905+lines.length*68;
  if(opts.priceText){
    ctx.fillStyle="#063f31";ctx.font="800 66px 'Plus Jakarta Sans',Arial,sans-serif";
    ctx.fillText(opts.priceText,56,y+40);y+=110;
  }
  ctx.fillStyle="#6b8076";ctx.font="600 38px 'Plus Jakarta Sans',Arial,sans-serif";
  ctx.fillText(opts.area||"Pakistan",56,y+30);
  var bandY=H-140;
  var bgrad=ctx.createLinearGradient(0,0,W,0);
  bgrad.addColorStop(0,"#e6f7ee");bgrad.addColorStop(1,"#d6fbe9");
  ctx.fillStyle=bgrad;ctx.fillRect(0,bandY,W,140);
  ctx.fillStyle="#53c898";ctx.fillRect(0,bandY,W,8);
  ctx.fillStyle="#063f31";ctx.font="800 34px 'Plus Jakarta Sans',Arial,sans-serif";
  ctx.fillText("View on Trust Sell:",56,bandY+42);
  var linkText=String(opts.url||"tameerkhi-help.github.io/TrustSell").replace(/^https?:\/\//,"");
  var linkSize=44;
  ctx.font="800 "+linkSize+"px 'Plus Jakarta Sans',Arial,sans-serif";
  while(linkSize>24&&ctx.measureText(linkText).width>W-112){
    linkSize-=2;ctx.font="800 "+linkSize+"px 'Plus Jakarta Sans',Arial,sans-serif";
  }
  ctx.fillStyle="#10231c";ctx.fillText(linkText,56,bandY+98);
  return canvas;
}
function makePoster(opts,done){
  var canvas=document.createElement("canvas");
  if(!opts.img){drawPoster(canvas,opts);done(canvas);return}
  var img=new Image();
  img.onload=function(){opts.imgEl=img;drawPoster(canvas,opts);done(canvas)};
  img.onerror=function(){opts.imgEl=null;drawPoster(canvas,opts);done(canvas)};
  img.src=opts.img;
}
function savePoster(canvas,name,btn){
  function finish(blob){
    if(!blob){toast("Poster could not be made — please try again");if(btn)btn.disabled=false;return}
    var file=null;
    try{file=new File([blob],name,{type:"image/jpeg"})}catch(e){}
    if(file&&navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
      navigator.share({files:[file]}).then(function(){toast("Poster shared")})
        .catch(function(err){if(err&&err.name==="AbortError")return;downloadBlob(blob,name)});
    }else downloadBlob(blob,name);
    if(btn)btn.disabled=false;
  }
  if(canvas.toBlob)canvas.toBlob(finish,"image/jpeg",0.9);
  else toast("Poster is not supported in this browser");
}
function downloadBlob(blob,name){
  var url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=name;document.body.appendChild(a);a.click();
  document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url)},4000);
  toast("Poster downloaded — share it anywhere, customers will come to Trust Sell");
}
function downloadAdPoster(adId,btn){
  var ad=findAdById(adId);if(!ad)return;
  if(btn)btn.disabled=true;
  makePoster({title:ad.title,priceText:rs(ad.price),area:locLabel(ad),img:ad.img,sold:ad.sold,url:adShareURL(ad)},
    function(canvas){savePoster(canvas,"trust-sell-ad-poster.jpg",btn)});
}
function downloadShopPoster(uid,btn){
  var s=shopShareInfo(uid);
  if(btn)btn.disabled=true;
  makePoster({title:s.name,priceText:s.ads.length?(s.ads.length+(s.ads.length===1?" live ad":" live ads")):"",
    area:s.area,img:s.img,sold:false,url:shopShareURL(uid)},
    function(canvas){savePoster(canvas,"trust-sell-shop-poster.jpg",btn)});
}
async function toggleSold(adId,btn){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(!state.user||ad.sellerUid!==state.user.uid){toast("Only the seller can mark this ad sold");return}
  if(guardAccount("change your ads"))return;
  var next=!ad.sold;
  if(btn){btn.disabled=true;btn.textContent="Saving…"}
  try{
    await ensureFirebase();
    await withTimeout(fbDb.collection("ads").doc(ad.id).update({
      sold:next,soldAt:next?firebase.firestore.FieldValue.serverTimestamp():null,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()
    }),"firestore");
    ad.sold=next;
    state.myAds.forEach(function(a){if(String(a.id)===String(ad.id))a.sold=next});
    writeProfileStatsCache();
    toast(next?"Marked as SOLD — buyers will see it is sold":"Marked as Available again");
    renderAds();
    if(currentRoute().name==="ad")showAd(ad.id,true);
    if(currentRoute().name==="profile")renderProfile();
    if(currentRoute().name==="my-ads")showMyAdsScreen();
  }catch(err){
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast("Could not save: "+message);
    if(btn){btn.disabled=false;btn.textContent=ad.sold?"Mark as Available":"Mark as Sold"}
  }
}

function scrollAdRow(btn,dir){var w=btn&&btn.parentElement;if(!w)return;var r=w.querySelector(".cat-row,.trending-row");if(r)r.scrollBy({left:dir*r.clientWidth*0.85,behavior:"smooth"})}
function renderCatSections(){
  var box=$("catSections");if(!box)return;
  if(isResultsRoute()||state.q||state.cat!=="all"||filtersActive()){box.innerHTML="";return}
  if(!ADS.length){if(state.adsLoaded)box.innerHTML="";return}
  var order=["cars","mobiles","bikes"].concat(CATS.map(function(c){return c.id})
    .filter(function(id){return id!=="all"&&["cars","mobiles","bikes"].indexOf(id)<0}));
  var names={mobiles:"Mobile Phones",cars:"Motors",bikes:"Bikes",fashion:"Fashion & Beauty"};
  CATS.forEach(function(c){if(!names[c.id])names[c.id]=c.name});
  var html="";
  var seenCats={},seenRowAds={};
  var nearIds={};
  filteredAds(true).slice(0,14).forEach(function(a){nearIds[String(a.id)]=1});
  order.forEach(function(id){
    if(seenCats[id])return;seenCats[id]=1;
    var allInCat=filteredAdsForCat(id);
    var fresh=allInCat.filter(function(a){return !nearIds[String(a.id)]});
    /* Ads near you already shows the first ads: a category row with
       other ads does not repeat them. A row whose only ads are in
       Ads near you still shows, so no category row disappears. */
    var list=(fresh.length?fresh:allInCat).filter(function(a){
      return !seenRowAds[String(a.id)]}).slice();
    if(list.length<1)return;
    list.forEach(function(a){seenRowAds[String(a.id)]=1});
    html+='<section class="block cat-sec" aria-label="'+esc(names[id])+'"><div class="sec-head"><div><h2>'+esc(names[id])+'</h2></div>'
      +'<button class="cat-all-btn" onclick="setCat(\''+id+'\')"><span>View all</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button></div>'
      +'<div class="row-wrap">'+(list.length>3?'<button type="button" class="row-arrow row-prev" aria-label="Previous ads" onclick="scrollAdRow(this,-1)">&#8249;</button>':'')+'<div class="cat-row">'+list.slice(0,14).map(adCardHTML).join("")+(list.length<3?'<button type="button" class="cat-post-tile" onclick="openSell()"><b>Post your ad</b> <span>More '+esc(names[id])+' ads are coming. Sell yours here with a live photo.</span></button>':"")+'</div>'+(list.length>3?'<button type="button" class="row-arrow row-next" aria-label="More ads" onclick="scrollAdRow(this,1)">&#8250;</button>':'')+'</div></section>';
  });
  if(html||state.adsLoaded)box.innerHTML=html;
}
function filteredAdsForCat(id){
  var keep=state.cat,keepOutside=searchOutsideCat;
  try{
    state.cat=id;
    /* Home rows show an ad only in its own category row: the Motors
       row is cars only and bikes stay in the Bikes row. The wider
       Motors match (bikes/parts) still applies on the category page
       and in search, where the alias is meant to catch them. */
    return filteredAds(true).filter(function(ad){return ad.cat===id});
  }
  finally{state.cat=keep;searchOutsideCat=keepOutside}
}
