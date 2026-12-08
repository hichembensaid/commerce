// Usage: node import.mjs wipe | categories | products | all
// Reads PrestaShop (MariaDB, read-only) and writes to Strapi through its REST API (token in .token).
import mysql from 'mysql2/promise';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const Database = createRequire(path.join(here, '..', 'strapi', 'package.json'))('better-sqlite3');
const STRAPI = process.env.STRAPI_URL ?? 'http://localhost:1337';
const STRAPI_DB = path.resolve(here, '..', 'strapi', '.tmp', 'data.db');
const IMG_ROOT = process.env.PS_IMG_DIR ?? 'D:\\projets\\new-meuble\\img';
const TOKEN = fs.readFileSync(path.join(here, '.token'), 'utf8').trim();
const STATE_FILE = path.join(here, 'state.json');
const REPORT_FILE = path.join(here, 'report.json');

const state = fs.existsSync(STATE_FILE)
  ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'))
  : { categories: {}, products: {}, uploads: {} };
const saveState = () => fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 1));

async function api(method, url, body) {
  const headers = { Authorization: `Bearer ${TOKEN}` };
  let payload = body;
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(`${STRAPI}/api${url}`, { method, headers, body: payload });
  const text = await res.text();
  let json;
  try { json = text ? JSON.parse(text) : null; } catch { json = text; }
  if (!res.ok) throw new Error(`${method} ${url} -> ${res.status} ${typeof json === 'string' ? json : JSON.stringify(json)}`);
  return json;
}

const db = () => mysql.createConnection({ host: '127.0.0.1', port: 3307, user: 'root', password: '', database: 'meuble' });

async function wipe() {
  const sqlite = new Database(STRAPI_DB, { readonly: true });
  const products = sqlite.prepare('select distinct document_id d from products').all().map((r) => r.d);
  const categories = sqlite.prepare('select distinct document_id d from categories').all().map((r) => r.d);
  sqlite.close();
  console.log(`Wiping ${products.length} products, ${categories.length} categories`);
  for (const id of products) await api('DELETE', `/products/${id}`);
  for (const id of categories) await api('DELETE', `/categories/${id}`);
  state.categories = {}; state.products = {}; state.uploads = {};
  saveState();
}

async function categories() {
  const c = await db();
  const [rows] = await c.query(`
    select c.id_category id, c.id_parent parent, c.active, c.position, cl.name, cl.description,
           cl.link_rewrite slug, cl.meta_title, cl.meta_description
    from ps_category c join ps_category_lang cl on cl.id_category = c.id_category and cl.id_lang = 1 and cl.id_shop = 1
    where c.id_category > 2 order by c.level_depth, c.position, c.id_category`);
  await c.end();
  const slugs = new Set();
  for (const r of rows) {
    const ext = String(r.id);
    if (state.categories[ext]) continue;
    let slug = r.slug;
    if (slugs.has(slug)) slug = `${slug}-${r.id}`;
    slugs.add(slug);
    const data = {
      externalId: ext,
      slug,
      name: r.name,
      description: r.description || null,
      sortOrder: r.position,
      isActive: Boolean(r.active),
      metaTitle: r.meta_title || null,
      metaDescription: r.meta_description || null,
    };
    if (r.parent > 2) {
      const parent = state.categories[String(r.parent)];
      if (!parent) throw new Error(`Parent ${r.parent} of category ${r.id} not imported`);
      data.parent = parent;
    }
    const res = await api('POST', '/categories?status=published', { data });
    state.categories[ext] = res.data.documentId;
    saveState();
    console.log(`category ${r.id} ${r.name} -> ${res.data.documentId}`);
  }
}

const imagePath = (id) => path.join(IMG_ROOT, 'p', ...String(id).split(''), `${id}.jpg`);

async function uploadImage(imageId, name) {
  if (state.uploads[imageId]) return state.uploads[imageId];
  const file = imagePath(imageId);
  if (!fs.existsSync(file)) return null;
  const form = new FormData();
  form.append('files', new Blob([fs.readFileSync(file)], { type: 'image/jpeg' }), name);
  const res = await api('POST', '/upload?mediaFolder=product', form);
  const url = res?.[0]?.url;
  if (!url) throw new Error(`Upload without url for image ${imageId}`);
  state.uploads[imageId] = url;
  saveState();
  return url;
}

