const IMAGE_PROVIDERS = [
  { id: 'cloudflare', label: 'Cloudflare · FLUX.1 schnell' },
  { id: 'pollinations', label: 'Pollinations · Qwen Image' },
  { id: 'huggingface', label: 'Hugging Face · FLUX.1 schnell' }
];

function configuredProviders(config) {
  return IMAGE_PROVIDERS.filter(p =>
    p.id === 'cloudflare' ? !!(config.account && config.cloudflareKey) :
    p.id === 'pollinations' ? !!config.pollinationsKey : !!config.hfToken
  );
}

function imageMime(base64) {
  if (base64.startsWith('iVBOR')) return 'image/png';
  if (base64.startsWith('UklGR')) return 'image/webp';
  return 'image/jpeg';
}

async function generateImage(provider, prompt, config) {
  if (!configuredProviders(config).some(p => p.id === provider)) throw new Error('Provider unavailable');
  let image;
  if (provider === 'cloudflare') {
    const result = await config.runCloudflare('@cf/black-forest-labs/flux-1-schnell', { prompt, steps: 4 });
    image = result.image;
  } else if (provider === 'pollinations') {
    const response = await (config.fetchFn || fetch)('https://gen.pollinations.ai/v1/images/generations', {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.pollinationsKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'qwen/qwen-image', prompt, n: 1, response_format: 'b64_json' }),
      signal: AbortSignal.timeout(110000)
    });
    if (!response.ok) throw new Error('Provider unavailable');
    const result = await response.json();
    image = result.data?.[0]?.b64_json;
  } else {
    let client;
    if (config.createHfClient) client = config.createHfClient(config.hfToken);
    else {
      const { InferenceClient } = await import('@huggingface/inference');
      client = new InferenceClient(config.hfToken);
    }
    const blob = await client.textToImage({
      provider: 'auto', model: 'black-forest-labs/FLUX.1-schnell', inputs: prompt
    }, { signal: AbortSignal.timeout(110000) });
    image = Buffer.from(await blob.arrayBuffer()).toString('base64');
  }
  if (typeof image !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(image)) throw new Error('Invalid image response');
  return { image, mime: imageMime(image) };
}

module.exports = { configuredProviders, generateImage, imageMime };
