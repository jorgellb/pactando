// Tonos de maquillaje de una paleta: no son productos ni marcas, sino colores de la propia
// paleta que conviene buscar en un labial, un colorete o una sombra. Labios y colorete salen
// de la familia de rojos, rosas, corales y melocotones; los ojos, de los neutros y los
// colores más apagados.
import { cromaDe, distancia, luminancia, tonoDe } from './color.ts';
import { paleta, type Color, type SubtipoId } from './paletas.ts';

export type TonosMaquillaje = { labios: Color[]; colorete: Color[]; ojos: Color[] };

const ROSADO = (c: Color) => {
  const h = tonoDe(c.hex);
  return (h >= 290 || h <= 30) && cromaDe(c.hex) >= 0.05;
};

/** Hasta `n` colores, sin dos casi iguales. */
const distintos = (lista: Color[], n: number): Color[] => {
  const elegidos: Color[] = [];
  for (const c of lista) {
    if (elegidos.length >= n) break;
    if (elegidos.every((x) => distancia(x.hex, c.hex) > 0.04)) elegidos.push(c);
  }
  return elegidos;
};

export const tonosMaquillaje = (id: SubtipoId): TonosMaquillaje => {
  const p = paleta(id);
  const rosados = p.colores.filter(ROSADO);
  const L = (c: Color) => luminancia(c.hex);
  // Labios: los rosados de claridad media u oscura, del más intenso al menos.
  const labios = distintos(
    rosados.filter((c) => L(c) < 0.78).toSorted((a, b) => cromaDe(b.hex) - cromaDe(a.hex)),
    3,
  );
  // Colorete: los rosados más claros, que se difuminan sobre la mejilla.
  const colorete = distintos(
    rosados.toSorted((a, b) => L(b) - L(a)),
    2,
  );
  // Ojos: los neutros y los colores más apagados, para dar profundidad sin competir.
  const apagados = p.colores.filter((c) => cromaDe(c.hex) < 0.09);
  const ojos = distintos(
    [...p.neutros, ...apagados].toSorted((a, b) => L(a) - L(b)),
    4,
  );
  return {
    labios: labios.length > 0 ? labios : distintos(rosados, 1),
    colorete: colorete.length > 0 ? colorete : distintos(rosados, 1),
    ojos,
  };
};
