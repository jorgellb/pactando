// getStaticPaths compartidos por las páginas de cada idioma (src/pages, src/pages/en, src/pages/fr).
import { temasDe } from '@/data/temas';
import type { Idioma } from '@/i18n/idiomas';
import { SEGMENTOS } from '@/i18n/rutas';
import { getArticulos, getTerminos, slugDe } from '@/lib/content';

export const rutasArticulos = async (lang: Idioma) => {
  const todos = await getArticulos(lang);
  return todos.map((articulo) => ({
    params: { seccion: SEGMENTOS[articulo.data.seccion][lang], slug: slugDe(articulo) },
    props: { articulo, todos },
  }));
};

export const rutasTemas = (lang: Idioma) =>
  temasDe(lang).map((tema) => ({
    params: { tema: tema.slug },
    props: { lang, clave: tema.clave },
  }));

export const rutasTerminos = async (lang: Idioma) => {
  const terminos = await getTerminos(lang);
  return terminos.map((termino, i) => ({
    params: { slug: slugDe(termino) },
    props: { termino, anterior: terminos[i - 1], siguiente: terminos[i + 1] },
  }));
};
