import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/consts';
import { AUTORA } from '@/data/autora';
import { getTema } from '@/data/temas';
import { META_IDIOMA, type Idioma } from '@/i18n/idiomas';
import { articuloUrl, getArticulos } from '@/lib/content';

/** Un canal RSS por idioma: /rss.xml, /en/rss.xml y /fr/rss.xml. */
export const canalRss = async (lang: Idioma, context: APIContext) => {
  const articulos = await getArticulos(lang);
  return rss({
    title: SITE.name,
    description: SITE.textos[lang].description,
    site: context.site ?? SITE.url,
    trailingSlash: true,
    customData: `<language>${META_IDIOMA[lang].rss}</language>`,
    items: articulos.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      link: articuloUrl(a),
      pubDate: a.data.pubDate,
      author: AUTORA.nombre,
      categories: [getTema(lang, a.data.tema).nombre, ...a.data.tags],
    })),
  });
};
