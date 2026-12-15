// ============================================================
// إعدادات مكتبة التميز — كلية التربية النوعية، جامعة الزقازيق
// ملحوظة: الأسعار والأقسام وأرقام التحويل بعد ربط Firebase
// بتتعدّل من لوحة الإدارة وبتتزامن لحظيًا عند كل المستخدمين.
// القيم اللي هنا هي القيم المبدئية بس.
// ============================================================

window.APP_CONFIG = {
  libraryName: "مكتبة التميز",
  ownerName: "زياد عبداللطيف",

  // أرقام التحويل (كاش فقط — مش إنستاباي)
  transferNumbers: [
    { label: "اتصالات كاش", number: "01288149193", note: "الرقم محوّل من أورانج" },
    { label: "فودافون كاش", number: "01020140855", note: "" }
  ],

  // أقسام وبرامج كلية التربية النوعية — جامعة الزقازيق
  departments: [
    "التربية الفنية",
    "التربية الموسيقية",
    "الاقتصاد المنزلي",
    "تكنولوجيا التعليم",
    "تكنو كريدت",
    "الإعلام التربوي",
    "معلم الفصل والتعليم المجتمعي",
    "اللغة الإنجليزية",
    "تكنولوجيا التعليم لذوي الإعاقة",
    "إعداد معلم الحاسب الآلي لذوي الإعاقة"
  ],

  // أسعار مبدئية وهمية (بالجنيه) — عدّلها من لوحة الإدارة في أي وقت
  defaultPrices: {
    notes: 150,      // مذكرات
    books: 200,      // كتب
    graduation: 500, // حفلة التخرج
    prep: 100        // دفاتر تحضير
  }
};

// ============================================================
// تنبيه تيليجرام: رابط الـ Cloudflare Worker اللي بيبعت التنبيه
// (الكود والشرح في مجلد telegram-worker)
// سيبه فاضي لحد ما الـ Worker يتنشر، وبعدين حط رابطه هنا.
// ممنوع تحط توكن البوت هنا — التوكن بيتحط سرّي في الـ Worker بس.
// ============================================================
window.TELEGRAM_NOTIFY_URL = "https://tamayoz-notify.ziadlela8.workers.dev/";

// ============================================================
// إعدادات Firebase
// من Firebase Console > Project settings > Your apps > Web app
// انسخ الـ firebaseConfig وحطه مكان null اللي تحت.
// دي قيم عامة عادي تظهر في الكود، الحماية الحقيقية من Firestore Rules.
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBcrYzOrBEnXzc9JEAOpNMgErtO7bm6Dnw",
  authDomain: "maktabat-al-tamayoz.firebaseapp.com",
  projectId: "maktabat-al-tamayoz",
  storageBucket: "maktabat-al-tamayoz.firebasestorage.app",
  messagingSenderId: "534614722330",
  appId: "1:534614722330:web:adba026b0c1fa4e2ebcea3"
};
/*
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
*/
