import { getCollection, type CollectionEntry } from 'astro:content';
import { WORDS_PER_MINUTE, type SeccionSlug } from '@/consts';
import { getTema } from '@/data/temas';
import { IDIOMAS, esIdioma, IDIOMA_ORIGINAL, type Idioma } from '@/i18n/idiomas';
import { ruta, type Alternas } from '@/i18n/rutas';

export type Articulo = CollectionEntry<'articulos'>;
export type Termino = CollectionEntry<'diccionario'>;
type Entrada = Articulo | Termino;

const isPublished = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const byNewest = (a: Articulo, b: Articulo) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

// Una traducción vive en `<lang>/<slug-traducido>.md`; el original, en la raíz de la colección.
export const idiomaDe = (e: { id: string }): Idioma => {
  const prefijo = e.id.split('/')[0];
  return e.id.includes('/') && esIdioma(prefijo) ? prefijo : IDIOMA_ORIGINAL;
};

/** Segmento de URL de la entrada en su idioma. */
export const slugDe = (e: { id: string }) => e.id.slice(e.id.indexOf('/') + 1);

/** Clave común a un original y sus traducciones: el id del original en español. */
export const claveDe = (e: Entrada): string => {
  if (idiomaDe(e) === IDIOMA_ORIGINAL) return e.id;
  if (!e.data.original) throw new Error(`La traducción ${e.id} no indica su original`);
  return e.data.original;
};

// Comprueba una vez que cada traducción apunta a un original que existe y que no hay dos
// traducciones del mismo texto en un idioma: un error aquí rompe la compilación, no la web.
const validar = <T extends Entrada>(todas: T[], coleccion: string): T[] => {
  const originales = new Set(todas.filter((e) => idiomaDe(e) === IDIOMA_ORIGINAL).map((e) => e.id));
  const vistas = new Set<string>();
  for (const e of todas) {
    const lang = idiomaDe(e);
    if (lang === IDIOMA_ORIGINAL) continue;
    const clave = claveDe(e);
    if (!originales.has(clave))
      throw new Error(`${coleccion}/${e.id}: original «${clave}» no existe`);
    if (vistas.has(`${lang}:${clave}`))
      throw new Error(`${coleccion}: «${clave}» traducido dos veces a ${lang}`);
    vistas.add(`${lang}:${clave}`);
  }
  return todas;
};

let articulosCache: Promise<Articulo[]> | undefined;
let terminosCache: Promise<Termino[]> | undefined;
const todosArticulos = () =>
  (articulosCache ??= getCollection('articulos', isPublished).then((t) => validar(t, 'articulos')));
const todosTerminos = () =>
  (terminosCache ??= getCollection('diccionario', isPublished).then((t) =>
    validar(t, 'diccionario'),
  ));

export const getArticulos = async (lang: Idioma, seccion?: SeccionSlug): Promise<Articulo[]> => {
  const all = await todosArticulos();
  return all
    .filter((a) => idiomaDe(a) === lang && (!seccion || a.data.seccion === seccion))
    .toSorted(byNewest);
};

export const getTerminos = async (lang: Idioma): Promise<Termino[]> => {
  const all = await todosTerminos();
  return all
    .filter((t) => idiomaDe(t) === lang)
    .toSorted((a, b) => a.data.title.localeCompare(b.data.title, lang));
};

/** Términos de un idioma a partir de claves del español (las de `terminos` y `relacionados`). */
export const terminosPorClave = async (lang: Idioma, claves: Array<{ id: string }>) => {
  const terminos = await getTerminos(lang);
  return claves.flatMap(({ id }) => terminos.find((t) => claveDe(t) === id) ?? []);
};

export const articuloUrl = (a: Articulo) => `${ruta(idiomaDe(a), a.data.seccion)}${slugDe(a)}/`;
export const terminoUrl = (t: Termino) => `${ruta(idiomaDe(t), 'diccionario')}${slugDe(t)}/`;
export const temaUrl = (lang: Idioma, clave: string) =>
  `${ruta(lang, 'temas')}${getTema(lang, clave).slug}/`;

/** La misma entrada en cada idioma en que existe (hreflang y selector de idioma). */
export const alternasDe = async (e: Entrada): Promise<Alternas> => {
  const clave = claveDe(e);
  const esArticulo = 'seccion' in e.data;
  const todas: Entrada[] = esArticulo ? await todosArticulos() : await todosTerminos();
  const alternas: Alternas = {};
  for (const lang of IDIOMAS) {
    const par = todas.find((x) => idiomaDe(x) === lang && claveDe(x) === clave);
    if (par)
      alternas[lang] = esArticulo ? articuloUrl(par as Articulo) : terminoUrl(par as Termino);
  }
  return alternas;
};

export const ultimaFecha = (data: { pubDate: Date; updatedDate?: Date | undefined }) =>
  data.updatedDate ?? data.pubDate;

export const contarPalabras = (body: string | undefined): number =>
  (body ?? '').trim().split(/\s+/).filter(Boolean).length;

export const tiempoLectura = (body: string | undefined): number =>
  Math.max(1, Math.round(contarPalabras(body) / WORDS_PER_MINUTE));

/**
 * Artículos relacionados por puntuación: mismo tema pesa más que términos
 * compartidos, y los términos más que las etiquetas. Desempata por fecha.
 */
export const getRelacionados = (actual: Articulo, todos: Articulo[], limite = 3): Articulo[] => {
  const terminos = new Set(actual.data.terminos.map((t) => t.id));
  const tags = new Set(actual.data.tags);
  return todos
    .filter((a) => a.id !== actual.id)
    .map((a) => {
      const score =
        (a.data.tema === actual.data.tema ? 5 : 0) +
        a.data.terminos.filter((t) => terminos.has(t.id)).length * 2 +
        a.data.tags.filter((t) => tags.has(t)).length;
      return { a, score };
    })
    .filter(({ score }) => score > 0)
    .toSorted((x, y) => y.score - x.score || byNewest(x.a, y.a))
    .slice(0, limite)
    .map(({ a }) => a);
};

/** Artículos que tratan un término (enlaces de vuelta desde el diccionario). */
export const getArticulosDeTermino = (clave: string, todos: Articulo[]) =>
  todos.filter((a) => a.data.terminos.some((t) => t.id === clave));

const FECHAS: Record<Idioma, Intl.DateTimeFormat> = {
  es: new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
  en: new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
  fr: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
};
export const formatFecha = (lang: Idioma, date: Date) => FECHAS[lang].format(date);
export const isoFecha = (date: Date) => date.toISOString().slice(0, 10);

/** Primera letra para agrupar el diccionario (sin tilde). */
export const inicial = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
