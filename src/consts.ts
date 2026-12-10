import type { Idioma } from '@/i18n/idiomas';

export const SITE = {
  name: 'Pactando con la Moda',
  shortName: 'Pactando',
  url: 'https://pactandoconlamoda.com',
  foundingDate: '2026-11-01',
  // Rellena estos datos cuando existan: alimentan Organization.sameAs y el pie.
  email: 'info@pactandoconlamoda.com',
  social: [] as Array<{ name: string; url: string }>,
  textos: {
    es: {
      tagline: 'Revista de moda boho chic',
      description:
        'Revista de moda boho chic: guías de estilo, cómo combinar tacones, tejidos naturales y un diccionario bohemio para vestir con intención.',
    },
    en: {
      tagline: 'A boho chic fashion magazine',
      description:
        'A boho chic fashion magazine: style guides, how to wear heels, natural fabrics and a bohemian dictionary for dressing with intention.',
    },
    fr: {
      tagline: 'Magazine de mode bohème chic',
      description:
        'Magazine de mode bohème chic : guides de style, comment porter les talons, matières naturelles et un dictionnaire bohème pour s’habiller avec intention.',
    },
  } satisfies Record<Idioma, { tagline: string; description: string }>,
} as const;

/** Secciones de la revista: las claves son las del español, comunes a las traducciones. */
export const SECCIONES = {
  guias: {
    es: {
      nombre: 'Guías',
      singular: 'Guía',
      descripcion:
        'Guías de estilo boho chic paso a paso: qué ponerte, cómo combinarlo y cómo cuidarlo para que te dure años.',
    },
    en: {
      nombre: 'Guides',
      singular: 'Guide',
      descripcion:
        'Step-by-step boho chic style guides: what to wear, how to put it together and how to care for it so it lasts for years.',
    },
    fr: {
      nombre: 'Guides',
      singular: 'Guide',
      descripcion:
        'Des guides de style bohème chic pas à pas : quoi porter, comment l’associer et comment l’entretenir pour qu’il dure des années.',
    },
  },
  diario: {
    es: {
      nombre: 'Diario',
      singular: 'Diario',
      descripcion:
        'El diario de Ana Belén: opinión, tendencias con criterio y reflexiones sobre cómo nos vestimos.',
    },
    en: {
      nombre: 'Journal',
      singular: 'Journal',
      descripcion:
        'Ana Belén’s journal: opinion, trends seen with a critical eye and reflections on the way we dress.',
    },
    fr: {
      nombre: 'Journal',
      singular: 'Journal',
      descripcion:
        'Le journal d’Ana Belén : des avis, des tendances passées au crible et des réflexions sur notre façon de nous habiller.',
    },
  },
} as const satisfies Record<
  string,
  Record<Idioma, { nombre: string; singular: string; descripcion: string }>
>;

export type SeccionSlug = keyof typeof SECCIONES;

/** Palabras por minuto para estimar el tiempo de lectura (aproximación válida en es, en y fr). */
export const WORDS_PER_MINUTE = 220;

/**
 * Datos del titular para el aviso legal (LSSI-CE, art. 10). El domicilio queda vacío a
 * petición del titular: la línea solo aparece si algún día se rellena.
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
