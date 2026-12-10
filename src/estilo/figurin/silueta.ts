// Figurín plano de cuerpo entero. El contorno de cada silueta sale de sus medidas
// (MEDIDAS_TIPO_CUERPO): los anchos de pecho, cintura y cadera son proporcionales a sus
// contornos. Siempre el mismo número de puntos, para que una silueta pueda transformarse en otra.
import { MEDIDAS_TIPO_CUERPO, type Silueta } from '../test-cuerpo.ts';
import { escapar, r1, TINTA, TRAZO } from './cabeza.ts';

export const ANCHO_SILUETA = 120;
export const ALTO_SILUETA = 300;
const CX = ANCHO_SILUETA / 2;
/** Semiancho, en unidades del dibujo, por centímetro de contorno. */
const K = 0.18;

/** Alturas (y) de las líneas del cuerpo en el dibujo. */
export const ALTURAS_SILUETA = {
  cabeza: 8,
  cuello: 44,
  hombros: 54,
  busto: 72,
  cintura: 100,
  cadera: 128,
  entrepierna: 146,
  rodilla: 205,
  tobillo: 266,
  suelo: 276,
} as const;

/** Semianchos de hombros, pecho, cintura y cadera en el dibujo. */
export const anchosSilueta = (s: Silueta) => {
  const m = MEDIDAS_TIPO_CUERPO[s];
  return {
    hombros: m.busto * K * 1.1,
    busto: m.busto * K,
    cintura: m.cintura * K,
    cadera: m.cadera * K,
  };
};

type Punto = [number, number];

/** Borde exterior derecho, de arriba abajo: [y, semiancho]. */
const exterior = (s: Silueta): [number, number][] => {
  const a = anchosSilueta(s);
  const h = ALTURAS_SILUETA;
  return [
    [h.cuello, 5.5],
    [h.cuello + 5, a.hombros * 0.72],
    [h.hombros, a.hombros],
    [h.busto, a.busto],
    [(h.busto + h.cintura) / 2, (a.busto + a.cintura) / 2],
    [h.cintura, a.cintura],
    [(h.cintura + h.cadera) / 2, (a.cintura + a.cadera) / 2],
    [h.cadera, a.cadera],
    [h.entrepierna, a.cadera * 0.97],
    [172, a.cadera * 0.82],
    [h.rodilla, a.cadera * 0.6],
    [238, a.cadera * 0.52],
    [h.tobillo, a.cadera * 0.36],
    [h.suelo, a.cadera * 0.44],
  ];
};

/** Borde interior de la pierna derecha, de abajo arriba: [y, distancia al centro]. */
const INTERIOR: [number, number][] = [
  [ALTURAS_SILUETA.suelo, 1.6],
  [ALTURAS_SILUETA.tobillo, 2],
  [238, 2.2],
  [ALTURAS_SILUETA.rodilla, 2.4],
  [172, 1.6],
];

const puntos = (s: Silueta): Punto[] => {
  const ext = exterior(s);
  const derecha = ext.map(([y, w]): Punto => [CX + w, y]);
  const piernaDerecha = INTERIOR.map(([y, g]): Punto => [CX + g, y]);
  const entrepierna: Punto = [CX, ALTURAS_SILUETA.entrepierna + 3];
  const piernaIzquierda = INTERIOR.toReversed().map(([y, g]): Punto => [CX - g, y]);
  const izquierda = ext.toReversed().map(([y, w]): Punto => [CX - w, y]);
  return [...derecha, ...piernaDerecha, entrepierna, ...piernaIzquierda, ...izquierda];
};

/** Curva cerrada suave (Catmull-Rom a Bézier) que pasa por todos los puntos. */
const suavizar = (p: Punto[]) => {
  const n = p.length;
  const en = (i: number): Punto => p[((i % n) + n) % n] ?? [0, 0];
  const tramos = p.map((_, i) => {
    const [a, b, c, d] = [en(i - 1), en(i), en(i + 1), en(i + 2)];
    const c1: Punto = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2: Punto = [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6];
    return `C${[c1, c2, c].map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' ')}`;
  });
  const [x0, y0] = en(0);
  return `M${r1(x0)} ${r1(y0)}${tramos.join('')}Z`;
};

/** Contorno del cuerpo (atributo `d`), en un lienzo de 120 × 300. */
export const contornoSilueta = (s: Silueta) => suavizar(puntos(s));

