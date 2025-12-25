# IT Elura 34a Payment System

موقع أكاديمية IT Elura 34a المتخصصة في تدريب حراس الأمن وفقاً للمعيار الألماني §34a، مع نظام دفع Stripe LIVE متكامل.

## 🌟 المميزات

- ✅ تصميم Neon Glow احترافي (Cyan/Turquoise)
- ✅ نظام دفع Stripe LIVE كامل
- ✅ إيميلات تلقائية متعددة اللغات (عربي، ألماني، إنجليزي)
- ✅ قاعدة بيانات لإدارة المنتجات والطلبات
- ✅ رفع الكتب والملفات على S3
- ✅ واجهة سهلة الاستخدام

## 📦 المحتوى

### الأقسام الرئيسية
1. **Hero Section**: الصفحة الرئيسية مع عنوان جذاب
2. **Services**: خدمات الأكاديمية
3. **Why Us**: لماذا تختار IT Elura 34a
4. **Book**: عرض كتاب IHK-Lehrbuch2022
5. **Academy**: معلومات عن الأكاديمية
6. **Shop**: المتجر لشراء الكتب
7. **Contact**: معلومات التواصل

### نظام الدفع
- **Stripe Checkout**: صفحة دفع آمنة
- **Webhooks**: تأكيد الدفع تلقائياً
- **Email Notifications**: إرسال إيميل بعد الشراء
- **Database Tracking**: حفظ جميع الطلبات

## 📚 التوثيق

### 1. دليل التعديل
اقرأ `EDITING_GUIDE.md` لمعرفة كيفية:
- تعديل معلومات الاتصال (هاتف، إيميل، WhatsApp)
- تغيير النصوص والمحتوى
- تعديل الأسعار
- إضافة/تعديل/حذف المنتجات
- عرض الطلبات من قاعدة البيانات

### 2. دليل المتغيرات البيئية
اقرأ `ENV_VARIABLES_GUIDE.md` لمعرفة:
- جميع المتغيرات المُعدّة في المشروع
- كيفية الحصول على Stripe Keys
- كيفية إنشاء Gmail App Password
- كيفية إعداد Webhook

## 🚀 النشر

### خطوات النشر على Production

1. **افتح Management UI** (الزر في أعلى يمين الشات)
2. **انقر على Publish** (أعلى يمين)
3. **انتظر اكتمال النشر** (1-2 دقيقة)
4. **الموقع سيكون متاح على:**
   ```
   https://elura-34a-payment-system.manus.space
   ```

### بعد النشر

1. **تحديث Webhook في Stripe:**
   - اذهب إلى [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
   - تأكد من أن Endpoint URL هو:
     ```
     https://elura-34a-payment-system.manus.space/api/trpc/stripe.webhook
     ```
   - تأكد من اختيار الحدث: `checkout.session.completed`

2. **اختبار عملية الشراء:**
   - افتح الموقع
   - انقر على "شراء كتاب Sachkunde"
   - أكمل عملية الدفع
   - تحقق من وصول الإيميل

## 🗄️ قاعدة البيانات

### الجداول

#### 1. products
يحتوي على معلومات المنتجات:
- `id`: معرّف المنتج
- `nameAr`, `nameDe`, `nameEn`: الاسم بـ 3 لغات
- `descriptionAr`, `descriptionDe`, `descriptionEn`: الوصف بـ 3 لغات
- `price`: السعر (باليورو)
- `fileUrl`: رابط الملف على S3
- `stripeProductId`: معرّف المنتج في Stripe
- `isActive`: مفعّل أم لا

#### 2. orders
يحتوي على معلومات الطلبات:
- `id`: معرّف الطلب
- `customerName`: اسم العميل
- `customerEmail`: بريد العميل الإلكتروني
- `productId`: معرّف المنتج المشترى
- `amount`: المبلغ المدفوع
- `paymentStatus`: حالة الدفع (paid/pending)
- `stripeSessionId`: رقم الجلسة في Stripe
- `purchaseDate`: تاريخ الشراء

### إدارة البيانات

**من خلال Management UI:**
1. افتح **Management UI**
2. اذهب إلى **Database**
3. اختر الجدول المطلوب
4. يمكنك: إضافة، تعديل، حذف، تصدير البيانات

## 📧 نظام الإيميلات

### الإعدادات الحالية
- **البريد المرسل:** elura.sicherheit@gmail.com
- **اللغات المدعومة:** عربي، ألماني، إنجليزي
- **التصميم:** Neon Glow يطابق الموقع

### محتوى الإيميل
- شكر العميل على الشراء
- معلومات الطلب
- رابط تحميل الكتاب
- معلومات التواصل

## 🔧 التقنيات المستخدمة

### Frontend
- **React 19**: مكتبة بناء الواجهات
- **Vite**: أداة البناء السريعة
- **CSS3**: التصميم والتنسيق
- **Wouter**: التوجيه (Routing)

### Backend
- **Express 4**: خادم Node.js
- **tRPC 11**: API type-safe
- **Drizzle ORM**: التعامل مع قاعدة البيانات
- **Stripe API**: نظام الدفع
- **Nodemailer**: إرسال الإيميلات

### Database
- **MySQL/TiDB**: قاعدة البيانات

### Storage
- **AWS S3**: تخزين الملفات

## 📁 هيكل المشروع

```
elura-34a-payment-system/
├── client/                          # Frontend
│   ├── src/
│   │   ├── App.jsx                 # المكون الرئيسي
│   │   ├── App.css                 # التصميم
│   │   ├── components/
│   │   │   └── SimpleBuyButton.jsx # زر الشراء
│   │   └── assets/                 # الصور
│   └── index.html
├── server/                          # Backend
│   ├── routers.ts                  # tRPC endpoints
│   ├── db.ts                       # Database queries
│   ├── stripe.ts                   # Stripe integration
│   └── email.ts                    # Email system
├── drizzle/
│   └── schema.ts                   # Database schema
├── EDITING_GUIDE.md                # دليل التعديل
├── ENV_VARIABLES_GUIDE.md          # دليل المتغيرات البيئية
└── README.md                       # هذا الملف
```

## 🔒 الأمان

- ✅ جميع المفاتيح السرية محفوظة في Manus Secrets
- ✅ Stripe LIVE API (ليس TEST)
- ✅ Webhook Signature Verification
- ✅ HTTPS على جميع الاتصالات
- ✅ لا توجد مفاتيح في الكود

## 📞 الدعم

### معلومات التواصل
- **الهاتف:** +49 176 82129469
- **البريد الإلكتروني:** elura.sicherheit@gmail.com
- **WhatsApp:** [اضغط للمحادثة](https://wa.me/4917682129469)

### الروابط المهمة
- **Development:** https://3000-iiwqa8dzcqnwu8oti2fln-b5559b3e.us2.manus.computer
- **Production:** https://elura-34a-payment-system.manus.space
- **Stripe Dashboard:** https://dashboard.stripe.com
- **Management UI:** متاح في Manus Platform

## 📝 الترخيص

هذا المشروع ملك لـ IT Elura 34a Akademy.

---

**تم إنشاء هذا المشروع بواسطة Manus AI**
