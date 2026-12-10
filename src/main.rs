use eframe::egui;
use serde::{Deserialize, Serialize};
use std::{collections::HashMap, fs, path::PathBuf};

#[derive(Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Product {
    id: u32, name: String, price: f32, category: String, unit: String,
    #[serde(default)] badge: Option<String>, #[serde(default)] organic: bool,
    #[serde(default)] local: bool, #[serde(default)] farm: String,
    #[serde(default)] harvest: String, #[serde(default)] distance_km: u32,
    #[serde(default)] eco_score: f32, #[serde(default)] shelf_days: f32,
    #[serde(default)] ripeness: Ripeness, #[serde(default)] carbon_kg: f32,
    #[serde(default)] farmer_share: f32, #[serde(default)] peak_flavor_in: u32,
    #[serde(default)] rating: f32, #[serde(default)] image: String,
    #[serde(default)] nutrition: Nutrition, #[serde(default)] taste: Taste,
    #[serde(default)] tags: Vec<String>, #[serde(default)] story: String,
}
#[derive(Clone, Default, Deserialize)]
#[serde(rename_all="camelCase")]
struct Ripeness { current: f32, #[serde(default)] ideal_in: u32 }
#[derive(Clone, Default, Deserialize)]
#[serde(rename_all="camelCase")]
struct Nutrition { calories:f32, vitamin_c:f32, fiber:f32, iron:f32, potassium:f32, protein:f32 }
#[derive(Clone, Default, Deserialize)]
struct Taste { sweet:f32, bitter:f32, crunch:f32, acid:f32 }
#[derive(Clone, Serialize, Deserialize)]
struct KitchenItem { qty:f32, days:u32 }
#[derive(Serialize, Deserialize)]
#[serde(default)]
struct State {
    cart:HashMap<u32,u32>, wishlist:Vec<u32>, compare:Vec<u32>, family:u32,
    condition:String, points:u32, objectives:HashMap<String,f32>, taste:TasteState,
    kitchen:HashMap<u32,KitchenItem>, box_size:String, dark:bool,
}
impl Default for State {
    fn default()->Self { Self { cart:HashMap::new(),wishlist:vec![],compare:vec![],family:2,
        condition:"عادي".into(),points:0,
        objectives:[("الصحة".into(),40.),("الميزانية".into(),25.),("تقليل الهدر".into(),20.),("الاستدامة".into(),10.),("الطعم".into(),5.)].into(),
        taste:TasteState::default(), kitchen:[(9,KitchenItem{qty:0.4,days:5}),(3,KitchenItem{qty:1.2,days:7}),(6,KitchenItem{qty:2.,days:2})].into(),
        box_size:"متوسط".into(),dark:false } }
}
#[derive(Clone, Serialize, Deserialize)]
#[serde(default)]
struct TasteState { sweet:f32,bitter:f32,crunch:f32,acid:f32,samples:u32 }
impl Default for TasteState { fn default()->Self { Self{sweet:6.,bitter:3.,crunch:5.,acid:4.,samples:0} } }
#[derive(PartialEq)] enum Page { Shop, Cart, Kitchen, Compare, Box, Contact }
#[derive(PartialEq,Clone,Copy)] enum Action { Add(u32), Remove(u32), Plus(u32), Minus(u32), Wish(u32), Compare(u32), Checkout, SmartBasket, ClearCompare }
struct FreshMart { products:Vec<Product>, state:State, page:Page, query:String, category:String,
    organic:bool, local:bool, low_cal:bool, low_carbon:bool, assistant_open:bool,
    assistant_input:String, chat:Vec<(String,String)>, toast:Option<String>, contact_name:String, contact_email:String, contact_message:String }
fn data_path(name:&str)->PathBuf { PathBuf::from(env!("CARGO_MANIFEST_DIR")).join(name) }
impl FreshMart {
    fn new()->Self {
        let products=serde_json::from_str(&fs::read_to_string(data_path("products.json")).expect("products.json is missing")).expect("Invalid products.json");
        let state=fs::read_to_string(data_path("freshmart_state.json")).ok().and_then(|x|serde_json::from_str(&x).ok()).unwrap_or_default();
        Self{products,state,page:Page::Shop,query:String::new(),category:"الكل".into(),organic:false,local:false,low_cal:false,low_carbon:false,assistant_open:false,assistant_input:String::new(),chat:vec![],toast:None,contact_name:String::new(),contact_email:String::new(),contact_message:String::new()}
    }
    fn save(&self) { if let Ok(s)=serde_json::to_string_pretty(&self.state) { let _=fs::write(data_path("freshmart_state.json"),s); } }
    fn p(&self,id:u32)->&Product { self.products.iter().find(|p|p.id==id).expect("product id") }
    fn total(&self)->f32 { self.state.cart.iter().map(|(id,q)|self.p(*id).price * *q as f32).sum() }
    fn taste_score(&self,p:&Product)->f32 { let t=&p.taste;let d=&self.state.taste;(10.-((t.sweet-d.sweet).abs()+1.2*(t.bitter-d.bitter).abs()+(t.crunch-d.crunch).abs()+(t.acid-d.acid).abs())/2.).max(0.) }
    fn add(&mut self,id:u32) { let p=self.p(id).clone();*self.state.cart.entry(id).or_default()+=1;
        let t=&mut self.state.taste; t.sweet=t.sweet*0.85+p.taste.sweet*0.15;t.bitter=t.bitter*0.85+p.taste.bitter*0.15;t.crunch=t.crunch*0.85+p.taste.crunch*0.15;t.acid=t.acid*0.85+p.taste.acid*0.15;t.samples+=1;self.state.points+=1;self.save();self.toast=Some(format!("تمت إضافة {} للسلة",p.name)); }
    fn smart_score(&self,p:&Product)->f32 { let o=&self.state.objectives;let n=&p.nutrition;let health=(n.vitamin_c*0.35+n.fiber*6.+n.protein*4.).min(100.);let budget=(100.-p.price*5.).max(0.);let waste=(p.shelf_days*10.-(if self.state.kitchen.contains_key(&p.id){15.}else{0.})).clamp(0.,100.);let get=|k:&str|*o.get(k).unwrap_or(&0.);let sum:f32=o.values().sum();(health*get("الصحة")+budget*get("الميزانية")+waste*get("تقليل الهدر")+p.eco_score*get("الاستدامة")+self.taste_score(p)*10.*get("الطعم"))/sum.max(1.) }
    fn reply(&self,m:&str)->String { if m.contains("مطبخ")||m.contains("ثلاجة")||m.contains("توأم"){"المطبخ يعرض مخزونك الحالي. أضف منتجات للسلة ثم أكد التوصيل التجريبي لتحديثه.".into()}else if m.contains("سلطة"){"للسلطة جرّب الطماطم الكرزية والخيار البلدي والفلفل الملون.".into()}else if m.contains("فيتامين")||m.contains("سي"){let p=self.products.iter().max_by(|a,b|a.nutrition.vitamin_c.total_cmp(&b.nutrition.vitamin_c)).unwrap();format!("أعلى مصدر هو {} ({} ملغ لكل 100غ).",p.name,p.nutrition.vitamin_c)}else if m.contains("سعرات")||m.contains("قليل"){"خيارات قليلة السعرات: خيار بلدي، طماطم كرزية، فراولة، وتوت أسود.".into()}else if m.contains("عرض"){"العروض الحالية تشمل المانجو والعنب والفراولة والطماطم والأناناس.".into()}else{"اسأل عن سلطة، فيتامين سي، العروض، المنتجات العضوية أو قليلة السعرات، ومخزون المطبخ.".into()} }
    fn checkout(&mut self) { let cart=self.state.cart.clone();for (id,q) in cart { let days=self.p(id).shelf_days as u32;let e=self.state.kitchen.entry(id).or_insert(KitchenItem{qty:0.,days});e.qty+=q as f32;}self.state.cart.clear();self.save();self.toast=Some("تم الطلب وتحديث مخزون المطبخ".into()); }
    fn ui_shop(&mut self,ui:&mut egui::Ui,actions:&mut Vec<Action>) {
        ui.heading("تسوّق بذكاء للفواكه والخضروات الطازجة");ui.label("سلة ذكية، توصيات تناسب ذوقك، وشفافية كاملة للمصدر.");ui.add_space(8.);
        ui.horizontal(|ui|{ui.label("بحث:");ui.text_edit_singleline(&mut self.query);egui::ComboBox::from_label("التصنيف").selected_text(&self.category).show_ui(ui,|ui|{for x in ["الكل","فواكه","خضروات"]{ui.selectable_value(&mut self.category,x.into(),x);}});});
        ui.horizontal(|ui|{ui.checkbox(&mut self.organic,"عضوي");ui.checkbox(&mut self.local,"محلي");ui.checkbox(&mut self.low_cal,"قليل السعرات");ui.checkbox(&mut self.low_carbon,"منخفض الكربون");});
        let mut indices:Vec<usize>=(0..self.products.len()).filter(|i|{let p=&self.products[*i];(self.category=="الكل"||self.category==p.category)&& (self.query.is_empty()||p.name.contains(&self.query)||p.tags.iter().any(|x|x.contains(&self.query)))&&(!self.organic||p.organic)&&(!self.local||p.local)&&(!self.low_cal||p.nutrition.calories<50.)&&(!self.low_carbon||p.carbon_kg<1.)}).collect();
        indices.sort_by(|a,b|self.taste_score(&self.products[*b]).total_cmp(&self.taste_score(&self.products[*a])));
        ui.label(format!("المنتجات الطازجة · {} منتج",indices.len()));egui::ScrollArea::vertical().show(ui,|ui|{egui::Grid::new("products").num_columns(2).spacing([12.,12.]).show(ui,|ui|{for (pos,i) in indices.iter().enumerate(){let p=&self.products[*i];ui.group(|ui|{ui.set_min_width(310.);ui.heading(&p.name);ui.hyperlink_to("عرض صورة المنتج",p.image.clone());ui.label(format!("{} · {} · {}",p.category,p.farm,p.harvest));ui.label(format!("⭐ {:.1} · {:.1} ر.س / {}",p.rating,p.price,p.unit));ui.label(format!("🌱 استدامة {:.0} · حصة المزارع {:.0}% · {:.0} كم",p.eco_score,p.farmer_share,p.distance_km));ui.add(egui::ProgressBar::new(p.ripeness.current/100.).text(format!("نضج {:.0}% · الذروة بعد {} يوم",p.ripeness.current,p.peak_flavor_in)));ui.label(format!("{} سعرة · فيتامين سي {:.0} · ألياف {:.1}",p.nutrition.calories,p.nutrition.vitamin_c,p.nutrition.fiber));ui.label(&p.story);ui.horizontal(|ui|{if ui.button("أضف +").clicked(){actions.push(Action::Add(p.id));}if ui.button(if self.state.wishlist.contains(&p.id){"♥"}else{"♡"}).clicked(){actions.push(Action::Wish(p.id));}if ui.button("⚖ قارن").clicked(){actions.push(Action::Compare(p.id));}});});if pos%2==1{ui.end_row();}}});});
    }
    fn ui(&mut self,ctx:&egui::Context) { if self.state.dark{ctx.set_visuals(egui::Visuals::dark())}else{ctx.set_visuals(egui::Visuals::light())}let mut actions=vec![];
        let old_family=self.state.family;let old_condition=self.state.condition.clone();
        egui::SidePanel::left("navigation").resizable(false).show(ctx,|ui|{ui.heading("🌿 فريش مارت برو");ui.separator();for (p,label) in [(Page::Shop,"الرئيسية والمتجر"),(Page::Cart,"السلة الذكية"),(Page::Kitchen,"المطبخ والتغذية"),(Page::Compare,"المقارنة"),(Page::Box,"صندوق فريش"),(Page::Contact,"تواصل معنا")]{if ui.selectable_label(self.page==p,label).clicked(){self.page=p;}}ui.separator();ui.label(format!("عناصر السلة: {}",self.state.cart.values().sum::<u32>()));ui.label(format!("الإجمالي: {:.2} ر.س",self.total()));ui.label(format!("النقاط الخضراء: {}",self.state.points));if ui.button("الوضع الليلي / النهاري").clicked(){self.state.dark=!self.state.dark;self.save();}if ui.button("🤖 مساعد فريش").clicked(){self.assistant_open=!self.assistant_open;}ui.separator();ui.collapsing("إعداد الأسرة",|ui|{ui.add(egui::Slider::new(&mut self.state.family,1..=12).text("عدد الأفراد"));egui::ComboBox::from_label("الوضع الصحي").selected_text(&self.state.condition).show_ui(ui,|ui|{for x in ["عادي","سكري","رياضيين","أطفال","حوامل"]{ui.selectable_value(&mut self.state.condition,x.into(),x);}});});if ui.button("إفراغ السلة").clicked(){self.state.cart.clear();self.save();}});
        if old_family!=self.state.family||old_condition!=self.state.condition{self.save();}
        egui::CentralPanel::default().show(ctx,|ui|{ui.heading("فريش مارت برو");ui.separator();match self.page {
            Page::Shop=>self.ui_shop(ui,&mut actions),
            Page::Cart=>{ui.heading("🛒 السلة الذكية");if self.state.cart.is_empty(){ui.label("السلة فارغة. اختر منتجات من المتجر للبدء.");}let cart:Vec<(u32,u32)>=self.state.cart.iter().map(|(i,q)|(*i,*q)).collect();for (id,q) in cart {let p=self.p(id);ui.horizontal(|ui|{ui.label(format!("{} · {:.2} ر.س × {}",p.name,p.price,q));if ui.button("−").clicked(){actions.push(Action::Minus(id));}if ui.button("+").clicked(){actions.push(Action::Plus(id));}if ui.button("حذف").clicked(){actions.push(Action::Remove(id));}});}if !self.state.cart.is_empty(){let mut n=Nutrition::default();let mut carbon=0.;for (id,q) in &self.state.cart{let p=self.p(*id);let q=*q as f32;n.calories+=p.nutrition.calories*q;n.vitamin_c+=p.nutrition.vitamin_c*q;n.fiber+=p.nutrition.fiber*q;n.protein+=p.nutrition.protein*q;carbon+=p.carbon_kg*q;}ui.separator();ui.label(format!("الإجمالي {:.2} ر.س · {:.0} سعرة · فيتامين سي {:.1} · ألياف {:.1} · كربون {:.2} كجم",self.total(),n.calories,n.vitamin_c,n.fiber,carbon));if ui.button("✅ إتمام الطلب").clicked(){actions.push(Action::Checkout);}}
                ui.separator();ui.heading("🎯 سلة محسّنة بالأهداف");for (key,label) in [("الصحة","الصحة"),("الميزانية","الميزانية"),("تقليل الهدر","تقليل الهدر"),("الاستدامة","الاستدامة"),("الطعم","الطعم")]{let x=self.state.objectives.entry(key.into()).or_default();ui.add(egui::Slider::new(x,0.0..=100.0).text(label));}if ui.button("ابنِ سلة محسّنة").clicked(){actions.push(Action::SmartBasket);}ui.separator();ui.label(format!("بصمة الطعم · حلاوة {:.1} · مرارة {:.1} · قرمشة {:.1} · حموضة {:.1} · عينات {}",self.state.taste.sweet,self.state.taste.bitter,self.state.taste.crunch,self.state.taste.acid,self.state.taste.samples));},
            Page::Kitchen=>{ui.heading("🏡 التوأم الرقمي للمطبخ");for (id,item) in &self.state.kitchen {ui.label(format!("{} · {:.1} {} · متبقي {} أيام",self.p(*id).name,item.qty,self.p(*id).unit,item.days));}if ui.button("تأكيد توصيل تجريبي من السلة").clicked(){actions.push(Action::Checkout);}ui.separator();ui.heading("🥗 الفجوة الغذائية الأسبوعية");let vals=[("vitaminC","فيتامين سي",76.,100.),("fiber","الألياف",19.,25.),("iron","الحديد",7.,10.),("potassium","البوتاسيوم",2325.,3500.),("protein","البروتين",37.,50.)];for (_,label,avg,target) in vals{let pct=(avg/(target*self.state.family as f32)*100.).min(100.);ui.add(egui::ProgressBar::new(pct/100.).text(format!("{} · {:.0}% ({:.0}/{:.0})",label,pct,avg,target*self.state.family as f32)));}ui.label(format!("الوضع الصحي: {} · الأسرة: {} أفراد",self.state.condition,self.state.family));},
            Page::Compare=>{ui.heading("⚖️ مقارنة المنتجات");if self.state.compare.is_empty(){ui.label("أضف منتجات للمقارنة من المتجر.");}else{egui::ScrollArea::horizontal().show(ui,|ui|{egui::Grid::new("compare").striped(true).show(ui,|ui|{ui.label("المعيار");for id in &self.state.compare{ui.label(&self.p(*id).name);}ui.end_row();for (label,f) in [("السعر",0),("التقييم",1),("السعرات",2),("فيتامين سي",3),("الألياف",4),("عضوي",5),("محلي",6),("الاستدامة",7),("حصة المزارع",8),("المزرعة",9),("المسافة",10)]{ui.label(label);for id in &self.state.compare{let p=self.p(*id);ui.label(match f{0=>format!("{:.2} ر.س",p.price),1=>format!("{:.1}",p.rating),2=>format!("{:.0}",p.nutrition.calories),3=>format!("{:.0}",p.nutrition.vitamin_c),4=>format!("{:.1}",p.nutrition.fiber),5=>if p.organic{"نعم".into()}else{"لا".into()},6=>if p.local{"نعم".into()}else{"لا".into()},7=>format!("{:.0}",p.eco_score),8=>format!("{:.0}%",p.farmer_share),9=>p.farm.clone(),_=>format!("{} كم",p.distance_km)});}ui.end_row();}});}if ui.button("مسح المقارنة").clicked(){actions.push(Action::ClearCompare);}},
            Page::Box=>{ui.heading("📦 صندوق فريش الأسبوعي");ui.label("تشكيلة أسبوعية طازجة، مع توصيل مجاني وتخصيص تفضيلاتك.");for (name,price,desc) in [("صغير",49,"يكفي شخصين · 4–5 أصناف"),("متوسط",89,"عائلة صغيرة · 7–8 أصناف"),("كبير",139,"10–12 صنفاً")]{ui.group(|ui|{ui.heading(name);ui.label(format!("{} ر.س / أسبوع · {}",price,desc));if ui.button(if self.state.box_size==name{"✓ محدد"}else{"اختيار الصندوق"}).clicked(){self.state.box_size=name.into();self.save();}});}ui.label(format!("الصندوق المختار: {}",self.state.box_size));},
            Page::Contact=>{ui.heading("📞 تواصل معنا");ui.label("+966 50 123 4567 · support@freshmart.sa · الرياض، السعودية");ui.text_edit_singleline(&mut self.contact_name);ui.label("الاسم");ui.text_edit_singleline(&mut self.contact_email);ui.label("البريد الإلكتروني");ui.text_edit_multiline(&mut self.contact_message);ui.label("رسالتك");if ui.button("إرسال").clicked(){self.toast=Some("تم إرسال رسالتك بنجاح".into());}},}}
        );if self.assistant_open{egui::Window::new("🤖 مساعد فريش الذكي").open(&mut self.assistant_open).show(ctx,|ui|{for (q,a) in self.chat.iter().rev().take(3).rev(){ui.label(format!("أنت: {}",q));ui.label(format!("فريش: {}",a));}ui.horizontal(|ui|{ui.text_edit_singleline(&mut self.assistant_input);if ui.button("إرسال").clicked()&&!self.assistant_input.is_empty(){let q=std::mem::take(&mut self.assistant_input);let a=assistant_answer(&self.products,&q);self.chat.push((q,a));}});});}
        for action in actions {match action{Action::Add(id)=>self.add(id),Action::Plus(id)=>{*self.state.cart.entry(id).or_default()+=1;self.save();},Action::Minus(id)=>{if let Some(q)=self.state.cart.get_mut(&id){if *q>1{*q-=1}else{self.state.cart.remove(&id);}}self.save();},Action::Remove(id)=>{self.state.cart.remove(&id);self.save();},Action::Wish(id)=>{if self.state.wishlist.contains(&id){self.state.wishlist.retain(|x|*x!=id)}else{self.state.wishlist.push(id)}self.save();},Action::Compare(id)=>{if self.state.compare.contains(&id){}else if self.state.compare.len()<3{self.state.compare.push(id)}else{self.toast=Some("يمكن مقارنة 3 منتجات كحد أقصى".into());}self.save();},Action::Checkout=>self.checkout(),Action::SmartBasket=>{let mut p=self.products.clone();p.sort_by(|a,b|self.smart_score(b).total_cmp(&self.smart_score(a)));self.state.cart=p.iter().take(5).map(|x|(x.id,1)).collect();self.save();self.toast=Some("تم تجهيز سلة مقترحة حسب أهدافك".into());},Action::ClearCompare=>{self.state.compare.clear();self.save();}}}
        if let Some(msg)=self.toast.take(){egui::Window::new("فريش مارت").collapsible(false).resizable(false).show(ctx,|ui|{ui.label(msg);});}
    }
}
impl eframe::App for FreshMart { fn update(&mut self,ctx:&egui::Context,_frame:&mut eframe::Frame){self.ui(ctx);} }
fn assistant_answer(products:&[Product],m:&str)->String { if m.contains("مطبخ")||m.contains("ثلاجة")||m.contains("توأم"){"المطبخ يعرض مخزونك الحالي. أضف منتجات للسلة ثم أكد التوصيل التجريبي لتحديثه.".into()}else if m.contains("سلطة"){"للسلطة جرّب الطماطم الكرزية والخيار البلدي والفلفل الملون.".into()}else if m.contains("فيتامين")||m.contains("سي"){let p=products.iter().max_by(|a,b|a.nutrition.vitamin_c.total_cmp(&b.nutrition.vitamin_c)).unwrap();format!("أعلى مصدر هو {} ({} ملغ لكل 100غ).",p.name,p.nutrition.vitamin_c)}else if m.contains("سعرات")||m.contains("قليل"){"خيارات قليلة السعرات: خيار بلدي، طماطم كرزية، فراولة، وتوت أسود.".into()}else if m.contains("عرض"){"العروض الحالية تشمل المانجو والعنب والفراولة والطماطم والأناناس.".into()}else{"اسأل عن سلطة، فيتامين سي، العروض، المنتجات العضوية أو قليلة السعرات، ومخزون المطبخ.".into()} }
fn main()->eframe::Result { let options=eframe::NativeOptions{viewport:egui::ViewportBuilder::default().with_inner_size([1200.,850.]).with_min_inner_size([900.,650.]),..Default::default()};eframe::run_native("فريش مارت برو",options,Box::new(|_|Ok(Box::new(FreshMart::new())))) }
