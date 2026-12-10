// La carta de estilo: la ficha de la lectora (paleta, forma de cara y silueta) dibujada en una
// tarjeta de 1080 × 1350 para guardar en el móvil, imprimir o compartir, y una carta de
// bolsillo con la paleta, del tamaño de una tarjeta de crédito. Lo que falta en la ficha se
// dibuja como un hueco que dice qué test lo completa.
import { contornoCara, escapar } from './figurin/cabeza.ts';
import { siluetaSvg } from './figurin/silueta.ts';
import type { Escote, Gafas, Pendiente } from './figurin/prendas.ts';
import { DEGRADADO_METAL, paleta, type Color, type SubtipoId } from './paletas.ts';
import { CORTES, CORTES_POR_FORMA } from './pelo.ts';
import type { FormaCara } from './test-cara.ts';
import type { Silueta } from './test-cuerpo.ts';
import { textosEstilo } from './textos.ts';

export const ANCHO_CARTA = 1080;
export const ALTO_CARTA = 1350;

const INDIGO = '#232b5e';
const CIRUELA = '#4e2238';
const LIENZO = '#fbf4ef';
const ARENA = '#f7eae2';
const AZAFRAN = '#e2a019';
const PIEL = '#c99a74';
const SERIF = 'font-family="Fraunces, Georgia, serif"';
const SANS = 'font-family="Instrument Sans, Helvetica, Arial, sans-serif"';

const ESCOTE: Record<Escote, string> = {
  drapeado: 'drapeado',
  redondo: 'redondo',
  pico: 'en pico',
  barco: 'barco',
  cuadrado: 'cuadrado',
};
const PENDIENTES: Record<Pendiente, string> = {
  boton: 'de botón',
  aro: 'de aro',
  lagrima: 'de lágrima',
  largo: 'largos',
  geometrico: 'geométricos',
};
const GAFAS: Record<Gafas, string> = {
  redondas: 'redondas',
  ovaladas: 'ovaladas',
  cuadradas: 'cuadradas',
  'ojo-de-gato': 'de ojo de gato',
  aviador: 'de aviador',
};

/** Reparte un texto en líneas de como mucho `ancho` caracteres, sin partir palabras. */
export const envolver = (texto: string, ancho: number): string[] => {
  const lineas: string[] = [];
  let actual = '';
  for (const palabra of texto.split(/\s+/).filter(Boolean)) {
    if (!actual) actual = palabra;
    else if (actual.length + 1 + palabra.length <= ancho) actual += ` ${palabra}`;
    else {
      lineas.push(actual);
      actual = palabra;
    }
  }
  if (actual) lineas.push(actual);
  return lineas;
};

const texto = (x: number, y: number, contenido: string, atributos: string) =>
  `<text x="${x}" y="${y}" ${atributos}>${escapar(contenido)}</text>`;
const rotulo = (x: number, y: number, contenido: string) =>
  texto(
    x,
    y,
    contenido.toUpperCase(),
    `${SANS} font-size="17" font-weight="700" letter-spacing="3" fill="${CIRUELA}"`,
  );
const parrafo = (x: number, y: number, lineas: string[], tam = 21, salto = 30) =>
  lineas
    .map((l, i) => texto(x, y + i * salto, l, `${SANS} font-size="${tam}" fill="${INDIGO}"`))
    .join('');
const muestra = (x: number, y: number, w: number, h: number, c: Color, r = 14) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c.hex}" stroke="${INDIGO}" stroke-opacity=".15"/>`;

const hueco = (cual: string, x: number, y: number, w: number, h: number, frase: string) =>
  `<g data-hueco="${cual}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${ARENA}" stroke="${INDIGO}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="8 8"/>${parrafo(
    x + 28,
    y + h / 2 - 8,
    envolver(frase, Math.floor((w - 56) / 11)),
    21,
    30,
  )}</g>`;

