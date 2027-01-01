/* وصلة: فهرسة الكلمات المفتاحية للطلبات ومقدمي الخدمات + بوابة معاينات السوشيال ميديا Open Graph في Firestore. */
const { onDocumentWritten } = require('firebase-functions/v2/firestore');
const { onRequest } = require('firebase-functions/v2/https');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

initializeApp();
exports.lmAi = require('./lm-ai').lmAi;

const SITE_URL = 'https://saifheny.github.io/wasla.LM/';
const CAT_BANNERS = [
  'cat-moving.png',
  'cat-maintenance.png',
  'cat-tutoring.png',
  'cat-market.png',
  'cat-services.png',
  'cat-wholesale.png'
];

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const SUPPORTED_LANGS = ['ar', 'en', 'zh', 'de', 'ru', 'fr', 'tr', 'es'];

const SHARE_COPY_BY_LANG = {
  ar: {
    dir: 'rtl',
    htmlLang: 'ar-EG',
    ogLocale: 'ar_EG',
    appTitle: 'وصلة — اطلب أو قدّم أي خدمة في منطقتك',
    appDesc: 'تواصل مباشرة مع أقرب الصنايعية ومقدمي الخدمات في مصر، قارن العروض وشاهد التقييمات الحقيقية.',
    provLabel: 'مقدم خدمة',
    provFallback: 'ملف شخصي موثق على منصة وصلة',
    provBioSuffix: 'تصفح الملف الشخصي والأعمال والتقييمات الموثقة على وصلة.',
    reqTitleDef: 'طلب خدمة على وصلة',
    reqDescDef: 'قدّم عرضك الآن على وصلة وتواصل مع صاحب الطلب مباشرة.',
    reqFallback: 'طلب خدمة قريب منك على وصلة',
    cta: 'افتح في وصلة',
    cats: ['النقل والشحن', 'الصيانة والحرفيون', 'التعليم', 'البيع والشراء', 'الشركات والخدمات', 'التجارة والجملة']
  },
  en: {
    dir: 'ltr',
    htmlLang: 'en',
    ogLocale: 'en_US',
    appTitle: 'Wasla — Hire or Offer Any Local Service Nearby',
    appDesc: 'Connect directly with nearby verified tradespeople and service pros with zero commission.',
    provLabel: 'Service Pro',
    provFallback: 'Verified Service Pro Profile on Wasla',
    provBioSuffix: 'Explore portfolio photos, specialty skills, and verified client reviews on Wasla.',
    reqTitleDef: 'Service Request on Wasla',
    reqDescDef: 'Send your quote now on Wasla and chat directly with the requester.',
    reqFallback: 'Local Service Request Near You on Wasla',
    cta: 'Open on Wasla',
    cats: ['Moving & Freight', 'Maintenance & Crafts', 'Tutoring', 'Buy & Sell', 'Business Services', 'Wholesale & Trade']
  },
  zh: {
    dir: 'ltr',
    htmlLang: 'zh',
    ogLocale: 'zh_CN',
    appTitle: 'Wasla — 同城附近本地服务与技师平台',
    appDesc: '直接联系附近的认证师傅与专业团队，对比报价，查看真实评价，全程零中间佣金。',
    provLabel: '认证师傅',
    provFallback: 'Wasla 平台实名认证师傅主页',
    provBioSuffix: '在 Wasla 上查看实拍作品、专长领域与真实客户评价。',
    reqTitleDef: 'Wasla 本地服务需求',
    reqDescDef: '立即提交您的报价并与需求方直接沟通。',
    reqFallback: '附近的本地服务需求 · Wasla',
    cta: '在 Wasla 中打开',
    cats: ['搬家货运', '维修与工匠', '家教辅导', '本地买卖', '企业与服务', '批发贸易']
  },
  de: {
    dir: 'ltr',
    htmlLang: 'de',
    ogLocale: 'de_DE',
    appTitle: 'Wasla — Lokale Dienste & Handwerker in der Nähe',
    appDesc: 'Direkter Kontakt zu geprüften Handwerkern vor Ort, Angebote vergleichen ohne Provision.',
    provLabel: 'Dienstleister',
    provFallback: 'Geprüftes Anbieterprofil auf Wasla',
    provBioSuffix: 'Arbeitsproben, Fachbereiche und echte Kundenbewertungen auf Wasla entdecken.',
    reqTitleDef: 'Service-Anfrage auf Wasla',
    reqDescDef: 'Jetzt Angebot senden und direkt im Chat mit dem Auftraggeber schreiben.',
    reqFallback: 'Lokale Anfrage in Ihrer Nähe auf Wasla',
    cta: 'In Wasla öffnen',
    cats: ['Umzug & Transport', 'Wartung & Handwerk', 'Nachhilfe', 'Kaufen & Verkaufen', 'Unternehmensdienste', 'Großhandel']
  },
  ru: {
    dir: 'ltr',
    htmlLang: 'ru',
    ogLocale: 'ru_RU',
    appTitle: 'Wasla — Локальные мастера и услуги рядом с вами',
    appDesc: 'Прямой контакт с проверенными специалистами, сравнение предложений и честные отзывы без комиссии.',
    provLabel: 'Мастер',
    provFallback: 'Проверенный профиль специалиста в Wasla',
    provBioSuffix: 'Примеры работ, специализация и реальные отзывы клиентов в Wasla.',
    reqTitleDef: 'Заявка на услугу в Wasla',
    reqDescDef: 'Отправьте своё предложение и обсудите детали напрямую в чате.',
    reqFallback: 'Новая заявка рядом с вами в Wasla',
    cta: 'Открыть в Wasla',
    cats: ['Переезды и грузы', 'Ремонт и мастера', 'Обучение', 'Купля-продажа', 'Бизнес-услуги', 'Опт и торговля']
  },
  fr: {
    dir: 'ltr',
    htmlLang: 'fr',
    ogLocale: 'fr_FR',
    appTitle: 'Wasla — Artisans et services locaux près de chez vous',
    appDesc: 'Contact direct avec des pros vérifiés, comparaison des devis et avis réels sans commission.',
    provLabel: 'Prestataire',
    provFallback: 'Profil vérifié de prestataire sur Wasla',
    provBioSuffix: 'Consultez les réalisations, spécialités et avis vérifiés sur Wasla.',
    reqTitleDef: 'Demande de service sur Wasla',
    reqDescDef: 'Proposez votre tarif maintenant et échangez directement avec le demandeur.',
    reqFallback: 'Demande de service proche sur Wasla',
    cta: 'Ouvrir sur Wasla',
    cats: ['Déménagement', 'Dépannage & Artisans', 'Cours', 'Achat & Vente', 'Services Pro', 'Gros & Négoce']
  },
  tr: {
    dir: 'ltr',
    htmlLang: 'tr',
    ogLocale: 'tr_TR',
    appTitle: 'Wasla — Çevrenizdeki Yerel Ustalar ve Hizmetler',
    appDesc: 'Yakınınızdaki onaylı ustalarla doğrudan iletişim kurun, teklifleri karşılaştırın.',
    provLabel: 'Hizmet Uzmanı',
    provFallback: 'Wasla Onaylı Hizmet Profili',
    provBioSuffix: 'İş örneklerini, uzmanlık alanlarını ve doğrulanmış müşteri yorumlarını inceleyin.',
    reqTitleDef: 'Wasla Hizmet Talebi',
    reqDescDef: 'Hemen teklifinizi iletin ve talep sahibiyle doğrudan görüşün.',
    reqFallback: 'Yakınınızda Yeni Hizmet Talebi · Wasla',
    cta: 'Wasla’da Aç',
    cats: ['Nakliye & Taşıma', 'Tamir & Ustalar', 'Özel Ders', 'Alım & Satım', 'Kurumsal Hizmet', 'Toptan Ticaret']
  },
  es: {
    dir: 'ltr',
    htmlLang: 'es',
    ogLocale: 'es_ES',
    appTitle: 'Wasla — Técnicos y servicios locales cerca de ti',
    appDesc: 'Contacto directo con especialistas verificados en tu zona, sin comisiones y con reseñas reales.',
    provLabel: 'Especialista',
    provFallback: 'Perfil verificado en Wasla',
    provBioSuffix: 'Explora fotos de trabajos, especialidad y reseñas reales en Wasla.',
    reqTitleDef: 'Solicitud de servicio en Wasla',
    reqDescDef: 'Envía tu presupuesto ahora y conversa directo con el solicitante.',
    reqFallback: 'Solicitud cercana en Wasla',
    cta: 'Abrir en Wasla',
    cats: ['Mudanzas y Fletes', 'Mantenimiento', 'Clases', 'Compra y Venta', 'Servicios', 'Comercio Mayorista']
  }
};

