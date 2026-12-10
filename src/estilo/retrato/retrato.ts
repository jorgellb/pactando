// Retrato del probador: una mujer frente a un espejo de ratán, con una tela sobre los hombros.
// La geometría de la cara y del pelo es la de la guía (figurin/cabeza.ts y peinados.ts), así
// que el retrato y los tests de forma de cara y de pelo no pueden contradecirse. Todos los
// colores salen de variables CSS (retrato/colores.ts): el mismo dibujo sirve para cualquier
// piel, pelo o tela, y cambiar de color no obliga a redibujar.
import { alturaDe, contornoCara, escapar, r1, semiancho, TINTA } from '../figurin/cabeza.ts';
import { peinadoCapas } from '../figurin/peinados.ts';
import {
  gafasSvg,
  orejasDe,
  pendienteSvg,
  type Gafas,
  type Pendiente,
} from '../figurin/prendas.ts';
import type { CorteId } from '../pelo.ts';
import type { FormaCara } from '../test-cara.ts';

/** Escote de la tela: los cinco de la guía y un cuello alto. */
export const CUELLOS = ['drapeado', 'redondo', 'pico', 'barco', 'cuadrado', 'alto'] as const;
export type Cuello = (typeof CUELLOS)[number];

export type OpcionesRetrato = {
  forma: FormaCara;
  corte: CorteId;
  /** Por defecto, la tela drapeada. */
  cuello?: Cuello;
  /** Por defecto, de lágrima; null, sin pendientes. Solo se ven si el corte deja ver las orejas. */
  pendientes?: Pendiente | null;
  /** Por defecto, sin gafas. */
  gafas?: Gafas | null;
  /** Prefijo de los identificadores internos: único por retrato en la página. */
  id: string;
  titulo: string;
  clase?: string;
};

const CX = 50;
/** Espejo: arco de radio R con el centro en (CX, CY), hasta el borde inferior BASE. */
const R = 124;
const CY = 44;
const BASE = 290;
const MARCO = 11;
export const VISTA_RETRATO = { x: -88, y: -118, ancho: 276, alto: 408 } as const;

type P = [number, number];
const n = (x: number) => r1(x);
const v = (nombre: string) => `var(${nombre})`;
const estilo = (decl: Record<string, string | number>) =>
  `style="${Object.entries(decl)
    .map(([k, x]) => `${k}: ${x}`)
    .join('; ')}"`;

const arco = (r: number) =>
  `M${n(CX - r)} ${BASE}L${n(CX - r)} ${CY}A${r} ${r} 0 0 1 ${n(CX + r)} ${CY}L${n(CX + r)} ${BASE}Z`;

