// Lámina de portada: una mesa de estampación con bloque de madera (block printing).
// El bloque baja y estampa el motivo; luego la tela avanza exactamente una repetición.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 420;
const MESA = { x: -112, y: -42, w: 204, d: 100, r: 6 };
const Z_FIELTRO = 1.6;
const Z_TELA = Z_FIELTRO + 0.5;
const TELA = { x: -106, y: -24, w: 170, d: 48 };
const REPETICION = 30;
const SELLO = 22; // x donde estampa el bloque
const LADO = 22; // lado del bloque
const ALTURA_REPOSO = 26;
const PETALOS = 8;

/** Motivo de flor en el plano de la tela (coordenadas locales, unidades del mundo). */
function motivo(clase = '') {
  const petalo = 'M0 -2.2C2.4 -3.6 2.6 -7.6 0 -9.4C-2.6 -7.6 -2.4 -3.6 0 -2.2Z';
  const petalos = Array.from(
    { length: PETALOS },
    (_, i) => `<path d="${petalo}" transform="rotate(${(360 / PETALOS) * i})"/>`,
  ).join('');
  const puntos = Array.from({ length: PETALOS }, (_, i) => {
    const a = ((i + 0.5) / PETALOS) * Math.PI * 2;
    return `<circle cx="${(Math.cos(a) * 9.2).toFixed(2)}" cy="${(Math.sin(a) * 9.2).toFixed(2)}" r=".7"/>`;
  }).join('');
  return `<g class="prensa-motivo ${clase}">${petalos}<circle r="1.5"/>${puntos}</g>`;
}

