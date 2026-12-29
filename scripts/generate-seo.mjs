import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRODUCTS } from '../src/data/productsData.js';
import { BLOGS } from '../src/data/blogsData.js';
import { SUPPLY_GUIDES } from '../src/data/guidesData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SITE_URL = process.env.SITE_URL || 'https://vvvvishesh65-creator.github.io/neutech-pipe-fittings';
const TODAY = new Date().toISOString().slice(0, 10);

function assertLocalImageExists(relPath, contextLabel) {
  if (!relPath || !relPath.startsWith('/')) {
    throw new Error(`[SEO Sync] Non-local or empty image path in ${contextLabel}: "${relPath}"`);
  }
  const diskPath = path.join(PUBLIC_DIR, relPath.replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    throw new Error(`[SEO Sync] Missing image asset in ${contextLabel}: "${diskPath}"`);
  }
}

// 1. Validate uniqueness & image assets across Products, Blogs, and Supply Guides
const seenSlugs = new Set();
for (const p of PRODUCTS) {
  if (!p.slug || seenSlugs.has(p.slug)) {
    throw new Error(`[SEO Sync] Duplicate/missing product slug: "${p.slug}"`);
  }
  seenSlugs.add(p.slug);
  assertLocalImageExists(p.image, `product:${p.slug}`);
  for (const gImg of p.gallery || []) {
    assertLocalImageExists(gImg, `product:${p.slug}:gallery`);
  }
}

const seenBlogIds = new Set();
for (const b of BLOGS) {
  if (!b.id || seenBlogIds.has(b.id)) {
    throw new Error(`[SEO Sync] Duplicate/missing blog id: "${b.id}"`);
  }
  if (!b.title || !b.metaDescription) {
    throw new Error(`[SEO Sync] Blog missing title/metaDescription: "${b.id}"`);
  }
  seenBlogIds.add(b.id);
  assertLocalImageExists(b.image, `blog:${b.id}`);
}

const seenGuides = new Set();
for (const g of SUPPLY_GUIDES) {
  if (!g.slug || seenGuides.has(g.slug)) {
    throw new Error(`[SEO Sync] Duplicate/missing guide slug: "${g.slug}"`);
  }
  if (!g.seoTitle || !g.seoDesc) {
    throw new Error(`[SEO Sync] Guide missing seoTitle/seoDesc: "${g.slug}"`);
  }
  seenGuides.add(g.slug);
  assertLocalImageExists(g.image, `guide:${g.slug}`);
}

// 2. Build automated sitemap.xml
const urlEntries = [
  { loc: `${SITE_URL}/`, freq: 'weekly', priority: '1.0' },
  { loc: `${SITE_URL}/about-us`, freq: 'monthly', priority: '0.8' },
  { loc: `${SITE_URL}/about`, freq: 'monthly', priority: '0.8' },
  { loc: `${SITE_URL}/products`, freq: 'weekly', priority: '0.9' },
  { loc: `${SITE_URL}/certifications`, freq: 'monthly', priority: '0.8' },
  { loc: `${SITE_URL}/branches`, freq: 'monthly', priority: '0.8' },
  { loc: `${SITE_URL}/catalogues`, freq: 'monthly', priority: '0.8' },
  { loc: `${SITE_URL}/engineering`, freq: 'monthly', priority: '0.9' },
  { loc: `${SITE_URL}/blogs`, freq: 'daily', priority: '0.9' },
  { loc: `${SITE_URL}/faqs`, freq: 'monthly', priority: '0.7' },
  { loc: `${SITE_URL}/testimonials`, freq: 'monthly', priority: '0.7' },
  { loc: `${SITE_URL}/contact`, freq: 'monthly', priority: '0.8' },
  ...SUPPLY_GUIDES.map((g) => ({
    loc: `${SITE_URL}/${g.slug}`,
    freq: 'weekly',
    priority: '0.9',
  })),
  ...BLOGS.map((b) => ({
    loc: `${SITE_URL}/blogs/${b.id}`,
    freq: 'monthly',
    priority: '0.8',
  })),
  ...PRODUCTS.map((p) => ({
    loc: `${SITE_URL}/product/${p.slug}`,
    freq: 'monthly',
    priority: '0.7',
  })),
];

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urlEntries.map(
    (u) =>
      `  <url><loc>${u.loc}</loc><lastmod>${TODAY}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.priority}</priority></url>`
  ),
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

// 3. Keep robots.txt aligned
const robotsTxt = [
  '# robots.txt for NEUTECH PIPE FITTINGS',
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  'Crawl-delay: 1',
  '',
].join('\n');

fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `[SEO Sync] Validated ${PRODUCTS.length} products, ${BLOGS.length} blogs, ${SUPPLY_GUIDES.length} supply guides. Wrote ${urlEntries.length} URLs to public/sitemap.xml.`
);
