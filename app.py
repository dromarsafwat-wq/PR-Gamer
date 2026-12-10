import json
from pathlib import Path
import streamlit as st

ROOT = Path(__file__).resolve().parent
PRODUCTS = json.loads((ROOT / "products.json").read_text(encoding="utf-8"))
BY_ID = {p["id"]: p for p in PRODUCTS}
STATE_FILE = ROOT / "freshmart_state.json"
IDEAL = {"vitaminC": 100, "fiber": 25, "iron": 10, "potassium": 3500, "protein": 50}
LABELS = {"vitaminC": "فيتامين سي", "fiber": "الألياف", "iron": "الحديد", "potassium": "البوتاسيوم", "protein": "البروتين"}
DEFAULT = {"cart": {}, "wishlist": [], "compare": [], "family": 2, "condition": "عادي", "points": 0,
           "objectives": {"الصحة":40,"الميزانية":25,"تقليل الهدر":20,"الاستدامة":10,"الطعم":5},
           "taste": {"sweet":6,"bitter":3,"crunch":5,"acid":4,"samples":0},
           "kitchen": {"9":{"qty":.4,"days":5},"3":{"qty":1.2,"days":7},"6":{"qty":2,"days":2}},
           "history": [], "box":"متوسط"}

st.set_page_config(page_title="فريش مارت برو", page_icon="🌿", layout="wide")

def load_state():
    try:
        saved=json.loads(STATE_FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError): saved={}
    d={**DEFAULT,**saved}; d["objectives"]={**DEFAULT["objectives"],**d.get("objectives",{})}; d["taste"]={**DEFAULT["taste"],**d.get("taste",{})}
    return d

if "fm" not in st.session_state: st.session_state.fm=load_state()
S=st.session_state.fm
def save(): STATE_FILE.write_text(json.dumps(S,ensure_ascii=False,indent=2),encoding="utf-8")
def total(): return sum(BY_ID[int(i)]["price"]*q for i,q in S["cart"].items())
def score(p):
    t,d=p["taste"],S["taste"]
    dist=abs(t["sweet"]-d["sweet"])+1.2*abs(t["bitter"]-d["bitter"])+abs(t["crunch"]-d["crunch"])+abs(t["acid"]-d["acid"])
    return max(0,10-dist/2)
def add(pid):
    p=BY_ID[pid]; key=str(pid); S["cart"][key]=S["cart"].get(key,0)+1
    for k in ("sweet","bitter","crunch","acid"): S["taste"][k]=round(.85*S["taste"][k]+.15*p["taste"][k],1)
    S["taste"]["samples"]+=1; S["points"]+=1; save()
def smart_basket():
    o=S["objectives"]
    def value(p):
        n=p["nutrition"]; health=min(100,n["vitaminC"]*.35+n["fiber"]*6+n["protein"]*4)
        return (health*o["الصحة"]+max(0,100-p["price"]*5)*o["الميزانية"]+min(100,p["shelfDays"]*10)*o["تقليل الهدر"]+p["ecoScore"]*o["الاستدامة"]+score(p)*10*o["الطعم"])/max(1,sum(o.values()))
    S["cart"]={str(p["id"]):1 for p in sorted(PRODUCTS,key=value,reverse=True)[:5]}; save()
def assistant(msg):
    m=msg.lower()
    if any(w in m for w in ("مطبخ","ثلاجة","توأم")): return "المطبخ يعرض مخزونك الحالي. أضف منتجات للسلة ثم أكد التوصيل التجريبي لتحديثه."
    if "سلطة" in m: return "للسلطة جرّب: طماطم كرزية، خيار بلدي، فلفل ملون."
    if "فيتامين" in m or "سي" in m:
        p=max(PRODUCTS,key=lambda x:x["nutrition"]["vitaminC"]); return f"أعلى مصدر هو {p['name']} ({p['nutrition']['vitaminC']} ملغ لكل 100غ)."
    if "سعرات" in m or "قليل" in m: return "خيارات قليلة السعرات: خيار بلدي، طماطم كرزية، فراولة طازجة، توت أسود عضوي."
    if "عرض" in m: return "العروض: مانجو يمني فاخر، عنب أخضر، فراولة، طماطم كرزية، أناناس طازج."
    if "عضوي" in m: return "اختر فلتر «عضوي» في المتجر لعرض الخيارات العضوية."
    return "اسألني عن سلطة، فيتامين سي، العروض، المنتجات العضوية أو قليلة السعرات، أو مخزون المطبخ."

