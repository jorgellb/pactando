// Forma de cara: tipos y medidas típicas de cada forma (en cm). El clasificador llega en
// la guía de forma de cara; los dibujos ya se generan a partir de estas mismas medidas.

export type FormaCara =
  | 'ovalada'
  | 'redonda'
  | 'cuadrada'
  | 'alargada'
  | 'corazon'
  | 'diamante'
  | 'triangular';

export const FORMAS_CARA: readonly FormaCara[] = [
  'ovalada',
  'redonda',
  'cuadrada',
  'alargada',
  'corazon',
  'diamante',
  'triangular',
];

export const esFormaCara = (x: unknown): x is FormaCara =>
  typeof x === 'string' && (FORMAS_CARA as readonly string[]).includes(x);

export type Menton = 'redondeado' | 'anguloso' | 'puntiagudo';

/** Anchuras de frente, pómulos y mandíbula, y largo de la cara, en centímetros. */
export type MedidasCara = {
  frente: number;
  pomulos: number;
  mandibula: number;
  largo: number;
  menton: Menton;
};

/** Medidas orientativas de cada forma: con ellas se dibuja y con ellas se comprueba el test. */
export const MEDIDAS_TIPO_CARA: Record<FormaCara, MedidasCara> = {
  ovalada: { frente: 13, pomulos: 14, mandibula: 12.2, largo: 19.5, menton: 'redondeado' },
  redonda: { frente: 14, pomulos: 14.5, mandibula: 13.5, largo: 17, menton: 'redondeado' },
  cuadrada: { frente: 14, pomulos: 14.5, mandibula: 14, largo: 17.5, menton: 'anguloso' },
  alargada: { frente: 13, pomulos: 13.5, mandibula: 12.5, largo: 21, menton: 'redondeado' },
  corazon: { frente: 14.5, pomulos: 14, mandibula: 11.5, largo: 18.5, menton: 'puntiagudo' },
  diamante: { frente: 11.5, pomulos: 14.5, mandibula: 11.5, largo: 19, menton: 'puntiagudo' },
  triangular: { frente: 11.5, pomulos: 13, mandibula: 14, largo: 18, menton: 'anguloso' },
};
