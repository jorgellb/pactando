import type { Idioma } from '@/i18n/idiomas';

// Datos de la autora. Solo información real: amplíala con Ana Belén
// (foto, redes, ciudad, trayectoria) cuando ella la quiera compartir.
// Las traducciones dicen lo mismo que el original, ni una palabra más.
export const AUTORA = {
  slug: 'ana-belen',
  nombre: 'Ana Belén',
  // Perfiles públicos (Instagram, Pinterest…). Refuerzan la autoría ante Google.
  sameAs: [] as string[],
  textos: {
    es: {
      rol: 'Autora y editora de Pactando con la Moda',
      bioCorta:
        'Aficionada a la moda de las que se lo prueban todo. Enamorada del boho chic y de los tacones, escribe sobre cómo vestir con intención.',
      sabeDe: [
        'Boho chic',
        'Moda bohemia',
        'Tacones',
        'Calzado de mujer',
        'Cómo combinar prendas',
        'Tejidos naturales',
      ],
    },
    en: {
      rol: 'Author and editor of Pactando con la Moda',
      bioCorta:
        'A fashion lover of the try-everything-on kind. Smitten with boho chic and with heels, she writes about dressing with intention.',
      sabeDe: [
        'Boho chic',
        'Bohemian fashion',
        'Heels',
        'Women’s shoes',
        'How to style outfits',
        'Natural fabrics',
      ],
    },
    fr: {
      rol: 'Autrice et rédactrice de Pactando con la Moda',
      bioCorta:
        'Passionnée de mode, de celles qui essaient tout. Amoureuse du bohème chic et des talons, elle écrit sur l’art de s’habiller avec intention.',
      sabeDe: [
        'Bohème chic',
        'Mode bohème',
        'Talons',
        'Chaussures pour femme',
        'Associer ses vêtements',
        'Matières naturelles',
      ],
    },
  } satisfies Record<Idioma, { rol: string; bioCorta: string; sabeDe: string[] }>,
} as const;

export const autoraDe = (lang: Idioma) => AUTORA.textos[lang];
