/* وصلة: فهرسة الكلمات المفتاحية للطلبات ومقدمي الخدمات + بوابة معاينات السوشيال ميديا Open Graph في Firestore. */
const { onDocumentWritten } = require('firebase-functions/v2/firestore');
const { onRequest } = require('firebase-functions/v2/https');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

initializeApp();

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

function pickShareBanner(catIdx, hintText) {
  const txt = String(hintText || '').toLowerCase();
  if (/سباك|صحي|مواسير|تسرب|سخان|فلتر|plumb/.test(txt)) return 'craft-plumbing.png';
  if (/كهرب|إضاءة|تأسيس كهرب|لوح|electr/.test(txt)) return 'craft-electrical.png';
  if (/تكييف|تبريد|ثلاج|غسال|فريون|ac|hvac/.test(txt)) return 'craft-ac.png';
  if (/نجار|خشب|مطبخ|باب|أثاث|موبيليا|carp/.test(txt)) return 'craft-carpentry.png';
  if (/نقاش|دهان|جبس|بلاستيك|محار|paint/.test(txt)) return 'craft-painting.png';
  if (/سيار|ميكانيك|ونش|إنقاذ|بطاري|auto/.test(txt)) return 'craft-auto.png';
  if (/نظاف|تعقيم|سجاد|بخار|clean/.test(txt)) return 'craft-cleaning.png';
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

exports.share = onRequest({ cors: true }, async (req, res) => {
  try {
    const db = getFirestore();
    const pathParts = String(req.path || '').split('/').filter(Boolean);
    let kind = String(req.query.type || (req.query.prov ? 'prov' : req.query.req ? 'req' : pathParts[0] || 'app')).toLowerCase();
    let id = String(req.query.id || req.query.prov || req.query.req || pathParts[1] || '').trim();

    let title = 'وصلة — اطلب أو قدّم أي خدمة في منطقتك';
    let desc = 'تواصل مباشرة مع أقرب الصنايعية ومقدمي الخدمات في مصر، قارن العروض وشاهد التقييمات الحقيقية.';
    let img = `${SITE_URL}assets/shares/home-hero.png`;
    let targetUrl = SITE_URL;

    if (kind === 'prov' && id) {
      targetUrl = `${SITE_URL}?prov=${encodeURIComponent(id)}`;
      const snap = await db.collection('providers').doc(id).get();
      if (snap.exists) {
        const p = snap.data() || {};
        const catIdx = Number(p.category) | 0;
        const catName = CATEGORIES[catIdx] || 'مقدم خدمة';
        const locPart = [p.city, p.gov].filter(Boolean).join(' · ');
        const specPart = p.specialty || catName;
        const ratePart = Number(p.ratingCount) > 0 ? ` ★ ${Number(p.ratingAvg || 0).toFixed(1)}` : '';
        title = `${p.name || 'مقدم خدمة على وصلة'} — ${specPart}${ratePart}`;
        desc = `${p.bio ? String(p.bio).slice(0, 140) + ' · ' : ''}${locPart ? locPart + ' · ' : ''}تصفح الملف الشخصي والأعمال والتقييمات الموثقة على وصلة.`;
        if (typeof p.photo === 'string' && /^https:\/\//i.test(p.photo) && p.photo.length <= 600) {
          img = p.photo;
        } else {
          img = `${SITE_URL}assets/shares/${pickShareBanner(catIdx, `${specPart} ${p.bio || ''}`)}`;
        }
      } else {
        title = 'ملف شخصي موثق على منصة وصلة';
        img = `${SITE_URL}assets/shares/feat-pro-profile.png`;
      }
    } else if (kind === 'req' && id) {
      targetUrl = `${SITE_URL}?req=${encodeURIComponent(id)}`;
      const snap = await db.collection('requests').doc(id).get();
      if (snap.exists) {
        const r = snap.data() || {};
        const catIdx = Number(r.category) | 0;
        const locPart = r.locText || [r.city, r.gov].filter(Boolean).join(' · ');
        title = `${r.title || 'طلب خدمة على وصلة'}${locPart ? ' · ' + locPart : ''}`;
        desc = String(r.description || 'قدّم عرضك الآن على وصلة وتواصل مع صاحب الطلب مباشرة.').slice(0, 180);
        img = `${SITE_URL}assets/shares/${pickShareBanner(catIdx, `${r.title || ''} ${r.sub || ''} ${r.description || ''}`)}`;
      } else {
        title = 'طلب خدمة قريب منك على وصلة';
        img = `${SITE_URL}assets/shares/feat-requests.png`;
      }
    }

    const html = `<!DOCTYPE html>
<html lang="ar-EG" dir="rtl">
<head>
<meta charset="utf-8">
<title>${escHtml(title)}</title>
<meta name="description" content="${escHtml(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="وصلة · Wasla">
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
<body style="font-family:sans-serif;background:#FAF4EC;color:#1B1B1B;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px">
<div>
  <h1 style="margin:0 0 8px">${escHtml(title)}</h1>
  <p style="margin:0 0 16px;color:#5E574F">${escHtml(desc)}</p>
  <a href="${escHtml(targetUrl)}" style="display:inline-block;padding:12px 24px;background:#4BD4BE;color:#1B1B1B;font-weight:700;text-decoration:none;border-radius:12px;border:2px solid #1B1B1B">افتح في وصلة</a>
</div>
</body>
</html>`;
    res.set('Cache-Control', 'public, max-age=180, s-maxage=300');
    res.status(200).send(html);
  } catch (err) {
    res.redirect(302, SITE_URL);
  }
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
    let kind = String(req.query.type || (req.query.prov ? 'prov' : req.query.req ? 'req' : pathParts[0] || 'app')).toLowerCase();
    let id = String(req.query.id || req.query.prov || req.query.req || pathParts[1] || '').trim();

    let title = 'وصلة — اطلب أو قدّم أي خدمة في منطقتك';
    let desc = 'تواصل مباشرة مع أقرب الصنايعية ومقدمي الخدمات في مصر، قارن العروض وشاهد التقييمات الحقيقية.';
    let img = `${SITE_URL}assets/shares/home-hero.png`;
    let targetUrl = SITE_URL;

    if (kind === 'prov' && id) {
      targetUrl = `${SITE_URL}?prov=${encodeURIComponent(id)}`;
      const snap = await db.collection('providers').doc(id).get();
      if (snap.exists) {
        const p = snap.data() || {};
        const catIdx = Number(p.category) | 0;
        const catName = CATEGORIES[catIdx] || 'مقدم خدمة';
        const locPart = [p.city, p.gov].filter(Boolean).join(' · ');
        const specPart = p.specialty || catName;
        const ratePart = Number(p.ratingCount) > 0 ? ` ★ ${Number(p.ratingAvg || 0).toFixed(1)}` : '';
        title = `${p.name || 'مقدم خدمة على وصلة'} — ${specPart}${ratePart}`;
        desc = `${p.bio ? String(p.bio).slice(0, 140) + ' · ' : ''}${locPart ? locPart + ' · ' : ''}تصفح الملف الشخصي والأعمال والتقييمات الموثقة على وصلة.`;
        if (typeof p.photo === 'string' && /^https:\/\//i.test(p.photo) && p.photo.length <= 600) {
          img = p.photo;
        } else {
          img = `${SITE_URL}assets/shares/${pickShareBanner(catIdx, `${specPart} ${p.bio || ''}`)}`;
        }
      } else {
        title = 'ملف شخصي موثق على منصة وصلة';
        img = `${SITE_URL}assets/shares/feat-pro-profile.png`;
      }
    } else if (kind === 'req' && id) {
      targetUrl = `${SITE_URL}?req=${encodeURIComponent(id)}`;
      const snap = await db.collection('requests').doc(id).get();
      if (snap.exists) {
        const r = snap.data() || {};
        const catIdx = Number(r.category) | 0;
        const locPart = r.locText || [r.city, r.gov].filter(Boolean).join(' · ');
        title = `${r.title || 'طلب خدمة على وصلة'}${locPart ? ' · ' + locPart : ''}`;
        desc = String(r.description || 'قدّم عرضك الآن على وصلة وتواصل مع صاحب الطلب مباشرة.').slice(0, 180);
        img = `${SITE_URL}assets/shares/${pickShareBanner(catIdx, `${r.title || ''} ${r.sub || ''} ${r.description || ''}`)}`;
      } else {
        title = 'طلب خدمة قريب منك على وصلة';
        img = `${SITE_URL}assets/shares/feat-requests.png`;
      }
    }

    const html = `<!DOCTYPE html>
<html lang="ar-EG" dir="rtl">
<head>
<meta charset="utf-8">
<title>${escHtml(title)}</title>
<meta name="description" content="${escHtml(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="وصلة · Wasla">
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
<body style="font-family:sans-serif;background:#FAF4EC;color:#1B1B1B;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px">
<div>
  <h1 style="margin:0 0 8px">${escHtml(title)}</h1>
  <p style="margin:0 0 16px;color:#5E574F">${escHtml(desc)}</p>
  <a href="${escHtml(targetUrl)}" style="display:inline-block;padding:12px 24px;background:#4BD4BE;color:#1B1B1B;font-weight:700;text-decoration:none;border-radius:12px;border:2px solid #1B1B1B">افتح في وصلة</a>
</div>
</body>
</html>`;
    res.set('Cache-Control', 'public, max-age=180, s-maxage=300');
    res.status(200).send(html);
  } catch (err) {
    res.redirect(302, SITE_URL);
  }
});