export function prensa() {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 40,
    puntos: [
      [MESA.x, MESA.y, -14],
      [MESA.x + MESA.w, MESA.y, -14],
      [MESA.x, MESA.y + MESA.d, -14],
      [MESA.x + MESA.w, MESA.y + MESA.d, -14],
      [SELLO, 0, ALTURA_REPOSO + 24],
      [78, 0, 24],
    ],
  });
  const { P, k, at, S, L, D } = E;
  const ejeZ = (x, y, z) => G.frameAlong([x, y, z], [0, 0, 1]);

  // ——— mesa y fieltro ———
  const fieltro = k.insetPlan(MESA, 5);
  const mesa = [
    E.base(MESA, { alto: 10, pata: 4, ranura: 0, tornillos: 0 }),
    S(k.slabOf(fieltro, 0, Z_FIELTRO, P, 4, 0.4), { tone: 'lo', crease: 'faint' }),
    D(
      k.corners(fieltro, 3).map(([x, y]) => at([x, y, Z_FIELTRO])),
      { size: 0.5 },
    ),
  ];

  // ——— rollo de tela a la derecha, sobre dos soportes ———
  const RX = 76;
  const RZ = 13;
  const rollo = [];
  for (const y of [-34, 30]) {
    rollo.push(
      S(k.slabOf({ x: RX - 4, y, w: 8, d: 4, r: 1 }, Z_FIELTRO, RZ + 2, P, 3, 0.4), {
        tone: 'mid',
      }),
    );
  }
  const Fr = G.frameAlong([RX, -30, RZ], [0, 1, 0]);
  rollo.push(
    S(
      G.solidOf(
        [
          [0, 2],
          [2, 2],
          [2.4, 9.6],
          [57.6, 9.6],
          [58, 2],
          [60, 2],
        ],
        Fr,
        P,
      ),
      { tone: 'hi' },
    ),
  );
  rollo.push(L(G.ribsOf(Fr, 6, 54, 9.6, 3, P, { least: 0.3 }), { tone: 'faint' }));
  rollo.push(L(G.arcOf(Fr, 6, 9.6, P) + G.arcOf(Fr, 54, 9.6, P), { tone: 'lo' }));
  // Tela que baja del rollo hasta la mesa.
  rollo.unshift(
    S(
      k.slabOf(
        { x: TELA.x + TELA.w, y: TELA.y, w: RX - TELA.x - TELA.w, d: TELA.d, r: 0 },
        Z_FIELTRO,
        0.5,
        P,
        0,
      ),
      { tone: 'hi', crease: 'none' },
    ),
  );

  // ——— la tela que avanza: trama, motivos estampados y el nuevo ———
  const plano = k.topMatrix([0, 0], Z_TELA, P);
  const trama = [];
  for (let x = TELA.x - REPETICION; x <= TELA.x + TELA.w + 1; x += 3) {
    trama.push(`M${x} ${TELA.y + 2.4}V${TELA.y + TELA.d - 2.4}`);
  }
  const orillo = `M${TELA.x - REPETICION} ${TELA.y + 2.4}H${TELA.x + TELA.w + 1}M${TELA.x - REPETICION} ${TELA.y + TELA.d - 2.4}H${TELA.x + TELA.w + 1}`;
  const estampados = [];
  for (let x = SELLO - REPETICION; x > TELA.x - REPETICION - 12; x -= REPETICION) {
    estampados.push(`<g transform="translate(${x} 0)">${motivo()}</g>`);
  }
  estampados.push(`<g transform="translate(${SELLO} 0)">${motivo('fx-nuevo')}</g>`);
  const tiraPantalla = (z) =>
    'M' +
    [
      [TELA.x, TELA.y],
      [TELA.x + TELA.w, TELA.y],
      [TELA.x + TELA.w, TELA.y + TELA.d],
      [TELA.x, TELA.y + TELA.d],
    ]
      .map(([x, y]) =>
        at([x, y, z])
          .map((v) => v.toFixed(1))
          .join(' '),
      )
      .join('L') +
    'Z';
  const clip = `<clipPath id="prensa-tela"><path d="${tiraPantalla(Z_TELA)}"/></clipPath>`;
  const [dx, dy] = E.pantalla([-REPETICION, 0, 0]);
  const tela = [
    S(k.slabOf({ ...TELA, r: 0 }, Z_FIELTRO, 0.5, P, 0), { tone: 'hi', crease: 'none' }),
    `<g clip-path="url(#prensa-tela)">${animado(
      `<g transform="${plano}"><path class="iso-line" data-tone="faint" d="${trama.join('')}"/><path class="iso-line" data-tone="lo" d="${orillo}"/>${estampados.join('')}</g>`,
      { clase: 'fx-tela', vars: { '--dx': `${dx}px`, '--dy': `${dy}px` } },
    )}</g>`,
  ];
  // Marcas de registro en el fieltro, a ambos lados de la tela, que dicen dónde cae el bloque.
  tela.push(
    L(
      [SELLO - LADO / 2, SELLO + LADO / 2]
        .map(
          (x) =>
            k.lineOnTop([x, TELA.y - 5], [x, TELA.y - 1.5], Z_FIELTRO, P) +
            k.lineOnTop([x, TELA.y + TELA.d + 1.5], [x, TELA.y + TELA.d + 5], Z_FIELTRO, P),
        )
        .join(''),
      { tone: 'mid' },
    ),
  );

  // ——— tampón de tinta y bote de tinte, delante ———
  const bandeja = { x: -36, y: 30, w: 34, d: 22, r: 2 };
  const tampon = [
    E.halo(bandeja, Z_FIELTRO, 4),
    S(k.slabOf(bandeja, Z_FIELTRO, 4, P, 3, 0.6), { tone: 'mid' }),
    S(k.slabOf(k.insetPlan(bandeja, 2.4), Z_FIELTRO + 2.2, 1.6, P, 2, 0.4), {
      tone: 'mid',
      lit: true,
      crease: 'none',
    }),
  ];
  const bote = (() => {
    const [x, y] = [-74, 40];
    const F = ejeZ(x, y, Z_FIELTRO);
    return [
      E.halo({ x: x - 8, y: y - 8, w: 16, d: 16, r: 8 }, Z_FIELTRO, 10),
      S(
        G.solidOf(
          [
            [0, 7],
            [10, 7],
            [10.6, 6.2],
            [11.6, 6.2],
          ],
          F,
          P,
        ),
        { tone: 'mid' },
      ),
      L(G.arcOf(F, 2.4, 7, P) + G.arcOf(F, 8, 7, P), { tone: 'lo' }),
      L(k.ring(x, y, 4.6, Z_FIELTRO + 11.6, P, 28), { tone: 'lo' }),
      S(k.cylinder(x, y, 4.4, Z_FIELTRO + 11.6 - 0.6, 0.6, P, 24), {
        tone: 'mid',
        lit: true,
        crease: 'none',
      }),
    ].join('');
  })();
  // Pincel apoyado en el borde del bote.
  const pincel = (() => {
    const F = G.frameAlong([-70, 40, Z_FIELTRO + 9], [0.5, -0.25, 0.83]);
    return S(
      G.solidOf(
        [
          [0, 0.9],
          [3, 1.6, 1],
          [5, 1.4],
          [6, 1.1],
          [24, 1.1],
          [25, 0.6],
        ],
        F,
        P,
      ),
      { tone: 'hi' },
    );
  })();

  // Bloques de repuesto, boca arriba, con su talla a la vista.
  const repuestos = [
    [16, 40, 'M-6 0H6M0 -6V6M-4.2 -4.2L4.2 4.2M-4.2 4.2L4.2 -4.2'],
    [40, 42, 'M-6 -3H6M-6 0H6M-6 3H6'],
  ].map(([x, y, talla]) => {
    const plan = { x: x - 9, y: y - 9, w: 18, d: 18, r: 1.2 };
    return [
      E.halo(plan, Z_FIELTRO, 7),
      S(k.slabOf(plan, Z_FIELTRO, 7, P, 3, 1), {
        tone: 'mid',
        inner: L(k.sideSeam(plan, Z_FIELTRO + 3.4, P, 3), { tone: 'faint' }),
      }),
      S(k.slabOf(k.insetPlan(plan, 1.6), Z_FIELTRO + 7, 1.6, P, 2, 0.3), {
        tone: 'hi',
        crease: 'none',
      }),
      `<g transform="${k.topMatrix([x, y], Z_FIELTRO + 8.6, P)}"><path class="iso-line" data-tone="mid" d="${talla}"/><circle r="1" style="fill:var(--anatomy-mid)"/></g>`,
    ].join('');
  });

  // ——— el bloque: taco de madera con su asa torneada ———
  const tacoPlan = { x: SELLO - LADO / 2, y: -LADO / 2, w: LADO, d: LADO, r: 1.4 };
  const z0 = Z_TELA + ALTURA_REPOSO;
  const bloque = [
    // La cara tallada, un poco más pequeña, con el borde entintado.
    S(k.slabOf(k.insetPlan(tacoPlan, 1.2), z0, 2.4, P, 2, 0.3), {
      tone: 'mid',
      lit: true,
      crease: 'none',
    }),
    S(k.slabOf(tacoPlan, z0 + 2.4, 8, P, 3, 1.2), {
      tone: 'hi',
      inner: L(k.sideSeam(tacoPlan, z0 + 6.2, P, 3), { tone: 'faint' }),
    }),
    D(
      k.corners(tacoPlan, 3).map(([x, y]) => at([x, y, z0 + 10.4])),
      { size: 0.45 },
    ),
    S(
      G.solidOf(
        [
          [0, 4.6],
          [1.2, 4.6],
          [2, 2.6],
          [6, 2.2, 1],
          [10, 3.6, 1],
          [13, 3.2, 1],
          [14.6, 1.6, 1],
          [15.2, 0],
        ],
        ejeZ(SELLO, 0, z0 + 10.4),
        P,
      ),
      {
        tone: 'mid',
      },
    ),
    // Vetas de la madera en la cara superior, de borde a borde.
    L(
      [-6, -1, 5]
        .map((y) =>
          k.lineOnTop(
            [tacoPlan.x + 1.4, y],
            [tacoPlan.x + tacoPlan.w - 1.4, y + 1.2],
            z0 + 10.4,
            P,
          ),
        )
        .join(''),
      { tone: 'faint' },
    ),
  ];
  const sombra = `<path class="iso-halo fx-sombra" d="${k.haloOf(tacoPlan, Z_TELA, 0.1, P)}" style="filter:blur(3px)"/>`;
  const [bx, by] = E.pantalla([0, 0, -ALTURA_REPOSO]);

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Mesa de estampación con bloque de madera. El bloque baja y estampa una flor de ${PETALOS} pétalos; después la tela avanza una repetición hacia la izquierda y el bloque vuelve a esperar.`,
    body: [
      clip,
      mesa.join(''),
      rollo.join(''),
      tela.join(''),
      tampon.join(''),
      ...repuestos,
      bote,
      pincel,
      sombra,
      animado(bloque.join(''), {
        clase: 'fx-bloque',
        vars: { '--dx': `${bx}px`, '--dy': `${by}px` },
      }),
    ].join(''),
  });

  return {
    slug: 'portada',
    svg,
    titulo: 'Estampación con bloque',
    pista: 'Pasa el cursor para detenerla',
    duracion: 7,
    lecturas: [
      { desde: 0, hasta: 0.18, texto: 'bloque entintado' },
      { desde: 0.18, hasta: 0.44, texto: `estampa · flor de ${PETALOS} pétalos` },
      { desde: 0.44, hasta: 0.9, texto: 'la tela avanza una repetición' },
      { desde: 0.9, hasta: 1, texto: 'bloque entintado' },
    ],
    css: `.lamina .prensa-motivo{fill:var(--anatomy-lit);fill-opacity:.55;stroke:var(--anatomy-lit);stroke-width:.5px;vector-effect:non-scaling-stroke}@keyframes fx-bloque{0%,8%{transform:translate(0,0)}22%,30%{transform:translate(var(--dx),var(--dy))}44%,100%{transform:translate(0,0)}}.fx-bloque{animation:fx-bloque var(--ciclo) cubic-bezier(.55,0,.25,1) infinite}@keyframes fx-sombra{0%,8%,44%,100%{opacity:.08}22%,30%{opacity:.5}}.lamina .fx-sombra{animation:fx-sombra var(--ciclo) cubic-bezier(.55,0,.25,1) infinite}@keyframes fx-nuevo{0%,21.9%{opacity:0}22%,99.9%{opacity:1}100%{opacity:0}}.lamina .fx-nuevo{animation:fx-nuevo var(--ciclo) linear infinite}@keyframes fx-tela{0%,46%{transform:translate(0,0)}88%{transform:translate(var(--dx),var(--dy))}99.99%{transform:translate(var(--dx),var(--dy))}100%{transform:translate(0,0)}}.fx-tela{animation:fx-tela var(--ciclo) cubic-bezier(.45,0,.3,1) infinite}`,
    leyenda:
      'Cada golpe del bloque deja una flor; la tela avanza justo una repetición para que el siguiente motivo case con el anterior.',
  };
}
