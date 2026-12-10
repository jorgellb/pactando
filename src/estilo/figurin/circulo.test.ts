import assert from 'node:assert/strict';
import test from 'node:test';
import { anguloDe, circuloSvg } from './circulo.ts';

test('círculo cromático: doce cuñas, accesible y sin NaN', () => {
  const s = circuloSvg({ titulo: 'Círculo' });
  assert.equal(s.match(/class="cuna"/g)?.length, 12);
  assert.match(s, /role="img"/);
  assert.doesNotMatch(s, /NaN|undefined/);
});

test('círculo con armonía: marca los colores y los une', () => {
  const s = circuloSvg({ titulo: 'Tríada', marcas: ['#ff0000', '#00ff00', '#0000ff'] });
  assert.equal(s.match(/class="marca"/g)?.length, 3);
  assert.match(s, /class="union"/);
});

test('anguloDe: el rojo arriba y los tonos en el sentido de las agujas del reloj', () => {
  assert.equal(anguloDe('#ff0000'), 0);
  assert.equal(Math.round(anguloDe('#00ff00')), 120);
});

test('monocromática: las tres marcas no se tapan (más clara, más afuera)', async () => {
  const { posicionMarca } = await import('./circulo.ts');
  const { armonia } = await import('../armonias.ts');
  const [base, oscuro, claro] = armonia('#d8893a', 'monocromatica').map(posicionMarca);
  if (!base || !oscuro || !claro) throw new Error('faltan marcas');
  assert.ok(oscuro.radio + 12 <= base.radio, `${oscuro.radio} ${base.radio}`);
  assert.ok(base.radio + 12 <= claro.radio, `${base.radio} ${claro.radio}`);
});
