import assert from 'node:assert/strict';
import test from 'node:test';
import { MEDIDAS_TIPO_CUERPO, SILUETAS } from '../test-cuerpo.ts';
import { r1 } from './cabeza.ts';
import { ALTURAS_SILUETA, anchosSilueta, contornoSilueta, siluetaSvg } from './silueta.ts';

test('cinco siluetas con contornos distintos y sin NaN', () => {
  const contornos = SILUETAS.map((s) => contornoSilueta(s));
  assert.equal(new Set(contornos).size, 5);
  for (const s of SILUETAS) {
    assert.doesNotMatch(siluetaSvg({ silueta: s, titulo: s }), /NaN|undefined/, s);
    assert.match(siluetaSvg({ silueta: s, titulo: s }), /role="img"/, s);
  }
});

test('los anchos del dibujo son proporcionales a las medidas', () => {
  for (const s of SILUETAS) {
    const a = anchosSilueta(s);
    const m = MEDIDAS_TIPO_CUERPO[s];
    assert.ok(Math.abs(a.cintura / a.cadera - m.cintura / m.cadera) < 1e-9, s);
    assert.ok(Math.abs(a.busto / a.cadera - m.busto / m.cadera) < 1e-9, s);
  }
});

test('el contorno pasa por la cintura y la cadera a su altura', () => {
  for (const s of SILUETAS) {
    const d = contornoSilueta(s);
    const a = anchosSilueta(s);
    assert.ok(d.includes(`${r1(60 + a.cintura)} ${ALTURAS_SILUETA.cintura}`), `${s} cintura`);
    assert.ok(d.includes(`${r1(60 + a.cadera)} ${ALTURAS_SILUETA.cadera}`), `${s} cadera`);
  }
});

test('mismas órdenes en todas las siluetas, para poder transformarse', () => {
  const ordenes = SILUETAS.map((s) => contornoSilueta(s).replaceAll(/[^A-Za-z]/g, ''));
  assert.equal(new Set(ordenes).size, 1);
});
