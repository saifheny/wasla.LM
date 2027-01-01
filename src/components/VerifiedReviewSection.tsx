import React, { useEffect, useState } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { t, tAgo, trStarLabels, shouldShowTranslateBtn, translateTextSmart } from '../i18n/wasla-i18n';

export interface ReviewItem {
  id: string;
  providerId: string;
  customerId: string;
  requestId: string;
  by: string;
  photo: string;
  preset: string;
  stars: number;
  comment: string;
  verifiedDeal: boolean;
  ts: number;
  ago: string;
}

export interface CompletedDealInfo {
  id: string;
  title: string;
}

export interface VerifiedReviewProps {
  providerUid: string;
  providerName: string;
  isMe: boolean;
  isSignedIn: boolean;
  avgVal: number;
  shownCount: number;
  reviews: ReviewItem[];
  myRev: ReviewItem | null;
  initialStars: number;
  completedDeals: CompletedDealInfo[];
  agreedDeal: CompletedDealInfo | null;
  onStarChange: (stars: number) => void;
  onReadyForVoice: (container: HTMLElement | null) => void;
}

const STAR_LABELS = trStarLabels();

const AV_COLORS = ['#dcece7', '#e6dffc', '#f6e5bd', '#f4d9d1', '#d6e8f6', '#e5e7e2', '#dfece8'];
const EMBLEMS: Record<string, { bg: string; bg2: string; accent: string; glyph: string }> = {
  orange: { bg: '#dcece7', bg2: '#c5e2d8', accent: '#175648', glyph: 'link' },
  lav:    { bg: '#e6dffc', bg2: '#d8cef8', accent: '#49358b', glyph: 'shield' },
  pink:   { bg: '#f4d9d1', bg2: '#ecc6ba', accent: '#793f2d', glyph: 'diamond' },
  sky:    { bg: '#d6e8f6', bg2: '#c1dbf0', accent: '#24577a', glyph: 'compass' },
  mint:   { bg: '#dcece7', bg2: '#c7e3d9', accent: '#175648', glyph: 'check' },
  sun:    { bg: '#f6e5bd', bg2: '#eed8a0', accent: '#624414', glyph: 'star' }
};

function colorForName(name: string): string {
  let h = 0;
  const s = String(name || 'م');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return AV_COLORS[h % AV_COLORS.length];
}