/** Degradados, motivos y recortes. Todo identificador lleva el prefijo del retrato. */
const definiciones = (id: string, forma: FormaCara) => {
  const parada = (o: number | string, c: string, a = 1) =>
    `<stop offset="${o}" ${estilo({ 'stop-color': c, 'stop-opacity': a })}/>`;
  return `<defs>
<radialGradient id="${id}-fondo" cx=".36" cy=".22" r=".95">${parada(0, '#fffaf2')}${parada(0.5, '#f6e5d8')}${parada(1, '#e6c7b3')}</radialGradient>
<pattern id="${id}-rejilla" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#d9b483"/><path d="M0 0L6 6M6 0L0 6" stroke="#a87a45" stroke-width=".9"/><circle cx="3" cy="0" r="1" fill="#f4e6cf"/><circle cx="3" cy="6" r="1" fill="#f4e6cf"/><circle cx="0" cy="3" r="1" fill="#f4e6cf"/><circle cx="6" cy="3" r="1" fill="#f4e6cf"/></pattern>
<radialGradient id="${id}-piel" cx=".4" cy=".36" r=".72">${parada(0, v('--piel-luz'))}${parada(0.55, v('--piel'))}${parada(1, v('--piel-sombra'))}</radialGradient>
<linearGradient id="${id}-cuerpo" x1="0" x2="1" y1="0" y2="0">${parada(0, v('--piel-sombra'))}${parada(0.3, v('--piel'))}${parada(0.72, v('--piel'))}${parada(1, v('--piel-sombra'))}</linearGradient>
<radialGradient id="${id}-rubor">${parada(0, v('--rubor'), 0.5)}${parada(1, v('--rubor'), 0)}</radialGradient>
<linearGradient id="${id}-labios" x1="0" x2="0" y1="0" y2="1">${parada(0, v('--labios'))}${parada(1, v('--rubor'))}</linearGradient>
<radialGradient id="${id}-iris" cx=".45" cy=".4">${parada(0, v('--ojos'))}${parada(1, '#140c09')}</radialGradient>
<linearGradient id="${id}-pelo" x1="0" x2="0" y1="0" y2="1">${parada(0, v('--pelo-luz'))}${parada(0.35, v('--pelo'))}${parada(1, v('--pelo-sombra'))}</linearGradient>
<linearGradient id="${id}-brillo" x1="0" x2="1" y1="0" y2=".35">${parada(0.3, v('--pelo-luz'), 0)}${parada(0.42, v('--pelo-luz'), 0.75)}${parada(0.5, v('--pelo-luz'), 0)}</linearGradient>
<linearGradient id="${id}-tela" x1="0" x2=".7" y1="0" y2="1">${parada(0, v('--tela-luz'))}${parada(0.45, v('--tela'))}${parada(1, v('--tela-sombra'))}</linearGradient>
<radialGradient id="${id}-aura" cx=".5" cy=".42" r=".5">${parada(0, v('--tela-luz'), 0.55)}${parada(0.6, v('--tela-luz'), 0.18)}${parada(1, v('--tela-luz'), 0)}</radialGradient>
<linearGradient id="${id}-lado" x1="0" x2="1" y1="0" y2=".15">${parada(0.45, v('--piel-sombra'), 0)}${parada(1, v('--piel-sombra'), 0.7)}</linearGradient>
<radialGradient id="${id}-hundido">${parada(0, v('--piel-sombra'), 0.22)}${parada(1, v('--piel-sombra'), 0)}</radialGradient>
<radialGradient id="${id}-luz">${parada(0, v('--piel-luz'), 0.4)}${parada(1, v('--piel-luz'), 0)}</radialGradient>
<pattern id="${id}-rizo" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><path d="M.8 3a1.4 1.4 0 1 1 2.2 1.1M3.4 .4a1.1 1.1 0 1 1 1.4 1" fill="none" ${estilo({ stroke: v('--pelo-luz'), 'stroke-width': 0.5, opacity: 0.45, 'stroke-linecap': 'round' })}/></pattern>
<radialGradient id="${id}-reflejo">${parada(0, v('--tela'), 0.22)}${parada(1, v('--tela'), 0)}</radialGradient>
<linearGradient id="${id}-metal" x1="0" x2="1" y1="0" y2="1">${parada(0, v('--metal-luz'))}${parada(1, v('--metal-sombra'))}</linearGradient>
<pattern id="${id}-tejido" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 1H4" ${estilo({ stroke: v('--tela-sombra'), 'stroke-width': 0.6, opacity: 0.35 })}/><path d="M1 0V4" ${estilo({ stroke: v('--tela-luz'), 'stroke-width': 0.5, opacity: 0.3 })}/></pattern>
<clipPath id="${id}-hueco"><path d="${arco(R)}"/></clipPath>
<clipPath id="${id}-barbilla"><path d="${contornoCara(forma)}"/></clipPath>
<clipPath id="${id}-cara"><path d="${contornoCara(forma)}"/></clipPath>
<clipPath id="${id}-ojo"><path d="${almendra(1)}"/></clipPath>
</defs>`;
};

/** Contorno del ojo en coordenadas locales: lagrimal en -w, rabillo en +w (w = 1). */
const almendra = (w: number, h = w * 0.42) =>
  `M${n(-w)} 0C${n(-w * 0.45)} ${n(-h * 1.3)} ${n(w * 0.5)} ${n(-h * 1.35)} ${n(w)} ${n(-h * 0.25)}C${n(w * 0.55)} ${n(h * 0.95)} ${n(-w * 0.4)} ${n(h * 0.95)} ${n(-w)} 0Z`;

/** Marco de ratán, sol en lo alto y fondo del espejo con su luz de ventana. */
const espejo = (id: string) => {
  const rayos = [0, 1, 2]
    .map((k) => {
      const x = -70 + k * 46;
      const a = 14 + k * 6;
      return `<path d="M${x} -110L${x + a} -110L${x + a + 170} ${BASE}L${x + 150} ${BASE}Z" fill="#fff" opacity="${0.22 - k * 0.05}"/>`;
    })
    .join('');
  const sol = Array.from({ length: 12 }, (_, k) => {
    const a = (k * Math.PI) / 6;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const cy = CY - R - MARCO - 9;
    return `M${n(CX + c * 9.5)} ${n(cy + s * 9.5)}L${n(CX + c * 14)} ${n(cy + s * 14)}`;
  }).join('');
  return `<g data-capa="espejo">
<path d="${arco(R + MARCO)}${arco(R)}" fill="url(#${id}-rejilla)" fill-rule="evenodd" stroke="#7b5634" stroke-width="1.1"/>
<path d="${arco(R + MARCO - 2.5)}" fill="none" stroke="#f3e2c4" stroke-width=".7" opacity=".8"/>
<g class="r-sol"><circle cx="${CX}" cy="${CY - R - MARCO - 9}" r="7.5" fill="#e2a019" stroke="#8a4b0f" stroke-width=".9"/><path d="${sol}" stroke="#8a4b0f" stroke-width="1.3" stroke-linecap="round"/></g>
<path d="${arco(R)}" fill="url(#${id}-fondo)"/>
<g clip-path="url(#${id}-hueco)"><g class="r-rayos">${rayos}</g></g>
</g>`;
};

