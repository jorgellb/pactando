// Figurín plano: la cabeza. El contorno de cada forma de cara sale de sus medidas
// (MEDIDAS_TIPO_CARA), siempre con la misma secuencia de órdenes —M, 24 curvas C, Z— para
// que el navegador pueda transformar una forma en otra.
import { MEDIDAS_TIPO_CARA, type FormaCara, type Menton } from '../test-cara.ts';

/** Caja del contorno: 100 de ancho por 130 de alto. */
const ANCHO = 100;
const ALTO = 130;
/** Unidades por centímetro: la cara más larga (21 cm) ocupa 126 de los 130. */
const ESCALA = 6;
const TINTA = '#232b5e';

type Punto = [number, number];

const suave = (x: number) => x * x * (3 - 2 * x);
const mezcla = (a: number, b: number, x: number) => a + (b - a) * suave(x);
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Cómo se cierra la mandíbula hacia la barbilla (u = 0 en la mandíbula, 1 en la barbilla). */
const BARBILLA: Record<Menton, (u: number) => number> = {
  redondeado: (u) => Math.sqrt(1 - u * u),
  anguloso: (u) => (1 - u ** 4) ** 0.25,
  puntiagudo: (u) => (1 - u) ** 0.85 * (1 + 0.6 * u * (1 - u)),
};

/** Semiancho de la cara a la altura t (0 = nacimiento del pelo, 1 = barbilla). */
const semiancho = (forma: FormaCara, t: number): number => {
  const m = MEDIDAS_TIPO_CARA[forma];
  const [f, p, j] = [m.frente, m.pomulos, m.mandibula].map((cm) => (cm * ESCALA) / 2) as [
    number,
    number,
    number,
  ];
  if (t <= 0.25) return f * Math.sqrt(Math.max(0, 1 - ((0.25 - t) / 0.25) ** 2));
  if (t <= 0.45) return mezcla(f, p, (t - 0.25) / 0.2);
  if (t <= 0.72) return mezcla(p, j, (t - 0.45) / 0.27);
  return j * BARBILLA[m.menton](Math.min(1, (t - 0.72) / 0.28));
};

const largoDe = (forma: FormaCara) => MEDIDAS_TIPO_CARA[forma].largo * ESCALA;
const arribaDe = (forma: FormaCara) => (ALTO - largoDe(forma)) / 2;

/** 24 puntos alrededor de la cara: baja por la derecha y sube por la izquierda. */
const puntos = (forma: FormaCara): Punto[] => {
  const largo = largoDe(forma);
  const arriba = arribaDe(forma);
  const lado = Array.from({ length: 13 }, (_, k) => (1 - Math.cos((Math.PI * k) / 12)) / 2);
  const derecha = lado.map((t): Punto => [ANCHO / 2 + semiancho(forma, t), arriba + t * largo]);
  const izquierda = lado
    .slice(1, 12)
    .toReversed()
    .map((t): Punto => [ANCHO / 2 - semiancho(forma, t), arriba + t * largo]);
  return [...derecha, ...izquierda];
};

