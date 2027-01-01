import { reviewLocalContent } from '../lib/contentReview';

type Options = { getUser: () => any; getLanguage: () => string };
type Entry = { kind: 'text' | 'voice' | 'image' | 'notice'; text?: string; url?: string };

const ENDPOINT = 'https://us-central1-story-97cf7.cloudfunctions.net/lmAi';
const localPreview = () => !!document.querySelector('meta[name="wasla-local-preview"]');
let previewId = '';
function localClientId() {
  if (previewId) return previewId;
  try {
    previewId = localStorage.getItem('wasla_lm_preview_id') || crypto.randomUUID();
    localStorage.setItem('wasla_lm_preview_id', previewId);
  } catch { previewId = crypto.randomUUID(); }
  return previewId;
}
let options: Options;
let dialog: HTMLDialogElement | null = null;
let owner = '';
let entries: Entry[] = [];
let remaining: number | null = null;
let resetAt = 0;
let statusFailed = false;
let providers: Array<{ id: string; label: string }> = [];
let selectedProvider = '';
let busy = false;
let recorder: MediaRecorder | null = null;
let stream: MediaStream | null = null;
let recordTimer = 0;
let clockTimer = 0;
let recordingCancelled = false;

async function requestWithTimeout(url: string, init: RequestInit, timeoutMs: number) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...init, signal: controller.signal });
    const body = await response.json();
    return { ok: response.ok, body };
  } finally {
    window.clearTimeout(timer);
  }
}

const words = () => options.getLanguage() === 'ar' ? {
  intro: 'اكتب وصف الصورة أو سجّل صوتك. تقدر تعمل ٣ صور كل يوم.',
  placeholder: 'صف الصورة اللي عايزها…', send: 'إرسال', voice: 'تسجيل صوت',
  stop: 'إنهاء وإرسال التسجيل', close: 'إغلاق', wait: 'انتظر لحد ما يتجدد الحد اليومي',
  loading: 'جارٍ تجهيز الصورة…', checking: 'جارٍ تحميل الحد اليومي…',
  left: 'صور متبقية', login: 'سجّل الدخول لاستخدام LM AI.',
  failed: 'تعذر إكمال الطلب. جرّب تاني.', rejected: 'الوصف غير مناسب لتوليد الصور.',
  micError: 'تعذر تشغيل الميكروفون.', speech: 'تعذر فهم التسجيل. جرّب تسجيلًا أوضح.',
  download: 'تنزيل الصورة', image: 'صورة مولدة', recording: 'جارٍ التسجيل…',
  reset: 'التجديد بعد', hours: 'ساعة', minutes: 'دقيقة',
  provider: 'أداة توليد الصور', noProvider: 'لا توجد أداة توليد مفعّلة حاليًا.',
  cost: 'قد تختلف تكلفة التوليد حسب الأداة والحساب.', retry: 'إعادة المحاولة',
  offline: 'خدمة توليد الصور غير متصلة حاليًا. احتفظنا بوصفك، جرّب إعادة الاتصال.',
  previewNote: 'في المعاينة المحلية، يُرسل الوصف إلى Pollinations لتوليد الصورة.'
} : {
  intro: 'Describe an image or record your voice. You can create 3 images per day.',
  placeholder: 'Describe your image…', send: 'Send', voice: 'Record voice',
  stop: 'Finish and send recording', close: 'Close', wait: 'Daily limit reached. Please wait',
  loading: 'Creating your image…', checking: 'Loading daily limit…',
  left: 'images remaining', login: 'Sign in to use LM AI.',
  failed: 'The request could not be completed. Please try again.', rejected: 'This description cannot be used.',
  micError: 'The microphone could not be started.', speech: 'Speech could not be recognized. Please try again.',
  download: 'Download image', image: 'Generated image', recording: 'Recording…',
  reset: 'Resets in', hours: 'h', minutes: 'min',
  provider: 'Image generator', noProvider: 'No image generator is configured.',
  cost: 'Generation costs may vary by tool and account.', retry: 'Retry',
  offline: 'Image generation is currently unavailable. Your draft is saved. Please reconnect.',
  previewNote: 'Local preview sends the description to Pollinations to generate the image.'
};

const icon = (name: 'mic' | 'send' | 'close' | 'spark') => {
  const paths = {
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4m-4 0h8"/>',
    send: '<path d="M12 20V4m-6 6 6-6 6 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    spark: '<path d="M12 2c.8 5.3 4.7 9.2 10 10-5.3.8-9.2 4.7-10 10-.8-5.3-4.7-9.2-10-10C7.3 11.2 11.2 7.3 12 2Z"/>'
  };
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
};