/** Pluma de pampa: tallo curvo y barbas finas. La base queda fuera del espejo. */
const pampa = (base: P, punta: P, lado: number, k: number) => {
  const [bx, by] = base;
  const [tx, ty] = punta;
  const cx = (bx + tx) / 2 + lado * 16;
  const cy = (by + ty) / 2;
  const enCurva = (t: number): P => [
    (1 - t) ** 2 * bx + 2 * (1 - t) * t * cx + t * t * tx,
    (1 - t) ** 2 * by + 2 * (1 - t) * t * cy + t * t * ty,
  ];
  const barbas = Array.from({ length: 22 }, (_, i) => {
    const t = 0.45 + (i / 21) * 0.55;
    const [x, y] = enCurva(t);
    const largo = 13 * Math.sin(Math.PI * Math.min(1, (t - 0.42) / 0.6)) + 2;
    return [-1, 1]
      .map(
        (s) =>
          `M${n(x)} ${n(y)}q${n(s * largo * 0.6)} ${n(-largo * 0.35)} ${n(s * largo)} ${n(-largo * 0.9)}`,
      )
      .join('');
  }).join('');
  return `<g class="r-pampa" style="--retraso: ${k * -2.3}s; transform-origin: ${bx}px ${by}px"><path d="M${bx} ${by}Q${n(cx)} ${n(cy)} ${tx} ${ty}" fill="none" stroke="#9c774a" stroke-width="1.4"/><path d="${barbas}" fill="none" stroke="#dcc199" stroke-width="1.8" stroke-linecap="round"/><path d="${barbas}" fill="none" stroke="#a98456" stroke-width=".55" stroke-linecap="round" opacity=".9"/></g>`;
};

/** Cuello, hombros y clavículas. */
const cuerpo = (id: string, forma: FormaCara) => {
  const arriba = alturaDe(forma, 0.7);
  const barbilla = alturaDe(forma, 1);
  const cw = 17;
  const yN = 152;
  const lado = (s: number) =>
    `L${CX + s * cw} ${yN - 8}C${CX + s * cw} ${yN + 6} ${CX + s * 40} 170 ${CX + s * 78} 180C${CX + s * 100} 186 ${CX + s * 112} 205 ${CX + s * 116} ${BASE}`;
  const linea = estilo({ stroke: v('--linea'), 'stroke-width': 0.6, 'stroke-opacity': 0.45 });
  return `<g data-capa="cuerpo">
<path d="M${CX - cw} ${n(arriba)}${lado(-1)}L${CX + 116} ${BASE}C${CX + 112} 205 ${CX + 100} 186 ${CX + 78} 180C${CX + 40} 170 ${CX + cw} ${yN + 6} ${CX + cw} ${yN - 8}L${CX + cw} ${n(arriba)}Z" fill="url(#${id}-cuerpo)" ${linea}/>
<path d="M${CX - cw} ${n(barbilla - 8)}Q${CX} ${n(barbilla + 14)} ${CX + cw} ${n(barbilla - 8)}Z" ${estilo({ fill: v('--piel-sombra'), opacity: 0.55 })}/>
<path d="M${CX + cw - 3} ${n(barbilla + 2)}C${CX + cw - 2} ${yN - 20} ${CX + cw} ${yN - 6} ${CX + cw + 6} ${yN + 2}" fill="none" ${estilo({ stroke: v('--piel-sombra'), 'stroke-width': 2.4, opacity: 0.35, 'stroke-linecap': 'round' })}/>
<path d="M${CX - 46} 172Q${CX - 24} 165 ${CX - 6} 170M${CX + 46} 172Q${CX + 24} 165 ${CX + 6} 170M${CX - 3} 168L${CX} 172L${CX + 3} 168" fill="none" ${estilo({ stroke: v('--piel-sombra'), 'stroke-width': 1.3, opacity: 0.6, 'stroke-linecap': 'round' })}/>
</g>`;
};

/** Cadena fina con una lágrima: enseña el metal de la paleta. */
const collar = (id: string) => {
  const y0 = 145;
  return `<g data-capa="collar"><path d="M${CX - 18} ${y0}Q${CX} ${y0 + 34} ${CX + 18} ${y0}" fill="none" stroke="url(#${id}-metal)" stroke-width="1.2" stroke-dasharray=".1 1.7" stroke-linecap="round"/><path d="M${CX} ${y0 + 16}C${CX + 3.4} ${y0 + 21} ${CX + 3.4} ${y0 + 25.5} ${CX} ${y0 + 25.5}C${CX - 3.4} ${y0 + 25.5} ${CX - 3.4} ${y0 + 21} ${CX} ${y0 + 16}Z" fill="url(#${id}-metal)" ${estilo({ stroke: v('--metal-sombra'), 'stroke-width': 0.5 })}/><circle cx="${CX - 1}" cy="${y0 + 21.5}" r=".9" fill="#fff" opacity=".8"/></g>`;
};

