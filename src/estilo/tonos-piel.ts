// Escala de tonos de piel para el simulador y los dibujos: de muy claro a muy oscuro, con
// saltos parejos de claridad (OKLab L), y un desplazamiento de subtono sobre cada tono.
import { aOklab, deOklab, type Hex } from './color.ts';

export type Subtono = 'calido' | 'frio' | 'neutro' | 'oliva';
export const SUBTONOS: readonly Subtono[] = ['calido', 'frio', 'neutro', 'oliva'];

const NOMBRES = [
  'Porcelana',
  'Marfil',
  'Claro',
  'Arena',
  'Beige',
  'Miel',
  'Canela',
  'Bronce',
  'Moca',
  'Castaño profundo',
  'Ébano',
] as const;

const L_MAX = 0.92;
const L_MIN = 0.29;

/** Tonos base (subtono neutro). La croma sube un poco en los tonos medios, como en la piel real. */
export const TONOS_PIEL: readonly { id: string; nombre: string; base: Hex }[] = NOMBRES.map(
  (nombre, i) => {
    const t = i / (NOMBRES.length - 1);
    const L = L_MAX - t * (L_MAX - L_MIN);
    const croma = 0.045 + 0.035 * Math.sin(Math.PI * t);
    return {
      id: `piel-${i + 1}`,
      nombre,
      base: deOklab([L, croma * 0.55, croma * 0.85]),
    };
  },
);

/** Desplazamiento en OKLab (a = verde↔rojo, b = azul↔amarillo) de cada subtono. */
const DESPLAZAMIENTO: Record<Subtono, [number, number]> = {
  neutro: [0, 0],
  calido: [0.006, 0.016],
  frio: [0.016, -0.02],
  oliva: [-0.016, 0.012],
};

export const tonoConSubtono = (base: Hex, s: Subtono): Hex => {
  if (s === 'neutro') return base;
  const [L, a, b] = aOklab(base);
  const [da, db] = DESPLAZAMIENTO[s];
  return deOklab([L, a + da, b + db]);
};
