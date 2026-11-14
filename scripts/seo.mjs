import {
  SHARE_ITEMS,
  SUPPORTED_SHARE_LANGS,
  OG_LOCALES,
  DIR_BY_LANG,
  REGION_LABEL_BY_LANG,
  UI_CHROME_BY_LANG
} from './share-catalog.mjs';

/**
 * Wasla SEO & Social Share Kit — كل بيانات الظهور في محركات البحث ومعاينة المشاركة على السوشيال ميديا.
 * الرابط الأساسي مضبوط على رابط الموقع الحي الفعلي على GitHub Pages.
 */
export const SITE_URL = 'https://saifheny.github.io/wasla.LM/';
export const SHARE_IMAGE_PATH = 'assets/shares/home-hero.png';

export const LOCALIZED_SHARE_ROUTES = (() => {
  const rows = [];
  for (const item of SHARE_ITEMS) {
    for (const lang of SUPPORTED_SHARE_LANGS) {
      const c = item.copy[lang] || item.copy.en;
      const chrome = UI_CHROME_BY_LANG[lang] || UI_CHROME_BY_LANG.en;
      rows.push({
        lang,
        slug: item.slug,
        section: item.section,
        imgPath: `assets/shares/${lang}/${item.file}`,
        ogTitle: c.ogTitle,
        ogDesc: c.ogDesc,
        ogLocale: OG_LOCALES[lang] || 'en_US',
        dir: DIR_BY_LANG[lang] || 'ltr',
        regionScope: REGION_LABEL_BY_LANG[lang] || '',
        ctaLabel: chrome.openCta || 'Open Now on Wasla'
      });
    }
  }
  return rows;
})();

