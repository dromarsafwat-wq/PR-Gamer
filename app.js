/**
 * فريش مارت برو v5 — Global-Level Concepts
 * Digital Kitchen Twin • Multi-Objective Optimizer • Taste DNA
 * Household Conflict Resolver • Self-Correcting Subscription • Provenance
 */

const products = [
  {id:1,name:"مانجو يمني فاخر",price:14,oldPrice:18,category:"فواكه",image:"https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",rating:4.9,reviews:128,stock:45,unit:"كجم",badge:"عرض",organic:true,local:false,farm:"مزارع تهامة",harvest:"منذ يومين",distanceKm:420,ecoScore:82,shelfDays:5,ripeness:{current:65,idealIn:2},carbonKg:1.8,farmerShare:42,peakFlavorIn:3,peakBoost:18,glycemic:55,taste:{sweet:8,bitter:1,crunch:3,acid:4},tags:["حلو","عصير"],suitable:["kids","athletes"],nutrition:{calories:60,vitaminC:36,fiber:3,iron:0.2,protein:0.8,potassium:168},story:"يُقطف من أشجار معمرة في تهامة، ويصل خلال 48 ساعة.",description:"مانجو يمني طازج."},
  {id:2,name:"توت أسود عضوي",price:9,oldPrice:11,category:"فواكه",image:"https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=600&q=80",rating:4.7,reviews:89,stock:12,unit:"علبة",badge:"كمية محدودة",organic:true,local:false,farm:"مزارع عضوية - القصيم",harvest:"اليوم",distanceKm:180,ecoScore:91,shelfDays:3,ripeness:{current:85,idealIn:0},carbonKg:0.9,farmerShare:48,peakFlavorIn:0,peakBoost:0,glycemic:25,taste:{sweet:6,bitter:2,crunch:2,acid:5},tags:["مضادات أكسدة"],suitable:["diabetes","kids","athletes"],nutrition:{calories:43,vitaminC:35,fiber:5,iron:0.6,protein:1.4,potassium:162},story:"يُزرع بدون مبيدات ويُحصد يدوياً عند اكتمال اللون.",description:"توت أسود عضوي."},
  {id:3,name:"برتقال فالنسيا",price:7,oldPrice:null,category:"فواكه",image:"https://images.unsplash.com/photo-1547514701-4278210176eb?auto=format&fit=crop&w=600&q=80",rating:4.8,reviews:215,stock:80,unit:"كجم",badge:null,organic:false,local:true,farm:"مزارع الأحساء",harvest:"منذ 3 أيام",distanceKm:65,ecoScore:78,shelfDays:10,ripeness:{current:70,idealIn:1},carbonKg:0.6,farmerShare:55,peakFlavorIn:1,peakBoost:12,glycemic:40,taste:{sweet:7,bitter:1,crunch:2,acid:6},tags:["فيتامين سي"],suitable:["kids","athletes","pregnancy"],nutrition:{calories:47,vitaminC:92,fiber:2.4,iron:0.1,protein:0.9,potassium:181},story:"من واحات الأحساء، رحلة قصيرة تحافظ على العصارة.",description:"برتقال فالنسيا عصيري."},
  {id:4,name:"عنب أخضر بدون بذور",price:11,oldPrice:14,category:"فواكه",image:"https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80",rating:4.6,reviews:67,stock:30,unit:"كجم",badge:"عرض",organic:true,local:false,farm:"مزارع الطائف",harvest:"منذ يوم",distanceKm:290,ecoScore:85,shelfDays:6,ripeness:{current:75,idealIn:1},carbonKg:1.1,farmerShare:40,peakFlavorIn:2,peakBoost:10,glycemic:45,taste:{sweet:7,bitter:0,crunch:7,acid:3},tags:["مقرمش"],suitable:["kids"],nutrition:{calories:69,vitaminC:4,fiber:0.9,iron:0.4,protein:0.7,potassium:191},story:"عنب جبلي من الطائف، قوام مقرمش مميز.",description:"عنب أخضر مقرمش."},
  {id:5,name:"فراولة طازجة",price:12.5,oldPrice:15,category:"فواكه",image:"https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80",rating:4.9,reviews:342,stock:25,unit:"علبة",badge:"الأكثر مبيعاً",organic:true,local:true,farm:"مزارع الخرج",harvest:"اليوم",distanceKm:45,ecoScore:94,shelfDays:3,ripeness:{current:90,idealIn:0},carbonKg:0.7,farmerShare:52,peakFlavorIn:0,peakBoost:5,glycemic:25,taste:{sweet:8,bitter:0,crunch:3,acid:4},tags:["فيتامين سي"],suitable:["kids","athletes","pregnancy"],nutrition:{calories:32,vitaminC:98,fiber:2,iron:0.4,protein:0.7,potassium:153},story:"تُقطف فجراً وتصل في نفس اليوم.",description:"فراولة حمراء طازجة."},
  {id:6,name:"أفوكادو هاس",price:8.5,oldPrice:null,category:"خضروات",image:"https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80",rating:4.7,reviews:156,stock:40,unit:"حبة",badge:null,organic:true,local:false,farm:"مزارع مستوردة",harvest:"منذ 4 أيام",distanceKm:1200,ecoScore:71,shelfDays:5,ripeness:{current:40,idealIn:3},carbonKg:2.4,farmerShare:35,peakFlavorIn:3,peakBoost:22,glycemic:10,taste:{sweet:2,bitter:1,crunch:1,acid:1},tags:["دهون صحية"],suitable:["diabetes","athletes","pregnancy"],nutrition:{calories:160,vitaminC:10,fiber:7,iron:0.6,protein:2,potassium:485},story:"يُختار عند درجة نضج تسمح بالوصول مثالي.",description:"أفوكادو هاس كريمي."},
  {id:7,name:"طماطم كرزية",price:6,oldPrice:7.5,category:"خضروات",image:"https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",rating:4.5,reviews:94,stock:55,unit:"علبة",badge:"عرض",organic:false,local:true,farm:"مزارع القصيم",harvest:"منذ يومين",distanceKm:175,ecoScore:88,shelfDays:7,ripeness:{current:80,idealIn:0},carbonKg:0.5,farmerShare:50,peakFlavorIn:0,peakBoost:0,glycemic:15,taste:{sweet:5,bitter:0,crunch:6,acid:5},tags:["سلطة"],suitable:["diabetes","kids","athletes","pregnancy"],nutrition:{calories:18,vitaminC:23,fiber:1.2,iron:0.3,protein:0.9,potassium:237},story:"طماطم صغيرة حلوة من القصيم.",description:"طماطم كرزية حلوة."},
  {id:8,name:"موز إكوادوري",price:5.5,oldPrice:null,category:"فواكه",image:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",rating:4.8,reviews:203,stock:100,unit:"كجم",badge:null,organic:false,local:false,farm:"مزارع إكوادور",harvest:"منذ أسبوع",distanceKm:3500,ecoScore:65,shelfDays:6,ripeness:{current:55,idealIn:2},carbonKg:1.9,farmerShare:28,peakFlavorIn:2,peakBoost:15,glycemic:50,taste:{sweet:8,bitter:0,crunch:2,acid:2},tags:["طاقة"],suitable:["athletes","kids"],nutrition:{calories:89,vitaminC:15,fiber:2.6,iron:0.3,protein:1.1,potassium:358},story:"يُشحن في درجة حرارة محكمة للحفاظ على النشا.",description:"موز طازج."},
  {id:9,name:"خيار بلدي",price:4,oldPrice:null,category:"خضروات",image:"https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=600&q=80",rating:4.4,reviews:78,stock:60,unit:"كجم",badge:null,organic:true,local:true,farm:"مزارع الرياض",harvest:"اليوم",distanceKm:25,ecoScore:96,shelfDays:8,ripeness:{current:95,idealIn:0},carbonKg:0.3,farmerShare:62,peakFlavorIn:0,peakBoost:0,glycemic:15,taste:{sweet:2,bitter:0,crunch:8,acid:3},tags:["مرطب"],suitable:["diabetes","kids","athletes","pregnancy","kidney"],nutrition:{calories:15,vitaminC:5,fiber:0.5,iron:0.3,protein:0.7,potassium:147},story:"من مزارع قريبة جداً حول الرياض.",description:"خيار بلدي طازج."},
  {id:10,name:"أناناس طازج",price:13,oldPrice:16,category:"فواكه",image:"https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80",rating:4.8,reviews:112,stock:18,unit:"حبة",badge:"عرض",organic:false,local:false,farm:"مزارع مختارة",harvest:"منذ 5 أيام",distanceKm:1800,ecoScore:70,shelfDays:5,ripeness:{current:60,idealIn:2},carbonKg:2.1,farmerShare:33,peakFlavorIn:2,peakBoost:14,glycemic:50,taste:{sweet:8,bitter:0,crunch:4,acid:6},tags:["هضم"],suitable:["athletes"],nutrition:{calories:50,vitaminC:79,fiber:1.4,iron:0.3,protein:0.5,potassium:109},story:"يُختار عند درجة نضج متوسطة ليكتمل في الطريق.",description:"أناناس حلو."},
  {id:11,name:"فلفل ملون",price:9.5,oldPrice:null,category:"خضروات",image:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80",rating:4.6,reviews:65,stock:35,unit:"كجم",badge:null,organic:true,local:true,farm:"مزارع الخرج",harvest:"منذ يوم",distanceKm:48,ecoScore:90,shelfDays:9,ripeness:{current:88,idealIn:0},carbonKg:0.55,farmerShare:58,peakFlavorIn:0,peakBoost:0,glycemic:15,taste:{sweet:4,bitter:1,crunch:7,acid:3},tags:["فيتامين سي"],suitable:["diabetes","athletes","pregnancy","kids"],nutrition:{calories:31,vitaminC:213,fiber:2.1,iron:0.4,protein:1,potassium:211},story:"ثلاثة ألوان من نفس المزرعة لضمان التناسق.",description:"فلفل ملون."},
  {id:12,name:"كيوي أخضر",price:10,oldPrice:12,category:"فواكه",image:"https://images.unsplash.com/photo-1585059895524-72359e0618f2?auto=format&fit=crop&w=600&q=80",rating:4.7,reviews:91,stock:22,unit:"كجم",badge:"جديد",organic:true,local:false,farm:"مزارع نيوزيلندا",harvest:"منذ أسبوع",distanceKm:14000,ecoScore:74,shelfDays:8,ripeness:{current:50,idealIn:3},carbonKg:2.8,farmerShare:30,peakFlavorIn:3,peakBoost:16,glycemic:50,taste:{sweet:5,bitter:1,crunch:3,acid:7},tags:["فيتامين سي"],suitable:["athletes","kids","pregnancy"],nutrition:{calories:61,vitaminC:154,fiber:3,iron:0.3,protein:1.1,potassium:312},story:"يُشحن بارداً ويُنضج تدريجياً بعد الوصول.",description:"كيوي غني بفيتامين سي."}
];

const IDEAL = {vitaminC:100,fiber:25,iron:10,potassium:3500,protein:50};

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem("fm_v5_cart")||"[]");
let wishlist = JSON.parse(localStorage.getItem("fm_wish")||"[]");
let compareList = JSON.parse(localStorage.getItem("fm_compare")||"[]");
let family = JSON.parse(localStorage.getItem("fm_v5_family")||JSON.stringify({
  members: [
    {id:1, name:"أنت", role:"primary", prefs:{sweet:6,bitter:3,crunch:5,acid:4}, restrictions:[], goals:["health"]},
    {id:2, name:"الابن", role:"child", prefs:{sweet:9,bitter:1,crunch:7,acid:3}, restrictions:["no_bitter"], goals:["kids"]}
  ]
}));
let kitchen = JSON.parse(localStorage.getItem("fm_v5_kitchen")||JSON.stringify({
  // Digital Kitchen Twin - simulated current inventory
  items: [
    {productId:9, qty:0.4, expiresIn:5, status:"good"},
    {productId:3, qty:1.2, expiresIn:7, status:"good"},
    {productId:6, qty:2, expiresIn:2, status:"ripening"}
  ]
}));
let objectives = JSON.parse(localStorage.getItem("fm_v5_obj")||JSON.stringify({
  health:40, budget:25, waste:20, sustainability:10, taste:5
}));
let tasteDNA = JSON.parse(localStorage.getItem("fm_v5_taste")||JSON.stringify({
  sweet:6, bitter:3, crunch:5, acid:4, samples:0
}));
let condition = localStorage.getItem("fm_condition")||"none";
let greenPoints = parseInt(localStorage.getItem("fm_green")||"0");
let history = JSON.parse(localStorage.getItem("fm_history")||JSON.stringify({
  weeks:[
    {consumed:{vitaminC:70,fiber:18,iron:6,potassium:2200,protein:35},wasted:[{id:1,qty:0.8},{id:6,qty:1}]},
    {consumed:{vitaminC:85,fiber:20,iron:7,potassium:2500,protein:40},wasted:[{id:5,qty:0.5}]},
    {consumed:{vitaminC:60,fiber:15,iron:5,potassium:1800,protein:30},wasted:[{id:1,qty:1.2},{id:8,qty:0.6}]},
    {consumed:{vitaminC:90,fiber:22,iron:8,potassium:2800,protein:42},wasted:[]}
  ],
  totalWasteCost:47.5
}));
let currentCategory="الكل", currentFilters={organic:false,local:false,lowCal:false,lowCarbon:false}, searchQuery="";

document.addEventListener("DOMContentLoaded",()=>{
  renderProducts(); updateCartUI(); updateWishlistUI(); updateCompareUI();
  updateGreenPointsUI(); updateFamilyBadge(); setupEvents(); checkDark();
  renderWhatsFresh(); renderKitchenTwin(); renderObjectives(); renderTasteDNA();
  renderNutritionGap();
});

function setupEvents(){
  document.getElementById("searchInput")?.addEventListener("input",e=>{searchQuery=e.target.value.trim();renderProducts();});
  document.querySelectorAll(".cat-chip").forEach(chip=>chip.addEventListener("click",()=>{
    document.querySelectorAll(".cat-chip").forEach(c=>c.classList.remove("active"));
    chip.classList.add("active"); currentCategory=chip.dataset.cat; renderProducts();
  }));
  document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{
    const k=btn.dataset.filter; currentFilters[k]=!currentFilters[k];
    btn.classList.toggle("active",currentFilters[k]); renderProducts();
  }));
  document.getElementById("darkToggle")?.addEventListener("click",toggleDark);
  document.getElementById("cartOverlay")?.addEventListener("click",closeCart);
}