/** Ojos, cejas, nariz, labios y rubor, colocados sobre la geometría de cada forma. */
const rasgos = (id: string, forma: FormaCara) => {
  const ey = alturaDe(forma, 0.42);
  const sw = semiancho(forma, 0.42);
  const w = sw * 0.21;
  const h = w * 0.42;
  const linea = (ancho: number, op = 1) =>
    estilo({
      stroke: v('--linea'),
      'stroke-width': ancho,
      opacity: op,
      fill: 'none',
      'stroke-linecap': 'round',
    });
  const ojo = (s: number) => {
    const ex = CX + s * sw * 0.42;
    // Puntos del borde del párpado (la curva superior de la almendra) hacia el rabillo.
    const parpado = (t: number): P =>
      cubica([-w, 0], [-w * 0.45, -h * 1.3], [w * 0.5, -h * 1.35], [w, -h * 0.25], t);
    const pestanas = [0.55, 0.68, 0.8, 0.9, 0.98]
      .map((t, i) => {
        const [x, y] = parpado(t);
        const l = h * (0.55 + i * 0.12);
        return `M${n(x)} ${n(y)}q${n(l * 0.15)} ${n(-l * 0.7)} ${n(l * 0.75)} ${n(-l * 0.9)}`;
      })
      .join('');
    return `<g transform="translate(${n(ex)} ${n(ey)}) scale(${s} 1)">
<path d="M${n(-w * 1.05)} ${n(-h * 2.6)}C${n(-w * 0.4)} ${n(-h * 3.9)} ${n(w * 0.5)} ${n(-h * 4.1)} ${n(w * 1.3)} ${n(-h * 3)}C${n(w * 0.5)} ${n(-h * 3.45)} ${n(-w * 0.4)} ${n(-h * 3.25)} ${n(-w * 1.05)} ${n(-h * 2.15)}Z" ${estilo({ fill: v('--pelo-sombra') })}/>
<path d="M${n(-w)} 0C${n(-w * 0.45)} ${n(-h * 1.3)} ${n(w * 0.5)} ${n(-h * 1.35)} ${n(w)} ${n(-h * 0.25)}L${n(w)} ${n(-h)}C${n(w * 0.6)} ${n(-h * 2.1)} ${n(-w * 0.2)} ${n(-h * 2.3)} ${n(-w * 0.8)} ${n(-h * 1.1)}Z" ${estilo({ fill: v('--rubor'), opacity: 0.5 })}/>
<path d="M${n(-w * 0.8)} ${n(-h * 1.1)}C${n(-w * 0.2)} ${n(-h * 2.3)} ${n(w * 0.6)} ${n(-h * 2.1)} ${n(w)} ${n(-h)}" ${linea(0.5, 0.45)}/>
<g transform="scale(${n(w)})"><path d="${almendra(1)}" fill="#fbf5ef"/><g clip-path="url(#${id}-ojo)"><circle cx=".05" cy="-.04" r=".42" fill="url(#${id}-iris)"/><circle cx=".05" cy="-.04" r=".18" fill="#120a08"/><circle cx="-.1" cy="-.2" r=".09" fill="#fff"/><path d="M-1 -.6H1V-.3C.3 -.36 -.3 -.36 -1 -.3Z" ${estilo({ fill: v('--piel-sombra'), opacity: 0.35 })}/></g></g>
<path d="M${n(-w)} 0C${n(-w * 0.45)} ${n(-h * 1.3)} ${n(w * 0.5)} ${n(-h * 1.35)} ${n(w)} ${n(-h * 0.25)}L${n(w * 1.25)} ${n(-h * 0.8)}" ${linea(1.3)}/>
<path d="${pestanas}" ${linea(0.55)}/>
<path d="M${n(-w * 0.6)} ${n(h * 0.55)}C${n(-w * 0.1)} ${n(h)} ${n(w * 0.5)} ${n(h * 0.85)} ${n(w * 0.95)} ${n(h * 0.05)}" ${linea(0.5, 0.5)}/>
</g>`;
  };
  const ny = alturaDe(forma, 0.64);
  const my = alturaDe(forma, 0.79);
  const mw = sw * 0.3;
  const cy = alturaDe(forma, 0.6);
  const cxm = semiancho(forma, 0.6) * 0.6;
  const nariz = `<path d="M${CX + 2.5} ${n(ey + 4)}C${CX + 4} ${n(ny - 8)} ${CX + 5.5} ${n(ny - 3)} ${CX + 4} ${n(ny)}" ${linea(0.6, 0.45)}/><path d="M${CX - 5} ${n(ny + 0.5)}C${CX - 3.5} ${n(ny + 2.4)} ${CX - 1.5} ${n(ny + 2.2)} ${CX - 0.6} ${n(ny + 1.3)}M${CX + 5} ${n(ny + 0.5)}C${CX + 3.5} ${n(ny + 2.4)} ${CX + 1.5} ${n(ny + 2.2)} ${CX + 0.6} ${n(ny + 1.3)}" ${linea(0.8, 0.8)}/><ellipse cx="${CX}" cy="${n(ny + 3)}" rx="4" ry="1.3" ${estilo({ fill: v('--piel-sombra'), opacity: 0.3 })}/><ellipse cx="${CX - 0.8}" cy="${n(ny - 1.4)}" rx="1.7" ry="1.1" ${estilo({ fill: v('--piel-luz'), opacity: 0.85 })}/>`;
  const comisura = (s: number) => `${n(CX + s * mw)} ${n(my - 0.4)}`;
  const boca = `<path d="M${comisura(-1)}C${n(CX - mw * 0.6)} ${n(my - 2.4)} ${n(CX - mw * 0.25)} ${n(my - 4.6)} ${CX - 1.4} ${n(my - 3.3)}Q${CX} ${n(my - 2.5)} ${CX + 1.4} ${n(my - 3.3)}C${n(CX + mw * 0.25)} ${n(my - 4.6)} ${n(CX + mw * 0.6)} ${n(my - 2.4)} ${comisura(1)}C${n(CX + mw * 0.5)} ${n(my + 1.2)} ${n(CX - mw * 0.5)} ${n(my + 1.2)} ${comisura(-1)}Z" ${estilo({ fill: v('--labios') })}/>
<path d="M${comisura(-1)}C${n(CX - mw * 0.5)} ${n(my + 1.2)} ${n(CX + mw * 0.5)} ${n(my + 1.2)} ${comisura(1)}C${n(CX + mw * 0.6)} ${n(my + 6.6)} ${n(CX - mw * 0.6)} ${n(my + 6.6)} ${comisura(-1)}Z" fill="url(#${id}-labios)"/>
<path d="M${comisura(-1)}C${n(CX - mw * 0.5)} ${n(my + 1.2)} ${n(CX + mw * 0.5)} ${n(my + 1.2)} ${comisura(1)}" ${linea(0.8, 0.8)}/>
<ellipse cx="${CX - 2}" cy="${n(my + 3.4)}" rx="3.2" ry=".9" fill="#fff" opacity=".3"/>
<path d="M${n(CX - mw * 0.35)} ${n(my + 8.2)}Q${CX} ${n(my + 9.4)} ${n(CX + mw * 0.35)} ${n(my + 8.2)}" ${estilo({ stroke: v('--piel-sombra'), 'stroke-width': 1, opacity: 0.4, fill: 'none', 'stroke-linecap': 'round' })}/>`;
  const rubor = [-1, 1]
    .map(
      (s) =>
        `<ellipse cx="${n(CX + s * cxm)}" cy="${n(cy)}" rx="10" ry="6.5" fill="url(#${id}-rubor)"/>`,
    )
    .join('');
  return `<g data-capa="rasgos">${rubor}${ojo(-1)}${ojo(1)}${nariz}${boca}</g>`;
};