with st.sidebar:
    st.markdown("## 🌿 فريش مارت برو")
    page=st.radio("التنقل",["الرئيسية والمتجر","السلة الذكية","المطبخ والتغذية","المقارنة","صندوق فريش","تواصل معنا"],label_visibility="collapsed")
    st.metric("عناصر السلة",sum(S["cart"].values())); st.metric("الإجمالي",f"{total():.2f} ر.س"); st.caption(f"🌿 نقاطك الخضراء: {S['points']}")
    with st.expander("إعداد الأسرة"):
        S["family"]=st.slider("عدد الأفراد",1,12,int(S["family"]))
        S["condition"]=st.selectbox("الوضع الصحي",["عادي","سكري","رياضيين","أطفال","حوامل"],index=["عادي","سكري","رياضيين","أطفال","حوامل"].index(S["condition"]) if S["condition"] in ["عادي","سكري","رياضيين","أطفال","حوامل"] else 0); save()
    if st.button("إفراغ السلة",use_container_width=True): S["cart"]={}; save(); st.rerun()
st.title("فريش مارت برو")

if page=="الرئيسية والمتجر":
    st.header("تسوّق بذكاء للفواكه والخضروات الطازجة")
    st.write("سلة ذكية، توصيات تناسب ذوقك، وشفافية كاملة للمصدر.")
    a,b=st.columns([3,1]); query=a.text_input("🔎 ابحث عن منتج أو فيتامين أو وصفة"); category=b.selectbox("التصنيف",["الكل","فواكه","خضروات"])
    a,b,c,d=st.columns(4); org=a.checkbox("🌱 عضوي"); local=b.checkbox("📍 محلي"); lowcal=c.checkbox("قليل السعرات"); lowcarbon=d.checkbox("منخفض الكربون")
    items=[p for p in PRODUCTS if (category=="الكل" or p["category"]==category) and (not query or query in p["name"] or any(query in t for t in p["tags"])) and (not org or p["organic"]) and (not local or p["local"]) and (not lowcal or p["nutrition"]["calories"]<50) and (not lowcarbon or p["carbonKg"]<1)]
    items.sort(key=score,reverse=True); st.subheader(f"المنتجات الطازجة · {len(items)} منتج")
    for start in range(0,len(items),4):
        cols=st.columns(4)
        for col,p in zip(cols,items[start:start+4]):
            with col:
                with st.container(border=True):
                    st.image(p["image"],use_container_width=True); st.markdown(f"**{p['name']}** · {p['price']:.2f} ر.س")
                    st.caption(f"{p['farm']} · {p['harvest']} · {p['distanceKm']} كم")
                    st.caption(f"⭐ {p['rating']} · 🌿 {p['ecoScore']} · حصة المزارع {p['farmerShare']}% · طعم {score(p):.0f}/10")
                    st.progress(p["ripeness"]["current"],text=f"درجة النضج · الذروة بعد {p['peakFlavorIn']} يوم")
                    st.caption(f"{p['nutrition']['calories']} سعرة · فيتامين سي {p['nutrition']['vitaminC']} · ألياف {p['nutrition']['fiber']}")
                    st.write(p["story"])
                    x,y,z=st.columns(3)
                    if x.button("أضف +",key=f"add{p['id']}",use_container_width=True): add(p["id"]); st.toast("أُضيف المنتج للسلة")
                    if y.button("♥" if p["id"] in S["wishlist"] else "♡",key=f"wish{p['id']}"):
                        if p["id"] in S["wishlist"]: S["wishlist"].remove(p["id"])
                        else: S["wishlist"].append(p["id"])
                        save(); st.rerun()
                    if z.button("⚖",key=f"cmp{p['id']}"):
                        if p["id"] not in S["compare"] and len(S["compare"])<3: S["compare"].append(p["id"])
                        elif len(S["compare"])>=3: st.toast("الحد الأقصى 3 منتجات")
                        save(); st.rerun()
    if S["wishlist"]: st.write("**المفضلة:** "+" · ".join(BY_ID[i]["name"] for i in S["wishlist"]))
    with st.expander("🤖 مساعد فريش الذكي"):
        with st.form("assistant"):
            prompt=st.text_input("اسأل عن المنتجات أو التغذية أو العروض")
            ask=st.form_submit_button("إرسال")
        if ask and prompt: S["history"].extend([prompt,assistant(prompt)]); save()
        for i,msg in enumerate(S["history"][-8:]): st.info(msg) if i%2 else st.write("أنت: "+msg)

