# تشغيل LM AI ومراجعة المحتوى

واجهة LM AI موجودة في الرسائل والمحادثات. ترسل الكتابة إلى مولّد الصور، أو تسجّل صوتًا وتحوّله إلى نص مع عرض التسجيل كمقطع صوتي. تختار أداة التوليد من القائمة قبل الإرسال. الحد ثلاثة صور لكل حساب في اليوم عبر جميع الأدوات، ويتجدد عند منتصف الليل UTC. يمكن تنزيل الصورة الناتجة. سجل LM AI محفوظ في ذاكرة الصفحة فقط ويختفي عند إعادة تحميلها.

## المتطلبات

- حساب Cloudflare Workers AI، ومعرّف الحساب في `CLOUDFLARE_ACCOUNT_ID` وسر الخدمة باسم `CLOUDFLARE_AI_TOKEN` في إعدادات Firebase Functions.
- حساب Pollinations وسر باسم `POLLINATIONS_API_KEY`، وحساب Hugging Face وسر باسم `HF_TOKEN`. الدالة الحالية تطلب الأسرار الثلاثة عند النشر.
- مراجعة شروط نموذج Llama 3.2 Vision والموافقة عليها من صاحب حساب Cloudflare قبل استخدامه. تفاصيلها في [دليل Cloudflare](https://developers.cloudflare.com/workers-ai/guides/tutorials/llama-vision-tutorial/).
- مشروع Firebase مفعّل فيه Authentication وFirestore وCloud Functions. نشر Functions يتطلب خطة Blaze وفق [وثائق Firebase](https://firebase.google.com/docs/functions/get-started).

بعد ضبط القيم، ثبّت اعتمادات مجلد `functions` وانشر الدالة `lmAi` من مشروع Firebase المقصود. الواجهة تتصل افتراضيًا بمشروع `story-97cf7` في منطقة `us-central1`. للتجربة باستخدام مشروع مختلف، حدّث عنوان الدالة في `src/components/LmAiChat.ts` وإعدادات Firebase في التطبيق.

## النماذج

- Cloudflare يستخدم FLUX.1 schnell لتوليد الصور.
- Pollinations يستخدم Qwen Image لتوليد الصور.
- Hugging Face يستخدم FLUX.1 schnell عبر مزوّد الاستدلال المتاح للحساب.
- Whisper large v3 turbo لتحويل الصوت إلى نص.
- Llama Guard 3 لمراجعة النصوص، وLlama 3.2 Vision لمراجعة الصور.

حصة Cloudflare المجانية مشتركة على مستوى الحساب، وقد تتوقف الطلبات عند نفادها. تختلف تكلفة النماذج، وقد تترتب رسوم على الخدمات. Pollinations يتطلب رصيدًا صالحًا وتختلف تكلفة النماذج، وHugging Face قد يتطلب رصيدًا مدفوعًا. راجع [تسعير Cloudflare](https://developers.cloudflare.com/workers-ai/platform/pricing/) و[Pollinations](https://enter.pollinations.ai/help) و[Hugging Face](https://huggingface.co/docs/inference-providers/en/pricing). لا يوجد انتقال تلقائي لخدمة أخرى بعد فشل التوليد حتى لا تحدث تكلفة إضافية دون اختيار المستخدم.

## المعاينة المحلية

شغّل `npm run dev` وافتح [المعاينة](http://127.0.0.1:4173/). يظهر زر LM AI الصغير في قائمة الرسائل فقط. تستخدم المعاينة Pollinations Classic لتوليد الصور، بحصة الخدمة وحدودها. تُرسل أوصاف الصور إلى Pollinations. قد يحتاج تحويل الصوت في المعاينة إلى دعم التعرف على الكلام في المتصفح. حد الصور في المعاينة محفوظ في ذاكرة خادم التطوير ويُصفّر عند إعادة تشغيله.

## نطاق المراجعة

تُراجع الواجهة الصور محليًا باستخدام NSFWJS، وتستخدم مطابقة محدودة لعبارات صريحة في النصوص. لا تحتاج المراجعة المحلية إلى حساب Cloudflare. مراجعة توليد LM AI المنشور تستخدم الخدمات الموضحة أعلاه بعد إعدادها.

قد تخطئ النماذج في التصنيف. المراجعة الحالية تعتمد على نموذج بصري عام وتحتاج تقييمًا على صور واقعية من المنصة ومراجعة بشرية للحالات الملتبسة. لم تُراجع البيانات القديمة، ولا تشمل هذه الآلية كل أنواع المحتوى أو تضمن مراجعة كل كتابة مباشرة إلى قاعدة البيانات. لم تُفعّل أي خدمة خارجية أو تُنشر الدالة بمجرد تعديل الملفات.

## مراجعة إضافية اختيارية

يمكن تفعيل `LM_AI_SECOND_TEXT_REVIEW=true` لاستخدام Qwen Safety من Pollinations بجانب Llama Guard. هذه المراجعة تتطلب رصيدًا مدفوعًا وترسل النص إلى Pollinations أيضًا.

يمكن ضبط `LM_AI_IMAGE_REVIEW_ENDPOINT` على عنوان خدمة Hugging Face Inference Endpoint مستضافة لنموذج [Falconsai/nsfw_image_detection](https://huggingface.co/Falconsai/nsfw_image_detection). يلزم تجهيز الخدمة بصورة مستقلة، بحيث تقبل بايتات الصورة وتعيد تصنيفات `normal` و`nsfw` مع درجاتها. عند تفعيلها تُراجع الصورة بالنموذجين، ويمكن استخدام المصنّف الإضافي عند تعذر Cloudflare. قد تترتب تكلفة استضافة.
