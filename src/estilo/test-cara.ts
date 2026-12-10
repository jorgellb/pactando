// Forma de cara: tipos, medidas típicas de cada forma (en cm) y el clasificador. Los dibujos
// se generan a partir de estas mismas medidas, así que dibujo y test no pueden contradecirse.
import { textosEstilo } from './textos.ts';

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

export type ResultadoCara =
  | { forma: FormaCara; alternativa?: FormaCara; motivos: string[] }
  | { error: 'medidas' };

const MENTONES: ReadonlySet<string> = new Set<Menton>(['redondeado', 'anguloso', 'puntiagudo']);

/** Umbrales de las reglas, en el orden en que se aplican. */
const UMBRALES = {
  alargada: 1.5, // largo / pómulos
  diamante: 1.1, // pómulos / frente y pómulos / mandíbula
  corazon: 1.1, // frente / mandíbula
  triangular: 1.1, // mandíbula / frente
  iguales: 1.1, // ancho mayor / ancho menor
  corta: 1.25, // largo / pómulos
};
type Umbrales = typeof UMBRALES;
/** Una proporción a menos de esto de su umbral deja una segunda opción. */
const MARGEN = 0.03;

const clasificar = (m: MedidasCara, u: Umbrales): FormaCara => {
  const largo = m.largo / m.pomulos;
  if (largo >= u.alargada) return 'alargada';
  if (
    m.pomulos / m.frente >= u.diamante &&
    m.pomulos / m.mandibula >= u.diamante &&
    m.menton !== 'redondeado'
  ) {
    return 'diamante';
  }
  if (m.frente / m.mandibula >= u.corazon) return 'corazon';
  if (m.mandibula / m.frente >= u.triangular) return 'triangular';
  const anchos = [m.frente, m.pomulos, m.mandibula];
  if (Math.max(...anchos) / Math.min(...anchos) <= u.iguales) {
    if (m.menton === 'anguloso') return 'cuadrada';
    return largo < u.corta ? 'redonda' : 'ovalada';
  }
  return 'ovalada';
};

/** Una medida suelta es válida si es un número de centímetros entre 0 y 60. */
export const medidaValida = (n: number) => Number.isFinite(n) && n > 0 && n <= 60;

/**
 * Las cuatro medidas encajan entre sí: la cara es más larga que ancha (con margen para las caras
 * redondas) y ninguna anchura es mucho mayor que otra. Atrapa medidas cambiadas de casilla.
 */
export const medidasEncajan = (m: MedidasCara): boolean => {
  const anchos = [m.frente, m.pomulos, m.mandibula];
  return m.largo >= 0.85 * Math.max(...anchos) && Math.max(...anchos) / Math.min(...anchos) <= 1.6;
};

export const evaluarCara = (m: MedidasCara): ResultadoCara => {
  if (
    ![m.frente, m.pomulos, m.mandibula, m.largo].every(medidaValida) ||
    !MENTONES.has(m.menton) ||
    !medidasEncajan(m)
  ) {
    return { error: 'medidas' };
  }
  const forma = clasificar(m, UMBRALES);
  // Si mover un umbral un poco cambia el resultado, la medida está en la frontera.
  let alternativa: FormaCara | undefined;
  for (const clave of Object.keys(UMBRALES) as (keyof Umbrales)[]) {
    for (const d of [-MARGEN, MARGEN]) {
      const otra = clasificar(m, { ...UMBRALES, [clave]: UMBRALES[clave] + d });
      if (otra !== forma && !alternativa) alternativa = otra;
    }
  }
  return {
    forma,
    ...(alternativa ? { alternativa } : {}),
    motivos: textosEstilo('es').motivosCara(forma, m),
  };
};

/** Convierte lo que escribe la lectora («35,5», «35.5») en centímetros, o NaN. */
export const leerCm = (texto: string): number => {
  const t = texto.trim().replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : Number.NaN;
};