elif page=="السلة الذكية":
    st.subheader("🛒 سلتك")
    if not S["cart"]: st.info("السلة فارغة. اختر منتجات من المتجر للبدء.")
    for key,q in list(S["cart"].items()):
        p=BY_ID[int(key)]; a,b,c,d=st.columns([4,1,1,1]); a.write(f"**{p['name']}** · {p['price']:.2f} ر.س × {q}")
        if b.button("−",key="minus"+key):
            if q<=1: del S["cart"][key]
            else: S["cart"][key]-=1
            save(); st.rerun()
        if c.button("+",key="plus"+key): S["cart"][key]+=1; save(); st.rerun()
        if d.button("حذف",key="del"+key): del S["cart"][key]; save(); st.rerun()
    if S["cart"]:
        ns={k:sum(BY_ID[int(i)]["nutrition"].get(k,0)*q for i,q in S["cart"].items()) for k in ("calories","vitaminC","fiber","protein")}
        a,b,c,d=st.columns(4); a.metric("الإجمالي",f"{total():.2f} ر.س"); b.metric("السعرات",ns["calories"]); c.metric("فيتامين سي",ns["vitaminC"]); d.metric("الألياف",ns["fiber"])
        st.metric("البصمة الكربونية",f"{sum(BY_ID[int(i)]['carbonKg']*q for i,q in S['cart'].items()):.2f} كجم")
        if st.button("✅ إتمام الطلب",type="primary"):
            for i,q in S["cart"].items():
                old=S["kitchen"].get(i,{"qty":0,"days":BY_ID[int(i)]["shelfDays"]}); S["kitchen"][i]={"qty":old["qty"]+q,"days":BY_ID[int(i)]["shelfDays"]}
            S["cart"]={}; save(); st.success("تم الطلب وتحديث مخزون المطبخ.")
    st.divider(); st.subheader("🎯 سلة محسّنة بالأهداف")
    cols=st.columns(5)
    for col,label in zip(cols,S["objectives"]): S["objectives"][label]=col.slider(label,0,100,int(S["objectives"][label]),key="o"+label)
    if st.button("ابنِ سلة محسّنة",type="primary"): smart_basket(); st.rerun()
    st.subheader("بصمة الطعم")
    cols=st.columns(4)
    for col,k,label in zip(cols,["sweet","bitter","crunch","acid"],["حلاوة","مرارة","قرمشة","حموضة"]): col.metric(label,f"{S['taste'][k]}/10")
    st.caption(f"عينات التعلّم: {S['taste']['samples']}"); save()

