// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { buildContentIndex } from './src/plugins/content-index.mjs';
import { rehypeGlosario } from './src/plugins/rehype-glosario.mjs';
import { META_IDIOMA } from './src/i18n/idiomas.ts';
import { alternasDe } from './src/i18n/rutas.ts';

const SITE = 'https://pactandoconlamoda.com';
const root = fileURLToPath(new URL('.', import.meta.url));
const { lastmod, alternas, glosario } = buildContentIndex(root);

/** Páginas que no aportan nada a Google: fuera del sitemap (y con noindex en la página). */
const NO_SITEMAP = new Set([
  '/404/',
  .../** @type {const} */ (['avisoLegal', 'privacidad', 'cookies']).flatMap((p) =>
    Object.values(alternasDe(p)),
  ),
]);

export default defineConfig({
  site: SITE,
  // Sitio 100 % estático. scripts/amplify-output.mjs empaqueta dist/ en .amplify/ (Amplify Gen 3).
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  markdown: {
    // Astro 7 usa Sätteri por defecto; el enlazado del glosario es un plugin rehype,
    // así que el contenido se procesa con la canalización unified (remark/rehype).
    processor: unified({ rehypePlugins: [[rehypeGlosario, { glosario }]] }),
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !NO_SITEMAP.has(new URL(page).pathname),
      // hreflang en el sitemap: cada URL lista sus versiones en los otros idiomas.
      serialize(item) {
        const path = new URL(item.url).pathname;
        const date = lastmod.get(path);
        const grupo = alternas.get(path);
        const links = grupo
          ? Object.entries(grupo).map(([lang, ruta]) => ({
              lang: META_IDIOMA[/** @type {keyof typeof META_IDIOMA} */ (lang)].hreflang,
              url: new URL(ruta, SITE).href,
            }))
          : undefined;
        return { ...item, ...(date ? { lastmod: date } : {}), ...(links ? { links } : {}) };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
