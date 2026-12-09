import type { APIRoute } from 'astro';
import { renderIcono } from '@/lib/og';

export const GET: APIRoute = () =>
  new Response(new Uint8Array(renderIcono(192)), { headers: { 'Content-Type': 'image/png' } });
