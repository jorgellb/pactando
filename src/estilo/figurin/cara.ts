// Figurín plano: la cabeza con cuello, prenda y complementos, y el esquema de medidas.
// La geometría está en cabeza.ts; los complementos, en prendas.ts.
import type { CorteId } from '../pelo.ts';
import type { FormaCara } from '../test-cara.ts';
import {
  ALTO,
  ALTURA_MEDIDA,
  ANCHO,
  alturaDe,
  contornoCara,
  escapar,
  r1,
  semiancho,
  TINTA,
  TRAZO,
} from './cabeza.ts';
import {
  escoteSvg,
  gafasSvg,
  orejasDe,
  pendienteSvg,
  type Escote,
  type Gafas,
  type Pendiente,
} from './prendas.ts';
import { peinadoCapas } from './peinados.ts';

export { contornoCara } from './cabeza.ts';
export type { Escote } from './prendas.ts';

/** Pliegues de la tela, solo en el drapeado (la tela de las pruebas de color). */
const PLIEGUES = 'M42 200C46 189 53 178 61 170M118 200C114 189 107 178 99 170M80 200L80 186';
const PIEL = 'style="fill: var(--piel, #c99a74)"';

export type OpcionesCara = {
  forma: FormaCara;
  escote?: Escote;
  /** Gorro neutro que tapa el pelo, como en las pruebas de color con telas. */
  gorro?: boolean;
  /** Pelo recogido hacia atrás (deja ver la forma de la cara), pintado con `--pelo`. */
  recogido?: boolean;
  /** Corte de pelo (figurin/peinados.ts), pintado con `--pelo`. */
  peinado?: CorteId;
  pendientes?: Pendiente;
  gafas?: Gafas;
  titulo: string;
  clase?: string;
};

/** Pelo recogido: sigue el nacimiento del pelo y termina en un moño alto (geometría). */
export const peloRecogido = (forma: FormaCara) => {
  const cx = ANCHO / 2;
  const sien = 0.2;
  const ys = alturaDe(forma, sien);
  const hs = semiancho(forma, sien) + 1.5;
  const arriba = alturaDe(forma, 0);
  const f = semiancho(forma, ALTURA_MEDIDA.frente);
  return {
    mono: { cx, cy: r1(arriba - 11), r: 10 },
    d: `M${r1(cx - hs)} ${r1(ys)}C${r1(cx - f - 4)} ${r1(arriba - 2)} ${r1(cx - f * 0.6)} ${r1(arriba - 8)} ${cx} ${r1(arriba - 8)}C${r1(cx + f * 0.6)} ${r1(arriba - 8)} ${r1(cx + f + 4)} ${r1(arriba - 2)} ${r1(cx + hs)} ${r1(ys)}C${r1(cx + f * 0.7)} ${r1(arriba + 3)} ${r1(cx - f * 0.7)} ${r1(arriba + 3)} ${r1(cx - hs)} ${r1(ys)}Z`,
  };
};

const peloRecogidoSvg = (forma: FormaCara) => {
  const { mono, d } = peloRecogido(forma);
  return `<g class="pelo" style="fill: var(--pelo, #3b2a20)"><circle cx="${mono.cx}" cy="${mono.cy}" r="${mono.r}" ${TRAZO}/><path d="${d}" ${TRAZO}/></g>`;
};

/** Gorro neutro de las pruebas de color. */
const gorroSvg = (forma: FormaCara) => {
  const cx = ANCHO / 2;
  const arriba = alturaDe(forma, 0);
  const ala = alturaDe(forma, 0.27);
  const frente = semiancho(forma, ALTURA_MEDIDA.frente);
  const iz = r1(cx - frente - 4);
  const de = r1(cx + frente + 4);
  const cima = r1(arriba - 7);
  return `<g class="gorro"><path d="M${iz} ${r1(ala)}C${iz - 1} ${r1(arriba - 2)} ${r1(cx - frente * 0.6)} ${cima} ${cx} ${cima}C${r1(cx + frente * 0.6)} ${cima} ${de + 1} ${r1(arriba - 2)} ${de} ${r1(ala)}C${r1(cx + frente * 0.5)} ${r1(ala - 7)} ${r1(cx - frente * 0.5)} ${r1(ala - 7)} ${iz} ${r1(ala)}Z" fill="#ece8e2" ${TRAZO}/><path d="M${r1(cx - frente - 2)} ${r1(ala - 5)}C${r1(cx - frente * 0.4)} ${r1(ala - 11)} ${r1(cx + frente * 0.4)} ${r1(ala - 11)} ${r1(cx + frente + 2)} ${r1(ala - 5)}" fill="none" ${TRAZO} opacity=".35"/></g>`;
};

/**
 * Cabeza, cuello y prenda en un lienzo de 160 × 200. La piel se pinta con `--piel` y la
 * tela con `--tela`, así que el mismo dibujo sirve para cualquier tono.
 */
