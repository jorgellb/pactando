// Cuerpo y proporciones: las cinco siluetas por proporción pecho–cintura–cadera, sus medidas
// típicas (las que usan los dibujos) y el clasificador; y las notas orientativas de altura.
import { textosEstilo } from './textos.ts';

export type Silueta = 'A' | 'V' | 'H' | 'X' | 'O';
export const SILUETAS: readonly Silueta[] = ['A', 'V', 'H', 'X', 'O'];

export const esSilueta = (x: unknown): x is Silueta =>
  typeof x === 'string' && (SILUETAS as readonly string[]).includes(x);

/** Contornos de pecho, cintura y cadera, en centímetros. */
export type MedidasCuerpo = { busto: number; cintura: number; cadera: number };

/** Medidas orientativas de cada silueta: con ellas se dibuja y con ellas se comprueba el test. */
export const MEDIDAS_TIPO_CUERPO: Record<Silueta, MedidasCuerpo> = {
  A: { busto: 88, cintura: 70, cadera: 102 },
  V: { busto: 104, cintura: 78, cadera: 92 },
  H: { busto: 92, cintura: 80, cadera: 94 },
  X: { busto: 96, cintura: 68, cadera: 98 },
  O: { busto: 104, cintura: 102, cadera: 104 },
};

export type ResultadoCuerpo = { silueta: Silueta; motivos: string[] } | { error: 'medidas' };

const valida = (n: number, min: number, max: number) => Number.isFinite(n) && n >= min && n <= max;

const clasificar = ({ busto, cintura, cadera }: MedidasCuerpo): Silueta => {
  const mayor = Math.max(busto, cadera);
  const menor = Math.min(busto, cadera);
  if (cintura >= 0.95 * mayor) return 'O';
  if (Math.abs(busto - cadera) <= 0.05 * mayor && cintura <= 0.75 * menor) return 'X';
  if (cadera > 1.05 * busto) return 'A';
  if (busto > 1.05 * cadera) return 'V';
  return 'H';
};

export const evaluarCuerpo = (m: MedidasCuerpo): ResultadoCuerpo => {
  const contornos = [m.busto, m.cintura, m.cadera];
  // Fuera de rango, o un contorno más del doble que otro: casi seguro una medida mal escrita.
  if (
    !contornos.every((n) => valida(n, 40, 200)) ||
    Math.max(...contornos) > 2 * Math.min(...contornos)
  ) {
    return { error: 'medidas' };
  }
  const silueta = clasificar(m);
  return { silueta, motivos: textosEstilo('es').motivosCuerpo(silueta, m) };
};

/** Por debajo de esta altura (cm) se habla de mujer baja; desde ALTURA_ALTA, de alta. */
export const ALTURA_BAJA = 160;
export const ALTURA_ALTA = 175;
/** Entrepierna / altura: desde 0,47 las piernas son largas; hasta 0,44, el torso es largo. */
export const RATIO_PIERNA_LARGA = 0.47;
export const RATIO_TORSO_LARGO = 0.44;

export type NotasAltura = {
  altura: 'baja' | 'media' | 'alta';
  proporcion?: 'piernas-largas' | 'equilibrada' | 'torso-largo';
};

export const notasAltura = (
  alturaCm: number,
  entrepiernaCm?: number,
): NotasAltura | { error: 'medidas' } => {
  if (!valida(alturaCm, 120, 220)) return { error: 'medidas' };
  const altura = alturaCm < ALTURA_BAJA ? 'baja' : alturaCm >= ALTURA_ALTA ? 'alta' : 'media';
  if (entrepiernaCm === undefined) return { altura };
  if (!valida(entrepiernaCm, 40, alturaCm * 0.6)) return { error: 'medidas' };
  const r = entrepiernaCm / alturaCm;
  const proporcion =
    r >= RATIO_PIERNA_LARGA
      ? 'piernas-largas'
      : r <= RATIO_TORSO_LARGO
        ? 'torso-largo'
        : 'equilibrada';
  return { altura, proporcion };
};
