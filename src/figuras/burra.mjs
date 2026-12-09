// Lámina de «Armario consciente»: una burra con pocas prendas. Como cuando se busca en un
// perchero, las perchas se apartan para dejar sola, una a una, la prenda que se mira.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 470;
const X_POSTE = 52;
const Z_BARRA = 150;
const R_BARRA = 1.8;
const Z_BALDA = 16;
const PASO = 11; // separación entre perchas
const HUECO = 18; // lo que se apartan las demás
const CAIDA = 9; // de la barra al hombro de la percha

export const PRENDAS = [
  { tipo: 'blusa', nombre: 'blusa de lino' },
  { tipo: 'vestido', nombre: 'vestido midi' },
  { tipo: 'chaqueta', nombre: 'chaqueta de punto' },
  { tipo: 'falda', nombre: 'falda de vuelo' },
  { tipo: 'kimono', nombre: 'kimono de algodón' },
];

const f = (n) => n.toFixed(2);

// Siluetas en el plano de la percha: x horizontal (±), y hacia abajo desde el hombro.
const SILUETAS = {
  blusa: {
    contorno:
      'M-6 0.6Q0 4 6 0.6L15 3.4L18.6 14L13.6 15.6L11.8 11V40Q0 41.6 -11.8 40V11L-13.6 15.6L-18.6 14L-15 3.4Z',
    costuras: 'M-11.8 11L-15 3.4M11.8 11L15 3.4M-6 0.6Q0 7 6 0.6',
  },
  vestido: {
    contorno:
      'M-5.6 0.6Q0 5 5.6 0.6L12.6 2.6L11 20Q10.4 26 12.8 30L21 74Q0 78 -21 74L-12.8 30Q-10.4 26 -11 20L-12.6 2.6Z',
    costuras: 'M-12.8 30Q0 33 12.8 30M-5.6 0.6Q0 8 5.6 0.6M-4.6 31.4L-8 75.4M4.6 31.4L8 75.4',
  },
  chaqueta: {
    contorno:
      'M-4.6 0.6L0 18L4.6 0.6L15.4 3.2L19.4 40L14.8 41L12.6 16V50H-12.6V16L-14.8 41L-19.4 40L-15.4 3.2Z',
    costuras: 'M0 18V50M-12.6 16L-15.4 3.2M12.6 16L15.4 3.2M-12.6 46H-0.01M0.01 46H12.6',
    botones: [22, 29, 36, 43],
  },
  falda: {
    contorno: 'M-12 6H12L20 50Q0 54 -20 50Z',
    costuras: 'M-12 9.4H12M-3 9.4L-6 52M5 9.4L7 51.6',
    pinzas: true,
  },
  kimono: {
    contorno: 'M-5 0.6Q0 3 5 0.6L22 3V28H12.4V58Q0 59.6 -12.4 58V28H-22V3Z',
    costuras: 'M-12.4 3.6V28M12.4 3.6V28M-5 0.6L-0.01 58.8M5 0.6L0.01 58.8',
  },
};

