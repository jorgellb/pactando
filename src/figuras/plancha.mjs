// Lámina de «Tejidos y cuidados»: una plancha sobre su tabla. El dial recorre los tres
// puntos del símbolo de planchado (ISO 3758: 110, 150 y 200 °C) y la plancha pasa sobre la tela.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 420;
const Z_TABLA = 44;
const GROSOR = 3;
const RECORRIDO = 30;
export const AJUSTES = [
  { puntos: 1, grados: 110, tejido: 'seda y sintéticos' },
  { puntos: 2, grados: 150, tejido: 'lana y seda gruesa' },
  { puntos: 3, grados: 200, tejido: 'algodón y lino' },
];

// Tabla: rectángulo con la punta redondeada hacia +x.
function contornoTabla() {
  const pts = [];
  const [x0, x1, m] = [-74, 34, 21];
  pts.push([x0 + 4, -m], [x1, -m]);
  for (let i = 1; i < 24; i += 1) {
    const t = -Math.PI / 2 + (i / 24) * Math.PI;
    pts.push([x1 + Math.cos(t) * 30, Math.sin(t) * m]);
  }
  pts.push([x1, m], [x0 + 4, m], [x0, m - 4], [x0, -m + 4]);
  return pts;
}

// Suela de la plancha: punta hacia +x.
function contornoSuela(esc = 1, dx = 0) {
  const pts = [];
  for (let i = 0; i <= 20; i += 1) {
    const t = -Math.PI / 2 + (i / 20) * Math.PI;
    pts.push([dx + 4 * esc + Math.cos(t) * 18 * esc, Math.sin(t) * 11 * esc]);
  }
  pts.push(
    [dx - 16 * esc, 11 * esc],
    [dx - 18 * esc, 9 * esc],
    [dx - 18 * esc, -9 * esc],
    [dx - 16 * esc, -11 * esc],
  );
  return pts;
}

