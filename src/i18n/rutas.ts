// Rutas traducidas. Es la única tabla de URL del sitio: los enlaces, el hreflang, el sitemap
// y las imágenes Open Graph salen de aquí. Las carpetas de src/pages/en y src/pages/fr
// deben llamarse igual que estos segmentos (scripts/comprobar-enlaces.mjs lo vigila).
import { IDIOMAS, type Idioma } from './idiomas';

const PREFIJO: Record<Idioma, string> = { es: '', en: '/en', fr: '/fr' };

export const SEGMENTOS = {
  guias: { es: 'guias', en: 'guides', fr: 'guides' },
  diario: { es: 'diario', en: 'journal', fr: 'journal' },
  temas: { es: 'temas', en: 'topics', fr: 'themes' },
  diccionario: { es: 'diccionario', en: 'dictionary', fr: 'dictionnaire' },
  pacto: { es: 'el-pacto', en: 'the-pact', fr: 'le-pacte' },
  autora: { es: 'ana-belen', en: 'ana-belen', fr: 'ana-belen' },
  contacto: { es: 'contacto', en: 'contact', fr: 'contact' },
  avisoLegal: { es: 'aviso-legal', en: 'legal-notice', fr: 'mentions-legales' },
  privacidad: { es: 'privacidad', en: 'privacy', fr: 'confidentialite' },
  cookies: { es: 'cookies', en: 'cookies', fr: 'cookies' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type Pagina = 'inicio' | keyof typeof SEGMENTOS;
export type Alternas = Partial<Record<Idioma, string>>;

/** Ruta de una página fija en un idioma, con barra final: ruta('en', 'pacto') → /en/the-pact/ */
export const ruta = (lang: Idioma, pagina: Pagina): string =>
  pagina === 'inicio' ? `${PREFIJO[lang]}/` : `${PREFIJO[lang]}/${SEGMENTOS[pagina][lang]}/`;

export const rutaRss = (lang: Idioma) => `${PREFIJO[lang]}/rss.xml`;

/** La misma página fija en los tres idiomas (para hreflang y el selector de idioma). */
export const alternasDe = (pagina: Pagina): Alternas =>
  Object.fromEntries(IDIOMAS.map((lang) => [lang, ruta(lang, pagina)]));

/** Imagen Open Graph de una ruta: /guias/x/ → /og/guias/x.png; portada → /og/inicio.png. */
export const ogDe = (path: string) =>
  path === '/' ? '/og/inicio.png' : `/og${path.replace(/\/$/, '')}.png`;
