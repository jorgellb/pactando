// Gráficos de la guía de colorimetría, como cadenas SVG generadas en build a partir de los
// mismos datos que usan el test y el simulador (paletas, escala de piel, metales).
import { aOklab, deOklab, rotarTono, type Hex } from '../color.ts';
import { colorDe, DEGRADADO_METAL, type Metal } from '../paletas.ts';
import { textosEstilo } from '../textos.ts';
import { SUBTONOS, TONOS_PIEL, tonoConSubtono } from '../tonos-piel.ts';

const TINTA = '#232b5e';
const te = textosEstilo('es');
const r1 = (n: number) => Math.round(n * 10) / 10;

const escapar = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const svg = (ancho: number, alto: number, etiqueta: string, cuerpo: string, clase = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="${escapar(etiqueta)}"${
    clase ? ` class="${clase}"` : ''
  }>${cuerpo}</svg>`;

const texto = (x: number, y: number, t: string, extra = '') =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="11" fill="${TINTA}" text-anchor="middle"${extra}>${escapar(t)}</text>`;

/** Tono base por su id (piel-1 el más claro … piel-11 el más profundo). */
const tono = (id: string): Hex => {
  const t = TONOS_PIEL.find((x) => x.id === id);
  if (!t) throw new Error(`No hay tono de piel «${id}»`);
  return t.base;
};

/** El mismo color con la saturación rebajada en OKLab (k = 1 igual, k = 0 gris). */
export const suavizar = (h: Hex, k: number): Hex => {
  const [L, a, b] = aOklab(h);
  return deOklab([L, a * k, b * k]);
};

/** Subtono: un mismo tono de piel (el 6, medio) con sus cuatro subtonos. */
export const svgSubtonos = () =>
  svg(
    240,
    96,
    te.dimensiones.subtono.etiqueta,
    SUBTONOS.map((s, i) => {
      const x = 30 + i * 60;
      return `<circle cx="${x}" cy="38" r="24" fill="${tonoConSubtono(tono('piel-6'), s)}" stroke="${TINTA}" stroke-width="1.2"/>${texto(x, 84, te.subtonos[s])}`;
    }).join(''),
  );

/** Claridad: los once tonos como escalones, de claro a profundo. */
export const svgClaridad = () => {
  const paso = 220 / TONOS_PIEL.length;
  const escalones = TONOS_PIEL.map((t, i) => {
    const alto = 24 + i * 4;
    return `<rect x="${r1(10 + i * paso)}" y="${r1(70 - alto)}" width="${r1(paso - 2)}" height="${alto}" rx="3" fill="${t.base}" stroke="${TINTA}" stroke-width=".8"/>`;
  }).join('');
  return svg(
    240,
    96,
    te.dimensiones.valor.etiqueta,
    `${escalones}<path d="M14 80H226M220 76L226 80L220 84" fill="none" stroke="${TINTA}" stroke-width="1.2" stroke-linecap="round"/>${texto(30, 93, 'claro')}${texto(208, 93, 'profundo')}`,
  );
};

/** Intensidad: tres colores vivos arriba y su versión empolvada abajo. */
export const COLORES_INTENSIDAD: readonly Hex[] = [
  colorDe('primavera-brillante', 'Rojo amapola').hex,
  colorDe('primavera-brillante', 'Turquesa').hex,
  colorDe('invierno-frio', 'Azul cobalto').hex,
];

export const svgIntensidad = () =>
  svg(
    240,
    96,
    te.dimensiones.intensidad.etiqueta,
    COLORES_INTENSIDAD.map((h, i) => {
      const x = 62 + i * 56;
      return `<rect x="${x}" y="8" width="44" height="30" rx="6" fill="${h}" stroke="${TINTA}" stroke-width=".8"/><rect x="${x}" y="46" width="44" height="30" rx="6" fill="${suavizar(h, 0.35)}" stroke="${TINTA}" stroke-width=".8"/>`;
    }).join('') +
      texto(30, 27, 'viva') +
      texto(30, 65, 'suave') +
      texto(120, 92, 'el mismo color, más o menos saturado', ' font-size="9.5" opacity=".75"'),
  );

/** Contraste: cabezas con pelo, en piel clara y oscura, con contraste alto y bajo. */
const CABEZAS: readonly { piel: Hex; pelo: Hex; nivel: 'alto' | 'bajo' }[] = [
  { piel: tono('piel-2'), pelo: '#1c1512', nivel: 'alto' },
  { piel: tono('piel-9'), pelo: '#e6e3de', nivel: 'alto' },
  { piel: tono('piel-2'), pelo: '#d8b87c', nivel: 'bajo' },
  { piel: tono('piel-9'), pelo: '#2a1a12', nivel: 'bajo' },
];

export const svgContraste = () =>
  svg(
    240,
    96,
    te.dimensiones.contraste.etiqueta,
    CABEZAS.map((c, i) => {
      const x = 30 + i * 60;
      const pelo = `<path d="M${x - 19} 52C${x - 24} 20 ${x - 12} 8 ${x} 8C${x + 12} 8 ${x + 24} 20 ${x + 19} 52C${x + 14} 40 ${x + 10} 26 ${x} 24C${x - 10} 26 ${x - 14} 40 ${x - 19} 52Z" fill="${c.pelo}" stroke="${TINTA}" stroke-width="1"/>`;
      const cara = `<ellipse cx="${x}" cy="38" rx="14" ry="18" fill="${c.piel}" stroke="${TINTA}" stroke-width="1"/>`;
      return `<path d="M${x - 19} 52C${x - 22} 34 ${x - 18} 16 ${x} 14C${x + 18} 16 ${x + 22} 34 ${x + 19} 52Z" fill="${c.pelo}" stroke="${TINTA}" stroke-width="1"/>${cara}${pelo}${texto(x, 74, c.nivel)}`;
    }).join('') +
      `<path d="M10 84H110M130 84H230" stroke="${TINTA}" stroke-width=".8" opacity=".35"/>`,
  );

/** Metales: un collar de cada metal sobre piel clara, media y oscura. */
const PIELES_METAL = [tono('piel-2'), tono('piel-7'), tono('piel-9')] as const;
const METALES_GRAFICO: readonly Metal[] = ['oro', 'plata', 'oro-rosa'];

export const svgMetales = () => {
  const defs = METALES_GRAFICO.map((m) => {
    const [a, b] = DEGRADADO_METAL[m];
    return `<linearGradient id="metal-${m}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>`;
  }).join('');
  const celdas = METALES_GRAFICO.flatMap((m, fila) =>
    PIELES_METAL.map((piel, col) => {
      const x = 92 + col * 112;
      const y = 14 + fila * 92;
      const cuenta = Array.from({ length: 9 }, (_, k) => {
        const t = (k + 1) / 10;
        const cx = x + 8 + t * 80;
        const cy = y + 18 + Math.sin(Math.PI * t) * 30;
        return `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="2.2" fill="url(#metal-${m})" stroke="${TINTA}" stroke-width=".5"/>`;
      }).join('');
      return `<path d="M${x} ${y}H${x + 96}V${y + 76}H${x}Z" fill="${piel}" stroke="${TINTA}" stroke-width="1"/><path d="M${x + 22} ${y}C${x + 30} ${y + 22} ${x + 66} ${y + 22} ${x + 74} ${y}" fill="none" stroke="${TINTA}" stroke-width=".8" opacity=".35"/>${cuenta}<path d="M${x + 48} ${y + 52}l7 9l-7 9l-7-9Z" fill="url(#metal-${m})" stroke="${TINTA}" stroke-width=".7"/>`;
    }),
  ).join('');
  const filas = METALES_GRAFICO.map((m, fila) =>
    texto(44, 56 + fila * 92, te.metales[m], ' font-size="13" font-weight="600"'),
  ).join('');
  const columnas = te.metalesGrafico.pieles
    .map((p, col) => texto(140 + col * 112, 302, p, ' font-size="12"'))
    .join('');
  return svg(
    424,
    312,
    te.metalesGrafico.etiqueta,
    `<defs>${defs}</defs>${celdas}${filas}${columnas}`,
  );
};

/** Pares cálido/frío de un mismo color, tomados de las paletas. */
export const PARES_TEMPERATURA = [
  {
    color: 'Rojo',
    calido: colorDe('primavera-calida', 'Rojo tomate'),
    frio: colorDe('invierno-frio', 'Rojo frío'),
  },
  {
    color: 'Verde',
    calido: colorDe('otono-calido', 'Verde oliva'),
    frio: colorDe('invierno-frio', 'Esmeralda'),
  },
  {
    color: 'Azul',
    calido: colorDe('otono-calido', 'Azul petróleo'),
    frio: colorDe('invierno-frio', 'Azul cobalto'),
  },
  {
    color: 'Rosa',
    calido: colorDe('primavera-calida', 'Coral'),
    frio: colorDe('verano-claro', 'Rosa chicle claro'),
  },
] as const;

/** Rueda de 24 tonos, mitad cálida y mitad fría, con una aguja que la recorre. */
export const svgRueda = () => {
  const cx = 130;
  const cy = 130;
  const R = 104;
  const r = 62;
  const base = PARES_TEMPERATURA[0].calido.hex;
  const punto = (ang: number, rad: number) => {
    const a = ((ang - 90) * Math.PI) / 180;
    return `${r1(cx + rad * Math.cos(a))} ${r1(cy + rad * Math.sin(a))}`;
  };
  // El tono 0° de la rueda es el rojo tomate. Los cálidos van de −25° a 95° respecto a él
  // (rojos anaranjados, naranjas, amarillos); el resto, con los magentas, son fríos.
  const sectores = Array.from({ length: 24 }, (_, i) => {
    const a0 = i * 15 - 7.5;
    const a1 = a0 + 15;
    return `<path d="M${punto(a0, r)}L${punto(a0, R)}A${R} ${R} 0 0 1 ${punto(a1, R)}L${punto(a1, r)}A${r} ${r} 0 0 0 ${punto(a0, r)}Z" fill="${rotarTono(base, i * 15)}" stroke="#fbf4ef" stroke-width="1.2"/>`;
  }).join('');
  const arco = (a0: number, a1: number, color: string) =>
    `<path d="M${punto(a0, R + 9)}A${R + 9} ${R + 9} 0 0 1 ${punto(a1, R + 9)}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
  const aguja = `<g class="aguja"><path d="M${cx} ${cy}L${cx} ${cy - R - 2}" stroke="${TINTA}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy - R - 2}" r="4" fill="${TINTA}"/></g>`;
  const centro = `<circle class="centro" cx="${cx}" cy="${cy}" r="${r - 10}" fill="${base}" stroke="${TINTA}" stroke-width="1.2"/><circle cx="${cx}" cy="${cy}" r="5" fill="#fbf4ef" stroke="${TINTA}" stroke-width="1.2"/>`;
  return svg(
    260,
    260,
    te.rueda.etiqueta,
    `${sectores}${arco(-25, 95, '#e2a019')}${arco(105, 325, TINTA)}${centro}${aguja}`,
    'rueda',
  );
};
