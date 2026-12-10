import type { APIRoute } from 'astro';
import { SITE } from '@/consts';

export const GET: APIRoute = () =>
  Response.json({
    name: SITE.name,
    short_name: SITE.shortName,
    description: SITE.textos.es.description,
    lang: 'es-ES',
    start_url: '/',
    display: 'browser',
    background_color: '#F7EAE2',
    theme_color: '#232B5E',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
  });
