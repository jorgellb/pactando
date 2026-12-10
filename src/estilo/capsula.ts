// Armario cápsula: una lista corta de prendas básicas en los colores de una paleta, con el
// corte que las ideas de la guía sugieren para cada silueta, y conjuntos que siguen la regla
// 60-30-10 (un neutro de base, una prenda de color y un acento). La lista de «ya lo tengo»
// vive en el navegador y se valida al leerla.
import { cromaDe, distancia, luminancia } from './color.ts';
import { DEGRADADO_METAL, paleta, type Color, type SubtipoId } from './paletas.ts';
import type { Silueta } from './test-cuerpo.ts';

export const CLAVE_ARMARIO = 'pcm-armario';

export type Zona = 'base' | 'color' | 'acento';
export type PrendaId = (typeof PRENDAS_CAPSULA)[number];
export type Prenda = { id: PrendaId; nombre: string; zona: Zona; color: Color; nota?: string };

export const PRENDAS_CAPSULA = [
  'abrigo',
  'chaqueta',
  'pantalon',
  'falda',
  'camiseta',
  'camisa',
  'punto-base',
  'blusa',
  'jersey',
  'vestido',
  'kimono',
  'top',
  'panuelo',
  'bolso',
  'botines',
  'sandalias',
  'cinturon',
  'joyas',
] as const;

type ConCorte = 'chaqueta' | 'pantalon' | 'falda' | 'blusa' | 'vestido';

/** Cortes por silueta, tomados de las ideas de «Cuerpo y proporciones». */
const CORTES: Record<ConCorte, Record<Silueta | 'todas', string>> = {
  chaqueta: {
    todas: 'Blazer',
    A: 'Chaqueta corta a la cintura',
    V: 'Chaqueta sin hombreras',
    H: 'Chaqueta ceñida a la cintura',
    X: 'Chaqueta entallada',
    O: 'Chaqueta larga y abierta',
  },
  pantalon: {
    todas: 'Pantalón recto',
    A: 'Pantalón de pierna ancha',
    V: 'Pantalón palazzo',
    H: 'Pantalón con pinzas',
    X: 'Pantalón de tiro alto',
    O: 'Pantalón recto',
  },
  falda: {
    todas: 'Falda midi',
    A: 'Falda en A',
    V: 'Falda con vuelo',
    H: 'Falda plisada',
    X: 'Falda lápiz',
    O: 'Falda recta midi',
  },
  blusa: {
    todas: 'Blusa fluida',
    A: 'Blusa de escote barco',
    V: 'Blusa de escote en pico',
    H: 'Blusa con peplum',
    X: 'Blusa cruzada',
    O: 'Blusa de cuello camisero',
  },
  vestido: {
    todas: 'Vestido midi',
    A: 'Vestido cruzado',
    V: 'Vestido con vuelo y escote en pico',
    H: 'Vestido cruzado con cinturón',
    X: 'Vestido entallado con cinturón',
    O: 'Vestido camisero suelto',
  },
};

const NOMBRES_FIJOS: Record<Exclude<PrendaId, ConCorte | 'joyas'>, string> = {
  abrigo: 'Abrigo largo',
  camiseta: 'Camiseta lisa',
  camisa: 'Camisa',
  'punto-base': 'Jersey fino',
  jersey: 'Jersey de punto',
  kimono: 'Kimono o cárdigan largo',
  top: 'Top de crochet',
  panuelo: 'Pañuelo',
  bolso: 'Bolso',
  botines: 'Botines',
  sandalias: 'Sandalias',
  cinturon: 'Cinturón',
};

const NOTAS: Partial<Record<PrendaId, string>> = {
  panuelo: 'El color más vivo, cerca de la cara: el que da luz al conjunto.',
  kimono: 'La capa boho que cambia un conjunto liso.',
  joyas: 'El metal que mejor acompaña a tu paleta.',
};

const METAL: Record<string, string> = {
  oro: 'oro',
  plata: 'plata',
  'oro-rosa': 'oro rosa',
  bronce: 'bronce',
  cobre: 'cobre',
};

const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Colores variados: empieza por el primero de la paleta y añade el más alejado de los ya elegidos. */
const variados = (colores: readonly Color[], n: number): Color[] => {
  const elegidos: Color[] = colores.slice(0, 1);
  while (elegidos.length < Math.min(n, colores.length)) {
    const siguiente = colores
      .filter((c) => !elegidos.includes(c))
      .map((c) => ({ c, d: Math.min(...elegidos.map((e) => distancia(e.hex, c.hex))) }))
      .toSorted((a, b) => b.d - a.d)[0];
    if (!siguiente) break;
    elegidos.push(siguiente.c);
  }
  return elegidos;
};

