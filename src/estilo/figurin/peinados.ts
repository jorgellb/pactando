// Figurín plano: peinados. Cada corte se describe con unos pocos parámetros (largo, volumen,
// anchura, flequillo, textura) y se dibuja sobre la geometría de cada forma de cara, en la
// caja de 100 × 130: una capa detrás de la cara (la melena) y otra delante (el nacimiento
// del pelo y el flequillo). El color sale de `--pelo`.
import type { CorteId } from '../pelo.ts';
import type { FormaCara } from '../test-cara.ts';
import {
  ALTO,
  ANCHO,
  alturaDe,
  contornoCara,
  curvaCerrada,
  escapar,
  r1,
  semiancho,
  TINTA,
  TRAZO,
  type Punto,
} from './cabeza.ts';

type Flequillo = 'ninguno' | 'lado' | 'recto' | 'cortina' | 'barrido';
type Textura = 'liso' | 'ondas' | 'rizo';

type Config = {
  /** Hasta dónde llega, en fracciones del largo de la cara (1 = barbilla). */
  largo: number;
  /** Volumen sobre la cabeza y a los lados, en unidades del dibujo. */
  volumen: number;
  lados: number;
  /** Semiancho de las puntas, en unidades. */
  puntas: number;
  flequillo: Flequillo;
  textura: Textura;
  /** Si deja ver las orejas. */
  orejas: boolean;
  mono?: boolean;
};

const CONFIG: Record<CorteId, Config> = {
  pixie: {
    largo: 0.5,
    volumen: 9,
    lados: 3,
    puntas: 30,
    flequillo: 'barrido',
    textura: 'liso',
    orejas: true,
  },
  'bob-corto': {
    largo: 1,
    volumen: 5,
    lados: 6,
    puntas: 36,
    flequillo: 'ninguno',
    textura: 'liso',
    orejas: false,
  },
  'bob-largo': {
    largo: 1.25,
    volumen: 5,
    lados: 5,
    puntas: 38,
    flequillo: 'lado',
    textura: 'liso',
    orejas: false,
  },
  'media-melena': {
    largo: 1.4,
    volumen: 6,
    lados: 7,
    puntas: 40,
    flequillo: 'ninguno',
    textura: 'ondas',
    orejas: false,
  },
  'capas-largas': {
    largo: 1.75,
    volumen: 6,
    lados: 5,
    puntas: 34,
    flequillo: 'ninguno',
    textura: 'ondas',
    orejas: false,
  },
  'flequillo-cortina': {
    largo: 1.5,
    volumen: 5,
    lados: 5,
    puntas: 36,
    flequillo: 'cortina',
    textura: 'liso',
    orejas: false,
  },
  'flequillo-recto': {
    largo: 1.6,
    volumen: 4,
    lados: 4,
    puntas: 33,
    flequillo: 'recto',
    textura: 'liso',
    orejas: false,
  },
  'raya-lateral-larga': {
    largo: 1.7,
    volumen: 4,
    lados: 4,
    puntas: 32,
    flequillo: 'lado',
    textura: 'liso',
    orejas: false,
  },
  'ondas-volumen-lateral': {
    largo: 1.15,
    volumen: 5,
    lados: 15,
    puntas: 48,
    flequillo: 'lado',
    textura: 'ondas',
    orejas: false,
  },
  'rizos-definidos': {
    largo: 1.25,
    volumen: 12,
    lados: 14,
    puntas: 46,
    flequillo: 'ninguno',
    textura: 'rizo',
    orejas: false,
  },
  'afro-redondo': {
    largo: 0.95,
    volumen: 24,
    lados: 24,
    puntas: 50,
    flequillo: 'ninguno',
    textura: 'rizo',
    orejas: false,
  },
  'mono-alto': {
    largo: 0.3,
    volumen: 2.5,
    lados: 1.5,
    puntas: 30,
    flequillo: 'ninguno',
    textura: 'liso',
    orejas: true,
    mono: true,
  },
};

const CX = ANCHO / 2;
const PELO = 'style="fill: var(--pelo, #3b2a20)"';

