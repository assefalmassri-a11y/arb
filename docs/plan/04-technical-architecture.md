# 04 | البنية التقنية المقترحة

## التقنيات
| الجزء | الخيار المقترح |
|---|---|
| الموبايل | Flutter |
| الويب ولوحة الإدارة | Next.js |
| الحسابات وقاعدة البيانات | Supabase Auth + PostgreSQL |
| ملفات الوسائط | Supabase Storage أو مخزن متوافق |
| API | وظائف خادمية وواجهات قاعدة بيانات محمية |
| AI | OpenAI API أو مزود بديل بعد التقييم |
| النطق | تسجيلات بشرية، ثم خدمة تعرف صوت بعد الاختبار |
| الحماية والتسريع | Cloudflare عند الحاجة |
| الدفع | Stripe للويب، وحلول المتاجر المناسبة للموبايل |

هاي خيارات هندسية أولية؛ لازم تنفحص الإصدارات والأسعار وشروط الخدمات قبل التنفيذ. ما في بنية منشورة أو مفاتيح API ضمن الحزمة.

```mermaid
flowchart TD
 M[Flutter] --> API[Backend API]
 W[Next.js Web] --> API
 A[Admin] --> API
 API --> DB[(PostgreSQL)]
 API --> S[Media Storage]
 API --> AUTH[Auth]
 API --> AI[AI Service - optional]
```

## قاعدة البيانات المنطقية
| الجدول | أهم الحقول |
|---|---|
| profiles | id, auth_user_id, locale, age_band, role |
| guardian_links | guardian_id, learner_id, status |
| languages | code, name, direction |
| courses | id, title, dialect, status |
| levels | id, course_id, sort_order |
| units | id, level_id, title, sort_order |
| lessons | id, unit_id, slug, title, version, status |
| alphabet | id, letter, forms, pronunciation |
| vocabulary | id, arabic, transliteration, dialect |
| sentences | id, arabic, transliteration, dialect |
| translations | entity_type, entity_id, locale, text |
| media | id, storage_key, mime_type, license, review_status |
| lesson_items | lesson_id, item_type, item_id, sort_order |
| exercises | id, lesson_id, type, prompt, version |
| exercise_answers | exercise_id, answer, is_correct |
| user_progress | user_id, lesson_id, state, score, updated_at |
| attempts | id, user_id, exercise_id, result, created_at |
| review_items | user_id, vocabulary_id, due_at, stage |
| achievements | id, code, rule |
| user_achievements | user_id, achievement_id, earned_at |
| subscriptions | user_id, provider, external_id, status |
| conversations | id, user_id, scenario_id, retention_until |
| classrooms | id, teacher_id, title |
| classroom_members | classroom_id, user_id |
| certificates | user_id, course_id, issued_at |

هالجدول تصميم منطقي، مو migration SQL جاهزة. بالتصميم الفعلي لازم تحديد أنواع الحقول والمفاتيح والقيود والفهارس وعلاقات الترجمات بشكل صارم.

## العلاقات
- Course 1:N Level 1:N Unit 1:N Lesson 1:N Exercise.
- Student N:M Lesson عبر user_progress.
- Student N:M Vocabulary عبر review_items.
- Classroom N:M Student عبر classroom_members.
- Guardian N:M Learner عبر guardian_links مع إثبات الصلاحية.

## API مقترحة
| Method | Path | الغرض |
|---|---|---|
| GET | /v1/courses | المناهج المنشورة |
| GET | /v1/courses/:id/path | مسار الدروس |
| GET | /v1/lessons/:id | محتوى الدرس دون مفاتيح الإجابات |
| POST | /v1/attempts | تصحيح الإجابة خادمياً |
| POST | /v1/lessons/:id/complete | حفظ الإتمام والنقاط |
| GET | /v1/me/progress | تقدم الطالب |
| GET | /v1/me/reviews | المراجعات المستحقة |
| GET | /v1/dictionary?q=... | البحث |
| POST | /v1/ai/conversation | محادثة اختيارية محمية |
| POST | /v1/admin/lessons | إدارة المحتوى بصلاحية محددة |
| DELETE | /v1/me | طلب حذف الحساب والبيانات |

## الحماية والتشغيل
RLS على بيانات الطلاب، صلاحيات أقل امتياز، مفاتيح سرية بالخادم فقط، تحديد معدل الطلبات، تخزين خاص للملفات الحساسة، نسخ احتياطية واختبار الاسترجاع، سجلات منزوعة البيانات الحساسة، فصل dev/staging/prod، اختبارات تلقائية ومراجعة نشر. النقاط والإجابات المدققة والإشتراك لا يعتمدوا على قيم يرسلها العميل وحده.
