// Las 12 paletas de la colorimetría por estaciones, en su versión más extendida.
// Es una convención de estilismo, no una ciencia: los colores concretos son una selección de
// la revista. Una sola fuente de verdad para guía, test, simulador, rueda de armonías y ficha.
import type { Hex } from './color.ts';

export type Estacion = 'primavera' | 'verano' | 'otono' | 'invierno';
export type Eje = 'temperatura' | 'valor' | 'intensidad';
export type Metal = 'oro' | 'plata' | 'oro-rosa' | 'bronce' | 'cobre';
export type Color = { nombre: string; hex: Hex };

export const SUBTIPOS = [
  'primavera-clara',
  'primavera-calida',
  'primavera-brillante',
  'verano-claro',
  'verano-frio',
  'verano-suave',
  'otono-suave',
  'otono-calido',
  'otono-profundo',
  'invierno-profundo',
  'invierno-frio',
  'invierno-brillante',
] as const;
export type SubtipoId = (typeof SUBTIPOS)[number];

export type Paleta = {
  id: SubtipoId;
  estacion: Estacion;
  nombre: string;
  /** Eje que domina el subtipo: clara/profundo → valor; cálida/frío → temperatura; brillante/suave → intensidad. */
  rasgo: Eje;
  colores: Color[];
  neutros: Color[];
  evitar: Color[];
  metales: Metal[];
};

const c = (lista: string): Color[] =>
  lista
    .trim()
    .split('\n')
    .map((linea) => {
      const [nombre, hex] = linea.split('|').map((s) => s.trim());
      return { nombre: nombre ?? '', hex: hex ?? '' };
    });

const NEGRO = '| #111111';
const BLANCO = '| #fbfbfd';

