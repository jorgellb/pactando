// Lámina del Diario: una máquina de escribir portátil. Cada pulsación hace avanzar
// el carro un espacio a la izquierda y la línea crece en el papel; al final, retorno de carro.
import * as G from './kit/lathe.mjs';
import { escena, animado } from './comun.mjs';

const ANCHO = 600;
const ALTO = 430;
const MITAD = 66; // semiancho del cuerpo
const PASO = 3; // un espacio de carro
const PULSACIONES = 14;
const CARRO_Z = 34;
const RODILLO = { y: -27, z: 45, r: 7 };
const PAPEL = { x: -34, w: 68, alto: 54 };
const MARGEN = 28; // el carro en reposo deja el margen izquierdo del papel en el punto de impresión

export function maquina() {
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 54,
    puntos: [
      [-MITAD - 18, -44, -8],
      [MITAD + 18, 46, -8],
      [-MITAD - 18 - PULSACIONES * PASO, -40, RODILLO.z + PAPEL.alto],
      [MITAD + 18 + MARGEN, -40, RODILLO.z + PAPEL.alto],
    ],
  });
  const { P, k, at, S, L, D } = E;
  const ejeX = (x, y, z) => G.frameAlong([x, y, z], [1, 0, 0]);

  // ——— tapete y cuerpo ———
  const tapete = { x: -MITAD - 16, y: -46, w: MITAD * 2 + 32, d: 96, r: 10 };
  const fondo = [
    E.halo(tapete, -2, 2),
    S(k.slabOf(tapete, -2, 2, P, 10, 0.6), { tone: 'lo', crease: 'faint' }),
    L(k.planOutline(k.insetPlan(tapete, 4), 0, P, 10), { tone: 'faint' }),
  ];

  const perfil = [
    [42, 0],
    [42, 9],
    [38, 12],
    [-6, CARRO_Z - 2],
    [-40, CARRO_Z - 2],
    [-42, CARRO_Z - 5],
    [-42, 0],
  ];
  const F = ejeX(-MITAD, 0, 0);
  const cuerpo = [
    E.halo({ x: -MITAD, y: -42, w: MITAD * 2, d: 84, r: 4 }, 0, 10),
    // Patas de goma.
    ...E.porProfundidad(k.corners({ x: -MITAD, y: -42, w: MITAD * 2, d: 84, r: 4 }, 9)).map(
      ([x, y]) => S(k.cylinder(x, y, 3.6, -0.01, 1.2, P, 20), { tone: 'lo' }),
    ),
    S(G.prismOf(F, perfil, 0, MITAD * 2, P), { tone: 'mid' }),
  ];
  // Rejilla lateral (ranuras cerradas) en el costado derecho.
  const lado = MITAD;
  for (let i = 0; i < 5; i += 1) {
    const y0 = -30 + i * 5;
    cuerpo.push(
      L(
        k.segment([lado, y0, 6], [lado, y0, 20], P) +
          k.segment([lado, y0, 20], [lado, y0 + 2.2, 20], P) +
          k.segment([lado, y0 + 2.2, 20], [lado, y0 + 2.2, 6], P) +
          k.segment([lado, y0 + 2.2, 6], [lado, y0, 6], P),
        { tone: 'lo' },
      ),
    );
  }
  // Placa con la marca en el frente.
  cuerpo.push(E.placa(-14, 33, 28, 5, 0.01 + zEn(35.5) - 0.8));

  function zEn(y) {
    // Altura de la tapa inclinada en y (entre la arista delantera y la trasera).
    if (y >= 38) return 12;
    if (y <= -6) return CARRO_Z - 2;
    return 12 + ((38 - y) / 44) * (CARRO_Z - 14);
  }

  // ——— teclado: cuatro filas escalonadas y barra espaciadora ———
  const filas = [
    { y: 2, n: 10, desfase: 0 },
    { y: 11, n: 10, desfase: 2.4 },
    { y: 20, n: 9, desfase: 4.8 },
    { y: 29, n: 8, desfase: 7.2 },
  ];
  const teclas = [];
  filas.forEach((fila, f) => {
    for (let i = 0; i < fila.n; i += 1) {
      const x = -54 + fila.desfase + i * 11.6;
      teclas.push({ x, y: fila.y, f, i });
    }
  });
  const pulsadas = [
    [2, 3],
    [1, 6],
    [3, 2],
    [2, 7],
  ];
  const esPulsada = (t) => pulsadas.findIndex(([f, i]) => t.f === f && t.i === i);

  function tecla(t) {
    const z = zEn(t.y);
    return [
      S(k.cylinder(t.x, t.y, 0.9, z - 1, 4.4, P, 12), { tone: 'mid', crease: 'none' }),
      S(k.cylinder(t.x, t.y, 3.6, z + 3.4, 1.6, P, 24, 0.3), { tone: 'hi', crease: 'lo' }),
      L(k.ring(t.x, t.y, 2.4, z + 5, P, 20), { tone: 'faint' }),
    ].join('');
  }

  // Pulsos de cada tecla, repartidos entre las pulsaciones del ciclo.
  const FIN_ESCRITURA = 0.68;
  const css = [];
  const teclado = [];
  const ordenadas = teclas.toSorted((a, b) => E.prof([a.x, a.y, 0]) - E.prof([b.x, b.y, 0]));
  for (const t of ordenadas) {
    const p = esPulsada(t);
    if (p < 0) {
      teclado.push(tecla(t));
      continue;
    }
    const marcos = ['0%{transform:translate(0,0)}'];
    for (let n = p; n < PULSACIONES; n += pulsadas.length) {
      const a = ((n + 0.5) / PULSACIONES) * FIN_ESCRITURA;
      const pct = (v) => `${(v * 100).toFixed(2)}%`;
      marcos.push(
        `${pct(a - 0.004)}{transform:translate(0,0)}${pct(a + 0.006)}{transform:translate(var(--dx),var(--dy))}${pct(a + 0.02)}{transform:translate(0,0)}`,
      );
    }
    marcos.push('100%{transform:translate(0,0)}');
    css.push(
      `@keyframes fx-tecla-${p}{${marcos.join('')}}.fx-tecla-${p}{animation:fx-tecla-${p} var(--ciclo) linear infinite}`,
    );
    const [dx, dy] = E.pantalla([0, 0, -1.6]);
    teclado.push(
      animado(tecla(t), { clase: `fx-tecla-${p}`, vars: { '--dx': `${dx}px`, '--dy': `${dy}px` } }),
    );
  }
  // Barra espaciadora sobre dos patillas.
  const zBarra = zEn(37);
  teclado.push(
    S(k.cylinder(-20, 36, 0.9, zBarra - 1, 3.6, P, 12), { tone: 'mid', crease: 'none' }),
    S(k.cylinder(20, 36, 0.9, zBarra - 1, 3.6, P, 12), { tone: 'mid', crease: 'none' }),
    S(k.slabOf({ x: -30, y: 34.2, w: 60, d: 3.6, r: 1.6 }, zBarra + 2.6, 1.8, P, 3, 0.3), {
      tone: 'hi',
      crease: 'lo',
    }),
  );

  // ——— cinta: dos carretes en la tapa ———
  const carretes = [-34, 34].map((x) =>
    [
      S(k.cylinder(x, -11, 7.4, CARRO_Z - 2, 1.2, P, 32), { tone: 'mid' }),
      S(k.cylinder(x, -11, 6, CARRO_Z - 0.8, 2.6, P, 32), { tone: 'lo', crease: 'none' }),
      S(k.cylinder(x, -11, 7.4, CARRO_Z + 1.8, 1, P, 32, 0.3), { tone: 'mid' }),
      L(k.ring(x, -11, 2, CARRO_Z + 2.8, P, 16), { tone: 'lo' }),
      D([at([x, -11, CARRO_Z + 2.8])], { size: 0.5 }),
    ].join(''),
  );
  // Guía de tipos: el punto de impresión.
  const guia = [
    S(k.slabOf({ x: -4, y: -15, w: 8, d: 4, r: 1 }, CARRO_Z - 2, 7, P, 3, 0.4), { tone: 'mid' }),
    S(k.slabOf({ x: -1.4, y: -15.6, w: 2.8, d: 1, r: 0.3 }, CARRO_Z + 2, 4, P, 2), {
      tone: 'hi',
      lit: true,
    }),
  ].join('');

  // ——— carro: bastidor, rodillo, pomos, papel y palanca ———
  const xi = -MITAD - 12;
  const xf = MITAD + 12;
  const carro = [];
  carro.push(
    S(k.slabOf({ x: xi + 6, y: -38, w: xf - xi - 12, d: 20, r: 2 }, CARRO_Z - 2, 5, P, 4, 0.5), {
      tone: 'mid',
    }),
  );
  carro.push(E.regla(xi + 14, -21.6, xf - xi - 28, CARRO_Z + 3, { fondo: 3.4, paso: PASO }));
  // Pomos del rodillo, torneados, a cada lado.
  const pomoRodillo = (x, haciaFuera) => {
    const Fp = G.frameAlong([x, RODILLO.y, RODILLO.z], [haciaFuera, 0, 0]);
    return [
      S(
        G.solidOf(
          [
            [0, 3],
            [3, 3],
            [3.6, 6],
            [9, 6.4, 1],
            [11, 5.6, 1],
            [12, 0.8],
          ],
          Fp,
          P,
        ),
        { tone: 'mid' },
      ),
      L(G.ribsOf(Fp, 3.8, 9.6, 6.3, 28, P, { least: 0.2 }), { tone: 'lo' }),
    ].join('');
  };
  // Soportes del rodillo.
  for (const x of [xi + 8, xf - 12]) {
    carro.push(
      S(
        k.slabOf(
          { x, y: RODILLO.y - 4, w: 4, d: 8, r: 1 },
          CARRO_Z + 3,
          RODILLO.z - CARRO_Z - 1,
          P,
          3,
        ),
        { tone: 'mid' },
      ),
    );
  }
  carro.push(pomoRodillo(xi + 8, -1));
  // Rodillo de caucho.
  const Fr = ejeX(xi + 12, RODILLO.y, RODILLO.z);
  carro.push(
    S(
      G.solidOf(
        [
          [0, RODILLO.r],
          [xf - xi - 24, RODILLO.r],
        ],
        Fr,
        P,
      ),
      { tone: 'lo' },
    ),
  );
  // Papel: sale del rodillo hacia arriba, con renglones ya escritos.
  const yP = RODILLO.y + RODILLO.r - 1.2;
  carro.push(
    S(k.slabOf({ x: PAPEL.x, y: yP, w: PAPEL.w, d: 0.5, r: 0.1 }, RODILLO.z, PAPEL.alto, P, 2), {
      tone: 'hi',
      crease: 'none',
    }),
  );
  const caraPapel = yP + 0.5;
  const renglon = (z, x0, x1, estilo) =>
    L(k.segment([x0, caraPapel, z], [x1, caraPapel, z], P), estilo);
  const zLinea = RODILLO.z + 10;
  [PAPEL.alto - 8, PAPEL.alto - 13, PAPEL.alto - 18, PAPEL.alto - 23].forEach((dz, i) => {
    carro.push(
      renglon(RODILLO.z + dz, PAPEL.x + 6, PAPEL.x + 6 + [52, 46, 55, 30][i], {
        tone: 'lo',
        free: true,
      }),
    );
  });
  // La línea que se escribe ahora: crece de pulsación en pulsación.
  const xIni = -MARGEN; // margen izquierdo, en coordenadas del carro
  const xFin = xIni + PULSACIONES * PASO;
  const [l0x, l0y] = at([xIni, caraPapel, zLinea]);
  const [l1x, l1y] = at([xFin, caraPapel, zLinea]);
  const largoLinea = Math.hypot(l1x - l0x, l1y - l0y).toFixed(2);
  carro.push(
    `<path class="iso-line fx-linea" data-tone="lit" data-free d="${k.segment([xIni, caraPapel, zLinea], [xFin, caraPapel, zLinea], P)}" style="--largo:${largoLinea};vector-effect:none;stroke-width:1.1;stroke-dasharray:${largoLinea} ${largoLinea}"/>`,
  );
  // Barra sujetapapeles con dos rodillos.
  const Fb = ejeX(PAPEL.x - 10, RODILLO.y + RODILLO.r + 1.2, RODILLO.z + 3);
  carro.push(
    S(
      G.solidOf(
        [
          [0, 0.8],
          [PAPEL.w + 20, 0.8],
        ],
        Fb,
        P,
      ),
      { tone: 'hi' },
    ),
  );
  for (const x of [PAPEL.x + 12, PAPEL.x + PAPEL.w - 12]) {
    const Fq = ejeX(x - 2.5, RODILLO.y + RODILLO.r + 1.2, RODILLO.z + 3);
    carro.push(
      S(
        G.solidOf(
          [
            [0, 1.8],
            [5, 1.8],
          ],
          Fq,
          P,
        ),
        { tone: 'mid' },
      ),
    );
  }
  carro.push(pomoRodillo(xf - 8, 1));
  // Palanca de retorno de carro a la izquierda.
  const Fl = G.frameAlong([xi + 10, RODILLO.y + 2, RODILLO.z + 4], [-0.35, 0.55, 0.3]);
  carro.push(
    S(
      G.solidOf(
        [
          [0, 1.4],
          [20, 1.2],
          [21, 2.2, 1],
          [24, 2.4, 1],
          [26, 0.6],
        ],
        Fl,
        P,
      ),
      { tone: 'hi' },
    ),
  );

  const recorrido = PULSACIONES * PASO;
  const [cx, cy] = E.pantalla([-PASO, 0, 0]);
  const [rx, ry] = E.pantalla([-recorrido, 0, 0]);
  const marcosCarro = ['0%{transform:translate(0,0)}'];
  for (let n = 1; n <= PULSACIONES; n += 1) {
    const a = ((n - 0.5) / PULSACIONES) * FIN_ESCRITURA;
    const pct = (v) => `${(v * 100).toFixed(2)}%`;
    marcosCarro.push(
      `${pct(a + 0.008)}{transform:translate(calc(${n - 1} * var(--cx)),calc(${n - 1} * var(--cy)))}${pct(a + 0.022)}{transform:translate(calc(${n} * var(--cx)),calc(${n} * var(--cy)))}`,
    );
  }
  marcosCarro.push(
    '80%{transform:translate(var(--rx),var(--ry))}93%,100%{transform:translate(0,0)}',
  );
  const marcosLinea = ['0%{stroke-dashoffset:calc(var(--largo) * 1px)}'];
  for (let n = 1; n <= PULSACIONES; n += 1) {
    const a = ((n - 0.5) / PULSACIONES) * FIN_ESCRITURA;
    const pct = (v) => `${(v * 100).toFixed(2)}%`;
    marcosLinea.push(
      `${pct(a + 0.008)}{stroke-dashoffset:calc(var(--largo) * ${(1 - (n - 1) / PULSACIONES).toFixed(4)}px)}${pct(a + 0.01)}{stroke-dashoffset:calc(var(--largo) * ${(1 - n / PULSACIONES).toFixed(4)}px)}`,
    );
  }
  marcosLinea.push('93%{stroke-dashoffset:0}95%,100%{stroke-dashoffset:calc(var(--largo) * 1px)}');
  css.push(
    `@keyframes fx-carro{${marcosCarro.join('')}}.fx-carro{animation:fx-carro var(--ciclo) ease-in-out infinite}@keyframes fx-linea{${marcosLinea.join('')}}.lamina .fx-linea{animation:fx-linea var(--ciclo) linear infinite}`,
  );

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Máquina de escribir portátil. Cada pulsación hace avanzar el carro un espacio a la izquierda y la línea crece en el papel; tras ${PULSACIONES} pulsaciones, retorno de carro.`,
    body: [
      fondo.join(''),
      cuerpo.join(''),
      ...carretes,
      guia,
      animado(carro.join(''), {
        reposo: E.mover([MARGEN, 0, 0]),
        clase: 'fx-carro',
        vars: { '--cx': `${cx}px`, '--cy': `${cy}px`, '--rx': `${rx}px`, '--ry': `${ry}px` },
      }),
      teclado.join(''),
    ].join(''),
  });

  return {
    slug: 'diario',
    svg,
    titulo: 'Máquina de escribir',
    pista: 'Pasa el cursor para detenerla',
    duracion: 10,
    lecturas: [
      { desde: 0, hasta: FIN_ESCRITURA, texto: 'escribiendo · un espacio por tecla' },
      { desde: FIN_ESCRITURA, hasta: 0.8, texto: `fin de línea · ${PULSACIONES} espacios` },
      { desde: 0.8, hasta: 1, texto: 'retorno de carro' },
    ],
    css: css.join(''),
    leyenda: `Cada tecla avanza el carro un espacio; la línea del papel crece con él. Tras ${PULSACIONES} pulsaciones, el carro vuelve al margen.`,
  };
}
