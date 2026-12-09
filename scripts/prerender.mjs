/**
 * React-only static pre-rendering, with no Eleventy/Next.js/backend.
 * `vite build` writes JS/CSS into dist/, then this script adds the React
 * page's real HTML to dist/index.html so crawlers and visitors see content
 * immediately. The browser hydrates that HTML to enable interactions.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = process.cwd();
const distHtml = path.join(root, 'dist', 'index.html');
const business = JSON.parse(await fs.readFile(path.join(root, 'src', 'business.json'), 'utf8'));
const vite = await createServer({
  configFile: path.join(root, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'warn',
});

let markup;
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  markup = renderToString(React.createElement(App));
} finally {
  await vite.close();
}

let html = await fs.readFile(distHtml, 'utf8');
const rootPattern = /<div\s+id="root"\s*><\/div>/;
if (!rootPattern.test(html)) throw new Error('Could not find empty React root in dist/index.html');
html = html.replace(rootPattern, `<div id="root">${markup}</div>`);

const escapeAttr = (value) => String(value ?? '')
  .replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const replaceMeta = (attribute, label, value) => {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\s+${attribute}="${escaped}"\\s+content="[^"]*"\\s*\\/?>`, 'i');
  const tag = `<meta ${attribute}="${label}" content="${escapeAttr(value)}" />`;
  if (!pattern.test(html)) throw new Error(`Missing ${attribute} ${label} in index.html`);
  html = html.replace(pattern, tag);
};
html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttr(business.seo.title)}</title>`);
replaceMeta('name', 'description', business.seo.description);
replaceMeta('name', 'keywords', business.seo.keywords);
replaceMeta('name', 'twitter:title', business.seo.twitterTitle);
replaceMeta('name', 'twitter:description', business.seo.twitterDescription);
replaceMeta('property', 'og:site_name', business.name);
replaceMeta('property', 'og:title', business.seo.ogTitle);
replaceMeta('property', 'og:description', business.seo.ogDescription);
if (business.websiteUrl) {
  html = html.replace('</head>', `  <link rel="canonical" href="${escapeAttr(business.websiteUrl)}" />\n  <meta property="og:url" content="${escapeAttr(business.websiteUrl)}" />\n</head>`);
}

const query = encodeURIComponent(`${business.name}, ${business.address}`);
const schema = {
  '@context': 'https://schema.org',
  '@type': ['AutoRepair', 'AutoPartsStore'],
  ...business.structuredData,
  name: business.name,
  hasMap: `https://www.google.com/maps/search/?api=1&query=${query}`,
};
if (business.websiteUrl) schema.url = business.websiteUrl;
const phone = String(business.phone || '').replace(/\D/g, '');
if (phone) schema.telephone = `+${phone}`;
const jsonLd = JSON.stringify(schema).replaceAll('<', '\\u003c');
html = html.replace('</head>', `  <script type="application/ld+json">${jsonLd}</script>\n</head>`);
await fs.writeFile(distHtml, html, 'utf8');
console.log('React static pre-render successful: dist/index.html');