// ===== DIGITAL KITCHEN TWIN =====
function renderKitchenTwin(){
  const el=document.getElementById("kitchenTwinPanel"); if(!el) return;
  const items = kitchen.items.map(it=>{
    const p=products.find(x=>x.id===it.productId);
    if(!p) return null;
    const urgency = it.expiresIn<=2 ? "text-red-600" : it.expiresIn<=4 ? "text-amber-600" : "text-green-600";
    return {p, ...it, urgency};
  }).filter(Boolean);

  el.innerHTML = `<div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-gray-100 dark:border-slate-700">
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold text-lg">التوأم الرقمي للمطبخ</h3>
      <button onclick="simulateDeliveryConfirm()" class="text-xs bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full font-bold">تأكيد توصيل تجريبي</button>
    </div>
    <p class="text-xs text-gray-500 mb-4">ما يوجد حالياً في ثلاجتك (محاكاة) — الاقتراحات تُحسب بناءً عليه</p>
    ${items.length ? `<div class="space-y-2 mb-4">${items.map(it=>`
      <div class="flex items-center gap-2 p-2 rounded-xl bg-gray-50 dark:bg-slate-900">
        <img src="${it.p.image}" class="w-9 h-9 rounded-lg object-cover">
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium truncate">${it.p.name}</p>
          <p class="text-[10px] ${it.urgency}">متبقي ≈ ${it.expiresIn} يوم • ${it.qty} ${it.p.unit}</p>
        </div>
        <span class="text-[10px] px-2 py-0.5 rounded-full ${it.status==='ripening'?'bg-amber-100 text-amber-700':'bg-green-100 text-green-700'}">${it.status==='ripening'?'ينضج':'جيد'}</span>
      </div>`).join("")}</div>
      <p class="text-[11px] text-indigo-600 font-medium">💡 النظام يعطي أولوية لاستخدام ما سيفسد قريباً في الوصفات والصناديق</p>`
    : `<p class="text-sm text-gray-500">المطبخ فارغ حالياً — اطلب وأكد الاستلام لبناء التوأم</p>`}
  </div>`;
}