function resolveShareLang(rawLang, acceptHeader) {
  const clean = String(rawLang || '').trim().toLowerCase().slice(0, 2);
  if (SUPPORTED_LANGS.includes(clean)) return clean;
  const al = String(acceptHeader || '').toLowerCase();
  for (const part of al.split(',')) {
    const code = part.trim().slice(0, 2);
    if (SUPPORTED_LANGS.includes(code)) return code;
  }
  return 'ar';
}

function pickShareBanner(catIdx, hintText) {
  const txt = String(hintText || '').toLowerCase();
  if (/سباك|صحي|مواسير|تسرب|سخان|فلتر|plumb|klemp|sanit|труб|plomb|tesisat|fontan|水管|水暖/.test(txt)) return 'craft-plumbing.png';
  if (/كهرب|إضاءة|تأسيس كهرب|لوح|electr|elektr|электр|élec|elektrik|电路|电工/.test(txt)) return 'craft-electrical.png';
  if (/تكييف|تبريد|ثلاج|غسال|فريون|ac|hvac|klima|климат|кондиц|aire|空调|制冷/.test(txt)) return 'craft-ac.png';
  if (/نجار|خشب|مطبخ|باب|أثاث|موبيليا|carp|tischl|мебел|столяр|menuis|marangoz|carpinter|木工/.test(txt)) return 'craft-carpentry.png';
  if (/نقاش|دهان|جبس|بلاستيك|محار|paint|maler|покрас|peint|boya|pintur|粉刷|油漆/.test(txt)) return 'craft-painting.png';
  if (/سيار|ميكانيك|ونش|إنقاذ|بطاري|auto|kfz|авто|mécan|oto|mecán|汽车|修车/.test(txt)) return 'craft-auto.png';
  if (/نظاف|تعقيم|سجاد|بخار|clean|reinig|убор|nettoy|temiz|limpiez|保洁|清洗/.test(txt)) return 'craft-cleaning.png';
  return CAT_BANNERS[catIdx] || 'home-hero.png';
}

