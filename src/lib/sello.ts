// "Sello": portada generativa inspirada en la estampación con bloques de madera.
// La geometría sale de una semilla (la URL del contenido), así que cada página
// tiene un sello propio y estable entre compilaciones, sin depender de fotos.

export const PALETAS = {
  indigo: { tinta: '#232B5E', acento: '#E2A019', fondo: '#F0DCD0' },
  ciruela: { tinta: '#4E2238', acento: '#E2A019', fondo: '#F3E3D8' },
  azafran: { tinta: '#8A4B0F', acento: '#232B5E', fondo: '#F6DFAE' },
  salvia: { tinta: '#3D4A2A', acento: '#4E2238', fondo: '#DCE0CB' },
  arena: { tinta: '#232B5E', acento: '#7F8F62', fondo: '#F7EAE2' },
} as const;

export type PaletaSello = keyof typeof PALETAS;

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const round = (n: number) => Math.round(n * 100) / 100;

type SelloOptions = {
  seed: string;
  paleta?: PaletaSello;
  /** Textura de tinta irregular (filtro SVG). Desactivar para el render de imágenes OG. */
  textura?: boolean;
  /** Pinta el fondo del lienzo. */
  fondo?: boolean;
  title?: string;
};

export const crearSello = ({
  seed,
  paleta = 'indigo',
  textura = true,
  fondo = true,
  title,
}: SelloOptions): string => {
  const rand = mulberry32(hash(seed));
  const { tinta, acento, fondo: colorFondo } = PALETAS[paleta];
  const c = 200;
  const pick = <T>(items: readonly T[]): T => items[Math.floor(rand() * items.length)] as T;

  const petalos = pick([8, 10, 12, 14, 16]);
  const largoPetalo = 58 + rand() * 22;
  const anchoPetalo = 14 + rand() * 10;
  const radioPetalos = 118 + rand() * 14;
  const puntos = pick([24, 28, 32, 36]);
  const radioPuntos = 172;
  const puntasEstrella = pick([6, 8, 10, 12]);
  const radioEstrella = 52 + rand() * 18;
  const festones = pick([18, 22, 26, 30]);
  const giro = round(rand() * 30);

  const partes: string[] = [];

  // Festón exterior: borde ondulado como el canto de un bloque tallado.
  const festonPath = Array.from({ length: festones }, (_, i) => {
    const a0 = (i / festones) * Math.PI * 2;
    const a1 = ((i + 1) / festones) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const r = 192;
    const rc = 204;
    const x1 = round(c + r * Math.cos(a1));
    const y1 = round(c + r * Math.sin(a1));
    const cx = round(c + rc * Math.cos(am));
    const cy = round(c + rc * Math.sin(am));
    const start = i === 0 ? `M${round(c + r * Math.cos(a0))},${round(c + r * Math.sin(a0))} ` : '';
    return `${start}Q${cx},${cy} ${x1},${y1}`;
  }).join(' ');
  partes.push(`<path d="${festonPath} Z" fill="none" stroke="${tinta}" stroke-width="4"/>`);

  // Anillo de puntos.
  for (let i = 0; i < puntos; i += 1) {
    const a = (i / puntos) * Math.PI * 2;
    const r = i % 2 === 0 ? 5.5 : 3;
    partes.push(
      `<circle cx="${round(c + radioPuntos * Math.cos(a))}" cy="${round(c + radioPuntos * Math.sin(a))}" r="${r}" fill="${tinta}"/>`,
    );
  }

  // Pétalos (forma de hoja de boteh simplificada).
  const petalo = `M0,0 C${round(anchoPetalo)},${round(-largoPetalo * 0.35)} ${round(anchoPetalo * 0.6)},${round(-largoPetalo * 0.85)} 0,${round(-largoPetalo)} C${round(-anchoPetalo * 0.6)},${round(-largoPetalo * 0.85)} ${round(-anchoPetalo)},${round(-largoPetalo * 0.35)} 0,0 Z`;
  for (let i = 0; i < petalos; i += 1) {
    const deg = round((360 / petalos) * i + giro);
    const color = i % 2 === 0 ? tinta : acento;
    partes.push(
      `<path d="${petalo}" fill="${color}" transform="translate(${c} ${c}) rotate(${deg}) translate(0 ${round(-radioPetalos + largoPetalo)})"/>`,
    );
  }

  // Círculo intermedio calado.
  partes.push(
    `<circle cx="${c}" cy="${c}" r="${round(radioEstrella + 18)}" fill="none" stroke="${tinta}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>`,
  );

  // Estrella central.
  const estrella = Array.from({ length: puntasEstrella * 2 }, (_, i) => {
    const a = (i / (puntasEstrella * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? radioEstrella : radioEstrella * 0.5;
    return `${round(c + r * Math.cos(a))},${round(c + r * Math.sin(a))}`;
  }).join(' ');
  partes.push(`<polygon points="${estrella}" fill="${tinta}"/>`);
  partes.push(`<circle cx="${c}" cy="${c}" r="${round(radioEstrella * 0.3)}" fill="${acento}"/>`);
  partes.push(
    `<circle cx="${c}" cy="${c}" r="${round(radioEstrella * 0.12)}" fill="${colorFondo}"/>`,
  );

  const id = `t${hash(seed).toString(36)}`;
  const filtro = textura
    ? `<defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${hash(seed) % 997}"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs>`
    : '';
  const grupo = `<g${textura ? ` filter="url(#${id})"` : ''}>${partes.join('')}</g>`;
  const bg = fondo ? `<rect width="400" height="400" fill="${colorFondo}"/>` : '';
  const a11y = title
    ? `role="img" aria-label="${title.replace(/"/g, '&quot;')}"`
    : 'aria-hidden="true"';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" ${a11y}>${filtro}${bg}${grupo}</svg>`;
};
