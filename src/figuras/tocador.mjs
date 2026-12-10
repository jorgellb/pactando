// Lámina de «Estilo personal»: un tocador con espejo de báscula y, sobre el tablero, un abanico
// de muestras con una varilla por paleta (en el orden de las estaciones). El abanico se abre de
// la primera paleta a la última y se vuelve a cerrar. Los colores y las cuentas salen de PALETAS.
import * as G from './kit/lathe.mjs';
import { escena } from './comun.mjs';
import { textos } from './textos.mjs';
import { PALETAS } from '../estilo/paletas.ts';

const ANCHO = 600;
const ALTO = 430;
const MESA = { x: -90, y: -55, w: 180, d: 110, r: 4 };
const ALTO_MESA = 18;
const FRENTE = MESA.y + MESA.d;
// Abanico: pivote cerca del borde delantero; cerrado apunta a la izquierda y se abre hacia el fondo.
const PIVOTE = [-14, 30];
const LARGO = 64;
const MEDIO = 5.5; // media anchura de una varilla
const GIRO0 = 200;
const APERTURA = 140;
const BANDAS = 4;
// Espejo de báscula entre dos columnas.
const Y_ESPEJO = -40;
const X_POSTE = 40;
const Z_EJE = 46;
const RX = 30;
const RY = 24;

const f = (n) => n.toFixed(2);

/** Cuatro colores repartidos por la paleta, para que cada varilla muestre su gama. */
const muestras = (p) =>
  Array.from({ length: BANDAS }, (_, i) => p.colores[Math.floor((i * p.colores.length) / BANDAS)]);

/** Una varilla en su plano: el pivote en el origen y la punta hacia +x. */
function varilla(p, i) {
  const h = MEDIO;
  const borde = `M0 ${-h}H${LARGO - 1.6}Q${LARGO} ${-h} ${LARGO} ${-h + 1.6}V${h - 1.6}Q${LARGO} ${h} ${LARGO - 1.6} ${h}H0A${h} ${h} 0 0 1 0 ${-h}Z`;
  const id = `varilla-${i}`;
  const x0 = 20;
  const paso = (LARGO - x0) / BANDAS;
  const bandas = muestras(p)
    .map(
      (c, j) =>
        `<path d="M${f(x0 + j * paso)} ${-h}h${f(paso + (j === BANDAS - 1 ? 2 : 0))}v${h * 2}h${f(-paso - (j === BANDAS - 1 ? 2 : 0))}Z" style="fill:${c.hex}"/>`,
    )
    .join('');
  const cortes = Array.from({ length: BANDAS }, (_, j) => `M${f(x0 + j * paso)} ${-h}V${h}`).join(
    '',
  );
  return [
    `<clipPath id="${id}"><path d="${borde}"/></clipPath>`,
    `<path d="${borde}" style="fill:var(--anatomy-top)"/>`,
    `<g clip-path="url(#${id})">${bandas}</g>`,
    `<path d="${cortes}" class="iso-line" data-tone="mid"/>`,
    // Nombre impreso de la paleta: una raya de «texto» en la zona blanca.
    `<path d="M9 -1.4H${x0 - 3}M9 1.6H${x0 - 6}" class="iso-line" data-tone="lo" data-free/>`,
    `<path d="${borde}" class="iso-line" data-tone="hi"/>`,
  ].join('');
}

