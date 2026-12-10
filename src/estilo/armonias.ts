// Armonías de color sobre el círculo de doce tonos (pasos de 30° en HSL) y su ajuste a los
// colores de una paleta. Módulo puro: lo usan los gráficos y la herramienta de combinar.
import {
  ajustarLuz,
  aOklab,
  cromaDe,
  deOklab,
  distancia,
  luzDe,
  rotarTono,
  tonoDe,
  type Hex,
} from './color.ts';
import type { Color, Paleta } from './paletas.ts';

export const ARMONIAS = ['monocromatica', 'analoga', 'complementaria', 'triada'] as const;
export type Armonia = (typeof ARMONIAS)[number];

export const esArmonia = (x: unknown): x is Armonia =>
  typeof x === 'string' && (ARMONIAS as readonly string[]).includes(x);

const NOMBRES_CIRCULO = [
  'Rojo',
  'Naranja',
  'Amarillo',
  'Lima',
  'Verde',
  'Verde esmeralda',
  'Turquesa',
  'Azul celeste',
  'Azul',
  'Violeta',
  'Magenta',
  'Frambuesa',
] as const;

/** Los doce tonos del círculo, de 30° en 30° desde el rojo, con la misma luz y saturación. */
export const HUES_CIRCULO: readonly Color[] = NOMBRES_CIRCULO.map((nombre, i) => ({
  nombre,
  hex: rotarTono('#d83a3a', i * 30),
}));

/** Un neutro de la misma familia: más claro y casi sin color. */
const neutroDe = (h: Hex): Hex => {
  const [L, a, b] = aOklab(h);
  return deOklab([Math.min(0.94, L + 0.28), a * 0.15, b * 0.15]);
};

/** Tres colores que forman la armonía a partir de `base` (el primero es siempre la base). */
export const armonia = (base: Hex, tipo: Armonia): [Hex, Hex, Hex] => {
  const b = base.toLowerCase();
  switch (tipo) {
    case 'monocromatica':
      return [b, ajustarLuz(b, -0.15), ajustarLuz(b, 0.15)];
    case 'analoga':
      return [b, rotarTono(b, -30), rotarTono(b, 30)];
    case 'complementaria':
      return [b, rotarTono(b, 180), neutroDe(b)];
    case 'triada':
      return [b, rotarTono(b, 120), rotarTono(b, 240)];
  }
};

/**
 * Lleva cada color al más cercano de la paleta (colores y neutros), sin repetir mientras la
 * paleta tenga colores libres.
 */
export const ajustarAPaleta = (colores: readonly Hex[], p: Paleta): Color[] => {
  const candidatos = [...p.colores, ...p.neutros];
  const usados = new Set<string>();
  return colores.map((hex) => {
    const libres = candidatos.filter((c) => !usados.has(c.hex));
    const opciones = libres.length > 0 ? libres : candidatos;
    const elegido = opciones.reduce((mejor, c) =>
      distancia(c.hex, hex) < distancia(mejor.hex, hex) ? c : mejor,
    );
    usados.add(elegido.hex);
    return elegido;
  });
};

/** Por debajo de este croma un color se lee como neutro. */
export const CROMA_NEUTRO = 0.04;

/** Nombre orientativo de un color: el tono del círculo más cercano y si es claro u oscuro. */
export const nombrarColor = (hex: Hex): string => {
  const luz = luzDe(hex);
  const matiz = luz > 0.64 ? ' claro' : luz < 0.42 ? ' oscuro' : '';
  if (cromaDe(hex) < CROMA_NEUTRO) return `Neutro${matiz || ' medio'}`;
  const i = Math.round(tonoDe(hex) / 30) % 12;
  return `${NOMBRES_CIRCULO[i] ?? 'Color'}${matiz}`;
};