const fijo = (k: keyof typeof NOMBRES_FIJOS) => NOMBRES_FIJOS[k];

export const capsulaDe = (id: SubtipoId, silueta?: Silueta): Prenda[] => {
  const p = paleta(id);
  const n = p.neutros.toSorted((a, b) => luminancia(a.hex) - luminancia(b.hex));
  const neutro = (i: number): Color =>
    n[Math.min(i, n.length - 1)] ?? { nombre: '', hex: '#808080' };
  const [c1, c2, c3, c4, c5] = variados(p.colores, 5);
  const resto = p.colores.filter((c) => ![c1, c2, c3, c4, c5].includes(c));
  const vivo = resto.toSorted((a, b) => cromaDe(b.hex) - cromaDe(a.hex))[0] ?? c1;
  const metal = p.metales[0] ?? 'oro';
  const corte = (k: ConCorte) => CORTES[k][silueta ?? 'todas'];

  const lista: Array<[PrendaId, string, Zona, Color | undefined]> = [
    ['abrigo', fijo('abrigo'), 'base', neutro(1)],
    ['chaqueta', corte('chaqueta'), 'base', neutro(2)],
    ['pantalon', corte('pantalon'), 'base', neutro(0)],
    ['falda', corte('falda'), 'base', neutro(1)],
    ['camiseta', fijo('camiseta'), 'base', neutro(3)],
    ['camisa', fijo('camisa'), 'base', neutro(3)],
    ['punto-base', fijo('punto-base'), 'base', neutro(2)],
    ['blusa', corte('blusa'), 'color', c1],
    ['jersey', fijo('jersey'), 'color', c2],
    ['vestido', corte('vestido'), 'color', c3],
    ['kimono', fijo('kimono'), 'color', c4],
    ['top', fijo('top'), 'color', c5],
    ['panuelo', fijo('panuelo'), 'acento', vivo],
    ['bolso', fijo('bolso'), 'acento', neutro(1)],
    ['botines', fijo('botines'), 'acento', neutro(0)],
    ['sandalias', fijo('sandalias'), 'acento', neutro(2)],
    ['cinturon', fijo('cinturon'), 'acento', neutro(0)],
    [
      'joyas',
      `Joyas en ${METAL[metal] ?? metal}`,
      'acento',
      { nombre: mayuscula(METAL[metal] ?? metal), hex: DEGRADADO_METAL[metal][0] },
    ],
  ];
  return lista.map(([pid, nombre, zona, color]) => {
    const prenda: Prenda = { id: pid, nombre, zona, color: color ?? neutro(1) };
    const nota = NOTAS[pid];
    if (nota) prenda.nota = nota;
    return prenda;
  });
};

export type Conjunto = { base: Prenda; principal: Prenda; acento: Prenda };

/** Conjuntos 60-30-10 con las prendas de la cápsula, variados y sin repetir. */
export const conjuntosDe = (capsula: readonly Prenda[], cuantos = 8): Conjunto[] => {
  const de = (ids: PrendaId[]) => ids.flatMap((i) => capsula.filter((x) => x.id === i));
  const bases = de(['pantalon', 'falda']);
  const principales = capsula.filter((x) => x.zona === 'color');
  const acentos = de(['panuelo', 'joyas', 'bolso']);
  const vistos = new Set<string>();
  const salida: Conjunto[] = [];
  for (
    let i = 0;
    salida.length < cuantos && i < bases.length * principales.length * acentos.length;
    i++
  ) {
    const base = bases[i % bases.length];
    const principal = principales[i % principales.length];
    const acento = acentos[i % acentos.length];
    if (!base || !principal || !acento) break;
    const clave = `${base.id}+${principal.id}+${acento.id}`;
    if (vistos.has(clave) || acento.color.hex === principal.color.hex) continue;
    vistos.add(clave);
    salida.push({ base, principal, acento });
  }
  return salida;
};

export type Armario = { v: 1; tengo: PrendaId[] };

const esPrenda = (x: unknown): x is PrendaId =>
  typeof x === 'string' && (PRENDAS_CAPSULA as readonly string[]).includes(x);

/** Lee la lista de «ya lo tengo»; `null` si no hay o no es de esta versión. */
export const leerArmario = (raw: string | null): Armario | null => {
  if (raw === null) return null;
  let datos: unknown;
  try {
    datos = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof datos !== 'object' || datos === null || Array.isArray(datos)) return null;
  const o = datos as Record<string, unknown>;
  if (o.v !== 1) return null;
  const tengo = Array.isArray(o.tengo) ? [...new Set(o.tengo.filter(esPrenda))] : [];
  return { v: 1, tengo };
};
