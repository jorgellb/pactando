// Lámina de Boho chic: un telar de bastidor con un tapiz a medio tejer y una fila de flecos
// de nudo rya. La lanzadera cruza la urdimbre de ida y de vuelta; cada cruce es una pasada.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 460;
const HILOS = 18; // hilos de urdimbre
const X_URD = 36; // la urdimbre ocupa de -X_URD a +X_URD
const PASO = (X_URD * 2) / (HILOS - 1);
const Z_TEJ = 26; // arranque del tejido, sobre el travesaño inferior
const ALTO_PASADA = 3;
const PASADAS = 24; // pasadas que caben en el tapiz
const HECHAS = 8; // pasadas ya tejidas
const FILA_RYA = 4; // los flecos se anudan tras la cuarta pasada
const Y_CARA = 3.2; // plano de la urdimbre, justo delante de los travesaños
const POSTE = 6;
const X_POSTE = 39; // cara interior de los postes
const Z_BASE = 8;
const Z_ALTO = 118;
const VIAJE = 42; // la lanzadera va de -VIAJE a +VIAJE

const zPasada = (i) => Z_TEJ + ALTO_PASADA / 2 + i * ALTO_PASADA;

export function telar() {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 64,
    margen: 30,
    puntos: [
      [-58, -22, -4],
      [58, 22, -4],
      [-58, 22, -4],
      [58, -22, -4],
      [-46, 0, Z_ALTO + 8],
      [46, 0, Z_ALTO + 8],
    ],
  });
  const { P, k, at, S, L, D } = E;
  const fx = (n) => n.toFixed(2);
  const enCara = (x, z, y = Y_CARA) => at([x, y, z]);
  const linea = (pts) => `M${pts.map((p) => p.map(fx).join(' ')).join('L')}`;

  // ——— base sobre patas, con su regla y dos tornillos por poste ———
  const base = { x: -58, y: -22, w: 116, d: 44, r: 5 };
  const zocalo = [
    E.base(base, { alto: Z_BASE, pata: 4, ranura: 4, tornillos: 0 }),
    E.regla(-40, 12, 80, 0, { fondo: 5 }),
  ];
  // Las bases de los postes llevan dos tornillos cada una.
  const tornillos = [];
  for (const sx of [-1, 1]) {
    const cx = sx * (X_POSTE + POSTE / 2);
    tornillos.push(at([cx - 1.8, 6, 0]), at([cx + 1.8, 6, 0]));
  }
  zocalo.push(
    L([-1, 1].map((sx) => k.ring(sx * (X_POSTE + POSTE / 2), -6, 1.6, 0, P, 14)).join(''), {
      tone: 'lo',
    }),
  );

  // ——— postes laterales con escuadras y clavijas de tensión ———
  const poste = (sx) => {
    const x = sx > 0 ? X_POSTE : -X_POSTE - POSTE;
    const plan = { x, y: -POSTE / 2, w: POSTE, d: POSTE, r: 0.6 };
    const out = [
      S(k.slabOf(plan, 0, Z_ALTO, P, 2, 0.6), {
        tone: 'mid',
        inner: L(k.sideSeam(plan, 12, P, 2), { tone: 'faint' }),
      }),
      // Remate torneado.
      S(
        G.solidOf(
          [
            [0, 2.6],
            [1.2, 3],
            [3.4, 2.4, 1],
            [4.6, 0.6],
          ],
          G.frameAlong([x + POSTE / 2, 0, Z_ALTO], [0, 0, 1]),
          P,
        ),
        {
          tone: 'mid',
        },
      ),
    ];
    // Clavijas de tensión: dos pomos en la cara delantera de cada poste.
    for (const z of [92, 112]) {
      const F = G.frameAlong([x + POSTE / 2, POSTE / 2, z], [0, 1, 0]);
      out.push(
        S(
          G.solidOf(
            [
              [0, 1.2],
              [1.6, 1.2],
              [2.2, 2.6, 1],
              [4, 2.8, 1],
              [5, 0.6],
            ],
            F,
            P,
          ),
          { tone: 'hi' },
        ),
      );
    }
    // Tornillos de los travesaños en la cara delantera.
    out.push(
      D([at([x + POSTE / 2, POSTE / 2, 21]), at([x + POSTE / 2, POSTE / 2, 103])], { size: 0.55 }),
    );
    return out.join('');
  };

  // ——— travesaños con muescas ———
  const travesano = (z0, alto) => {
    const plan = { x: -X_POSTE, y: -3, w: X_POSTE * 2, d: 6, r: 0.4 };
    const out = [S(k.slabOf(plan, z0, alto, P, 2, 0.5), { tone: 'mid' })];
    // Una muesca por hilo en la arista superior del travesaño.
    const muescas = [];
    for (let j = 0; j < HILOS; j += 1) {
      const x = -X_URD + j * PASO;
      muescas.push(k.lineOnTop([x, 1.2], [x, 3], z0 + alto, P));
    }
    out.push(L(muescas.join(''), { tone: 'lo' }));
    return out.join('');
  };
  const Z_INF = 18;
  const Z_SUP = 100;

  // ——— urdimbre: un hilo por muesca, por delante de los travesaños ———
  const urdimbre = [];
  for (let j = 0; j < HILOS; j += 1) {
    const x = -X_URD + j * PASO;
    // Sube por la cara delantera y dobla sobre el canto hasta su muesca.
    urdimbre.push(
      linea([
        at([x, 0, Z_INF + 6]),
        at([x, 3, Z_INF + 6]),
        enCara(x, Z_INF + 6),
        enCara(x, Z_SUP + 6),
        at([x, 3, Z_SUP + 6]),
        at([x, 0, Z_SUP + 6]),
      ]),
    );
  }

  // ——— tejido: pasadas en tafetán (la trama cubre un hilo sí y otro no) ———
  const M = k.sideMatrix([0, Y_CARA], 0, P, 'left');
  const tonos = [
    'var(--anatomy-top)',
    'var(--anatomy-shade-2)',
    'var(--anatomy-shade-2)',
    'var(--anatomy-top)',
  ];
  const pasada = (i, fill) => {
    const z = zPasada(i);
    const out = [];
    for (let j = i % 2; j < HILOS; j += 2) {
      const x = -X_URD + j * PASO;
      const w = Math.min(PASO * 1.62, j === 0 || j === HILOS - 1 ? PASO * 1.2 : PASO * 1.62);
      const x0 = Math.max(-X_URD - 1, x - w / 2);
      const x1 = Math.min(X_URD + 1, x + w / 2);
      out.push(
        `<rect x="${fx(x0)}" y="${fx(-z - ALTO_PASADA * 0.46)}" width="${fx(x1 - x0)}" height="${fx(ALTO_PASADA * 0.92)}" rx="1.3" style="fill:${fill}" class="iso-line" data-tone="faint"/>`,
      );
    }
    return out.join('');
  };
  const tejidas = [];
  for (let i = 0; i < HECHAS; i += 1)
    tejidas.push(pasada(i, tonos[Math.floor(i / 2) % tonos.length]));
  // Hilo de trama que vuelve en los orillos (una curva por cada par de pasadas).
  const orillos = [];
  for (let i = 0; i < HECHAS - 1; i += 1) {
    const sx = i % 2 ? -1 : 1;
    const x = sx * (X_URD + 0.8);
    orillos.push(
      `M${fx(x)} ${fx(-zPasada(i))}q${fx(sx * 1.6)} ${fx(-ALTO_PASADA / 2)} 0 ${fx(-ALTO_PASADA)}`,
    );
  }
  const tejido = `<g transform="${M}">${tejidas.join('')}<path class="iso-line" data-tone="lo" d="${orillos.join('')}"/></g>`;

  // ——— flecos rya: nudos sobre la cuarta pasada, mechones que caen sobre el tejido ———
  const zNudo = Z_TEJ + FILA_RYA * ALTO_PASADA;
  const mechones = [];
  for (let n = 0; n < 8; n += 1) {
    const xc = -X_URD + PASO * (0.5 + n * 2 + (n >= 4 ? 1 : 0));
    const largo = 13 + (n % 3) * 1.6;
    const hebras = [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5]
      .map((dx, h) => {
        const x1 = xc + dx * 1.9;
        const z1 = zNudo - largo + (h % 2) * 1.4;
        return `M${fx(xc + dx * 0.9)} ${fx(-zNudo + 1.2)}Q${fx(xc + dx * 1.3)} ${fx(-zNudo + largo * 0.5)} ${fx(x1)} ${fx(-z1)}`;
      })
      .join('');
    mechones.push(
      `<path class="iso-line" data-tone="lo" d="${hebras}" data-free style="stroke-width:1.3"/>`,
      `<rect x="${fx(xc - 2.8)}" y="${fx(-zNudo - 1.3)}" width="5.6" height="2.6" rx="1.3" class="iso-line" data-tone="lo" style="fill:var(--anatomy-shade-1)"/>`,
    );
  }
  const rya = `<g transform="${M}">${mechones.join('')}</g>`;

  // ——— vara de calada: atraviesa la urdimbre en la parte alta ———
  const vara = S(
    k.slabOf({ x: -X_URD - 6, y: Y_CARA + 0.1, w: X_URD * 2 + 12, d: 1.2, r: 0.4 }, 84, 4, P, 2),
    {
      tone: 'mid',
    },
  );
  const extremosVara = D([at([-X_URD - 4, Y_CARA + 1.3, 86]), at([X_URD + 4, Y_CARA + 1.3, 86])], {
    size: 0.5,
  });

  // ——— peine batidor apoyado en la base ———
  const peine = (() => {
    const plan = { x: -26, y: 4, w: 40, d: 5, r: 1.2 };
    const out = [S(k.slabOf(plan, 0.01, 2.4, P, 3, 0.4), { tone: 'mid' })];
    const dientes = [];
    for (let x = plan.x + 3; x <= plan.x + plan.w - 3; x += 2.4) {
      dientes.push(k.lineOnTop([x, plan.y + 0.8], [x, plan.y + plan.d - 0.8], 2.41, P));
    }
    out.push(L(dientes.join(''), { tone: 'lo' }));
    // Mango torneado.
    out.push(
      S(
        G.solidOf(
          [
            [0, 1.4],
            [2, 1.6, 1],
            [12, 1.8, 1],
            [16, 1.2, 1],
            [17, 0],
          ],
          G.frameAlong([plan.x + plan.w, plan.y + plan.d / 2, 1.4], [1, 0, 0]),
          P,
        ),
        { tone: 'hi' },
      ),
    );
    return out.join('');
  })();

  // Ovillo junto al peine.
  const ovillo = (() => {
    const c = [36, 8, 5];
    const out = [
      E.halo({ x: c[0] - 5, y: c[1] - 5, w: 10, d: 10, r: 5 }, 0, 1),
      S(G.sphereOf(c, 5, P), { tone: 'mid' }),
    ];
    const F = G.frameAlong(c, [0.4, -0.3, 1]);
    for (let s = -3.6; s <= 3.6; s += 1.8)
      out.push(L(G.arcOf(F, s, Math.sqrt(25 - s * s), P), { tone: 'lo' }));
    return out.join('');
  })();

  // ——— la lanzadera y las dos pasadas nuevas ———
  const zA = zPasada(HECHAS);
  const zB = zPasada(HECHAS + 1);
  const lanzadera = (() => {
    const largo = 28;
    const plan = { x: -VIAJE - largo / 2, y: Y_CARA + 0.6, w: largo, d: 1.4, r: 0.3 };
    const out = [S(k.slabOf(plan, zA - 2.2, 4.4, P, 2, 0.2), { tone: 'hi', lit: true })];
    // Hilo enrollado: vueltas en la cara delantera, entre las dos muescas.
    const vueltas = [];
    for (let x = plan.x + 6; x <= plan.x + largo - 6; x += 1.4) {
      vueltas.push(
        linea([at([x, plan.y + plan.d, zA - 2.2]), at([x + 0.7, plan.y + plan.d, zA + 2.2])]),
      );
    }
    out.push(L(vueltas.join(''), { tone: 'lit' }));
    // Muescas en V en los extremos.
    for (const x of [plan.x, plan.x + largo]) {
      const s = x === plan.x ? 1 : -1;
      out.push(
        L(
          linea([
            at([x, plan.y + plan.d, zA + 2.2]),
            at([x + s * 2.6, plan.y + plan.d, zA]),
            at([x, plan.y + plan.d, zA - 2.2]),
          ]),
          { tone: 'lit' },
        ),
      );
    }
    return out.join('');
  })();

  // Las pasadas nuevas: una línea de trama que crece al paso de la lanzadera.
  const largoTrama = (a, b) => {
    const [x0, y0] = enCara(a, 0);
    const [x1, y1] = enCara(b, 0);
    return Math.hypot(x1 - x0, y1 - y0);
  };
  const LT = largoTrama(-X_URD, X_URD).toFixed(2);
  const trama = (z, ida) => {
    const [a, b] = ida ? [-X_URD, X_URD] : [X_URD, -X_URD];
    return `<path class="iso-line fx-trama-${ida ? 'a' : 'b'}" data-tone="lit" d="${linea([enCara(a, z, Y_CARA + 0.3), enCara(b, z, Y_CARA + 0.3)])}" style="vector-effect:none;stroke-width:2.2;stroke-dasharray:${LT} ${LT}"/>`;
  };

  // Tiempos: ida de 4 % a 44 %, subida, vuelta de 52 % a 92 %, y vuelta al reposo.
  const ida = [4, 44];
  const vuelta = [52, 92];
  const enVentana = ([t0, t1], f) => +(t0 + (t1 - t0) * f).toFixed(2);
  // El centro de la lanzadera entra en la urdimbre en «entra» y sale en «sale».
  const entra = (VIAJE - X_URD) / (VIAJE * 2);
  const sale = 1 - entra;
  const [a0, a1] = [enVentana(ida, entra), enVentana(ida, sale)];
  const [b0, b1] = [enVentana(vuelta, entra), enVentana(vuelta, sale)];

  const [vx, vy] = E.pantalla([VIAJE * 2, 0, 0]);
  const [ux, uy] = E.pantalla([0, 0, zB - zA]);
  const t = (s, u) =>
    `translate(calc(${s} * var(--vx) + ${u} * var(--ux)),calc(${s} * var(--vy) + ${u} * var(--uy)))`;

  const css = [
    `@keyframes fx-lanzadera{0%,${ida[0]}%{transform:${t(0, 0)}}${ida[1]}%{transform:${t(1, 0)}}48%,${vuelta[0]}%{transform:${t(1, 1)}}${vuelta[1]}%{transform:${t(0, 1)}}96%,100%{transform:${t(0, 0)}}}`,
    `.fx-lanzadera{animation:fx-lanzadera var(--ciclo) linear infinite}`,
    `@keyframes fx-trama-a{0%,${a0}%{stroke-dashoffset:${LT}px;opacity:1}${a1}%,94%{stroke-dashoffset:0;opacity:1}99%{stroke-dashoffset:0;opacity:0}100%{stroke-dashoffset:${LT}px;opacity:0}}`,
    `@keyframes fx-trama-b{0%,${b0}%{stroke-dashoffset:${LT}px;opacity:1}${b1}%,94%{stroke-dashoffset:0;opacity:1}99%{stroke-dashoffset:0;opacity:0}100%{stroke-dashoffset:${LT}px;opacity:0}}`,
    `.lamina .fx-trama-a{animation:fx-trama-a var(--ciclo) linear infinite}.lamina .fx-trama-b{animation:fx-trama-b var(--ciclo) linear infinite}`,
  ].join('');

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Telar de bastidor con ${HILOS} hilos de urdimbre y un tapiz de ${HECHAS} pasadas con una fila de flecos de nudo rya. La lanzadera cruza la urdimbre de ida y de vuelta y deja dos pasadas nuevas.`,
    body: [
      zocalo.join(''),
      D(tornillos, { size: 0.5 }),
      poste(-1),
      travesano(Z_INF, 6),
      travesano(Z_SUP, 6),
      L(urdimbre.join(''), { tone: 'mid' }),
      tejido,
      rya,
      vara,
      extremosVara,
      trama(zA, true),
      trama(zB, false),
      poste(1),
      peine,
      ovillo,
      animado(lanzadera, {
        clase: 'fx-lanzadera',
        vars: { '--vx': `${vx}px`, '--vy': `${vy}px`, '--ux': `${ux}px`, '--uy': `${uy}px` },
      }),
    ].join(''),
  });

  return {
    slug: 'boho-chic',
    acento: 'azafran',
    svg,
    titulo: 'Telar de bastidor',
    pista: 'Pasa el cursor para detenerlo',
    duracion: 10,
    lecturas: [
      {
        desde: 0,
        hasta: 0.48,
        texto: `pasada ${HECHAS + 1} de ${PASADAS} · urdimbre de ${HILOS} hilos`,
      },
      {
        desde: 0.48,
        hasta: 0.96,
        texto: `pasada ${HECHAS + 2} de ${PASADAS} · urdimbre de ${HILOS} hilos`,
      },
      {
        desde: 0.96,
        hasta: 1,
        texto: `pasada ${HECHAS + 1} de ${PASADAS} · urdimbre de ${HILOS} hilos`,
      },
    ],
    css,
    leyenda: `La trama pasa por encima de un hilo de urdimbre y por debajo del siguiente (tafetán); en la pasada siguiente se alterna. Los flecos son nudos rya anudados sobre la cuarta pasada.`,
  };
}
