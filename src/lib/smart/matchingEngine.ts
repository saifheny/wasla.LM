/**
 * محرك القرب الجغرافي والمطابقة والترتيب الموزون.
 */

export interface ProviderMatchInput {
  distanceKm: number;
  radiusKm?: number;
  ratingAvg: number;
  ratingCount: number;
  platformAvgRating?: number;
  availability: 'available' | 'busy_today' | 'offline';
  verified: boolean;
  isGold?: boolean;
  avgResponseMins?: number;
  completionRate?: number; // 0..1
}

/** حساب المسافة الدقيقة بالكيلومتر (Haversine Formula) */
export function haversineKm(a: [number, number], b: [number, number]): number {
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * التقييم الموزون بنظام Bayesian
 * يمنع تفوق حساب بتقييم واحد 5.0 على حساب موثق بـ 140 تقييم 4.9
 */
export function bayesianRating(ratingAvg: number, ratingCount: number, platformMean = 4.2, m = 10): number {
  const v = Math.max(0, ratingCount || 0);
  const R = Math.max(0, Math.min(5, ratingAvg || 0));
  if (v === 0) return platformMean;
  return (v / (v + m)) * R + (m / (v + m)) * platformMean;
}

/** حساب متوسط تقييم المنصة ديناميكياً */
export function computePlatformMeanRating(providers: Array<{ r: number; rc: number }>): number {
  let weightedSum = 0;
  let totalCount = 0;
  for (const p of providers) {
    if (p.rc > 0 && p.r > 0) {
      weightedSum += p.r * p.rc;
      totalCount += p.rc;
    }
  }
  return totalCount >= 5 ? weightedSum / totalCount : 4.2;
}

/**
 * درجة مطابقة الصنايعي (الإجمالي = 1.00):
 * - القرب داخل النطاق: 0.30
 * - التقييم الموزون Bayesian: 0.25
 * - التوفر الفوري: 0.15
 * - التوثيق والعضوية الذهبية: 0.12
 * - سرعة الاستجابة: 0.10
 * - معدل إتمام الطلبات: 0.08
 */
export function computeProviderMatchScore(input: ProviderMatchInput): number {
  const radius = Math.max(1, input.radiusKm || 15);
  const prox = input.distanceKm < 900 ? Math.max(0, 1 - input.distanceKm / radius) : 0.15;
  const wRating = bayesianRating(input.ratingAvg, input.ratingCount, input.platformAvgRating || 4.2) / 5;
  const avail =
    input.availability === 'available' ? 1 : input.availability === 'busy_today' ? 0.4 : 0;
  const trust = (input.verified ? 0.72 : 0.15) + (input.isGold ? 0.28 : 0);
  let score = 0.30 * prox + 0.25 * wRating + 0.15 * avail + 0.12 * trust;
  let weight = 0.82;
  if (Number.isFinite(input.avgResponseMins) && input.avgResponseMins! >= 0) {
    score += 0.10 * Math.max(0, 1 - input.avgResponseMins! / 60);
    weight += 0.10;
  }
  if (Number.isFinite(input.completionRate) && input.completionRate! >= 0 && input.completionRate! <= 1) {
    score += 0.08 * input.completionRate!;
    weight += 0.08;
  }
  return Number((score / weight).toFixed(4));
}

/** Sort the prices actually offered. Unpriced offers stay at the end. */
export function sortOffersByPrice<T extends { pr?: unknown }>(offers: T[]): T[] {
  const price = (offer: T) => {
    const n = Number(offer.pr);
    return Number.isFinite(n) && n > 0 ? n : Infinity;
  };
  return [...offers].sort((a, b) => {
    const left = price(a), right = price(b);
    return left === right ? 0 : left < right ? -1 : 1;
  });
}

export function estimateEtaMinutes(distanceKm: number): number {
  if (!Number.isFinite(distanceKm) || distanceKm >= 900) return 0;
  // متوسط سرعة 28 كم/ساعة داخل المدن والمراكز المصرية + 4 دقائق استعداد
  return Math.max(5, Math.round((distanceKm / 28) * 60 + 4));
}
