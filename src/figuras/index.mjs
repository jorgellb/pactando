// Catálogo de láminas: cada apartado de la revista tiene su figura y su número fijo.
import { burra } from './burra.mjs';
import { fichero } from './fichero.mjs';
import { horma } from './horma.mjs';
import { lacre } from './lacre.mjs';
import { maniqui } from './maniqui.mjs';
import { maquina } from './maquina.mjs';
import { muestrario } from './muestrario.mjs';
import { plancha } from './plancha.mjs';
import { prensa } from './prensa.mjs';
import { telar } from './telar.mjs';

/** @type {Record<string, { numero: string, dibujar: (datos: any) => any }>} */
export const FIGURAS = {
  portada: { numero: 'Lám. I', dibujar: prensa },
  guias: { numero: 'Lám. II', dibujar: maniqui },
  diario: { numero: 'Lám. III', dibujar: maquina },
  'boho-chic': { numero: 'Lám. IV', dibujar: telar },
  'tacones-y-calzado': { numero: 'Lám. V', dibujar: horma },
  'como-combinar': { numero: 'Lám. VI', dibujar: muestrario },
  'tejidos-y-cuidados': { numero: 'Lám. VII', dibujar: plancha },
  'armario-consciente': { numero: 'Lám. VIII', dibujar: burra },
  diccionario: { numero: 'Lám. IX', dibujar: fichero },
  'el-pacto': { numero: 'Lám. X', dibujar: lacre },
};
