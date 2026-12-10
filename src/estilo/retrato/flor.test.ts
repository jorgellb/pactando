import assert from 'node:assert/strict';
import test from 'node:test';
import { paleta, SUBTIPOS } from '../paletas.ts';
import { florMiniSvg, florSvg, ORDEN_FLOR } from './flor.ts';

test('la flor tiene las doce paletas, una vez cada una', () => {
  assert.equal(ORDEN_FLOR.length, 12);
  assert.deepEqual([...ORDEN_FLOR].toSorted(), [...SUBTIPOS].toSorted());
});

// «clara» y «claro» son el mismo rasgo: se quita la terminación de género.
const adjetivo = (id: string) => id.split('-')[1]?.replace(/a$|o$/, '');

test('cada pétalo toca a sus vecinos por un rasgo compartido', () => {
  // Al pasar de una estación a la siguiente, las dos paletas comparten adjetivo.
  for (let i = 0; i < 12; i++) {
    const a = ORDEN_FLOR[i] ?? '';
    const b = ORDEN_FLOR[(i + 1) % 12] ?? '';
    if (paleta(a as never).estacion !== paleta(b as never).estacion) {
      assert.equal(adjetivo(a), adjetivo(b), `${a} → ${b}`);
    }
  }
});

test('cada pétalo pinta todos los colores de su paleta, en franjas', () => {
  const s = florSvg({ id: 'f', titulo: 'Flor' });
  for (const id of ORDEN_FLOR) {
    const trozo = s.split(`data-paleta="${id}"`)[1]?.split('</g></g>')[0] ?? '';
    for (const c of paleta(id).colores)
      assert.ok(trozo.includes(`fill="${c.hex}"`), `${id} ${c.nombre}`);
  }
});

test('es accesible y sin valores rotos', () => {
  const s = florSvg({ id: 'f', titulo: 'Flor <de> estaciones' });
  assert.doesNotMatch(s, /NaN|undefined/);
  assert.match(s, /<title>Flor &lt;de&gt; estaciones<\/title>/);
  assert.equal(s.match(/role="radio"/g)?.length, 12);
  for (const id of ORDEN_FLOR) assert.ok(s.includes(`aria-label="${paleta(id).nombre}"`), id);
  const ids = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1] ?? '');
  for (const i of ids) assert.ok(i.startsWith('f-'), i);
  for (const [, ref] of s.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref ?? ''), ref);
});

test('la flor pequeña es decorativa: doce pétalos y sin etiquetas', () => {
  const s = florMiniSvg();
  assert.match(s, /aria-hidden="true"/);
  assert.equal(s.match(/class="mini-petalo"/g)?.length, 12);
  assert.doesNotMatch(s, /<text|role=/);
});