/** Borde exterior de la melena, lado derecho de arriba abajo. */
const exteriorDerecho = (f: FormaCara, k: Config): Punto[] => {
  const arriba = alturaDe(f, 0);
  const sw = (t: number) => semiancho(f, t);
  const fin = alturaDe(f, k.largo);
  const puntos: Punto[] = [
    [CX + sw(0.25) * 0.72 + k.lados * 0.45, arriba - k.volumen * 0.78],
    [CX + sw(0.25) + k.lados, alturaDe(f, 0.22)],
    [CX + sw(0.45) + k.lados, alturaDe(f, 0.45)],
  ];
  if (k.largo > 0.6) {
    const ancho = sw(0.45) + k.lados;
    puntos.push([CX + ancho * 0.98, alturaDe(f, Math.min(0.8, (0.45 + k.largo) / 2))]);
    puntos.push([CX + Math.max(k.puntas, sw(Math.min(k.largo, 1)) + 4), fin]);
  } else {
    puntos.push([CX + sw(0.5) + k.lados * 0.4, fin]);
  }
  return puntos;
};

/** Melena: un contorno cerrado detrás de la cara. */
const contornoMelena = (f: FormaCara, k: Config): Punto[] => {
  const arriba = alturaDe(f, 0);
  const fin = alturaDe(f, k.largo);
  const derecha = exteriorDerecho(f, k);
  const izquierda = derecha.toReversed().map(([x, y]): Punto => [2 * CX - x, y]);
  return [[CX, arriba - k.volumen], ...derecha, [CX, fin - 6], ...izquierda];
};

/** Contorno ondulado de rizos: arcos pequeños entre puntos repartidos por la curva. */
const rizado = (p: readonly Punto[], radio: number): string => {
  // Repartir puntos a distancias parecidas siguiendo el polígono.
  const tramos = p.map((a, i): [Punto, Punto] => [a, p[(i + 1) % p.length] ?? a]);
  const total = tramos.reduce((s, [a, b]) => s + Math.hypot(b[0] - a[0], b[1] - a[1]), 0);
  const n = Math.max(12, Math.round(total / (radio * 1.6)));
  const paso = total / n;
  const muestras: Punto[] = [];
  let resto = 0;
  for (const [a, b] of tramos) {
    const largo = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let d = resto; d < largo; d += paso) {
      muestras.push([a[0] + ((b[0] - a[0]) * d) / largo, a[1] + ((b[1] - a[1]) * d) / largo]);
    }
    resto = (resto - largo) % paso;
    if (resto < 0) resto += paso;
  }
  const [x0, y0] = muestras[0] ?? [0, 0];
  const arcos = [...muestras.slice(1), muestras[0] ?? [0, 0]]
    .map(([x, y]) => `A${r1(radio)} ${r1(radio)} 0 0 1 ${r1(x)} ${r1(y)}`)
    .join('');
  return `M${r1(x0)} ${r1(y0)}${arcos}Z`;
};

/** Nacimiento del pelo sobre la frente, de la sien izquierda a la derecha. */
const nacimiento = (f: FormaCara, fl: Flequillo): Punto[] => {
  const sw = (t: number) => semiancho(f, t);
  const y = (t: number) => alturaDe(f, t);
  switch (fl) {
    case 'recto':
      return [
        [CX - sw(0.32), y(0.34)],
        [CX - sw(0.3) * 0.5, y(0.31)],
        [CX + sw(0.3) * 0.5, y(0.31)],
        [CX + sw(0.32), y(0.34)],
      ];
    case 'cortina':
      return [
        [CX - sw(0.38), y(0.4)],
        [CX - sw(0.2) * 0.5, y(0.2)],
        [CX, y(0.1)],
        [CX + sw(0.2) * 0.5, y(0.2)],
        [CX + sw(0.38), y(0.4)],
      ];
    case 'barrido':
      return [
        [CX - sw(0.24), y(0.24)],
        [CX - 7, y(0.11)],
        [CX + sw(0.2) * 0.55, y(0.27)],
        [CX + sw(0.32), y(0.34)],
      ];
    case 'lado':
      return [
        [CX - sw(0.24), y(0.24)],
        [CX - 12, y(0.04)],
        [CX + sw(0.12) * 0.5, y(0.1)],
        [CX + sw(0.26), y(0.28)],
      ];
    default:
      return [
        [CX - sw(0.22), y(0.22)],
        [CX - sw(0.1) * 0.55, y(0.06)],
        [CX, y(0.08)],
        [CX + sw(0.1) * 0.55, y(0.06)],
        [CX + sw(0.22), y(0.22)],
      ];
  }
};