export const SHARE_ROUTES = [
  ['pro', 'بطاقة مقدم خدمة موثق على وصلة', 'استعرض التخصص، التقييمات الحقيقية الموثقة، معرض الأعمال وتواصل مباشرة بدون وسطاء.', 'assets/shares/feat-pro-profile.png'],
  ['request', 'طلب خدمة قريب منك على وصلة', 'شاهد تفاصيل الطلب والموقع والميزانية وقدّم عرضك الآن مباشرة لصاحب الطلب.', 'assets/shares/feat-requests.png'],
  ['moving', 'نقل عفش وشحن بضائع بأمان · وصلة', 'ونش رفع عفش، تغليف احترافي، ونقل وشحن بين جميع المحافظات بأقرب مقدمي الخدمة.', 'assets/shares/cat-moving.png'],
  ['maintenance', 'صيانة منزلية وأمهر الصنايعية قريبين منك · وصلة', 'سباكة، كهرباء، نجارة، تكييف، نقاشة وألوميتال مع تقييمات صفقات حقيقية.', 'assets/shares/cat-maintenance.png'],
  ['plumbing', 'فني سباكة وتأسيس صحي قريب منك · وصلة', 'كشف تسربات، تركيب خلاطات وسخانات وتأسيس المطابخ والحمامات بضمان الصيانة.', 'assets/shares/craft-plumbing.png'],
  ['electrical', 'كهربائي منازل وتأسيس متكامل · وصلة', 'فحص أمان، لوحات تحكم، إضاءة حديثة وحل فوري لأعطال الكهرباء في منطقتك.', 'assets/shares/craft-electrical.png'],
  ['ac', 'صيانة وشحن تكييفات وأجهزة منزلية · وصلة', 'تنظيف كيميائي، شحن فريون، تركيب وفحص تكييفات وثلاجات وغسالات.', 'assets/shares/craft-ac.png'],
  ['carpentry', 'نجار أثاث ومطابخ وتفصيل · وصلة', 'تصنيع وإصلاح غرف النوم والأبواب والمطابخ بأعلى دقة في منطقتك.', 'assets/shares/craft-carpentry.png'],
  ['painting', 'نقاشة ودهانات وديكورات جبس · وصلة', 'تجهيز الشقق بأحدث خامات الدهان والجبس بورد والتسليم في الميعاد.', 'assets/shares/craft-painting.png'],
  ['auto', 'ونش إنقاذ وميكانيكا وكهرباء سيارات · وصلة', 'إنقاذ فوري على الطريق وفحص كمبيوتر وصيانة متنقلة طوال الأسبوع.', 'assets/shares/craft-auto.png'],
  ['cleaning', 'نظافة شاملة وتعقيم شقق ومكاتب · وصلة', 'تنظيف ما بعد التشطيب وغسيل بالبخار بفرق مجهزة في منطقتك.', 'assets/shares/craft-cleaning.png'],
  ['tutoring', 'دروس خصوصية وكورسات لغات وبرمجة · وصلة', 'أفضل المدرسين والمدربين للتأسيس والثانوية واللغات والمهارات التقنية.', 'assets/shares/cat-tutoring.png'],
  ['market', 'بيع وشرا ومستعمل موثوق في منطقتك · وصلة', 'موبايلات، أجهزة، عفش وسيارات بين أيدٍ موثوقة وتفاوض مباشر في مدينتك.', 'assets/shares/cat-market.png'],
  ['services', 'شركات وفرق خدمات متكاملة · وصلة', 'تشطيب وديكور، تمريض منزلي، تصوير وتخليص أوراق بأعلى احترافية.', 'assets/shares/cat-services.png'],
  ['wholesale', 'تجارة وتوريد جملة مباشرة · وصلة', 'مواد بناء ومستلزمات محلات وتوريد تجاري بأسعار المصنع وتوصيل للموقع.', 'assets/shares/cat-wholesale.png'],
  ['radar', 'رادار الأقرب إليك بالكيلومتر · وصلة', 'شاهد أقرب الطلبات والفنيين المتاحين حول موقعك لحظة بلحظة.', 'assets/shares/feat-radar.png'],
  ['quotes', 'قارن عروض الأسعار واختر الأنسب · وصلة', 'قارن التقييم والخبرة والسعر بين عدة عروض في طلب واحد بشفافية تامة.', 'assets/shares/feat-quotes.png'],
  ['estimator', 'حاسبة الميزانية ومتوسط الأسعار · وصلة', 'تقدير عملي لتكلفة المصنعية والخامات قبل نشر طلبك على وصلة.', 'assets/shares/feat-estimator.png'],
  ['chat', 'تواصل مباشر بالصوت والصور والموقع · وصلة', 'دردشة فورية مع مشاركة الموقع بدقة الخريطة ورسائل صوتية واضحة.', 'assets/shares/feat-chat.png'],
  ['vault', 'خزنة قفل الدردشة برمز متطور · وصلة', 'خصوصية كاملة بمستوى تشفير محلي ورمز أمان مركب لحماية محادثاتك.', 'assets/shares/feat-vault.png'],
  ['reviews', 'تقييمات حقيقية بعد إتمام الخدمة · وصلة', 'كل تقييم على وصلة مرتبط بطلب مكتمل فعلياً بين الطرفين.', 'assets/shares/feat-reviews.png'],
  ['deal', 'بطاقة اتفاق موثقة بالسعر والميعاد · وصلة', 'وثّق تفاصيل الشغل وموعد التنفيذ بتأكيد مزدوج من العميل ومقدم الخدمة.', 'assets/shares/feat-deal.png'],
  ['languages', 'وصلة بـ 8 لغات عالمية في كل مصر', 'تصفح وتواصل بالعربية والإنجليزية والصينية والألمانية والروسية والفرنسية والتركية والإسبانية.', 'assets/shares/feat-languages.png'],
  ['safety', 'مقياس الثقة وحماية التعاملات · وصلة', 'معاملات موثقة وسجل إنجاز شفاف يحمي حقوق الطرفين في كل طلب.', 'assets/shares/feat-safety.png'],
  ['install', 'ثبّت تطبيق وصلة واستمتع بسرعة فائقة', 'وصول مباشر لخدماتك وطلباتك على الموبايل والكمبيوتر في ثانية.', 'assets/shares/feat-install.png']
];

export const TITLE = 'وصلة | اطلب أي خدمة أو صنايعي قريب منك في مصر';

export const DESCRIPTION =
  'محتاج سباك، كهربائي، نقل عفش، مدرس خصوصي أو أي خدمة ومساعدة؟ انشر طلبك على وصلة في دقيقة ' +
  'واستقبل عروض أسعار من صنايعية ومقدمي خدمات حقيقيين قريبين منك في كل محافظات مصر.';

