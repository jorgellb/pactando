// Lámina de «Cómo combinar»: un muestrario giratorio. Sobre el plato hay seis parejas de
// retales; el plato gira y cada pareja se detiene bajo la aguja del brazo selector.
import * as G from './kit/lathe.mjs';
import { escena } from './comun.mjs';

const ANCHO = 600;
const ALTO = 430;
const R_PIE = 60;
const R_PLATO = 50;
const Z_PIE = 10;
const Z_PLATO = Z_PIE + 1.2; // el plato flota sobre su cojinete
const GROSOR = 4;
const R_RETAL = 32.5;

// Seis parejas: un retal de fondo y otro encima. Las texturas se dibujan con líneas.
export const PAREJAS = [
  { fondo: 'trama', encima: 'sarga', texto: 'lino crudo + denim índigo' },
  { fondo: 'rayas', encima: 'liso', texto: 'algodón a rayas + ante camel' },
  { fondo: 'lunares', encima: 'punto', texto: 'gasa de lunares + punto beige' },
  { fondo: 'batik', encima: 'trama', texto: 'batik + lino blanco' },
  { fondo: 'vichy', encima: 'sarga', texto: 'cuadros vichy + vaquero' },
  { fondo: 'crochet', encima: 'liso', texto: 'crochet + seda cruda' },
];

const f = (n) => n.toFixed(2);

/** Textura de un retal cuadrado de lado `l`, centrado en el origen. Todas las líneas acaban en el borde. */
function textura(tipo, l) {
  const h = l / 2;
  const out = [];
  const linea = (x0, y0, x1, y1) => `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`;
  if (tipo === 'rayas') {
    for (let x = -h + 2; x < h; x += 2.6) out.push(linea(x, -h, x, h));
  } else if (tipo === 'vichy') {
    for (let x = -h + 3; x < h; x += 3) out.push(linea(x, -h, x, h), linea(-h, x, h, x));
  } else if (tipo === 'sarga') {
    // Diagonales de sarga, recortadas al cuadrado.
    for (let c = -l; c <= l; c += 2.2) {
      const x0 = Math.max(-h, c - h);
      const x1 = Math.min(h, c + h);
      if (x1 - x0 > 0.4) out.push(linea(x0, x0 - c, x1, x1 - c));
    }
  } else if (tipo === 'trama') {
    // Tejido de tafetán: trazos cortos alternos.
    for (let y = -h + 1.6; y < h - 0.8; y += 2.2) {
      for (let x = -h + 1.2; x < h - 1.6; x += 3.2) {
        const d = (Math.round((y + h) / 2.2) % 2) * 1.6;
        if (x + d + 1.4 < h - 0.6) out.push(linea(x + d, y, x + d + 1.4, y));
      }
    }
  } else if (tipo === 'punto') {
    // Punto de media: hileras de uves.
    for (let x = -h + 2; x < h - 1.6; x += 2.8) {
      out.push(
        `M${f(x)} ${f(-h)}` +
          Array.from(
            { length: Math.floor(l / 2.4) },
            (_, i) => `L${f(x + (i % 2 ? 0 : 1.2))} ${f(-h + (i + 1) * 2.4)}`,
          ).join(''),
      );
    }
  }
  return out.join('');
}

function puntos(tipo, l) {
  const h = l / 2;
  const out = [];
  if (tipo === 'lunares') {
    for (let y = -h + 2.4; y < h - 1; y += 3.4) {
      for (let x = -h + 2.4 + (Math.round(y) % 2 ? 1.7 : 0); x < h - 1; x += 3.4)
        out.push([x, y, 0.55]);
    }
  } else if (tipo === 'batik') {
    for (const [x, y] of [
      [-h / 2, -h / 2],
      [h / 2, -h / 2],
      [-h / 2, h / 2],
      [h / 2, h / 2],
      [0, 0],
    ])
      out.push([x, y, 2.2, true]);
  } else if (tipo === 'crochet') {
    for (const x of [-h / 2, h / 2])
      for (const y of [-h / 2, h / 2]) out.push([x, y, 3.2, true], [x, y, 1.6, true]);
  }
  return out
    .map(([x, y, r, aro]) =>
      aro
        ? `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" class="iso-line" data-tone="mid"/>`
        : `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" style="fill:var(--anatomy-mid)"/>`,
    )
    .join('');
}