/** Luces y sombras de la cara: lado en sombra, sienes, pómulos, frente, tabique y barbilla. */
const modelado = (id: string, forma: FormaCara) => {
  const a = (t: number) => n(alturaDe(forma, t));
  const sw = (t: number) => semiancho(forma, t);
  const ey = alturaDe(forma, 0.42);
  const ny = alturaDe(forma, 0.64);
  const par = (t: number, k: number, f: (x: number, y: number) => string) =>
    [-1, 1].map((s) => f(n(CX + s * sw(t) * k), a(t))).join('');
  return `<g clip-path="url(#${id}-cara)" data-capa="modelado">
<path d="${contornoCara(forma)}" fill="url(#${id}-lado)"/>
${par(0.27, 0.86, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="14" fill="url(#${id}-hundido)"/>`)}
${[-1, 1].map((s) => `<ellipse cx="${n(CX + s * sw(0.64) * 0.74)}" cy="${a(0.67)}" rx="9" ry="4.5" transform="rotate(${s * -28} ${n(CX + s * sw(0.64) * 0.74)} ${a(0.67)})" fill="url(#${id}-hundido)"/>`).join('')}
${par(0.52, 0.6, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="url(#${id}-luz)"/>`)}
<ellipse cx="${CX - 5}" cy="${a(0.17)}" rx="17" ry="8" fill="url(#${id}-luz)"/>
<ellipse cx="${CX - 1}" cy="${a(0.93)}" rx="6" ry="2.6" fill="url(#${id}-luz)"/>
<ellipse cx="${CX - 1.4}" cy="${n((ey + ny) / 2)}" rx="1.4" ry="${n((ny - ey) / 2.6)}" fill="url(#${id}-luz)"/>
</g>`;
};

const RIZADOS: ReadonlySet<CorteId> = new Set(['rizos-definidos', 'afro-redondo']);

/** Mechones finos dentro de una capa de pelo, recortados por su contorno. */
const mechones = (
  id: string,
  d: string,
  forma: FormaCara,
  cual: 'detras' | 'delante',
  rizo: boolean,
) => {
  const clip = `${id}-pelo-${cual}`;
  if (rizo) {
    return `<clipPath id="${clip}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#${id}-rizo)"/>`;
  }
  const y0 = alturaDe(forma, 0);
  const lineas: string[] = [];
  if (cual === 'delante') {
    const control = semiancho(forma, 0.1) * 0.8;
    for (const s of [-1, 1]) {
      for (let k = 0; k < 9; k++) {
        const t = 0.02 + k * 0.045;
        lineas.push(
          `M${CX - 7} ${n(y0 - 5)}Q${n(CX + s * control)} ${n(y0 - 9 + k)} ${n(CX + s * (semiancho(forma, t) + 3))} ${n(alturaDe(forma, t))}`,
        );
      }
    }
  } else {
    for (let x = CX - 63; x <= CX + 63; x += 6.5) {
      const abre = (x - CX) * 0.22;
      lineas.push(
        `M${n(CX + (x - CX) * 0.55)} ${n(y0 - 16)}Q${n(x + abre)} ${n(alturaDe(forma, 0.6))} ${n(x + abre * 1.2)} ${n(alturaDe(forma, 1.7))}`,
      );
    }
  }
  const oscuras = lineas.filter((_, i) => i % 2 === 0).join('');
  const claras = lineas.filter((_, i) => i % 2 === 1).join('');
  return `<clipPath id="${clip}"><path d="${d}"/></clipPath><g clip-path="url(#${clip})"><path d="${oscuras}" fill="none" ${estilo({ stroke: v('--pelo-sombra'), 'stroke-width': 0.7, opacity: 0.55 })}/><path d="${claras}" fill="none" ${estilo({ stroke: v('--pelo-luz'), 'stroke-width': 0.6, opacity: 0.55 })}/></g>`;
};

/**
 * Adapta las capas de pelo de peinados.ts al retrato: degradado en vez de color plano, trazo
 * del tono oscuro del propio pelo y un brillo encima de cada mechón principal.
 */
const pelo = (
  id: string,
  capa: string,
  forma: FormaCara,
  cual: 'detras' | 'delante',
  rizo: boolean,
) => {
  const conDegradado = capa
    .replaceAll('style="fill: var(--pelo, #3b2a20)"', `fill="url(#${id}-pelo)"`)
    .replaceAll(`stroke="${TINTA}"`, `style="stroke: var(--pelo-sombra)"`);
  const caminos = [...capa.matchAll(/<path d="([^"]+)" style="fill: var\(--pelo/g)].map(
    ([, d]) => d ?? '',
  );
  const brillos = caminos.map((d) => `<path d="${d}" fill="url(#${id}-brillo)"/>`).join('');
  const principal = caminos.at(-1);
  const hebras = principal ? mechones(id, principal, forma, cual, rizo) : '';
  return conDegradado.replace(/<\/g>$/, `${hebras}${brillos}</g>`);
};

