// Pelo: cortes (con las texturas a las que se adaptan), tonos de pelo por paleta y cortes
// por forma de cara. Datos y recomendador puros; los dibujos están en figurin/peinados.ts.
import type { Color, SubtipoId } from './paletas.ts';
import type { FormaCara } from './test-cara.ts';

export type Textura = 'liso' | 'ondulado' | 'rizado' | 'afro';
export const TEXTURAS: readonly Textura[] = ['liso', 'ondulado', 'rizado', 'afro'];

export const CORTE_IDS = [
  'pixie',
  'bob-corto',
  'bob-largo',
  'media-melena',
  'capas-largas',
  'flequillo-cortina',
  'flequillo-recto',
  'raya-lateral-larga',
  'ondas-volumen-lateral',
  'rizos-definidos',
  'afro-redondo',
  'mono-alto',
] as const;
export type CorteId = (typeof CORTE_IDS)[number];

export const esCorte = (x: unknown): x is CorteId =>
  typeof x === 'string' && (CORTE_IDS as readonly string[]).includes(x);

export const CORTES: Record<CorteId, { nombre: string; texturas: Textura[] }> = {
  pixie: { nombre: 'Pixie con volumen arriba', texturas: ['liso', 'ondulado', 'rizado', 'afro'] },
  'bob-corto': { nombre: 'Bob a la mandíbula', texturas: ['liso', 'ondulado'] },
  'bob-largo': { nombre: 'Bob largo', texturas: ['liso', 'ondulado', 'rizado'] },
  'media-melena': { nombre: 'Media melena en capas', texturas: ['liso', 'ondulado', 'rizado'] },
  'capas-largas': {
    nombre: 'Largo con capas',
    texturas: ['liso', 'ondulado', 'rizado', 'afro'],
  },
  'flequillo-cortina': { nombre: 'Flequillo cortina', texturas: ['liso', 'ondulado', 'rizado'] },
  'flequillo-recto': { nombre: 'Flequillo recto', texturas: ['liso'] },
  'raya-lateral-larga': { nombre: 'Largo con raya al lado', texturas: ['liso', 'ondulado'] },
  'ondas-volumen-lateral': {
    nombre: 'Ondas con volumen a los lados',
    texturas: ['ondulado', 'rizado'],
  },
  'rizos-definidos': { nombre: 'Rizos definidos', texturas: ['rizado', 'afro'] },
  'afro-redondo': { nombre: 'Afro redondeado', texturas: ['afro'] },
  'mono-alto': { nombre: 'Moño alto', texturas: ['liso', 'ondulado', 'rizado', 'afro'] },
};

const c = (nombre: string, hex: Color['hex']): Color => ({ nombre, hex });

/**
 * Tonos de pelo que suelen acompañar a cada paleta. Todas incluyen un tono oscuro: el pelo
 * castaño oscuro o negro natural existe en las doce, y lo que cambia es su reflejo.
 */
