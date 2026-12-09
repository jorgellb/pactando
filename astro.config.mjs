// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig, passthroughImageService } from 'astro/config';
import amplify from '@aws-amplifygen3/adapter-astro';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { buildContentIndex } from './src/plugins/content-index.mjs';
import { rehypeGlosario } from './src/plugins/rehype-glosario.mjs';

const SITE = 'https://pactandoconlamoda.com';
const root = fileURLToPath(new URL('.', import.meta.url));
const { lastmod, glosario } = buildContentIndex(root);

/** Páginas que no aportan nada a Google: fuera del sitemap (y con noindex en la página). */
const NO_SITEMAP = ['/aviso-legal/', '/privacidad/', '/cookies/', '/404/'];

export default defineConfig({
  site: SITE,
  // Sitio 100 % estático; el adaptador empaqueta la salida en .amplify/ para Amplify Hosting Gen 3.
  output: 'static',
  adapter: amplify(),
  // No usamos <Image>: sin optimizador de imágenes no hace falta cómputo en Amplify.
  image: { service: passthroughImageService() },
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
      filter: (page) => !NO_SITEMAP.some((path) => page.endsWith(path)),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const date = lastmod.get(path);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
