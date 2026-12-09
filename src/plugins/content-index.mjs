// Lectura ligera del frontmatter de las colecciones en tiempo de configuración.
// Astro aún no ha cargado `astro:content` cuando se evalúa astro.config, así que
// el autoenlazado del glosario y el `lastmod` del sitemap leen los archivos directamente.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---/;

const readCollection = (dir) =>
  readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith('_'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf8');
      const match = raw.match(FRONTMATTER);
      const data = match ? (parse(match[1]) ?? {}) : {};
      return { slug: file.replace(/\.mdx?$/, ''), data };
    })
    .filter((entry) => entry.data.draft !== true);

const toIsoDate = (value) => (value ? new Date(value).toISOString() : undefined);

/** @param {string} root ruta absoluta de la raíz del proyecto */
export const buildContentIndex = (root) => {
  const articulos = readCollection(join(root, 'src/content/articulos'));
  const terminos = readCollection(join(root, 'src/content/diccionario'));

  /** @type {Map<string, string>} ruta → fecha ISO de última modificación */
  const lastmod = new Map();
  for (const { slug, data } of articulos) {
    lastmod.set(`/${data.seccion}/${slug}/`, toIsoDate(data.updatedDate ?? data.pubDate));
  }
  for (const { slug, data } of terminos) {
    lastmod.set(`/diccionario/${slug}/`, toIsoDate(data.updatedDate ?? data.pubDate));
  }

  const glosario = terminos.map(({ slug, data }) => ({
    slug,
    href: `/diccionario/${slug}/`,
    title: String(data.title ?? slug),
    definicion: String(data.definicion ?? ''),
    frases: [data.title, ...(data.sinonimos ?? [])].filter(Boolean).map(String),
    // Palabras que deben preceder al término para enlazarlo ("de ante", no "ante todo").
    enlaceTras: (data.enlaceTras ?? []).map(String),
  }));

  return { lastmod, glosario };
};
