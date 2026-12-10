// Figurín plano: prendas y complementos junto a la cara. Los escotes van en el lienzo de
// 160 × 200 de caraSvg; pendientes y gafas, en la caja de 100 × 130 de la cara, colocados
// sobre las orejas y la línea de los ojos de cada forma.
import type { FormaCara } from '../test-cara.ts';
import { ANCHO, alturaDe, r1, semiancho, TINTA, TRAZO } from './cabeza.ts';
import { ALTURAS_SILUETA, siluetaSvg } from './silueta.ts';

export const TIPOS_ESCOTE = ['drapeado', 'redondo', 'pico', 'barco', 'cuadrado'] as const;
export type Escote = (typeof TIPOS_ESCOTE)[number];

/** Borde de la prenda, de hombro izquierdo a hombro derecho (lienzo de 160 × 200). */
export const ESCOTES: Record<Escote, string> = {
  drapeado: 'M0 200L0 182C24 166 52 160 80 163C108 160 136 166 160 182L160 200Z',
  redondo:
    'M0 200L0 186C6 176 28 168 54 165C60 181 100 181 106 165C132 168 154 176 160 186L160 200Z',
  pico: 'M0 200L0 186C6 176 28 168 56 165L80 193L104 165C132 168 154 176 160 186L160 200Z',
  barco: 'M0 200L0 186C6 179 20 172 36 170C60 176 100 176 124 170C140 172 154 179 160 186L160 200Z',
  cuadrado:
    'M0 200L0 186C6 176 28 168 56 165L58 186L102 186L104 165C132 168 154 176 160 186L160 200Z',
};

export const escoteSvg = (t: Escote) =>
  `<path d="${ESCOTES[t]}" style="fill: var(--tela, #e2a019)" ${TRAZO}/>`;

export const TIPOS_PENDIENTE = ['boton', 'aro', 'lagrima', 'largo', 'geometrico'] as const;
export type Pendiente = (typeof TIPOS_PENDIENTE)[number];

const METAL = 'style="fill: var(--metal, #e2a019)"';

/** Un pendiente colgando del lóbulo en (x, y). */
const PENDIENTE: Record<Pendiente, (x: number, y: number) => string> = {
  boton: (x, y) => `<circle cx="${r1(x)}" cy="${r1(y + 1)}" r="2.6" ${METAL} ${TRAZO}/>`,
  aro: (x, y) =>
    `<circle cx="${r1(x)}" cy="${r1(y + 6)}" r="6" fill="none" stroke="${TINTA}" stroke-width="1.6"/>`,
  lagrima: (x, y) =>
    `<path d="M${r1(x)} ${r1(y)}C${r1(x + 5)} ${r1(y + 7)} ${r1(x + 5)} ${r1(y + 12)} ${r1(x)} ${r1(y + 12)}C${r1(x - 5)} ${r1(y + 12)} ${r1(x - 5)} ${r1(y + 7)} ${r1(x)} ${r1(y)}Z" ${METAL} ${TRAZO}/>`,
  largo: (x, y) =>
    `<path d="M${r1(x)} ${r1(y)}L${r1(x)} ${r1(y + 20)}" stroke="${TINTA}" stroke-width="1.2"/><circle cx="${r1(x)}" cy="${r1(y + 10)}" r="1.6" ${METAL} ${TRAZO}/><circle cx="${r1(x)}" cy="${r1(y + 22)}" r="2.6" ${METAL} ${TRAZO}/>`,
  geometrico: (x, y) =>
    `<path d="M${r1(x)} ${r1(y)}L${r1(x + 5)} ${r1(y + 10)}L${r1(x - 5)} ${r1(y + 10)}Z" ${METAL} ${TRAZO}/>`,
};

/** Altura de las orejas, como fracción del largo de la cara. */
export const ALTURA_OREJA = 0.46;

export const orejasDe = (forma: FormaCara) => {
  const x = semiancho(forma, ALTURA_OREJA) + 1.5;
  return { izquierda: ANCHO / 2 - x, derecha: ANCHO / 2 + x, y: alturaDe(forma, ALTURA_OREJA) };
};

export const pendienteSvg = (t: Pendiente, forma: FormaCara) => {
  const o = orejasDe(forma);
  const lobulo = o.y + 7.5;
  return [o.izquierda, o.derecha]
    .map((x) => `<g class="pendiente">${PENDIENTE[t](x, lobulo)}</g>`)
    .join('');
};

export const TIPOS_GAFAS = ['redondas', 'ovaladas', 'cuadradas', 'ojo-de-gato', 'aviador'] as const;
export type Gafas = (typeof TIPOS_GAFAS)[number];

