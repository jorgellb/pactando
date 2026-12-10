import assert from 'node:assert/strict';
import test from 'node:test';
import { hexValido, luminancia } from './color.ts';
import { TONOS_PIEL, tonoConSubtono } from './tonos-piel.ts';

test('al menos diez tonos, de muy claro a muy oscuro', () => {
  assert.ok(TONOS_PIEL.length >= 10);
  const l = TONOS_PIEL.map((t) => luminancia(t.base));
  for (let i = 1; i < l.length; i++) assert.ok(l[i]! < l[i - 1]!, `orden ${i}`);
});

test('los tonos están repartidos de forma pareja', () => {
  const l = TONOS_PIEL.map((t) => luminancia(t.base));
  const saltos = l.slice(1).map((v, i) => l[i]! - v);
  assert.ok(Math.max(...saltos) < 2 * Math.min(...saltos), saltos.join(', '));
});

test('cada subtono cambia el tono sin romperlo', () => {
  for (const t of TONOS_PIEL) {
    const calido = tonoConSubtono(t.base, 'calido');
    const frio = tonoConSubtono(t.base, 'frio');
    const oliva = tonoConSubtono(t.base, 'oliva');
    assert.notEqual(calido, frio, t.id);
    assert.notEqual(oliva, calido, t.id);
    assert.notEqual(oliva, frio, t.id);
    assert.equal(tonoConSubtono(t.base, 'neutro'), t.base);
    for (const h of [calido, frio, oliva]) assert.ok(hexValido(h), `${t.id} ${h}`);
  }
});

test('el subtono conserva la profundidad del tono', () => {
  for (const t of TONOS_PIEL) {
    for (const s of ['calido', 'frio', 'oliva'] as const) {
      const d = Math.abs(luminancia(tonoConSubtono(t.base, s)) - luminancia(t.base));
      assert.ok(d < 0.03, `${t.id} ${s} ${d}`);
    }
  }
});

test('los tonos se nombran igual en toda la escala: número y profundidad, sin comida', () => {
  const nombres = TONOS_PIEL.map((t) => t.nombre);
  nombres.forEach((n, i) =>
    assert.match(n, new RegExp(`^Tono ${i + 1} · (claro|medio|profundo)$`)),
  );
  assert.equal(nombres[0], 'Tono 1 · claro');
  assert.equal(nombres.at(-1), `Tono ${nombres.length} · profundo`);
});
