"use strict";
/* #/admin seedha khule to pehle paint se hi home chhupa rahe — website flash na ho */
try{if(/^#\/?admin/i.test(location.hash))document.documentElement.classList.add("route-admin")}catch(e){}
/* ================= data ================= */
var CITIES={Karachi:[24.8607,67.0011],Lahore:[31.5497,74.3436],Islamabad:[33.7294,73.0931],Rawalpindi:[33.5651,73.0169],
Faisalabad:[31.4504,73.1350],Multan:[30.1575,71.5249],Peshawar:[34.0151,71.5249],Hyderabad:[25.3960,68.3578],
Quetta:[30.1798,66.9750],Gujranwala:[32.1877,74.1945],Sialkot:[32.4945,74.5229]};
var CATS=[
 {id:"all",name:"All Ads",s:"All Ads",alias:"sab everything all",tint:"#efe9fd",tintc:"#6d28d9",icon:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'},
 {id:"mobiles",name:"Mobiles",s:"Mobiles",alias:"mobile phone smartphone cell",tint:"#e3edff",tintc:"#2563eb",icon:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 5.2h3"/><circle cx="12" cy="18.4" r=".6" fill="currentColor"/>'},
 {id:"cars",name:"Motors",s:"Motors",alias:"motors car gadi gaari vehicle bike motorcycle truck loader suzuki pickup",tint:"#ffe8ec",tintc:"#d81b4c",icon:'<path d="M2.5 16.5v-2.3c0-.8.5-1.5 1.3-1.7l2.2-.6 2-3.1A2 2 0 0 1 9.7 7.9h4.1a2 2 0 0 1 1.7.9l2.1 3.1 2.3.7c.8.2 1.3.9 1.3 1.7v2.2"/><path d="M8.1 11.9l1.7-2.7h2v2.7M12.8 11.9V9.2h1.1l1.8 2.7"/><path d="M2.5 16.5h2.7M9.2 16.5h5.6M18.8 16.5h2.7"/><circle cx="7.2" cy="16.8" r="1.9"/><circle cx="16.8" cy="16.8" r="1.9"/>'},
 {id:"bikes",name:"Bikes",s:"Bikes",alias:"bike motorcycle motorbike",tint:"#fff1d6",tintc:"#b45309",icon:'<circle cx="5" cy="17" r="3.2"/><circle cx="19" cy="17" r="3.2"/><path d="M5 17l4.2-6.5h3.6L15.5 15M9.2 10.5 7.8 6.5H5.4M12.8 10.5l1.6-4h2.2M9.5 17h5"/>'},
 {id:"vehicleparts",name:"Vehicle Parts",s:"Parts",alias:"parts tyre tire alloy wheel rim battery car parts bike parts spare",tint:"#e8eaf6",tintc:"#3949ab",icon:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5v5.5M12 15v5.5M3.5 12H9M15 12h5.5M6 6l3.9 3.9M14.1 14.1 18 18M18 6l-3.9 3.9M9.9 14.1 6 18"/>'},
 {id:"property",name:"Property",s:"Property",alias:"ghar house flat plot rent kiraya zameen apartment",tint:"#dcf5ec",tintc:"#047857",icon:'<path d="m3.5 11 8.5-7.5L20.5 11"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.8 20v-5.2h4.4V20"/>'},
 {id:"electronics",name:"Electronics",s:"Electronics",alias:"tv computer gaming camera electronics breaker mcb electrical switch wire inverter solar",tint:"#e6e9ff",tintc:"#4338ca",icon:'<rect x="2.5" y="4.5" width="19" height="12.5" rx="2"/><path d="M10.2 8.3l4.3 2.5-4.3 2.5z"/><path d="M8.5 21h7M12 17v4"/>'},
 {id:"computers",name:"Computers & Laptops",s:"Computers",alias:"laptop computer macbook pc desktop monitor keyboard printer",tint:"#e0f2fe",tintc:"#0369a1",icon:'<rect x="4" y="4.5" width="16" height="11" rx="1.8"/><path d="M2.5 19.5h19l-1.6-2.6H4.1z"/>'},
 {id:"gaming",name:"Gaming",s:"Gaming",alias:"ps5 ps4 xbox gaming console controller games nintendo",tint:"#ede9fe",tintc:"#6d28d9",icon:'<path d="M6.5 8h11a4.5 4.5 0 0 1 4.4 5.6l-.7 2.6a2.4 2.4 0 0 1-4.1 1.1L15.4 15H8.6l-1.7 2.3a2.4 2.4 0 0 1-4.1-1.1l-.7-2.6A4.5 4.5 0 0 1 6.5 8Z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="16" cy="11.2" r=".7" fill="currentColor"/><circle cx="18" cy="13.2" r=".7" fill="currentColor"/>'},
 {id:"appliances",name:"Home Appliances",s:"Appliances",alias:"fridge refrigerator washing machine freezer geyser appliances fan ceiling pedestal exhaust iron kettle oven dryer",tint:"#dff4fb",tintc:"#0369a1",icon:'<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 9.5h12M9 5.6v1.9M9 12v3.2"/>'},
 {id:"fashion",name:"Fashion",s:"Fashion",alias:"kapre jootay dress kurta suit fashion",tint:"#fde7f3",tintc:"#be185d",icon:'<path d="M8.5 3.5 3.5 7 6 10.5l2-1.2V20.5h8V9.3l2 1.2L20.5 7l-5-3.5a3.8 3.8 0 0 1-7 0Z"/>'},
 {id:"beauty",name:"Beauty & Health",s:"Beauty",alias:"beauty makeup perfume cosmetics lipstick skincare health",tint:"#fce7f3",tintc:"#be185d",icon:'<path d="M12 3.5c1.8 2.4 4.5 3.4 4.5 6.2a4.5 4.5 0 1 1-9 0C7.5 6.9 10.2 5.9 12 3.5Z"/><path d="M5 20.5h14M7.5 17.5h9"/>'},
 {id:"furniture",name:"Furniture",s:"Furniture",alias:"sofa bed table chair almari dining",tint:"#ffedd5",tintc:"#c2410c",icon:'<path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4"/><path d="M3 13.5A2.5 2.5 0 0 1 8 13v2h8v-2a2.5 2.5 0 0 1 5 .5V18H3z"/><path d="M5 18v2.5M19 18v2.5"/>'},
 {id:"homegarden",name:"Home & Garden",s:"Garden",alias:"garden plants poday decor lamp curtains home decor",tint:"#dcfce7",tintc:"#15803d",icon:'<path d="M12 21v-8"/><path d="M12 13c0-3.6-2.8-6-7-6 0 4.2 2.4 7 7 6Z"/><path d="M12 11c0-3.2 2.4-5.4 6.2-5.4 0 3.8-2 6.2-6.2 5.4Z"/><path d="M5 21h14"/>'},
 {id:"jobs",name:"Jobs",s:"Jobs",alias:"nokri naukri job kaam employment vacancy",tint:"#ece9f7",tintc:"#5b4b8a",icon:'<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a3 3 0 0 1 6 0v1.5M3 13h18M10.5 13h3v2.2h-3z"/>'},
 {id:"services",name:"Services",s:"Services",alias:"service repair plumber electrician mechanic tutor",tint:"#e0f2f1",tintc:"#0f766e",icon:'<path d="M14.7 6.3a4.2 4.2 0 0 1 5.5-4l-2.9 2.9.9 2.5 2.5.9a4.2 4.2 0 0 1-5.5 4.4L7.4 21a2 2 0 0 1-2.8-2.8l7.8-7.8a4.2 4.2 0 0 1 2.3-4.1Z"/>'},
 {id:"animals",name:"Animals & Pets",s:"Pets",alias:"janwar bakra goat cow gai dog kutta cat billi parrot",tint:"#e6f4d7",tintc:"#4d7c0f",icon:'<circle cx="6.5" cy="8.5" r="2.1"/><circle cx="12" cy="5.8" r="2.1"/><circle cx="17.5" cy="8.5" r="2.1"/><path d="M12 11.5c3.3 0 5.8 2.4 5.8 5 0 1.9-1.5 3.2-3.4 3.2-1 0-1.5-.4-2.4-.4s-1.4.4-2.4.4c-1.9 0-3.4-1.3-3.4-3.2 0-2.6 2.5-5 5.8-5Z"/>'},
 {id:"kids",name:"Kids & Toys",s:"Kids",alias:"bachay toys khilonay baby pram cycle kids",tint:"#ffe4e6",tintc:"#be123c",icon:'<circle cx="6.8" cy="6.8" r="2.3"/><circle cx="17.2" cy="6.8" r="2.3"/><circle cx="12" cy="10.5" r="4.6"/><ellipse cx="12" cy="12" rx="1.9" ry="1.4"/><path d="M8.6 14.6c-.9 1.3-1.4 2.8-1.4 4.4h9.6c0-1.6-.5-3.1-1.4-4.4"/>'},
 {id:"books",name:"Books & Sports",s:"Books",alias:"kitab book cricket bat gym dumbbell sports cycle",tint:"#f3e8ff",tintc:"#7e22ce",icon:'<path d="M12 6.2C10.5 4.7 8 4.2 5 4.2v14c3 0 5.5.5 7 2 1.5-1.5 4-2 7-2v-14c-3 0-5.5.5-7 2Z"/><path d="M12 6.2v14"/>'},
 {id:"business",name:"Business & Shops",s:"Business",alias:"dukan shop business machinery restaurant equipment",tint:"#f5e6d3",tintc:"#92400e",icon:'<path d="M4 10 5.5 4h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10v9.5H4z"/><path d="M9.5 19.5v-5h5v5"/>'},
 {id:"agriculture",name:"Agriculture",s:"Agriculture",alias:"tractor agriculture farming kheti zameen machinery seeds",tint:"#ecfccb",tintc:"#4d7c0f",icon:'<circle cx="7" cy="17" r="3.6"/><circle cx="18.5" cy="18.5" r="2.2"/><path d="M7 17h6.5M10.5 13.5V6h5l2 5h3.4v5.2M10.5 9.5H5.5l-1 4"/>'},
 {id:"watches",name:"Watches & Jewellery",s:"Watches",alias:"watch ghari gold sona jewellery ring chain",tint:"#fef3c7",tintc:"#a16207",icon:'<circle cx="12" cy="12" r="5.2"/><path d="M12 9.2V12l1.9 1.3M9.6 3.6 10.1 6.9M14.4 3.6 13.9 6.9M9.6 20.4l.5-3.3M14.4 20.4l-.5-3.3"/>'},
 {id:"other",name:"Other",s:"Other",alias:"other miscellaneous general items",tint:"#ece9f7",tintc:"#5b4b8a",icon:'<circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/>'}
];
var SUBCATS={
 all:["iPhone","Samsung","Corolla","Civic","CG 125","PS5","Sofa","Fridge","Smart TV","MacBook","Kurta","Watch","Flat","Shoes"],
 mobiles:["iPhone","Samsung","Infinix","Tecno","Vivo","Oppo","Xiaomi","Realme","PTA Approved","5G Mobile","Mobile Accessories","Tablet"],
 cars:["Cars","Bikes","Trucks","Loader","Pickup","Vehicle Parts","Corolla","Civic","Mehran","Cultus","Alto","Wagon R","City","Fortuner","Automatic Car","Suzuki","Toyota","Honda"],
 bikes:["CG 125","CD 70","Yamaha","Suzuki Bike","Road Prince","Unique","Honda Bike","70cc","125cc","Heavy Bike"],
 property:["Flat for Sale","Flat for Rent","House for Sale","House for Rent","Plot","Portion","Shop for Rent","Office","DHA","Gulshan","Nazimabad"],
 electronics:["Smart TV","LED TV","Camera","Generator","UPS","AirPods","Breaker","MCB Breaker","Electrical Switch","Wire","Inverter","Solar Panel"],
 computers:["Laptop","MacBook","Gaming PC","Desktop PC","Monitor","Keyboard","Printer","SSD","RAM"],
 gaming:["PS5","PS4","Xbox","Gaming Console","Controller","Nintendo","Gaming Chair"],
 vehicleparts:["Tyre","Alloy Rims","Car Battery","Bike Parts","Car Parts","Headlights","Engine Parts"],
 appliances:["Fridge","Deep Freezer","Washing Machine","AC","Microwave","Geyser","Water Dispenser","Air Cooler","Ceiling Fan","Pedestal Fan","Exhaust Fan","Iron","Electric Kettle","Oven","Clothes Dryer"],
 fashion:["Kurta","Shalwar Kameez","Shoes","Sneakers","Ladies Suit","Abaya","Sunglasses","Handbag"],
 beauty:["Perfume","Makeup","Lipstick","Skincare","Hair Dryer","Straightener","Trimmer"],
 homegarden:["Plants","Home Decor","Lamp","Curtains","Garden Tools","Wall Clock"],
 agriculture:["Tractor","Farming Machinery","Seeds","Water Pump","Trolley"],
 furniture:["Sofa Set","Double Bed","Dining Table","Wardrobe","Almari","Study Table","Office Chair","Dressing Table"],
 jobs:["Sales Job","Delivery Rider","Office Job","Accountant","Driver Job","Teacher","Data Entry","Part Time"],
 services:["Mobile Repair","AC Service","Plumber","Electrician","Car Mechanic","Home Tutor","Cleaning Service","Painter"],
 animals:["Goat","Cow","Bakra","Dog","Cat","Parrot","Pigeons","Fish Aquarium"],
 kids:["Baby Pram","Kids Cycle","Toys","Baby Cot","School Bag","Kids Shoes"],
 books:["Cricket Bat","Dumbbells","Gym Equipment","Bicycle","Books","Novels","Football"],
 business:["Shop for Sale","Machinery","Restaurant Equipment","Shop Counter","Freezer for Shop"],
 watches:["Watch","Smart Watch","Gold Ring","Gold Chain","Bracelet","Sunglasses"],
 other:["Other Items","General Items"]
};
/* Sirf asal seller ads/shops (Firebase) dikhte hain. */
var ADS=[];
var SHOPS=[];var shopsLoaded=false;
var PAGES={
 terms:{t:"Terms of Use",b:'<p class="sub">Please read these terms before using Trust Sell. By posting or responding to an ad, you agree to them.</p>'+
  '<h3>1. What Trust Sell is</h3><p>Trust Sell is an online marketplace that connects buyers and sellers in Pakistan. Posting ads and opening a shop account are free. Trust Sell is not the seller of any item listed by users.</p>'+
  '<h3>2. Deals, delivery and payment</h3><p>Trust Sell is only a connecting platform between buyers and sellers. Deals happen face-to-face, by pickup, or by delivery where the seller has ticked \u201cDelivery available\u201d on the ad. For delivery, the buyer/seller arrange a rider (same city) or a courier (another city) themselves, through any service they choose.</p><p><b>Delivery and payment are between the buyer, seller and rider/courier only. Trust Sell does not take, hold, transfer or guarantee any payment, does not book or carry any parcel, and is not responsible for delivery, delays, damage, returns or any loss arising from a deal between users.</b> Cash on delivery is paid to the rider/courier for the seller \u2014 never to Trust Sell. Never send advance payment to a seller.</p>'+
  '<h3>3. Seller responsibilities</h3><ul><li>Create your account with a correct email address and give correct details.</li><li>Post only items you own, with your own live photos and honest descriptions.</li><li>Do not post stolen, illegal, counterfeit or prohibited items.</li><li>Honour the price and condition stated in your ad.</li></ul>'+
  '<h3>4. Buyer responsibilities</h3><ul><li>Inspect the item, documents and IMEI / chassis numbers before paying.</li><li>Meet in a public place, preferably in daylight.</li><li>Report suspicious ads or users to us immediately.</li></ul>'+
  '<h3>5. Chat safety and admin review</h3><p>To stop fraud, abuse and illegal activity, the Trust Sell admin may review chats between buyers and sellers and can suspend or lock accounts that break these rules. Do not share bank details, OTP codes or advance payment in chat.</p>'+
  '<h3>6. Accounts</h3><p>Personal and shop accounts are free. We may suspend accounts that post fake ads, spam, or attempt fraud. Verified sellers carry a green tick given by Trust Sell after checking; not every seller is verified.</p>'+
  '<h3>7. Changes</h3><p>If delivery or payment arrangements change in future, updated terms will be published here before any such service goes live.</p>'},
 privacy:{t:"Privacy Policy",b:'<p class="sub">Your data belongs to you. This policy explains, in plain words, what we collect and why.</p>'+
  '<h3>What we collect</h3><ul><li>Your name, email, city and optional mobile number when you create a seller or shop account.</li><li>Your shop name, address, timings and the shop location pin you save.</li><li>Photos, videos and descriptions you post in ads.</li><li>Your device location — only if you allow it in your browser (Chrome asks Allow or Block), or tap \u201cNear me\u201d, to show nearest ads first, or when you tap the location button in a chat to share it with that buyer/seller for delivery.</li></ul>'+
  '<h3>What we never do</h3><ul><li>We never sell your email, mobile number or personal data.</li><li>Buyers can browse everything without any account.</li><li>Your exact location is shown to another user only when you yourself share it inside that chat.</li><li>For safety, the Trust Sell admin may review chats to stop fraud, abuse and illegal activity.</li></ul>'+
  '<h3>Your control</h3><p>You can edit or delete your ads and shop details anytime from your profile, and ask us to delete your account and data.</p>'},
 safety:{t:"Safety Tips",b:'<p class="sub">Follow these simple rules and almost every scam fails before it starts.</p>'+
  '<h3>For buyers</h3><ul><li><b>Never pay in advance.</b> Trust Sell never takes or holds payment — anyone asking for advance, token or delivery charges first, or claiming to collect money for Trust Sell, is a red flag.</li><li>For delivery, share your location in chat and pay cash on delivery to the rider/courier only.</li><li>Meet in a public, busy place in daylight. Take someone with you for big deals.</li><li>Check IMEI on mobiles (dial *#06#), chassis/engine numbers and papers on vehicles.</li><li>Prefer verified sellers with a green tick and a Live pic tag.</li></ul>'+
  '<h3>For sellers</h3><ul><li>Meet buyers in a public place; do not share your home address in the ad.</li><li>Confirm cash / bank transfer in your own account before handing over the item.</li><li>Use chat to agree on a safe public meeting point, and ask for a live video proof before you go.</li></ul>'+
  '<h3>Report</h3><p>If an ad or user looks fake, stop the deal and report it. Your report protects the next person too.</p>'},
 delivery:{t:"Delivery & Payment",b:'<p class="sub">Trust Sell only connects buyers and sellers. Delivery and payment stay between the buyer, seller and rider/courier \u2014 Trust Sell never takes or holds your money.</p>'+
  '<h3>Same city \u2014 rider</h3><ul><li>The seller ticks \u201cDelivery available\u201d on the ad.</li><li>The buyer shares their location in chat (pin button).</li><li>Tap <b>Book Delivery</b> to copy the pickup and drop details, then give them to any rider you choose and arrange the delivery yourself.</li><li>The rider collects the item from the seller, delivers it, and cash on delivery is paid to the rider for the seller.</li></ul>'+
  '<h3>Another city \u2014 courier</h3><ul><li>Tap <b>Book Delivery</b> to copy the booking details.</li><li>The seller arranges the pickup with any courier they choose, using the buyer details shown.</li><li>The courier collects the parcel, the buyer pays cash on delivery, and the courier pays the seller.</li></ul>'+
  '<h3>Important</h3><p><b>Delivery and payment are between the buyer, seller and rider/courier only. Trust Sell does not take, hold or guarantee any payment and is not responsible for delivery.</b> Never send advance payment to anyone, and never pay anyone claiming to collect money for Trust Sell \u2014 that is a scam, report it.</p>'},
 trustscore:{t:"Seller Trust",b:'<p class="sub">Trust on Trust Sell comes from real checks, not star ratings.</p>'+
  '<h3>How sellers earn trust</h3><ul><li><b>Shop Trust Score</b> \u2014 shown only for shop accounts, from buyer ratings. Personal sellers do not carry a Trust Score.</li><li><b>Verified tick</b> \u2014 a green tick is given only to sellers Trust Sell has checked, big sellers, or subscribing shops. Not every seller gets it.</li><li><b>Live pic &amp; live video</b> \u2014 ads can show a live photo and short video of the real item, and buyers can ask for a live video proof in chat.</li><li><b>Reports &amp; admin review</b> \u2014 fake ads and abuse can be reported; the admin can suspend or lock accounts that break the rules.</li></ul>'+
  '<p>Always inspect the item yourself before paying, meet in a public place, and never pay in advance.</p>'},
 founder:{t:"Founder",b:'<div class="founder-hero"><img class="founder-avatar" src="img/founder.svg" alt="Ahmed Raza" width="560" height="719"><div><span class="f-tag">FOUNDER</span><h2>Ahmed Raza</h2><p class="f-role">Founder, Trust Sell · Web Developer</p></div></div>'+
  '<p class="sub">Assalam-o-Alaikum! I am Ahmed Raza, the founder of Trust Sell. I built this website myself, and a lot of time, effort and dedication went into it.</p>'+
  '<h3>Why I built Trust Sell</h3><p>The biggest barrier to buying and selling online in Pakistan is trust — fake ads, old pictures and advance-payment fraud have destroyed people&#39;s confidence. My goal is a marketplace where every seller is verified, every ad shows a live photo and video of the real item, and the nearest deal always comes first.</p>'+
  '<h3>Improving it every day</h3><p>Trust Sell is not a one-day project. I work on making it better every day — new features, stronger safety and easier use — so an ordinary buyer and a small shopkeeper can both deal here without fear. Delivery by rider in the same city and by courier to another city is now available where sellers offer it, with payment always staying between buyer, seller and rider/courier.</p>'+
  '<h3>My promise to you</h3><p>Anything that is not available yet will be stated clearly — no false claims. Thank you from the heart for your trust; that trust is this website&#39;s real strength.</p>'},
 about:{t:"About Trust Sell",b:'<p class="sub">Trust Sell is a Pakistani marketplace built on one idea: people will buy and sell happily when they can trust the person on the other side.</p>'+
  '<p>Buyers browse freely with no account. Sellers create an account with email and password — personal account for individuals, and a shop account with a map location for shop owners. Ads can carry a live photo and a short video of the real item, verified sellers carry a green tick, and the nearest deals always come first.</p>'+
  '<p>We are launching city by city, starting with Karachi. Deals are face-to-face, by pickup, or by rider/courier delivery where the seller offers it \u2014 payment always stays between buyer, seller and rider/courier, never with Trust Sell.</p>'+
  '<h3>What makes Trust Sell different</h3><ul><li><b>Seller accounts</b> \u2014 personal and shop accounts, with a green verified tick for checked sellers.</li><li><b>Live photo &amp; video ads</b> \u2014 see the real item, and ask for a live video proof in chat.</li><li><b>Nearest first</b> \u2014 closest ads and shops on top, with distance.</li><li><b>Shop accounts</b> \u2014 a shop page with map location for your business.</li><li><b>Voice search + voice chat</b> \u2014 search by voice, send voice messages in chat.</li></ul>'}
};


/* ================= state ================= */
var REAL_ADS=[],REAL_SHOPS=[],FEATURED_ADS=[],PROMO_ADS=[],EXTRA_ADS=[]; /* EXTRA: search/category par page-by-page aayi purani ads */
var ADS_PAGE_SIZE=20; /* main page par ek dafa mein itni ads; Show More par agle 20 */
var state={cat:"all",catFromSearch:false,q:"",sort:"near",city:"Karachi",area:"",lat:CITIES.Karachi[0],lng:CITIES.Karachi[1],located:false,
  adsShown:ADS_PAGE_SIZE,adsLoaded:false,adsError:"",adsRetryCount:0,user:null,loginType:"personal",authMode:"create",authView:"welcome",loginIdType:"email",pendingAction:null,pendingProfile:null,favs:{},
  chatWith:null,chatAd:null,chatId:null,chatOtherUid:null,chats:[],chatsOwnerUid:"",chatsLoaded:false,unsubMessages:null,unsubChats:null,pendingMsgs:[],publishBusy:false,nameBusy:false,
  photoURL:"",videoURL:"",photoFile:null,photoFiles:[],videoFile:null,photoSource:"",videoSource:"",videoDuration:0,videoBusy:false,shopPin:null,fbReady:false,fbListeners:false,
  pendingProfilePhotoFile:null,pendingProfilePhotoURL:"",pendingSignup:null,authStep:"",authStepEmail:"",authOtpSent:false,photoBusy:false,unsubProfile:null,authResolved:false,currentChat:null,sellerProfiles:{},priceAlerts:{},unsubPriceAlerts:null,chatSeen:{},chatsFirstLoad:true,favPrices:{},priceDropMarks:{},thumbBackfill:{},myAds:[],myAdsLoaded:false,myAdsOwnerUid:"",unsubMyAds:null};
state.filters={brand:"",minPrice:"",maxPrice:"",city:"",area:"",cond:"",deal:"",verified:false,livePic:false,video:false};
state.sellSpecs={};state.showFilters=false;state.filtersCollapsed=false;state.pendingOpenFilters=false;
var firebaseConfig={
  apiKey:"AIzaSyBIK4s9b31Yn_CC6ftUKco4G-LQZ9SsQBs",
  authDomain:"trustsell-78bce.firebaseapp.com",
  projectId:"trustsell-78bce",
  messagingSenderId:"55048102697",
  appId:"1:55048102697:web:334190134c2d36345e8d38",
  measurementId:"G-LS1EGC245T"
};
var fbAuth=null,fbDb=null;
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function jsArg(v){return esc(JSON.stringify(String(v==null?"":v)))}
/* Qeemat OLX Pakistan jaisi (Ahmed 2026-12-20): 1 lakh se kam
   "Rs 90,000", lakh mein "Rs 2.70 Lac", 10 lakh se upar
   "Rs 42.90 Lacs", crore mein "Rs 1.55 Crore". Card, ad detail,
   chat — sab jagah yehi ek function chalta hai. */
function rs(n){n=Number(n)||0;
  if(n>=100000){var lac=(n/100000).toFixed(2);
    if(lac>=100)return "Rs "+(n/10000000).toFixed(2)+" Crore";
    return "Rs "+lac+(lac>=10?" Lacs":" Lac")}
  return "Rs "+n.toLocaleString("en-IN")}
/* Trust Score sirf buyer ratings se banta hai. Rating na ho to seller "New" hai,
   khud se koi number nahi milta. Score = average stars / 5 * 100. */
function trustFromRatings(sum,count){count=Number(count)||0;sum=Number(sum)||0;
  return count>0?Math.round((sum/count)/5*100):0}
function sellerTrust(ad){var pr=state.sellerProfiles[ad.sellerUid];
  if(pr)return{sum:pr.ratingSum,count:pr.ratingCount,score:trustFromRatings(pr.ratingSum,pr.ratingCount),photoURL:pr.photoURL||ad.sellerPhotoURL||"",name:pr.name||ad.seller,tick:hasVerifiedTick(pr),memberMs:pr.memberMs||0};
  if(state.user&&ad.sellerUid===state.user.uid)
    return{sum:state.user.ratingSum||0,count:state.user.ratingCount||0,score:trustFromRatings(state.user.ratingSum,state.user.ratingCount),photoURL:state.user.photoURL||ad.sellerPhotoURL||"",name:state.user.name||ad.seller,tick:hasVerifiedTick(state.user),memberMs:state.user.createdMs||0};
  return{sum:ad.ratingSum||0,count:ad.ratingCount||0,score:trustFromRatings(ad.ratingSum,ad.ratingCount),photoURL:ad.sellerPhotoURL||"",name:ad.seller,tick:ad.sellerVerifiedTick===true,memberMs:0}}
/* Trust Score sirf SHOPS ke liye (Ahmed 2026-12-24): personal seller
   par score/rating nahi dikhega. Sort mein shop ads score ki tartib
   mein pehle, personal ads us ke baad. */
function shopTrustScore(ad){
  if(!ad||ad.accountType!=="shop")return -1;
  return sellerTrust(ad).score}
/* Shop rating (Ahmed 2026-12-26): logged-in user shop ko 1-5 star
   rating de sakta hai, ek user ki ek rating. Personal seller par
   rating nahi, sirf shop par. Guest ko login maanga jayega. */
function shopRateHTML(uid){
  if(!uid||(state.user&&state.user.uid===uid))return "";
  return '<div class="shop-rate"><span>Rate this shop</span>'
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
/* ================= account status: suspend / lock / delete =================
   Admin profiles/{uid} par status likhta hai: "suspended" | "locked" |
   "deleted" (+ statusReason). Suspended banda ad post aur chat nahi kar
   sakta, locked ka sab band, deleted ka profile/ads/shop khatam.
   Wajah har jagah user ko dikhti hai. User apna status khud nahi badal
   sakta — saveProfileToFirebase status field likhta hi nahi, aur Firestore
   Rules mein bhi status sirf admin ke liye rakha gaya hai. */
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
/* Blocked ho to wajah dikha kar true wapas — caller wahin ruk jaye. */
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
/* Maps pin hamesha exact coordinates par: label text query mein dalne se
   Google Maps kabhi dusri jagah resolve kar deta tha (Ahmed ka test
   2026-12-17: Agra Taj se share, pin kahin aur). Label param sirf purani
   calls ki compatibility ke liye hai, query mein nahi jata. */
function hasCoords(lat,lng){return lat!==null&&lat!==undefined&&lng!==null&&lng!==undefined&&lat!==""&&lng!==""&&isFinite(Number(lat))&&isFinite(Number(lng))&&(Number(lat)!==0||Number(lng)!==0)}
function mapsLink(lat,lng,label){return "https://www.google.com/maps/search/?api=1&query="+Number(lat)+","+Number(lng)}
/* City centre kabhi exact pin nahi hai (Ahmed ka test 2026-12-17: shop/ad
   bina pin ke Karachi centre 24.8607,67.0011 Napier/Lee Market dikha raha
   tha, Agra Taj nahi). Centre coords sirf nearest sorting ke liye hain;
   UI/copy/share mein exact pin kabhi claim nahi hoga. */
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
/* Ad purani ho aur us par centre/approx coords hon, lekin seller ki shop
   ka asal pin save ho chuka ho to wahi pin ad ki location hai (Ahmed:
   shop pin karne ke baad bhi apni ad 2.1 km / exact-not-pinned dikha
   rahi thi). Read-time join: shops list, seller profile pin, ya apna
   cached pin — jo pehle mile. */
function shopPinForUid(uid,city){
  if(!uid)return null;
  var sh=(typeof SHOPS!=="undefined"?SHOPS:[]).filter(function(s){return s.uid===uid})[0];
  var p=sh?ownExactLatLng(sh):null;if(p)return p;
  var pr=state.sellerProfiles&&state.sellerProfiles[uid];
  p=pr?realPin(pr.pin,city):null;if(p)return p;
  if(state.user&&state.user.uid===uid)
    return realPin(state.shopPin,city)||realPin(state.user.pin,city);
  return null}
function exactLatLng(o){
  var own=ownExactLatLng(o);if(own)return own;
  if(o&&o.sellerUid)return shopPinForUid(o.sellerUid,o.city);
  return null}
function locIsApprox(o){return !exactLatLng(o)}
function isOwnAd(ad){return !!(state.user&&ad&&ad.sellerUid&&ad.sellerUid===state.user.uid)}
function isOwnShop(s){return !!(state.user&&s&&s.uid&&s.uid===state.user.uid)}
/* Distance sirf viewer ki asal GPS se. Location on na ho to centre se
   jhooti km kabhi nahi — khaali label, caller area/prompt dikhata hai.
   Apni ad/shop par hamesha Your ad/Your shop, pin ke paas ho to Here. */
function distLabelFor(o,kind){
  var ex=exactLatLng(o);
  var own=kind==="shop"?isOwnShop(o):isOwnAd(o);
  if(own){
    if(state.located&&ex&&distKm(state.lat,state.lng,ex.lat,ex.lng)<0.1)
      return kind==="shop"?"Your shop \u2014 you are here":"Your ad \u2014 you are here";
    return kind==="shop"?"Your shop":"Your ad"}
  if(!state.located)return "";
  if(!ex)return "exact location not pinned yet";
  return fmtDist(distKm(state.lat,state.lng,ex.lat,ex.lng))}
/* Card par location badge overlay nahi (Ahmed 2026-12-18 03:54: badge
   picture dhak raha tha, pehle nahi tha). Card par sirf chhota distance
   text location line mein, wo bhi sirf viewer ki asal GPS + asal pin par.
   "exact location not pinned yet" / "Your ad" card par kabhi nahi. */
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
  return "Area: "+locLabel({area:o&&o.area,city:city})+" (exact location not pinned yet)"}
/* Login instant dikhe: aakhri signed-in profile ka halka cache (password/
   token kabhi nahi). App khulte hi header/profile cache se render hota
   hai; Firebase auth peeche confirm karta hai, logout/no-user par cache
   saaf. Cache sirf dikhawa hai — asal kaam Firebase auth/rules se hota hai. */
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
/* Profile stats instant: aakhri My ads / Sold / Chats / Rating ka halka
   cache (per uid). Profile khulte hi yehi paint hota hai — 0/New ka
   jhoota flash nahi — phir live listeners peeche reconcile kar dete hain.
   Cache sirf dikhawa hai, asal data Firebase se aata hai. */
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
    /* Live data abhi nahi aaya to purana cache 0 se overwrite NA karo */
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
/* Profile khula ho to live data aate hi foran refresh — Edit Profile mein
   likha hua draft pehle capture, taake typing na ude. */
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
/* Profile ke numbers: live data ho to live, warna cache — kabhi default 0
   ka flash nahi jab asal data peeche load ho raha ho. */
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
  return '<button type="button" class="btn primary" style="width:100%;margin-top:15px;padding:15px;font-size:16px" onclick="pinShopLocation(this)">'
    +(pin?"\u2713 Shop location pinned \u2014 tap to update":"\uD83D\uDCCD Pin my shop live location")+'</button>'
    +'<small id="'+noteId+'" style="display:block;color:var(--muted);margin-top:7px;text-align:center;line-height:1.55">'
    +(pin?'Exact shop pin saved'+(pin.accuracy?' (accurate to about '+Math.round(pin.accuracy)+' m)':'')
      +'. <a target="_blank" rel="noopener" href="'+mapsLink(pin.lat,pin.lng)+'">Check on Google Maps</a>'
      :"Stand at your shop and tap this button \u2014 customers will see your exact shop pin and distance. Without it, only your area/city shows, never a fake pin.")
    +'</small>'}

/* Desktop par mouse hai to "Click", mobile par "Tap" (Ahmed
   2026-12-27). User ki apni ad/chat text nahi badalti. */
function isMouseDesktop(){
  try{return window.matchMedia("(hover:hover) and (pointer:fine)").matches&&window.innerWidth>=901}catch(e){return false}
}
function pointerWording(text){
  if(!isMouseDesktop())return text;
  return String(text).replace(/\bTapping\b/g,"Clicking").replace(/\btapping\b/g,"clicking")
    .replace(/\bTap\b/g,"Click").replace(/\btap\b/g,"click");
}
function applyPointerWording(){
  if(!isMouseDesktop()||!document.body)return;
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),node,nodes=[];
  while(node=walker.nextNode()){
    if(!/\b[Tt]ap\b|\b[Tt]apping\b/.test(node.nodeValue))continue;
    var el=node.parentElement;
    if(!el||el.closest("script,style,textarea,.ad h3,.dt-title,.dt-desc,.chat-msg,.msg-bubble"))continue;
    nodes.push(node);
  }
  nodes.forEach(function(n){n.nodeValue=pointerWording(n.nodeValue)});
  document.querySelectorAll("[title],[aria-label]").forEach(function(el){
    ["title","aria-label"].forEach(function(a){
      var v=el.getAttribute(a);
      if(v&&/\b[Tt]ap\b/.test(v))el.setAttribute(a,pointerWording(v));
    });
  });
}
var pointerWordingTimer=null;
function schedulePointerWording(){
  clearTimeout(pointerWordingTimer);
  pointerWordingTimer=setTimeout(applyPointerWording,120);
}
if(window.MutationObserver){
  new MutationObserver(function(muts){
    for(var i=0;i<muts.length;i++){
      if(muts[i].type==="childList"&&muts[i].addedNodes.length){schedulePointerWording();return}
    }
  }).observe(document.documentElement,{childList:true,subtree:true});
}
var toastTimer;
var toastShownAt=0;
function hideToast(){var t=$("toast");if(t)t.classList.remove("show");clearTimeout(toastTimer)}
function toast(msg){var t=$("toast");toastShownAt=Date.now();msg=pointerWording(String(msg||"")).replace(/Firebase|Firestore/g,"Trust Sell").replace(/\s*\(code:[^)]*\)/g,"");/* Lambi toast kaato mat — do line wrap ho kar poori parhi jaye (2026-12-27) */t.textContent=msg;t.classList.remove("show");void t.offsetWidth;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(hideToast,2000)}
function setFbStatus(msg,kind){var el=$("firebaseStatus");if(!el)return;msg=String(msg||"").replace(/Firebase|Firestore/g,"Trust Sell").replace(/\s*\(code:[^)]*\)/g,"");if(msg.length>110)msg=msg.slice(0,107).trim()+"\u2026";el.textContent=msg;el.className="fb-status"+(msg?" on "+(kind||"ok"):"")}
function showFormError(id,msg){var el=$(id);if(!el)return;
  el.textContent=msg||"";el.className="form-error"+(msg?" on":"")}
function withTimeout(promise,step,ms){
  return new Promise(function(resolve,reject){
    var done=false,limit=ms||15000;
    var timer=setTimeout(function(){if(done)return;done=true;
      var e=new Error(limit/1000+" second timeout: "+step);e.code="trustsell/timeout";e.step=step;reject(e)},limit);
    Promise.resolve(promise).then(function(v){if(done)return;done=true;clearTimeout(timer);resolve(v)},
      function(err){if(done)return;done=true;clearTimeout(timer);reject(err)});
  });
}
function fbErrorMessage(err,service){
  var code=(err&&err.code)||"",msg=(err&&err.message)||String(err||"Unknown error");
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
    return "An email/password account already exists for this email. Log in with email and password first — Google will link to the same account.";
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
  if(service==="firestore"&&(code==="unavailable"||code==="failed-precondition"||code==="not-found"||code==="firestore/unavailable"))
    return "The service is not responding right now. You are logged in; do not create the account again. Please tap Save profile again in a little while. ("+code+")";
  if(service==="photo"||code==="trustsell/photo-read")
    return "Picture was not saved. Please choose another JPG/PNG picture and try again.";
  return "Something went wrong. Please check your internet and try again."+(code?" ("+code+")":"");
}
function tsMillis(v){if(!v)return Date.now();if(typeof v.toMillis==="function")return v.toMillis();
  if(v.seconds)return v.seconds*1000;var n=Number(v);return isNaN(n)?Date.now():n}
function hoursSince(v){return Math.max(0,Math.round((Date.now()-tsMillis(v))/3600000))}
/* Andar ka test ad public list mein kabhi na dikhe (Ahmed 2026-12-24):
   categories kaam ke dauran prompt wala title ad ban gaya tha aur har
   visitor ko sab se upar nazar aa raha tha. Sirf ye exact test ad
   chhupa hai — Ahmed ki My Ads / Admin list mein ye phir bhi rahega
   taake wo wahan se permanent delete kar sake. Kisi seller ka asal
   ad is se mutasir nahi hota. */
function isInternalTestAd(a){
  return !!(a&&String(a.title||"").trim().toUpperCase()==="FAINT PHOTOS REPLACE YA CROP KARO"
    &&String(a.seller||"")==="Ahmed Raza");
}
function syncAds(){
  /* Newest 60 + admin ki upar ki hui (featured) ads mila kar ek list.
     Ek hi ad dono mein ho to featured wali copy rakho (us ka adminRank
     sab se taza hota hai). */
  var byId={};
  EXTRA_ADS.forEach(function(a){byId[String(a.id)]=a});
  REAL_ADS.forEach(function(a){byId[String(a.id)]=a});
  PROMO_ADS.forEach(function(a){byId[String(a.id)]=a});
  FEATURED_ADS.forEach(function(a){byId[String(a.id)]=a});
  /* Apni ads newest-60 se bahar hon tab bhi My Ads / detail / actions
     foran kaam karein — is liye dedicated my-ads list bhi merge hai. */
  (state.myAds||[]).forEach(function(a){byId[String(a.id)]=a});
  ADS=Object.keys(byId).map(function(k){return byId[k]})
    .filter(function(a){return !isInternalTestAd(a)});
}
function syncShops(){SHOPS=REAL_SHOPS.slice()}

/* ===== Numeric Ad ID (Ahmed 2026-12-18 01:33) =====
   OLX ki tarah sirf number wali Ad ID: 1122390471 jaisi 10-digit.
   Nayi ad par adNo save hota hai (timestamp se banta number, loaded
   ads se takrao check karke). Purani ads jin mein adNo nahi, un ka
   number un ki doc id se hamesha ek hi tareeqay se banta hai — har
   dafa wahi number, badalta nahi. Search mein number likhne se ad
   mil jati hai. */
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
  /* Sirf number likha ho (5000, 2024) to wo qeemat/saal wali search hai,
     Ad ID nahi. Ad ID 10 digit ki hoti hai — baghair "Ad ID" likhe
     sirf 9-10 digit ko ID samjho. "Ad ID 123456" likha ho to pehle
     6 digit se bhi ad mil jati hai. */
  return explicit?(/^[0-9]{6,10}$/.test(s)?s:""):(/^[0-9]{9,10}$/.test(s)?s:"");
}

