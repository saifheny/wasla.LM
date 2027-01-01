/**
 * محرك البحث الذكي بالعامية المصرية (Deterministic · Local)
 * تطبيع عربي كامل + استخراج نية القسم/الموقع/الطوارئ/السعر + معادلة ترتيب (إجمالي 1.00)
 */
import {
  ARABIC_STOP_WORDS,
  CATEGORY_SYNONYMS,
  SUBCATEGORY_SYNONYMS,
  URGENCY_SYNONYMS,
} from '../../config/synonymsConfig';
import { getAllCityNames, LOCATIONS_GEO } from '../../config/locationsConfig';

export interface SearchIntent {
  normalizedQuery: string;
  tokens: string[];
  categoryIndex: number | null;
  subName: string | null;
  gov: string | null;
  city: string | null;
  urgentOnly: boolean;
  confidence: number;
}

export interface SearchableProvider {
  uid: string;
  n: string;
  spec?: string;
  c: number;
  loc?: string;
  bio?: string;
  ok?: boolean;
  r?: number;
  rc?: number;
  distanceKm?: number;
  v?: boolean;
}

export interface SearchableRequest {
  id: string;
  t: string;
  d?: string;
  sub?: string;
  c: number;
  loc?: string;
  need?: string;
  rawStatus?: string;
  ts?: number;
  distanceKm?: number;
}

