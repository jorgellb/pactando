// Geometría de «la prueba de la tela con tu foto»: dónde cae una tela de color sobre una foto
// de la lectora. Todo va en fracciones de la imagen (la barbilla en x, y; el ancho de hombros),
// para que el mismo ajuste valga a cualquier tamaño. Solo se generan paths de SVG con M, C, L y
// Z: la foto nunca pasa por aquí.

/** Barbilla en (x, y) y ancho de hombros, en fracciones del ancho y del alto de la foto. */
export type Ajuste = { x: number; y: number; ancho: number };

export const AJUSTE_INICIAL: Ajuste = { x: 0.5, y: 0.58, ancho: 0.8 };

const LIMITES = { x: [0, 1], y: [0.1, 0.95], ancho: [0.2, 1.6] } as const;

const r1 = (n: number) => Math.round(n * 10) / 10;
const p = (x: number, y: number) => `${r1(x)} ${r1(y)}`;

/** Ajuste válido a partir de cualquier cosa: los valores raros se acotan o vuelven al inicial. */
export const limitarAjuste = (raw: unknown): Ajuste => {
  const o = typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};
  const valor = (k: keyof Ajuste) => {
    const v = o[k];
    if (typeof v !== 'number' || !Number.isFinite(v)) return AJUSTE_INICIAL[k];
    const [min, max] = LIMITES[k];
    return Math.min(max, Math.max(min, v));
  };
  return { x: valor('x'), y: valor('y'), ancho: valor('ancho') };
};

const medidas = (a: Ajuste, w: number, h: number) => {
  const cx = a.x * w;
  const cy = a.y * h;
  const mitad = (a.ancho * w) / 2;
  return { cx, cy, mitad, hombro: cy + mitad * 0.32, cuello: mitad * 0.3 };
};

/**
 * La tela: sube desde los hombros hasta quedar justo bajo la barbilla en el centro, como un
 * paño sujeto con la mano, y cae hasta el borde de abajo de la foto un poco más ancha que los
 * hombros.
 */
export const telaPath = (a: Ajuste, w: number, h: number): string => {
  const { cx, cy, mitad, hombro, cuello } = medidas(a, w, h);
  const casi = cy + mitad * 0.02;
  return [
    `M${p(cx - mitad * 1.3, h)}`,
    `L${p(cx - mitad * 1.12, hombro + mitad * 0.3)}`,
    `C${p(cx - mitad * 1.04, hombro + mitad * 0.05)} ${p(cx - mitad * 0.95, hombro)} ${p(cx - mitad * 0.8, hombro - mitad * 0.02)}`,
    `C${p(cx - mitad * 0.5, hombro - mitad * 0.06)} ${p(cx - cuello, casi)} ${p(cx, cy)}`,
    `C${p(cx + cuello, casi)} ${p(cx + mitad * 0.5, hombro - mitad * 0.06)} ${p(cx + mitad * 0.8, hombro - mitad * 0.02)}`,
    `C${p(cx + mitad * 0.95, hombro)} ${p(cx + mitad * 1.04, hombro + mitad * 0.05)} ${p(cx + mitad * 1.12, hombro + mitad * 0.3)}`,
    `L${p(cx + mitad * 1.3, h)}`,
    'Z',
  ].join('');
};

/** Pliegues que nacen bajo la barbilla y se abren hacia abajo, para que se lea como tela. */
export const plieguesPaths = (a: Ajuste, w: number, h: number): string[] => {
  const { cx, cy, mitad } = medidas(a, w, h);
  const y0 = cy + mitad * 0.12;
  return [-2, -1, 0, 1, 2].map((k) => {
    const x0 = cx + k * mitad * 0.07;
    return `M${p(x0, y0)}C${p(x0 + k * mitad * 0.05, y0 + (h - y0) * 0.3)} ${p(cx + k * mitad * 0.32, y0 + (h - y0) * 0.6)} ${p(cx + k * mitad * 0.42, h)}`;
  });
};

/** Elipse con cuatro curvas de Bézier (sin arcos), empezando por su punto izquierdo. */
const elipse = (cx: number, cy: number, rx: number, ry: number) => {
  const k = 0.5523;
  return [
    `M${p(cx - rx, cy)}`,
    `C${p(cx - rx, cy - ry * k)} ${p(cx - rx * k, cy - ry)} ${p(cx, cy - ry)}`,
    `C${p(cx + rx * k, cy - ry)} ${p(cx + rx, cy - ry * k)} ${p(cx + rx, cy)}`,
    `C${p(cx + rx, cy + ry * k)} ${p(cx + rx * k, cy + ry)} ${p(cx, cy + ry)}`,
    `C${p(cx - rx * k, cy + ry)} ${p(cx - rx, cy + ry * k)} ${p(cx - rx, cy)}`,
    'Z',
  ].join('');
};

/**
 * Capucha neutra que tapa el pelo: un contorno alrededor de la cabeza con el hueco de la cara,
 * que acaba en la barbilla. Se pinta con fill-rule="evenodd".
 */
export const capuchaPath = (a: Ajuste, w: number, h: number): string => {
  const { cx, cy, mitad } = medidas(a, w, h);
  const altoCara = mitad * 1.2;
  const anchoCara = mitad * 0.66;
  const cara = elipse(cx, cy - altoCara / 2, anchoCara / 2, altoCara / 2);
  const fuera = elipse(cx, cy - altoCara * 0.52, anchoCara * 1.1, altoCara * 0.9);
  return `${fuera}${cara}`;
};
