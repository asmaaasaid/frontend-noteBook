# Book Store

موقع مؤلف ومتجر كتب.

## تشغيل المشروع
افتح ملف `index.html` في المتصفح مباشرة، ومش محتاج أي أدوات إضافية.

## هيكل الملفات
```
book-store/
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
- الأقسام: Reset, Base & Navbar, Hero & About, Best Section, Books, Video Section, Footer.
- `Responsive (Media Queries)`: كل الـ breakpoints في آخر الملف من الأكبر للأصغر (desktop first).

## تقنيات الـ Layout
- Grid بـ auto-fit في الكتب والفيديوهات، وFlexbox في الـ Navbar والـ Footer.


## Navbar Responsive
على الشاشات الأقل من 992px بيظهر زر قائمة (Hamburger) وبتتخفي الروابط، والضغط على الزر بيفتح ويقفل القائمة بإضافة class اسمه `nav-open` على الـ nav من خلال ملف `js/nav.js`. كود الـ CSS الخاص بيها في آخر الملف تحت `Mobile navbar (hamburger menu)`.

## هتتعلم ايه من المشروع ده
- ازاي تقسم ملف CSS كبير لأقسام واضحة وتسهل على نفسك الرجوع له.
- ازاي تستخدم CSS variables عشان تغير ألوان الموقع من مكان واحد.
- ازاي تخلي الصفحة Responsive بدون media queries كتير باستخدام `auto-fit` و `minmax()` و `clamp()`.

By : Asmaa Said | Frontend Developer