export function burra() {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 44,
    margen: 22,
    puntos: [
      [-X_POSTE - 4, -24, 0],
      [X_POSTE + 4, 24, 0],
      [-X_POSTE - 4, 24, 0],
      [X_POSTE + 4, -24, 0],
      [-X_POSTE - 6, 0, Z_BARRA + 6],
      [X_POSTE + 6, 0, Z_BARRA + 6],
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

  // ——— pies con ruedas ———
  const rueda = (x, y) => {
    const out = [
      E.halo({ x: x - 3, y: y - 4, w: 6, d: 8, r: 3 }, 0, 2),
      // Horquilla y rueda de eje transversal.
      S(k.slabOf({ x: x - 2.2, y: y - 2.6, w: 4.4, d: 5.2, r: 0.8 }, 4.4, 2.6, P, 3, 0.3), {
        tone: 'mid',
      }),
    ];
    const F = G.frameAlong([x - 1.6, y, 3.4], [1, 0, 0]);
    out.push(
      S(
        G.solidOf(
          [
            [0, 2.8],
            [0.4, 3.4],
            [2.8, 3.4],
            [3.2, 2.8],
          ],
          F,
          P,
        ),
        { tone: 'lo' },
      ),
    );
    out.push(L(G.arcOf(F, 1.6, 3.4, P), { tone: 'faint' }));
    return out.join('');
  };
  const pie = (x) => {
    const plan = { x: x - 3, y: -22, w: 6, d: 44, r: 2.4 };
    return [
      ...E.porProfundidad([
        [x, -19],
        [x, 19],
      ]).map(([px, py]) => rueda(px, py)),
      S(k.slabOf(plan, 7, 4, P, 4, 0.6), {
        tone: 'mid',
        inner: L(k.sideSeam(plan, 9, P, 4), { tone: 'faint' }),
      }),
      D([at([x, -18, 11]), at([x, 18, 11])], { size: 0.45 }),
    ].join('');
  };

  // ——— balda de listones entre los pies, con zapatos y una pila doblada ———
  const balda = [];
  for (let i = 0; i < 5; i += 1) {
    const y = -16 + i * 6.6;
    balda.push(
      S(
        k.slabOf({ x: -X_POSTE + 3, y, w: X_POSTE * 2 - 6, d: 5, r: 0.8 }, Z_BALDA, 1.6, P, 3, 0.3),
        { tone: 'hi' },
      ),
    );
  }
  // Travesaños de la balda.
  const travesanos = [
    barra([-X_POSTE + 2, -18, Z_BALDA - 1.6], [X_POSTE - 2, -18, Z_BALDA - 1.6], 1.4),
    barra([-X_POSTE + 2, 18, Z_BALDA - 1.6], [X_POSTE - 2, 18, Z_BALDA - 1.6], 1.4),
  ];
  const zB = Z_BALDA + 1.6;
  // Pila de tres prendas dobladas.
  const pila = [];
  [0, 1, 2].forEach((n) => {
    const plan = { x: -36 + n * 0.6, y: -10 - n * 0.4, w: 26, d: 18, r: 2 };
    pila.push(
      S(k.slabOf(plan, zB + n * 3.6, 3.4, P, 4, 1.2), {
        tone: n === 1 ? 'mid' : 'hi',
        inner: L(k.sideSeam(plan, zB + n * 3.6 + 1.7, P, 4), { tone: 'faint' }),
      }),
    );
  });
  const topPila = { x: -34.8, y: -10.8, w: 26, d: 18, r: 2 };
  pila.push(
    L(
      k.lineOnTop(
        [topPila.x + 8.6, topPila.y],
        [topPila.x + 8.6, topPila.y + topPila.d],
        zB + 10.8,
        P,
      ),
      { tone: 'lo' },
    ),
  );
  // Un par de zapatos planos (bailarinas): suela, pala y boca.
  const zapato = (x, y) => {
    const suela = [];
    for (let i = 0; i <= 20; i += 1) {
      const a = (i / 20) * Math.PI * 2;
      const rx = 12 * (1 + 0.08 * Math.cos(a));
      const ry = 4 * (1 - 0.18 * Math.cos(a));
      suela.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]);
    }
    const boca = suela.map(([px, py]) => [x - 2 + (px - x) * 0.62, y + (py - y) * 0.6]);
    return [
      S(k.extrude(suela, zB, 1.2, P, { bevel: 0.3 }), { tone: 'lo' }),
      S(
        k.extrude(
          suela.map(([px, py]) => [x + (px - x) * 0.96, y + (py - y) * 0.9]),
          zB + 1.2,
          4.2,
          P,
          { bevel: 1.6 },
        ),
        { tone: 'mid' },
      ),
      S(k.extrude(boca, zB + 5.2, 0.2, P), { tone: 'lo', crease: 'none' }),
    ].join('');
  };
  const zapatos = E.porProfundidad([
    [22, -6],
    [22, 4],
  ]).map(([x, y]) => zapato(x, y));

  // ——— postes, remates y barra ———
  const poste = (x) =>
    [
      S(k.cylinder(x, 0, 2.6, 11, 3, P, 24, 0.4), { tone: 'mid' }),
      S(k.cylinder(x, 0, 1.9, 14, Z_BARRA - 14, P, 20), {
        tone: 'mid',
        crease: 'none',
        inner: L(k.sideArc(x, 0, 1.9, Z_BALDA + 28, P, 14), { tone: 'faint' }),
      }),
      // Tornillo de ajuste de altura en el poste.
      E.pomo(x, 0, 2.8, Z_BALDA + 26, 4),
    ].join('');
  const remate = (x, haciaFuera) => {
    const F = G.frameAlong([x, 0, Z_BARRA], [haciaFuera, 0, 0]);
    return S(
      G.solidOf(
        [
          [-3, 2.6],
          [0, 2.6],
          [1, 3.2, 1],
          [3.4, 3.4, 1],
          [5, 2, 1],
          [5.4, 0],
        ],
        F,
        P,
      ),
      { tone: 'mid' },
    );
  };
  const barraSup = barra([-X_POSTE, 0, Z_BARRA], [X_POSTE, 0, Z_BARRA], R_BARRA, { tone: 'hi' });

  // ——— perchas con prendas ———
  const [dx, dy] = E.pantalla([HUECO, 0, 0]);
  const n = PRENDAS.length;
  const css = [];
  const perchas = PRENDAS.map((p, j) => {
    const x = (j - (n - 1) / 2) * PASO;
    const M = k.sideMatrix([x, 0], Z_BARRA - CAIDA, P, 'right');
    const s = SILUETAS[p.tipo];
    const partes = [];
    // Gancho: cuello, vuelta sobre la barra y punta.
    partes.push(
      `<path d="M0 -0.6V-3.6Q0 -5.4 -${R_BARRA + 0.6} -6.4V-${CAIDA}A${R_BARRA + 0.6} ${R_BARRA + 0.6} 0 0 1 ${R_BARRA + 0.6} -${CAIDA}V-${CAIDA - 1.6}" class="iso-line" data-tone="hi" style="stroke-width:1px"/>`,
      `<circle cx="${R_BARRA + 0.6}" cy="-${CAIDA - 1.6}" r=".5" style="fill:var(--anatomy-hi)"/>`,
    );
    // Prenda.
    partes.push(`<path d="${s.contorno}" style="fill:var(--anatomy-shade-${j % 2 ? 1 : 0})"/>`);
    partes.push(`<path d="${s.costuras}" class="iso-line" data-tone="lo"/>`);
    if (s.botones)
      partes.push(
        s.botones
          .map((y) => `<circle cx="1.6" cy="${y}" r=".6" style="fill:var(--anatomy-mid)"/>`)
          .join(''),
      );
    partes.push(`<path d="${s.contorno}" class="iso-line" data-tone="hi"/>`);
    // Percha de madera: hombros curvos (la falda cuelga de dos pinzas).
    partes.push(
      `<path d="M-17 1.6Q0 -2.6 17 1.6L17 3.2Q0 -1 -17 3.2Z" style="fill:var(--anatomy-shade-2)"/><path d="M-17 1.6Q0 -2.6 17 1.6L17 3.2Q0 -1 -17 3.2Z" class="iso-line" data-tone="mid"/>`,
    );
    if (s.pinzas) {
      partes.push(
        [-10, 10]
          .map(
            (px) =>
              `<path d="M${px - 1.4} 2.4H${px + 1.4}V7.4H${px - 1.4}Z" style="fill:var(--anatomy-shade-3)"/><path d="M${px - 1.4} 2.4H${px + 1.4}V7.4H${px - 1.4}Z" class="iso-line" data-tone="mid"/>`,
          )
          .join(''),
      );
    }
    // Etiqueta colgante: se enciende cuando la prenda es la que se mira.
    const etiqueta = 'M-1.8 0H1.8V5.4L0 6.6L-1.8 5.4Z';
    partes.push(
      `<g transform="translate(-9 12)"><path d="M0 -3V0" class="iso-line" data-tone="mid"/><path d="${etiqueta}" style="fill:var(--anatomy-top)"/><path d="${etiqueta}" class="iso-line" data-tone="mid"/><path class="fx-etiqueta-${j}" d="${etiqueta}" style="fill:var(--anatomy-lit-top);stroke:var(--anatomy-lit);stroke-width:.6px"/><circle cy="1.2" r=".5" style="fill:var(--anatomy-mid)"/></g>`,
    );

    // Recorrido: en la fase i, las perchas a la derecha de i se apartan +HUECO y las de la izquierda −HUECO.
    const marcos = [];
    for (let i = 0; i < n; i += 1) {
      const off = i < j ? 1 : i === j ? 0 : -1;
      marcos.push(
        `${f((i / n) * 100)}%,${f(((i + 0.7) / n) * 100)}%{transform:translate(calc(${off} * var(--dx)),calc(${off} * var(--dy)))}`,
      );
    }
    const off0 = j > 0 ? 1 : 0;
    marcos.push(`100%{transform:translate(calc(${off0} * var(--dx)),calc(${off0} * var(--dy)))}`);
    css.push(
      `@keyframes fx-percha-${j}{${marcos.join('')}}.fx-percha-${j}{animation:fx-percha-${j} var(--ciclo) cubic-bezier(.5,0,.25,1) infinite}`,
    );
    const a = f((j / n) * 100);
    const b = f(((j + 0.7) / n) * 100);
    css.push(
      `@keyframes fx-etiqueta-${j}{0%{opacity:0}${j === 0 ? '' : `${f((j / n) * 100 - 0.5)}%{opacity:0}`}${a}%,${b}%{opacity:1}${f(((j + 0.7) / n) * 100 + 4)}%,100%{opacity:${j === 0 ? 0 : 0}}}.lamina .fx-etiqueta-${j}{animation:fx-etiqueta-${j} var(--ciclo) ease-in-out infinite}`,
    );
    return {
      x,
      svg: animado(`<g transform="${M}">${partes.join('')}</g>`, {
        clase: `fx-percha-${j}`,
        vars: { '--dx': `${dx}px`, '--dy': `${dy}px` },
      }),
    };
  });
  // De atrás adelante según la cámara.
  perchas.sort((p, q) => E.prof([p.x, 0, 0]) - E.prof([q.x, 0, 0]));

  // Poste lejano antes de las prendas, cercano después.
  const postes = [-X_POSTE, X_POSTE].toSorted((a, b) => E.prof([a, 0, 0]) - E.prof([b, 0, 0]));
  const lejos = postes[0];
  const cerca = postes[1];

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Burra con ruedas y ${n} prendas colgadas. Las perchas se apartan para dejar sola, una a una, cada prenda; debajo, una balda con unas bailarinas y una pila de ropa doblada.`,
    body: [
      ...[lejos, cerca].map((x) => pie(x)),
      travesanos.join(''),
      balda.join(''),
      pila.join(''),
      zapatos.join(''),
      poste(lejos),
      remate(lejos, Math.sign(lejos)),
      barraSup,
      ...perchas.map((p) => p.svg),
      poste(cerca),
      remate(cerca, Math.sign(cerca)),
    ].join(''),
  });

  return {
    slug: 'armario-consciente',
    acento: 'salvia',
    svg,
    titulo: 'Burra con pocas prendas',
    pista: 'Pasa el cursor para detenerla',
    duracion: 16,
    lecturas: PRENDAS.map((p, i) => ({
      desde: Math.max(0, (i - 0.3) / n),
      hasta: (i + 0.7) / n,
      texto: `${n} prendas · ${p.nombre}`,
    })).concat([{ desde: (n - 0.3) / n, hasta: 1, texto: `${n} prendas · ${PRENDAS[0].nombre}` }]),
    css: css.join(''),
    leyenda: `Cinco prendas en la barra: las perchas se apartan para mirar cada una por separado.`,
  };
}
