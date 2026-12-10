// Idiomas de la revista. El español es el original y vive en la raíz; las traducciones,
// bajo /en/ y /fr/, con las rutas traducidas (ver rutas.ts).
export const IDIOMAS = ['es', 'en', 'fr'] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const IDIOMA_ORIGINAL: Idioma = 'es';

export const META_IDIOMA: Record<
  Idioma,
  { hreflang: string; html: string; og: string; rss: string; nombre: string; corto: string }
> = {
  es: { hreflang: 'es', html: 'es-ES', og: 'es_ES', rss: 'es-es', nombre: 'Español', corto: 'ES' },
  en: { hreflang: 'en', html: 'en', og: 'en_US', rss: 'en-us', nombre: 'English', corto: 'EN' },
  fr: { hreflang: 'fr', html: 'fr-FR', og: 'fr_FR', rss: 'fr-fr', nombre: 'Français', corto: 'FR' },
};

export const esIdioma = (valor: unknown): valor is Idioma =>
  typeof valor === 'string' && (IDIOMAS as readonly string[]).includes(valor);

/** Idioma de una ruta del sitio: /en/… → en, /fr/… → fr, el resto → es. */
export const idiomaDeRuta = (path: string): Idioma => {
  const primero = path.split('/')[1];
  return esIdioma(primero) && primero !== IDIOMA_ORIGINAL ? primero : IDIOMA_ORIGINAL;
};