/** تطبيع النص العربي بالكامل وإزالة التشكيل والتطويل وتوحيد الهمزات */
export function normalizeArabic(raw: unknown): string {
  return String(raw == null ? '' : raw)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // التشكيل والتطويل
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[\u060C\u061B\u061F\u06D4]/g, ' ') // علامات الترقيم العربية (، ؛ ؟ ۔)
    .replace(/[^\u0600-\u06FFa-z0-9\u0400-\u04FF\u4E00-\u9FA5\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stemArabicToken(w: string): string {
  return w.replace(/^(وال|بال|كال|ال|لل)/, '');
}

function lev1(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function tokenMatchScore(hayToken: string, qToken: string): number {
  if (!hayToken || !qToken) return 0;
  if (hayToken === qToken) return 1.0;
  if (qToken.length >= 2 && hayToken.startsWith(qToken)) return 0.8;
  if (qToken.length >= 3 && hayToken.includes(qToken)) return 0.65;
  if (qToken.length >= 4 && hayToken.length >= 4 && lev1(hayToken, qToken)) return 0.55;
  return 0;
}

const CITY_LOOKUP = getAllCityNames()
  .map(({ gov, city }) => ({
    gov,
    city,
    normCity: normalizeArabic(city),
    stemCity: stemArabicToken(normalizeArabic(city)),
  }))
  .sort((a, b) => b.normCity.length - a.normCity.length);

const GOV_LOOKUP = Object.keys(LOCATIONS_GEO)
  .map(gov => ({
    gov,
    normGov: normalizeArabic(gov),
    stemGov: stemArabicToken(normalizeArabic(gov)),
  }))
  .sort((a, b) => b.normGov.length - a.normGov.length);

function containsPhraseToken(normHay: string, phrase: string): boolean {
  if (!phrase) return false;
  const hayToks = normHay.split(' ').filter(Boolean);
  const phrToks = phrase.split(' ').filter(Boolean);
  if (!phrToks.length || phrToks.length > hayToks.length) return false;
  for (let i = 0; i <= hayToks.length - phrToks.length; i++) {
    let ok = true;
    for (let j = 0; j < phrToks.length; j++) {
      const h = stemArabicToken(hayToks[i + j]);
      const p = stemArabicToken(phrToks[j]);
      if (hayToks[i + j] !== phrToks[j] && h !== p) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

/** تحليل نية البحث واستخراج الفلاتر تلقائياً */
export function parseQueryIntent(rawQuery: string): SearchIntent {
  const norm = normalizeArabic(rawQuery);
  const rawTokens = norm.split(' ').filter(Boolean);
  const tokens = rawTokens
    .filter(t => !ARABIC_STOP_WORDS.has(t) && t.length > 1)
    .map(stemArabicToken)
    .filter(Boolean);

  let urgentOnly = false;
  for (const tk of rawTokens) {
    const st = stemArabicToken(tk);
    if (URGENCY_SYNONYMS.some(u => normalizeArabic(u) === tk || stemArabicToken(normalizeArabic(u)) === st)) {
      urgentOnly = true;
    }
  }

  let gov: string | null = null;
  let city: string | null = null;

  for (const c of CITY_LOOKUP) {
    if (c.normCity.length >= 3 && (containsPhraseToken(norm, c.normCity) || containsPhraseToken(norm, c.stemCity))) {
      gov = c.gov;
      city = c.city;
      break;
    }
    // مطابقة اسم القرية المباشر (مثل "العزيزية" بدلاً من "قرية العزيزية")
    if (c.normCity.startsWith('قريه ')) {
      const bare = c.normCity.slice(5).trim();
      if (bare.length >= 4 && (containsPhraseToken(norm, bare) || containsPhraseToken(norm, stemArabicToken(bare)))) {
        gov = c.gov;
        city = c.city;
        break;
      }
    }
  }
  if (!gov) {
    for (const g of GOV_LOOKUP) {
      if (g.normGov.length >= 3 && (containsPhraseToken(norm, g.normGov) || containsPhraseToken(norm, g.stemGov))) {
        gov = g.gov;
        break;
      }
    }
  }

  // استخراج القسم الفرعي الدقيق أولاً
  let bestSub: { categoryIndex: number; subName: string; score: number } | null = null;
  for (const entry of SUBCATEGORY_SYNONYMS) {
    let sc = 0;
    for (const term of entry.terms) {
      const nt = normalizeArabic(term);
      const st = stemArabicToken(nt);
      if (norm.includes(nt)) sc += 2.2;
      else if (tokens.some(tk => tokenMatchScore(st, tk) >= 0.65)) sc += 1.2;
    }
    if (sc > 0 && (!bestSub || sc > bestSub.score)) {
      bestSub = { categoryIndex: entry.categoryIndex, subName: entry.subName, score: sc };
    }
  }

  let categoryIndex: number | null = bestSub ? bestSub.categoryIndex : null;
  let catScore = bestSub ? bestSub.score : 0;

  if (categoryIndex === null) {
    for (const [k, terms] of Object.entries(CATEGORY_SYNONYMS)) {
      const idx = Number(k);
      let sc = 0;
      for (const term of terms) {
        const nt = normalizeArabic(term);
        const st = stemArabicToken(nt);
        if (norm.includes(nt)) sc += 1.8;
        else if (tokens.some(tk => tokenMatchScore(st, tk) >= 0.65)) sc += 1.0;
      }
      if (sc > catScore) {
        catScore = sc;
        categoryIndex = idx;
      }
    }
  }

  return {
    normalizedQuery: norm,
    tokens,
    categoryIndex,
    subName: bestSub ? bestSub.subName : null,
    gov,
    city,
    urgentOnly,
    confidence: Math.min(1, catScore / 2.5),
  };
}

/**
 * معادلة الترتيب (الإجمالي = 1.00):
 * - تطابق الكلمات والمرادفات: 0.40
 * - تطابق نية القسم/الخدمة الفرعية: 0.20
 * - القرب الجغرافي: 0.20
 * - الجودة/الأولوية: 0.12
 * - الحداثة/التوفر الفوري: 0.08
 */
export function computeSearchScore(params: {
  textBlob: string;
  intent: SearchIntent;
  itemCategory: number;
  itemSub?: string;
  distanceKm?: number;
  maxRadiusKm?: number;
  qualityNorm?: number; // 0..1
  freshnessNorm?: number; // 0..1
}): number {
  const {
    textBlob,
    intent,
    itemCategory,
    itemSub = '',
    distanceKm = 999,
    maxRadiusKm = 25,
    qualityNorm = 0.5,
    freshnessNorm = 0.5,
  } = params;

  const hayTokens = normalizeArabic(textBlob).split(' ').map(stemArabicToken).filter(Boolean);
  let keywordRatio = 0;
  if (intent.tokens.length) {
    let sum = 0;
    for (const qt of intent.tokens) {
      let best = 0;
      for (const ht of hayTokens) {
        const s = tokenMatchScore(ht, qt);
        if (s > best) best = s;
      }
      sum += best;
    }
    keywordRatio = Math.min(1, sum / intent.tokens.length);
  }

  let intentRatio = 0;
  if (intent.categoryIndex !== null && intent.categoryIndex === itemCategory) {
    intentRatio = 0.7;
    if (intent.subName && normalizeArabic(itemSub).includes(normalizeArabic(intent.subName))) {
      intentRatio = 1.0;
    } else if (intent.subName && normalizeArabic(textBlob).includes(normalizeArabic(intent.subName))) {
      intentRatio = 1.0;
    }
  }

  const proxRatio = distanceKm < 900 ? Math.max(0, 1 - distanceKm / Math.max(1, maxRadiusKm)) : 0.2;

  return (
    0.40 * keywordRatio +
    0.20 * intentRatio +
    0.20 * proxRatio +
    0.12 * Math.max(0, Math.min(1, qualityNorm)) +
    0.08 * Math.max(0, Math.min(1, freshnessNorm))
  );
}

export function runSmartSearch(
  rawQuery: string,
  providers: SearchableProvider[],
  requests: SearchableRequest[],
  maxRadiusKm = 25
) {
  const intent = parseQueryIntent(rawQuery);
  if (!intent.normalizedQuery) {
    return { intent, providers: [] as Array<{ item: SearchableProvider; score: number }>, requests: [] as Array<{ item: SearchableRequest; score: number }> };
  }

  const scoredProviders = providers
    .filter(p => !intent.urgentOnly || p.ok !== false)
    .filter(p => {
      if (intent.city) return normalizeArabic(p.loc || '').includes(normalizeArabic(intent.city));
      if (intent.gov) return normalizeArabic(p.loc || '').includes(normalizeArabic(intent.gov));
      return true;
    })
    .map(p => {
      const qual = p.rc && p.rc > 0 ? (p.r || 4.2) / 5 : 0.6;
      const fresh = p.ok ? 1 : 0.2;
      const score = computeSearchScore({
        textBlob: `${p.n} ${p.spec || ''} ${p.loc || ''} ${p.bio || ''}`,
        intent,
        itemCategory: p.c,
        itemSub: p.spec || '',
        distanceKm: p.distanceKm,
        maxRadiusKm,
        qualityNorm: qual,
        freshnessNorm: fresh,
      });
      return { item: p, score };
    })
    .filter(x => x.score >= 0.24 || (intent.categoryIndex !== null && x.item.c === intent.categoryIndex))
    .sort((a, b) => b.score - a.score);

  const now = Date.now();
  const scoredRequests = requests
    .filter(r => r.rawStatus !== 'cancelled')
    .filter(r => !intent.urgentOnly || (r.need || '').includes('مستعجل'))
    .filter(r => {
      if (intent.city) return normalizeArabic(r.loc || '').includes(normalizeArabic(intent.city));
      if (intent.gov) return normalizeArabic(r.loc || '').includes(normalizeArabic(intent.gov));
      return true;
    })
    .map(r => {
      const ageHours = r.ts ? Math.max(0, (now - r.ts) / 3600000) : 48;
      const fresh = Math.max(0, 1 - ageHours / 168);
      const urgencyBonus = (r.need || '').includes('مستعجل') ? 1 : 0.55;
      const score = computeSearchScore({
        textBlob: `${r.t} ${r.d || ''} ${r.sub || ''} ${r.loc || ''}`,
        intent,
        itemCategory: r.c,
        itemSub: r.sub || '',
        distanceKm: r.distanceKm,
        maxRadiusKm,
        qualityNorm: urgencyBonus,
        freshnessNorm: fresh,
      });
      return { item: r, score };
    })
    .filter(x => x.score >= 0.24 || (intent.categoryIndex !== null && x.item.c === intent.categoryIndex))
    .sort((a, b) => b.score - a.score);

  return { intent, providers: scoredProviders, requests: scoredRequests };
}