const bloquePaleta = (id: SubtipoId | undefined) => {
  if (!id) {
    return hueco(
      'subtipo',
      72,
      220,
      936,
      420,
      'Haz el test de colorimetría para añadir aquí tu paleta.',
    );
  }
  const p = paleta(id);
  const te = textosEstilo('es');
  const cw = (936 - 5 * 12) / 6;
  const ch = 96;
  const colores = p.colores
    .slice(0, 12)
    .map((c, i) => {
      const x = 72 + (i % 6) * (cw + 12);
      const y = 270 + Math.floor(i / 6) * (ch + 46);
      return `${muestra(x, y, cw, ch, c)}${texto(x + 2, y + ch + 26, c.nombre, `${SANS} font-size="15" fill="${INDIGO}"`)}`;
    })
    .join('');
  const neutros = p.neutros.map((c, i) => muestra(72 + i * 82, 600, 70, 52, c, 12)).join('');
  const metales = p.metales
    .map((m, i) => {
      const [a, b] = DEGRADADO_METAL[m];
      return `<circle cx="${452 + i * 62}" cy="626" r="25" fill="${b}" stroke="${a}" stroke-width="7"/>`;
    })
    .join('');
  const lejos = p.evitar
    .map((c, i) => {
      const x = 720 + i * 82;
      return `${muestra(x, 600, 70, 52, c, 12)}<path d="M${x + 6} ${646}L${x + 64} ${606}" stroke="${LIENZO}" stroke-width="4"/>`;
    })
    .join('');
  return [
    texto(72, 250, p.nombre, `${SERIF} font-size="44" fill="${INDIGO}"`),
    texto(
      1008,
      250,
      te.estaciones[p.estacion],
      `${SANS} font-size="20" fill="${CIRUELA}" text-anchor="end"`,
    ),
    colores,
    rotulo(72, 590, te.paleta.neutros.split(' ')[0] ?? 'Neutros'),
    neutros,
    rotulo(430, 590, te.paleta.metales),
    metales,
    rotulo(720, 590, 'Lejos de la cara'),
    lejos,
  ].join('');
};

const bloqueCara = (forma: FormaCara | undefined) => {
  if (!forma)
    return hueco(
      'forma',
      72,
      790,
      440,
      440,
      'Haz el test de forma de cara para añadir tus cortes, escotes y gafas.',
    );
  const te = textosEstilo('es');
  const d = te.recomendacionesCara[forma].dibujo;
  const cortes = CORTES_POR_FORMA[forma].si.slice(0, 3).map((c) => CORTES[c].nombre);
  const lineas = [
    `Escote ${ESCOTE[d.escote]}`,
    `Pendientes ${PENDIENTES[d.pendientes]}`,
    `Gafas ${GAFAS[d.gafas]}`,
  ];
  return [
    texto(72, 820, te.cara.nombres[forma], `${SERIF} font-size="36" fill="${INDIGO}"`),
    `<path d="${contornoCara(forma)}" transform="translate(80 860) scale(1.45)" fill="${PIEL}" stroke="${INDIGO}" stroke-width="1.6"/>`,
    parrafo(260, 890, lineas),
    rotulo(260, 1010, 'Cortes'),
    // Un corte por línea: a este tamaño caben los nombres más largos sin partirse.
    parrafo(
      260,
      1046,
      cortes.flatMap((c) => envolver(c, 26)),
      19,
      28,
    ),
  ].join('');
};

const bloqueSilueta = (s: Silueta | undefined) => {
  if (!s)
    return hueco(
      'silueta',
      568,
      790,
      440,
      440,
      'Haz el test de cuerpo y proporciones para añadir tu silueta.',
    );
  const te = textosEstilo('es');
  const objetivo = te.recomendacionesCuerpo[s].objetivo.split(/(?<=\.)\s/)[0] ?? '';
  return [
    texto(568, 820, te.cuerpo.nombres[s], `${SERIF} font-size="36" fill="${INDIGO}"`),
    // El figurín de la guía, con brazos, incrustado como un SVG dentro de la carta.
    siluetaSvg({ silueta: s, titulo: te.cuerpo.nombres[s], id: `carta-${s}` }).replace(
      '<svg ',
      '<svg x="560" y="850" width="170" height="410" ',
    ),
    parrafo(740, 890, envolver(objetivo, 22).slice(0, 10)),
  ].join('');
};

