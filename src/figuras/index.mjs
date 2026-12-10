// Catálogo de láminas: cada apartado de la revista tiene su figura y su número fijo
// (en romanos; la abreviatura «Lám.», «Pl.»… la pone cada idioma, ver textos.mjs).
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
import { tocador } from './tocador.mjs';

/** @type {Record<string, { numero: string, dibujar: (datos: any) => any }>} */
export const FIGURAS = {
  portada: { numero: 'I', dibujar: prensa },
  guias: { numero: 'II', dibujar: maniqui },
  diario: { numero: 'III', dibujar: maquina },
  'boho-chic': { numero: 'IV', dibujar: telar },
  'tacones-y-calzado': { numero: 'V', dibujar: horma },
  'como-combinar': { numero: 'VI', dibujar: muestrario },
  'tejidos-y-cuidados': { numero: 'VII', dibujar: plancha },
  'armario-consciente': { numero: 'VIII', dibujar: burra },
  diccionario: { numero: 'IX', dibujar: fichero },
  'el-pacto': { numero: 'X', dibujar: lacre },
  'estilo-personal': { numero: 'XI', dibujar: tocador },
};
