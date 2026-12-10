// Empaqueta la build estática de Astro (dist/) en el formato que despliega
// AWS Amplify Hosting Gen 3: .amplify/static + .amplify/deployment-manifest.json.
//
// Sin cómputo: cada página y archivo tiene su ruta explícita, así que lo que no
// coincide con ninguna llega a la última regla y recibe la página 404 con estado 404.
import { cpSync, existsSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { validateHostingManifest } from '@aws-amplifygen3/deployment-manifest';
import { assertValidRegex } from '@aws-amplifygen3/deployment-manifest/regex';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, '.amplify');
const STATIC = join(OUT, 'static');

const CACHE = {
  inmutable: 'public, max-age=31536000, immutable',
  og: 'public, max-age=604800, stale-while-revalidate=86400',
};

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  // img-src admite blob: porque las herramientas de Estilo personal enseñan la foto que elige
  // la lectora (prueba con tu foto, comprobador de color) y pintan la carta de estilo desde una
  // URL local del navegador. Esas URL solo las crea la propia página; nada se descarga de fuera.
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; " +
    "script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; " +
    "frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
};

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (urlPath) => `^${escapeRegex(urlPath)}$`;

function listFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('No existe dist/index.html: ejecuta astro build antes de este script.');
}

rmSync(OUT, { recursive: true, force: true });
cpSync(DIST, STATIC, { recursive: true });

const urlPaths = listFiles(DIST)
  .map((file) => '/' + relative(DIST, file).split(sep).join('/'))
  .filter((urlPath) => !urlPath.startsWith('/_astro/'))
  .toSorted();

const pageRoutes = [];
const redirectRoutes = [];
const fileRoutes = [];

for (const urlPath of urlPaths) {
  if (urlPath.endsWith('/index.html')) {
    const page = urlPath.slice(0, -'index.html'.length);
    pageRoutes.push({ source: exact(page), target: { kind: 'static' } });
    if (page !== '/') {
      const sinBarra = page.slice(0, -1);
      redirectRoutes.push({
        source: exact(sinBarra),
        target: { kind: 'redirect', statusCode: 301, targetUri: page },
      });
    }
  } else if (urlPath === '/404.html') {
    fileRoutes.push({ source: exact(urlPath), target: { kind: 'static' }, statusCode: 404 });
  } else {
    const target = urlPath.startsWith('/og/')
      ? { kind: 'static', cacheControl: CACHE.og }
      : { kind: 'static' };
    fileRoutes.push({ source: exact(urlPath), target });
  }
}

const manifest = {
  version: 1,
  routes: [
    { source: '^/.*$', target: { kind: 'headers' }, headers: SECURITY_HEADERS },
    { source: '^/_astro/.*$', target: { kind: 'static', cacheControl: CACHE.inmutable } },
    ...pageRoutes,
    ...fileRoutes,
    ...redirectRoutes,
    {
      source: '^/.*$',
      target: { kind: 'rewrite', targetUri: '/404.html' },
      statusCode: 404,
    },
  ],
  compute: {},
  staticAssets: 'static',
};

for (const route of manifest.routes) assertValidRegex(route.source);
validateHostingManifest(manifest);

writeFileSync(join(OUT, 'deployment-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write(
  `[amplify] .amplify/ listo: ${pageRoutes.length} páginas, ${fileRoutes.length} archivos, ` +
    `${redirectRoutes.length} redirecciones, ${manifest.routes.length} rutas.\n`,
);
