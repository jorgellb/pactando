// Lámina de Guías: un maniquí de costura sobre trípode con columna telescópica.
// La columna sube y baja; la cinta métrica sigue marcando la cintura.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 460;
const Z_BUJE = 16;
const R_PATA = 44;
const Z_TUBO0 = Z_BUJE + 4;
const Z_TUBO1 = 78; // boca del tubo exterior
const R_TUBO = 3.4;
const R_INTERIOR = 2.2;
const Z_TORSO = 92; // base del torso en reposo
const SUBIDA = 12;
const CINTURA_S = 28;
// Perfil del torso (s desde la cadera, r): cadera, cintura, pecho, hombros y cuello.
const TORSO = [
  [0, 15.2],
  [3, 16.6, 1],
  [10, 17, 1],
  [18, 15.2, 1],
  [26, 12.8, 1],
  [31, 12.9, 1],
  [39, 15.4, 1],
  [45, 16.1, 1],
  [51, 14.6, 1],
  [55.5, 10, 1],
  [58.5, 6, 1],
  [60.5, 4.6],
  [64, 4.6],
];

export function maniqui() {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 45,
    margen: 22,
    puntos: [
      [-58, -58, -2],
      [58, 58, -2],
      [0, 0, Z_TORSO + SUBIDA + 72],
      [-20, -20, Z_TORSO + SUBIDA + 60],
      [20, 20, Z_TORSO + 40],
    ],
  });
  const { P, k, at, S, L } = E;
  const ejeZ = (x, y, z) => G.frameAlong([x, y, z], [0, 0, 1]);

  // ——— alfombra de corte, carrete y tijeras ———
  const suelo = [
    E.halo({ x: -56, y: -56, w: 112, d: 112, r: 56 }, -1.2, 1.2),
    S(k.cylinder(0, 0, 56, -1.2, 1.2, P, 96, 0.5), { tone: 'lo', crease: 'faint' }),
    L(k.ring(0, 0, 51, 0, P, 96), { tone: 'faint' }),
    L(k.radialTicks(0, 0, 51, 72, 6, 0, [1.4, 2.8], P).minor, { tone: 'faint' }),
    L(k.radialTicks(0, 0, 51, 72, 6, 0, [1.4, 2.8], P).major, { tone: 'lo' }),
  ];

  const carrete = (() => {
    const [x, y] = [34, 24];
    const F = ejeZ(x, y, 0);
    return [
      E.halo({ x: x - 6, y: y - 6, w: 12, d: 12, r: 6 }, 0, 4),
      S(
        G.solidOf(
          [
            [0, 6],
            [1.4, 6],
            [1.8, 4.4],
            [8.6, 4.4],
            [9, 6],
            [10.4, 6],
          ],
          F,
          P,
        ),
        { tone: 'mid' },
      ),
      L(G.ribsOf(F, 1.8, 8.6, 4.4, 34, P, { least: 0.15, twist: 0.4, seams: true }), {
        tone: 'lo',
      }),
      L(k.ring(x, y, 1.6, 10.4, P, 16), { tone: 'lo' }),
    ].join('');
  })();

  // Acerico: cojín torneado con alfileres de cabeza redonda.
  const acerico = (() => {
    const [x, y] = [-30, 28];
    const F = ejeZ(x, y, 0);
    const out = [
      E.halo({ x: x - 8, y: y - 8, w: 16, d: 16, r: 8 }, 0, 5),
      S(
        G.solidOf(
          [
            [0, 6.4],
            [1.2, 6.4],
            [1.6, 5.6],
          ],
          F,
          P,
        ),
        { tone: 'mid' },
      ),
      S(
        G.solidOf(
          [
            [1.6, 5.6],
            [2.4, 7, 1],
            [4.6, 7.4, 1],
            [7, 5.8, 1],
            [8.4, 3, 1],
            [8.9, 0],
          ],
          F,
          P,
        ),
        { tone: 'mid' },
      ),
      L(G.ribsOf(F, 2.4, 8.4, 7, 8, P, { least: 0.2, r1: 3 }), { tone: 'faint' }),
    ];
    for (const [a, s0] of [
      [-0.6, 6.4],
      [0.3, 7.6],
      [1.1, 6.8],
      [-1.4, 5.4],
    ]) {
      const base = G.pointOf(F, s0, 5.2, G.angleToward(F, [G.viewOf(P)[0], G.viewOf(P)[1], 0]) + a);
      const punta = [base[0], base[1], base[2] + 3.6];
      out.push(L(k.segment(base, punta, P), { tone: 'hi' }));
      out.push(S(G.sphereOf(punta, 0.9, P), { tone: 'hi' }));
    }
    return out.join('');
  })();

  // ——— trípode ———
  const patas = [90, 210, 330].map((g) => {
    const a = (g * Math.PI) / 180;
    const fin = [Math.cos(a) * R_PATA, Math.sin(a) * R_PATA];
    return { fin, a };
  });
  patas.sort((p, q) => E.prof([p.fin[0], p.fin[1], 0]) - E.prof([q.fin[0], q.fin[1], 0]));
  const pata = ({ fin }) => {
    const desde = [fin[0] * 0.1, fin[1] * 0.1, Z_BUJE];
    const hasta = [fin[0], fin[1], 5];
    const F = G.frameAlong(desde, G.sub3(hasta, desde));
    const largo = G.len3(G.sub3(hasta, desde));
    return [
      E.halo({ x: fin[0] - 5, y: fin[1] - 5, w: 10, d: 10, r: 5 }, 0, 2),
      S(
        G.solidOf(
          [
            [0, 2.4],
            [largo, 2],
          ],
          F,
          P,
        ),
        { tone: 'mid' },
      ),
      // Contera de goma.
      S(k.cylinder(fin[0], fin[1], 3.6, 0, 1.6, P, 20), { tone: 'lo' }),
      S(k.cylinder(fin[0], fin[1], 2.6, 1.6, 4, P, 20), { tone: 'mid' }),
    ].join('');
  };
  const traseras = patas.slice(0, 1).map(pata);
  const delanteras = patas.slice(1).map(pata);
  const buje = [
    S(
      G.solidOf(
        [
          [0, 6.4],
          [2, 6.4],
          [3, 5.6],
          [6, 4.4],
        ],
        ejeZ(0, 0, Z_BUJE - 3),
        P,
      ),
      { tone: 'mid' },
    ),
    L(G.arcOf(ejeZ(0, 0, Z_BUJE - 3), 2, 6.4, P), { tone: 'faint' }),
  ].join('');

  // ——— columna exterior, collarín y pomo de bloqueo ———
  const columna = [
    S(k.cylinder(0, 0, R_TUBO, Z_TUBO0, Z_TUBO1 - Z_TUBO0, P, 24), {
      tone: 'mid',
      crease: 'none',
      inner: L(k.sideArc(0, 0, R_TUBO, 40, P, 16) + k.sideArc(0, 0, R_TUBO, 62, P, 16), {
        tone: 'faint',
      }),
    }),
    S(k.cylinder(0, 0, R_TUBO + 1.6, Z_TUBO1 - 4, 4, P, 28, 0.4), { tone: 'mid' }),
    L(k.ring(0, 0, R_INTERIOR + 0.4, Z_TUBO1, P, 16), { tone: 'lo' }),
  ];
  // Pomo de bloqueo al frente del collarín.
  const Fp = G.frameAlong([3.4, 3.4, Z_TUBO1 - 2], [Math.SQRT1_2, Math.SQRT1_2, 0]);
  columna.push(
    S(
      G.solidOf(
        [
          [0, 1],
          [3, 1],
          [3.4, 3],
          [6.4, 3],
          [7, 1.6],
        ],
        Fp,
        P,
      ),
      { tone: 'hi' },
    ),
  );
  columna.push(L(G.ribsOf(Fp, 3.4, 6.4, 3, 14, P, { least: 0.2, seams: true }), { tone: 'lo' }));

  // ——— tubo interior (sale de la columna) y torso: lo que sube ———
  const interior = [
    S(k.cylinder(0, 0, R_INTERIOR, Z_TUBO1 - SUBIDA - 2, Z_TORSO - Z_TUBO1 + SUBIDA + 2, P, 18), {
      tone: 'hi',
      crease: 'none',
    }),
  ];
  // Marcas de altura en el tubo interior, cada 2 cm (las que asoman al subir).
  for (let z = Z_TUBO1 - SUBIDA + 2; z < Z_TORSO - 2; z += 2) {
    interior.push(
      L(k.sideArc(0, 0, R_INTERIOR, z, P, 10), { tone: (z - Z_TUBO1) % 10 === 0 ? 'mid' : 'lo' }),
    );
  }

  const Ft = ejeZ(0, 0, Z_TORSO);
  const torso = [
    // Copa de unión entre el tubo y el torso.
    S(
      G.solidOf(
        [
          [-5, 2.6],
          [-2, 3.6],
          [0, 9],
        ],
        Ft,
        P,
      ),
      { tone: 'mid' },
    ),
    S(G.solidOf(TORSO, Ft, P), {
      tone: 'hi',
      inner: L(G.arcOf(Ft, 10, 17, P) + G.arcOf(Ft, 45, 16.1, P), { tone: 'faint' }),
    }),
  ];
  // Costura delantera (línea vertical sobre el frente del torso).
  // Ángulo del torso que mira al espectador (la vista proyectada en el suelo).
  const vista = G.viewOf(P);
  const frente = G.angleToward(Ft, [vista[0], vista[1], 0]);
  const costura = TORSO.filter(([s]) => s > 2 && s < 58).map(([s, r]) =>
    at(G.pointOf(Ft, s, r, frente)),
  );
  torso.push(
    `<path class="iso-line" data-tone="faint" d="M${costura.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}"/>`,
  );
  // Remate del cuello.
  const Fc = ejeZ(0, 0, Z_TORSO + 64);
  torso.push(
    S(
      G.solidOf(
        [
          [0, 4.6],
          [1, 5.8],
          [3.2, 5.8, 1],
          [5.2, 3.2, 1],
          [6, 0.8],
        ],
        Fc,
        P,
      ),
      { tone: 'mid' },
    ),
  );
  // Alfileres en el pecho.
  for (const [s, da] of [
    [47, -0.35],
    [49, -0.15],
    [46, 0.1],
  ]) {
    const r = 16;
    const punto = G.pointOf(Ft, s, r + 0.2, frente + da);
    torso.push(S(G.sphereOf(punto, 0.9, P), { tone: 'mid' }));
  }
  // Cinta métrica en la cintura y su extremo colgando por delante.
  const rCint = 12.85 + 0.35;
  torso.push(
    `<path class="iso-line" data-tone="lit" d="${G.arcOf(Ft, CINTURA_S, rCint, P)}" style="stroke-width:2.6"/>`,
    `<path class="iso-line" data-tone="hi" d="${G.arcOf(Ft, CINTURA_S + 1.3, rCint, P)}" style="stroke-width:.5"/>`,
  );
  const colgante = [0, 4, 9, 14, 19].map((dz, i) => {
    const p = G.pointOf(Ft, CINTURA_S - dz, rCint + 0.4 + i * 0.9, frente + 0.25);
    return at(p);
  });
  torso.push(
    `<path class="iso-line" data-tone="lit" d="M${colgante.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}" style="stroke-width:2.6"/>`,
  );
  const fin = G.pointOf(Ft, CINTURA_S - 19, rCint + 4, frente + 0.25);
  torso.push(
    S(
      k.slabOf(
        { x: fin[0] - 1.4, y: fin[1] - 1.4, w: 2.8, d: 2.8, r: 0.4 },
        fin[2] - 2.2,
        2.2,
        P,
        2,
      ),
      { tone: 'hi' },
    ),
  );

  // Recorte: el tubo interior solo asoma por encima de la boca de la columna.
  const [, by] = at([0, 0, Z_TUBO1]);
  const clip = `<clipPath id="maniqui-tubo"><path d="M-50 -50H${ANCHO + 50}V${by.toFixed(1)}H-50Z"/><path d="${k.ring(0, 0, R_TUBO + 1.6, Z_TUBO1, P, 32)}"/></clipPath>`;

  const [dx, dy] = E.pantalla([0, 0, SUBIDA]);
  const vars = { '--dx': `${dx}px`, '--dy': `${dy}px` };
  const nuca = Z_TORSO + 70;

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Maniquí de costura sobre un trípode con columna telescópica. La columna sube ${SUBIDA} cm y vuelve a bajar; una cinta métrica rodea la cintura.`,
    body: [
      clip,
      suelo.join(''),
      acerico,
      ...traseras,
      buje,
      ...delanteras,
      carrete,
      columna.join(''),
      `<g clip-path="url(#maniqui-tubo)">${animado(interior.join(''), { clase: 'fx-sube', vars })}</g>`,
      animado(torso.join(''), { clase: 'fx-sube', vars }),
    ].join(''),
  });

  return {
    slug: 'guias',
    svg,
    titulo: 'Maniquí de costura',
    pista: 'Pasa el cursor para detenerlo',
    duracion: 9,
    lecturas: [
      { desde: 0, hasta: 0.2, texto: `altura ${nuca} cm` },
      { desde: 0.2, hasta: 0.36, texto: 'subiendo la columna' },
      { desde: 0.36, hasta: 0.7, texto: `altura ${nuca + SUBIDA} cm` },
      { desde: 0.7, hasta: 0.86, texto: 'bajando la columna' },
      { desde: 0.86, hasta: 1, texto: `altura ${nuca} cm` },
    ],
    css: `@keyframes fx-sube{0%,20%{transform:translate(0,0)}36%,70%{transform:translate(var(--dx),var(--dy))}86%,100%{transform:translate(0,0)}}.fx-sube{animation:fx-sube var(--ciclo) cubic-bezier(.45,0,.25,1) infinite}`,
    leyenda: `La columna telescópica sube el torso ${SUBIDA} cm para ajustar el bajo a la altura de quien cose; la cinta marca la cintura.`,
  };
}
