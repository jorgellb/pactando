import type { APIRoute } from 'astro';
import { SITE } from '@/consts';
import { AUTORA } from '@/data/autora';
import { CLAUSULAS } from '@/data/pacto';
import { temasDe } from '@/data/temas';
import { ruta, rutaRss } from '@/i18n/rutas';
import { articuloUrl, getArticulos, getTerminos, temaUrl, terminoUrl } from '@/lib/content';
import { PALETAS } from '@/estilo/paletas';
import { textosEstilo } from '@/estilo/textos';
import {
  getGuiasEstilo,
  guiaEstiloUrl,
  HERRAMIENTAS_ESTILO,
  herramientaUrl,
  HUB_ESTILO,
  paletaUrl,
} from '@/lib/estilo';
import { abs } from '@/lib/schema';

// llms.txt (https://llmstxt.org): mapa del sitio pensado para modelos de lenguaje.
// El original en español va completo; las traducciones, como secciones propias.
export const GET: APIRoute = async () => {
  const articulos = await getArticulos('es');
  const terminos = await getTerminos('es');
  const guias = articulos.filter((a) => a.data.seccion === 'guias');
  const diario = articulos.filter((a) => a.data.seccion === 'diario');
  const en = await getArticulos('en');
  const fr = await getArticulos('fr');
  const guiasEstilo = await getGuiasEstilo();

  const lineas = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} es una revista digital de moda en español, con traducción al inglés y al francés, centrada en el estilo boho chic, los tacones y el armario consciente. La escribe ${AUTORA.nombre}, aficionada a la moda. Publica guías de estilo, textos de opinión y un diccionario de moda bohemia.`,
    '',
    `Línea editorial (El Pacto): ${CLAUSULAS.es.map((c) => c.titulo.toLowerCase()).join('; ')}.`,
    '',
    '## Guías',
    '',
    ...guias.map((a) => `- [${a.data.title}](${abs(articuloUrl(a))}): ${a.data.description}`),
    '',
    '## Diario',
    '',
    ...diario.map((a) => `- [${a.data.title}](${abs(articuloUrl(a))}): ${a.data.description}`),
    '',
    '## Estilo personal',
    '',
    `Cinco guías con test para descubrir qué te favorece (orientativas, no una ciencia), y una ficha de estilo que se guarda en el navegador: ${abs(HUB_ESTILO)}`,
    '',
    ...guiasEstilo.map(
      (g) => `- [${g.data.title}](${abs(guiaEstiloUrl(g))}): ${g.data.description}`,
    ),
    ...HERRAMIENTAS_ESTILO.map(
      (h) => `- [${h.titulo}](${abs(herramientaUrl(h.slug))}): ${h.descripcion}`,
    ),
    '',
    'Las doce paletas de colorimetría, cada una con sus colores, maquillaje, tonos de pelo y armario cápsula:',
    '',
    ...PALETAS.map(
      (p) =>
        `- [Paleta ${p.nombre}](${abs(paletaUrl(p.id))}): ${textosEstilo('es').descripciones[p.id]}`,
    ),
    '',
    '## Diccionario bohemio',
    '',
    ...terminos.map((t) => `- [${t.data.title}](${abs(terminoUrl(t))}): ${t.data.definicion}`),
    '',
    '## Temas',
    '',
    ...temasDe('es').map(
      (t) => `- [${t.nombre}](${abs(temaUrl('es', t.clave))}): ${t.descripcion}`,
    ),
    '',
    '## English',
    '',
    `English translation of the magazine: ${abs(ruta('en', 'inicio'))}`,
    '',
    ...en.map((a) => `- [${a.data.title}](${abs(articuloUrl(a))}): ${a.data.description}`),
    '',
    '## Français',
    '',
    `Traduction française du magazine : ${abs(ruta('fr', 'inicio'))}`,
    '',
    ...fr.map((a) => `- [${a.data.title}](${abs(articuloUrl(a))}): ${a.data.description}`),
    '',
    '## Optional',
    '',
    `- [El Pacto](${abs(ruta('es', 'pacto'))}): la línea editorial completa de la revista.`,
    `- [${AUTORA.nombre}](${abs(ruta('es', 'autora'))}): quién escribe la revista.`,
    `- [RSS](${abs(rutaRss('es'))}): últimos textos publicados.`,
    `- [English dictionary](${abs(ruta('en', 'diccionario'))}) · [Dictionnaire en français](${abs(ruta('fr', 'diccionario'))})`,
    '',
  ];

  return new Response(lineas.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
