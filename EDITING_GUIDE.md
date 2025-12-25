# دليل تعديل موقع IT Elura 34a Payment System

هذا الدليل يشرح بالتفصيل كيفية تعديل محتوى الموقع، الأسعار، معلومات الاتصال، والمنتجات بدون الحاجة للرجوع إلى المطور.

---

## 📋 جدول المحتويات

1. [معلومات الاتصال](#1-معلومات-الاتصال)
2. [النصوص والمحتوى](#2-النصوص-والمحتوى)
3. [الأسعار](#3-الأسعار)
4. [إدارة المنتجات](#4-إدارة-المنتجات)
5. [عرض الطلبات](#5-عرض-الطلبات)
6. [النشر بعد التعديل](#6-النشر-بعد-التعديل)

---

## 1. معلومات الاتصال

### 📍 الموقع في الكود

**الملف:** `client/src/App.jsx`

**السطور:** ابحث عن قسم "Contact" في نهاية الملف

### ✏️ كيفية التعديل

```jsx
// ابحث عن هذا القسم في App.jsx
<section id="contact" className="contact-section">
  <div className="container">
    <h2>تواصل معنا</h2>
    <div className="contact-info">
      <div className="contact-item">
        <span className="icon">📞</span>
        <div>
          <h3>الهاتف</h3>
          <p>+49 176 82129469</p>  {/* غيّر هنا */}
        </div>
      </div>
      <div className="contact-item">
        <span className="icon">✉️</span>
        <div>
          <h3>البريد الإلكتروني</h3>
          <p>elura.sicherheit@gmail.com</p>  {/* غيّر هنا */}
        </div>
      </div>
      <div className="contact-item">
        <span className="icon">💬</span>
        <div>
          <h3>WhatsApp</h3>
          <a href="https://wa.me/4917682129469">  {/* غيّر الرابط هنا */}
            اضغط للمحادثة
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
```

### 📝 ملاحظات

- **رقم WhatsApp:** تأكد من تغيير الرقم في الرابط `https://wa.me/XXXXXXXXXXX` (بدون + أو مسافات)
- **البريد الإلكتروني:** يجب أن يكون صالحاً لاستقبال رسائل تأكيد الطلبات
- **الهاتف:** يمكن كتابته بأي صيغة تفضلها

---

## 2. النصوص والمحتوى

### 📍 الموقع في الكود

**الملف:** `client/src/App.jsx`

### ✏️ الأقسام القابلة للتعديل

#### أ) القسم الرئيسي (Hero Section)

```jsx
<section className="hero">
  <div className="hero-content">
    <h1>IT Elura 34a Akademy</h1>  {/* العنوان الرئيسي */}
    <p className="tagline">
      أكاديمية متخصصة في تدريب حراس الأمن وفقاً للمعيار الألماني §34a
    </p>  {/* الوصف */}
    <a href="#book" className="cta-button">
      ابدأ رحلتك الآن
    </a>  {/* نص الزر */}
  </div>
</section>
```

#### ب) قسم "لماذا نحن" (Why Us)

```jsx
<section id="why-us" className="why-us-section">
  <div className="container">
    <h2>لماذا تختار IT Elura 34a؟</h2>  {/* العنوان */}
    <div className="features-grid">
      <div className="feature-card">
        <h3>🎓 تدريب معتمد</h3>  {/* عنوان الميزة */}
        <p>
          برامج تدريبية معتمدة وفقاً للمعايير الألمانية
        </p>  {/* وصف الميزة */}
      </div>
      {/* كرر لباقي الميزات */}
    </div>
  </div>
</section>
```

#### ج) قسم الكتاب (Book Section)

```jsx
<section id="book" className="book-section">
  <div className="container">
    <h2>كتاب IHK-Lehrbuch2022</h2>  {/* عنوان الكتاب */}
    <p className="book-description">
      الكتاب الرسمي المعتمد للتحضير لامتحان §34a
    </p>  {/* وصف الكتاب */}
    <SimpleBuyButton
      productId="1"
      price={50}  {/* السعر */}
      buttonText="شراء كتاب Sachkunde (€50)"  {/* نص الزر */}
    />
  </div>
</section>
```

### 📝 ملاحظات

- **الرموز التعبيرية (Emojis):** يمكن تغييرها أو حذفها حسب الرغبة
- **النصوص الطويلة:** يمكن تقسيمها على عدة أسطر للوضوح
- **الروابط الداخلية:** تبدأ بـ `#` (مثل `#book`, `#contact`)

---

## 3. الأسعار

### 📍 الموقع في الكود

**الملف:** `client/src/App.jsx`

### ✏️ كيفية التعديل

#### أ) سعر الكتاب

```jsx
<SimpleBuyButton
  productId="1"
  price={50}  {/* غيّر السعر هنا (بالأرقام فقط، بدون €) */}
  buttonText="شراء كتاب Sachkunde (€50)"  {/* غيّر النص هنا */}
/>
```

#### ب) أسعار الدورات (إذا أضفتها لاحقاً)

```jsx
<div className="course-card">
  <h3>دورة §34a الكاملة</h3>
  <p className="price">€299</p>  {/* غيّر السعر هنا */}
  <SimpleBuyButton
    productId="2"
    price={299}  {/* نفس السعر بالأرقام */}
    buttonText="سجّل الآن (€299)"
  />
</div>
```

### ⚠️ تحذير مهم

- **يجب تطابق السعر** في `price={}` مع السعر في `buttonText`
- **يجب تطابق السعر** مع السعر في قاعدة البيانات (انظر القسم التالي)

---

## 4. إدارة المنتجات

### 📍 الموقع

**Management UI → Database → products**

### ✏️ كيفية التعديل

#### أ) عرض المنتجات الحالية

1. افتح **Management UI** (الزر في أعلى يمين الشات)
2. اذهب إلى **Database**
3. اختر جدول **products**
4. ستشاهد جميع المنتجات

#### ب) إضافة منتج جديد

1. انقر على **+ Add Row**
2. املأ الحقول:
   - **nameAr:** اسم المنتج بالعربية (مثل: "كتاب Sachkunde")
   - **nameDe:** اسم المنتج بالألمانية (مثل: "Sachkunde Buch")
   - **nameEn:** اسم المنتج بالإنجليزية (مثل: "Sachkunde Book")
   - **descriptionAr:** وصف المنتج بالعربية
   - **descriptionDe:** وصف المنتج بالألمانية
   - **descriptionEn:** وصف المنتج بالإنجليزية
   - **price:** السعر (بالأرقام فقط، مثل: 50)
   - **fileUrl:** رابط الملف (PDF/ZIP) على S3
   - **stripeProductId:** اتركه فارغاً (سيتم ملؤه تلقائياً)
   - **isActive:** ✓ (لتفعيل المنتج)
3. انقر على **Save**

#### ج) تعديل منتج موجود

1. انقر على السطر المراد تعديله
2. عدّل الحقول المطلوبة
3. انقر على **Save**

#### د) حذف منتج

1. انقر على السطر المراد حذفه
2. انقر على **Delete**
3. أكّد الحذف

### 📝 ملاحظات

- **fileUrl:** يجب أن يكون رابط S3 كامل (يبدأ بـ `https://`)
- **isActive:** إذا كان غير مفعّل، لن يظهر المنتج في الموقع
- **السعر:** يجب أن يطابق السعر في الكود (انظر القسم 3)

---

## 5. عرض الطلبات

### 📍 الموقع

**Management UI → Database → orders**

### 👀 كيفية العرض

1. افتح **Management UI**
2. اذهب إلى **Database**
3. اختر جدول **orders**
4. ستشاهد جميع الطلبات مع:
   - اسم العميل
   - البريد الإلكتروني
   - حالة الدفع (paid/pending)
   - المبلغ
   - تاريخ الشراء
   - رقم الطلب (Stripe Session ID)

### 📊 تصدير البيانات

1. انقر على **Export** في أعلى الجدول
2. اختر **CSV** أو **JSON**
3. افتح الملف في Excel أو Google Sheets

### 📝 ملاحظات

- **paymentStatus = paid:** الدفع تم بنجاح
- **paymentStatus = pending:** الدفع قيد الانتظار (لم يكتمل)
- **customerEmail:** تم إرسال إيميل تأكيد إلى هذا العنوان

---

## 6. النشر بعد التعديل

### 🚀 خطوات النشر

#### أ) حفظ Checkpoint

1. بعد إجراء التعديلات في الكود
2. ارجع إلى الشات
3. اطلب من Manus: "احفظ checkpoint"
4. انتظر حتى يتم الحفظ

#### ب) النشر

1. افتح **Management UI**
2. انقر على **Publish** (أعلى يمين)
3. انتظر حتى يكتمل النشر (1-2 دقيقة)
4. سيصبح الموقع متاح على:
   ```
   https://elura-34a-payment-system.manus.space
   ```

#### ج) التحقق

1. افتح الرابط في متصفحك
2. تأكد من ظهور التعديلات
3. جرّب عملية شراء تجريبية

### ⚠️ تحذيرات

- **لا تنشر** قبل حفظ Checkpoint
- **اختبر** التعديلات على رابط Development قبل النشر
- **احتفظ** بنسخة احتياطية من الكود

---

## 📂 هيكل المشروع

```
elura-34a-payment-system/
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── App.jsx           # الملف الرئيسي (هنا تعدّل النصوص)
│   │   ├── App.css           # التصميم (الألوان، الخطوط)
│   │   ├── components/
│   │   │   └── SimpleBuyButton.jsx  # زر الشراء
│   │   └── assets/           # الصور
│   └── index.html            # صفحة HTML الرئيسية
├── server/                    # Backend (Express + tRPC)
│   ├── routers.ts            # API endpoints
│   ├── db.ts                 # Database queries
│   ├── stripe.ts             # Stripe integration
│   └── email.ts              # Email system
├── drizzle/
│   └── schema.ts             # Database schema
├── .env                       # Environment variables (لا تشاركه!)
└── package.json              # Dependencies

```

---

## 🔧 نصائح إضافية

### 1. تغيير الألوان

**الملف:** `client/src/App.css`

```css
:root {
  --primary-color: #00D9FF;    /* اللون الأساسي (Cyan) */
  --secondary-color: #FF6B6B;  /* اللون الثانوي (أحمر) */
  --background-color: #000814; /* لون الخلفية */
  --text-color: #ffffff;       /* لون النص */
}
```

### 2. تغيير الخط

**الملف:** `client/index.html`

```html
<!-- ابحث عن هذا السطر وغيّر اسم الخط -->
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
```

ثم في `client/src/App.css`:

```css
body {
  font-family: 'Cairo', sans-serif;  /* غيّر اسم الخط هنا */
}
```

### 3. إضافة صور جديدة

1. ضع الصورة في `client/src/assets/`
2. استوردها في `App.jsx`:
   ```jsx
   import myImage from './assets/my-image.jpg';
   ```
3. استخدمها:
   ```jsx
   <img src={myImage} alt="وصف الصورة" />
   ```

### 4. تحسين الصور (تقليل الحجم)

- استخدم أدوات مثل [TinyPNG](https://tinypng.com/) أو [Squoosh](https://squoosh.app/)
- حوّل الصور الكبيرة إلى WebP
- الحجم المثالي: أقل من 500 KB لكل صورة

---

## 🆘 حل المشاكل الشائعة

### المشكلة: الموقع لا يعمل بعد التعديل

**الحل:**
1. تأكد من عدم وجود أخطاء في الكود (أقواس مفقودة، فواصل منقوطة)
2. افتح Management UI → Code → Console وابحث عن أخطاء
3. إذا لم تنجح، استعد آخر Checkpoint يعمل

### المشكلة: زر الشراء لا يعمل

**الحل:**
1. تأكد من أن `productId` صحيح (موجود في قاعدة البيانات)
2. تأكد من أن المنتج `isActive = true`
3. تأكد من أن Stripe keys صحيحة في Settings → Secrets

### المشكلة: الإيميلات لا تصل

**الحل:**
1. تحقق من Gmail credentials في Settings → Secrets
2. تأكد من أن `GMAIL_USER` و `GMAIL_PASSWORD` صحيحة
3. تحقق من مجلد Spam في البريد الإلكتروني

---

## 📞 الدعم

إذا واجهت أي مشكلة:
1. راجع هذا الدليل أولاً
2. تحقق من Management UI → Dashboard → Logs
3. اتصل بالمطور إذا استمرت المشكلة

---

**تم إنشاء هذا الدليل بواسطة Manus AI**
