// Geometría de la cabeza del figurín: el contorno de cada forma de cara sale de sus medidas
// (MEDIDAS_TIPO_CARA), siempre con la misma secuencia de órdenes —M, 24 curvas C, Z— para
// que el navegador pueda transformar una forma en otra. Todo en una caja de 100 × 130.
import { MEDIDAS_TIPO_CARA, type FormaCara, type Menton } from '../test-cara.ts';

export const ANCHO = 100;
export const ALTO = 130;
/** Unidades por centímetro: la cara más larga (21 cm) ocupa 126 de los 130. */
const ESCALA = 6;
export const TINTA = '#232b5e';
export const TRAZO = `stroke="${TINTA}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"`;

export type Punto = [number, number];

const suave = (x: number) => x * x * (3 - 2 * x);
const mezcla = (a: number, b: number, x: number) => a + (b - a) * suave(x);
export const r1 = (n: number) => Math.round(n * 10) / 10;

export const escapar = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/** Cómo se cierra la mandíbula hacia la barbilla (u = 0 en la mandíbula, 1 en la barbilla). */
const BARBILLA: Record<Menton, (u: number) => number> = {
  redondeado: (u) => Math.sqrt(1 - u * u),
  anguloso: (u) => (1 - u ** 4) ** 0.25,
  puntiagudo: (u) => (1 - u) ** 0.85 * (1 + 0.6 * u * (1 - u)),
};

/** Alturas (de 0, nacimiento del pelo, a 1, barbilla) donde se miden los tres anchos. */
export const ALTURA_MEDIDA = { frente: 0.25, pomulos: 0.45, mandibula: 0.72 } as const;

/** Semiancho de la cara a la altura t (0 = nacimiento del pelo, 1 = barbilla). */
export const semiancho = (forma: FormaCara, t: number): number => {
  const m = MEDIDAS_TIPO_CARA[forma];
  const [f, p, j] = [m.frente, m.pomulos, m.mandibula].map((cm) => (cm * ESCALA) / 2) as [
    number,
    number,
    number,
  ];
  const { frente, pomulos, mandibula } = ALTURA_MEDIDA;
  if (t <= frente) return f * Math.sqrt(Math.max(0, 1 - ((frente - t) / frente) ** 2));
  if (t <= pomulos) return mezcla(f, p, (t - frente) / (pomulos - frente));
  if (t <= mandibula) return mezcla(p, j, (t - pomulos) / (mandibula - pomulos));
  return j * BARBILLA[m.menton](Math.min(1, (t - mandibula) / (1 - mandibula)));
};

export const largoDe = (forma: FormaCara) => MEDIDAS_TIPO_CARA[forma].largo * ESCALA;
export const arribaDe = (forma: FormaCara) => (ALTO - largoDe(forma)) / 2;
/** Altura y (en la caja de la cara) del punto t del largo. */
export const alturaDe = (forma: FormaCara, t: number) => arribaDe(forma) + t * largoDe(forma);

/** 24 puntos alrededor de la cara: baja por la derecha y sube por la izquierda. */
const puntos = (forma: FormaCara): Punto[] => {
  const lado = Array.from({ length: 13 }, (_, k) => (1 - Math.cos((Math.PI * k) / 12)) / 2);
  const derecha = lado.map((t): Punto => [ANCHO / 2 + semiancho(forma, t), alturaDe(forma, t)]);
  const izquierda = lado
    .slice(1, 12)
    .toReversed()
    .map((t): Punto => [ANCHO / 2 - semiancho(forma, t), alturaDe(forma, t)]);
  return [...derecha, ...izquierda];
};

/** Curva cerrada suave (Catmull-Rom convertida a Bézier) que pasa por todos los puntos. */
export const curvaCerrada = (p: readonly Punto[]): string => {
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

/** Contorno de la cara (atributo `d`), en una caja de 100 × 130. */
export const contornoCara = (forma: FormaCara): string => curvaCerrada(puntos(forma));
