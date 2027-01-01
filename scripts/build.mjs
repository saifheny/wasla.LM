import { build } from 'esbuild';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TITLE,
  SHARE_ROUTES,
  LOCALIZED_SHARE_ROUTES,
  headTags,
  noscriptBlock,
  robotsTxt,
  shareLandingHtml,
  localizedShareLandingHtml,
  sitemapXml
} from './seo.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'assets');

fs.mkdirSync(ASSETS_DIR, { recursive: true });

// 1) تجميع وضغط كود TypeScript + React 18 داخل نطاق معزول بالكامل (IIFE)
await build({
  entryPoints: [path.join(ROOT, 'src', 'main.tsx')],
  outfile: path.join(ASSETS_DIR, 'wasla.app.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2022'],
  minify: true,
  legalComments: 'none',
  charset: 'utf8',
  define: {
    'process.env.NODE_ENV': '"production"'
  }
});

await build({
  entryPoints: [path.join(ROOT, 'src', 'local-image-review.ts')],
  outfile: path.join(ASSETS_DIR, 'wasla.moderation.js'),
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  minify: true,
  legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' }
});

// 2) تجميع وضغط ملفات التصميم (Leaflet CSS + الأساس + Design Tokens + Silver Edge Gleam)
const tmpCssEntry = path.join(ROOT, 'styles', '.bundle-entry.css');
const combinedCss = [
  fs.existsSync(path.join(ROOT, 'node_modules', 'leaflet', 'dist', 'leaflet.css'))
    ? '@import "../node_modules/leaflet/dist/leaflet.css";'
    : '',
  '@import "./wasla.css";',
  fs.existsSync(path.join(ROOT, 'styles', 'design-tokens.css'))
    ? '@import "./design-tokens.css";'
    : '',
  '@import "./control-clarity.css";',
].filter(Boolean).join('\n') + '\n';
fs.writeFileSync(tmpCssEntry, combinedCss, 'utf8');
try {
  await build({
    entryPoints: [tmpCssEntry],
    outfile: path.join(ASSETS_DIR, 'wasla.css'),
    bundle: true,
    minify: true,
    legalComments: 'none',
    charset: 'utf8',
    loader: { '.png': 'dataurl' }
  });
} finally {
  if (fs.existsSync(tmpCssEntry)) fs.unlinkSync(tmpCssEntry);
}

// 3) حساب بصمات التحقق التشفيرية SHA-384 (Subresource Integrity)
const sha384 = filePath => {
  const buf = fs.readFileSync(filePath);
  return 'sha384-' + crypto.createHash('sha384').update(buf).digest('base64');
};

const cssSri = sha384(path.join(ASSETS_DIR, 'wasla.css'));
const jsSri = sha384(path.join(ASSETS_DIR, 'wasla.app.js'));
const reviewSri = sha384(path.join(ASSETS_DIR, 'wasla.moderation.js'));
const verTag = (cssSri.slice(7, 13) + jsSri.slice(7, 13) + reviewSri.slice(7, 13)).replace(/[^a-zA-Z0-9]/g, '');

// تحديث اسم كاش الـ Service Worker تلقائياً مع كل build جديد
const swPath = path.join(ROOT, 'sw.js');
if (fs.existsSync(swPath)) {
  const swTxt = fs.readFileSync(swPath, 'utf8');
  const nextSw = swTxt.replace(/const CACHE_NAME = '[^']+';/, `const CACHE_NAME = 'wasla-pwa-${verTag}';`);
  if (nextSw !== swTxt) fs.writeFileSync(swPath, nextSw, 'utf8');
}

// 4) التحقق الصارم من خلو قالب HTML من أي سكربتات مدمجة أو خصائص حدثية
const bodyShell = fs.readFileSync(path.join(ROOT, 'src', 'shell.template.html'), 'utf8').trim();
if (/<script\b/i.test(bodyShell) || /<style\b/i.test(bodyShell) || /\son[a-z]+\s*=/i.test(bodyShell)) {
  throw new Error('Security check failed: shell.template.html contains inline script/style/event attributes!');
}

const CSP = [
  "default-src 'self'",
  "script-src 'self' https://cdnjs.cloudflare.com https://apis.google.com https://www.gstatic.com https://*.firebaseapp.com https://accounts.google.com",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "style-src-elem 'self' https://fonts.googleapis.com",
  "style-src-attr 'unsafe-inline'",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: mediastream: data: https://firebasestorage.googleapis.com https://*.firebasestorage.app",
  "worker-src 'self'",
  "manifest-src 'self'",
  "connect-src 'self' https://*.googleapis.com https://api.mymemory.translated.net https://*.firebaseio.com wss://*.firebaseio.com https://*.firebasestorage.app https://*.gstatic.com https://cdnjs.cloudflare.com https://us-central1-story-97cf7.cloudfunctions.net https://*.tile.openstreetmap.org",
  "frame-src https://*.firebaseapp.com https://accounts.google.com https://apis.google.com https://maps.google.com https://www.google.com https://www.openstreetmap.org https://*.openstreetmap.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'"
].join('; ');

const html = `<!DOCTYPE html>
<html lang="ar-EG" dir="rtl" data-theme="pearl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${TITLE}</title>
${headTags()}
<meta name="theme-color" content="#F3F3EF">
<meta name="color-scheme" content="light">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="application-name" content="وصلة">
<meta name="apple-mobile-web-app-title" content="وصلة">
<link rel="icon" type="image/svg+xml" href="./assets/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="./assets/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="./assets/favicon-16.png">
<link rel="icon" type="image/png" sizes="192x192" href="./assets/icon-192.png">
<link rel="shortcut icon" href="./favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="./assets/apple-touch-icon.png">
<link rel="manifest" href="./manifest.json">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./assets/wasla.css?v=${verTag}" integrity="${cssSri}">
</head>
<body>
${bodyShell}
${noscriptBlock()}

<!-- Firebase SDKs (compat) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-app-compat.min.js" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-auth-compat.min.js" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-firestore-compat.min.js" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-storage-compat.min.js" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-functions-compat.min.js" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="./assets/wasla.app.js?v=${verTag}" integrity="${jsSri}"></script>
</body>
</html>
`;

// التأكد إن السكربت الوحيد اللي من غير src هو بيانات JSON-LD (مش كود بيتنفذ)
const inlineScripts = html.match(/<script(?![^>]*\bsrc=)[^>]*>/gi) || [];
if (inlineScripts.some(t => !/type="application\/ld\+json"/i.test(t))) {
  throw new Error('Security check failed: executable inline script found in index.html');
}

fs.writeFileSync(path.join(ROOT, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt(), 'utf8');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml(), 'utf8');

const SHARE_ROOT = path.join(ROOT, 's');
fs.rmSync(SHARE_ROOT, { recursive: true, force: true });
for (const route of SHARE_ROUTES) {
  const dir = path.join(SHARE_ROOT, route[0]);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), shareLandingHtml(route), 'utf8');
}
for (const locRoute of LOCALIZED_SHARE_ROUTES) {
  const dir = path.join(SHARE_ROOT, locRoute.lang, locRoute.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), localizedShareLandingHtml(locRoute), 'utf8');
}

console.log('Build succeeded!');
console.log('  CSS SRI:', cssSri);
console.log('  JS  SRI:', jsSri);
