/**
 * طبقة خدمات المنصة (Marketplace Service Layer)
 * عرض مراحل الطلب وروابط التتبع ورموز الطلبات.
 */
import { esc } from '../security/shield';
import { ORDER_TRACKING_STEPS, type OrderState, getTrackingStepIndex } from '../lib/smart/orderStateMachine';

export function renderOrderStepper(state: OrderState): string {
  const activeIdx = getTrackingStepIndex(state);
  return `<div class="wm-stepper" role="list" aria-label="مراحل الطلب">
    ${ORDER_TRACKING_STEPS.map((st, idx) => {
      const done = idx < activeIdx || state === 'completed';
      const active = idx === activeIdx && state !== 'completed';
      return `<div class="wm-step${done ? ' is-done' : ''}${active ? ' is-active' : ''}" role="listitem">
        <span class="wm-step-dot wm-nums">${done ? '✓' : idx + 1}</span>
        <span class="wm-step-lbl">${esc(st.labelAr)}</span>
      </div>`;
    }).join('')}
  </div>`;
}

/** توليد رابط مشاركة قراءة فقط لصفحة متابعة الطلب */
export function buildShareTrackingUrl(requestId: string): string {
  const u = new URL(window.location.href);
  u.search = '';
  u.hash = '';
  u.searchParams.set('track', requestId);
  return u.toString();
}

/** توليد معرّف طلب مقروء مثل #WS-48201 */
export function formatOrderCode(requestId: string): string {
  let h = 0;
  const s = String(requestId || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  const num = 10000 + (h % 89999);
  return `#WS-${num}`;
}
