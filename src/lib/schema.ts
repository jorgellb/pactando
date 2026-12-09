// Datos estructurados schema.org en un único @graph por página.
// Las entidades globales (Organization, WebSite, Person) tienen @id estables
// para que Google y los motores de IA las reconozcan como la misma entidad.
import { SITE } from '@/consts';
import { AUTORA } from '@/data/autora';

export const abs = (path: string) => new URL(path, SITE.url).href;

export const IDS = {
  organization: `${SITE.url}/#organization`,
  website: `${SITE.url}/#website`,
  autora: abs(`${AUTORA.url}#person`),
  logo: `${SITE.url}/#logo`,
  diccionario: abs('/diccionario/#set'),
} as const;

type Thing = Record<string, unknown>;

export const organizationSchema = (): Thing => ({
  '@type': 'Organization',
  '@id': IDS.organization,
  name: SITE.name,
  url: `${SITE.url}/`,
  description: SITE.description,
  foundingDate: SITE.foundingDate,
  logo: {
    '@type': 'ImageObject',
    '@id': IDS.logo,
    url: abs('/logo.png'),
    width: 512,
    height: 512,
    caption: SITE.name,
  },
  image: { '@id': IDS.logo },
  founder: { '@id': IDS.autora },
  ...(SITE.email ? { email: SITE.email } : {}),
  ...(SITE.social.length ? { sameAs: SITE.social.map((s) => s.url) } : {}),
});

export const websiteSchema = (): Thing => ({
  '@type': 'WebSite',
  '@id': IDS.website,
  url: `${SITE.url}/`,
  name: SITE.name,
  alternateName: SITE.shortName,
  description: SITE.description,
  inLanguage: SITE.lang,
  publisher: { '@id': IDS.organization },
});

export const autoraSchema = (): Thing => ({
  '@type': 'Person',
  '@id': IDS.autora,
  name: AUTORA.nombre,
  url: abs(AUTORA.url),
  jobTitle: AUTORA.rol,
  description: AUTORA.bioCorta,
  knowsAbout: AUTORA.sabeDe,
  worksFor: { '@id': IDS.organization },
  ...(AUTORA.sameAs.length ? { sameAs: AUTORA.sameAs } : {}),
});

export type Crumb = { name: string; path: string };

export const breadcrumbSchema = (crumbs: Crumb[], pageUrl: string): Thing => ({
  '@type': 'BreadcrumbList',
  '@id': `${pageUrl}#breadcrumb`,
  itemListElement: crumbs.map((crumb, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: crumb.name,
    item: abs(crumb.path),
  })),
});

type WebPageInput = {
  type?: string | string[];
  url: string;
  title: string;
  description: string;
  image?: string | undefined;
  datePublished?: string | undefined;
  dateModified?: string | undefined;
  hasBreadcrumb?: boolean;
  extra?: Thing;
};

export const webPageSchema = ({
  type = 'WebPage',
  url,
  title,
  description,
  image,
  datePublished,
  dateModified,
  hasBreadcrumb = true,
  extra = {},
}: WebPageInput): Thing => ({
  '@type': type,
  '@id': `${url}#webpage`,
  url,
  name: title,
  description,
  inLanguage: SITE.lang,
  isPartOf: { '@id': IDS.website },
  ...(image
    ? { primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 } }
    : {}),
  ...(datePublished ? { datePublished } : {}),
  ...(dateModified ? { dateModified } : {}),
  ...(hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  ...extra,
});

export const itemListSchema = (
  url: string,
  items: Array<{ name: string; path: string }>,
  id = 'itemlist',
): Thing => ({
  '@type': 'ItemList',
  '@id': `${url}#${id}`,
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: abs(item.path),
  })),
});

export const faqSchema = (url: string, faq: Array<{ pregunta: string; respuesta: string }>) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.pregunta,
    acceptedAnswer: { '@type': 'Answer', text: item.respuesta },
  })),
});

export const graph = (...nodes: Array<Thing | false | null | undefined>) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean),
});

/** JSON seguro para incrustar en <script>: evita cerrar la etiqueta desde el contenido. */
export const serializeJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