/**
 * Pendientes: los de lágrima se mecen; los demás son los del figurín, pintados con el metal del
 * retrato. Solo se dibujan si el corte deja ver las orejas.
 */
const pendientes = (id: string, forma: FormaCara, tipo: Pendiente) => {
  const o = orejasDe(forma);
  const y = o.y + 7.5;
  const uno = (x: number, k: number) =>
    `<g class="r-pendiente" style="transform-origin: ${n(x)}px ${n(y)}px; --retraso: ${k * -0.7}s"><circle cx="${n(x)}" cy="${n(y)}" r="1.6" fill="url(#${id}-metal)"/><path d="M${n(x)} ${n(y + 1.5)}V${n(y + 7)}" stroke="url(#${id}-metal)" stroke-width=".7"/><path d="M${n(x)} ${n(y + 7)}C${n(x + 3)} ${n(y + 11)} ${n(x + 3)} ${n(y + 15)} ${n(x)} ${n(y + 15)}C${n(x - 3)} ${n(y + 15)} ${n(x - 3)} ${n(y + 11)} ${n(x)} ${n(y + 7)}Z" fill="url(#${id}-metal)" ${estilo({ stroke: v('--metal-sombra'), 'stroke-width': 0.4 })}/></g>`;
  const dibujo =
    tipo === 'lagrima'
      ? `${uno(o.izquierda, 0)}${uno(o.derecha, 1)}`
      : pendienteSvg(tipo, forma)
          .replaceAll('style="fill: var(--metal, #e2a019)"', `fill="url(#${id}-metal)"`)
          .replaceAll(`stroke="${TINTA}"`, estilo({ stroke: v('--metal-sombra') }));
  return `<g data-capa="pendientes" data-tipo="${tipo}">${dibujo}</g>`;
};

const gafas = (forma: FormaCara, tipo: Gafas) =>
  `<g data-capa="gafas" data-tipo="${tipo}">${gafasSvg(tipo, forma)}</g>`;

/** Punto de una curva cúbica. */
const cubica = (a: P, b: P, c: P, d: P, t: number): P => {
  const u = 1 - t;
  return [
    u ** 3 * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t ** 3 * d[0],
    u ** 3 * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t ** 3 * d[1],
  ];
};

