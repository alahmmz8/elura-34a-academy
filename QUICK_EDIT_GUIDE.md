# دليل التعديل السريع ⚡

هذا الدليل يوضح **بالضبط** أين تعدّل المعلومات الأساسية في المشروع.

---

## 📞 1. تغيير رقم الهاتف والإيميل و WhatsApp

### الملف: `client/src/App.jsx`

ابحث عن قسم "Contact" في نهاية الملف (حوالي السطر 300):

```jsx
{/* قسم التواصل */}
<section id="contact" className="contact-section">
  <div className="container">
    <h2>تواصل معنا</h2>
    <div className="contact-info">
      
      {/* رقم الهاتف */}
      <div className="contact-item">
        <span className="icon">📞</span>
        <div>
          <h3>الهاتف</h3>
          <p>+49 176 82129469</p>  {/* ← غيّر هنا */}
        </div>
      </div>
      
      {/* البريد الإلكتروني */}
      <div className="contact-item">
        <span className="icon">✉️</span>
        <div>
          <h3>البريد الإلكتروني</h3>
          <p>elura.sicherheit@gmail.com</p>  {/* ← غيّر هنا */}
        </div>
      </div>
      
      {/* WhatsApp */}
      <div className="contact-item">
        <span className="icon">💬</span>
        <div>
          <h3>WhatsApp</h3>
          <a href="https://wa.me/4917682129469">  {/* ← غيّر الرقم هنا (بدون + أو مسافات) */}
            اضغط للمحادثة
          </a>
        </div>
      </div>
      
    </div>
  </div>
</section>
```

---

## 📝 2. تغيير النصوص

### الملف: `client/src/App.jsx`

#### أ) العنوان الرئيسي (Hero)

ابحث عن `<section className="hero">` (حوالي السطر 50):

```jsx
<section className="hero">
  <div className="hero-content">
    <h1>IT Elura 34a Akademy</h1>  {/* ← العنوان الرئيسي */}
    <p className="tagline">
      أكاديمية متخصصة في تدريب حراس الأمن وفقاً للمعيار الألماني §34a
    </p>  {/* ← الوصف */}
    <a href="#book" className="cta-button">
      ابدأ رحلتك الآن  {/* ← نص الزر */}
    </a>
  </div>
</section>
```

#### ب) قسم "لماذا نحن"

ابحث عن `<section id="why-us">` (حوالي السطر 100):

```jsx
<section id="why-us" className="why-us-section">
  <div className="container">
    <h2>لماذا تختار IT Elura 34a؟</h2>  {/* ← العنوان */}
    <div className="features-grid">
      <div className="feature-card">
        <h3>🎓 تدريب معتمد</h3>  {/* ← عنوان الميزة */}
        <p>
          برامج تدريبية معتمدة وفقاً للمعايير الألمانية
        </p>  {/* ← وصف الميزة */}
      </div>
      {/* ... باقي الميزات */}
    </div>
  </div>
</section>
```

#### ج) قسم الكتاب

ابحث عن `<section id="book">` (حوالي السطر 150):

```jsx
<section id="book" className="book-section">
  <div className="container">
    <h2>كتاب IHK-Lehrbuch2022</h2>  {/* ← عنوان الكتاب */}
    <p className="book-description">
      الكتاب الرسمي المعتمد للتحضير لامتحان §34a
    </p>  {/* ← وصف الكتاب */}
  </div>
</section>
```

---

## 💰 3. تغيير الأسعار

### الملف: `client/src/App.jsx`

ابحث عن `<SimpleBuyButton>` (حوالي السطر 200):

```jsx
<SimpleBuyButton
  productId="1"
  price={50}  {/* ← غيّر السعر هنا (رقم فقط، بدون €) */}
  buttonText="شراء كتاب Sachkunde (€50)"  {/* ← غيّر النص والسعر هنا */}
/>
```

⚠️ **مهم:** يجب أن يكون السعر في `price={}` مطابق للسعر في `buttonText`

---

## 🛒 4. إدارة المنتجات

### الطريقة 1: من خلال Management UI (الأسهل)

1. افتح **Management UI** (الزر في أعلى يمين الشات)
2. اذهب إلى **Database**
3. اختر جدول **products**
4. يمكنك:
   - **إضافة منتج:** انقر على `+ Add Row`
   - **تعديل منتج:** انقر على السطر ثم `Edit`
   - **حذف منتج:** انقر على السطر ثم `Delete`

