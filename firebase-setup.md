# صفحة المسؤولين (Firebase المجاني)

صفحة `admin.html` تدخلين فيها بإيميلش وتعدلين تفاصيل الدفع، وتطلع للعملاء في نموذج الطلب. الإيميل المسؤول مكتوب في `firebase-config.js` و`firestore.rules`.

## الخطوات في Firebase

1. افتحي console.firebase.google.com واضغطي **Add project**، سميه مثلاً `mufakkira-2027`، وخليه على الخطة المجانية Spark.
2. **Build → Authentication → Get started**، ومن **Sign-in method** فعّلي **Email/Password**.
3. **Authentication → Users → Add user**: حطي إيميلش المسؤول وكلمة مرور.
4. **Build → Firestore Database → Create database**، اختاري **production mode** وأي موقع قريب.
5. **Firestore → Rules**: امسحي الموجود والصقي محتوى ملف `firestore.rules`، واضغطي **Publish**.
6. **Project settings → Your apps → زر الويب `</>`**: سجلي التطبيق، وانسخي `apiKey` و`authDomain` و`projectId` و`appId` لملف `firebase-config.js` بدل `YOUR_...`.
7. بعد ما تشغلين GitHub Pages: **Authentication → Settings → Authorized domains → Add domain** وحطي `afouq.github.io`.
8. افتحي `admin.html` في الموقع، ادخلي، واكتبي تفاصيل الدفع واضغطي **حفظ**.

## ملاحظات

- الكل يقدر يقرأ تفاصيل الدفع (لأنها تطلع للعملاء)، والتعديل لإيميلش بس.
- من صفحة المسؤولين تتحكمين في كل منتج وباقة: متوفر أو نفذ، والمخزون، وخصم بالنسبة. المخزون يطلع للعملاء «المتبقي في المخزون»، وينقص بروحه مع كل طلب ينرسل (من `stock` في Firestore)، ولما يوصل صفر يطلع «نفذ». الباقة لها مخزون خاص فيها.
- أرقام الطلبات تبدأ من jd000 وتزيد واحد كل طلب، من عداد في Firestore (`counters/orders`). القواعد تسمح يزيد واحد بس كل مرة.
- الإيصالات ما تنحفظ في Firebase، لأن رفع الملفات (Storage) يحتاج خطة مدفوعة في المشاريع الجديدة.
- لو خليتي الريبو عام، الإيميل المسؤول بيبان في ملفات الموقع.