/** Un retal plano con la esquina doblada, centrado en el origen del plano del plato. */
let cuenta = 0;
function retal(tipo, l, tono) {
  const h = l / 2;
  const doblez = 4;
  const borde = `M${-h} ${-h}H${h}V${h - doblez}L${h - doblez} ${h}H${-h}Z`;
  const id = `muestra-${(cuenta += 1)}`;
  return [
    `<clipPath id="${id}"><path d="${borde}"/></clipPath>`,
    `<path d="M${-h + 0.8} ${-h + 0.8}H${h + 0.8}V${h + 0.8 - doblez}L${h + 0.8 - doblez} ${h + 0.8}H${-h + 0.8}Z" style="fill:var(--anatomy-shade-3)"/>`,
    `<path d="${borde}" style="fill:var(--anatomy-${tono})"/>`,
    `<g clip-path="url(#${id})"><path d="${textura(tipo, l)}" class="iso-line" data-tone="lo"/>${puntos(tipo, l)}</g>`,
    // Pliegue de la esquina y su revés.
    `<path d="M${h} ${h - doblez}L${h - doblez} ${h - doblez}L${h - doblez} ${h}Z" style="fill:var(--anatomy-shade-1)"/>`,
    `<path d="M${h} ${h - doblez}L${h - doblez} ${h - doblez}L${h - doblez} ${h}" class="iso-line" data-tone="lo"/>`,
    `<path d="${borde}" class="iso-line" data-tone="hi"/>`,
  ].join('');
}

