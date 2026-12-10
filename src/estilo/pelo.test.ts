import assert from 'node:assert/strict';
import test from 'node:test';
import { hexValido } from './color.ts';
import { SUBTIPOS } from './paletas.ts';
import { CORTES, CORTES_POR_FORMA, esCorte, recomendarPelo, TONOS_PELO } from './pelo.ts';
import { FORMAS_CARA } from './test-cara.ts';

test('al menos diez cortes, cada uno con al menos una textura', () => {
  const ids = Object.keys(CORTES);
  assert.ok(ids.length >= 10, `${ids.length}`);
  for (const [id, c] of Object.entries(CORTES)) assert.ok(c.texturas.length >= 1, id);
});

test('al menos tres cortes sirven para pelo rizado o afro', () => {
  const n = Object.values(CORTES).filter(
    (c) => c.texturas.includes('rizado') || c.texturas.includes('afro'),
  ).length;
  assert.ok(n >= 3, `${n}`);
});

test('tonos de pelo para las doce paletas: al menos tres, válidos', () => {
  for (const s of SUBTIPOS) {
    const tonos = TONOS_PELO[s];
    assert.ok(tonos.length >= 3, s);
    for (const t of tonos) assert.ok(hexValido(t.hex), `${s} ${t.nombre}`);
  }
});

test('cada forma de cara: al menos tres cortes sí y uno mejor no, todos existentes', () => {
  for (const f of FORMAS_CARA) {
    const { si, mejorNo } = CORTES_POR_FORMA[f];
    assert.ok(si.length >= 3, f);
    assert.ok(mejorNo.length >= 1, f);
    for (const c of [...si, ...mejorNo]) assert.ok(esCorte(c), `${f} ${c}`);
    assert.equal(si.filter((c) => mejorNo.includes(c)).length, 0, `${f} se contradice`);
  }
});

test('recomendarPelo sin datos: listas vacías y pide los dos', () => {
  assert.deepEqual(recomendarPelo({}), { tonos: [], cortes: [], falta: ['subtipo', 'forma'] });
});

test('recomendarPelo con estación y forma: tonos de la paleta y cortes de la forma', () => {
  const r = recomendarPelo({ subtipo: 'otono-calido', forma: 'redonda' });
  assert.deepEqual(r.tonos, TONOS_PELO['otono-calido']);
  assert.deepEqual(r.cortes, CORTES_POR_FORMA.redonda.si);
  assert.deepEqual(r.falta, []);
  assert.deepEqual(recomendarPelo({ forma: 'cuadrada' }).falta, ['subtipo']);
});