elif page=="المطبخ والتغذية":
    st.subheader("🏡 التوأم الرقمي للمطبخ")
    for i,x in S["kitchen"].items(): st.write(f"**{BY_ID[int(i)]['name']}** · {x['qty']} · متبقي {x['days']} أيام")
    if st.button("تأكيد توصيل تجريبي"):
        for i,q in S["cart"].items():
            old=S["kitchen"].get(i,{"qty":0,"days":BY_ID[int(i)]["shelfDays"]}); S["kitchen"][i]={"qty":old["qty"]+q,"days":BY_ID[int(i)]["shelfDays"]}
        S["cart"]={}; save(); st.success("تم تحديث مخزون المطبخ")
    exp=[BY_ID[int(i)]["name"] for i,x in S["kitchen"].items() if x["days"]<=3]
    if exp: st.warning("قريب الانتهاء: "+"، ".join(exp))
    st.subheader("🥗 الفجوة الغذائية الأسبوعية")
    weeks={"vitaminC":[70,85,60,90],"fiber":[18,20,15,22],"iron":[6,7,5,8],"potassium":[2200,2500,1800,2800],"protein":[35,40,30,42]}
    for k,v in weeks.items():
        avg=round(sum(v)/len(v)); target=IDEAL[k]*int(S["family"]); pct=min(100,round(avg/max(target,1)*100)); st.progress(pct,text=f"{LABELS[k]} · {pct}% ({avg} / {target})")
    st.subheader("الظروف الصحية والتعارضات")
    st.write(f"الوضع المحدد: {S['condition']} · حجم الأسرة: {S['family']} أفراد. ترتيب المنتجات يراعي احتياجاتك الغذائية وبصمة الطعم.")

elif page=="المقارنة":
    st.subheader("⚖️ مقارنة المنتجات (حتى 3)")
    ids=[i for i in S["compare"] if i in BY_ID]
    if not ids: st.info("أضف منتجات للمقارنة من المتجر.")
    else:
        if st.button("مسح المقارنة"): S["compare"]=[]; save(); st.rerun()
        rows={"السعر":lambda p:f"{p['price']} ر.س","التقييم":lambda p:p["rating"],"السعرات":lambda p:p["nutrition"]["calories"],"فيتامين سي":lambda p:p["nutrition"]["vitaminC"],"الألياف":lambda p:p["nutrition"]["fiber"],"عضوي":lambda p:"نعم" if p["organic"] else "لا","محلي":lambda p:"نعم" if p["local"] else "لا","الاستدامة":lambda p:p["ecoScore"],"حصة المزارع":lambda p:f"{p['farmerShare']}%","المزرعة":lambda p:p["farm"],"المسافة":lambda p:f"{p['distanceKm']} كم"}
        st.dataframe({"المعيار":list(rows),**{BY_ID[i]["name"]:[fn(BY_ID[i]) for fn in rows.values()] for i in ids}},hide_index=True,use_container_width=True)

elif page=="صندوق فريش":
    st.subheader("📦 صندوق فريش الأسبوعي")
    st.write("تشكيلة أسبوعية طازجة مع إمكانية تخصيص تفضيلاتك.")
    packs={"صغير":(49,"يكفي شخصين · 4–5 أصناف"),"متوسط":(89,"عائلة صغيرة · 7–8 أصناف"),"كبير":(139,"10–12 صنفاً")}
    cols=st.columns(3)
    for col,(name,(price,desc)) in zip(cols,packs.items()):
        with col,st.container(border=True):
            st.header(name); st.subheader(f"{price} ر.س / أسبوع"); st.write(desc+"\n\n✓ موسمي طازج · توصيل مجاني · تفضيلات مخصصة")
            if st.button("اختيار الصندوق",key="box"+name): S["box"]=name; save(); st.success("تم اختيار الصندوق")
    st.caption("الصندوق المختار: "+S["box"])

elif page=="تواصل معنا":
    st.subheader("📞 تواصل معنا")
    a,b,c=st.columns(3); a.write("**الهاتف**\n\n+966 50 123 4567"); b.write("**البريد**\n\nsupport@freshmart.sa"); c.write("**العنوان**\n\nالرياض، السعودية")
    with st.form("contact"):
        name=st.text_input("الاسم"); email=st.text_input("البريد الإلكتروني"); msg=st.text_area("رسالتك"); send=st.form_submit_button("إرسال")
        if send: st.success("تم إرسال رسالتك بنجاح") if name and email and msg else st.error("يرجى تعبئة الحقول")
    st.subheader("مميزات فريش مارت")
    st.write("سلة غذائية ذكية · توصيات ومقارنة · شفافية المصدر · صناديق أسبوعية · مساعد عربي · تتبع مخزون المطبخ")

st.divider(); st.caption("© 2026 فريش مارت برو")