async function products() {
  const c = await db();
  const [rows] = await c.query(`
    select p.id_product id, ps.price, ps.active, pl.name, pl.description, pl.description_short, pl.link_rewrite slug,
           pl.meta_title, pl.meta_description, coalesce(sa.quantity, 0) quantity, ps.id_category_default cat_default
    from ps_product p
    join ps_product_shop ps on ps.id_product = p.id_product and ps.id_shop = 1
    join ps_product_lang pl on pl.id_product = p.id_product and pl.id_lang = 1 and pl.id_shop = 1
    left join ps_stock_available sa on sa.id_product = p.id_product and sa.id_product_attribute = 0
    order by p.id_product`);
  const [links] = await c.query('select id_product, id_category from ps_category_product order by position');
  const [images] = await c.query('select id_image id, id_product, position, cover from ps_image order by id_product, cover desc, position');
  const [prices] = await c.query(`
    select id_product, reduction, reduction_type, \`to\` as ends from ps_specific_price
    where id_product_attribute = 0 and id_group = 0 and id_customer = 0 and id_country = 0 and id_currency = 0
      and \`from\` <= now() and (\`to\` >= now() or \`to\` = '0000-00-00 00:00:00') order by id_specific_price`);
  await c.end();

  const catsOf = new Map(), imgsOf = new Map(), promoOf = new Map();
  for (const l of links) (catsOf.get(l.id_product) ?? catsOf.set(l.id_product, []).get(l.id_product)).push(l.id_category);
  for (const i of images) (imgsOf.get(i.id_product) ?? imgsOf.set(i.id_product, []).get(i.id_product)).push(i);
  for (const p of prices) promoOf.set(p.id_product, p);

  const report = { productsWithoutAnyImage: [], productsWithoutCover: [], missingImages: [], total: 0 };
  const slugs = new Set();
  const seen = new Set();
  for (const r of rows) {
    if (seen.has(r.id)) continue;
    seen.add(r.id);
    report.total++;
    const ext = String(r.id);
    let slug = r.slug;
    if (slugs.has(slug)) slug = `${slug}-${r.id}`;
    slugs.add(slug);
    if (state.products[ext]) continue;

    const urls = [];
    let coverOk = false;
    const own = imgsOf.get(r.id) ?? [];
    for (const img of own) {
      const url = await uploadImage(img.id, `${slug}-${img.id}.jpg`);
      if (url) {
        urls.push(url);
        if (img.cover) coverOk = true;
      } else {
        report.missingImages.push({ product: r.id, name: r.name, imageId: img.id, cover: Boolean(img.cover) });
      }
    }
    if (!urls.length) report.productsWithoutAnyImage.push({ id: r.id, name: r.name });
    else if (!coverOk) report.productsWithoutCover.push({ id: r.id, name: r.name });

    const price = Number(r.price);
    const promo = promoOf.get(r.id);
    let priceCents = Math.round(price * 100);
    let originalPriceCents = priceCents, discountPercent = 0, discountEndDate = null;
    if (promo && price > 0) {
      const reduction = Number(promo.reduction);
      const off = promo.reduction_type === 'percentage' ? price * reduction : reduction;
      if (off > 0) {
        originalPriceCents = priceCents;
        priceCents = Math.max(0, Math.round((price - off) * 100));
        discountPercent = Math.min(100, Math.max(0, Math.round((off / price) * 100)));
        discountEndDate = promo.ends && promo.ends > new Date(0) ? promo.ends.toISOString() : '2099-12-31T23:59:59.000Z';
      }
    }
    const qty = Math.max(0, Number(r.quantity));
    const categoryIds = [...new Set([...(catsOf.get(r.id) ?? []), r.cat_default])]
      .map((id) => state.categories[String(id)]).filter(Boolean);

    const data = {
      externalId: ext,
      slug,
      title: r.name,
      description: r.description || r.description_short || null,
      metaTitle: r.meta_title || null,
      metaDescription: r.meta_description || null,
      image: urls[0] ?? '',
      images: urls,
      stockStatus: qty > 0 ? 'in_stock' : 'out_of_stock',
      stockQuantity: qty,
      isActive: Boolean(r.active),
      priceCents,
      originalPriceCents,
      discountPercent,
      discountEndDate,
      categories: categoryIds,
    };
    const res = await api('POST', '/products?status=published', { data });
    state.products[ext] = res.data.documentId;
    saveState();
    console.log(`product ${r.id} ${r.name} (${urls.length}/${own.length} images)`);
  }
  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 1));
  console.log(`Done. total=${report.total} noCover=${report.productsWithoutCover.length} noImage=${report.productsWithoutAnyImage.length} missingImages=${report.missingImages.length}`);
}

const cmd = process.argv[2];
if (cmd === 'wipe') await wipe();
else if (cmd === 'categories') await categories();
else if (cmd === 'products') await products();
else if (cmd === 'all') { await wipe(); await categories(); await products(); }
else console.log('Usage: node import.mjs wipe | categories | products | all');
