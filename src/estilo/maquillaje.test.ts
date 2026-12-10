import assert from 'node:assert/strict';
import test from 'node:test';
import { tonoDe } from './color.ts';
import { tonosMaquillaje } from './maquillaje.ts';
import { PALETAS } from './paletas.ts';

test('cada paleta da tonos de labios, colorete y ojos sacados de sus propios colores', () => {
  for (const p of PALETAS) {
    const m = tonosMaquillaje(p.id);
    const propios = new Set([...p.colores, ...p.neutros].map((c) => c.hex));
    for (const [parte, lista] of Object.entries(m)) {
      assert.ok(lista.length >= 1 && lista.length <= 4, `${p.id} ${parte}: ${lista.length}`);
      for (const c of lista) assert.ok(propios.has(c.hex), `${p.id} ${parte} ${c.nombre}`);
      assert.equal(new Set(lista.map((c) => c.hex)).size, lista.length);
    }
  }
});

test('los labios y el colorete van en la familia de rojos, rosas, corales y melocotones', () => {
  for (const p of PALETAS) {
    const m = tonosMaquillaje(p.id);
    for (const c of [...m.labios, ...m.colorete]) {
      const h = tonoDe(c.hex);
      assert.ok(h >= 290 || h <= 30, `${p.id} ${c.nombre} ${h}`);
    }
  }
});

test('ningún tono de maquillaje es uno de «mejor lejos de la cara»', () => {
  for (const p of PALETAS) {
    const malos = new Set(p.evitar.map((c) => c.hex));
    for (const lista of Object.values(tonosMaquillaje(p.id))) {
      for (const c of lista) assert.ok(!malos.has(c.hex), `${p.id} ${c.nombre}`);
    }
  }
});