/* الخدمات الحقيقية المتاحة في الموقع */
export const SERVICES = [
  ['نقل وعفش وشحن', ['نقل عفش شقة', 'ربع نقل وبضائع', 'شحن محافظات', 'ونش رفع عفش', 'سحب وإنقاذ عربيات', 'توصيل ومشاوير خاصة']],
  ['صيانة وصنايعية', ['سباكة', 'كهرباء', 'نجارة', 'نقاشة ودهانات', 'تكييف وتبريد', 'تصليح أجهزة منزلية', 'ألوميتال وحدادة', 'سيراميك ومحارة وجبس', 'كاميرات مراقبة وإنتركوم', 'فلاتر مياه وسخانات', 'ميكانيكا وكهرباء سيارات']],
  ['دروس وتعليم', ['دروس خصوصية', 'تأسيس أطفال', 'لغات وكورسات', 'برمجة وكمبيوتر', 'تحفيظ قرآن', 'تدريب ومهارات']],
  ['بيع وشرا ومستعمل', ['موبايلات وإلكترونيات', 'أجهزة كهربائية', 'عفش مستعمل', 'عربيات وموتوسيكلات', 'هدوم ومستلزمات', 'معدات وعدد']],
  ['شركات وخدمات متنوعة', ['نظافة شقق ومنازل', 'تشطيب وديكور', 'تمريض ورعاية منزلية', 'طبخ وحلويات بيتي', 'تصوير ومونتاج وتصميم', 'خياطة وتفصيل', 'أمن وحراسة', 'تخليص أوراق ومحاسبة']],
  ['تجارة وتوريد جملة', ['مواد غذائية جملة', 'مستلزمات محلات', 'مواد بناء وتشطيب', 'ملابس ومنسوجات جملة', 'توريد وتجهيز عام']]
];

export const GOVERNORATES = [
  'القاهرة', 'الجيزة', 'الإسكندرية', 'الدقهلية', 'الشرقية', 'القليوبية', 'الغربية', 'المنوفية',
  'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'الفيوم', 'بني سويف',
  'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'مطروح',
  'شمال سيناء', 'جنوب سيناء', 'الوادي الجديد'
];

export const KEYWORDS = [
  'وصلة', 'Wasla', 'محتاج مساعدة', 'عايز صنايعي', 'صنايعي قريب مني', 'أقرب صنايعي', 'خدمات منزلية في مصر',
  'اطلب خدمة', 'عروض أسعار صنايعية', 'مقدمي خدمات', 'فني قريب مني', 'أي خدمة في مصر',
  'سباك', 'سباك قريب مني', 'كهربائي', 'كهربائي منازل', 'نجار', 'نقاش', 'دهانات', 'فني تكييف', 'صيانة تكييف',
  'تصليح غسالات', 'تصليح ثلاجات', 'صيانة أجهزة منزلية', 'ألوميتال', 'حداد', 'كاميرات مراقبة', 'فلاتر مياه',
  'نقل عفش', 'نقل أثاث', 'ونش رفع عفش', 'ربع نقل', 'شحن بين المحافظات', 'ونش إنقاذ سيارات', 'توصيل مشاوير',
  'مدرس خصوصي', 'دروس خصوصية', 'تأسيس أطفال', 'كورسات لغات', 'تعليم برمجة', 'محفظ قرآن',
  'تشطيب شقق', 'ديكور', 'نظافة شقق', 'شركة تنظيف', 'تمريض منزلي', 'رعاية مسنين', 'أمن وحراسة', 'تخليص أوراق',
  'بيع مستعمل', 'عفش مستعمل', 'موبايلات مستعملة', 'توريد جملة', 'مواد بناء',
  'صنايعي القاهرة', 'صنايعي الجيزة', 'صنايعي الإسكندرية', 'صنايعي المنصورة',
  'plumber Egypt', 'electrician Egypt', 'movers Egypt', 'home services Egypt', 'handyman Cairo'
];

export const FAQ = [
  ['إزاي أطلب أي خدمة أو صنايعي على وصلة؟',
    'اكتب طلبك أو قوله بصوتك، اختار القسم أو اكتب أي خدمة محتاجها بنفسك، وحدد مكانك وانشره. مقدمي الخدمات القريبين هيبعتولك عروض أسعار وتختار الأنسب وتكلمه في الشات.'],
  ['هل أقدر أقدم أي خدمة أو مهنة على وصلة؟',
    'أيوه، أي صاحب صنعة أو مهنة أو خدمة في مصر يقدر يسجّل كمقدم خدمة ويكتب تخصصه الدقيق بنفسه ويستقبل طلبات منطقته فوراً.'],
  ['هل لازم أسجل علشان أتصفح الطلبات والصنايعية؟',
    'لا، تقدر تتصفح الموقع كزائر. التسجيل مطلوب بس لما تنشر طلب أو تقدم عرض أو تراسل حد.'],
  ['التقييمات على وصلة حقيقية؟',
    'أيوه، محدش يقدر يقيّم مقدم خدمة غير العميل اللي اتعامل معاه فعلاً واتفق معاه على الشغل.']
];

const abs = p => new URL(p, SITE_URL).href;

