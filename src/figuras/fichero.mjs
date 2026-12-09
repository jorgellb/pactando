// Lámina del Diccionario: un fichero de cajones. Cada cajón guarda las fichas de un
// tramo del abecedario; el que más términos tiene se abre y enseña sus fichas.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 430;

const ZOCALO = { x: -68, y: -36, w: 136, d: 74, r: 3 };
const CUERPO = { x: -60, y: -30, w: 120, d: 60, r: 1.2 };
const ALTO_CUERPO = 96;
const CARA = 30; // plano frontal (y)
const SALIENTE = 2.4;
const COLS = 3;
const FILAS = 3;
const HUECO = 3;
const ANCHO_CAJON = (CUERPO.w - 8 - HUECO * (COLS - 1)) / COLS;
const ALTO_CAJON = (ALTO_CUERPO - 8 - HUECO * (FILAS - 1)) / FILAS;
const FONDO_CAJON = 52;
const RECORRIDO = 36;

export const TRAMOS = ['A–B', 'C', 'D–F', 'G–K', 'L–M', 'N–O', 'P–R', 'S', 'T–Z'];

const enTramo = (tramo, letra) => {
  const [a, b = a] = tramo.split('–');
  return letra.localeCompare(a, 'es') >= 0 && letra.localeCompare(b, 'es') <= 0;
};