const CATEGORIES = [
  'النقل والشحن',
  'الصيانة والحرفيون',
  'التعليم',
  'البيع والشراء',
  'الشركات والخدمات',
  'التجارة والجملة'
];

function extractKeywords(parts) {
  const joined = parts
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ');
  const tokens = joined
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2);
  return Array.from(new Set(tokens)).slice(0, 48);
}

exports.indexRequest = onDocumentWritten('requests/{id}', async (ev) => {
  const snap = ev.data && ev.data.after;
  if (!snap || !snap.exists) return;
  const d = snap.data() || {};
  const sig = [d.title, d.description, d.sub, d.category, d.locText].join('|');
  if (d.indexSig === sig) return;
  const keywords = extractKeywords([
    d.title,
    d.description,
    d.sub,
    CATEGORIES[d.category | 0],
    d.locText
  ]);
  await snap.ref.update({
    keywords,
    indexSig: sig,
    indexedAt: FieldValue.serverTimestamp()
  });
});

exports.indexProvider = onDocumentWritten('providers/{id}', async (ev) => {
  const snap = ev.data && ev.data.after;
  if (!snap || !snap.exists) return;
  const d = snap.data() || {};
  const sig = [d.name, d.category, d.city, d.gov].join('|');
  if (d.indexSig === sig) return;
  const keywords = extractKeywords([
    d.name,
    CATEGORIES[d.category | 0],
    d.city,
    d.gov
  ]);
  await snap.ref.update({
    keywords,
    indexSig: sig,
    indexedAt: FieldValue.serverTimestamp()
  });
});

