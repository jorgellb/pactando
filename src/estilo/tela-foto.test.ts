import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AJUSTE_INICIAL,
  capuchaPath,
  limitarAjuste,
  plieguesPaths,
  telaPath,
} from './tela-foto.ts';

const numeros = (d: string) => (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
/** Coordenadas (x, y) de un path hecho solo de M, C, L y Z. */
const puntos = (d: string) => {
  const n = numeros(d);
  return Array.from({ length: n.length / 2 }, (_, i) => ({
    x: n[2 * i] ?? 0,
    y: n[2 * i + 1] ?? 0,
  }));
};
const sano = (d: string) => assert.doesNotMatch(d, /NaN|Infinity|undefined/);

test('limitarAjuste acota los valores y convierte la basura en el ajuste inicial', () => {
  assert.deepEqual(limitarAjuste(null), AJUSTE_INICIAL);
  assert.deepEqual(limitarAjuste('hola'), AJUSTE_INICIAL);
  assert.deepEqual(limitarAjuste({ x: Number.NaN, y: 'x', ancho: undefined }), AJUSTE_INICIAL);
  const a = limitarAjuste({ x: -3, y: 9, ancho: 40 });
  assert.equal(a.x, 0);
  assert.equal(a.y, 0.95);
  assert.equal(a.ancho, 1.6);
  assert.equal(limitarAjuste({ ancho: 0 }).ancho, 0.2);
  assert.deepEqual(limitarAjuste({ x: 0.3, y: 0.4, ancho: 0.9 }), { x: 0.3, y: 0.4, ancho: 0.9 });
});

test('la tela sube hasta la barbilla en el centro, baja por los hombros y llega al borde de abajo', () => {
  const w = 800;
  const h = 1000;
  const a = { x: 0.5, y: 0.6, ancho: 0.8 };
  const d = telaPath(a, w, h);
  sano(d);
  assert.match(d, /^M/);
  assert.match(d, /Z$/);
  const p = puntos(d);
  const minY = Math.min(...p.map((q) => q.y));
  assert.ok(Math.abs(minY - 600) < 1, `arriba en ${minY}`);
  assert.equal(Math.max(...p.map((q) => q.y)), h);
  // Cubre al menos el ancho de los hombros.
  assert.ok(Math.min(...p.map((q) => q.x)) <= 400 - 320);
  assert.ok(Math.max(...p.map((q) => q.x)) >= 400 + 320);
  // El punto más alto está en el centro (bajo la barbilla), no en los lados.
  const alto = p.find((q) => q.y === minY);
  assert.ok(alto && Math.abs(alto.x - 400) < 1);
});

test('la tela sigue a la barbilla al moverla', () => {
  const d1 = puntos(telaPath({ x: 0.3, y: 0.5, ancho: 0.6 }, 1000, 1000));
  const top = d1.reduce((m, q) => (q.y < m.y ? q : m));
  assert.ok(Math.abs(top.x - 300) < 1 && Math.abs(top.y - 500) < 1);
});

test('los pliegues caen dentro de la tela, de la barbilla hacia abajo', () => {
  const a = { x: 0.5, y: 0.6, ancho: 0.8 };
  const ps = plieguesPaths(a, 800, 1000);
  assert.ok(ps.length >= 3);
  for (const d of ps) {
    sano(d);
    const p = puntos(d);
    for (const q of p) assert.ok(q.y >= 600 && q.y <= 1000, d);
  }
});

test('la capucha es un contorno con el hueco de la cara encima de la barbilla', () => {
  const a = { x: 0.5, y: 0.6, ancho: 0.8 };
  const d = capuchaPath(a, 800, 1000);
  sano(d);
  assert.equal(d.match(/M/g)?.length, 2);
  const [fuera, hueco] = d.split(/(?=M)/).map(puntos);
  assert.ok(fuera && hueco);
  // El hueco termina en la barbilla y está centrado.
  const bajoHueco = Math.max(...hueco.map((q) => q.y));
  assert.ok(Math.abs(bajoHueco - 600) < 2, `hueco hasta ${bajoHueco}`);
  const xs = hueco.map((q) => q.x);
  assert.ok(Math.abs((Math.min(...xs) + Math.max(...xs)) / 2 - 400) < 1);
  // El contorno rodea al hueco.
  assert.ok(Math.min(...fuera.map((q) => q.y)) < Math.min(...hueco.map((q) => q.y)));
  assert.ok(Math.min(...fuera.map((q) => q.x)) < Math.min(...xs));
});