export function muestrario() {
  cuenta = 0;
  const E = escena({
    ancho: ANCHO,
    alto: ALTO,
    azimut: 45,
    elevacion: 42,
    puntos: [
      [-R_PIE, -R_PIE, 0],
      [R_PIE, R_PIE, 0],
      [-R_PIE, R_PIE, 0],
      [R_PIE, -R_PIE, 0],
      [0, 0, Z_PLATO + 30],
      [0, 0, -6],
    ],
  });
  const { P, k, S, L } = E;
  const ejeZ = (x, y, z) => G.frameAlong([x, y, z], [0, 0, 1]);
  const vista = G.viewOf(P);
  const phi = Math.atan2(vista[1], vista[0]); // dirección que mira al espectador, en el suelo
  const dir = [Math.cos(phi), Math.sin(phi)];
  const lado = [-dir[1], dir[0]];

  // ——— pie torneado con anillo graduado ———
  const patas = E.porProfundidad(
    [0, 1, 2].map((i) => {
      const a = phi + Math.PI / 3 + (i * 2 * Math.PI) / 3;
      return [Math.cos(a) * (R_PIE - 12), Math.sin(a) * (R_PIE - 12)];
    }),
  );
  const pie = [
    E.halo({ x: -R_PIE, y: -R_PIE, w: R_PIE * 2, d: R_PIE * 2, r: R_PIE }, -4, 4),
    ...patas.map(([x, y]) => S(k.cylinder(x, y, 5, -4, 4, P, 24, 0.4), { tone: 'lo' })),
    S(k.cylinder(0, 0, R_PIE, 0, 2, P, 96, 0.4), { tone: 'lo' }),
    S(k.cylinder(0, 0, R_PIE - 3, 2, Z_PIE - 2, P, 96, 0.8), {
      tone: 'mid',
      inner: L(k.sideArc(0, 0, R_PIE - 3, 5.6, P, 96), { tone: 'faint' }),
    }),
  ];
  const ticks = k.radialTicks(0, 0, R_PIE - 4.4, 36, 6, Z_PIE, [1.4, 2.6], P);
  pie.push(L(ticks.minor, { tone: 'lo' }), L(ticks.major, { tone: 'mid' }));
  // Cojinete: el plato gira sobre un anillo de bolas visible bajo el borde.
  pie.push(
    S(k.cylinder(0, 0, R_PLATO - 6, Z_PIE, Z_PLATO - Z_PIE, P, 64), { tone: 'lo', crease: 'none' }),
  );

  // ——— plato (canto estático, cara superior giratoria) ———
  const plato = [
    S(k.cylinder(0, 0, R_PLATO, Z_PLATO, GROSOR, P, 96, 0.8), {
      tone: 'hi',
      inner: L(k.sideArc(0, 0, R_PLATO, Z_PLATO + GROSOR * 0.45, P, 96), { tone: 'faint' }),
    }),
  ];
  const zTop = Z_PLATO + GROSOR;
  const M = k.topMatrix([0, 0], zTop, P);
  const paso = 360 / PAREJAS.length;
  const retales = PAREJAS.map((p, i) => {
    const a = phi - (i * paso * Math.PI) / 180;
    const [x, y] = [Math.cos(a) * R_RETAL, Math.sin(a) * R_RETAL];
    const giro = (a * 180) / Math.PI + 45;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(giro)})"><g transform="translate(-3 -3)">${retal(p.fondo, 18, 'top')}</g><g transform="translate(4.6 4.6) rotate(8)">${retal(p.encima, 12.5, 'shade-0')}</g></g>`;
  });
  // Ranuras radiales entre parejas y círculo interior grabado: giran con el plato.
  const ranuras = PAREJAS.map((_, i) => {
    const a = phi - ((i + 0.5) * paso * Math.PI) / 180;
    return `M${f(Math.cos(a) * 15)} ${f(Math.sin(a) * 15)}L${f(Math.cos(a) * (R_PLATO - 3))} ${f(Math.sin(a) * (R_PLATO - 3))}`;
  }).join('');
  const caraPlato = `<g transform="${M}"><g class="fx-giro"><circle r="${R_PLATO - 3}" class="iso-line" data-tone="faint"/><circle r="15" class="iso-line" data-tone="faint"/><path d="${ranuras}" class="iso-line" data-tone="faint"/>${retales.join('')}</g></g>`;

  // Buje central torneado (redondo: no necesita girar).
  const buje = [
    S(
      G.solidOf(
        [
          [0, 7],
          [1.2, 7],
          [1.8, 5.6, 1],
          [2.6, 3],
          [4.4, 3],
          [5, 3.8, 1],
          [6.6, 3.8, 1],
          [7.6, 2.2, 1],
          [8, 0],
        ],
        ejeZ(0, 0, zTop),
        P,
      ),
      {
        tone: 'mid',
      },
    ),
    L(G.arcOf(ejeZ(0, 0, zTop), 1.2, 7, P), { tone: 'faint' }),
  ];

  // ——— brazo selector: columna en el pie, brazo sobre el plato y aguja ———
  const rCol = R_PIE - 7;
  const col = [dir[0] * rCol + lado[0] * 14, dir[1] * rCol + lado[1] * 14];
  const Z_BRAZO = zTop + 20;
  const punta = [dir[0] * R_RETAL, dir[1] * R_RETAL];
  const brazoVec = [punta[0] - col[0], punta[1] - col[1], 0];
  const largo = Math.hypot(brazoVec[0], brazoVec[1]);
  const selector = [
    S(k.cylinder(col[0], col[1], 5.4, Z_PIE, 2, P, 28, 0.4), { tone: 'mid' }),
    S(k.cylinder(col[0], col[1], 2.6, Z_PIE + 2, Z_BRAZO - Z_PIE - 2, P, 20), {
      tone: 'mid',
      crease: 'none',
    }),
    E.pomo(col[0], col[1], 4.2, Z_BRAZO - 3, 6),
  ];
  const Fb = G.frameAlong([col[0], col[1], Z_BRAZO], brazoVec);
  selector.push(
    S(
      G.solidOf(
        [
          [0, 1.6],
          [largo - 3, 1.3],
          [largo, 1.6, 1],
          [largo + 2, 1.4, 1],
          [largo + 2.6, 0],
        ],
        Fb,
        P,
      ),
      { tone: 'hi' },
    ),
  );
  selector.push(L(G.arcOf(Fb, largo - 3, 1.3, P), { tone: 'lo' }));
  // Aguja: baja del extremo del brazo hasta casi rozar el retal; punta encendida.
  const zAguja = zTop + 3;
  selector.push(
    S(k.cylinder(punta[0], punta[1], 0.7, zAguja + 2.6, Z_BRAZO - zAguja - 2.6, P, 12), {
      tone: 'hi',
      crease: 'none',
    }),
    S(
      G.solidOf(
        [
          [0, 0],
          [2.6, 1.6, 1],
          [3.4, 1.6],
        ],
        ejeZ(punta[0], punta[1], zAguja),
        P,
      ),
      { tone: 'hi', lit: true },
    ),
  );
  // Señal encendida en el canto del pie, bajo la aguja.
  const marca = [dir[0] * (R_PIE - 3), dir[1] * (R_PIE - 3)];
  const Mm = k.topMatrix(marca, Z_PIE, P);
  const giroM = (phi * 180) / Math.PI;
  selector.unshift(
    `<g transform="${Mm}"><g transform="rotate(${f(giroM)})"><path d="M-1.6 0L1.6 -2.2L1.6 2.2Z" style="fill:var(--anatomy-lit-top);stroke:var(--anatomy-lit);stroke-width:.6px"/></g></g>`,
  );

  const n = PAREJAS.length;
  const marcos = [];
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * 100;
    const b = ((i + 0.72) / n) * 100;
    marcos.push(`${f(a)}%,${f(b)}%{transform:rotate(${i * paso}deg)}`);
  }
  marcos.push(`100%{transform:rotate(360deg)}`);

  const svg = k.figureSvg({
    width: ANCHO,
    height: ALTO,
    label: `Muestrario giratorio con ${n} parejas de retales. El plato gira y cada pareja se detiene bajo la aguja del brazo selector.`,
    body: [pie.join(''), plato.join(''), caraPlato, buje.join(''), selector.join('')].join(''),
  });

  return {
    slug: 'como-combinar',
    acento: 'indigo',
    svg,
    titulo: 'Muestrario giratorio',
    pista: 'Pasa el cursor para detenerlo',
    duracion: 18,
    lecturas: PAREJAS.map((p, i) => ({
      desde: (i - 0.28) / n < 0 ? 0 : (i - 0.28) / n,
      hasta: (i + 0.72) / n,
      texto: p.texto,
    })).concat([{ desde: (n - 0.28) / n, hasta: 1, texto: PAREJAS[0].texto }]),
    css: `@keyframes fx-giro{${marcos.join('')}}.lamina .fx-giro{animation:fx-giro var(--ciclo) cubic-bezier(.55,0,.25,1) infinite}`,
    leyenda: `Seis parejas de tejidos sobre un plato giratorio: cada una se detiene bajo la aguja para verla junta antes de pasar a la siguiente.`,
  };
}
