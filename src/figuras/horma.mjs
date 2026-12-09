// Lámina de «Tacones y calzado»: una horma de zapatero sobre su pie de hierro y, delante,
// un medidor de altura que recorre tres tacones de 3, 5 y 7 cm y baja su palpador sobre cada uno.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 420;
const CM = 4; // unidades del dibujo por centímetro
export const TACONES = [
  { cm: 3, tipo: 'bajo' },
  { cm: 5, tipo: 'medio' },
  { cm: 7, tipo: 'alto' },
];
const SEP = 36; // separación entre tacones
const X_TAC = [-62, -62 + SEP, -62 + SEP * 2];
const Y_TAC = 14;
const Y_COL = -14; // columna del medidor, detrás de los tacones
const COL = 5;
const Z_COL = 52;
const LEVANTE = TACONES[2].cm * CM + 6; // el palpador sube por encima del tacón más alto

// Planta de un tacón: talón redondeado detrás, frente (la «cara») recto.
function plantaTacon(cx, cy, w = 18, d = 16) {
  const r = w / 2;
  const pts = [];
  for (let i = 0; i <= 16; i += 1) {
    const a = -Math.PI / 2 - (i / 16) * Math.PI;
    pts.push([cx - d / 2 + r + Math.cos(a) * r, cy - Math.sin(a) * r]);
  }
  pts.push([cx + d / 2, cy - r * 0.86], [cx + d / 2, cy + r * 0.86]);
  return pts;
}

// Planta de la horma (suela): talón en x0, punta en x0 + largo.
function plantaHorma(x0, y0, largo) {
  const perfil = [
    [0, 0],
    [0.04, 0.62],
    [0.12, 0.84],
    [0.3, 0.8],
    [0.5, 0.86],
    [0.68, 1],
    [0.82, 0.92],
    [0.93, 0.6],
    [1, 0],
  ];
  const ancho = 17;
  const interp = (t) => {
    for (let i = 1; i < perfil.length; i += 1) {
      if (t <= perfil[i][0]) {
        const [t0, w0] = perfil[i - 1];
        const [t1, w1] = perfil[i];
        const u = (t - t0) / (t1 - t0);
        const s = u * u * (3 - 2 * u);
        return w0 + (w1 - w0) * s;
      }
    }
    return 0;
  };
  const exterior = [];
  const interior = [];
  for (let i = 0; i <= 40; i += 1) {
    const t = i / 40;
    const w = interp(t) * ancho;
    // El lado interior es más recto: desplaza el eje hacia fuera en el empeine.
    const eje = Math.sin(t * Math.PI) * 2.4;
    exterior.push([x0 + t * largo, y0 + eje + w * 0.56]);
    interior.push([x0 + t * largo, y0 + eje - w * 0.44]);
  }
  return [...exterior, ...interior.toReversed().slice(1, -1)];
}

