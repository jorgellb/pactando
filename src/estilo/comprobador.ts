// «¿Me favorece este color?»: compara un color cualquiera (de una prenda, de una foto o
// elegido a mano) con una paleta. Es una orientación: la luz de la tienda, la pantalla y la
// cámara cambian los colores, y la prueba buena sigue siendo la tela junto a la cara.
import { distancia, hexValido, type Hex } from './color.ts';
import { PALETAS, paleta, type Color, type SubtipoId } from './paletas.ts';

/** Hasta aquí un color se lee como uno de la paleta (distancia en OKLab). */
export const UMBRAL_DENTRO = 0.05;
/** Hasta aquí se parece a la paleta lo bastante como para probarlo. */
export const UMBRAL_CERCA = 0.1;
/** Un color de «mejor lejos» manda si está a esta distancia y más cerca que los de la paleta. */
export const UMBRAL_LEJOS = 0.06;

export type Veredicto = 'dentro' | 'cerca' | 'lejos' | 'fuera' | 'invalido';

export type ResultadoComprobador = {
  veredicto: Veredicto;
  /** Distancia al color más parecido de la paleta (colores y neutros). */
  distancia: number;
  /** Los tres colores de la paleta más parecidos, del más cercano al más lejano. */
  parecidos: Color[];
  /** El color de «mejor lejos» que ha decidido el veredicto, si es el caso. */
  evitarCercano?: Color;
};

const porCercania = (hex: Hex, colores: readonly Color[]) =>
  colores.map((c) => ({ c, d: distancia(hex, c.hex) })).toSorted((a, b) => a.d - b.d);

export const comprobarColor = (hex: Hex, id: SubtipoId): ResultadoComprobador => {
  if (!hexValido(hex)) return { veredicto: 'invalido', distancia: Infinity, parecidos: [] };
  const p = paleta(id);
  const propios = porCercania(hex, [...p.colores, ...p.neutros]);
  const malos = porCercania(hex, p.evitar);
  const dP = propios[0]?.d ?? Infinity;
  const malo = malos[0];
  const parecidos = propios.slice(0, 3).map((x) => x.c);
  if (malo && malo.d <= UMBRAL_LEJOS && malo.d < dP) {
    return { veredicto: 'lejos', distancia: dP, parecidos, evitarCercano: malo.c };
  }
  const veredicto = dP <= UMBRAL_DENTRO ? 'dentro' : dP <= UMBRAL_CERCA ? 'cerca' : 'fuera';
  return { veredicto, distancia: dP, parecidos };
};

/** Las doce paletas ordenadas por lo cerca que tienen un color parecido a este. */
export const paletasPara = (hex: Hex): Array<{ id: SubtipoId; distancia: number; color: Color }> =>
  PALETAS.map((p) => {
    const [mejor] = porCercania(hex, [...p.colores, ...p.neutros]);
    return { id: p.id, distancia: mejor?.d ?? Infinity, color: mejor?.c ?? { nombre: '', hex } };
  }).toSorted((a, b) => a.distancia - b.distancia);

const mediana = (xs: number[]) => {
  const o = xs.toSorted((a, b) => a - b);
  return o[Math.floor(o.length / 2)] ?? 0;
};
const dos = (n: number) => Math.round(n).toString(16).padStart(2, '0');

/**
 * Color de una zona cuadrada de una imagen (RGBA, fila a fila), como mediana por canal: así
 * un brillo, una costura o un píxel suelto no cambian el resultado. Ignora lo transparente.
 */
export const muestrear = (
  datos: Uint8ClampedArray,
  ancho: number,
  alto: number,
  x: number,
  y: number,
  radio: number,
): Hex | null => {
  const r: number[] = [];
  const g: number[] = [];
  const b: number[] = [];
  const cx = Math.round(x);
  const cy = Math.round(y);
  for (let j = Math.max(0, cy - radio); j <= Math.min(alto - 1, cy + radio); j++) {
    for (let i = Math.max(0, cx - radio); i <= Math.min(ancho - 1, cx + radio); i++) {
      const k = (j * ancho + i) * 4;
      if ((datos[k + 3] ?? 0) < 200) continue;
      r.push(datos[k] ?? 0);
      g.push(datos[k + 1] ?? 0);
      b.push(datos[k + 2] ?? 0);
    }
  }
  if (r.length === 0) return null;
  return `#${dos(mediana(r))}${dos(mediana(g))}${dos(mediana(b))}`;
};
