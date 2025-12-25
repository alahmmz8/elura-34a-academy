# دليل المتغيرات البيئية (Environment Variables)

هذا الملف يشرح جميع المتغيرات البيئية المستخدمة في المشروع وكيفية الحصول عليها.

---

## ⚠️ ملاحظة مهمة

**جميع المتغيرات البيئية مُعدّة مسبقاً في Manus Platform!**

لا تحتاج لإنشاء ملف `.env` يدوياً. جميع القيم محفوظة بشكل آمن في:
```
Management UI → Settings → Secrets
```

---

## 📋 قائمة المتغيرات المُعدّة

### 1. قاعدة البيانات

| المتغير | القيمة الحالية | الوصف |
|---------|----------------|-------|
| `DATABASE_URL` | (مُعد تلقائياً) | رابط قاعدة البيانات MySQL/TiDB |

### 2. المصادقة والجلسات

| المتغير | القيمة الحالية | الوصف |
|---------|----------------|-------|
| `JWT_SECRET` | (مُعد تلقائياً) | مفتاح سري لتوقيع الجلسات |
| `VITE_APP_ID` | (مُعد تلقائياً) | معرّف التطبيق في Manus |
| `OAUTH_SERVER_URL` | https://api.manus.im | رابط خادم OAuth |
| `VITE_OAUTH_PORTAL_URL` | (مُعد تلقائياً) | رابط بوابة تسجيل الدخول |
| `OWNER_OPEN_ID` | (مُعد تلقائياً) | معرّف المالك |
| `OWNER_NAME` | (مُعد تلقائياً) | اسم المالك |

### 3. Stripe (نظام الدفع)

| المتغير | القيمة الحالية | الوصف |
|---------|----------------|-------|
| `STRIPE_PUBLIC_KEY` | pk_live_51QkYd9E9Nqey2dKA... | المفتاح العام (يظهر في Frontend) |
| `STRIPE_SECRET_KEY` | sk_live_51QkYd9E9Nqey2dKA... | المفتاح السري (Backend فقط) |
| `STRIPE_WEBHOOK_SECRET` | whsec_Jr5I8dzdaIm8LCNJY4lTwrXYA6zGjhCJ | مفتاح Webhook |

**Webhook URL:**
```
https://elura-34a-payment-system.manus.space/api/trpc/stripe.webhook
```

### 4. البريد الإلكتروني (Gmail)

| المتغير | القيمة الحالية | الوصف |
|---------|----------------|-------|
| `GMAIL_USER` | elura.sicherheit@gmail.com | البريد الإلكتروني للإرسال |
| `GMAIL_PASSWORD` | (مُعد - App Password) | كلمة مرور التطبيق من Gmail |

### 5. Manus Built-in APIs

| المتغير | القيمة الحالية | الوصف |
|---------|----------------|-------|
| `BUILT_IN_FORGE_API_URL` | (مُعد تلقائياً) | رابط APIs الداخلية |
| `BUILT_IN_FORGE_API_KEY` | (مُعد تلقائياً) | مفتاح APIs (Backend) |
| `VITE_FRONTEND_FORGE_API_URL` | (مُعد تلقائياً) | رابط APIs (Frontend) |
| `VITE_FRONTEND_FORGE_API_KEY` | (مُعد تلقائياً) | مفتاح APIs (Frontend) |

### 6. التحليلات (Analytics)

| المتغير | القيمة الحالية | الوصف |
|---------|----------------|-------|
| `VITE_ANALYTICS_ENDPOINT` | (مُعد تلقائياً) | رابط خدمة التحليلات |
| `VITE_ANALYTICS_WEBSITE_ID` | (مُعد تلقائياً) | معرّف الموقع |

### 7. العلامة التجارية (Branding)

| المتغير | القيمة الحالية | الوصف |
|---------|----------------|-------|
| `VITE_APP_TITLE` | IT Elura 34a Akademy | اسم الموقع |
| `VITE_APP_LOGO` | /logo.png | مسار شعار الموقع |

