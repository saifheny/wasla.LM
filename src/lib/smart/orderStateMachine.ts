/**
 * آلة حالات دورة حياة الطلب الصارمة (Order State Machine)
 * تضمن عدم حدوث انتقالات غير قانونية + توافق كامل مع قيم Firestore الحالية
 */

export type OrderState =
  | 'draft'
  | 'open'
  | 'bidding'
  | 'accepted'
  | 'on_the_way'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'disputed';

export const ALLOWED_TRANSITIONS: Record<OrderState, OrderState[]> = {
  draft: ['open', 'cancelled'],
  open: ['bidding', 'accepted', 'cancelled'],
  bidding: ['accepted', 'cancelled'],
  accepted: ['on_the_way', 'in_progress', 'completed', 'cancelled', 'disputed'],
  on_the_way: ['in_progress', 'completed', 'cancelled', 'disputed'],
  in_progress: ['completed', 'disputed'],
  completed: ['disputed'],
  cancelled: ['open'],
  disputed: ['in_progress', 'completed', 'cancelled'],
};

export function canTransition(from: OrderState, to: OrderState): boolean {
  return (ALLOWED_TRANSITIONS[from] || []).includes(to);
}

export function assertTransition(from: OrderState, to: OrderState): OrderState {
  if (!canTransition(from, to)) {
    throw new Error(`Invalid order transition: ${from} -> ${to}`);
  }
  return to;
}

/** تطبيع حالات Firestore الحالية (new/open/accepted/completed/cancelled) إلى OrderState */
export function fromFirestoreStatus(raw?: string, offerCount = 0, trackingPhase?: string): OrderState {
  if (trackingPhase === 'on_the_way' && raw === 'accepted') return 'on_the_way';
  if (trackingPhase === 'in_progress' && raw === 'accepted') return 'in_progress';
  if (raw === 'cancelled') return 'cancelled';
  if (raw === 'completed') return 'completed';
  if (raw === 'disputed') return 'disputed';
  if (raw === 'accepted') return 'accepted';
  if (raw === 'draft') return 'draft';
  if ((raw === 'new' || raw === 'open') && offerCount > 0) return 'bidding';
  return 'open';
}

/** إرجاع الحالة المتوافقة مع قواعد Firestore المنشورة حالياً */
export function toFirestoreStatus(state: OrderState): 'new' | 'open' | 'accepted' | 'completed' | 'cancelled' {
  switch (state) {
    case 'draft':
    case 'open':
      return 'new';
    case 'bidding':
      return 'open';
    case 'accepted':
    case 'on_the_way':
    case 'in_progress':
    case 'disputed':
      return 'accepted';
    case 'completed':
      return 'completed';
    case 'cancelled':
      return 'cancelled';
  }
}

export function getTrackingStepIndex(state: OrderState): number {
  switch (state) {
    case 'accepted': return 0;
    case 'on_the_way': return 1;
    case 'in_progress': return 2;
    case 'completed': return 3;
    default: return 0;
  }
}

export const ORDER_TRACKING_STEPS = [
  { key: 'accepted', labelAr: 'تم الاتفاق' },
  { key: 'on_the_way', labelAr: 'في الطريق' },
  { key: 'in_progress', labelAr: 'قيد التنفيذ' },
  { key: 'completed', labelAr: 'إتمام والدفع' },
] as const;