function simulateDeliveryConfirm(){
  // Add current cart items into kitchen twin with predicted expiry
  cart.forEach(item=>{
    const existing = kitchen.items.find(k=>k.productId===item.id);
    const p = products.find(x=>x.id===item.id);
    const expiresIn = p ? Math.max(1, p.shelfDays - 1) : 5;
    if(existing){ existing.qty += item.qty; existing.expiresIn = Math.min(existing.expiresIn, expiresIn); }
    else kitchen.items.push({productId:item.id, qty:item.qty, expiresIn, status: (p&&p.ripeness.current<60)?'ripening':'good'});
  });
  localStorage.setItem("fm_v5_kitchen", JSON.stringify(kitchen));
  renderKitchenTwin();
  showToast("تم تحديث التوأم الرقمي للمطبخ بعد تأكيد التوصيل");
}

function getExpiringSoon(){
  return kitchen.items.filter(it=>it.expiresIn<=3).map(it=>{
    const p=products.find(x=>x.id===it.productId);
    return p ? {...it, p} : null;
  }).filter(Boolean);
}

// ===== MULTI-OBJECTIVE OPTIMIZER =====
function renderObjectives(){
  const el=document.getElementById("objectivesPanel"); if(!el) return;
  const keys = [
    {k:"health", label:"صحة", color:"bg-green-500"},
    {k:"budget", label:"ميزانية", color:"bg-blue-500"},
    {k:"waste", label:"تقليل هدر", color:"bg-amber-500"},
    {k:"sustainability", label:"استدامة", color:"bg-emerald-500"},
    {k:"taste", label:"طعم", color:"bg-pink-500"}
  ];
  el.innerHTML = `<div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-gray-100 dark:border-slate-700">
    <h3 class="font-bold text-lg mb-1">محرك الأهداف المتعددة</h3>
    <p class="text-xs text-gray-500 mb-4">حرّك الأوزان — المجموع يُعدَّل تلقائياً إلى 100%</p>
    <div class="space-y-3 mb-4">${keys.map(o=>`
      <div>
        <div class="flex justify-between text-xs mb-1"><span>${o.label}</span><span class="font-bold" id="objVal_${o.k}">${objectives[o.k]}%</span></div>
        <input type="range" min="0" max="60" value="${objectives[o.k]}" class="w-full accent-green-600"
          oninput="updateObjective('${o.k}', this.value)">
      </div>`).join("")}</div>
    <button onclick="runMultiObjectiveCart()" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl text-sm">ابنِ سلة محسّنة حسب الأوزان</button>
  </div>`;
}