export function jsonLd() {
  const shareImg = abs(SHARE_IMAGE_PATH);
  const org = {
    '@type': 'Organization',
    '@id': abs('#org'),
    name: 'وصلة',
    alternateName: ['Wasla', 'وصلة للخدمات'],
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: abs('assets/icon-512.png'), width: 512, height: 512 },
    image: shareImg,
    description: DESCRIPTION,
    areaServed: { '@type': 'Country', name: 'مصر', identifier: 'EG' }
  };
  const site = {
    '@type': 'WebSite',
    '@id': abs('#site'),
    name: 'وصلة',
    alternateName: 'Wasla',
    url: SITE_URL,
    inLanguage: 'ar-EG',
    publisher: { '@id': abs('#org') }
  };
  const app = {
    '@type': 'WebApplication',
    name: 'وصلة',
    url: SITE_URL,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'ar-EG',
    image: shareImg,
    publisher: { '@id': abs('#org') }
  };
  const service = {
    '@type': 'Service',
    name: 'طلب وتقديم كافة الخدمات والصنايعية في مصر',
    serviceType: 'منصة ربط العملاء بمقدمي الخدمات في جميع المجالات',
    provider: { '@id': abs('#org') },
    areaServed: GOVERNORATES.map(g => ({ '@type': 'AdministrativeArea', name: g })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'خدمات وصلة',
      itemListElement: SERVICES.map(([cat, subs]) => ({
        '@type': 'OfferCatalog',
        name: cat,
        itemListElement: subs.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } }))
      }))
    }
  };
  const faq = {
    '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, site, app, service, faq] }).replace(/</g, '\\u003c');
}

const escAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* وسوم المشاركة تظهر في أول الـ <head> علشان واتساب وفيسبوك وتليجرام يقرأوا الصورة فوراً في أول حزمة */
export function socialTags() {
  const og = abs(SHARE_IMAGE_PATH);
  return `<meta name="description" content="${escAttr(DESCRIPTION)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="وصلة">
<meta property="og:locale" content="ar_EG">
<meta property="og:url" content="${SITE_URL}">
<meta property="og:title" content="${escAttr(TITLE)}">
<meta property="og:description" content="${escAttr(DESCRIPTION)}">
<meta property="og:image" content="${og}">
<meta property="og:image:secure_url" content="${og}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="وصلة — اطلب أو قدّم أي خدمة أو صنايعي قريب منك في مصر">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escAttr(TITLE)}">
<meta name="twitter:description" content="${escAttr(DESCRIPTION)}">
<meta name="twitter:image" content="${og}">
<meta name="twitter:image:alt" content="وصلة — اطلب أو قدّم أي خدمة أو صنايعي قريب منك في مصر">
<link rel="image_src" href="${og}">`;
}

export function headTags() {
  return `${socialTags()}
<meta name="keywords" content="${escAttr(KEYWORDS.join('، '))}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="author" content="وصلة">
<meta name="geo.region" content="EG">
<meta name="geo.placename" content="مصر">
<link rel="canonical" href="${SITE_URL}">
<link rel="alternate" hreflang="ar-EG" href="${SITE_URL}">
<link rel="alternate" hreflang="x-default" href="${SITE_URL}">
<script type="application/ld+json">${jsonLd()}</script>`;
}

export function noscriptBlock() {
  const list = SERVICES.map(([c, subs]) => `<li><strong>${c}:</strong> ${subs.join('، ')}</li>`).join('');
  const faq = FAQ.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('');
  return `<noscript>
<div class="seo-static">
<h2>وصلة — كل الخدمات والصنايعية حواليك في مصر</h2>
<p>${DESCRIPTION}</p>
<h2>الخدمات المتاحة</h2>
<ul>${list}</ul>
<p>متاحة في: ${GOVERNORATES.join('، ')}.</p>
<h2>أسئلة شائعة</h2>
${faq}
<p>شغّل الجافاسكربت في المتصفح علشان تستخدم الموقع.</p>
</div>
</noscript>`;
}

export function robotsTxt() {
  return `User-agent: *
Allow: /
Disallow: /functions/
Disallow: /src/
Disallow: /scripts/

Sitemap: ${abs('sitemap.xml')}
`;
}