/** Brazos algo separados del cuerpo: trazo de tinta y trazo de piel encima. */
const brazos = (s: Silueta) => {
  const a = anchosSilueta(s);
  const lados = [-1, 1].map((l) => {
    const x1 = CX + l * (a.hombros - 2.5);
    const codo = CX + l * (Math.max(a.cintura, a.busto * 0.85) + 8);
    const mano = CX + l * (Math.max(a.cadera, a.hombros) + 7);
    return `M${r1(x1)} ${ALTURAS_SILUETA.hombros + 3}Q${r1(codo)} ${ALTURAS_SILUETA.cintura} ${r1(mano)} ${ALTURAS_SILUETA.cadera + 6}`;
  });
  const d = lados.join('');
  return `<path d="${d}" fill="none" stroke="${TINTA}" stroke-width="8.4" stroke-linecap="round"/><path d="${d}" fill="none" style="stroke: var(--piel, #c99a74)" stroke-width="6" stroke-linecap="round"/>`;
};

const cabeza = () => {
  const h = ALTURAS_SILUETA;
  return `<rect x="${CX - 4.5}" y="${h.cuello - 12}" width="9" height="16" style="fill: var(--piel, #c99a74)" ${TRAZO}/><ellipse cx="${CX}" cy="${h.cabeza + 14}" rx="10.5" ry="13.5" style="fill: var(--piel, #c99a74)" ${TRAZO}/><path d="M${CX - 10.5} ${h.cabeza + 12}C${CX - 11} ${h.cabeza + 2} ${CX - 5} ${h.cabeza - 0.5} ${CX} ${h.cabeza - 0.5}C${CX + 5} ${h.cabeza - 0.5} ${CX + 11} ${h.cabeza + 2} ${CX + 10.5} ${h.cabeza + 12}C${CX + 7} ${h.cabeza + 4.5} ${CX - 7} ${h.cabeza + 4.5} ${CX - 10.5} ${h.cabeza + 12}Z" style="fill: var(--pelo, #3b2a20)" ${TRAZO}/><circle cx="${CX}" cy="${h.cabeza - 3}" r="5.5" style="fill: var(--pelo, #3b2a20)" ${TRAZO}/>`;
};

/** Cotas numeradas de pecho (1), cintura (2) y cadera (3), del ancho real del dibujo. */
const marcas = (s: Silueta) => {
  const a = anchosSilueta(s);
  return (['busto', 'cintura', 'cadera'] as const)
    .map((m, i) => {
      const y = ALTURAS_SILUETA[m];
      const w = a[m];
      const xd = CX + Math.max(a.cadera, a.hombros) + 18;
      return `<g class="medida" data-medida="${m}"><path d="M${r1(CX - w)} ${y}L${r1(CX + w)} ${y}M${r1(CX - w)} ${y - 3}L${r1(CX - w)} ${y + 3}M${r1(CX + w)} ${y - 3}L${r1(CX + w)} ${y + 3}" stroke="#4e2238" stroke-width="1.4" stroke-linecap="round"/><path d="M${r1(CX + w + 2)} ${y}L${r1(xd - 6)} ${y}" stroke="#4e2238" stroke-width=".8" stroke-dasharray="1.5 2"/><circle cx="${r1(xd)}" cy="${y}" r="5.5" fill="#4e2238"/><text x="${r1(xd)}" y="${y + 3}" font-size="8" font-weight="700" fill="#fbf4ef" text-anchor="middle">${i + 1}</text></g>`;
    })
    .join('');
};

export type OpcionesSilueta = {
  silueta: Silueta;
  titulo: string;
  /** Identificador único en la página (lo necesita el recorte de la ropa). */
  id?: string;
  /** SVG de la ropa: se recorta con el contorno del cuerpo. Colores por CSS. */
  ropa?: string;
  /** Cotas de pecho, cintura y cadera. */
  conMarcas?: boolean;
  /** SVG añadido encima de todo (flechas, guías). */
  encima?: string;
  clase?: string;
};

/** Figura de cuerpo entero en un lienzo de 120 × 300 (más margen para las cotas). */
export const siluetaSvg = ({
  silueta,
  titulo,
  id,
  ropa,
  conMarcas = false,
  encima = '',
  clase,
}: OpcionesSilueta) => {
  const d = contornoSilueta(silueta);
  const recorte = id ?? `silueta-${silueta}`;
  const ancho = conMarcas ? ANCHO_SILUETA + 34 : ANCHO_SILUETA;
  const partes = [
    `<title>${escapar(titulo)}</title>`,
    brazos(silueta),
    `<path class="cuerpo" d="${d}" style="fill: var(--piel, #c99a74)"/>`,
    ropa
      ? `<clipPath id="${recorte}"><path d="${d}"/></clipPath><g clip-path="url(#${recorte})">${ropa}</g>`
      : '',
    `<path class="contorno" d="${d}" fill="none" ${TRAZO}/>`,
    cabeza(),
    conMarcas ? marcas(silueta) : '',
    encima,
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${ALTO_SILUETA}" role="img"${
    clase ? ` class="${clase}"` : ''
  }>${partes.join('')}</svg>`;
};