function updateObjective(key, val){
  objectives[key] = parseInt(val);
  // Normalize to ~100
  const total = Object.values(objectives).reduce((a,b)=>a+b,0) || 1;
  Object.keys(objectives).forEach(k=> objectives[k] = Math.round((objectives[k]/total)*100));
  // Fix rounding
  const diff = 100 - Object.values(objectives).reduce((a,b)=>a+b,0);
  objectives.health = Math.max(0, objectives.health + diff);
  localStorage.setItem("fm_v5_obj", JSON.stringify(objectives));
  Object.keys(objectives).forEach(k=>{
    const el=document.getElementById("objVal_"+k); if(el) el.textContent=objectives[k]+"%";
  });
}

function scoreProductForObjectives(p){
  // Higher is better for each dimension then weighted
  const healthScore = (p.nutrition.vitaminC/200 + p.nutrition.fiber/10 + p.nutrition.iron/1) * 30;
  const budgetScore = Math.max(0, 20 - p.price) * 2; // cheaper better
  const wasteScore = p.shelfDays * 3 + (kitchen.items.find(k=>k.productId===p.id) ? -10 : 0); // longer shelf + not already having lots
  const sustainScore = p.ecoScore/5 + (p.local?8:0) + (p.organic?5:0) - p.carbonKg*2;
  const tasteScore = tasteMatchScore(p) * 3;
  return (
    healthScore * (objectives.health/100) +
    budgetScore * (objectives.budget/100) +
    wasteScore * (objectives.waste/100) +
    sustainScore * (objectives.sustainability/100) +
    tasteScore * (objectives.taste/100)
  );
}

function runMultiObjectiveCart(){
  cart = [];
  const scored = products.map(p=>({p, score: scoreProductForObjectives(p)}))
    .sort((a,b)=>b.score-a.score);
  // Take top diversified
  const picked = [];
  const cats = new Set();
  for(const s of scored){
    if(picked.length>=6) break;
    if(cats.has(s.p.category) && picked.length>=3) continue;
    picked.push(s);
    cats.add(s.p.category);
  }
  // Prefer using expiring kitchen items in reasoning
  const expiring = getExpiringSoon();
  cart = picked.map(({p,score})=>{
    let reason = `درجة ${score.toFixed(1)} حسب أوزانك`;
    if(expiring.find(e=>e.productId===p.id)) reason += " • موجود عندك وسينتهي قريباً";
    return {id:p.id, qty: family.members.length>=3?1.5:1, name:p.name, price:p.price, image:p.image, unit:p.unit,
      nutrition:p.nutrition, shelfDays:p.shelfDays, carbonKg:p.carbonKg, farmerShare:p.farmerShare, reason};
  });
  saveCart(); updateCartUI(); openCart();
  showToast("تم بناء سلة محسّنة حسب أوزان الأهداف");
}

// ===== TASTE DNA =====
function tasteMatchScore(p){
  if(!p.taste) return 5;
  const d = Math.abs(p.taste.sweet-tasteDNA.sweet) + Math.abs(p.taste.bitter-tasteDNA.bitter)*1.2
    + Math.abs(p.taste.crunch-tasteDNA.crunch) + Math.abs(p.taste.acid-tasteDNA.acid);
  return Math.max(0, 10 - d/2);
}

function renderTasteDNA(){
  const el=document.getElementById("tasteDNAPanel"); if(!el) return;
  el.innerHTML = `<div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-gray-100 dark:border-slate-700">
    <h3 class="font-bold text-lg mb-1">بصمة الطعم (Taste DNA)</h3>
    <p class="text-xs text-gray-500 mb-4">تتعلم من اختياراتك • العينات: ${tasteDNA.samples}</p>
    <div class="grid grid-cols-2 gap-3 text-sm mb-3">
      <div><span class="text-gray-500">حلاوة</span><div class="font-bold">${tasteDNA.sweet}/10</div></div>
      <div><span class="text-gray-500">مرارة</span><div class="font-bold">${tasteDNA.bitter}/10</div></div>
      <div><span class="text-gray-500">قرمشة</span><div class="font-bold">${tasteDNA.crunch}/10</div></div>
      <div><span class="text-gray-500">حموضة</span><div class="font-bold">${tasteDNA.acid}/10</div></div>
    </div>
    <p class="text-[11px] text-gray-500">كل إضافة للسلة تُحدّث البصمة تدريجياً وتؤثر على الترتيب والاقتراحات.</p>
  </div>`;
}

function learnTasteFromProduct(p){
  if(!p.taste) return;
  const a = 0.15; // learning rate
  tasteDNA.sweet = Math.round((tasteDNA.sweet*(1-a) + p.taste.sweet*a)*10)/10;
  tasteDNA.bitter = Math.round((tasteDNA.bitter*(1-a) + p.taste.bitter*a)*10)/10;
  tasteDNA.crunch = Math.round((tasteDNA.crunch*(1-a) + p.taste.crunch*a)*10)/10;
  tasteDNA.acid = Math.round((tasteDNA.acid*(1-a) + p.taste.acid*a)*10)/10;
  tasteDNA.samples++;
  localStorage.setItem("fm_v5_taste", JSON.stringify(tasteDNA));
  renderTasteDNA();
}

