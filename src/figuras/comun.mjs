// Herramientas compartidas por las láminas isométricas (kit «anatomy», MIT).
// Todo se calcula en build: cada figura devuelve un SVG estático y la animación es CSS.
import * as k from './kit/iso-kit.mjs';

export { k };

/**
 * Prepara la cámara y los atajos de dibujo de una figura.
 * @param {{ ancho: number, alto: number, puntos: number[][], azimut?: number, elevacion?: number, margen?: number }} o
 */
export function escena({ ancho, alto, puntos, azimut = 42, elevacion = 30, margen = 26 }) {
  const P = k.fitProjection(puntos, ancho, alto, {
    pad: margen,
    azimuth: azimut,
    elevation: elevacion,
  });
  const at = (p) => k.iso(p, P);
  const S = (paths, style) => k.solidSvg(paths, style);
  const L = (d, style) => k.lineSvg(d, style);
  const D = (pts, style) => k.dotsSvg(pts, style);
  const prof = (p) => k.depthOf(p, P);
  const porProfundidad = (pts, z = 0) =>
    pts.toSorted((a, b) => prof([a[0], a[1], z]) - prof([b[0], b[1], z]));
  const halo = (plan, z, h, blur) =>
    `<path class="iso-halo" d="${k.haloOf(plan, z, h, P)}"${blur ? ` style="filter:blur(${blur}px)"` : ''}/>`;

  /** Desplaza un grupo ya dibujado por un vector del mundo (para piezas en reposo). */
  const mover = (v) => k.translateAlong(P, v);
  /** Vector de pantalla de un desplazamiento del mundo, para las animaciones CSS. */
  const pantalla = (v) => {
    const [x0, y0] = at([0, 0, 0]);
    const [x1, y1] = at(v);
    return [round(x1 - x0), round(y1 - y0)];
  };

  /** Base de madera sobre patas con ranura perimetral y tornillos en las esquinas. */
  function base(plan, { alto: h = 10, pata = 4, ranura = 5, tornillos = 9, tono = 'mid' } = {}) {
    const out = [halo(plan, -h - pata, h)];
    for (const [x, y] of porProfundidad(k.corners(plan, Math.min(plan.w, plan.d) * 0.16))) {
      out.push(S(k.cylinder(x, y, 5.6, -h - pata, 1.4, P, 24), { tone: 'lo' }));
      out.push(S(k.cylinder(x, y, 4.2, -h - pata + 1.4, pata - 1.4, P, 24), { tone: 'mid' }));
    }
    out.push(
      S(k.slabOf(plan, -h, h, P, 8, 1.4), {
        tone: tono,
        inner: L(k.sideSeam(plan, -h * 0.45, P, 8), { tone: 'faint' }),
      }),
    );
    if (ranura) out.push(L(k.planOutline(k.insetPlan(plan, ranura), 0, P), { tone: 'lo' }));
    if (tornillos) {
      const pts = k.corners(plan, tornillos);
      out.push(L(pts.map(([x, y]) => k.ring(x, y, 1.9, 0, P, 16)).join(''), { tone: 'lo' }));
      out.push(
        D(
          pts.map(([x, y]) => at([x, y, 0])),
          { size: 0.5 },
        ),
      );
    }
    return out.join('');
  }

  /** Regla con marcas sobre una tira fina, apoyada en una cara superior. */
  function regla(x, y, largo, z = 0, { paso = 4, cada = 5, fondo = 6 } = {}) {
    const tira = { x, y, w: largo, d: fondo, r: 1 };
    const t = k.topTicks(x + 3, x + largo - 3, paso, cada, y + 0.8, z + 0.6, [1.8, 3.4], P);
    return [
      S(k.slabOf(tira, z, 0.6, P, 3), { tone: 'lo', crease: 'none' }),
      L(t.minor, { tone: 'lo' }),
      L(t.major, { tone: 'mid' }),
      D([at([x + 1.6, y + fondo / 2, z + 0.6]), at([x + largo - 1.6, y + fondo / 2, z + 0.6])], {
        size: 0.42,
      }),
    ].join('');
  }

  /** Placa de identificación con tres líneas de «texto» y dos remaches. */
  function placa(x, y, w, d, z = 0) {
    const plan = { x, y, w, d, r: 1 };
    const lineas = [0.3, 0.5, 0.7].map((f, i) =>
      L(
        k.lineOnTop(
          [x + 2.4, y + d * f],
          [x + 2.4 + (w - 9) * [0.9, 0.62, 0.75][i], y + d * f],
          z + 0.8,
          P,
        ),
        {
          tone: 'lo',
          free: true,
        },
      ),
    );
    return [
      S(k.slabOf(plan, z, 0.8, P, 3), { tone: 'mid', crease: 'none' }),
      L(k.planOutline(k.insetPlan(plan, 1.2), z + 0.8, P, 3), { tone: 'faint' }),
      ...lineas,
      D([at([x + w - 2.6, y + d * 0.3, z + 0.8]), at([x + w - 2.6, y + d * 0.7, z + 0.8])], {
        size: 0.42,
      }),
    ].join('');
  }

  /** Pomo moleteado con indicador. */
  function pomo(cx, cy, r, z, h, { tono = 'mid' } = {}) {
    return [
      S(k.cylinder(cx, cy, r, z, h, P, 32, 0.4), { tone: tono }),
      L(k.knurl(cx, cy, r, z, z + h, Math.round(r * 6), P), { tone: 'lo' }),
      L(k.ring(cx, cy, r * 0.45, z + h, P, 20), { tone: 'lo' }),
    ].join('');
  }

  return {
    P,
    k,
    at,
    S,
    L,
    D,
    prof,
    porProfundidad,
    halo,
    mover,
    pantalla,
    base,
    regla,
    placa,
    pomo,
  };
}

export const round = (n) => Math.round(n * 100) / 100;

/**
 * Grupo animado: el atributo transform lo coloca en reposo y la clase CSS lo mueve.
 * `vars` son propiedades CSS (p. ej. --dx/--dy) que usa el keyframe.
 */
export function animado(contenido, { reposo = '', clase, vars = {} }) {
  const estilo = Object.entries(vars)
    .map(([n, v]) => `${n}:${v}`)
    .join(';');
  const interior = `<g class="${clase}"${estilo ? ` style="${estilo}"` : ''}>${contenido}</g>`;
  return reposo ? `<g transform="${reposo}">${interior}</g>` : interior;
}

/** Contenido dibujado en el plano de una cara superior, con su propio sistema x/y. */
export function enCara(matriz, contenido) {
  return `<g transform="${matriz}">${contenido}</g>`;
}