export const caraSvg = ({
  forma,
  escote = 'drapeado',
  gorro = false,
  recogido = false,
  peinado,
  pendientes,
  gafas,
  titulo,
  clase,
}: OpcionesCara) => {
  const dx = 30;
  const dy = 6;
  const cx = dx + ANCHO / 2;
  const cuello = dy + alturaDe(forma, 0.74);
  const barbilla = dy + alturaDe(forma, 1);
  const orejas = orejasDe(forma);
  const pelo = peinado ? peinadoCapas(peinado, forma) : undefined;
  const conOrejas = !pelo || pelo.orejas;
  const partes = [
    `<title>${escapar(titulo)}</title>`,
    // La melena cae por detrás del cuello y de los hombros.
    pelo ? `<g transform="translate(${dx} ${dy})">${pelo.detras}</g>` : '',
    // Cuello y escote: piel que asoma bajo la prenda.
    `<path d="M${cx - 14} ${r1(cuello)}L${cx - 14} 160C${cx - 20} 166 ${cx - 34} 171 ${cx - 52} 176L${cx - 52} 200L${cx + 52} 200L${cx + 52} 176C${cx + 34} 171 ${cx + 20} 166 ${cx + 14} 160L${cx + 14} ${r1(cuello)}Z" ${PIEL} ${TRAZO}/>`,
    `<g transform="translate(${dx} ${dy})">`,
    recogido ? peloRecogidoSvg(forma) : '',
    // Orejas, detrás de la cara.
    ...(conOrejas ? [orejas.izquierda, orejas.derecha] : []).map(
      (x) => `<ellipse cx="${r1(x)}" cy="${r1(orejas.y)}" rx="4" ry="8.5" ${PIEL} ${TRAZO}/>`,
    ),
    `<path class="contorno" d="${contornoCara(forma)}" ${PIEL} ${TRAZO}/>`,
    pelo ? pelo.delante : '',
    pendientes ? pendienteSvg(pendientes, forma) : '',
    gafas ? gafasSvg(gafas, forma) : '',
    gorro ? gorroSvg(forma) : '',
    '</g>',
    // Sombra suave bajo la barbilla.
    `<path d="M${cx - 9} ${r1(barbilla + 4)}Q${cx} ${r1(barbilla + 8)} ${cx + 9} ${r1(barbilla + 4)}" fill="none" ${TRAZO} opacity=".35"/>`,
    `<g class="tela">${escoteSvg(escote)}${
      escote === 'drapeado' ? `<path d="${PLIEGUES}" fill="none" ${TRAZO} opacity=".4"/>` : ''
    }</g>`,
  ];
  // Con pelo hay volumen por encima de la cabeza: el lienzo crece hacia arriba.
  const margen = pelo || recogido ? 26 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${-margen} 160 ${200 + margen}" role="img"${
    clase ? ` class="${clase}"` : ''
  }>${partes.join('')}</svg>`;
};

/** Cota numerada entre dos puntos (la de medidasCaraSvg). */
const cota = (medida: string, x1: number, y1: number, x2: number, y2: number, n: number) => {
  const vertical = x1 === x2;
  const tope = (x: number, y: number) =>
    vertical
      ? `M${r1(x - 3)} ${r1(y)}L${r1(x + 3)} ${r1(y)}`
      : `M${r1(x)} ${r1(y - 3)}L${r1(x)} ${r1(y + 3)}`;
  const [lx, ly] = vertical ? [x1 + 8, (y1 + y2) / 2] : [x2 + 9, y1];
  return `<g class="medida" data-medida="${medida}"><path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}${tope(x1, y1)}${tope(x2, y2)}" stroke="#4e2238" stroke-width="1.3" stroke-linecap="round"/><circle cx="${r1(lx)}" cy="${r1(ly)}" r="5.5" fill="#4e2238"/><text x="${r1(lx)}" y="${r1(ly + 3)}" font-size="8" font-weight="700" fill="#fbf4ef" text-anchor="middle">${n}</text></g>`;
};

/**
 * Esquema de medidas: el contorno de la forma con las líneas de frente, pómulos y mandíbula
 * a su altura real y la del largo a la derecha. Lienzo de 162 × 150.
 */
export const medidasCaraSvg = (forma: FormaCara, titulo: string, clase?: string) => {
  const dx = 18;
  const dy = 10;
  const anchos = (['frente', 'pomulos', 'mandibula'] as const).map((m, i) => {
    const y = dy + alturaDe(forma, ALTURA_MEDIDA[m]);
    const s = semiancho(forma, ALTURA_MEDIDA[m]);
    return cota(m, dx + ANCHO / 2 - s, y, dx + ANCHO / 2 + s, y, i + 1);
  });
  const maximo = Math.max(...[0.25, 0.45, 0.72].map((t) => semiancho(forma, t)));
  const xl = dx + ANCHO / 2 + maximo + 28;
  const largo = cota('largo', xl, dy + alturaDe(forma, 0), xl, dy + alturaDe(forma, 1), 4);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 162 ${ALTO + 2 * dy}" role="img"${
    clase ? ` class="${clase}"` : ''
  }><title>${escapar(titulo)}</title><path transform="translate(${dx} ${dy})" d="${contornoCara(forma)}" style="fill: var(--piel, #e8c9ae)" stroke="${TINTA}" stroke-width="1.2"/>${anchos.join('')}${largo}</svg>`;
};