// ===== HOUSEHOLD CONFLICT =====
function detectConflicts(productId){
  const p = products.find(x=>x.id===productId);
  if(!p||!p.taste) return [];
  const conflicts = [];
  family.members.forEach(m=>{
    if(m.restrictions?.includes("no_bitter") && p.taste.bitter>=4){
      conflicts.push({member:m.name, issue:`${m.name} يتجنب المرارة`});
    }
    if(m.role==="child" && p.taste.acid>=7){
      conflicts.push({member:m.name, issue:`الحموضة عالية بالنسبة لـ ${m.name}`});
    }
  });
  return conflicts;
}

// ===== NUTRITION GAP (kept) =====
function getAverageIntake(){
  const weeks=history.weeks||[];
  if(!weeks.length) return {vitaminC:0,fiber:0,iron:0,potassium:0,protein:0};
  const sum={vitaminC:0,fiber:0,iron:0,potassium:0,protein:0};
  weeks.forEach(w=>Object.keys(sum).forEach(k=>sum[k]+=(w.consumed[k]||0)));
  Object.keys(sum).forEach(k=>sum[k]=Math.round(sum[k]/weeks.length));
  return sum;
}
function getGaps(){
  const avg=getAverageIntake(); const gaps={}; const members=family.members?.length||2;
  Object.keys(IDEAL).forEach(k=>{
    const target=IDEAL[k]*members; const current=avg[k];
    const pct=Math.round((current/target)*100);
    gaps[k]={current,target,pct};
  });
  return gaps;
}
function renderNutritionGap(){
  const el=document.getElementById("nutritionGapPanel"); if(!el) return;
  const gaps=getGaps();
  const labels={vitaminC:"فيتامين سي",fiber:"الألياف",iron:"الحديد",potassium:"البوتاسيوم",protein:"البروتين"};
  el.innerHTML=`<div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-gray-100 dark:border-slate-700">
    <h3 class="font-bold text-lg mb-3">الفجوة الغذائية</h3>
    <div class="space-y-2">${Object.entries(gaps).map(([k,g])=>`
      <div class="flex justify-between text-xs mb-0.5"><span>${labels[k]}</span><span class="font-bold ${g.pct<70?"text-red-500":g.pct<90?"text-amber-500":"text-green-600"}">${g.pct}%</span></div>
      <div class="h-1.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden mb-2"><div class="h-full rounded-full ${g.pct<70?"bg-red-500":g.pct<90?"bg-amber-500":"bg-green-500"}" style="width:${Math.min(100,g.pct)}%"></div></div>
    `).join("")}</div>
  </div>`;
}

// ===== CORE RENDER / CART =====
function nutritionPerRiyal(p){ return Math.round(((p.nutrition.vitaminC*0.35+p.nutrition.fiber*6+p.nutrition.protein*4)/p.price)*10)/10; }
function ripenessLabel(r){ if(r>=85) return {text:"جاهز اليوم",color:"bg-green-500"}; if(r>=60) return {text:"يقترب",color:"bg-amber-500"}; return {text:"ينضج",color:"bg-orange-500"}; }

function getFiltered(){
  return products.filter(p=>{
    const matchCat=currentCategory==="الكل"||p.category===currentCategory;
    const matchSearch=!searchQuery||p.name.includes(searchQuery)||(p.tags||[]).some(t=>t.includes(searchQuery));
    const matchOrg=!currentFilters.organic||p.organic;
    const matchLocal=!currentFilters.local||p.local;
    const matchCal=!currentFilters.lowCal||p.nutrition.calories<50;
    const matchCarbon=!currentFilters.lowCarbon||p.carbonKg<1;
    return matchCat&&matchSearch&&matchOrg&&matchLocal&&matchCal&&matchCarbon;
  }).sort((a,b)=>tasteMatchScore(b)-tasteMatchScore(a)); // Taste DNA ranking
}

function renderProducts(){
  const grid=document.getElementById("productsGrid"); if(!grid) return;
  const filtered=getFiltered();
  if(!filtered.length){ grid.innerHTML=`<div class="col-span-full text-center py-16"><p class="font-bold">لا توجد منتجات</p></div>`; return; }
  grid.innerHTML=filtered.map(p=>productCard(p)).join("");
}