/* ===== Advertisement slot (Ahmed 2026-12-18 01:33) =====
   OLX ki tarah khaali jagah par advertisement ki jagah: ad page par
   seller card ke neeche + home par sections ke darmiyan. Admin panel
   "Ad Slot" se brand banner lagta hai (settings/promo doc). Ye jagah
   SIRF bahar ki brand/company/property marketing ke liye hai — hamari
   apni Post an ad promo yahan kabhi nahi. Brand ad na ho to
   "Advertise here / Your brand here" placeholder, button Contact
   support par jata hai. */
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
    await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbDb.collection("settings").doc("promo").set({
      enabled:p.enabled,title:p.title,text:p.text,cta:p.cta,link:p.link,image:p.image,
      updatedBy:state.user.email||"",
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}),"firestore");
    promoState=p;promoDraft=null;renderPromoSlots();renderAdminContent();
    toast("Advertisement slot updated ✓");
  }catch(err){
    toast("Ad slot was not saved — Firestore Rules do not allow the settings/promo document yet. "
      +"Allow public read and admin write for settings/promo in Firebase Console → Firestore → Rules, then save again. "
      +"Until then the Advertise here placeholder keeps showing. (code: "+((err&&err.code)||"error")+")");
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
    +'Picture link must be https. Saving needs the Firestore Rules allowance for <b>settings/promo</b> (public read, admin write) — until a brand ad is saved, the Advertise here placeholder shows.</p>'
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

/* ===== Home poster banner (Ahmed 2026-12-19) =====
   Admin "Home Banner" se Ahmed koi bhi picture laga sakta hai
   (settings/homeBanner doc): picture upload ya https link, bara
   title, chhoti line. Picture na ho to default colourful collage
   poster dikhta hai. Save Rules se ruke to plain message. */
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
  if(b.enabled&&b.image&&img){
    img.src=b.image;img.classList.remove("hidden");poster.classList.add("has-custom");
    img.onerror=function(){img.classList.add("hidden");poster.classList.remove("has-custom")};
  }else if(img){img.classList.add("hidden");poster.classList.remove("has-custom")}
  var t=$("posterTitle"),x=$("posterText"),copy=$("posterCustomCopy");
  var hasCustom=!!(b.enabled&&b.image);
  if(copy){copy.hidden=!hasCustom;copy.setAttribute("aria-hidden",hasCustom?"false":"true")}
  if(t)t.innerHTML=hasCustom?(b.title?esc(b.title):'Buy &amp; sell with <span class="poster-hl">trust,</span> right near you.'):"";
  if(x)x.textContent=hasCustom?(b.text||"Pakistan marketplace — live photo & video ads, shop accounts and nearest deals first. No account needed to browse."):"";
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
    await withTimeout(ensureFirebase(),"sdk");
    await withTimeout(fbDb.collection("settings").doc("homeBanner").set({
      enabled:b.enabled,title:b.title,text:b.text,image:b.image,
      updatedBy:state.user.email||"",
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}),"firestore");
    bannerState=b;bannerDraft=null;bannerUploadData="";
    renderHomeBanner();renderAdminContent();
    toast("Home banner updated ✓");
  }catch(err){
    toast("The banner could not be saved — the Firestore Rules do not allow settings/homeBanner yet. "
      +"In Firebase Console → Firestore → Rules, allow public read and admin write for settings, then tap Save again. "
      +"Until then the default poster keeps showing. (code: "+((err&&err.code)||"error")+")");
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
    +'Saving needs Firestore Rules permission for <b>settings/homeBanner</b> (public read, admin write); '
    +'without it, saving shows a clear message and the default poster keeps showing.</p>'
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
  var approx=d.locApprox===true||d.pinSet===false||!hasCoords(d.lat,d.lng)||isCentreCoords(d.lat,d.lng,city);
  var ncat=normalizeCat(d.cat,d.title,d.desc,d.tags);
  return{id:doc.id,adNo:validAdNo(d.adNo)||adNoFromId(doc.id),cat:ncat,title:d.title||"Untitled ad",price:Number(d.price)||0,prevPrice:Number(d.prevPrice)||0,market:Number(d.market)||0,
    area:d.area||city,city:city,lat:hasCoords(d.lat,d.lng)?Number(d.lat):c[0],lng:hasCoords(d.lat,d.lng)?Number(d.lng):c[1],
    locApprox:approx,pinSet:!approx,
    img:(Array.isArray(d.photoURLs)&&d.photoURLs[0])||d.photoURL||CAT_PHOTO[ncat]||"img/property.svg",imgs:(Array.isArray(d.photoURLs)&&d.photoURLs.length?d.photoURLs.filter(function(u){return typeof u==="string"&&u}).slice(0,10):(d.photoURL?[d.photoURL]:[])),thumb:d.thumbURL||"",sold:d.sold===true,adminRank:(typeof d.adminRank==="number"&&isFinite(d.adminRank)&&d.adminRank>0)?d.adminRank:null,videoURL:d.videoURL||"",videoSource:d.videoSource||"",videoDuration:Number(d.videoDuration)||0,
    seller:d.sellerName||"Trust Sell seller",sellerUid:d.sellerUid||"",sellerMobile:d.sellerMobile||"",sellerPhotoURL:d.sellerPhotoURL||"",
    accountType:d.accountType||"personal",ratingSum:Number(d.sellerRatingSum)||0,ratingCount:Number(d.sellerRatingCount)||0,cond:d.cond||"Used — good",
    photoSource:(d.photoSource==="live"||d.livePhoto===true)?"live":(d.photoSource==="upload"?"upload":""),
    live:(d.photoSource==="live"||d.livePhoto===true),dealOptions:normalizeDealOptions(d.dealOptions),hrs:hoursSince(d.createdAt),createdMs:d.createdAt?tsMillis(d.createdAt):0,tags:Array.isArray(d.tags)?d.tags.map(String):[],desc:d.desc||"",
    vehYear:d.year||d.modelYear||"",vehKm:d.km||d.mileage||"",vehFuel:d.fuel||"",vehGear:d.transmission||d.gear||"",specs:sanitizeSpecs(d.specs),editedMs:Number(d.editedMs)||(d.editedAt?tsMillis(d.editedAt):0),editTimes:Array.isArray(d.editTimes)?d.editTimes.map(Number).filter(function(x){return x>0}):[],
    views:Math.max(0,Number(d.views)||0),contacts:Math.max(0,Number(d.contacts)||0),
    promoStartMs:Number(d.promoStartMs)||0,promoUntilMs:Number(d.promoUntilMs)||0,promoDays:Number(d.promoDays)||0}}
function mapRealShop(doc){var d=doc.data()||{};var city=d.city||d.area||"Karachi";if(!CITIES[city])city="Karachi";var c=CITIES[city];
  var approx=d.locApprox===true||d.pinSet===false||!hasCoords(d.lat,d.lng)||isCentreCoords(d.lat,d.lng,city);
  return{id:doc.id,uid:d.uid||doc.id,name:d.name||"Trust Sell shop",cat:d.cat||"Shop",area:d.area||city,city:city,
    addr:d.addr||city,lat:hasCoords(d.lat,d.lng)?Number(d.lat):c[0],lng:hasCoords(d.lat,d.lng)?Number(d.lng):c[1],
    locApprox:approx,pinSet:!approx,img:d.img||"img/property.svg",
    ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",timing:d.timing||"Confirm timings with the shop",ads:0}}
function ensureProfile(uid,fallback){
  if(!uid||!fbDb)return;
  var cached=state.sellerProfiles[uid];
  if(cached&&(cached.loading||Date.now()-(cached.fetchedMs||0)<60000))return;
  fallback=fallback||{};
  state.sellerProfiles[uid]={loading:true,ratingSum:fallback.ratingSum||0,ratingCount:fallback.ratingCount||0,
    photoURL:fallback.photoURL||"",name:fallback.name||"",status:fallback.status||"",pin:fallback.pin||null};
  fbDb.collection("profiles").doc(uid).get().then(function(doc){
    if(doc.exists){var d=doc.data()||{};
      state.sellerProfiles[uid]={ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,
        photoURL:d.photoURL||fallback.photoURL||"",name:d.name||fallback.name||"",status:d.status||"",verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",
        pin:realPin(d.pin,d.city),memberMs:d.createdAt?tsMillis(d.createdAt):0,fetchedMs:Date.now()};
    }else state.sellerProfiles[uid]={ratingSum:fallback.ratingSum||0,ratingCount:fallback.ratingCount||0,
      photoURL:fallback.photoURL||"",name:fallback.name||"",status:"",pin:fallback.pin||null,fetchedMs:Date.now()};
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
  /* Speed: sirf pehle 24 (screen par dikhne wale) ads ke seller profile.
     Baaki ads ke profile ad khulne par aa jate hain — pehli load par
     60 alag database reads ka bojh khatam. */
  REAL_ADS.slice(0,12).forEach(function(ad){
    ensureProfile(ad.sellerUid,{ratingSum:ad.ratingSum,ratingCount:ad.ratingCount,photoURL:ad.sellerPhotoURL,name:ad.seller});
  });
}
var unsubRealAds=null,adsListenLimit=12,adsExpandTimer=null;
function expandAdsListener(){
  if(adsListenLimit>=60||!fbDb)return;
  adsListenLimit=60;listenRealAds();
}
/* ===== Purani ads page-by-page (Ahmed 2026-12-22) =====
   Home listener sirf naye 60 ads rakhta hai taake pehli load halki
   rahe. Search/category/Show-more par purani ads 120-120 ke page
   mein cursor se aati hain — ek sath saara data kabhi nahi aata,
   is liye lakhon ads hon tab bhi website slow nahi hoti. Aayi hui
   ads EXTRA_ADS mein merge ho jati hain, search un par bhi chalta
   hai. Asal full-text search server par launch ka kaam hai. */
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
/* Search/category par purane page khud laata hai jab tak kaafi
   natije na mil jayen ya ads khatam na ho jayen (ek dafa mein
   zyada se zyada 3 page = 360 ads, bojh mehdood). */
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
function fetchCategoryAds(cat){
  if(!fbDb||!cat||cat==="all"||catAdsFetched[cat])return;
  catAdsFetched[cat]=1;
  /* Category ki purani ads seedha database se (ek page, 120) —
     newest-60 se bahar wali category ads bhi mil jati hain. */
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
  /* Speed: pehle sirf 24 ads (har ad ke saath poori pictures/video bhi
     download hota hai, is liye 60 ek saath pehli load aur login dono
     ko slow karta tha). Screen bhar jaye to baaki 60 tak background
     mein khud aa jate hain — search/category pehle jaisi hi rehti hai. */
  unsubRealAds=fbDb.collection("ads").orderBy("createdAt","desc").limit(adsListenLimit).onSnapshot(function(snap){
    var firstLoad=!state.adsLoaded;
    REAL_ADS=[];snap.forEach(function(doc){REAL_ADS.push(mapRealAd(doc))});
    state.adsLoaded=true;state.adsError="";state.adsRetryCount=0;syncAds();try{localStorage.setItem("ts-ads-cache-v1",JSON.stringify(REAL_ADS.slice(0,24).map(function(a){var c=Object.assign({},a);c.imgs=[];c.videoURL="";c.img=c.thumb||(a.img&&a.img.indexOf("data:")!==0?a.img:"");return c})))}catch(e){} renderCats();
    if(firstLoad)renderAds();else scheduleRenderAds();
    renderShops();fetchSellerProfiles();maybeShowRoutedAd();checkPriceDrops();checkSavedSearches();checkFollowedSellers();renderTrending();renderRecentSearches();
    writeProfileStatsCache();refreshProfileIfOpen();
    setFbStatus("");
    /* Speed (2026-12-22): baaki ads foran khud-ba-khud nahi aate — har
       ad ke saath poori pictures/video download hota hai. Scroll,
       search, category ya Show more par expandAdsListener() chalega.
       Tez internet ho to 10 second baad background mein khud aa jate
       hain; slow internet / data-saver par nahi, taake pehli load aur
       login slow na hon. */
    if(adsListenLimit<60&&snap.size>=adsListenLimit&&!adsExpandTimer){
      var conn=navigator.connection||{},slowNet=conn.saveData||/2g|3g/.test(conn.effectiveType||"");
      if(!slowNet)adsExpandTimer=setTimeout(function(){adsExpandTimer=null;expandAdsListener()},10000);
    }
  },function(err){
    /* Cache wali ads dikhti rahein, error grace ke baad hi aaye.
       Khud dobara koshish bhi ho, banda refresh par majboor na ho. */
    showAdsConnectError(fbErrorMessage(err,"firestore"))});
}
/* Ads load grace: refresh ke pehle secondon mein koi error nahi —
   skeleton (ya saved ads) dikhta hai, connection khud retry hota hai.
   Error sirf tab jab ~10 second tak asal mein connect na ho. */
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
  /* Admin ne jin ads ko upar kiya hai (adminRank) wo alag se bhi aati
     hain, taake purani ad newest-60 se bahar ho tab bhi main page ke
     upar dikhe. Hadd 20 hai — pehla page bharne ke liye kaafi hai. */
  fbDb.collection("ads").where("adminRank",">",0).orderBy("adminRank","asc").limit(12)
  .onSnapshot(function(snap){
    FEATURED_ADS=[];snap.forEach(function(doc){FEATURED_ADS.push(mapRealAd(doc))});
    syncAds();scheduleRenderAds();fetchSellerProfiles();maybeShowRoutedAd();
    refreshProfileIfOpen();
  },function(err){
    /* Featured query fail ho jaye to main ads waisi hi chalti rahein. */
    try{console.error("[TrustSell] featured ads",err&&err.code,err&&err.message)}catch(e){}
  });
}

/* Apni ads ka dedicated listener: sellerUid == mera uid. Pehle My Ads
   sirf newest-60 home ads mein se gine jate thay — profile pehle khul
   jaye ya apni ad 60 se bahar ho to 0 dikhta tha, dair baad theek hota
   tha. Ye query Firestore cache se foran aati hai, phir live rehti hai. */
/* Promotion wali ads alag se bhi aati hain, taake purani ad
   newest-60 se bahar ho tab bhi upar dikhe. Hadd 60 hai — ads ke
   document mein picture bhi hoti hai, 300 ek saath laana phone
   aur free quota dono par bhari padega. Jo promotion sab se pehle
   khatam hone wala hai wo pehle aata hai, taake kisi ka waqt
   zaya na ho. Asal bara system server par hoga. */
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
    /* Query fail ho to home ads wala purana rasta hi chalega. */
    state.myAdsLoaded=false;
    try{console.error("[TrustSell] my ads",err&&err.code,err&&err.message)}catch(e){}
    refreshProfileIfOpen();
  });
}
function clearMyAds(){
  if(state.unsubMyAds){state.unsubMyAds();state.unsubMyAds=null}
  state.myAds=[];state.myAdsLoaded=false;state.myAdsOwnerUid="";
}
function listenRealShops(){
  fbDb.collection("shops").orderBy("createdAt","desc").limit(30).onSnapshot(function(snap){
    REAL_SHOPS=[];snap.forEach(function(doc){REAL_SHOPS.push(mapRealShop(doc))});shopsLoaded=true;
    syncShops();renderShops();scheduleRenderAds();
    if(currentRoute().name==="ad")maybeShowRoutedAd();
  },function(err){setFbStatus(fbErrorMessage(err,"firestore"),"err")});
}
var fbPersistenceReady=null,fbPersistenceDone=false;
function startFbListeners(){
  if(state.fbListeners)return;
  state.fbListeners=true;
  fbAuth.onAuthStateChanged(function(user){handleAuthState(user).catch(function(err){
    setFbStatus(fbErrorMessage(err,"firestore"),"err")})});
  /* Google redirect se wapas aaye hon to result yahin milta hai;
     profile banana/panel kholna handleAuthState khud kar deta hai. */
  if(fbAuth.getRedirectResult)fbAuth.getRedirectResult().then(function(result){
    if(result&&result.user){clearGoogleIntent();clearGoogleRedirectFailed();toast("Logged in with Google \u2713");return}
    /* Google par bheja tha lekin wapas aakar login ka result nahi mila —
       Samsung Internet / private mode / in-app browser mein browser
       storage alag ho jata hai. Chup chaap fail na ho, wajah batao. */
    if(!readGoogleIntent())return;
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      if(state.user||(fbAuth&&fbAuth.currentUser)){clearInterval(iv);clearGoogleIntent();clearGoogleRedirectFailed();return}
      if(!readGoogleIntent()){clearInterval(iv);return}
      if(tries<8)return;
      clearInterval(iv);clearGoogleIntent();markGoogleRedirectFailed();
      var msg="Google login did not finish. Tap Continue with Google again, or log in with email.";
      setFbStatus(msg,"err");toast(msg);
      if($("authError"))showFormError("authError",msg);
      if($("adminAuthError"))showFormError("adminAuthError",msg);
    },1000);
  }).catch(function(err){
    clearGoogleIntent();
    var msg=fbErrorMessage(err,"auth");
    setFbStatus(msg,"err");toast(msg);
    if($("authError"))showFormError("authError",msg);
    if($("adminAuthError"))showFormError("adminAuthError",msg);
  });
  listenRealAds();listenPromo();listenHomeBanner();
  /* Chat ko pehle raasta mile: shops/featured thodi dair baad, home ads foran */
  setTimeout(function(){listenRealShops();listenFeaturedAds();listenPromoAds()},1200);
}
function initFirebase(){
  if(state.fbReady)return true;
  if(typeof firebase==="undefined"||!firebase.auth||!firebase.firestore){
    /* SDK abhi load ho raha hai — ye error NAHI hai. Refresh par
       "Could not connect" banner bilkul nahi aana chahiye (Ahmed
       2026-12-19); asal fail ho to neeche grace ke baad dikhega. */
    return false}
  try{
    if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
    fbAuth=firebase.auth();fbDb=firebase.firestore();state.fbReady=true;
    /* Login yaad rahe: LOCAL persistence — Chrome band karke dobara kholne
       par bhi login milega, sirf Log out dabane par login khatam hoga.
       Har sign-in se pehle is promise ka intezar hota hai. */
    if(firebase.auth.Auth&&firebase.auth.Auth.Persistence){
      fbPersistenceReady=fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function(){
        return fbAuth.setPersistence(firebase.auth.Auth.Persistence.SESSION)}).catch(function(){});
    }else fbPersistenceReady=Promise.resolve();
    Promise.resolve(fbPersistenceReady).then(function(){fbPersistenceDone=true});
    /* Firestore offline cache: profile aur ads phone ke cache se foran
       dikhte hain, network ka intezar nahi karna padta. Cache na mile
       (private mode / doosra tab) to bhi website aam tareeqay se chalti hai. */
    var cacheReady;
    try{cacheReady=fbDb.enablePersistence({synchronizeTabs:true}).catch(function(){})}
    catch(e){cacheReady=Promise.resolve()}
    var started=false;
    var startOnce=function(){if(started)return;started=true;startFbListeners()};
    Promise.resolve(cacheReady).then(startOnce);
    setTimeout(startOnce,150);
    return true;
  }catch(err){state.fbReady=false;state.authResolved=true;setFbStatus(fbErrorMessage(err,"firebase"),"err");return false}
}
async function waitPersistence(){
  if(fbPersistenceReady){try{await withTimeout(fbPersistenceReady,"auth")}catch(ignore){}}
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
      var files=["firebase-app-compat.js","firebase-auth-compat.js","firebase-firestore-compat.js"];
      await Promise.all(files.map(function(f){return loadFbScript(base+f)}));
      if(!initFirebase())throw new Error("Firebase SDK loaded but did not initialize");
    })().catch(function(err){fbLoadPromise=null;throw err});
  }
  await fbLoadPromise;
  return state.fbReady;
}
function verifiedBadge(size){return '<svg width="'+(size||15)+'" height="'+(size||15)+'" viewBox="0 0 24 24" fill="#16a34a" aria-label="Verified by Trust Sell" style="vertical-align:-2px"><title>Verified by Trust Sell</title><path d="M12 1.8 14.5 4l3.3-.3 1 3.2 3 1.5-1.3 3.1 1.3 3.1-3 1.5-1 3.2-3.3-.3L12 22.2 9.5 20l-3.3.3-1-3.2-3-1.5L3.5 12 2.2 8.9l3-1.5 1-3.2 3.3.3z" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="m8.8 12.2 2.2 2.2 4.2-4.5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
/* Tick rule (Ahmed 2026-12-18): tick sab ko NAHI. Sirf Trust Sell se properly
   verified, admin ke diye hue (bare seller), ya subscription active wale ko.
   Tick ka matlab: Verified by Trust Sell.
   Tick ka rang green + safed kinara (Ahmed 2026-12-22): violet tick violet
   profile card par chhup jata tha. Har jagah yehi ek verifiedBadge use hota hai. */
function hasVerifiedTick(x){return !!(x&&(x.verifiedTick===true||x.adminGrantedTick===true||x.subscriptionActive===true||x.subscription==="active"))}
function tickHTML(x,size){return hasVerifiedTick(x)?" "+verifiedBadge(size||14):""}
function avatarHTML(name,photoURL,style){
  var initial=esc(String(name||"S").trim().charAt(0).toUpperCase()||"S");
  return '<span class="avatar"'+(style?' style="'+style+'"':'')+'>'+initial
    +(photoURL?'<img loading="lazy" decoding="async" src="'+esc(photoURL)+'" alt="'+esc(name||"Profile picture")+'" onerror="this.remove()">':"")+'</span>';
}
/* Area ke andar sheher kahin bhi likha ho (Kharadar Karachi,
   Karachi lyari, Agra Taj Colony Karachi) to sheher do dafa na aaye:
   area se sheher ka lafz hata kar hamesha "Area, City" ek dafa.
   Ahmed 2026-12-20: "Karachi lyari, Karachi" ghalat tha, "Lyari, Karachi" sahi. */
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
    /* Bottom Account tab mein photo duplicate thi (header mein pehle
       se hai) — yahan sirf saaf user icon, click/login waisa hi. */
    nav.classList.remove("has-initial");
    nav.innerHTML=person;
  }
}
function pinSvg(c){return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+(c||"currentColor")+'" stroke-width="2.2"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>'}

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
  var inner=pic?'<img src="'+pic+'" alt="" loading="eager" decoding="async" width="128" height="128" onerror="this.remove()">'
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
  /* Desktop collapsed row CATS ki pehli 11 categories hai (All Ads +
     Mobiles se Fashion tak), expanded mein wahi order aage badhta hai.
     Mobile wali asal row alag rakhi hai taake mobile layout bilkul
     waisa hi rahe; CSS screen ke hisaab se ek hi set dikhata hai. */
  var desktopIds=CATS.slice(0,11).map(function(c){return c.id});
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
  state.filtersCollapsed=false;state.pendingOpenFilters=false;state.adsShown=ADS_PAGE_SIZE;
  lastResultsKey="";syncSearchInputs("");hideSuggest();closeFilterPanel();
}
function setCat(id){
  id=validCatId(id)?id:"other";
  state.adsShown=ADS_PAGE_SIZE;state.filtersCollapsed=false;state.showFilters=true;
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
var SYNONYMS={gadi:"car",gaari:"car",gari:"car",gaddi:"car",vehicle:"car",motorbike:"bike",motorcycle:"bike",cell:"mobile",phone:"mobile",fone:"mobile",mobail:"mobile",mobil:"mobile",smartphone:"mobile",cellphone:"mobile",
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
      else if(d===2&&t.length>=6)best=Math.max(best,4);               /* lambi lafz mein do ghalti */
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
   naya promotion nahi milta. Pehle mahina free test hai, paisa
   company registration ke baad aayega — abhi koi jhoota payment
   nahi. Promotion khatam ho to ad khud asal jagah wapas. */
var PROMO_SLOT_LIMIT=20;
/* Rotation seed din ke hisaab se pakka: reload par Ads near you
   ki tartib nahi badlegi, agle din bari badal jayegi taake sab
   promotion ads ko mauqa mile (Ahmed 2026-12-27). */
var promoSeed=(function(){
  var d=new Date();
  return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
})();
function isPromoActive(ad,now){
  return !!(ad&&!ad.sold&&Number(ad.promoUntilMs)>(now||Date.now()));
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
function promoTier(ad){
  if(state.located){
    var ex=exactLatLng(ad);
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
    var ex=exactLatLng(x.ad),ey=exactLatLng(y.ad);
    if(ex&&ey){
      var dd=distKm(state.lat,state.lng,ex.lat,ex.lng)-distKm(state.lat,state.lng,ey.lat,ey.lng);
      if(Math.abs(dd)>0.5)return dd;
    }
  }
  var rk=promoRotationKey(x.ad)-promoRotationKey(y.ad);
  if(rk)return rk;
  return x.ad.hrs-y.ad.hrs;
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
    if(state.sort==="low")return a.price-b.price||a.hrs-b.hrs||String(a.id).localeCompare(String(b.id));
    if(state.sort==="high")return b.price-a.price||a.hrs-b.hrs||String(a.id).localeCompare(String(b.id));
    if(state.sort==="trust")return shopTrustScore(b)-shopTrustScore(a)||adDist(a)-adDist(b)||a.hrs-b.hrs||String(a.id).localeCompare(String(b.id));
    if(state.sort==="new")return a.hrs-b.hrs||String(a.id).localeCompare(String(b.id));
    /* GPS on ho to asal pin wali ads pehle, exact doori ki tartib mein;
       bina pin wali us ke baad (centre se jhooti doori ki tartib nahi). */
    if(state.located){
      var ea=exactLatLng(a),eb=exactLatLng(b);
      if(!!ea!==!!eb)return ea?-1:1;
      if(ea&&eb)return distKm(state.lat,state.lng,ea.lat,ea.lng)-distKm(state.lat,state.lng,eb.lat,eb.lng)||a.hrs-b.hrs||String(a.id).localeCompare(String(b.id));
      return a.hrs-b.hrs||String(a.id).localeCompare(String(b.id))}
    return adDist(a)-adDist(b)||a.hrs-b.hrs||String(a.id).localeCompare(String(b.id))});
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

/* ===== Filter system (Ahmed 2026-12-23) =====
   Category/search par side board (computer) aur Filters button se
   khulne wala board (mobile): brand ke naam, qeemat kitne se kitne
   tak, sheher/area, condition, deal, verified/live pic/video, sort.
   Upar active filter ke chips bhi aate hain, ek tap par hat jate hain.
   Apna violet/gold look, kisi ki copy nahi. */
var FILTER_BRANDS={
 mobiles:["iPhone","Samsung","Infinix","Tecno","Vivo","Oppo","Xiaomi","Realme","Huawei","Nokia"],
 cars:["Toyota","Honda","Suzuki","Kia","Hyundai","Daihatsu","Nissan","Mitsubishi"],
 bikes:["Honda","Yamaha","Suzuki","Road Prince","Unique"],
 electronics:["Samsung","LG","Sony","Haier","Dawlance","Pel","TCL"],
 computers:["HP","Dell","Lenovo","Apple","Asus","Acer"],
 appliances:["Haier","Dawlance","Pel","Orient","Gree","LG","Samsung"],
 gaming:["PlayStation","Xbox","Nintendo"],
 watches:["Rolex","Casio","Fossil","Smart Watch"]
};
function emptyFilters(){
  return {brand:"",minPrice:"",maxPrice:"",city:"",area:"",cond:"",deal:"",
    verified:false,livePic:false,video:false};
}
function filtersActive(){
  var f=state.filters||{};
  return !!(f.brand||f.minPrice||f.maxPrice||f.city||f.area||f.cond||f.deal
    ||f.verified||f.livePic||f.video);
}
function filterCount(){
  var f=state.filters||{},n=0;
  ["brand","city","area","cond","deal"].forEach(function(k){if(f[k])n++});
  if(f.minPrice||f.maxPrice)n++;
  if(f.verified)n++;if(f.livePic)n++;if(f.video)n++;
  return n;
}
function filterMatch(ad){
  var f=state.filters||{};
  if(f.brand){
    var sp=adSpecs(ad);
    var brandHit=sp.brand&&normText(sp.brand)===normText(f.brand)
      ||(f.brand==="iPhone"&&normText(sp.brand)==="apple");
    /* Brand filter sakht hai: fuzzy searchScore "Dell" ko "sell" se
       mila kar hp laptop dikha deta tha. Ab brand ka lafz ad ke
       title/tags/description mein bilkul waisa hi hona chahiye. */
    if(!brandHit){
      var bw=normText(f.brand).split(" ").filter(Boolean);
      var hay=" "+normText((ad.title||"")+" "+((ad.tags||[]).join(" "))+" "+(ad.desc||ad.description||""))+" ";
      brandHit=bw.length&&bw.every(function(w){return hay.indexOf(" "+w+" ")>=0});
    }
    if(!brandHit)return false;
  }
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
  if(key==="verified"&&value){
    /* Verified tick seller profile se aata hai — maujooda ads ke seller
       profile mangwa lo, aate hi list khud taza ho jati hai. */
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
  else if(key==="verified"||key==="livePic"||key==="video")state.filters[key]=false;
  else state.filters[key]="";
  state.adsShown=ADS_PAGE_SIZE;
  renderAds();
}
function clearAllFilters(){
  state.filters=emptyFilters();
  state.sort="near";syncSortUI();
  var mn=$("fMinPrice"),mx=$("fMaxPrice");if(mn)mn.value="";if(mx)mx.value="";
  state.adsShown=ADS_PAGE_SIZE;
  renderAds();
}
function filterPanelVisible(){
  return !state.filtersCollapsed
    &&(isResultsRoute()||state.cat!=="all"||!!state.q||filtersActive()||state.showFilters);
}
function resultsChipData(){
  var cat=searchOutsideCat?"all":state.cat;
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
  box.innerHTML='<span class="results-brand-label">'+esc(data.title)+'</span>'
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
  /* Active filter chips — ek tap par filter hat jaye */
  var chips=$("filterChips");
  if(chips){
    if(!filtersActive()){chips.className="filter-chips hidden";chips.innerHTML=""}
    else{
      var items=[];
      if(f.brand)items.push(["brand",f.brand]);
      if(f.minPrice||f.maxPrice)items.push(["price",
        (f.minPrice?rs(Number(f.minPrice)):"Any")+" – "+(f.maxPrice?rs(Number(f.maxPrice)):"Any")]);
      if(f.city)items.push(["city",f.city]);
      if(f.area)items.push(["area",f.area]);
      if(f.cond)items.push(["cond",f.cond==="new"?"Brand new":f.cond==="used"?"Used":"For rent"]);
      if(f.deal)items.push(["deal",f.deal==="face"?"Face-to-face":f.deal==="delivery"?"Delivery available":"Pickup"]);
      if(f.verified)items.push(["verified","Verified sellers"]);
      if(f.livePic)items.push(["livePic","Live pic"]);
      if(f.video)items.push(["video","With video"]);
      chips.className="filter-chips";
      chips.innerHTML='<span class="filter-chips-label">Filters:</span>'
        +items.map(function(it){
          return '<button type="button" class="filter-chip" onclick="clearFilter(\''+it[0]+'\')" '
            +'aria-label="Remove filter '+esc(it[1])+'">'+esc(it[1])+' <span aria-hidden="true">×</span></button>';
        }).join("")
        +'<button type="button" class="filter-chip clear" onclick="clearAllFilters()">Clear all</button>';
    }
  }
  /* Board dobara tab bane jab asal cheez badle — qeemat likhte waqt
     board dobara ban jaye to likha hua ur jata hai. */
  var panel=$("filterPanel");if(!panel)return;
  var chipData=resultsChipData();
  var sig=[state.cat,state.q,chipData.cat,f.brand,f.minPrice,f.maxPrice,f.city,f.area,f.cond,f.deal,f.verified,f.livePic,f.video,state.sort,searchOutsideCat?1:0].join("|");
  if(sig===filterPanelSig&&panel.innerHTML)return;
  filterPanelSig=sig;
  var brands=chipData.items;
  var brandTitle=chipData.title;
  var areas=f.city?(CITY_AREAS[f.city]||[]):[];
  panel.innerHTML=
    '<div class="filter-head"><b>Filters</b>'
    +(filtersActive()?'<button type="button" class="filter-clear" onclick="clearAllFilters()">Clear all</button>':"")
    +'<button type="button" class="filter-close" onclick="closeFilterPanel()" aria-label="Close filters">×</button></div>'
    +'<div class="filter-group"><label class="filter-label" for="fCat">Category</label>'
    +'<select class="inp filter-inp" id="fCat" onchange="setCat(this.value)">'
    +CATS.map(function(c){return '<option value="'+c.id+'"'+((searchOutsideCat?"all":state.cat)===c.id?" selected":"")+'>'+esc(c.name)+'</option>'}).join("")
    +'</select></div>'
    +(brands.length
      ?'<div class="filter-group"><span class="filter-label">'+brandTitle+'</span><div class="filter-brand-chips">'
       +brands.map(function(b){
          return '<button type="button" class="filter-brand'+(f.brand===b?" on":"")+'" '
            +'onclick="toggleFilterBrand('+jsArg(b)+')" aria-pressed="'+(f.brand===b)+'">'+esc(b)+'</button>';
        }).join("")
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
      }).join("")
    +'</div></div>'
    +'<div class="filter-group"><label class="filter-label" for="fCity">City</label>'
    +'<select class="inp filter-inp" id="fCity" onchange="setFilter(\'city\',this.value)">'
    +'<option value="">All Pakistan</option>'
    +Object.keys(CITIES).map(function(c){return '<option'+(f.city===c?" selected":"")+'>'+esc(c)+'</option>'}).join("")
    +'</select>'
    +(f.city
      ?'<label class="filter-label" for="fArea" style="margin-top:10px">Area</label>'
       +'<select class="inp filter-inp" id="fArea" onchange="setFilter(\'area\',this.value)">'
       +'<option value="">All areas in '+esc(f.city)+'</option>'
       +areas.map(function(a){return '<option'+(f.area===a?" selected":"")+'>'+esc(a)+'</option>'}).join("")
       +'</select>'
      :"")
    +'</div>'
    +'<div class="filter-group"><span class="filter-label">Condition</span><div class="filter-brand-chips">'
    +[["","Any"],["new","Brand new"],["used","Used"],["rent","For rent"]].map(function(o){
        return '<button type="button" class="filter-brand'+(f.cond===o[0]?" on":"")+'" onclick="setFilter(\'cond\',\''+o[0]+'\')" aria-pressed="'+(f.cond===o[0])+'">'+o[1]+'</button>';
      }).join("")
    +'</div></div>'
    +'<div class="filter-group"><label class="filter-label" for="fDeal">Deal option</label>'
    +'<select class="inp filter-inp" id="fDeal" onchange="setFilter(\'deal\',this.value)">'
    +'<option value="">Any deal</option>'
    +'<option value="face"'+(f.deal==="face"?" selected":"")+'>Face-to-face</option>'
    +'<option value="delivery"'+(f.deal==="delivery"?" selected":"")+'>Delivery available</option>'
    +'<option value="pickup"'+(f.deal==="pickup"?" selected":"")+'>Pickup</option>'
    +'</select></div>'
    +'<div class="filter-group filter-toggles">'
    +'<label class="filter-toggle"><input type="checkbox" '+(f.verified?"checked ":"")+'onchange="setFilter(\'verified\',this.checked)"><span>Verified sellers only</span></label>'
    +'<label class="filter-toggle"><input type="checkbox" '+(f.livePic?"checked ":"")+'onchange="setFilter(\'livePic\',this.checked)"><span>Live pic ads only</span></label>'
    +'<label class="filter-toggle"><input type="checkbox" '+(f.video?"checked ":"")+'onchange="setFilter(\'video\',this.checked)"><span>Ads with video</span></label>'
    +'</div>'
    +'<button type="button" class="btn primary filter-show" onclick="closeFilterPanel()">Show ads</button>';
}
function toggleFilterPanel(e){
  if(e)e.stopPropagation();
  var panel=$("filterPanel");if(!panel)return;
  /* Home par Filters wahin khule, All Ads page par na le jaye
     (Ahmed 2026-12-26). Mobile drawer / computer side board
     dono isi page par khulte hain. */
  if(window.matchMedia&&window.matchMedia("(max-width:1023px)").matches){
    var open=panel.classList.toggle("open");
    var bd=$("filterBackdrop");if(bd)bd.classList.toggle("hidden",!open);
    document.body.classList.toggle("filter-open",open);
    var btn=$("filterBtn");if(btn)btn.setAttribute("aria-expanded",open?"true":"false");
    if(open)renderFilterUI();
  }else{
    if(filterPanelVisible())state.filtersCollapsed=true;
    else{state.filtersCollapsed=false;state.showFilters=true}
    renderFilterUI();
  }
}
function closeFilterPanel(){
  var panel=$("filterPanel");
  if(panel)panel.classList.remove("open");
  if(!(window.matchMedia&&window.matchMedia("(max-width:1023px)").matches)){
    state.filtersCollapsed=true;state.showFilters=false;renderFilterUI();}
  var bd=$("filterBackdrop");if(bd)bd.classList.add("hidden");
  document.body.classList.remove("filter-open");
  var btn=$("filterBtn");if(btn)btn.setAttribute("aria-expanded",filterPanelVisible()?"true":"false");
}
/* Card time line: ad kitna purana hai, asal createdAt se. */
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
/* ===== deal options: Face-to-face / Delivery / Pickup =====
   Seller ad lagate waqt tick karta hai, ek ya zyada. Purani ads jin mein
   ye field nahi, un par Face-to-face dikhta hai. */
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
/* ===== category mashware: keyword likho, category neeche aaye ===== */
function catSuggest(input,showAll){
  var box=$("sCatSuggest");if(!box)return;
  var q=normText(input.value);
  var list=CATS.filter(function(c){return c.id!=="all"}).filter(function(c){
    if(showAll&&(!q||q===normText(c.name)))return true;
    if(!q)return true;
    var words=normText(c.name+" "+c.s+" "+c.alias).split(" ");
    return q.split(" ").every(function(t){return wordMatch(words,t)});
  }).slice(0,7);
  /* Subcategory keyword (mobile accessories, led tv) bhi usi category tak le jaye */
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
    return '<button type="button" onmousedown="event.preventDefault();pickCat(\''+c.id+'\')"><span>'+esc(c.name)+'</span><span class="kind">Category</span></button>';
  }).join("");
  box.classList.remove("hidden");
}
function renderSellCats(){
  var box=$("sellCats");if(!box)return;
  var sel=$("sCat")?$("sCat").value:"";
  box.innerHTML=CATS.filter(function(c){return c.id!=="all"}).map(function(c){
    return '<button type="button" class="sell-cat'+(sel===c.id?" active":"")+'" style="--tint:'+c.tint+';--tintc:'+c.tintc+'" onclick="pickCat(\''+c.id+'\')" aria-pressed="'+(sel===c.id)+'"><span class="cic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+c.icon+'</svg></span><span>'+esc(c.s||c.name)+'</span></button>';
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
/* ===== title mashware: chhota lafz likho, poora title neeche aaye ===== */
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
 {k:"fan ceiling pedestal exhaust",cat:"appliances",t:["Ceiling Fan - Good Condition, Working Perfect","Pedestal Fan - Neat Condition, Working Perfect"]} 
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
  /* Category pehle se chuni ho to us ke aam title bhi */
  if(selCat&&SUBCATS[selCat]){
    SUBCATS[selCat].forEach(function(t){
      var w=normText(t).split(" ");
      if(q.split(" ").some(function(x){return x.length>=2&&wordMatch(w,x)}))
        add(t+" - Good Condition");
    });
  }
  /* Seller ke apne lafz se saaf title bana kar bhi do */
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
    return '<button type="button" onmousedown="event.preventDefault();pickTitle(this)" data-title="'+esc(t)+'"><span>'+esc(t)+'</span><span class="kind">Title</span></button>';
  }).join("");
  box.classList.remove("hidden");
}
/* ===== Sell category suggestion (Ahmed 2026-12-26) =====
   Title ya description likhte hi neeche category ka mashwara aaye:
   "samsung" -> Mobiles, "corolla/gaari" -> Motors, "sofa" -> Furniture.
   Tap karne se category select, zor nahi — user doosri bhi chun sakta hai. */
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
 watches:"watch ghari smartwatch gold sona jewellery ring chain"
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
    /* Ahmed 2026-12-25: card par blur/black side patti khatam.
       Card picture fixed square frame mein cover + centre — poora
       card bhara, sharp, professional. Poori picture ad page par
       contain mein dikhti hai, wahan kuch nahi katta. */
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
    /* Featured / Was / Price dropped: ek hi column stack — pehle teeno
       top-left par ikatthe chadh jate thay aur ek dusre ko dhak dete thay. */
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
    /* Live/Uploaded chip picture ke neeche-right glass pill par
       (Ahmed 2026-12-20): qeemat wali line poori qeemat ki hai,
       is liye qeemat kabhi kat-ti nahi — "Rs 5,0..." wala masla
       khatam. Chip har card mein ek hi jagah, video badge
       neeche-left par hai, dono takrate nahi. */
    +(photoTagHTML(ad)?'<span class="ph-chip">'+photoTagHTML(ad)+'</span>':"")
    +'<button class="fav'+(state.favs[ad.id]?" on":"")+'" data-fav-id="'+esc(ad.id)+'" aria-label="'+(state.favs[ad.id]?"Remove from favourites":"Save ad")+'" onclick="event.stopPropagation();toggleFav('+jsArg(ad.id)+',this)"><svg width="17" height="17" viewBox="0 0 24 24" fill="'+(state.favs[ad.id]?"currentColor":"none")+'" stroke="currentColor" stroke-width="2"><path d="M12 20.5S3.5 15 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3C20.5 15 12 20.5 12 20.5Z"/></svg></button>'
    +'</div>'
    +'<div class="bd"><div class="price-row"><div class="price'+(rs(ad.price).length>11?' price-long':"")+'">'+rs(ad.price)+(ad.cat==="property"?' <small>total</small>':"")+'</div></div>'
    +'<h3>'+esc(ad.title)+'</h3>'
    +(cardDetailText(ad)?'<div class="card-detail">'+esc(cardDetailText(ad))+'</div>':'<div class="card-detail card-cond">'+esc(ad.cond||"Used")+'</div>')
    +'<div class="card-meta"><div class="meta meta-loc" title="'+esc(locLabel(ad))+'">'+pinSvg()+'<span class="loc-txt">'+esc(locLabel(ad))+'</span>'+(cardDistText(ad)?'<span class="loc-dist"> \u00b7 '+esc(cardDistText(ad))+'</span>':"")+'</div>'
    +(cardTimeText(ad)?'<div class="meta-time">'+esc(cardTimeText(ad))+'</div>':"")
    +'</div></div></article>';
}
function renderAds(){
  var list=filteredAds();
  renderFilterUI();
  $("adsTitle").textContent=state.q?('Results for "'+state.q+'"'):(state.cat==="all"?"Ads near you":catById(state.cat).name+" near you");
  $("adsSub").textContent=list.length?list.length+(list.length===1?" ad":" ads")+" · "+(state.q?"best match first, then nearest":state.sort==="near"?(state.located?"nearest first, with distance":"nearest first"):state.sort==="low"?"lowest price first":state.sort==="high"?"highest price first":state.sort==="trust"?"highest Shop Trust Score first":"newest first"):"The nearest seller is always on top.";
  if(list.some(function(a){return isFeaturedAd(a)}))
    $("adsSub").textContent="Featured first · "+$("adsSub").textContent;
  if(searchOutsideCat&&list.length)
    $("adsSub").textContent="No results in "+catById(state.cat).name+" — showing results from all categories · "+$("adsSub").textContent;
  renderResultsHead(list);
  var bar=$("activeSearch");
  if(isResultsRoute()&&!state.q&&!filtersActive()){
    /* Category page par title/count pehle se hai — sirf "Show all ads"
       wali khaali safed patti tooti hui lagti thi, ab nahi aati. */
    bar.className="active-search";bar.innerHTML="";
  }else if(state.q||state.cat!=="all"||filtersActive()){bar.className="active-search on";
    bar.innerHTML=(isResultsRoute()?"":'<span>'+(state.q?'Search: <b>"'+esc(state.q)+'"</b>':'')+((state.q||filtersActive())&&state.cat!=="all"?" · ":"")+(state.cat!=="all"?'Category: <b>'+esc(catById(state.cat).name)+'</b>':"")+(filtersActive()?(state.q||state.cat!=="all"?" · ":"")+'<b>'+filterCount()+(filterCount()===1?' filter':' filters')+'</b> on':"")+' — '+list.length+(list.length===1?' ad':' ads')+' found</span>')+(state.q?'<button class="save-search-btn" onclick="toggleSavedSearch()">'+(isSearchSaved(state.q)?'✓ Search saved':'Save search alert')+'</button>':"")+'<button onclick="clearSearch()">× Show all ads</button>';
  }else{bar.className="active-search";bar.innerHTML=""}
  if(!list.length&&!state.adsLoaded){
    $("adsSub").textContent="Loading ads\u2026";
    var sk="";for(var si=0;si<8;si++)sk+='<div class="ad skel" aria-hidden="true"><div class="ph skel-ph"></div><div class="bd"><div class="skel-line w40"></div><div class="skel-line w85"></div><div class="skel-line w60"></div></div></div>';
    $("adsGrid").innerHTML=sk;renderCatSections();return}
  if(!list.length&&state.adsError&&!state.q&&state.cat==="all"){
    $("adsGrid").innerHTML='<div class="empty"><b>Ads could not load</b>Check your internet connection, then tap Retry. Saved ads will appear here automatically when available.<br><br><button class="btn primary" onclick="retryAdsConnection()">Retry</button></div>';return}
  if(!list.length){
    var searching=!!(state.q||state.cat!=="all"||filtersActive());
    $("adsGrid").innerHTML='<div class="empty"><span class="eic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10 5.5 4h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10v9H4z"/><path d="M9.5 19v-5h5v5"/></svg></span>'
    +'<b>'+(filtersActive()?"No ads match these filters":state.q?('No ads yet for "'+esc(state.q)+'"'):state.cat!=="all"?('No ads yet in '+esc(catById(state.cat).name)):"No ads yet — post the first one")+'</b>'
    +(filtersActive()?"Try a wider price range, another city, or clear the filters to see every ad.":state.q&&state.cat!=="all"?"We searched all categories too and found nothing. Check the spelling, or post this item yourself — buyers will find you here.":searching?"Check the spelling, or post this item yourself — buyers will find you here.":"Post an ad with a live photo of your item — nearby buyers will chat with you here.")
    +'<br><br>'+(filtersActive()?'<button class="btn" onclick="clearAllFilters()">Clear filters</button> ':'')+(searching?'<button class="btn" onclick="clearSearch()">Show all ads</button> ':"")+'<button class="btn primary" onclick="openSell()">Post an ad</button></div>'+olderAdsButtonHTML();renderCatSections();return}
  $("adsGrid").innerHTML=list.slice(0,state.adsShown).map(adCardHTML).join("")
  +(list.length>ADS_PAGE_SIZE
    ?'<div class="ads-more"><p>Showing '+Math.min(state.adsShown,list.length)+' of '+list.length+(list.length===1?' ad':' ads')+'</p>'
      +(list.length>state.adsShown
        ?'<button class="btn ghost-violet" onclick="showMoreAds()">Show more ads</button>'
        :'<p class="ads-more-end">You have seen all '+list.length+(list.length===1?' ad':' ads')+'</p>')
      +'</div>'
    :"")
  +(list.length<=state.adsShown?olderAdsButtonHTML():"");
  renderCatSections();
  observeCardVideos();
}
function showMoreAds(){state.adsShown+=ADS_PAGE_SIZE;expandAdsListener();
  if(state.adsShown>=filteredAds().length&&!olderAdsDone)searchOlderAds(2);
  renderAds()}
