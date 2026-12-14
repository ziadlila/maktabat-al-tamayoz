# تنبيه تيليجرام — مكتبة التميز

عشان التنبيه يوصلك على موبايلك فورًا حتى لو لوحة الإدارة مقفولة،
هنعمل بوت تيليجرام + وسيط مجاني على Cloudflare Worker.
**توكن البوت ما يتحطش في كود الموقع أبدًا** لأنه هيبقى مكشوف لأي زائر؛
بيتحط سرّي في الـ Worker بس.

## ١) إنشاء البوت (من تطبيق تيليجرام)
1. افتح محادثة مع **@BotFather** وابعت `/newbot`.
2. اختار اسم البوت (مثال: `مكتبة التميز`) واسم مستخدم بينتهي بـ `bot`
   (مثال: `maktabat_altamayoz_bot`).
3. BotFather هيبعتلك **التوكن** — احتفظ بيه لنفسك ومتشاركهوش في أي شات.
4. افتح محادثة مع البوت الجديد وابعتله `/start`.
5. عشان تعرف **CHAT_ID** بتاعك: افتح في المتصفح
   `https://api.telegram.org/bot<التوكن>/getUpdates`
   وهتلاقي `"chat":{"id":123456789}` — الرقم ده هو الـ CHAT_ID.

## ٢) نشر الوسيط على Cloudflare (مجاني)
1. اعمل حساب على [dash.cloudflare.com](https://dash.cloudflare.com).
2. Workers & Pages ← Create ← Worker ← اختار اسم (مثال: `tamayoz-notify`) ← Deploy.
3. Edit code ← امسح الكود الموجود والصق كود `worker.js` اللي في المجلد ده ← Deploy.
4. Settings ← Variables and Secrets ← ضيف سرّين:
   - `BOT_TOKEN` = توكن البوت
   - `CHAT_ID` = رقم المحادثة
5. انسخ رابط الـ Worker (شكله `https://tamayoz-notify.<حسابك>.workers.dev`).

## ٣) الربط بالموقع
في ملف `firebase-config.js` حط رابط الـ Worker في `TELEGRAM_NOTIFY_URL`
وارفع التعديل على GitHub. من اللحظة دي كل تسجيل جديد هيوصلك على تيليجرام
ببيانات الطالب واختياره وسكرين التحويل.