### الطريقة 2: من خلال الكود

#### الملف: `drizzle/schema.ts`

```typescript
export const products = sqliteTable('products', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nameAr: text('name_ar').notNull(),      // الاسم بالعربية
  nameDe: text('name_de').notNull(),      // الاسم بالألمانية
  nameEn: text('name_en').notNull(),      // الاسم بالإنجليزية
  descriptionAr: text('description_ar'),  // الوصف بالعربية
  descriptionDe: text('description_de'),  // الوصف بالألمانية
  descriptionEn: text('description_en'),  // الوصف بالإنجليزية
  price: real('price').notNull(),         // السعر
  fileUrl: text('file_url'),              // رابط الملف على S3
  stripeProductId: text('stripe_product_id'),
  isActive: integer('is_active', { mode: 'boolean' }).default(true),
});
```

---

## 🎨 5. تغيير الألوان

### الملف: `client/src/App.css`

ابحث عن `:root` في بداية الملف:

```css
:root {
  --primary-color: #00D9FF;    /* ← اللون الأساسي (Cyan) */
  --secondary-color: #FF6B6B;  /* ← اللون الثانوي */
  --background-color: #000814; /* ← لون الخلفية */
  --text-color: #ffffff;       /* ← لون النص */
  --card-bg: rgba(0, 8, 20, 0.8);
  --border-color: rgba(0, 217, 255, 0.3);
}
```

---

## 📧 6. تغيير إعدادات الإيميل

### الملف: `.env` (في المجلد الرئيسي)

```env
# البريد الإلكتروني المرسل
GMAIL_USER=elura.sicherheit@gmail.com  # ← غيّر هنا

# كلمة مرور التطبيق من Gmail
GMAIL_PASSWORD=xxxx xxxx xxxx xxxx  # ← غيّر هنا
```

⚠️ **ملاحظة:** يجب استخدام **App Password** وليس كلمة المرور العادية.

كيفية الحصول على App Password:
1. اذهب إلى: https://myaccount.google.com/apppasswords
2. أنشئ كلمة مرور جديدة
3. انسخها هنا

---

## 💳 7. تغيير إعدادات Stripe

### الملف: `.env`

```env
# المفتاح العام (يظهر في Frontend)
STRIPE_PUBLIC_KEY=pk_live_XXXXXXXX  # ← غيّر هنا

# المفتاح السري (Backend فقط)
STRIPE_SECRET_KEY=sk_live_XXXXXXXX  # ← غيّر هنا

# مفتاح Webhook
STRIPE_WEBHOOK_SECRET=whsec_XXXXXXXX  # ← غيّر هنا
```

احصل على المفاتيح من:
- https://dashboard.stripe.com/apikeys
- https://dashboard.stripe.com/webhooks

---

## 🚀 8. بعد التعديل

### خطوات النشر:

1. **احفظ جميع الملفات**
2. **ارفع المشروع على Manus Platform**
3. **انقر على Publish في Management UI**
4. **حدّث Webhook URL في Stripe Dashboard**

---

## 📂 ملخص الملفات المهمة

| الملف | الوظيفة |
|-------|---------|
| `client/src/App.jsx` | جميع النصوص والمحتوى |
| `client/src/App.css` | الألوان والتصميم |
| `drizzle/schema.ts` | مخطط قاعدة البيانات |
| `.env` | المتغيرات البيئية والمفاتيح |
| `server/stripe.ts` | منطق Stripe |
| `server/email.ts` | نظام الإيميلات |

---

## 🆘 مشاكل شائعة

### المشكلة: الموقع لا يعمل بعد التعديل
**الحل:** تأكد من عدم وجود أخطاء في الكود (أقواس مفقودة، فواصل منقوطة)

### المشكلة: زر الشراء لا يعمل
**الحل:** تأكد من:
- `productId` صحيح (موجود في قاعدة البيانات)
- المنتج `isActive = true`
- Stripe keys صحيحة في `.env`

### المشكلة: الإيميلات لا تصل
**الحل:** تأكد من:
- `GMAIL_USER` و `GMAIL_PASSWORD` صحيحة
- استخدام App Password وليس كلمة المرور العادية
- تحقق من مجلد Spam

---

**للمزيد من التفاصيل، راجع:**
- `EDITING_GUIDE.md` - دليل شامل
- `ENV_VARIABLES_GUIDE.md` - شرح المتغيرات البيئية
- `README.md` - نظرة عامة على المشروع