/** Un cristal centrado en (x, y), de ancho a y alto h; `lado` = −1 izquierda, 1 derecha. */
const CRISTAL: Record<Gafas, (x: number, y: number, a: number, h: number, lado: number) => string> =
  {
    redondas: (x, y, a) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(a / 2)}"/>`,
    ovaladas: (x, y, a, h) =>
      `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a / 2)}" ry="${r1(h / 2.2)}"/>`,
    cuadradas: (x, y, a, h) =>
      `<rect x="${r1(x - a / 2)}" y="${r1(y - h / 2)}" width="${r1(a)}" height="${r1(h)}" rx="2.5"/>`,
    'ojo-de-gato': (x, y, a, h, lado) => {
      const fuera = x + (lado * a) / 2;
      const dentro = x - (lado * a) / 2;
      return `<path d="M${r1(dentro)} ${r1(y - h / 3)}L${r1(fuera + lado * 2)} ${r1(y - h / 2 - 3)}C${r1(fuera)} ${r1(y + h / 3)} ${r1(x)} ${r1(y + h / 2)} ${r1(x)} ${r1(y + h / 2)}C${r1(dentro)} ${r1(y + h / 2)} ${r1(dentro)} ${r1(y)} ${r1(dentro)} ${r1(y - h / 3)}Z"/>`;
    },
    aviador: (x, y, a, h, lado) => {
      const fuera = x + (lado * a) / 2;
      const dentro = x - (lado * a) / 2;
      return `<path d="M${r1(dentro)} ${r1(y - h / 2)}L${r1(fuera)} ${r1(y - h / 2)}C${r1(fuera + lado)} ${r1(y + h / 2)} ${r1(x + (lado * a) / 4)} ${r1(y + h / 2 + 3)} ${r1(x)} ${r1(y + h / 2 + 2)}C${r1(dentro)} ${r1(y + h / 2)} ${r1(dentro)} ${r1(y)} ${r1(dentro)} ${r1(y - h / 2)}Z"/>`;
    },
  };

/** Línea de los ojos, como fracción del largo de la cara. */
export const ALTURA_OJOS = 0.42;

export const gafasSvg = (t: Gafas, forma: FormaCara) => {
  const y = alturaDe(forma, ALTURA_OJOS);
  const mitad = semiancho(forma, ALTURA_OJOS);
  const a = mitad * 0.72;
  const h = a * (t === 'aviador' ? 0.85 : 0.72);
  const xs = [ANCHO / 2 - mitad * 0.48, ANCHO / 2 + mitad * 0.48];
  const cristales = xs
    .map(
      (x, i) =>
        `<g class="cristal" fill="#fbf4ef" fill-opacity=".35" stroke="${TINTA}" stroke-width="1.6">${CRISTAL[t](x, y, a, h, i === 0 ? -1 : 1)}</g>`,
    )
    .join('');
  const [iz, de] = xs as [number, number];
  const puente = `<path class="puente" d="M${r1(iz + a / 2)} ${r1(y - 1)}Q${ANCHO / 2} ${r1(y - 4)} ${r1(de - a / 2)} ${r1(y - 1)}" fill="none" stroke="${TINTA}" stroke-width="1.4"/>`;
  const patillas = `<path d="M${r1(iz - a / 2)} ${r1(y - 2)}L${r1(ANCHO / 2 - mitad)} ${r1(y - 3)}M${r1(de + a / 2)} ${r1(y - 2)}L${r1(ANCHO / 2 + mitad)} ${r1(y - 3)}" stroke="${TINTA}" stroke-width="1.4"/>`;
  return `<g class="gafas">${patillas}${cristales}${puente}</g>`;
};

// --- Conjunto de cuerpo entero (regla 60/30/10) ---------------------------------------------

const zona = (proporcion: number, n: number, cuerpo: string) =>
  `<g data-proporcion="${proporcion}" style="fill: var(--c${n})">${cuerpo}</g>`;
const rect = (x: number, y: number, w: number, alto: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${alto}"/>`;

export type OpcionesFigurin = { titulo: string; id?: string; clase?: string };

/**
 * Figura vestida con tres zonas: la base de un color (60: parte de arriba y pantalón), una
 * chaqueta larga abierta (30) y los complementos (10: cinturón, bolso y zapatos). Los colores
 * salen de `--c1`, `--c2` y `--c3`.
 */
export const figurinSvg = ({ titulo, id = 'figurin', clase }: OpcionesFigurin): string => {
  const h = ALTURAS_SILUETA;
  const costura = `<path d="M50 ${h.hombros}L50 ${h.rodilla}M70 ${h.hombros}L70 ${h.rodilla}M0 ${h.rodilla}L120 ${h.rodilla}" fill="none" ${TRAZO} opacity=".55"/>`;
  const ropa = [
    zona(60, 1, rect(0, h.cuello + 4, 120, h.tobillo - h.cuello - 4)),
    zona(
      30,
      2,
      rect(0, h.hombros - 3, 50, h.rodilla - h.hombros + 3) +
        rect(70, h.hombros - 3, 50, h.rodilla - h.hombros + 3),
    ),
    zona(10, 3, rect(50, h.cintura - 3, 20, 6) + rect(0, h.tobillo, 120, h.suelo - h.tobillo)),
    costura,
  ].join('');
  // El bolso cuelga fuera del cuerpo, a la altura de la cadera: va encima, sin recorte.
  const bolso = `<g style="fill: var(--c3)"><path d="M44 ${h.hombros}L96 ${h.cadera - 4}" fill="none" stroke="var(--c3)" stroke-width="1.6"/><rect x="90" y="${h.cadera - 6}" width="18" height="15" rx="3" ${TRAZO}/></g>`;
  return siluetaSvg({ silueta: 'H', titulo, id, ropa, encima: bolso, ...(clase ? { clase } : {}) });
};
