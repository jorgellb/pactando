import type { APIRoute, GetStaticPaths } from 'astro';
import { SECCIONES } from '@/consts';
import { AUTORA } from '@/data/autora';
import { TEMAS, getTema } from '@/data/temas';
import { getArticulos, getTerminos } from '@/lib/content';
import { renderOg, type OgInput } from '@/lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const articulos = await getArticulos();
  const terminos = await getTerminos();

  const paginas: Array<{ ruta: string } & OgInput> = [
    {
      ruta: 'inicio',
      titulo: 'Moda boho chic con intención',
      eyebrow: 'Revista de moda',
      seed: 'pactando-con-la-moda',
    },
    {
      ruta: 'guias',
      titulo: 'Guías de estilo boho chic',
      eyebrow: 'Guías',
      seed: '/guias/',
      paleta: 'ciruela',
    },
    {
      ruta: 'diario',
      titulo: 'El diario',
      eyebrow: 'Opinión y tendencias',
      seed: '/diario/',
      paleta: 'azafran',
    },
    {
      ruta: 'diccionario',
      titulo: 'Diccionario bohemio',
      eyebrow: `${terminos.length} términos de moda boho`,
      seed: '/diccionario/',
      paleta: 'salvia',
    },
    {
      ruta: 'el-pacto',
      titulo: 'El Pacto',
      eyebrow: 'Nuestra línea editorial',
      seed: '/el-pacto/',
      paleta: 'ciruela',
    },
    {
      ruta: 'ana-belen',
      titulo: AUTORA.nombre,
      eyebrow: 'La autora',
      seed: 'ana-belen',
      paleta: 'ciruela',
    },
    ...TEMAS.map((t) => ({
      ruta: `temas/${t.slug}`,
      titulo: t.nombre,
      eyebrow: 'Tema',
      seed: `/temas/${t.slug}/`,
      paleta: t.paleta,
    })),
    ...articulos.map((a) => ({
      ruta: `${a.data.seccion}/${a.id}`,
      titulo: a.data.title,
      eyebrow: `${SECCIONES[a.data.seccion].singular} · ${getTema(a.data.tema).nombre}`,
      seed: `/${a.data.seccion}/${a.id}/`,
      paleta: getTema(a.data.tema).paleta,
    })),
    ...terminos.map((t) => ({
      ruta: `diccionario/${t.id}`,
      titulo: t.data.title,
      eyebrow: 'Diccionario bohemio',
      seed: `/diccionario/${t.id}/`,
      paleta: 'salvia' as const,
    })),
  ];

  return paginas.map(({ ruta, ...props }) => ({ params: { ruta }, props }));
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as OgInput);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
