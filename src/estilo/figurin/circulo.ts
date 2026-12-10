// Círculo cromático de doce tonos: el rojo arriba y los tonos en el sentido de las agujas del
// reloj, como en tonoDe (HSL). Sobre él se marcan los colores de una armonía.
import { CROMA_NEUTRO, HUES_CIRCULO } from '../armonias.ts';
import { cromaDe, luzDe, tonoDe, type Hex } from '../color.ts';
import { escapar, r1, TINTA, TRAZO } from './cabeza.ts';

export const CENTRO = 60;
const R_FUERA = 56;
const R_DENTRO = 24;
/** Radio de las marcas: sobre el anillo los colores, cerca del centro los neutros. */
export const R_MARCA = 40;
const R_NEUTRO = 12;
/** Luz de los tonos del círculo: los colores con esta luz van a R_MARCA. */
const LUZ_CIRCULO = luzDe(HUES_CIRCULO[0]?.hex ?? '#d83a3a');

/** Ángulo en grados desde arriba, en el sentido de las agujas del reloj. */
export const anguloDe = (hex: Hex): number => tonoDe(hex);

const punto = (angulo: number, r: number): [number, number] => {
  const rad = (angulo * Math.PI) / 180;
  return [CENTRO + r * Math.sin(rad), CENTRO - r * Math.cos(rad)];
};

const cuna = (i: number) => {
  const [a, b] = [i * 30 - 15, i * 30 + 15];
  const [x1, y1] = punto(a, R_FUERA);
  const [x2, y2] = punto(b, R_FUERA);
  const [x3, y3] = punto(b, R_DENTRO);
  const [x4, y4] = punto(a, R_DENTRO);
  return `M${r1(x1)} ${r1(y1)}A${R_FUERA} ${R_FUERA} 0 0 1 ${r1(x2)} ${r1(y2)}L${r1(x3)} ${r1(y3)}A${R_DENTRO} ${R_DENTRO} 0 0 0 ${r1(x4)} ${r1(y4)}Z`;
};

/** Dónde va la marca de un color: su ángulo y su radio. */
export const posicionMarca = (hex: Hex): { angulo: number; radio: number } => ({
  angulo: anguloDe(hex),
  // Sobre el anillo, los colores más claros van más afuera y los más oscuros, más adentro.
  radio:
    cromaDe(hex) < CROMA_NEUTRO
      ? R_NEUTRO
      : Math.min(52, Math.max(28, R_MARCA + (luzDe(hex) - LUZ_CIRCULO) * 90)),
});

const marca = (hex: Hex) => {
  const { angulo, radio } = posicionMarca(hex);
  return `<g class="marca" transform="rotate(${r1(angulo)} ${CENTRO} ${CENTRO})"><path d="M${CENTRO} ${CENTRO}L${CENTRO} ${CENTRO - radio}" stroke="${TINTA}" stroke-width="1.4"/><circle cx="${CENTRO}" cy="${CENTRO - radio}" r="7" fill="${hex}" ${TRAZO} stroke-width="1.8"/></g>`;
};

const union = (marcas: readonly Hex[]) => {
  const puntos = marcas.map((h) => {
    const { angulo, radio } = posicionMarca(h);
    return punto(angulo, radio);
  });
  const d = puntos.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${r1(x)} ${r1(y)}`).join('');
  return `<path class="union" d="${d}${puntos.length > 2 ? 'Z' : ''}" fill="none" stroke="${TINTA}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
};

export type OpcionesCirculo = { titulo: string; marcas?: readonly Hex[]; clase?: string };

/** Círculo de 120 × 120; con marcas, las cuñas que no se usan se atenúan. */
export const circuloSvg = ({ titulo, marcas = [], clase }: OpcionesCirculo): string => {
  const usadas = new Set(
    marcas.filter((h) => cromaDe(h) >= CROMA_NEUTRO).map((h) => Math.round(anguloDe(h) / 30) % 12),
  );
  const cunas = HUES_CIRCULO.map(
    (c, i) =>
      `<path class="cuna" d="${cuna(i)}" fill="${c.hex}" stroke="#fbf4ef" stroke-width="1.5"${
        marcas.length > 0 && !usadas.has(i) ? ' opacity=".35"' : ''
      }><title>${escapar(c.nombre)}</title></path>`,
  ).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img"${
    clase ? ` class="${clase}"` : ''
  }><title>${escapar(titulo)}</title>${cunas}<circle cx="${CENTRO}" cy="${CENTRO}" r="${R_DENTRO - 1}" fill="#fbf4ef"/>${
    marcas.length > 0 ? union(marcas) + marcas.map(marca).join('') : ''
  }</svg>`;
};
