/**
 * محوّل ذكاء اصطناعي اختياري (معطّل افتراضياً: enabled = false)
 * جاهز للربط مستقبلاً بـ Gemini API عبر Backend Cloud Function أو متغير بيئة.
 * يعود تلقائياً وفورياً للمحرك الحتمي المحلي عند أي فشل أو عند تعطيله.
 */
import { parseQueryIntent, type SearchIntent } from './smartSearch';

export interface AiAdapterConfig {
  enabled: boolean;
  endpoint?: string;
}

export interface AiDraftAnalysis {
  source: 'deterministic' | 'ai';
  intent: SearchIntent;
  suggestedTitle: string;
}

const DEFAULT_CONFIG: AiAdapterConfig = {
  enabled: false,
  endpoint: '',
};

let _cfg: AiAdapterConfig = { ...DEFAULT_CONFIG };

export function configureAiAssistant(cfg: Partial<AiAdapterConfig>) {
  _cfg = { ...DEFAULT_CONFIG, ...cfg };
}

export async function analyzeOrderDescription(description: string): Promise<AiDraftAnalysis> {
  const deterministicIntent = parseQueryIntent(description);

  if (!_cfg.enabled || !_cfg.endpoint) {
    return {
      source: 'deterministic',
      intent: deterministicIntent,
      suggestedTitle: deterministicIntent.subName
        ? `طلب ${deterministicIntent.subName}${deterministicIntent.city ? ' - ' + deterministicIntent.city : ''}`
        : description.trim().slice(0, 56),
    };
  }

  try {
    const res = await fetch(_cfg.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: description }),
    });
    if (!res.ok) throw new Error('AI endpoint error');
    const data = await res.json();
    return {
      source: 'ai',
      intent: { ...deterministicIntent, ...(data.intent || {}) },
      suggestedTitle: typeof data.suggestedTitle === 'string' && data.suggestedTitle ? data.suggestedTitle : description.trim().slice(0, 56),
    };
  } catch {
    return {
      source: 'deterministic',
      intent: deterministicIntent,
      suggestedTitle: description.trim().slice(0, 56),
    };
  }
}