export function horma() {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 56,
    puntos: [
      [-92, -34, -12],
      [130, -34, -12],
      [-92, 38, -12],
      [130, 38, -12],
      [X_TAC[0], Y_COL, Z_COL + 6],
      [120, 34, 34],
    ],
  });
  const { P, k, at, S, L, D } = E;
  const ejeZ = (x, y, z) => G.frameAlong([x, y, z], [0, 0, 1]);

  // ——— banco: tablero con regla delantera ———
  const banco = { x: -92, y: -34, w: 222, d: 72, r: 6 };
  const fondo = [
    E.base(banco, { alto: 8, pata: 4, ranura: 5, tornillos: 8 }),
    E.regla(-80, 25, 120, 0, { fondo: 5, paso: CM / 2, cada: 2 }),
  ];

  // ——— carril del medidor, con topes ———
  const carril = { x: X_TAC[0] - 20, y: Y_COL - 4, w: SEP * 2 + 40, d: 8, r: 1 };
  fondo.push(
    S(k.slabOf(carril, 0, 2.4, P, 2, 0.4), {
      tone: 'mid',
      inner: L(k.sideSeam(carril, 1.2, P, 2), { tone: 'faint' }),
    }),
  );
  fondo.push(
    L(k.lineOnTop([carril.x + 3, Y_COL], [carril.x + carril.w - 3, Y_COL], 2.4, P), { tone: 'lo' }),
  );
  for (const x of [carril.x + 1, carril.x + carril.w - 5]) {
    fondo.push(
      S(k.slabOf({ x, y: Y_COL - 4, w: 4, d: 8, r: 0.6 }, 2.4, 3, P, 2, 0.3), { tone: 'mid' }),
    );
  }

  // ——— tres tacones de tapas apiladas, con tapilla de goma ———
  const tacones = TACONES.map((t, i) => {
    const h = t.cm * CM;
    const planta = plantaTacon(X_TAC[i], Y_TAC);
    const out = [
      E.halo({ x: X_TAC[i] - 10, y: Y_TAC - 10, w: 20, d: 20, r: 8 }, 0, h * 0.4),
      S(k.extrude(planta, 0, 1.4, P, { bevel: 0.3 }), { tone: 'lo' }),
    ];
    // Una costura por cada centímetro de tapas.
    const costuras = [];
    for (let c = 1; c < t.cm; c += 1) costuras.push(k.ringSeam(planta, c * CM, P));
    out.push(
      S(k.extrude(planta, 1.4, h - 1.4, P, { bevel: 0.5 }), {
        tone: 'mid',
        inner: L(costuras.join(''), { tone: 'faint' }),
      }),
    );
    // Clavos del asiento.
    out.push(
      D(
        planta
          .filter((_, j) => j % 4 === 2 && j <= 16)
          .map(([x, y]) => at([x + (X_TAC[i] - x) * 0.25, y + (Y_TAC - y) * 0.25, h])),
        { size: 0.45 },
      ),
    );
    return out.join('');
  });

  // ——— la horma, de pie sobre una peana, con una suela de cuero recortada al lado ———
  const X_HORMA = 34;
  const LARGO = 84;
  const huella = plantaHorma(X_HORMA, 0, LARGO);
  const peana = { x: X_HORMA - 8, y: -18, w: LARGO + 14, d: 34, r: 4 };
  const Z0 = 5; // la horma apoya sobre la peana
  const encoge = (pts, f, cx = X_HORMA + LARGO * 0.45) =>
    pts.map(([x, y]) => [cx + (x - cx) * f, y * f]);
  const hormaSvg = [
    E.halo(peana, 0, Z0),
    S(k.slabOf(peana, 0, Z0, P, 4, 0.8), {
      tone: 'mid',
      inner: L(k.sideSeam(peana, Z0 / 2, P, 4), { tone: 'faint' }),
    }),
    D(
      k.corners(peana, 3.4).map(([x, y]) => at([x, y, Z0])),
      { size: 0.45 },
    ),
    // Planta de la horma (algo más ancha) y cuerpo.
    S(k.extrude(huella, Z0, 3, P, { bevel: 0.6, convex: false }), { tone: 'hi' }),
    S(k.extrude(encoge(huella, 0.94), Z0 + 3, 12, P, { bevel: 4, convex: false }), {
      tone: 'hi',
      inner: L(k.ringSeam(encoge(huella, 0.94), Z0 + 9, P), { tone: 'faint' }),
    }),
    // Empeine: un lomo bajo del talón a media planta, y la garganta torneada encima.
    S(
      G.solidOf(
        [
          [0, 12.6],
          [4, 12, 1],
          [9, 10.6, 1],
          [12, 10],
          [12.6, 9.4],
        ],
        ejeZ(X_HORMA + 15, 0.6, Z0 + 15),
        P,
      ),
      { tone: 'hi' },
    ),
  ];
  // Corte de la bisagra y casquillo del pasador en la cara superior.
  const zTop = Z0 + 27.6;
  // Corte de la bisagra: línea de lado a lado de la garganta.
  hormaSvg.push(
    L(k.lineOnTop([X_HORMA + 15 - 6, 0.6 - 6.4], [X_HORMA + 15 + 6, 0.6 + 6.4], zTop, P), {
      tone: 'mid',
    }),
  );
  hormaSvg.push(L(k.ring(X_HORMA + 11, 0.6 + 3.4, 1.6, zTop, P, 18), { tone: 'mid' }));
  hormaSvg.push(D([at([X_HORMA + 11, 0.6 + 3.4, zTop])], { size: 0.5 }));
  // Suela de cuero recortada, apoyada en el banco delante de la peana.
  const suelta = encoge(plantaHorma(X_HORMA + 6, 26, 70), 1, X_HORMA + 40);
  hormaSvg.unshift(
    S(k.extrude(suelta, 0, 1.2, P, { bevel: 0.2, convex: false }), { tone: 'lo', crease: 'none' }),
    `<path class="iso-line" data-tone="mid" data-dotted d="M${suelta
      .map(([x, y]) =>
        at([X_HORMA + 41 + (x - X_HORMA - 41) * 0.92, 26 + (y - 26) * 0.8, 1.2])
          .map((v) => v.toFixed(1))
          .join(' '),
      )
      .join('L')}Z"/>`,
  );

  // Lata de tachuelas en la esquina delantera.
  const lata = (() => {
    const [x, y] = [-80, -26];
    const out = [
      E.halo({ x: x - 8, y: y - 8, w: 16, d: 16, r: 8 }, 0, 4),
      S(k.cylinder(x, y, 7, 0, 5, P, 32, 0.4), {
        tone: 'mid',
        inner: L(k.sideArc(x, y, 7, 2.5, P, 24), { tone: 'faint' }),
      }),
    ];
    const tachuelas = [];
    for (let i = 0; i < 9; i += 1) {
      const a = i * 2.39;
      const r = Math.sqrt(i / 9) * 5;
      tachuelas.push(at([x + Math.cos(a) * r, y + Math.sin(a) * r, 5]));
    }
    out.push(D(tachuelas, { size: 0.6 }));
    return out.join('');
  })();

  // ——— medidor: pie en el carril, columna con escala, carro con palpador ———
  const x0 = X_TAC[0];
  const h0 = TACONES[0].cm * CM;
  const pie = { x: x0 - 8, y: Y_COL - 6, w: 16, d: 12, r: 1.4 };
  const col = { x: x0 - COL / 2, y: Y_COL - COL / 2, w: COL, d: COL, r: 0.3 };
  const caraX = x0 + COL / 2; // cara derecha de la columna: lleva la escala
  const marcas = [];
  for (let m = 0; m <= 9 * 2; m += 1) {
    const z = 4.4 + (m * CM) / 2;
    if (z > Z_COL - 1) break;
    const largo = m % 2 ? 1.4 : 2.8;
    marcas.push({
      d: k.segment([caraX, Y_COL + COL / 2, z], [caraX, Y_COL + COL / 2 - largo, z], P),
      mayor: m % 2 === 0,
    });
  }
  const medidorFijo = [
    S(k.slabOf(pie, 2.4, 4.4 - 2.4, P, 3, 0.5), { tone: 'mid' }),
    D(
      k.corners(pie, 2.4).map(([x, y]) => at([x, y, 4.4])),
      { size: 0.42 },
    ),
    S(k.slabOf(col, 4.4, Z_COL - 4.4, P, 2, 0.3), { tone: 'mid' }),
    L(
      marcas
        .filter((m) => !m.mayor)
        .map((m) => m.d)
        .join(''),
      { tone: 'lo' },
    ),
    L(
      marcas
        .filter((m) => m.mayor)
        .map((m) => m.d)
        .join(''),
      { tone: 'mid' },
    ),
    S(
      k.slabOf(
        { ...col, x: col.x - 1, y: col.y - 1, w: COL + 2, d: COL + 2, r: 0.6 },
        Z_COL,
        1.6,
        P,
        2,
        0.3,
      ),
      { tone: 'mid' },
    ),
  ];
  // El cero de la escala está a la altura del asiento del pie (4,4): se mide desde el banco.
  // Por eso el carro marca la altura del palpador sobre el banco.

  const zBase = 4.4 + h0; // borde inferior del carro en reposo (lectura)
  const carro = { x: x0 - 5, y: Y_COL - 5, w: 10, d: 10, r: 0.8 };
  const brazo = { x: x0 - 2, y: Y_COL + 5, w: 4, d: Y_TAC - Y_COL - 3, r: 0.6 };
  const palpador = { x: x0 - 4, y: Y_TAC - 4, w: 8, d: 8, r: 1 };
  const zPalp = h0; // el palpador apoya sobre el tacón de 3 cm
  const carroSvg = [
    S(k.slabOf(carro, zBase, 9, P, 2, 0.5), { tone: 'hi', lit: true }),
    // Índice de lectura: una raya en la cara derecha del carro, a ras de su borde inferior.
    L(k.segment([x0 + 5, Y_COL + 5, zBase + 0.4], [x0 + 5, Y_COL - 1, zBase + 0.4], P), {
      tone: 'lit',
    }),
    // Bajada del brazo hasta la altura del carro.
    S(
      k.slabOf(
        { x: x0 - 2, y: Y_COL + 4, w: 4, d: 3, r: 0.4 },
        zPalp + 2.4,
        zBase - zPalp - 2.4 + 6,
        P,
        2,
        0.3,
      ),
      { tone: 'hi', lit: true },
    ),
  ];
  // Brazo y palpador van por delante de los tacones: se pintan después, con la misma animación.
  const brazoSvg = [
    S(k.slabOf(brazo, zPalp + 2.4, 3, P, 2, 0.4), { tone: 'hi', lit: true }),
    S(k.slabOf(palpador, zPalp, 2.4, P, 3, 0.5), { tone: 'hi', lit: true }),
  ];
  // Pomo de bloqueo moleteado en la cara derecha del carro.
  const Fp = G.frameAlong([x0 + 5, Y_COL + 1, zBase + 6], [1, 0, 0]);
  carroSvg.push(
    S(
      G.solidOf(
        [
          [0, 1.2],
          [1.4, 1.2],
          [1.8, 3],
          [5, 3],
          [5.6, 1.6],
        ],
        Fp,
        P,
      ),
      { tone: 'mid' },
    ),
  );
  carroSvg.push(L(G.ribsOf(Fp, 1.8, 5, 3, 16, P, { least: 0.2, seams: true }), { tone: 'lo' }));

  // ——— animación ———
  const [sx, sy] = E.pantalla([SEP, 0, 0]);
  const [lx, ly] = E.pantalla([0, 0, LEVANTE - h0]);
  const [cx, cy] = E.pantalla([0, 0, CM]); // un centímetro
  const tr = (a) => `translate(calc(${a} * var(--sx)),calc(${a} * var(--sy)))`;
  // Altura del palpador en cada estación, en cm por encima del tacón de 3 cm.
  const sube = (cm) => `translate(calc(${cm} * var(--cx)),calc(${cm} * var(--cy)))`;
  const arriba = `translate(var(--lx),var(--ly))`;
  const css = [
    `@keyframes fx-medidor{0%,29%{transform:${tr(0)}}34%,62%{transform:${tr(1)}}67%,95%{transform:${tr(2)}}99%,100%{transform:${tr(0)}}}`,
    `.fx-medidor{animation:fx-medidor var(--ciclo) cubic-bezier(.45,0,.25,1) infinite}`,
    `@keyframes fx-carro{0%,25%{transform:${sube(0)}}28%,35%{transform:${arriba}}38%,58%{transform:${sube(2)}}61%,68%{transform:${arriba}}71%,91%{transform:${sube(4)}}94%,98%{transform:${arriba}}100%{transform:${sube(0)}}}`,
    `.fx-carro{animation:fx-carro var(--ciclo) cubic-bezier(.45,0,.25,1) infinite}`,
  ].join('');

  const varsCarro = { '--cx': `${cx}px`, '--cy': `${cy}px`, '--lx': `${lx}px`, '--ly': `${ly}px` };
  const varsMedidor = { '--sx': `${sx}px`, '--sy': `${sy}px` };
  const medidor = animado(
    [medidorFijo.join(''), animado(carroSvg.join(''), { clase: 'fx-carro', vars: varsCarro })].join(
      '',
    ),
    {
      clase: 'fx-medidor',
      vars: varsMedidor,
    },
  );
  const delante = animado(animado(brazoSvg.join(''), { clase: 'fx-carro', vars: varsCarro }), {
    clase: 'fx-medidor',
    vars: varsMedidor,
  });

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label:
      'Horma de zapatero boca abajo sobre su pie de hierro y, delante, un medidor de altura que pasa por tres tacones de 3, 5 y 7 centímetros y baja el palpador sobre cada uno.',
    body: [fondo.join(''), lata, hormaSvg.join(''), medidor, ...tacones, delante].join(''),
  });

  return {
    slug: 'tacones-y-calzado',
    acento: 'ciruela',
    svg,
    titulo: 'Horma y medidor',
    pista: 'Pasa el cursor para detenerlo',
    duracion: 12,
    lecturas: [
      { desde: 0, hasta: 0.38, texto: `tacón ${TACONES[0].cm} cm · ${TACONES[0].tipo}` },
      { desde: 0.38, hasta: 0.71, texto: `tacón ${TACONES[1].cm} cm · ${TACONES[1].tipo}` },
      { desde: 0.71, hasta: 1, texto: `tacón ${TACONES[2].cm} cm · ${TACONES[2].tipo}` },
    ],
    css,
    leyenda:
      'El palpador baja hasta apoyar en el asiento de cada tacón; el borde inferior del carro marca su altura en la escala, a 3, 5 y 7 cm. Cada costura del tacón separa un centímetro de tapas.',
  };
}
