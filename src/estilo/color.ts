// Utilidades de color compartidas por paletas, tests, simulador y armonías.
// Módulo puro (sin alias `@/`) para que `node --test` lo ejecute tal cual.

/** Color en `#rrggbb`, minúsculas. */
export type Hex = string;

const RE_HEX = /^#[0-9a-f]{6}$/;
export const hexValido = (h: string): boolean => RE_HEX.test(h);

const aRgb = (h: Hex): [number, number, number] => {
  if (!hexValido(h)) throw new Error(`Color no válido: ${h}`);
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
};

const aHex = (r: number, g: number, b: number): Hex =>
  `#${[r, g, b]
    .map((v) =>
      Math.round(Math.min(1, Math.max(0, v)) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

// --- OKLab (Björn Ottosson) ---------------------------------------------------------------

const lineal = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export const aOklab = (h: Hex): [number, number, number] => {
  const [r, g, b] = aRgb(h).map(lineal) as [number, number, number];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

export const deOklab = ([L, a, b]: [number, number, number]): Hex => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return aHex(
    gamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    gamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    gamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  );
};

/** Distancia perceptual (euclídea en OKLab). */
export const distancia = (x: Hex, y: Hex): number => {
  const [a, b] = [aOklab(x), aOklab(y)];
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
};

/** Claridad percibida (L de OKLab, 0–1). */
export const luminancia = (h: Hex): number => aOklab(h)[0];

// --- HSL -----------------------------------------------------------------------------------

const aHsl = (h: Hex): [number, number, number] => {
  const [r, g, b] = aRgb(h);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const tono =
    max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [tono * 60, s, l];
};

const deHsl = (t: number, s: number, l: number): Hex => {
  const k = (n: number) => (n + t / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return aHex(f(0), f(8), f(4));
};

/** Matiz en grados (0–360) según HSL. */
export const tonoDe = (h: Hex): number => aHsl(h)[0];

export const rotarTono = (h: Hex, grados: number): Hex => {
  const [t, s, l] = aHsl(h);
  return deHsl((((t + grados) % 360) + 360) % 360, s, l);
};

export const ajustarLuz = (h: Hex, deltaL: number): Hex => {
  const [t, s, l] = aHsl(h);
  return deHsl(t, s, Math.min(1, Math.max(0, l + deltaL)));
};

/** Luz en HSL (0–1). */
export const luzDe = (h: Hex): number => aHsl(h)[2];

/** Croma en Oklab: cuánto color tiene, sin importar el tono (0 en grises). */
export const cromaDe = (h: Hex): number => {
  const [, a, b] = aOklab(h);
  return Math.hypot(a, b);
};
