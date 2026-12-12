import { AngularNodeAppEngine, createNodeRequestHandler, isMainModule, writeResponseToNodeResponse } from '@angular/ssr/node';
import express from 'express';
import compression from 'compression';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
app.use(compression());
/** Hôtes autorisés (anti-SSRF). Production : SSR_ALLOWED_HOSTS="monsite.com,www.monsite.com". */
const allowedHosts = (process.env['SSR_ALLOWED_HOSTS'] ?? 'localhost,127.0.0.1')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);
const angularApp = new AngularNodeAppEngine({ allowedHosts });

/** robots.txt, sitemap.xml et llms.txt sont gérés depuis l'admin et générés par Strapi. */
const apiOrigin = (process.env['API_ORIGIN'] || 'http://localhost:1337').replace(/\/+$/, '');
const siteUrl = process.env['SITE_URL']?.replace(/\/+$/, '');
const seoFiles: Record<string, string> = {
  '/robots.txt': 'robots.txt',
  '/sitemap.xml': 'sitemap.xml',
  '/llms.txt': 'llms.txt',
};
app.get(Object.keys(seoFiles), async (req, res) => {
  try {
    // Sans SITE_URL (dev), on reprend l'adresse utilisée par le visiteur (ex. http://localhost:4200).
    const origin = siteUrl || `${req.protocol}://${req.get('host')}`;
    const upstream = await fetch(`${apiOrigin}/api/seo/${seoFiles[req.path]}?origin=${encodeURIComponent(origin)}`);
    if (!upstream.ok) {
      res.status(upstream.status === 404 ? 404 : 502).type('text/plain').send('Indisponible');
      return;
    }
    res
      .status(200)
      .type(upstream.headers.get('content-type') ?? 'text/plain; charset=utf-8')
      .set('Cache-Control', 'public, max-age=300')
      .send(await upstream.text());
  } catch {
    res.status(502).type('text/plain').send('Indisponible');
  }
});

/** Vérification Google Search Console : le contenu du fichier est dérivé de son nom. */
app.get(/^\/(google[a-z0-9]+\.html)$/i, (req, res) => {
  res
    .status(200)
    .type('text/html; charset=utf-8')
    .set('Cache-Control', 'public, max-age=300')
    .send(`google-site-verification: ${req.params[0]}`);
});

/** Fichiers statiques du build navigateur (cache long : les noms sont hachés). */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/** Toutes les autres requêtes sont rendues par Angular. */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error?: Error) => {
    if (error) throw error;
    console.log(`Serveur SSR Angular sur http://localhost:${port}`);
  });
}

/** Handler utilisé par la CLI (dev-server) et les fonctions serverless. */
export const reqHandler = createNodeRequestHandler(app);
