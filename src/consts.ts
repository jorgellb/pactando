export const SITE = {
  name: 'Pactando con la Moda',
  shortName: 'Pactando',
  url: 'https://pactandoconlamoda.com',
  locale: 'es_ES',
  lang: 'es-ES',
  tagline: 'Revista de moda boho chic',
  description:
    'Revista de moda boho chic: guías de estilo, cómo combinar tacones, tejidos naturales y un diccionario bohemio para vestir con intención.',
  foundingDate: '2026-11-01',
  // Rellena estos datos cuando existan: alimentan Organization.sameAs y el pie.
  email: 'info@pactandoconlamoda.com',
  social: [] as Array<{ name: string; url: string }>,
} as const;

export const NAV = [
  { href: '/guias/', label: 'Guías' },
  { href: '/diario/', label: 'Diario' },
  { href: '/temas/', label: 'Temas' },
  { href: '/diccionario/', label: 'Diccionario' },
  { href: '/el-pacto/', label: 'El Pacto' },
] as const;

export const SECCIONES = {
  guias: {
    slug: 'guias',
    nombre: 'Guías',
    singular: 'Guía',
    descripcion:
      'Guías de estilo boho chic paso a paso: qué ponerte, cómo combinarlo y cómo cuidarlo para que te dure años.',
  },
  diario: {
    slug: 'diario',
    nombre: 'Diario',
    singular: 'Diario',
    descripcion:
      'El diario de Ana Belén: opinión, tendencias con criterio y reflexiones sobre cómo nos vestimos.',
  },
} as const;

export type SeccionSlug = keyof typeof SECCIONES;

/** Palabras por minuto para estimar el tiempo de lectura en español. */
export const WORDS_PER_MINUTE = 220;

/**
 * Datos del titular para el aviso legal (LSSI-CE, art. 10). Obligatorios en España
 * antes de publicar: rellénalos con los datos reales del responsable del sitio.
 */
export const LEGAL = {
  titular: 'Ana Belén',
  nif: '33352381N',
  domicilio: '',
  email: 'info@pactandoconlamoda.com',
  actualizado: '2026-12-09',
} as const;

/**
 * Consentimiento de cookies. Sube `version` cuando cambien las categorías o las herramientas
 * para volver a preguntar; la AEPD recomienda renovarlo como mucho cada 24 meses.
 */
export const CONSENTIMIENTO = { version: 1, meses: 24 } as const;