async function call(action: string, data: Record<string, unknown> = {}) {
  if (localPreview()) {
    const { ok, body } = await requestWithTimeout('/__lm_ai', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, client: localClientId(), ...data })
    }, action === 'status' ? 15000 : 120000);
    if (!ok || body.error) throw new Error(body.error?.status || 'unavailable');
    return body.result;
  }
  const user = options.getUser();
  if (!user) throw new Error('login');
  const token = await user.getIdToken();
  const { ok, body } = await requestWithTimeout(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ data: { action, ...data } })
  }, action === 'status' ? 15000 : 120000);
  if (!ok || body.error) {
    const err = new Error(body.error?.status || 'unavailable');
    throw err;
  }
  return body.result || body.data;
}

export async function reviewMarketplaceContent(text: string, images: string[] = []): Promise<'allowed' | 'rejected' | 'unavailable'> {
  return reviewLocalContent(text, images);
}

function updateLimit() {
  if (!dialog) return;
  const w = words();
  const limit = dialog.querySelector<HTMLElement>('.lm-limit')!;
  const form = dialog.querySelector<HTMLFormElement>('.lm-form')!;
  const blocked = remaining === 0;
  form.hidden = blocked;
  const providerField = dialog.querySelector<HTMLElement>('.lm-provider')!;
  providerField.hidden = blocked || providers.length < 2;
  if (!statusFailed) limit.textContent = remaining === null ? w.checking : !providers.length ? w.noProvider : `${remaining} / 3 · ${w.left}`;
  const wait = dialog.querySelector<HTMLElement>('.lm-wait')!;
  wait.hidden = !blocked;
  if (blocked) {
    const mins = Math.max(1, Math.ceil((resetAt - Date.now()) / 60000));
    wait.textContent = `${w.wait} · ${w.reset} ${Math.floor(mins / 60)} ${w.hours} ${mins % 60} ${w.minutes}`;
    if (resetAt && Date.now() >= resetAt && !busy) void refreshStatus();
  }
  dialog.querySelectorAll<HTMLButtonElement>('.lm-form button').forEach(b => { b.disabled = busy; });
  dialog.querySelector<HTMLSelectElement>('.lm-provider-select')!.disabled = busy;
}

function renderEntries() {
  if (!dialog) return;
  const list = dialog.querySelector<HTMLElement>('.lm-history')!;
  list.replaceChildren();
  for (const item of entries) {
    const row = document.createElement('div');
    row.className = 'lm-entry ' + (item.kind === 'voice' ? 'lm-voice-message' : 'lm-' + item.kind);
    if (item.kind === 'voice') {
      const audio = document.createElement('audio');
      audio.controls = true;
      audio.src = item.url || '';
      row.append(audio);
    } else if (item.kind === 'image') {
      const image = document.createElement('img');
      image.src = item.url || '';
      image.alt = words().image;
      const link = document.createElement('a');
      link.href = item.url || '';
      link.download = 'lm-ai-image.' + (item.url?.startsWith('data:image/png') ? 'png' : item.url?.startsWith('data:image/webp') ? 'webp' : 'jpg');
      link.textContent = words().download;
      row.append(image, link);
    } else row.textContent = item.text || '';
    list.append(row);
  }
  list.scrollTop = list.scrollHeight;
}

function note(text: string) {
  entries.push({ kind: 'notice', text });
  renderEntries();
}

async function refreshStatus() {
  try {
    const s = await call('status');
    if (!s || !Number.isFinite(s.remaining) || !Number.isFinite(s.resetAt)) throw new Error('unavailable');
    statusFailed = false;
    remaining = s.remaining;
    resetAt = s.resetAt;
    providers = Array.isArray(s.providers) ? s.providers : [];
    if (!providers.some(p => p.id === selectedProvider)) selectedProvider = providers[0]?.id || '';
    const select = dialog?.querySelector<HTMLSelectElement>('.lm-provider-select');
    if (select) {
      select.replaceChildren(...providers.map(p => new Option(p.label, p.id)));
      select.value = selectedProvider;
    }
    if (dialog) dialog.querySelector<HTMLElement>('.lm-retry')!.hidden = providers.length > 0;
    updateLimit();
    return providers.length > 0;
  } catch (error) {
    statusFailed = true;
    remaining = null;
    if (dialog) {
      const login = (error as Error).message === 'login';
      dialog.querySelector<HTMLElement>('.lm-limit')!.textContent = login ? words().login : words().offline;
      dialog.querySelector<HTMLElement>('.lm-form')!.hidden = false;
      dialog.querySelector<HTMLElement>('.lm-provider')!.hidden = true;
      dialog.querySelector<HTMLElement>('.lm-retry')!.hidden = login;
    }
    return false;
  }
}