function productCard(p){
  const inWish=wishlist.includes(p.id), inCompare=compareList.includes(p.id);
  const npr=nutritionPerRiyal(p); const ripe=ripenessLabel(p.ripeness.current);
  const peak=p.peakFlavorIn>0?`ذروة بعد ${p.peakFlavorIn}ي (+${p.peakBoost}%)`:"ذروة الآن";
  const tMatch=Math.round(tasteMatchScore(p));
  const inKitchen=kitchen.items.find(k=>k.productId===p.id);
  return `<div class="product-card bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 group relative">
    <div class="relative product-img-wrap aspect-square">
      <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" loading="lazy" onerror="this.src='https://placehold.co/400x400/16a34a/fff?text=Fruit'">
      <div class="absolute top-2 right-2 flex flex-col gap-1">${p.badge?`<span class="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">${p.badge}</span>`:""}
        ${inKitchen?`<span class="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">في مطبخك</span>`:""}</div>
      <div class="absolute top-2 left-2 flex flex-col gap-1">${p.organic?`<span class="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">🌱</span>`:""}${p.local?`<span class="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">📍</span>`:""}</div>
      <div class="absolute bottom-0 left-0 right-0 bg-black/55 px-2 py-1">
        <div class="flex justify-between text-[10px] text-white"><span>${ripe.text}</span><span>${p.ripeness.current}%</span></div>
        <div class="h-1 bg-white/30 rounded-full overflow-hidden"><div class="h-full ${ripe.color}" style="width:${p.ripeness.current}%"></div></div>
      </div>
      <div class="absolute bottom-6 left-2 right-2 flex justify-between opacity-0 group-hover:opacity-100 transition">
        <button onclick="toggleWishlist(${p.id})" class="w-8 h-8 bg-white/95 rounded-full shadow text-sm ${inWish?"text-red-500":""}">❤</button>
        <button onclick="toggleCompare(${p.id})" class="w-8 h-8 bg-white/95 rounded-full shadow text-sm ${inCompare?"text-indigo-600":""}">⚖</button>
        <button onclick="openQuickView(${p.id})" class="w-8 h-8 bg-white/95 rounded-full shadow text-sm">👁</button>
      </div>
    </div>
    <div class="p-3">
      <div class="flex items-center gap-1 mb-1 text-[10px] text-gray-400">
        <span class="text-amber-500">★ ${p.rating}</span>
        <span class="mr-auto font-bold text-emerald-600">${npr} ن/ر</span>
        <span class="text-pink-600" title="تطابق الطعم">DNA ${tMatch}</span>
      </div>
      <h3 class="font-bold text-sm leading-snug mb-0.5 line-clamp-1">${p.name}</h3>
      <p class="text-[10px] text-amber-700 dark:text-amber-400 mb-1">🍯 ${peak}</p>
      <div class="flex justify-between text-[10px] text-gray-500 mb-2"><span>👨‍🌾 ${p.farmerShare}%</span><span>🌍 ${p.carbonKg}</span></div>
      <div class="flex items-center justify-between">
        <span class="text-lg font-extrabold text-green-600">${p.price.toFixed(1)}</span>
        <button onclick="addToCart(${p.id})" class="w-9 h-9 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow">+</button>
      </div>
    </div>
  </div>`;
}

function addToCart(id,qty=1){
  const p=products.find(x=>x.id===id); if(!p) return;
  const conflicts=detectConflicts(id);
  const existing=cart.find(i=>i.id===id);
  if(existing) existing.qty+=qty;
  else cart.push({id,qty,name:p.name,price:p.price,image:p.image,unit:p.unit,nutrition:p.nutrition,shelfDays:p.shelfDays,carbonKg:p.carbonKg,farmerShare:p.farmerShare});
  learnTasteFromProduct(p);
  saveCart(); updateCartUI();
  if(conflicts.length) showToast(`⚠ تعارض أسرة: ${conflicts[0].issue}`);
  else showToast(`تمت إضافة "${p.name}"`);
  openCart();
}
function removeFromCart(id){ cart=cart.filter(i=>i.id!==id); saveCart(); updateCartUI(); }
function updateQty(id,d){ const item=cart.find(i=>i.id===id); if(!item) return; item.qty+=d; if(item.qty<=0) removeFromCart(id); else {saveCart(); updateCartUI();} }
function saveCart(){ localStorage.setItem("fm_v5_cart",JSON.stringify(cart)); }

function updateCartUI(){
  const countEl=document.getElementById("cartCount"), totalEl=document.getElementById("cartTotal");
  const itemsEl=document.getElementById("cartItems"), emptyEl=document.getElementById("cartEmpty"), smartEl=document.getElementById("cartSmartPanel");
  const totalItems=cart.reduce((s,i)=>s+i.qty,0), totalPrice=cart.reduce((s,i)=>s+i.price*i.qty,0);
  if(countEl){ countEl.textContent=totalItems; countEl.classList.toggle("hidden",!totalItems); }
  if(totalEl) totalEl.textContent=totalPrice.toFixed(2)+" ر.س";
  if(!itemsEl) return;
  if(!cart.length){ itemsEl.innerHTML=""; emptyEl?.classList.remove("hidden"); if(smartEl) smartEl.innerHTML=""; return; }
  emptyEl?.classList.add("hidden");
  itemsEl.innerHTML=cart.map(item=>{
    const conflicts=detectConflicts(item.id);
    return `<div class="flex gap-3 py-3 border-b border-gray-100 dark:border-slate-700">
      <img src="${item.image}" class="w-12 h-12 rounded-xl object-cover">
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-sm truncate">${item.name}</h4>
        <p class="text-green-600 font-bold text-sm">${item.price.toFixed(2)} ر.س</p>
        ${item.reason?`<p class="text-[10px] text-indigo-600">${item.reason}</p>`:""}
        ${conflicts.length?`<p class="text-[10px] text-orange-600">⚠ ${conflicts[0].issue}</p>`:""}
        <div class="flex items-center gap-2 mt-1">
          <button onclick="updateQty(${item.id},-1)" class="w-6 h-6 rounded bg-gray-100 dark:bg-slate-700 text-sm">−</button>
          <span class="text-sm font-bold w-5 text-center">${item.qty}</span>
          <button onclick="updateQty(${item.id},1)" class="w-6 h-6 rounded bg-gray-100 dark:bg-slate-700 text-sm">+</button>
        </div>
        <button onclick="tipFarmer(${item.id})" class="text-[10px] text-amber-700 mt-1">☕ ادعم المزارع</button>
      </div>
      <button onclick="removeFromCart(${item.id})" class="text-gray-400">✕</button>
    </div>`;
  }).join("");
  if(smartEl){
    const n={calories:0,vitaminC:0,fiber:0}; cart.forEach(i=>{const x=i.nutrition||{}; n.calories+=(x.calories||0)*i.qty; n.vitaminC+=(x.vitaminC||0)*i.qty; n.fiber+=(x.fiber||0)*i.qty;});
    const carbon=cart.reduce((s,i)=>s+(i.carbonKg||0)*i.qty,0);
    const expiring=getExpiringSoon();
    smartEl.innerHTML=`<div class="mt-3 space-y-2 text-xs">
      <div class="bg-green-50 dark:bg-green-900/20 rounded-xl p-3 grid grid-cols-3 gap-2 text-center">
        <div><div class="font-bold">${Math.round(n.calories)}</div><div class="text-gray-500">سعرة</div></div>
        <div><div class="font-bold text-orange-600">${Math.round(n.vitaminC)}%</div><div class="text-gray-500">فيتامين سي</div></div>
        <div><div class="font-bold">${n.fiber.toFixed(1)}g</div><div class="text-gray-500">ألياف</div></div>
      </div>
      <div class="bg-slate-50 dark:bg-slate-800 rounded-xl p-3 flex justify-between"><span>كربون</span><b>${carbon.toFixed(1)} كجم</b></div>
      ${expiring.length?`<div class="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 text-amber-800 dark:text-amber-200">⏰ في مطبخك وسينتهي قريباً: ${expiring.map(e=>e.p.name).join("، ")}</div>`:""}
    </div>`;
  }
}
function openCart(){ document.getElementById("cartDrawer")?.classList.add("open"); document.getElementById("cartOverlay")?.classList.remove("hidden"); document.body.style.overflow="hidden"; }
function closeCart(){ document.getElementById("cartDrawer")?.classList.remove("open"); document.getElementById("cartOverlay")?.classList.add("hidden"); document.body.style.overflow=""; }

