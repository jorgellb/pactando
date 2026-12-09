import { getCollection, type CollectionEntry } from 'astro:content';
import { WORDS_PER_MINUTE, type SeccionSlug } from '@/consts';

export type Articulo = CollectionEntry<'articulos'>;
export type Termino = CollectionEntry<'diccionario'>;

const isPublished = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const byNewest = (a: Articulo, b: Articulo) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export const getArticulos = async (seccion?: SeccionSlug): Promise<Articulo[]> => {
  const all = await getCollection('articulos', isPublished);
  return all.filter((a) => !seccion || a.data.seccion === seccion).toSorted(byNewest);
};

export const getTerminos = async (): Promise<Termino[]> => {
  const all = await getCollection('diccionario', isPublished);
  return all.toSorted((a, b) => a.data.title.localeCompare(b.data.title, 'es'));
};

export const articuloUrl = (a: Articulo) => `/${a.data.seccion}/${a.id}/`;
export const terminoUrl = (t: Termino | { id: string }) => `/diccionario/${t.id}/`;
export const temaUrl = (slug: string) => `/temas/${slug}/`;

export const ultimaFecha = (data: { pubDate: Date; updatedDate?: Date | undefined }) =>
  data.updatedDate ?? data.pubDate;

export const tiempoLectura = (body: string | undefined): number => {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

export const contarPalabras = (body: string | undefined): number =>
  (body ?? '').trim().split(/\s+/).filter(Boolean).length;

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
export const getArticulosDeTermino = (slug: string, todos: Articulo[]) =>
  todos.filter((a) => a.data.terminos.some((t) => t.id === slug));

const fechaLarga = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
export const formatFecha = (date: Date) => fechaLarga.format(date);
export const isoFecha = (date: Date) => date.toISOString().slice(0, 10);

/** Primera letra para agrupar el diccionario (sin tilde). */
export const inicial = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
