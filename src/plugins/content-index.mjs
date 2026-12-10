// Lectura ligera del frontmatter de las colecciones en tiempo de configuración.
// Astro aún no ha cargado `astro:content` cuando se evalúa astro.config, así que
// el autoenlazado del glosario, el `lastmod` y el hreflang del sitemap leen los archivos directamente.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { temasDe } from '../data/temas.ts';
import { IDIOMAS } from '../i18n/idiomas.ts';
import { alternasDe as alternasPagina, ruta, SEGMENTOS } from '../i18n/rutas.ts';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---/;

/** Entradas de un idioma: el original en la raíz de la colección, las traducciones en en/ y fr/. */
const readCollection = (base, lang) => {
  const dir = lang === 'es' ? base : join(base, lang);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith('_'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf8');
      const match = raw.match(FRONTMATTER);
      const data = match ? (parse(match[1]) ?? {}) : {};
      const slug = file.replace(/\.mdx?$/, '');
      return { lang, slug, clave: lang === 'es' ? slug : String(data.original ?? ''), data };
    })
    .filter((entry) => entry.data.draft !== true);
};

const toIsoDate = (value) => (value ? new Date(value).toISOString() : undefined);

/** @param {string} root ruta absoluta de la raíz del proyecto */
export const buildContentIndex = (root) => {
  const leer = (coleccion) =>
    IDIOMAS.flatMap((lang) => readCollection(join(root, 'src/content', coleccion), lang));
  const articulos = leer('articulos').map((a) =>
    Object.assign(a, { path: `${ruta(a.lang, a.data.seccion)}${a.slug}/` }),
  );
  const terminos = leer('diccionario').map((t) =>
    Object.assign(t, { path: `${ruta(t.lang, 'diccionario')}${t.slug}/` }),
  );
  const guiasEstilo = leer('estilo').map((g) =>
    Object.assign(g, { path: `${ruta(g.lang, 'estiloPersonal')}${g.slug}/` }),
  );

  /** @type {Map<string, string>} ruta → fecha ISO de última modificación */
  const lastmod = new Map();
  for (const { path, data } of [...articulos, ...terminos, ...guiasEstilo]) {
    lastmod.set(path, toIsoDate(data.updatedDate ?? data.pubDate));
  }

  /** @type {Map<string, Record<string, string>>} ruta → { idioma: ruta } de la misma página */
  const alternas = new Map();
  const registrar = (grupo) => {
    for (const path of Object.values(grupo)) alternas.set(path, grupo);
  };
  for (const pagina of ['inicio', ...Object.keys(SEGMENTOS)]) registrar(alternasPagina(pagina));
  for (const [i] of temasDe('es').entries()) {
    registrar(
      Object.fromEntries(
        IDIOMAS.map((lang) => [lang, `${ruta(lang, 'temas')}${temasDe(lang)[i].slug}/`]),
      ),
    );
  }
  for (const entradas of [articulos, terminos, guiasEstilo]) {
    const porClave = Map.groupBy(entradas, (e) => e.clave);
    for (const grupo of porClave.values()) {
      registrar(Object.fromEntries(grupo.map((e) => [e.lang, e.path])));
    }
  }

  /** Glosario por idioma: cada texto enlaza a los términos de su propio idioma. */
  const glosario = Object.fromEntries(
    IDIOMAS.map((lang) => [
      lang,
      terminos
        .filter((t) => t.lang === lang)
        .map(({ slug, clave, path, data }) => ({
          slug,
          clave,
          href: path,
          title: String(data.title ?? slug),
          definicion: String(data.definicion ?? ''),
          frases: [data.title, ...(data.sinonimos ?? [])].filter(Boolean).map(String),
          // Palabras que deben preceder al término para enlazarlo ("de ante", no "ante todo").
          enlaceTras: (data.enlaceTras ?? []).map(String),
        })),
    ]),
  );

  return { lastmod, alternas, glosario };
};