exports.share = onRequest({ cors: true }, async (req, res) => {
  try {
    const db = getFirestore();
    const pathParts = String(req.path || '').split('/').filter(Boolean);
    const hasLangSeg = pathParts[0] && SUPPORTED_LANGS.includes(String(pathParts[0]).toLowerCase());
    const routeKind = hasLangSeg ? pathParts[1] : pathParts[0];
    const routeId = hasLangSeg ? pathParts[2] : pathParts[1];
    const lang = resolveShareLang(
      req.query.lang || (hasLangSeg ? pathParts[0] : ''),
      req.get('accept-language')
    );
    const copy = SHARE_COPY_BY_LANG[lang] || SHARE_COPY_BY_LANG.ar;
    const kind = String(req.query.type || (req.query.prov ? 'prov' : req.query.req ? 'req' : routeKind || 'app')).toLowerCase();
    const id = String(req.query.id || req.query.prov || req.query.req || routeId || '').trim();
    const langQuery = `&lang=${encodeURIComponent(lang)}`;

    let title = copy.appTitle;
    let desc = copy.appDesc;
    let img = `${SITE_URL}assets/shares/${lang}/home-hero.png`;
    let targetUrl = `${SITE_URL}?lang=${encodeURIComponent(lang)}`;

    if (kind === 'prov' && id) {
      targetUrl = `${SITE_URL}?prov=${encodeURIComponent(id)}${langQuery}`;
      const snap = await db.collection('providers').doc(id).get();
      if (snap.exists) {
        const p = snap.data() || {};
        const catIdx = Number(p.category) | 0;
        const catName = copy.cats[catIdx] || copy.provLabel;
        const locPart = [p.city, p.gov].filter(Boolean).join(' · ');
        const specPart = p.specialty || catName;
        const ratePart = Number(p.ratingCount) > 0 ? ` ★ ${Number(p.ratingAvg || 0).toFixed(1)}` : '';
        title = `${p.name || copy.provLabel} — ${specPart}${ratePart}`;
        desc = `${p.bio ? String(p.bio).slice(0, 140) + ' · ' : ''}${locPart ? locPart + ' · ' : ''}${copy.provBioSuffix}`;
        if (typeof p.photo === 'string' && /^https:\/\//i.test(p.photo) && p.photo.length <= 600) {
          img = p.photo;
        } else {
          const bannerFile = pickShareBanner(catIdx, `${specPart} ${p.bio || ''}`);
          img = `${SITE_URL}assets/shares/${lang}/${bannerFile}`;
        }
      } else {
        title = copy.provFallback;
        img = `${SITE_URL}assets/shares/${lang}/feat-pro-profile.png`;
      }
    } else if (kind === 'req' && id) {
      targetUrl = `${SITE_URL}?req=${encodeURIComponent(id)}${langQuery}`;
      const snap = await db.collection('requests').doc(id).get();
      if (snap.exists) {
        const r = snap.data() || {};
        const catIdx = Number(r.category) | 0;
        const locPart = r.locText || [r.city, r.gov].filter(Boolean).join(' · ');
        title = `${r.title || copy.reqTitleDef}${locPart ? ' · ' + locPart : ''}`;
        desc = String(r.description || copy.reqDescDef).slice(0, 180);
        const bannerFile = pickShareBanner(catIdx, `${r.title || ''} ${r.sub || ''} ${r.description || ''}`);
        img = `${SITE_URL}assets/shares/${lang}/${bannerFile}`;
      } else {
        title = copy.reqFallback;
        img = `${SITE_URL}assets/shares/${lang}/feat-requests.png`;
      }
    }

    const html = `<!DOCTYPE html>
<html lang="${escHtml(copy.htmlLang)}" dir="${escHtml(copy.dir)}">
<head>
<meta charset="utf-8">
<title>${escHtml(title)}</title>
<meta name="description" content="${escHtml(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="وصلة · Wasla">
<meta property="og:locale" content="${escHtml(copy.ogLocale)}">
<meta property="og:title" content="${escHtml(title)}">
<meta property="og:description" content="${escHtml(desc)}">
<meta property="og:image" content="${escHtml(img)}">
<meta property="og:image:secure_url" content="${escHtml(img)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${escHtml(targetUrl)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escHtml(title)}">
<meta name="twitter:description" content="${escHtml(desc)}">
<meta name="twitter:image" content="${escHtml(img)}">
<meta http-equiv="refresh" content="0;url=${escHtml(targetUrl)}">
<script>window.location.replace(${JSON.stringify(targetUrl)});</script>
</head>
<body style="font-family:sans-serif;background:#F6EFE2;color:#141414;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px">
<div style="max-width:480px;background:#FFFBF2;border:2.5px solid #141414;border-radius:20px;padding:24px;box-shadow:5px 5px 0 #141414">
  <h1 style="margin:0 0 8px;font-weight:900">${escHtml(title)}</h1>
  <p style="margin:0 0 16px;color:#555049;line-height:1.6">${escHtml(desc)}</p>
  <a href="${escHtml(targetUrl)}" style="display:inline-block;padding:12px 24px;background:#48D1BD;color:#141414;font-weight:900;text-decoration:none;border-radius:12px;border:2.5px solid #141414;box-shadow:3px 3px 0 #141414">${escHtml(copy.cta)}</a>
</div>
</body>
</html>`;
    res.set('Cache-Control', 'public, max-age=180, s-maxage=300');
    res.status(200).send(html);
  } catch (err) {
    res.redirect(302, SITE_URL);
  }
});
