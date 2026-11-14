/**
 * Wasla Neo-Brutalist Multilingual Share Artwork Generator
 * Renders 26 themes × 8 languages (208 PNGs, 1200×630) via headless Microsoft Edge CDP,
 * verifies zero text/widget overlap on every frame, optimizes file weight losslessly,
 * updates root fallback shares & og-image.png, and writes assets/shares/manifest.json.
 */
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SHARE_ITEMS,
  SUPPORTED_SHARE_LANGS,
  DIR_BY_LANG,
  REGION_LABEL_BY_LANG,
  UI_CHROME_BY_LANG,
  buildManifestPayload
} from './share-catalog.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SHARES_ROOT = path.join(ROOT, 'assets', 'shares');
const EDGE_CANDIDATES = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'
];

function findBrowser() {
  for (const p of EDGE_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Headless Chromium/Edge executable not found.');
}

const ICONS = {
  wasla: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7-4.5-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10.5c0 5.5-7 10-7 10z"/><circle cx="12" cy="10.5" r="2.2" fill="currentColor" stroke="none"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1.2" fill="currentColor"/><circle cx="4" cy="12" r="1.2" fill="currentColor"/><circle cx="4" cy="18" r="1.2" fill="currentColor"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  snowflake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><path d="m20 16-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/></svg>`,
  hammer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>`,
  palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".9" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".9" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".9" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".9" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3m15 0h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><circle cx="7" cy="7" r="1.4" fill="currentColor"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  package: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  radar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="m12 12 5.5-5.5"/></svg>`,
  scales: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`,
  calculator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1.3" fill="currentColor"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  handshake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.42 1.09H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  spark4: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z"/></svg>`,
  star5fill: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="#141414" stroke-width="2" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
};

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildMiniWidgetHtml(item, locCopy) {
  const w = item.widget || 'hero';
  if (w === 'radar') {
    return `
      <div class="w-radar">
        <div class="wr-rings">
          <span class="wr-r1"></span><span class="wr-r2"></span>
          <span class="wr-pin wr-p1"></span><span class="wr-pin wr-p2"></span>
        </div>
        <div class="wr-chips">
          <span class="wr-km" dir="ltr">1.2 km</span>
          <span class="wr-km alt" dir="ltr">2.8 km</span>
        </div>
      </div>`;
  }
  if (w === 'quotes') {
    return `
      <div class="w-bars">
        <div class="wb-row"><span>#1</span><div class="wb-tr"><div class="wb-fl" style="width:86%;background:#48D1BD"></div></div><b>✓</b></div>
        <div class="wb-row"><span>#2</span><div class="wb-tr"><div class="wb-fl" style="width:62%;background:#A78BFA"></div></div><b>•</b></div>
        <div class="wb-row"><span>#3</span><div class="wb-tr"><div class="wb-fl" style="width:74%;background:#FFE169"></div></div><b>•</b></div>
      </div>`;
  }
  if (w === 'chat') {
    return `
      <div class="w-chat">
        <div class="wc-bub in"><span>${esc(locCopy.menu[0])}</span></div>
        <div class="wc-bub out"><span>${esc(locCopy.menu[2])}</span><em class="wc-seen" dir="ltr">✓✓</em></div>
      </div>`;
  }
  if (w === 'vault') {
    return `
      <div class="w-vault" dir="ltr">
        <span>A</span><span>7</span><span>•</span><span>K</span><span>2</span><span>9</span>
      </div>`;
  }
  if (w === 'craft') {
    return `
      <div class="w-craft">
        <span class="wcr-rate" dir="ltr">★ 4.9</span>
        <div class="wcr-lines">
          <div class="skel-bar" style="width:100%"></div>
          <div class="skel-bar short" style="width:72%"></div>
        </div>
      </div>`;
  }
  if (w === 'deal' || w === 'category') {
    return `
      <div class="w-tags">
        <span class="wt-chip" style="background:#E6FAF6">✓ ${esc(locCopy.pills[0])}</span>
        <span class="wt-chip" style="background:#FFF2B2">${esc(locCopy.pills[2])}</span>
      </div>`;
  }
  return `
    <div class="skel-bar"></div>
    <div class="skel-bar short"></div>`;
}

function buildBannerHtml(item, lang) {
  const dir = DIR_BY_LANG[lang] || 'ltr';
  const isRtl = dir === 'rtl';
  const chrome = UI_CHROME_BY_LANG[lang] || UI_CHROME_BY_LANG.en;
  const region = REGION_LABEL_BY_LANG[lang] || REGION_LABEL_BY_LANG.en;
  const c = item.copy[lang] || item.copy.en;
  const pal = item.palette;
  const flipDiag = item.diag === 'B';

  const fontStack = lang === 'zh'
    ? "'Microsoft YaHei', 'Segoe UI', sans-serif"
    : lang === 'ar'
      ? "'Segoe UI', 'Tahoma', sans-serif"
      : "'Bahnschrift', 'Segoe UI', sans-serif";

  const titleLen = Array.from(c.title).length;
  const titleFontSize = lang === 'ar'
    ? (titleLen > 28 ? 38 : 42)
    : lang === 'zh'
      ? (titleLen > 12 ? 40 : 44)
      : (titleLen > 32 ? 35 : titleLen > 24 ? 38 : 41);

  const subFontSize = lang === 'ar' ? 18.5 : lang === 'zh' ? 18.5 : 17.5;

  /* Effective left/right anchoring depends cleanly on both RTL direction & diagA/diagB */
  const controlsOnRight = isRtl ? flipDiag : !flipDiag;
  const ctrlSide = controlsOnRight ? 'right' : 'left';
  const cardsSide = controlsOnRight ? 'left' : 'right';

  const badgeText = `${chrome.brand} · ${c.tag} · ${region}`;

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: #F6EFE2;
    font-family: ${fontStack};
    color: #141414;
    display: flex; align-items: center; justify-content: center;
  }
  .board {
    position: relative;
    width: 1152px; height: 582px;
    background: #FFFBF2;
    border: 3.5px solid #141414;
    border-radius: 26px;
    box-shadow: 7px 7px 0 #141414;
    overflow: hidden;
  }
  /* Subtle asymmetric Neo-Brutalist corner regions */
  .corner-top {
    position: absolute; top: 0; ${ctrlSide}: 0;
    width: 286px; height: 332px;
    background: ${pal.topBg};
    border-bottom: 3px solid #141414;
    border-${cardsSide}: 3px solid #141414;
    border-bottom-${cardsSide}-radius: 44px;
    z-index: 1;
  }
  .corner-bot {
    position: absolute; bottom: 0; ${cardsSide}: 0;
    width: 274px; height: 214px;
    background: ${pal.botBg};
    border-top: 3px solid #141414;
    border-${ctrlSide}: 3px solid #141414;
    border-top-${ctrlSide}-radius: 44px;
    z-index: 1;
  }
  /* Center top bar bounded strictly between x: 280..870 -> never overlaps corner panels */
  .top-center-bar {
    position: absolute; top: 20px; left: 292px; right: 292px;
    display: flex; align-items: center; justify-content: space-between;
    gap: 10px; z-index: 5;
  }
  .palette-dots { display: flex; align-items: center; gap: 8px; }
  .pdot {
    width: 19px; height: 19px; border-radius: 50%;
    border: 2.5px solid #141414; box-shadow: 2px 2px 0 #141414;
  }
  .seg-tabs {
    display: inline-flex; background: #FFFFFF;
    border: 2.5px solid #141414; border-radius: 10px;
    box-shadow: 3px 3px 0 #141414; overflow: hidden;
  }
  .seg-tab {
    padding: 6px 13px; font-size: 12.5px; font-weight: 800;
    border-inline-end: 2.5px solid #141414; white-space: nowrap;
  }
  .seg-tab:last-child { border-inline-end: 0; }
  .seg-tab.on { background: #FFE169; }

  /* Card-Stack Side (Tilted pills, mini-card widget, verified pill, avatar stack) */
  .tilted-stack {
    position: absolute; top: 32px; ${cardsSide}: 28px;
    display: flex; flex-direction: column; gap: 0; z-index: 4;
  }
  .tpill {
    display: inline-flex; align-items: center; gap: 9px;
    width: 204px; padding: 10px 14px;
    border: 2.5px solid #141414; border-radius: 11px;
    box-shadow: 4px 4px 0 #141414;
    font-size: 14.5px; font-weight: 800; color: #141414;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .tpill svg { width: 16px; height: 16px; flex: none; }
  .tp1 { background: #FF6B6B; transform: rotate(${cardsSide === 'left' ? '-4deg' : '4deg'}); }
  .tp2 { background: #A78BFA; transform: rotate(${cardsSide === 'left' ? '2.5deg' : '-2.5deg'}); margin-top: -3px; }
  .tp3 { background: #48D1BD; transform: rotate(${cardsSide === 'left' ? '-1.8deg' : '1.8deg'}); margin-top: -3px; }

  .mini-card {
    position: absolute; top: 220px; ${cardsSide}: 24px;
    width: 238px; background: #FFFFFF;
    border: 2.5px solid #141414; border-radius: 14px;
    box-shadow: 5px 5px 0 #141414; padding: 12px 14px;
    transform: rotate(${cardsSide === 'left' ? '-2deg' : '2deg'});
    z-index: 4;
  }
  .mc-head { display: flex; align-items: center; gap: 9px; margin-bottom: 9px; }
  .mc-ico {
    width: 28px; height: 28px; border-radius: 7px; flex: none;
    background: #FFE169; border: 2px solid #141414;
    display: grid; place-items: center;
  }
  .mc-ico svg { width: 15px; height: 15px; }
  .mc-title { font-size: 14px; font-weight: 900; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .skel-bar {
    height: 10px; border-radius: 5px;
    background: #E8E0D2; border: 1.5px solid #141414; margin-bottom: 6px;
  }
  .skel-bar.short { width: 68%; margin-bottom: 0; background: #EFE9DD; }

  /* Specialized Mini Widgets inside mini-card */
  .w-radar { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .wr-rings {
    position: relative; width: 46px; height: 46px; border-radius: 50%;
    background: #E6FAF6; border: 2px solid #141414; flex: none;
    display: grid; place-items: center;
  }
  .wr-r1 { width: 28px; height: 28px; border-radius: 50%; border: 1.5px dashed #141414; }
  .wr-r2 { position: absolute; width: 10px; height: 10px; border-radius: 50%; background: #FF6B6B; border: 1.5px solid #141414; }
  .wr-pin { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: #FFE169; border: 1.5px solid #141414; }
  .wr-p1 { top: 6px; left: 9px; }
  .wr-p2 { bottom: 7px; right: 7px; background: #A78BFA; }
  .wr-chips { display: flex; flex-direction: column; gap: 5px; flex: 1; }
  .wr-km {
    font-size: 11.5px; font-weight: 900; padding: 3px 8px; border-radius: 999px;
    background: #FFE169; border: 1.8px solid #141414; text-align: center;
  }
  .wr-km.alt { background: #DDD6FE; }

  .w-bars { display: flex; flex-direction: column; gap: 5px; }
  .wb-row { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 900; }
  .wb-tr { flex: 1; height: 11px; border-radius: 999px; border: 1.8px solid #141414; background: #FAF4EC; overflow: hidden; }
  .wb-fl { height: 100%; border-inline-end: 1.5px solid #141414; }

  .w-chat { display: flex; flex-direction: column; gap: 5px; }
  .wc-bub {
    padding: 4px 8px; border-radius: 8px; border: 1.8px solid #141414;
    font-size: 11.5px; font-weight: 800; display: flex; align-items: center; justify-content: space-between; gap: 6px;
  }
  .wc-bub.in { background: #F6EFE2; width: 78%; }
  .wc-bub.out { background: #FFE169; align-self: flex-end; width: 84%; }
  .wc-seen { font-style: normal; font-weight: 900; color: #0284C7; font-size: 11.5px; }

  .w-vault { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
  .w-vault span {
    height: 28px; border-radius: 6px; background: #FFE169;
    border: 2px solid #141414; box-shadow: 2px 2px 0 #141414;
    display: grid; place-items: center; font-size: 13px; font-weight: 900;
  }
  .w-vault span:nth-child(3) { background: #A78BFA; }
  .w-vault span:nth-child(5) { background: #48D1BD; }

  .w-craft { display: flex; align-items: center; gap: 10px; }
  .wcr-rate {
    padding: 4px 8px; border-radius: 8px; background: #FFE169;
    border: 2px solid #141414; font-size: 12px; font-weight: 900; flex: none;
  }
  .wcr-lines { flex: 1; }

  .w-tags { display: flex; flex-direction: column; gap: 6px; }
  .wt-chip {
    padding: 4px 9px; border-radius: 8px; border: 1.8px solid #141414;
    font-size: 12px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }

  .success-pill {
    position: absolute; top: 382px; ${cardsSide}: 24px;
    display: inline-flex; align-items: center; gap: 7px;
    background: #48D1BD; border: 2.5px solid #141414; border-radius: 10px;
    box-shadow: 4px 4px 0 #141414; padding: 8px 15px;
    font-size: 15px; font-weight: 900; z-index: 5;
  }
  .success-pill svg { width: 16px; height: 16px; }

  .avatar-row {
    position: absolute; bottom: 44px; ${cardsSide}: 58px;
    display: flex; align-items: center;
    transform: rotate(${cardsSide === 'left' ? '-5deg' : '5deg'});
    z-index: 4;
  }
  .avc {
    width: 44px; height: 44px; border-radius: 50%;
    border: 2.5px solid #141414; box-shadow: 3px 3px 0 #141414;
    display: grid; place-items: center;
    font-size: 13px; font-weight: 900;
    margin-inline-start: -9px;
  }
  .avc:first-child { margin-inline-start: 0; }

  /* Controls Side (Toggles, Search bar, Dropdown Menu, Stacked Bars) */
  .toggles-box {
    position: absolute; top: 32px; ${ctrlSide}: 38px;
    display: flex; flex-direction: column; gap: 9px; z-index: 4;
    width: 210px;
  }
  .tog-row { display: flex; align-items: center; gap: 9px; font-size: 13.5px; font-weight: 800; }
  .tog-pill {
    width: 48px; height: 26px; border-radius: 999px; flex: none;
    border: 2.5px solid #141414; box-shadow: 2.5px 2.5px 0 #141414; position: relative;
  }
  .tog-pill.on { background: #48D1BD; }
  .tog-pill.off { background: #FFFFFF; }
  .tog-knob {
    position: absolute; top: 2px; width: 17px; height: 17px; border-radius: 50%;
    background: #FFFFFF; border: 2px solid #141414;
  }
  .tog-pill.on .tog-knob { inset-inline-end: 2.5px; }
  .tog-pill.off .tog-knob { inset-inline-start: 2.5px; background: #EBE5D9; }
  .chk-box {
    width: 22px; height: 22px; border-radius: 6px; flex: none;
    background: #FF6B6B; border: 2.5px solid #141414; box-shadow: 2px 2px 0 #141414;
    display: grid; place-items: center; margin-inline-start: 14px;
  }
  .chk-box svg { width: 13px; height: 13px; }

  .search-pill {
    position: absolute; top: 156px; ${ctrlSide}: 32px;
    width: 224px; height: 40px; background: #FFFFFF;
    border: 2.5px solid #141414; border-radius: 10px;
    box-shadow: 4px 4px 0 #141414;
    display: flex; align-items: center; gap: 8px; padding: 0 12px;
    font-size: 13px; font-weight: 700; color: #5C554B; z-index: 4;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .search-pill svg { width: 15px; height: 15px; flex: none; color: #5C554B; }

  .menu-card {
    position: absolute; top: 214px; ${ctrlSide}: 36px;
    width: 192px; background: #FFFFFF;
    border: 2.5px solid #141414; border-radius: 11px;
    box-shadow: 5px 5px 0 #141414; overflow: hidden; z-index: 5;
  }
  .menu-hd {
    background: ${pal.menuHdBg};
    border-bottom: 2.5px solid #141414; padding: 7px 12px;
    display: flex; align-items: center; justify-content: space-between;
    font-size: 13px; font-weight: 900;
  }
  .menu-it {
    padding: 7.5px 12px; display: flex; align-items: center; gap: 8px;
    font-size: 12.5px; font-weight: 700; border-bottom: 1.5px solid #EAE2D4;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .menu-it:last-child { border-bottom: 0; }
  .menu-it svg { width: 13.5px; height: 13.5px; flex: none; }

  .new-pill {
    position: absolute; top: 364px; ${ctrlSide}: 208px;
    display: inline-flex; align-items: center; gap: 5px;
    background: #FFE169; border: 2.5px solid #141414; border-radius: 999px;
    box-shadow: 3px 3px 0 #141414; padding: 5px 12px;
    font-size: 12px; font-weight: 900; z-index: 4; white-space: nowrap;
  }

  .bars-stack {
    position: absolute; bottom: 36px; ${ctrlSide}: 32px;
    display: flex; flex-direction: column; gap: 9px; width: 214px;
    transform: rotate(${ctrlSide === 'right' ? '-3.5deg' : '3.5deg'});
    z-index: 4;
  }
  .bar-track {
    height: 19px; border-radius: 999px; background: #FFFFFF;
    border: 2.5px solid #141414; box-shadow: 3px 3px 0 #141414;
    overflow: hidden;
  }
  .bar-fill { height: 100%; border-inline-end: 2.5px solid #141414; }

  /* Center Hero Column strictly inset so ZERO overlap can ever occur */
  .center-hero {
    position: absolute;
    left: 292px; right: 292px; top: 68px; bottom: 26px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; z-index: 6;
  }
  .ctx-badge {
    display: inline-flex; align-items: center; gap: 7px;
    background: #FFFFFF; border: 2px solid #141414; border-radius: 999px;
    box-shadow: 2.5px 2.5px 0 #141414; padding: 4px 13px;
    font-size: 12.5px; font-weight: 800; color: #141414;
    margin-bottom: 13px; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .ctx-dot {
    width: 9px; height: 9px; border-radius: 50%; flex: none;
    background: #48D1BD; border: 1.5px solid #141414;
  }
  .hero-emblem {
    width: 64px; height: 64px; border-radius: 16px;
    background: ${pal.iconBg}; border: 3px solid #141414;
    box-shadow: 4.5px 4.5px 0 #141414;
    display: grid; place-items: center; margin-bottom: 13px; color: #141414;
  }
  .hero-emblem svg { width: 32px; height: 32px; }
  .hero-title {
    font-size: ${titleFontSize}px; font-weight: 900;
    line-height: 1.15; letter-spacing: -0.02em;
    color: #141414; margin-bottom: 9px; max-width: 540px;
  }
  .hero-sub {
    font-size: ${subFontSize}px; font-weight: 700;
    color: #5C554B; line-height: 1.35;
    margin-bottom: 15px; max-width: 500px;
  }
  .tag-pills {
    display: flex; align-items: center; justify-content: center; flex-wrap: wrap;
    gap: 9px; margin-bottom: 14px;
  }
  .tp-badge {
    padding: 6px 14px; border-radius: 999px;
    border: 2.5px solid #141414; box-shadow: 2.5px 2.5px 0 #141414;
    font-size: 12.5px; font-weight: 800; color: #141414; white-space: nowrap;
  }
  .feature-line {
    font-size: 13.5px; font-weight: 700; color: #5C554B;
    margin-bottom: 16px;
  }
  .sq-actions { display: flex; align-items: center; gap: 13px; position: relative; z-index: 6; }
  .sq-btn {
    width: 44px; height: 44px; border-radius: 11px;
    border: 2.5px solid #141414; box-shadow: 3px 3px 0 #141414;
    display: grid; place-items: center; color: #141414;
  }
  .sq-btn svg { width: 19px; height: 19px; }

  /* Crisp geometric sparkles & micro-confetti matching reference */
  .cf { position: absolute; z-index: 3; pointer-events: none; }
  .cf-sq { width: 14px; height: 14px; border-radius: 3px; border: 2px solid #141414; }
  .cf-dm { width: 13px; height: 13px; transform: rotate(45deg); border-radius: 2px; border: 2px solid #141414; }
  .cf-svg { width: 18px; height: 18px; color: #141414; }
</style>
</head>
<body>
  <div class="board">
    <div class="corner-top"></div>
    <div class="corner-bot"></div>

    <div class="top-center-bar">
      <div class="palette-dots">
        <span class="pdot" style="background:#FF6B6B"></span>
        <span class="pdot" style="background:#A78BFA"></span>
        <span class="pdot" style="background:#48D1BD"></span>
        <span class="pdot" style="background:#FFE169"></span>
        <span class="pdot" style="background:#38A3C7"></span>
        <span class="pdot" style="background:#F7A072"></span>
      </div>
      <div class="seg-tabs">
        <span class="seg-tab on">${esc(chrome.tabs[0])}</span>
        <span class="seg-tab">${esc(chrome.tabs[1])}</span>
        <span class="seg-tab">${esc(chrome.tabs[2])}</span>
      </div>
    </div>

    <div class="tilted-stack">
      <div class="tpill tp1">${ICONS.heart}<span>${esc(c.stacked[0])}</span></div>
      <div class="tpill tp2">${ICONS.send}<span>${esc(c.stacked[1])}</span></div>
      <div class="tpill tp3">${ICONS.star}<span>${esc(c.stacked[2])}</span></div>
    </div>

    <div class="mini-card">
      <div class="mc-head">
        <div class="mc-ico">${ICONS[item.icon] || ICONS.zap}</div>
        <div class="mc-title">${esc(c.miniTitle)}</div>
      </div>
      ${buildMiniWidgetHtml(item, c)}
    </div>

    <div class="success-pill">${ICONS.check}<span>${esc(chrome.successTxt)}</span></div>

    <div class="avatar-row">
      <span class="avc" style="background:#FF6B6B" dir="ltr">AB</span>
      <span class="avc" style="background:#A78BFA" dir="ltr">CD</span>
      <span class="avc" style="background:#48D1BD" dir="ltr">EF</span>
      <span class="avc" style="background:#FFE169" dir="ltr">+5</span>
    </div>

    <div class="toggles-box">
      <div class="tog-row"><span class="tog-pill on"><span class="tog-knob"></span></span><span>${esc(chrome.toggles[0])}</span></div>
      <div class="tog-row"><span class="tog-pill off"><span class="tog-knob"></span></span><span>${esc(chrome.toggles[1])}</span></div>
      <div class="tog-row"><span class="chk-box">${ICONS.check}</span><span>${esc(chrome.toggles[2])}</span></div>
    </div>

    <div class="search-pill">${ICONS.search}<span>${esc(chrome.searchDef)}</span></div>

    <div class="menu-card">
      <div class="menu-hd"><span>${esc(chrome.menuTitle)}</span><span>⌄</span></div>
      <div class="menu-it">${ICONS.user}<span>${esc(c.menu[0])}</span></div>
      <div class="menu-it">${ICONS.chat}<span>${esc(c.menu[1])}</span></div>
      <div class="menu-it">${ICONS.sliders}<span>${esc(c.menu[2])}</span></div>
    </div>

    <div class="new-pill">${esc(chrome.badgeNew)}</div>

    <div class="bars-stack">
      <div class="bar-track"><div class="bar-fill" style="width:76%;background:#FF6B6B"></div></div>
      <div class="bar-track"><div class="bar-fill" style="width:48%;background:#A78BFA"></div></div>
      <div class="bar-track"><div class="bar-fill" style="width:88%;background:#48D1BD"></div></div>
    </div>

    <div class="center-hero">
      <div class="ctx-badge"><span class="ctx-dot"></span><span>${esc(badgeText)}</span></div>
      <div class="hero-emblem">${ICONS[item.icon] || ICONS.wasla}</div>
      <h1 class="hero-title">${esc(c.title)}</h1>
      <p class="hero-sub">${esc(c.sub)}</p>
      <div class="tag-pills">
        <span class="tp-badge" style="background:#FFFFFF">${esc(c.pills[0])}</span>
        <span class="tp-badge" style="background:#A78BFA">${esc(c.pills[1])}</span>
        <span class="tp-badge" style="background:#48D1BD">${esc(c.pills[2])}</span>
        <span class="tp-badge" style="background:#FFE169">${esc(c.pills[3])}</span>
      </div>
      <div class="feature-line">${esc(chrome.footerCta)}</div>
      <div class="sq-actions">
        <span class="sq-btn" style="background:#FFE169">${ICONS.play}</span>
        <span class="sq-btn" style="background:#38A3C7">${ICONS[item.icon] || ICONS.pin}</span>
        <span class="sq-btn" style="background:#F7A072">${ICONS.plus}</span>
        <span class="sq-btn" style="background:#FF6B6B">${ICONS.heart}</span>
      </div>
    </div>

    <span class="cf cf-sq" style="top:186px;${cardsSide}:252px;background:#F7A072;transform:rotate(-14deg)"></span>
    <span class="cf cf-dm" style="bottom:136px;${cardsSide}:276px;background:#48D1BD"></span>
    <span class="cf cf-sq" style="bottom:132px;${ctrlSide}:256px;background:#FFE169;transform:rotate(12deg)"></span>
    <span class="cf cf-svg" style="top:106px;${cardsSide}:316px;color:#FFE169">${ICONS.star5fill}</span>
    <span class="cf cf-svg" style="bottom:32px;left:44%;width:16px;height:16px">${ICONS.spark4}</span>
    <span class="cf cf-svg" style="bottom:36px;left:59%;color:#FF6B6B;width:15px;height:15px">${ICONS.star5fill}</span>
  </div>
</body>
</html>`;
}

async function optimizePngBatch(filePaths) {
  const tmpList = path.join(os.tmpdir(), `wasla_opt_${Date.now()}.json`);
  fs.writeFileSync(tmpList, JSON.stringify(filePaths), 'utf8');
  const pyCode = `
import json, sys
from PIL import Image
paths = json.load(open(sys.argv[1], encoding='utf-8'))
for p in paths:
    im = Image.open(p).convert('RGBA')
    q = im.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    q.save(p, optimize=True)
print(f'Optimized {len(paths)} PNG files.')
`;
  execFileSync('python', ['-c', pyCode, tmpList], { stdio: 'inherit' });
  fs.rmSync(tmpList, { force: true });
}

async function run() {
  const args = process.argv.slice(2);
  const sampleOnly = args.includes('--sample');
  const browserPath = findBrowser();
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'wasla-shares-'));

  const jobs = [];
  if (sampleOnly) {
    jobs.push(
      { item: SHARE_ITEMS.find(x => x.id === 'home-hero'), lang: 'ar', out: path.join(SHARES_ROOT, 'ar', 'home-hero.png') },
      { item: SHARE_ITEMS.find(x => x.id === 'craft-plumbing'), lang: 'en', out: path.join(SHARES_ROOT, 'en', 'craft-plumbing.png') },
      { item: SHARE_ITEMS.find(x => x.id === 'feat-chat'), lang: 'zh', out: path.join(SHARES_ROOT, 'zh', 'feat-chat.png') },
      { item: SHARE_ITEMS.find(x => x.id === 'feat-vault'), lang: 'de', out: path.join(SHARES_ROOT, 'de', 'feat-vault.png') },
      { item: SHARE_ITEMS.find(x => x.id === 'feat-radar'), lang: 'ru', out: path.join(SHARES_ROOT, 'ru', 'feat-radar.png') },
      { item: SHARE_ITEMS.find(x => x.id === 'feat-quotes'), lang: 'fr', out: path.join(SHARES_ROOT, 'fr', 'feat-quotes.png') }
    );
  } else {
    for (const lang of SUPPORTED_SHARE_LANGS) {
      const dir = path.join(SHARES_ROOT, lang);
      fs.mkdirSync(dir, { recursive: true });
      for (const item of SHARE_ITEMS) {
        jobs.push({ item, lang, out: path.join(dir, item.file) });
      }
    }
  }

  const proc = spawn(
    browserPath,
    ['--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=0', '--user-data-dir=' + userData, 'about:blank'],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let ws;
  const generated = [];
  const collisions = [];

  try {
    const wsUrl = await new Promise((resolve, reject) => {
      const onData = chunk => {
        const m = chunk.toString().match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (m) resolve(m[1]);
      };
      proc.stderr.on('data', onData);
      proc.stdout.on('data', onData);
      setTimeout(() => reject(new Error('Edge CDP startup timed out')), 15000);
    });

    const port = new URL(wsUrl).port;
    const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then(r => r.json());
    const page = targets.find(t => t.type === 'page') || targets[0];
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise(res => ws.addEventListener('open', res, { once: true }));

    let msgId = 1;
    const call = (method, params = {}) => new Promise((res, rej) => {
      const mid = msgId++;
      const handler = ev => {
        const msg = JSON.parse(ev.data);
        if (msg.id === mid) {
          ws.removeEventListener('message', handler);
          if (msg.error) rej(new Error(JSON.stringify(msg.error)));
          else res(msg.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

    await call('Page.enable');
    await call('Runtime.enable');
    await call('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    const ft = await call('Page.getFrameTree');
    const frameId = ft.frameTree.frame.id;

    for (let i = 0; i < jobs.length; i++) {
      const { item, lang, out } = jobs[i];
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await call('Page.setDocumentContent', { frameId, html: buildBannerHtml(item, lang) });

      const check = await call('Runtime.evaluate', {
        expression: `(() => {
          const hero = document.querySelector('.center-hero');
          const hb = hero.getBoundingClientRect();
          const title = document.querySelector('.hero-title');
          const sub = document.querySelector('.hero-sub');
          const sides = Array.from(document.querySelectorAll('.tilted-stack, .mini-card, .menu-card, .search-pill, .bars-stack, .success-pill, .avatar-row'));
          let hit = [];
          for (const el of sides) {
            const b = el.getBoundingClientRect();
            const ox = Math.min(hb.right, b.right) - Math.max(hb.left, b.left);
            const oy = Math.min(hb.bottom, b.bottom) - Math.max(hb.top, b.top);
            if (ox > 4 && oy > 4) hit.push(el.className + ':' + Math.round(ox) + 'x' + Math.round(oy));
          }
          const childrenRect = Array.from(hero.children).map(ch => ch.getBoundingClientRect());
          const topClip = childrenRect[0].top < 62;
          const botClip = childrenRect[childrenRect.length - 1].bottom > 590;
          return { hit, topClip, botClip, titleH: Math.round(title.getBoundingClientRect().height), subH: Math.round(sub.getBoundingClientRect().height) };
        })()`,
        returnByValue: true
      });
      const v = check.result.value;
      if (v.hit.length || v.topClip || v.botClip) {
        collisions.push({ id: item.id, lang, ...v });
      }

      const ss = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(out, Buffer.from(ss.data, 'base64'));
      generated.push(out);
    }
  } finally {
    try { ws?.close(); } catch {}
    try { proc.kill(); } catch {}
    setTimeout(() => { try { fs.rmSync(userData, { recursive: true, force: true }); } catch {} }, 250);
  }

  console.log(`Rendered ${generated.length} banners. Collisions/Clips: ${collisions.length}`);
  if (collisions.length) {
    console.log(JSON.stringify(collisions.slice(0, 10), null, 2));
    throw new Error(`Layout overlap/clipping detected in ${collisions.length} card(s)!`);
  }

  await optimizePngBatch(generated);

  if (!sampleOnly) {
    // Synchronize root assets/shares/<file>.png with Arabic baseline + update legacy OG & fallback banners
    for (const item of SHARE_ITEMS) {
      fs.copyFileSync(path.join(SHARES_ROOT, 'ar', item.file), path.join(SHARES_ROOT, item.file));
    }
    const arHero = path.join(SHARES_ROOT, 'ar', 'home-hero.png');
    fs.copyFileSync(arHero, path.join(ROOT, 'assets', 'og-image.png'));
    fs.copyFileSync(arHero, path.join(ROOT, 'assets', 'share-banner-v21.png'));

    const manifestPath = path.join(SHARES_ROOT, 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(buildManifestPayload(), null, 2) + '\n', 'utf8');
    console.log('Synchronized root shares, assets/og-image.png, assets/share-banner-v21.png, and assets/shares/manifest.json');
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
