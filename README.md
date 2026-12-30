# Mostafa Rabie — Portfolio

موقع البورتفوليو (عربي وإنجليزي) — واجهة ثابتة بدون أي framework، بتشتغل لوحدها بالمحتوى الجاهز، ولو اتوصلت بقاعدة البيانات بتتحكم في كل حاجة من لوحة الإدارة.

## الأجزاء
| المجلد | فيه إيه |
|---|---|
| `public/` | الموقع نفسه: `index.html`، `assets/` (التصميم والكود والخطوط)، `media/` (الفيديوهات والصور)، `demo/riser/` (تجربة رايزر)، `admin/` (لوحة الإدارة) |
| `tools/content.py` | كل محتوى الموقع (المشاريع، الخدمات، الأسئلة، المواعيد). أي تعديل هنا بيتطبع في `public/assets/data.js` |
| `tools/build.py` | بيجهز نسخة `dist/` للنشر |
| `tools/publish.mjs` | بيرفع `dist/` للموقع على Cloudflare من GitHub Actions |
| `worker/index.js` | الـ Worker اللي بيعرض الموقع على Cloudflare |
| `supabase/schema.sql` | قاعدة البيانات: المحتوى، الحجوزات، الرسائل، الزيارات |

## النشر
أي push على `main` بيشغّل `.github/workflows/publish.yml`، اللي بيبني الموقع ويرفعه على
`https://portfolio.mrabie.workers.dev`. الرفع مسموح بس من الريبو ده (توقيع GitHub نفسه)، فمفيش أي مفتاح سري محفوظ.

## قاعدة البيانات
1. شغّل `supabase/schema.sql` مرة واحدة في SQL Editor.
2. اعمل مستخدم للأدمن من Authentication، وضيفه: `insert into admins(user_id) values ('<id>');`
3. حط رابط المشروع والـ publishable key في `public/assets/config.js`.
4. ادخل `/admin/` واضغط "استيراد المحتوى الجاهز".

## تشغيل محلي
```
python3 tools/content.py && python3 tools/build.py
cd dist && python3 -m http.server 8000
```
