// Lámina de El Pacto: una prensa de lacre sobre un documento de siete renglones,
// uno por cláusula. El sello baja, marca el lacre y vuelve a subir.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 420;
const MESA = { x: -100, y: -58, w: 196, d: 116, r: 6 };
const PAPEL = { x: -66, y: -40, w: 84, d: 76, r: 0.6 };
const SELLO = [-6, 20]; // centro del lacre
const Z_PAPEL = 0.5;
const Z_LACRE = Z_PAPEL + 1.4;
const R_LACRE = 9;
const COLUMNA = [62, 20];
const Z_BRAZO = 50;
const ALTO_BRAZO = 6;
const Z_CASQ0 = 46;
const Z_CASQ1 = 62;
const CARRERA = 13;
const R_DADO = 7;

export function lacre({ clausulas = 7 } = {}) {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 50,
    puntos: [
      ...[
        [MESA.x, MESA.y],
        [MESA.x + MESA.w, MESA.y],
        [MESA.x, MESA.y + MESA.d],
        [MESA.x + MESA.w, MESA.y + MESA.d],
      ].map(([x, y]) => [x, y, -16]),
      [COLUMNA[0], COLUMNA[1], 84],
      [SELLO[0], SELLO[1], Z_CASQ1 + CARRERA + 20],
    ],
  });
  const { P, k, at, S, L, D } = E;
  const ejeZ = (x, y, z) => G.frameAlong([x, y, z], [0, 0, 1]);
  const torno = (x, y, z, perfil, estilo = { tone: 'mid' }) =>
    S(G.solidOf(perfil, ejeZ(x, y, z), P), estilo);

  // ——— mesa, documento, cinta y lacre ———
  const mesa = [
    E.base(MESA, { alto: 10, pata: 5, ranura: 5, tornillos: 0 }),
    E.regla(MESA.x + 12, MESA.y + MESA.d - 10, 120, 0, { fondo: 5 }),
  ].join('');

  const renglones = [];
  for (let i = 0; i < clausulas; i += 1) {
    const y = PAPEL.y + 9 + i * 6.4;
    const largo = [62, 54, 66, 48, 60, 57, 40][i % 7];
    renglones.push(
      L(k.lineOnTop([PAPEL.x + 8, y], [PAPEL.x + 8 + largo, y], Z_PAPEL, P), {
        tone: 'lo',
        free: true,
      }),
    );
    // Número de cláusula: un punto al margen.
    renglones.push(D([at([PAPEL.x + 4.4, y, Z_PAPEL])], { size: 0.45, tone: 'mid' }));
  }
  const documento = [
    S(k.slabOf({ ...PAPEL, x: PAPEL.x + 2, y: PAPEL.y - 2 }, 0, Z_PAPEL - 0.2, P, 2), {
      tone: 'lo',
      crease: 'none',
    }),
    S(k.slabOf(PAPEL, 0.1, Z_PAPEL - 0.1, P, 2), { tone: 'hi', crease: 'none' }),
    L(k.planOutline(k.insetPlan(PAPEL, 3), Z_PAPEL, P, 2), { tone: 'faint' }),
    ...renglones,
    // Línea de firma con su rúbrica.
    L(
      k.lineOnTop(
        [PAPEL.x + 44, PAPEL.y + PAPEL.d - 8],
        [PAPEL.x + 76, PAPEL.y + PAPEL.d - 8],
        Z_PAPEL,
        P,
      ),
      {
        tone: 'mid',
      },
    ),
  ].join('');

  // Cinta bajo el lacre: dos tiras que salen del sello hacia el borde del papel.
  const cinta = [
    S(
      k.slabOf(
        { x: SELLO[0] - 2.2, y: SELLO[1], w: 4.4, d: PAPEL.y + PAPEL.d - SELLO[1] + 8, r: 0.3 },
        Z_PAPEL,
        0.3,
        P,
        2,
      ),
      {
        tone: 'mid',
        crease: 'none',
        lit: true,
      },
    ),
    S(
      k.slabOf(
        { x: SELLO[0] + 1, y: SELLO[1] - 1, w: 4.4, d: PAPEL.y + PAPEL.d - SELLO[1] + 5, r: 0.3 },
        Z_PAPEL + 0.3,
        0.3,
        P,
        2,
      ),
      {
        tone: 'mid',
        crease: 'none',
        lit: true,
      },
    ),
  ].join('');

  const charco = [
    `<path class="iso-halo" d="${k.haloOf({ x: SELLO[0] - R_LACRE, y: SELLO[1] - R_LACRE, w: R_LACRE * 2, d: R_LACRE * 2, r: R_LACRE }, Z_PAPEL, 0.1, P)}" style="filter:blur(2px)"/>`,
    S(
      k.extrude(lobulado(SELLO[0], SELLO[1], R_LACRE), Z_PAPEL, Z_LACRE - Z_PAPEL, P, {
        bevel: 0.5,
      }),
      {
        tone: 'hi',
        lit: true,
      },
    ),
  ].join('');

  function lobulado(cx, cy, r) {
    return Array.from({ length: 56 }, (_, i) => {
      const a = (i / 56) * Math.PI * 2;
      const rr = r * (1 + 0.07 * Math.sin(a * 5 + 0.6) + 0.04 * Math.sin(a * 9));
      return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
    });
  }

  // Marca que deja el sello: anillo y estrella de ocho puntas en el plano del lacre.
  const M = k.topMatrix(SELLO, Z_LACRE, P);
  const estrella = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 2.2 : 5;
    return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  });
  const marca = `<g transform="${M}"><g class="fx-marca"><circle r="6.4" class="iso-line" data-tone="hi" style="fill:none"/><path class="iso-line" data-tone="hi" d="M${estrella.join('L')}Z"/></g></g>`;

  // ——— escritorio: tintero, barra de lacre, vela y pluma ———
  const tintero = [
    E.halo({ x: -88, y: -48, w: 20, d: 20, r: 10 }, 0, 6),
    torno(
      -78,
      -38,
      0,
      [
        [0, 9],
        [1.2, 9],
        [2, 8.4, 1],
        [8, 8, 1],
        [10, 5.4, 1],
        [11.4, 3.4],
        [13, 3.4],
        [13.6, 4.2],
        [14.4, 4.2],
      ],
      { tone: 'mid' },
    ),
    L(G.arcOf(ejeZ(-78, -38, 0), 1.2, 9, P), { tone: 'faint' }),
  ].join('');

  const barra = (() => {
    const a = [-86, 44, 0];
    const F = G.frameAlong(a, [1, -0.25, 0]);
    const largo = 34;
    return [
      S(
        G.solidOf(
          [
            [0, 2.2],
            [largo - 3, 2.2],
            [largo, 1.4],
          ],
          { ...F, o: [a[0], a[1], 2.2] },
          P,
        ),
        { tone: 'hi', lit: true },
      ),
    ].join('');
  })();

  const vela = (() => {
    const [x, y] = [-80, 8];
    const out = [
      E.halo({ x: x - 9, y: y - 9, w: 18, d: 18, r: 9 }, 0, 3),
      torno(
        x,
        y,
        0,
        [
          [0, 9],
          [1.6, 9],
          [2.2, 7],
          [3, 3.4],
          [6, 3.4],
        ],
        { tone: 'mid' },
      ),
      torno(
        x,
        y,
        3.6,
        [
          [0, 2.8],
          [18, 2.8],
          [18.6, 2.2],
        ],
        { tone: 'hi' },
      ),
    ];
    // Mecha y llama (la llama oscila con CSS).
    out.push(L(k.segment([x, y, 22.2], [x, y, 24.4], P), { tone: 'hi' }));
    const [fx, fy] = at([x, y, 24.4]);
    out.push(
      `<g transform="translate(${fx} ${fy})"><path class="fx-llama" d="M0 0C-2.6 -2.2 -2.4 -6.2 0 -10.4C2.4 -6.2 2.6 -2.2 0 0Z" style="fill:var(--anatomy-lit-shade);stroke:var(--anatomy-lit);stroke-width:.6px;vector-effect:non-scaling-stroke"/></g>`,
    );
    return out.join('');
  })();

  const pluma = (() => {
    const a = [22, -50, 0];
    const dir = [1, 0.12, 0];
    const F = G.frameAlong([a[0], a[1], 2], dir);
    return [
      S(
        G.solidOf(
          [
            [0, 0.3],
            [5, 1.8, 1],
            [8, 2],
            [30, 2],
            [31, 2.3],
            [38, 2.3],
            [42, 1.6, 1],
            [43, 0.4],
          ],
          F,
          P,
        ),
        { tone: 'mid' },
      ),
      L(G.arcOf(F, 30, 2, P) + G.arcOf(F, 31, 2.3, P), { tone: 'lo' }),
    ].join('');
  })();

  // Secante de balancín: base curva, tapa y pomo.
  const secante = (() => {
    const [x, y] = [56, 46];
    const R = 14;
    const t = 0.82;
    const arco = Array.from({ length: 19 }, (_, i) => {
      const a = -t + (2 * t * i) / 18;
      return [R * Math.sin(a), R * (1 - Math.cos(a))];
    });
    const alto = R * (1 - Math.cos(t));
    const F = G.frameAlong([x - 15, y, 0], [1, 0, 0]);
    const out = [E.halo({ x: x - 15, y: y - 9, w: 30, d: 18, r: 4 }, 0, 4)];
    out.push(S(G.prismOf(F, arco, 0, 30, P), { tone: 'mid' }));
    out.push(
      S(k.slabOf({ x: x - 13, y: y - 8, w: 26, d: 16, r: 2 }, alto, 1.6, P, 3, 0.4), {
        tone: 'mid',
      }),
    );
    out.push(
      D(
        k
          .corners({ x: x - 13, y: y - 8, w: 26, d: 16, r: 2 }, 2.4)
          .map(([px, py]) => at([px, py, alto + 1.6])),
        { size: 0.4 },
      ),
    );
    out.push(
      torno(
        x,
        y,
        alto + 1.6,
        [
          [0, 2.4],
          [1.4, 2.4],
          [2, 1.4],
          [3.4, 1.4],
          [4.2, 3.4, 1],
          [6.4, 3.6, 1],
          [8, 2.2, 1],
          [8.6, 0],
        ],
        { tone: 'hi' },
      ),
    );
    return out.join('');
  })();

  // ——— prensa: pie, columna, brazo y casquillo ———
  const [cx, cy] = COLUMNA;
  const pie = { x: cx - 14, y: cy - 14, w: 28, d: 28, r: 4 };
  const prensa = [
    E.halo(pie, 0, 7),
    S(k.slabOf(pie, 0, 7, P, 4, 0.8), { tone: 'mid' }),
    L(k.planOutline(k.insetPlan(pie, 2.6), 7, P, 4), { tone: 'faint' }),
    D(
      k.corners(pie, 4).map(([x, y]) => at([x, y, 7])),
      { size: 0.45 },
    ),
    torno(
      cx,
      cy,
      7,
      [
        [0, 6.4],
        [3, 6.4],
        [3.6, 4.4],
      ],
      { tone: 'mid' },
    ),
    S(k.cylinder(cx, cy, 4, 10, 74, P, 28), { tone: 'mid', crease: 'none' }),
    L([24, 38, 70].map((z) => k.sideArc(cx, cy, 4, z, P, 16)).join(''), { tone: 'faint' }),
    torno(
      cx,
      cy,
      84,
      [
        [0, 5],
        [2.4, 5],
        [3.4, 3.6, 1],
        [4, 0.6],
      ],
      { tone: 'mid' },
    ),
  ];
  // Abrazadera del brazo con su tornillo moleteado.
  const abrazadera = { x: cx - 8, y: cy - 8, w: 16, d: 16, r: 3 };
  prensa.push(S(k.slabOf(abrazadera, Z_BRAZO - 4, ALTO_BRAZO + 8, P, 4, 0.6), { tone: 'mid' }));
  prensa.push(
    S(k.slabOf({ x: cx + 8, y: cy - 1.4, w: 3, d: 2.8, r: 0.6 }, Z_BRAZO + 1, 3, P, 2), {
      tone: 'mid',
      crease: 'none',
    }),
  );
  prensa.push(E.pomo(cx + 11 + 3, cy, 3, Z_BRAZO - 1, 7));
  const brazo = { x: SELLO[0], y: cy - 4, w: cx - 8 - SELLO[0], d: 8, r: 2 };
  prensa.push(S(k.slabOf(brazo, Z_BRAZO, ALTO_BRAZO, P, 4, 0.5), { tone: 'mid' }));
  prensa.push(
    D(
      [
        at([brazo.x + 14, cy, Z_BRAZO + ALTO_BRAZO]),
        at([brazo.x + brazo.w - 6, cy, Z_BRAZO + ALTO_BRAZO]),
      ],
      { size: 0.42 },
    ),
  );

  const casquillo = [
    S(k.cylinder(SELLO[0], SELLO[1], 6, Z_CASQ0, Z_CASQ1 - Z_CASQ0, P, 36, 0.5), {
      tone: 'mid',
      inner: L(
        k.sideArc(SELLO[0], SELLO[1], 6, Z_CASQ0 + 3, P, 24) +
          k.sideArc(SELLO[0], SELLO[1], 6, Z_CASQ1 - 3, P, 24),
        {
          tone: 'faint',
        },
      ),
    }),
    L(k.ring(SELLO[0], SELLO[1], 2.4, Z_CASQ1, P, 20), { tone: 'lo' }),
  ].join('');

  // ——— el sello (dado de latón, vástago y mango torneado) ———
  const zDado = Z_LACRE + CARRERA;
  const dado = [
    torno(
      SELLO[0],
      SELLO[1],
      zDado,
      [
        [0, R_DADO - 0.4],
        [0.5, R_DADO],
        [4.4, R_DADO],
        [5, 5],
        [6.4, 3],
        [9, 2.2],
      ],
      {
        tone: 'hi',
      },
    ),
    S(k.cylinder(SELLO[0], SELLO[1], 1.9, zDado + 9, Z_CASQ1 - zDado - 9, P, 18), {
      tone: 'hi',
      crease: 'none',
    }),
  ].join('');
  const zMango = Z_CASQ1 + 2;
  const mango = [
    S(
      k.cylinder(
        SELLO[0],
        SELLO[1],
        1.9,
        Z_CASQ1 - CARRERA - 1,
        zMango - Z_CASQ1 + CARRERA + 1,
        P,
        18,
      ),
      {
        tone: 'hi',
        crease: 'none',
      },
    ),
    torno(
      SELLO[0],
      SELLO[1],
      zMango,
      [
        [0, 3.2],
        [2, 3.2],
        [3, 2.4],
        [6, 3.6, 1],
        [12, 5.4, 1],
        [17, 4.6, 1],
        [19.5, 2.6, 1],
        [20.4, 0],
      ],
      {
        tone: 'mid',
      },
    ),
    L(G.arcOf(ejeZ(SELLO[0], SELLO[1], zMango), 2, 3.2, P), { tone: 'lo' }),
  ].join('');

  // El mango solo se ve por encima del casquillo: recorte por encima de su boca.
  const [, by] = at([SELLO[0], SELLO[1], Z_CASQ1]);
  const boca = k.ring(SELLO[0], SELLO[1], 6, Z_CASQ1, P, 40);
  const clip = `<clipPath id="lacre-mango"><path d="M-50 -50H${ANCHO + 50}V${by.toFixed(1)}H-50Z"/><path d="${boca}"/></clipPath>`;

  const [dx, dy] = E.pantalla([0, 0, -CARRERA]);
  const vars = { '--dx': `${dx}px`, '--dy': `${dy}px` };

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Prensa de lacre sobre un documento de ${clausulas} renglones, uno por cláusula de El Pacto. El sello baja, marca una estrella en el lacre y vuelve a subir.`,
    body: [
      clip,
      mesa,
      tintero,
      vela,
      documento,
      cinta,
      charco,
      marca,
      barra,
      pluma,
      prensa.join(''),
      secante,
      animado(dado, { clase: 'fx-sello', vars }),
      casquillo,
      `<g clip-path="url(#lacre-mango)">${animado(mango, { clase: 'fx-sello', vars })}</g>`,
    ].join(''),
  });

  return {
    slug: 'el-pacto',
    acento: 'ciruela',
    svg,
    titulo: 'Prensa de lacre',
    pista: 'Pasa el cursor para detenerla',
    duracion: 8,
    lecturas: [
      { desde: 0, hasta: 0.34, texto: `${clausulas} cláusulas · sin sellar` },
      { desde: 0.34, hasta: 0.94, texto: `${clausulas} cláusulas · selladas` },
      { desde: 0.94, hasta: 1, texto: `${clausulas} cláusulas · sin sellar` },
    ],
    css: `@keyframes fx-sello{0%,14%{transform:translate(0,0)}32%,48%{transform:translate(var(--dx),var(--dy))}66%,100%{transform:translate(0,0)}}.fx-sello{animation:fx-sello var(--ciclo) cubic-bezier(.5,0,.2,1) infinite}@keyframes fx-marca{0%,33%{opacity:0}36%,92%{opacity:1}97%,100%{opacity:0}}.fx-marca{animation:fx-marca var(--ciclo) linear infinite}@keyframes fx-llama{0%,100%{transform:scale(1,1) skewX(0)}30%{transform:scale(.92,1.08) skewX(4deg)}60%{transform:scale(1.04,.94) skewX(-3deg)}}.lamina .fx-llama{transform-box:fill-box;transform-origin:50% 100%;animation:fx-llama 1.8s ease-in-out infinite}`,
    leyenda: `${clausulas} renglones, uno por cláusula. El sello baja hasta el lacre, deja su estrella y vuelve a subir.`,
  };
}
