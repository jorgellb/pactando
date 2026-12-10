// Comprueba el sitio compilado (dist/): cada enlace interno lleva a un archivo que existe y
// cada grupo hreflang es recíproco (si A dice que B es su versión inglesa, B dice lo mismo de A).
// Con rutas traducidas, una carpeta mal nombrada en src/pages/en o src/pages/fr se ve aquí.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const SITIO = 'https://pactandoconlamoda.com';

const paginas = [];
const recorrer = (dir) => {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else if (nombre.endsWith('.html')) paginas.push(ruta);
  }
};
recorrer(DIST);

const existe = (path) => {
  const limpio = decodeURIComponent(path.split(/[?#]/)[0]);
  const destino = join(DIST, limpio);
  if (limpio.endsWith('/')) return existsSync(join(destino, 'index.html'));
  return existsSync(destino);
};

const rutaDe = (archivo) => `/${archivo.slice(DIST.length).replace(/index\.html$/, '')}`;
const problemas = [];
const hreflang = new Map();

for (const archivo of paginas) {
  const html = readFileSync(archivo, 'utf8');
  const aqui = rutaDe(archivo);
  // href y src, más las imágenes de og:image / twitter:image (van en content="…").
  for (const [, attr, valor] of html.matchAll(
    /\s(href|src|content)="((?:https:\/\/pactandoconlamoda\.com)?\/[^"]*)"/g,
  )) {
    let path = valor;
    if (path.startsWith(SITIO)) path = path.slice(SITIO.length) || '/';
    if (!path.startsWith('/') || path.startsWith('//')) continue;
    if (!existe(path)) problemas.push(`${aqui}: ${attr} roto → ${valor}`);
  }
  const grupo = {};
  for (const [, lang, href] of html.matchAll(
    /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g,
  )) {
    grupo[lang] = href.slice(SITIO.length);
  }
  if (Object.keys(grupo).length) hreflang.set(aqui, grupo);
}

for (const [aqui, grupo] of hreflang) {
  if (aqui === '/404.html') continue;
  const propias = Object.entries(grupo).filter(([lang]) => lang !== 'x-default');
  if (!propias.some(([, href]) => href === aqui)) problemas.push(`${aqui}: hreflang sin sí misma`);
  for (const [lang, href] of propias) {
    const otro = hreflang.get(href);
    if (!otro) {
      problemas.push(`${aqui}: hreflang ${lang} → ${href} no tiene hreflang`);
      continue;
    }
    for (const [l, h] of propias) {
      if (otro[l] !== h) problemas.push(`${aqui}: hreflang no recíproco con ${href} (${l})`);
    }
  }
}

if (problemas.length) {
  console.error(problemas.slice(0, 60).join('\n'));
  console.error(`\n${problemas.length} problemas en ${paginas.length} páginas.`);
  process.exit(1);
}
process.stdout.write(`Enlaces y hreflang correctos en ${paginas.length} páginas.\n`);
