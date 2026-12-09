import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '@/consts';
import { AUTORA } from '@/data/autora';
import { getTema } from '@/data/temas';
import { articuloUrl, getArticulos } from '@/lib/content';

export const GET: APIRoute = async (context) => {
  const articulos = await getArticulos();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    trailingSlash: true,
    customData: `<language>es-es</language>`,
    items: articulos.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      link: articuloUrl(a),
      pubDate: a.data.pubDate,
      author: AUTORA.nombre,
      categories: [getTema(a.data.tema).nombre, ...a.data.tags],
    })),
  });
};
