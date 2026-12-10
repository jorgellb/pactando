import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/consts';
import { AUTORA } from '@/data/autora';
import { getTema } from '@/data/temas';
import { META_IDIOMA, type Idioma } from '@/i18n/idiomas';
import { articuloUrl, getArticulos } from '@/lib/content';
import { getGuiasEstilo, guiaEstiloUrl } from '@/lib/estilo';
import { textosEstilo } from '@/estilo/textos';

/**
 * Un canal RSS por idioma: /rss.xml, /en/rss.xml y /fr/rss.xml. El español incluye además las
 * guías de «Estilo personal» (fase 1, solo en español), mezcladas por fecha con los artículos.
 */
export const canalRss = async (lang: Idioma, context: APIContext) => {
  const articulos = (await getArticulos(lang)).map((a) => ({
    title: a.data.title,
    description: a.data.description,
    link: articuloUrl(a),
    pubDate: a.data.pubDate,
    author: AUTORA.nombre,
    categories: [getTema(lang, a.data.tema).nombre, ...a.data.tags],
  }));
  const seccion = textosEstilo('es').seccion;
  const guias =
    lang === 'es'
      ? (await getGuiasEstilo()).map((g) => ({
          title: g.data.title,
          description: g.data.description,
          link: guiaEstiloUrl(g),
          pubDate: g.data.pubDate,
          author: AUTORA.nombre,
          categories: [seccion, ...g.data.tags],
        }))
      : [];
  return rss({
    title: SITE.name,
    description: SITE.textos[lang].description,
    site: context.site ?? SITE.url,
    trailingSlash: true,
    customData: `<language>${META_IDIOMA[lang].rss}</language>`,
    items: [...articulos, ...guias].toSorted((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
};