/* Ad card par seller ka naam/avatar/Trust Score/New seller NAHI
   (Ahmed 2026-12-18 01:29): card saaf — picture, price, title,
   location/time, Live pic. Seller ki detail sirf ad khulne par. */
function saveFavs(){try{localStorage.setItem("ts-favs",JSON.stringify(state.favs));
  localStorage.setItem("ts-fav-prices",JSON.stringify(state.favPrices))}catch(e){}}
function loadFavs(){try{var f=JSON.parse(localStorage.getItem("ts-favs")||"{}");if(f&&typeof f==="object")state.favs=f;
  var fp=JSON.parse(localStorage.getItem("ts-fav-prices")||"{}");if(fp&&typeof fp==="object")state.favPrices=fp}catch(e){}}
/* Favourite = price alert bhi. Login ho to alert account mein save hota hai
   (priceAlerts collection, wahi jo Set price-drop alert use karta hai);
   guest ho to price isi phone par yaad rehti hai aur price girne par
   yahin khabar + nishan milta hai. */
function toggleFav(id,btn){state.favs[id]=!state.favs[id];
  var ad=ADS.filter(function(a){return String(a.id)===String(id)})[0];
  if(state.favs[id]&&ad&&!state.favPrices[id])state.favPrices[id]=ad.price;
  if(!state.favs[id]){delete state.favPrices[id];delete state.priceDropMarks[id]}
  saveFavs();
  /* Ek hi ad home/category/Trending mein kai jagah hai — saare
     duplicate card ke heart ek saath sync hon. */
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
/* Card par mouse/focus le jane se seller ki video wahin chalti hai (muted
   preview). Video tab hi load hoti hai jab zaroorat ho — page slow nahi hota.
   Phone par card tap karne se ad khulta hai, picture ke neeche video hai. */
var cardVideoObserver=null;
function observeCardVideos(){
  if(cardVideoObserver){cardVideoObserver.disconnect();cardVideoObserver=null}
  var videos=document.querySelectorAll("#adsGrid video.card-video,#catSections video.card-video");
  if(!videos.length||typeof IntersectionObserver==="undefined")return;
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(navigator.connection&&navigator.connection.saveData)return;
  /* Mobile par hover nahi hota: card screen par saaf dikhe to muted preview
     khud chale, screen se hate to ruk jaye. */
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
    /* Video ka poora data card HTML mein nahi hota (speed) — chalane
       ke waqt ADS list se le kar lagta hai. */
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

/* ================= price alert — price girne par khabar =================
   Buyer ad par alert lagata hai; alert uske account mein save hota hai.
   Seller price kam kare to buyer ko yahin website par khabar milti hai
   aur ad par "Price gira" badge lag jata hai. */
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
   },function(){/* alert na mile to baaki site chalti rahegi */});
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
  /* Account wale alerts (login) */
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
  /* Favourite wali price isi phone par bhi yaad hai — guest ko bhi khabar mile */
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

/* ================= seller: apni ad ki price badlein ================= */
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
/* ================= seller: apni ad ke deal options badlein ================= */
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