/** Contorno de la cara (atributo `d`), en una caja de 100 × 130. */
export const contornoCara = (forma: FormaCara): string => {
  const p = puntos(forma);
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

export type Escote = 'drapeado' | 'redondo' | 'pico' | 'barco' | 'cuadrado';

/** Borde superior de la prenda, de hombro izquierdo a hombro derecho (lienzo de 160 × 200). */
const ESCOTES: Record<Escote, string> = {
  drapeado: 'M0 200L0 182C24 166 52 160 80 163C108 160 136 166 160 182L160 200Z',
  redondo:
    'M0 200L0 186C6 176 28 168 54 165C60 181 100 181 106 165C132 168 154 176 160 186L160 200Z',
  pico: 'M0 200L0 186C6 176 28 168 56 165L80 193L104 165C132 168 154 176 160 186L160 200Z',
  barco: 'M0 200L0 186C6 179 20 172 36 170C60 176 100 176 124 170C140 172 154 179 160 186L160 200Z',
  cuadrado:
    'M0 200L0 186C6 176 28 168 56 165L58 186L102 186L104 165C132 168 154 176 160 186L160 200Z',
};

/** Pliegues de la tela, solo en el drapeado (la tela de las pruebas de color). */
const PLIEGUES = 'M42 200C46 189 53 178 61 170M118 200C114 189 107 178 99 170M80 200L80 186';

const escapar = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

export type OpcionesCara = {
  forma: FormaCara;
  escote?: Escote;
  /** Gorro neutro que tapa el pelo, como en las pruebas de color con telas. */
  gorro?: boolean;
  titulo: string;
  clase?: string;
};

/**
 * Cabeza, cuello y prenda en un lienzo de 160 × 200. La piel se pinta con `--piel` y la
 * tela con `--tela`, así que el mismo dibujo sirve para cualquier tono.
 */
export const caraSvg = ({
  forma,
  escote = 'drapeado',
  gorro = false,
  titulo,
  clase,
}: OpcionesCara) => {
  const dx = 30;
  const dy = 6;
  const largo = largoDe(forma);
  const arriba = dy + arribaDe(forma);
  const cx = dx + ANCHO / 2;
  const orejaY = arriba + 0.46 * largo;
  const orejaX = semiancho(forma, 0.46) + 1.5;
  const cuello = arriba + 0.74 * largo;
  const frente = semiancho(forma, 0.25);
  const ala = arriba + 0.27 * largo;
  const trazo = `stroke="${TINTA}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"`;
  const piel = `style="fill: var(--piel, #c99a74)"`;
  const partes = [
    `<title>${escapar(titulo)}</title>`,
    // Cuello y escote: piel que asoma bajo la prenda.
    `<path d="M${cx - 14} ${r1(cuello)}L${cx - 14} 160C${cx - 20} 166 ${cx - 34} 171 ${cx - 52} 176L${cx - 52} 200L${cx + 52} 200L${cx + 52} 176C${cx + 34} 171 ${cx + 20} 166 ${cx + 14} 160L${cx + 14} ${r1(cuello)}Z" ${piel} ${trazo}/>`,
    // Orejas, detrás de la cara.
    ...[-1, 1].map(
      (lado) =>
        `<ellipse cx="${r1(cx + lado * orejaX)}" cy="${r1(orejaY)}" rx="4" ry="8.5" ${piel} ${trazo}/>`,
    ),
    `<path class="contorno" transform="translate(${dx} ${dy})" d="${contornoCara(forma)}" ${piel} ${trazo}/>`,
    // Sombra suave bajo la barbilla.
    `<path d="M${cx - 9} ${r1(arriba + largo + 4)}Q${cx} ${r1(arriba + largo + 8)} ${cx + 9} ${r1(arriba + largo + 4)}" fill="none" ${trazo} opacity=".35"/>`,
    `<g class="tela"><path d="${ESCOTES[escote]}" style="fill: var(--tela, #e2a019)" ${trazo}/>${
      escote === 'drapeado' ? `<path d="${PLIEGUES}" fill="none" ${trazo} opacity=".4"/>` : ''
    }</g>`,
  ];
  if (gorro) {
    const iz = r1(cx - frente - 4);
    const de = r1(cx + frente + 4);
    const cima = r1(arriba - 7);
    partes.push(
      `<g class="gorro"><path d="M${iz} ${r1(ala)}C${iz - 1} ${r1(arriba - 2)} ${r1(cx - frente * 0.6)} ${cima} ${cx} ${cima}C${r1(cx + frente * 0.6)} ${cima} ${de + 1} ${r1(arriba - 2)} ${de} ${r1(ala)}C${r1(cx + frente * 0.5)} ${r1(ala - 7)} ${r1(cx - frente * 0.5)} ${r1(ala - 7)} ${iz} ${r1(ala)}Z" fill="#ece8e2" ${trazo}/><path d="M${r1(cx - frente - 2)} ${r1(ala - 5)}C${r1(cx - frente * 0.4)} ${r1(ala - 11)} ${r1(cx + frente * 0.4)} ${r1(ala - 11)} ${r1(cx + frente + 2)} ${r1(ala - 5)}" fill="none" ${trazo} opacity=".35"/></g>`,
    );
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" role="img"${
    clase ? ` class="${clase}"` : ''
  }>${partes.join('')}</svg>`;
};