export type DatosCarta = { subtipo?: SubtipoId; forma?: FormaCara; silueta?: Silueta };
export type OpcionesCarta = { titulo?: string; pie?: string };

export const cartaSvg = (
  { subtipo, forma, silueta }: DatosCarta,
  {
    titulo = 'Mi carta de estilo',
    pie = 'pactandoconlamoda.com · Estilo personal',
  }: OpcionesCarta = {},
): string => {
  const rayos = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const p = (r: number) =>
      `${(990 + r * Math.cos(a)).toFixed(1)} ${(110 + r * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(30)}L${p(44)}" stroke="${AZAFRAN}" stroke-width="4" stroke-linecap="round"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ANCHO_CARTA} ${ALTO_CARTA}" width="${ANCHO_CARTA}" height="${ALTO_CARTA}" role="img" aria-label="${escapar(titulo)}"><title>${escapar(titulo)}</title><rect width="${ANCHO_CARTA}" height="${ALTO_CARTA}" fill="${LIENZO}"/><rect x="28" y="28" width="${ANCHO_CARTA - 56}" height="${ALTO_CARTA - 56}" rx="44" fill="none" stroke="${INDIGO}" stroke-width="2"/>${rayos}<circle cx="990" cy="110" r="22" fill="${AZAFRAN}"/>${rotulo(72, 92, 'Pactando con la Moda')}${texto(72, 160, titulo, `${SERIF} font-size="64" fill="${INDIGO}"`)}${bloquePaleta(subtipo)}<path d="M72 712H1008" stroke="${INDIGO}" stroke-opacity=".2" stroke-width="2"/>${rotulo(72, 768, 'Tu cara')}${rotulo(568, 768, 'Tu silueta')}${bloqueCara(forma)}${bloqueSilueta(silueta)}${texto(ANCHO_CARTA / 2, 1296, pie, `${SANS} font-size="18" fill="${CIRUELA}" text-anchor="middle"`)}</svg>`;
};

/** Carta de bolsillo (85,6 × 54 mm, a 10 unidades por milímetro) con la paleta; sin paleta, nada. */
export const bolsilloSvg = (id: SubtipoId | undefined): string | null => {
  if (!id) return null;
  const p = paleta(id);
  const cw = (856 - 80 - 5 * 10) / 6;
  const colores = p.colores
    .slice(0, 12)
    .map((c, i) => muestra(40 + (i % 6) * (cw + 10), 96 + Math.floor(i / 6) * 130, cw, 120, c, 10))
    .join('');
  const neutros = p.neutros.map((c, i) => muestra(40 + i * 92, 372, 82, 60, c, 10)).join('');
  const metales = p.metales
    .map((m, i) => {
      const [a, b] = DEGRADADO_METAL[m];
      return `<circle cx="${560 + i * 72}" cy="402" r="28" fill="${b}" stroke="${a}" stroke-width="7"/>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 856 540" role="img" aria-label="${escapar(`Paleta ${p.nombre}`)}"><title>${escapar(`Paleta ${p.nombre}`)}</title><rect width="856" height="540" rx="36" fill="${LIENZO}" stroke="${INDIGO}" stroke-width="3"/>${texto(40, 70, p.nombre, `${SERIF} font-size="40" fill="${INDIGO}"`)}${colores}${neutros}${metales}${texto(428, 500, 'pactandoconlamoda.com', `${SANS} font-size="20" fill="${CIRUELA}" text-anchor="middle"`)}</svg>`;
};
