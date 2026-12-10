// Colores del retrato del probador: a partir de lo que elige la lectora (piel, pelo, tela,
// metal, ojos) calcula las luces y sombras de cada material. El dibujo solo usa variables CSS
// (--piel, --tela-sombra…), así que cambiar de color no obliga a redibujarlo: basta con
// cambiar estas variables, y el navegador puede animar el paso de un color a otro.
import { aOklab, deOklab, type Hex } from '../color.ts';
import { DEGRADADO_METAL, type Metal } from '../paletas.ts';

export type EleccionColor = {
  /** Piel ya con su subtono (tonoConSubtono). */
  piel: Hex;
  pelo: Hex;
  tela: Hex;
  metal: Metal;
  ojos: Hex;
};

export const VARIABLES_RETRATO = [
  '--piel-luz',
  '--piel',
  '--piel-sombra',
  '--rubor',
  '--labios',
  '--linea',
  '--pelo-luz',
  '--pelo',
  '--pelo-sombra',
  '--ojos',
  '--tela-luz',
  '--tela',
  '--tela-sombra',
  '--metal-luz',
  '--metal-sombra',
] as const;

export type VariableRetrato = (typeof VARIABLES_RETRATO)[number];

const limitar = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));

/** Mueve un color en OKLab: dL de claridad y un empuje opcional de a (rojo) y b (amarillo). */
const mover = (h: Hex, dL: number, da = 0, db = 0, croma = 1): Hex => {
  const [L, a, b] = aOklab(h);
  return deOklab([limitar(L + dL, 0.04, 0.985), a * croma + da, b * croma + db]);
};

/**
 * Luz y sombra de un material. En colores muy oscuros la luz sube más (si no, los pliegues de
 * una tela negra no se verían); en los muy claros, la sombra baja más.
 */
const tres = (h: Hex, luz: number, sombra: number): [Hex, Hex, Hex] => {
  const [L] = aOklab(h);
  const subir = luz + Math.max(0, 0.3 - L) * 0.45;
  const bajar = sombra + Math.max(0, L - 0.8) * 0.5;
  return [mover(h, subir, 0, 0, 0.95), h, mover(h, -bajar, 0.004, 0.002, 1.08)];
};

export const coloresRetrato = (e: EleccionColor): Record<VariableRetrato, Hex> => {
  const [, piel, pielSombra] = tres(e.piel, 0.07, 0.1);
  const [Lp] = aOklab(e.piel);
  // La luz sobre la piel es cálida y con color, también en las pieles profundas (no gris).
  const pielLuz = mover(e.piel, 0.07 + Math.max(0, 0.4 - Lp) * 0.25, 0.004, 0.014, 1.08);
  const [peloLuz, pelo, peloSombra] = tres(e.pelo, 0.12, 0.08);
  const [telaLuz, tela, telaSombra] = tres(e.tela, 0.1, 0.12);
  const [metalSombra, metalLuz] = DEGRADADO_METAL[e.metal];
  return {
    '--piel-luz': pielLuz,
    '--piel': piel,
    '--piel-sombra': pielSombra,
    // Rubor y labios: la misma piel con más rojo, más intensos cuanto más profunda es.
    '--rubor': mover(e.piel, -0.04, 0.05, 0.01),
    '--labios': mover(e.piel, -0.1 - Lp * 0.06, 0.075, 0.012),
    // Línea de los rasgos: un tono de la propia piel, siempre bastante más oscuro que ella.
    '--linea': mover(e.piel, -limitar(Lp * 0.55, 0.2, 0.42), 0.01, 0, 0.8),
    '--pelo-luz': peloLuz,
    '--pelo': pelo,
    '--pelo-sombra': peloSombra,
    '--ojos': e.ojos,
    '--tela-luz': telaLuz,
    '--tela': tela,
    '--tela-sombra': telaSombra,
    '--metal-luz': metalLuz,
    '--metal-sombra': metalSombra,
  };
};

/** Las variables como declaración CSS en línea («--piel: #…; …»). */
export const estiloRetrato = (c: Record<VariableRetrato, Hex>): string =>
  Object.entries(c)
    .map(([k, v]) => `${k}: ${v}`)
    .join('; ');