async function generate(prompt: string, provider: string) {
  const result = await call('generate', { prompt, provider });
  remaining = result.remaining;
  resetAt = result.resetAt;
  if (typeof result.image !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(result.image)) throw new Error('image');
  const mime = ['image/jpeg', 'image/png', 'image/webp'].includes(result.mime) ? result.mime : 'image/jpeg';
  const url = 'data:' + mime + ';base64,' + result.image;
  if (localPreview() && await reviewLocalContent('', [url]) !== 'allowed') throw new Error('FAILED_PRECONDITION');
  entries.push({ kind: 'image', url });
}

async function submit(text: string, audio?: Blob, localTranscript?: string) {
  if (busy || remaining === null || remaining <= 0 || !selectedProvider) return;
  busy = true;
  const provider = selectedProvider;
  if (audio) entries.push({ kind: 'voice', url: URL.createObjectURL(audio) });
  else entries.push({ kind: 'text', text });
  renderEntries();
  updateLimit();
  if (dialog) dialog.querySelector<HTMLElement>('.lm-progress')!.textContent = words().loading;
  try {
    if (audio) {
      if (localPreview()) text = String(localTranscript || '').trim();
      else {
        const encoded = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
          reader.onerror = reject;
          reader.readAsDataURL(audio);
        });
        const transcript = await call('transcribe', { audio: encoded });
        text = String(transcript.text || '').trim();
      }
      if (!text) throw new Error('speech');
    }
    if (localPreview() && await reviewLocalContent(text) !== 'allowed') throw new Error('FAILED_PRECONDITION');
    await generate(text, provider);
  } catch (e) {
    const code = (e as Error).message;
    const input = dialog?.querySelector<HTMLTextAreaElement>('.lm-form textarea');
    if (!audio && input && !input.value) input.value = text;
    note(code === 'FAILED_PRECONDITION' ? (audio ? words().speech : words().rejected)
      : code === 'RESOURCE_EXHAUSTED' ? words().wait : words().failed);
    await refreshStatus();
  } finally {
    busy = false;
    if (dialog) dialog.querySelector<HTMLElement>('.lm-progress')!.textContent = '';
    renderEntries();
    updateLimit();
  }
}

function stopRecording(cancel = false) {
  recordingCancelled = cancel;
  window.clearTimeout(recordTimer);
  if (recorder && recorder.state !== 'inactive') recorder.stop();
  stream?.getTracks().forEach(track => track.stop());
  stream = null;
}

async function toggleRecording() {
  if (recorder && recorder.state === 'recording') { stopRecording(); return; }
  if (busy) return;
  if (remaining === null && !await refreshStatus()) return;
  if (remaining === null || remaining <= 0) return;
  const Speech = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (localPreview() && !Speech) { note(words().speech); return; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks: Blob[] = [];
    const rec = new MediaRecorder(stream);
    let speech: any = null;
    let transcript = '';
    let speechDone: Promise<void> = Promise.resolve();
    if (localPreview()) {
      speech = new Speech();
      speech.lang = options.getLanguage() === 'ar' ? 'ar-EG' : 'en-US';
      speech.continuous = true;
      speech.interimResults = false;
      speech.onresult = (event: any) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) transcript += event.results[i][0].transcript + ' ';
        }
      };
      speechDone = new Promise(resolve => {
        speech.onend = () => resolve();
        speech.onerror = () => resolve();
      });
      speech.start();
    }
    recorder = rec;
    recordingCancelled = false;
    const voice = dialog?.querySelector<HTMLButtonElement>('.lm-voice');
    if (!voice) { stopRecording(true); return; }
    voice.innerHTML = icon('close');
    voice.setAttribute('aria-label', words().stop);
    voice.classList.add('is-recording');
    dialog!.querySelector<HTMLElement>('.lm-progress')!.textContent = words().recording;
    rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      if (speech) {
        try { speech.stop(); } catch {}
        await Promise.race([speechDone, new Promise(resolve => window.setTimeout(resolve, 1500))]);
      }
      const cancelled = recordingCancelled;
      recorder = null;
      stream?.getTracks().forEach(track => track.stop());
      stream = null;
      const b = dialog?.querySelector<HTMLButtonElement>('.lm-voice');
      if (b) {
        b.innerHTML = icon('mic');
        b.setAttribute('aria-label', words().voice);
        b.classList.remove('is-recording');
      }
      if (dialog) dialog.querySelector<HTMLElement>('.lm-progress')!.textContent = '';
      if (!cancelled && chunks.length) {
        if (localPreview() && !transcript.trim()) { note(words().speech); return; }
        void submit('', new Blob(chunks, { type: rec.mimeType || 'audio/webm' }), transcript);
      }
    };
    rec.start();
    recordTimer = window.setTimeout(() => stopRecording(), 20000);
  } catch {
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
    note(words().micError);
  }
}

