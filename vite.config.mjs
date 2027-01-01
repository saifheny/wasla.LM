import { defineConfig } from 'vite';
import { readFile } from 'node:fs/promises';

// Local preview only. The hosted application uses the Firebase function.
const usage = new Map();
const resetAt = () => {
  const d = new Date();
  d.setUTCHours(24, 0, 0, 0);
  return d.getTime();
};
const provider = { id: 'pollinations-classic', label: 'Pollinations Classic · Sana' };

export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
    hmr: false,
    headers: { 'Cross-Origin-Opener-Policy': 'same-origin-allow-popups' }
  },
  plugins: [{
    name: 'wasla-local-preview',
    transformIndexHtml() {
      return [{ tag: 'meta', attrs: { name: 'wasla-local-preview', content: '1' }, injectTo: 'head' }];
    },
    configureServer(server) {
      // The application build already contains its final assets.
      const builtAssets = new Map([
        ['/assets/wasla.app.js', 'text/javascript; charset=utf-8'],
        ['/assets/wasla.moderation.js', 'text/javascript; charset=utf-8'],
        ['/assets/wasla.css', 'text/css; charset=utf-8']
      ]);
      server.middlewares.use(async (req, res, next) => {
        const path = new URL(req.url || '/', 'http://localhost').pathname;
        const type = builtAssets.get(path);
        if (!type) return next();
        try {
          const body = await readFile(new URL('.' + path, import.meta.url));
          res.setHeader('Content-Type', type);
          res.end(body);
        } catch {
          next();
        }
      });
      server.middlewares.use('/__lm_ai', async (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        const reply = (code, body) => { res.statusCode = code; res.end(JSON.stringify(body)); };
        if (req.method !== 'POST') return reply(405, { error: { status: 'INVALID_ARGUMENT' } });
        try {
          let body = '';
          for await (const chunk of req) {
            body += chunk;
            if (body.length > 10000) return reply(400, { error: { status: 'INVALID_ARGUMENT' } });
          }
          const { action, client, prompt, provider: chosen } = JSON.parse(body);
          if (typeof client !== 'string' || !/^[a-zA-Z0-9-]{8,80}$/.test(client)) {
            return reply(400, { error: { status: 'INVALID_ARGUMENT' } });
          }
          const key = client + '_' + new Date().toISOString().slice(0, 10);
          const used = usage.get(key) || 0;
          const status = () => ({ remaining: Math.max(0, 3 - (usage.get(key) || 0)), resetAt: resetAt(), providers: [provider] });
          if (action === 'status') return reply(200, { result: status() });
          if (action !== 'generate' || chosen !== provider.id || typeof prompt !== 'string' || !prompt.trim() || prompt.length > 1800) {
            return reply(400, { error: { status: 'INVALID_ARGUMENT' } });
          }
          if (used >= 3) return reply(429, { error: { status: 'RESOURCE_EXHAUSTED' } });
          usage.set(key, used + 1);
          try {
            const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt.trim()) + '?width=768&height=768';
            const response = await fetch(url, { signal: AbortSignal.timeout(110000) });
            const mime = (response.headers.get('content-type') || '').split(';')[0];
            if (!response.ok || !['image/jpeg', 'image/png', 'image/webp'].includes(mime)) throw new Error('unavailable');
            const image = Buffer.from(await response.arrayBuffer()).toString('base64');
            return reply(200, { result: { image, mime, ...status() } });
          } catch {
            usage.set(key, Math.max(0, (usage.get(key) || 1) - 1));
            return reply(503, { error: { status: 'UNAVAILABLE' } });
          }
        } catch {
          return reply(400, { error: { status: 'INVALID_ARGUMENT' } });
        }
      });
    }
  }]
});
