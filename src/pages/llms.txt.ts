import type { APIRoute } from 'astro';
import { SITE } from '@/consts';
import { AUTORA } from '@/data/autora';
import { CLAUSULAS } from '@/data/pacto';
import { TEMAS } from '@/data/temas';
import { articuloUrl, getArticulos, getTerminos, terminoUrl } from '@/lib/content';
import { abs } from '@/lib/schema';

// llms.txt (https://llmstxt.org): mapa del sitio pensado para modelos de lenguaje.
export const GET: APIRoute = async () => {
  const articulos = await getArticulos();
  const terminos = await getTerminos();
  const guias = articulos.filter((a) => a.data.seccion === 'guias');
  const diario = articulos.filter((a) => a.data.seccion === 'diario');

  const lineas = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} es una revista digital de moda en español centrada en el estilo boho chic, los tacones y el armario consciente. La escribe ${AUTORA.nombre}, aficionada a la moda. Publica guías de estilo, textos de opinión y un diccionario de moda bohemia.`,
    '',
    `Línea editorial (El Pacto): ${CLAUSULAS.map((c) => c.titulo.toLowerCase()).join('; ')}.`,
    '',
    '## Guías',
    '',
    ...guias.map((a) => `- [${a.data.title}](${abs(articuloUrl(a))}): ${a.data.description}`),
    '',
    '## Diario',
    '',
    ...diario.map((a) => `- [${a.data.title}](${abs(articuloUrl(a))}): ${a.data.description}`),
    '',
    '## Diccionario bohemio',
    '',
    ...terminos.map((t) => `- [${t.data.title}](${abs(terminoUrl(t))}): ${t.data.definicion}`),
    '',
    '## Temas',
    '',
    ...TEMAS.map((t) => `- [${t.nombre}](${abs(`/temas/${t.slug}/`)}): ${t.descripcion}`),
    '',
    '## Optional',
    '',
    `- [El Pacto](${abs('/el-pacto/')}): la línea editorial completa de la revista.`,
    `- [${AUTORA.nombre}](${abs(AUTORA.url)}): quién escribe la revista.`,
    `- [RSS](${abs('/rss.xml')}): últimos textos publicados.`,
    '',
  ];

  return new Response(lineas.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
