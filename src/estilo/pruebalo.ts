// «Pruébalo tú»: a qué guía o herramienta de Estilo personal lleva cada artículo de la revista,
// y, al revés, qué artículos enseñar desde una guía, una herramienta o una paleta.
// Módulo puro: lo usan el esquema de contenido, las vistas y los tests.

/** Guías del apartado (sus claves son los nombres de archivo de src/content/estilo). */
const GUIAS = [
  'colorimetria',
  'combinar-colores',
  'cuerpo-y-proporciones',
  'forma-de-cara',
  'pelo',
] as const;

/** Herramientas con página propia (las mismas que HERRAMIENTAS_ESTILO en lib/estilo). */
const HERRAMIENTAS = [
  'comprobador-de-color',
  'armario-capsula',
  'prueba-con-tu-foto',
  'mi-carta-de-estilo',
] as const;

export const DESTINOS_PRUEBALO = [...GUIAS, ...HERRAMIENTAS] as const;
export type DestinoPruebalo = (typeof DESTINOS_PRUEBALO)[number];
export type HerramientaPruebalo = (typeof HERRAMIENTAS)[number];

export const esHerramientaPruebalo = (d: string): d is HerramientaPruebalo =>
  (HERRAMIENTAS as readonly string[]).includes(d);

/** Los elementos que apuntan a alguno de los destinos buscados, en su orden y hasta `max`. */
export const queEnlazan = <T>(
  items: readonly T[],
  destinosDe: (item: T) => readonly string[],
  buscados: readonly string[],
  max = 3,
): T[] => items.filter((x) => destinosDe(x).some((d) => buscados.includes(d))).slice(0, max);