function openQuickView(id){
  const p=products.find(x=>x.id===id); if(!p) return;
  const modal=document.getElementById("quickViewModal"), content=document.getElementById("quickViewContent");
  if(!modal||!content) return;
  const conflicts=detectConflicts(id);
  content.innerHTML=`<div class="grid md:grid-cols-2 gap-6">
    <div class="rounded-2xl overflow-hidden"><img src="${p.image}" class="w-full h-72 object-cover"></div>
    <div>
      <h2 class="text-2xl font-extrabold mb-2">${p.name}</h2>
      <p class="text-sm text-gray-600 dark:text-gray-300 mb-3">${p.description}</p>
      <div class="bg-slate-50 dark:bg-slate-800 rounded-xl p-3 mb-3 text-sm">
        <p class="font-bold mb-1">قصة المصدر</p>
        <p class="text-gray-600 dark:text-gray-300 text-xs leading-relaxed">${p.story||""}</p>
        <div class="flex justify-between mt-2 text-xs"><span>حصة المزارع</span><b class="text-amber-700">${p.farmerShare}%</b></div>
        <div class="flex justify-between text-xs"><span>المسافة</span><span>${p.distanceKm} كم</span></div>
        <button onclick="tipFarmer(${p.id})" class="mt-2 w-full bg-amber-100 text-amber-800 font-bold py-2 rounded-lg text-xs">☕ ادعم المزارع مباشرة</button>
      </div>
      <div class="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 mb-3 text-sm">
        <p class="font-bold text-amber-800">🍯 ذروة الطعم</p>
        <p>${p.peakFlavorIn>0?`بعد ${p.peakFlavorIn} أيام (+${p.peakBoost}% تحسن متوقع)`:"في الذروة حالياً"}</p>
      </div>
      ${conflicts.length?`<div class="bg-orange-50 rounded-xl p-3 mb-3 text-xs text-orange-800">⚠ تعارض أسرة: ${conflicts.map(c=>c.issue).join(" • ")}</div>`:""}
      <div class="flex items-center gap-3 mb-4">
        <span class="text-3xl font-extrabold text-green-600">${p.price.toFixed(2)} ر.س</span>
        <span class="text-xs text-pink-600 font-bold">DNA تطابق ${Math.round(tasteMatchScore(p))}</span>
      </div>
      <button onclick="addToCart(${p.id});closeQuickView()" class="w-full bg-green-600 text-white font-bold py-3.5 rounded-xl">أضف إلى السلة</button>
    </div>
  </div>`;
  modal.classList.remove("hidden"); document.body.style.overflow="hidden";
}
function closeQuickView(){ document.getElementById("quickViewModal")?.classList.add("hidden"); document.body.style.overflow=""; }
function tipFarmer(id){ showToast("تم توجيه دعم إضافي للمزارع"); addGreenPoints(5); }

function toggleWishlist(id){ const i=wishlist.indexOf(id); if(i>-1) wishlist.splice(i,1); else wishlist.push(id); localStorage.setItem("fm_wish",JSON.stringify(wishlist)); updateWishlistUI(); renderProducts(); }
function updateWishlistUI(){ const el=document.getElementById("wishlistCount"); if(el){el.textContent=wishlist.length; el.classList.toggle("hidden",!wishlist.length);} }
function toggleCompare(id){ const i=compareList.indexOf(id); if(i>-1) compareList.splice(i,1); else {if(compareList.length>=3){showToast("حد أقصى 3");return;} compareList.push(id);} localStorage.setItem("fm_compare",JSON.stringify(compareList)); updateCompareUI(); renderProducts(); }
function updateCompareUI(){ const bar=document.getElementById("compareBar"); if(bar) bar.classList.toggle("hidden",!compareList.length); const c=document.getElementById("compareCount"); if(c) c.textContent=compareList.length; }
function openCompare(){ if(compareList.length<2){showToast("اختر منتجين");return;} const items=compareList.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  const content=document.getElementById("compareContent");
  content.innerHTML=`<div class="overflow-x-auto"><table class="w-full text-sm"><thead><tr><th class="p-2">المعيار</th>${items.map(p=>`<th class="p-2 text-center"><img src="${p.image}" class="w-12 h-12 rounded-lg mx-auto object-cover"><div class="text-xs font-bold">${p.name}</div></th>`).join("")}</tr></thead>
  <tbody>
    <tr class="border-t"><td class="p-2">تطابق الطعم</td>${items.map(p=>`<td class="p-2 text-center font-bold text-pink-600">${Math.round(tasteMatchScore(p))}</td>`).join("")}</tr>
    <tr class="border-t"><td class="p-2">حصة المزارع</td>${items.map(p=>`<td class="p-2 text-center text-amber-700 font-bold">${p.farmerShare}%</td>`).join("")}</tr>
    <tr class="border-t"><td class="p-2">تغذية/ريال</td>${items.map(p=>`<td class="p-2 text-center text-emerald-600 font-bold">${nutritionPerRiyal(p)}</td>`).join("")}</tr>
    <tr class="border-t"><td class="p-2"></td>${items.map(p=>`<td class="p-2 text-center"><button onclick="addToCart(${p.id});closeCompare()" class="bg-green-600 text-white text-xs px-3 py-1 rounded-lg">أضف</button></td>`).join("")}</tr>
  </tbody></table></div>`;
  document.getElementById("compareModal")?.classList.remove("hidden"); document.body.style.overflow="hidden";
}
function closeCompare(){ document.getElementById("compareModal")?.classList.add("hidden"); document.body.style.overflow=""; }
function clearCompare(){ compareList=[]; localStorage.setItem("fm_compare","[]"); updateCompareUI(); renderProducts(); closeCompare(); }

