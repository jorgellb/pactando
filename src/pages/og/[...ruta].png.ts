import type { APIRoute, GetStaticPaths } from 'astro';
import { SECCIONES } from '@/consts';
import { AUTORA } from '@/data/autora';
import { getTema, temasDe } from '@/data/temas';
import { IDIOMAS } from '@/i18n/idiomas';
import { ogDe, ruta } from '@/i18n/rutas';
import { ui } from '@/i18n/ui';
import {
  articuloUrl,
  claveDe,
  getArticulos,
  getTerminos,
  idiomaDe,
  temaUrl,
  terminoUrl,
} from '@/lib/content';
import { renderOg, type OgInput } from '@/lib/og';

// Una imagen por página y por idioma, en la ruta que da ogDe(): /og/<ruta-de-la-página>.png.
// La semilla del sello es la del original, así el dibujo es el mismo en los tres idiomas.
export const getStaticPaths: GetStaticPaths = async () => {
  const contenido = await Promise.all(
    IDIOMAS.map(async (lang) => ({
      lang,
      articulos: await getArticulos(lang),
      terminos: await getTerminos(lang),
    })),
  );
  const paginas: Array<{ path: string } & OgInput> = [];
  for (const { lang, articulos, terminos } of contenido) {
    const t = ui(lang);
    paginas.push(
      {
        path: ruta(lang, 'inicio'),
        titulo: t.og.inicio,
        eyebrow: t.og.inicioEyebrow,
        seed: 'pactando-con-la-moda',
      },
      {
        path: ruta(lang, 'guias'),
        titulo: t.og.guias,
        eyebrow: SECCIONES.guias[lang].nombre,
        seed: '/guias/',
        paleta: 'ciruela',
      },
      {
        path: ruta(lang, 'diario'),
        titulo: t.og.diario,
        eyebrow: t.og.diarioEyebrow,
        seed: '/diario/',
        paleta: 'azafran',
      },
      {
        path: ruta(lang, 'diccionario'),
        titulo: t.diccionarioBohemio,
        eyebrow: t.og.diccEyebrow(terminos.length),
        seed: '/diccionario/',
        paleta: 'salvia',
      },
      {
        path: ruta(lang, 'pacto'),
        titulo: t.nav.pacto,
        eyebrow: t.og.pactoEyebrow,
        seed: '/el-pacto/',
        paleta: 'ciruela',
      },
      {
        path: ruta(lang, 'autora'),
        titulo: AUTORA.nombre,
        eyebrow: t.og.autoraEyebrow,
        seed: 'ana-belen',
        paleta: 'ciruela',
      },
      ...temasDe(lang).map((tm) => ({
        path: temaUrl(lang, tm.clave),
        titulo: tm.nombre,
        eyebrow: t.tema,
        seed: temaUrl('es', tm.clave),
        paleta: tm.paleta,
      })),
      ...articulos.map((a) => {
        const tema = getTema(idiomaDe(a), a.data.tema);
        return {
          path: articuloUrl(a),
          titulo: a.data.title,
          eyebrow: `${SECCIONES[a.data.seccion][lang].singular} · ${tema.nombre}`,
          seed: `/${a.data.seccion}/${claveDe(a)}/`,
          paleta: tema.paleta,
        };
      }),
      ...terminos.map((x) => ({
        path: terminoUrl(x),
        titulo: x.data.title,
        eyebrow: t.diccionarioBohemio,
        seed: `/diccionario/${claveDe(x)}/`,
        paleta: 'salvia' as const,
      })),
    );
  }

  return paginas.map(({ path, ...props }) => ({
    params: {
      ruta: ogDe(path)
        .replace(/^\/og\//, '')
        .replace(/\.png$/, ''),
    },
    props,
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as OgInput);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
