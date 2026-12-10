import assert from 'node:assert/strict';
import test from 'node:test';
import { distancia } from './color.ts';
import {
  comprobarColor,
  muestrear,
  paletasPara,
  UMBRAL_CERCA,
  UMBRAL_DENTRO,
} from './comprobador.ts';
import { PALETAS, paleta, SUBTIPOS } from './paletas.ts';

test('un color exacto de la paleta está dentro y se nombra', () => {
  for (const p of PALETAS) {
    for (const c of [...p.colores, ...p.neutros]) {
      const r = comprobarColor(c.hex, p.id);
      assert.equal(r.veredicto, 'dentro', `${p.id} ${c.nombre}`);
      assert.equal(r.parecidos[0]?.hex, c.hex);
    }
  }
});

test('un color de «mejor lejos» exacto se marca como lejos de la cara', () => {
  for (const p of PALETAS) {
    for (const c of p.evitar) {
      const r = comprobarColor(c.hex, p.id);
      assert.equal(r.veredicto, 'lejos', `${p.id} ${c.nombre}`);
      assert.equal(r.evitarCercano?.hex, c.hex);
    }
  }
});

test('los parecidos son tres colores de la paleta, del más cercano al más lejano', () => {
  const r = comprobarColor('#7a3b2e', 'otono-calido');
  const p = paleta('otono-calido');
  const propios = new Set([...p.colores, ...p.neutros].map((c) => c.hex));
  assert.equal(r.parecidos.length, 3);
  for (const c of r.parecidos) assert.ok(propios.has(c.hex));
  const ds = r.parecidos.map((c) => distancia(c.hex, '#7a3b2e'));
  assert.deepEqual(
    ds,
    ds.toSorted((a, b) => a - b),
  );
});

test('el veredicto sigue los umbrales de distancia', () => {
  const p = paleta('verano-suave');
  const base = p.colores[0]?.hex ?? '';
  // Un verde fluorescente no se parece a nada de un verano suave, empolvado, ni a sus «mejor lejos».
  const r = comprobarColor('#39ff14', 'verano-suave');
  assert.ok(r.distancia > UMBRAL_CERCA, String(r.distancia));
  assert.equal(r.veredicto, 'fuera');
  assert.equal(comprobarColor(base, 'verano-suave').veredicto, 'dentro');
  assert.ok(UMBRAL_DENTRO < UMBRAL_CERCA);
});

test('un hex no válido no da veredicto', () => {
  assert.equal(comprobarColor('rojo', 'otono-calido').veredicto, 'invalido');
  assert.equal(comprobarColor('#12', 'otono-calido').veredicto, 'invalido');
});

test('paletasPara ordena las doce paletas por cercanía y pone primero la del color exacto', () => {
  const mostaza = paleta('otono-calido').colores[0]?.hex ?? '';
  const orden = paletasPara(mostaza);
  assert.equal(orden.length, SUBTIPOS.length);
  assert.equal(orden[0]?.distancia, 0);
  assert.ok(orden.some((o) => o.id === 'otono-calido' && o.distancia === 0));
  const ds = orden.map((o) => o.distancia);
  assert.deepEqual(
    ds,
    ds.toSorted((a, b) => a - b),
  );
});

test('muestrear da la mediana de una zona e ignora píxeles transparentes y sueltos', () => {
  const ancho = 5;
  const alto = 5;
  const datos = new Uint8ClampedArray(ancho * alto * 4);
  for (let i = 0; i < ancho * alto; i++) datos.set([200, 100, 50, 255], i * 4);
  datos.set([0, 0, 0, 255], 12 * 4); // un píxel negro suelto en el centro
  datos.set([255, 255, 255, 0], 0); // un píxel transparente
  assert.equal(muestrear(datos, ancho, alto, 2, 2, 2), '#c86432');
});

test('muestrear recorta la zona en los bordes y devuelve null si no hay nada opaco', () => {
  const datos = new Uint8ClampedArray(2 * 2 * 4).fill(0);
  assert.equal(muestrear(datos, 2, 2, 0, 0, 5), null);
  datos.set([10, 20, 30, 255], 0);
  assert.equal(muestrear(datos, 2, 2, 0, 0, 5), '#0a141e');
});
