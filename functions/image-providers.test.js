const test = require('node:test');
const assert = require('node:assert/strict');
const { configuredProviders, generateImage, imageMime } = require('./image-providers');

const config = { account: 'account', cloudflareKey: 'cf', pollinationsKey: 'polli', hfToken: 'hf' };

test('lists only configured providers', () => {
  assert.deepEqual(configuredProviders({ hfToken: 'hf' }).map(p => p.id), ['huggingface']);
  assert.equal(configuredProviders(config).length, 3);
});
test('Cloudflare returns an image', async () => {
  const result = await generateImage('cloudflare', 'moving truck', {
    ...config, runCloudflare: async (model, input) => {
      assert.match(model, /flux-1-schnell/);
      assert.equal(input.prompt, 'moving truck');
      return { image: 'aGVsbG8=' };
    }
  });
  assert.equal(result.image, 'aGVsbG8=');
});
test('Pollinations reads base64 output', async () => {
  const result = await generateImage('pollinations', 'plumber', {
    ...config, fetchFn: async (url, request) => {
      assert.match(url, /images\/generations/);
      assert.equal(JSON.parse(request.body).model, 'qwen/qwen-image');
      return { ok: true, json: async () => ({ data: [{ b64_json: 'iVBORw0KGgo=' }] }) };
    }
  });
  assert.equal(result.mime, 'image/png');
});
test('Hugging Face reads a blob', async () => {
  const result = await generateImage('huggingface', 'repair tools', {
    ...config, createHfClient: () => ({
      textToImage: async args => {
        assert.equal(args.model, 'black-forest-labs/FLUX.1-schnell');
        return new Blob([Buffer.from('iVBORw0KGgo=', 'base64')]);
      }
    })
  });
  assert.equal(result.mime, 'image/png');
});
test('rejects an unconfigured provider and invalid results', async () => {
  await assert.rejects(generateImage('pollinations', 'x', {}));
  await assert.rejects(generateImage('cloudflare', 'x', { ...config, runCloudflare: async () => ({}) }));
  assert.equal(imageMime('UklGRabc'), 'image/webp');
});
