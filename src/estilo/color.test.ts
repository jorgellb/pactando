import assert from 'node:assert/strict';
import test from 'node:test';
import { ajustarLuz, aOklab, distancia, hexValido, luminancia, rotarTono } from './color.ts';

test('hexValido acepta #rrggbb en minúsculas y rechaza el resto', () => {
  assert.equal(hexValido('#a1b2c3'), true);
  assert.equal(hexValido('#abc'), false);
  assert.equal(hexValido('a1b2c3'), false);
  assert.equal(hexValido('#A1B2C3'), false);
});

test('rotarTono gira el matiz en HSL', () => {
  assert.equal(rotarTono('#ff0000', 180), '#00ffff');
  assert.equal(rotarTono('#ff0000', 120), '#00ff00');
  assert.equal(rotarTono('#ff0000', -120), '#0000ff');
});

test('distancia es cero consigo mismo y crece con la diferencia', () => {
  assert.equal(distancia('#7a3d5a', '#7a3d5a'), 0);
  assert.ok(distancia('#000000', '#ffffff') > distancia('#000000', '#333333'));
});

test('luminancia ordena de claro a oscuro', () => {
  assert.ok(luminancia('#ffffff') > luminancia('#808080'));
  assert.ok(luminancia('#808080') > luminancia('#000000'));
});

test('aOklab del blanco tiene L≈1 y a,b≈0', () => {
  const [l, a, b] = aOklab('#ffffff');
  assert.ok(Math.abs(l - 1) < 0.001 && Math.abs(a) < 0.001 && Math.abs(b) < 0.001);
});

test('ajustarLuz sube la luz y se queda dentro de rango', () => {
  assert.equal(ajustarLuz('#808080', 2), '#ffffff');
  assert.equal(ajustarLuz('#808080', -2), '#000000');
  assert.ok(hexValido(ajustarLuz('#4e2238', 0.1)));
});