export const TONOS_PELO: Record<SubtipoId, Color[]> = {
  'primavera-clara': [
    c('Rubio miel', '#d6a55c'),
    c('Rubio dorado claro', '#e3c182'),
    c('Rubio fresa', '#d79a6e'),
    c('Castaño claro dorado', '#9b6a3e'),
  ],
  'primavera-calida': [
    c('Cobrizo dorado', '#b8622c'),
    c('Caramelo', '#a8703a'),
    c('Rubio cobrizo', '#c98547'),
    c('Castaño oscuro con reflejos dorados', '#4f321d'),
  ],
  'primavera-brillante': [
    c('Cobre brillante', '#b0522a'),
    c('Castaño chocolate cálido', '#5a3420'),
    c('Caramelo intenso', '#9c5f2c'),
    c('Negro con reflejo cálido', '#2a1c14'),
  ],
  'verano-claro': [
    c('Rubio ceniza', '#c2ad8c'),
    c('Rubio perla', '#d8c9ae'),
    c('Castaño claro ceniza', '#8a7560'),
    c('Castaño medio frío', '#5e4a3c'),
  ],
  'verano-frio': [
    c('Castaño ceniza', '#6e5a4b'),
    c('Rubio oscuro ceniza', '#9c8770'),
    c('Chocolate frío', '#4a3630'),
    c('Castaño oscuro frío', '#33261f'),
  ],
  'verano-suave': [
    c('Castaño claro mate', '#8b7058'),
    c('Rubio oscuro beige', '#a99074'),
    c('Castaño medio suave', '#664f3e'),
    c('Castaño oscuro suave', '#3f2f26'),
  ],
  'otono-suave': [
    c('Avellana', '#8a6440'),
    c('Rubio oscuro miel', '#a67c4c'),
    c('Castaño claro dorado', '#7d5636'),
    c('Castaño oscuro cálido', '#45301f'),
  ],
  'otono-calido': [
    c('Cobrizo', '#a4501f'),
    c('Castaño cobrizo', '#7a3d1d'),
    c('Canela', '#94603a'),
    c('Castaño chocolate', '#4a2c1a'),
  ],
  'otono-profundo': [
    c('Chocolate', '#3f2617'),
    c('Castaño oscuro cálido', '#2f1e14'),
    c('Cobre oscuro', '#6b3218'),
    c('Negro castaño', '#1e150f'),
  ],
  'invierno-profundo': [
    c('Negro', '#141110'),
    c('Castaño muy oscuro', '#261a15'),
    c('Chocolate amargo', '#2f1f19'),
    c('Negro azulado', '#121318'),
  ],
  'invierno-frio': [
    c('Negro azulado', '#131419'),
    c('Castaño oscuro frío', '#2b221f'),
    c('Gris plata', '#b9b6b2'),
    c('Castaño ceniza oscuro', '#3c3330'),
  ],
  'invierno-brillante': [
    c('Negro', '#121010'),
    c('Borgoña oscuro', '#4a1a22'),
    c('Castaño oscuro frío', '#2a201d'),
    c('Negro con reflejo azul', '#11131a'),
  ],
};

/** Cortes que suelen favorecer a cada forma de cara, y los que suelen favorecer menos. */
export const CORTES_POR_FORMA: Record<FormaCara, { si: CorteId[]; mejorNo: CorteId[] }> = {
  ovalada: {
    si: ['bob-largo', 'capas-largas', 'flequillo-recto', 'pixie', 'media-melena'],
    mejorNo: ['mono-alto'],
  },
  redonda: {
    si: ['capas-largas', 'raya-lateral-larga', 'pixie', 'mono-alto', 'bob-largo'],
    mejorNo: ['bob-corto', 'flequillo-recto', 'ondas-volumen-lateral'],
  },
  cuadrada: {
    si: [
      'ondas-volumen-lateral',
      'capas-largas',
      'flequillo-cortina',
      'raya-lateral-larga',
      'rizos-definidos',
    ],
    mejorNo: ['bob-corto', 'flequillo-recto'],
  },
  alargada: {
    si: [
      'flequillo-recto',
      'flequillo-cortina',
      'ondas-volumen-lateral',
      'bob-corto',
      'afro-redondo',
    ],
    mejorNo: ['mono-alto', 'raya-lateral-larga'],
  },
  corazon: {
    si: [
      'bob-largo',
      'flequillo-cortina',
      'media-melena',
      'ondas-volumen-lateral',
      'rizos-definidos',
    ],
    mejorNo: ['mono-alto', 'pixie'],
  },
  diamante: {
    si: ['flequillo-cortina', 'flequillo-recto', 'bob-largo', 'media-melena', 'rizos-definidos'],
    mejorNo: ['ondas-volumen-lateral'],
  },
  triangular: {
    si: ['pixie', 'capas-largas', 'flequillo-recto', 'mono-alto', 'afro-redondo'],
    mejorNo: ['bob-corto'],
  },
};

export type RecomendacionPelo = {
  tonos: Color[];
  cortes: CorteId[];
  falta: Array<'subtipo' | 'forma'>;
};

/** Tonos de la paleta y cortes de la forma; `falta` dice qué dato no se ha dado. */
export const recomendarPelo = (f: {
  subtipo?: SubtipoId | undefined;
  forma?: FormaCara | undefined;
}): RecomendacionPelo => ({
  tonos: f.subtipo ? TONOS_PELO[f.subtipo] : [],
  cortes: f.forma ? CORTES_POR_FORMA[f.forma].si : [],
  falta: [...(f.subtipo ? [] : ['subtipo' as const]), ...(f.forma ? [] : ['forma' as const])],
});
