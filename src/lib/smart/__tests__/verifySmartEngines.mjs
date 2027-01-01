import assert from 'node:assert/strict';
import { normalizeArabic, parseQueryIntent, runSmartSearch } from '../smartSearch.ts';
import { bayesianRating, sortOffersByPrice, computeProviderMatchScore, haversineKm } from '../matchingEngine.ts';
import { canTransition, assertTransition, fromFirestoreStatus } from '../orderStateMachine.ts';

// 2) Smart Search (Egyptian colloquial Arabic + normalization)
assert.equal(normalizeArabic('أإآٱةىؤئـ'), 'ااااهيوي');
const intent1 = parseQueryIntent('عايز سباك دلوقتي في البدرشين يصلح تسريب خلاط');
assert.equal(intent1.categoryIndex, 1);
assert.equal(intent1.subName, 'سباكة');
assert.equal(intent1.city, 'البدرشين');
assert.equal(intent1.urgentOnly, true);

const intent2 = parseQueryIntent('بكام تركيب تكييف في الحوامدية؟');
assert.equal(intent2.subName, 'تكييف وتبريد');
assert.equal(intent2.city, 'الحوامدية');

const intent3 = parseQueryIntent('عربية ربع نقل عفش للعزيزية');
assert.equal(intent3.categoryIndex, 0);
assert.equal(intent3.city, 'قرية العزيزية');

const res = runSmartSearch(
  'سباك البدرشين',
  [
    { uid: 'p1', n: 'سيف حنيفي', spec: 'سباكة', c: 1, loc: 'البدرشين · الجيزة', ok: true, r: 4.9, rc: 40, distanceKm: 1.5 },
    { uid: 'p2', n: 'محمود نجار', spec: 'نجارة', c: 1, loc: 'مدينة نصر · القاهرة', ok: true, r: 4.7, rc: 12, distanceKm: 32 },
  ],
  []
);
assert.equal(res.providers[0]?.item.uid, 'p1');

// 3) Matching and submitted offer prices
const distBadrasheenHawamdeya = haversineKm([29.8495, 31.2683], [29.9036, 31.2602]);
assert.ok(distBadrasheenHawamdeya > 4 && distBadrasheenHawamdeya < 8, `Expected ~6km, got ${distBadrasheenHawamdeya}`);

const oneFiveStar = bayesianRating(5.0, 1, 4.2, 10);
const strongPro = bayesianRating(4.9, 140, 4.2, 10);
assert.ok(strongPro > oneFiveStar, '140x4.9 rating must beat 1x5.0 rating via Bayesian smoothing');

const matchNear = computeProviderMatchScore({
  distanceKm: 1.2, radiusKm: 15, ratingAvg: 4.9, ratingCount: 40, availability: 'available', verified: true, isGold: true, avgResponseMins: 10, completionRate: 0.96,
});
const matchFar = computeProviderMatchScore({
  distanceKm: 14, radiusKm: 15, ratingAvg: 3.5, ratingCount: 2, availability: 'offline', verified: false, avgResponseMins: 55, completionRate: 0.5,
});
assert.ok(matchNear > matchFar);
const baseMatch = { distanceKm: 2, radiusKm: 15, ratingAvg: 4.5, ratingCount: 12, availability: 'available', verified: true };
assert.equal(computeProviderMatchScore(baseMatch), computeProviderMatchScore({ ...baseMatch, avgResponseMins: NaN }));
assert.ok(computeProviderMatchScore({ ...baseMatch, avgResponseMins: 5 }) >
  computeProviderMatchScore({ ...baseMatch, avgResponseMins: 55 }));

const bids = [{pr: 400}, {pr: 0}, {pr: 150}, {pr: 150}, {pr: NaN}];
assert.deepEqual(sortOffersByPrice(bids).map(x => x.pr).slice(0, 3), [150, 150, 400]);
assert.equal(bids[0].pr, 400, 'Sorting must not mutate the original offers');
assert.equal(sortOffersByPrice(bids)[3].pr, 0, 'Unpriced offers must be last');
// 4) Order State Machine
assert.equal(canTransition('draft', 'open'), true);
assert.equal(canTransition('draft', 'completed'), false);
assert.equal(canTransition('accepted', 'on_the_way'), true);
assert.equal(canTransition('on_the_way', 'in_progress'), true);
assert.equal(canTransition('in_progress', 'completed'), true);
assert.throws(() => assertTransition('cancelled', 'completed'));
assert.equal(fromFirestoreStatus('new', 2), 'bidding');

console.log('ALL_SMART_ENGINE_TESTS_PASSED');