/* ================= seller: apni ad edit karein (Ahmed 2026-12-22) =================
   Sirf title, description aur price badal sakte hain. Picture, category
   aur sheher/address band hain taake ek ad dusra ad na ban jaye aur
   ek subscription mein do ads na chalen. Customer par zor nahi:
   mahine mein 2 edit, naram saaf message. Edit par "Edited" + tareekh. */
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
  /* Cache wali ad mein description/edit ginti nahi hoti — asal doc
     la kar bharte hain taake purani cheez overwrite na ho aur
     mahine wali had sahi gini jaye. */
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
    /* Sirf ye teen cheezen + edit nishani. Picture/category/sheher
       yahan bhejte hi nahi, is liye wo badal hi nahi sakte. */
    await withTimeout(fbDb.collection("ads").doc(ad.id).update({
      title:title,desc:desc,price:price,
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

/* ===== Promotion: seller apni ad upar kare (Ahmed 2026-12-24) =====
   3 / 7 / 30 din, pehle mahina free test. Ek category + shehar
   mein ek waqt mein PROMO_SLOT_LIMIT se zyada promotion nahi —
   slot full ho to saaf message, paisa/waqt zaya nahi. Slot ki
   ginti database se hoti hai (sirf is phone ki list se nahi),
   taake 300 bande ek saath promotion lein tab bhi had na toote.
   Promotion chal raha ho to extend karne par din aage judte hain,
   peeche nahi jate. */
var promoteAdId="",promoteDays=7,promoteBusy=false;
function countAdContactById(id){
  var ad=ADS.filter(function(a){return String(a.id)===String(id)})[0];
  if(ad)countAdContact(ad);
}
function askPromoteAd(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(!state.user||ad.sellerUid!==state.user.uid){toast("Only the seller can promote this ad");return}
  if(guardAccount("promote ads"))return;
  if(ad.sold){toast("This ad is sold — promotion is only for live ads");return}
  promoteAdId=String(ad.id);promoteDays=7;
  $("promoteTitle").textContent="Promote — "+ad.title;
  $("promoteBody").innerHTML="Your ad will come <b>on top</b> on the home page, in search and in "
    +esc(catById(ad.cat).name)+", with a <b>★ Featured</b> tag. Buyers near you see it first — "
    +"the closer the buyer, the higher your ad. <b>Free test</b> right now; paid promotion starts "
    +"after company registration.<br><br>So far: <b>"+esc(adStatsText(ad))+"</b>"
    +(isPromoActive(ad)?"<br>Promotion is already on until <b>"+esc(promoUntilText(ad))+"</b> — new days will be added after that date.":"");
  syncPromoteDays();
  showFormError("promoteError","");
  $("promoteBox").classList.add("open");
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
  if(promoteBusy)return;
  if(guardAccount("promote ads")){closePromoteAd();return}
  var ad=ADS.filter(function(a){return String(a.id)===promoteAdId})[0];
  if(!ad||!state.user||ad.sellerUid!==state.user.uid){closePromoteAd();return}
  var btn=$("promoteSaveBtn");promoteBusy=true;btn.disabled=true;btn.textContent="Checking slots…";
  showFormError("promoteError","");
  try{
    await ensureFirebase();
    var now=Date.now();
    /* Slot ginti: database mein chal rahe saare promotion la kar
       isi category + shehar wale gino. Apni ad pehle se promotion
       mein ho to wo apna slot khud nahi rokti. */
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
    promoteBusy=false;btn.disabled=false;btn.textContent="Start promotion — free test";
  }
}
/* ================= share ad =================
   Share dabane par ad ki picture wala professional card jata hai:
   canvas par picture + title + price + location + Trust Sell naam
   bana kar phone ke share menu se picture ke saath bhejte hain
   (Web Share files). WhatsApp par ye picture caption ke saath jati
   hai, caption mein title, price aur ad ka link hota hai.
   Card detail page khulte hi peeche ban jata hai taake share
   dabate hi foran menu khulay (der ho to browser share rok deta hai).
   HAD: link paste karne par WhatsApp jo preview card khud banata
   hai, us mein har ad ki alag picture nahi aa sakti — site ek hi
   page hai (GitHub Pages), har ad ka alag server page nahi banta.
   Wo card domain/app ke baad hoga. Jahan picture share support
   nahi, wahan saaf text + link jata hai. */
function adShareURL(ad){return location.origin+location.pathname+"#/ad/"+encodeURIComponent(ad.id)}
function adShareText(ad){
  var ex=exactLatLng(ad);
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
      /* Upar Trust Sell wali patti */
      var grad=ctx.createLinearGradient(0,0,W,0);
      grad.addColorStop(0,"#6d28d9");grad.addColorStop(1,"#db2777");
      ctx.fillStyle=grad;ctx.fillRect(0,0,W,150);
      ctx.fillStyle="#ffffff";ctx.textBaseline="middle";
      ctx.font="800 58px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText("Trust Sell",56,66);
      ctx.font="600 30px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.globalAlpha=.88;ctx.fillText("Buy · Sell · Trust",58,118);ctx.globalAlpha=1;
      /* Ad ki picture, cover crop */
      var px=0,py=150,pw=W,ph=760;
      var scale=Math.max(pw/img.naturalWidth,ph/img.naturalHeight);
      var dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
      ctx.save();ctx.beginPath();ctx.rect(px,py,pw,ph);ctx.clip();
      ctx.fillStyle="#f3f0ff";ctx.fillRect(px,py,pw,ph);
      ctx.drawImage(img,px+(pw-dw)/2,py+(ph-dh)/2,dw,dh);
      ctx.restore();
      if(ad.sold){
        ctx.fillStyle="rgba(17,17,17,.72)";ctx.fillRect(0,py+ph-96,W,96);
        ctx.fillStyle="#ffffff";ctx.font="800 52px 'Plus Jakarta Sans',Arial,sans-serif";
        ctx.fillText("SOLD",56,py+ph-46);
      }
      /* Title, price, location */
      ctx.fillStyle="#1e1b2e";ctx.font="800 54px 'Plus Jakarta Sans',Arial,sans-serif";
      var lines=wrapCanvasText(ctx,ad.title,W-112,2);
      for(var i=0;i<lines.length;i++)ctx.fillText(lines[i],56,990+i*66);
      ctx.fillStyle="#6d28d9";ctx.font="800 64px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText(rs(ad.price),56,990+lines.length*66+52);
      ctx.fillStyle="#6b7280";ctx.font="600 36px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText(locLabel(ad),56,990+lines.length*66+122);
      ctx.fillStyle="#9ca3af";ctx.font="600 30px 'Plus Jakarta Sans',Arial,sans-serif";
      ctx.fillText("Pakistan marketplace — buy and sell with trust",56,H-52);
      canvas.toBlob(function(blob){
        if(blob)shareCardCache[ad.id]=new File([blob],"trust-sell-ad.jpg",{type:"image/jpeg"});
      },"image/jpeg",0.88);
    }catch(e){/* card na bane to text share chalega */}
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
function copyShareLink(text){
  var m=String(text||"").match(/https?:\/\/\S+/);
  var link=m?m[0]:text;
  function done(){toast("Link copied — paste it anywhere to share")}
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
/* ================= sold / available =================
   Seller apni ad sold laga sakta hai; sold ad peeche jati hai, SOLD
   nishan lagta hai aur chat band ho jata hai. Wahi owner-update rasta
   jo Change price mein chalta hai. */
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

/* Category sections home par: Mobile Phones / Cars / Bikes waghaira,
   har section mein us category ki ads + View all. Sirf tab jab koi
   search/category filter na ho — warna clutter hoga. */
function scrollAdRow(btn,dir){var w=btn&&btn.parentElement;if(!w)return;var r=w.querySelector(".cat-row,.trending-row");if(r)r.scrollBy({left:dir*r.clientWidth*0.85,behavior:"smooth"})}
function renderCatSections(){
  var box=$("catSections");if(!box)return;
  if(isResultsRoute()||state.q||state.cat!=="all"||filtersActive()||!ADS.length){box.innerHTML="";return}
  /* Popular categories ki alag lines (Ahmed 2026-12-19): Mobiles, Cars,
     Bikes waghaira har category ki apni line, sirf Trending nahi.
     Jis category mein ad hai us ki line aayegi, ek ad ho tab bhi. */
  var order=["cars","mobiles","bikes"].concat(CATS.map(function(c){return c.id})
    .filter(function(id){return id!=="all"&&["cars","mobiles","bikes"].indexOf(id)<0}));
  var names={mobiles:"Mobile Phones",cars:"Motors",bikes:"Bikes",fashion:"Fashion & Beauty"};
  CATS.forEach(function(c){if(!names[c.id])names[c.id]=c.name});
  var html="";
  order.forEach(function(id){
    var list=filteredAdsForCat(id);
    /* Ahmed 2026-12-26: purana system wapas — jis category mein ad
       hai us ki line zaroor aaye, 1 ad ho tab bhi, View all saamne.
       Bilkul khaali category ki line na aaye. */
    if(list.length<1)return;
    html+='<section class="block cat-sec" aria-label="'+esc(names[id])+'"><div class="sec-head"><div><h2>'+esc(names[id])+'</h2></div>'
      +'<button class="cat-all-btn" onclick="setCat(\''+id+'\')"><span>View all</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button></div>'
      +'<div class="row-wrap">'+(list.length>3?'<button type="button" class="row-arrow row-prev" aria-label="Previous ads" onclick="scrollAdRow(this,-1)">&#8249;</button>':'')+'<div class="cat-row">'+list.slice(0,14).map(adCardHTML).join("")+'</div>'+(list.length>3?'<button type="button" class="row-arrow row-next" aria-label="More ads" onclick="scrollAdRow(this,1)">&#8250;</button>':'')+'</div></section>';
  });
  box.innerHTML=html;
}
function filteredAdsForCat(id){
  var keep=state.cat;state.cat=id;
  var list=filteredAds(true);state.cat=keep;return list;
}
/* ===== Location selector: Pakistan / city tap -> neeche list ===== */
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
/* Location hierarchy (Ahmed): pehle sirf bare sheher, sheher tap karo
   to us ke areas neeche, back se wapas shehron par. Search har jagah. */
var locCityView="";
function locationListHTML(q){
  q=normText(q||"");
  if(q){
    var hits='<button type="button" class="loc-item loc-all" data-loc="pick" data-city="Pakistan" data-area=""><span>Pakistan</span><small>All cities</small></button>';
    var found=0;
    Object.keys(CITIES).forEach(function(city){
      if(normText(city).indexOf(q)>=0){found++;
        hits+='<button type="button" class="loc-item loc-city" data-loc="areas" data-city="'+esc(city)+'"><span>'+esc(city)+'</span><small>'+(CITY_AREAS[city]||[]).length+' areas \u203a</small></button>';}
      (CITY_AREAS[city]||[]).forEach(function(a){
        if(normText(a).indexOf(q)>=0){found++;
          hits+='<button type="button" class="loc-item loc-area" data-loc="pick" data-city="'+esc(city)+'" data-area="'+esc(a)+'"><span>'+esc(a)+'</span><small>'+esc(city)+'</small></button>';}
      });
    });
    return found?hits:'<div class="loc-empty">No city or area matches. Try Karachi, Lahore or Islamabad.</div>';
  }
  if(locCityView&&CITIES[locCityView]){
    var city=locCityView;
    var html='<button type="button" class="loc-item loc-back" data-loc="back"><span>← All cities</span><small>Pakistan</small></button>'
      +'<button type="button" class="loc-item loc-all" data-loc="pick" data-city="'+esc(city)+'" data-area=""><span>All '+esc(city)+'</span><small>Whole city</small></button>';
    (CITY_AREAS[city]||[]).forEach(function(a){
      html+='<button type="button" class="loc-item loc-area" data-loc="pick" data-city="'+esc(city)+'" data-area="'+esc(a)+'"><span>'+esc(a)+'</span><small>'+esc(city)+'</small></button>';
    });
    return html;
  }
  var out='<button type="button" class="loc-item loc-all" data-loc="pick" data-city="Pakistan" data-area=""><span>Pakistan</span><small>All cities</small></button>';
  Object.keys(CITIES).forEach(function(city){
    out+='<button type="button" class="loc-item loc-city" data-loc="areas" data-city="'+esc(city)+'"><span>'+esc(city)+'</span><small>'+(CITY_AREAS[city]||[]).length+' areas ›</small></button>';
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
/* Location list click: ek hi delegated handler. Pehle inline onclick
   list badal deta tha, phir document click par target DOM se hat chuka
   hota tha, closest("#locPanel") null aata aur panel band ho jata tha —
   sheher tap karne par areas khulte hi nahi thay (Ahmed 2026-12-18). */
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
function renderShops(){
  if(!$("shopsGrid"))return;
  SHOPS.forEach(function(sh){ensureProfile(sh.uid,{name:sh.name,photoURL:sh.photoURL||""})});
  var visibleShops=SHOPS.filter(function(sh){return isAdmin()||!sellerBlocked(sh.uid)});
  if(!visibleShops.length&&!shopsLoaded){$("shopsGrid").innerHTML='<div class="empty" style="grid-column:1/-1"><b>Loading shops\u2026</b></div>';return}
  if(!visibleShops.length){$("shopsGrid").innerHTML='<div class="empty" style="grid-column:1/-1"><span class="eic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10 5.5 4h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10v9H4z"/><path d="M9.5 19v-5h5v5"/></svg></span><b>No shops yet — open the first one</b>Shop page, map location and ads included.<br><br><button class="btn primary" onclick="openLogin(\'shop\')">Open your shop</button></div>';return}
  var shops=visibleShops.slice().sort(function(a,b){
    var ea=exactLatLng(a),eb=exactLatLng(b);
    if(state.located){
      if(!!ea!==!!eb)return ea?-1:1;
      if(ea&&eb)return distKm(state.lat,state.lng,ea.lat,ea.lng)-distKm(state.lat,state.lng,eb.lat,eb.lng);
      return 0}
    return distKm(state.lat,state.lng,ea?ea.lat:a.lat,ea?ea.lng:a.lng)
          -distKm(state.lat,state.lng,eb?eb.lat:b.lat,eb?eb.lng:b.lng)});
  $("shopsGrid").innerHTML=shops.map(function(s){
    var sEx=exactLatLng(s),sLabel=distLabelFor(s,"shop");
    var shopAdsCount=REAL_ADS.filter(function(a){return a.sellerUid===s.uid}).length;
    return '<article class="shop"><div class="ph"><img src="'+esc(s.img)+'" alt="'+esc(s.name)+'" loading="lazy" decoding="async" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\'img/property.svg\'}">'
    +(hasVerifiedTick(s)?'<span class="badge">VERIFIED BY TRUST SELL</span>':'<span class="badge">SHOP</span>')+'</div>'
    +'<div class="bd"><h3>'+esc(s.name)+tickHTML(s,17)+' <span class="free-tag">SHOP</span></h3>'
    +'<div class="meta">'+esc(s.cat)+' · '+shopAdsCount+(shopAdsCount===1?' live ad':' live ads')+' · '+(s.ratingCount>0?'Shop Trust Score <b style="color:var(--good)">'+trustFromRatings(s.ratingSum,s.ratingCount)+'/100</b>&nbsp;('+s.ratingCount+(s.ratingCount===1?' rating':' ratings')+')':'Shop Trust Score <b class="new-seller">New shop — no ratings yet</b>')+'</div>'
    +'<div class="meta" data-follower-count="'+esc(s.uid)+'">Followers: counting\u2026</div>'
    +(locIsApprox(s)
      ?'<div class="row">'+pinSvg("#6d28d9")+'<span><b style="color:var(--ink)">'+esc(s.addr)+'</b><br><span class="dist">'+esc(approxAreaText(s))+'</span></span></div>'
      :'<a class="row" style="text-decoration:none" href="'+mapsLink(sEx.lat,sEx.lng)+'" target="_blank" rel="noopener">'+pinSvg("#6d28d9")+'<span><b style="color:var(--ink)">'+esc(s.addr)+'</b><br><span class="dist">'+esc(sLabel||"Turn on Near me to see distance")+'</span>&nbsp;\u00b7 Tap to open in Google Maps</span></a>')
    +'<div class="row"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg><span>'+esc(s.timing)+'</span></div>'
    +'<div class="acts"><button class="btn primary" onclick="openSeller('+jsArg(s.uid)+')">View shop</button>'
    +((!state.user||state.user.uid!==s.uid)?'<button class="btn ghost-violet" onclick="toggleFollowSeller('+jsArg(s.uid)+','+jsArg(s.name)+',this)">'+(isFollowingSeller(s.uid)?'✓ Following':'Follow')+'</button>':"")
    +(locIsApprox(s)
      ?'<button class="btn ghost-violet" onclick="copyDeliveryText('+jsArg(approxAreaText(s))+',\'Shop area copied \u2014 exact location is not pinned yet\')">Copy area</button>'
      :'<a class="btn ghost-violet" href="'+mapsLink(sEx.lat,sEx.lng)+'" target="_blank" rel="noopener">Directions</a>')+'</div>'
    +'</div></article>';
  }).join("");
  loadFollowerCounts(visibleShops.map(function(s){return s.uid}));
}


/* ================= search & location ================= */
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
function runSearch(q){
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
  /* Search se aayi category (watch -> Watches) agli nayi search
     par chipki na rahe: lafz badla to category saaf All Ads se
     shuru. Khud category tap karke aaye hon to wahi category
     rehti hai (Search in Mobiles wala hisaab). */
  if(state.catFromSearch&&normText(q)!==normText(state.q)){state.cat="all";state.catFromSearch=false}
  var exactCat=exactCategoryForQuery(q);
  if(exactCat&&exactCat!==state.cat){state.cat=exactCat;state.catFromSearch=true;state.q=q;state.sort="near";syncSortUI();state.filters=emptyFilters();state.showFilters=true;state.filtersCollapsed=false;syncSearchInputs(q);lastResultsKey="";navigate(resultsRoute(exactCat,q));maybeRecordRecentSearch(q);return}
  if(normText(q)!==normText(state.q)){if(filtersActive())state.filters=emptyFilters();state.sort="near";syncSortUI()}
  state.adsShown=ADS_PAGE_SIZE;state.q=q;state.showFilters=true;state.filtersCollapsed=false;
  syncSearchInputs(q);lastResultsKey="";
  navigate(resultsRoute(state.cat,q));maybeRecordRecentSearch(q);
}
function doSearch(e,form){e.preventDefault();
  var input=form?form.querySelector("input[type=search]"):null;
  runSearch(input?input.value:(($("resultsSearch")||{}).value||($("heroSearch")||{}).value||$("hSearch").value));
  return false}
function clearSearch(){
  clearTimeout(liveSearchTimer);
  state.q="";state.cat="all";state.catFromSearch=false;state.filters=emptyFilters();state.showFilters=true;
  state.filtersCollapsed=false;state.adsShown=ADS_PAGE_SIZE;
  syncSearchInputs("");hideSuggest();closeFilterPanel();renderCats();lastResultsKey="";
  navigate(resultsRoute("all",""));
}
function hideSuggest(){["heroSuggest","hSuggest","resultsSuggest"].forEach(function(id){var el=$(id);if(el)el.classList.add("hidden")})}
var liveSearchTimer=null;
function liveSearch(q){
  /* Likhte hi foran natija — Search button dabane ka wait nahi.
     Scroll nahi karte taake likhne wala pareshan na ho. */
  clearTimeout(liveSearchTimer);
  liveSearchTimer=setTimeout(function(){
    if(!isResultsRoute())return; /* home par likhne se page nahi badlega, Enter/Search par alag page khulega */
    var cur=((($("resultsSearch")&&$("resultsSearch").value)||($("hSearch")&&$("hSearch").value))||"").trim().replace(/^#+/,"");
    if(cur!==q)return; /* is darmiyan likha badal/clear ho gaya — purani search stale hai */
    expandAdsListener();
    if(state.catFromSearch&&normText(q)!==normText(state.q)){state.cat="all";state.catFromSearch=false;renderCats();renderFilterUI()}
    var exactCat=exactCategoryForQuery(q);
    if(exactCat&&exactCat!==state.cat){state.cat=exactCat;state.catFromSearch=true;renderCats();renderFilterUI()}
    state.adsShown=ADS_PAGE_SIZE;state.q=q;
    /* Likhte hue URL bhi wahi rakho, baghair nayi history entry banaye */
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
  /* Dono search box ek hi baat kahen: ek mein likha to dusra bhi wahi,
     ek khaali kiya to dusra bhi khaali — purana lafz chipka nahi rahega. */
  ["hSearch","resultsSearch","heroSearch"].forEach(function(id){
    var other=$(id);if(other&&other!==input&&other.value!==input.value)other.value=input.value;
  });
  if(q.length<1){box.classList.add("hidden");box.innerHTML="";
    clearTimeout(liveSearchTimer);
    /* Ahmed 2026-12-25: search khaali karne par purane results chipke
       rehte thay — ab khaali karte hi saari ads wapas aa jati hain. */
    if(state.q){state.q="";state.adsShown=ADS_PAGE_SIZE;lastResultsKey="";
      if(isResultsRoute())replaceHash(resultsRoute(state.cat,""));
      renderAds()}
    return}
  liveSearch(q.replace(/^#+/,""));
  /* Heading likhte hi nayi search ka ho — purani category chipki na rahe */
  if(isResultsRoute()){var rt=$("resultsTitle"),re=$("resultsEyebrow"),rc=$("resultsCrumb");
    if(rt)rt.textContent='Results for "'+q.replace(/^#+/,"")+'"';
    if(re)re.textContent="Search results";
    if(rc)rc.textContent='"'+q.replace(/^#+/,"")+'"';
    document.title='Results for "'+q.replace(/^#+/,"")+'" — Trust Sell'}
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
    return '<button type="button" onclick="'+(it.kind==="Category"?'setCat('+jsArg(it.value)+')':'runSearch('+jsArg(it.value)+')')+'"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>'+esc(it.label)+'</span><span class="kind">'+it.kind+'</span></button>';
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

/* ================= voice search (Urdu + English) =================
   Mic dabane par pehle ur-PK (Urdu) sunta hai. Urdu mein kuch samajh na
   aaye / khaali result aaye to khud en-US (English) mein dobara sunta hai.
   "iPhone", "gadi", "mobile" dono zubaanon mein chalte hain: Urdu script
   wale alfaaz (موبائل، گاڑی) Roman mein badal kar search hote hain, aur
   "mujhe ... chahiye / dikhao" jaisay filler alfaaz hat jate hain. */
var voiceRec=null,voiceBtn=null,voiceInputId="",voiceAttempt=0,voiceGotResult=false,voiceStopping=false,voiceRetryPending=false,voiceWatchdog=null;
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
 "کرکٹ":"cricket","بیٹ":"bat","جم":"gym","سروس":"service","مرمت":"repair","پلمبر":"plumber","لاکھ":"lakh","ہزار":"hazar","کروڑ":"crore","روپے":"rs","قیمت":"qeemat","سے":"se","کم":"kam","زیادہ":"zyada","تک":"tak","ملتان":"multan","پشاور":"peshawar","حیدرآباد":"hyderabad","کوئٹہ":"quetta","گوجرانوالہ":"gujranwala","سیالکوٹ":"sialkot","راولپنڈی":"rawalpindi","گلبرگ":"gulberg","ڈیفنس":"defence","کلفٹن":"clifton","کورنگی":"korangi","لیاری":"lyari","اورنگی":"orangi","ملیر":"malir","شاہ":"shah","فیصل":"faisal","ٹرک":"truck","ٹریکٹر":"tractor","جنریٹر":"generator","سولر":"solar","بیٹری":"battery","ٹائر":"tyre","پنکھا":"fan","استری":"iron","کھلونا":"toys","بچوں":"kids","کتابیں":"books","جانور":"animals","بھینس":"buffalo","مرغی":"hen","طوطا":"parrot","سونے":"gold","چاندی":"silver","انگوٹھی":"ring","زنجیر":"chain","پرفیوم":"perfume","میک":"makeup","اپ":"up","لیپ ٹاپ":"laptop"};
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
    if(/[\u0600-\u06FF]/.test(bare))return; /* na samajh aane wala Urdu lafz search kharab na kare */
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
function voiceSearch(inputId,btn){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(voiceRec){voiceStopping=true;try{voiceRec.stop()}catch(e){}return}
  if(!SR){
    var msg="Voice search is not supported in this browser. Open Trust Sell in Chrome, or type your search above.";
    setVoiceStatus(msg,false);toast(msg);return;
  }
  voiceInputId=inputId;voiceBtn=btn;voiceAttempt=0;voiceStopping=false;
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
        stopVoiceUI();
        runSearch(q);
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
    if(voiceRetryPending)return; /* English retry aa raha hai, UI saaf na karo */
    if(voiceRec===rec&&!voiceGotResult&&voiceAttempt===0&&!voiceStopping){
      /* Urdu attempt khaali khatam — English mein khud dobara suno */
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
  /* Kuch phones par recognition chup chaap latak jata hai — na result,
     na error, na end. 12 second mein kuch na ho to khud band karke
     wajah batao, banda wait hi na karta rahe. */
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
/* Location, OLX-style professional: page par bara "Use my location"
   block nahi. Pehli home visit par Chrome khud upar Allow/Block
   poochta hai (browser ka apna prompt), sirf ek dafa. Mana kar dein
   to dobara tang nahi karte — chhota "Near me" button haath se
   dobara koshish ke liye rehta hai. */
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
  /* Ahmed 2026-12-18: website khulte hi location NA mango — pehle banda
     website chalaye, phir poocho. Pehle se Allow hai to khamoshi se lag
     jati hai (koi prompt nahi). Naya prompt sirf ~20 second browsing ya
     scroll ke baad, sirf home par, sirf ek dafa. Mana kar dein to dobara
     auto-prompt kabhi nahi — chhota Near me button haath ke liye hai. */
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
      /* Scroll jaldi ho jaye to bhi kam az kam ~12s browsing ke baad */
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
/* ================= alag-alag pages (hash routes) =================
   Home #/ · Ad lagana #/sell · Chats #/chats · Chat #/chat/<id>
   Profile #/profile · Login #/login · Signup #/signup/<type>
   Ad #/ad/<id> · Terms #/terms · Privacy #/privacy waghaira */
function currentRoute(){
  var h=String(location.hash||"").replace(/^#\/?/,"").split("?")[0];
  var parts=h.split("/").filter(Boolean);
  var name=String(parts[0]||"home").toLowerCase();
  if(name==="adminpanel"||name==="admin-panel"||name==="admin_panel")name="admin";
  return{name:name,param:parts.slice(1).map(function(x){try{return decodeURIComponent(x)}catch(e){return x}}).join("/")};
}
function syncRouteChrome(name){
  /* Admin route par website ka header/bottom-menu/home chhupa rehta hai —
     panel alag screen lagta hai, aur load par home flash nahi hota. */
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
}
window.addEventListener("resize",syncResultsToolbarTop);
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
  document.title=title+" — Trust Sell";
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
  if(r.name==="category")state.catFromSearch=false;
  var key=r.name+"|"+cat+"|"+q;
  var changed=key!==lastResultsKey||state.cat!==cat||state.q!==q;
  state.cat=cat;state.q=q;state.showFilters=true;state.filtersCollapsed=false;
  syncSearchInputs(q);hideSuggest();
  if(changed){
    lastResultsKey=key;state.adsShown=ADS_PAGE_SIZE;
    expandAdsListener();
    if(cat!=="all")fetchCategoryAds(cat);
    if(q){var idq=adIdQuery(q);
      if(idq&&idq.length===10)fetchAdByNumber(idq);else searchOlderAds(5);}
    renderCats();renderAds();
  }else{
    renderResultsHead(filteredAds());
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
/* ---- Back navigation ka hisaab ----
   Pehle chat se back dabane par navigate("#/chats") history mein NAYI entry
   daal deta tha: home > chats > chat > chats. Phir list se back dabao to
   history.back() dobara chat par le jata tha — banda chat se bahar hi nahi
   nikal pata tha. Ab har history entry par number (tsNav) laga kar apna
   stack yaad rakhte hain: jis route par jana hai wo peeche pehle se hai to
   nayi entry banane ke bajaye history.go() se wahi wapas chale jate hain. */
var navStack=[],navPos=-1,navSeq=0,navPending=false;
/* ---- Scroll ka hisaab (Ahmed video 2026-12-18) ----
   Pehle html par scroll-behavior:smooth tha, is liye har
   window.scrollTo(0,0) purani jagah se dheere dheere chalta tha aur
   ad detail beech se khulta tha (picture upar reh jati thi). Ab:
   - Nayi screen hamesha foran top se (picture pehle), smooth nahi.
   - Back dabane par wahi purani jagah wapas jahan se tap kiya tha.
   - Bottom menu / button se nayi screen = top. Phone back = restore.
   - Chat exception: messages neeche latest par (WhatsApp jaisa). */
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
  /* Speed: page ke neeche ke qareeb pahuncho to baaki ads background
     mein aa jayen — pehli load halki rehti hai. */
  if(adsListenLimit<60&&(currentRoute().name==="home"||isResultsRoute())){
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
  /* Nayi entry (location.hash se bani): aage wali purani entries khatam */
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
/* route peeche stack mein hai to utne qadam peeche jao, warna current
   entry ko hi us route se badal do — nayi bekaar entry kabhi nahi banti. */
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
  /* Target pehle se peeche hai (maslan chat se "#/chats", kahin se "#/"):
     nayi entry mat banao, wapas usi entry par jao. Isi se phone ka back
     button bhi ek-ek qadam sahi chalta hai aur atakata nahi. */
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
  document.body.classList.toggle("chat-open",id==="ovChat");
  document.body.classList.toggle("detail-open",id==="ovDetail");
  /* Nayi screen = foran top (picture pehle). Wahi screen dobara render
     ho (snapshot update) to jagah mat hilao. Back par applyRoute is ke
     baad purani jagah restore kar deta hai. */
  if(id&&changed){
    var ov=$(id);
    if(ov){ov.scrollTop=0;var sh=ov.querySelector(".sheet");if(sh)sh.scrollTop=0}
    if(id!=="ovChat")instantScrollTo(0);
  }
  if(id==="ovChat")stabilizeChatLayout();
  setTimeout(updateHelpPill,0);
}
/* Chat khulte hi neeche wala hissa (tools + Type a message + gol menu)
   pehli dafa hi sahi jagah par ho, reload ka intezaar na ho. Sheet ki
   height ab fixed overlay ki 100% hai (100dvh nahi — wahi input ko menu
   ke peeche dhakelti thi); yahan sirf ek pakka reflow karwa dete hain
   taake purani height ka hisaab chipka na rahe. Keyboard khulne/band
   hone, orientation aur back/forward par bhi yahi chalta hai. */
function stabilizeChatLayout(){
  var ov=$("ovChat");if(!ov||!ov.classList.contains("open"))return;
  var sheet=ov.querySelector(".chat-sheet");
  if(sheet){void sheet.offsetHeight}
  /* Chat input gol nav ke BILKUL upar: asal nav + Sell fab ki unchai
     naap kar clearance set karo (andaaza nahi). Keyboard khula ho to
     nav chhupa hai, clearance sirf 8px. */
  function measure(){
    if(!ov.classList.contains("open"))return;
    /* Input pin keyboard ke upar: visual screen ka neeche wala hissa
       kitna chhupa hai, utna pin upar. Keyboard band = 0. */
    var vb=0;
    if(window.visualViewport){
      vb=Math.max(0,Math.round(window.innerHeight-
        window.visualViewport.height-window.visualViewport.offsetTop));
    }
    document.documentElement.style.setProperty("--chat-vb",vb+"px");
    var kb=document.body.classList.contains("chat-kb")||
      (window.visualViewport&&window.innerHeight-window.visualViewport.height>120);
    if(window.innerWidth>900||kb||document.body.classList.contains("chat-single")){
      /* Single chat mein gol menu chhupa hai, input bilkul neeche hai:
         koi clearance nahi chahiye. */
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
    if(hadBrowse){resetBrowseState();renderCats();renderAds();renderRecentSearches();renderTrending()}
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
function renderPage(key){if(key==="safedeal")key="delivery";var p=PAGES[key];if(!p)return;
  $("pageBody").innerHTML="<h1>"+p.t+"</h1>"+p.b;
  $("view-home").classList.add("hidden");$("view-page").classList.remove("hidden")}
function showPage(key){navigate("#/"+key)}
function applyRoute(){
  var hash=navHash(),prev=lastAppliedHash,intent=navIntent,dir=navDirection;
  navIntent=null;navDirection="push";
  if(prev&&prev!==hash){saveScrollFor(prev);
    /* Purana toast agle page par na chipke; login ke saath foran
       aaya message thodi der rehne do. */
    if(Date.now()-toastShownAt>400)hideToast();
    else{clearTimeout(toastTimer);toastTimer=setTimeout(hideToast,Math.max(0,2000-(Date.now()-toastShownAt)))}}
  applyRouteInner();
  var nowHash=navHash(),r=currentRoute();
  if(nowHash===prev&&hash===prev){
    /* Wahi route dobara (auth/snapshot/hashchange duplicate): jagah
       mat hilao. Sirf bottom-menu dobara tap ho to top. */
    if((intent==="ui"||intent==="top")&&r.name!=="chat"){
      if(r.name==="chats"){var cl0=$("chatList");if(cl0)cl0.scrollTop=0;chatListScrollMem=0}
      else{scrollMem[nowHash]=0;instantScrollTo(0)}
    }
    lastAppliedHash=nowHash;return;
  }
  lastAppliedHash=nowHash;
  if(r.name==="chat")return; /* messages latest par neeche — chat ka apna hisaab */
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
  if(!restore)scrollMem[nowHash]=0;
  instantScrollTo(target);
  /* Async render/image se height badle to ek dafa phir wahi jagah —
     lekin banda khud scroll kar chuka ho to usay mat roko. */
  var appliedAt=Date.now();
  var reapply=function(){
    if(navHash()!==nowHash||lastScrollGestureAt>appliedAt)return;
    if(Math.abs((window.scrollY||0)-target)>2)instantScrollTo(target);
  };
  if(window.requestAnimationFrame)requestAnimationFrame(reapply);
  setTimeout(reapply,140);
}
function applyRouteInner(){
  var r=currentRoute();
  if(r.name!=="chat"&&typeof proofStream!=="undefined"&&(proofStream||proofRecorder))cancelProofRecorder();
  if(r.name!=="chat"&&typeof cancelVoiceRecord==="function"){cancelVoiceRecord(true);stopVoicePlayback()}
  syncRouteChrome(r.name);
  syncResultsChrome(r.name);
  /* Browser tab ka naam har page par usi page ka — purana
     "Results for fan" ad/login par chipka nahi rahega. */
  var ROUTE_TITLES={home:"Trust Sell — Buy & Sell with Trust",login:"Log in — Trust Sell",
    signup:"Sign up — Trust Sell",sell:"Sell on Trust Sell",chats:"My Chats — Trust Sell",
    chat:"Chat — Trust Sell",profile:"My Account — Trust Sell","my-ads":"My Ads — Trust Sell",
    favourites:"My Favourites — Trust Sell",subscription:"Subscription — Trust Sell",
    seller:"Shop — Trust Sell",admin:"Admin — Trust Sell",contact:"Contact — Trust Sell",
    support:"Support — Trust Sell"};
  if(ROUTE_TITLES[r.name])document.title=ROUTE_TITLES[r.name];
  else if(PAGES[r.name])document.title=PAGES[r.name].t+" — Trust Sell";
  if(r.name!=="admin"&&!isAdmin())stopAdminListeners();
  if(r.name!=="contact"&&r.name!=="support")stopSupportListener();
  setTimeout(updateHelpPill,0);
  if(r.name==="home"){
    var hadBrowse=!!state.q||state.cat!=="all"||filtersActive();
    if(hadBrowse)resetBrowseState();
    showScreen(null);$("view-page").classList.add("hidden");$("view-home").classList.remove("hidden");
    document.title="Trust Sell — Buy & Sell with Trust";
    setActiveNav("home");
    if(hadBrowse){renderCats();renderAds();renderRecentSearches();renderTrending()}
    return;
  }
  if(r.name==="search"||r.name==="category"){showResultsRoute(r);return}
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
  /* Ghalat/anjaan route: current entry ko hi home se badlo, nayi entry
     banegi to phone back dabane par banda phir yahin phansega. */
  replaceHash("#/");applyRoute();
}
window.addEventListener("hashchange",function(){navOnHashChange();applyRoute()});
function closeOv(id){
  if(id==="ovAdmin"){goBackTo("#/");return}
  if(id==="ovSell")closeVideoRecorder();
  if(id==="ovChat"){
    var rn=currentRoute().name;
    /* Chat ke andar se back = chat list, list se back = home. Dono ek
       hi click mein, chahe banda kahin se bhi aaya ho. */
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
  /* Escape sirf khula modal/menu band karta hai, page peeche nahi
     le jata — bina modal Escape dabane se banda doosre page par
     phenk diya jata tha. */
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

/* ================= ad detail ================= */
function openAd(id){navigate("#/ad/"+encodeURIComponent(id))}
/* Full-screen picture: poori picture, kuch kata nahi. Back button,
   bahar tap, X ya Escape — sab se band ho kar wapas ad par. */
var imgViewerPushed=false;
function openImgViewer(adId,idx){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];
  if(!ad)return;
  var v=$("imgViewer");if(!v)return;
  var _imgs=(ad.imgs&&ad.imgs.length)?ad.imgs:[ad.img];var _i=Math.min(Math.max(idx||0,0),_imgs.length-1);$("imgViewerImg").src=_imgs[_i];
  $("imgViewerImg").alt=ad.title||"Ad picture";
  $("imgViewerCap").textContent=(ad.title||"")+(ad.price?"  \u00b7  "+rs(ad.price):"")+(_imgs.length>1?"  \u00b7  "+(_i+1)+"/"+_imgs.length:"");
  v.classList.add("open");document.body.classList.add("img-viewer-open");
  try{history.pushState({tsImgViewer:1},"");imgViewerPushed=true}catch(e){imgViewerPushed=false}
  var c=$("imgViewerClose");if(c)c.focus({preventScroll:true});
}
function hideImgViewer(){
  var v=$("imgViewer");if(v)v.classList.remove("open");
  document.body.classList.remove("img-viewer-open");
  var im=$("imgViewerImg");if(im)im.removeAttribute("src");
}
function closeImgViewer(){
  if(imgViewerPushed){imgViewerPushed=false;history.back();return}
  hideImgViewer();
}
window.addEventListener("popstate",function(){
  if($("imgViewer")&&$("imgViewer").classList.contains("open")){
    imgViewerPushed=false;hideImgViewer();
  }
});
function maybeShowRoutedAd(){var r=currentRoute();if(r.name==="ad")showAd(r.param)}

/* ===== Ad detail professional layout (Ahmed 2026-12-18 01:18) =====
   Desktop: big gallery + details/description left, sticky price+seller
   card right. Mobile: picture, price/title, seller, details, related,
   sticky Chat/Call bar above the round nav. Own identity, not a copy. */
/* WhatsApp direct button removed (Ahmed 2026-12-18): buyers and
   sellers talk inside Trust Sell chat only, so the deal, video proof
   and safety checks stay on the website. */
function dtPosted(ad){
  if(ad.createdMs)return new Date(ad.createdMs).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
  return ad.hrs<24?ad.hrs+" hours ago":Math.round(ad.hrs/24)+" days ago";
}
/* Gallery ek hi tartib mein hai (Ahmed 2026-12-23): saari picture ek
   ek karke — gol nishan (dots) par tap, swipe, teer ya neeche wali
   chhoti picture, sab se wahi tartib — aur sab se aakhir mein video,
   wahan pohnchte hi khud chal jati hai. 10 picture + video = 11 nishan. */
var dtPhotos=[],dtPhotoIdx=0,dtMediaIdx=0,dtHasVideo=false,dtTouchX=null;
function dtMediaTotal(){return dtPhotos.length+(dtHasVideo?1:0)}
function dtPlayVideo(v){
  if(!v)return;
  try{
    var p=v.play();
    if(p&&p.catch)p.catch(function(){
      /* Awaaz ke saath browser roke to khamosh chala do — video rukni
         nahi chahiye, controls se awaaz khul jati hai. */
      try{v.muted=true;var p2=v.play();if(p2&&p2.catch)p2.catch(function(){})}catch(e){}
    });
  }catch(e){}
}
function dtShowMediaIdx(i){
  var total=dtMediaTotal();if(!total)return;
  dtMediaIdx=((i%total)+total)%total;
  var isVideo=dtHasVideo&&dtMediaIdx===dtPhotos.length;
  var stage=$("dtMainImg"),vid=$("dtMainVideo");
  if(!isVideo){
    dtPhotoIdx=dtMediaIdx;
    var im=$("dtStageImg");if(im)im.src=dtPhotos[dtPhotoIdx];
    var bg=$("dtStageBg");if(bg)bg.src=dtPhotos[dtPhotoIdx];
  }
  if(stage)stage.classList.toggle("hidden",isVideo);
  if(vid){
    vid.classList.toggle("hidden",!isVideo);
    var v=vid.querySelector("video");
    if(v){if(isVideo)dtPlayVideo(v);else{try{v.pause()}catch(e){}}}
  }
  var c=$("dtCount");if(c)c.textContent=(dtMediaIdx+1)+"/"+total;
  var dots=document.querySelectorAll(".dt-dot[data-mi]");
  for(var d=0;d<dots.length;d++){
    var on=Number(dots[d].getAttribute("data-mi"))===dtMediaIdx;
    dots[d].classList.toggle("on",on);
    dots[d].setAttribute("aria-current",on?"true":"false");
  }
  var thumbs=document.querySelectorAll(".dt-thumb[data-pi]");
  for(var t=0;t<thumbs.length;t++)
    thumbs[t].classList.toggle("on",Number(thumbs[t].getAttribute("data-pi"))===dtMediaIdx);
}
function dtShowPhoto(i){dtShowMediaIdx(i)}
function dtShowMedia(kind,btn){
  if(kind==="video")dtShowMediaIdx(dtPhotos.length);
  else dtShowMediaIdx(dtPhotoIdx);
}
function dtNavPhoto(dir,ev){if(ev)ev.stopPropagation();dtShowMediaIdx(dtMediaIdx+dir)}
function dtTouchStart(ev){dtTouchX=ev.changedTouches&&ev.changedTouches[0]?ev.changedTouches[0].clientX:null}
function dtTouchEnd(ev){
  if(dtTouchX===null||!ev.changedTouches||!ev.changedTouches[0])return;
  var dx=ev.changedTouches[0].clientX-dtTouchX;dtTouchX=null;
  if(Math.abs(dx)>42)dtShowMediaIdx(dtMediaIdx+(dx<0?1:-1));
}
function dtPauseVideo(){
  var vid=$("dtMainVideo"),v=vid?vid.querySelector("video"):null;
  if(v){try{v.pause()}catch(e){}}
}
function detailHTML(ad,st,deal){
  document.title=(ad.title||"Ad")+" — Trust Sell";
  var own=state.user&&ad.sellerUid===state.user.uid;
  var delivery=normalizeDealOptions(ad.dealOptions).indexOf("delivery")>=0;
  var activeAds=ADS.filter(function(a){return a.sellerUid===ad.sellerUid&&!a.sold}).length;
  var member=st.memberMs?new Date(st.memberMs).toLocaleDateString("en-GB",{month:"short",year:"numeric"}):"";
  var related=ADS.filter(function(a){return String(a.id)!==String(ad.id)&&a.cat===ad.cat&&!sellerBlocked(a.sellerUid)})
    .sort(function(a,b){return (a.sold?1:0)-(b.sold?1:0)||a.hrs-b.hrs}).slice(0,8);
  /* Related ads sirf usi category ke — doosri category ke ad bharne
     se mobile ad ke neeche fan/wallet aa jata tha. Kam hon to kam hi
     dikhen, ghalat na dikhen. */
  var priceNote=ad.prevPrice&&ad.price<ad.prevPrice
    ?'<span class="dt-drop">↓ Price dropped · was '+rs(ad.prevPrice)+'</span>'
    :deal?'<span class="dt-drop">'+deal+'% below market ('+rs(ad.market)+')</span>':"";
  var h="";
  h+='<div class="dt-layout"><div class="dt-main">';
  /* gallery: up to 10 pictures, swipe + arrows + count + thumbnails */
  dtPhotos=((ad.imgs&&ad.imgs.length)?ad.imgs.slice(0,10):[ad.thumb||ad.img]).filter(Boolean);if(!dtPhotos.length)dtPhotos=[CAT_PHOTO[ad.cat]||"img/other.svg"];dtPhotoIdx=0;dtMediaIdx=0;dtHasVideo=!!ad.videoURL;
  var dtTotal=dtPhotos.length+(dtHasVideo?1:0);
  h+='<section class="dt-gallery">'
    +'<div class="dt-stage" id="dtMainImg" role="button" tabindex="0" aria-label="View full picture" title="Tap to view full picture" onclick="openImgViewer('+jsArg(ad.id)+',dtPhotoIdx)" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openImgViewer('+jsArg(ad.id)+',dtPhotoIdx)}" ontouchstart="dtTouchStart(event)" ontouchend="dtTouchEnd(event)">'
    +'<img class="dt-stage-bg" id="dtStageBg" src="'+esc(dtPhotos[0])+'" alt="" aria-hidden="true" onerror="this.style.display=\'none\'">'
    +'<img id="dtStageImg" src="'+esc(dtPhotos[0])+'" alt="'+esc(ad.title)+'" fetchpriority="high" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=\''+(CAT_PHOTO[ad.cat]||"img/other.svg")+'\'}">'
    +(ad.sold?'<span class="dt-soldtag">SOLD</span>':"")
    +(dtTotal>1
      ?'<button type="button" class="dt-arrow dt-prev" aria-label="Previous" onclick="dtNavPhoto(-1,event)">\u2039</button>'
       +'<button type="button" class="dt-arrow dt-next" aria-label="Next" onclick="dtNavPhoto(1,event)">\u203a</button>'
       +'<span class="dt-count" id="dtCount">1/'+dtTotal+'</span>'
       +'<span class="dt-dots" role="tablist" aria-label="Pictures and video">'
       +dtPhotos.map(function(_,i){
          return '<button type="button" class="dt-dot'+(i===0?" on":"")+'" data-mi="'+i+'" role="tab" aria-current="'+(i===0)+'" aria-label="Picture '+(i+1)+' of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+i+')"></button>';
        }).join("")
       +(dtHasVideo?'<button type="button" class="dt-dot dt-dot-vid" data-mi="'+dtPhotos.length+'" role="tab" aria-current="false" aria-label="Video, last of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+dtPhotos.length+')"><span aria-hidden="true">\u25b6</span></button>':"")
       +'</span>'
      :"")
    +'<span class="dt-picchip">'+photoTagHTML(ad)+'</span></div>';
  if(ad.videoURL){
    h+='<div class="dt-stage dt-video hidden" id="dtMainVideo" ontouchstart="dtTouchStart(event)" ontouchend="dtTouchEnd(event)">'
      +(mediaPlayable(ad.videoURL)
        ?'<video src="'+esc(ad.videoURL)+'" poster="'+esc(ad.img)+'" controls playsinline preload="metadata" onerror="mediaPlayError(this)"></video>'
        :mediaFallbackHTML("video"))
      +'<span class="dt-vidtag">'+(ad.videoSource==="live"?"\u25cf Seller LIVE video":"Item video")+'</span>'
      +(dtTotal>1
        ?'<button type="button" class="dt-arrow dt-prev" aria-label="Previous" onclick="dtNavPhoto(-1,event)">\u2039</button>'
         +'<span class="dt-count" id="dtCountVid">'+dtTotal+'/'+dtTotal+'</span>'
         +'<span class="dt-dots" role="tablist" aria-label="Pictures and video">'
         +dtPhotos.map(function(_,i){
            return '<button type="button" class="dt-dot" data-mi="'+i+'" role="tab" aria-current="false" aria-label="Picture '+(i+1)+' of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+i+')"></button>';
          }).join("")
         +'<button type="button" class="dt-dot dt-dot-vid on" data-mi="'+dtPhotos.length+'" role="tab" aria-current="true" aria-label="Video, last of '+dtTotal+'" onclick="event.stopPropagation();dtShowMediaIdx('+dtPhotos.length+')"><span aria-hidden="true">\u25b6</span></button>'
         +'</span>'
        :"")
      +'</div>';
  }
  if(dtPhotos.length>1||ad.videoURL)h+='<div class="dt-thumbs">'
    +dtPhotos.map(function(u,i){
      return '<button type="button" class="dt-thumb'+(i===0?" on":"")+'" data-pi="'+i+'" onclick="dtShowPhoto('+i+')" aria-label="Picture '+(i+1)+'"><img loading="lazy" decoding="async" src="'+esc(i===0?(ad.thumb||u):u)+'" alt=""></button>';
    }).join("")
    +(ad.videoURL?'<button type="button" class="dt-thumb dt-thumb-vid" data-pi="'+dtPhotos.length+'" onclick="dtShowMediaIdx('+dtPhotos.length+')" aria-label="Video"><img src="'+esc(ad.thumb||ad.img)+'" alt=""><span>\u25b6'+(ad.videoSource==="live"?" LIVE":" Video")+'</span></button>':"")
    +'</div></section>';
  else h+='</section>';
  if(ad.videoURL)h+='<button type="button" class="btn ghost-violet dt-watch-video" onclick="dtShowMediaIdx(dtPhotos.length)">\u25b6 Watch item video</button>';
  /* details */
  h+='<section class="dt-card dt-details"><h3>Details</h3><div class="dt-table">'
    +'<div><span>Category</span><b>'+esc(catById(ad.cat).name)+'</b></div>'
    +'<div><span>Condition</span><b>'+esc(ad.cond||"Used")+'</b></div>'
    +specPairs(ad).map(function(p){return '<div><span>'+esc(p[0])+'</span><b>'+esc(p[1])+'</b></div>'}).join("")
    +'<div><span>Location</span><b>'+esc(locLabel(ad))+'</b></div>'
    +'<div><span>Deal options</span><b>'+esc(dealLabels(ad).join(" · "))+'</b></div>'
    +'<div><span>Posted</span><b>'+esc(dtPosted(ad))+'</b></div>'
    +(adEditedLabel(ad)?'<div><span>Edited</span><b>'+esc(adEditedLabel(ad).replace(/^Edited · /,""))+'</b></div>':"")
    +'<div><span>Ad ID</span><b>'+esc(adNumericId(ad))+'</b></div>'
    +'</div></section>';
  /* description */
  h+='<section class="dt-card dt-desc"><h3>Description</h3><p>'+esc(ad.desc||"No description added by the seller. Ask in chat for full details.")+'</p>'
    +(delivery?'<p class="dt-delivery-note"><b>Delivery available.</b> Same city by rider, another city by courier — arranged by the seller through any service they choose. Payment stays between buyer, seller and rider/courier — Trust Sell only connects you.</p>':"")
    +'</section>';
  h+='<p class="dt-safety">Stay safe: inspect the item before paying and never send advance payment. Trust Sell never takes or holds money.</p>';
  h+='</div><aside class="dt-side">';
  /* price card */
  h+='<section class="dt-card dt-pricecard">'
    +'<div class="dt-price-top"><div class="dt-price">'+rs(ad.price)+priceNote+'</div>'
    +'<div class="dt-actions">'
    +'<button type="button" class="dt-iconbtn fav-dt'+(state.favs[ad.id]?" on":"")+'" data-fav-id="'+esc(ad.id)+'" aria-label="'+(state.favs[ad.id]?"Remove from favourites":"Save ad")+'" onclick="toggleFav('+jsArg(ad.id)+',this)"><svg width="20" height="20" viewBox="0 0 24 24" fill="'+(state.favs[ad.id]?"currentColor":"none")+'" stroke="currentColor" stroke-width="2"><path d="M12 20.5S3.5 15 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3C20.5 15 12 20.5 12 20.5Z"/></svg></button>'
    +'<button type="button" class="dt-iconbtn" aria-label="Share ad" onclick="shareAd('+jsArg(ad.id)+')"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg></button>'
    +'</div></div>'
    +'<h1 class="dt-title">'+esc(ad.title)+'</h1>'
    +'<div class="dt-loc">'+pinSvg()+'<span>'+esc(locLabel(ad))
    +(distLabelFor(ad,"ad")?' · '+esc(distLabelFor(ad,"ad")):"")
    +' · '+esc(dtPosted(ad))+'</span></div></section>';
  /* seller card */
  /* Ahmed 2026-12-18 22:14: seller card compact. Trust Score bara
     block/paragraph nahi — naam ke neeche sirf ek chhoti line. */
  h+='<section class="dt-card dt-seller">'
    +'<div class="dt-seller-head"><button type="button" class="dt-seller-open" onclick="openSeller('+jsArg(ad.sellerUid)+')" aria-label="View seller page">'+avatarHTML(st.name,st.photoURL,"width:48px;height:48px;font-size:18px")
    +'<span class="dt-seller-id"><b>'+esc(st.name)+(st.tick?' '+verifiedBadge(16):'')+'</b>'
    +'<small>'+(st.tick?"Verified by Trust Sell":"Seller on Trust Sell")
    +(member?" · Member since "+esc(member):"")
    +' · '+activeAds+(activeAds===1?" active ad":" active ads")+'</small>'
    +(ad.accountType==="shop"
      ?'<small class="dt-trust-line">★ Shop Trust Score '+(st.count>0?'<b>'+st.score+'/100</b> · '+st.count+(st.count===1?" rating":" ratings"):'<b>New shop</b> — no ratings yet')+'</small>'
      :'')
    +'</span></button></div>'
    /* Follow sirf Shop account ko (Ahmed 2026-12-23): aam personal
       seller ko Follow nahi dikhna chahiye. */
    +(!own&&ad.sellerUid?'<div class="dt-seller-acts">'
      +(ad.accountType==="shop"?'<button type="button" class="btn ghost-violet" onclick="toggleFollowSeller('+jsArg(ad.sellerUid)+','+jsArg(st.name)+',this)">'+(isFollowingSeller(ad.sellerUid)?'✓ Following':'Follow shop')+'</button>':"")
      +(ad.accountType==="shop"?shopRateHTML(ad.sellerUid):"")
      +'<button type="button" class="btn" onclick="openSeller('+jsArg(ad.sellerUid)+')">All ads by seller</button></div>':"")
;
  if(own){
    h+='<details class="dt-own"><summary>Manage your ad</summary><div class="dt-own-body">'
      +'<button class="btn '+(ad.sold?'primary':'ghost-violet')+'" onclick="toggleSold('+jsArg(ad.id)+',this)">'+(ad.sold?"Mark as Available":"Mark as Sold")+'</button>'
      +'<button class="btn ghost-violet" onclick="askAdEdit('+jsArg(ad.id)+')">Edit ad</button>'
      +'<button class="btn ghost-violet" onclick="askPriceEdit('+jsArg(ad.id)+')">Change price</button>'
      +'<button class="btn ghost-violet" onclick="askDealEdit('+jsArg(ad.id)+')">Deal options: '+esc(dealLabels(ad,true).join(" · "))+'</button>'
      +(state.user.type==="shop"?shopPinButtonHTML(state.user,"profile"):"")
      +'<button class="btn danger" onclick="askDeleteAd('+jsArg(ad.id)+')">Delete this ad</button>'
      +'</div></details>'
      +'<p class="dt-stats">'+esc(adStatsText(ad))
      +(isPromoActive(ad)?' · ★ Featured until '+esc(promoUntilText(ad))+' ('+promoDaysLeft(ad)+(promoDaysLeft(ad)===1?' day':' days')+' left)':"")
      +'</p>'
      +(!ad.sold?'<button class="btn primary dt-wide" onclick="askPromoteAd('+jsArg(ad.id)+')">'
        +(isPromoActive(ad)?'Extend promotion':'Promote this ad — free test')+'</button>':"");
  }else if(ad.sold){
    h+='<button class="btn dt-wide" disabled>Sold — no longer available</button>';
  }else{
    h+='<button class="btn primary dt-wide dt-chatbtn" onclick="openChat('+jsArg(ad.id)+')">Chat with seller</button>'
      +'<div class="dt-btnrow dt-offer-row">'
      +'<button class="btn offer-btn" onclick="askOffer('+jsArg(ad.id)+')">Make Offer</button>'
      +'<button class="btn ghost-violet" onclick="showNumber(this,'+jsArg(ad.id)+')">Show phone number</button>'
      +'</div>'
      +'<button class="btn ghost-violet dt-wide dt-proof-btn" onclick="requestProofFromAd('+jsArg(ad.id)+')">Request Video Proof</button>'
      +'<small class="num-note">Please chat inside Trust Sell — video proof, location and safety checks work here.</small>'
      +(ad.sellerMobile?'<small class="num-note">Number not verified yet — confirm in chat before any deal.</small>':"")
      +(delivery?'<button class="btn delivery-btn dt-wide" onclick="openDeliveryChooser(\'ad\','+jsArg(ad.id)+')">Book Delivery</button>':"");
  }
  if(!own){
    h+='<div class="dt-links">'
      +'<button type="button" onclick="togglePriceAlert('+jsArg(ad.id)+',this)">'+(state.priceAlerts[String(ad.id)]?"✓ Price alert on":"Price-drop alert")+'</button>'
      +'<button type="button" onclick="shareAd('+jsArg(ad.id)+')">Share</button>'
      +'<button type="button" class="dt-report" onclick="askReportAd('+jsArg(ad.id)+')">Report ad</button></div>';
  }else{
    h+='<div class="dt-links"><button type="button" onclick="shareAd('+jsArg(ad.id)+')">Share</button></div>';
  }
  if(locIsApprox(ad)){
    h+='<p class="dt-locnote">'+esc(approxAreaText(ad))+'. Ask the seller in chat for the exact location. '
      +'<button type="button" class="dt-inline" onclick="copyDeliveryText('+jsArg(approxAreaText(ad))+',\'Seller area copied — exact location is not pinned yet\')">Copy area</button></p>';
  }else if(!state.user){
    h+='<p class="dt-locnote">'+esc(approxAreaText(ad))+'. Log in and chat with the seller for the exact location.</p>';
  }else{
    h+='<p class="dt-locnote"><a target="_blank" rel="noopener" href="'+mapsLink(ad.lat,ad.lng)+'">Seller exact location on Google Maps</a> · '
      +'<button type="button" class="dt-inline" onclick="copyDeliveryText('+jsArg(mapsLink(ad.lat,ad.lng))+',\'Location link copied — exact pin will open\')">Copy link</button></p>';
  }
  h+='<p class="dt-adid">Ad ID: <b>'+esc(adNumericId(ad))+'</b> '
    +'<button type="button" class="dt-inline" onclick="copyDeliveryText('+jsArg(adNumericId(ad))+',\'Ad ID copied\')">Copy</button></p>';
  h+='</section>'+promoSlotHTML("detail");
  h+='</aside></div>';
  /* related */
  if(related.length){
    h+='<section class="dt-related"><div class="dt-related-head"><h3>Related ads</h3>'
      +'<button type="button" onclick="setCat('+jsArg(ad.cat)+')">View all</button></div>'
      +'<div class="dt-related-row'+(related.length===1?' single':'')+'">'+related.map(adCardHTML).join("")+'</div></section>';
  }
  /* mobile sticky bar */
  if(!own&&!ad.sold){
    h+='<div class="dt-stickybar">'
      +(ad.sellerMobile
        ?'<a class="btn ghost-violet" href="tel:'+esc(String(ad.sellerMobile).replace(/[^0-9+]/g,""))+'" onclick="countAdContactById('+jsArg(ad.id)+')">Call</a>'
        :'<button type="button" class="btn ghost-violet" onclick="toast(\'Seller has not added a phone number — please chat here\')">Call</button>')
      +'<button class="btn offer-btn" onclick="askOffer('+jsArg(ad.id)+')">Offer</button>'
      +'<button class="btn primary" onclick="openChat('+jsArg(ad.id)+')">Chat</button>'
      +'</div>';
  }
  return h;
}
var adFetchState={id:"",status:""}; /* fetching | missing | error — ek ad, ek hi koshish */
function showAd(id,force){
  if(!force&&state.shownAdId===String(id)&&$("ovDetail").classList.contains("open"))return;
  var ad=ADS.filter(function(a){return String(a.id)===String(id)||adNumericId(a)===String(id)})[0];
  showScreen("ovDetail");setActiveNav("");
  if(!ad){
    /* Ghalat/purana link: har snapshot par Loading dobara aur fetch dobara
       hota tha, is liye "Loading ad…" kabhi khatam hi nahi hota tha.
       Ab ek fetch; jawab aa jaye to wahi jawab rehta hai. */
    if(!force&&adFetchState.id===String(id)&&adFetchState.status)return;
    adFetchState={id:String(id),status:"fetching"};
    state.shownAdId="";$("dTitle").textContent="Ad";
    $("detailBody").innerHTML='<div class="empty"><b>Loading ad…</b>Please wait a moment on a slow connection. If the ad does not appear, the seller may have removed it.<br><br><button class="btn primary" onclick="goHome()">Go to home</button></div>';
    /* Admin panel / purana link: ad home list mein na ho to seedha
       database se lao, warna Loading par atka rehta tha. */
    withTimeout(ensureFirebase(),"sdk").then(function(){
      return withTimeout(fbDb.collection("ads").doc(String(id)).get(),"firestore");
    }).then(function(doc){
      if(currentRoute().name!=="ad"||String(currentRoute().param)!==String(id))return;
      if(doc&&doc.exists){var fetched=mapRealAd(doc);
        if(isInternalTestAd(fetched)){
          adFetchState={id:String(id),status:"missing"};
          $("dTitle").textContent="Ad not available";
          $("detailBody").innerHTML='<div class="empty"><b>This ad is not available</b>It may have been removed by the seller or admin.<br><br><button class="btn primary" onclick="goHome()">See other ads</button></div>';
          return}
        adFetchState={id:String(id),status:""};
        if(!REAL_ADS.some(function(a){return String(a.id)===String(id)}))REAL_ADS.push(fetched);
        syncAds();showAd(id,true);}
      else{adFetchState={id:String(id),status:"missing"};
        $("dTitle").textContent="Ad not available";
        $("detailBody").innerHTML='<div class="empty"><b>This ad is not available</b>It may have been removed by the seller or admin.<br><br><button class="btn primary" onclick="goHome()">See other ads</button></div>';}
    }).catch(function(){
      adFetchState={id:String(id),status:"error"};
      if(currentRoute().name==="ad"&&String(currentRoute().param)===String(id))
        $("detailBody").innerHTML='<div class="empty"><b>Could not load this ad</b>Check your internet and try again.<br><br><button class="btn primary" onclick="showAd('+jsArg(id)+',true)">Try again</button></div>';
    });
    return}
  state.shownAdId=String(id);recordAdView(ad.id);
  if(adFetchState.id===String(id))adFetchState={id:"",status:""};
  if(sellerBlocked(ad.sellerUid)&&!isAdmin()&&!(state.user&&ad.sellerUid===state.user.uid)){
    $("dTitle").textContent="Ad unavailable";
    $("detailBody").innerHTML='<div class="empty"><b>This ad is not available</b>The seller account is currently suspended or removed by the admin, so this ad cannot be viewed or chatted on.<br><br><button class="btn primary" onclick="goHome()">See other ads</button></div>';
    return;
  }
  countAdView(ad);
  var st=sellerTrust(ad);
  $("dTitle").textContent="Ad details";
  var deal=ad.market&&ad.price<ad.market?Math.round((1-ad.price/ad.market)*100):0;
  maybeBackfillThumb(ad);prepareShareCard(ad);
  $("detailBody").innerHTML=(ad.sold?'<div class="sold-banner">SOLD — this item has been sold. Please do not message the seller for it.</div>':"")+detailHTML(ad,st,deal);
}






/* ================= ADMIN PANEL (hidden #/admin) =================
   Website par is panel ka koi link ya menu nahi hai.
   Admin email code mein saaf nahi likha — sirf us ka hash hai, taake
   page source dekhne wale ko admin ki login ID pata na chale.
   Asal security Firestore Rules se hoti hai — ye UI check akela kaafi
   nahi hai. Firebase Console → Firestore Database → Rules mein ye
   lazmi publish karein (admin email wahan likha jata hai, page par nahi):
   - profiles: poori list sirf admin (request.auth.token.email ==
     admin email); ek profile get karna public hai (seller ki rating/
     photo isi se aati hai); likhna sirf apna profile (uid match).
   - chats: sirf participants parhen/likhen, masalan
       match /chats/{chatId} {
         allow get, list: if request.auth != null &&
           (request.auth.uid in resource.data.participants ||
            request.auth.token.email == "ADMIN_EMAIL_YAHAN");
         allow create: if request.auth != null &&
           request.auth.uid in request.resource.data.participants;
         allow update: if request.auth != null &&
           request.auth.uid in resource.data.participants;
         match /messages/{msgId} {
           allow read, create: if request.auth != null &&
             request.auth.uid in get(/databases/$(database)/documents/chats/$(chatId)).data.participants;
         }
       }
     Admin ko chats ki list (kis kis ke darmiyan, kis ad par) dikhti hai,
     messages ka private content nahi. Jab tak ye rules publish nahi
     hote aur Firestore test mode mein hai, website par to har user ko
     sirf apni chats dikhti hain, lekin database seedha parhne wale ko
     rules hi rok sakte hain — launch se pehle publish lazmi hai.
   - ads/shops: sab parhen; likhna/delete sirf owner ya admin.
   - priceAlerts/ratings: sirf apna data.
   - reports: reporter apni report banaye/update kare, admin saari parhe
     aur status (resolved) badal sake. Chat report mein usi chat ke
     messages ki copy hoti hai jo reporter khud bhejta hai — is liye
     messages admin ke liye kholne ki zaroorat nahi, aam chats private
     rehti hain, sirf reported chat admin ko dikhti hai.
   - profiles status (suspend/lock/delete): sirf admin dusre user ke
     profile par status/statusReason likh sake; user apne profile mein
     status field kabhi na badal sake (warna suspended banda khud ko
     active kar lega). Admin delete par user ki ads/shop bhi delete
     karta hai, is liye ads/shops delete admin ko bhi allowed ho.
   Jab tak rules publish nahi hote, panel ki hifazat sirf is UI check
   par hai — launch se pehle rules lazmi hain.
   ============================================================ */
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
function renderAdminLogin(){
  /* Form pehle se khula ho to dobara na banayen — likha email/password na ure. */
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
      var doc=await withTimeout(fbDb.collection("profiles").doc(cred.user.uid).get(),"firestore");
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
  /* Ghalat account se login ho to logout karke admin login form wapas layen,
     #/admin par hi rahen — home par nahi bhejte. */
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
    /* Khaali safed page kabhi nahi: foran loading nishan, aur Firebase
       login check atak jaye to 8 second baad login form khud aa jaye —
       refresh karne ki zaroorat na pade (Ahmed 2026-12-22). */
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
    /* Guest: seedha yahin admin email/password manga jata hai.
       Pehle se admin login ho to auth resolve hote hi panel khud khul jayega. */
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
  /* Panel pehle se khula/live ho to toolbar dobara na banayen —
     warna search likhte hue focus/text ur jayega. */
  if($("adminContent")&&adminUnsubs.length){renderAdminContent();return}
  startAdminPanel();
}
var adminAdsCache=[];
var adminData={users:[],chats:[],reports:[],support:[],counts:{users:null,ads:null,chats:null},
  loaded:{ads:false,users:false,chats:false,reports:false,support:false},errors:{}};
var adminOpenReportId=null;
var adminOpenChatId=null,adminChatMsgs={},adminChatErr={},adminChatLoading={};
var adminUnsubs=[],adminSearchQ="",adminFilter="all",adminCountTimer=null;
/* Unlimited admin (Ahmed 2026-12-22): pehle har list sirf 100 par
   ruk jati thi. Ab Show more dabane par agla page aata hai (limit
   dugni), aur search database se bhi dhoondti hai — lakhon hon
   tab bhi sab milta hai, ek sath saara data kabhi nahi aata. */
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
  if(adminCountTimer){clearTimeout(adminCountTimer);adminCountTimer=null}
  if(adminLiveTimer){clearInterval(adminLiveTimer);adminLiveTimer=null}
  adminSeen={viol:{},support:{},reports:{}};adminFirstLoad={chats:true,support:true,reports:true};
  /* Panel band / logout / doosra account: sab users/chats ki list
     memory mein bhi na rahe — sirf admin panel khulne par dobara aati hai. */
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
    showTrustNotification(title,body,tag,"#/admin")}catch(e){}
}
function adminAlertCheck(kind){
  /* Pehli load par purani cheezon ki notification nahi — sirf nayi par.
     Violation / support / report / payment slip: sirf admin ko khabar. */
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
  /* Har second halka check: panel khula ho to khud taaza, refresh nahi.
     Asal data Firestore live listeners se aata hai; ye sirf safety hai
     (tab wapas aane / listener atakne par counts + render taaza). */
  adminLiveTimer=setInterval(function(){
    if(!isAdmin()){stopAdminListeners();return}
    if(currentRoute().name==="admin"){
      if(!adminUnsubs.length&&!adminListenersStarting)startAdminListeners();
      /* Har second poora panel dobara mat banao — PC par wahi der aur
         rukawat banta tha. Data aane par listeners khud render karte
         hain; counts taaza hon to un ka render bhi ho jata hai. */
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
  /* Toolbar ek dafa banta hai — live updates sirf neeche wala hissa
     badalte hain, is liye search likhte hue focus/text nahi urta. */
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
function adminCount(name){
  /* Sirf tadaad — documents download nahi hote. Chats ka content
     admin ko bhi nahi milta, sirf un ki tadaad aati hai. */
  var col=fbDb.collection(name);
  if(col.count){
    return col.count().get().then(function(snap){
      var d=snap.data();return Number(d&&d.count)||0;
    }).catch(function(){return col.limit(500).get().then(function(snap){return snap.size})});
  }
  return col.limit(500).get().then(function(snap){return snap.size});
}
function refreshAdminCounts(){
  if(adminCountTimer||Date.now()-adminCountsAt<10000)return;
  adminCountTimer=setTimeout(function(){
    adminCountTimer=null;adminCountsAt=Date.now();
    if(!isAdmin()||currentRoute().name!=="admin")return;
    [["users","profiles"],["ads","ads"],["chats","chats"]].forEach(function(pair){
      adminCount(pair[1]).then(function(n){
        adminData.counts[pair[0]]=n;renderAdminContent();
      }).catch(function(){});
    });
  },400);
}
function restartAdminListeners(){
  stopAdminListeners();
  if(currentRoute().name==="admin"&&isAdmin())startAdminPanel();
}
async function startAdminListeners(){
  if(adminUnsubs.length||adminListenersStarting||!isAdmin())return;
  adminListenersStarting=true;
  try{await withTimeout(ensureFirebase(),"sdk")}
  catch(err){
    var c=$("adminContent");
    if(c)c.innerHTML='<div class="empty"><b>Firebase did not connect</b>'+esc(fbErrorMessage(err,"sdk"))
      +'<br><br><button class="btn primary" onclick="startAdminListeners()">Try again</button></div>';
    adminListenersStarting=false;
    return;
  }
  adminListenersStarting=false;
  if(!isAdmin()||adminUnsubs.length)return;
  ["ads","users","chats","reports","support"].forEach(startAdminListener);
  refreshAdminCounts();startAdminLiveTimer();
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
function adminQueryFor(key){
  var lim=adminLimits[key]||100;
  if(key==="ads")return fbDb.collection("ads").orderBy("createdAt","desc").limit(lim);
  if(key==="users")return fbDb.collection("profiles").limit(lim);
  if(key==="chats")return fbDb.collection("chats").limit(lim);
  if(key==="reports")return fbDb.collection("reports").limit(lim);
  return fbDb.collection("support").limit(lim);
}
function startAdminListener(key){
  if(adminUnsubMap[key]){try{adminUnsubMap[key]()}catch(e){}delete adminUnsubMap[key]}
  function onErr(err){
    adminData.errors[key]=fbErrorMessage(err,"firestore");adminData.loaded[key]=true;renderAdminContent()}
  var unsub=adminQueryFor(key).onSnapshot(function(snap){
    if(key==="ads"){
      adminAdsCache=[];snap.forEach(function(d){adminAdsCache.push(mapRealAd(d))});
    }else if(key==="users"){
      adminData.users=[];snap.forEach(function(d){var u=d.data()||{};u.uid=d.id;adminData.users.push(u)});
      adminData.users.sort(function(a,b){return tsMillis(b.createdAt)-tsMillis(a.createdAt)});
    }else if(key==="chats"){
      adminData.chats=[];snap.forEach(function(d){adminData.chats.push(adminChatRow(d))});
      adminData.chats.sort(function(a,b){return tsMillis(b.updatedAt)-tsMillis(a.updatedAt)});
    }else if(key==="reports"){
      adminData.reports=[];snap.forEach(function(d){var r=d.data()||{};r.id=d.id;adminData.reports.push(r)});
      adminData.reports.sort(function(a,b){
        return tsMillis(b.updatedAt||b.createdAt)-tsMillis(a.updatedAt||a.createdAt)});
    }else{
      adminData.support=[];snap.forEach(function(d){var t=d.data()||{};t.id=d.id;adminData.support.push(t)});
      adminData.support.sort(function(a,b){return tsMillis(b.updatedAt)-tsMillis(a.updatedAt)});
    }
    adminData.loaded[key]=true;delete adminData.errors[key];
    if(key==="chats"||key==="reports"||key==="support")adminAlertCheck(key);
    refreshAdminCounts();renderAdminContent();
  },onErr);
  adminUnsubMap[key]=unsub;
  adminUnsubs=Object.keys(adminUnsubMap).map(function(k){return adminUnsubMap[k]});
}
/* Show more: agla page. Screen par 100 aur, database se limit
   dugni — lakhon hon tab bhi page-by-page sab milta hai. */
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
/* Search sirf loaded 100 mein nahi — database se bhi dhoondti hai:
   email/name/ad title ke shuru ke harf, aur Ad ID number exact.
   Jo mile wo list mein merge ho jata hai. */
function adminServerSearch(){
  clearTimeout(adminSearchTimer);
  var q=String(adminSearchQ||"").trim();
  if(q.length<3||!fbDb||!isAdmin())return;
  adminSearchTimer=setTimeout(function(){
    if(String(adminSearchQ||"").trim()!==q)return;
    var cap=q.charAt(0).toUpperCase()+q.slice(1),low=q.toLowerCase();
    function prefix(col,field,val){
      return fbDb.collection(col).where(field,">=",val).where(field,"<",val+"\uf8ff")
        .limit(50).get().catch(function(){return null});
    }
    var jobs=[
      prefix("profiles","email",low),prefix("profiles","name",cap),
      prefix("ads","title",cap),prefix("chats","adTitle",cap)
    ];
    if(/^[0-9]{6,10}$/.test(q))
      jobs.push(fbDb.collection("ads").where("adNo","==",q).limit(5).get().catch(function(){return null}));
    Promise.all(jobs).then(function(snaps){
      if(String(adminSearchQ||"").trim()!==q)return;
      function mergeInto(list,items,idOf){
        var seen={};list.forEach(function(x){seen[String(idOf(x))]=1});
        items.forEach(function(x){if(!seen[String(idOf(x))])list.push(x)});
      }
      [0,1].forEach(function(i){if(snaps[i]){var us=[];
        snaps[i].forEach(function(d){var u=d.data()||{};u.uid=d.id;us.push(u)});
        mergeInto(adminSearchExtra.users,us,function(u){return u.uid})}});
      [2,4].forEach(function(i){if(snaps[i]){var as=[];
        snaps[i].forEach(function(d){as.push(mapRealAd(d))});
        mergeInto(adminSearchExtra.ads,as,function(a){return a.id})}});
      if(snaps[3]){var cs=[];
        snaps[3].forEach(function(d){cs.push(adminChatRow(d))});
        mergeInto(adminSearchExtra.chats,cs,function(c){return c.id})}
      renderAdminContent();
    }).catch(function(){});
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
/* ---------- admin: suspend / lock / delete / activate ---------- */
function adminStatusPill(u){
  var st=accountStatusOf(u);
  if(isAdminEmail(u.email))return '<span class="admin-status">Admin</span>';
  return '<span class="admin-status'+(st==="active"?"":" "+st)+'">'+statusLabel(st)+'</span>';
}
function adminUserActionsHTML(u){
  if(isAdminEmail(u.email)||(state.user&&u.uid===state.user.uid))
    /* Admin apne aap ko bhi tick de sakta hai (Ahmed 2026-12-22) */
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
  if(!isAdmin()||!fbDb||adminTickBusy[uid])return;
  var u=adminUserByUid(uid);if(!u)return;
  var give=!(u.verifiedTick===true||u.adminGrantedTick===true);
  if(!give&&(u.subscriptionActive===true||u.subscription==="active")){
    toast("Tick stays — this seller has an active subscription");return}
  adminTickBusy[uid]=true;
  withTimeout(fbDb.collection("profiles").doc(uid).set({verifiedTick:give,adminGrantedTick:give},{merge:true}),"firestore")
    .then(function(){
      /* Foran dikhao: admin list, apna profile, seller cache — dobara
         load ka intezaar nahi (Ahmed 2026-12-22: tick der se aata tha) */
      u.verifiedTick=give;u.adminGrantedTick=give;
      if(state.sellerProfiles[uid]){state.sellerProfiles[uid].verifiedTick=give;state.sellerProfiles[uid].adminGrantedTick=give}
      if(state.user&&state.user.uid===uid){state.user.verifiedTick=give;state.user.adminGrantedTick=give;cacheUserProfile(state.user)}
      renderAdminContent();renderAds();
      if(currentRoute().name==="profile")showProfileScreen();
      toast(give?"Tick granted \u2713 The Verified by Trust Sell tick is now shown":"Tick removed")})
    .catch(function(e){toast("Tick was not saved — Rules must allow admin verifiedTick write")})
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
  yesBtn.disabled=true;yesBtn.textContent="Working…";
  $("adminActionCancelBtn").disabled=true;
  showFormError("adminActionError","");
  try{
    await withTimeout(ensureFirebase(),"sdk",30000);
    var now=firebase.firestore.FieldValue.serverTimestamp();
    var profileRef=fbDb.collection("profiles").doc(act.uid);
    if(act.action==="deleted"){
      /* Ads + shop delete, profile tombstone: login ID band rahe,
         admin ko record bhi mile ke kis ko delete kiya tha.
         Har step alag chalta hai (2026-12-22): ek step slow internet
         par ruk jaye to baaki phir bhi ho jate hain, aur Try again
         dabane se sirf bacha hua kaam dobara hota hai — pehle ek hi
         batch tha, ek fail matlab poora delete fail. Profile par
         set(merge) hai update ki jagah, taake doc na ho tab bhi
         tombstone ban jaye. Timeout 15s ki jagah 45s hai kyunke ads
         query ke saath pictures/video bhi download hota hai. */
      var failures=[],n=0;
      try{
        var adsSnap=await withTimeout(fbDb.collection("ads").where("sellerUid","==",act.uid).get(),"firestore",45000);
        var refs=[];adsSnap.forEach(function(d){refs.push(d.ref)});
        for(var bi=0;bi<refs.length;bi+=400){
          var batch=fbDb.batch();
          refs.slice(bi,bi+400).forEach(function(r){batch.delete(r)});
          await withTimeout(batch.commit(),"firestore",45000);
        }
        n=refs.length;
      }catch(e1){failures.push({step:"ads",err:e1})}
      try{
        await withTimeout(fbDb.collection("shops").doc(act.uid).delete(),"firestore",45000);
      }catch(e2){failures.push({step:"shop",err:e2})}
      try{
        await withTimeout(profileRef.set({uid:act.uid,name:act.name||"",email:act.email||"",
          status:"deleted",statusReason:reason||"Deleted by admin",
          statusAt:now,statusBy:state.user.email,photoURL:"",mobile:"",addr:"",timing:"",pin:null,updatedAt:now},{merge:true}),"firestore",45000);
      }catch(e3){failures.push({step:"account",err:e3})}
      if(failures.length){
        var f0=failures[0],ferr=new Error("Admin delete step failed: "+f0.step);
        ferr.code=(f0.err&&f0.err.code)||"";ferr.step=f0.step;
        throw ferr;
      }
      toast(act.name+" deleted ✓ "+n+(n===1?" ad":" ads")+" and shop removed, login blocked");
    }else if(act.action==="active"){
      await withTimeout(profileRef.set({status:"active",statusReason:"",
        statusAt:now,statusBy:state.user.email,updatedAt:now},{merge:true}),"firestore",45000);
      toast(act.name+" is active again \u2713 Ad posting and chat are restored");
    }else{
      await withTimeout(profileRef.set({status:act.action,statusReason:reason,
        statusAt:now,statusBy:state.user.email,updatedAt:now},{merge:true}),"firestore",45000);
      toast(act.name+" "+act.action+" \u2713 The user will see the reason; ads/chat are stopped");
    }
    adminActionBusy=false;closeAdminAction();
  }catch(err){
    adminActionBusy=false;
    var message=fbErrorMessage(err,(err&&err.step)||"firestore");
    if(act.action==="deleted"&&err&&err.step&&err.step!=="firestore"&&err.step!=="sdk")
      message="Delete did not finish ("+err.step+" step"+(err.code?", "+err.code:"")+"). Check your internet and tap Try again \u2014 finished steps will not repeat.";
    if(err&&(err.code==="permission-denied"||err.code==="firestore/permission-denied"))
      message="Firestore Rules blocked the admin from changing another user account. In Firebase Console \u2192 Firestore Database \u2192 Rules, allow the admin to write profile status and delete ads/shops, then try again. (code: permission-denied)";
    showFormError("adminActionError",message);setFbStatus(message,"err");
    yesBtn.disabled=false;yesBtn.textContent="Try again";
    $("adminActionCancelBtn").disabled=false;
  }
}
/* ---------- admin: reports / reported chat ---------- */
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
    await withTimeout(fbDb.collection("reports").doc(reportId).update({
      status:resolved?"resolved":"open",
      resolvedAt:resolved?firebase.firestore.FieldValue.serverTimestamp():null,
      resolvedBy:resolved?state.user.email:""}),"firestore");
    toast(resolved?"Report marked resolved ✓":"Report reopened");
  }catch(err){
    var message=fbErrorMessage(err,"firestore");
    if(err&&(err.code==="permission-denied"||err.code==="firestore/permission-denied"))
      message="Firestore Rules do not allow the admin to update reports yet. Allow admin read/update on reports in Rules. (code: permission-denied)";
    toast(message);setFbStatus(message,"err");
    if(btn)btn.disabled=false;
  }
}

/* Admin saari chats dekh sakta hai (Ahmed authorised 2026-12-18):
   har chat par View chat, andar ke messages/location/voice/video.
   Messages subcollection read ke liye Firestore Rules mein admin
   read lazmi hai — na ho to saaf permission error dikhta hai. */
function toggleAdminChat(chatId){
  if(adminOpenChatId===chatId){adminOpenChatId=null;renderAdminContent();return}
  adminOpenChatId=chatId;
  if(!adminChatMsgs[chatId]&&!adminChatLoading[chatId])loadAdminChat(chatId);
  renderAdminContent();
}
async function loadAdminChat(chatId){
  if(!isAdmin()||!fbDb)return;
  adminChatLoading[chatId]=true;delete adminChatErr[chatId];
  try{
    var snap=await withTimeout(fbDb.collection("chats").doc(chatId)
      .collection("messages").orderBy("createdAt","desc").limit(100).get(),"firestore");
    var msgs=[];
    snap.forEach(function(doc){var m=doc.data({serverTimestamps:"estimate"})||{};m.id=doc.id;msgs.push(m)});
    msgs.sort(function(a,b){return msgStampMs(a)-msgStampMs(b)});
    adminChatMsgs[chatId]=msgs;
  }catch(err){
    var msg=fbErrorMessage(err,"firestore");
    if(err&&(err.code==="permission-denied"||err.code==="firestore/permission-denied"))
      msg="This chat cannot open yet — Firestore Rules must allow the admin to read chat messages. Once allowed, this same button will show the full chat. (code: permission-denied)";
    adminChatErr[chatId]=msg;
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
      inner='📍 '+esc(m.label||"Shared location")+' — <a target="_blank" rel="noopener" href="'+mapsLink(m.lat,m.lng)+'">Open in Maps</a> ('+Number(m.lat).toFixed(5)+", "+Number(m.lng).toFixed(5)+")";
    else if(m.type==="voice")
      inner='🎤 Voice message'+(m.duration?" — "+esc(fmtVoiceDur(m.duration)):"")
        +(/^data:audio\//.test(m.voiceURL||"")?'<br><audio controls preload="none" src="'+esc(m.voiceURL)+'"></audio>':"");
    else if(m.type==="proof-video")
      inner='● Live video proof'+(m.duration?" — "+esc(m.duration)+" sec":"")
        +(/^data:video\//.test(m.videoURL||"")?'<br><video controls playsinline preload="metadata" style="max-width:280px;width:100%;border-radius:12px" src="'+esc(m.videoURL)+'"></video>':"");
    else if(m.type==="offer")
      inner='<b>Offer: '+esc(rs(m.amount||0))+'</b> (asking '+esc(rs(m.askingPrice||0))+')';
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

/* ===== Admin ad order: upar / neeche / number wali jagah =====
   adminRank wala ad "Featured" hai aur main page par sab se pehle,
   adminRank ki tartib mein dikhta hai. Baghair adminRank wali ads
   aam tartib mein (nearby / search / sort) us ke baad aati hain.
   Sold ad featured ho tab bhi sab se peeche rehta hai.
   Payment/subscription abhi nahi hai — ye sirf admin ka order hai.
   Firestore Rules mein admin ko ads update ki ijazat lazmi hai, aur
   seller apni ad ka adminRank khud na badal sakay (warna har seller
   khud ko Featured kar lega). */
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
    /* Sirf featured query se aayi purani ad ab main list se bhi hat jaye */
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
  var code=(err&&err.code)||"";
  if(code==="permission-denied"||code==="firestore/permission-denied")
    return "Ad order was not saved — Firestore Rules do not allow the admin to update ads yet. Publish the ads rule (admin email allowed to update) in Firebase Console, then try again.";
  return "Ad order was not saved: "+fbErrorMessage(err,"firestore")+" Please try again.";
}
async function adminSaveAdRank(id,rank,successMsg){
  var ad=adminAllAds().filter(function(a){return String(a.id)===String(id)})[0];
  var prevRank=ad?ad.adminRank:null;
  var prevFeatured=FEATURED_ADS.slice();
  adminOrderBusy=true;
  setLocalAdminRank(id,rank);
  renderAds();renderAdminContent();
  try{
    await withTimeout(ensureFirebase(),"sdk");
    var data={adminRank:rank===null
      ?firebase.firestore.FieldValue.delete():rank};
    await withTimeout(fbDb.collection("ads").doc(String(id)).update(data),"admin-order");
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
  /* Rank bohat qareeb ho jayein to saari featured ads ko 1,2,3… kar do.
     Batch hai: ya sab save honge ya koi nahi, aadha order nahi bachega. */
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
    await withTimeout(ensureFirebase(),"sdk");
    var batch=fbDb.batch();
    orderedIds.forEach(function(id,i){
      batch.update(fbDb.collection("ads").doc(String(id)),{adminRank:i+1});
    });
    await withTimeout(batch.commit(),"admin-order");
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
    /* Normal ad upar karo to Featured ke aakhir mein aa jata hai */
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
    +' placeholder="No." value="'+(pos||"")+'" aria-label="Featured position number for '+esc(a.title)+'"'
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
  /* Draft oninput se save hota hai; yahan sirf focused wala pakro,
     warna reset/reply ke baad purana text draft mein wapas aa jata hai. */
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
  /* Delete kiya account permanent: panel mein dobara samne nahi aata.
     Suspend/Lock wale dikhte hain taake wapas active kar sakain. */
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
    +' &nbsp;·&nbsp; <b>'+countText(counts.ads,adminAdsCache.length)+'</b> ads'
    +' &nbsp;·&nbsp; <b>'+countText(counts.chats,adminData.chats.length)+'</b> chats'
    +' &nbsp;·&nbsp; <b>'+openReports+'</b> open reports'
    +' &nbsp;·&nbsp; <b>'+openSupport+'</b> new support messages'
    +' &nbsp;·&nbsp; <b style="color:#be123c">'+violChats.length+'</b> chat violations'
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
        +'<span class="reported-tag">⚠ '+esc(v.category)+'</span> '+esc(v.senderName)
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
      +'<p class="admin-sub">Every account name, email, city and type. Give the tick only to verified, major or subscribed sellers (<b>Give tick</b>). For a wrong account use <b>Suspend</b> (ads/chat stopped), <b>Lock</b> (everything stopped) or <b>Delete</b> (ads/shop removed, login blocked) — the user will see the reason.</p>'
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
      /* Mobile card list: naam upar, email wrap, type/city/ads pills */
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
      +'<p class="admin-sub">Who posted each ad, with price and city. Use <b>Move to top</b>, <b>↑ Up</b>, <b>↓ Down</b> or write a number and tap <b>Set position</b> — Featured ads show first on the main page in this order (position 1 is the very top), normal ads follow after them. Wrong ads can be deleted from here.</p>'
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
      /* Mobile card list: dono naam, dono email alag line par wrap */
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
function showNumber(btn,id){var ad=ADS.filter(function(a){return String(a.id)===String(id)})[0];
  if(ad&&ad.sellerMobile){countAdContact(ad);btn.textContent=ad.sellerMobile+" · not verified yet";return}
  btn.textContent="Ask for number in chat";
  toast("The seller has not made the number public — ask in chat")}

/* ================= account / Firebase Auth / profile ================= */
function cityOptions(selected){return Object.keys(CITIES).map(function(c){
  return '<option'+(c===selected?' selected':'')+'>'+c+'</option>'}).join("")}
function openLogin(type,mode){
  state.loginType=(type==="shop")?"shop":"personal";
  state.shopSignupContext=state.loginType==="shop";
  state.authMode=mode||"create";state.authView="welcome";
  if(pendingSignup()||accountIncomplete(state.user)){navigate("#/profile");return}
  if(state.user&&state.authMode==="login"){navigate("#/profile");return}
  navigate(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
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
   +'<button type="button" class="tab'+(t==="personal"?" active":"")+'" onclick="setLoginType(\'personal\')"><b>Personal Account</b> <small>For selling your own items.</small></button>'
   +'<button type="button" class="tab'+(t==="shop"?" active":"")+'" onclick="setLoginType(\'shop\')"><b>Shop Account</b> <small>Shop page and map location for your shop.</small></button>'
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
/* ================= Continue with Google =================
   Login/signup aur admin login dono par hai. Profile na ho to Google ke
   naam/email/picture se khud ban jata hai. Admin email Google se login
   ho to panel khud khul jata hai. Popup ruk jaye to redirect ho jata hai
   (mobile par bhi kaam karta hai). */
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
  /* Asal redirect par localStorage mein bhi: Samsung Internet aur kuch
     browsers wapas aane par sessionStorage kho dete hain, phir login
     ka result mil bhi jaye to pehchan nahi hoti thi. */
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
  showFormError(errId,"");
  /* WhatsApp/Facebook jaisi in-app browser mein Google login Google ki
     taraf se band hai — wahan try karke "Firebase error" dikhane ke
     bajaye saaf wajah aur doosra rasta batao. */
  if(isInAppBrowser()){
    var inAppMsg="Google login does not work in this app browser. Open Trust Sell in Chrome, or log in with email here.";
    showFormError(errId,inAppMsg);setFbStatus(inAppMsg,"err");toast(inAppMsg);return;
  }
  if(btn){btn.disabled=true;btn.dataset.label=btn.innerHTML;btn.textContent="Opening Google\u2026"}
  /* Firebase pehle se tayyar ho to koi await nahi — warna phone par
     tap ka "user gesture" khatam ho jata hai aur Chrome/Samsung
     Google popup block ya band kar deta hai (S23 wala masla). */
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
  var provider=new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({prompt:"select_account"});
  state.authBusy=true;
  /* Popup PEHLE, har phone/computer par. Wajah: website github.io par
     hai aur Firebase ka auth page dusri domain (firebaseapp.com) par —
     naye Chrome mein redirect wala login wapas aakar result kho deta
     hai (third-party storage band ho gaya hai), is liye dost ke Pixel
     par login hi nahi ho raha tha. Popup mein result seedha isi page
     ko milta hai. Popup band/block ho jaye to neeche redirect
     fallback khud chal jata hai. */
  try{
    var cred=await Promise.race([
      fbAuth.signInWithPopup(provider),
      new Promise(function(resolve,reject){setTimeout(function(){
        var e=new Error("Google popup did not finish");e.code="trustsell/popup-timeout";reject(e)},90000)})
    ]);
    await finishGoogleLogin(cred.user,context);
  }catch(err){
    var code=(err&&err.code)||"";
    if(code.indexOf("auth/popup-")===0||code==="auth/cancelled-popup-request"
       ||code==="auth/operation-not-supported-in-this-environment"
       ||code==="auth/web-storage-unsupported"||code==="auth/internal-error"
       ||code==="auth/cors-unsupported"||code==="trustsell/popup-timeout"){
      /* Popup fail = redirect khud chal jaye. Lekin redirect abhi abhi
         fail hua ho to dobara redirect loop nahi — saaf short error,
         banda popup dobara try kare ya email se login kare. */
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
async function finishGoogleLogin(fbUser,context){
  try{
    var profile=await loadOrCreateGoogleProfile(fbUser,context);
    clearGoogleIntent();clearGoogleRedirectFailed();clearPendingSignup();setNeedsPassword(fbUser.uid,false);
    state.authStep="";state.authStepEmail="";state.authOtpSent=false;
    applyUser(profile);
    if(context==="admin"){
      if(isAdmin())toast("Admin logged in — panel is open");
      else toast("This Google account is not the admin — the panel will not open");
    }else if(profile.profileMissing){
      toast("Logged in with Google — please complete your shop details");
      renderCompleteProfile();
    }else{
      toast("Logged in with Google ✓ Welcome to Trust Sell");
      runPendingAction();
    }
  }catch(err){
    var msg=fbErrorMessage(err,(err&&err.step)||"firestore");
    var errId=context==="admin"?"adminAuthError":"authError";
    showFormError(errId,msg);setFbStatus(msg,"err");
  }finally{state.authBusy=false}
}
async function loadOrCreateGoogleProfile(fbUser,context){
  var doc=null,docError="";
  try{doc=await withTimeout(fbDb.collection("profiles").doc(fbUser.uid).get(),"firestore")}
  catch(docErr){docError=fbErrorMessage(docErr,"firestore");setFbStatus(docError,"err")}
  if(doc&&doc.exists){
    var d=doc.data();
    return{uid:fbUser.uid,email:fbUser.email,type:d.type||"personal",
      name:d.name||fbUser.displayName||"Seller",city:d.city||state.city,mobile:d.mobile||"",
      addr:d.addr||"",timing:d.timing||"",pin:realPin(d.pin,d.city||state.city),
      photoURL:d.photoURL||fbUser.photoURL||"",photoError:"",
      ratingSum:Number(d.ratingSum)||0,ratingCount:Number(d.ratingCount)||0,
      profileSaved:true,profileMissing:false,profileError:"",status:d.status||"",statusReason:d.statusReason||"",verifiedTick:d.verifiedTick===true,adminGrantedTick:d.adminGrantedTick===true,subscriptionActive:d.subscriptionActive===true,subscription:d.subscription||"",subscriptionPlan:d.subscriptionPlan||"",subscriptionSource:d.subscriptionSource||"",subscriptionStartMs:Number(d.subscriptionStartMs)||0,subscriptionEndMs:Number(d.subscriptionEndMs)||0,freeMonthUsedMs:Number(d.freeMonthUsedMs)||0,promoCodeId:d.promoCodeId||"",promoMember:d.promoMember||"",emailOtpVerified:d.emailOtpVerified===true,emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)};
  }
  /* Profile nahi hai — Google ke naam/email/picture se khud bana dein.
     Shop account choose kiya tha to type shop rahega, address/timing
     complete-profile form mein bharne honge. */
  var intent=readGoogleIntent();
  var type=(context!=="admin"&&intent&&intent.loginType==="shop")?"shop":"personal";
  var profile={uid:fbUser.uid,email:fbUser.email,type:type,
    name:fbUser.displayName||String(fbUser.email||"Seller").split("@")[0],
    city:state.city,mobile:"",addr:"",timing:"",pin:null,
    photoURL:fbUser.photoURL||"",photoError:"",ratingSum:0,ratingCount:0,
    profileSaved:false,profileMissing:type==="shop",profileError:docError,emailVerified:authEmailVerified(fbUser),authProvider:authProviderOf(fbUser)};
  try{await saveProfileToFirebase(profile);
    if(type==="shop")profile.profileMissing=true;
  }catch(saveErr){
    profile.profileMissing=true;
    profile.profileError=fbErrorMessage(saveErr,"firestore");
    setFbStatus(profile.profileError,"err");
  }
  return profile;
}

/* ===== Email verification (naram, tang nahi) =====
   Account bante hi Firebase verification link bhejta hai, lekin
   browsing, chat aur ad lagana rukta NAHI. Profile/Sell par sirf
   halki si yaad-dihani aati hai. Email verified hone par koi tick
   ya badge NAHI milta (Ahmed correction 2026-12-19): tick sirf
   admin bare/checked seller ko deta hai. Google login ki email
   Google ki taraf se pehle hi verified hoti hai. */
function authProviderOf(fbUser){
  if(!fbUser||!fbUser.providerData)return "";
  /* Google/Facebook se login hua ho to wahi asal provider hai, chahe
     account pehle email se bana ho — warna 4-digit code phir mangta
     tha (Ahmed 2026-12-21). */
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
  return !!(fbUser&&(fbUser.emailVerified===true||isSocialUser(fbUser)));
}
function isEmailVerified(u){
  return !!(u&&(u.emailVerified===true||u.emailOtpVerified===true||isSocialProfile(u)));
}
/* ===== Email OTP (4 digit) =====
   Ahmed 2026-12-19: link ki jagah 4 digit code, asani ke liye.
   Firebase muft mein sirf verification LINK bhejta hai, code wali
   email bhejne ke liye ek email service chahiye. EmailJS ka muft
   plan (200 email/mahina) is ke liye hai: Ahmed account bana kar
   Service ID, Template ID aur Public Key neeche bhar de to code
   email par jane lagega. Jab tak ye khaali hain, purana Firebase
   link fallback chalta rahega taake koi user band na ho jaye.
   Template mein variables: {{to_email}} {{to_name}} {{otp_code}} */
var EMAIL_OTP_CONFIG={serviceId:"service_nzn1y7a",templateId:"template_5ew5678",publicKey:"_KnkqS0dm2Dp98acs"};
function emailOtpConfigured(){
  return !!(EMAIL_OTP_CONFIG.serviceId&&EMAIL_OTP_CONFIG.templateId&&EMAIL_OTP_CONFIG.publicKey);
}
async function otpHash(uid,code){
  var text=uid+":"+code+":trustsell-email-otp";
  if(window.crypto&&crypto.subtle){
    var buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,"0")}).join("");
  }
  var h=0;for(var i=0;i<text.length;i++){h=((h<<5)-h+text.charCodeAt(i))|0}
  return "fallback-"+h;
}

/* ===== Pending signup: account/profile OTP ke BAAD =====
   Ahmed 2026-12-20: reload par profile khud ban jati thi aur sirf
   Verify email reh jata tha. Ab naye signup mein pehle sirf pending
   details is phone par rehti hain; Firebase account aur Firestore
   profile tab bante hain jab 4-digit code verify ho jaye AUR user
   apna password set kar le. Purane adhoore temp-password account bhi
   profile nahi dikhayenge — seedha OTP/password step khulega. */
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
  if(p&&!state.user){if(p.type)state.loginType=p.type;return p.verified?"password":"otp"}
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
async function sendOtpEmail(email,name,code){
  var res=await fetch("https://api.emailjs.com/api/v1.0/email/send",{
    method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({service_id:EMAIL_OTP_CONFIG.serviceId,
      template_id:EMAIL_OTP_CONFIG.templateId,user_id:EMAIL_OTP_CONFIG.publicKey,
      template_params:{to_email:email,email:email,
        to_name:name||"Trust Sell user",name:name||"Trust Sell user",
        otp_code:code,passcode:code,otp:code,code:code,
        time:"10 minutes"}})
  });
  if(!res.ok){
    var detail="";try{detail=(await res.text()).slice(0,200)}catch(ignore){}
    if(/invalid grant|reconnect|oauth/i.test(detail))
      throw new Error("Email code service is disconnected right now. Please continue with Google, or try again later.");
    throw new Error("OTP email could not be sent. Please try again in a few minutes, or continue with Google.");
  }
  return true;
}
async function sendPendingEmailOtp(p){
  if(!emailOtpConfigured())throw new Error("Email code service is not connected yet.");
  var code=String(Math.floor(1000+Math.random()*9000));
  p.otpHash=await otpHash("pending:"+p.email,code);
  p.otpExp=Date.now()+10*60*1000;p.otpAttempts=0;p.verified=false;
  savePendingSignup(p);
  await sendOtpEmail(p.email,p.name,code);
  p.lastSent=Date.now();savePendingSignup(p);
  return true;
}
function cancelPendingSignup(mode){
  clearPendingSignup();clearPendingProfilePhoto();
  state.authStep="";state.authStepEmail="";state.authOtpSent=false;
  state.authMode=mode==="login"?"login":"create";state.authView="welcome";
  replaceHash(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
async function sendEmailOtp(fbUser){
  if(!emailOtpConfigured()||!fbUser||authEmailVerified(fbUser))return false;
  await withTimeout(ensureFirebase(),"sdk");
  var code=String(Math.floor(1000+Math.random()*9000));
  var hash=await otpHash(fbUser.uid,code);
  await withTimeout(fbDb.collection("profiles").doc(fbUser.uid).set({
    emailOtpHash:hash,emailOtpExp:Date.now()+10*60*1000,emailOtpAttempts:0
  },{merge:true}),"firestore");
  /* Ahmed ne EmailJS ka ready-made "One Time Password" template
     chuna tha — us mein code ka variable {{passcode}} hai, expiry
     {{time}} aur email {{email}} (EmailJS docs). Hamara apna
     template {{otp_code}}/{{to_name}}/{{to_email}} use karta hai.
     Code saare aam naamon mein bhejte hain taake template jo bhi
     ho, email mein code khaali na jaye (2026-12-20 OTP na aane
     ki shikayat par). */
  await sendOtpEmail(fbUser.email,fbUser.displayName||"Trust Sell user",code);
  try{localStorage.setItem("ts-email-otp-sent-"+fbUser.uid,String(Date.now()));localStorage.setItem("ts-email-verify-sent-"+fbUser.uid,String(Date.now()))}catch(e){}
  return true;
}
async function verifyEmailOtp(btn){
  var inp=document.querySelector(".email-otp-input");
  var code=inp?inp.value.trim():"";
  if(!/^\d{4}$/.test(code)){toast("Enter the 4 digit code from your email");if(inp)inp.focus();return}
  if(btn){btn.disabled=true;btn.textContent="Checking…"}
  try{
    var pending=pendingSignup();
    if(pending&&!state.user){
      if(!pending.otpHash||!pending.otpExp||Date.now()>Number(pending.otpExp)){
        toast("Code expired — tap Resend code for a new one");return;
      }
      if(Number(pending.otpAttempts||0)>=5){
        toast("Too many wrong tries — tap Resend code for a new one");return;
      }
      var pendingHash=await otpHash("pending:"+pending.email,code);
      if(pendingHash!==pending.otpHash){
        pending.otpAttempts=Number(pending.otpAttempts||0)+1;savePendingSignup(pending);
        toast("Wrong code — check your email and try again");return;
      }
      pending.verified=true;pending.otpHash="";pending.otpExp=0;pending.otpAttempts=0;
      savePendingSignup(pending);
      state.authStep="password";state.authStepEmail=pending.email;
      toast("Email verified — now set your password");
      renderLogin();showScreen("ovLogin");setActiveNav("profile");return;
    }
    await withTimeout(ensureFirebase(),"sdk");
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again.");
    var ref=fbDb.collection("profiles").doc(fbUser.uid);
    var doc=await withTimeout(ref.get(),"firestore");
    var d=doc.exists?doc.data():{};
    if(d.emailOtpVerified===true){/* pehle se verified */}
    else{
      if(!d.emailOtpHash||!d.emailOtpExp||Date.now()>Number(d.emailOtpExp)){
        toast("Code expired — tap Resend code for a new one");return;
      }
      if(Number(d.emailOtpAttempts||0)>=5){
        toast("Too many wrong tries — tap Resend code for a new one");return;
      }
      var hash=await otpHash(fbUser.uid,code);
      if(hash!==d.emailOtpHash){
        try{await ref.set({emailOtpAttempts:Number(d.emailOtpAttempts||0)+1},{merge:true})}catch(ignore){}
        toast("Wrong code — check your email and try again");return;
      }
      await withTimeout(ref.set({emailOtpVerified:true,emailOtpHash:"",emailOtpExp:0,emailOtpAttempts:0},{merge:true}),"firestore");
    }
    if(state.user){state.user.emailOtpVerified=true;cacheUserProfile(state.user)}
    if(state.authStep==="otp"||needsPasswordSet()){
      state.authStep="password";state.authStepEmail=(state.user&&state.user.email)||state.authStepEmail||"";
      toast("Email verified — now set your password");
      renderLogin();showScreen("ovLogin");setActiveNav("profile");return;
    }
    toast("Email verified — now you can post ads");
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
  if(btn){btn.disabled=true;btn.textContent="Sending…"}
  try{
    var pending=pendingSignup();
    if(pending&&!state.user){
      if(Date.now()-Number(pending.lastSent||0)<60000){
        toast("Code already sent — please check your inbox and spam folder");return;
      }
      await sendPendingEmailOtp(pending);
      state.authOtpSent=true;
      toast("4 digit code sent — enter it to verify your email");
      return;
    }
    await withTimeout(ensureFirebase(),"sdk");
    var fbUser=fbAuth&&fbAuth.currentUser;
    if(!fbUser)throw new Error("Please log in again, then resend the link.");
    if(authEmailVerified(fbUser)){
      withAuthState(state.user,fbUser);cacheUserProfile(state.user);
      toast("Email verified — your account is protected");
      renderSellEmailNotice();if(currentRoute().name==="profile")renderProfile();
      return;
    }
    var last=0;
    try{last=Number(localStorage.getItem((emailOtpConfigured()?"ts-email-otp-sent-":"ts-email-verify-sent-")+fbUser.uid))||0}catch(e){}
    if(Date.now()-last<60000){
      toast(emailOtpConfigured()?"Code already sent — please check your inbox and spam folder":"Link already sent — please check your inbox and spam folder");
      return;
    }
    if(emailOtpConfigured()){
      await sendEmailOtp(fbUser);
      toast("4 digit code sent — enter it to verify and post ads");
    }else{
      await sendVerificationEmail(fbUser);
      toast("Verification link sent — verify to post ads");
    }
  }catch(err){
    toast(emailOtpConfigured()
      ?"Code could not be sent. "+String((err&&err.message)||"Please try again.")
      :"The link could not be sent right now. Try again from Profile.");
  }finally{
    if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent=emailOtpConfigured()?"Resend code":"Resend link"}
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

/* ===== Account page layout + signup steps (Ahmed 2026-12-20) =====
   PC par chaura do-hissa layout (left Trust Sell panel, right form
   do column), mobile par ek column compact. Signup ka flow:
   Step 1 email -> Step 2 email ke neeche 4-digit OTP box + resend
   -> Step 3 new password + confirm password. Account pehle ek
   mazboot aarzi password se banta hai (user ko maloom nahi), OTP
   sabit hone ke baad user apna password khud rakhta hai. */
function authSideHTML(){
  return '<aside class="auth-side" aria-hidden="true">'
   +'<div class="auth-side-brand"><span class="auth-side-mark"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z"/><path d="m9 12 2 2 4-4" stroke="#fbbf24"/></svg></span><b>Trust Sell</b></div>'
   +'<h3>Buy and sell<br>with <span>trust</span></h3>'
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
  /* Adhoora purana account: profile nahi khulega, banda guest ki tarah
     browse kar sakta hai aur Profile dabate hi yehi step wapas aayega. */
  state.authStep="";goHome();
}
function renderOtpStep(){
  var pending=pendingSignup();
  var email=(pending&&!state.user?pending.email:"")||state.authStepEmail||(state.user&&state.user.email)||"";
  state.authStep="otp";state.authStepEmail=email;
  $("loginTitle").textContent="Verify your email";setLoginHeadVisible(true);
  $("loginBody").innerHTML=authLayoutHTML('<div class="auth-step-wrap">'
   +authStepsHTML(2)
   +'<p class="auth-intro">'+(state.authOtpSent
      ?'We emailed a <b>4-digit code</b> to the email below. Enter it here.'
      :'Tap <b>Resend code</b> and we will email a <b>4-digit code</b> to the email below.')
   +' <b>Your account and profile are not created yet</b> — they are created only after this code and your password.</p>'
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
  $("loginTitle").textContent="Set your password";setLoginHeadVisible(true);
  $("loginBody").innerHTML=authLayoutHTML('<div class="auth-step-wrap">'
   +authStepsHTML(3)
   +'<p class="auth-intro">Email verified ✓ Set your password for <b>'+esc(email)+'</b>.'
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
      if(!pending.verified)throw new Error("Verify your 4-digit email code first.");
      /* Account aur profile SIRF ab bante hain — OTP + password ke baad. */
      var cred=await withTimeout(fbAuth.createUserWithEmailAndPassword(pending.email,pw),"auth");
      var profile={uid:cred.user.uid,email:pending.email,type:pending.type||"personal",
        name:pending.name,city:pending.city||state.city,mobile:pending.mobile||"",
        addr:pending.addr||"",timing:pending.timing||"",pin:realPin(pending.pin,pending.city),
        photoURL:pending.photoURL||"",photoError:"",ratingSum:0,ratingCount:0,
        profileSaved:false,profileMissing:false,profileError:"",
        emailVerified:false,emailOtpVerified:true,authProvider:"password"};
      try{await withTimeout(cred.user.updateProfile({displayName:profile.name}),"auth")}catch(ignore){}
      try{
        await saveProfileToFirebase(profile);
        await withTimeout(fbDb.collection("profiles").doc(cred.user.uid).set(
          {emailOtpVerified:true},{merge:true}),"firestore");
      }catch(saveErr){
        profile.profileSaved=false;profile.profileMissing=true;
        profile.profileError=fbErrorMessage(saveErr,"firestore");setFbStatus(profile.profileError,"err");
      }
      clearPendingSignup();clearPendingProfilePhoto();setNeedsPassword(cred.user.uid,false);
      state.authStep="";state.authStepEmail="";state.authOtpSent=false;
      state.authBusy=false;
      applyUser(profile);
      if(profile.profileError){
        toast("Account created — complete your profile");
        renderCompleteProfile();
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

/* ===== Saaf welcome login page (Ahmed 2026-12-21) =====
   Pehle sirf logo + bare button: Google, Facebook, Email, Phone,
   neeche Continue as Guest. Form tab aata hai jab banda Email/Phone
   chune. OLX ki copy nahi — apna violet/gold theme, live proof wali
   pehchan sath. Facebook ka Meta app ID abhi nahi hai, is liye button
   dabane par saaf message aata hai, jhoota login nahi hota. */
function facebookBtnHTML(){
  return '<button type="button" class="btn auth-choice-btn fb-btn" aria-disabled="true" title="Facebook login is coming soon" onclick="facebookLoginSoon()">'
   +'<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877f2"/><path fill="#fff" d="M15.6 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H10v3h2.8v7h2.8z"/></svg>'
   +'Continue with Facebook <small class="fb-soon">Coming soon</small></button>';
}
function facebookLoginSoon(){
  var msg="Facebook login is coming soon — please continue with Google or Email for now.";
  showFormError("authError",msg);toast(msg);
}
function openAuthChoice(kind){
  state.authView="email";
  /* Aam "Create an account" hamesha Personal se shuru ho — pichli
     dafa Shop chuna tha to personal seller shop form par na jaye.
     Shop sirf "Shop account / Open your shop" se aata hai. */
  if(kind==="login"){state.shopSignupContext=false;state.loginType="personal"}
  if(kind==="create"&&state.authMode!=="create")state.loginType=state.shopSignupContext?"shop":"personal";
  if(kind==="phone"){state.authMode="login";state.loginIdType="phone"}
  else if(kind==="create"){state.authMode="create";state.loginIdType="email"}
  else if(kind==="login"){state.authMode="login";state.loginIdType="email"}
  else{state.loginIdType="email"}
  replaceHash(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
function backToAuthChoices(){
  state.authView="welcome";
  replaceHash(state.authMode==="login"?"#/login":"#/signup/"+state.loginType);
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
function continueAsGuest(){
  var pa=state.pendingAction;state.pendingAction=null;
  if(pa&&(pa.type==="ad"||pa.type==="chat"||pa.type==="offer"||pa.type==="proof"||pa.type==="follow"||pa.type==="rate-shop")&&pa.adId){navigate("#/ad/"+encodeURIComponent(pa.adId));}
  else if(pa&&pa.type==="follow"&&pa.uid){navigate("#/seller/"+encodeURIComponent(pa.uid));}
  else if(pa&&pa.type==="rate-shop"&&pa.sellerUid){navigate("#/seller/"+encodeURIComponent(pa.sellerUid));}
  else goHome();
  toast("Browsing as guest — log in anytime to sell or chat");
}
function renderAuthWelcome(){
  var creating=state.authMode==="create";
  $("loginTitle").textContent=creating?(state.loginType==="shop"?"Create your shop account":"Create your account"):"Welcome to Trust Sell";
  document.title=creating?"Sign up — Trust Sell":"Log in — Trust Sell";
  setLoginHeadVisible(true);
  $("loginBody").innerHTML=authLayoutHTML(
   '<div class="auth-welcome">'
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
   +'<button type="button" class="btn auth-choice-btn" onclick="openAuthChoice(\'phone\')">'
   +'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>'
   +'Continue with Phone</button>'
   +'<div class="form-error" id="authError" role="alert"></div>'
   +(creating
     ?'<p class="auth-welcome-alt">Already have an account? <button type="button" class="auth-link" onclick="openAuthChoice(\'login\')">Log in</button></p>'
     :'<p class="auth-welcome-alt">New to Trust Sell? <button type="button" class="auth-link" onclick="openAuthChoice(\'create\')">Create an account</button></p>')
   +'<button type="button" class="auth-guest" onclick="continueAsGuest()">Continue as Guest (browse only)</button>'
   +'<p class="auth-terms">By continuing, you agree to our <a href="#" onclick="showPage(\'terms\');return false">Terms of Use</a> and <a href="#" onclick="showPage(\'privacy\');return false">Privacy Policy</a>.</p>'
   +'</div>');
}
function setLoginIdType(t){
  state.loginIdType=t==="phone"?"phone":"email";
  renderLogin();showScreen("ovLogin");setActiveNav("profile");
}
/* Phone number + password login: SMS OTP mehnga hai, is liye asal
   SMS nahi. Account mein jo number saved hai usi se email dhoondh
   kar password se login hota hai. Number na mile ya ek se zyada
   account par ho to saaf message, jhooti cheez nahi. */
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
  var variants=phoneVariants(raw);
  if(!variants.length)throw new Error("Enter a valid mobile number, like 03XX-XXXXXXX.");
  var emails={};
  for(var i=0;i<variants.length;i++){
    var snap=await withTimeout(
      fbDb.collection("profiles").where("mobile","==",variants[i]).limit(5).get(),"firestore");
    snap.forEach(function(doc){var d=doc.data();if(d&&d.email)emails[String(d.email).toLowerCase()]=true});
  }
  var list=Object.keys(emails);
  if(!list.length)throw new Error("No account found with this phone number. Log in with email first and add your number in Edit Profile, then phone login will work.");
  if(list.length>1)throw new Error("This phone number is saved on more than one account. Please log in with your email instead.");
  return list[0];
}

function renderLogin(){
  var gate=authGateStep();
  if(gate==="otp"){renderOtpStep();return}
  if(gate==="password"){renderSetPasswordStep();return}
  if(!state.user&&state.authView!=="email"){renderAuthWelcome();return}
  var creating=state.authMode==="create";
  var byPhone=!creating&&state.loginIdType==="phone";
  $("loginTitle").textContent=creating?(state.loginType==="shop"?"Create your shop account":"Create your account"):"Log in";setLoginHeadVisible(true);
  document.title=creating?"Sign up — Trust Sell":"Log in — Trust Sell";
  $("loginBody").innerHTML=authLayoutHTML(
   '<div class="auth-switch" role="tablist">'
   +'<button type="button" class="'+(creating?"active":"")+'" onclick="setAuthMode(\'create\')">Create account</button>'
   +'<button type="button" class="'+(!creating?"active":"")+'" onclick="setAuthMode(\'login\')">Login</button></div>'
   +googleBtnHTML("user",true)
   +facebookBtnHTML()
   +'<div class="auth-divider">'+(creating?"or with email":"or log in below")+'</div>'
   +(!creating?'<div class="auth-id-toggle" role="tablist">'
     +'<button type="button" class="'+(!byPhone?"active":"")+'" onclick="setLoginIdType(\'email\')">Email</button>'
     +'<button type="button" class="'+(byPhone?"active":"")+'" onclick="setLoginIdType(\'phone\')">Phone number</button></div>':"")
   +(creating?authStepsHTML(1):"")
   +'<p class="auth-intro">'
   +(creating?"Verify your email with a 4-digit code, then set your password. <b>Account is created only after verification.</b>"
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
   +(!creating?'<button class="btn auth-sub-btn" type="button" onclick="forgotPassword(this)">Forgot password?</button>':"")
   +'<p class="auth-terms">By continuing, you agree to our <a href="#" onclick="showPage(\'terms\');return false">Terms of Use</a> and <a href="#" onclick="showPage(\'privacy\');return false">Privacy Policy</a>.</p>'
   +'<button type="button" class="auth-guest" onclick="backToAuthChoices()">← All login options</button>'
   +'</form>');
}
var shopPinBusy=false;
async function updateOwnAdsPin(pin){
  if(!state.user||!fbDb||!pin)return 0;
  var uid=state.user.uid;
  [REAL_ADS,FEATURED_ADS,ADS].forEach(function(list){
    (list||[]).forEach(function(a){if(a.sellerUid===uid){
      a.lat=pin.lat;a.lng=pin.lng;a.locApprox=false;a.pinSet=true}})});
  var snap=await fbDb.collection("ads").where("sellerUid","==",uid).get();
  if(!snap.size)return 0;
  var batch=fbDb.batch(),n=0;
  snap.forEach(function(doc){batch.update(doc.ref,{lat:pin.lat,lng:pin.lng,
    pinSet:true,locApprox:false,
    updatedAt:firebase.firestore.FieldValue.serverTimestamp()});n++});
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
    /* Profile/Sell se pin kiya hai aur login hai to foran profiles+shops
       mein save karo. Signup form mein account bante hi save hoga. */
    if(state.user&&state.user.uid&&state.user.type==="shop"&&!state.user.profileMissing){
      try{await ensureFirebase();await saveProfileToFirebase(state.user);saved=true;
        /* Purani apni ads par bhi naya shop pin lagao, taake wo centre/
           approx na rahein. Rules mana kare to bhi read-time shop-pin
           join display theek rakhta hai — pin save fail nahi hota. */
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
      var note=$(id);if(note)note.innerHTML='Exact shop pin saved'+(pin.accuracy?' (accurate to about '+pin.accuracy+' m)':'')
        +'. <a target="_blank" rel="noopener" href="'+mapsLink(pin.lat,pin.lng)+'">Check on Google Maps</a>';});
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
      +'<button type="button" class="btn ghost-violet" style="width:100%;padding:14px" onclick="pinShopLocation(this)">'
      +(pin?"\u2713 Live location pinned \u2014 tap to update":"\uD83D\uDCCD Pin my live location for this ad")+'</button>'
      +'<small id="sellPinNote" style="display:block;color:var(--muted);margin-top:7px;text-align:center;line-height:1.55">'
      +(pin?'Exact pin will show on this ad. <a target="_blank" rel="noopener" href="'+mapsLink(pin.lat,pin.lng)+'">Check on Google Maps</a>'
           :"Without a pin, only your area/city shows on the ad \u2014 never a fake exact pin.")+'</small>';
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
/* Picture browser mein compress karke Firestore document mein data URL save hoti hai.
   Is liye koi paid file-hosting/Blaze/card nahi chahiye — free Firestore hi kaafi hai. */
var MAX_PHOTO_DATAURL=95*1024;   /* halki picture = ads list tez load hoti hai, scroll par rukti nahi */
/* Video quality: pehle 426px + 200kbps tha, is liye video proof bekaar
   dhundli aati thi. Firestore document 1MB ka hai aur base64 video ko
   ~33% bara kar deta hai, is liye asal video ~720KB tak ja sakti hai.
   Chat proof sirf do bande load karte hain, is liye usay poora budget
   (854px, 500kbps) milta hai. Ad video home par har visitor ke phone par
   load hoti hai aur ad document mein picture bhi hoti hai, is liye us ka
   budget thora kam (720px, 320kbps) hai — phir bhi pehle se 1.6 guna
   bitrate aur dugni resolution. 10 second par bhi dono hadd ke andar
   rehte hain, is liye dobara compress ka wait aam tor par nahi padta. */
var MAX_VIDEO_BYTES=470*1024;        /* ad video: picture ke saath 1MB doc ke andar */
var MAX_PROOF_VIDEO_BYTES=720*1024;  /* chat proof: base64 ~960KB chars, 1MB doc ke andar */
var AD_VIDEO_MAX_DIM=720,PROOF_VIDEO_MAX_DIM=854;
/* Video ki hadd: zyada se zyada 12 second, kam se kam koi majboori nahi —
   banda 2, 3, 5, 10 second par khud rok kar bhej sakta hai. Bitrate is
   hisab se rakha hai ke 12 second ki poori video bhi size ki hadd ke
   andar rahe (proof 420+24kbps x 12s = ~666KB < 720KB; ad 272+24 x 12s
   = ~444KB < 470KB), taake compress ka wait aur fail dono na hon.
   Pehle 500kbps par 10 second ki video hadd se barh jati thi aur
   compress fail honay par video jaati hi nahi thi (Pixel wala masla). */
var MAX_VIDEO_SECONDS=12;
var AD_VIDEO_BPS=272000,PROOF_VIDEO_BPS=420000,VIDEO_AUDIO_BPS=24000;
var MAX_AD_DOC_CHARS=950*1024;
function loadImageBitmap(file){
  if(window.createImageBitmap){
    try{return createImageBitmap(file,{imageOrientation:"from-image"}).catch(function(){return createImageBitmap(file)})}
    catch(e){/* purana browser — neeche Image wala tareeqa */}
  }
  return new Promise(function(resolve,reject){
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){URL.revokeObjectURL(url);resolve(img)};
    img.onerror=function(){URL.revokeObjectURL(url);
      var e=new Error("Picture could not be read");e.code="trustsell/photo-read";reject(e)};
    img.src=url;
  });
}
async function compressImageToDataURL(file,maxChars){
  var bmp;
  try{bmp=await loadImageBitmap(file)}
  catch(err){if(err&&err.code)throw err;
    var e=new Error("Picture could not be read");e.code="trustsell/photo-read";throw e}
  var iw=bmp.width||bmp.naturalWidth,ih=bmp.height||bmp.naturalHeight;
  if(!iw||!ih){var e2=new Error("Picture could not be read");e2.code="trustsell/photo-read";throw e2}
  /* Pehli koshish: max 800px, JPEG quality 0.65. Agar phir bhi bari ho to
     quality/size thora thora kam karke 200KB se neeche lao. */
  /* POORI picture, crop bilkul nahi (Ahmed 2026-12-18 22:28): pehle
     4:3 centre-crop se portrait LED ki picture mein sirf deewar reh gayi
     thi. Ab asal shakl barkarar — portrait lambi, landscape chauri —
     sirf size/quality kam hota hai, hissa koi nahi kat-ta. */
  var attempts=[[1080,0.72],[960,0.68],[880,0.64],[800,0.6],[720,0.54],[640,0.48],[560,0.42],[480,0.36],[420,0.3]];
  var best="";
  for(var i=0;i<attempts.length;i++){
    var maxDim=attempts[i][0],quality=attempts[i][1];
    var scale=Math.min(1,maxDim/Math.max(iw,ih));
    var canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(iw*scale));canvas.height=Math.max(1,Math.round(ih*scale));
    var ctx=canvas.getContext("2d");
    ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
    ctx.drawImage(bmp,0,0,canvas.width,canvas.height);
    var dataURL=canvas.toDataURL("image/jpeg",quality);
    best=dataURL;
    if(dataURL.length<=(maxChars||MAX_PHOTO_DATAURL))break;
  }
  if(bmp.close)bmp.close();
  if(!best||best.length>700*1024){
    var e3=new Error("Picture is too large");e3.code="trustsell/photo-read";throw e3}
  return best;
}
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
  else if(action.type==="admin")navigate("#/admin");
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
  var byPhone=state.authMode!=="create"&&state.loginIdType==="phone";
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
   '<p class="auth-intro">Your account is created and you are <b>logged in</b> \u2014 do not create the account again. Choose your account type and save your details here:</p>'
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
function openProfile(){navigate("#/profile")}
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
    +'<div class="pf-empty"><b>No favourites yet</b><span>Tap the heart on any ad to save it here — price-drop alert turns on automatically.</span></div>';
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
    ?'<div class="pf-empty"><b>Loading your ads…</b> <span>One second — your ads are on the way.</span></div>'
    :'<div class="pf-empty"><b>No ads yet</b><span>Your first ad posts with a live photo.</span>'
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
        +'<button class="btn ghost-violet" onclick="askAdEdit('+jsArg(a.id)+')">Edit ad</button>'
        +'<button class="btn ghost-violet" onclick="askPriceEdit('+jsArg(a.id)+')">Change price</button>'
        +'<button class="btn ghost-violet" onclick="askDealEdit('+jsArg(a.id)+')">Deal options</button>'
        +'<button class="btn ghost-violet" onclick="toggleSold('+jsArg(a.id)+',this)">'+(a.sold?"Mark Available":"Mark Sold")+'</button>'
        +(!a.sold?'<button class="btn primary" onclick="askPromoteAd('+jsArg(a.id)+')">'
          +(isPromoActive(a)?'Extend promotion':'Promote — free test')+'</button>':"")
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
      +'<div><small>Started</small><b>'+esc(subDate(info.start))+'</b></div>'
      +'<div><small>'+(info.active?"Ends":"Ended")+'</small><b>'+esc(subDate(info.end))+'</b></div>'
      +'<div><small>Days left</small><b>'+(info.active?info.daysLeft:"0")+'</b></div>'
      +'</div>'
      +(info.active
        ?'<p>Your shop benefits stay on until '+esc(subDate(info.end))+'. We will remind you before it ends.</p>'
        :'<p>Your subscription has ended. Renew below to turn your shop benefits back on.</p>')
      +(info.freeAvailable
        ?'<p><b>Your free first month is still available.</b> Start it now and 30 free days will be added.</p>'
         +'<button type="button" class="btn primary sub-wide" id="subFreeBtn" onclick="startFreeMonth(this)">Start my free month</button>'
        :"")
      +'</div>';
  }else{
    statusCard='<div class="sub-status">'
      +'<span class="sub-status-tag free">FIRST MONTH FREE</span>'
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
   +'<li><b>Verified tick</b> for subscribing shops, activated by Trust Sell after checking</li>'
   +'<li><b>Shop page</b> with location, timing and all your ads in one place</li>'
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
   +'<button type="button" class="sub-pay" onclick="subscriptionPaySoon(\'Easypaisa\')"><b>Easypaisa</b><small>Mobile account</small></button>'
   +'<button type="button" class="sub-pay" onclick="subscriptionPaySoon(\'JazzCash\')"><b>JazzCash</b><small>Mobile account</small></button>'
   +'<button type="button" class="sub-pay" onclick="subscriptionPaySoon(\'Card\')"><b>Debit / Credit Card</b><small>Bank card</small></button>'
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
   +'<div><b>'+snap.adsCount+'</b><small>My ads</small></div>'
   +'<div><b>'+soldCount+'</b><small>Sold</small></div>'
   +'<div><b>'+snap.chatsCount+'</b><small>Chats</small></div>'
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
     +'<div class="pf-pin-line"><span>'+pfIcon("pin")+' Shop location</span><b>'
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
     +pfRow("admin","Admin Panel","Accounts, ads, chats and reports","navigate('#/admin')","")+'</div>':"")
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

/* ================= sell / picture compress karke Firestore mein ================= */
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
    pub.textContent=block?"Ad posting is "+block.status:(!canPostAds()?"Verify email to publish":"Publish ad")}
  renderSellPinBox();renderSellEmailNotice();renderSellSpecs();
  showScreen("ovSell");setActiveNav("sell");
}
var MAX_AD_PHOTOS=10;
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
      return '<div class="sell-photo"><img src="'+x.url+'" alt="Picture '+(i+1)+'">'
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
function previewFile(input,kind,source){
  var files=input.files?Array.prototype.slice.call(input.files):[];
  if(!files.length)return;
  if(kind==="video"){
    var vf=files[0];
    if(vf.type&&vf.type.indexOf("video/")!==0){toast("Please select a video only");input.value="";return}
    handleVideoSelection(vf,source);input.value="";return;
  }
  if(kind!=="photo")return;
  state.photoFiles=state.photoFiles||[];
  var room=MAX_AD_PHOTOS-state.photoFiles.length;
  if(room<=0){toast("Maximum 10 pictures — remove one to add another");input.value="";return}
  var added=0,skipped=0;
  files.slice(0,room).forEach(function(f){
    if(f.type&&f.type.indexOf("image/")!==0){skipped++;return}
    if(f.size>10*1024*1024){skipped++;return}
    state.photoFiles.push({file:f,url:URL.createObjectURL(f),source:(source==="live"?"live":"upload")});
    added++;
  });
  if(files.length>room)skipped+=files.length-room;
  renderSellPhotos();
  if(added)toast(added+(added===1?" picture":" pictures")+" added — "+state.photoFiles.length+"/10");
  if(skipped)toast(skipped+" picture(s) skipped — maximum 10, each under 10 MB");
  input.value="";
}

/* ================= live video: record + browser compress =================
   Phone ki asal video kai MB hoti hai, free Firestore document sirf 1MB ka hota hai.
   Is liye video yahin browser mein 720px/320kbps (ad) ya 854px/500kbps
   (chat proof) par record/compress karke data URL ke tor par save hoti
   hai — koi paid setup/card nahi chahiye, aur quality pehle wale
   426px/200kbps se kahin saaf hai. */
var recStream=null,recRecorder=null,recChunks=[],recTimerInt=null,recStartAt=0,recRaf=null,recDiscard=false;
/* Format ki tartib: MP4 PEHLE, WebM sirf fallback.
   iPhone Safari WebM video chala hi nahi sakta, is liye Android se
   record hui WebM video proof iPhone wale buyer ko kaala box dikhti
   thi. Naya Chrome aur Safari dono MP4 record kar sakte hain, aur
   MP4 har phone par chalta hai. Purana browser jis mein MP4 record
   nahi hota, wahan WebM fallback hai (us ki video iPhone par nahi
   chalegi, lekin recording rukegi nahi). Quality/timer settings
   wahi hain, sirf format ki tartib badli hai. */

/* ===== media playback fallback =====
   Purani WebM video/voice iPhone Safari par nahi chalti. Khaali
   kaala box dikhane ke bajaye saaf message aaye. Nayi recording
   MP4 hai jo sab jagah chalti hai; ye sirf purani media ke liye hai. */
function mediaMimeOf(src){
  var m=/^data:([^;,]+)/.exec(src||"");return m?m[1].toLowerCase():"";
}
function mediaPlayable(src){
  var mime=mediaMimeOf(src);
  if(!mime)return true;
  /* Sirf WebM/OGG par shak karo: yehi iPhone par nahi chalte.
     MP4 hamesha video tag mein jaye, browser khud sambhal lega. */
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
/* Kuch phones par isTypeSupported "haan" kehta hai lekin recorder
   start karte hi error de deta hai — pehle ye khamoshi se fail hota
   tha, banda ko pata hi nahi chalta tha voice/video kyun nahi gayi.
   Ab har format ek ek karke asal mein start karke dekho, jo chal
   jaye wahi istemal karo, aakhir mein browser ka apna default. */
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
/* Direct live video: mobile par capture wala input phone ka camera seedha
   kholta hai (gallery nahi aati, phone mein pehle se video hona lazmi nahi).
   Computer par capture kaam nahi karta, wahan yahin page ke andar camera
   recorder khulta hai — dono surat mein video live record hoti hai, is liye
   LIVE VIDEO tag milta hai. Gallery wali video ko sirf Video tag milta hai. */
function isMobileCamera(){
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    ||(window.matchMedia&&window.matchMedia("(pointer:coarse)").matches);
}
function liveVideoTap(ev){
  if(isMobileCamera())return; /* label khud capture input khol dega */
  if(ev)ev.preventDefault();
  openVideoRecorder();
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
   +'<video src="'+state.videoURL+'" controls playsinline onerror="mediaPlayError(this)"></video>'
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
/* Bari video ko canvas par resize karke budget ke hisab se bitrate par
   dobara record karte hain. Chhoti video ko zyada bitrate milta hai
   (5 second wali ~676kbps ad / ~1000kbps proof), 10 second wali ko
   budget mein fit honay jitna. Ye realtime hota hai, is liye 5–10
   second lagte hain — sirf tab chalta hai jab asal video budget se
   bari ho. opts: {maxBytes,maxDim,maxBps} — na do to ad wali setting. */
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
    /* Metadata hi na aaye to hamesha atke rehne ke bajaye saaf fail —
       caller halki setting se dobara koshish karega. */
    setTimeout(function(){if(!settled&&!v.videoWidth)fail("video could not be read")},6000);
    v.onloadedmetadata=function(){
      var rawDur=duration||(isFinite(v.duration)?v.duration:0);
      if(!rawDur){fail("video could not be read");return}
      /* Hadd se lambi video reject nahi — pehle 12 second le kar baaki
         kaat dete hain, taake banda ki video har haal mein jaye. */
      var dur=Math.min(rawDur,MAX_VIDEO_SECONDS);
      var scale=Math.min(1,maxDim/Math.max(v.videoWidth||maxDim,v.videoHeight||240));
      var canvas=document.createElement("canvas");
      canvas.width=evenDim((v.videoWidth||maxDim)*scale);
      canvas.height=evenDim((v.videoHeight||240)*scale);
      var ctx=canvas.getContext("2d");
      var stream=canvas.captureStream(24);
      /* Awaz bhi rakho, lekin speaker par na bajay — WebAudio se seedha stream mein */
      try{
        var AC=window.AudioContext||window.webkitAudioContext;
        if(AC){var ac=new AC(),srcNode=ac.createMediaElementSource(v),dest=ac.createMediaStreamDestination();
          srcNode.connect(dest);
          dest.stream.getAudioTracks().forEach(function(t){stream.addTrack(t)});
          if(ac.resume)ac.resume();
        }else v.muted=true;
      }catch(e){v.muted=true}
      /* Budget ka 92% target rakho taake encoder ke thore overshoot ke
         bawajood file hadd ke andar rahe aur dobara koshish na karni pade. */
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
        /* 24fps se zyada draw karna encoder ki taqat khata hai aur
           quality girti hai, is liye draw ko ~25fps par rakho. */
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
/* Compress ek koshish mein fail ho jaye ya file phir bhi bari rahe to
   halki setting (kam bitrate, chhota size) se dobara — video har haal
   mein jani chahiye, khamoshi se fail nahi. */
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
    /* Hadd se lambi video reject nahi hoti — pehle 12 second le liye
       jate hain (compress ke waqt kaat kar), baaki hissa chhoot jata
       hai. Chhoti video (2-3 second) bhi bilkul chalegi. */
    var tooLong=duration>MAX_VIDEO_SECONDS+0.5;
    /* Chhoti video bhi agar WebM/OGG hai aur ye browser MP4 record
       kar sakta hai to convert karo, warna iPhone wale buyer ko ad
       ki video nahi chalegi. Convert fail ho jaye to asal video hi
       lag jati hai (catch mein), ad rukta nahi. */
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
  if(panel)panel.classList.remove("hidden");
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
  var startBtn=$("recStartBtn"),stopBtn=$("recStopBtn");
  if(startBtn)startBtn.classList.remove("hidden");
  if(stopBtn)stopBtn.classList.add("hidden");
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
  var panel=$("recPanel");if(panel){panel.classList.add("hidden");panel.classList.remove("recording")}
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
    /* Email mein link khol chuka ho to taza halat check karo. */
    try{await ensureFirebase();var _fb=fbAuth&&fbAuth.currentUser;
      if(_fb){await withTimeout(_fb.reload(),"auth");withAuthState(state.user,fbAuth.currentUser);cacheUserProfile(state.user)}}catch(ignore){}
    if(!canPostAds()){
      renderSellEmailNotice();
      showFormError("sellError",emailOtpConfigured()?"Please verify your email first — a 4 digit code was sent to your email. Enter the code above, then your ad will be posted.":"Please verify your email first — a verification link was sent to your email. After verifying, your ad will be posted.");
      toast("Verify your email first to post an ad");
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
    /* Picture compress karke data URL Firestore ad document mein save hoti hai,
       is liye sab buyers ko dikhti hai aur koi paid setup/card nahi chahiye. */
    var photoList=(state.photoFiles&&state.photoFiles.length)?state.photoFiles.slice(0,MAX_AD_PHOTOS)
      :(state.photoFile?[{file:state.photoFile,source:state.photoSource||"upload"}]:[]);
    /* Firestore doc 1MB: pictures ka kul budget mehdood rakho.
       1 pic 95KB, 4 tak 75KB, 7 tak 55KB, 10 tak 42KB har picture —
       10 pictures + thumb + seller photo bhi limit ke andar. */
    var perPicCap=photoList.length<=1?95*1024:photoList.length<=4?75*1024:photoList.length<=7?55*1024:42*1024;
    var photoURLs=[];
    for(var pi=0;pi<photoList.length;pi++){
      btn.textContent="Compressing picture "+(pi+1)+"/"+photoList.length+"\u2026";
      photoURLs.push(await withTimeout(compressImageToDataURL(photoList[pi].file,perPicCap),"photo"));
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
        else videoSkipped=true; /* picture + seller picture ke saath Firestore 1MB limit cross ho jati */
      }
    }
    btn.textContent="Publishing ad…";
    var cat=normalizeCat($("sCat").value,$("sTitle").value,$("sDesc").value,[]),city=state.user.city||state.city,center=CITIES[city]||CITIES.Karachi;
    /* Exact pin sirf asal GPS/shop pin se. Na ho to centre sirf sorting
       ke liye + locApprox flag; UI/copy/share exact pin claim nahi karega.
       Shop bina pin ke ad laga sakti hai lekin area-only dikhega aur
       pin button Sell/Profile par saaf maujood hai. */
    var exactPin=(state.located&&hasCoords(state.lat,state.lng)&&!isCentreCoords(state.lat,state.lng,city))
      ?{lat:state.lat,lng:state.lng}
      :(realPin(state.shopPin,city)||realPin(state.user.pin,city));
    var lat=exactPin?exactPin.lat:center[0];
    var lng=exactPin?exactPin.lng:center[1];
    var locApprox=!exactPin;
    var tags=($("sTags").value.match(/#?[A-Za-z0-9]+/g)||[]).map(function(t){return t.replace(/^#/,"")}).slice(0,8);
    if(!tags.length)tags=[catById(cat).name.replace(/[^A-Za-z0-9]/g,""),city];
    var newAdNo=makeAdNo();
    var adDoc={
      adNo:newAdNo,
      cat:cat,title:$("sTitle").value.trim(),price:priceVal,
      area:$("sArea").value.trim(),city:city,lat:lat,lng:lng,locApprox:locApprox,pinSet:!locApprox,
      photoURL:photoURL,photoURLs:photoURLs,photoSources:photoList.map(function(x){return x.source||"upload"}),thumbURL:thumbURL,sold:false,photoSource:(photoURL?(state.photoSource||"upload"):""),livePhoto:!!(photoURL&&state.photoSource==="live"),videoURL:videoURL,videoSource:(videoURL?(state.videoSource||"upload"):""),videoDuration:(videoURL?Math.round(state.videoDuration||0):0),cond:$("sCond").value,dealOptions:selectedDealOptions(),desc:$("sDesc").value.trim(),tags:tags,
      sellerUid:state.user.uid,sellerName:state.user.name,sellerMobile:state.user.mobile||"",sellerPhotoURL:state.user.photoURL||"",
      accountType:state.user.type,sellerRatingSum:Number(state.user.ratingSum)||0,sellerRatingCount:Number(state.user.ratingCount)||0,trust:trustFromRatings(state.user.ratingSum,state.user.ratingCount),
      views:0,contacts:0,promoStartMs:0,promoUntilMs:0,promoDays:0,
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
      /* Rules adNo field na dein to ad phir bhi lage — number doc id
         se khud ban jata hai, wahi har jagah dikhta hai. */
      if(pubErr&&(pubErr.code==="permission-denied"||pubErr.code==="firestore/permission-denied")){
        delete adDoc.adNo;delete adDoc.specs;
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
    state.cat="all";state.q="";state.sort="new";syncSortUI();syncSearchInputs("");
    var publishedSource=photoURL?(state.photoSource||"upload"):"";
    $("sellForm").reset();resetUploadBoxes();resetDealOptions();state.sellSpecs={};syncCatSearch();renderSellSpecs();hideTitleSuggest();navigate("#/");
    setTimeout(function(){document.getElementById("adsSection").scrollIntoView({behavior:"smooth"})},80);
    toast("Your ad is live · Ad ID "+newAdNo+""+(publishedSource==="live"?" ✓ with the Live pic tag":publishedSource==="upload"?" with the Uploaded pic tag":"")
      +(locApprox?" — exact location is not pinned yet, so only your area shows. Pin your live location from Profile/Sell to show the exact pin":"")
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

/* ================= chat notifications =================
   Website khuli ho ya background tab mein ho, naya message aane par
   Chrome/browser notification aati hai: "Trust Sell — naya message",
   kis ad par hai ye bhi likha hota hai, click karne se wahi chat khulti hai.
   HAD: website bilkul band ho to notification nahi aayegi — uske liye
   service worker + push server setup chahiye, jo baad ka kaam hai. */
function notifSupported(){return "Notification" in window}
/* Notification asal mein dikhana: Android/installed app par
   new Notification() aksar fail ho jata hai, service worker ka
   showNotification wahan sahi chalta hai. Pehle SW, phir aam tareeqa. */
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
  if(Notification.permission==="granted")return "Notifications are on ✓ — you will be notified about new messages while Trust Sell is open or in a background tab. If it is fully closed, no notification can arrive yet (push setup comes later).";
  if(Notification.permission==="denied"){
    return "Notifications are blocked. Allow Notifications for this website in your browser site settings, then try again here.";
  }
  return "You will get a browser notification for new messages, including which ad they are about. The website must be open or in a background tab; a fully closed website cannot receive notifications.";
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
   +'Note: alerts arrive while Trust Sell is open or in a background tab; '
   +'fully-closed app push needs a push server setup that comes later.</small>';
}
function renderNotifPrompt(){
  var box=document.getElementById("notifPrompt");if(!box)return;
  var show=!!state.user&&notifSupported()
    &&Notification.permission!=="granted"&&!notifDismissedRecently();
  if(!show){box.className="hidden";box.innerHTML="";return}
  box.className="";
  if(Notification.permission==="denied"){
    box.innerHTML='<div class="vcall-incoming" style="background:var(--warn-bg);border-color:#f2d492;margin:0">'
     +'<span><b>🔔 Notifications are blocked</b>'
     +'<small>Turn them on so you never miss a buyer or seller message.</small>'
     +notifUnblockStepsHTML()+'</span>'
     +'<span class="acts"><button class="btn ghost-violet" style="min-height:42px" onclick="dismissNotifPrompt()">Later</button></span></div>';
  }else{
    box.innerHTML='<div class="vcall-incoming" style="background:var(--soft);border-color:var(--line);margin:0">'
     +'<span><b>🔔 Turn on notifications</b>'
     +'<small>Get an alert the moment a buyer or seller messages you — with their name and the ad. '
     +'Works while Trust Sell is open or in a background tab; fully-closed push comes later.</small></span>'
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
      testNotification();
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
function testNotification(){
  if(!notifSupported()||Notification.permission!=="granted"){toast(notifStatusText());return}
  showTrustNotification("Trust Sell — notifications are on",
    "This is how new message alerts will look, with the ad name. Tap to open your chats.",
    "trustsell-test","#/chats");
}
function notifyNewMessages(){
  /* Privacy pakki (Ahmed): notification SIRF usi ko jati hai jis ko
     message aaya hai. Query sirf meri chats lati hai, phir bhi yahan
     dobara check hai: main participant hoon aur bhejne wala main
     nahi hoon — tab hi notification. Kisi aur ki chat ka message,
     naam ya ad kabhi kisi aur ko nahi dikhta. */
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


/* ================= chat video proof =================
   Buyer ko sirf "Request Video Proof" button milta hai; seller ko sirf
   "Send Live Video Proof". Seller camera se live 5-10 second record karta
   hai (gallery nahi), video browser mein chhoti/compress hokar data URL
   ke tor par isi chat ke messages mein Firestore save hoti hai, taake
   database heavy na ho (MAX_PROOF_VIDEO_BYTES limit ke andar). */
var proofStream=null,proofRecorder=null,proofChunks=[],proofTimerInt=null,
    proofStartAt=0,proofRaf=null,proofBusy=false,proofDiscard=false,proofOpening=false;
function chatRole(chat){
  if(!chat||!state.user)return "buyer";
  return chat.sellerUid===state.user.uid?"seller":"buyer";
}
function applyChatBlockUI(){
  var block=myAccountBlock();
  var input=$("chatInput"),mic=$("chatMicBtn"),send=$("chatSendBtn"),loc=$("chatLocBtn");
  if(input){input.disabled=!!block;
    input.placeholder=block?"Messaging is "+block.status+" — see the reason above":"Type a message…"}
  if(mic)mic.disabled=!!block;
  if(send)send.disabled=!!block;
  if(loc)loc.disabled=!!block;
  if(block&&typeof cancelVoiceRecord==="function")cancelVoiceRecord(true);
}
function renderChatTools(chat){
  var box=$("chatTools");if(!box)return;
  var cam='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/></svg>';
  var flag='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/></svg>';
  var reportBtn='<button type="button" class="report-btn" onclick="askChatReport()" title="Report this chat to the admin" aria-label="Report chat">'+flag+'<span>Report</span></button>';
  var dealAd=state.chatAd||ADS.filter(function(x){return String(x.id)===String(chat&&chat.adId)})[0];
  var dealOpts=(dealAd&&dealAd.dealOptions)||(chat&&chat.dealOptions);
  var truck='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6h12v11h-12zM14.5 10h4l3 3.5V17h-7"/><circle cx="6.5" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/></svg>';
  var deliveryBtn=(!myAccountBlock()&&normalizeDealOptions(dealOpts).indexOf("delivery")>=0)
    ?'<button type="button" class="delivery-chat-btn" onclick="openDeliveryChooser(\'chat\')" title="Delivery details for any rider or courier">'+truck+'<span>Book Delivery</span></button>':"";
  if(myAccountBlock()){
    box.innerHTML='<div style="flex:1;min-width:200px">'+statusBannerHTML()+'</div>'+reportBtn;
  }else if(chatRole(chat)==="seller"){
    box.innerHTML='<button class="proof-btn" id="proofBtn" onclick="openProofRecorder()">'+cam
      +'<span>Send Live Video Proof</span></button>'+deliveryBtn+reportBtn;
  }else{
    box.innerHTML='<button class="proof-btn" id="proofBtn" onclick="requestVideoProof(this)">'+cam
      +'<span>Request Video Proof</span></button>'+deliveryBtn+reportBtn;
  }
  applyChatBlockUI();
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
    +'<div class="rec-clock" aria-hidden="true"><i class="rec-dot"></i><span id="proofTimer">0:00</span><small>/ 0:12</small></div></div>'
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

/* ================= chat voice message =================
   Mic dabao, bolo, Send — 16 kbps par record hota hai is liye 1 minute ki
   awaz bhi ~120 KB rehti hai aur data URL ke tor par isi chat ke messages
   mein free Firestore mein save ho jati hai (koi paid storage nahi).
   Dusra banda play button se wahin sun leta hai. */
var MAX_VOICE_SECONDS=60,MAX_VOICE_BYTES=340*1024; /* MP4/AAC ke liye jagah; base64 phir bhi 1MB doc ke andar */
var voiceStream=null,voiceRecorder=null,voiceChunks=[],voiceTimerInt=null,
    voiceStartAt=0,voiceDiscard=false,voiceBusy=false,voiceOpening=false;
var currentVoiceAudio=null,currentVoiceBtn=null;
function audioMimeCandidates(){
  if(typeof MediaRecorder==="undefined")return [];
  /* Voice bhi MP4 (AAC) pehle — iPhone Safari WebM/Opus awaz nahi
     chala sakta. WebM/OGG sirf un purane browsers ke liye fallback
     hai jin mein MP4 record nahi hota. */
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
function renderVoiceRecPanel(mode){
  var panel=$("voiceRecPanel");if(!panel)return;
  if(!mode){panel.className="voice-rec";panel.innerHTML="";return}
  panel.className="voice-rec on";
  if(mode==="sending"){
    panel.innerHTML='<span class="vr-dot" aria-hidden="true"></span><span><b>Sending voice message…</b>'
      +'<small>Compress karke chat mein bhej rahe hain, ek second.</small></span>';
    return;
  }
  panel.innerHTML='<span class="vr-dot" aria-hidden="true"></span>'
    +'<span><b>Recording… <span id="voiceRecTimer">0:00</span> / 1:00</b>'
    +'<small>Speak, then tap Send. Cancel deletes the recording.</small></span>'
    +'<span class="vr-acts"><button type="button" class="btn" onclick="cancelVoiceRecord()">Cancel</button>'
    +'<button type="button" class="btn primary" onclick="stopVoiceRecord()">Send voice</button></span>';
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
    /* Kuch phones par echoCancellation wali setting mic kholne hi nahi
       deti — seedhi saada setting se dobara koshish karo. */
    try{voiceStream=await navigator.mediaDevices.getUserMedia({audio:true})}
    catch(err2){
      voiceOpening=false;
      toast("Microphone could not be opened ("+((err2&&err2.name)||"error")+"). Allow the microphone in your browser settings, close other apps using the mic, and try again.");
      return;
    }
  }
  voiceOpening=false;
  voiceChunks=[];voiceDiscard=false;
  voiceRecorder=tryStartRecorder(voiceStream,audioMimeCandidates(),
    {audioBitsPerSecond:16000},
    function(ev){if(ev.data&&ev.data.size)voiceChunks.push(ev.data)},
    function(m){finishVoiceRecord(m||"audio/webm")});
  if(!voiceRecorder){
    if(voiceStream){voiceStream.getTracks().forEach(function(t){t.stop()});voiceStream=null}
    toast("Voice recording could not start in this browser. Please try a recent Chrome, Edge or Safari browser.");
    return;
  }
  voiceStartAt=Date.now();
  renderVoiceRecPanel("recording");
  var mic=$("chatMicBtn");if(mic)mic.setAttribute("aria-label","Stop and send voice message");
  clearInterval(voiceTimerInt);
  voiceTimerInt=setInterval(function(){
    var elapsed=(Date.now()-voiceStartAt)/1000;
    var timer=$("voiceRecTimer");
    if(timer)timer.textContent=fmtVoiceDur(Math.min(MAX_VOICE_SECONDS,elapsed));
    if(elapsed>=MAX_VOICE_SECONDS)stopVoiceRecord();
  },200);
}
function stopVoiceRecord(){
  clearInterval(voiceTimerInt);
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
  var duration=Math.min(MAX_VOICE_SECONDS,Math.max(0,(Date.now()-voiceStartAt)/1000));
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

/* ================= chat / Firestore messages ================= */
/* ================= unread messages =================
   Chat document mein hi har bande ka unread count rehta hai
   (unread.{uid}). Message bhejne wala dusre ka count +1 karta hai,
   chat kholne par apna count 0 ho jata hai. Nayi collection nahi,
   is liye chats wale maujooda rules (sirf participants update) se
   hi chalta hai. Purani chats mein count nahi hoga — 0 se shuru. */
function chatReadLocalKey(){return "ts-chat-read-"+(state.user?state.user.uid:"")}
function chatReadLocal(){
  try{return JSON.parse(localStorage.getItem(chatReadLocalKey())||"{}")}catch(e){return{}}
}
function chatUnread(chat){
  if(!chat||!state.user)return 0;
  var u=chat.unread||{};
  var n=Math.max(0,Number(u[state.user.uid])||0);
  if(!n)return 0;
  /* Agar server par read save na ho saka ho (Rules), to is phone par
     parhi hui chat refresh ke baad dobara unread na dikhe. Naya
     message aaye (stamp bara) to unread wapas aa jata hai. */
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
  /* Ahmed 2026-12-20: badge par unread CHATS ki ginti, messages ki
     nahi — WhatsApp ki tarah. Saari chats parh li hon to 0, badge
     bilkul nahi aayega. Naya message aaye aur chat na dekhi ho to
     woh chat 1 gini jayegi, chahe us mein kitne hi message hon. */
  return myChats().reduce(function(n,c){return n+(chatUnread(c)>0?1:0)},0);
}
function renderUnreadBadges(){
  var total=totalUnread();
  /* WhatsApp ki tarah tab ke title mein unread ginti */
  try{document.title=(total?"("+ (total>99?"99+":total) +") ":"")+"Trust Sell — Buy & Sell with Trust"}catch(e){}
  var label=total>99?"99+":String(total);
  document.querySelectorAll(".unread-badge").forEach(function(el){
    el.textContent=label;
    el.classList.toggle("hidden",!total);
  });
}
function markChatRead(chat){
  if(!chat||!state.user)return;
  var stamp=chatStampMs(chat)||Date.now();
  /* Is phone par read halat save: refresh ke baad rang/badge waisa hi */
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
    /* Rules naye readAt fields na manen to sirf unread wala purana
       update bhej do — read halat is phone par phir bhi save hai. */
    var u2={};u2["unread."+state.user.uid]=0;
    fbDb.collection("chats").doc(chat.id).update(u2).catch(function(){});
  });
}
/* ================= Scam Shield =================
   Aane wale message mein advance/OTP/bank wali baat ho to usi
   message ke neeche warning. Sirf dekhne wale ko dikhti hai,
   bhejne wale ko roka nahi jata. Aam message par nahi aati. */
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
/* ================= Chat violation detection =================
   Ahmed 2026-12-18: abuse / sexual / illegal / scam / outside-contact
   baat chat mein ho to auto-flag ho, admin panel Violations mein
   notification badge ke saath aaye, bhejne wale ko warning mile.
   Auto-ban NAHI hai — suspend/lock sirf admin karta hai.
   Word list jaan boojh kar tang rakhi hai taake aam deal wali baat
   (price, location, delivery) galti se flag na ho. */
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
  if(state.unsubChats&&state.chatsOwnerUid===uid)return; /* pehle se live hai, mat todo */
  if(state.unsubChats)state.unsubChats();
  if(state.chatsOwnerUid!==uid){state.chats=[];state.currentChat=null;state.chatId=null}
  state.chatsOwnerUid=uid;state.chatsLoaded=false;
  state.chatsFirstLoad=true;state.chatSeen={};
  /* Query hi sirf woh chats lati hai jin mein main participant hoon —
     sab ki chats kabhi download hi nahi hotin. */
  state.unsubChats=fbDb.collection("chats").where("participants","array-contains",uid)
   .onSnapshot({includeMetadataChanges:true},function(snap){
     if(!state.user||state.user.uid!==uid)return; /* purana account, ignore */
     state.chats=[];snap.forEach(function(doc){
       var d=doc.data({serverTimestamps:"estimate"})||{};d.id=doc.id;
       if(isMyChat(d))state.chats.push(d)});
     state.chats.sort(function(a,b){return chatStampMs(b)-chatStampMs(a)});
     state.chatsLoaded=true;
     notifyNewMessages();renderUnreadBadges();
     writeProfileStatsCache();refreshProfileIfOpen();
     renderChatList(); /* har snapshot par list taaza, screen jo bhi ho */
     if(state.chatId){var live=myChats().filter(function(c){return c.id===state.chatId})[0];
       if(live){var prevRead=state._otherReadMs||0;state.currentChat=live;markChatRead(live);
         state._otherReadMs=otherReadMs(live);
         if(currentRoute().name==="chat"){if(state._otherReadMs!==prevRead&&state.currentMessages&&state.currentMessages.length){
             state._chatRender=null;renderChatMessages();}}}}
     var r=currentRoute();
     if(r.name==="chat"&&state.chatId!==r.param){
       var routed=myChats().filter(function(c){return c.id===r.param})[0];
       if(routed)openChatDoc(routed);
       else showChatRoute(r.param); /* meri chat nahi / mili nahi */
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
  /* Chats load ho chuki hain aur ye un mein nahi: ye meri chat nahi hai.
     Messages seedha ID se kabhi nahi mangwaye jate. */
  _chatListHTML=null;
  $("chatList").innerHTML=state.chatsLoaded&&state.chatsOwnerUid===state.user.uid
    ?'<div class="empty"><b>This chat is not available</b>Only the buyer and seller in a chat can open it. Your own chats are in My Chats.<br><br><button class="btn primary" onclick="openChats()">My chats</button></div>'
    :'<div class="empty"><b>Loading your chat\u2026</b>Please wait a moment, or open it from your chats list.<br><br><button class="btn primary" onclick="openChats()">My chats</button></div>';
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
  /* Har snapshot par innerHTML badal dene se, agar banda usi pal chat
     par tap kar raha ho, ungli ke neeche wala button hi gayab ho jata
     tha aur click gum — dusra tap karna padta tha (Ahmed, 2026-12-18).
     Wahi HTML ho to DOM ko haath hi mat lagao. */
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
    if(!mine.length){setChatListHTML('<div class="empty"><b>No chat found</b>Try another name or ad title.</div>');return}}
  var notifBanner=statusBannerHTML()+'<p class="chat-list-note">Only your own chats are shown here.</p>';
  if(notifSupported()&&Notification.permission==="default")
    notifBanner+='<div class="vcall-incoming" style="background:var(--soft);border-color:var(--line)"><span><b>Want new message alerts?</b><small>Turn on notifications — alerts arrive even when the website is in a background tab. Not when it is fully closed.</small></span><span class="acts"><button class="btn primary" style="min-height:42px" onclick="enableNotifications(this)">Turn on notifications</button></span></div>';
  else if(notifSupported()&&Notification.permission==="denied")
    notifBanner+='<div class="vcall-incoming" style="background:var(--warn-bg);border-color:#f2d492"><span><b>Notifications are blocked</b><small>Allow Notifications for this website, otherwise you will miss new message alerts.</small>'+notifUnblockStepsHTML()+'</span></div>';
  if(!mine.length){
    setChatListHTML(notifBanner+(state.chatsLoaded
      ?'<div class="empty">'+'<span class="chat-empty-logo" aria-hidden="true"><svg width="27" height="27" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 7.5 50 13.5V30c0 11.8-7.4 20.4-18 25.5C21.4 50.4 14 41.8 14 30V13.5L32 7.5Z" stroke="#fff" stroke-width="4.4" stroke-linejoin="round"/><path d="M32 13.2 44.6 17.4V30c0 8.9-5.2 15.5-12.6 19.4C24.6 45.5 19.4 38.9 19.4 30V17.4L32 13.2Z" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linejoin="round"/><path d="m23.8 31.8 5.6 5.6L41 25.6" stroke="#fbbf24" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="18.6" r="2.4" fill="#fbbf24"/></svg></span>'+'<b>No chats yet</b>Tap \u201cChat with seller\u201d on any ad \u2014 your message goes straight to that seller.<br><br><button class="btn primary" onclick="goHome();setTimeout(function(){document.getElementById(\'adsSection\').scrollIntoView({behavior:\'smooth\'})},80)">Browse ads</button></div>'
      :'<div class="empty"><b>Loading your chats\u2026</b>One moment.</div>'));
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
  /* pointerup + click dono aa jayein to chat sirf ek dafa khule */
  if(_chatOpenGuard.id===String(chatId)&&now-_chatOpenGuard.at<800)return;
  _chatOpenGuard={id:String(chatId),at:now};
  if(el&&el.classList)el.classList.add("opening");
  var route="#/chat/"+encodeURIComponent(chatId);
  navigate(route);
  /* hashchange ka intezaar kiye baghair usi pal chat kholo — pehla tap
     hi kaam kare. Baad mein aane wala hashchange dobara nahi kholega,
     openChatDoc mein same-chat guard hai. */
  if(location.hash===route)applyRoute();
}
/* Ek tap pakka khule: list par delegation hai, is liye snapshot se list
   dobara ban bhi jaye to tap gum nahi hota. pointerdown par chat yaad
   rakho, pointerup par wahi chat kholo (scroll ho to nahi). Click
   fallback bhi hai, guard double-open rokta hai. */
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
    /* Ahmed 2026-12-26: sirf Chat kholne se khaali chat list mein na
       bane. Nayi chat ka record pehle message par banta hai; offer ya
       video-proof request ho to message ja raha hai, record foran. */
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
  /* WhatsApp jaisa tick, sirf apne message par:
     ghari = bhej raha hai, ek tick = save ho gaya,
     do tick = dusre tak pohonch gaya (server par hai),
     neelay do tick = dusre ne parh liya (readAt us se aage hai).
     Purani chats mein readAt nahi hoga to neela tick nahi aayega —
     jhoota "parha gaya" kabhi nahi dikhayenge. */
  if(!m||!state.user||m.senderUid!==state.user.uid)return "";
  if(m._pending)return ' <span class="m-tick" title="Sending">\u{1F550}</span>';
  var readMs=chat?otherReadMs(chat):0;
  var stamp=msgStampMs(m);
  if(readMs&&stamp&&stamp<=readMs+2000)
    return ' <span class="m-tick read" title="Read">\u2713\u2713</span>';
  return ' <span class="m-tick" title="Delivered">\u2713\u2713</span>';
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
  box.innerHTML='<div class="wa-who">'
    +avatarHTML(latest.name||other.name,latest.photoURL||photos[other.uid]||"","width:40px;height:40px;font-size:16px")
    +'<span class="wa-who-t"><b>'+esc(latest.name||other.name)+tickHTML(state.sellerProfiles[other.uid],14)+'</b>'
    +'<small>'+sub+'</small></span></div>'+thumb;
  var safety=$("chatSafety");
  if(safety){
    var dismissed=false;
    try{dismissed=localStorage.getItem("trustsellSafetyDismissed")==="1"}catch(e){}
    var dealAd=ad||ADS.filter(function(a){return String(a.id)===String(chat.adId)})[0];
    var dealOpts=(dealAd&&dealAd.dealOptions)||chat.dealOptions;
    var dealLine='<div class="chat-deal-line"><span>Deal:</span><b>'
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
        +(m.duration?' <small>'+esc(m.duration)+' sec</small>':"")
        +(mediaPlayable(m.videoURL)
          ?'<video src="'+esc(m.videoURL)+'" controls playsinline preload="metadata" onerror="mediaPlayError(this)"></video>'
          :mediaFallbackHTML("video"))
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="voice"&&/^data:audio\//.test(m.voiceURL||"")){
      out+='<div class="msg voice'+(mine?' me':'')+'"><div class="voice-msg">'
        +'<button type="button" class="voice-play" aria-label="Play voice message" data-duration="'+esc(m.duration||0)+'" data-audio="'+esc(m.voiceURL)+'" onclick="playVoiceMessage(this)">▶</button>'
        +'<span class="voice-bars" aria-hidden="true">'+voiceBarsHTML(m.id)+'</span>'
        +'<span class="voice-dur">'+fmtVoiceDur(m.duration)+'</span></div>'
        +(mediaPlayable(m.voiceURL)?"":mediaFallbackHTML("voice"))
        +'<small style="display:block;margin-top:5px;opacity:.75;font-weight:700">Voice message</small>'
        +msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="videocall"){
      out+='<div class="msg'+(mine?' me':'')+'">'+esc(m.text||"")+msgTimeHTML(m,false,chat)+'</div>';
    }else if(m.type==="location"){
      var locLabelTxt=m.label||"Shared location";
      var locCoords=(isFinite(Number(m.lat))&&isFinite(Number(m.lng)))
        ?Number(m.lat).toFixed(5)+", "+Number(m.lng).toFixed(5):"";
      var chatDealAd=state.chatAd||ADS.filter(function(x){return String(x.id)===String(chat.adId)})[0];
      var chatDealOpts=(chatDealAd&&chatDealAd.dealOptions)||chat.dealOptions;
      var locAcc=Math.round(Number(m.accuracy)||0);
      var locAccTxt=locAcc>0?(locAcc<=50?"Accurate to about "+locAcc+" m":"Approximate location \u2014 within about "+locAcc+" m"):"";
      var locCopyTxt=hasCoords(m.lat,m.lng)?mapsLink(m.lat,m.lng):locLabelTxt;
      out+='<div class="msg loc-card'+(mine?' me':'')+'"><span class="loc-pin" aria-hidden="true">📍</span> <b>'+esc(locLabelTxt)+'</b>'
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
      out+='<div class="msg'+(mine?' me':'')+'">'+esc(m.text||"")+msgTimeHTML(m,false,chat)+'</div>';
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
  var seenClient={};
  msgs.forEach(function(m){if(m.clientId)seenClient[m.clientId]=1});
  var pending=(state.pendingMsgs||[]).filter(function(m){return !seenClient[m.clientId]});
  if(!msgs.length&&!pending.length){
    box.innerHTML='<div class="chat-empty">'+'<span class="chat-empty-logo" aria-hidden="true"><svg width="27" height="27" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 7.5 50 13.5V30c0 11.8-7.4 20.4-18 25.5C21.4 50.4 14 41.8 14 30V13.5L32 7.5Z" stroke="#fff" stroke-width="4.4" stroke-linejoin="round"/><path d="M32 13.2 44.6 17.4V30c0 8.9-5.2 15.5-12.6 19.4C24.6 45.5 19.4 38.9 19.4 30V17.4L32 13.2Z" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linejoin="round"/><path d="m23.8 31.8 5.6 5.6L41 25.6" stroke="#fbbf24" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="18.6" r="2.4" fill="#fbbf24"/></svg></span>'+'<b>Assalam-o-Alaikum!</b>'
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
  /* Incremental: purane messages waisay ke waisay hon aur sirf naye
     aaye hon to sirf naye append karo — poori chat (videos/voice
     samait) har message par dobara nahi banti, is liye foran dikhta hai. */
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
      html+='<div class="msg me pending">'+esc(m.text||"")+msgTimeHTML(m,true)+'</div>';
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
  /* Wahi chat pehle se khuli hai (maslan pehle tap par khul gayi aur
     hashchange baad mein aaya) to dobara mat kholo — messages reload
     honge aur banda ko lagega pehla tap kaam nahi kiya. */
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
  $("chatBox").innerHTML='<div class="chat-empty"><b>Loading messages…</b>One moment.</div>';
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
     /* Latest 100 aaye hain (purani query pehle 100 par atak jati thi);
        client time se sahi tartib, pending bhi foran apni jagah par. */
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
      participantNames:cc.participantNames||{},participantPhotos:cc.participantPhotos||{}},upd);
  }
  try{
    /* Ek hi commit: message + chat list update saath pohonchte hain,
       dusre phone par dono foran, do alag round-trips nahi. */
    var batch=fbDb.batch();
    batch.set(chatRef.collection("messages").doc(),data);
    if(unsavedChat)batch.set(chatRef,upd,{merge:true});
    else batch.update(chatRef,upd);
    await batch.commit();
    if(unsavedChat)state.currentChat._unsaved=false;
  }catch(e){
    /* Rules naye violation fields na manen to message phir bhi jaye —
       flag fields hata kar dobara koshish, message kabhi na ruke. */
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
}
async function sendMsg(e){
  e.preventDefault();var input=$("chatInput"),v=input.value.trim();if(!v)return false;
  if(guardAccount("send messages"))return false;
  input.value="";
  /* Message foran bubble mein dikhe, save peeche confirm hoga */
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


/* ================= delivery: location share + Book Delivery =================
   Ahmed ka asool (2026-12-16): Trust Sell sirf zariya hai. Paisay kabhi
   Trust Sell/Ahmed ke paas nahi aate — buyer, seller aur Bykea rider /
   TCS / Leopards courier aapas mein deal karte hain, COD rider/courier
   seller ko deta hai. Do option Ahmed ne approve kiye:
   (a) Bykea — sheher ke andar, app khulti hai (website booking nahi hai),
       pickup/drop copy karke paste karna pad sakta hai, saaf likha hai.
   (b) TCS / Leopards — dusre sheher ke liye website booking, app download
       nahi karni padti, seller un ki website par khud book karta hai.
   Location sirf chat ke dono bandon ko dikhti hai (messages participants-
   only hain); type:"location" purani rendering/report mein pehle se tha. */
var DELIVERY_DISCLAIMER="Delivery and payment are between the buyer, seller and rider/courier only. Trust Sell only connects you \u2014 it does not take, hold or guarantee any payment and is not responsible for delivery.";
var deliveryCtx=null,locSharing=false;
function nearestCityName(lat,lng){
  var best="",bestD=1e18;
  Object.keys(CITIES).forEach(function(c){
    var d=distKm(lat,lng,CITIES[c][0],CITIES[c][1]);
    if(d<bestD){bestD=d;best=c}});
  return best;
}
/* Exact location ke liye kuch seconds watch karo aur sab se achhi
   (sab se chhoti accuracy wali) fix bhejo. Pehli fix aksar purani/
   network wali hoti hai — Ahmed ke dost ke phone se Agra Taj ki
   jagah galat pin gaya tha (2026-12-17). maximumAge:0 = cached
   location kabhi nahi. Accuracy 30 m ya behtar milte hi foran bhej
   do, warna ~9 second mein best fix bhej do. */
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
    /* Permission denied par intezaar bekaar hai */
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
  /* Sirf screen par parhne ke liye label + coordinates. Copy karne ke liye
     ye kabhi istemal na karo: Google/Bykea search label ke alfaaz resolve
     karke galat jagah le jata hai (Ahmed ka test 2026-12-17). */
  var t=label||"";
  if(hasCoords(lat,lng))
    t+=(t?" ":"")+"("+Number(lat).toFixed(5)+", "+Number(lng).toFixed(5)+")";
  return t;
}
function locCopyText(label,lat,lng){
  /* Copy hamesha exact Maps link jab coordinates hon, taake paste/search
     kahin bhi ho pin wahi khule jo Open in Maps dikhata hai. Coordinates
     na hon to sirf area label copy hota hai. */
  return hasCoords(lat,lng)?mapsLink(lat,lng):(label||"");
}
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
  /* Ad ke coordinates kabhi city-centre fallback hote hain (mapRealAd):
     wo exact pin nahi, is liye unhein copy link na banao, area label hi
     copy ho. Seller ki chat mein share ki hui location exact hoti hai. */
  var pickupLat=null,pickupLng=null,pickupDisplayLabel=pickupLabel;
  var adExact=ad?exactLatLng(ad):null;
  if(adExact){pickupLat=adExact.lat;pickupLng=adExact.lng}
  else if(ad)pickupDisplayLabel=approxAreaText(ad);
  /* Privacy: guest ko seller ki exact location kabhi nahi — sirf
     area. Exact pin login ke baad chat mein share hone par milta hai. */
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
    +'<div class="delivery-loc"><span>Pickup — seller</span><b>'+esc(pickup)+'</b>'
    +'<button type="button" onclick="copyDeliveryText(deliveryCtx.pickupCopy,\'Pickup location link copied \u2713\')">Copy</button></div>'
    +'<div class="delivery-loc"><span>Drop — buyer</span><b>'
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
  $("deliveryChooser").classList.add("open");
}
function closeDeliveryChooser(){
  var m=$("deliveryChooser");if(m)m.classList.remove("open");
}

/* ================= install app + service worker =================
   Ahmed ki hidayat (2026-12-16): install wala system wapas lagao,
   lekin koi tang karne wala banner nahi — sirf page ke sab se
   neeche, Founder links se bilkul upar, ek bara
   "Install App" button hai. Jo chahe dabaye.
   Android Chrome par browser ka asal install prompt aata hai;
   iPhone Safari par Share -> Add to Home Screen ki hidayat aati
   hai. Browser ka apna install/permission prompt website chhupa
   nahi sakti — ye browser ki hifazat hai. Is ke ilawa koi extra
   warning ya baar baar popup nahi hai.
   Service worker sirf site ki apni files cache karta hai,
   Firebase data cache NAHI hota. Page network-first hai aur
   CSS/JS par ?v= version hai, is liye naya version chipakta nahi. */
var deferredInstallPrompt=window.__tsInstallPrompt||null;
window.addEventListener("beforeinstallprompt",function(e){
  e.preventDefault();
  deferredInstallPrompt=e;
  updateInstallUI();
});
window.addEventListener("appinstalled",function(){
  deferredInstallPrompt=null;
  window.__tsInstallPrompt=null;
  updateInstallUI();
  toast("Trust Sell installed — open it from your home screen");
});
function isInstalledApp(){
  return (window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)
    ||window.navigator.standalone===true;
}
function updateInstallUI(){
  var btn=document.getElementById("installAppBtn");
  if(btn){
    if(isInstalledApp()){btn.textContent="App installed \u2713";btn.disabled=true}
    else{btn.textContent="Install App";btn.disabled=false}
  }
  var nb=document.getElementById("footerNotifBtn");
  if(nb){
    if(notifSupported()&&Notification.permission==="granted")
      nb.textContent="Notifications on \u2713";
    else if(notifSupported()&&Notification.permission==="denied")
      nb.textContent="Notifications blocked — allow in browser settings";
    else
      nb.textContent="Turn on notifications";
  }
}
function setInstallHelp(text){
  var el=document.getElementById("installHelp");
  if(el){el.textContent=text;el.classList.add("install-help-show")}
}
async function installTrustSellApp(btn){
  if(isInstalledApp()){toast("Trust Sell is already installed on this phone");updateInstallUI();return}
  if(deferredInstallPrompt){
    var promptEvent=deferredInstallPrompt;
    deferredInstallPrompt=null;
    window.__tsInstallPrompt=null;
    setInstallHelp("Opening install… if nothing appears, open the browser menu and tap Install app.");
    toast("Opening install…");
    try{
      promptEvent.prompt();
      var choice=await promptEvent.userChoice;
      if(choice&&choice.outcome==="accepted"){
        toast("Installing Trust Sell…");
        setInstallHelp("Trust Sell is being installed. After it finishes, open it from your home screen icon.");
        /* Install ke saath notification permission bhi maango */
        if(notifSupported()&&Notification.permission==="default")
          enableNotifications(document.getElementById("footerNotifBtn"));
      }else{
        setInstallHelp("Install was not completed. Tap Install App again, or open the browser menu and tap Install app / Add to Home screen.");
        toast("Install not completed — tap Install App again");
      }
    }catch(e){
      setInstallHelp("Install could not start here. Open the browser menu and tap Install app or Add to Home screen.");
    }
    updateInstallUI();
    return;
  }
  if(isIOSDevice()){
    /* iPhone par Apple website se direct install button nahi deta —
       Safari se Add to Home Screen hi asal tareeqa hai. Saaf steps,
       koi warning nahi. Chrome/in-app browser ho to pehle Safari. */
    var ua=navigator.userAgent||"";
    var notSafari=/CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|Line\//.test(ua);
    setInstallHelp(notSafari
      ? "iPhone par install ke liye ye page Safari mein kholein, phir: 1) Neeche Share button dabayein  2) Add to Home Screen chunein  3) Add dabayein. Trust Sell app ki tarah home screen par aa jayega."
      : "iPhone par install: 1) Neeche Share button dabayein  2) Add to Home Screen chunein  3) Add dabayein. Trust Sell app ki tarah home screen par aa jayega, phir wahi se kholein.");
    var help=document.getElementById("installHelp");
    if(help)help.scrollIntoView({behavior:"smooth",block:"center"});
    return;
  }
  /* Browser install prompt na de to ye browser ki limit hai —
     jhoota prompt nahi, saaf tareeqa batao (Ahmed 2026-12-26). */
  setInstallHelp("This browser did not show an install prompt. To install: open the browser menu (three dots, top right) and choose Install app or Add to Home screen. In Chrome/Edge you can also use the install icon in the address bar.");
  toast("Open the browser menu and tap Install app");
  var help2=document.getElementById("installHelp");
  if(help2)help2.scrollIntoView({behavior:"smooth",block:"center"});
}
function initInstallApp(){
  updateInstallUI();
  /* iPhone home-screen icon ke liye manifest ke andar wali PNG */
  if(isIOSDevice()&&window.fetch){
    fetch("manifest.json").then(function(r){return r.json()}).then(function(m){
      var icons=(m&&m.icons)||[],png=null;
      for(var i=0;i<icons.length;i++){
        if(icons[i].type==="image/png"&&String(icons[i].src).indexOf("data:")===0){png=icons[i].src;break}
      }
      if(!png)return;
      var link=document.createElement("link");
      link.rel="apple-touch-icon";link.href=png;
      document.head.appendChild(link);
    }).catch(function(){});
  }
}
var lastNetKick=0;
function kickFirestoreNetwork(){
  var now=Date.now();if(now-lastNetKick<3000)return;lastNetKick=now;
  if(fbDb&&fbDb.enableNetwork)fbDb.enableNetwork().catch(function(){});
}
document.addEventListener("focusin",function(e){if(e.target&&e.target.id==="chatInput"){document.body.classList.add("chat-kb");stabilizeChatLayout()}});
document.addEventListener("focusout",function(e){if(e.target&&e.target.id==="chatInput")setTimeout(function(){document.body.classList.remove("chat-kb");stabilizeChatLayout()},80)});
document.addEventListener("visibilitychange",function(){
  if(!document.hidden)kickFirestoreNetwork()});
window.addEventListener("online",kickFirestoreNetwork);
window.addEventListener("focus",kickFirestoreNetwork);
function initServiceWorker(){
  if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol))return;
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(function(reg){
    reg.addEventListener("updatefound",function(){
      var nw=reg.installing;if(!nw)return;
      nw.addEventListener("statechange",function(){
        /* silent update: no long toast (Ahmed 2026-12-19) */
      });
    });
    reg.update().catch(function(){});
    document.addEventListener("visibilitychange",function(){
      if(!document.hidden)reg.update().catch(function(){});
    });
  }).catch(function(){/* SW na chale to website aam tarah chalti rahe */});
}


/* ===== 2026-12-19 Ahmed approved features =====
   Make Offer, Saved Search alert, Follow Seller, Recent searches,
   Trending, Seller page, Google prompt card.
   Delivery badge / Reserve NAHI banaye (Ahmed ne mana kiya tha).
   Saved search/follow pehle isi phone par save hote hain; login ho to
   account mein bhi save karne ki koshish hoti hai. Rules rok dein to
   plain baat: is phone par save hai, jhooti kamyabi nahi. */
function tsStore(key,fallback){
  try{var v=JSON.parse(localStorage.getItem(key)||"null");
    return v==null?fallback:v}catch(e){return fallback}
}
function tsSave(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch(e){}}

/* ---- Recent searches ----
   Sirf isi browser aur isi user tak mehdood: guest aur har logged-in
   account ki alag key hai, taake ek ki search doosre ko na dikhe.
   Purani shared key "ts-recent-searches" saaf kar di jati hai, usi mein
   test search "fan" phansa tha jo Clear/refresh par wapas aa raha tha. */
function recentSearchKey(){
  try{localStorage.removeItem("ts-recent-searches")}catch(e){}
  return "ts-recent-searches:"+((state.user&&state.user.uid)?state.user.uid:"guest");
}
function recentSearches(){var r=tsStore(recentSearchKey(),[]);
  return Array.isArray(r)?r.filter(function(x){return typeof x==="string"&&x}):[]}
function maybeRecordRecentSearch(q){
  /* 0-result search Recent mein save nahi hoti. Ads load ho chuke hon
     to foran check; load na hue hon to thodi der baad ek dafa check. */
  var check=function(){
    if(normText(state.q)!==normText(q))return;
    if(filteredAds().length)recordRecentSearch(q);
  };
  if(state.adsLoaded)check();else setTimeout(check,2500);
}
function recordRecentSearch(q){
  q=String(q||"").trim();if(q.length<2)return;
  var r=recentSearches().filter(function(x){return x.toLowerCase()!==q.toLowerCase()});
  r.unshift(q);tsSave(recentSearchKey(),r.slice(0,8));renderRecentSearches();
}
function clearRecentSearches(){
  try{localStorage.removeItem(recentSearchKey());
      localStorage.removeItem("ts-recent-searches")}catch(e){}
  renderRecentSearches();
}
function renderRecentSearches(){
  var box=$("recentSection");if(!box)return;
  var r=recentSearches();
  if(isResultsRoute()||!r.length||state.q){box.classList.add("hidden");box.innerHTML="";return}
  box.classList.remove("hidden");
  box.innerHTML='<div class="recent-head"><h2>Recent searches <small class="recent-sub">on this device</small></h2>'
    +'<button type="button" onclick="clearRecentSearches()">Clear</button></div>'
    +'<div class="recent-chips">'+r.map(function(q){
      return '<button type="button" onclick="runSearch('+jsArg(q)+')">'
        +'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
        +esc(q)+'</button>'}).join("")+'</div>';
}

/* ---- Saved Search alert ---- */
function savedSearches(){var r=tsStore("ts-saved-searches",[]);
  return Array.isArray(r)?r.filter(function(x){return x&&x.q}):[]}
function isSearchSaved(q){
  q=String(q||"").trim().toLowerCase();if(!q)return false;
  return savedSearches().some(function(x){return x.q.toLowerCase()===q});
}
async function toggleSavedSearch(){
  var q=String(state.q||"").trim();if(!q)return;
  if(!state.user&&!isSearchSaved(q)){
    toast("Log in first to save a search alert");
    openLogin("personal","login");return;
  }
  var list=savedSearches();
  if(isSearchSaved(q)){
    list=list.filter(function(x){return x.q.toLowerCase()!==q.toLowerCase()});
    tsSave("ts-saved-searches",list);renderAds();
    toast("Saved search removed");
    if(state.user&&fbDb){
      try{await fbDb.collection("savedSearches").doc(state.user.uid+"_"+adNoFromId(q.toLowerCase())).delete()}catch(e){}
    }
    return;
  }
  var seen={};
  ADS.forEach(function(ad){if(searchScore(ad,q)>0)seen[String(ad.id)]=1});
  list.unshift({q:q,cat:state.cat,seen:seen,savedMs:Date.now()});
  tsSave("ts-saved-searches",list.slice(0,10));renderAds();
  var accountSaved=false;
  if(state.user&&fbDb){
    try{
      await fbDb.collection("savedSearches").doc(state.user.uid+"_"+adNoFromId(q.toLowerCase()))
        .set({uid:state.user.uid,q:q,cat:state.cat,
          createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      accountSaved=true;
    }catch(e){/* Rules rok dein to phone wali copy phir bhi kaam karegi */}
  }
  toast(accountSaved
    ?"Search saved — new matching ads will be shown to you here"
    :"Search saved on this phone — new matching ads will be shown to you here");
}
function checkSavedSearches(){
  var list=savedSearches();if(!list.length||!ADS.length)return;
  var changed=false;
  list.forEach(function(s){
    s.seen=s.seen||{};
    var fresh=ADS.filter(function(ad){
      return !ad.sold&&!s.seen[String(ad.id)]&&searchScore(ad,s.q)>0
        &&!(state.user&&ad.sellerUid===state.user.uid);
    });
    if(fresh.length&&s.savedMs){
      var msg=fresh.length+(fresh.length===1?" new ad":" new ads")+" for \""+s.q+"\": "+fresh[0].title;
      toast(msg);
      if(notifSupported()&&Notification.permission==="granted")
        showTrustNotification("Trust Sell — saved search",msg,"trustsell-search-"+s.q,"#/");
    }
    fresh.forEach(function(ad){s.seen[String(ad.id)]=1;changed=true});
    /* seen list phoolay nahi: sirf aakhri 200 ids */
    var keys=Object.keys(s.seen);
    if(keys.length>200){keys.slice(0,keys.length-200).forEach(function(k){delete s.seen[k]});changed=true}
  });
  if(changed)tsSave("ts-saved-searches",list);
}

/* ---- Follow Seller ---- */
function followedSellers(){var r=tsStore("ts-follows",{});
  return r&&typeof r==="object"&&!Array.isArray(r)?r:{}}
function isFollowingSeller(uid){
  /* Follow sirf login par: guest ka local follow official nahi gina jata,
     aur doosre account ka follow is account ka nahi dikhta. */
  if(!uid||!state.user)return false;
  var f=followedSellers()[uid];
  return !!(f&&f.uid===state.user.uid);
}
var followerCountCache={};
function paintFollowerCount(uid,text){
  var els=document.querySelectorAll('[data-follower-count="'+uid+'"]');
  for(var i=0;i<els.length;i++)els[i].textContent=text;
}
async function loadFollowerCounts(uids){
  /* Official count: sirf follows collection ke woh documents jin mein
     login wale user ki uid hai. Rules rok dein to plain baat, jhoota
     number kabhi nahi. */
  var todo=(uids||[]).filter(function(uid,i,a){return uid&&a.indexOf(uid)===i});
  if(!todo.length)return;
  var now=Date.now();
  todo=todo.filter(function(uid){
    var c=followerCountCache[uid];
    if(c&&now-c.ms<60000){paintFollowerCount(uid,c.text);return false}
    return true});
  if(!todo.length)return;
  try{await withTimeout(ensureFirebase(),"sdk")}catch(e){
    todo.forEach(function(uid){paintFollowerCount(uid,"Followers: not available yet")});return}
  if(!fbDb){todo.forEach(function(uid){
    paintFollowerCount(uid,"Followers: not available yet")});return}
  todo.forEach(function(uid){
    withTimeout(fbDb.collection("follows").where("sellerUid","==",uid).get(),"firestore",8000)
    .then(function(snap){
      var n=0;snap.forEach(function(doc){var d=doc.data()||{};if(d.uid)n++});
      var text=n+(n===1?" follower":" followers");
      followerCountCache[uid]={ms:Date.now(),text:text};
      paintFollowerCount(uid,text);
    })
    .catch(function(){
      paintFollowerCount(uid,"Followers: not available yet");
    });
  });
}
async function toggleFollowSeller(uid,name,btn){
  if(!uid)return;
  if(!state.user){
    state.pendingAction={type:"follow",uid:uid,name:name||"Seller",adId:(currentRoute().name==="ad"?state.shownAdId:"")};
    toast("Log in first to follow — only logged-in followers are counted");
    openLogin("personal","login");return;
  }
  if(state.user.uid===uid){toast("This is your own account");return}
  var follows=followedSellers();
  if(isFollowingSeller(uid)){
    delete follows[uid];tsSave("ts-follows",follows);
    delete followerCountCache[uid];
    var removed=false;
    if(fbDb){
      try{await fbDb.collection("follows").doc(state.user.uid+"_"+uid).delete();removed=true}catch(e){}
    }
    toast(removed?"Unfollowed "+(name||"seller")
      :"Unfollowed on this phone — official follower count could not be updated, please try again later");
  }else{
    var seen={};
    ADS.forEach(function(ad){if(ad.sellerUid===uid)seen[String(ad.id)]=1});
    follows[uid]={name:name||"Seller",seen:seen,savedMs:Date.now(),uid:state.user.uid};
    tsSave("ts-follows",follows);
    delete followerCountCache[uid];
    var accountSaved=false;
    if(fbDb){
      try{
        await fbDb.collection("follows").doc(state.user.uid+"_"+uid)
          .set({uid:state.user.uid,sellerUid:uid,sellerName:name||"Seller",
            createdAt:firebase.firestore.FieldValue.serverTimestamp()});
        accountSaved=true;
      }catch(e){/* Rules rok dein to plain baat, count ka jhoota dawa nahi */}
    }
    toast(accountSaved
      ?"Following "+(name||"seller")+" — new ads will be shown to you here"
      :"Following "+(name||"seller")+" on this phone — official follower count could not be updated, please try again later");
  }
  if(currentRoute().name==="ad")showAd(currentRoute().param,true);
  else if(currentRoute().name==="seller")showSellerPage(uid);
  else renderShops();
}
function checkFollowedSellers(){
  if(!state.user)return;
  var follows=followedSellers(),uids=Object.keys(follows)
    .filter(function(uid){return follows[uid]&&follows[uid].uid===state.user.uid});
  if(!uids.length||!ADS.length)return;
  var changed=false;
  uids.forEach(function(uid){
    var f=follows[uid];f.seen=f.seen||{};
    var fresh=ADS.filter(function(ad){
      return ad.sellerUid===uid&&!ad.sold&&!f.seen[String(ad.id)];
    });
    if(fresh.length&&f.savedMs){
      var msg=(f.name||"A seller you follow")+" posted: "+fresh[0].title;
      toast(msg);
      if(notifSupported()&&Notification.permission==="granted")
        showTrustNotification("Trust Sell — new ad",msg,"trustsell-follow-"+uid,"#/ad/"+fresh[0].id);
    }
    fresh.forEach(function(ad){f.seen[String(ad.id)]=1;changed=true});
  });
  if(changed)tsSave("ts-follows",follows);
}

/* ---- Trending ---- */
function recordAdView(id){
  if(!id)return;
  var views=tsStore("ts-ad-views",{});
  if(!views||typeof views!=="object")views={};
  views[String(id)]=(Number(views[String(id)])||0)+1;
  var keys=Object.keys(views);
  if(keys.length>300)keys.slice(0,keys.length-300).forEach(function(k){delete views[k]});
  tsSave("ts-ad-views",views);
}
function trendingAds(){
  var views=tsStore("ts-ad-views",{});
  return ADS.filter(function(ad){return !ad.sold&&!sellerBlocked(ad.sellerUid)})
    .map(function(ad){
      var score=(Number(views[String(ad.id)])||0)*10
        +(state.favs[ad.id]?25:0)
        +(isFeaturedAd(ad)?30:0)
        +(ad.prevPrice&&ad.price<ad.prevPrice?20:0)
        +(ad.videoURL?8:0)+(ad.live?6:0)
        +Math.max(0,24-Math.min(24,ad.hrs||24));
      return{ad:ad,score:score};
    })
    .sort(function(a,b){return b.score-a.score||a.ad.hrs-b.ad.hrs})
    .slice(0,14).map(function(x){return x.ad});
}
function renderTrending(){
  var box=$("trendingSection");if(!box)return;
  if(isResultsRoute()||state.q||state.cat!=="all"){box.classList.add("hidden");box.innerHTML="";return}
  var list=trendingAds();
  if(list.length<2){box.classList.add("hidden");box.innerHTML="";return}
  box.classList.remove("hidden");
  box.innerHTML='<div class="sec-head"><div><h2>Trending now</h2>'
    +'<p>Ads people are opening and saving most.</p></div></div>'
    +'<div class="row-wrap">'+(list.length>3?'<button type="button" class="row-arrow row-prev" aria-label="Previous ads" onclick="scrollAdRow(this,-1)">&#8249;</button>':'')+'<div class="trending-row">'+list.map(adCardHTML).join("")+'</div>'+(list.length>3?'<button type="button" class="row-arrow row-next" aria-label="More ads" onclick="scrollAdRow(this,1)">&#8250;</button>':'')+'</div>';
  observeCardVideos();
}

/* ---- Seller page: saare ads + member since + follow ---- */
function openSeller(uid){
  if(!uid){toast("Seller page is not available for this ad");return}
  navigate("#/seller/"+encodeURIComponent(uid));
}
function showSellerPage(uid){
  showScreen(null);setActiveNav("");
  $("view-home").classList.add("hidden");$("view-page").classList.remove("hidden");
  ensureProfile(uid,{});
  var shop=SHOPS.filter(function(s){return s.uid===uid})[0]||null;
  var ads=ADS.filter(function(a){return a.sellerUid===uid&&!sellerBlocked(a.sellerUid)})
    .sort(function(a,b){return (a.sold?1:0)-(b.sold?1:0)||a.hrs-b.hrs});
  var first=ads[0]||null;
  var prof=state.sellerProfiles[uid]||{};
  var name=prof.name||(shop&&shop.name)||(first&&first.seller)||"Trust Sell seller";
  var photo=prof.photoURL||(first&&first.sellerPhotoURL)||"";
  var tick=hasVerifiedTick(prof)||(shop&&hasVerifiedTick(shop));
  var member=prof.memberMs?new Date(prof.memberMs).toLocaleDateString("en-GB",{month:"short",year:"numeric"}):"";
  var active=ads.filter(function(a){return !a.sold}).length;
  var own=state.user&&state.user.uid===uid;
  /* Follow sirf Shop account ko (Ahmed 2026-12-23). */
  var isShopSeller=!!shop||(first&&first.accountType==="shop");
  var shopLine="";
  if(shop){
    shopLine='<p class="seller-shop-line"><b>'+esc(shop.name)+'</b> · '+esc(shop.addr||shop.area||shop.city)
      +(shop.timing?" · "+esc(shop.timing):"")+'</p>';
    if(!locIsApprox(shop)){
      var ex=exactLatLng(shop);
      if(ex)shopLine+='<p class="seller-shop-line"><a target="_blank" rel="noopener" href="'+mapsLink(ex.lat,ex.lng)+'">Open shop location in Google Maps</a>'
        +(distLabelFor(shop,"shop")?" · "+esc(distLabelFor(shop,"shop")):"")+'</p>';
    }
  }
  $("pageBody").innerHTML=
    '<section class="seller-hero">'
    +avatarHTML(name,photo,"width:76px;height:76px;font-size:30px")
    +'<div class="seller-hero-main"><h1>'+esc(name)+(tick?" "+verifiedBadge(20):"")+'</h1>'
    +'<p>'+(tick?"Verified by Trust Sell":shop?"Shop on Trust Sell":"Seller on Trust Sell")
    +(member?" · Member since "+esc(member):"")
    +' · '+active+(active===1?" active ad":" active ads")
    +(isShopSeller?' · <span data-follower-count="'+esc(uid)+'">Followers: counting\u2026</span>':"")
    +(isShopSeller
      ?' · ★ Shop Trust Score '+(((prof.ratingCount||(shop&&shop.ratingCount)||0)>0)
        ?'<b>'+trustFromRatings(prof.ratingSum||(shop&&shop.ratingSum),prof.ratingCount||(shop&&shop.ratingCount))+'/100</b>&nbsp;('+(prof.ratingCount||shop.ratingCount)+(((prof.ratingCount||shop.ratingCount)===1)?' rating':' ratings')+')'
        :'<b>New shop</b> — no ratings yet'):"")
    +'</p>'
    +shopLine
    +(own?'<p class="seller-shop-line"><b>Your '+(isShopSeller?'shop':'ads')+' total:</b> Views '
      +ads.reduce(function(t,a){return t+(Number(a.views)||0)},0)
      +' · Contacts '+ads.reduce(function(t,a){return t+(Number(a.contacts)||0)},0)
      +' <span>(only you can see this)</span></p>':"")
    +'<div class="seller-hero-acts">'
    +(own?'<button type="button" class="btn primary" onclick="openProfile()">Your profile</button>'
      :isShopSeller?'<button type="button" class="btn primary" onclick="toggleFollowSeller('+jsArg(uid)+','+jsArg(name)+',this)">'
        +(isFollowingSeller(uid)?"✓ Following":"Follow shop")+'</button>':"")
    +(first&&!own&&!first.sold
      ?'<button type="button" class="btn" onclick="openChat('+jsArg(first.id)+')">Chat with seller</button>':"")
    +'</div>'
    +(isShopSeller&&!own?shopRateHTML(uid):"")
    +'</div></section>'
    +'<section class="block seller-ads"><div class="sec-head"><div><h2>Ads by '+esc(name)+'</h2>'
    +'<p>'+ads.length+(ads.length===1?" ad":" ads")+' · newest first, sold ads at the end.</p></div></div>'
    +(ads.length
      ?'<div class="grid">'+ads.map(adCardHTML).join("")+'</div>'
      :'<div class="empty"><b>No live ads right now</b>'+(isShopSeller?"Follow this shop and new ads will be shown to you here.":"Check back later for new ads from this seller.")+'</div>')
    +'</section>';
  observeCardVideos();
  document.title=name+" — "+(isShopSeller?"Shop":"Seller")+" — Trust Sell";
  loadFollowerCounts([uid]);
}

/* ---- Make Offer ---- */
var offerCtx=null;
function askOffer(adId){
  var ad=ADS.filter(function(a){return String(a.id)===String(adId)})[0];if(!ad)return;
  if(ad.sold){toast("This item is sold — please choose another ad.");return}
  if(state.user&&ad.sellerUid===state.user.uid){toast("This is your own ad");return}
  if(!state.user){
    state.pendingAction={type:"offer",adId:ad.id};
    toast("Log in first to make an offer — it will be saved in your chat");
    openLogin("personal","login");return;
  }
  if(guardAccount("make offers"))return;
  offerCtx={mode:"offer",adId:ad.id,asking:ad.price};
  $("offerTitle").textContent="Make an offer";
  $("offerBody").innerHTML="Asking price is <b>"+rs(ad.price)+"</b> for <b>"+esc(ad.title)
    +"</b>. Send your price — the seller can accept, counter or reject it in chat. "
    +"Payment stays between you and the seller; never pay in advance.";
  $("offerInput").value="";
  $("offerInput").placeholder="e.g. "+Math.max(1,Math.round(ad.price*0.9/10)*10);
  $("offerSendBtn").textContent="Send offer";
  showFormError("offerError","");
  var quick=$("quickOffers");
  if(quick){
    quick.innerHTML=[0.9,0.8,0.7].map(function(p){
      var v=Math.max(1,Math.round(ad.price*p/10)*10);
      return '<button type="button" onclick="document.getElementById(\'offerInput\').value='+v+'">'+rs(v)+'</button>';
    }).join("");
  }
  $("offerBox").classList.add("open");
  setTimeout(function(){$("offerInput").focus()},60);
}
function askCounterOffer(offerId,buyerAmount){
  offerCtx={mode:"counter",offerId:offerId,asking:buyerAmount};
  $("offerTitle").textContent="Counter offer";
  $("offerBody").innerHTML="Buyer offered <b>"+rs(buyerAmount)
    +"</b>. Write the price you can accept — it will be saved in this chat.";
  $("offerInput").value="";
  $("offerInput").placeholder="e.g. "+Math.max(1,Math.round(buyerAmount*1.1/10)*10);
  $("offerSendBtn").textContent="Send counter offer";
  showFormError("offerError","");
  var quick=$("quickOffers");if(quick)quick.innerHTML="";
  $("offerBox").classList.add("open");
  setTimeout(function(){$("offerInput").focus()},60);
}
function closeOffer(){
  var b=$("offerBox");if(b)b.classList.remove("open");
  offerCtx=null;
}
async function submitOffer(){
  if(!offerCtx)return;
  var amount=Math.round(Number($("offerInput").value)||0);
  if(!amount||amount<1){
    showFormError("offerError","Write your offer price in rupees.");
    $("offerInput").focus();return;
  }
  var btn=$("offerSendBtn");btn.disabled=true;
  try{
    if(offerCtx.mode==="counter"){
      await respondOffer(offerCtx.offerId,"counter",amount,btn);
      closeOffer();
    }else{
      var adId=offerCtx.adId;
      closeOffer();
      await openChat(adId,amount);
    }
  }catch(err){
    showFormError("offerError",fbErrorMessage(err,"firestore"));
  }finally{btn.disabled=false}
}
function offerResponseFor(offerId){
  var msgs=state.currentMessages||[],found=null;
  msgs.forEach(function(m){
    if(m.type==="offer-response"&&String(m.offerId)===String(offerId))found=m;
  });
  return found;
}
async function respondOffer(offerId,status,amount,btn){
  if(guardAccount("send messages"))return;
  if(!state.user||!state.chatId){toast("Open the chat first");return}
  if(btn)btn.disabled=true;
  try{
    var label=status==="accepted"?"Offer accepted at "+rs(amount)
      :status==="rejected"?"Offer rejected":"Counter offer: "+rs(amount);
    await addChatMessage({type:"offer-response",offerId:String(offerId),status:status,
      amount:Number(amount)||0,text:label},label);
    toast(label+" — saved in this chat");
    renderChatMessages();
  }catch(err){
    var message=fbErrorMessage(err,"firestore");setFbStatus(message,"err");toast(message);
    if(btn&&document.body.contains(btn))btn.disabled=false;
    throw err;
  }
}

/* ---- Google prompt card (upar side par, band kar sakte hain) ----
   Asal Google One Tap ke liye Google ka OAuth Client ID chahiye jo
   is code mein nahi hai; ye card wahi kaam karta hai — ek tap par
   maujooda Continue with Google login khulta hai. Band karne par
   kuch din dobara nahi aata. */
function hideGooglePrompt(){
  var box=$("googlePrompt");if(box){box.classList.add("hidden");box.innerHTML=""}
}
function dismissGooglePrompt(){
  tsSave("ts-google-prompt-dismissed",Date.now());
  hideGooglePrompt();
}
function scheduleGooglePrompt(){
  setTimeout(function(){
    if(state.user||readCachedUser())return;
    if(isInAppBrowser())return;
    var route=currentRoute().name;
    if(route!=="home")return;
    var dismissed=Number(tsStore("ts-google-prompt-dismissed",0))||0;
    if(dismissed&&Date.now()-dismissed<3*24*3600*1000)return;
    var box=$("googlePrompt");if(!box)return;
    box.innerHTML='<button type="button" class="google-prompt-x" onclick="dismissGooglePrompt()" aria-label="Close">×</button>'
      +'<div class="google-prompt-head">'
      +'<svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>'
      +'<span><b>Sign in to Trust Sell</b><small>Chat with sellers and post ads faster.</small></span></div>'
      +'<button type="button" class="btn google-btn google-prompt-btn" onclick="hideGooglePrompt();signInWithGoogle(\'personal\',this)">Continue with Google</button>'
      +'<button type="button" class="google-prompt-later" onclick="dismissGooglePrompt()">Not now</button>';
    box.classList.remove("hidden");
    /* Ahmed 2026-12-25: popup cards dhak kar khada na rahe —
       14 second mein khud band, aur user neeche scroll kare to
       foran band. Dobara tang nahi karta. */
    setTimeout(function(){hideGooglePrompt()},14000);
    var onScroll=function(){
      if(window.scrollY>520){hideGooglePrompt();window.removeEventListener("scroll",onScroll)}
    };
    window.addEventListener("scroll",onScroll,{passive:true});
  },6000);
}
document.addEventListener("click",function(e){
  if(e.target&&e.target.id==="offerBox")closeOffer();
});


/* ================= init ================= */
$("year").textContent=new Date().getFullYear();
$("sCat").innerHTML=CATS.filter(function(c){return c.id!=="all"}).map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+'</option>'}).join("");
function syncCatSearch(){var i=$("sCatSearch"),s=$("sCat");if(i&&s)i.value=catById(s.value).name}
syncCatSearch();renderSellCats();renderSellSpecs();
loadFavs();
var cachedUser=readCachedUser();
if(cachedUser){state.user=cachedUser;state.loginType=cachedUser.type||"personal";
  state.shopPin=cachedUser.pin||null;
  if(cachedUser.city&&CITIES[cachedUser.city])state.city=cachedUser.city;
  $("sellerBtn").textContent=((cachedUser.name||"Account").split(" ")[0]+" \u2713");}
try{var __ac=JSON.parse(localStorage.getItem("ts-ads-cache-v1")||"[]");if(__ac&&__ac.length){REAL_ADS=__ac;syncAds()}}catch(e){}
/* Admin seedha khule to panel PEHLE dikhao — home ki saari rendering
   pehle karne se admin khaali/der se aata tha (Ahmed 2026-12-22). */
if(currentRoute().name==="admin"){applyRoute();ensureFirebase().catch(function(){})}
renderTrust();renderPromoSlots();renderCats();renderAds();renderShops();renderHeaderAvatar();renderNotifPrompt();if(currentRoute().name!=="admin")applyRoute();initServiceWorker();initInstallApp();updateHelpPill();syncSortUI();updateLocMini();scheduleAutoLocation();renderRecentSearches();renderTrending();scheduleGooglePrompt();initPosterCycle();
/* Home banner 4 slides (Ahmed 2026-12-23): ek jagah automatic
   badalte hain, har 5.5 second. Hover/touch/focus par pause, dots
   aur arrows se khud bhi badal sakte hain. Admin custom banner ho
   to slides nahi chalte. Reduced-motion par auto nahi chalta. */
var tsBannerIdx=0,tsBannerPaused=false,tsBannerUserPaused=false;
function tsBannerShow(i){
  var slides=document.querySelectorAll("#tsSlides .ts-slide");
  var dots=document.querySelectorAll(".ts-dot");
  if(!slides.length)return;
  tsBannerIdx=((i%slides.length)+slides.length)%slides.length;
  slides.forEach(function(sl,k){
    sl.classList.toggle("active",k===tsBannerIdx);
    sl.setAttribute("aria-hidden",k===tsBannerIdx?"false":"true");
  });
  dots.forEach(function(d,k){d.classList.toggle("active",k===tsBannerIdx)});
}
function tsBannerGo(i){tsBannerShow(i)}
function tsBannerStep(d){tsBannerShow(tsBannerIdx+d)}
function tsBannerTogglePlay(){
  tsBannerUserPaused=!tsBannerUserPaused;
  var b=$("tsPlayPause");if(!b)return;
  b.innerHTML=tsBannerUserPaused?"&#9654;":"&#10074;&#10074;";
  b.setAttribute("aria-label",tsBannerUserPaused?"Play banner":"Pause banner");
  b.title=tsBannerUserPaused?"Play":"Pause";
  b.classList.toggle("paused",tsBannerUserPaused);
}
function initPosterCycle(){
  try{
    var poster=$("homePoster");if(!poster||!$("tsSlides"))return;
    ["mouseenter","touchstart","focusin"].forEach(function(ev){
      poster.addEventListener(ev,function(){tsBannerPaused=true},{passive:true})});
    ["mouseleave","touchend","focusout"].forEach(function(ev){
      poster.addEventListener(ev,function(){tsBannerPaused=false},{passive:true})});
    /* Mobile swipe: ungli left/right ghaseeto to slide badle.
       Sirf horizontal harkat par, page scroll nahi rukta. */
    var tsTouchX=null,tsTouchY=null;
    poster.addEventListener("touchstart",function(e){
      var t=e.changedTouches&&e.changedTouches[0];
      if(t){tsTouchX=t.clientX;tsTouchY=t.clientY}
    },{passive:true});
    poster.addEventListener("touchend",function(e){
      var t=e.changedTouches&&e.changedTouches[0];
      if(!t||tsTouchX===null)return;
      var dx=t.clientX-tsTouchX,dy=t.clientY-tsTouchY;
      tsTouchX=null;tsTouchY=null;
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)tsBannerStep(dx<0?1:-1);
    },{passive:true});
    if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    setInterval(function(){
      if(tsBannerPaused||tsBannerUserPaused||document.hidden)return;
      var p=$("homePoster");
      if(!p||p.classList.contains("has-custom"))return;
      if(currentRoute().name!=="home")return;
      tsBannerShow(tsBannerIdx+1);
    },5500);
  }catch(e){}
}
/* SEO SearchAction / shared search link: #/?q=mobile ya ?q=mobile */
(function(){
  var q="";
  try{
    q=new URLSearchParams(location.search).get("q")||"";
    if(!q){var m=String(location.hash||"").match(/[?&]q=([^&]+)/);if(m)q=decodeURIComponent(m[1].replace(/\+/g," "))}
  }catch(e){}
  if(q&&currentRoute().name==="home"){
    replaceHash(resultsRoute("all",q.trim()));
    applyRoute();
  }
})();
/* Home pehle render ho chuka hai; Firebase foran background mein load hota
   hai (scripts head se preload bhi hote hain) taake yaad rakha hua login,
   profile aur ads bina intezar ke aa jayen. */
ensureFirebase().catch(function(err){
  state.authResolved=true;
  showAdsConnectError("Could not connect. Check your internet and tap Retry.");
  if(["profile","sell","chats","chat","login","signup","admin"].indexOf(currentRoute().name)>=0)applyRoute();
});