export function tocador({ lang = 'es' } = {}) {
  const T = textos('tocador', lang);
  const n = PALETAS.length;
  const estaciones = new Set(PALETAS.map((p) => p.estacion)).size;
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 50,
    elevacion: 30,
    puntos: [
      [MESA.x, MESA.y, -ALTO_MESA - 5],
      [MESA.x + MESA.w, MESA.y, -ALTO_MESA - 5],
      [MESA.x, FRENTE, -ALTO_MESA - 5],
      [MESA.x + MESA.w, FRENTE, -ALTO_MESA - 5],
      [-X_POSTE - 8, Y_ESPEJO, Z_EJE + RY + 6],
      [X_POSTE + 8, Y_ESPEJO, Z_EJE + RY + 6],
    ],
  });
  const { P, k, S, L, D, at } = E;
  const eje = (o, a) => G.frameAlong(o, a);

  // ——— mueble: base con patas, ranura y cajón con tirador ———
  const mueble = [E.base(MESA, { alto: ALTO_MESA, pata: 5, tono: 'lo', tornillos: 8 })];
  const cajon = { x: -32, w: 64, z0: -3.5, alto: 11 };
  // Frente del cajón: un tablero fino que sobresale de la cara y tapa la junta lateral.
  const GROSOR_CAJON = 0.8;
  const caraCajon = FRENTE + GROSOR_CAJON;
  mueble.push(
    S(
      k.slabOf(
        { x: cajon.x, y: FRENTE, w: cajon.w, d: GROSOR_CAJON, r: 0 },
        cajon.z0 - cajon.alto,
        cajon.alto,
        P,
        1,
      ),
      { tone: 'lo' },
    ),
    `<g transform="${k.sideMatrix([cajon.x, caraCajon], cajon.z0, P, 'left')}"><path d="M2 2H${cajon.w - 2}V${cajon.alto - 2}H2Z" class="iso-line" data-tone="faint"/></g>`,
  );
  const zTirador = cajon.z0 - cajon.alto / 2;
  const Ft = eje([0, caraCajon, zTirador], [0, 1, 0]);
  mueble.push(
    S(
      G.solidOf(
        [
          [0, 3.2],
          [0.6, 3.2],
          [1, 1.3],
          [2.2, 1.3],
          [2.8, 2.6, 1],
          [4.2, 2.6, 1],
          [4.8, 0],
        ],
        Ft,
        P,
      ),
      { tone: 'mid' },
    ),
  );

  // ——— espejo de báscula: columnas, ejes, pomos y luna ———
  const columna = (sx) => {
    const x = sx * X_POSTE;
    const alto = Z_EJE + 9;
    return [
      S(k.cylinder(x, Y_ESPEJO, 6, 0, 2.2, P, 28, 0.4), { tone: 'lo' }),
      S(k.cylinder(x, Y_ESPEJO, 2.3, 2.2, alto - 2.2, P, 20), { tone: 'mid', crease: 'none' }),
      S(
        G.solidOf(
          [
            [0, 2.8],
            [1, 2.8],
            [2.2, 1.6],
            [3, 2.4, 1],
            [5.4, 0],
          ],
          eje([x, Y_ESPEJO, alto], [0, 0, 1]),
          P,
        ),
        { tone: 'mid' },
      ),
    ].join('');
  };
  const pasador = (sx) =>
    S(
      G.solidOf(
        [
          [2.3, 1.4],
          [X_POSTE - RX + 0.6, 1.4],
        ],
        eje([sx * X_POSTE, Y_ESPEJO, Z_EJE], [-sx, 0, 0]),
        P,
      ),
      { tone: 'mid', crease: 'none' },
    );
  const pomo = (sx) => {
    const F = eje([sx * X_POSTE, Y_ESPEJO, Z_EJE], [sx, 0, 0]);
    return [
      S(
        G.solidOf(
          [
            [2.3, 2],
            [3, 3.4, 1],
            [6.2, 3.4, 1],
            [6.8, 2.6],
            [7.2, 0],
          ],
          F,
          P,
        ),
        { tone: 'mid' },
      ),
      L(G.ribsOf(F, 3.4, 5.8, 3.4, 18, P), { tone: 'lo' }),
    ].join('');
  };
  const Me = (y) => k.sideMatrix([0, y], Z_EJE, P, 'left');
  const elipse = (rx, ry) => `M${-rx} 0A${rx} ${ry} 0 1 0 ${rx} 0A${rx} ${ry} 0 1 0 ${-rx} 0Z`;
  const rLuna = [RX - 5, RY - 5];
  // Dos brillos diagonales que van de borde a borde de la luna (cortes exactos con la elipse).
  const brillos = [-9, -1].map((c) => {
    const [a, b] = rLuna;
    const [dx, dy] = [0.5, 1]; // dirección de la diagonal
    const A = (dx * dx) / (a * a) + (dy * dy) / (b * b);
    const B = (2 * c * dx) / (a * a);
    const C = (c * c) / (a * a) - 1;
    const r = Math.sqrt(B * B - 4 * A * C);
    const [t0, t1] = [(-B - r) / (2 * A), (-B + r) / (2 * A)];
    return `M${f(c + t0 * dx)} ${f(t0 * dy)}L${f(c + t1 * dx)} ${f(t1 * dy)}`;
  });
  const luna = [
    `<g transform="${Me(Y_ESPEJO - 2.4)}"><path d="${elipse(RX, RY)}" style="fill:var(--anatomy-shade-0)"/><path d="${elipse(RX, RY)}" class="iso-line" data-tone="hi"/></g>`,
    `<g transform="${Me(Y_ESPEJO)}"><path d="${elipse(RX, RY)}" style="fill:var(--anatomy-shade-1)"/><path d="${elipse(RX - 2.2, RY - 2.2)}" class="iso-line" data-tone="faint"/><path d="${elipse(...rLuna)}" style="fill:var(--anatomy-shade-3)"/><path d="${brillos.join('')}" class="iso-line" data-tone="lo"/><path d="${elipse(...rLuna)}" class="iso-line" data-tone="mid"/><path d="${elipse(RX, RY)}" class="iso-line" data-tone="hi"/></g>`,
    // Clavos de adorno alrededor del marco.
    D(
      Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return at([Math.cos(a) * (RX - 2.6), Y_ESPEJO, Z_EJE - Math.sin(a) * (RY - 2.6)]);
      }),
      { size: 0.42 },
    ),
  ].join('');
  const espejo = [pomo(-1), columna(-1), pasador(-1), luna, pasador(1), columna(1), pomo(1)].join(
    '',
  );

  // ——— tarro de crema (al fondo a la izquierda) ———
  const Fj = eje([-70, -36, 0], [0, 0, 1]);
  const tarro = [
    E.halo({ x: -79, y: -45, w: 18, d: 18, r: 9 }, 0, 2),
    S(
      G.solidOf(
        [
          [0, 7.6],
          [0.8, 8.4],
          [9.4, 8.4],
          [10, 7.2],
        ],
        Fj,
        P,
      ),
      { tone: 'mid' },
    ),
    S(
      G.solidOf(
        [
          [10, 8.2],
          [10.6, 8.8, 1],
          [14, 8.8, 1],
          [14.6, 8],
          [15, 0],
        ],
        Fj,
        P,
      ),
      { tone: 'lo' },
    ),
    L(G.ribsOf(Fj, 10.8, 13.8, 8.8, 40, P), { tone: 'faint' }),
    L(G.arcOf(Fj, 5, 8.4, P), { tone: 'faint' }),
  ].join('');

  // ——— peine (al fondo a la derecha) ———
  const peine = { x: 40, y: -26, w: 38, d: 4 };
  const Mp = k.topMatrix([peine.x, peine.y + peine.d], 0, P);
  // Contorno de las púas en el plano del tablero: anchas y finas, como un peine de dos medidas.
  // Empieza y acaba donde termina el redondeo de las esquinas del lomo.
  const contorno = `M1.6 0${Array.from({ length: 17 }, (_, i) => {
    const x = 2 + i * 2;
    return `H${x}V${i < 8 ? 7 : 5}H${x + 1.1}V0`;
  }).join('')}H${peine.w - 1.6}`;
  const peineSvg = [
    `<g transform="${Mp}"><path d="${contorno}Z" style="fill:var(--anatomy-shade-2)"/><path d="${contorno}" class="iso-line" data-tone="mid"/></g>`,
    S(k.slabOf({ ...peine, r: 1.6 }, 0, 2, P, 4, 0.3), { tone: 'mid', crease: 'none' }),
  ].join('');

  // ——— barra de labios (delante a la izquierda) ———
  const Fl = eje([-80, 34, 0], [0, 0, 1]);
  const barra = [
    E.halo({ x: -84, y: 30, w: 8, d: 8, r: 4 }, 0, 2),
    S(
      G.solidOf(
        [
          [0, 3.4],
          [8, 3.4],
          [8.4, 2.8],
        ],
        Fl,
        P,
      ),
      { tone: 'mid' },
    ),
    S(
      G.solidOf(
        [
          [8.4, 2.4],
          [12.6, 2.4],
          [15.2, 1, 1],
          [15.6, 0],
        ],
        Fl,
        P,
      ),
      { tone: 'lo' },
    ),
    L(G.arcOf(Fl, 6.6, 3.4, P), { tone: 'faint' }),
  ].join('');

  // ——— frasco de perfume (delante a la derecha): cuerpo facetado, cuello, tapón y pulverizador ———
  const frasco = { x: 68, y: 24, w: 11, d: 9, r: 1.6 };
  const [cxF, cyF] = [frasco.x + frasco.w / 2, frasco.y + frasco.d / 2];
  const perfume = [
    E.halo(frasco, 0, 2),
    S(k.slabOf(frasco, 0, 13, P, 4, 1.2), {
      tone: 'hi',
      inner: L(k.sideSeam(frasco, 3.2, P, 4), { tone: 'faint' }),
    }),
    L(k.planOutline(k.insetPlan(frasco, 2), 13, P, 3), { tone: 'faint' }),
    S(k.cylinder(cxF, cyF, 1.8, 13, 2.2, P, 20), { tone: 'mid', crease: 'none' }),
    S(k.cylinder(cxF, cyF, 3, 15.2, 4.6, P, 24, 0.5), { tone: 'mid' }),
    L(k.knurl(cxF, cyF, 3, 15.6, 19.4, 16, P), { tone: 'lo' }),
    S(k.cylinder(cxF, cyF, 1.1, 19.8, 1.6, P, 12, 0.3), { tone: 'lo' }),
  ].join('');

  // ——— abanico de muestras: una varilla por paleta, remachadas en el pivote ———
  const Mf = k.topMatrix(PIVOTE, 0.3, P);
  const varillas = PALETAS.map((p, i) => {
    const a = (i * APERTURA) / (n - 1);
    return `<g class="fx-abanico" style="--a:${f(a)}deg"><g transform="rotate(${GIRO0})">${varilla(p, i)}</g></g>`;
  }).join('');
  const abanico = [
    `<g transform="${Mf}">${varillas}</g>`,
    S(k.cylinder(PIVOTE[0], PIVOTE[1], 3.6, 0.3, 0.6, P, 24, 0.2), { tone: 'mid', crease: 'none' }),
    S(k.cylinder(PIVOTE[0], PIVOTE[1], 2.4, 0.9, 1.4, P, 20, 0.4), { tone: 'hi', lit: true }),
  ].join('');

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: T.label(n, estaciones),
    body: [
      mueble.join(''),
      tarro,
      espejo,
      peineSvg,
      abanico,
      perfume,
      barra,
      E.regla(-78, 41, 156, 0),
    ].join(''),
  });

  return {
    slug: 'estilo-personal',
    acento: 'ciruela',
    svg,
    titulo: T.titulo,
    pista: T.pista,
    duracion: 12,
    lecturas: [
      { desde: 0, hasta: 0.3, texto: T.cerrado(n) },
      { desde: 0.3, hasta: 0.88, texto: T.abierto(n, estaciones) },
      { desde: 0.88, hasta: 1, texto: T.cerrado(n) },
    ],
    css: `@keyframes fx-abanico{0%,12%{transform:rotate(0deg)}40%,80%{transform:rotate(var(--a))}97%,100%{transform:rotate(0deg)}}.lamina .fx-abanico{animation:fx-abanico var(--ciclo) cubic-bezier(.45,0,.2,1) infinite}`,
    leyenda: T.leyenda(n, estaciones),
  };
}