export const PALETAS: readonly Paleta[] = [
  {
    id: 'primavera-clara',
    estacion: 'primavera',
    nombre: 'Primavera clara',
    rasgo: 'valor',
    colores: c(`
      Melocotón | #f7b89c
      Coral claro | #f59a85
      Rosa salmón | #f2a49a
      Albaricoque | #f4b27a
      Amarillo mantequilla | #f5df8e
      Crema de limón | #f3e9a6
      Verde manzana claro | #b8dc8f
      Verde menta | #a3d9b1
      Aguamarina | #8fd3c4
      Turquesa claro | #7fcbd0
      Azul cielo cálido | #95c4e0
      Lila cálido | #c7a9d6`),
    neutros: c(`
      Marfil | #f7f0dd
      Beige arena | #e6d3b3
      Camel claro | #d9b48a
      Gris cálido claro | #cbc3b5`),
    evitar: c(`
      Negro ${NEGRO}
      Burdeos | #5c1a2b
      Gris marengo | #3a3d44`),
    metales: ['oro', 'oro-rosa'],
  },
  {
    id: 'primavera-calida',
    estacion: 'primavera',
    nombre: 'Primavera cálida',
    rasgo: 'temperatura',
    colores: c(`
      Coral | #f2735a
      Rojo tomate | #e2483a
      Naranja mandarina | #f28a2e
      Melocotón | #f6a97a
      Amarillo dorado | #f2c12e
      Mostaza clara | #e0b33e
      Camel dorado | #cf9a55
      Verde lima | #a6c94a
      Verde hierba | #6fb24a
      Aguamarina | #5cc8b4
      Turquesa cálido | #2fb5a5
      Azul pato | #1f8f9a`),
    neutros: c(`
      Crema | #f4e9cf
      Beige cálido | #dcc39c
      Camel | #c79a63
      Marrón dorado | #8a5a2b`),
    evitar: c(`
      Negro ${NEGRO}
      Gris ceniza | #9aa0a6
      Fucsia frío | #c2185b`),
    metales: ['oro', 'bronce', 'cobre'],
  },
  {
    id: 'primavera-brillante',
    estacion: 'primavera',
    nombre: 'Primavera brillante',
    rasgo: 'intensidad',
    colores: c(`
      Rojo amapola | #e8352e
      Coral vivo | #f45b4a
      Naranja vivo | #f57a1f
      Amarillo sol | #f5d623
      Verde hierba vivo | #34b34a
      Verde lima vivo | #9ccc1f
      Esmeralda cálida | #12a37a
      Turquesa | #00b3b0
      Aguamarina viva | #2fcfb8
      Fucsia cálido | #e0368a
      Rosa sandía | #f2617a
      Azul real cálido | #2b6fd6`),
    neutros: c(`
      Blanco cálido | #faf6ec
      Camel | #c99a5f
      Gris pardo | #8f877c
      Azul marino cálido | #273a6e`),
    evitar: c(`
      Gris polvo | #b5adb0
      Marrón apagado | #6b5a4d
      Malva empolvado | #b39aa4`),
    metales: ['oro', 'oro-rosa'],
  },
  {
    id: 'verano-claro',
    estacion: 'verano',
    nombre: 'Verano claro',
    rasgo: 'valor',
    colores: c(`
      Rosa empolvado | #f0b5c4
      Rosa chicle claro | #f29ab8
      Frambuesa clara | #e07aa0
      Malva claro | #d4a5bf
      Lavanda | #c3b2e0
      Lila | #b59bd3
      Pervinca | #9fa7e0
      Azul cielo | #a9cbeb
      Azul polvo | #8fb2d9
      Aguamarina fría | #9fdbd6
      Verde menta frío | #b4e0cc
      Gris lavanda | #c9c6dc`),
    neutros: c(`
      Blanco suave | #f6f4f1
      Gris perla | #d3d3d8
      Topo claro | #bfb2aa
      Gris azulado | #9aa5b4`),
    evitar: c(`
      Naranja | #f2782a
      Mostaza | #c99a1e
      Negro ${NEGRO}`),
    metales: ['plata', 'oro-rosa'],
  },
  {
    id: 'verano-frio',
    estacion: 'verano',
    nombre: 'Verano frío',
    rasgo: 'temperatura',
    colores: c(`
      Rojo sandía frío | #e0475e
      Frambuesa | #c2386a
      Fucsia frío | #d44f8f
      Rosa frío | #e58fb3
      Ciruela suave | #8b4f7a
      Lavanda | #a896d4
      Azul francés | #4a72b8
      Azul cielo | #7aa8dc
      Azul pizarra | #5c7a9e
      Turquesa frío | #3fa3b0
      Verde azulado | #3f8f8a
      Jade frío | #5fae9a`),
    neutros: c(`
      Blanco suave | #f6f4f1
      Gris piedra | #8c8c92
      Gris azulado | #9aa5b4
      Azul marino | #2c3a5e`),
    evitar: c(`
      Naranja calabaza | #e07a1f
      Camel | #c69a5c
      Amarillo mostaza | #d4a51c`),
    metales: ['plata'],
  },
  {
    id: 'verano-suave',
    estacion: 'verano',
    nombre: 'Verano suave',
    rasgo: 'intensidad',
    colores: c(`
      Rosa palo | #d8a7b1
      Rosa terroso frío | #c98d98
      Frambuesa apagada | #b9607e
      Malva | #b48aa3
      Ciruela empolvada | #8a6680
      Lavanda gris | #a99fbf
      Azul niebla | #9fb4c9
      Azul grisáceo | #7f97b2
      Azul vaquero suave | #6c86a6
      Turquesa empolvado | #74a9a8
      Verde eucalipto | #7fa39a
      Salvia fría | #8fa69a`),
    neutros: c(`
      Hueso | #ece6de
      Gris topo | #9b918c
      Marrón rosado | #8a7470
      Gris pizarra | #6d7380`),
    evitar: c(`
      Negro ${NEGRO}
      Naranja vivo | #f57a1f
      Amarillo limón | #f5d623`),
    metales: ['plata', 'oro-rosa'],
  },
  {
    id: 'otono-suave',
    estacion: 'otono',
    nombre: 'Otoño suave',
    rasgo: 'intensidad',
    colores: c(`
      Melocotón tostado | #d9a07f
      Rosa terroso | #c48b7c
      Terracota suave | #c27b5c
      Teja apagada | #b5674b
      Mostaza suave | #c9a45a
      Camel | #b88f5f
      Caqui | #a89c74
      Salvia | #9aa587
      Oliva suave | #8b8b5a
      Verde musgo | #6f7a4f
      Petróleo suave | #4f7d80
      Berenjena tostada | #7a5560`),
    neutros: c(`
      Crudo | #efe5d2
      Topo cálido | #a89582
      Gris cálido | #9a9184
      Chocolate con leche | #7a5a43`),
    evitar: c(`
      Negro ${NEGRO}
      Blanco óptico ${BLANCO}
      Fucsia | #e0368a`),
    metales: ['oro', 'bronce'],
  },
  {
    id: 'otono-calido',
    estacion: 'otono',
    nombre: 'Otoño cálido',
    rasgo: 'temperatura',
    colores: c(`
      Mostaza | #c9921e
      Ámbar | #d99a2b
      Calabaza | #d9731f
      Óxido | #b5532a
      Terracota | #b85a35
      Teja | #a84b2a
      Rojo ladrillo | #a83a2a
      Camel | #b8874a
      Caqui | #9a8a52
      Verde oliva | #6b6b2a
      Verde musgo | #5c6b2e
      Azul petróleo | #1f5e66`),
    neutros: c(`
      Crema | #f1e4c8
      Beige caqui | #c2b08a
      Camel tostado | #a87a45
      Chocolate | #5a3a24`),
    evitar: c(`
      Negro ${NEGRO}
      Rosa chicle | #f29ab8
      Azul hielo | #cfe3f2`),
    metales: ['oro', 'bronce', 'cobre'],
  },
  {
    id: 'otono-profundo',
    estacion: 'otono',
    nombre: 'Otoño profundo',
    rasgo: 'valor',
    colores: c(`
      Burdeos cálido | #7a2430
      Rojo tomate oscuro | #9a2e22
      Caoba | #6e2f1f
      Teja oscura | #8a3a1f
      Calabaza tostada | #b3541a
      Mostaza oscura | #a67a14
      Caqui oscuro | #6e6236
      Oliva oscuro | #4f4f1e
      Verde bosque | #2f4a2a
      Petróleo oscuro | #1a4a52
      Berenjena cálida | #5a2e3a
      Chocolate | #4e2e1e`),
    neutros: c(`
      Crudo tostado | #e3d3b5
      Topo oscuro | #6b5a4a
      Caqui verdoso | #4e4a33
      Café | #3e2a1e`),
    evitar: c(`
      Rosa pastel | #f4c2cf
      Azul cielo | #9cc9ef
      Gris perla | #d3d3d8`),
    metales: ['oro', 'bronce', 'cobre'],
  },
  {
    id: 'invierno-profundo',
    estacion: 'invierno',
    nombre: 'Invierno profundo',
    rasgo: 'valor',
    colores: c(`
      Rojo cereza | #b0123a
      Rubí | #8f0f35
      Burdeos frío | #6e1530
      Fucsia oscuro | #a3135e
      Ciruela | #4e1a4a
      Morado | #4b1f7a
      Azul real | #1f3fa8
      Azul marino profundo | #14204f
      Petróleo frío | #0e4c63
      Esmeralda oscuro | #0b5a45
      Verde pino | #0f4a3a
      Carbón azulado | #2b2f3a`),
    neutros: c(`
      Negro ${NEGRO}
      Blanco óptico ${BLANCO}
      Gris carbón | #3a3c42
      Azul noche | #1a2238`),
    evitar: c(`
      Naranja | #f28a2e
      Mostaza | #c9921e
      Melocotón | #f6a97a`),
    metales: ['plata'],
  },
  {
    id: 'invierno-frio',
    estacion: 'invierno',
    nombre: 'Invierno frío',
    rasgo: 'temperatura',
    colores: c(`
      Rojo frío | #c8102e
      Fucsia | #d0167a
      Magenta | #b5179e
      Rosa hielo | #f5d3e3
      Morado frío | #5b2a86
      Lila hielo | #ddd3f0
      Azul cobalto | #1f4fbf
      Azul real | #2346b0
      Azul hielo | #cfe3f5
      Turquesa frío | #0a8fa3
      Esmeralda | #0a8a5f
      Verde pino | #0e5c48`),
    neutros: c(`
      Negro ${NEGRO}
      Blanco óptico ${BLANCO}
      Gris carbón | #3a3c42
      Azul marino | #1b2552`),
    evitar: c(`
      Camel | #c69a5c
      Naranja calabaza | #e07a1f
      Verde oliva | #6b6b2a`),
    metales: ['plata'],
  },
  {
    id: 'invierno-brillante',
    estacion: 'invierno',
    nombre: 'Invierno brillante',
    rasgo: 'intensidad',
    colores: c(`
      Rojo puro | #e0102f
      Fucsia eléctrico | #e1157f
      Rosa chicle frío | #f04f9c
      Magenta | #c0148f
      Morado intenso | #6a1fb0
      Azul eléctrico | #1f5ff0
      Azul cobalto | #1d3fd1
      Azul hielo | #cbe6ff
      Turquesa vivo | #00a8c6
      Esmeralda viva | #00a36c
      Menta hielo | #b6f0dc
      Limón hielo | #f4f06a`),
    neutros: c(`
      Negro ${NEGRO}
      Blanco óptico ${BLANCO}
      Gris carbón | #3a3c42
      Azul marino | #1b2552`),
    evitar: c(`
      Beige apagado | #cdbfa7
      Mostaza | #c9921e
      Topo | #8a7d70`),
    metales: ['plata'],
  },
];

export const paleta = (id: SubtipoId): Paleta => {
  const p = PALETAS.find((x) => x.id === id);
  if (!p) throw new Error(`Paleta desconocida: ${id}`);
  return p;
};

export const esSubtipo = (x: unknown): x is SubtipoId =>
  typeof x === 'string' && (SUBTIPOS as readonly string[]).includes(x);

/** Un color concreto de una paleta, por su nombre (falla en build si el nombre cambia). */
export const colorDe = (id: SubtipoId, nombre: string): Color => {
  const color = [...paleta(id).colores, ...paleta(id).neutros].find((x) => x.nombre === nombre);
  if (!color) throw new Error(`No hay «${nombre}» en ${id}`);
  return color;
};

/** Brillo de cada metal para dibujarlo: del tono en sombra al tono con luz. */
export const DEGRADADO_METAL: Record<Metal, [Hex, Hex]> = {
  oro: ['#b88a2c', '#f2d98c'],
  plata: ['#8e939b', '#f0f2f4'],
  'oro-rosa': ['#b9786a', '#f3cbbd'],
  bronce: ['#8a5a2b', '#d9a86a'],
  cobre: ['#9c4f2e', '#e8a07a'],
};
