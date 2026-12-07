# نظام إدارة المكتبة

تطبيق لإدارة مكتبة صغيرة من خلال واجهة React وخادم REST محلي مبني باستخدام JSON Server. يتيح إدارة المؤلفين والكتب والإعارات، مع تحديث حالة الكتاب عند إعارته أو إرجاعه.

## المزايا

- إضافة المؤلفين وتعديلهم وحذفهم.
- إضافة الكتب وتعديلها وحذفها، مع ربط كل كتاب بمؤلف.
- تصفية الكتب حسب المؤلف أو التصنيف.
- تسجيل إعارة كتاب ومتابعة تاريخ الإعارة والإرجاع.
- تحديث توفر الكتاب عند إرجاعه.
- عرض حالات التحميل والأخطاء وتأكيد الحذف.

## بنية المشروع

```text
Library Manager/
├── js-server/
│   ├── data.json                 # بيانات تجريبية يخدمها JSON Server
│   └── package.json              # إعدادات وأوامر الخادم
└── react-Library/
    ├── src/
    │   ├── components/           # صفحات المؤلفين والكتب والإعارات والمكونات المشتركة
    │   ├── services/api.js       # طلبات الواجهة إلى REST API
    │   ├── App.jsx               # المسارات الرئيسية
    │   └── main.jsx              # نقطة تشغيل React
    └── package.json              # إعدادات وأوامر الواجهة
```

## المتطلبات

- Node.js و npm.

## التشغيل المحلي

ثبّت الاعتماديات مرة واحدة:

```bash
cd js-server
npm install
cd ../react-Library
npm install
```

شغّل الخادم والواجهة في نافذتي طرفية منفصلتين، من مجلد المشروع الرئيسي:

```bash
npm --prefix js-server run dev
```

```bash
npm --prefix react-Library run dev
```

افتح عنوان Vite الظاهر في الطرفية (غالبًا `http://localhost:5173`). يعمل JSON Server على `http://localhost:3000`، وتُحفظ التغييرات في `js-server/data.json`.

## الفحص والبناء

```bash
npm --prefix react-Library run lint
npm --prefix react-Library run build
```

## نقاط مهمة

- عنوان الـ API مضبوط حاليًا على `http://localhost:3000` في `react-Library/src/services/api.js`.
- يحتوي `js-server/data.json` على بيانات عينة للمؤلفين والكتب والإعارات، ويُعدّلها التطبيق أثناء التشغيل.
- JSON Server مخصص للتطوير المحلي؛ لا تستخدم بيانات شخصية حقيقية عند نشر المشروع أو تشغيله للعامة.
