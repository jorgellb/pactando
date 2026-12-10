// Lámina de revisión de las 12 paletas y la escala de piel (no forma parte de la web).
// Uso: node scripts/lamina-paletas.mjs <salida.html>  → escribe el HTML; la captura se hace aparte.
import { writeFileSync } from 'node:fs';
import { luminancia } from '../src/estilo/color.ts';
import { PALETAS } from '../src/estilo/paletas.ts';
import { SUBTONOS, TONOS_PIEL, tonoConSubtono } from '../src/estilo/tonos-piel.ts';

const salida = process.argv[2];
if (!salida) throw new Error('Falta la ruta de salida');

const texto = (hex) => (luminancia(hex) > 0.62 ? '#232b5e' : '#fbf4ef');
const muestra = (c, ancho = 92) =>
  `<div class="m" style="background:${c.hex};color:${texto(c.hex)};width:${ancho}px"><span>${c.nombre}</span><small>${c.hex}</small></div>`;

const ESTACIONES = {
  primavera: 'Primavera',
  verano: 'Verano',
  otono: 'Otoño',
  invierno: 'Invierno',
};
const METALES = {
  oro: 'oro',
  plata: 'plata',
  'oro-rosa': 'oro rosa',
  bronce: 'bronce',
  cobre: 'cobre',
};
const SUB = { calido: 'cálido', frio: 'frío', neutro: 'neutro', oliva: 'oliva' };

const filas = PALETAS.map(
  (p) => `<section>
  <header><p>${ESTACIONES[p.estacion]}</p><h2>${p.nombre}</h2><p class="meta">Metales: ${p.metales.map((m) => METALES[m]).join(', ')}</p></header>
  <div class="grupo">${p.colores.map((c) => muestra(c)).join('')}</div>
  <div class="grupo neutros"><p>Neutros</p>${p.neutros.map((c) => muestra(c, 70)).join('')}<p>Mejor lejos de la cara</p>${p.evitar.map((c) => muestra(c, 70)).join('')}</div>
</section>`,
).join('');

const piel = `<section class="piel"><header><h2>Escala de piel</h2><p class="meta">11 tonos × 4 subtonos</p></header>
${SUBTONOS.map(
  (s) =>
    `<div class="grupo"><p>${SUB[s]}</p>${TONOS_PIEL.map((t) => muestra({ nombre: t.nombre, hex: tonoConSubtono(t.base, s) }, 86)).join('')}</div>`,
).join('')}</section>`;

writeFileSync(
  salida,
  `<!doctype html><html lang="es"><meta charset="utf-8"><title>Paletas — revisión</title>
<style>
body{margin:0;padding:40px 48px;background:#fbf4ef;color:#232b5e;font:14px/1.3 system-ui,sans-serif}
h1{font:600 34px Georgia,serif;margin:0 0 6px}
.intro{margin:0 0 28px;max-width:70ch;color:#4a5186}
section{display:grid;grid-template-columns:190px 1fr;gap:6px 18px;padding:14px 0;border-top:1px solid #232b5e22}
section header{grid-row:span 2}
section header p{margin:0;text-transform:uppercase;letter-spacing:.12em;font-size:11px;color:#7a3d5a}
section header h2{font:600 22px Georgia,serif;margin:4px 0}
section header .meta{text-transform:none;letter-spacing:0;font-size:12px;color:#4a5186}
.grupo{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.grupo>p{margin:0 6px 0 10px;font-size:11px;color:#4a5186}
.grupo>p:first-child{margin-left:0}
.m{height:58px;border-radius:6px;padding:6px 7px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between}
.neutros .m{height:44px}
.m span{font-size:11px;font-weight:600;line-height:1.1}
.m small{font-size:9px;opacity:.8}
.piel header{grid-row:span 4}
.piel .grupo{grid-column:2;margin-bottom:4px}
</style>
<h1>Las 12 paletas de colorimetría</h1>
<p class="intro">Propuesta para revisar antes de construir el test, el simulador y la ficha. Cada fila: 12 colores, 4 neutros, metales y tres colores que mejor llevar lejos de la cara. Abajo, la escala de piel del simulador con sus cuatro subtonos.</p>
${filas}${piel}</html>`,
);
console.warn(`Escrito ${salida}`);
