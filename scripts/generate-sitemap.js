import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SITE_ORIGIN = 'https://breaklab3d.com';
const LASTMOD = new Date().toISOString().slice(0, 10);

const PRODUCTS_PATH = path.join(ROOT_DIR, 'src', 'data', 'products.js');
const SIDEBAR_PATH = path.join(ROOT_DIR, 'src', 'componentes', 'CategorySidebar.jsx');
const OUTPUT_PATH = path.join(ROOT_DIR, 'public', 'sitemap.xml');

const STATIC_ROUTES = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/Impresiones3D', changefreq: 'weekly', priority: '0.9' },
  { path: '/Sublimacion', changefreq: 'weekly', priority: '0.9' },
  { path: '/Combos', changefreq: 'weekly', priority: '0.9' },
  { path: '/Contacto', changefreq: 'monthly', priority: '0.7' },
  { path: '/info/sobre-nosotros', changefreq: 'monthly', priority: '0.6' },
  { path: '/info/envios-entregas', changefreq: 'monthly', priority: '0.6' },
  { path: '/info/medios-pago', changefreq: 'monthly', priority: '0.6' },
  { path: '/info/terminos-condiciones', changefreq: 'yearly', priority: '0.3' },
  { path: '/info/politica-privacidad', changefreq: 'yearly', priority: '0.3' }
];

function extractProductIds(productsSource) {
  const startIdx = productsSource.indexOf('export const PRODUCTS_DB = {');
  if (startIdx === -1) {
    throw new Error('No se encontró export const PRODUCTS_DB en src/data/products.js');
  }
  // Limitar hasta la siguiente declaración export para no capturar textos de helpers
  const afterStart = productsSource.slice(startIdx);
  const endMatch = afterStart.match(/\n\/\/ Helper to determine|\nexport const getIncludedItems/);
  const dbBlock = endMatch ? afterStart.slice(0, endMatch.index) : afterStart;

  const ids = [];
  const seen = new Set();
  const idRegex = /^\s*id:\s*['"]([^'"]+)['"]/gm;
  let match;
  while ((match = idRegex.exec(dbBlock)) !== null) {
    const id = match[1].trim();
    if (id && !seen.has(id)) {
      seen.add(id);
      ids.push(id);
    }
  }
  return ids;
}

function extractActiveCategories(sidebarSource, productIdsSet) {
  const startIdx = sidebarSource.indexOf('export const SECTION_CONFIG = {');
  if (startIdx === -1) {
    throw new Error('No se encontró export const SECTION_CONFIG en src/componentes/CategorySidebar.jsx');
  }
  const afterStart = sidebarSource.slice(startIdx);
  const endIdx = afterStart.indexOf('export const getActiveSectionKey');
  const configBlock = endIdx !== -1 ? afterStart.slice(0, endIdx) : afterStart;

  const categories = [];
  const seen = new Set();

  const addCategory = (catId) => {
    if (!catId || seen.has(catId) || productIdsSet.has(catId)) return;
    seen.add(catId);
    categories.push(catId);
  };

  // Extraer allLink que apunten a /categoria/<id>
  const allLinkRegex = /allLink:\s*['"]\/categoria\/([^'"]+)['"]/g;
  let m;
  while ((m = allLinkRegex.exec(configBlock)) !== null) {
    addCategory(m[1].trim());
  }

  // Extraer cada ítem de categoría que no sea un enlace directo a producto (sin productId)
  const itemLineRegex = /\{\s*id:\s*['"]([^'"]+)['"]([^}]*)\}/g;
  while ((m = itemLineRegex.exec(configBlock)) !== null) {
    const id = m[1].trim();
    const rest = m[2] || '';
    if (/\bproductId\s*:/.test(rest)) continue;
    addCategory(id);
  }

  return categories;
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrlBlock(loc, changefreq, priority) {
  return [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${LASTMOD}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>'
  ].join('\n');
}

function generateSitemap() {
  const productsSource = fs.readFileSync(PRODUCTS_PATH, 'utf8');
  const sidebarSource = fs.readFileSync(SIDEBAR_PATH, 'utf8');

  const productIds = extractProductIds(productsSource);
  const productIdsSet = new Set(productIds);
  const categoryIds = extractActiveCategories(sidebarSource, productIdsSet);

  const emittedUrls = new Set();
  const blocks = [];

  const pushEntry = (urlPath, changefreq, priority) => {
    const fullUrl = `${SITE_ORIGIN}${urlPath.startsWith('/') ? urlPath : `/${urlPath}`}`;
    if (emittedUrls.has(fullUrl)) return;
    emittedUrls.add(fullUrl);
    blocks.push(buildUrlBlock(fullUrl, changefreq, priority));
  };

  blocks.push('  <!-- Páginas Principales e Informativas -->');
  for (const route of STATIC_ROUTES) {
    pushEntry(route.path, route.changefreq, route.priority);
  }

  blocks.push('\n  <!-- Categorías Vigentes del Catálogo -->');
  for (const catId of categoryIds) {
    pushEntry(`/categoria/${catId}`, 'weekly', '0.8');
  }

  blocks.push('\n  <!-- Productos Vigentes del Catálogo -->');
  for (const productId of productIds) {
    pushEntry(`/producto/${productId}`, 'weekly', '0.8');
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...blocks,
    '</urlset>',
    ''
  ].join('\n');

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, xml, 'utf8');

  console.log(
    `[sitemap] public/sitemap.xml generado (${emittedUrls.size} URLs: ${STATIC_ROUTES.length} páginas, ${categoryIds.length} categorías, ${productIds.length} productos) — ${LASTMOD}`
  );
}

generateSitemap();