function openFamilySettings(){ document.getElementById("familyModal")?.classList.remove("hidden"); }
function saveFamily(){ const n=parseInt(document.getElementById("familyMembers")?.value)||2;
  while(family.members.length<n) family.members.push({id:Date.now()+family.members.length, name:"فرد "+(family.members.length+1), role:"member", prefs:{sweet:5,bitter:3,crunch:5,acid:4}, restrictions:[], goals:[]});
  family.members = family.members.slice(0,n);
  localStorage.setItem("fm_v5_family",JSON.stringify(family)); updateFamilyBadge(); document.getElementById("familyModal")?.classList.add("hidden"); showToast("تم تحديث الأسرة"); }
function updateFamilyBadge(){ const el=document.getElementById("familyBadge"); if(el) el.textContent=family.members?.length||2; }
function updateGreenPointsUI(){ const el=document.getElementById("greenPoints"); if(el) el.textContent=greenPoints; }
function addGreenPoints(pts){ greenPoints+=pts; localStorage.setItem("fm_green",greenPoints); updateGreenPointsUI(); }

function runZeroDecision(){ runMultiObjectiveCart(); } // reuse optimizer as advanced zero-decision
function setCondition(c){ condition=c; localStorage.setItem("fm_condition",c); showToast("تم تفعيل الوضع: "+c); }
function toggleAssistant(){ document.getElementById("assistantPanel")?.classList.toggle("hidden"); }
function sendAssistant(){
  const input=document.getElementById("assistantInput"); const msg=input?.value.trim(); if(!msg) return;
  appendAssistantMsg(msg,"user"); input.value="";
  setTimeout(()=>appendAssistantMsg(processAssistant(msg),"bot"),400);
}
function appendAssistantMsg(text,type){
  const box=document.getElementById("assistantMessages"); if(!box) return;
  const div=document.createElement("div"); div.className=`mb-3 ${type==="user"?"text-left":"text-right"}`;
  div.innerHTML=`<div class="inline-block max-w-[85%] px-3 py-2 rounded-2xl text-sm ${type==="user"?"bg-green-600 text-white":"bg-gray-100 dark:bg-slate-700"}">${text}</div>`;
  box.appendChild(div); box.scrollTop=box.scrollHeight;
}
function processAssistant(msg){
  const m=msg.toLowerCase();
  if(m.includes("مطبخ")||m.includes("توأم")) return "التوأم الرقمي يعرض ما في ثلاجتك. اضغط «تأكيد توصيل تجريبي» بعد إضافة منتجات للسلة لرؤيته يتحدث.";
  if(m.includes("أهداف")||m.includes("أوزان")) return "حرّك أوزان الصحة/الميزانية/الهدر/الاستدامة/الطعم ثم اضغط «ابنِ سلة محسّنة».";
  if(m.includes("طعم")||m.includes("dna")) return "بصمة الطعم تتعلم من كل إضافة. المنتجات تُرتب حسب تطابقها مع ذوقك.";
  if(m.includes("أسرة")||m.includes("تعارض")) return "عند إضافة منتج يتعارض مع تفضيلات أحد الأفراد (مثل مرارة عالية لطفل) يظهر تنبيه.";
  return "اسأل عن: التوأم الرقمي، الأهداف المتعددة، بصمة الطعم، أو تعارضات الأسرة.";
}

function renderWhatsFresh(){
  const el=document.getElementById("whatsFresh"); if(!el) return;
  const fresh=products.filter(p=>p.local||p.harvest.includes("اليوم")).slice(0,4);
  el.innerHTML=fresh.map(p=>`<div class="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-800 border cursor-pointer" onclick="openQuickView(${p.id})">
    <img src="${p.image}" class="w-10 h-10 rounded-lg object-cover"><div class="flex-1 min-w-0"><p class="font-bold text-xs truncate">${p.name}</p>
    <p class="text-[10px] text-gray-500">👨‍🌾${p.farmerShare}% • DNA ${Math.round(tasteMatchScore(p))}</p></div>
    <span class="text-green-600 font-bold text-xs">${p.price}</span></div>`).join("");
}
function selectBox(){ showToast("الاشتراك ذاتي التصحيح — يعدل نفسه أسبوعياً حسب الاستهلاك والهدر"); }
function goToCheckout(){
  if(!cart.length){showToast("السلة فارغة");return;}
  closeCart(); simulateDeliveryConfirm();
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  addGreenPoints(5);
  setTimeout(()=>alert(`تم الطلب\\n${total.toFixed(2)} ر.س\\nتم تحديث التوأم الرقمي للمطبخ`),200);
}
function showToast(msg){
  const c=document.getElementById("toastContainer"); if(!c) return;
  const t=document.createElement("div"); t.className="toast bg-gray-900 text-white px-4 py-3 rounded-xl shadow-2xl text-sm";
  t.innerHTML=`✓ ${msg}`; c.appendChild(t);
  setTimeout(()=>{t.style.opacity="0";t.style.transition="all .3s";setTimeout(()=>t.remove(),300);},2800);
}
function toggleDark(){ document.documentElement.classList.toggle("dark"); localStorage.setItem("fm_dark",document.documentElement.classList.contains("dark")?"1":"0"); }
function checkDark(){ if(localStorage.getItem("fm_dark")==="1") document.documentElement.classList.add("dark"); }
function toggleMobileMenu(){ document.getElementById("mobileMenu")?.classList.toggle("hidden"); }
function resetFilters(){ currentFilters={organic:false,local:false,lowCal:false,lowCarbon:false}; currentCategory="الكل"; searchQuery=""; renderProducts(); }
