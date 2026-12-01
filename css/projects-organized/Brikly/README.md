# Brikly

موقع شركة خدمات (Landing Page كاملة).

## تشغيل المشروع
افتح ملف `index.html` في المتصفح مباشرة، ومش محتاج أي أدوات إضافية.

## هيكل الملفات
```
Brikly/
├── index.html
├── css/
│   ├── all.min.css   (Font Awesome)
│   └── style.css     (كود المشروع كله)
├── js/
│   └── nav.js        (فتح وقفل قائمة الموبايل)
├── images/
└── webfonts/
```

## تقسيم ملف style.css
الملف مقسم لأقسام مرقمة، وفي أول الملف جدول محتويات (Table of contents):

- `Variables`: كل الألوان والخطوط في `:root` ويتم استخدامها بـ `var(--name)`.
- الأقسام: Reset & Base, Navbar, Main Text, Certificates Icon, About, Service, Project, Testimonial, Why Brikly.
- `Responsive (Media Queries)`: كل الـ breakpoints في آخر الملف من الأكبر للأصغر (desktop first).

## تقنيات الـ Layout
- Grid بـ auto-fit في الشهادات والخدمات والعملاء والكروت، وFlexbox في الـ Navbar.


## Navbar Responsive
على الشاشات الأقل من 992px بيظهر زر قائمة (Hamburger) وبتتخفي الروابط، والضغط على الزر بيفتح ويقفل القائمة بإضافة class اسمه `nav-open` على الـ nav من خلال ملف `js/nav.js`. كود الـ CSS الخاص بيها في آخر الملف تحت `Mobile navbar (hamburger menu)`.

## هتتعلم ايه من المشروع ده
- ازاي تقسم ملف CSS كبير لأقسام واضحة وتسهل على نفسك الرجوع له.
- ازاي تستخدم CSS variables عشان تغير ألوان الموقع من مكان واحد.
- ازاي تخلي الصفحة Responsive بدون media queries كتير باستخدام `auto-fit` و `minmax()` و `clamp()`.

By : Asmaa Said | Frontend Developer