---

## 🔧 كيفية تعديل المتغيرات

### الطريقة 1: من خلال Management UI (موصى بها)

1. افتح **Management UI**
2. اذهب إلى **Settings → Secrets**
3. ابحث عن المتغير المطلوب
4. انقر على **Edit** أو **Delete**
5. احفظ التغييرات

### الطريقة 2: من خلال Manus AI

اطلب من Manus:
```
غيّر VITE_APP_TITLE إلى "اسم جديد"
```

---

## 🔑 كيفية الحصول على المفاتيح (للمشاريع الجديدة)

### 1. Stripe Keys

#### أ) Public Key & Secret Key

1. اذهب إلى [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. سجّل دخول أو أنشئ حساب
3. انقر على **Developers → API keys**
4. انسخ:
   - **Publishable key** (يبدأ بـ `pk_live_...`)
   - **Secret key** (يبدأ بـ `sk_live_...`)

⚠️ **تأكد من استخدام LIVE keys وليس TEST keys!**

#### ب) Webhook Secret

1. في Stripe Dashboard، اذهب إلى **Developers → Webhooks**
2. انقر على **+ Add endpoint**
3. أدخل Endpoint URL:
   ```
   https://your-domain.manus.space/api/trpc/stripe.webhook
   ```
4. اختر الأحداث (Events):
   - `checkout.session.completed` ✓
5. انقر على **Add endpoint**
6. انسخ **Signing secret** (يبدأ بـ `whsec_...`)

### 2. Gmail App Password

#### الخطوات:

1. تأكد من تفعيل **2-Factor Authentication** على حساب Gmail
2. اذهب إلى [Google App Passwords](https://myaccount.google.com/apppasswords)
3. اختر:
   - **Select app:** Mail
   - **Select device:** Other (Custom name)
4. أدخل اسم: "Elura Payment System"
5. انقر على **Generate**
6. انسخ كلمة المرور (16 حرف)
7. استخدمها في `GMAIL_PASSWORD`

⚠️ **لا تستخدم كلمة المرور العادية لحساب Gmail!**

---

## 🔒 أمان المتغيرات البيئية

### ✅ افعل:

- احتفظ بالمفاتيح في Manus Secrets فقط
- استخدم LIVE keys في Production
- استخدم TEST keys في Development
- راجع المفاتيح بشكل دوري

### ❌ لا تفعل:

- لا ترفع ملف `.env` على GitHub
- لا تشارك المفاتيح السرية مع أحد
- لا تكتب المفاتيح في الكود مباشرة
- لا تستخدم TEST keys في Production

---

## 🧪 اختبار المتغيرات

### 1. اختبار Stripe

```bash
# في terminal
curl -u sk_live_YOUR_SECRET_KEY: https://api.stripe.com/v1/balance
```

إذا نجح، ستحصل على رد JSON بمعلومات الرصيد.

### 2. اختبار Gmail

```javascript
// في server/email.ts
await sendEmail({
  to: 'your-test-email@example.com',
  subject: 'Test Email',
  html: '<p>This is a test</p>'
});
```

إذا نجح، ستصل رسالة إلى البريد الإلكتروني.

### 3. اختبار Webhook

1. افتح Stripe Dashboard → Webhooks
2. اختر الـ webhook المُنشأ
3. انقر على **Send test webhook**
4. اختر `checkout.session.completed`
5. تحقق من Logs في Management UI

---

## 📞 الدعم

إذا واجهت مشكلة في المتغيرات البيئية:

1. تحقق من **Management UI → Settings → Secrets**
2. راجع **Management UI → Dashboard → Logs**
3. اختبر كل متغير على حدة
4. اتصل بالدعم الفني إذا استمرت المشكلة

---

**تم إنشاء هذا الدليل بواسطة Manus AI**


## Admin Dashboard

- `ADMIN_CODE` — secret code for /admin login (example: 414141)
- `ADMIN_TOKEN_SECRET` — random secret used to sign admin token (set a long random string)
