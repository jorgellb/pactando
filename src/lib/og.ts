// Imágenes Open Graph (1200×630) generadas en la compilación con satori + resvg.
// Cada página comparte en redes su propio sello y su título con la tipografía de la revista.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { PALETAS, crearSello, type PaletaSello } from '@/lib/sello';

const fontsDir = (pkg: string) => join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files');
const load = (pkg: string, file: string) => readFileSync(join(fontsDir(pkg), file));

let fonts: Parameters<typeof satori>[1]['fonts'] | undefined;
const getFonts = () => {
  fonts ??= [
    {
      name: 'Fraunces',
      data: load('fraunces', 'fraunces-latin-600-normal.woff'),
      weight: 600,
      style: 'normal',
    },
    {
      name: 'Fraunces',
      data: load('fraunces', 'fraunces-latin-400-italic.woff'),
      weight: 400,
      style: 'italic',
    },
    {
      name: 'Instrument Sans',
      data: load('instrument-sans', 'instrument-sans-latin-600-normal.woff'),
      weight: 600,
      style: 'normal',
    },
  ];
  return fonts;
};

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

const svgDataUri = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

export type OgInput = { titulo: string; eyebrow: string; seed: string; paleta?: PaletaSello };

export const renderOg = async ({ titulo, eyebrow, seed, paleta = 'indigo' }: OgInput) => {
  const colores = PALETAS[paleta];
  const sello = crearSello({ seed, paleta, textura: false, fondo: false });
  const size = titulo.length > 60 ? 62 : titulo.length > 38 ? 74 : 88;

  const tree = h(
    'div',
    {
      width: '100%',
      height: '100%',
      display: 'flex',
      backgroundColor: colores.fondo,
      color: colores.tinta,
      padding: '64px 72px',
      position: 'relative',
    },
    [
      h(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '700px',
        },
        [
          h(
            'div',
            {
              fontFamily: 'Instrument Sans',
              fontWeight: 600,
              fontSize: 24,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: colores.tinta,
              opacity: 0.85,
            },
            eyebrow,
          ),
          h(
            'div',
            { fontFamily: 'Fraunces', fontWeight: 600, fontSize: size, lineHeight: 1.04 },
            titulo,
          ),
          h(
            'div',
            { display: 'flex', alignItems: 'baseline', fontFamily: 'Fraunces', fontSize: 34 },
            [
              h('span', { fontWeight: 600 }, 'Pactando'),
              h(
                'span',
                { fontStyle: 'italic', fontWeight: 400, margin: '0 10px', fontSize: 28 },
                'con la',
              ),
              h('span', { fontWeight: 600 }, 'Moda'),
            ],
          ),
        ],
      ),
      h(
        'img',
        { position: 'absolute', right: '-90px', top: '75px', width: '560px', height: '560px' },
        undefined,
        {
          src: svgDataUri(sello),
          width: 560,
          height: 560,
        },
      ),
    ],
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: getFonts(),
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
};

/** Icono cuadrado (logo, favicon, apple-touch-icon) a partir del sello de la marca. */
export const renderIcono = (size: number) => {
  const svg = crearSello({ seed: 'pactando-con-la-moda', paleta: 'indigo', textura: false });
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
};