function buildShareHtml({
  htmlLang,
  redirectLang,
  ogLocale,
  dir,
  routePath,
  imgPath,
  ogTitle,
  ogDesc,
  regionScope,
  ctaLabel,
  rootHref
}) {
  const ogImg = abs(imgPath);
  const pageUrl = abs(routePath);
  const langAttr = redirectLang ? ` data-lang="${escAttr(redirectLang)}"` : '';
  const scopeLine = regionScope
    ? `<div style="display:inline-block;margin:0 0 12px;padding:4px 12px;background:#FFE169;border:2px solid #141414;border-radius:999px;font-size:.82rem;font-weight:800">${escAttr(regionScope)}</div>`
    : '';
  const fallbackHref = redirectLang ? `${rootHref}?lang=${encodeURIComponent(redirectLang)}` : rootHref;
  return `<!DOCTYPE html>
<html lang="${escAttr(htmlLang)}" dir="${escAttr(dir)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https:; object-src 'none'; base-uri 'self'">
<title>${escAttr(ogTitle)}</title>
<meta name="description" content="${escAttr(ogDesc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="وصلة · Wasla">
<meta property="og:locale" content="${escAttr(ogLocale)}">
<meta property="og:url" content="${escAttr(pageUrl)}">
<meta property="og:title" content="${escAttr(ogTitle)}">
<meta property="og:description" content="${escAttr(ogDesc)}">
<meta property="og:image" content="${escAttr(ogImg)}">
<meta property="og:image:secure_url" content="${escAttr(ogImg)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escAttr(ogTitle)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escAttr(ogTitle)}">
<meta name="twitter:description" content="${escAttr(ogDesc)}">
<meta name="twitter:image" content="${escAttr(ogImg)}">
<link rel="icon" type="image/png" sizes="192x192" href="${rootHref}assets/icon-192.png">
<meta http-equiv="refresh" content="0;url=${escAttr(fallbackHref)}">
<script src="${rootHref}assets/share-redirect.js" data-root="${rootHref}"${langAttr}></script>
</head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#F6EFE2;color:#141414;font-family:system-ui,sans-serif;text-align:center;padding:24px">
  <div style="max-width:480px;background:#FFFBF2;border:2.5px solid #141414;border-radius:20px;padding:24px;box-shadow:5px 5px 0 #141414">
    ${scopeLine}
    <h1 style="margin:0 0 10px;font-size:1.25rem;font-weight:900">${escAttr(ogTitle)}</h1>
    <p style="margin:0 0 18px;color:#555049;line-height:1.6">${escAttr(ogDesc)}</p>
    <a href="${escAttr(fallbackHref)}" style="display:inline-block;padding:12px 24px;background:#48D1BD;color:#141414;font-weight:900;text-decoration:none;border-radius:12px;border:2.5px solid #141414;box-shadow:3px 3px 0 #141414">${escAttr(ctaLabel)}</a>
  </div>
</body>
</html>
`;
}

export function shareLandingHtml([slug, ogTitle, ogDesc, imgPath]) {
  return buildShareHtml({
    htmlLang: 'ar-EG',
    redirectLang: '',
    ogLocale: 'ar_EG',
    dir: 'rtl',
    routePath: `s/${slug}/`,
    imgPath,
    ogTitle,
    ogDesc,
    regionScope: REGION_LABEL_BY_LANG.ar,
    ctaLabel: UI_CHROME_BY_LANG.ar.openCta,
    rootHref: '../../'
  });
}

export function localizedShareLandingHtml(route) {
  return buildShareHtml({
    htmlLang: route.lang === 'ar' ? 'ar-EG' : route.lang,
    redirectLang: route.lang,
    ogLocale: route.ogLocale,
    dir: route.dir,
    routePath: `s/${route.lang}/${route.slug}/`,
    imgPath: route.imgPath,
    ogTitle: route.ogTitle,
    ogDesc: route.ogDesc,
    regionScope: route.regionScope,
    ctaLabel: route.ctaLabel,
    rootHref: '../../../'
  });
}

export function sitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const shareImgNodes = [
    SHARE_IMAGE_PATH,
    'assets/icon-512.png',
    ...SHARE_ROUTES.map(r => r[3])
  ].map(p => `    <image:image><image:loc>${abs(p)}</image:loc></image:image>`).join('\n');
  const legacyUrls = SHARE_ROUTES.map(([slug, , , imgPath]) => `  <url>
    <loc>${abs(`s/${slug}/`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <image:image><image:loc>${abs(imgPath)}</image:loc></image:image>
  </url>`).join('\n');
  const localizedUrls = LOCALIZED_SHARE_ROUTES.map(r => `  <url>
    <loc>${abs(`s/${r.lang}/${r.slug}/`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <image:image><image:loc>${abs(r.imgPath)}</image:loc></image:image>
  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
${shareImgNodes}
  </url>
${legacyUrls}
${localizedUrls}
</urlset>
`;
}