type Tramo = [P, P, P, P];
const recta = (a: P, b: P): Tramo => [
  a,
  [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3],
  [a[0] + ((b[0] - a[0]) * 2) / 3, a[1] + ((b[1] - a[1]) * 2) / 3],
  b,
];
/** Curva simétrica en U de (CX - ancho, arriba) a (CX + ancho, arriba) pasando por (CX, fondo). */
const enU = (ancho: number, arriba: number, fondo: number, abre = 0.66, plano = 0.28): Tramo[] => {
  const iz: P = [CX - ancho, arriba];
  const de: P = [CX + ancho, arriba];
  const f: P = [CX, fondo];
  const bajo = arriba + (fondo - arriba) * 0.8;
  return [
    [iz, [CX - ancho * abre, bajo], [CX - ancho * plano, fondo], f],
    [f, [CX + ancho * plano, fondo], [CX + ancho * abre, bajo], de],
  ];
};

/** Borde del escote de cada cuello, de izquierda a derecha, en curvas cúbicas. */
const ESCOTE: Record<Cuello, Tramo[]> = {
  drapeado: [
    [
      [CX - 64, 178],
      [CX - 42, 200],
      [CX - 18, 206],
      [CX, 206],
    ],
    [
      [CX, 206],
      [CX + 18, 206],
      [CX + 42, 200],
      [CX + 64, 178],
    ],
  ],
  redondo: enU(38, 172, 192),
  pico: [recta([CX - 40, 172], [CX, 214]), recta([CX, 214], [CX + 40, 172])],
  barco: enU(74, 180, 188, 0.7, 0.35),
  cuadrado: [
    recta([CX - 40, 172], [CX - 38, 198]),
    recta([CX - 38, 198], [CX + 38, 198]),
    recta([CX + 38, 198], [CX + 40, 172]),
  ],
  alto: enU(19, 146, 149, 0.7, 0.3),
};

/**
 * La tela sobre los hombros: pliegues, trama de lino y, según el cuello, un ribete de ganchillo
 * en el escote o los canalés de un cuello alto.
 */
const tela = (id: string, cuello: Cuello) => {
  const tramos = ESCOTE[cuello];
  const iz = tramos[0]?.[0] ?? [CX - 64, 178];
  const de = tramos.at(-1)?.[3] ?? [CX + 64, 178];
  const escote = `M${n(iz[0])} ${n(iz[1])}${tramos.map(([, b, c, d]) => `C${n(b[0])} ${n(b[1])} ${n(c[0])} ${n(c[1])} ${n(d[0])} ${n(d[1])}`).join('')}`;
  // Del escote a los hombros: el cuello alto baja pegado al cuello antes de abrirse.
  const alHombro =
    cuello === 'alto'
      ? (s: number) =>
          `C${CX + s * 20} 160 ${CX + s * 42} 170 ${CX + s * 78} 180C${CX + s * 100} 186 ${CX + s * 112} 190 ${CX + s * 124} 197`
      : (s: number) => `C${CX + s * 88} 171 ${CX + s * 110} 180 ${CX + s * 124} 197`;
  const desdeHombroIz =
    cuello === 'alto'
      ? `C${CX - 112} 190 ${CX - 100} 186 ${CX - 78} 180C${CX - 42} 170 ${CX - 20} 160 ${n(iz[0])} ${n(iz[1])}`
      : `C${CX - 110} 180 ${CX - 88} 171 ${n(iz[0])} ${n(iz[1])}`;
  const contorno = `${escote}${alHombro(1)}L${CX + 134} ${BASE + 2}L${CX - 134} ${BASE + 2}L${CX - 124} 197${desdeHombroIz}Z`;
  const pliegue = (x: number, y: number, abre: number, ancho: number) =>
    `M${x} ${y}C${n(x + abre * 0.2)} ${n(y + 30)} ${n(x + abre * 0.6)} ${n(y + 60)} ${n(x + abre)} ${BASE + 2}L${n(x + abre + ancho)} ${BASE + 2}C${n(x + abre * 0.6 + ancho * 0.6)} ${n(y + 58)} ${n(x + abre * 0.2 + ancho * 0.3)} ${n(y + 28)} ${n(x + ancho * 0.15)} ${y}Z`;
  const sombras = [
    pliegue(CX - 30, 202, -26, 10),
    pliegue(CX + 26, 202, 26, 9),
    pliegue(CX - 2, 206, -4, 6),
    pliegue(CX - 82, 186, -24, 12),
    pliegue(CX + 80, 186, 26, 12),
  ].join('');
  const luces = [
    pliegue(CX - 14, 205, -12, 7),
    pliegue(CX + 12, 205, 14, 6),
    pliegue(CX - 56, 194, -28, 8),
    pliegue(CX + 52, 194, 30, 8),
  ].join('');
  // Ribete: medias lunas a lo largo del escote, abombadas hacia la cara.
  const ultimo = tramos.length - 1;
  const puntos = tramos.flatMap(([a, b, c, d], k) =>
    Array.from({ length: 12 }, (_, i) => cubica(a, b, c, d, (i + (k ? 1 : 0)) / 12)).concat(
      k === ultimo && k > 0 ? [d] : [],
    ),
  );
  const ondas = puntos
    .slice(1)
    .map((p, i) => {
      const q = puntos[i] ?? p;
      const r = Math.hypot(p[0] - q[0], p[1] - q[1]) / 2;
      return `M${n(q[0])} ${n(q[1])}A${n(r)} ${n(r)} 0 0 1 ${n(p[0])} ${n(p[1])}`;
    })
    .join('');
  // Cuello alto: canalés verticales sobre el cuello en vez de ribete.
  const canales = Array.from({ length: 7 }, (_, i) => {
    const x = CX - 15 + i * 5;
    return `M${x} 150L${n(x + (x - CX) * 0.12)} 166`;
  }).join('');
  const borde = cuello === 'alto' ? canales : ondas;
  const hombro = `M${CX - 120} 200C${CX - 104} 184 ${CX - 86} 178 ${CX - 70} 180M${CX + 120} 200C${CX + 104} 184 ${CX + 86} 178 ${CX + 70} 180`;
  return `<g data-capa="tela" data-cuello="${cuello}" class="r-tela">
<path d="${contorno}" fill="url(#${id}-tela)" ${estilo({ stroke: v('--tela-sombra'), 'stroke-width': 0.8 })}/>
<path d="${sombras}" ${estilo({ fill: v('--tela-sombra'), opacity: 0.55 })}/>
<path d="${luces}" ${estilo({ fill: v('--tela-luz'), opacity: 0.45 })}/>
<path d="${contorno}" fill="url(#${id}-tejido)"/>
<path d="${hombro}" fill="none" ${estilo({ stroke: v('--tela-luz'), 'stroke-width': 3, opacity: 0.5, 'stroke-linecap': 'round' })}/>
<path d="${borde}" fill="none" ${estilo({ stroke: v('--tela-luz'), 'stroke-width': 1.2 })}/>
<path d="${escote}" fill="none" ${estilo({ stroke: v('--tela-sombra'), 'stroke-width': 0.9 })}/>
</g>`;
};

