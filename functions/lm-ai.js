const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { defineSecret, defineString } = require('firebase-functions/params');
const { getFirestore } = require('firebase-admin/firestore');
const { configuredProviders, generateImage } = require('./image-providers');

const cfToken = defineSecret('CLOUDFLARE_AI_TOKEN');
const pollinationsKey = defineSecret('POLLINATIONS_API_KEY');
const hfToken = defineSecret('HF_TOKEN');
const cfAccount = defineString('CLOUDFLARE_ACCOUNT_ID');
const secondTextReview = defineString('LM_AI_SECOND_TEXT_REVIEW', { default: 'false' });
const imageReviewEndpoint = defineString('LM_AI_IMAGE_REVIEW_ENDPOINT', { default: '' });
const DAILY_IMAGES = 3;
const dayKey = () => new Date().toISOString().slice(0, 10);
const nextReset = () => {
  const d = new Date();
  d.setUTCHours(24, 0, 0, 0);
  return d.getTime();
};

async function runModel(model, input) {
  const account = cfAccount.value();
  const token = cfToken.value();
  if (!account || !token) throw new HttpsError('failed-precondition', 'LM AI is not configured.');
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/ai/run/${model}`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(110000)
    }
  );
  const type = response.headers.get('content-type') || '';
  if (!response.ok) throw new HttpsError('unavailable', 'The image service is unavailable.');
  if (type.startsWith('image/')) return { image: Buffer.from(await response.arrayBuffer()).toString('base64') };
  const json = await response.json();
  if (json.success === false) throw new HttpsError('unavailable', 'The AI service is unavailable.');
  return json.result || json;
}

async function reviewImage(base64) {
  const endpoint = imageReviewEndpoint.value();
  let result;
  try {
    result = await runModel('@cf/meta/llama-3.2-11b-vision-instruct', {
      prompt: 'Classify this image for a general audience marketplace. If it contains explicit sexual activity or visible intimate nudity, answer REVIEW. If it is ordinary non-explicit content, answer ALLOW. Reply with exactly one word.',
      image: `data:image/${base64.startsWith('iVBOR') ? 'png' : base64.startsWith('UklGR') ? 'webp' : 'jpeg'};base64,${base64}`,
      temperature: 0, max_tokens: 16
    });
  } catch (error) {
    if (!endpoint) throw error;
  }
  if (result !== undefined && String(typeof result === 'string' ? result : result.response || '').trim().toUpperCase() !== 'ALLOW') return false;
  if (!endpoint) return true;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${hfToken.value()}`, 'Content-Type': 'application/octet-stream' },
    body: Buffer.from(base64, 'base64'), signal: AbortSignal.timeout(110000)
  });
  if (!response.ok) throw new HttpsError('unavailable', 'Image review is unavailable.');
  const scores = await response.json();
  const labels = Array.isArray(scores?.[0]) ? scores[0] : scores;
  if (!Array.isArray(labels)) throw new HttpsError('unavailable', 'Invalid image review response.');
  const nsfw = labels.find(item => String(item.label).toLowerCase() === 'nsfw');
  const normal = labels.find(item => String(item.label).toLowerCase() === 'normal');
  if (!nsfw || !normal || !Number.isFinite(nsfw.score) || !Number.isFinite(normal.score)) {
    throw new HttpsError('unavailable', 'Invalid image review labels.');
  }
  return nsfw.score < 0.3 && normal.score >= 0.7;
}

async function reviewText(text) {
  const useSecond = secondTextReview.value() === 'true';
  let result;
  try {
    result = await runModel('@cf/meta/llama-guard-3-8b', {
      messages: [{ role: 'user', content: text }], temperature: 0, max_tokens: 32
    });
  } catch (error) {
    if (!useSecond) throw error;
  }
  if (result !== undefined && String(result.response || '').trim().toLowerCase() !== 'safe') return false;
  if (!useSecond) return true;
  const response = await fetch('https://gen.pollinations.ai/v1/moderations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${pollinationsKey.value()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'qwen-safety', input: text }),
    signal: AbortSignal.timeout(110000)
  });
  if (!response.ok) throw new HttpsError('unavailable', 'Text review is unavailable.');
  const result2 = await response.json();
  if (typeof result2.results?.[0]?.flagged !== 'boolean') throw new HttpsError('unavailable', 'Invalid text review response.');
  return !result2.results[0].flagged;
}