function StarIcon({ size = 14, filled = false }: { size?: number; filled?: boolean }) {
  return (
    <svg className="ic" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.1c.32 0 .62.18.77.47l2.22 4.5a.85.85 0 0 0 .64.47l4.96.72c.7.1.98.96.47 1.46l-3.59 3.5a.85.85 0 0 0-.24.75l.85 4.94c.12.7-.61 1.23-1.24.9l-4.44-2.33a.85.85 0 0 0-.8 0l-4.44 2.33c-.63.33-1.36-.2-1.24-.9l.85-4.94a.85.85 0 0 0-.24-.75l-3.59-3.5c-.5-.5-.23-1.36.47-1.46l4.96-.72a.85.85 0 0 0 .64-.47l2.22-4.5c.15-.29.45-.47.77-.47Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SealIcon({ size = 18 }: { size?: number }) {
  return (
    <svg className="ic" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.4c.78 0 1.52.34 2.02.93l1.1 1.28 1.69-.16a2.65 2.65 0 0 1 2.75 2.05l.36 1.65 1.47.82a2.65 2.65 0 0 1 .93 3.31l-.68 1.54.35 1.65a2.65 2.65 0 0 1-1.75 3.05l-1.58.56-.56 1.58a2.65 2.65 0 0 1-3.05 1.75l-1.65-.35-1.54.68a2.65 2.65 0 0 1-3.31-.93l-.82-1.47-1.65-.36a2.65 2.65 0 0 1-2.05-2.75l.16-1.69-1.28-1.1a2.65 2.65 0 0 1 0-4.04l1.28-1.1-.16-1.69a2.65 2.65 0 0 1 2.05-2.75l1.65-.36.82-1.47a2.65 2.65 0 0 1 3.31-.93l1.54.68.82-.67A2.64 2.64 0 0 1 12 2.4Z" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round"/>
      <path d="m8.8 12.1 2.1 2.15 4.4-4.5" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function BearSvg({ size = 64, kind = 'mint' }: { size?: number; kind?: string }) {
  const c = EMBLEMS[kind] || EMBLEMS.mint;
  const gid = `wsv_${kind}`;
  return (
    <svg className="bear wasla-emblem" width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${gid}_gl`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity=".12" />
          <stop offset="100%" stopColor="currentColor" stopOpacity=".03" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="19" fill={`url(#${gid}_gl)`} stroke="currentColor" strokeOpacity=".18" strokeWidth="1.4" />
      {c.glyph === 'link' ? (
        <>
          <path d="M27.5 36.5l-3.8 3.8a6.8 6.8 0 0 1-9.6-9.6l6.2-6.2a6.8 6.8 0 0 1 9.6 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(3 0)" />
          <path d="M36.5 27.5l3.8-3.8a6.8 6.8 0 0 1 9.6 9.6l-6.2 6.2a6.8 6.8 0 0 1-9.6 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(-3 0)" />
          <line x1="27" y1="37" x2="37" y2="27" stroke="currentColor" strokeOpacity=".6" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : c.glyph === 'shield' ? (
        <>
          <path d="M32 16l13 5.5v9.8c0 8.5-5.6 14.4-13 17.2-7.4-2.8-13-8.7-13-17.2v-9.8L32 16z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" fill="currentColor" fillOpacity=".07" />
          <path d="M26.5 31.8l3.7 3.7 7.6-7.8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : c.glyph === 'diamond' ? (
        <>
          <path d="M32 16l14 16-14 16-14-16L32 16z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" fill="currentColor" fillOpacity=".07" />
          <rect x="28.5" y="28.5" width="7" height="7" rx="1.5" transform="rotate(45 32 32)" fill="currentColor" fillOpacity=".75" />
        </>
      ) : c.glyph === 'compass' ? (
        <>
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2.1" fill="currentColor" fillOpacity=".06" />
          <path d="M37.8 26.2l-3.4 9.2-9.2 3.4 3.4-9.2 9.2-3.4z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" fill="currentColor" fillOpacity=".2" />
        </>
      ) : c.glyph === 'check' ? (
        <>
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2.1" fill="currentColor" fillOpacity=".06" />
          <path d="M25.5 32.5l4.5 4.5 8.8-9.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <path d="M32 17l3.9 9.5 10.1.8-7.7 6.6 2.4 9.9-8.7-5.3-8.7 5.3 2.4-9.9-7.7-6.6 10.1-.8L32 17z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="currentColor" fillOpacity=".08" />
      )}
    </svg>
  );
}

function SafeAvatar({ size, name }: { size: number; name: string; photo?: string; preset?: string }) {
  const cleanName = String(name || 'م').trim() || 'م';
  const ch = cleanName.charAt(0);

  return (
    <span
      className="avx name-mark"
      aria-hidden="true"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${Math.round(size * 0.42)}px`,
        background: colorForName(cleanName)
      }}
    >
      {ch}
    </span>
  );
}

export function VerifiedReviewSection(props: VerifiedReviewProps) {
  const {
    providerUid,
    providerName,
    isMe,
    avgVal,
    shownCount,
    reviews,
    myRev,
    initialStars,
    completedDeals,
    agreedDeal,
    onStarChange,
    onReadyForVoice
  } = props;

  const [stars, setStars] = useState<number>(initialStars || 5);
  const [trMap, setTrMap] = useState<Record<string, { text: string; on: boolean; busy?: boolean; fade?: 'out' | 'in'; err?: boolean }>>({});
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setStars(initialStars || 5);
  }, [initialStars, providerUid]);

  const toggleReviewTranslate = async (rv: ReviewItem) => {
    const id = rv.id;
    const raw = (rv.comment || '').trim();
    if (!id || !raw) return;
    const prev = trMap[id];
    if (prev?.busy) return;
    if (prev?.text) {
      setTrMap(m => ({ ...m, [id]: { ...prev, fade: 'out' } }));
      window.setTimeout(() => {
        setTrMap(m => ({ ...m, [id]: { ...prev, on: !prev.on, fade: 'in', err: false } }));
        window.setTimeout(() => {
          setTrMap(m => {
            const cur = m[id];
            return cur ? { ...m, [id]: { ...cur, fade: undefined } } : m;
          });
        }, 260);
      }, 150);
      return;
    }
    setTrMap(m => ({ ...m, [id]: { text: '', on: false, busy: true } }));
    try {
      const res = await translateTextSmart(raw);
      if (!res.ok || !res.text) {
        setTrMap(m => ({ ...m, [id]: { text: '', on: false, busy: false, err: true } }));
        return;
      }
      setTrMap(m => ({ ...m, [id]: { text: res.text, on: false, busy: false, fade: 'out' } }));
      window.setTimeout(() => {
        setTrMap(m => ({ ...m, [id]: { text: res.text, on: true, busy: false, fade: 'in', err: false } }));
        window.setTimeout(() => {
          setTrMap(m => {
            const cur = m[id];
            return cur ? { ...m, [id]: { ...cur, fade: undefined } } : m;
          });
        }, 260);
      }, 150);
    } catch {
      setTrMap(m => ({ ...m, [id]: { text: '', on: false, busy: false, err: true } }));
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      onReadyForVoice(containerRef.current);
    }
  }, [providerUid, completedDeals.length, myRev?.id]);

  const totalRevs = reviews.length;
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const rv of reviews) {
    counts[rv.stars] = (counts[rv.stars] || 0) + 1;
  }

  const canWriteVerifiedReview = !isMe && (completedDeals.length > 0 || Boolean(myRev && myRev.verifiedDeal));
  const activeDealTitle = completedDeals[0]?.title || '';

  const pickStar = (val: number) => {
    const clamped = Math.max(1, Math.min(5, val));
    setStars(clamped);
    onStarChange(clamped);
  };

  const starLabels = trStarLabels();

  return (
    <div ref={containerRef} data-react-verified-reviews="1">
      <div className="sech">
        <h5 className="sec">{t('rev_sec_h')}</h5>
      </div>

      <div className="rate-summary">
        <div className="rate-big">
          <strong>{shownCount > 0 ? avgVal.toFixed(1) : '—'}</strong>
          <span style={{ display: 'inline-flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map(n => (
              <StarIcon key={n} size={14} filled={n <= Math.round(avgVal || 5)} />
            ))}
          </span>
          <small>{shownCount > 0 ? t('rev_cnt_fmt', { n: shownCount }) : t('rev_first')}</small>
        </div>
        <div className="rate-bars">
          {[5, 4, 3, 2, 1].map(st => {
            const c = counts[st] || 0;
            const pct = totalRevs ? Math.round((c / totalRevs) * 100) : 0;
            return (
              <div className="rbar-row" key={st}>
                <span>{st} ★</span>
                <div className="rbar-track">
                  <div className="rbar-fill" style={{ width: `${pct}%` }} />
                </div>
                <small>{c}</small>
              </div>
            );
          })}
        </div>
      </div>

      {isMe ? (
        <div
          className="ofr wm-soft-callout"
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            marginBottom: '12px'
          }}
        >
          <span>
            <b>{t('rev_me_b')}</b> {t('rev_me_s')}
          </span>
          <button className="btn sm white" type="button" data-a="shareProv" data-uid={providerUid}>
            {t('rev_copy_link')}
          </button>
        </div>
      ) : canWriteVerifiedReview ? (
        <div className="rev-write">
          {activeDealTitle ? (
            <span className="rev-deal-pill">
              <SealIcon size={15} />
              <span>{t('rev_verified_pill')}: «{activeDealTitle}»</span>
            </span>
          ) : (
            <span className="rev-deal-pill">
              <SealIcon size={15} />
              <span>{t('rev_verified_pill')}</span>
            </span>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
            <b>{myRev ? t('rev_edit_title') : t('rev_write_title')}</b>
            <small>{t('rev_voice_tip')}</small>
          </div>
          <div className="star-pick" id="rev-stars-box">
            {[1, 2, 3, 4, 5].map(n => (
              <button
                key={n}
                type="button"
                className={`star-btn${n <= stars ? ' on' : ''}`}
                aria-label={`${n} ★`}
                onClick={() => pickStar(n)}
              >
                <StarIcon size={22} filled={true} />
              </button>
            ))}
            <span className="tag st" style={{ marginInlineStart: '4px' }}>
              {starLabels[stars] || ''}
            </span>
          </div>
          <div className="field">
            <textarea
              key={`${providerUid}_${myRev ? myRev.id : 'new'}`}
              id="rev-txt"
              defaultValue={myRev ? myRev.comment : ''}
              placeholder={t('rev_ph')}
            />
          </div>
          <div className="meta">
            <button className="btn coral" type="button" data-a="postRev">
              {myRev ? t('rev_upd_btn') : t('rev_post_btn')}
            </button>
            {myRev ? (
              <button className="btn sm danger" type="button" data-a="delMyRev" data-i={myRev.id}>
                {t('rev_del_btn')}
              </button>
            ) : null}
          </div>
        </div>
      ) : agreedDeal ? (
        <div className="rev-gate agreed" id="rev-verified-gate">
          <div className="rev-gate-head">
            <SealIcon size={18} />
            <span>{providerName}: «{agreedDeal.title}»</span>
          </div>
          <p>{t('rev_me_s')}</p>
          <div className="meta">
            <button className="btn sm mint" type="button" data-a="done" data-i={agreedDeal.id}>
              {t('mark_done_btn')}
            </button>
          </div>
        </div>
      ) : (
        <div className="rev-gate" id="rev-verified-gate">
          <div className="rev-gate-head">
            <SealIcon size={18} />
            <span>{t('rev_sec_h')}</span>
          </div>
          <p>{t('rev_me_s')}</p>
        </div>
      )}

      {reviews.length > 0 ? (
        <div className="list single">
          {reviews.map(rv => {
            const showTr = Boolean(rv.comment && shouldShowTranslateBtn(rv.comment));
            const st = trMap[rv.id];
            const isTranslated = Boolean(st?.on && st?.text);
            const fadeCls = st?.fade === 'out' ? ' is-fading-out' : st?.fade === 'in' ? ' is-fading-in' : '';
            const tip = isTranslated ? t('tr_orig_tip') : t('tr_btn_tip');
            return (
            <article className="rev-card" key={rv.id}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <div
                  className={`who${rv.customerId ? ' who-link' : ''}`}
                  data-a={rv.customerId ? 'prof' : undefined}
                  data-uid={rv.customerId || undefined}
                  data-n={rv.customerId ? rv.by : undefined}
                  data-ph={rv.customerId ? rv.photo || '' : undefined}
                  data-pr={rv.customerId ? rv.preset || '' : undefined}
                >
                  <SafeAvatar size={38} name={rv.by} photo={rv.photo} preset={rv.preset} />
                  <div>
                    <b>{rv.by}</b>
                    <small>{rv.ts ? tAgo(rv.ts) : rv.ago}</small>
                  </div>
                </div>
                <div className="meta">
                  <span className="tag st">
                    {'★'.repeat(rv.stars)}
                    {'☆'.repeat(5 - rv.stars)} ({rv.stars}/5)
                  </span>
                  {rv.verifiedDeal ? <span className="tag mint">{t('rev_verified_pill')}</span> : null}
                </div>
              </div>
              {rv.comment ? (
                <div className="tr-wrap">
                  <p className={`tr-target${fadeCls}`}>{isTranslated ? st!.text : rv.comment}</p>
                  {showTr ? (
                    <div className="tr-foot">
                      <button
                        type="button"
                        className={`tr-btn${isTranslated ? ' on' : ''}${st?.busy ? ' is-busy' : ''}`}
                        onClick={() => toggleReviewTranslate(rv)}
                        title={tip}
                        aria-label={tip}
                      >
                        <svg className="ic" width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M3.6 6h8.2M7.7 4v2M10.2 6c-.8 4.2-3 7.1-6.4 9M5.5 9c1.3 2.2 3.2 4 5 5M12.6 19.8l3.5-9.4 3.5 9.4M13.8 17h4.6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>{tip}</span>
                      </button>
                      {st?.err ? <small className="tr-err">{t('tr_fail')}</small> : null}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
            );
          })}
        </div>
      ) : (
        <div className="empty2" style={{ padding: '22px 12px' }}>
          <BearSvg size={64} kind="mint" />
          <h4>{t('rev_empty_h', { name: providerName })}</h4>
        </div>
      )}
    </div>
  );
}

let _activeRoot: Root | null = null;
let _activeHost: Element | null = null;

export function mountVerifiedReviewSection(host: HTMLElement | null, props: VerifiedReviewProps): void {
  if (!host) {
    unmountVerifiedReviewSection();
    return;
  }
  if (_activeHost !== host || !_activeRoot) {
    unmountVerifiedReviewSection();
    _activeHost = host;
    _activeRoot = createRoot(host);
  }
  _activeRoot.render(<VerifiedReviewSection {...props} />);
}

export function unmountVerifiedReviewSection(): void {
  if (_activeRoot) {
    try {
      _activeRoot.unmount();
    } catch {
      // تجاهل لو العنصر اتمسح بالفعل
    }
    _activeRoot = null;
    _activeHost = null;
  }
}