export function plancha() {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 34,
    puntos: [
      [-104, -22, Z_TABLA],
      [66, -22, Z_TABLA],
      [-104, 22, Z_TABLA],
      [66, 22, Z_TABLA],
      [-50, 14, 0],
      [14, 14, 0],
      [-26 + RECORRIDO, 0, Z_TABLA + 26],
    ],
  });
  const { P, k, at, S, L, D } = E;
  const barra = (a, b, r, estilo = { tone: 'mid' }) =>
    S(
      G.solidOf(
        [
          [0, r],
          [G.len3(G.sub3(b, a)), r],
        ],
        G.frameAlong(a, G.sub3(b, a)),
        P,
      ),
      estilo,
    );

  // ——— patas en tijera, travesaño y conteras ———
  const patas = [];
  const pie = (x, y) => [
    E.halo({ x: x - 4, y: y - 4, w: 8, d: 8, r: 4 }, 0, 2),
    S(k.cylinder(x, y, 2.6, 0, 2.4, P, 16), { tone: 'lo' }),
  ];
  // Dos pares de patas cruzadas, uno a cada lado de la tabla.
  for (const y of [-14, 14]) {
    patas.push(
      {
        y,
        d: [
          [-50, y, 0],
          [14, y, Z_TABLA - 4],
        ],
      },
      {
        y,
        d: [
          [14, y, 0],
          [-50, y, Z_TABLA - 4],
        ],
      },
    );
  }
  patas.sort((a, b) => E.prof([0, a.y, 0]) - E.prof([0, b.y, 0]));
  const piesTras = [...pie(-50, -14), ...pie(14, -14)];
  const piesDel = [...pie(-50, 14), ...pie(14, 14)];
  const estructura = [
    ...piesTras,
    barra([-50, -14, 1.2], [14, -14, Z_TABLA - 4], 1.4),
    barra([14, -14, 1.2], [-50, -14, Z_TABLA - 4], 1.4),
    // Eje de la tijera y travesaño de los pies.
    barra([-18, -14, (Z_TABLA - 2.8) / 2], [-18, 14, (Z_TABLA - 2.8) / 2], 1.1, { tone: 'hi' }),
    barra([-50, -14, 2.4], [-50, 14, 2.4], 1.2),
    barra([14, -14, 2.4], [14, 14, 2.4], 1.2),
    ...piesDel,
    barra([-50, 14, 1.2], [14, 14, Z_TABLA - 4], 1.4),
    barra([14, 14, 1.2], [-50, 14, Z_TABLA - 4], 1.4),
  ];
  // Remaches del eje.
  estructura.push(D([at([-18, 15.4, (Z_TABLA - 2.8) / 2])], { size: 0.6 }));

  // ——— tabla con funda acolchada y reposaplancha ———
  const tabla = contornoTabla();
  const cubierta = [
    S(k.extrude(tabla, Z_TABLA - 4, 1.4, P, { bevel: 0.3 }), { tone: 'lo' }),
    S(k.extrude(tabla, Z_TABLA - 2.6, GROSOR, P, { bevel: 1.2 }), { tone: 'hi' }),
  ];
  // Pespunte diagonal de la funda, en rombos, recortado a la tabla.
  const zTop = Z_TABLA - 2.6 + GROSOR;
  const rombos = [];
  for (let c = -120; c <= 70; c += 12) {
    rombos.push(
      k.lineOnTop([c, -21], [c + 42, 21], zTop, P),
      k.lineOnTop([c + 42, -21], [c, 21], zTop, P),
    );
  }
  const clipTabla = `<clipPath id="plancha-tabla"><path d="M${tabla
    .map(([x, y]) =>
      at([x, y, zTop])
        .map((v) => v.toFixed(1))
        .join(' '),
    )
    .join('L')}Z"/></clipPath>`;
  cubierta.push(`<g clip-path="url(#plancha-tabla)">${L(rombos.join(''), { tone: 'faint' })}</g>`);

  // Reposaplancha de rejilla en la cola.
  const reposo = { x: -104, y: -14, w: 28, d: 28, r: 3 };
  cubierta.unshift(
    S(k.slabOf(reposo, Z_TABLA - 3.4, 1.2, P, 3, 0.3), { tone: 'mid' }),
    L(
      Array.from({ length: 6 }, (_, i) =>
        k.lineOnTop(
          [reposo.x + 4 + i * 5, reposo.y + 3],
          [reposo.x + 4 + i * 5, reposo.y + reposo.d - 3],
          Z_TABLA - 2.2,
          P,
        ),
      ).join(''),
      { tone: 'lo' },
    ),
  );

  // ——— la tela: un paño de lino con su etiqueta de cuidados ———
  const pano = { x: -48, y: -15, w: 78, d: 30, r: 1 };
  const tela = [
    S(k.slabOf(pano, zTop, 0.7, P, 2), { tone: 'mid', crease: 'none' }),
    L(k.planOutline(k.insetPlan(pano, 2.4), zTop + 0.7, P, 2), { tone: 'lo' }),
  ];
  // Trama: hilos cada 3 unidades que terminan en el pespunte del dobladillo.
  const hilos = [];
  for (let x = pano.x + 5; x < pano.x + pano.w - 3; x += 3) {
    hilos.push(k.lineOnTop([x, pano.y + 2.4], [x, pano.y + pano.d - 2.4], zTop + 0.7, P));
  }
  tela.push(L(hilos.join(''), { tone: 'faint' }));
  // Etiqueta cosida al borde delantero con el símbolo de planchado.
  const etiqueta = { x: pano.x + 8, y: pano.y + pano.d - 1, w: 10, d: 8, r: 0.4 };
  tela.push(S(k.slabOf(etiqueta, zTop + 0.7, 0.3, P, 2), { tone: 'hi', crease: 'none' }));
  const Me = k.topMatrix([etiqueta.x + 5, etiqueta.y + 4.4], zTop + 1, P);
  tela.push(
    `<g transform="${Me}"><path class="iso-line" data-tone="hi" d="M-3.2 1.6H3.2L2.4 -0.8C1.6 -1.8 -1.4 -1.8 -2.2 -0.8L-3.2 1.6ZM-2.8 -0.6L-3.6 -1.6"/>${AJUSTES.map((_, i) => `<circle class="fx-etq-${i}" cx="${(i - 1) * 1.3}" cy=".4" r=".42" style="fill:var(--anatomy-hi)"/>`).join('')}</g>`,
  );

  // ——— la plancha ———
  const X0 = -26;
  const zS = zTop + 0.7;
  const suela = contornoSuela(1, X0);
  const cuerpo = contornoSuela(0.82, X0 - 1.6);
  const planchaSvg = [
    `<path class="iso-halo" d="${k.haloOf({ x: X0 - 18, y: -11, w: 40, d: 22, r: 8 }, zS, 0.2, P)}" style="filter:blur(1.4px)"/>`,
    S(k.extrude(suela, zS, 2.2, P, { bevel: 0.6 }), { tone: 'hi' }),
    S(k.extrude(cuerpo, zS + 2.2, 7, P, { bevel: 1.6 }), {
      tone: 'mid',
      inner: L(k.sideSeam({ x: X0 - 16, y: -9, w: 30, d: 18, r: 7 }, zS + 5, P, 7), {
        tone: 'faint',
      }),
    }),
  ];
  // Pulverizador en la punta y depósito de agua con nivel.
  planchaSvg.push(
    S(k.slabOf({ x: X0 + 6, y: -5, w: 9, d: 10, r: 3 }, zS + 9.2, 4.6, P, 4, 0.6), {
      tone: 'lo',
      crease: 'faint',
    }),
  );
  planchaSvg.push(L(k.lineOnTop([X0 + 8, 3.4], [X0 + 13, 3.4], zS + 13.8, P), { tone: 'mid' }));
  const Fb = G.frameAlong([X0 + 16, 0, zS + 11], [1, 0, -0.2]);
  planchaSvg.push(
    S(
      G.solidOf(
        [
          [0, 1.6],
          [2.4, 1.6],
          [3, 1.1],
          [3.4, 0.5],
        ],
        Fb,
        P,
      ),
      { tone: 'hi' },
    ),
  );
  // Asa: dos montantes y la barra.
  planchaSvg.push(
    barra([X0 - 12, 0, zS + 9], [X0 - 10, 0, zS + 19], 2.2),
    barra([X0 + 4, 0, zS + 9], [X0 - 2, 0, zS + 19], 2.2),
    barra([X0 - 14, 0, zS + 19.5], [X0 + 2, 0, zS + 19.5], 2.8, { tone: 'mid' }),
  );
  // Botones del vapor sobre el asa.
  planchaSvg.push(S(k.cylinder(X0 - 1, 0, 1.3, zS + 22, 1.2, P, 14), { tone: 'hi' }));
  planchaSvg.push(S(k.cylinder(X0 - 5, 0, 1.3, zS + 22, 1.2, P, 14), { tone: 'hi' }));
  // Dial de temperatura en la cara superior del cuerpo, delante del asa.
  const dial = [X0 + 9.5, -4.6];
  planchaSvg.push(
    S(k.cylinder(dial[0] - 4, dial[1], 3.4, zS + 9.2, 1.4, P, 28, 0.3), { tone: 'mid' }),
  );
  const zD = zS + 10.6;
  const Md = k.topMatrix([dial[0] - 4, dial[1]], zD, P);
  const marcas = AJUSTES.map((a, i) => {
    const ang = (-50 + i * 50) * (Math.PI / 180);
    const r0 = 2.2;
    return Array.from({ length: a.puntos }, (_, j) => {
      const r = r0 + 0.1;
      const off = (j - (a.puntos - 1) / 2) * 0.32;
      return `<circle cx="${(Math.cos(ang + off) * r).toFixed(2)}" cy="${(Math.sin(ang + off) * r).toFixed(2)}" r=".24" style="fill:var(--anatomy-hi)"/>`;
    }).join('');
  }).join('');
  planchaSvg.push(
    `<g transform="${Md}"><circle r="1.2" class="iso-line" data-tone="lo" style="fill:none"/>${marcas}<g class="fx-dial"><path d="M0 0L1.9 0" class="iso-line" data-tone="lit" style="stroke-width:1.6;stroke-linecap:round"/><circle r=".55" style="fill:var(--anatomy-lit)"/></g></g>`,
  );
  // Vapor: tres soplos que suben desde la punta (opacidad en CSS).
  const [vx, vy] = at([X0 + 20, 0, zS + 4]);
  planchaSvg.push(
    `<g transform="translate(${vx.toFixed(1)} ${vy.toFixed(1)})">${[0, 1, 2].map((i) => `<path class="fx-vapor fx-vapor-${i}" d="M${i * 3} 0c-2 -4 2 -6 0 -10s2 -6 0 -9" style="fill:none;stroke:var(--anatomy-faint);stroke-width:1.2;stroke-linecap:round"/>`).join('')}</g>`,
  );

  const [dx, dy] = E.pantalla([RECORRIDO, 0, 0]);

  // Fotogramas: tres pasadas, una por ajuste. El dial gira a cada ajuste.
  const tercio = 100 / 3;
  const pasada = [0, 1, 2].map((i) => {
    const a = i * tercio;
    return `${(a + 2).toFixed(2)}%{transform:translate(0,0)}${(a + 15).toFixed(2)}%{transform:translate(var(--dx),var(--dy))}${(a + 30).toFixed(2)}%{transform:translate(0,0)}`;
  });
  const dialMarcos = [0, 1, 2]
    .map(
      (i) =>
        `${(i * tercio).toFixed(2)}%,${(i * tercio + 30).toFixed(2)}%{transform:rotate(${-50 + i * 50}deg)}`,
    )
    .join('');
  const etq = [0, 1, 2]
    .map(
      (i) =>
        `@keyframes fx-etq-${i}{0%,${(i * tercio - 0.01).toFixed(2)}%{opacity:${i === 0 ? 1 : 0}}${(i * tercio).toFixed(2)}%,99%{opacity:1}100%{opacity:${i === 0 ? 1 : 0}}}.lamina .fx-etq-${i}{animation:fx-etq-${i} var(--ciclo) step-end infinite}`,
    )
    .join('');

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label:
      'Plancha inalámbrica sobre su tabla, con la base de carga en la cola. El dial pasa por uno, dos y tres puntos (110, 150 y 200 °C, como en la etiqueta de cuidados) y la plancha recorre un paño de lino en cada ajuste.',
    body: [
      clipTabla,
      estructura.join(''),
      cubierta.join(''),
      tela.join(''),
      animado(planchaSvg.join(''), {
        clase: 'fx-plancha',
        vars: { '--dx': `${dx}px`, '--dy': `${dy}px` },
      }),
    ].join(''),
  });

  return {
    slug: 'tejidos-y-cuidados',
    acento: 'salvia',
    svg,
    titulo: 'Plancha y etiqueta',
    pista: 'Pasa el cursor para detenerla',
    duracion: 12,
    lecturas: AJUSTES.map((a, i) => ({
      desde: i / 3,
      hasta: (i + 1) / 3,
      texto: `${'•'.repeat(a.puntos)} ${a.grados} °C · ${a.tejido}`,
    })),
    css: `@keyframes fx-plancha{${pasada.join('')}100%{transform:translate(0,0)}}.fx-plancha{animation:fx-plancha var(--ciclo) cubic-bezier(.45,0,.3,1) infinite}@keyframes fx-dial{${dialMarcos}100%{transform:rotate(-50deg)}}.lamina .fx-dial{animation:fx-dial var(--ciclo) cubic-bezier(.5,0,.2,1) infinite}@keyframes fx-vapor{0%,100%{opacity:0;transform:translate(0,0)}20%{opacity:.9}60%{opacity:0;transform:translate(3px,-8px)}}.lamina .fx-vapor{animation:fx-vapor 2.4s ease-out infinite}.lamina .fx-vapor-1{animation-delay:.8s}.lamina .fx-vapor-2{animation-delay:1.6s}${etq}`,
    leyenda:
      'Los puntos del símbolo de planchado marcan la temperatura máxima: uno, 110 °C; dos, 150 °C; tres, 200 °C (norma ISO 3758).',
  };
}