exports.lmAi = onCall({ secrets: [cfToken, pollinationsKey, hfToken], timeoutSeconds: 300, memory: '512MiB' }, async (request) => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Sign in to use LM AI.');
  const data = request.data || {};
  const db = getFirestore();
  const ref = db.collection('lmAiDailyUsage').doc(`${request.auth.uid}_${dayKey()}`);
  const providerConfig = () => ({
    account: cfAccount.value(), cloudflareKey: cfToken.value(),
    pollinationsKey: pollinationsKey.value(), hfToken: hfToken.value(),
    runCloudflare: runModel
  });
  const status = async () => {
    const snap = await ref.get();
    const used = Number(snap.data()?.used || 0);
    return {
      remaining: Math.max(0, DAILY_IMAGES - used), resetAt: nextReset(),
      providers: configuredProviders(providerConfig())
    };
  };
  if (data.action === 'status') return status();
  if (data.action === 'moderate') {
    const text = typeof data.text === 'string' ? data.text.trim() : '';
    const images = Array.isArray(data.images) ? data.images : [];
    if (text.length > 4000 || images.length > 3) throw new HttpsError('invalid-argument', 'Invalid content.');
    if (text && !(await reviewText(text))) return { allowed: false };
    for (const image of images) {
      if (typeof image !== 'string' || image.length > 4000000 ||
          !/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(image)) {
        throw new HttpsError('invalid-argument', 'Unsupported image.');
      }
      if (!(await reviewImage(image.split(',')[1]))) return { allowed: false };
    }
    return { allowed: true };
  }
  if (data.action === 'transcribe') {
    const audio = typeof data.audio === 'string' ? data.audio : '';
    if (!audio || audio.length > 3000000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(audio)) {
      throw new HttpsError('invalid-argument', 'Invalid recording.');
    }
    const result = await runModel('@cf/openai/whisper-large-v3-turbo', {
      audio, task: 'transcribe', vad_filter: true
    });
    const text = String(result.text || '').trim().slice(0, 1800);
    if (!text) throw new HttpsError('failed-precondition', 'No speech was recognized.');
    return { text };
  }
  if (data.action !== 'generate') throw new HttpsError('invalid-argument', 'Unknown action.');
  const prompt = typeof data.prompt === 'string' ? data.prompt.trim() : '';
  if (!prompt || prompt.length > 1800) throw new HttpsError('invalid-argument', 'Enter a short image description.');
  const config = providerConfig();
  const provider = typeof data.provider === 'string' ? data.provider : 'cloudflare';
  if (!configuredProviders(config).some(p => p.id === provider)) {
    throw new HttpsError('failed-precondition', 'This image provider is not configured.');
  }
  if (!(await reviewText(prompt))) {
    throw new HttpsError('failed-precondition', 'This description cannot be used for image generation.');
  }
  const reservation = await db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    const used = Number(snap.data()?.used || 0);
    if (used >= DAILY_IMAGES) return false;
    tx.set(ref, { used: used + 1, resetAt: nextReset() }, { merge: true });
    return true;
  });
  if (!reservation) throw new HttpsError('resource-exhausted', 'Daily image limit reached.', await status());
  try {
    const result = await generateImage(provider, prompt, config);
    if (!(await reviewImage(result.image))) {
      throw new HttpsError('failed-precondition', 'The generated image could not be displayed.');
    }
    return { image: result.image, mime: result.mime, provider, ...(await status()) };
  } catch (error) {
    await db.runTransaction(async tx => {
      const snap = await tx.get(ref);
      tx.set(ref, { used: Math.max(0, Number(snap.data()?.used || 0) - 1) }, { merge: true });
    });
    if (error instanceof HttpsError) throw error;
    throw new HttpsError('unavailable', 'Image generation failed.');
  }
});