function closeChat() {
  stopRecording(true);
  window.clearInterval(clockTimer);
  if (dialog) { dialog.close(); dialog.remove(); dialog = null; }
}

function openChat() {
  if (dialog) return;
  const user = options.getUser();
  const uid = localPreview() ? localClientId() : user?.uid || '';
  if (uid !== owner) {
    entries.filter(e => e.kind === 'voice' && e.url).forEach(e => URL.revokeObjectURL(e.url!));
    entries = []; remaining = null; resetAt = 0; providers = []; selectedProvider = ''; statusFailed = false; owner = uid;
  }
  const w = words();
  const d = document.createElement('dialog');
  dialog = d;
  d.className = 'lm-dialog';
  d.dir = options.getLanguage() === 'ar' ? 'rtl' : 'ltr';
  d.setAttribute('aria-label', 'LM AI');
  d.innerHTML = `<header class="lm-head"><span class="lm-mark">${icon('spark')}</span><strong>LM AI</strong>
    <button type="button" class="lm-close" aria-label="${w.close}">${icon('close')}</button></header>
    <p class="lm-intro"></p><div class="lm-limit" aria-live="polite"></div>
    <div class="lm-history" role="log" aria-live="polite"></div>
    <div class="lm-progress" aria-live="polite"></div><div class="lm-wait" hidden></div>
    <button type="button" class="lm-retry" hidden>${w.retry} ↻</button>
    <label class="lm-provider" hidden><span>${w.provider}</span><select class="lm-provider-select"></select><small>${localPreview() ? w.previewNote : w.cost}</small></label>
    ${localPreview() ? `<small class="lm-note">${w.previewNote}</small>` : ''}
    <form class="lm-form"><textarea rows="1" maxlength="1800" aria-label="${w.placeholder}" placeholder="${w.placeholder}"></textarea>
    <button type="button" class="lm-voice" aria-label="${w.voice}">${icon('mic')}</button>
    <button type="submit" class="lm-send" aria-label="${w.send}">${icon('send')}</button></form>`;
  d.querySelector('.lm-intro')!.textContent = w.intro;
  document.body.append(d);
  d.querySelector('.lm-close')!.addEventListener('click', closeChat);
  d.addEventListener('cancel', e => { e.preventDefault(); closeChat(); });
  d.querySelector('.lm-voice')!.addEventListener('click', () => void toggleRecording());
  d.querySelector('.lm-retry')!.addEventListener('click', () => {
    d.querySelector<HTMLElement>('.lm-retry')!.hidden = true;
    void refreshStatus();
  });
  d.querySelector('.lm-provider-select')!.addEventListener('change', e => {
    selectedProvider = (e.target as HTMLSelectElement).value;
  });
  let preparing = false;
  d.querySelector('form')!.addEventListener('submit', async e => {
    e.preventDefault();
    const input = d.querySelector('textarea')!;
    const text = input.value.trim();
    if (!text || busy || recorder || preparing) return;
    if (remaining === null || !selectedProvider) {
      preparing = true;
      const ready = await refreshStatus();
      preparing = false;
      if (!ready || remaining === null || remaining <= 0 || dialog !== d) return;
    }
    if (remaining === null || remaining <= 0) return;
    input.value = '';
    void submit(text);
  });
  d.showModal();
  renderEntries();
  if (!user && !localPreview()) {
    d.querySelector('.lm-limit')!.textContent = w.login;
    return;
  }
  updateLimit();
  void refreshStatus();
  clockTimer = window.setInterval(updateLimit, 30000);
}

export function initLmAiChat(config: Options) {
  options = config;
  document.addEventListener('click', e => {
    if ((e.target as Element | null)?.closest('[data-lm-open]')) openChat();
  });
}