/** Parte de delante: del borde de la melena al nacimiento del pelo, sobre la frente. */
const contornoDelante = (f: FormaCara, k: Config): Punto[] => {
  const linea = nacimiento(f, k.flequillo);
  const [primero] = linea;
  const ultimo = linea.at(-1);
  if (!primero || !ultimo) return [];
  const arriba = alturaDe(f, 0);
  const sw = (t: number) => semiancho(f, t);
  const lado = Math.min(k.lados, 6);
  const fuera = (p: Punto, l: -1 | 1): Punto => [p[0] + l * (lado + 1.5), p[1] + 1];
  return [
    fuera(primero, -1),
    [CX - sw(0.25) * 0.72 - lado * 0.45, arriba - k.volumen * 0.7],
    [CX, arriba - k.volumen],
    [CX + sw(0.25) * 0.72 + lado * 0.45, arriba - k.volumen * 0.7],
    fuera(ultimo, 1),
    ...linea.toReversed(),
  ];
};

/** Mechones: unas pocas curvas finas que dan textura sin dibujar cada pelo. */
const mechones = (f: FormaCara, k: Config) => {
  const arriba = alturaDe(f, 0);
  const sw = semiancho(f, 0.3);
  const fin = alturaDe(f, Math.max(0.35, k.largo - 0.08));
  const lineas = [-1, 1].map((l) => {
    const x0 = CX + l * (sw + k.lados * 0.5);
    const x1 = CX + l * Math.max(k.puntas - 6, sw);
    const ondaX = k.textura === 'ondas' ? l * 5 : 0;
    return `M${r1(CX + l * 6)} ${r1(arriba - k.volumen * 0.6)}Q${r1(x0 + ondaX)} ${r1(alturaDe(f, 0.45))} ${r1(x1 - ondaX)} ${r1(fin)}`;
  });
  return `<path d="${lineas.join('')}" fill="none" stroke="${TINTA}" stroke-width=".9" stroke-linecap="round" opacity=".35"/>`;
};

export type CapasPeinado = { detras: string; delante: string; orejas: boolean };

/** Capas de un corte sobre una forma de cara, en la caja de 100 × 130. */
export const peinadoCapas = (c: CorteId, f: FormaCara): CapasPeinado => {
  const k = CONFIG[c];
  const melena = contornoMelena(f, k);
  const dMelena = k.textura === 'rizo' ? rizado(melena, 4.2) : curvaCerrada(melena);
  const mono = k.mono
    ? `<circle cx="${CX}" cy="${r1(alturaDe(f, 0) - 11)}" r="10" ${PELO} ${TRAZO}/>`
    : '';
  const detras = `<g class="pelo-detras">${mono}<path d="${dMelena}" ${PELO} ${TRAZO}/>${
    k.largo > 0.6 ? mechones(f, k) : ''
  }</g>`;
  const delante = contornoDelante(f, k);
  const dDelante = k.textura === 'rizo' ? rizado(delante, 3.2) : curvaCerrada(delante);
  return {
    detras,
    delante: `<g class="pelo-delante"><path d="${dDelante}" ${PELO} ${TRAZO}/></g>`,
    orejas: k.orejas,
  };
};

/** Dibujo suelto de un corte sobre una cara ovalada, para fichas y listas. */
export const peinadoSvg = (c: CorteId, titulo: string = c, forma: FormaCara = 'ovalada') => {
  const capas = peinadoCapas(c, forma);
  const piel = 'style="fill: var(--piel, #c99a74)"';
  const y = alturaDe(forma, 0.46);
  const x = semiancho(forma, 0.46) + 1.5;
  const orejas = capas.orejas
    ? [-1, 1]
        .map(
          (l) => `<ellipse cx="${r1(CX + l * x)}" cy="${r1(y)}" rx="4" ry="8.5" ${piel} ${TRAZO}/>`,
        )
        .join('')
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -32 160 ${ALTO + 92}" role="img"><title>${escapar(titulo)}</title>${capas.detras}${orejas}<path d="${contornoCara(forma)}" ${piel} ${TRAZO}/>${capas.delante}</svg>`;
};
