import { getCollection, type CollectionEntry } from 'astro:content';
import type { TemaClave } from '@/data/temas';
import { esHerramientaPruebalo, queEnlazan, type DestinoPruebalo } from '@/estilo/pruebalo';
import { ruta } from '@/i18n/rutas';
import { getArticulos } from '@/lib/content';

export type EntradaEstilo = CollectionEntry<'estilo'>;

/** Portada del apartado (fase 1, solo en español). */
export const HUB_ESTILO = ruta('es', 'estiloPersonal');

const publicada = ({ data }: EntradaEstilo) => import.meta.env.DEV || !data.draft;

/** Guías en español, en su orden de lectura. */
export const getGuiasEstilo = async (): Promise<EntradaEstilo[]> =>
  (await getCollection('estilo', (g) => !g.id.includes('/') && publicada(g))).toSorted(
    (a, b) => a.data.orden - b.data.orden,
  );

export const guiaEstiloUrl = (g: EntradaEstilo | string) =>
  `${HUB_ESTILO}${typeof g === 'string' ? g : g.id}/`;

/** Qué guía de estilo presentar desde cada tema de la revista. */
export const GUIA_POR_TEMA: Partial<Record<TemaClave, string>> = {
  'como-combinar': 'combinar-colores',
  'tacones-y-calzado': 'cuerpo-y-proporciones',
  'boho-chic': 'colorimetria',
};

/** Herramientas del apartado con página propia, en el orden en que se presentan. */
export const HERRAMIENTAS_ESTILO = [
  {
    slug: 'comprobador-de-color',
    titulo: '¿Me favorece este color?',
    descripcion:
      'Comprueba si el color de una prenda está en tu paleta: con una foto, con el cuentagotas o eligiéndolo a mano. Todo se hace en tu móvil.',
  },
  {
    slug: 'armario-capsula',
    titulo: 'Tu armario cápsula',
    descripcion:
      'Una lista de prendas básicas en los colores de tu paleta y pensada para tu silueta, con conjuntos que puedes probar y marcar como «ya lo tengo».',
  },
  {
    slug: 'prueba-con-tu-foto',
    titulo: 'La prueba de la tela con tu foto',
    descripcion:
      'Pon una foto tuya y prueba telas de cualquier paleta bajo la barbilla, de dos en dos. La foto no sale de tu dispositivo.',
  },
  {
    slug: 'mi-carta-de-estilo',
    titulo: 'Tu carta de estilo',
    descripcion:
      'Tu paleta, tu forma de cara, tu silueta y tus cortes en una tarjeta para guardar en el móvil, imprimir o compartir.',
  },
] as const;
export type HerramientaEstilo = (typeof HERRAMIENTAS_ESTILO)[number]['slug'];

export const herramientaUrl = (slug: HerramientaEstilo) => `${HUB_ESTILO}${slug}/`;
export const herramienta = (slug: HerramientaEstilo) =>
  HERRAMIENTAS_ESTILO.find((h) => h.slug === slug) ?? HERRAMIENTAS_ESTILO[0];

/** Página de una de las doce paletas. */
export const paletaUrl = (id: string) => `${HUB_ESTILO}paletas/${id}/`;

/** Una guía o herramienta lista para enlazarla desde la revista; undefined si no está publicada. */
export type DestinoResuelto = {
  destino: DestinoPruebalo;
  tipo: 'guia' | 'herramienta';
  titulo: string;
  descripcion: string;
  url: string;
};

export const resolverDestinos = async (
  destinos: readonly DestinoPruebalo[],
): Promise<DestinoResuelto[]> => {
  const guias = await getGuiasEstilo();
  return destinos.flatMap((d): DestinoResuelto[] => {
    if (esHerramientaPruebalo(d)) {
      const h = HERRAMIENTAS_ESTILO.find((x) => x.slug === d);
      if (!h) throw new Error(`«Pruébalo tú»: la herramienta ${d} no está en HERRAMIENTAS_ESTILO`);
      const { titulo, descripcion } = h;
      return [
        { destino: d, tipo: 'herramienta', titulo, descripcion, url: herramientaUrl(h.slug) },
      ];
    }
    const g = guias.find((x) => x.id === d);
    return g
      ? [
          {
            destino: d,
            tipo: 'guia',
            titulo: g.data.title,
            descripcion: g.data.description,
            url: guiaEstiloUrl(g),
          },
        ]
      : [];
  });
};

/** Artículos en español que llevan a alguno de estos destinos (para «En la revista»). */
export const articulosQueLlevanA = async (destinos: readonly DestinoPruebalo[], max = 3) =>
  queEnlazan(await getArticulos('es'), (a) => a.data.pruebalo, destinos, max);
