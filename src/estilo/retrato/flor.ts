// La flor de las estaciones: las doce paletas como doce pétalos rayados con sus colores. El
// orden es el de la rueda de doce estaciones: cada pétalo toca a la paleta con la que comparte
// rasgo (las dos claras, las dos frías, las dos profundas, las dos cálidas), así que la flor
// enseña de un vistazo qué paletas son vecinas.
import { escapar } from '../figurin/cabeza.ts';
import { paleta, type Estacion, type SubtipoId } from '../paletas.ts';
import { textosEstilo } from '../textos.ts';

export const ORDEN_FLOR: readonly SubtipoId[] = [
  'primavera-calida',
  'primavera-brillante',
  'primavera-clara',
  'verano-claro',
  'verano-suave',
  'verano-frio',
  'invierno-frio',
  'invierno-brillante',
  'invierno-profundo',
  'otono-profundo',
  'otono-suave',
  'otono-calido',
];

const R0 = 72;
const R1 = 292;
const ABRE = 17;
const R_NOMBRE = 318;
const R_ESTACION = 384;
const r1 = (n: number) => Math.round(n * 10) / 10;
const rad = (g: number) => (g * Math.PI) / 180;
const polar = (r: number, g: number) => `${r1(r * Math.cos(rad(g)))} ${r1(r * Math.sin(rad(g)))}`;

/** Ángulo del eje del pétalo i (grados, 0 = derecha, sentido horario). */
export const anguloPetalo = (i: number) => -120 + i * 30;

/** Contorno de un pétalo apuntando hacia +x, en coordenadas locales. */
const PETALO = `M${R0} -9C122 -42 172 -52 214 -47C262 -41 ${R1} -17 ${R1} 0C${R1} 17 262 41 214 47C172 52 122 42 ${R0} 9Z`;

/** Franja entre dos radios, más ancha que el pétalo (el pétalo la recorta). */
const franja = (ra: number, rb: number) =>
  `M${polar(ra, -ABRE)}A${ra} ${ra} 0 0 1 ${polar(ra, ABRE)}L${polar(rb, ABRE)}A${rb} ${rb} 0 0 0 ${polar(rb, -ABRE)}Z`;

export type OpcionesFlor = { id: string; titulo: string; elegida?: SubtipoId };

export const florSvg = ({ id, titulo, elegida }: OpcionesFlor): string => {
  const te = textosEstilo('es');
  const petalos = ORDEN_FLOR.map((pid, i) => {
    const p = paleta(pid);
    const k = p.colores.length;
    const paso = (R1 - R0 + 6) / k;
    const franjas = p.colores
      .map(
        (c, j) =>
          `<path d="${franja(R0 - 4 + j * paso, R0 - 4 + (j + 1) * paso + 0.6)}" fill="${c.hex}"/>`,
      )
      .join('');
    const nombre = p.nombre.replace(`${te.estaciones[p.estacion]} `, '');
    const g = anguloPetalo(i);
    // Etiqueta tangente a la punta, siempre legible (en la mitad de abajo, girada al revés).
    const abajo = g > 0 && g < 180;
    const etiqueta = `<text class="nombre" transform="rotate(${g}) translate(${R_NOMBRE} 0) rotate(${abajo ? -90 : 90})" text-anchor="middle" dy="${abajo ? 14 : -4}">${escapar(nombre)}</text>`;
    return `<g class="petalo" data-paleta="${pid}" role="radio" tabindex="${pid === elegida || (!elegida && i === 0) ? 0 : -1}" aria-checked="${pid === elegida}" aria-label="${escapar(p.nombre)}" style="--i: ${i}"><g transform="rotate(${g})"><g class="forma"><g clip-path="url(#${id}-petalo)">${franjas}</g><path d="${PETALO}" class="borde" fill="none"/></g></g>${etiqueta}</g>`;
  }).join('');

  // Nombres de las estaciones en un anillo exterior, centrados en su cuarto de flor.
  const estaciones = (['primavera', 'verano', 'invierno', 'otono'] as Estacion[])
    .map((e, k) => {
      const centro = -90 + k * 90;
      const r = R_ESTACION;
      const abajo = centro > 0 && centro < 180;
      const [a0, a1] = abajo ? [centro + 40, centro - 40] : [centro - 40, centro + 40];
      const d = `M${polar(r, a0)}A${r} ${r} 0 0 ${abajo ? 0 : 1} ${polar(r, a1)}`;
      return `<path id="${id}-arco-${e}" d="${d}" fill="none"/><text class="estacion"><textPath href="#${id}-arco-${e}" startOffset="50%" text-anchor="middle">${escapar(te.estaciones[e].toUpperCase())}</textPath></text>`;
    })
    .join('');

  const mandala = Array.from({ length: 12 }, (_, k) => {
    const g = k * 30 + 15;
    return `<path d="M0 0C10 -6 30 -7 44 0C30 7 10 6 0 0Z" transform="rotate(${g})"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-420 -420 840 840" role="radiogroup" aria-label="${escapar(titulo)}" class="flor"><title>${escapar(titulo)}</title><defs><clipPath id="${id}-petalo"><path d="${PETALO}"/></clipPath></defs>${estaciones}<circle r="${R_NOMBRE + 26}" class="anillo" fill="none"/>${petalos}<g class="centro"><circle r="${R0 - 6}" class="disco"/><g class="mandala">${mandala}</g><circle r="9" class="boton"/></g></svg>`;
};

/** Flor pequeña y decorativa (tarjetas, portada): los doce pétalos sin etiquetas ni foco. */
export const florMiniSvg = (id = 'flor-mini'): string => {
  const petalos = ORDEN_FLOR.map((pid, i) => {
    const colores = paleta(pid).colores;
    const paso = (R1 - R0 + 6) / colores.length;
    const franjas = colores
      .map(
        (c, j) =>
          `<path d="${franja(R0 - 4 + j * paso, R0 - 4 + (j + 1) * paso + 0.6)}" fill="${c.hex}"/>`,
      )
      .join('');
    return `<g class="mini-petalo" transform="rotate(${anguloPetalo(i)})"><g clip-path="url(#${id}-p)">${franjas}</g><path d="${PETALO}" fill="none" stroke="#fbf4ef" stroke-width="5"/></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-310 -310 620 620" aria-hidden="true"><defs><clipPath id="${id}-p"><path d="${PETALO}"/></clipPath></defs>${petalos}<circle r="${R0 - 6}" fill="#fbf4ef" stroke="#232b5e" stroke-width="4"/><circle r="16" fill="#e2a019"/></svg>`;
};