export const retratoSvg = ({
  forma,
  corte,
  id,
  titulo,
  clase,
  cuello = 'drapeado',
  pendientes: tipoPendientes = 'lagrima',
  gafas: tipoGafas = null,
}: OpcionesRetrato): string => {
  const capas = peinadoCapas(corte, forma);
  const o = orejasDe(forma);
  const orejas = capas.orejas
    ? [o.izquierda, o.derecha]
        .map(
          (x, k) =>
            `<ellipse cx="${n(x)}" cy="${n(o.y)}" rx="4.5" ry="9" fill="url(#${id}-piel)" ${estilo({ stroke: v('--linea'), 'stroke-width': 0.6, opacity: 1 })}/><path d="M${n(x + (k ? -1.2 : 1.2))} ${n(o.y - 4)}q${k ? 2 : -2} 4 0 7" fill="none" ${estilo({ stroke: v('--piel-sombra'), 'stroke-width': 0.9 })}/>`,
        )
        .join('')
    : '';
  const { x, y, ancho, alto } = VISTA_RETRATO;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${ancho} ${alto}" role="img" class="retrato${clase ? ` ${clase}` : ''}"><title>${escapar(titulo)}</title>${definiciones(id, forma)}
${espejo(id)}
<g clip-path="url(#${id}-hueco)">
<ellipse class="r-aura" cx="${CX}" cy="62" rx="118" ry="128" fill="url(#${id}-aura)"/>
<g data-capa="pampas">${pampa([-70, BASE + 4], [-52, 96], 1, 0)}${pampa([170, BASE + 4], [150, 118], -1, 1)}</g>
<g data-capa="pelo-detras">${pelo(id, capas.detras, forma, 'detras', RIZADOS.has(corte))}</g>
${cuerpo(id, forma)}
${collar(id)}
<g data-capa="cara">${orejas}<path class="contorno" d="${contornoCara(forma)}" fill="url(#${id}-piel)" ${estilo({ stroke: v('--linea'), 'stroke-width': 0.7, opacity: 1 })}/>
${modelado(id, forma)}
<g clip-path="url(#${id}-barbilla)"><ellipse cx="${CX}" cy="${n(alturaDe(forma, 1) + 6)}" rx="34" ry="18" fill="url(#${id}-reflejo)"/></g></g>
${rasgos(id, forma)}
${tipoGafas ? gafas(forma, tipoGafas) : ''}
<g data-capa="pelo-delante">${pelo(id, capas.delante, forma, 'delante', RIZADOS.has(corte))}</g>
${capas.orejas && tipoPendientes ? pendientes(id, forma, tipoPendientes) : ''}
${tela(id, cuello)}
<g data-capa="cristal" class="r-cristal"><path d="M-40 -100L-10 -100L-130 ${BASE}L-160 ${BASE}Z" fill="#fff" opacity=".1"/><path d="M-2 -100L4 -100L-116 ${BASE}L-122 ${BASE}Z" fill="#fff" opacity=".14"/></g>
</g>
</svg>`;
};