/** @param {{ terminos: string[] }} datos títulos de los términos publicados */
export function fichero({ terminos }) {
  const inicial = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').charAt(0).toUpperCase();
  const cuenta = TRAMOS.map((tramo) => terminos.filter((t) => enTramo(tramo, inicial(t))).length);
  // Se abre el cajón con más fichas (fila central si empata, para que se vea bien).
  const orden = [4, 1, 7, 3, 5, 0, 2, 6, 8];
  const abierto = orden.reduce((mejor, i) => (cuenta[i] > cuenta[mejor] ? i : mejor), orden[0]);
  const fichas = Math.max(cuenta[abierto], 1);

  const posicion = (i) => {
    const col = i % COLS;
    const fila = FILAS - 1 - Math.floor(i / COLS); // fila 0 abajo
    return {
      x0: CUERPO.x + 4 + col * (ANCHO_CAJON + HUECO),
      z0: 4 + fila * (ALTO_CAJON + HUECO),
    };
  };

  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 58,
    puntos: [
      [ZOCALO.x, ZOCALO.y, -14],
      [ZOCALO.x + ZOCALO.w, ZOCALO.y + ZOCALO.d, -14],
      [ZOCALO.x, ZOCALO.y, ALTO_CUERPO + 14],
      [CUERPO.x, CARA + RECORRIDO + 4, ALTO_CUERPO],
      [CUERPO.x + CUERPO.w, CARA + RECORRIDO + 4, 0],
      [ZOCALO.x + ZOCALO.w, ZOCALO.y, ALTO_CUERPO + 10],
    ],
  });
  const { P, k, at, S, L, D } = E;

  // ——— zócalo y cuerpo ———
  const zocalo = [
    E.base(ZOCALO, { alto: 8, pata: 5, ranura: 0, tornillos: 0, tono: 'mid' }),
    E.regla(ZOCALO.x + 10, ZOCALO.y + ZOCALO.d - 6.5, ZOCALO.w - 20, 0, { fondo: 4.5 }),
  ].join('');

  const cuerpo = [
    S(k.slabOf(CUERPO, 0, ALTO_CUERPO, P, 4, 0.6), {
      tone: 'mid',
      inner: L(k.sideSeam(CUERPO, 6, P, 4) + k.sideSeam(CUERPO, ALTO_CUERPO - 6, P, 4), {
        tone: 'faint',
      }),
    }),
    S(k.slabOf(k.insetPlan(CUERPO, -2.2), ALTO_CUERPO, 4, P, 4, 1), { tone: 'mid' }),
    L(k.planOutline(k.insetPlan(CUERPO, 4), ALTO_CUERPO + 4, P, 4), { tone: 'faint' }),
    costado(),
  ].join('');

  // Costado: dos paneles rehundidos y un asa de latón para mover el mueble.
  function costado() {
    const x = CUERPO.x + CUERPO.w;
    const rect = (y0, y1, z0, z1) =>
      k.segment([x, y0, z0], [x, y1, z0], P) +
      k.segment([x, y1, z0], [x, y1, z1], P) +
      k.segment([x, y1, z1], [x, y0, z1], P) +
      k.segment([x, y0, z1], [x, y0, z0], P);
    const out = [];
    for (const [z0, z1] of [
      [12, 44],
      [52, 84],
    ]) {
      out.push(L(rect(CUERPO.y + 8, CUERPO.y + CUERPO.d - 8, z0, z1), { tone: 'lo' }));
      out.push(
        L(rect(CUERPO.y + 10.5, CUERPO.y + CUERPO.d - 10.5, z0 + 2.5, z1 - 2.5), { tone: 'faint' }),
      );
    }
    // Asa: dos pletinas y una barra torneada.
    const zA = 48;
    for (const y of [-11, 11]) {
      out.push(
        S(k.slabOf({ x, y: y - 1.6, w: 4.2, d: 3.2, r: 0.6 }, zA - 1.6, 3.2, P, 2), {
          tone: 'mid',
        }),
      );
    }
    const F = G.frameAlong([x + 3.4, -12.6, zA], [0, 1, 0]);
    out.push(
      S(
        G.solidOf(
          [
            [0, 1],
            [25.2, 1],
          ],
          F,
          P,
        ),
        { tone: 'hi' },
      ),
    );
    out.push(D([at([x, -11, zA + 3]), at([x, 11, zA + 3])], { size: 0.42 }));
    return out.join('');
  }

  // Placa de latón y tarjetero sobre la tapa, con un lápiz apoyado.
  const tapa = ALTO_CUERPO + 4;
  const encima = [
    E.placa(CUERPO.x + 8, CUERPO.y + 8, 34, 14, tapa),
    S(k.slabOf({ x: 4, y: -18, w: 30, d: 20, r: 1 }, tapa, 0.7, P, 3), {
      tone: 'mid',
      crease: 'none',
    }),
    S(k.slabOf({ x: 6, y: -16.4, w: 30, d: 20, r: 1 }, tapa + 0.7, 0.7, P, 3), {
      tone: 'mid',
      crease: 'none',
    }),
    S(k.slabOf({ x: 8.4, y: -15, w: 30, d: 20, r: 1 }, tapa + 1.4, 0.7, P, 3), {
      tone: 'hi',
      crease: 'lo',
    }),
    ...[0.3, 0.5, 0.7].map((f, i) =>
      L(k.lineOnTop([11.4, -15 + 20 * f], [11.4 + [22, 15, 19][i], -15 + 20 * f], tapa + 2.1, P), {
        tone: 'lo',
        free: true,
      }),
    ),
    lapiz([CUERPO.x + 52, 18, tapa + 1.6], [CUERPO.x + 96, 22, tapa + 1.6]),
  ].join('');

  function lapiz(a, b) {
    const eje = G.sub3(b, a);
    const largo = G.len3(eje);
    const F = G.frameAlong(a, eje);
    return [
      S(
        G.solidOf(
          [
            [0, 0.25],
            [4, 1.5, 1],
            [6, 1.6],
            [largo - 5, 1.6],
            [largo - 4.4, 1.7],
            [largo, 1.7],
          ],
          F,
          P,
        ),
        {
          tone: 'mid',
        },
      ),
      L(G.arcOf(F, 6, 1.6, P), { tone: 'faint' }),
      L(G.arcOf(F, largo - 5, 1.7, P), { tone: 'lo' }),
    ].join('');
  }

  // ——— frentes de cajón ———
  const tirador = (cx, cz) => {
    const F = G.frameAlong([cx, CARA + SALIENTE, cz], [0, 1, 0]);
    return S(
      G.solidOf(
        [
          [0, 1.7],
          [0.6, 1.7],
          [1.2, 0.8],
          [2.2, 0.8],
          [2.8, 1.9, 1],
          [3.6, 2, 1],
          [4.3, 1.3, 1],
          [4.6, 0],
        ],
        F,
        P,
      ),
      {
        tone: 'hi',
      },
    );
  };

  function frente(i, { luz = false } = {}) {
    const { x0, z0 } = posicion(i);
    const plan = { x: x0, y: CARA, w: ANCHO_CAJON, d: SALIENTE, r: 0.7 };
    const cara = CARA + SALIENTE;
    const portaW = ANCHO_CAJON * 0.46;
    const portaH = 7;
    const px = x0 + (ANCHO_CAJON - portaW) / 2;
    const pz = z0 + ALTO_CAJON - 6;
    // Portaetiquetas: marco de latón con su tarjeta (en el plano del frente).
    const M = k.sideMatrix([px, cara], pz, P, 'left');
    const portaetiquetas = `<g transform="${M}"><path class="iso-fill" d="M0 0H${portaW}V${portaH}H0Z" style="fill:${luz ? 'var(--anatomy-lit-shade)' : 'var(--anatomy-top)'}"/><path class="iso-line" data-tone="mid" d="M0 0H${portaW}V${portaH}H0Z"/><path class="iso-line" data-tone="lo" data-free d="M${portaW * 0.2} ${portaH / 2}H${portaW * (luz ? 0.78 : 0.62)}"/></g>`;
    return [
      S(k.slabOf(plan, z0, ALTO_CAJON, P, 3, 0.4), { tone: luz ? 'hi' : 'mid', crease: 'lo' }),
      portaetiquetas,
      D([at([px - 1.6, cara, pz - 1.5]), at([px + portaW + 1.6, cara, pz - 1.5])], { size: 0.4 }),
      tirador(x0 + ANCHO_CAJON / 2, z0 + ALTO_CAJON * 0.38),
    ].join('');
  }

  // Hueco oscuro detrás del cajón que se abre (lo tapa su frente cuando está cerrado).
  const { x0: ax, z0: az } = posicion(abierto);
  const boca = [
    [ax, CARA, az],
    [ax + ANCHO_CAJON, CARA, az],
    [ax + ANCHO_CAJON, CARA, az + ALTO_CAJON],
    [ax, CARA, az + ALTO_CAJON],
  ].map(at);
  const hueco = `<path d="M${boca.map((p) => p.join(' ')).join('L')}Z" style="fill:var(--anatomy-shade-0)"/>`;

  // ——— el cajón que se abre: caja, fichas y frente ———
  const yFondo = CARA - FONDO_CAJON;
  const ix0 = ax + 2;
  const ix1 = ax + ANCHO_CAJON - 2;
  const zSuelo = az + 1.6;
  const altoPared = ALTO_CAJON - 9;
  const pared = (plan) => S(k.slabOf(plan, zSuelo, altoPared, P, 2), { tone: 'mid', crease: 'lo' });
  const caja = [
    S(k.slabOf({ x: ix0, y: yFondo, w: ix1 - ix0, d: FONDO_CAJON, r: 0.4 }, az, 1.6, P, 2), {
      tone: 'lo',
    }),
    pared({ x: ix0, y: yFondo, w: ix1 - ix0, d: 1.4, r: 0.3 }),
    pared({ x: ix0, y: yFondo, w: 1.4, d: FONDO_CAJON, r: 0.3 }),
  ];
  // Varilla que sujeta las fichas por el taladro inferior.
  const varilla = G.frameAlong([ax + ANCHO_CAJON / 2, yFondo + 1.4, zSuelo + 4], [0, 1, 0]);
  caja.push(
    S(
      G.solidOf(
        [
          [0, 0.8],
          [FONDO_CAJON - 1.4, 0.8],
        ],
        varilla,
        P,
      ),
      { tone: 'hi' },
    ),
  );
  const fichasSvg = [];
  const paso = Math.min(3, (RECORRIDO - 14) / Math.max(fichas, 1));
  const altoFicha = ALTO_CAJON - 5;
  for (let n = 0; n <= fichas; n += 1) {
    // De delante (guía) hacia atrás, en la mitad delantera para que se vean al abrir.
    const y = CARA - 8 - (fichas - n) * paso - 4;
    const guia = n === 0;
    const w = ix1 - ix0 - 3;
    fichasSvg.push(
      S(
        k.slabOf({ x: ix0 + 1.5, y, w, d: 0.5, r: 0.1 }, zSuelo, altoFicha - (guia ? 0 : 2), P, 2),
        {
          tone: guia ? 'hi' : 'mid',
          crease: 'none',
          lit: guia,
        },
      ),
    );
    // Pestaña de la ficha guía (la letra) y pestañas alternas de las fichas.
    const tx = guia ? ix0 + 4 : ix0 + 4 + ((n * 7) % (w - 12));
    fichasSvg.push(
      S(
        k.slabOf({ x: tx, y, w: 8, d: 0.5, r: 0.1 }, zSuelo + altoFicha - (guia ? 0 : 2), 3, P, 2),
        {
          tone: guia ? 'hi' : 'mid',
          crease: 'none',
          lit: guia,
        },
      ),
    );
  }
  caja.push(...fichasSvg);
  caja.push(pared({ x: ix1 - 1.4, y: yFondo, w: 1.4, d: FONDO_CAJON, r: 0.3 }));

  const id = 'fichero-boca';
  const silueta = k.boxCorners(CUERPO, 0, ALTO_CUERPO).map(at);
  const casco = G.hullOf(silueta);
  const clip = `<clipPath id="${id}" clip-rule="evenodd"><path d="M-50 -50H${ANCHO + 50}V${ALTO + 50}H-50Z M${casco.map((p) => p.join(' ')).join('L')}Z M${boca.map((p) => p.join(' ')).join('L')}Z"/></clipPath>`;

  const [dx, dy] = E.pantalla([0, RECORRIDO, 0]);
  const vars = { '--dx': `${dx}px`, '--dy': `${dy}px` };
  const cajonMovil = [
    `<g clip-path="url(#${id})">${animado(caja.join(''), { clase: 'fx-cajon', vars })}</g>`,
    animado(frente(abierto, { luz: true }), { clase: 'fx-cajon', vars }),
  ].join('');

  const frentes = [];
  for (let i = 0; i < COLS * FILAS; i += 1) if (i !== abierto) frentes.push(frente(i));

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Fichero de madera con nueve cajones, uno por tramo del abecedario. El cajón ${TRAMOS[abierto]} se abre y enseña sus ${fichas} fichas, una por término del diccionario.`,
    body: [clip, zocalo, cuerpo, encima, hueco, ...frentes, cajonMovil].join(''),
  });

  return {
    slug: 'diccionario',
    svg,
    titulo: 'Fichero',
    pista: 'Pasa el cursor para detenerlo',
    lecturas: [
      { desde: 0, hasta: 0.16, texto: `cajón ${TRAMOS[abierto]} · cerrado` },
      {
        desde: 0.16,
        hasta: 0.94,
        texto: `cajón ${TRAMOS[abierto]} · ${fichas} ${fichas === 1 ? 'ficha' : 'fichas'}`,
      },
      { desde: 0.94, hasta: 1, texto: `cajón ${TRAMOS[abierto]} · cerrado` },
    ],
    duracion: 9,
    css: `@keyframes fx-cajon{0%,14%{transform:translate(0,0)}36%,76%{transform:translate(var(--dx),var(--dy))}96%,100%{transform:translate(0,0)}}.fx-cajon{animation:fx-cajon var(--ciclo) cubic-bezier(.45,0,.2,1) infinite}`,
    leyenda: `Nueve cajones, uno por tramo del abecedario. Se abre el de ${TRAMOS[abierto]}, el que más fichas tiene: ${fichas}, una por término publicado.`,
  };
}
