# Codocs — سوق المنتجات الرقمية التعليمية والبرمجية

منصة متكاملة لبيع المذكرات، الأكواد، قوالب المواقع، والحصص الإلكترونية  
مع نظام محفظة داخلية + تسليم آمن (Escrow) + أدوار متعددة.

## التقنيات

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Auth & DB**: Firebase Authentication + Firestore
- **Images**: Cloudinary (`wr6mpjlw` / preset `codocs`)
- **Files**: Firebase Storage (جاهز للربط)

## التشغيل

```bash
cd codocs
npm install --legacy-peer-deps
npm run dev
```

افتح http://localhost:3000

### متطلبات Firebase Console
1. Authentication → فعّل Email/Password + Google
2. Firestore → Test mode
3. (اختياري) Storage

### Cloudinary
- Cloud name: `wr6mpjlw`
- Upload preset: `codocs` (Unsigned)

## المميزات المنفذة

### للمشتري
- [x] تسجيل / دخول (إيميل + جوجل)
- [x] تصفح + فلترة متقدمة (سعر، تقييم، رخصة، مستوى، لغة، ترتيب...)
- [x] صفحة منتج كاملة + شراء
- [x] نظام المحفظة (شحن / سحب)
- [x] نظام الشراء الآمن (Escrow) — المبلغ يُحجز حتى التأكيد
- [x] طلباتي + تأكيد الاستلام + فتح نزاع
- [x] نقاط الولاء

### للبائع
- [x] طلب انضمام كبائع (موافقة إدارية)
- [x] لوحة البائع (إحصائيات + منتجات + طلبات)
- [x] إضافة منتج جديد (مع رفع صورة Cloudinary)
- [x] تسليم الطلبات
- [x] عمولة تلقائية (15% مجاني / 10% احترافي)

### للإدارة
- [x] لوحة إدارة (`/admin`)
- [x] الموافقة / رفض طلبات البائعين
- [x] متابعة كل الطلبات والعمولات
- [x] معالجة طلبات السحب

## هيكل المجلدات الرئيسي

```
src/
├── app/
│   ├── page.tsx                 # الرئيسية + فلاتر
│   ├── products/[id]/           # تفاصيل المنتج + شراء
│   ├── login / register
│   ├── dashboard/
│   │   ├── page.tsx             # لوحة المشتري
│   │   ├── wallet/              # شحن وسحب
│   │   ├── orders/              # طلباتي
│   │   └── seller/              # لوحة البائع + إضافة منتج
│   └── admin/                   # لوحة الإدارة
├── components/
│   ├── FilterSidebar.tsx        # الفلترة المتقدمة
│   ├── ProductCard.tsx
│   └── Navbar.tsx
├── context/AuthContext.tsx
├── lib/
│   ├── firebase.ts
│   ├── cloudinary.ts
│   ├── services.ts              # كل منطق الأعمال (Escrow, Wallet...)
│   └── utils.ts
└── types/index.ts               # كل الأنواع
```

## تدفق الشراء الآمن (Escrow)

1. المشتري يضغط "شراء" → يتحقق من الرصيد
2. المبلغ ينتقل من **متاح** → **محجوز**
3. يُنشأ طلب بحالة `pending_delivery`
4. البائع يسلم الرابط/الملف
5. المشتري يؤكد الاستلام (أو تأكيد تلقائي بعد 3 أيام)
6. المبلغ يُحوّل إلى رصيد البائع ناقص العمولة

## ملاحظات مهمة

- الشحن حالياً فوري للتجربة (في الإنتاج اربطه بـ webhook دفع)
- لوحة الإدارة محمية بـ email أو role = admin
- غيّر `ADMIN_EMAILS` في `src/app/admin/page.tsx`
- قبل الإطلاق اكتب Security Rules لـ Firestore

---
Codocs — تم بناؤه كتحدي كامل 🚀
